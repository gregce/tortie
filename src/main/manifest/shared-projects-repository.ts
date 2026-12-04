/**
 * The shared projects: every read and write of the `shared_projects` table
 * (Phase 379, migration 021, build/p379/SPEC.md D1).
 *
 * ## What one row is
 *
 * A project this Mac shares as an orchestrator, or joined as one. Two roles
 * share the table:
 *
 *  - `hub`, on his Mac: the project's folder, written at Make link beside the
 *    hub and the shared folder that press makes, and the NAMES of the builder
 *    keys he chose for the project (`key_names`). `join_id` is null.
 *  - `member`, the second Mac's: the folder the project's code was cloned
 *    into, and the join it came from (`join_id`, the sealed join's 16 hex).
 *    `key_names` is null: the names the second person accepted are a
 *    confirmation record of their own (`shared-keys:<join id>`, D20 and D21),
 *    never a row here. THIS FILE KEEPS THE ROLE AND NO CALLER WRITES IT in
 *    Phase 379: the second fix round struck D1's member half, because nothing
 *    reads such a row, the sealed joins file is the second Mac's one record of
 *    a join, and a manifest write on the join's path would be the one way a
 *    stopped list (Phase 357's latch) could refuse a join that works at the
 *    parent. The member's derived id ({@link sharedProjectIdOf}) is still the
 *    marker of the clone's shared folder (D2); no row is written for it.
 *
 * Nothing about a session, a connection, a hub's contents or a key's value.
 * This file stores the record and reads it back and decides nothing else:
 * whether a share is made, joined or left is decided by `src/main/sharing/`.
 *
 * ## The id is derived, never chosen
 *
 * A hub row's id is the first 32 hex of sha256(`tortie-share-hub-v1\n` +
 * folder), and a member row's of sha256(`tortie-share-member-v1\n` + join id)
 * ({@link sharedProjectIdOf}). The write computes it from the row's own key, so
 * no caller can file a row under another folder's id, and the read computes it
 * again and drops a row whose stored id disagrees. The hub row's id is the
 * share id the hub and the shared folder's marker are named by (D2, D3).
 *
 * ## Names, never values
 *
 * `key_names` is a JSON array of shell variable names, each
 * `^[A-Z][A-Z0-9_]{0,63}$` (the first clause of D23's rule), at most
 * `SHARED_KEYS_MAX` of them, written in one canonical spelling: sorted, unique,
 * compact (`["A_KEY","B_TOKEN"]`). No name holds an `=`, so no value can hide
 * in one, and nothing in this file ever takes a value. Which names may be
 * OFFERED and SENT is D23's whole rule, held by the chooser and the keys
 * module; this file holds the shape alone, so a name that is not even a shell
 * variable never reaches the durable record.
 *
 * ## The folder is stored BYTE FOR BYTE
 *
 * `folder` is this Mac's folder of the project, the string its caller holds.
 * It is never resolved, normalised or case folded here: two spellings are two
 * keys. It must be absolute (it begins with `/`), hold no NUL and be at most
 * 4,096 bytes, which is Linux's `PATH_MAX` and four times macOS's, so the rule
 * bounds a row and refuses no folder a person can open. `UNIQUE(role, folder)`
 * holds one hub row and one member row per folder at most: a second join
 * claiming a folder another join already holds is refused with nothing
 * written, and SQLite refuses it again beneath this file.
 *
 * ## A planted row reads as no record
 *
 * A row whose role is not one of the two, whose id is not the one its key
 * derives, whose folder or name breaks the write rules, whose instant is not a
 * whole number of milliseconds, whose `join_id` is set on a hub or missing on
 * a member, or whose `key_names` is set on a member or is not the canonical
 * spelling of at most `SHARED_KEYS_MAX` names, reads back as undefined, the
 * same answer as no row at all, and the list leaves it out. It is dropped
 * WHOLE, never partly read. An `INTEGER` column stores a planted `'abc'` as
 * text, so the instant is read by its type and never by its column.
 *
 * `key_names` is matched against its one spelling BEFORE `JSON.parse` sees it,
 * so the parse is handed only text that is valid JSON by construction and can
 * never throw. That is why this file holds no `catch`: the repository files
 * hold exactly one between them, in `insertSession`
 * (`build/conformance-stopped-list.mjs` rule S3).
 *
 * ## Durable, because each write is a person's own press
 *
 * A hub row lost to a power cut after Make link is a share whose hub nobody
 * serves. So every write is a durable commit, the shape `remote_folder_pins`
 * and the two journals use. Each is one press of a person's (Make link,
 * Choose…), never a clock, so the 4.2 ms a durable commit costs (research 34
 * section 1.1) is never paid on a timer. A read opens no transaction.
 *
 * ## Every member passes the store's latch
 *
 * The store (`./store.ts`) is the one caller of this class, and each of its
 * five members hands exactly one call here to the latch under its own name in
 * `MANIFEST_OPERATIONS` (Phase 357), so a store that stopped refuses every one
 * of them before SQLite is reached.
 *
 * ## No prune
 *
 * One row per project a person shared or joined, bounded by what a person
 * does by hand. A hub row stays when the last invite is cancelled or the last
 * Mac is removed, as the hub and the folder do (build/p379/SPEC.md §16 Q14).
 */

import { createHash } from 'node:crypto';
import type Database from 'better-sqlite3';
import { SHARED_KEYS_MAX } from '@shared/shared-projects';
import { durableTransaction } from '../db/sqlite';
import { manifestError } from './codecs';

/** The two roles a row can have: his Mac's hub, or the second Mac's member. */
export const SHARED_PROJECT_ROLES = Object.freeze(['hub', 'member'] as const);

/** One role. */
export type SharedProjectRole = (typeof SHARED_PROJECT_ROLES)[number];

/** What a row's id is derived from: a hub's folder, or a member's join id. */
export type SharedProjectKey =
  | { readonly role: 'hub'; readonly folder: string }
  | { readonly role: 'member'; readonly joinId: string };

/** What a write of a row knows. The id and the instant are never the caller's choice of id. */
export type SharedProjectInput =
  | {
      readonly role: 'hub';
      /** This Mac's folder of the project, absolute, byte for byte. */
      readonly folder: string;
      /** The project's name, as a person reads it. */
      readonly name: string;
    }
  | {
      readonly role: 'member';
      /** The folder the code was cloned into on this Mac, absolute, byte for byte. */
      readonly folder: string;
      /** The project's name, as the link said it. */
      readonly name: string;
      /** The sealed join's own id: 16 lowercase hex. */
      readonly joinId: string;
    };

/** One shared project, as the readers take it. */
export interface SharedProjectRecord {
  /** 32 lowercase hex, derived by {@link sharedProjectIdOf} from the row's key. */
  readonly id: string;
  readonly role: SharedProjectRole;
  /** This Mac's folder of the project, byte for byte. */
  readonly folder: string;
  readonly name: string;
  /** The sealed join's 16 hex on a member row; null on a hub row. */
  readonly joinId: string | null;
  /**
   * The builder key NAMES he chose, sorted, on a hub row; null on a hub row
   * where none were ever chosen, and always null on a member row.
   */
  readonly keyNames: readonly string[] | null;
  /** Local epoch ms of the first write of this row, kept by every later write. */
  readonly createdAt: number;
}

/** The prefixes the two ids are derived under (D1). */
const HUB_ID_PREFIX = 'tortie-share-hub-v1\n';
const MEMBER_ID_PREFIX = 'tortie-share-member-v1\n';

const ID_PATTERN = /^[0-9a-f]{32}$/;
const JOIN_ID_PATTERN = /^[0-9a-f]{16}$/;
/** A shell variable name, D23's first clause. No `=`, so never a value. */
const KEY_NAME_PATTERN = /^[A-Z][A-Z0-9_]{0,63}$/;
/**
 * `key_names` in its one spelling: a compact JSON array of names in the shape
 * above. A text that matches is valid JSON by construction, so the parse after
 * it cannot throw. Linear: every repetition begins with `,"` and a name holds
 * neither character.
 */
const KEY_NAMES_TEXT_PATTERN = /^\[(?:"[A-Z][A-Z0-9_]{0,63}"(?:,"[A-Z][A-Z0-9_]{0,63}")*)?\]$/;

/** Linux's `PATH_MAX`, four times macOS's: a bound on the row, never a rule about folders. */
const FOLDER_MAX_BYTES = 4_096;
/** A bound on the row: no project name a person reads comes near it. */
const NAME_MAX_UNITS = 1_024;

/**
 * A row's id: the first 32 hex of sha256 over the role's prefix and its key,
 * the folder for a hub and the join id for a member (D1). Pure, so the hub,
 * the shared folder's marker and the store all derive the same share id.
 */
export function sharedProjectIdOf(key: SharedProjectKey): string {
  const text = key.role === 'hub' ? `${HUB_ID_PREFIX}${key.folder}` : `${MEMBER_ID_PREFIX}${key.joinId}`;
  return createHash('sha256').update(text, 'utf8').digest('hex').slice(0, 32);
}

function isFolder(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.startsWith('/') &&
    !value.includes('\u0000') &&
    Buffer.byteLength(value, 'utf8') <= FOLDER_MAX_BYTES
  );
}

function isName(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.length > 0 &&
    value.length <= NAME_MAX_UNITS &&
    !value.includes('\u0000')
  );
}

function isJoinId(value: unknown): value is string {
  return typeof value === 'string' && JOIN_ID_PATTERN.test(value);
}

function isInstant(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

/** The names in their one spelling: sorted by code unit, compact JSON. */
function keyNamesText(names: readonly string[]): string {
  return JSON.stringify([...names].sort());
}

/**
 * The stored `key_names` of a hub row: null for never chosen, the names when
 * the text is their one spelling, and undefined (the row is dropped) for
 * anything else.
 */
function keyNamesOf(stored: unknown): readonly string[] | null | undefined {
  if (stored === null) return null;
  if (typeof stored !== 'string' || !KEY_NAMES_TEXT_PATTERN.test(stored)) return undefined;
  const names = JSON.parse(stored) as string[];
  if (names.length > SHARED_KEYS_MAX) return undefined;
  if (new Set(names).size !== names.length || keyNamesText(names) !== stored) return undefined;
  return Object.freeze(names);
}

function refused(sentence: string): Error {
  return manifestError('INVALID_INPUT', `${sentence} Nothing was written.`);
}

const NOT_RECORDED = 'Tortie did not record that shared project, because';

/**
 * The text a write of these names keeps (their one spelling), or a throw that
 * names why it keeps none of them. Pure: it runs before any transaction.
 */
function checkedKeyNames(names: readonly string[]): string {
  if (!Array.isArray(names)) {
    throw refused('Tortie did not keep those key names, because they are not a list.');
  }
  if (names.length > SHARED_KEYS_MAX) {
    throw refused(
      `Tortie did not keep those key names, because there are more than ${String(SHARED_KEYS_MAX)}.`
    );
  }
  for (const name of names) {
    if (typeof name !== 'string' || !KEY_NAME_PATTERN.test(name)) {
      throw refused('Tortie did not keep those key names, because one is not a shell variable name.');
    }
  }
  if (new Set(names).size !== names.length) {
    throw refused('Tortie did not keep those key names, because one is named twice.');
  }
  return keyNamesText(names);
}

/** One row of `shared_projects` (migration 021), as SQLite hands it back. Every field is `unknown`. */
interface SharedProjectRow {
  id: unknown;
  role: unknown;
  folder: unknown;
  name: unknown;
  join_id: unknown;
  key_names: unknown;
  created_at: unknown;
}

/** The record a row holds, or undefined when the row is not in the one shape. */
function recordOf(row: SharedProjectRow): SharedProjectRecord | undefined {
  if (!isFolder(row.folder) || !isName(row.name) || !isInstant(row.created_at)) return undefined;
  if (typeof row.id !== 'string' || !ID_PATTERN.test(row.id)) return undefined;
  if (row.role === 'hub') {
    if (row.join_id !== null) return undefined;
    const keyNames = keyNamesOf(row.key_names);
    if (keyNames === undefined) return undefined;
    if (row.id !== sharedProjectIdOf({ role: 'hub', folder: row.folder })) return undefined;
    return {
      id: row.id,
      role: 'hub',
      folder: row.folder,
      name: row.name,
      joinId: null,
      keyNames,
      createdAt: row.created_at
    };
  }
  if (row.role === 'member') {
    if (!isJoinId(row.join_id) || row.key_names !== null) return undefined;
    if (row.id !== sharedProjectIdOf({ role: 'member', joinId: row.join_id })) return undefined;
    return {
      id: row.id,
      role: 'member',
      folder: row.folder,
      name: row.name,
      joinId: row.join_id,
      keyNames: null,
      createdAt: row.created_at
    };
  }
  return undefined;
}

export class SharedProjectsRepository {
  constructor(private readonly db: Database.Database) {}

  /** Every row in the one shape, ordered by role and then folder. A planted row is left out. */
  listSharedProjects(): SharedProjectRecord[] {
    const rows = this.db
      .prepare<[], SharedProjectRow>('SELECT * FROM shared_projects ORDER BY role, folder')
      .all();
    const out: SharedProjectRecord[] = [];
    for (const row of rows) {
      const record = recordOf(row);
      if (record !== undefined) out.push(record);
    }
    return out;
  }

  /** One row by its id, or undefined when there is none or it is not in the one shape. A read. */
  getSharedProject(id: string): SharedProjectRecord | undefined {
    if (typeof id !== 'string' || !ID_PATTERN.test(id)) return undefined;
    const row = this.db
      .prepare<[string], SharedProjectRow>('SELECT * FROM shared_projects WHERE id = ?')
      .get(id);
    return row === undefined ? undefined : recordOf(row);
  }

  /**
   * Record a hub row or a member row, or bring one up to date, durably.
   *
   * The id is derived from the row's key (a hub's folder, a member's join id),
   * so a second write of the same key is the same row: it takes the new name
   * (and, for a member, the new folder) and keeps the id, the instant of the
   * first write and the chosen key names. It refuses, with nothing written, a
   * folder that is not absolute or is too long, a name that is empty or too
   * long, a member with no 16-hex join id, a folder another row of the same
   * role already holds, and a key whose id is already held by a row that is
   * not in the one shape.
   *
   * @returns the record as it now reads.
   * @throws INVALID_INPUT, with nothing written.
   */
  upsertSharedProject(input: SharedProjectInput, at: number = Date.now()): SharedProjectRecord {
    const role: unknown = (input as { role?: unknown }).role;
    if (role !== 'hub' && role !== 'member') {
      throw refused(`${NOT_RECORDED} it is neither a hub nor a member.`);
    }
    if (!isFolder(input.folder)) {
      throw refused(`${NOT_RECORDED} its folder is not a full path on this Mac.`);
    }
    if (!isName(input.name)) {
      throw refused(`${NOT_RECORDED} its name is empty or too long.`);
    }
    if (!isInstant(at)) {
      throw refused(`${NOT_RECORDED} its time is not a whole number of milliseconds.`);
    }
    let id: string;
    let joinId: string | null;
    if (input.role === 'member') {
      if (!isJoinId(input.joinId)) {
        throw refused(`${NOT_RECORDED} the join it came from is not named.`);
      }
      id = sharedProjectIdOf({ role: 'member', joinId: input.joinId });
      joinId = input.joinId;
    } else {
      id = sharedProjectIdOf({ role: 'hub', folder: input.folder });
      joinId = null;
    }
    return durableTransaction(this.db, () => {
      const holder = this.db
        .prepare<[string, string], { id: unknown }>(
          'SELECT id FROM shared_projects WHERE role = ? AND folder = ?'
        )
        .get(input.role, input.folder);
      if (holder !== undefined && holder.id !== id) {
        throw refused(`${NOT_RECORDED} another record already holds that folder.`);
      }
      this.db
        .prepare<[string, string, string, string, string | null, number]>(
          `INSERT INTO shared_projects (id, role, folder, name, join_id, key_names, created_at)
           VALUES (?, ?, ?, ?, ?, NULL, ?)
           ON CONFLICT(id)
             DO UPDATE SET folder = excluded.folder,
                           name = excluded.name`
        )
        .run(id, input.role, input.folder, input.name, joinId, at);
      const record = this.getSharedProject(id);
      if (record === undefined || record.role !== input.role) {
        throw refused(`${NOT_RECORDED} a record already under its id is not in the one shape.`);
      }
      return record;
    });
  }

  /**
   * Keep the builder key NAMES he chose for one hub row, durably, in their one
   * spelling (sorted, unique). An empty list is kept as his choice of none.
   *
   * @returns the record as it now reads, or undefined when no row has that id
   *          (nothing written).
   * @throws INVALID_INPUT, with nothing written: a name that is not a shell
   *         variable name, a name twice, more than `SHARED_KEYS_MAX`, or a
   *         member row, whose names are never kept here.
   */
  setSharedProjectKeyNames(id: string, names: readonly string[]): SharedProjectRecord | undefined {
    const text = checkedKeyNames(names);
    if (typeof id !== 'string' || !ID_PATTERN.test(id)) return undefined;
    return durableTransaction(this.db, () => {
      const record = this.getSharedProject(id);
      if (record === undefined) return undefined;
      if (record.role !== 'hub') {
        throw refused('Tortie did not keep those key names, because only the Mac that shares a project chooses its keys.');
      }
      this.db
        .prepare<[string, string]>('UPDATE shared_projects SET key_names = ? WHERE id = ?')
        .run(text, id);
      return this.getSharedProject(id);
    });
  }

  /**
   * Delete one row by its id, durably.
   *
   * @returns true when a row was deleted, false when no row had that id.
   */
  deleteSharedProject(id: string): boolean {
    if (typeof id !== 'string' || !ID_PATTERN.test(id)) return false;
    return durableTransaction(
      this.db,
      () => this.db.prepare<[string]>('DELETE FROM shared_projects WHERE id = ?').run(id).changes > 0
    );
  }
}
