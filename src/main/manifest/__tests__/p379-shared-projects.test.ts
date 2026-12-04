/**
 * Migration 021 and the `shared_projects` table, over a manifest the PARENT's
 * own shipping store wrote (Phase 379, build/p379/SPEC.md D1 and §9.1 rows M1
 * to M5).
 *
 * ## Why the parent writes the file, and which parent
 *
 * The claim migration 021 makes is about a file a person has been using: a
 * build at schema 20 wrote it, this build opens it and adds a table, the build
 * before opens it again and must neither refuse it nor lose anything, and this
 * build opens it once more and re-runs nothing. So the version 20 file is made
 * by a build at schema 20, and rows M1 to M4 run against TWO of them:
 *
 *  1. THE PARENT'S OWN SHIPPING STORE, `ManifestStore` imported by absolute
 *     path from the parent checkout (`P379_PARENT_CHECKOUT`, else the phase's
 *     own parent worktree when it is on this Mac). Its files, its migrations
 *     and its stamp are the parent's own (`68e59e0b`, schema 20, the session
 *     list 0.119.0 ships), so M3 is the real older build opening the real
 *     newer file. A named checkout that is not there, or is not a schema 20
 *     build, fails the file rather than skipping it.
 *  2. THIS BUILD'S STORE WITH MIGRATION 021 TAKEN OUT (`../schema` mocked to
 *     its first twenty migrations and version 20), which runs on every Mac,
 *     including every run after the parent worktree is gone.
 *
 * Both are held to the parent's RECORDED schema: the sha256 of the version 20
 * file's `sqlite_master` (every table and index the parent's shipping store
 * makes, recorded by the manifest builder at the parent `68e59e0b` with the
 * parent's own store, sb.sh, 2026-12-03). So the second is the parent's
 * schema byte for byte, and the recording is checked against the parent
 * itself whenever the parent is here.
 *
 * ## What it asserts
 *
 *  M1-M4  The round trip, against each parent: the parent writes a version 20
 *         file with sessions, projects, a folder on a machine, its pin and a
 *         closed folder; this build opens it (021 ran, `user_version` 21, the
 *         minimum 13, the table in D1's shape, every parent row byte for
 *         byte); the parent opens it again (no refusal, `user_version` 20, the
 *         table, its rows and the 021 bookkeeping row KEPT); this build again
 *         (nothing re-run, the rows read back).
 *  M5     Every repository member passes the store's latch under its own name
 *         in `MANIFEST_OPERATIONS` (a store stopped by each member refuses all
 *         five before SQLite is reached), and `UNIQUE(role, folder)` holds in
 *         SQLite and in the repository.
 *  M6-M10 The record itself: derived ids, the names' one spelling, every
 *         refusal on the way in writing nothing, a planted row read as no
 *         record, durable writes, and 021 idempotent over the `.recover`
 *         shape.
 *
 * Nothing here ends a session, starts a process or reaches a network. Every
 * file is a scratch manifest under the system's temporary directory.
 */

import Database from 'better-sqlite3';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ClosedProjectTab } from '../codecs';
import type {
  ManifestOperation,
  ManifestSessionRecord,
  ManifestStore as Store,
  SharedProjectRecord
} from '../store';

let userData = '';
/** What `app.getVersion()` answers: which build stamped `last_opened_by`. */
let appVersion = '';
const PARENT_VERSION = '0.119.0';
const HEAD_VERSION = '0.120.0';

vi.mock('electron', () => ({
  app: { getPath: () => userData, getVersion: () => appVersion }
}));

// The latch posts a notice; the broadcast is recorded rather than sent.
const sent = vi.hoisted(() => [] as { channel: string; payload: unknown }[]);
vi.mock('../../typed-events', () => ({
  broadcastEvent: (channel: string, payload: unknown) => {
    sent.push({ channel, payload });
  }
}));

const { MIGRATIONS } = await import('../schema');
const {
  ManifestStore,
  MANIFEST_MIGRATION_NAMES,
  MANIFEST_MIN_COMPATIBLE_VERSION,
  MANIFEST_OPERATIONS,
  MANIFEST_SCHEMA_VERSION,
  isManifestStopped,
  setManifestFaultHook,
  sharedProjectIdOf
} = await import('../store');

// ---------------------------------------------------------------------------
// The two parents
// ---------------------------------------------------------------------------

/** The members a build at schema 20 is driven through here: the parent's API, which this phase does not move. */
type ParentStore = Pick<
  Store,
  | 'insertSession'
  | 'upsertProject'
  | 'upsertRemoteProject'
  | 'setRemoteFolderPin'
  | 'markProjectTabClosed'
  | 'listSessions'
  | 'listProjects'
  | 'close'
>;

interface ParentModule {
  ManifestStore: new (dbPath: string) => ParentStore;
  MANIFEST_SCHEMA_VERSION: number;
  MANIFEST_MIN_COMPATIBLE_VERSION: number;
  MANIFEST_MIGRATION_NAMES: readonly string[];
}

/** The phase's own parent worktree (build/p379/SPEC.md §0, `68e59e0b`). */
const DEFAULT_PARENT = '/private/var/tmp/tortie-wt/wt-p379-parent';

/** `P379_PARENT_CHECKOUT` when it names one, else the phase's parent worktree when it is here, else none. */
function parentCheckout(): string | null {
  const named = (process.env['P379_PARENT_CHECKOUT'] ?? '').trim();
  if (named !== '') return named;
  return existsSync(join(DEFAULT_PARENT, 'src/main/manifest/store.ts')) ? DEFAULT_PARENT : null;
}

/** The parent's own shipping store, imported by absolute path. Its tree is outside this program, so the path is a value. */
async function importParent(checkout: string): Promise<ParentModule> {
  const file = join(checkout, 'src/main/manifest/store.ts');
  return (await import(/* @vite-ignore */ file)) as ParentModule;
}

/**
 * This build's store with migration 021 taken out: the first twenty
 * migrations, version 20, and the parent's minimum, 13, stated here rather
 * than inherited, so a later move of this build's minimum moves no parent.
 */
async function importStandIn(): Promise<ParentModule> {
  vi.resetModules();
  vi.doMock('../schema', async (importOriginal) => {
    const real = await importOriginal<typeof import('../schema')>();
    const twenty = real.MIGRATIONS.slice(0, 20);
    return {
      ...real,
      MIGRATIONS: twenty,
      MANIFEST_SCHEMA_VERSION: 20,
      MANIFEST_MIN_COMPATIBLE_VERSION: 13,
      MANIFEST_SCHEMA_IDENTITY: { ...real.MANIFEST_SCHEMA_IDENTITY, version: 20, minCompatible: 13 },
      MANIFEST_MIGRATION_NAMES: twenty.map((m) => m.name)
    };
  });
  try {
    return (await import('../store')) as unknown as ParentModule;
  } finally {
    vi.doUnmock('../schema');
    vi.resetModules();
  }
}

const CHECKOUT = parentCheckout();
const PARENTS: { label: string; mod: ParentModule }[] = [
  ...(CHECKOUT === null
    ? []
    : [{ label: "the parent's shipping store", mod: await importParent(CHECKOUT) }]),
  { label: "this build's store with migration 021 taken out", mod: await importStandIn() }
];

/**
 * The parent's version 20 schema: sha256 of `sqlite_master`'s rows (type,
 * name, table, SQL) but SQLite's own, ordered by type and name, as JSON.
 * Recorded with the parent's own shipping store at `68e59e0b`.
 */
const RECORDED_V20_SCHEMA_SHA256 = '42fd97762de6d8d0bd5b77df7e7a245fdee789ecd97ab04a4b66b660afab2451';
/** The tables that schema holds, for a reader of this file. */
const RECORDED_V20_TABLES = [
  'closed_remote_folders',
  'meta',
  'migrations',
  'projects',
  'remote_executions',
  'remote_folder_pins',
  'remote_projects',
  'restore_attempts',
  'sessions'
];

// ---------------------------------------------------------------------------
// Scratch files
// ---------------------------------------------------------------------------

let root = '';
let dbPath = '';
const opened: { close(): void }[] = [];

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'gmux-p379-shared-'));
  userData = root;
  dbPath = join(root, 'manifest.db');
  appVersion = HEAD_VERSION;
  sent.length = 0;
});

afterEach(() => {
  vi.restoreAllMocks();
  setManifestFaultHook(null);
  for (const one of opened.splice(0)) {
    try {
      one.close();
    } catch {
      /* already closed by the test */
    }
  }
  rmSync(root, { recursive: true, force: true });
});

/** This build's store over this test's file, closed in `afterEach` if the test did not. */
function openHead(path = dbPath): Store {
  appVersion = HEAD_VERSION;
  const store = new ManifestStore(path);
  opened.push(store);
  return store;
}

/** A parent's store over this test's file. */
function openParent(mod: ParentModule): ParentStore {
  appVersion = PARENT_VERSION;
  const store = new mod.ManifestStore(dbPath);
  opened.push(store);
  return store;
}

/** A raw handle on this test's file, for what no store can be asked. */
function withRaw<T>(fn: (raw: Database.Database) => T, path = dbPath): T {
  const raw = new Database(path);
  try {
    return fn(raw);
  } finally {
    raw.close();
  }
}

const P1 = '/Users/someone/p1';
const P2 = '/home/someone/p2';
const P3 = '/home/someone/p3';
const CLONE = '/Users/someone/p1-2';
const JOIN = '0123456789abcdef';
const AT = 1_800_000_000_000;

function session(id: string, projectPath: string, machineId?: string): ManifestSessionRecord {
  return {
    id,
    name: id,
    tmuxName: id,
    projectPath,
    cwd: projectPath,
    agent: 'shell',
    status: 'running',
    createdAt: AT,
    argv: ['/bin/zsh'],
    lastSeen: AT,
    ...(machineId === undefined ? {} : { machineId })
  };
}

function closedTab(path: string, machineId: string): ClosedProjectTab {
  return { v: 1, projectId: `project-${path}`, projectName: 'p3', path, closedAt: AT, machineId };
}

/** M1: the parent writes a version 20 file with sessions and projects, through its own API. */
function parentWrites(mod: ParentModule): void {
  const store = openParent(mod);
  store.insertSession(session('s-here', P1));
  store.insertSession(session('s-far', P2, 'macpro'));
  store.upsertProject({ id: 'p-one', path: P1, name: 'p1' });
  store.upsertRemoteProject({ machineId: 'macpro', path: P2, name: 'p2' });
  store.setRemoteFolderPin('macpro', P2, '16777231:12345', AT);
  store.markProjectTabClosed({ path: P3, machineId: 'macpro' }, closedTab(P3, 'macpro'));
  store.close();
}

/** The hub row and the member row this build writes in M2, read back in M3 and M4. */
function headWritesShares(store: Store): SharedProjectRecord[] {
  const hub = store.upsertSharedProject({ role: 'hub', folder: P1, name: 'p1' }, AT + 1);
  store.setSharedProjectKeyNames(hub.id, ['P379B_TOKEN', 'P379A_API_KEY']);
  store.upsertSharedProject({ role: 'member', folder: CLONE, name: 'p1', joinId: JOIN }, AT + 2);
  return store.listSharedProjects();
}

function schemaNumbers(): { version: unknown; min: unknown; openedBy: unknown } {
  return withRaw((raw) => {
    const meta = (key: string): unknown =>
      (raw.prepare('SELECT value FROM meta WHERE key = ?').get(key) as { value: string } | undefined)?.value;
    return {
      version: raw.pragma('user_version', { simple: true }),
      min: meta('min_compatible_version'),
      openedBy: meta('last_opened_by')
    };
  });
}

function tableNames(): string[] {
  return withRaw((raw) =>
    (
      raw
        .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name")
        .all() as { name: string }[]
    ).map((r) => r.name)
  );
}

/** sha256 of `sqlite_master` but SQLite's own rows, as {@link RECORDED_V20_SCHEMA_SHA256} is taken. */
function schemaSha256(): string {
  const rows = withRaw((raw) =>
    raw
      .prepare(
        "SELECT type, name, tbl_name, sql FROM sqlite_master WHERE name NOT LIKE 'sqlite_%' ORDER BY type, name"
      )
      .all()
  );
  return createHash('sha256').update(JSON.stringify(rows)).digest('hex');
}

/** Every row of every table a build at schema 20 owns, but `meta` and `migrations`, in rowid order. */
function parentRows(): Record<string, unknown[]> {
  const out: Record<string, unknown[]> = {};
  withRaw((raw) => {
    for (const table of RECORDED_V20_TABLES) {
      if (table === 'meta' || table === 'migrations') continue;
      out[table] = raw.prepare(`SELECT * FROM ${table} ORDER BY rowid`).all();
    }
  });
  return out;
}

function migrationRows(): { id: number; name: string; applied_at: number }[] {
  return withRaw(
    (raw) =>
      raw.prepare('SELECT id, name, applied_at FROM migrations ORDER BY id').all() as {
        id: number;
        name: string;
        applied_at: number;
      }[]
  );
}

function sharedRows(path = dbPath): unknown[] {
  return withRaw((raw) => raw.prepare('SELECT * FROM shared_projects ORDER BY rowid').all(), path);
}

/** D1's columns, as `PRAGMA table_info` reads them. */
function columns(): { name: string; type: string; notnull: number; pk: number }[] {
  return withRaw((raw) =>
    (raw.pragma('table_info(shared_projects)') as { name: string; type: string; notnull: number; pk: number }[]).map(
      ({ name, type, notnull, pk }) => ({ name, type, notnull, pk })
    )
  );
}

/** The table's unique indexes, each as the columns it names in order. */
function uniqueIndexes(): string[][] {
  return withRaw((raw) =>
    (raw.pragma('index_list(shared_projects)') as { name: string; unique: number }[])
      .filter((i) => i.unique === 1)
      .map((i) => (raw.pragma(`index_info(${i.name})`) as { seqno: number; name: string }[]).sort((a, b) => a.seqno - b.seqno).map((c) => c.name))
      .sort((a, b) => a.join().localeCompare(b.join()))
  );
}

// ---------------------------------------------------------------------------
// M1 to M4, the round trip, against each parent
// ---------------------------------------------------------------------------

for (const parent of PARENTS) {
  describe(`migration 021 against ${parent.label}`, () => {
    it('M1 the parent writes a version 20 file with sessions and projects', () => {
      expect(parent.mod.MANIFEST_SCHEMA_VERSION).toBe(20);
      expect(parent.mod.MANIFEST_MIN_COMPATIBLE_VERSION).toBe(13);
      expect(parent.mod.MANIFEST_MIGRATION_NAMES).toEqual(MANIFEST_MIGRATION_NAMES.slice(0, 20));
      parentWrites(parent.mod);

      expect(schemaNumbers()).toEqual({ version: 20, min: '13', openedBy: PARENT_VERSION });
      expect(tableNames()).toEqual(RECORDED_V20_TABLES);
      expect(tableNames()).not.toContain('shared_projects');
      expect(schemaSha256()).toBe(RECORDED_V20_SCHEMA_SHA256);
      expect(migrationRows().map((m) => m.name)).toEqual(MANIFEST_MIGRATION_NAMES.slice(0, 20));
      const rows = parentRows();
      expect(rows['sessions']).toHaveLength(2);
      expect(rows['projects']).toHaveLength(1);
      expect(rows['remote_projects']).toHaveLength(1);
      expect(rows['remote_folder_pins']).toHaveLength(1);
      expect(rows['closed_remote_folders']).toHaveLength(1);
    });

    it('M2 this build opens it: 021 ran, user_version 21, minimum 13, the table present, every parent row byte for byte', () => {
      expect(MIGRATIONS).toHaveLength(21);
      expect(MIGRATIONS[20]?.name).toBe('021-shared-projects');
      expect(MANIFEST_SCHEMA_VERSION).toBe(21);
      expect(MANIFEST_MIN_COMPATIBLE_VERSION).toBe(13);
      parentWrites(parent.mod);
      const before = parentRows();
      const migrationsBefore = migrationRows();

      const head = openHead();
      expect(head.listSessions().map((s) => s.id).sort()).toEqual(['s-far', 's-here']);
      head.close();

      expect(schemaNumbers()).toEqual({ version: 21, min: '13', openedBy: HEAD_VERSION });
      expect(tableNames()).toEqual([...RECORDED_V20_TABLES, 'shared_projects'].sort());
      expect(columns()).toEqual([
        { name: 'id', type: 'TEXT', notnull: 1, pk: 1 },
        { name: 'role', type: 'TEXT', notnull: 1, pk: 0 },
        { name: 'folder', type: 'TEXT', notnull: 1, pk: 0 },
        { name: 'name', type: 'TEXT', notnull: 1, pk: 0 },
        { name: 'join_id', type: 'TEXT', notnull: 0, pk: 0 },
        { name: 'key_names', type: 'TEXT', notnull: 0, pk: 0 },
        { name: 'created_at', type: 'INTEGER', notnull: 1, pk: 0 }
      ]);
      expect(uniqueIndexes()).toEqual([['id'], ['role', 'folder']]);
      expect(sharedRows()).toEqual([]);
      const migrationsAfter = migrationRows();
      expect(migrationsAfter.slice(0, 20)).toEqual(migrationsBefore);
      expect(migrationsAfter.slice(20).map((m) => m.name)).toEqual(['021-shared-projects']);
      expect(parentRows()).toEqual(before);
    });

    it('M3 the parent opens it again: no refusal, user_version 20, the table and the 021 row KEPT', () => {
      parentWrites(parent.mod);
      const before = parentRows();
      const head = openHead();
      const written = headWritesShares(head);
      head.close();
      expect(written).toHaveLength(2);
      const sharedAtHead = sharedRows();
      const migrationsAtHead = migrationRows();

      // No refusal: the parent's constructor reads the file's minimum (13) and
      // opens it, and a refusal would throw here.
      const again = openParent(parent.mod);
      expect(again.listSessions().map((s) => s.id).sort()).toEqual(['s-far', 's-here']);
      again.close();

      expect(schemaNumbers()).toEqual({ version: 20, min: '13', openedBy: PARENT_VERSION });
      expect(tableNames()).toContain('shared_projects');
      expect(sharedRows()).toEqual(sharedAtHead);
      expect(migrationRows()).toEqual(migrationsAtHead);
      expect(parentRows()).toEqual(before);
    });

    it('M4 this build again: nothing re-run, and the rows it wrote read back', () => {
      parentWrites(parent.mod);
      const before = parentRows();
      const head = openHead();
      const written = headWritesShares(head);
      head.close();
      const migrationsAtHead = migrationRows();
      openParent(parent.mod).close();

      const back = openHead();
      expect(schemaNumbers()).toEqual({ version: 21, min: '13', openedBy: HEAD_VERSION });
      expect(migrationRows()).toEqual(migrationsAtHead);
      expect(back.listSharedProjects()).toEqual(written);
      const hub = written.find((r) => r.role === 'hub');
      expect(hub?.keyNames).toEqual(['P379A_API_KEY', 'P379B_TOKEN']);
      expect(back.getSharedProject(sharedProjectIdOf({ role: 'member', joinId: JOIN }))).toEqual(
        written.find((r) => r.role === 'member')
      );
      expect(back.listSessions().map((s) => s.id).sort()).toEqual(['s-far', 's-here']);
      back.close();
      expect(parentRows()).toEqual(before);
    });
  });
}

// ---------------------------------------------------------------------------
// M5, the latch and the key
// ---------------------------------------------------------------------------

const SHARED_MEMBERS = [
  'listSharedProjects',
  'getSharedProject',
  'upsertSharedProject',
  'setSharedProjectKeyNames',
  'deleteSharedProject'
] as const satisfies readonly ManifestOperation[];

type SharedMember = (typeof SHARED_MEMBERS)[number];

/** One call of each member, with arguments that reach SQLite on a healthy store. */
const CALLS: { readonly [K in SharedMember]: (s: Store) => unknown } = {
  listSharedProjects: (s) => s.listSharedProjects(),
  getSharedProject: (s) => s.getSharedProject(sharedProjectIdOf({ role: 'hub', folder: P1 })),
  upsertSharedProject: (s) => s.upsertSharedProject({ role: 'hub', folder: P2, name: 'p2' }),
  setSharedProjectKeyNames: (s) =>
    s.setSharedProjectKeyNames(sharedProjectIdOf({ role: 'hub', folder: P1 }), ['P379A_API_KEY']),
  deleteSharedProject: (s) => s.deleteSharedProject(sharedProjectIdOf({ role: 'hub', folder: P1 }))
};

function caught(fn: () => unknown): unknown {
  try {
    fn();
  } catch (err) {
    return err;
  }
  return undefined;
}

/** The store's typed refusal naming `operation`. */
function expectStopped(fn: () => unknown, operation: ManifestOperation): void {
  const err = caught(fn);
  expect(isManifestStopped(err)).toBe(true);
  expect((JSON.parse((err as Error).message) as { detail?: unknown }).detail).toBe(operation);
}

/** Every call into SQLite from here on, through the connection's and every statement's entry points. */
function countSqliteCalls(): () => number {
  const probe = new Database(':memory:');
  const statement = Object.getPrototypeOf(probe.prepare('SELECT 1')) as Record<
    'run' | 'get' | 'all' | 'iterate',
    (...args: unknown[]) => unknown
  >;
  probe.close();
  const spies = [
    vi.spyOn(Database.prototype, 'prepare'),
    vi.spyOn(Database.prototype, 'pragma'),
    vi.spyOn(Database.prototype, 'exec'),
    vi.spyOn(Database.prototype, 'transaction'),
    vi.spyOn(statement, 'run'),
    vi.spyOn(statement, 'get'),
    vi.spyOn(statement, 'all'),
    vi.spyOn(statement, 'iterate')
  ];
  return () => spies.reduce((n, spy) => n + spy.mock.calls.length, 0);
}

describe('M5 the latch and the key', () => {
  it('M5 every member passes the latch under its own name, a stopped store refuses each before SQLite, and UNIQUE(role, folder) holds', () => {
    // Named in MANIFEST_OPERATIONS, each.
    for (const member of SHARED_MEMBERS) expect(MANIFEST_OPERATIONS).toContain(member);

    // A store stopped BY each member: the member asked the latch under its own
    // name, and from then on all five refuse with nothing reaching SQLite.
    for (const stopper of SHARED_MEMBERS) {
      const path = join(root, `stopped-by-${stopper}.db`);
      const store = openHead(path);
      const hub = store.upsertSharedProject({ role: 'hub', folder: P1, name: 'p1' }, AT);
      let armed = true;
      setManifestFaultHook((asked) => {
        if (!armed || asked !== stopper) return;
        armed = false;
        throw new Database.SqliteError('database disk image is malformed', 'SQLITE_CORRUPT');
      });
      expectStopped(() => CALLS[stopper](store), stopper);
      expect(armed).toBe(false);
      setManifestFaultHook(null);
      expect(store.stoppedReading()).toBe(true);
      const sqlite = countSqliteCalls();
      for (const member of SHARED_MEMBERS) expectStopped(() => CALLS[member](store), member);
      expect(sqlite()).toBe(0);
      vi.restoreAllMocks();
      // Nothing the refusals answered was written: the hub row stands as it was.
      expect(sharedRows(path)).toEqual([
        { id: hub.id, role: 'hub', folder: P1, name: 'p1', join_id: null, key_names: null, created_at: AT }
      ]);
    }

    // UNIQUE(role, folder), in SQLite beneath the repository...
    const store = openHead();
    store.upsertSharedProject({ role: 'member', folder: CLONE, name: 'p1', joinId: JOIN }, AT);
    const duplicate = caught(() =>
      withRaw((raw) =>
        raw
          .prepare(
            'INSERT INTO shared_projects (id, role, folder, name, join_id, key_names, created_at) VALUES (?, ?, ?, ?, ?, NULL, ?)'
          )
          .run('f'.repeat(32), 'member', CLONE, 'other', 'fedcba9876543210', AT)
      )
    );
    expect(duplicate).toBeInstanceOf(Database.SqliteError);
    expect((duplicate as { code?: unknown }).code).toBe('SQLITE_CONSTRAINT_UNIQUE');
    // ...and in the repository: a second join claiming the folder is refused, typed, with nothing written.
    const refusal = caught(() =>
      store.upsertSharedProject({ role: 'member', folder: CLONE, name: 'p1', joinId: 'fedcba9876543210' }, AT)
    );
    expect(refusal).toBeInstanceOf(Error);
    expect(JSON.parse((refusal as Error).message)).toMatchObject({ code: 'INVALID_INPUT' });
    expect(store.getSharedProject(sharedProjectIdOf({ role: 'member', joinId: 'fedcba9876543210' }))).toBeUndefined();
    expect(sharedRows()).toHaveLength(1);
    // A hub and a member of one folder are two rows: the key is the role AND the folder.
    store.upsertSharedProject({ role: 'hub', folder: CLONE, name: 'p1' }, AT);
    expect(store.listSharedProjects().map((r) => [r.role, r.folder])).toEqual([
      ['hub', CLONE],
      ['member', CLONE]
    ]);
  });
});

// ---------------------------------------------------------------------------
// M6 to M10, the record
// ---------------------------------------------------------------------------

function sha32(text: string): string {
  return createHash('sha256').update(text, 'utf8').digest('hex').slice(0, 32);
}

function invalidInput(fn: () => unknown): string {
  const err = caught(fn);
  expect(err).toBeInstanceOf(Error);
  const payload = JSON.parse((err as Error).message) as { code: string; message: string };
  expect(payload.code).toBe('INVALID_INPUT');
  expect(payload.message.endsWith('Nothing was written.')).toBe(true);
  return payload.message;
}

describe('the record', () => {
  it('M6 an id is derived from its key, the names keep one spelling, and a second write of a key is the same row', () => {
    expect(sharedProjectIdOf({ role: 'hub', folder: P1 })).toBe(sha32(`tortie-share-hub-v1\n${P1}`));
    expect(sharedProjectIdOf({ role: 'member', joinId: JOIN })).toBe(sha32(`tortie-share-member-v1\n${JOIN}`));
    const store = openHead();

    const hub = store.upsertSharedProject({ role: 'hub', folder: P1, name: 'p1' }, AT);
    expect(hub).toEqual({
      id: sha32(`tortie-share-hub-v1\n${P1}`),
      role: 'hub',
      folder: P1,
      name: 'p1',
      joinId: null,
      keyNames: null,
      createdAt: AT
    });
    expect(store.setSharedProjectKeyNames(hub.id, ['P379B_TOKEN', 'P379A_API_KEY'])?.keyNames).toEqual([
      'P379A_API_KEY',
      'P379B_TOKEN'
    ]);
    expect((sharedRows()[0] as { key_names: unknown }).key_names).toBe('["P379A_API_KEY","P379B_TOKEN"]');

    // The same folder again: the same row, the new name, the first instant and the names kept.
    const renamed = store.upsertSharedProject({ role: 'hub', folder: P1, name: 'p1 renamed' }, AT + 5_000);
    expect(renamed).toEqual({ ...hub, name: 'p1 renamed', keyNames: ['P379A_API_KEY', 'P379B_TOKEN'] });

    const member = store.upsertSharedProject({ role: 'member', folder: CLONE, name: 'p1', joinId: JOIN }, AT + 1);
    expect(member).toEqual({
      id: sha32(`tortie-share-member-v1\n${JOIN}`),
      role: 'member',
      folder: CLONE,
      name: 'p1',
      joinId: JOIN,
      keyNames: null,
      createdAt: AT + 1
    });
    expect(store.listSharedProjects()).toEqual([renamed, member]);
    expect(store.getSharedProject(member.id)).toEqual(member);

    // An empty list is a choice of none; an id no row has writes nothing.
    expect(store.setSharedProjectKeyNames(hub.id, [])?.keyNames).toEqual([]);
    expect(store.setSharedProjectKeyNames('a'.repeat(32), ['P379A_API_KEY'])).toBeUndefined();
    expect(store.getSharedProject('a'.repeat(32))).toBeUndefined();

    expect(store.deleteSharedProject(member.id)).toBe(true);
    expect(store.deleteSharedProject(member.id)).toBe(false);
    expect(store.deleteSharedProject('not an id')).toBe(false);
    expect(store.listSharedProjects().map((r) => r.id)).toEqual([hub.id]);
  });

  it('M7 every refusal on the way in writes nothing', () => {
    const store = openHead();
    const hub = store.upsertSharedProject({ role: 'hub', folder: P1, name: 'p1' }, AT);
    store.setSharedProjectKeyNames(hub.id, ['P379A_API_KEY']);
    const member = store.upsertSharedProject({ role: 'member', folder: CLONE, name: 'p1', joinId: JOIN }, AT);
    const before = sharedRows();

    const upserts: unknown[] = [
      { role: 'other', folder: P2, name: 'p2' },
      { role: 'hub', folder: 'p2', name: 'p2' },
      { role: 'hub', folder: '', name: 'p2' },
      { role: 'hub', folder: `${P2}\u0000x`, name: 'p2' },
      { role: 'hub', folder: `/${'x'.repeat(4_096)}`, name: 'p2' },
      { role: 'hub', folder: P2, name: '' },
      { role: 'hub', folder: P2, name: 'n'.repeat(1_025) },
      { role: 'hub', folder: P2, name: 'p2\u0000' },
      { role: 'member', folder: P2, name: 'p2' },
      { role: 'member', folder: P2, name: 'p2', joinId: 'XYZ' },
      { role: 'member', folder: P2, name: 'p2', joinId: '0123456789abcde' },
      { role: 'member', folder: P2, name: 'p2', joinId: '0123456789ABCDEF' }
    ];
    for (const input of upserts) {
      invalidInput(() => store.upsertSharedProject(input as never, AT));
    }
    for (const at of [1.5, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      invalidInput(() => store.upsertSharedProject({ role: 'hub', folder: P2, name: 'p2' }, at));
    }

    const names: unknown[] = [
      ['lower_key'],
      ['A=B'],
      ['A_KEY=secret'],
      [`A${'B'.repeat(64)}`],
      ['1ABC'],
      ['A-B'],
      [' A_KEY'],
      ['P379A_API_KEY', 'P379A_API_KEY'],
      Array.from({ length: 17 }, (_, i) => `K${String(i)}_KEY`),
      [42],
      'P379A_API_KEY'
    ];
    for (const list of names) {
      invalidInput(() => store.setSharedProjectKeyNames(hub.id, list as never));
    }
    // A member row's names are the second person's accepted record, never kept here.
    invalidInput(() => store.setSharedProjectKeyNames(member.id, ['P379A_API_KEY']));

    expect(sharedRows()).toEqual(before);
    // Sixteen, the cap, is kept.
    const sixteen = Array.from({ length: 16 }, (_, i) => `K${String(i).padStart(2, '0')}_KEY`);
    expect(store.setSharedProjectKeyNames(hub.id, sixteen)?.keyNames).toEqual(sixteen);
  });

  it('M8 a planted row not in the one shape reads as no record, whole, and the list leaves it out', () => {
    const store = openHead();
    const honest = store.upsertSharedProject({ role: 'hub', folder: P1, name: 'p1' }, AT);
    const hubId = (folder: string): string => sha32(`tortie-share-hub-v1\n${folder}`);
    const memberId = (join: string): string => sha32(`tortie-share-member-v1\n${join}`);
    // [id, role, folder, name, join_id, key_names, created_at]
    const planted: unknown[][] = [
      [hubId('/a/1'), 'owner', '/a/1', 'n', null, null, AT],
      [hubId('/elsewhere'), 'hub', '/a/2', 'n', null, null, AT],
      ['A'.repeat(32), 'hub', '/a/3', 'n', null, null, AT],
      [hubId('/a/4'), 'hub', '/a/4', 'n', '0123456789abcdef', null, AT],
      [memberId('1111111111111111'), 'member', '/a/5', 'n', null, null, AT],
      [memberId('2222222222222222'), 'member', '/a/6', 'n', '2222222222222222', '[]', AT],
      [hubId('/a/7'), 'hub', '/a/7', 'n', null, '["B_KEY","A_KEY"]', AT],
      [hubId('/a/8'), 'hub', '/a/8', 'n', null, '["A_KEY","A_KEY"]', AT],
      [hubId('/a/9'), 'hub', '/a/9', 'n', null, '["A_KEY", "B_KEY"]', AT],
      [hubId('/a/10'), 'hub', '/a/10', 'n', null, '[A_KEY]', AT],
      [hubId('/a/11'), 'hub', '/a/11', 'n', null, '["a_key"]', AT],
      [hubId('/a/12'), 'hub', '/a/12', 'n', null, JSON.stringify(Array.from({ length: 17 }, (_, i) => `K${String(i).padStart(2, '0')}_KEY`)), AT],
      [hubId('/a/13'), 'hub', '/a/13', 'n', null, null, 'abc'],
      [hubId('/a/14'), 'hub', '/a/14', 'n', null, null, 1.5],
      [hubId('a/15'), 'hub', 'a/15', 'n', null, null, AT],
      [hubId('/a/16'), 'hub', '/a/16', '', null, null, AT],
      [hubId('/a/17'), 'hub', '/a/17', 'n', null, '{"A_KEY":1}', AT]
    ];
    withRaw((raw) => {
      const put = raw.prepare(
        'INSERT INTO shared_projects (id, role, folder, name, join_id, key_names, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
      );
      for (const row of planted) put.run(...row);
    });
    for (const row of planted) {
      expect(store.getSharedProject(row[0] as string)).toBeUndefined();
    }
    expect(store.listSharedProjects()).toEqual([honest]);
    // A row in the one shape planted beside them still reads.
    withRaw((raw) => {
      raw
        .prepare(
          'INSERT INTO shared_projects (id, role, folder, name, join_id, key_names, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
        )
        .run(memberId('3333333333333333'), 'member', '/a/18', 'n', '3333333333333333', null, AT);
    });
    expect(store.getSharedProject(memberId('3333333333333333'))).toEqual({
      id: memberId('3333333333333333'),
      role: 'member',
      folder: '/a/18',
      name: 'n',
      joinId: '3333333333333333',
      keyNames: null,
      createdAt: AT
    });
    // A write under an id a planted row holds is refused with nothing written.
    const before = sharedRows();
    invalidInput(() => store.upsertSharedProject({ role: 'hub', folder: '/a/4', name: 'n' }, AT));
    expect(sharedRows()).toEqual(before);
  });

  it('M9 every write is one durable commit, and a read is not', () => {
    const store = openHead();
    const real = Database.prototype.pragma;
    const pragmas: string[] = [];
    vi.spyOn(Database.prototype, 'pragma').mockImplementation(function (
      this: Database.Database,
      source: string,
      options?: Database.PragmaOptions
    ): unknown {
      pragmas.push(source);
      return real.call(this, source, options);
    });
    const durable = ['synchronous = FULL', 'fullfsync = 1', 'fullfsync = 0', 'synchronous = NORMAL'];
    const traced = (fn: () => unknown): string[] => {
      pragmas.length = 0;
      fn();
      return pragmas.filter((p) => p.startsWith('synchronous') || p.startsWith('fullfsync'));
    };
    let id = '';
    expect(traced(() => (id = store.upsertSharedProject({ role: 'hub', folder: P1, name: 'p1' }, AT).id))).toEqual(durable);
    expect(traced(() => store.setSharedProjectKeyNames(id, ['P379A_API_KEY']))).toEqual(durable);
    expect(traced(() => store.listSharedProjects())).toEqual([]);
    expect(traced(() => store.getSharedProject(id))).toEqual([]);
    expect(traced(() => store.deleteSharedProject(id))).toEqual(durable);
  });

  it('M10 021 is idempotent: a file holding the table with no 021 bookkeeping row (the .recover shape) opens and keeps its rows', () => {
    const store = openHead();
    const hub = store.upsertSharedProject({ role: 'hub', folder: P1, name: 'p1' }, AT);
    store.close();
    withRaw((raw) => {
      raw.prepare("DELETE FROM migrations WHERE name = '021-shared-projects'").run();
    });
    const again = openHead();
    expect(again.getSharedProject(hub.id)).toEqual(hub);
    expect(migrationRows().filter((m) => m.name === '021-shared-projects')).toHaveLength(1);
    again.close();
  });
});
