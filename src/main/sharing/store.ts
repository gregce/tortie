/**
 * The joins this Mac made (Phase 378, build/p378/SPEC.md D30), kept SEALED.
 *
 * ## What it holds, and why it is not the manifest
 *
 * A join is this Mac's agreement with another Mac's door: the door's public
 * name and port, its key pin (`fp`) and its two public keys (`dk`, `dx`), and
 * the three keys this Mac made at Join with the client certificate that door
 * issued over the third. Beside them, what the tab draws: the project's name,
 * the Mac's own name for itself as the link said it, the label this Mac sent,
 * when it joined, and whether its tab is open (closing the tab keeps the join).
 *
 * It is NOT in the manifest. A manifest row is a session Tortie restores, and a
 * shared session lives on another Mac that Tortie never signs in to, so a row
 * would be restored as a session on a machine that does not exist. The
 * sessions themselves are never stored at all: they are the last list the
 * owner's door answered, held in memory by `./sessions.ts`.
 *
 * ## Sealed, owner only, in a folder of its own
 *
 * The WHOLE payload is `safeStorage` ciphertext under `gmux-shared-v1:`, so a
 * file another process writes carries nothing: a forged, truncated or foreign
 * blob reads as no joins. The file is 0600 in a directory of its own that is
 * narrowed to 0700 on every write, not only when it is made, because
 * `mkdirSync`'s mode touches nothing that already exists and Phase 330's
 * verifier measured `<userData>/gmux` itself at 0755 (the Funnel record's
 * rule, `../pocket/funnel.ts`). So the file lives at
 * `<userData>/gmux/sharing/shared.json` rather than beside `pocket.json`.
 * Since Phase 379's third fix round it is read, written and narrowed through
 * `./disk.ts`, the domain's one door to the disk (a temp, then a rename).
 *
 * ## A bad row is dropped whole
 *
 * Every field is read and checked on its own; a row with one field that is not
 * what this file writes is dropped WHOLE with one warning word and no value,
 * never partly merged. The private keys are inside the seal and nowhere else:
 * no log line here names a field of a row.
 *
 * ONE FIELD IS HELD RATHER THAN CHECKED (Phase 378.1, build/p3781/SPEC.md D8):
 * the project's name, which a door's label wrote and a `52545d27` build
 * stored as the door spelled it. It is read through the one name rule
 * (`./held-text.ts`); a name that does not pass reads as the link's own name,
 * recovered from the folder token, else the From, and the row is kept, because
 * its keys are the join. Nothing is written back.
 *
 * ## An Orchestrator join keeps one block more (Phase 379)
 *
 * A join whose link said `m=o` AND whose first hold the owner's door served
 * (build/p379/SPEC.md D18) keeps an `orchestrator` block beside Phase 378's
 * fields: the clone's folder on this Mac (D18), what the second person GIVES
 * his Mac (`read` at the join, `read-write` only by their own confirmation,
 * D29), the setup's rows as `./setup.ts` writes them (D19), and the keys
 * generation this Mac holds (D25, D26). A Sessions join has no block at all,
 * so its row is written byte for byte as Phase 378 wrote it (row P3).
 *
 * The block is read field by field too, and a block with one field that is
 * not what this file writes is dropped WHOLE, never partly merged: the row it
 * rode on is kept as a Sessions join, one warning word and a count, no value.
 * That is the same reading 0.119.0 gives the row, which knows no `orchestrator`
 * key and builds its record from the fields it names (row K8), so neither a
 * downgrade nor a damaged block can make a join wider than the second person
 * agreed to: no block, no way back to his Mac, no hold.
 *
 * Since Phase 383 (build/p383/SPEC.md D16) the block may carry two optional
 * fields more, each read whole or the block dropped: `choice`, the folder the
 * person chose for the code (or a fresh copy), and `hold`, set while the code
 * is in a copy the setup adopted and Start has not run, so nothing is written
 * into that copy before Start. A block without them reads as it always did,
 * and a build before Phase 383 drops both keys and keeps the join.
 */

import { join, posix } from 'node:path';
import { app } from 'electron';
import { projectPathFor, validateProjectName } from '@shared/project-create';
import { openSealedText, sealText } from '../config/seal';
import { getLog } from '../log';
import { kindAt, ownRead, ownWrite } from './disk';
import { sharedNameOf } from './held-text';

const sharingLog = getLog('sharing');

/** The prefix the whole payload is sealed under. */
export const SHARED_STORE_SEAL_PREFIX = 'gmux-shared-v1:';

/** The most joins one Mac keeps; a row past it is dropped. */
export const SHARED_JOINS_MAX = 64;

/** The three keys this Mac made at Join, and the certificate the door issued. */
export interface SharedDeviceKeys {
  /** Ed25519 SubjectPublicKeyInfo, base64url: what every request is signed under. */
  readonly signingKey: string;
  /** X25519 SubjectPublicKeyInfo, base64url: what the pairing's binding is derived from. */
  readonly exchangeKey: string;
  /** P-256 SubjectPublicKeyInfo, base64url: what every TLS handshake completes with. */
  readonly clientKey: string;
  /** The three private keys, PKCS #8 DER, base64url. Never outside the seal. */
  readonly signPrivate: string;
  readonly exchangePrivate: string;
  readonly clientPrivate: string;
  /** The client certificate the door issued over `clientKey`, DER, base64url. Public. */
  readonly cert: string;
}

/**
 * What an Orchestrator join keeps beside Phase 378's fields (Phase 379,
 * build/p379/SPEC.md §7.5): present exactly on a join whose link said `m=o`
 * and whose door served its first hold (D18).
 */
export interface SharedOrchestratorRecord {
  /** This Mac's folder of the project, an absolute path: where the code is (or will be) cloned (D18). */
  readonly clone: string;
  /** What the second person gives his Mac (D29): `read` from the join, `read-write` only by their own press. */
  readonly give: 'read' | 'read-write';
  /**
   * The setup's rows as `./setup.ts` writes them (D19), so they survive a
   * relaunch: null before it wrote any, else one JSON object of at most
   * {@link SHARED_SETUP_MAX_BYTES} bytes, read whole by setup's own reader.
   */
  readonly setup: unknown;
  /** The keys generation this Mac holds (D25, D26): 0 before his first Send keys. */
  readonly keysGen: number;
  /**
   * APPENDED (Phase 383, build/p383/SPEC.md D16): the folder the person CHOSE
   * for the code, or a fresh copy; absent means Tortie's own default (D7).
   * Never replaced by the default. A build before Phase 383 reads the block
   * without it (it drops a key it does not know) and keeps the join.
   */
  readonly choice?: SharedCopyChoice;
  /**
   * APPENDED (Phase 383, D12): present, and exactly `true`, while the code is
   * in a copy the setup ADOPTED and Start has not run: the coordinator writes
   * nothing into that folder (`.tortie-shared/` among it) until Start clears it.
   */
  readonly hold?: true;
}

/** What the person chose for an Orchestrator join's code (Phase 383, D16): a folder they already have, or a fresh copy. */
export type SharedCopyChoice = { readonly folder: string } | { readonly fresh: true };

/** The most bytes the setup's rows may hold in a join record (six short rows, with room). */
export const SHARED_SETUP_MAX_BYTES = 16_384;
/** The longest clone folder a record keeps. */
export const SHARED_CLONE_MAX_CHARS = 1_024;
/** `~/<name>-2` to `~/<name>-<this>`: past it no folder is free and the join stays a Sessions join (D18). */
export const SHARED_CLONE_SUFFIX_MAX = 99;

/** One project this Mac joined. */
export interface SharedJoinRecord {
  /** The join's own id: 16 lowercase hex (`./sessions.ts` `joinIdOf`). */
  readonly id: string;
  /** The door's public name (a `.ts.net` name), as SNI and `Host`. */
  readonly host: string;
  /** 8443 or 10000. */
  readonly port: number;
  /** sha256 of the door's SubjectPublicKeyInfo, base64url: checked before any HTTP byte. */
  readonly fp: string;
  /** The door's Ed25519 and X25519 public keys, base64url SPKI. */
  readonly dk: string;
  readonly dx: string;
  /** The Mac's own name for itself, the first label of `host` (what the link says). */
  readonly from: string;
  /** The project's name: the link's `n`, then the sessions answer's group label, each held by the one name rule. */
  readonly name: string;
  /**
   * The tab's folder TOKEN. The owner's door never tells a device the folder
   * itself, so this is `<name> on <from>` as it read at Join, fixed for the
   * join's life. It is not an absolute path, so nothing on this Mac reads it as
   * one (a recents row, a file read) and it names no folder here.
   */
  readonly folder: string;
  /** The label this Mac sent, which the owner's notice drew. */
  readonly label: string;
  /** Whether the tab is open. Closing the tab keeps the join. */
  readonly open: boolean;
  /** Epoch ms of the join. */
  readonly joinedAt: number;
  readonly device: SharedDeviceKeys;
  /** Present exactly on an Orchestrator join (Phase 379, D18); absent on a Sessions join. */
  readonly orchestrator?: SharedOrchestratorRecord;
}

export interface SharedStore {
  readonly joins: readonly SharedJoinRecord[];
}

/** No joins: what a missing, forged or unreadable file reads as. */
export const EMPTY_SHARED_STORE: SharedStore = Object.freeze({ joins: Object.freeze([]) as readonly SharedJoinRecord[] });

/** `<userData>/gmux/sharing/shared.json`. The inner `gmux/` is one of the bound identifiers (CLAUDE.md). */
export function sharedStorePath(): string {
  return join(app.getPath('userData'), 'gmux', 'sharing', 'shared.json');
}

const HEX16 = /^[0-9a-f]{16}$/;
const B64U = /^[A-Za-z0-9_-]+$/;

/** A base64url string of 1 to `max` characters in its one spelling. */
function isB64u(value: unknown, max: number): value is string {
  if (typeof value !== 'string' || value.length === 0 || value.length > max || !B64U.test(value)) return false;
  return Buffer.from(value, 'base64url').toString('base64url') === value;
}

function isText(value: unknown, max: number): value is string {
  return typeof value === 'string' && value.length > 0 && value.length <= max;
}

/** A `.ts.net` name in its lower-case spelling: the only hosts a join is ever made to. */
export function isPublicNameShape(value: unknown): value is string {
  if (typeof value !== 'string' || value.length === 0 || value.length > 253) return false;
  if (value !== value.toLowerCase() || !value.endsWith('.ts.net')) return false;
  const labels = value.split('.');
  return labels.length >= 3 && labels.every((l) => /^[a-z0-9-]{1,63}$/.test(l) && !l.startsWith('-') && !l.endsWith('-'));
}

function deviceOf(raw: unknown): SharedDeviceKeys | null {
  if (raw === null || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const keys = ['signingKey', 'exchangeKey', 'clientKey', 'signPrivate', 'exchangePrivate', 'clientPrivate', 'cert'] as const;
  for (const key of keys) if (!isB64u(r[key], 8192)) return null;
  return {
    signingKey: r['signingKey'] as string,
    exchangeKey: r['exchangeKey'] as string,
    clientKey: r['clientKey'] as string,
    signPrivate: r['signPrivate'] as string,
    exchangePrivate: r['exchangePrivate'] as string,
    clientPrivate: r['clientPrivate'] as string,
    cert: r['cert'] as string
  };
}

/**
 * The name a join's row is read with (Phase 378.1, D8): the stored name held
 * by the one name rule; else the link's own name, recovered from the folder
 * token (`<name> on <From>`, fixed at Join from the link's held name) when it
 * ends so and the rest passes; else the From. Never a reason to drop the row.
 */
function heldJoinNameOf(name: unknown, folder: string, from: string): string {
  const held = sharedNameOf(name);
  if (held !== null) return held;
  const tail = ` on ${from}`;
  const linkName = folder.endsWith(tail) ? sharedNameOf(folder.slice(0, folder.length - tail.length)) : null;
  return linkName ?? from;
}

/** An absolute folder in its one spelling: no `.`, `..`, doubled or trailing `/`, no control character. */
function isCloneFolder(value: unknown): value is string {
  if (typeof value !== 'string' || value.length < 2 || value.length > SHARED_CLONE_MAX_CHARS) return false;
  // eslint-disable-next-line no-control-regex
  if (!value.startsWith('/') || value.endsWith('/') || /[\u0000-\u001f\u007f]/.test(value)) return false;
  return posix.normalize(value) === value;
}

/** The setup's rows: null, or one plain JSON object within its bound. Its own grammar is `./setup.ts`'s. */
function isSetupRows(value: unknown): boolean {
  if (value === null) return true;
  if (typeof value !== 'object' || Array.isArray(value)) return false;
  try {
    return Buffer.byteLength(JSON.stringify(value), 'utf8') <= SHARED_SETUP_MAX_BYTES;
  } catch {
    return false;
  }
}

/**
 * An Orchestrator join's block, read field by field (Phase 379, row K7), or
 * null when it does not read WHOLE: then the row it rode on is kept as a
 * Sessions join, never partly merged and never wider.
 */
export function sharedOrchestratorOf(raw: unknown): SharedOrchestratorRecord | null {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;
  if (!isCloneFolder(r['clone'])) return null;
  if (r['give'] !== 'read' && r['give'] !== 'read-write') return null;
  const keysGen = r['keysGen'];
  if (typeof keysGen !== 'number' || !Number.isSafeInteger(keysGen) || keysGen < 0) return null;
  if (!('setup' in r) || !isSetupRows(r['setup'])) return null;
  // Phase 383 (D16): two optional fields, each read whole; one that is there and not what this file writes drops the block.
  let choice: SharedCopyChoice | null = null;
  if (r['choice'] !== undefined) {
    choice = sharedCopyChoiceOf(r['choice']);
    if (choice === null) return null;
  }
  if (r['hold'] !== undefined && r['hold'] !== true) return null;
  return {
    clone: r['clone'],
    give: r['give'],
    setup: r['setup'],
    keysGen,
    ...(choice === null ? {} : { choice }),
    ...(r['hold'] === true ? { hold: true as const } : {})
  };
}

/**
 * The person's choice of folder (Phase 383, D16), read whole, or null: exactly
 * `{ folder }` with an absolute folder in its one spelling, or exactly
 * `{ fresh: true }`.
 */
export function sharedCopyChoiceOf(raw: unknown): SharedCopyChoice | null {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const keys = Object.keys(raw);
  if (keys.length !== 1) return null;
  const r = raw as Record<string, unknown>;
  if (keys[0] === 'folder' && isCloneFolder(r['folder'])) return { folder: r['folder'] };
  if (keys[0] === 'fresh' && r['fresh'] === true) return { fresh: true };
  return null;
}

/**
 * The folder an Orchestrator join's code is cloned into (D18): `<home>/<name>`
 * when nothing is there, else the first free `<home>/<name>-<n>` from 2 to
 * {@link SHARED_CLONE_SUFFIX_MAX}; null when the name is no folder name (the
 * clone engine's own rule, `validateProjectName`) or none is free. `taken`
 * answers whether anything, a link included, is at a path. Pure but for it.
 * The join records it; since Phase 379.2 (build/p3792/SPEC.md D6) it is the
 * first-free step of the setup's one folder rule (`cloneFolderPlan` in
 * ./setup.ts), which the join sheet's `Into` row reads too, so an existing
 * clone of the share's remote the setup adopts is named there before Join.
 */
export function cloneFolderFor(name: string, home: string, taken: (path: string) => boolean = pathTaken): string | null {
  if (validateProjectName(name) !== null || !isCloneFolder(home)) return null;
  const bare = projectPathFor(home, name);
  if (!isCloneFolder(bare)) return null;
  if (!taken(bare)) return bare;
  for (let n = 2; n <= SHARED_CLONE_SUFFIX_MAX; n += 1) {
    const next = `${bare}-${String(n)}`;
    if (!isCloneFolder(next)) return null;
    if (!taken(next)) return next;
  }
  return null;
}

/**
 * Whether anything is at a path, a dangling link included. Only "nothing
 * there" is free: a folder that cannot be read is taken. Read by `lstat` in a
 * window on its folder (`./disk.ts`, the third fix round's one door).
 */
export function pathTaken(path: string): boolean {
  return kindAt(path) !== 'none';
}

/** One row, read field by field, or null to drop it whole. Its name is held, never a reason to drop it (D8). */
export function sharedJoinOf(raw: unknown): SharedJoinRecord | null {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r['id'] !== 'string' || !HEX16.test(r['id'])) return null;
  if (!isPublicNameShape(r['host'])) return null;
  if (r['port'] !== 8443 && r['port'] !== 10000) return null;
  if (!isB64u(r['fp'], 64) || Buffer.from(r['fp'] as string, 'base64url').length !== 32) return null;
  if (!isB64u(r['dk'], 256) || !isB64u(r['dx'], 256)) return null;
  if (!isText(r['from'], 63) || !isText(r['folder'], 512) || !isText(r['label'], 64)) return null;
  if (typeof r['open'] !== 'boolean') return null;
  const joinedAt = r['joinedAt'];
  if (typeof joinedAt !== 'number' || !Number.isSafeInteger(joinedAt) || joinedAt <= 0) return null;
  const device = deviceOf(r['device']);
  if (device === null) return null;
  const record: SharedJoinRecord = {
    id: r['id'],
    host: r['host'],
    port: r['port'],
    fp: r['fp'] as string,
    dk: r['dk'] as string,
    dx: r['dx'] as string,
    from: r['from'],
    name: heldJoinNameOf(r['name'], r['folder'], r['from']),
    folder: r['folder'],
    label: r['label'],
    open: r['open'],
    joinedAt,
    device
  };
  // Phase 379: the block rides along only when it reads whole (row K7).
  const orchestrator = r['orchestrator'] === undefined ? null : sharedOrchestratorOf(r['orchestrator']);
  return orchestrator === null ? record : { ...record, orchestrator };
}

/**
 * Read the store. `sealKnown` false means the keystore could not be asked yet
 * (the app is not ready), so the caller asks again rather than remembering "no
 * joins" for the whole run.
 */
export function readSharedStore(): { store: SharedStore; sealKnown: boolean } {
  let raw: unknown = null;
  try {
    const text = ownRead(sharedStorePath());
    raw = text === null ? null : JSON.parse(text);
  } catch {
    // Missing or corrupt: no joins. Never repaired in place.
  }
  const blob = raw !== null && typeof raw === 'object' ? (raw as Record<string, unknown>)['sealed'] : undefined;
  const opened = openSealedText(SHARED_STORE_SEAL_PREFIX, blob);
  if (opened === null) return { store: EMPTY_SHARED_STORE, sealKnown: false };
  if (opened.length === 0) return { store: EMPTY_SHARED_STORE, sealKnown: true };
  let parsed: unknown;
  try {
    parsed = JSON.parse(opened);
  } catch {
    return { store: EMPTY_SHARED_STORE, sealKnown: true };
  }
  const rows = parsed !== null && typeof parsed === 'object' ? (parsed as Record<string, unknown>)['joins'] : undefined;
  if (!Array.isArray(rows)) return { store: EMPTY_SHARED_STORE, sealKnown: true };
  const joins: SharedJoinRecord[] = [];
  const seen = new Set<string>();
  let dropped = 0;
  let blocks = 0;
  for (const row of rows) {
    const join = sharedJoinOf(row);
    if (join === null || seen.has(join.id) || joins.length >= SHARED_JOINS_MAX) {
      dropped += 1;
      continue;
    }
    seen.add(join.id);
    joins.push(join);
    if (join.orchestrator === undefined && (row as Record<string, unknown>)['orchestrator'] !== undefined) blocks += 1;
  }
  // One word, and the count: never a value of a row.
  if (dropped > 0) sharingLog.warn('dropped joins that did not read whole', { count: dropped });
  if (blocks > 0) sharingLog.warn('kept joins as sessions joins: their orchestrator block did not read whole', { count: blocks });
  return { store: { joins }, sealKnown: true };
}

/**
 * Write the whole store, sealed. False when the keystore could not seal it, and
 * then nothing is written: a file the next load could not open would forget
 * every join without saying so.
 */
export function writeSharedStore(store: SharedStore): boolean {
  const sealed = sealText(SHARED_STORE_SEAL_PREFIX, JSON.stringify({ joins: store.joins }));
  if (sealed === undefined) return false;
  // 0600 in a folder made 0700 and narrowed every time, a temp then a rename
  // (atomic on the same volume), through the one door (`./disk.ts`).
  if (ownWrite(sharedStorePath(), `${JSON.stringify({ version: 1, sealed }, null, 2)}\n`, 0o600)) return true;
  sharingLog.warn('could not write the joins file');
  return false;
}
