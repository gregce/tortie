/**
 * Who may ask this door a question, and how it knows it is them (Phase 313).
 *
 * ## The rule this file enforces, and it is the operator's own
 *
 * A human confirms the bytes, out of band of any agent turn, and the agreement
 * is bound to a hash of the fields that decide what runs. `../machines/
 * confirm.ts` is the pattern and this module follows it line for line: the
 * fields that decide what the door ANSWERS are hashed, a person confirms that
 * hash once by pressing a button in Tortie, and the confirmation is bound to
 * it. Move the program that publishes the door, the tailnet, the public name,
 * the public port, whether it comes up at launch, the routes a person allowed
 * or the set of allowed phones (each with its client key), and the hash
 * changes, so Tortie asks again and the door refuses to start until it is
 * answered. (Since Phase 333.12 the routes are the ALLOWED ones, sealed in the
 * store, so an update that adds a route moves no hash: the new route waits
 * for the Allow whose lines name it, and everything else keeps answering.)
 *
 * PHASE 314 ADDED THREE HASHED FACTS, all about where a person's words go
 * rather than what the door answers: the push switch, and each phone's Apple
 * device token and the environment it was minted in. The token arrives only
 * inside the sealed pairing presentation, as `apt` and `ape`, because the
 * route table is closed and gains no route for it. What is NOT hashed is the
 * list of tokens Apple said are dead, because dropping a destination only
 * narrows where his words go and needs no human.
 *
 * ## The order, and the order is the whole of the safety
 *
 * THE MAC ASKS THE PERSON LAST. The Mac draws a QR and a short fingerprint; the
 * phone scans it and PRESENTS itself; both screens then show the same short
 * fingerprint, which is a hash of BOTH public keys and therefore cannot be
 * produced by a machine sitting in the middle holding only one of them; and
 * then, and only then, the person is asked on the Mac to allow it. A phone that
 * presents and is never allowed has reached nothing: `POST /pair` is the only
 * route it can touch and it answers one word.
 *
 * A MAC THAT JOINS BY A LINK IS ASKED THE OTHER WAY ROUND (Phase 378,
 * build/p378/SPEC.md D5, D9; research 148 §3.9). He is asked FIRST, when he
 * presses Make link over one hashed line naming the folder and the minute the
 * link stops, and his press agrees ahead of time to ONE device he has not yet
 * seen; the first Mac that proves it holds the link fills that one slot with
 * no second press. A phone is still asked last, exactly as above.
 *
 * ## No reusable secret crosses the wire, and there is no bearer token
 *
 * Research 127 section 10 forbids a bearer outright and section 7 records why:
 * a token in a path leaks through a `Referer` and through a log the first time
 * a person taps an outbound hand-off. So the answer was to remove the thing.
 *
 * SINCE PHASE 378 AN INVITE'S LINK IS A ONE-USE BEARER, HELD OFF THE WIRE
 * (D7; research 148 §3.4, §3.9). Whoever presents it first joins, at Read, for
 * the agent sessions it names of one folder, and the link is spent. The secret it
 * carries never crosses the wire either: only a presentation sealed under it
 * and signed over a challenge derived from it does, so a captured `/pair` body
 * proves only that one presentation was made. Nothing in a path, header or
 * query ever grants a read.
 *
 *   - The QR carries a ONE-SHOT 128-bit secret that lives only inside the
 *     pairing window. It is used to derive an AES-GCM key under which the
 *     phone seals its presentation, so a bystander who reaches `/pair` during
 *     the window can neither read what a phone presented nor present a body of
 *     its own. It grants no read on any route. It is destroyed when the window
 *     shuts, which is what makes a photographed screen useless later. An
 *     INVITE's secret is the exception (Phase 378, D7): it is sealed on disk in
 *     the store for up to 24 hours, so a photographed link is good until the
 *     first join, a Cancel or its end minute, whichever comes first.
 *   - Pairing then establishes keys EACH WAY. Both sides hold a long-lived
 *     X25519 pair and a long-lived Ed25519 pair. The X25519 pair gives a
 *     shared secret that never crosses the wire and that BINDS every later
 *     signature to this pairing, so a signature made for one door cannot be
 *     replayed at another even by the same phone. The Ed25519 pair signs every
 *     request.
 *   - Nothing that grants a read is ever transmitted, in a header, in a query
 *     or in a path. A captured request proves only that that exact request was
 *     made, once, inside a small window, with a nonce that is now spent.
 *
 * ## What the QR carries (v:3, Phase 330), and there is NO credential in it
 *
 * The door's PUBLIC NAME (`<mac>.<tailnet>.ts.net`, published through
 * Tailscale Funnel) and its public port; `fp`, the sha256 of the door's PUBLIC
 * KEY (SubjectPublicKeyInfo), base64url, which the phone pins; Tortie's two
 * public keys; the one-shot pairing secret; and the window's deadline. Phase
 * 316's tailnet auth key, which the person pasted and the code carried, is GONE
 * with the reason it existed: the phone never joins the tailnet (research 132
 * Route 1), so there is no key to mint, paste, hold or zero, and nothing in the
 * code is a credential for anything but this one window.
 *
 * `fp` PINS THE KEY AND NOT THE CERTIFICATE. v:1 carried the certificate's
 * hash, and `./tls.ts` renews that certificate from the same key every 397
 * days, so every phone paired under v:1 would have stopped trusting this door
 * thirteen months later with nothing on either screen saying why. The key
 * outlives the certificate, so the pin does too. There is no `fp` without a
 * listening door: {@link PocketPairing.open} refuses when the door has no key
 * to pin, so a QR can never carry `fp: null`.
 *
 * Research 128 section 3.2 stands untouched: Tortie holds no Tailscale API
 * credential, OAuth client, auth key or trust credential, ever.
 *
 * ## Mutual TLS, and the pin is the check (Phase 330)
 *
 * The door is on the public internet, so a stranger must never reach its HTTP
 * parser. Every phone therefore presents a CLIENT KEY — a P-256 key it mints
 * when it scans, in the Secure Enclave where the device has one — inside its
 * sealed presentation, and signs the presentation with its signing key over a
 * challenge only the window's secret can derive. When the person allows it,
 * the Mac issues a certificate over that key (`./tls.ts`,
 * `issueClientCertificate`), and from then on the door process admits a
 * connection only when its handshake completed with a paired phone's client
 * key ({@link clientKeyPinOf}). The verifier then asks that the signed phone
 * IS the phone whose key completed the handshake (`channel`), so a thief needs
 * the client key AND the signing key, which is still two secrets. The client
 * key is a hashed field and it is in the six groups a person matches
 * ({@link pairFingerprint}), so the Mac trusts no PHONE's key a person did not
 * see. A Mac that joins through an invite is the one exception (Phase 378,
 * D9): its three keys are trusted unseen, at Read, for the one folder his
 * press named, and Remove takes them away.
 *
 * ## Where the record lives, and why it is TWO answers rather than one
 *
 * Two files, and neither is load bearing alone.
 *
 *   1. `<userData>/gmux/config-confirmations.json`, the record every confirm
 *      gate already shares, under a THIRD key prefix beside `machine:`. It
 *      holds the hash a person agreed to and it is sealed.
 *   2. `<userData>/gmux/pocket.json`, this module's own store, holding the
 *      long-lived keys and the allowed phones, sealed under its own prefix.
 *
 * A process running as the same user can write either file and can compute a
 * sha256, but it cannot produce either seal. And even if it replayed an OLD
 * sealed store, the phones in it would not match the hash in the confirmation,
 * so the door would refuse to bind and say the details changed. The seal's own
 * residual is stated plainly in `../config/seal.ts` and again on the pairing
 * panel: a replay can only restore an approval the person genuinely gave for
 * those exact bytes.
 *
 * RESEARCH 127 SECTION 5 SAID THE LIVE PHONE SET SHOULD GO IN A KEYCHAIN ITEM
 * through the credentials runner. It cannot, and the same phase says why: the
 * import wall `{ dir: 'main/pocket/', forbidden: ['main/credentials/',
 * 'main/logins/'] }` is a refusal this phase lands, and research 128 section
 * 3.2 lands it "regardless". The two cannot both be true. This module takes the
 * wall, because the wall is what makes "no route may read a credential"
 * structural rather than remembered, and it names the residual it costs.
 *
 * ## A device held to one project (Phase 377)
 *
 * A stored row may carry a SCOPE (`./device-scope.ts`, build/p377/SPEC.md D1):
 * the folder of one project on this Mac, a level, and the agent: Claude Code
 * until Phase 380, since then Claude Code or every launchable agent, and since
 * Phase 380.1 also every launchable agent and the folder's shells (see "Every
 * agent" below). A row with no scope is a phone, read, hashed, drawn and served
 * exactly as before that phase. Four rules keep it so, and a later round must
 * not undo any of them:
 *
 *   - ON DISK a scoped row lives under its own key, `scopedPhones`, and never
 *     under `phones` (D3). 0.118.0's reader copies a `phones` row's seven
 *     fields and drops any other key, so a scope written there would read as
 *     a FULL PHONE after a downgrade; an unknown top-level key is never read
 *     there and is dropped at its next write, so a downgrade loses the device
 *     and never widens it. A `phones` row that carries a `scope` key is
 *     therefore dropped whole (D4), and a store with no scoped row is written
 *     as `JSON.stringify(store)`, byte for byte the parent's.
 *   - A scoped row is dropped WHOLE for a scope that does not parse, a push
 *     token, or an id or client key a row read before it already holds, with
 *     one warning word and no value (D4); it is never a push destination.
 *   - THE HASH appends `[project, level, agent]` to a scoped row's tuple and
 *     to no other (D5), under the same algorithm label, so a store with no
 *     scoped row hashes to the parent's hash and no phone's door asks again
 *     after the update; a scoped row moves the hash, so planting or changing
 *     one reads `changed` until a person allows lines that say it. Since Phase
 *     378 the scope has five keys and the tuple appends all five,
 *     `[project, level, agent, routes, invite]` (build/p378/SPEC.md D2).
 *   - THE LINES draw a scoped row as ONE line naming its level and folder
 *     (D6), in the same sorted place, and no Alerts line.
 *
 * No phone the pairing window makes has a scope. SINCE PHASE 378 A SCOPE IS
 * WRITTEN, by exactly two composers here and nothing else: the join's device,
 * {@link joinedDeviceOf}, which only {@link fulfilPocketDoor}'s caller hands a
 * store, and a level a person moves, {@link devicesWithScope}. Every other caller
 * keeps rows as it read them. Tests plant one through {@link writePocketStore}.
 *
 * ## A Mac that joins by a link (Phase 378)
 *
 * His press on Share is the confirmation, given ahead of time for one Mac
 * (build/p378/SPEC.md D1 to D17; research 148 §3). Five rules of research 148
 * §3.9 changed with it. Four are this file's, each restated where it is
 * written, saying what now holds: he is asked FIRST, over a slot ("THE MAC
 * ASKS THE PERSON LAST", the order above); the link is a one-use bearer held
 * off the wire ("there is no bearer token"); an invite's secret is sealed on
 * disk for up to 24 hours ("a photographed screen useless later", and the
 * window's class doc, "Nothing writes it to disk", which still holds for the
 * window); and a joined Mac's three keys are trusted unseen, at Read, and
 * removable ("trusts no key a person did not see"). The fifth is
 * `ConfirmRecord.lines` (`../config/confirm-record.ts`, "the exact lines the
 * person read"): a join's record carries the lines AFTER the join, as a
 * narrowing's already does.
 *
 *   - THE INVITE IS A SLOT IN THE HASH (D4): `invites` sorted by id, each
 *     `['invite-v1', id, project, name, level, routes, agent, end]`, and NEVER
 *     its secret. The row is OMITTED while no invite is open, so a door with
 *     none hashes byte for byte as it shipped. Each draws ONE line,
 *     {@link shareLineOf}, naming the folder and the minute the link stops,
 *     after the device lines.
 *   - THE JOIN HAS ONE WRITER WITH NO PRESS (D9): {@link fulfilPocketDoor},
 *     which records only {@link isPocketFulfilment}'s one shape (the invite
 *     gone, one device added at Read for the invite's agent in that folder
 *     with its id derived from its key, no alert address, nothing else moved)
 *     over the record that was on file, compare-and-swap. Eighteen near
 *     widenings are refused since Phase 380.1 (fifteen since Phase 380, twelve
 *     before it). It is the
 *     first writer that widens the door with no press, and it is narrower than
 *     every press.
 *   - TWO MORE SUBTRACTIONS (D15): one invite gone, and one held device lowered
 *     from Read and write to Read with its routes narrowed. Cancel and expiry
 *     write back the record the Share replaced, byte for byte, when it names
 *     the door as it now stands ({@link restorePocketRecord}), and narrow
 *     otherwise.
 *   - ALLOW COUNTS THE OPEN INVITES (D10), so a 64th row allowed after a Share
 *     never leaves the join refused at the door process's pin cap.
 *   - A HELD DEVICE NEVER RE-PAIRS AS A PHONE (the fix round, lens 2's ESC1):
 *     the phone window refuses a presentation whose key a held device signs
 *     with, and drops one a held device took since, so a joined Mac is never
 *     made a phone under lines that name only a phone. It leaves by Remove.
 *   - A REMOVE'S FORGET WAITS FOR THE LAST INVITE (the fix round, lens 1, D17):
 *     `PocketStore.forgetWhenEmpty` says one is owed, and the host pays it
 *     when the last invite goes with no device left.
 *
 * ## An Orchestrator invite and device (Phase 379)
 *
 * A Mac may join as an orchestrator (build/p379/SPEC.md D11 to D13): it also
 * takes in the folder's shared folder, through the door's peer table. Nothing
 * here grew a key for it, and three rules keep that so:
 *
 *   - THE FLAVOR IS THE STORED ROUTES. An Orchestrator invite's and device's
 *     `routes` hold the four peer routes beside the level's list
 *     (`./device-scope.ts`'s `holdsOrchestratorRoutes`, the one spelling), so
 *     the invite's slot and the device's tuple are the five keys and the eight
 *     facts they were, hashed under the same algorithm, and 0.119.0 reads and
 *     hashes them equal. No peer route is ever in `routes` of the door's
 *     fields: the allowed set is the phone's table alone.
 *   - THE LINES SAY IT, AND ONLY FOR IT: {@link shareLineOf} and the scoped
 *     device's line add `and use its shared folder`; a Sessions invite's and
 *     device's lines are the ones they drew, byte for byte.
 *   - THE JOIN IS UNCHANGED: {@link isPocketFulfilment} compares the device's
 *     stored routes with the invite's whole, so a join writes exactly the
 *     routes his press agreed to, and a raise or a lowering keeps them
 *     (`raisedScopeOf`, `loweredScopeOf`), the lowering still a subtraction.
 *
 * ## Every agent (Phase 380, build/p380/SPEC.md D1 to D7, D19)
 *
 * A scope's and an invite's `agent` is one of two literals
 * (`./device-scope.ts`): `'claude'`, Claude Code's sessions alone, which every
 * scope and invite written before Phase 380 holds and every Orchestrator one
 * holds always; or `'*'`, every launchable agent's, which only a Sessions link
 * made by his press since Phase 380 carries. Four rules keep it, and a later
 * round must not undo any of them:
 *
 *   - THE TUPLES DO NOT CHANGE SHAPE: `'*'` is hashed in the agent's place, so
 *     a `'claude'` row or invite hashes byte for byte as it did at 0.121.0 and
 *     no door asks again after the update; a door with neither still hashes as
 *     it shipped.
 *   - THE READERS REFUSE `'*'` BESIDE ANY PEER ROUTE ({@link pocketInviteOf},
 *     the scope's reader, {@link isPocketFulfilment}), so Orchestrator stays
 *     Claude Code's whatever a store says.
 *   - THE JOIN COPIES THE INVITE'S AGENT ({@link joinedDeviceOf}) and the check
 *     requires the device's to equal it, so a join writes exactly the reach his
 *     press agreed to: a Claude Code link made before this phase joins as
 *     Claude Code alone.
 *   - THE LINES SAY WHICH ({@link agentWordsOf}, the one helper): a `'*'`
 *     device's and invite's lines say `agent sessions`, a `'claude'` one's
 *     theirs, byte for byte.
 *
 * 0.119.0 to 0.121.0 drop a `'*'` row and invite whole, so a downgrade reads
 * `changed`, asks one Allow and unpairs that Mac: never wider (D7).
 *
 * ## Shells too (Phase 380.1, build/p3801/SPEC.md D1 to D7)
 *
 * A THIRD literal, `'*+shell'` (`./device-scope.ts`'s
 * `POCKET_EVERY_AGENT_AND_SHELL`), reaches every agent `'*'` reaches AND the
 * folder's shell sessions on this Mac. 0.122.0 shipped `'*'` meaning agents
 * alone, so `'*'` keeps that meaning and only a Sessions link made by his press
 * since Phase 380.1 carries the new literal. Five rules keep it, and a later
 * round must not undo any of them:
 *
 *   - ONE MEMBERSHIP TEST (`isPocketDeviceAgent`, three `===`) is what the
 *     scope's reader, {@link pocketInviteOf} and {@link isPocketFulfilment}
 *     ask, so the three can never disagree on what parses.
 *   - ANY AGENT BUT CLAUDE CODE BESIDE ANY PEER ROUTE IS REFUSED by all three,
 *     so Orchestrator stays Claude Code's and a later literal is refused there
 *     with no new line.
 *   - THE TUPLES DO NOT CHANGE SHAPE: `'*+shell'` is hashed in the agent's
 *     place under the same algorithm, so a `'claude'` or `'*'` row or invite
 *     made before this phase hashes byte for byte as it did at 0.122.0 and no
 *     door asks again after the update.
 *   - THE LINES SAY SHELLS ({@link agentWordsOf}): a `'*+shell'` device's and
 *     invite's lines say `agent and shell sessions`, and the raise line he
 *     presses before the second person can type into his shells names them.
 *   - ONE AGENT CHANGE IS A SUBTRACTION, ONE WAY: {@link isPocketSubtraction}'s
 *     shape (c), one held device's `'*+shell'` lowered to `'*'`
 *     (`shellsTakenFrom`), never the reverse and never to or from `'claude'`.
 *
 * 0.119.0 to 0.122.0 drop a `'*+shell'` row and invite whole, so a downgrade
 * reads `changed`, asks one Allow and unpairs that Mac: never wider (D7).
 *
 * ## Files and history (Phase 382, build/p382/SPEC.md D2 to D4)
 *
 * A Sessions invite made with the box ticked stores the five files routes
 * beside its level's list (`./device-scope.ts`'s `POCKET_FILES_ROUTES`), and
 * its join copies them. The tuples do not change shape (the routes are already
 * hashed), so a share made without the box hashes and draws byte for byte as
 * before. {@link pocketInviteOf} and {@link isPocketFulfilment} refuse ANY of
 * the five without all five, or beside a peer route (`filesRoutesWhole`), as
 * the scope's reader does; and both lines name them through ONE composer,
 * {@link filesWordsOf}.
 *
 * ## What this module does not do
 *
 * It spawns nothing and it has no import that could. It opens no socket, binds
 * nothing and reads no credential. It never sets a status. It composes no argv.
 * It never reads the TLS key: the certificate a phone is issued is handed in by
 * the owner, which holds the door.
 */

import {
  createHash,
  createPrivateKey,
  createPublicKey,
  generateKeyPairSync,
  randomBytes,
  verify as verifyWith,
  type KeyObject
} from 'node:crypto';
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { app } from 'electron';

import {
  POCKET_CONFIRM_WARNING,
  POCKET_PUBLIC_PORTS,
  POCKET_ROUTE_IDS,
  POCKET_WRITE_ROUTE_IDS,
  type PocketPairingOffer,
  type PocketPairingState,
  type PocketPairingView,
  type PocketPhoneView,
  type PocketWriteRouteId
} from '@shared/ipc/pocket';
import { openSealedText, sealText } from '../config/seal';
import { allowedRoutesOf } from './allowed-routes';
import {
  POCKET_DEVICE_AGENT,
  POCKET_EVERY_AGENT,
  POCKET_EVERY_AGENT_AND_SHELL,
  filesRoutesWhole,
  holdsAnyOrchestratorRoute,
  holdsFilesRoutes,
  holdsOrchestratorRoutes,
  isLowerHex,
  isOrchestratorScope,
  isPocketDeviceAgent,
  isPocketScopeProject,
  loweredScopeOf,
  pocketDeviceScopeOf,
  pocketScopeRoutesOf,
  shellsTakenFrom,
  type PocketDeviceAgent,
  type PocketDeviceScope
} from './device-scope';
import {
  PHONE_PAIRING_INFOS,
  POCKET_PRESENT_ALGORITHM,
  POCKET_REQUEST_ALGORITHM,
  canonicalRequestText,
  inviteIdOf,
  isPublicKeyOfType,
  openPresentationWith,
  pairingBindingOf,
  pairingChallengeOf as challengeUnder,
  presentationProofHolds,
  presentationProofText,
  sealPresentationWith,
  signRequest,
  type PocketPresentedKeys,
  type PocketRequestFacts,
  type PocketSealedPresentation
} from './door-crypto';
import { isP256SpkiDer } from './tls';
import { DOOR_PINS_MAX, type DoorPin } from './door/wire';
import {
  readConfirmRecords,
  writeConfirmRecords,
  type ConfirmRecord
} from '../config/confirm-record';
import { sessionNameRefusal, trimmedSessionName } from '@shared/session-names';
import { gmuxError } from '../errors';
import { getLog } from '../log';
import type { PocketInviteFields, PocketJoinRow, PocketStoredInvite } from './invites';

// PHASE 378 (build/p378/SPEC.md D29): the request's text and the presentation's
// proof moved into `./door-crypto.ts`, the one module the door and the second
// Mac's client share. Re-exported under their names, so no import moved.
export { POCKET_PRESENT_ALGORITHM, POCKET_REQUEST_ALGORITHM, canonicalRequestText, presentationProofText };
export type { PocketRequestFacts, PocketSealedPresentation };

const pocketLog = getLog('pocket');

// ---------------------------------------------------------------------------
// Small encodings, one spelling each
// ---------------------------------------------------------------------------

function b64u(buf: Buffer): string {
  return buf.toString('base64url');
}

function unb64u(text: string): Buffer {
  return Buffer.from(text, 'base64url');
}

// ---------------------------------------------------------------------------
// What counts as execution bearing
// ---------------------------------------------------------------------------

/** One allowed phone, as the hash sees it. */
export interface PocketPhoneFields {
  /** Derived from the signing key, so it is not a name anybody chose. */
  readonly id: string;
  /** What the phone called itself. Drawn, and hashed, because it is read. */
  readonly label: string;
  /** Ed25519 SPKI, base64url. The key every request is signed under. */
  readonly signingKey: string;
  /** X25519 SPKI, base64url. The key the binding is derived from. */
  readonly exchangeKey: string;
  /**
   * P-256 SPKI, base64url, in its canonical uncompressed DER (Phase 330): THE
   * KEY ITS TLS HANDSHAKE MUST COMPLETE WITH. The door process admits a
   * connection only when the peer's key hashes to {@link clientKeyPinOf} of a
   * paired phone's `clientKey`, and the verifier asks that the phone a request
   * is signed as is that connection's phone. It replaced Phase 313's
   * `address`, which behind Funnel's loopback forward would read `127.0.0.1`
   * for every phone and pin nothing.
   */
  readonly clientKey: string;
  /**
   * The phone's Apple device token, lowercase hex of 32 to 256 characters, or
   * `''` when it gave none (Phase 314). HASHED, because it decides WHERE a
   * person's session names go: a token is an address at Apple, and moving it
   * moves where his words are sent, which is `../machines/confirm.ts`'s rule
   * read literally. It arrives ONLY inside the sealed pairing presentation,
   * because the route table is closed and gains no route for it.
   */
  readonly pushToken: string;
  /**
   * The APNs environment the token was minted in, which is the phone build's
   * `aps-environment` entitlement (research 128 §5), or `''` with no token.
   * Hashed with the token: a token sent to the other environment is refused by
   * Apple, and the host is chosen from this field per destination.
   */
  readonly pushEnvironment: '' | 'development' | 'production';
  /**
   * PHASE 377 (build/p377/SPEC.md D1, D3, D16): what this device is held to,
   * or ABSENT, which is a phone and reaches everything the door serves. Read
   * only from the store's `scopedPhones` ({@link readPocketStore}), whole or
   * not at all; hashed only when present ({@link canonicalPocketText}). Since
   * Phase 378 written by a join ({@link joinedDeviceOf}) and by a level a
   * person moves ({@link devicesWithScope}), and by nothing else.
   */
  readonly scope?: PocketDeviceScope;
}

/**
 * The fields of the door that decide what it answers, and to whom.
 *
 * Every field below is here because a value in it decides whether a request
 * from outside this Mac is answered. A field that only decides how something
 * looks is not here, and adding one would make the gate ask again for a change
 * that cannot hurt anybody.
 */
export interface PocketExecutionFields {
  /**
   * The absolute path of the Tailscale program the Funnel child runs,
   * `resolveTailscale`'s answer (Phase 330). Hashed because it is WHAT RUNS:
   * a different program answering at a different path is a different process
   * starting, which is CLAUDE.md refusal 8 read literally.
   */
  readonly funnelProgram: string;
  /** `CurrentTailnet.Name`: whose tailnet publishes the door. */
  readonly tailnet: string;
  /**
   * `Self.DNSName`, the trailing dot dropped and lowercased: the name the door
   * is reached at on the internet, and the name the QR tells a phone.
   */
  readonly publicName: string;
  /**
   * The public port a phone is TOLD, 8443 or 10000, and 0 when none is chosen.
   * A confirmed one that is later held refuses rather than moving, which is
   * Phase 313's rule 2 carried to the port a phone is now told. The door's own
   * LOCAL port is ephemeral and is not a field: a phone never learns it.
   */
  readonly publicPort: number;
  /** Whether the door comes up with the app. */
  readonly bindAtLaunch: boolean;
  /**
   * The routes a person ALLOWED (Phase 333.12, build/p33312/SPEC.md D4, D20):
   * the hash agrees to them, and a build that answers more makes the rest
   * wait. A phase that adds a route therefore moves no hash; the new route is
   * not answered until a person reads lines that name it and allows them. An
   * id this build no longer has may be here: it stays allowed and hashed, and
   * is not served.
   */
  readonly routes: readonly string[];
  /** Every phone allowed to ask. */
  readonly phones: readonly PocketPhoneFields[];
  /**
   * Whether Tortie tells the allowed phones, through Apple, when a session
   * starts waiting on the person (Phase 314). Hashed, so turning it on moves
   * the hash and the door and the push both refuse until a person confirms
   * again: it sends his session and project names to a vendor.
   */
  readonly pushAlerts: boolean;
  /**
   * PHASE 378 (build/p378/SPEC.md D4): every invite open now, each a SLOT his
   * press on Share agreed to ahead of time for one Mac, and NEVER its secret
   * (`Omit` of it, so no hashed list needs one). Absent and empty are one
   * agreement: {@link canonicalPocketText} emits no row for either, so a door
   * with no invite hashes byte for byte as it shipped, and a caller written
   * before this phase, which names no invites, still describes that door.
   */
  readonly invites?: readonly PocketInviteFields[];
}

/**
 * How each field is turned into hash input.
 *
 * The mapped type covers EVERY key of {@link PocketExecutionFields}, so a field
 * added to that type without a line here is a compile error rather than a field
 * that silently falls out of the hash. `../machines/confirm.ts` states the rule
 * and this is the same rule; Phase 83 added a field to that gate through
 * exactly this route and the compile error is what asked for its line.
 */
type Normalizers = {
  readonly [K in keyof PocketExecutionFields]-?: (
    value: PocketExecutionFields[K]
  ) => unknown;
};

const NORMALIZE: Normalizers = {
  funnelProgram: (v) => v,
  tailnet: (v) => v,
  publicName: (v) => v,
  publicPort: (v) => v,
  bindAtLaunch: (v) => v,
  // Sorted, so the order this build happens to declare them in is not part of
  // the agreement. Adding one still moves the hash, which is the point.
  routes: (v) => [...v].sort(),
  // Sorted by the derived id, and every field of every phone is emitted. A
  // phone whose client key or label moved is a different agreement.
  // PHASE 377 (build/p377/SPEC.md D5): a row with no scope is the parent's
  // 7-tuple EXACTLY, so no phone's hash moves; a scoped row appends its scope
  // as `[project, level, agent]`, so a scope planted or changed is a different
  // agreement. Never an element for "no scope", which would move every hash.
  // PHASE 378 (build/p378/SPEC.md D2): the scope appends all five of its keys,
  // its stored routes and the invite it came through with the three it had.
  phones: (v) =>
    [...v]
      .sort((a, b) => (a.id < b.id ? -1 : 1))
      .map((p) =>
        p.scope === undefined
          ? [p.id, p.label, p.signingKey, p.exchangeKey, p.clientKey, p.pushToken, p.pushEnvironment]
          : [
              p.id,
              p.label,
              p.signingKey,
              p.exchangeKey,
              p.clientKey,
              p.pushToken,
              p.pushEnvironment,
              [p.scope.project, p.scope.level, p.scope.agent, [...p.scope.routes], p.scope.invite]
            ]
      ),
  pushAlerts: (v) => v,
  // PHASE 378 (D4): each open invite is one slot, sorted by its id, and every
  // fact his press read: the folder, its name, the level, the routes, the agent
  // and the end minute ({@link inviteTupleOf}). Never what the link carries:
  // that is not a fact he agreed to, it is what lets the agreement be used.
  invites: (v) =>
    [...(v ?? [])]
      .sort((a, b) => (a.id < b.id ? -1 : 1))
      .map((i) => inviteTupleOf(i))
};

/**
 * Names the algorithm, so a record written by an older build fails loudly.
 *
 * `v2` since Phase 314, because the canonical text changed shape: the switch
 * and each phone's token and environment joined it. `v3` since Phase 330: the
 * bind address and the port left, the Funnel program, the tailnet, the public
 * name and the public port joined, and every phone's address became its client
 * key. A record written under an older algorithm reads as `changed`, which
 * asks again, and that is the safe direction.
 */
export const POCKET_EXECUTION_HASH_ALGORITHM = 'sha256-pocket-exec-v3';

/**
 * The prefix on the record key AND on the hash input id, for the reason
 * `MACHINE_CONFIRM_ID_PREFIX` carries both: neither half is load bearing alone.
 */
export const POCKET_CONFIRM_ID_PREFIX = 'pocket:';

/** There is one door, so there is one record key. */
export const POCKET_CONFIRM_RECORD_KEY = `${POCKET_CONFIRM_ID_PREFIX}door`;

/** Everything an unconfigured door has. */
export const EMPTY_POCKET_FIELDS: PocketExecutionFields = {
  funnelProgram: '',
  tailnet: '',
  publicName: '',
  publicPort: 0,
  bindAtLaunch: false,
  routes: POCKET_ROUTE_IDS,
  phones: [],
  pushAlerts: false,
  invites: []
};

/**
 * The text that is hashed. Exported so a test can read what was covered.
 *
 * PHASE 378 (build/p378/SPEC.md D4): the `invites` row is OMITTED while no
 * invite is open, absent or empty alike, so a door with none hashes byte for
 * byte as it shipped (row A1). The mapped type still forces its line.
 */
export function canonicalPocketText(fields: PocketExecutionFields): string {
  const keys = (Object.keys(NORMALIZE) as (keyof PocketExecutionFields)[]).sort();
  const rows: [string, unknown][] = [['id', POCKET_CONFIRM_RECORD_KEY]];
  for (const key of keys) {
    if (key === 'invites' && (fields.invites ?? []).length === 0) continue;
    const normalize = NORMALIZE[key] as (value: unknown) => unknown;
    rows.push([key, normalize(fields[key])]);
  }
  return `${POCKET_EXECUTION_HASH_ALGORITHM}\n${JSON.stringify(rows)}`;
}

/** The hash a confirmation is bound to. */
export function pocketExecutionHash(fields: PocketExecutionFields): string {
  return createHash('sha256').update(canonicalPocketText(fields)).digest('hex');
}

// ---------------------------------------------------------------------------
// What the person reads
// ---------------------------------------------------------------------------

/**
 * The exact sentence {@link confirmPocketDoor} demands.
 *
 * It is a sentence rather than `true` so that it cannot be produced by a
 * default, by a spread, or by an options object passed through from somewhere
 * else. The type is the literal, so a wrong string is a compile error as well
 * as a refusal at runtime.
 *
 * IT IS SUPPLIED IN MAIN, by the handler a person's click reaches. It is never
 * sent from the renderer and never read from a file, so the sentence means "a
 * person pressed the button in Tortie" and cannot mean anything else.
 */
export const POCKET_CONFIRM_ACKNOWLEDGEMENT =
  'a person read what this door will answer and allowed it';

/** Everything the gate needs from the person who agreed. */
export interface PocketConfirmConsent {
  readonly acknowledgement: typeof POCKET_CONFIRM_ACKNOWLEDGEMENT;
  /** The lines the person actually read, which is the sheet they saw. */
  readonly linesRead: readonly string[];
  /** The hash the sheet was drawn from. */
  readonly hashRead: string;
}

export interface PocketDoorSummary {
  readonly hash: string;
  readonly algorithm: string;
  /** The lines a person reads, and they are exactly the hashed facts. */
  readonly lines: readonly string[];
  /** {@link POCKET_CONFIRM_WARNING}, carried so no sheet can omit it. */
  readonly warning: string;
}

/**
 * What each write lets an allowed phone do, in the words the line says it
 * (Phase 317, build/p317/SPEC.md §5.6; Phase 318, build/p318/SPEC.md §5.1.7;
 * Phase 337, build/p337/SPEC.md D35). Keyed by the closed write list, so a
 * write added to it without its clause here is a compile error rather than a
 * route the lines never mention.
 *
 * `keys` says what typing means plainly: a key can run a command in a shell,
 * exactly as it can at the desk (his ruling 3, "Every key, including Ctrl-C").
 *
 * EXPORTED SINCE PHASE 333.12 (build/p33312/SPEC.md §5.4) so the gate that
 * holds the route ledger (`./route-ledger.ts`) to it can read it. An id's
 * clause is part of its meaning: it is never edited, only a new id added.
 *
 * `start` (Phase 346, build/p346/SPEC.md D3) names the reach to other
 * machines, because a start may run on one. It is said after `keys`, and only
 * once a person allowed it: the lines name only the allowed routes, so a
 * store that never allowed it reads and hashes as it did before.
 *
 * `remove` and `paste` (Phase 348, build/p348/SPEC.md D32) are said after
 * `start`, in that order, the same way. `paste` says "on this Mac" because a
 * paste reaches sessions on this Mac only in this phase (D22): a clause never
 * widens under its id, so a later far paste takes a route of its own.
 *
 * `rename` (Phase 349, build/p349/SPEC.md D10) is said after `paste`, the
 * same way. Once committed its words never change under this id.
 */
export const WRITE_CLAUSES: Readonly<Record<PocketWriteRouteId, string>> = Object.freeze({
  end: 'end a session',
  choose: 'answer a numbered question',
  say: 'send a session one message',
  keys: 'type into any session as you would at this Mac',
  start: 'start a session in a project open in Tortie, on this Mac or another machine',
  remove: 'remove a session that has ended',
  paste: 'paste text into a session on this Mac',
  rename: 'rename a session'
});

/**
 * The clauses as one list, the way the line says them (Phase 318): commas
 * between all but the last two, and ` and ` before the last. One clause is
 * itself; none is the empty string.
 */
function clauseListOf(clauses: readonly string[]): string {
  const last = clauses[clauses.length - 1];
  if (last === undefined) return '';
  if (clauses.length === 1) return last;
  return `${clauses.slice(0, -1).join(', ')} and ${last}`;
}

/**
 * PHASE 379 (build/p379/SPEC.md D13): the words an Orchestrator invite's line
 * and an Orchestrator device's line add, once, at their end: his press is the
 * consent for the shared folder too, so the line he reads says so.
 */
const SHARED_FOLDER_CLAUSE = ' and use its shared folder';

/**
 * PHASE 380 (build/p380/SPEC.md D3, D19): the words a line names its agent
 * with, the ONE helper both hashed lines ask: `Claude Code` for
 * {@link POCKET_DEVICE_AGENT}, so every line drawn before this phase is drawn
 * byte for byte, and `agent` for {@link POCKET_EVERY_AGENT}.
 *
 * PHASE 380.1 (build/p3801/SPEC.md D3): `agent and shell` for {@link
 * POCKET_EVERY_AGENT_AND_SHELL}, so the line his press agrees to, the raise
 * line among them, names his shells. The other two answers do not move.
 */
export function agentWordsOf(agent: PocketDeviceAgent): string {
  if (agent === POCKET_EVERY_AGENT_AND_SHELL) return 'agent and shell';
  return agent === POCKET_EVERY_AGENT ? 'agent' : 'Claude Code';
}

/**
 * PHASE 382 (build/p382/SPEC.md D4): the words a line names the files routes
 * with, the ONE composer both hashed lines ask: `files and history` when the
 * stored routes hold all five (`./device-scope.ts`'s `holdsFilesRoutes`), and
 * `''` otherwise, so every line without them is drawn byte for byte as before.
 * The share line reads `…sessions, files and history of…` and a scoped device's
 * `…sessions in <folder>, and read its files and history`.
 */
export function filesWordsOf(routes: readonly string[]): string {
  return holdsFilesRoutes(routes) ? 'files and history' : '';
}

/**
 * PHASE 377 (build/p377/SPEC.md §5, D6): the one line a scoped device draws,
 * its hashed facts in words. The agent's words are {@link agentWordsOf}'s
 * (Claude Code's before Phase 380, and every Orchestrator device's); the level
 * is the scope's, in his two words.
 *
 * PHASE 379 (build/p379/SPEC.md D13): a device whose stored scope holds the
 * four peer routes ({@link isOrchestratorScope}) adds that it may use the
 * folder's shared folder. Every other device's line is the one it drew.
 */
function scopedDeviceLine(phone: PocketPhoneFields, scope: PocketDeviceScope): string {
  const reach = scope.level === 'read' ? 'read' : 'read and write to';
  return `Allows "${phone.label}", key ${pairFingerprint(
    phone.signingKey,
    phone.exchangeKey,
    phone.clientKey
  )}, to ${reach} the ${agentWordsOf(scope.agent)} sessions in ${scope.project}${isOrchestratorScope(scope) ? SHARED_FOLDER_CLAUSE : ''}${filesClauseOf(scope.routes)}`;
}

/** PHASE 382 (D4): a scoped device's files clause, `''` without the five. */
function filesClauseOf(routes: readonly string[]): string {
  const words = filesWordsOf(routes);
  return words === '' ? '' : `, and read its ${words}`;
}

/** The day a share line names, by `Date#getDay`, in English whatever the Mac's language (D3). */
const SHARE_LINE_DAYS = Object.freeze(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']);

/**
 * PHASE 378 (build/p378/SPEC.md D3; research 148 §3.1): the ONE line an open
 * invite draws, the line his press on Make link agrees to. It names the folder
 * as stored, because two projects can share a name (case L1), and the end
 * minute as stored, in this Mac's local time on a 24-hour clock, because the
 * end IS a whole minute and nothing is let in at or after the minute he read
 * (case E1). The hash covers the end, never this rendering of it, so a move to
 * another time zone redraws the line and asks nothing again.
 *
 * PHASE 379 (build/p379/SPEC.md D13): an Orchestrator invite, the one whose
 * stored routes hold the four peer routes, adds `and use its shared folder`
 * before the full stop. A Sessions invite's line is the one it drew.
 *
 * PHASE 380 (build/p380/SPEC.md D3): the agent's words are {@link
 * agentWordsOf}'s, so an every-agent invite reads `your agent sessions` and a
 * Claude Code one its line byte for byte. Since Phase 380.1 (D3) a `'*+shell'`
 * invite reads `agent and shell sessions`, with no `your` before it: two words
 * more and one fewer, so the share sheet after Make link stays within his
 * brief's 37 words (the Phase 380.1 fix round). The `'claude'` and `'*'` lines
 * keep `your` and are 0.122.0's byte for byte.
 */
export function shareLineOf(invite: PocketInviteFields): string {
  const end = new Date(invite.end);
  const two = (n: number): string => String(n).padStart(2, '0');
  const day = SHARE_LINE_DAYS[end.getDay()] ?? '';
  const orchestrator = holdsOrchestratorRoutes(invite.routes);
  const whose = invite.agent === POCKET_EVERY_AGENT_AND_SHELL ? '' : 'your ';
  // PHASE 382 (D4): a link made with the box names its files and history.
  const files = filesWordsOf(invite.routes);
  return (
    `Lets the first Mac that opens your link before ${day} ${two(end.getHours())}:${two(end.getMinutes())} ` +
    `read ${whose}${agentWordsOf(invite.agent)} sessions${files === '' ? '' : `, ${files}`} of ${invite.name} (${invite.project})${orchestrator ? SHARED_FOLDER_CLAUSE : ''}.`
  );
}

/** Read the door as the lines a person is asked to agree to. Pure. */
export function describePocketDoor(
  fields: PocketExecutionFields
): PocketDoorSummary {
  const lines: string[] = [];
  lines.push(
    `Answers on the internet at https://${fields.publicName}:${String(
      fields.publicPort
    )}, through Tailscale Funnel on ${fields.tailnet}`
  );
  lines.push(`Publishes it with ${fields.funnelProgram}`);
  lines.push(
    fields.bindAtLaunch
      ? 'Starts answering when Tortie starts'
      : 'Answers only after you turn it on'
  );
  lines.push(`Answers these and nothing else: ${[...fields.routes].sort().join(', ')}`);
  // PHASE 317: what the writes in that list let a phone do, in words, DERIVED
  // from the hashed route list through the compiled map and in the closed
  // list's order, so "the lines are exactly the hashed facts" holds for it too.
  // PHASE 318 joins them as a list (`clauseListOf`).
  const clauses = POCKET_WRITE_ROUTE_IDS.filter((id) => fields.routes.includes(id)).map((id) => WRITE_CLAUSES[id]);
  if (clauses.length > 0) lines.push(`Lets an allowed phone ${clauseListOf(clauses)}`);
  lines.push(
    fields.pushAlerts
      ? 'Tells your phone through Apple when a session starts waiting on you, never what it asks, and nothing while this Mac sleeps'
      : 'Tells your phone nothing through Apple'
  );
  for (const phone of [...fields.phones].sort((a, b) => (a.id < b.id ? -1 : 1))) {
    // PHASE 377 (build/p377/SPEC.md D6): a scoped device is ONE line, in the
    // same sorted place, naming its level and its folder, and never an Alerts
    // line (it holds no token, D4). A row with no scope is the parent's.
    if (phone.scope !== undefined) {
      lines.push(scopedDeviceLine(phone, phone.scope));
      continue;
    }
    lines.push(
      `Allows the phone "${phone.label}", key ${pairFingerprint(
        phone.signingKey,
        phone.exchangeKey,
        phone.clientKey
      )}`
    );
    if (phone.pushToken.length > 0) {
      lines.push(
        `Alerts for "${phone.label}" go through Apple (${phone.pushEnvironment}), device ${pushTokenDigest(
          phone.pushToken
        ).slice(0, 8)}`
      );
    }
  }
  if (fields.phones.length === 0) lines.push('Allows no phone yet');
  // PHASE 378 (D3, D4): each open invite's one line, after the device lines,
  // in the hash's order. A door with no invite draws exactly what it drew.
  for (const invite of [...(fields.invites ?? [])].sort((a, b) => (a.id < b.id ? -1 : 1))) {
    lines.push(shareLineOf(invite));
  }
  return {
    hash: pocketExecutionHash(fields),
    algorithm: POCKET_EXECUTION_HASH_ALGORITHM,
    lines,
    warning: POCKET_CONFIRM_WARNING
  };
}

// ---------------------------------------------------------------------------
// The state of the door
// ---------------------------------------------------------------------------

export type PocketConfirmState = 'confirmed' | 'never' | 'changed' | 'unknown';

export interface PocketConfirmRowStatus {
  readonly state: PocketConfirmState;
  readonly hash: string;
  readonly confirmedHash: string | null;
  readonly confirmedAt: number | null;
  readonly lines: readonly string[];
  /** One sentence saying why the door may not answer. Null when it may. */
  readonly refusal: string | null;
}

function neverConfirmedRefusal(): string {
  return (
    'Tortie will not publish this door, because nobody has confirmed ' +
    'this door. Read what it will answer and confirm it in Tortie first. ' +
    'Nothing is listening.'
  );
}

function changedRefusal(): string {
  return (
    'Tortie will not publish this door, because this door changed ' +
    'after you confirmed it. Read the change and confirm it again if it is ' +
    'what you want. Nothing is listening.'
  );
}

function sealUnknownRefusal(): string {
  return (
    'Tortie could not read its record of what you confirmed, so it will not ' +
    'publish this door. Nothing is listening.'
  );
}

/** The records, read fresh on every call. See ../config/confirm-record.ts. */
function readState(): ReturnType<typeof readConfirmRecords> {
  return readConfirmRecords(POCKET_EXECUTION_HASH_ALGORITHM);
}

/**
 * What is on record for the door, against its fields as they are right now.
 *
 * Reads the record file. Binds nothing, and cannot: there is no socket in this
 * module. The order of the checks is the machine gate's order, for the same
 * reasons: the seal, then the record, then the hash.
 */
export function pocketConfirmStatus(fields: PocketExecutionFields): PocketConfirmRowStatus {
  const summary = describePocketDoor(fields);
  const state = readState();
  const row = state.rows[POCKET_CONFIRM_RECORD_KEY];
  const base = {
    hash: summary.hash,
    lines: summary.lines,
    confirmedHash: row?.hash ?? null,
    confirmedAt: row?.at ?? null
  };
  if (!state.sealKnown) {
    return { ...base, state: 'unknown', refusal: sealUnknownRefusal() };
  }
  if (row === undefined) {
    return { ...base, state: 'never', refusal: neverConfirmedRefusal() };
  }
  if (row.hash !== summary.hash) {
    return { ...base, state: 'changed', refusal: changedRefusal() };
  }
  return { ...base, state: 'confirmed', refusal: null };
}

/** The gate. Throws when the door may not answer, returns nothing when it may. */
export function assertPocketDoorMayBind(fields: PocketExecutionFields): void {
  const status = pocketConfirmStatus(fields);
  if (status.refusal !== null) {
    throw gmuxError('INVALID_INPUT', status.refusal);
  }
}

// ---------------------------------------------------------------------------
// Recording an agreement
// ---------------------------------------------------------------------------

type ConfirmListener = () => void;
let confirmListeners: ConfirmListener[] = [];

/** Fire `cb` after the door's confirmation is recorded or withdrawn. */
export function onPocketConfirmationChanged(cb: ConfirmListener): () => void {
  confirmListeners.push(cb);
  return () => {
    confirmListeners = confirmListeners.filter((one) => one !== cb);
  };
}

function fireConfirmationChanged(): void {
  for (const cb of [...confirmListeners]) {
    try {
      cb();
    } catch (err) {
      // A WORD and never what the error said (`conformance:pocket` G1, Phase
      // 317): an error's own text can carry whatever it was handed.
      pocketLog.warn(
        `a pocket confirmation listener threw: ${err instanceof Error ? err.name : typeof err}`
      );
    }
  }
}

/**
 * Record that a person agreed to the door as these fields describe it: the
 * only way one is written over lines a person read. {@link narrowPocketDoor}
 * is the other (Phase 333.12), and it can only take away.
 *
 * Refuses when the acknowledgement is not exact, and when the fields moved
 * between the sheet being drawn and the person pressing the button. Returns
 * null when the OS keystore cannot seal the record, because a confirmation the
 * next load would refuse would make the product lie about what it will do.
 */
export function confirmPocketDoor(
  fields: PocketExecutionFields,
  consent: PocketConfirmConsent
): ConfirmRecord | null {
  if (consent.acknowledgement !== POCKET_CONFIRM_ACKNOWLEDGEMENT) {
    throw gmuxError(
      'INVALID_INPUT',
      'A door is confirmed by a person, not by a file. Pass ' +
        'POCKET_CONFIRM_ACKNOWLEDGEMENT exactly. Nothing was confirmed.'
    );
  }
  const summary = describePocketDoor(fields);
  if (consent.hashRead !== summary.hash) {
    throw gmuxError(
      'INVALID_INPUT',
      'Tortie did not confirm this door, because it changed after it was ' +
        'shown. Read it again and confirm what it says now. Nothing was ' +
        'confirmed.'
    );
  }
  const record: ConfirmRecord = {
    id: POCKET_CONFIRM_RECORD_KEY,
    hash: summary.hash,
    algorithm: summary.algorithm,
    at: Date.now(),
    lines: [...consent.linesRead]
  };
  const rows = { ...readState().rows, [POCKET_CONFIRM_RECORD_KEY]: record };
  if (!writeConfirmRecords(rows)) {
    pocketLog.warn(
      'the OS keystore is unavailable, so the confirmation for the phone ' +
        'door could not be recorded. It was not written.'
    );
    return null;
  }
  fireConfirmationChanged();
  return record;
}

/**
 * Is `after` the door `before` with exactly one thing TAKEN AWAY, and nothing
 * else moved? (Phase 333.12, build/p33312/SPEC.md D11b.) Exactly two shapes
 * are a subtraction: one phone gone with every other field equal, or the
 * alerts switched from on to off with every other field equal. Compared by
 * the hashed text itself ({@link canonicalPocketText}), so a field that is
 * hashed can never move under a narrowing unseen. A phone added, a route
 * added, alerts turned on or any other field moved is not one.
 *
 * PHASE 378 (build/p378/SPEC.md D15) adds two shapes, each compared by the
 * hashed text the same way: (a) one invite gone, the Cancel or the expiry of a
 * link nobody used; (b) one held device lowered from Read and write to Read,
 * its stored routes narrowed to the read list ({@link loweredScopeOf}). A
 * level raised, an invite added, a device added, two invites gone at once or a
 * lowering that keeps its routes is never one.
 *
 * PHASE 380.1 (build/p3801/SPEC.md D5) adds ONE shape, compared the same way:
 * (c) one held device's shells taken away, its stored agent `'*+shell'` in
 * `before` and `'*'` in `after` ({@link shellsTakenFrom}), every other field
 * equal. Never the reverse, never to or from `'claude'`, never two devices at
 * once, and never beside any other field moved. Phase 380's `'*'` to
 * `'claude'` stays NOT one. No shipping press writes shape (c) yet.
 */
export function isPocketSubtraction(before: PocketExecutionFields, after: PocketExecutionFields): boolean {
  const kept = new Set(after.phones.map((p) => p.id));
  const gone = before.phones.filter((p) => !kept.has(p.id));
  if (gone.length === 1 && after.phones.length === before.phones.length - 1) {
    const goneId = gone[0]?.id;
    const less: PocketExecutionFields = { ...before, phones: before.phones.filter((p) => p.id !== goneId) };
    return canonicalPocketText(less) === canonicalPocketText(after);
  }
  if (before.pushAlerts && !after.pushAlerts) {
    return canonicalPocketText({ ...before, pushAlerts: false }) === canonicalPocketText(after);
  }
  // PHASE 378 (D15 a): one invite gone, everything else equal.
  const openBefore = before.invites ?? [];
  const openAfter = after.invites ?? [];
  const stillOpen = new Set(openAfter.map((i) => i.id));
  const closed = openBefore.filter((i) => !stillOpen.has(i.id));
  if (closed.length === 1 && openAfter.length === openBefore.length - 1) {
    const closedId = closed[0]?.id;
    return (
      canonicalPocketText({ ...before, invites: openBefore.filter((i) => i.id !== closedId) }) ===
      canonicalPocketText(after)
    );
  }
  // PHASE 378 (D15 b): one held device lowered to Read, everything else equal.
  const lowered = after.phones.filter(
    (p) =>
      p.scope?.level === 'read' &&
      before.phones.some((b) => b.id === p.id && b.scope !== undefined && b.scope.level !== 'read')
  );
  if (lowered.length === 1 && after.phones.length === before.phones.length) {
    const lowerId = lowered[0]?.id ?? '';
    return (
      canonicalPocketText({ ...before, phones: devicesWithScope(before.phones, lowerId, loweredScopeOf) ?? [] }) ===
      canonicalPocketText(after)
    );
  }
  // PHASE 380.1 (D5 c): one held device's shells taken away, everything else
  // equal; the other direction is never one.
  const narrowed = after.phones.filter(
    (p) =>
      p.scope?.agent === POCKET_EVERY_AGENT &&
      before.phones.some((b) => b.id === p.id && b.scope?.agent === POCKET_EVERY_AGENT_AND_SHELL)
  );
  if (narrowed.length === 1 && after.phones.length === before.phones.length) {
    const narrowId = narrowed[0]?.id ?? '';
    return (
      canonicalPocketText({ ...before, phones: devicesWithScope(before.phones, narrowId, shellsTakenFrom) ?? [] }) ===
      canonicalPocketText(after)
    );
  }
  return false;
}

/**
 * PHASE 378 (build/p378/SPEC.md D15, D16): the stored rows with ONE held
 * device's scope replaced by `scopeOf` of it, {@link loweredScopeOf} for a
 * lowering (a subtraction, no press) or `raisedScopeOf` for a raise
 * (only over a person's press), every other row as it was. Null when no held
 * device has that id: a phone has no level to move. One of the two places a
 * stored row is given a scope, beside {@link joinedDeviceOf}.
 */
export function devicesWithScope(
  phones: readonly PocketPhoneFields[],
  id: string,
  scopeOf: (scope: PocketDeviceScope) => PocketDeviceScope
): readonly PocketPhoneFields[] | null {
  const row = phones.find((p) => p.id === id);
  if (row === undefined || row.scope === undefined) return null;
  const scope = scopeOf(row.scope);
  return phones.map((p) => (p.id === id ? { ...p, scope } : p));
}

/**
 * Record the door NARROWED, with no second press (Phase 333.12, D11b): the
 * agreement on file was over `before`, and `after` is `before` with one phone
 * gone or the alerts turned off ({@link isPocketSubtraction}). A subtraction
 * needs no human, because everything it agrees to a person already agreed
 * to; it can never widen what is answered, and it never names a route the
 * record did not.
 *
 * Null, with nothing written, unless the seal is known AND the record on file
 * is exactly `before`'s hash: a door that was not confirmed before the press is
 * not confirmed after it. Its callers were `PocketHost.removePhone` and
 * `PocketHost.setPushAlerts` (`conformance:pocket` AR8); since Phase 378 also
 * an invite cancelled or expired (`./invites.ts`, D8, D13) and a held device
 * lowered (`PocketHost`'s level press, D16), the two shapes D15 added.
 */
export function narrowPocketDoor(before: PocketExecutionFields, after: PocketExecutionFields): ConfirmRecord | null {
  if (!isPocketSubtraction(before, after)) return null;
  const state = readState();
  if (!state.sealKnown) return null;
  const row = state.rows[POCKET_CONFIRM_RECORD_KEY];
  if (row === undefined || row.hash !== pocketExecutionHash(before)) return null;
  const summary = describePocketDoor(after);
  const record: ConfirmRecord = {
    id: POCKET_CONFIRM_RECORD_KEY,
    hash: summary.hash,
    algorithm: summary.algorithm,
    at: Date.now(),
    lines: [...summary.lines]
  };
  if (!writeConfirmRecords({ ...state.rows, [POCKET_CONFIRM_RECORD_KEY]: record })) {
    pocketLog.warn(
      'the OS keystore is unavailable, so the narrowed confirmation for the ' +
        'phone door could not be recorded. It was not written.'
    );
    return null;
  }
  fireConfirmationChanged();
  return record;
}

/** One open invite as its slot in the hash, the tuple {@link NORMALIZE} emits for it (D4). */
function inviteTupleOf(invite: PocketInviteFields): unknown[] {
  return ['invite-v1', invite.id, invite.project, invite.name, invite.level, [...invite.routes], invite.agent, invite.end];
}

/**
 * PHASE 378 (build/p378/SPEC.md D9; research 148 §3.2): is `after` the door
 * `before` with ONE invite spent by ONE device, and nothing else? This is the
 * one shape a join may record with no press, and it is narrower than his press
 * on Share, which agreed to it ahead of time:
 *
 *   - `invite` is an invite `before` holds, every hashed fact of it as agreed;
 *   - `device` is new to the door by its id and by its client key, its id the
 *     one its own signing key derives ({@link phoneIdOf}), so nothing chose it;
 *     it carries no alert address, and its scope, read whole, is exactly the
 *     invite's: its folder, Read, the invite's agent, the invite's stored
 *     routes, and that invite's id;
 *   - `after` is `before` with that invite gone and that device added, compared
 *     by the hashed text ({@link canonicalPocketText}), so no other field moves.
 *
 * Twelve near widenings are refused, each a row of `p378-invite.test.ts` A12:
 * Read and write, another folder, another agent, no scope (a phone), an alert
 * address, two devices, alerts switched, a route added to the door, the invite
 * kept, a chosen id, a wider route list, another invite named. PHASE 380
 * (build/p380/SPEC.md D4) adds three, rows 13 to 15: an every-agent device over
 * a Claude Code invite, a Claude Code device over an every-agent invite, and an
 * every-agent invite beside a peer route. PHASE 380.1 (build/p3801/SPEC.md D4)
 * adds three, rows 16 to 18: a `'*+shell'` device over a `'*'` invite (a link
 * made at 0.122.0 replayed as the new value), a `'*'` device over a
 * `'*+shell'` invite, and a `'*+shell'` invite beside a peer route. Pure.
 */
export function isPocketFulfilment(
  before: PocketExecutionFields,
  after: PocketExecutionFields,
  invite: PocketInviteFields,
  device: PocketPhoneFields
): boolean {
  const open = before.invites ?? [];
  const agreed = open.find((i) => i.id === invite.id);
  if (agreed === undefined || JSON.stringify(inviteTupleOf(agreed)) !== JSON.stringify(inviteTupleOf(invite))) return false;
  if (invite.level !== 'read') return false;
  // PHASE 380 (D4), 380.1 (D1, D2): one of the three literals, and never any
  // agent but Claude Code beside a peer route.
  if (!isPocketDeviceAgent(invite.agent)) return false;
  if (invite.agent !== POCKET_DEVICE_AGENT && holdsAnyOrchestratorRoute(invite.routes)) return false;
  // PHASE 382 (D2): the files routes all five or none, never beside a peer route.
  if (!filesRoutesWhole(invite.routes)) return false;
  if (device.id !== phoneIdOf(device.signingKey)) return false;
  if (device.pushToken !== '' || device.pushEnvironment !== '') return false;
  const scope = device.scope === undefined ? null : pocketDeviceScopeOf(device.scope);
  if (scope === null) return false;
  // PHASE 380 (D4): the device's agent is the invite's, exactly.
  const want = [invite.project, 'read', invite.agent, [...invite.routes], invite.id];
  const held = [scope.project, scope.level, scope.agent, [...scope.routes], scope.invite];
  if (JSON.stringify(held) !== JSON.stringify(want)) return false;
  if (before.phones.some((p) => p.id === device.id || p.clientKey === device.clientKey)) return false;
  const expected: PocketExecutionFields = {
    ...before,
    invites: open.filter((i) => i.id !== invite.id),
    phones: [...before.phones, device]
  };
  return canonicalPocketText(expected) === canonicalPocketText(after);
}

/**
 * PHASE 378 (D9): record a JOIN, the one writer that widens the door with no
 * press. Only {@link isPocketFulfilment}'s one shape, and only over the record
 * that is on file NOW: the seal known and the record's hash exactly `before`'s,
 * re-read here, so it is a compare-and-swap and a door changed since cannot be
 * joined over. The record's lines are `after`'s, as a narrowing's are (the
 * fifth rule this phase changes: `ConfirmRecord.lines` holds the lines after
 * the join, not lines a person read), and its time is `now`, the join's.
 *
 * Its one caller is `./invites.ts`'s present path, between the certificate and
 * the one store write, `PocketPairing.allow`'s order (`conformance:pocket`
 * SP2). Null, with nothing written, otherwise.
 */
export function fulfilPocketDoor(
  before: PocketExecutionFields,
  after: PocketExecutionFields,
  invite: PocketInviteFields,
  device: PocketPhoneFields,
  now: number
): ConfirmRecord | null {
  if (!isPocketFulfilment(before, after, invite, device)) return null;
  const state = readState();
  if (!state.sealKnown) return null;
  const row = state.rows[POCKET_CONFIRM_RECORD_KEY];
  if (row === undefined || row.hash !== pocketExecutionHash(before)) return null;
  const summary = describePocketDoor(after);
  const record: ConfirmRecord = {
    id: POCKET_CONFIRM_RECORD_KEY,
    hash: summary.hash,
    algorithm: summary.algorithm,
    at: now,
    lines: [...summary.lines]
  };
  if (!writeConfirmRecords({ ...state.rows, [POCKET_CONFIRM_RECORD_KEY]: record })) {
    pocketLog.warn('the OS keystore is unavailable, so a join could not be recorded. It was not written.');
    return null;
  }
  fireConfirmationChanged();
  return record;
}

/**
 * The door's record as it is on file now (Phase 378): `sealKnown` false while
 * the record cannot be read yet. `./invites.ts` keeps it beside an invite as
 * the record that invite's press replaced (D8), so a Cancel can put it back.
 */
export function pocketRecordOnFile(): { readonly sealKnown: boolean; readonly record: ConfirmRecord | null } {
  const state = readState();
  return { sealKnown: state.sealKnown, record: state.rows[POCKET_CONFIRM_RECORD_KEY] ?? null };
}

/**
 * PHASE 378 (D5, D8, D9): write a record Tortie kept BACK, AS IT WAS, with no
 * press: the record before a Share whose store write failed, the record before
 * a join whose store write failed, and the record an invite's press replaced,
 * when that invite is cancelled or expires. Only when it names EXACTLY the
 * door as it now stands (`back.hash` is `fieldsNow`'s hash), so it re-asserts
 * an agreement a person gave over these very fields and can never widen; and
 * only over the record it expects on file (`onFile`, compare-and-swap), so it
 * never rolls back a press that came between. Written field by field in the
 * record's own order, so the record file is byte for byte what it was before
 * the Share (row A9). False, with nothing written, otherwise.
 */
export function restorePocketRecord(fieldsNow: PocketExecutionFields, back: ConfirmRecord, onFile: string): boolean {
  if (back.id !== POCKET_CONFIRM_RECORD_KEY || back.algorithm !== POCKET_EXECUTION_HASH_ALGORITHM) return false;
  if (back.hash !== pocketExecutionHash(fieldsNow)) return false;
  const state = readState();
  if (!state.sealKnown) return false;
  const row = state.rows[POCKET_CONFIRM_RECORD_KEY];
  if (row === undefined || row.hash !== onFile) return false;
  const restored: ConfirmRecord = {
    id: back.id,
    hash: back.hash,
    algorithm: back.algorithm,
    at: back.at,
    lines: [...back.lines]
  };
  if (!writeConfirmRecords({ ...state.rows, [POCKET_CONFIRM_RECORD_KEY]: restored })) {
    pocketLog.warn('the OS keystore is unavailable, so a kept confirmation could not be written back. It was not written.');
    return false;
  }
  fireConfirmationChanged();
  return true;
}

/** Drop the door's confirmation, so it stops answering and asks again. */
export function forgetPocketDoor(): void {
  const rows = { ...readState().rows };
  if (rows[POCKET_CONFIRM_RECORD_KEY] === undefined) return;
  delete rows[POCKET_CONFIRM_RECORD_KEY];
  writeConfirmRecords(rows);
  fireConfirmationChanged();
}

// ---------------------------------------------------------------------------
// The keys, and the store that holds them
// ---------------------------------------------------------------------------

/** The third seal prefix, beside the settings danger seal and the confirm one. */
export const POCKET_STORE_SEAL_PREFIX = 'gmux-pocket-store-v1:';

/** Tortie's own long-lived keys for this door. */
export interface PocketIdentity {
  readonly signPublic: string;
  readonly signPrivate: KeyObject;
  readonly exchangePublic: string;
  readonly exchangePrivate: KeyObject;
}

interface SealedIdentity {
  readonly signPrivate: string;
  readonly exchangePrivate: string;
}

/**
 * What the last successful Tailscale read said about this Mac (Phase 330).
 *
 * OBSERVATIONS, NOT CHOICES. Writing them confirms nothing: they are what the
 * hashed fields are computed from when this run has not read Tailscale yet, so
 * a relaunch with Tailscale off hashes to the door a person confirmed rather
 * than to one with no name, and Phase 314's push, which reads the confirmed
 * fields and never the socket, keeps going. A read that answers different facts
 * replaces them, which moves the hash, and the gate asks again. None of them is
 * a secret, and the store is sealed.
 */
export interface PocketTailnetFacts {
  readonly funnelProgram: string;
  readonly tailnet: string;
  readonly publicName: string;
}

/**
 * The Mac's public name answered from the internet, for this tailnet, name and
 * port (Phase 332, build/p332/SPEC.md §4.10).
 *
 * AN OBSERVATION, like {@link PocketTailnetFacts}, and NOT HASHED: writing it
 * confirms nothing and starts nothing. It decides only whether a pairing code
 * may be shown yet, and the phone must still be matched and allowed on the
 * Mac. It counts only while it equals the door's current fields, through
 * {@link nameConfirmedCounts}, so a moved field stops it counting without
 * anyone clearing it.
 */
export interface PocketNameConfirmed {
  readonly tailnet: string;
  readonly publicName: string;
  readonly publicPort: number;
}

/** What `<userData>/gmux/pocket.json` holds, once the seal is opened. */
export interface PocketStore {
  readonly identity: SealedIdentity;
  readonly phones: readonly PocketPhoneFields[];
  /**
   * The public port, 8443 or 10000, and 0 when none has been chosen (Phase
   * 330). Written only by the press that confirms it — the switch turned on,
   * and Allow — and never by a launch.
   */
  readonly publicPort: number;
  /** The last successful Tailscale read's facts, or null before the first. */
  readonly tailnetFacts: PocketTailnetFacts | null;
  readonly bindAtLaunch: boolean;
  readonly enabled: boolean;
  /** The push switch (Phase 314). A hashed field; see {@link PocketExecutionFields}. */
  readonly pushAlerts: boolean;
  /**
   * The sha256 of every device token Apple said is no longer good, oldest first
   * and at most {@link POCKET_DEAD_TOKEN_MEMORY} (Phase 314).
   *
   * NOT HASHED, on purpose: it can only NARROW where a person's words go, and
   * a subtraction needs no human. Hashing it would switch the door off on
   * every 410. The digest and never the token, so the list itself names no
   * address at Apple.
   */
  readonly deadPushTokens: readonly string[];
  /**
   * The public name answered for these fields (Phase 332), or null: ask again.
   * An OBSERVATION beside {@link tailnetFacts}, never hashed; see
   * {@link PocketNameConfirmed}. Cleared by a read that asks Tailscale's
   * approval, by a start that waited on it, and by a switch-on round that
   * answers no. The switch's off write KEEPS it (the fix round): the next
   * switch-on asks once and shows Pair meanwhile, as the build before this
   * phase did.
   */
  readonly nameConfirmed: PocketNameConfirmed | null;
  /**
   * The routes a person ALLOWED (Phase 333.12, build/p33312/SPEC.md D1, D2),
   * sorted, or null: absent, or not whole, which reads as the eleven every
   * 0.111.x Mac answered (`LEGACY_ALLOWED_ROUTES`). Read back WHOLE OR NOT AT
   * ALL through `allowedRoutesOf`, inside the seal, and written only by
   * `PocketHost.confirmDoor`, after its record, to the routes the lines it
   * recorded named. An older Mac drops it on its next write, because the
   * reader rebuilds the store field by field, and then the eleven apply: never
   * wider than what was confirmed.
   */
  readonly allowedRoutes: readonly string[] | null;
  /**
   * PHASE 378 (build/p378/SPEC.md D7, D8): every open invite, each with its
   * one-use secret and the record its press replaced. SEALED with the rest of
   * the store, and the only place an invite's secret is ever written. ABSENT
   * while none is open: read back only when the key holds one, and written only
   * then ({@link writePocketStore}), so a store with none is sealed byte for
   * byte as the parent sealed it, and an older Tortie, which never reads the
   * key, drops it at its next write: a downgrade loses the link, never widens.
   */
  readonly invites?: readonly PocketStoredInvite[];
  /**
   * PHASE 378 (D11): what each join observed, one row per joined Mac: when it
   * joined (Settings' "Joined today at 16:02", which survives a relaunch), the
   * challenge it proved itself over, the certificate it was handed, and until
   * when that certificate is served again to its own key alone. NEVER HASHED:
   * nothing here decides what the door answers. Absent while no Mac has
   * joined, and written only then.
   */
  readonly joins?: readonly PocketJoinRow[];
  /**
   * PHASE 378'S FIX ROUND (build/p378/SPEC.md D17, §As built): a Remove of the
   * LAST phone or Mac forgets the door, as before this phase, but an open
   * invite DEFERS that forget, because the link he has not cancelled needs the
   * door. This says one is owed: written `true` by that Remove, in the same
   * write as the row it removed, and taken out by any write that holds a
   * device again. When a Cancel or an invite's end then leaves no phone, no
   * Mac and no invite, the host forgets the door as the Remove would have, so
   * the order of the two presses no longer decides whether a door stays
   * published for nobody. NEVER HASHED: it only ever closes. Absent while
   * nothing is owed, and written only then, so a phone-only store is sealed
   * byte for byte as the parent sealed it; an older Tortie drops it.
   */
  readonly forgetWhenEmpty?: true;
}

/** How many dropped device tokens are remembered. Oldest go first. */
export const POCKET_DEAD_TOKEN_MEMORY = 64;

/**
 * Is this a token's digest: sha256, 64 lowercase hex?
 *
 * Written as a length and a character class rather than as one fixed-width hex
 * pattern, because that pattern is exactly the hook server's token-in-a-path
 * matcher, which `conformance:pocket` A2 refuses anywhere in this domain. A
 * digest in a sealed file is not a secret in a URL, and the rule is not
 * loosened to say so.
 */
export function isPushTokenDigest(value: unknown): value is string {
  return typeof value === 'string' && value.length === 64 && /^[0-9a-f]+$/.test(value);
}

/** The dead list as the store may hold it: digests only, newest 64 kept. */
function deadTokensOf(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(isPushTokenDigest).slice(-POCKET_DEAD_TOKEN_MEMORY);
}

/**
 * The digest a device token is known by everywhere it is not being sent to:
 * the dead list, the sheet's `device` line and the push engine's drop. sha256
 * of the lowercase hex, lowercase hex.
 */
export function pushTokenDigest(token: string): string {
  return createHash('sha256').update(token, 'utf8').digest('hex');
}

/**
 * One place a push goes (Phase 314). MAIN ONLY: it carries the token, which is
 * never logged and never in any answer to the renderer, so this type lives here
 * and nowhere under `src/shared/`.
 */
export interface PocketPushDestination {
  readonly phoneId: string;
  /** Never logged, never in any answer to the renderer. */
  readonly token: string;
  readonly environment: 'development' | 'production';
  /** sha256(token) hex; the only form stored in `deadPushTokens`. */
  readonly tokenDigest: string;
}

/**
 * `<userData>/gmux/pocket.json`, a sibling of the confirmation record.
 *
 * The inner `gmux/` directory is one of the identifiers live data is bound to
 * (CLAUDE.md, Phase 16.5). It stays `gmux` and is not "finished off".
 */
export function pocketStorePath(): string {
  return join(app.getPath('userData'), 'gmux', 'pocket.json');
}

/**
 * Read the store. The WHOLE payload is sealed, so a file an agent writes
 * carries nothing: a forged, truncated or foreign blob proves nothing, covers
 * nothing, and reads as no store at all.
 *
 * `sealKnown` false means the app is not ready or the keystore is unavailable,
 * so the answer is not known YET and the caller must ask again rather than
 * remember the safe answer for the whole run.
 */
export function readPocketStore(): {
  store: PocketStore | null;
  sealKnown: boolean;
  /**
   * How many phone rows were dropped WHOLE on this read (Phase 330): every row
   * with no valid client key, which is every row Phase 316 wrote. The sheet
   * says those phones must pair again. Rows under `phones` alone (Phase 377):
   * a scoped row dropped is one warning word, never this count, whose
   * sentence is about Phase 316's rows.
   */
  droppedPhones: number;
} {
  let raw: unknown = null;
  try {
    raw = JSON.parse(readFileSync(pocketStorePath(), 'utf8'));
  } catch {
    // Missing or corrupt. Nothing is stored, which allows nothing and is never
    // repaired in place.
  }
  const blob =
    raw !== null && typeof raw === 'object'
      ? (raw as Record<string, unknown>)['sealed']
      : undefined;
  const opened = openSealedText(POCKET_STORE_SEAL_PREFIX, blob);
  if (opened === null) return { store: null, sealKnown: false, droppedPhones: 0 };
  if (opened.length === 0) return { store: null, sealKnown: true, droppedPhones: 0 };
  try {
    const parsed = JSON.parse(opened) as PocketStore;
    if (
      parsed === null ||
      typeof parsed !== 'object' ||
      typeof parsed.identity?.signPrivate !== 'string' ||
      typeof parsed.identity?.exchangePrivate !== 'string'
    ) {
      return { store: null, sealKnown: true, droppedPhones: 0 };
    }
    const rows: readonly unknown[] = Array.isArray(parsed.phones) ? parsed.phones : [];
    const phones = phoneRowsOf(rows);
    // PHASE 377 (build/p377/SPEC.md D3, D4): the devices held to a scope, read
    // AFTER the phones and only from their own key, which 0.118.0 never reads.
    // One list in memory, phones first; `droppedPhones` stays the phones'.
    const scoped = scopedPhoneRowsOf((parsed as { scopedPhones?: unknown }).scopedPhones, phones);
    // PHASE 378 (build/p378/SPEC.md D7, D11): the open invites and the joins,
    // each from its own key and each row whole or dropped with one word. A key
    // that holds none leaves the store without it, as the writer does.
    const invites = inviteRowsOf((parsed as { invites?: unknown }).invites);
    const joins = joinRowsOf((parsed as { joins?: unknown }).joins, scoped);
    return {
      store: {
        identity: parsed.identity,
        phones: scoped.length === 0 ? phones : [...phones, ...scoped],
        // A port that is not one the door may publish on is no choice at all.
        // Phase 316's `port` (8823) is not read: the phone is never told a
        // local port again.
        publicPort: isPublicPort(parsed.publicPort) ? parsed.publicPort : 0,
        tailnetFacts: tailnetFactsOf((parsed as { tailnetFacts?: unknown }).tailnetFacts),
        bindAtLaunch: parsed.bindAtLaunch === true,
        enabled: parsed.enabled === true,
        pushAlerts: parsed.pushAlerts === true,
        deadPushTokens: deadTokensOf((parsed as { deadPushTokens?: unknown }).deadPushTokens),
        nameConfirmed: nameConfirmedOf((parsed as { nameConfirmed?: unknown }).nameConfirmed),
        allowedRoutes: allowedRoutesOf((parsed as { allowedRoutes?: unknown }).allowedRoutes),
        ...(invites.length === 0 ? {} : { invites }),
        ...(joins.length === 0 ? {} : { joins }),
        // PHASE 378'S FIX ROUND (D17): the forget a Remove deferred, read as the
        // literal true or not at all.
        ...((parsed as { forgetWhenEmpty?: unknown }).forgetWhenEmpty === true ? { forgetWhenEmpty: true as const } : {})
      },
      sealKnown: true,
      droppedPhones: rows.length - phones.length
    };
  } catch {
    return { store: null, sealKnown: true, droppedPhones: 0 };
  }
}

/** Is this a port the door may be published on? 8443 or 10000, never 443. */
export function isPublicPort(value: unknown): value is number {
  return typeof value === 'number' && (POCKET_PUBLIC_PORTS as readonly number[]).includes(value);
}

/** The stored facts, or null when any one of them is not a non-empty string. */
function tailnetFactsOf(raw: unknown): PocketTailnetFacts | null {
  if (raw === null || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const funnelProgram = r['funnelProgram'];
  const tailnet = r['tailnet'];
  const publicName = r['publicName'];
  if (typeof funnelProgram !== 'string' || funnelProgram.length === 0) return null;
  if (typeof tailnet !== 'string' || tailnet.length === 0) return null;
  if (typeof publicName !== 'string' || publicName.length === 0) return null;
  return { funnelProgram, tailnet, publicName };
}

/**
 * The stored confirmation (Phase 332), or null when it is not two non-empty
 * strings and a port the door may publish on. Null means ask again, which is a
 * store written before this phase too.
 */
export function nameConfirmedOf(raw: unknown): PocketNameConfirmed | null {
  if (raw === null || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const tailnet = r['tailnet'];
  const publicName = r['publicName'];
  const publicPort = r['publicPort'];
  if (typeof tailnet !== 'string' || tailnet.length === 0) return null;
  if (typeof publicName !== 'string' || publicName.length === 0) return null;
  if (!isPublicPort(publicPort)) return null;
  return { tailnet, publicName, publicPort };
}

/**
 * THE ONE PREDICATE (Phase 332, build/p332/SPEC.md §4.10): does this
 * confirmation count for the door as its fields stand? Only when it names
 * exactly their tailnet, public name and public port. Nothing else compares
 * them, so a moved field stops it counting without anyone clearing it.
 */
export function nameConfirmedCounts(
  confirmed: PocketNameConfirmed | null,
  fields: PocketExecutionFields
): boolean {
  return (
    confirmed !== null &&
    confirmed.tailnet === fields.tailnet &&
    confirmed.publicName === fields.publicName &&
    confirmed.publicPort === fields.publicPort
  );
}

/** What a check of these fields would confirm: {@link nameConfirmedCounts}'s partner. */
export function nameTargetOf(fields: PocketExecutionFields): PocketNameConfirmed {
  return { tailnet: fields.tailnet, publicName: fields.publicName, publicPort: fields.publicPort };
}

/**
 * An invalid phone row is dropped WHOLE, never partially merged and never a
 * crash. CLAUDE.md's second mechanical rule for any overlay type.
 *
 * A row written before Phase 314 has no push fields and reads as a phone that
 * gave no token, `''` and `''`. A row whose push fields are PRESENT and wrong
 * is dropped whole like any other bad row: a token that is not the shape the
 * pairing accepts was not written by the pairing.
 *
 * A row with no valid P-256 `clientKey` is dropped whole too (Phase 330), and
 * that is every row Phase 316 wrote: such a phone never presented a client key,
 * so the door could never admit its handshake, and keeping it would be a phone
 * drawn as paired that can reach nothing. {@link readPocketStore} counts them.
 */
function phoneRowOf(row: unknown): PocketPhoneFields | null {
  if (row === null || typeof row !== 'object') return null;
  // PHASE 377 (build/p377/SPEC.md D4): a row under `phones` that carries a
  // scope is dropped WHOLE, before anything else is read of it. Read as a
  // phone it would reach everything, which is wider than the scope it names;
  // a scoped row is read only from `scopedPhones`, by scopedPhoneRowOf.
  if (Object.prototype.hasOwnProperty.call(row, 'scope')) return null;
  const p = row as Record<string, unknown>;
  const whole =
    typeof p['id'] === 'string' &&
    p['id'].length > 0 &&
    typeof p['label'] === 'string' &&
    typeof p['signingKey'] === 'string' &&
    p['signingKey'].length > 0 &&
    typeof p['exchangeKey'] === 'string' &&
    p['exchangeKey'].length > 0 &&
    isClientKeySpki(p['clientKey']);
  if (!whole) return null;
  const hasToken = p['pushToken'] !== undefined;
  const hasEnvironment = p['pushEnvironment'] !== undefined;
  let push: PushFields | null;
  if (!hasToken && !hasEnvironment) {
    push = NO_PUSH;
  } else if (p['pushToken'] === '' && p['pushEnvironment'] === '') {
    push = NO_PUSH;
  } else {
    push = pushFieldsOf(p['pushToken'], p['pushEnvironment'], false);
  }
  if (push === null) return null;
  return {
    id: p['id'] as string,
    label: p['label'] as string,
    signingKey: p['signingKey'] as string,
    exchangeKey: p['exchangeKey'] as string,
    clientKey: p['clientKey'] as string,
    pushToken: push.pushToken,
    pushEnvironment: push.pushEnvironment
  };
}

function phoneRowsOf(rows: readonly unknown[]): PocketPhoneFields[] {
  const out: PocketPhoneFields[] = [];
  for (const row of rows) {
    const phone = phoneRowOf(row);
    if (phone !== null) out.push(phone);
  }
  return out;
}

/**
 * Why a scoped row was dropped (Phase 377, build/p377/SPEC.md D4): a WORD, and
 * never a value, because a row can carry a folder, a label or a key. `row` is
 * a row whose seven phone fields are not whole (phoneRowOf's checks), `scope`
 * a scope that does not parse, `push` a row carrying a push token or
 * environment, `repeat` an id or client key a row read before it holds.
 */
type ScopedDrop = 'row' | 'scope' | 'push' | 'repeat';

/**
 * One row of `scopedPhones`, or why it is dropped WHOLE (Phase 377, D2, D4).
 * The row's seven phone fields go through {@link phoneRowOf} with its `scope`
 * key taken off, so a scoped row is held to every rule a phone is; then its
 * scope, whole or not at all ({@link pocketDeviceScopeOf}); then THE PUSH
 * RULE: a scoped device is never a push destination (D14), so a row carrying
 * a token or an environment is not one Tortie wrote, and is dropped.
 */
function scopedPhoneRowOf(row: unknown): PocketPhoneFields | ScopedDrop {
  if (row === null || typeof row !== 'object' || Array.isArray(row)) return 'row';
  const { scope: rawScope, ...rest } = row as Record<string, unknown>;
  const phone = phoneRowOf(rest);
  if (phone === null) return 'row';
  const scope = pocketDeviceScopeOf(rawScope);
  if (scope === null) return 'scope';
  if (phone.pushToken !== '' || phone.pushEnvironment !== '') return 'push';
  return { ...phone, scope };
}

/**
 * Every row of `scopedPhones` that is whole, after `phones` (Phase 377, D3,
 * D4). Not an array is no rows. A row whose id or client key repeats one read
 * before it, a phone's or an earlier scoped row's, is dropped: one device
 * must never be two, and a client key is the door's pin. Each drop is ONE
 * warning naming its word.
 */
function scopedPhoneRowsOf(raw: unknown, phones: readonly PocketPhoneFields[]): PocketPhoneFields[] {
  if (!Array.isArray(raw)) return [];
  const ids = new Set(phones.map((p) => p.id));
  const clientKeys = new Set(phones.map((p) => p.clientKey));
  const out: PocketPhoneFields[] = [];
  for (const row of raw as readonly unknown[]) {
    let read = scopedPhoneRowOf(row);
    if (typeof read !== 'string' && (ids.has(read.id) || clientKeys.has(read.clientKey))) read = 'repeat';
    if (typeof read === 'string') {
      pocketLog.warn(`a held device row was dropped: ${read}`);
      continue;
    }
    ids.add(read.id);
    clientKeys.add(read.clientKey);
    out.push(read);
  }
  return out;
}

// ---------------------------------------------------------------------------
// An open invite and a join, as the store keeps them (Phase 378)
// ---------------------------------------------------------------------------

/** The longest name an invite carries, in UTF-16 units: a link's `n` holds at most 64 (D18). */
export const POCKET_INVITE_NAME_MAX = 64;

/**
 * Is this a name an invite may carry, its share line draw and its link say
 * (D3, D18)? The session-name rule's (`@shared/session-names`): already
 * trimmed, not empty, and no control, bidi or line mark and no half of a
 * surrogate pair, so the line a person reads cannot be reordered by it; and at
 * most {@link POCKET_INVITE_NAME_MAX} units.
 */
export function isInviteName(name: unknown): name is string {
  return (
    typeof name === 'string' &&
    name.length <= POCKET_INVITE_NAME_MAX &&
    trimmedSessionName(name) === name &&
    sessionNameRefusal(name) === null
  );
}

/** An invite's secret as stored: the base64url of exactly 16 bytes, in its one spelling. */
function isInviteSecretText(value: unknown): value is string {
  if (typeof value !== 'string' || value.length !== 22) return false;
  const bytes = unb64u(value);
  const canonical = bytes.length === 16 && b64u(bytes) === value;
  bytes.fill(0);
  return canonical;
}

/** An invite's end: a whole epoch minute of 13 digits, the minute the line names (D1, D3, D18). */
export function isInviteEnd(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isSafeInteger(value) &&
    value >= 1_000_000_000_000 &&
    value < 10_000_000_000_000 &&
    value % 60_000 === 0
  );
}

/** Is this a canonical base64url of exactly `bytes` bytes? */
function isB64uOf(value: unknown, bytes: number): value is string {
  if (typeof value !== 'string') return false;
  const decoded = unb64u(value);
  return decoded.length === bytes && b64u(decoded) === value;
}

/** The keys a stored invite has, sorted: exactly these (D1, D7, D8). */
const INVITE_KEYS = ['agent', 'beforeShare', 'end', 'id', 'level', 'name', 'project', 'routes', 'secret'] as const;

/** The keys a kept record has, sorted: `../config/confirm-record.ts`'s five. */
const RECORD_KEYS = ['algorithm', 'at', 'hash', 'id', 'lines'] as const;

/** The keys a join row has, sorted: exactly these (D11). */
const JOIN_KEYS = ['at', 'cert', 'challenge', 'device', 'until'] as const;

/** Does a plain object hold exactly these own keys, sorted? */
function hasExactKeys(raw: unknown, keys: readonly string[]): raw is Record<string, unknown> {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return false;
  const own = Object.keys(raw).sort();
  return own.length === keys.length && own.every((key, i) => key === keys[i]);
}

/** A record an invite keeps (D8), whole, in the record's own key order, or null. */
function keptRecordOf(raw: unknown): ConfirmRecord | null {
  if (!hasExactKeys(raw, RECORD_KEYS)) return null;
  const { id, hash, algorithm, at, lines } = raw;
  if (id !== POCKET_CONFIRM_RECORD_KEY) return null;
  if (!isLowerHex(hash, 64)) return null;
  if (typeof algorithm !== 'string' || algorithm.length === 0) return null;
  if (typeof at !== 'number' || !Number.isFinite(at)) return null;
  if (!Array.isArray(lines) || !lines.every((l) => typeof l === 'string')) return null;
  return { id, hash, algorithm, at, lines: [...(lines as string[])] };
}

/**
 * D1, D7: one stored invite, whole, or null. Exactly its nine keys; its secret
 * the base64url of 16 bytes and its id THE ONE THAT SECRET DERIVES
 * ({@link inviteIdOf}), so nothing chose it; a folder a scope may hold; a name
 * {@link isInviteName} accepts; Read, Claude Code, (Phase 380, D2) every agent
 * or (Phase 380.1, D1) every agent and the folder's shells, never anything but
 * Claude Code beside a peer route (380.1 D2), and a stored copy of routes a
 * scope may hold; a whole end minute; and the record its press replaced.
 * Anything else is not an invite Tortie wrote.
 */
export function pocketInviteOf(raw: unknown): PocketStoredInvite | null {
  if (!hasExactKeys(raw, INVITE_KEYS)) return null;
  const { id, secret, project, name, level, agent, end } = raw;
  if (!isInviteSecretText(secret)) return null;
  const bytes = unb64u(secret);
  const derived = inviteIdOf(bytes);
  bytes.fill(0);
  if (id !== derived) return null;
  if (!isPocketScopeProject(project) || !isInviteName(name)) return null;
  if (level !== 'read') return null;
  if (!isPocketDeviceAgent(agent)) return null;
  const routes = pocketScopeRoutesOf(raw['routes']);
  if (routes === null || !isInviteEnd(end)) return null;
  // PHASE 380 (D2), 380.1 (D2): Orchestrator stays Claude Code's.
  if (agent !== POCKET_DEVICE_AGENT && holdsAnyOrchestratorRoute(routes)) return null;
  // PHASE 382 (D2): the files routes all five or none, never beside a peer route.
  if (!filesRoutesWhole(routes)) return null;
  const beforeShare = keptRecordOf(raw['beforeShare']);
  if (beforeShare === null) return null;
  // In the order the press writes one (`./invites.ts`), so a store read back
  // and written again is sealed as the same bytes.
  // The literal read, never a re-derived one (Phase 380, D2).
  return { id: derived, project, name, level: 'read', routes, agent, end, secret, beforeShare };
}

/**
 * D11: one join row, whole, or null. Exactly its five keys; the device's id 32
 * lowercase hex; the join's time; the challenge it proved over, 32 bytes; the
 * certificate it was handed, base64url DER; and the end of its re-serve, never
 * before the join.
 */
export function pocketJoinRowOf(raw: unknown): PocketJoinRow | null {
  if (!hasExactKeys(raw, JOIN_KEYS)) return null;
  const { device, at, challenge, cert, until } = raw;
  if (!isLowerHex(device, 32)) return null;
  if (typeof at !== 'number' || !Number.isSafeInteger(at) || at < 0) return null;
  if (!isB64uOf(challenge, 32)) return null;
  if (typeof cert !== 'string' || cert.length === 0 || cert.length > 8192) return null;
  if (b64u(unb64u(cert)) !== cert) return null;
  if (typeof until !== 'number' || !Number.isSafeInteger(until) || until < at) return null;
  return { device, at, challenge, cert, until };
}

/**
 * Every open invite of the store's `invites` (D7), each whole or dropped WHOLE
 * with one warning word and no value: `row` for one that is not an invite
 * Tortie wrote, `repeat` for an id read before it. Not an array is none.
 */
function inviteRowsOf(raw: unknown): PocketStoredInvite[] {
  if (!Array.isArray(raw)) return [];
  const out: PocketStoredInvite[] = [];
  for (const row of raw as readonly unknown[]) {
    const read = pocketInviteOf(row);
    const why = read === null ? 'row' : out.some((i) => i.id === read.id) ? 'repeat' : null;
    if (read === null || why !== null) {
      pocketLog.warn(`an invite was dropped: ${why ?? 'row'}`);
      continue;
    }
    out.push(read);
  }
  return out;
}

/**
 * Every join of the store's `joins` (D11), each whole or dropped WHOLE with one
 * warning word: `row`, `repeat` for a device read before it, or `device` for a
 * device no held row is: a join belongs to a joined Mac, and Remove takes it.
 */
function joinRowsOf(raw: unknown, held: readonly PocketPhoneFields[]): PocketJoinRow[] {
  if (!Array.isArray(raw)) return [];
  const out: PocketJoinRow[] = [];
  for (const row of raw as readonly unknown[]) {
    const read = pocketJoinRowOf(row);
    const why =
      read === null
        ? 'row'
        : out.some((j) => j.device === read.device)
          ? 'repeat'
          : held.some((p) => p.id === read.device)
            ? null
            : 'device';
    if (read === null || why !== null) {
      pocketLog.warn(`a join was dropped: ${why ?? 'row'}`);
      continue;
    }
    out.push(read);
  }
  return out;
}

/**
 * PHASE 378 (D9): the device a join adds, from what the joining Mac presented
 * and the invite it spent: its id derived from its own signing key, its label
 * and keys as presented, no alert address, and a scope that is exactly the
 * invite's (its folder, Read, the invite's agent since Phase 380 (D4), the
 * invite's stored routes and that invite's id). One of the two places a stored row is given a scope, beside
 * {@link devicesWithScope}. {@link isPocketFulfilment} holds what it makes.
 */
export function joinedDeviceOf(presented: PocketPresentation, invite: PocketInviteFields): PocketPhoneFields {
  const scope: PocketDeviceScope = Object.freeze({
    project: invite.project,
    level: 'read',
    agent: invite.agent,
    routes: Object.freeze([...invite.routes]),
    invite: invite.id
  });
  return {
    id: phoneIdOf(presented.signingKey),
    label: presented.label,
    signingKey: presented.signingKey,
    exchangeKey: presented.exchangeKey,
    clientKey: presented.clientKey,
    pushToken: '',
    pushEnvironment: '',
    scope
  };
}

/**
 * PHASE 378 (D4): the door's fields with one more invite open: what Make link
 * draws, hashes and records. The invite's hashed facts alone, never its
 * secret.
 */
export function fieldsWithInvite(fields: PocketExecutionFields, invite: PocketInviteFields): PocketExecutionFields {
  return { ...fields, invites: [...(fields.invites ?? []), inviteFieldsOf(invite)] };
}

/** PHASE 378 (D4): an invite's hashed facts, copied field by field, so no secret rides along. */
export function inviteFieldsOf(invite: PocketInviteFields): PocketInviteFields {
  return {
    id: invite.id,
    project: invite.project,
    name: invite.name,
    level: invite.level,
    routes: invite.routes,
    agent: invite.agent,
    end: invite.end
  };
}

// ---------------------------------------------------------------------------
// The device token, and its one door in
// ---------------------------------------------------------------------------

/** A phone's push fields, together or not at all. */
interface PushFields {
  readonly pushToken: string;
  readonly pushEnvironment: '' | 'development' | 'production';
}

const NO_PUSH: PushFields = { pushToken: '', pushEnvironment: '' };

/**
 * A device token: hex of 32 to 256 characters (research 128 §5; Apple's own
 * "hexadecimal bytes"). Case is folded to lowercase on the way in, so one token
 * has one spelling and one digest.
 */
const PUSH_TOKEN_RE = /^[0-9a-fA-F]{32,256}$/;

/**
 * A token and its environment, or null when either is wrong.
 *
 * BOTH OR NEITHER. A token with no environment cannot be addressed, because
 * the host is chosen from the environment, and an environment with no token
 * addresses nothing. `fold` is true for what a phone presented, which may
 * spell its hex in either case and is folded to lowercase, and false for a
 * stored row, which Tortie wrote in lowercase and which is dropped if it is not.
 */
function pushFieldsOf(token: unknown, environment: unknown, fold: boolean): PushFields | null {
  if (typeof token !== 'string' || !PUSH_TOKEN_RE.test(token)) return null;
  if (!fold && token !== token.toLowerCase()) return null;
  if (environment !== 'development' && environment !== 'production') return null;
  return { pushToken: token.toLowerCase(), pushEnvironment: environment };
}

/**
 * What a presentation's `apt` and `ape` say, or null when the presentation must
 * be refused WHOLE (Phase 314). Neither key present is a phone that asks for no
 * alerts, which is honest and is paired like any other.
 */
function presentedPush(inner: Record<string, unknown>): PushFields | null {
  const hasToken = Object.prototype.hasOwnProperty.call(inner, 'apt');
  const hasEnvironment = Object.prototype.hasOwnProperty.call(inner, 'ape');
  if (!hasToken && !hasEnvironment) return NO_PUSH;
  return pushFieldsOf(inner['apt'], inner['ape'], true);
}

/**
 * The store as it is sealed (Phase 377, build/p377/SPEC.md D3). With no
 * scoped row it is the store ITSELF, so the plaintext is `JSON.stringify` of
 * what the parent was handed, byte for byte. With one, `phones` holds the rows
 * with no scope and `scopedPhones`, straight after it, the rows with one: an
 * older Tortie never reads that key, so a downgrade drops a scoped device
 * rather than reading it as a phone. The key is written only when it holds a
 * row.
 *
 * PHASE 378 (build/p378/SPEC.md D7, D11): `invites` and `joins` the same way,
 * each written only when it holds a row ({@link storeWithoutEmptyLists}), so a
 * store with no invite open and no Mac joined is still sealed byte for byte as
 * the parent sealed it (row A6), whatever a caller's spread left in it.
 */
function onDiskStoreOf(given: PocketStore): PocketStore | Record<string, unknown> {
  const store = storeWithoutEmptyLists(given);
  const scoped = store.phones.filter((p) => p.scope !== undefined);
  if (scoped.length === 0) return store;
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(store)) {
    if (key === 'phones') {
      out['phones'] = store.phones.filter((p) => p.scope === undefined);
      out['scopedPhones'] = scoped;
    } else if (key !== 'scopedPhones') {
      out[key] = value;
    }
  }
  return out;
}

/**
 * The store with an EMPTY `invites` or `joins` list left out (Phase 378, D7,
 * D11), every other key in its own order; the store itself, the same object,
 * when it holds neither empty list, so nothing a phone-only store is sealed as
 * can move. Since the fix round a `forgetWhenEmpty` key that is not the
 * literal true is left out the same way: only an owed forget is written.
 */
function storeWithoutEmptyLists(store: PocketStore): PocketStore {
  const emptyInvites = store.invites !== undefined && store.invites.length === 0;
  const emptyJoins = store.joins !== undefined && store.joins.length === 0;
  const idleForget = Object.prototype.hasOwnProperty.call(store, 'forgetWhenEmpty') && store.forgetWhenEmpty !== true;
  if (!emptyInvites && !emptyJoins && !idleForget) return store;
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(store)) {
    if ((key === 'invites' && emptyInvites) || (key === 'joins' && emptyJoins) || (key === 'forgetWhenEmpty' && idleForget)) continue;
    out[key] = value;
  }
  return out as unknown as PocketStore;
}

/** The store with no forget owed (Phase 378's fix round, D17): every other key as it was. */
export function storeWithoutForgetOwed(store: PocketStore): PocketStore {
  if (!Object.prototype.hasOwnProperty.call(store, 'forgetWhenEmpty')) return store;
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(store)) if (key !== 'forgetWhenEmpty') out[key] = value;
  return out as unknown as PocketStore;
}

/**
 * Write the whole store, sealed. False when the keystore could not seal it, and
 * in that case nothing is written at all: a store the next load would refuse
 * would make the product lie about which phones it allows.
 */
export function writePocketStore(store: PocketStore): boolean {
  const sealed = sealText(POCKET_STORE_SEAL_PREFIX, JSON.stringify(onDiskStoreOf(store)));
  if (sealed === undefined) return false;
  const path = pocketStorePath();
  // OWNER ONLY, on the directory and on the file. The payload is safeStorage
  // ciphertext behind the login keychain's own ACL, so the mode is not what
  // keeps it secret — but `./tls.ts` writes its sibling at 0o600 and an
  // unexplained asymmetry inside one domain is how the stricter one gets
  // "tidied" to match the looser one. Measured before this was added: 0o644
  // under the operator's umask 022, with the directory at 0755.
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const tmp = `${path}.tmp`;
  writeFileSync(tmp, `${JSON.stringify({ version: 1, sealed }, null, 2)}\n`, {
    encoding: 'utf8',
    mode: 0o600
  });
  renameSync(tmp, path); // atomic on the same volume
  return true;
}

/** Turn a sealed identity back into keys. */
export function openIdentity(sealed: SealedIdentity): PocketIdentity {
  const signPrivate = createPrivateKey({
    key: unb64u(sealed.signPrivate),
    format: 'der',
    type: 'pkcs8'
  });
  const exchangePrivate = createPrivateKey({
    key: unb64u(sealed.exchangePrivate),
    format: 'der',
    type: 'pkcs8'
  });
  return {
    signPrivate,
    exchangePrivate,
    signPublic: b64u(
      createPublicKey(signPrivate).export({ format: 'der', type: 'spki' })
    ),
    exchangePublic: b64u(
      createPublicKey(exchangePrivate).export({ format: 'der', type: 'spki' })
    )
  };
}

/** Mint a fresh identity. Called once, the first time the door is set up. */
export function newIdentity(): { identity: PocketIdentity; sealed: SealedIdentity } {
  const ed = generateKeyPairSync('ed25519');
  const x = generateKeyPairSync('x25519');
  const sealed: SealedIdentity = {
    signPrivate: b64u(ed.privateKey.export({ format: 'der', type: 'pkcs8' })),
    exchangePrivate: b64u(x.privateKey.export({ format: 'der', type: 'pkcs8' }))
  };
  return { identity: openIdentity(sealed), sealed };
}

// ---------------------------------------------------------------------------
// The fingerprint both screens show
// ---------------------------------------------------------------------------

/**
 * Six groups of four hex characters over ALL THREE of the phone's public keys.
 *
 * It covers every key on purpose. A fingerprint of one key alone would be
 * reproducible by anything holding that key, and what the person is being
 * asked is not "is this the key I have" but "are these two ends the two ends I
 * think they are". Since Phase 330 it covers the CLIENT key too (`v2`): the
 * Mac trusts a TLS handshake completed with that key, and a key bound only by
 * a signature the code checks would be a property only the code checks. The
 * six groups a person compares cover every key the Mac will trust. It is a
 * hash of public material and is not a secret.
 */
export function pairFingerprint(
  signingKey: string,
  exchangeKey: string,
  clientKey: string
): string {
  const digest = createHash('sha256')
    .update(`tortie-pocket-fp-v2\n${signingKey}\n${exchangeKey}\n${clientKey}`)
    .digest('hex');
  return (digest.slice(0, 24).match(/.{4}/g) ?? []).join(' ');
}

/** The phone's id, DERIVED from its signing key so nobody chooses it. */
export function phoneIdOf(signingKey: string): string {
  return createHash('sha256')
    .update(`tortie-pocket-id-v1\n${signingKey}`)
    .digest('hex')
    .slice(0, 32);
}

/**
 * Does a device HELD to a scope (Phase 377) sign with this key? Its id is the
 * key's own ({@link phoneIdOf}), so this asks the one row that key can be.
 * Phase 378's fix round: what the phone window refuses (ESC1).
 */
function heldDevice(phones: readonly PocketPhoneFields[], signingKey: string): boolean {
  const id = phoneIdOf(signingKey);
  return phones.some((p) => p.id === id && p.scope !== undefined);
}

/**
 * The pin the door process admits a handshake by (Phase 330): base64url of
 * sha256 over the client key's SPKI DER. The door computes the same digest
 * over `getPeerX509Certificate().publicKey`'s SPKI export, which is why a
 * client key is accepted only in its canonical form ({@link isClientKeySpki}).
 */
export function clientKeyPinOf(clientKey: string): string {
  return b64u(createHash('sha256').update(unb64u(clientKey)).digest());
}

/**
 * THE PINS THE DOOR PROCESS CHECKS, one per paired device (Phase 330), each
 * saying `files: true` exactly when its device's stored scope holds the five
 * files routes (Phase 382's third round, his ruling of 2026-12-08, "Redesign:
 * own line"; build/p382/SPEC.md D23): only such a device may hold a files line,
 * counted apart from its source's four. Main's `postPins` and every test that
 * stands a door up compose them here, so the door and its tests read one rule.
 */
export function doorPinsOf(phones: readonly PocketPhoneFields[]): DoorPin[] {
  return phones.map((p) =>
    holdsFilesRoutes(p.scope?.routes ?? []) ? { phoneId: p.id, spkiSha256: clientKeyPinOf(p.clientKey), files: true } : { phoneId: p.id, spkiSha256: clientKeyPinOf(p.clientKey) }
  );
}

/**
 * Is this a client key: a P-256 SubjectPublicKeyInfo, base64url, in its one
 * spelling, the uncompressed point (`./tls.ts`'s `isP256SpkiDer`)?
 *
 * The canonical form is REQUIRED rather than normalised, because the pin is a
 * hash of these bytes: one key must have one pin.
 */
export function isClientKeySpki(value: unknown): value is string {
  if (typeof value !== 'string' || value.length === 0 || value.length > 256) return false;
  const der = unb64u(value);
  // One spelling of the base64url too: a string that decodes to the right
  // bytes but is not their encoding would be two phones' worth of one key.
  if (b64u(der) !== value) return false;
  return isP256SpkiDer(der);
}

// ---------------------------------------------------------------------------
// The pairing window
// ---------------------------------------------------------------------------

/**
 * How long a window lives. A few minutes, and one shot.
 *
 * STILL THREE MINUTES in Phase 330, although his measurement (build/p330/
 * SPEC.md M5) found the public name took about eight to resolve the first
 * time: the entry refuses a longer window inside this phase, and the change is
 * owed as its own entry. The phone says why a first scan fails, and the Mac
 * says to press Pair again.
 */
export const POCKET_PAIRING_WINDOW_MS = 3 * 60_000;

/**
 * The QR's version. v:2 pinned the key rather than the certificate (Phase
 * 316); v:3 carries the public name and port and no tailnet key (Phase 330).
 */
export const POCKET_QR_VERSION = 3;

/**
 * The QR's `fp`: sha256 over the door's SubjectPublicKeyInfo, base64url, from
 * the colon-separated hex `./tls.ts` hands out. Null for anything that is not
 * exactly 32 bytes, so a malformed fingerprint can never become a pin.
 */
export function spkiPinOf(publicKeyFingerprint: string | null): string | null {
  if (publicKeyFingerprint === null) return null;
  const hex = publicKeyFingerprint.replace(/:/g, '');
  if (!/^[0-9a-fA-F]{64}$/.test(hex)) return null;
  return b64u(Buffer.from(hex, 'hex'));
}

const NO_DOOR_TO_PIN =
  'The door is not listening, so there is no key for a phone to pin. Turn ' +
  'the door on and confirm it first. Nothing was opened.';

const NO_PUBLIC_NAME =
  'This door has no public name yet, so there is nothing for a phone to ' +
  'reach. Nothing was opened.';

/**
 * The PHONE window's challenge, base64url: HKDF-SHA256 over the one-shot
 * secret, with an empty salt and the phone's own challenge info. Only something
 * that read the QR can derive it, and a signature over it proves the presenter
 * holds the signing key it names (Phase 330, SPEC §4.7.2). Since Phase 378 the
 * derivation lives in `./door-crypto.ts`, handed the phone's infos here, so an
 * invite's challenge, derived under the share infos, is never this one (D7).
 */
export function pairingChallengeOf(secret: Buffer): string {
  return challengeUnder(secret, PHONE_PAIRING_INFOS);
}

/** What a phone sealed and sent. */
export interface PocketPresentation {
  readonly label: string;
  readonly signingKey: string;
  readonly exchangeKey: string;
  /** `ck`, the P-256 key its TLS handshakes will complete with (Phase 330). */
  readonly clientKey: string;
  /** `apt`, lowercase hex, or `''` when the phone asked for no alerts (Phase 314). */
  readonly pushToken: string;
  /** `ape`, the environment the token was minted in, or `''` with no token. */
  readonly pushEnvironment: '' | 'development' | 'production';
}

/**
 * What `POST /pair` answers (Phase 330). One state, and the phone's client
 * certificate ONLY with `allowed`, only to the phone that was allowed.
 *
 * `pending` may say ONE more thing since Phase 316.5 (research 136): that this
 * Mac can send an alert, `alerts: true`, so the phone asks iOS for alerts only
 * then. Alerts are the Apple push key holder's alone. A Mac that cannot send
 * answers without the field, byte for byte the answer before that phase. The
 * pairing owner never sets it: the host adds it (`./ipc.ts`), because only the
 * host is handed the alerts' port.
 */
export type PocketPairAnswer =
  | { readonly state: 'pending'; readonly alerts?: true }
  | { readonly state: 'refused' }
  | { readonly state: 'allowed'; readonly cert: string };

const REFUSED: PocketPairAnswer = { state: 'refused' };

interface OpenWindow {
  secret: Buffer;
  /**
   * The challenge derived from {@link secret} at open. KEPT PAST THE SHRED
   * until the deadline, because the phone that was allowed proves itself over
   * it once more to be handed its certificate.
   */
  challenge: string;
  expiresAt: number;
  presented: PocketPresentation | null;
  allowed: boolean;
  /**
   * The certificate issued at the allow, base64url DER, or null. Public
   * material, held so every `allowed` answer carries the same bytes, and
   * dropped with the window. Never stored.
   */
  certificate: string | null;
}

/**
 * The pairing window and the phone set, as one owner.
 *
 * It holds the ONE-SHOT secret in memory only. Nothing writes it to disk,
 * nothing logs it, and `cancel`, expiry, the allow and a replacing window all
 * zero it, which is what makes a photographed screen useless after the window
 * shuts. That still holds for THIS window. An invite's secret is the one that
 * is written (Phase 378, build/p378/SPEC.md D7): `./invites.ts` seals it in the
 * store for up to 24 hours, spends it at the first join and drops it at a
 * Cancel or its end. This window never reads one: it derives under the phone's
 * infos alone, so a presentation made for an invite is refused here by
 * construction, and its refusal is what hands that presentation to the
 * invites (D10).
 */
export class PocketPairing {
  private window: OpenWindow | null = null;

  constructor(
    private readonly deps: {
      identity: () => PocketIdentity;
      /** The door's fields as they are right now, WITHOUT the pending phone. */
      fieldsNow: () => PocketExecutionFields;
      /** Persist the phone set after a person allowed one. */
      savePhones: (phones: readonly PocketPhoneFields[]) => boolean;
      /**
       * The QR's `fp`: the listening door's public-key pin, base64url
       * ({@link spkiPinOf}), or null while no door is listening, in which
       * case no window opens.
       */
      publicKeyPin: () => string | null;
      /**
       * Issue the allowed phone's client certificate over its client key,
       * base64url DER, or null when the door has no key to sign with. The
       * owner holds the door, so the owner signs; this module never reads a
       * TLS key.
       */
      issueCertificate: (clientKey: string) => string | null;
      now?: () => number;
    }
  ) {}

  private now(): number {
    return this.deps.now?.() ?? Date.now();
  }

  /** Drop an expired window, so every read below sees one truth. */
  private sweep(): void {
    const w = this.window;
    if (w === null) return;
    // A PRESENTATION NOT YET ALLOWED WHOSE KEY A HELD DEVICE SIGNS WITH BY NOW
    // (Phase 378's fix round, ESC1): a Mac that presented here and then joined
    // by a link with the same key. It is dropped, so the sheet never draws it
    // as a phone and Allow finds no phone waiting; the window stays open.
    if (w.presented !== null && !w.allowed && heldDevice(this.deps.fieldsNow().phones, w.presented.signingKey)) {
      w.presented = null;
    }
    // THE DEADLINE IS THE WHOLE OF IT, and an allowed window is swept like any
    // other. The phone has minutes to ask for its certificate, and afterwards
    // the window is gone, the sheet is idle, and the photographed screen is
    // worth nothing.
    if (this.now() < w.expiresAt) return;
    shred(w);
    this.window = null;
  }

  /**
   * Open a window and answer the QR. Any window already open is replaced.
   *
   * EVERY REFUSAL COMES BEFORE ANYTHING MOVES: no public name and no listening
   * door each leave the window that was open, open, and mint nothing. The
   * order after that is the safety: the old window is shredded, then the new
   * one is made.
   */
  open(): PocketPairingOffer {
    const fields = this.deps.fieldsNow();
    if (fields.publicName.length === 0 || !isPublicPort(fields.publicPort)) {
      throw gmuxError('INVALID_INPUT', NO_PUBLIC_NAME);
    }
    const pin = this.deps.publicKeyPin();
    if (pin === null) throw gmuxError('INVALID_INPUT', NO_DOOR_TO_PIN);
    const identity = this.deps.identity();
    this.cancel();
    const secret = randomBytes(16);
    const expiresAt = this.now() + POCKET_PAIRING_WINDOW_MS;
    this.window = {
      secret,
      challenge: pairingChallengeOf(secret),
      expiresAt,
      presented: null,
      allowed: false,
      certificate: null
    };
    // The key order is `JSON.stringify`'s, in exactly this order (SPEC §4.8.1),
    // and these eight keys are the whole of it: no credential, no address.
    const payload = JSON.stringify({
      v: POCKET_QR_VERSION,
      host: fields.publicName,
      port: fields.publicPort,
      fp: pin,
      dk: identity.signPublic,
      dx: identity.exchangePublic,
      ps: b64u(secret),
      exp: expiresAt
    });
    return { payload, expiresAt };
  }

  /** Shut the window now and destroy the secret. */
  cancel(): void {
    const w = this.window;
    if (w === null) return;
    shred(w);
    this.window = null;
  }

  /** True only inside an open, unexpired window. `/pair` is dead otherwise. */
  windowOpen(): boolean {
    this.sweep();
    return this.window !== null;
  }

  /** Epoch ms the open window shuts, or null. */
  windowDeadline(): number | null {
    this.sweep();
    return this.window?.expiresAt ?? null;
  }

  /**
   * A phone presented itself (Phase 330, SPEC §4.7.3).
   *
   * THE SIGNATURE FIRST, over the window's challenge, under the `ek` the body
   * names: a body that does not prove it holds that signing key is refused
   * before anything is opened, and so is one from outside a window.
   *
   * IT ALLOWS NOTHING. Presenting only puts a name and three public keys in
   * front of the person. The Mac asks them last.
   *
   * IT IS ALSO HOW THE PHONE LEARNS IT WAS ALLOWED, and that is why it is
   * idempotent. Asking again inside the window answers `allowed`, WITH THE
   * CERTIFICATE, to the phone that was allowed and to nothing else: the proof
   * must verify under the allowed phone's own signing key, so a second phone
   * that photographed the same screen, or a stranger replaying a captured
   * body, is refused.
   */
  present(presentation: PocketSealedPresentation): PocketPairAnswer {
    this.sweep();
    const w = this.window;
    if (w === null) return REFUSED;
    if (!isPublicKeyOfType(presentation.ek, 'ed25519')) return REFUSED;
    if (!presentationProofHolds(w.challenge, presentation)) return REFUSED;
    if (w.allowed) {
      if (
        w.presented === null ||
        w.certificate === null ||
        presentation.ek !== w.presented.signingKey
      ) {
        return REFUSED;
      }
      return { state: 'allowed', cert: w.certificate };
    }
    const opened = this.openPresentation(w.secret, presentation);
    if (opened === null) return REFUSED;
    // A second phone during one window replaces the first. The person has not
    // been asked yet, so nothing they agreed to is being overwritten, and the
    // sheet redraws with the fingerprint of whatever is actually in front of
    // it. Two phones cannot both be pending, so the sheet is never ambiguous.
    w.presented = opened;
    return { state: 'pending' };
  }

  private openPresentation(
    secret: Buffer,
    outer: PocketSealedPresentation
  ): PocketPresentation | null {
    try {
      // The seal opened under the PHONE's infos (Phase 378, D7: the bounds,
      // the tag and the JSON as before, moved into `./door-crypto.ts`), so a
      // presentation sealed for an invite never opens in this window.
      const inner = openPresentationWith(secret, PHONE_PAIRING_INFOS, outer);
      if (inner === null || typeof inner !== 'object') return null;
      const label = String(inner['label'] ?? '').slice(0, 64);
      const signingKey = String(inner['ek'] ?? '');
      const exchangeKey = String(inner['xk'] ?? '');
      const clientKey = inner['ck'];
      if (signingKey.length === 0 || exchangeKey.length === 0) return null;
      // THE SEALED KEY IS THE SIGNED KEY. The outer `ek` is what the proof was
      // checked under; the one inside the seal is what the phone is paired as.
      if (signingKey !== outer.ek) return null;
      // The keys must actually BE keys of the kinds this door signs, derives
      // and admits handshakes with, or a later check would be deciding on
      // something nobody checked.
      if (!isPublicKeyOfType(signingKey, 'ed25519')) return null;
      if (!isPublicKeyOfType(exchangeKey, 'x25519')) return null;
      if (!isClientKeySpki(clientKey)) return null;
      // A client key a paired phone already completes handshakes with would
      // make two phones one channel.
      if (this.deps.fieldsNow().phones.some((p) => p.clientKey === clientKey)) return null;
      // A KEY A HELD DEVICE SIGNS WITH IS NEVER A PHONE'S (Phase 378's fix
      // round, lens 2's ESC1; build/p377/SPEC.md D17 left this to the phase
      // that first writes a scope). A Mac that joined by a link, presenting
      // its own signing key here with a fresh client key, would be replaced by
      // its id with an unscoped phone under an Allow whose lines name only
      // "the phone", its Read only line gone unsaid. Refused here as a client
      // key already paired is: a joined Mac changes its level only by his
      // raise, and becomes a phone only by Remove and a pairing anew.
      if (heldDevice(this.deps.fieldsNow().phones, signingKey)) return null;
      // THE DEVICE TOKEN'S ONE DOOR IN (Phase 314). It rides inside this sealed
      // body because the route table is closed and gains no route for it. A
      // token or an environment that is not exactly the shape refuses the
      // WHOLE presentation with the same one word as every other refusal.
      const push = presentedPush(inner);
      if (push === null) return null;
      return {
        label: label.length > 0 ? label : 'A phone',
        signingKey,
        exchangeKey,
        clientKey,
        pushToken: push.pushToken,
        pushEnvironment: push.pushEnvironment
      };
    } catch {
      return null;
    }
  }

  /** What the sheet draws. */
  view(): PocketPairingView {
    this.sweep();
    const w = this.window;
    const warning = POCKET_CONFIRM_WARNING;
    if (w === null) {
      return {
        state: 'idle',
        expiresAt: null,
        label: null,
        fingerprint: null,
        lines: [],
        hash: null,
        warning
      };
    }
    if (w.presented === null) {
      return {
        state: 'waiting',
        expiresAt: w.expiresAt,
        label: null,
        fingerprint: null,
        lines: [],
        hash: null,
        warning
      };
    }
    const next = this.fieldsWithPending();
    const summary = describePocketDoor(next);
    const state: PocketPairingState = w.allowed ? 'allowed' : 'presented';
    return {
      state,
      expiresAt: w.expiresAt,
      label: w.presented.label,
      fingerprint: pairFingerprint(
        w.presented.signingKey,
        w.presented.exchangeKey,
        w.presented.clientKey
      ),
      lines: summary.lines,
      hash: summary.hash,
      warning
    };
  }

  /** The door's fields WITH the phone that is waiting to be allowed. */
  fieldsWithPending(): PocketExecutionFields {
    this.sweep();
    const fields = this.deps.fieldsNow();
    const w = this.window;
    if (w === null || w.presented === null) return fields;
    // The phone a window makes has NO scope (Phase 377, build/p377/SPEC.md
    // D16). Since Phase 378's fix round a held device never stands here: its
    // key is refused when it presents (`openPresentation`), and a presentation
    // whose key a held device took since is dropped (`sweep`), so the filter
    // below replaces a phone's own row alone, as Phase 316 paired it again.
    const phone: PocketPhoneFields = {
      id: phoneIdOf(w.presented.signingKey),
      label: w.presented.label,
      signingKey: w.presented.signingKey,
      exchangeKey: w.presented.exchangeKey,
      clientKey: w.presented.clientKey,
      pushToken: w.presented.pushToken,
      pushEnvironment: w.presented.pushEnvironment
    };
    return {
      ...fields,
      phones: [...fields.phones.filter((p) => p.id !== phone.id), phone]
    };
  }

  /**
   * The person allowed the phone in front of them. This is the LAST step and
   * it happens on the Mac.
   *
   * THE CERTIFICATE IS ISSUED FIRST, before anything is recorded (Phase 330):
   * a door with no key to sign with refuses here, with nothing written, rather
   * than recording a phone that could never be handed a way in. Then it
   * records the confirmation against the hash the sheet was drawn from, and
   * only then persists the phone. That order matters: a phone written before
   * the agreement was recorded would be a phone the next load allows with
   * nothing on record saying anybody agreed to it.
   */
  allow(consent: PocketConfirmConsent): { allowed: boolean; refusal: string | null } {
    this.sweep();
    const w = this.window;
    if (w === null || w.presented === null || w.allowed) {
      return {
        allowed: false,
        refusal:
          'There is no phone waiting to be allowed. Open the pairing window ' +
          'again and scan the code. Nothing was changed.'
      };
    }
    const next = this.fieldsWithPending();
    // THE DOOR PROCESS HOLDS AT MOST DOOR_PINS_MAX PINS (the Phase 330 fix
    // round, lens 1): the wire refuses a start or an update that carries more,
    // and a 65th phone surfaced as a door that "could not open". Refused here,
    // before anything is signed or written, with a sentence that says why.
    // PHASE 378 (build/p378/SPEC.md D10, case B1): every open invite holds a
    // pin's place for the Mac that will spend it, so it is counted beside the
    // phones and the joined Macs, or a 64th phone allowed after a Share would
    // leave the join refused at the pin cap.
    if (next.phones.length + (next.invites ?? []).length > DOOR_PINS_MAX) {
      return {
        allowed: false,
        // THE FIX ROUND (a lens 2 nit): with a link open the sentence names
        // what holds the places, so "64 phones" is never said of fewer phones.
        refusal:
          (next.invites ?? []).length === 0
            ? `Tortie already allows ${String(DOOR_PINS_MAX)} phones, which is all ` +
              'its door holds. Remove one, then pair this one. Nothing was changed.'
            : `Tortie’s door already holds ${String(DOOR_PINS_MAX)} phones, Macs and open links, which is all ` +
              'it holds. Remove one or cancel a link, then pair this one. Nothing was changed.'
      };
    }
    // THE LINES MOVED UNDER THE PRESS (Phase 316.5's fix round). A phone told
    // this Mac can send alerts presents again once iOS answers, now with its
    // alert address, and that moves the hash while the sheet may still show
    // the lines before it. Refused HERE, before anything is signed or written,
    // the way `confirmPocketDoor` below refuses it (a throw, which the sheet
    // draws), but in the pairing card's own words: that one speaks of
    // confirming the door.
    if (consent.acknowledgement === POCKET_CONFIRM_ACKNOWLEDGEMENT && consent.hashRead !== describePocketDoor(next).hash) {
      throw gmuxError(
        'INVALID_INPUT',
        'What this phone would be allowed changed after it was shown. Read ' +
          'it again and allow what it says now. Nothing was changed.'
      );
    }
    const certificate = this.deps.issueCertificate(w.presented.clientKey);
    if (certificate === null) {
      return {
        allowed: false,
        refusal:
          'The door is not listening, so Tortie has nothing to sign this ' +
          'phone’s key with. Nothing was changed.'
      };
    }
    const record = confirmPocketDoor(next, consent);
    if (record === null) {
      return {
        allowed: false,
        refusal:
          'Tortie could not record what you agreed to, so it allowed nothing. ' +
          'Nothing was changed.'
      };
    }
    if (!this.deps.savePhones(next.phones)) {
      // The record is written and the phone is not, which reads as "the details
      // changed" on the next load and asks again. That is the safe direction.
      return {
        allowed: false,
        refusal:
          'Tortie could not save this phone, so it allowed nothing. Nothing ' +
          'was changed.'
      };
    }
    w.allowed = true;
    w.certificate = certificate;
    // The window stays until its deadline so the phone can be handed its
    // certificate, but what it held is spent: the secret goes now. The
    // challenge stays, because the allowed phone proves itself over it again.
    w.secret.fill(0);
    return { allowed: true, refusal: null };
  }
}

/** Zero what a window held. The window object itself is dropped by the caller. */
function shred(w: OpenWindow): void {
  w.secret.fill(0);
  w.certificate = null;
}

// ---------------------------------------------------------------------------
// Every request is signed
// ---------------------------------------------------------------------------
//
// PHASE 378 (build/p378/SPEC.md D29): the request's algorithm, its facts and
// the text a signature covers live in `./door-crypto.ts` now, the one module
// the door and the second Mac's client share; this file re-exports them at
// its top. What follows is the door's own side: the clock, the nonce memory,
// the binding and the verifier.

/**
 * How far a phone's clock may be from this Mac's.
 *
 * A minute rather than a second. A phone that has just come off a plane is a
 * person's ordinary Tuesday, and a refusal a person did not earn is how a
 * control gets removed. A minute is still far too short for a captured request
 * to be worth replaying, and the nonce makes one replay impossible anyway.
 */
export const POCKET_CLOCK_SKEW_MS = 60_000;

/**
 * How many spent nonces are remembered per phone.
 *
 * 512 until Phase 337 (build/p337/SPEC.md D40), which made every Screen poll
 * and every keys write a signed request. A phone on a Screen sends at most four
 * polls a second (a held poll is answered no sooner than 250 ms after it
 * arrived), one more for each keys write's settled answer, and ten keys writes
 * a second: 24 a second, 1,440 in one clock window and 2,880 in the 120 s a
 * skewed clock can stretch it to. So the memory is 4,096, and a phone's own
 * traffic never evicts a nonce still inside its window.
 */
export const POCKET_NONCE_MEMORY = 4_096;

/** The headers a signed request carries. None of them is a secret. */
export const POCKET_HEADERS = {
  phone: 'x-tortie-phone',
  timestamp: 'x-tortie-timestamp',
  nonce: 'x-tortie-nonce',
  signature: 'x-tortie-signature'
} as const;

/** The shared binding for one pairing. Derived, never sent. */
export function pairingBinding(
  identity: PocketIdentity,
  phone: PocketPhoneFields
): string {
  // PHASE 378 (D29): the door's side of `./door-crypto.ts`'s one spelling, the
  // second Mac's client the device's side of it, byte for byte what this was.
  return pairingBindingOf(identity.exchangePrivate, phone.exchangeKey, identity.exchangePublic, phone.exchangeKey);
}

/**
 * Every reason a request is refused. A WORD, and never a value.
 *
 * Phase 330 took out `source-is-door` and `address`: the door binds loopback
 * behind Funnel, so every source is this Mac and an address pins nothing. It
 * added `channel`: the phone a request is signed as is not the phone whose
 * client key completed this connection's handshake.
 */
export type PocketRefusalReason =
  | 'shutdown'
  | 'host'
  | 'route'
  | 'window'
  | 'oversized'
  | 'headers'
  | 'unpaired'
  | 'channel'
  | 'stale'
  | 'replay'
  | 'signature';

/**
 * The four signature headers as the verifier reads them. The door process
 * hands over exactly these and no other header value (SPEC §4.5.2); a plain
 * `IncomingHttpHeaders` is the same shape, which is what the tests pass.
 */
export type PocketSignatureHeaders = {
  readonly [K in (typeof POCKET_HEADERS)[keyof typeof POCKET_HEADERS]]?:
    | string
    | readonly string[]
    | undefined;
};

export type PocketVerdict =
  | { ok: true; phone: PocketPhoneFields }
  | { ok: false; reason: PocketRefusalReason };

/**
 * Does this request come from a phone the person allowed, right now, once?
 *
 * The order is deliberate and each step costs less than the one after it: the
 * headers, then the phone, then the CHANNEL (Phase 330: the phone whose client
 * key completed this connection's handshake must be the phone the request is
 * signed as), then the clock, then the nonce, then the signature. The
 * signature is last because it is the only expensive one, and a request that
 * fails any earlier check never reaches it.
 */
export class PocketRequestVerifier {
  /** phone id → spent nonces, oldest first. */
  private readonly seen = new Map<string, Map<string, number>>();

  constructor(
    private readonly deps: {
      identity: () => PocketIdentity;
      phones: () => readonly PocketPhoneFields[];
      now?: () => number;
    }
  ) {}

  private now(): number {
    return this.deps.now?.() ?? Date.now();
  }

  verify(input: {
    method: string;
    target: string;
    body: Buffer;
    /**
     * The phone id whose pin completed THIS connection's TLS handshake, as the
     * door process reported it, or null for a connection that presented no
     * certificate (admitted only to `POST /pair` inside a window).
     */
    channel: string | null;
    headers: PocketSignatureHeaders;
  }): PocketVerdict {
    const one = (name: (typeof POCKET_HEADERS)[keyof typeof POCKET_HEADERS]): string => {
      const v = input.headers[name];
      return typeof v === 'string' ? v : '';
    };
    const phoneId = one(POCKET_HEADERS.phone);
    const timestamp = one(POCKET_HEADERS.timestamp);
    const nonce = one(POCKET_HEADERS.nonce);
    const signature = one(POCKET_HEADERS.signature);
    if (
      phoneId.length === 0 ||
      timestamp.length === 0 ||
      nonce.length < 16 ||
      nonce.length > 64 ||
      signature.length === 0
    ) {
      return { ok: false, reason: 'headers' };
    }
    const phone = this.deps.phones().find((p) => p.id === phoneId);
    if (phone === undefined) return { ok: false, reason: 'unpaired' };
    // THE CONNECTION IS THE PHONE'S OWN, or nothing is read. Asked straight
    // after the phone is found, before any work a stranger could make cost.
    if (input.channel !== phone.id) return { ok: false, reason: 'channel' };
    const at = Number(timestamp);
    if (!Number.isFinite(at)) return { ok: false, reason: 'headers' };
    if (Math.abs(this.now() - at) > POCKET_CLOCK_SKEW_MS) {
      return { ok: false, reason: 'stale' };
    }
    if (this.spent(phoneId, nonce)) return { ok: false, reason: 'replay' };
    const text = canonicalRequestText({
      method: input.method,
      target: input.target,
      bodySha256: createHash('sha256').update(input.body).digest('hex'),
      timestamp,
      nonce,
      binding: pairingBinding(this.deps.identity(), phone)
    });
    let good = false;
    try {
      good = verifyWith(
        null,
        Buffer.from(text, 'utf8'),
        createPublicKey({
          key: unb64u(phone.signingKey),
          format: 'der',
          type: 'spki'
        }),
        unb64u(signature)
      );
    } catch {
      good = false;
    }
    if (!good) return { ok: false, reason: 'signature' };
    // Spent ONLY after the signature held, so an unsigned flood cannot fill the
    // memory and push a real nonce out of it.
    this.spend(phoneId, nonce, at);
    return { ok: true, phone };
  }

  private spent(phoneId: string, nonce: string): boolean {
    return this.seen.get(phoneId)?.has(nonce) === true;
  }

  private spend(phoneId: string, nonce: string, at: number): void {
    let mine = this.seen.get(phoneId);
    if (mine === undefined) {
      mine = new Map();
      this.seen.set(phoneId, mine);
    }
    mine.set(nonce, at);
    // Bounded. A nonce older than the skew window can never be accepted again
    // anyway, because the clock check refuses it first.
    const floor = this.now() - POCKET_CLOCK_SKEW_MS;
    for (const [key, when] of [...mine]) {
      if (when < floor) mine.delete(key);
    }
    while (mine.size > POCKET_NONCE_MEMORY) {
      const oldest = mine.keys().next().value;
      if (oldest === undefined) break;
      mine.delete(oldest);
    }
  }

  /** Forget everything about one phone. Called when a person removes it. */
  forget(phoneId: string): void {
    this.seen.delete(phoneId);
  }

  /** Forget everything. Called at shutdown, after the door has stopped. */
  clear(): void {
    this.seen.clear();
  }
}

/**
 * Sign a request the way a phone does. Exported for the tests and the scripted
 * hostile client, and it is what lets that client run with no Swift.
 *
 * Nothing in the door calls it: main never holds a phone's private key and
 * never signs anything a phone would send. Since Phase 378 (D29) it is
 * `./door-crypto.ts`'s `signRequest`, the one signer, which the second Mac's
 * client (`../sharing/client.ts`) also calls with the keys IT made at Join;
 * re-exported under this name so no import moved.
 */
export function signAsPhone(privateKey: KeyObject, facts: PocketRequestFacts): string {
  return signRequest(privateKey, facts);
}

/**
 * Seal and sign a presentation the way a phone does (Phase 314, v2 in Phase
 * 330). Exported for the tests, the vectors and the harness, the way
 * {@link signAsPhone} is, and it is what lets a probe pair a phone through the
 * SHIPPING `present` with no Swift.
 *
 * Nothing in the door calls it: main never seals a presentation for a phone, it
 * only opens one, and it never holds a phone's private key. `offerPayload` is
 * the QR's own bytes, whose `ps` is the one-shot secret both the seal key and
 * the challenge are derived from, under the PHONE's infos. It answers the
 * `POST /pair` BODY, whose keys are sorted: `{"ct","ek","iv","sig","tag"}`,
 * and the inner JSON's keys are sorted too (SPEC §4.7.2). Since Phase 378
 * (D29) the sealing is `./door-crypto.ts`'s `sealPresentationWith`, byte for
 * byte what this wrote before (`p378-invite.test.ts` A18).
 */
export function sealPresentationAsPhone(
  offerPayload: string,
  presentation: PocketPresentedKeys,
  signingPrivateKey: KeyObject
): Buffer {
  const offer = JSON.parse(offerPayload) as Record<string, unknown>;
  const secret = unb64u(String(offer['ps'] ?? ''));
  return sealPresentationWith(secret, PHONE_PAIRING_INFOS, presentation, signingPrivateKey);
}

/**
 * One allowed phone, as the sheet draws it. Nothing here is a secret, and the
 * device token is NOT here: `alerts` says only whether the phone has one that
 * is live, dropped, or none at all (Phase 314).
 */
export function phoneView(
  phone: PocketPhoneFields,
  addedAt: number,
  deadTokens: ReadonlySet<string> = new Set()
): PocketPhoneView {
  return {
    id: phone.id,
    label: phone.label,
    fingerprint: pairFingerprint(phone.signingKey, phone.exchangeKey, phone.clientKey),
    addedAt,
    alerts:
      phone.pushToken.length === 0
        ? 'none'
        : deadTokens.has(pushTokenDigest(phone.pushToken))
          ? 'stopped'
          : 'on'
  };
}

