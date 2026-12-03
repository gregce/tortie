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
 */

import { chmodSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { app } from 'electron';
import { openSealedText, sealText } from '../config/seal';
import { getLog } from '../log';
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
  return {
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
}

/**
 * Read the store. `sealKnown` false means the keystore could not be asked yet
 * (the app is not ready), so the caller asks again rather than remembering "no
 * joins" for the whole run.
 */
export function readSharedStore(): { store: SharedStore; sealKnown: boolean } {
  let raw: unknown = null;
  try {
    raw = JSON.parse(readFileSync(sharedStorePath(), 'utf8'));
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
  for (const row of rows) {
    const join = sharedJoinOf(row);
    if (join === null || seen.has(join.id) || joins.length >= SHARED_JOINS_MAX) {
      dropped += 1;
      continue;
    }
    seen.add(join.id);
    joins.push(join);
  }
  // One word, and the count: never a value of a row.
  if (dropped > 0) sharingLog.warn('dropped joins that did not read whole', { count: dropped });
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
  const path = sharedStorePath();
  try {
    mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
    // Narrowed every time: mkdirSync's mode touches nothing that exists.
    chmodSync(dirname(path), 0o700);
    const tmp = `${path}.tmp`;
    writeFileSync(tmp, `${JSON.stringify({ version: 1, sealed }, null, 2)}\n`, { encoding: 'utf8', mode: 0o600 });
    renameSync(tmp, path); // atomic on the same volume
    return true;
  } catch {
    sharingLog.warn('could not write the joins file');
    return false;
  }
}
