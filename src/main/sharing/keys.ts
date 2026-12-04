/**
 * SEND KEYS (Phase 379, build/p379/SPEC.md D23 to D26, D28): his builder keys,
 * sealed at his press to ONE Mac that joined a project as an orchestrator, and
 * kept by that Mac in a vault family of their own.
 *
 * ## On his Mac: chosen once, read at the press, sealed at once
 *
 * He chooses NAMES once per Orchestrator project (Settings, Shared Projects,
 * the project's `Builder keys`); they are kept in the hub row's `key_names`, and
 * a name is kept only when `receivedKeyNameRefusal` answers null for it (D23:
 * the received-key allow shape AND the shell-variable rule, which that one
 * function of `@shared/received-keys` asks too). Nothing is
 * read until he presses Send keys: then the values are read from his login
 * shell through `loginShellEnvFor`, the same door every create reads its
 * passthrough through, checked (D24: printable ASCII with no quote, backslash
 * or leading `/`, `~` or `.`, at most 4,096 bytes each, 8,192 in all, 16 keys;
 * a value that fails is not sent and is counted), and SEALED AT ONCE to the
 * joined device's exchange key:
 *
 *   ephemeral X25519 -> HKDF-SHA256 (salt: the ephemeral key, then the device's;
 *   info {@link SHARE_KEYS_INFO}) -> AES-256-GCM, its additional data
 *   `tortie-share-keys-seal-v1\n<his door's dx>\n<device id>\n<generation>`
 *
 * so the blob opens only with that device's private key, only for his door,
 * only for that device and only as that generation. ONLY THE SEALED BLOB IS
 * KEPT: `<userData>/gmux/sharing/released/<device id>.json`, sealed again with
 * `safeStorage`, 0600 in a folder narrowed to 0700 on every write, with its
 * generation, one above the last. The plaintext is never written, logged,
 * digested or put in `process.env`; the buffer the cipher reads is zeroed.
 *
 * ## The hand-over rides the one held request
 *
 * {@link releaseFor} answers a device's release only when its generation is
 * above the one that device's hold says it holds, and only for the device the
 * door verified: `../sharing/peer-door.ts` asks it with that device's id and
 * nothing else, and the door's own code reaches it only as the peer port's
 * answer, as sealed bytes (D25; `conformance:pocket` PR9). Remove drops it
 * ({@link dropRelease}). A key already sent cannot be taken back, and the
 * sentences say so.
 *
 * ## On the second Mac: opened with its own key, kept whole or not at all
 *
 * {@link receiveRelease} opens the blob with the join's exchange private key
 * (sealed inside the joins file since Join), refuses a generation not above the
 * one the vault holds, holds every name to the same two rules and every value
 * to the value rule, and refuses the release WHOLE on one bad pair. What it
 * keeps goes to `../credentials/builder-keys.ts`, one slot per join. Leave
 * forgets it ({@link forgetJoinKeys}). A session gets the keys only through
 * `./keys-env.ts`, and only the names the second person accepted.
 *
 * ## What it does not do
 *
 * It starts no process but the login shell `loginShellEnvFor` may start, sets
 * no status, and logs nothing: no log call here names a name, a value, a
 * device or a count, because there is no log call here at all. It never writes
 * `process.env`. Every refusal it answers is one sentence that names no value.
 */

import {
  createCipheriv,
  createDecipheriv,
  createPrivateKey,
  createPublicKey,
  diffieHellman,
  generateKeyPairSync,
  hkdfSync,
  randomBytes,
  type KeyObject
} from 'node:crypto';
import { join } from 'node:path';
import { app } from 'electron';
import type { SharedKeysState, SharedSendKeysResult } from '@shared/ipc/sharing';
import { keyValueRefusal, receivedKeyNameRefusal } from '@shared/received-keys';
import { SHARED_KEYS_MAX, SHARED_KEYS_TOTAL_MAX } from '@shared/shared-projects';
import { openSealedText, sealText } from '../config/seal';
import { builderKeyStoreForApp, type BuilderKeyStore } from '../credentials';
import type { ManifestStore } from '../manifest';
// The hub row's id has ONE spelling, the repository's own; this module never
// derives an id of its own.
import { sharedProjectIdOf } from '../manifest/shared-projects-repository';
import { isPublicKeyOfType } from '../pocket/door-crypto';
import { isOrchestratorScope, type PocketDeviceScope } from '../pocket/device-scope';
import { phoneIdOf } from '../pocket/pairing';
import { loginShellEnvFor, loginShellEnvNames, type CaptureEnvResult } from '../tmux/resolve';
import { ownList, ownRead, ownRemove, ownWrite } from './disk';
import { readSharedStore, type SharedJoinRecord } from './store';

// ---------------------------------------------------------------------------
// The numbers and the words
// ---------------------------------------------------------------------------

/**
 * The HKDF info a release's key is derived under (D24). Beside the four
 * pairing infos in spirit: written once, never shared with a phone's pairing or
 * a join's presentation, so a key derived for one can never open the other.
 */
export const SHARE_KEYS_INFO = 'tortie-share-keys-v1';

/** The first line of a release's additional data. */
export const SHARE_KEYS_AAD = 'tortie-share-keys-seal-v1';

/** What the released file's `safeStorage` seal is written under. */
export const RELEASED_SEAL_PREFIX = 'gmux-share-released-v1:';

/** A device's id, as the door mints it (`phoneIdOf`): 32 lowercase hex. */
const DEVICE_ID_RE = /^[0-9a-f]{32}$/;
/** A join's id: 16 lowercase hex. */
const JOIN_ID_RE = /^[0-9a-f]{16}$/;
/** The longest ciphertext a release can be: 16 keys of 4,096 bytes and their names, with room. */
const RELEASE_CT_MAX = 64 * 1024;

/** No device of this door joined this project as an orchestrator. */
export const SEND_KEYS_NOT_ORCHESTRATOR = 'That Mac did not join as an orchestrator.';
/** He has chosen no names for this project. */
export const SEND_KEYS_NONE_CHOSEN = 'Choose builder keys first.';
/** The release could not be sealed or kept, so nothing reaches that Mac. */
export const SEND_KEYS_NOT_KEPT = 'The keys could not be kept, so nothing was sent.';

/** `Sent <n> keys to <label>. Remove cannot take them back.` and `<k> could not be sent.` (D28). */
export function sentKeysSentence(sent: number, label: string, failed: number): string {
  const head =
    sent > 0 ? `Sent ${String(sent)} ${sent === 1 ? 'key' : 'keys'} to ${label}. Remove cannot take them back.` : '';
  const tail = failed > 0 ? `${String(failed)} could not be sent.` : '';
  return [head, tail].filter((s) => s.length > 0).join(' ');
}

// ---------------------------------------------------------------------------
// The seal (D24)
// ---------------------------------------------------------------------------

/** One sealed release, as it is kept and carried. Every field base64url. */
export interface SealedRelease {
  readonly v: 1;
  /** The ephemeral X25519 public key, SubjectPublicKeyInfo DER. */
  readonly epk: string;
  readonly iv: string;
  readonly ct: string;
  readonly tag: string;
}

function b64u(buf: Buffer): string {
  return buf.toString('base64url');
}

function unb64u(text: string): Buffer {
  return Buffer.from(text, 'base64url');
}

/** A base64url string in its one spelling, of 1 to `max` characters. */
function isB64u(value: unknown, max: number): value is string {
  if (typeof value !== 'string' || value.length === 0 || value.length > max) return false;
  if (!/^[A-Za-z0-9_-]+$/.test(value)) return false;
  return unb64u(value).toString('base64url') === value;
}

/** A release's additional data: what the blob opens FOR, and nothing else opens it. */
export function releaseAadOf(doorExchangeKey: string, deviceId: string, gen: number): Buffer {
  return Buffer.from(`${SHARE_KEYS_AAD}\n${doorExchangeKey}\n${deviceId}\n${String(gen)}`, 'utf8');
}

/** The AES-256-GCM key: HKDF over the shared secret, salted with both public keys. */
function releaseKeyOf(shared: Buffer, epk: string, deviceExchangeKey: string): Buffer {
  return Buffer.from(
    hkdfSync('sha256', shared, Buffer.from(`${epk}\n${deviceExchangeKey}`, 'utf8'), SHARE_KEYS_INFO, 32)
  );
}

/**
 * Seal `plain` to one device's X25519 key under `aad`. The shared secret and
 * the derived key are zeroed once the cipher holds them; `plain` is the
 * caller's to zero.
 */
export function sealRelease(plain: Buffer, deviceExchangeKey: string, aad: Buffer): SealedRelease {
  const eph = generateKeyPairSync('x25519');
  const epk = b64u(eph.publicKey.export({ format: 'der', type: 'spki' }));
  const shared = diffieHellman({
    privateKey: eph.privateKey,
    publicKey: createPublicKey({ key: unb64u(deviceExchangeKey), format: 'der', type: 'spki' })
  });
  const key = releaseKeyOf(shared, epk, deviceExchangeKey);
  shared.fill(0);
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  key.fill(0);
  cipher.setAAD(aad);
  const ct = Buffer.concat([cipher.update(plain), cipher.final()]);
  return { v: 1, epk, iv: b64u(iv), ct: b64u(ct), tag: b64u(cipher.getAuthTag()) };
}

/** A sealed release read strictly: exactly its five fields, each to its bound, or null. */
export function sealedReleaseOf(raw: unknown): SealedRelease | null {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;
  const keys = Object.keys(r).sort();
  if (keys.join(',') !== 'ct,epk,iv,tag,v') return null;
  if (r['v'] !== 1) return null;
  if (!isB64u(r['epk'], 128) || !isPublicKeyOfType(r['epk'], 'x25519')) return null;
  if (!isB64u(r['iv'], 32) || unb64u(r['iv']).length !== 12) return null;
  if (!isB64u(r['tag'], 32) || unb64u(r['tag']).length !== 16) return null;
  if (!isB64u(r['ct'], Math.ceil((RELEASE_CT_MAX * 4) / 3) + 4)) return null;
  return { v: 1, epk: r['epk'], iv: r['iv'], ct: r['ct'], tag: r['tag'] };
}

/**
 * Open a sealed release with the device's own private key, or null when the
 * shape, the key, the additional data or the tag does not hold. Never throws.
 */
export function openRelease(
  sealed: unknown,
  devicePrivate: KeyObject,
  deviceExchangeKey: string,
  aad: Buffer
): Buffer | null {
  const s = sealedReleaseOf(sealed);
  if (s === null) return null;
  try {
    const shared = diffieHellman({
      privateKey: devicePrivate,
      publicKey: createPublicKey({ key: unb64u(s.epk), format: 'der', type: 'spki' })
    });
    const key = releaseKeyOf(shared, s.epk, deviceExchangeKey);
    shared.fill(0);
    const decipher = createDecipheriv('aes-256-gcm', key, unb64u(s.iv));
    key.fill(0);
    decipher.setAAD(aad);
    decipher.setAuthTag(unb64u(s.tag));
    return Buffer.concat([decipher.update(unb64u(s.ct)), decipher.final()]);
  } catch {
    return null;
  }
}

/** The plaintext of a release: `{"keys":{NAME:value,…}}`, names sorted. The caller zeroes it. */
export function releasePlainOf(values: Readonly<Record<string, string>>): Buffer {
  const names = Object.keys(values).sort();
  return Buffer.from(JSON.stringify({ keys: Object.fromEntries(names.map((n) => [n, values[n]])) }), 'utf8');
}

/**
 * A release's plaintext, held WHOLE to the rules, or null: exactly one key,
 * `keys`; 1 to 16 pairs; every name passing both name rules and every value the
 * value rule; at most 8,192 value bytes in all. One bad pair refuses it all.
 */
export function releaseKeysOf(plain: Buffer): { names: string[]; values: Record<string, string> } | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(plain.toString('utf8'));
  } catch {
    return null;
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
  const outer = parsed as Record<string, unknown>;
  if (Object.keys(outer).length !== 1 || !Object.prototype.hasOwnProperty.call(outer, 'keys')) return null;
  const keys = outer['keys'];
  if (keys === null || typeof keys !== 'object' || Array.isArray(keys)) return null;
  const names = Object.keys(keys as Record<string, unknown>).sort();
  if (names.length === 0 || names.length > SHARED_KEYS_MAX) return null;
  const values: Record<string, string> = {};
  let bytes = 0;
  for (const name of names) {
    if (receivedKeyNameRefusal(name) !== null) return null;
    const value = (keys as Record<string, unknown>)[name];
    if (typeof value !== 'string' || keyValueRefusal(value) !== null) return null;
    bytes += Buffer.byteLength(value, 'utf8');
    if (bytes > SHARED_KEYS_TOTAL_MAX) return null;
    values[name] = value;
  }
  return { names, values };
}

// ---------------------------------------------------------------------------
// The world this module runs in
// ---------------------------------------------------------------------------

/** The device facts Send keys reads, never a private key (the host's `deviceKeys`). */
export interface KeysDevice {
  readonly exchangeKey: string;
  readonly signingKey: string;
  readonly label: string;
  readonly scope: PocketDeviceScope;
}

/** What his door answers this module: `PocketSharingPort` holds both members. */
export interface KeysHost {
  deviceKeys(deviceId: string): KeysDevice | null;
  doorExchangeKey(): string | null;
}

/** What `../capabilities.ts` hands {@link startKeys}, the shape `startOrchestrators` takes. */
export interface KeysDeps {
  manifest: () => ManifestStore;
  host: () => KeysHost | null;
  now?: () => number;
}

/** The hub row's chosen names, read and written through the manifest's own members. */
export interface KeysHubRows {
  keyNames(folder: string): readonly string[] | null;
  setKeyNames(folder: string, names: readonly string[]): boolean;
}

/** A seal for the released file: `safeStorage` in the app, a test's own in a test. */
export interface ReleasedSeal {
  wrap(text: string): string | null;
  open(blob: unknown): string | null;
}

/** Everything this module reads or writes outside itself, so a test can hand its own. */
export interface KeysWorld {
  host(): KeysHost | null;
  hubRows(): KeysHubRows | null;
  releasedDir(): string;
  seal: ReleasedSeal;
  env(names: readonly string[]): Promise<CaptureEnvResult>;
  shellNames(): Promise<{ names: readonly string[]; probeFailed: boolean }>;
  vault(): BuilderKeyStore;
  joins(): readonly SharedJoinRecord[];
}

let deps: KeysDeps | null = null;

/**
 * The hub rows through the manifest's own members (`../manifest`'s
 * `shared-projects-repository.ts`), each by the id the repository derives from
 * this Mac's folder and the role `hub`, never by an id of this module's own.
 */
function hubRowsOf(manifest: ManifestStore): KeysHubRows {
  return {
    keyNames: (folder) => {
      const row = manifest.getSharedProject(sharedProjectIdOf({ role: 'hub', folder }));
      if (row === undefined || row.role !== 'hub' || row.folder !== folder) return null;
      return row.keyNames ?? [];
    },
    setKeyNames: (folder, names) =>
      manifest.setSharedProjectKeyNames(sharedProjectIdOf({ role: 'hub', folder }), names) !== undefined
  };
}

const APP_WORLD: KeysWorld = {
  host: () => deps?.host() ?? null,
  hubRows: () => (deps === null ? null : hubRowsOf(deps.manifest())),
  releasedDir: () => join(app.getPath('userData'), 'gmux', 'sharing', 'released'),
  seal: {
    wrap: (text) => sealText(RELEASED_SEAL_PREFIX, text) ?? null,
    open: (blob) => {
      const opened = openSealedText(RELEASED_SEAL_PREFIX, blob);
      return opened === null || opened === '' ? null : opened;
    }
  },
  env: (names) => loginShellEnvFor(names),
  shellNames: () => loginShellEnvNames(),
  vault: () => builderKeyStoreForApp(),
  joins: () => readSharedStore().store.joins
};

let world: KeysWorld = APP_WORLD;

/** Wire the module to his door and the manifest. Called once by `../capabilities.ts`. */
export function startKeys(next: KeysDeps): void {
  deps = next;
}

/** Forget the door and the manifest, and every release held in memory. The disposer's. */
export function stopKeys(): void {
  deps = null;
  released.clear();
}

/** Test seam: hand in a world, or null for the app's. No production caller. */
export function setKeysWorldForTests(next: KeysWorld | null): void {
  world = next ?? APP_WORLD;
  released.clear();
}

// ---------------------------------------------------------------------------
// His Mac: the chosen names (D23)
// ---------------------------------------------------------------------------

/** The names a name chooser offers out of what his login shell exports: both rules allow each. */
export function offeredBuilderKeyNames(names: readonly string[]): string[] {
  return [...new Set(names)].filter((name) => receivedKeyNameRefusal(name) === null).sort();
}

/** What Settings draws for one Orchestrator project: `<chosen> of <offered> · sent to <n> Mac`. */
export async function keyNamesFor(folder: string): Promise<SharedKeysState> {
  const chosen = offeredBuilderKeyNames(world.hubRows()?.keyNames(folder) ?? []);
  let offered = 0;
  try {
    const probe = await world.shellNames();
    offered = offeredBuilderKeyNames(probe.names).length;
  } catch {
    offered = 0;
  }
  return { chosen, offered, sentTo: releasedRecords().filter((r) => r.folder === folder).length };
}

/**
 * Keep the names he chose for one Orchestrator project. The set is kept WHOLE
 * or not at all: a name either rule refuses, a set over {@link SHARED_KEYS_MAX},
 * or a folder with no hub row leaves the stored names as they were, and the
 * answer is the state as it stands.
 */
export async function setKeyNames(folder: string, names: readonly string[]): Promise<SharedKeysState> {
  const rows = world.hubRows();
  const unique = [...new Set(names)].sort();
  const holds =
    rows !== null &&
    unique.length <= SHARED_KEYS_MAX &&
    unique.every((name) => typeof name === 'string' && receivedKeyNameRefusal(name) === null);
  if (holds) {
    try {
      rows.setKeyNames(folder, unique);
    } catch {
      // A store that will not take the write keeps what it held.
    }
  }
  return keyNamesFor(folder);
}

// ---------------------------------------------------------------------------
// His Mac: the release (D24, D25)
// ---------------------------------------------------------------------------

/** One release as his Mac keeps it, opened from its `safeStorage` seal. Never a value. */
interface ReleasedRecord {
  readonly device: string;
  readonly folder: string;
  readonly gen: number;
  readonly count: number;
  readonly sealed: SealedRelease;
}

/** Releases read this run, by device. Ciphertext only. */
const released = new Map<string, ReleasedRecord>();

function releasedPathOf(deviceId: string): string {
  return join(world.releasedDir(), `${deviceId}.json`);
}

/** One released file opened and read strictly, or null. */
function releasedRecordOf(text: string | null, deviceId: string): ReleasedRecord | null {
  if (text === null || text === '') return null;
  let outer: unknown;
  try {
    outer = JSON.parse(text);
  } catch {
    return null;
  }
  const blob = outer !== null && typeof outer === 'object' ? (outer as Record<string, unknown>)['sealed'] : undefined;
  const opened = world.seal.open(blob);
  if (opened === null) return null;
  let inner: unknown;
  try {
    inner = JSON.parse(opened);
  } catch {
    return null;
  }
  if (inner === null || typeof inner !== 'object' || Array.isArray(inner)) return null;
  const r = inner as Record<string, unknown>;
  if (Object.keys(r).sort().join(',') !== 'count,device,folder,gen,sealed') return null;
  if (r['device'] !== deviceId) return null;
  if (typeof r['folder'] !== 'string' || !r['folder'].startsWith('/')) return null;
  const gen = r['gen'];
  const count = r['count'];
  if (typeof gen !== 'number' || !Number.isSafeInteger(gen) || gen <= 0) return null;
  if (typeof count !== 'number' || !Number.isSafeInteger(count) || count <= 0 || count > SHARED_KEYS_MAX) return null;
  const sealed = sealedReleaseOf(r['sealed']);
  if (sealed === null) return null;
  return { device: deviceId, folder: r['folder'], gen, count, sealed };
}

/** The release his Mac holds for one device, read once this run, or null. */
function releasedFor(deviceId: string): ReleasedRecord | null {
  if (!DEVICE_ID_RE.test(deviceId)) return null;
  const known = released.get(deviceId);
  if (known !== undefined) return known;
  let record: ReleasedRecord | null = null;
  try {
    record = releasedRecordOf(ownRead(releasedPathOf(deviceId)), deviceId);
  } catch {
    record = null;
  }
  // Only a release that read is remembered: a seal not ready yet is asked again.
  if (record !== null) released.set(deviceId, record);
  return record;
}

/** Every release his Mac holds, read from the folder. Ciphertext and counts only. */
function releasedRecords(): ReleasedRecord[] {
  const names = ownList(world.releasedDir());
  const out: ReleasedRecord[] = [];
  for (const name of names) {
    const m = /^([0-9a-f]{32})\.json$/.exec(name);
    if (m === null) continue;
    const record = releasedFor(m[1] as string);
    if (record !== null) out.push(record);
  }
  return out;
}

/** Write one release, sealed again, 0600 in a folder narrowed to 0700. False when nothing was written. */
function writeReleased(record: ReleasedRecord): boolean {
  const sealed = world.seal.wrap(
    JSON.stringify({
      count: record.count,
      device: record.device,
      folder: record.folder,
      gen: record.gen,
      sealed: record.sealed
    })
  );
  if (sealed === null) return false;
  // 0600 in a folder made 0700 and narrowed every time, a temp then a rename,
  // through the domain's one door to the disk (`./disk.ts`, the third fix round).
  if (!ownWrite(releasedPathOf(record.device), `${JSON.stringify({ version: 1, sealed })}\n`, 0o600)) return false;
  released.set(record.device, record);
  return true;
}

/** How many keys his Mac sent one device, or null when it sent none (Settings' Mac row). */
export function releasedKeyCount(deviceId: string): number | null {
  return releasedFor(deviceId)?.count ?? null;
}

/**
 * Send keys (D24, D28): read the chosen names' values from his login shell at
 * this press, check them, and seal the ones that hold as a NEW generation to
 * that device. One sentence back, which names no value. Never rejects: a throw
 * anywhere below answers the one sentence, with nothing sent.
 */
export async function sendKeys(deviceId: string): Promise<SharedSendKeysResult> {
  try {
    return await sendOnce(deviceId);
  } catch {
    return { sent: 0, failed: 0, sentence: SEND_KEYS_NOT_KEPT };
  }
}

/**
 * One press. Its ONE await is the read of the values; the generation is read,
 * sealed and written after it in one synchronous turn, so two presses for one
 * device can never seal one generation twice (row KY5 presses twice at once).
 * An await added between that read and the write would break it.
 */
async function sendOnce(deviceId: string): Promise<SharedSendKeysResult> {
  const host = world.host();
  const device = host !== null && DEVICE_ID_RE.test(deviceId) ? host.deviceKeys(deviceId) : null;
  if (host === null || device === null || !isOrchestratorScope(device.scope)) {
    return { sent: 0, failed: 0, sentence: SEND_KEYS_NOT_ORCHESTRATOR };
  }
  const folder = device.scope.project;
  const chosen = offeredBuilderKeyNames(world.hubRows()?.keyNames(folder) ?? []);
  if (chosen.length === 0) return { sent: 0, failed: 0, sentence: SEND_KEYS_NONE_CHOSEN };
  const probe = await world.env(chosen);
  const values: Record<string, string> = {};
  let count = 0;
  let bytes = 0;
  let failed = 0;
  for (const name of chosen) {
    const value = probe.values[name];
    const size = typeof value === 'string' ? Buffer.byteLength(value, 'utf8') : 0;
    if (
      typeof value !== 'string' ||
      keyValueRefusal(value) !== null ||
      count >= SHARED_KEYS_MAX ||
      bytes + size > SHARED_KEYS_TOTAL_MAX
    ) {
      failed += 1;
      continue;
    }
    values[name] = value;
    count += 1;
    bytes += size;
  }
  if (count === 0) return { sent: 0, failed, sentence: sentKeysSentence(0, device.label, failed) };
  const dx = host.doorExchangeKey();
  if (dx === null || !isPublicKeyOfType(device.exchangeKey, 'x25519')) {
    return { sent: 0, failed: 0, sentence: SEND_KEYS_NOT_KEPT };
  }
  const gen = (releasedFor(deviceId)?.gen ?? 0) + 1;
  const plain = releasePlainOf(values);
  let sealed: SealedRelease;
  try {
    sealed = sealRelease(plain, device.exchangeKey, releaseAadOf(dx, deviceId, gen));
  } catch {
    return { sent: 0, failed: 0, sentence: SEND_KEYS_NOT_KEPT };
  } finally {
    plain.fill(0);
  }
  if (!writeReleased({ device: deviceId, folder, gen, count, sealed })) {
    return { sent: 0, failed: 0, sentence: SEND_KEYS_NOT_KEPT };
  }
  return { sent: count, failed, sentence: sentKeysSentence(count, device.label, failed) };
}

/**
 * The release a device's hold carries (D25): its own, and only when its
 * generation is above the one its hold says it holds (`since`). A `since` that
 * is not a whole number from 0 reads as 0. Ciphertext only; synchronous.
 */
export function releaseFor(deviceId: string, since: number): { gen: number; sealed: unknown } | null {
  const record = releasedFor(deviceId);
  if (record === null) return null;
  const held = Number.isSafeInteger(since) && since >= 0 ? since : 0;
  return record.gen > held ? { gen: record.gen, sealed: record.sealed } : null;
}

/** Remove (D25): his Mac forgets the release it holds for that device. Never throws. */
export function dropRelease(deviceId: string): void {
  released.delete(deviceId);
  if (!DEVICE_ID_RE.test(deviceId)) return;
  // A file that will not go holds ciphertext only, sealed to a device he removed.
  ownRemove(releasedPathOf(deviceId));
  // The `.writing` temp the builds before Phase 379's third fix round staged at.
  ownRemove(`${releasedPathOf(deviceId)}.writing`);
}

// ---------------------------------------------------------------------------
// The second Mac: keeping a release (D26)
// ---------------------------------------------------------------------------

/** One receive at a time per join, so two hold answers never race one slot. */
const receiving = new Map<string, Promise<unknown>>();

/**
 * Keep a release a hold answer carried: opened with the join's own exchange
 * key, a generation above the one held, every pair held to the rules, kept
 * WHOLE or refused. `'old'` for a generation not above the vault's.
 */
export function receiveRelease(
  joinId: string,
  release: { gen: number; sealed: unknown }
): Promise<'kept' | 'refused' | 'old'> {
  const prior = receiving.get(joinId) ?? Promise.resolve();
  const run = prior.then(
    () => receiveOnce(joinId, release),
    () => receiveOnce(joinId, release)
  );
  receiving.set(joinId, run);
  void run.finally(() => {
    if (receiving.get(joinId) === run) receiving.delete(joinId);
  });
  return run;
}

async function receiveOnce(
  joinId: string,
  release: { gen: number; sealed: unknown }
): Promise<'kept' | 'refused' | 'old'> {
  try {
    if (!JOIN_ID_RE.test(joinId)) return 'refused';
    const gen = release.gen;
    if (typeof gen !== 'number' || !Number.isSafeInteger(gen) || gen <= 0) return 'refused';
    const join = world.joins().find((j) => j.id === joinId);
    if (join === undefined || join.orchestrator === undefined) return 'refused';
    const vault = world.vault();
    const held = await vault.read(joinId);
    if (held !== null && gen <= held.gen) return 'old';
    let devicePrivate: KeyObject;
    try {
      devicePrivate = createPrivateKey({ key: unb64u(join.device.exchangePrivate), format: 'der', type: 'pkcs8' });
    } catch {
      return 'refused';
    }
    const aad = releaseAadOf(join.dx, phoneIdOf(join.device.signingKey), gen);
    const plain = openRelease(release.sealed, devicePrivate, join.device.exchangeKey, aad);
    if (plain === null) return 'refused';
    const keys = releaseKeysOf(plain);
    plain.fill(0);
    if (keys === null) return 'refused';
    const kept = await vault.keep(joinId, { gen, names: keys.names, values: keys.values });
    return kept.ok ? 'kept' : 'refused';
  } catch {
    return 'refused';
  }
}

/** The names and generation the vault keeps for one join, never a value (the setup's Keys row and Review). */
export async function heldKeyNames(joinId: string): Promise<{ gen: number; names: string[] } | null> {
  try {
    const record = await world.vault().read(joinId);
    return record === null ? null : { gen: record.gen, names: [...record.names] };
  } catch {
    return null;
  }
}

/** Leave: the second Mac forgets the keys it was sent for that join. Never throws. */
export async function forgetJoinKeys(joinId: string): Promise<void> {
  try {
    await world.vault().forget(joinId);
  } catch {
    // A sealed record that will not go is replaced by the next join's own slot.
  }
}
