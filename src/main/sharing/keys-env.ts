/**
 * The builder keys ONE new session gets (Phase 379, build/p379/SPEC.md D27,
 * D21, D23), read by the create and by the restore, once each, just before the
 * spawn.
 *
 * ## The rule, in the order it is asked
 *
 * A session gets keys only when ALL of these hold, and any doubt answers none:
 *
 *  1. Its agent is Claude Code. Only Claude Code sessions are shared through
 *     an Orchestrator join, and only they get keys (D27, §4.9). A Sessions
 *     share reaches every agent's sessions since Phase 380, but a Sessions
 *     join has no keys, and this rule does not move.
 *  2. Its folder is an Orchestrator join's clone folder or inside it. The
 *     folder and the clone are compared by their real paths, never case-folded
 *     and never normalized, so `/var` and `/private/var` are one folder and two
 *     clones on a case-sensitive volume stay two.
 *  3. The join's name set was ACCEPTED by the second person, by its hash
 *     (D21): `shared-keys:<join id>` in the sealed confirm record, its lines
 *     hashed again here and compared with the sealed hash, because the seal
 *     covers the id and the hash and not the lines. A name not accepted is
 *     never given, whatever the vault holds; the same names with new values
 *     apply with no ask.
 *  4. Each name passes D23's name rule again (`receivedKeyNameRefusal`, the
 *     received-key allow shape AND the shell-variable rule, in one function of
 *     `@shared/received-keys`) and each value the value rule, so a record that
 *     somehow holds a bad pair gives nothing for that pair.
 *  5. The name is not one the pane's own `-e` set already holds: the person's
 *     own wins, and tmux would let it anyway (measured).
 *
 * ## What it answers is handed on and nothing else
 *
 * The answer goes straight to `createSession`'s `secretEnv`, which hands it to
 * tmux as the client's environment (`../tmux/sessions.ts`). Nothing here writes
 * a value anywhere, puts one in `process.env`, logs, or keeps one after it
 * answers: there is no log call in this module at all, and no cache. It never
 * throws; a failure answers no keys, so a create never fails for want of one.
 *
 * ## The one spelling of the accepted set's hash
 *
 * {@link sharedKeysConfirmRecord} composes the record the setup writes when the
 * second person presses Start or Accept, and {@link acceptedKeyNames} reads it
 * back. Both are here so the record and its reader cannot disagree about the
 * bytes the hash covers.
 */

import { createHash } from 'node:crypto';
import { sep } from 'node:path';
import { keyValueRefusal, receivedKeyNameRefusal } from '@shared/received-keys';
import { SHARED_KEYS_MAX } from '@shared/shared-projects';
import { readConfirmRecords, type ConfirmRecord } from '../config/confirm-record';
import { builderKeyStoreForApp, type BuilderKeysRecord } from '../credentials';
import { realPathOf } from './disk';
import { readSharedStore } from './store';

/** The algorithm the accepted name set is hashed under (D20, D21). */
export const SHARED_KEYS_ALGORITHM = 'sha256-shared-keys-v1';

/** The confirm record's key for one join's accepted name set. */
export function sharedKeysRecordId(joinId: string): string {
  return `shared-keys:${joinId}`;
}

/**
 * The hash of one join's name set: sha256 over the algorithm, the record's key
 * and the names sorted, one per line. The record's key is in it, so a sealed
 * acceptance for one join is no acceptance for another.
 */
export function sharedKeysHashOf(joinId: string, names: readonly string[]): string {
  const lines = [...names].sort();
  return createHash('sha256')
    .update(`${SHARED_KEYS_ALGORITHM}\n${sharedKeysRecordId(joinId)}\n${lines.join('\n')}`, 'utf8')
    .digest('hex');
}

/**
 * The record the setup writes into the sealed confirm file when the second
 * person accepts a name set (Start, or Accept on `<his Mac> sent <n> new keys.`).
 * Its lines are the names, sorted: exactly what the person read.
 */
export function sharedKeysConfirmRecord(joinId: string, names: readonly string[], at: number): ConfirmRecord {
  const lines = [...new Set(names)].sort();
  return {
    id: sharedKeysRecordId(joinId),
    hash: sharedKeysHashOf(joinId, lines),
    algorithm: SHARED_KEYS_ALGORITHM,
    at,
    lines
  };
}

/**
 * The names the second person accepted for one join, read from the sealed
 * confirm record and hashed again, or null when there is no acceptance the
 * seal and the hash both hold. Re-read on every call, as every confirm read is.
 */
export function acceptedKeyNames(joinId: string): readonly string[] | null {
  try {
    const state = readConfirmRecords(SHARED_KEYS_ALGORITHM);
    if (!state.sealKnown) return null;
    const row = state.rows[sharedKeysRecordId(joinId)];
    if (row === undefined || row.algorithm !== SHARED_KEYS_ALGORITHM) return null;
    if (row.id !== sharedKeysRecordId(joinId)) return null;
    if (sharedKeysHashOf(joinId, row.lines) !== row.hash) return null;
    return [...row.lines];
  } catch {
    return null;
  }
}

/** Where one join's clone is, as this module reads it. */
export interface KeysEnvJoin {
  readonly id: string;
  readonly clone: string;
}

/** What {@link builderKeysEnvFor} reads. The app's are the defaults; a test hands its own. */
export interface KeysEnvSources {
  /** Every Orchestrator join this Mac made, with its clone folder. */
  joins(): readonly KeysEnvJoin[];
  /** The accepted names for one join, or null. */
  accepted(joinId: string): readonly string[] | null;
  /** The keys the vault keeps for one join, or null. */
  record(joinId: string): Promise<BuilderKeysRecord | null>;
}

const APP_SOURCES: KeysEnvSources = {
  joins: () => {
    const { store } = readSharedStore();
    const out: KeysEnvJoin[] = [];
    for (const join of store.joins) {
      const clone = join.orchestrator?.clone;
      if (typeof clone === 'string' && clone.startsWith('/')) out.push({ id: join.id, clone });
    }
    return out;
  },
  accepted: acceptedKeyNames,
  record: (joinId) => builderKeyStoreForApp().read(joinId)
};

let sources: KeysEnvSources = APP_SOURCES;

/** Test seam: hand in a world, or null for the app's. No production caller. */
export function setKeysEnvSourcesForTests(next: KeysEnvSources | null): void {
  sources = next ?? APP_SOURCES;
}

/** No keys. Frozen, so a caller cannot grow it. */
const NONE: Readonly<Record<string, string>> = Object.freeze({});

/** A path's real spelling, or the path itself when it cannot be resolved (`./disk.ts`, the domain's one door). */
async function realOf(path: string): Promise<string> {
  return realPathOf(path);
}

/** The join whose clone folder holds `cwd`, the deepest when clones nest, or null. */
async function joinForFolder(cwd: string, joins: readonly KeysEnvJoin[]): Promise<KeysEnvJoin | null> {
  const folder = await realOf(cwd);
  let best: { join: KeysEnvJoin; depth: number } | null = null;
  for (const join of joins) {
    const clone = await realOf(join.clone);
    const inside = folder === clone || folder.startsWith(clone.endsWith(sep) ? clone : `${clone}${sep}`);
    if (!inside) continue;
    if (best === null || clone.length > best.depth) best = { join, depth: clone.length };
  }
  return best?.join ?? null;
}

/**
 * The builder keys a new session in `cwd` running `agent` gets, minus every
 * name `paneEnvNames` (the pane's own `-e` set) holds. Never throws: any doubt
 * answers no keys.
 */
export async function builderKeysEnvFor(input: {
  cwd: string;
  agent: string;
  paneEnvNames: readonly string[];
}): Promise<Readonly<Record<string, string>>> {
  try {
    if (input.agent !== 'claude') return NONE;
    const joins = sources.joins();
    if (joins.length === 0) return NONE;
    const join = await joinForFolder(input.cwd, joins);
    if (join === null) return NONE;
    const accepted = sources.accepted(join.id);
    if (accepted === null || accepted.length === 0) return NONE;
    const record = await sources.record(join.id);
    if (record === null) return NONE;
    const allowed = new Set(accepted);
    const own = new Set(input.paneEnvNames);
    const out: Record<string, string> = {};
    let count = 0;
    for (const name of record.names) {
      if (count >= SHARED_KEYS_MAX) break;
      if (!allowed.has(name) || own.has(name)) continue;
      if (receivedKeyNameRefusal(name) !== null) continue;
      const value = record.values[name];
      if (typeof value !== 'string' || keyValueRefusal(value) !== null) continue;
      out[name] = value;
      count += 1;
    }
    return count === 0 ? NONE : out;
  } catch {
    return NONE;
  }
}
