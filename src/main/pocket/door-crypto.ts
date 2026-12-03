/**
 * THE DOOR'S CRYPTOGRAPHY, IN ONE PLACE (Phase 378, build/p378/SPEC.md D7,
 * D29; research 148 §3.4): the bytes a signed request covers, how a
 * presentation is sealed, signed and opened, the challenge it is signed over,
 * and the four HKDF infos that keep a phone's pairing and a Mac's join apart.
 *
 * ## Who reads it, and why there is one module
 *
 * Three readers, and they must agree byte for byte:
 *
 *   - `./pairing.ts`, the door's own side. It opens a phone's presentation,
 *     checks every signature, and re-exports the phone's helpers
 *     (`signAsPhone`, `sealPresentationAsPhone`, `canonicalRequestText`,
 *     `presentationProofText`, `pairingChallengeOf`) under the names the tests,
 *     the vectors and the harness have always imported, so no import moved.
 *   - `./invites.ts`, the owner's invite, which opens a joining Mac's
 *     presentation under the share infos.
 *   - `../sharing/client.ts`, THE SECOND MAC's client, which seals its own
 *     presentation and signs its own requests with keys it made at Join.
 *
 * `build/p316/node-phone.mjs` stays an independent third reading by its own
 * header's rule: a client written from the wire format alone, never from here.
 * The functions moved from `./pairing.ts` byte for byte in what they produce;
 * `p378-invite.test.ts` row A18 holds them to the parent's recorded bytes over
 * fixed keys and a fixed IV.
 *
 * ## Four infos, never crossed (D7)
 *
 * A phone's pairing code and a join link carry the same eight keys (research
 * 148 case K1), so nothing in the bytes says which window a secret belongs to.
 * THE DERIVATION DOES: a phone's seal key and challenge are HKDF-SHA256 of the
 * window's secret under the two `tortie-pocket-*` infos, a joining Mac's under
 * the two `tortie-share-*` infos. A presentation sealed for the phone window
 * cannot be opened, nor its proof checked, under an invite's secret, and the
 * other way round, by construction rather than by a check somebody could
 * forget. Each info is written ONCE, here (`conformance:pocket` SP4), and every
 * function that derives from a secret is handed the pair it derives under:
 * none has a default, so no caller reaches the phone's pair by leaving an
 * argument out.
 *
 * ## What it does not do
 *
 * It is pure node:crypto: no file, no Electron, no clock, no log, no socket.
 * It keeps no state and holds no key; every key it uses is handed in. A key it
 * derives from a secret is zeroed once the cipher holds it.
 */

import {
  createCipheriv,
  createDecipheriv,
  createHash,
  createPublicKey,
  diffieHellman,
  hkdfSync,
  randomBytes,
  sign as signWith,
  verify as verifyWith,
  type KeyObject
} from 'node:crypto';

function b64u(buf: Buffer): string {
  return buf.toString('base64url');
}

function unb64u(text: string): Buffer {
  return Buffer.from(text, 'base64url');
}

// ---------------------------------------------------------------------------
// Every request is signed
// ---------------------------------------------------------------------------

/** Names the signing scheme, so a client built for another build fails loudly. */
export const POCKET_REQUEST_ALGORITHM = 'tortie-pocket-req-v1';

export interface PocketRequestFacts {
  readonly method: string;
  /** The path AND its query, exactly as it arrived. */
  readonly target: string;
  readonly bodySha256: string;
  readonly timestamp: string;
  readonly nonce: string;
  /** The hex binding of this pairing. Never transmitted. */
  readonly binding: string;
}

/**
 * The bytes a signature covers. One definition, read by the door and by every
 * client, so nothing can sign one thing and be checked against another.
 *
 * THE BINDING IS IN IT AND THAT IS THE POINT. It is derived from the X25519
 * shared secret of this pairing and it never crosses the wire, so a signature
 * made for this door cannot be replayed at another door, even by the same
 * device with the same key.
 */
export function canonicalRequestText(facts: PocketRequestFacts): string {
  return [
    POCKET_REQUEST_ALGORITHM,
    facts.method.toUpperCase(),
    facts.target,
    facts.bodySha256,
    facts.timestamp,
    facts.nonce,
    facts.binding
  ].join('\n');
}

/**
 * Sign a request as a paired device does, base64url Ed25519 over
 * {@link canonicalRequestText}. The door never calls it: main signs nothing a
 * phone would send. The SECOND MAC's client does (D29), with the signing key
 * it made at Join, and `./pairing.ts` re-exports it as `signAsPhone` for the
 * tests and the scripted hostile client.
 */
export function signRequest(privateKey: KeyObject, facts: PocketRequestFacts): string {
  return b64u(signWith(null, Buffer.from(canonicalRequestText(facts), 'utf8'), privateKey));
}

/** The info a pairing's binding is derived under (Phase 313). */
const POCKET_BINDING_INFO = 'tortie-pocket-bind-v1';

/**
 * The binding of one pairing, hex, the last line of every request a signature
 * covers and never sent: HKDF-SHA256 over the X25519 shared secret of
 * `ownExchangePrivate` and `peerExchangePublic`, salted with the DOOR's
 * exchange key and then the DEVICE's, whichever side derives it. The door
 * derives it with its own private key and the device's public key
 * (`./pairing.ts`'s `pairingBinding`); a device with its own private key and
 * the door's public key, which the second Mac's client may ask here (D29), so
 * both sides read one spelling. The shared secret is zeroed once used.
 */
export function pairingBindingOf(
  ownExchangePrivate: KeyObject,
  peerExchangePublic: string,
  doorExchangePublic: string,
  deviceExchangePublic: string
): string {
  const shared = diffieHellman({
    privateKey: ownExchangePrivate,
    publicKey: createPublicKey({ key: unb64u(peerExchangePublic), format: 'der', type: 'spki' })
  });
  const binding = Buffer.from(
    hkdfSync('sha256', shared, Buffer.from(`${doorExchangePublic}\n${deviceExchangePublic}`, 'utf8'), POCKET_BINDING_INFO, 32)
  ).toString('hex');
  shared.fill(0);
  return binding;
}

// ---------------------------------------------------------------------------
// A presentation: the window's secret seals it, a signing key proves it
// ---------------------------------------------------------------------------

/** The first line of the text a presentation's signature covers. */
export const POCKET_PRESENT_ALGORITHM = 'tortie-pocket-present-v1';

/** The two HKDF infos one kind of window derives its seal key and its challenge under. */
export interface PocketPairingInfos {
  /** The info the AES-256-GCM key a presentation is sealed under is derived with. */
  readonly seal: string;
  /** The info the challenge a presentation is signed over is derived with. */
  readonly challenge: string;
}

/** A PHONE's pairing window (Phase 313, the challenge since Phase 330). Never on an invite's path. */
export const PHONE_PAIRING_INFOS: PocketPairingInfos = Object.freeze({
  seal: 'tortie-pocket-pair-v1',
  challenge: 'tortie-pocket-challenge-v1'
});

/** A MAC's join through an invite (Phase 378, D7). Never in the phone's window. */
export const SHARE_PAIRING_INFOS: PocketPairingInfos = Object.freeze({
  seal: 'tortie-share-pair-v1',
  challenge: 'tortie-share-challenge-v1'
});

/**
 * The window's challenge, base64url: HKDF-SHA256 over the one-shot secret,
 * with an empty salt and the window kind's own challenge info. Only something
 * that read the code or the link can derive it, and a signature over it
 * proves the presenter holds the signing key it names (Phase 330, SPEC §4.7.2).
 */
export function pairingChallengeOf(secret: Buffer, infos: PocketPairingInfos): string {
  return b64u(Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), infos.challenge, 32)));
}

/**
 * The exact text a presentation's `sig` covers: the algorithm, the window's
 * challenge, and the three base64url strings of the seal, one per line.
 */
export function presentationProofText(challenge: string, iv: string, ct: string, tag: string): string {
  return [POCKET_PRESENT_ALGORITHM, challenge, iv, ct, tag].join('\n');
}

/**
 * What arrives on `POST /pair`, its outer JSON already parsed by the door
 * process and every field held to its bound there (Phase 330, SPEC §4.5.2).
 * Main never runs `JSON.parse` on a stranger's outer bytes. Structurally the
 * door's `DoorPresentation`.
 */
export interface PocketSealedPresentation {
  /** base64url, 12 bytes. */
  readonly iv: string;
  /** base64url, the AES-256-GCM ciphertext of the inner JSON. */
  readonly ct: string;
  /** base64url, 16 bytes. */
  readonly tag: string;
  /** The presenter's Ed25519 SPKI, base64url: the key `sig` is checked under. */
  readonly ek: string;
  /** base64url Ed25519 signature over {@link presentationProofText}. */
  readonly sig: string;
}

/** What a presenter seals: its name for itself and its three public keys, and a phone's alert address. */
export interface PocketPresentedKeys {
  readonly label: string;
  readonly signingKey: string;
  readonly exchangeKey: string;
  readonly clientKey: string;
  readonly pushToken?: string;
  readonly pushEnvironment?: 'development' | 'production';
}

/** The AES-256-GCM key a window's secret seals under, for one kind of window. */
function sealKeyOf(secret: Buffer, infos: PocketPairingInfos): Buffer {
  return Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), infos.seal, 32));
}

/**
 * Seal and sign a presentation, answering the `POST /pair` BODY, whose keys
 * are sorted: `{"ct","ek","iv","sig","tag"}`; the inner JSON's keys are sorted
 * too (Phase 330, SPEC §4.7.2). A phone's code (`./pairing.ts`'s
 * `sealPresentationAsPhone`, for the tests, the vectors and the harness) and a
 * joining Mac's client (`../sharing/client.ts`) both seal here, each under its
 * own window kind's infos.
 */
export function sealPresentationWith(
  secret: Buffer,
  infos: PocketPairingInfos,
  presentation: PocketPresentedKeys,
  signingPrivateKey: KeyObject
): Buffer {
  const key = sealKeyOf(secret, infos);
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  key.fill(0);
  const fields: Record<string, string> = {
    ck: presentation.clientKey,
    ek: presentation.signingKey,
    label: presentation.label,
    xk: presentation.exchangeKey
  };
  if (presentation.pushEnvironment !== undefined) fields['ape'] = presentation.pushEnvironment;
  if (presentation.pushToken !== undefined) fields['apt'] = presentation.pushToken;
  const inner = JSON.stringify(Object.fromEntries(Object.keys(fields).sort().map((k) => [k, fields[k]])));
  const ct = Buffer.concat([cipher.update(inner, 'utf8'), cipher.final()]);
  const sealed = { iv: b64u(iv), ct: b64u(ct), tag: b64u(cipher.getAuthTag()) };
  const proof = presentationProofText(pairingChallengeOf(secret, infos), sealed.iv, sealed.ct, sealed.tag);
  const sig = b64u(signWith(null, Buffer.from(proof, 'utf8'), signingPrivateKey));
  return Buffer.from(JSON.stringify({ ct: sealed.ct, ek: presentation.signingKey, iv: sealed.iv, sig, tag: sealed.tag }), 'utf8');
}

/**
 * Open a presentation's seal under a window's secret, answering its inner JSON
 * as an object, or null when the bounds, the tag or the JSON do not hold. It
 * reads nothing of what the object says: each window kind's owner decides what
 * it accepts (`./pairing.ts` for a phone, `./invites.ts` for a Mac). Never
 * throws.
 */
export function openPresentationWith(
  secret: Buffer,
  infos: PocketPairingInfos,
  outer: PocketSealedPresentation
): Record<string, unknown> | null {
  try {
    const iv = unb64u(outer.iv);
    const ct = unb64u(outer.ct);
    const tag = unb64u(outer.tag);
    if (iv.length !== 12 || tag.length !== 16 || ct.length === 0) return null;
    const key = sealKeyOf(secret, infos);
    const decipher = createDecipheriv('aes-256-gcm', key, iv);
    key.fill(0);
    decipher.setAuthTag(tag);
    const plain = Buffer.concat([decipher.update(ct), decipher.final()]);
    const inner = JSON.parse(plain.toString('utf8')) as unknown;
    plain.fill(0);
    if (inner === null || typeof inner !== 'object') return null;
    return inner as Record<string, unknown>;
  } catch {
    return null;
  }
}

/** Does `sig` verify under `ek` over a window's proof text? Never throws. */
export function presentationProofHolds(challenge: string, p: PocketSealedPresentation): boolean {
  try {
    const text = presentationProofText(challenge, p.iv, p.ct, p.tag);
    return verifyWith(
      null,
      Buffer.from(text, 'utf8'),
      createPublicKey({ key: unb64u(p.ek), format: 'der', type: 'spki' }),
      unb64u(p.sig)
    );
  } catch {
    return false;
  }
}

/** Is this base64url SPKI really a public key of that kind? Never throws. */
export function isPublicKeyOfType(spki: string, type: 'ed25519' | 'x25519'): boolean {
  try {
    const key = createPublicKey({ key: unb64u(spki), format: 'der', type: 'spki' });
    return key.asymmetricKeyType === type;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// An invite's id (D1)
// ---------------------------------------------------------------------------

/**
 * An invite's id: the first 32 hex of sha256 over `tortie-share-id-v1\n` and
 * the base64url of its secret (D1), so nothing chooses it and nothing that
 * holds the id can work the secret back out. It names the invite in the hash,
 * the store and a joined Mac's scope.
 */
export function inviteIdOf(secret: Buffer): string {
  return createHash('sha256').update(`tortie-share-id-v1\n${b64u(secret)}`).digest('hex').slice(0, 32);
}
