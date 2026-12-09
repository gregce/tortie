/**
 * Phase 379.2: Open brings back an orchestrator's project (build/p3792/SPEC.md
 * D1 to D5, §6 rows OP1 to OP3). Every title begins with its row id.
 *
 * THE WORLD. The REAL `../sessions.ts`, started with a joins store this file
 * keeps in memory (its reader and writer are fakes, so no seal is asked of the
 * joins file); the REAL `../setup.ts`, reading the joins through
 * `../sessions.ts` as the app does; and the REAL registrar `../ipc.ts` with its
 * broadcaster, the typed wrapper and the event broadcaster recorders.
 * Everything that would reach a process, the vault or another Mac is a fake:
 * the share client, the clone engine, the session core, the scan. `electron`
 * is mocked with a reversible seal over a scratch `userData`, so the confirm
 * records Start writes are the real ones.
 *
 * WHAT THESE HOLD, each red if its clause is taken out:
 *
 * - OP1 `openSharedProject` hands an Orchestrator join's Open to its seam once,
 *   with the bare id, and writes, schedules and tells nothing; a Sessions
 *   join's Open writes `open: true`, schedules its read and tells both
 *   listeners, as at the parent, and never calls the seam; an id that names no
 *   join calls nothing; a seam that throws leaves the store as it was and logs
 *   one reason word.
 * - OP2 `openOrchestratorProject` only reads: it tells every started listener
 *   `{ joinId, sessionId, folder }` exactly when Start made the session, from
 *   the run or from the record, makes no run and starts no pass; before Start,
 *   a record naming no session, a Sessions join, a left join and a quit tell
 *   nothing; and Start's own event stays `{ joinId, sessionId }`.
 * - OP3 the registrar end to end, the seam composed as `../../capabilities.ts`
 *   composes it with a recording raise; and that composition read from
 *   `../../capabilities.ts` with the TypeScript parser, each way of breaking it
 *   red beside a copy with a comment added.
 *
 * Every path, id and name is invented; nothing reaches past this file's
 * scratch folder; no process is started.
 */

import { createHash, createPrivateKey, createPublicKey } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import ts from 'typescript';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';

import type { CreateSessionInput, Project, Session } from '@shared/types';

const hoisted = vi.hoisted(() => ({
  userData: '',
  logs: [] as unknown[][],
  handlers: new Map<string, (...args: unknown[]) => unknown>(),
  broadcasts: [] as { channel: string; payload: unknown[] }[]
}));

const SEAL = '--p3792-open--';

vi.mock('electron', () => ({
  app: { getPath: () => hoisted.userData, isReady: () => true, isPackaged: false },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(`${SEAL}${text}`, 'utf8'),
    decryptString: (buf: Buffer) => {
      const text = buf.toString('utf8');
      if (!text.startsWith(SEAL)) throw new Error('not ours');
      return text.slice(SEAL.length);
    }
  },
  BrowserWindow: { getAllWindows: () => [] }
}));

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const record =
    (level: string) =>
    (...args: unknown[]): void => {
      hoisted.logs.push([level, ...args]);
    };
  return { ...real, getLog: () => ({ error: record('error'), warn: record('warn'), info: record('info'), debug: record('debug') }) };
});

vi.mock('../../typed-ipc', () => ({
  handle: (_ipc: unknown, channel: string, fn: (...args: unknown[]) => unknown) => {
    hoisted.handlers.set(channel, fn);
  }
}));

vi.mock('../../typed-events', () => ({
  broadcastEvent: (channel: string, ...payload: unknown[]) => {
    hoisted.broadcasts.push({ channel, payload });
  },
  sendEvent: () => undefined
}));

const SCRATCH = mkdtempSync(join(tmpdir(), 'p3792-open-'));
hoisted.userData = join(SCRATCH, 'userData');
mkdirSync(hoisted.userData, { recursive: true });

const sessions = await import('../sessions');
const setup = await import('../setup');
const ipcMod = await import('../ipc');
const stateFiles = await import('../state-files');
const confirmRecord = await import('../../config/confirm-record');

type SharedStore = import('../store').SharedStore;
type ShareClient = import('../client').ShareClient;
type SetupDeps = import('../setup').SetupDeps;
type SharingOrchestratorPort = import('../ipc').SharingOrchestratorPort;

afterEach(() => {
  setup.resetSetupForTests();
  sessions.resetSharedProjectsForTests();
  confirmRecord.writeConfirmRecords({});
  hoisted.handlers.clear();
  hoisted.broadcasts.length = 0;
});

afterAll(() => {
  rmSync(SCRATCH, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// Fixtures: every path, id and name invented
// ---------------------------------------------------------------------------

const b64u = (b: Buffer | string): string => Buffer.from(b).toString('base64url');
function spkiFromSeed(kind: 'ed25519' | 'x25519', seed: number): string {
  const prefix = kind === 'ed25519' ? '302e020100300506032b657004220420' : '302e020100300506032b656e04220420';
  const pkcs8 = Buffer.concat([Buffer.from(prefix, 'hex'), Buffer.alloc(32, seed)]);
  const key = createPrivateKey({ key: pkcs8, format: 'der', type: 'pkcs8' });
  return b64u(createPublicKey(key).export({ format: 'der', type: 'spki' }));
}

const HOST = 'mac.tail00000.ts.net';
const REMOTE = 'https://example.invalid/someone/p1.git';
const JOINED_AT = 1_800_000_000_000;
const NOW = JOINED_AT + 60_000;
const HOME = join(SCRATCH, 'home');
const CLONE = join(HOME, 'p1');
mkdirSync(CLONE, { recursive: true });

/** An Orchestrator join whose record says Start made `local-7` in its clone. */
const ORCH = 'aaaaaaaaaaaaaaaa';
/** An Orchestrator join before Start: no setup record yet. */
const BEFORE = 'bbbbbbbbbbbbbbbb';
/** A Sessions join, its tab closed. */
const SESS = 'cccccccccccccccc';
/** An Orchestrator join whose record says started but names no session. */
const NAMELESS = 'dddddddddddddddd';
/** A join no store holds: one that was left. */
const LEFT = 'eeeeeeeeeeeeeeee';

function deviceKeys(seed: number): Record<string, string> {
  const k = (n: number): string => b64u(createHash('sha256').update(`p3792-open-${String(seed)}-${String(n)}`).digest());
  return { signingKey: k(1), exchangeKey: k(2), clientKey: k(3), signPrivate: k(4), exchangePrivate: k(5), clientPrivate: k(6), cert: k(7) };
}

/** A setup block as `../setup.ts` writes it, every row done but the keys, read back whole by `setupRecordOf`. */
function setupRecord(over: { started: boolean; session: string | null; folder: string | null }): unknown {
  const row = (id: string, label: string, detail: string, state = 'done'): Record<string, unknown> => ({ id, state, label, detail, percent: null, sub: null });
  return {
    v: 1,
    rows: [
      row('joined', 'Joined mac', '16:02'),
      row('folder', 'Shared folder', 'rules 2 · 0 phases held'),
      row('remote', 'example.invalid', 'can read'),
      row('code', 'Code', '~/p1'),
      row('keys', 'Keys', 'waiting for mac', 'next'),
      row('claude', 'Claude Code', '2.1.226')
    ],
    remote: REMOTE,
    folder: over.folder,
    started: over.started,
    session: over.session
  };
}

/** One join record as the store holds it; an Orchestrator join carries its block and is open, as the join stores it. */
function joinRecord(id: string, name: string, seed: number, orchestrator?: { clone: string; setup: unknown }): Record<string, unknown> {
  return {
    id,
    host: HOST,
    port: 10000,
    fp: b64u(createHash('sha256').update('a made-up door key').digest()),
    dk: spkiFromSeed('ed25519', 7),
    dx: spkiFromSeed('x25519', 9),
    from: 'mac',
    name,
    folder: `${name} on mac`,
    label: 'laptop',
    open: orchestrator !== undefined,
    joinedAt: JOINED_AT,
    device: deviceKeys(seed),
    ...(orchestrator === undefined ? {} : { orchestrator: { clone: orchestrator.clone, give: 'read', setup: orchestrator.setup, keysGen: 0 } })
  };
}

const STARTED_RECORD = setupRecord({ started: true, session: 'local-7', folder: CLONE });

function theJoins(): Record<string, unknown>[] {
  return [
    joinRecord(ORCH, 'p1', 1, { clone: CLONE, setup: STARTED_RECORD }),
    joinRecord(BEFORE, 'p2', 2, { clone: join(HOME, 'p2'), setup: null }),
    joinRecord(SESS, 'p3', 3),
    joinRecord(NAMELESS, 'p4', 4, { clone: join(HOME, 'p4'), setup: setupRecord({ started: true, session: null, folder: join(HOME, 'p4') }) })
  ];
}

/** The joins world: the store in memory, what was written, which joins' clients read, what the listeners heard. */
interface JoinsWorld {
  mem: SharedStore;
  writes: SharedStore[];
  reads: string[];
  joinsTold: number;
  sessionsTold: number;
}

/** Start the REAL joins module over a store in memory, its Orchestrator Open handed to `seam`. */
function startJoins(seam: (joinId: string) => void, joins: Record<string, unknown>[] = theJoins()): JoinsWorld {
  const w: JoinsWorld = { mem: { joins } as unknown as SharedStore, writes: [], reads: [], joinsTold: 0, sessionsTold: 0 };
  const signerOf = new Map(joins.map((j) => [(j['device'] as Record<string, string>)['signingKey'], j['id'] as string]));
  sessions.startSharedProjects({
    now: () => NOW,
    env: () => ({}),
    readStore: () => ({ store: w.mem, sealKnown: true }),
    writeStore: (next) => {
      w.writes.push(next);
      w.mem = next;
      return true;
    },
    // A read of a join's list is recorded by the join it was for, and answers nothing.
    clientOf: (join) =>
      ({
        sessions: async () => {
          w.reads.push(signerOf.get(join.device.signingKey) ?? '?');
          return null;
        },
        close: () => undefined
      }) as unknown as ShareClient,
    home: () => HOME,
    taken: () => false,
    openOrchestrator: seam
  });
  sessions.onSharedJoinsChanged(() => {
    w.joinsTold += 1;
  });
  sessions.onSharedSessionsChanged(() => {
    w.sessionsTold += 1;
  });
  return w;
}

/** What the setup is handed in this file: every seam that would reach a process, the vault or the hub, faked and counted. */
interface SetupCounts {
  claude: number;
  keys: number;
  trees: number;
  preflights: number;
  starts: number;
}

function configureSetupWorld(over: Partial<SetupDeps> = {}): SetupCounts {
  const counts: SetupCounts = { claude: 0, keys: 0, trees: 0, preflights: 0, starts: 0 };
  setup.configureSetup({
    home: () => HOME,
    cloner: () => ({
      start: async (input) => {
        counts.starts += 1;
        return input.cloneId;
      },
      cancel: () => undefined,
      dispose: async () => undefined,
      preflight: async (input) => {
        counts.preflights += 1;
        return { url: input.raw, host: 'example.invalid' };
      }
    }),
    core: () => null,
    tree: () => {
      counts.trees += 1;
      return null;
    },
    keyNames: async () => {
      counts.keys += 1;
      return null;
    },
    claudeVersion: async () => {
      counts.claude += 1;
      return { installed: true, version: '2.1.226 (Claude Code)' };
    },
    launchArgs: () => [],
    claudeRowArgs: () => [],
    capture: () => false,
    report: () => undefined,
    cloneReady: () => undefined,
    onPulled: () => () => undefined,
    onSettings: () => () => undefined,
    ...over
  });
  return counts;
}

async function settle(ms = 40): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function until(test: () => boolean, ms = 8_000): Promise<void> {
  const end = Date.now() + ms;
  while (!test()) {
    if (Date.now() > end) throw new Error('timed out waiting');
    await settle(5);
  }
}

const warnsSince = (from: number): unknown[][] => hoisted.logs.slice(from).filter((l) => l[0] === 'warn');

// ---------------------------------------------------------------------------
// OP1: openSharedProject hands an Orchestrator join's Open to its seam
// ---------------------------------------------------------------------------

describe('OP1: openSharedProject hands an Orchestrator join to its seam and moves nothing of its own', () => {
  it('OP1 an Orchestrator join calls the seam once with its bare id, before Start or after it, and writes, schedules and tells nothing', async () => {
    const seam: string[] = [];
    const w = startJoins((joinId) => seam.push(joinId));
    const before = JSON.stringify(w.mem);
    sessions.openSharedProject(`share:${ORCH}`);
    expect(seam).toEqual([ORCH]);
    sessions.openSharedProject(`share:${BEFORE}`);
    expect(seam).toEqual([ORCH, BEFORE]);
    await settle();
    expect(w.writes).toEqual([]);
    expect(JSON.stringify(w.mem)).toBe(before);
    expect(w.joinsTold).toBe(0);
    expect(w.sessionsTold).toBe(0);
    // No read of either join's list was scheduled: an Orchestrator join's list waits for its hold (D14).
    expect(w.reads).toEqual([]);
    expect(sessions.sharedJoins().find((j) => j.id === `share:${ORCH}`)?.open).toBe(true);
  });

  it('OP1 a Sessions join’s Open is the parent’s: open written, its read scheduled, both listeners told, and the seam never called', async () => {
    const seam: string[] = [];
    const w = startJoins((joinId) => seam.push(joinId));
    sessions.openSharedProject(`share:${SESS}`);
    // At once, as at the parent: one write of `open: true`, then the sessions and the joins told once each.
    expect(w.writes).toHaveLength(1);
    expect((w.writes[0]?.joins.find((j) => j.id === SESS) as { open?: boolean } | undefined)?.open).toBe(true);
    expect(w.sessionsTold).toBe(1);
    expect(w.joinsTold).toBe(1);
    // Its list is read at once, by the timer the parent scheduled.
    await until(() => w.reads.length > 0);
    expect(w.reads).toEqual([SESS]);
    expect(seam).toEqual([]);
    // A second Open of a tab already open writes nothing more, as at the parent.
    const writes = w.writes.length;
    sessions.openSharedProject(`share:${SESS}`);
    expect(w.writes).toHaveLength(writes);
    expect(seam).toEqual([]);
  });

  it('OP1 an id that names no join, a malformed id, a bare id and a left join call nothing and move nothing', async () => {
    const seam: string[] = [];
    const w = startJoins((joinId) => seam.push(joinId));
    for (const id of [`share:${LEFT}`, 'share:not-hex', `share:${ORCH}x`, ORCH, '', 'share:']) sessions.openSharedProject(id);
    // A join left after the store was read: Leave, then the stale press.
    sessions.leaveSharedProject(`share:${BEFORE}`);
    const writes = w.writes.length;
    const told = [w.joinsTold, w.sessionsTold];
    sessions.openSharedProject(`share:${BEFORE}`);
    await settle();
    expect(seam).toEqual([]);
    expect(w.writes).toHaveLength(writes);
    expect([w.joinsTold, w.sessionsTold]).toEqual(told);
    expect(w.reads).toEqual([]);
  });

  it('OP1 a seam that throws leaves the store as it was and logs one reason word, naming no id and no folder', async () => {
    const w = startJoins(() => {
      throw new Error(`a fault naming ${CLONE}`);
    });
    const before = JSON.stringify(w.mem);
    const from = hoisted.logs.length;
    expect(() => sessions.openSharedProject(`share:${ORCH}`)).not.toThrow();
    await settle();
    expect(w.writes).toEqual([]);
    expect(JSON.stringify(w.mem)).toBe(before);
    expect([w.joinsTold, w.sessionsTold]).toEqual([0, 0]);
    const warns = warnsSince(from);
    expect(warns).toHaveLength(1);
    const line = JSON.stringify(warns[0]);
    expect(line).not.toContain(ORCH);
    expect(line).not.toContain(CLONE);
    expect(line).not.toContain('fault');
  });
});

// ---------------------------------------------------------------------------
// OP2: openOrchestratorProject only reads, and tells Start's own event with the folder
// ---------------------------------------------------------------------------

describe('OP2: openOrchestratorProject tells the started listeners exactly when Start made the session', () => {
  it('OP2 after Start, read from the record with no run: each listener told { joinId, sessionId, folder } once a call, true answered, and no run made, no pass, no row moved', async () => {
    const w = startJoins(() => undefined);
    const counts = configureSetupWorld();
    const told: unknown[][] = [[], []];
    setup.onStarted((s) => told[0]?.push(s));
    setup.onStarted((s) => told[1]?.push(s));
    const before = JSON.stringify(w.mem);
    expect(setup.openOrchestratorProject(`share:${ORCH}`)).toBe(true);
    const want = { joinId: ORCH, sessionId: 'local-7', folder: CLONE };
    expect(told).toEqual([[want], [want]]);
    expect(Object.keys(told[0]?.[0] as object).sort()).toEqual(['folder', 'joinId', 'sessionId']);
    // A second Open tells again, once.
    expect(setup.openOrchestratorProject(ORCH)).toBe(true);
    expect(told).toEqual([
      [want, want],
      [want, want]
    ]);
    await settle();
    // ONLY READS: nothing asked of the scan, the vault, the hub's tree or the clone engine, nothing written.
    expect(counts).toEqual({ claude: 0, keys: 0, trees: 0, preflights: 0, starts: 0 });
    expect(w.writes).toEqual([]);
    expect(JSON.stringify(w.mem)).toBe(before);
    // No run was made: the next read of the sheet makes a FRESH run, which asks Claude Code at once.
    expect(setup.setupFor(ORCH)?.started).toBe(true);
    expect(counts.claude).toBe(1);
  });

  it('OP2 after Start, read from the run this process holds: the same event, from the run', async () => {
    startJoins(() => undefined);
    configureSetupWorld();
    // The boot's begin: a run made from the record.
    setup.beginSetup(ORCH);
    const told: unknown[] = [];
    setup.onStarted((s) => told.push(s));
    expect(setup.openOrchestratorProject(ORCH)).toBe(true);
    expect(told).toEqual([{ joinId: ORCH, sessionId: 'local-7', folder: CLONE }]);
    await settle();
  });

  it('OP2 before Start, a record naming no session, a Sessions join, a left join, an id that is no join and a quit tell nothing and answer false', async () => {
    startJoins(() => undefined);
    configureSetupWorld();
    const told: unknown[] = [];
    setup.onStarted((s) => told.push(s));
    for (const id of [BEFORE, NAMELESS, SESS, LEFT, `share:${SESS}`, 'share:not-hex', '', 'x'.repeat(16)]) {
      expect(setup.openOrchestratorProject(id), id).toBe(false);
    }
    // Before Start with a run of its own (not started): still false.
    setup.beginSetup(BEFORE);
    expect(setup.openOrchestratorProject(BEFORE)).toBe(false);
    // Left after the run was made: the join is gone, so nothing is told even from a run.
    setup.beginSetup(ORCH);
    sessions.leaveSharedProject(`share:${ORCH}`);
    expect(setup.openOrchestratorProject(ORCH)).toBe(false);
    expect(told).toEqual([]);
    await settle();
  });

  it('OP2 a quit under way answers false and tells nothing', async () => {
    startJoins(() => undefined);
    configureSetupWorld();
    const told: unknown[] = [];
    setup.onStarted((s) => told.push(s));
    await setup.disposeSetup(10);
    expect(setup.openOrchestratorProject(ORCH)).toBe(false);
    expect(told).toEqual([]);
  });

  it('OP2 a listener that throws does not stop the next one, and the throw is one reason word', () => {
    startJoins(() => undefined);
    configureSetupWorld();
    const told: unknown[] = [];
    setup.onStarted(() => {
      throw new Error('a listener fault');
    });
    setup.onStarted((s) => told.push(s));
    const from = hoisted.logs.length;
    expect(setup.openOrchestratorProject(ORCH)).toBe(true);
    expect(told).toHaveLength(1);
    expect(warnsSince(from)).toHaveLength(1);
    expect(JSON.stringify(warnsSince(from))).not.toContain('fault');
  });

  it('OP2 Start’s own event stays exactly { joinId, sessionId }, and Open after it tells the same session with the clone’s folder', async () => {
    // A join whose code is already at ~/p9: its own `.git` folder, adopted (the adoption check answers yes here).
    const START = '1111111111111111';
    const clone = join(HOME, 'p9');
    mkdirSync(join(clone, '.git'), { recursive: true });
    const w = startJoins(() => undefined, [...theJoins(), joinRecord(START, 'p9', 9, { clone, setup: null })]);
    const member = stateFiles.memberIdOf('his-door-signing-key');
    const tree = {
      tip: 'a'.repeat(40),
      files: [
        { path: 'state/project.json', text: stateFiles.projectText({ branch: 'main', member, name: 'p9', remote: REMOTE }) },
        { path: 'rules/a.md', text: 'one\n' }
      ]
    };
    const projects: Project[] = [];
    const created: CreateSessionInput[] = [];
    configureSetupWorld({
      tree: (id) => (id === START ? tree : null),
      isCloneOf: async () => true,
      // Phase 383 (build/p383/SPEC.md D6): git's own word on the folder, answered here as the origin is, so no process starts.
      copyState: async () => ({ toplevel: true, listed: true, branch: 'main', changes: 0 }),
      core: () => ({
        listProjects: () => [...projects],
        listSessions: () => [],
        addProject: async (path) => {
          const known = projects.find((p) => p.path === path);
          if (known !== undefined) return known;
          const project: Project = { id: `p-${String(projects.length + 1)}`, path, name: 'p9' };
          projects.push(project);
          return project;
        },
        createSession: async (input) => {
          created.push(input);
          return { id: `local-${String(created.length)}`, name: input.name, projectPath: input.projectPath } as unknown as Session;
        }
      }),
      ensureFolder: () => ({ ok: true, dir: join(clone, '.tortie-shared') }),
      materialize: () => true,
      linkedVersion: () => null
    });
    const told: unknown[] = [];
    setup.onStarted((s) => told.push(s));
    setup.beginSetup(START);
    await until(() => setup.setupFor(START)?.ready === true);
    expect(setup.setupFor(START)?.rows.find((r) => r.id === 'code')?.detail).toBe('~/p9');
    const review = setup.review(START);
    const answer = await setup.startOrchestrator({ joinId: START, versionRead: review?.version ?? '', namesRead: [], lineRead: null });
    expect(answer).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(created).toHaveLength(1);
    // Start's own event: exactly the parent's two keys, no folder.
    expect(told).toEqual([{ joinId: START, sessionId: 'local-1' }]);
    expect(Object.keys(told[0] as object).sort()).toEqual(['joinId', 'sessionId']);
    // The record now says Start made it, through the joins' own writer.
    const record = setup.setupRecordOf((w.mem.joins.find((j) => j.id === START)?.orchestrator as { setup?: unknown } | undefined)?.setup);
    expect(record).toMatchObject({ started: true, session: 'local-1', folder: clone });
    // Open after it: the same session, the folder appended, and nothing more created.
    expect(setup.openOrchestratorProject(START)).toBe(true);
    expect(told).toEqual([{ joinId: START, sessionId: 'local-1' }, { joinId: START, sessionId: 'local-1', folder: clone }]);
    expect(created).toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------
// OP3: the registrar end to end, and capabilities.ts's composition
// ---------------------------------------------------------------------------

/** The Orchestrator port as far as the broadcaster reads it, its Start event the setup's own. */
function portOf(): SharingOrchestratorPort {
  return {
    onTeam: () => () => undefined,
    onSetup: () => () => undefined,
    onReview: () => () => undefined,
    onWrote: () => () => undefined,
    onStarted: (cb: Parameters<typeof setup.onStarted>[0]) => setup.onStarted(cb)
  } as unknown as SharingOrchestratorPort;
}

describe('OP3: Settings’ Open, through the shipping registrar and the seam as capabilities.ts composes it', () => {
  it('OP3 after Start: one sharing:started with the folder and one raise; before Start and for a Sessions join, neither', async () => {
    const raises: string[] = [];
    // The composition `../../capabilities.ts` hands `startSharedProjects`, its raise a recorder.
    const w = startJoins((joinId) => {
      if (setup.openOrchestratorProject(joinId)) raises.push(joinId);
    });
    configureSetupWorld();
    const port = portOf();
    ipcMod.registerSharingIpc({} as never, { owner: () => null, orchestrator: port });
    const stop = ipcMod.broadcastSharing({ owner: () => null, orchestrator: port });
    try {
      const openJoin = hoisted.handlers.get('sharing:openJoin');
      if (openJoin === undefined) throw new Error('sharing:openJoin was never registered');
      const started = (): unknown[] => hoisted.broadcasts.filter((b) => b.channel === 'sharing:started').map((b) => b.payload[0]);

      expect(openJoin({}, `share:${ORCH}`)).toBeUndefined();
      expect(started()).toEqual([{ joinId: ORCH, sessionId: 'local-7', folder: CLONE }]);
      expect(raises).toEqual([ORCH]);

      openJoin({}, `share:${BEFORE}`);
      openJoin({}, `share:${NAMELESS}`);
      expect(started()).toHaveLength(1);
      expect(raises).toEqual([ORCH]);

      openJoin({}, `share:${SESS}`);
      expect(started()).toHaveLength(1);
      expect(raises).toEqual([ORCH]);
      // The Sessions join's tab opened, as at the parent.
      expect(w.writes).toHaveLength(1);
      await settle();
    } finally {
      stop();
    }
  });
});

const CAPABILITIES = join(__dirname, '..', '..', 'capabilities.ts');

function parse(text: string): ts.SourceFile {
  return ts.createSourceFile('capabilities.ts', text, ts.ScriptTarget.Latest, true);
}

function all<T extends ts.Node>(root: ts.Node, test: (n: ts.Node) => n is T): T[] {
  const out: T[] = [];
  const visit = (n: ts.Node): void => {
    if (test(n)) out.push(n);
    ts.forEachChild(n, visit);
  };
  visit(root);
  return out;
}

const calledAs = (c: ts.CallExpression, name: string): boolean => ts.isIdentifier(c.expression) && c.expression.text === name;

/**
 * OP3's rule, as problems: `startSharedProjects(` is called once, with an
 * object whose `openOrchestrator` is an arrow written there whose body is ONE
 * `if` on `openOrchestratorProject(<its parameter>)`, with no else, whose
 * consequent is the one `raiseAppWindow()` call; and no other `raiseAppWindow`
 * call is in the file.
 */
function openSeamProblems(text: string): string[] {
  const sf = parse(text);
  const calls = all(sf, ts.isCallExpression);
  const starts = calls.filter((c) => calledAs(c, 'startSharedProjects'));
  if (starts.length !== 1) return [`startSharedProjects( is called ${String(starts.length)} times, not once`];
  const arg = starts[0]?.arguments[0];
  if (arg === undefined || !ts.isObjectLiteralExpression(arg)) return ['startSharedProjects is not handed an object literal'];
  const prop = arg.properties.find((p) => p.name !== undefined && ts.isIdentifier(p.name) && p.name.text === 'openOrchestrator');
  if (prop === undefined) return ['startSharedProjects is handed no openOrchestrator'];
  if (!ts.isPropertyAssignment(prop) || !ts.isArrowFunction(prop.initializer)) return ['openOrchestrator is not an arrow written there'];
  const fn = prop.initializer;
  const param = fn.parameters[0];
  if (fn.parameters.length !== 1 || param === undefined || !ts.isIdentifier(param.name)) return ['openOrchestrator does not take the one join id'];
  const problems: string[] = [];
  const body = fn.body;
  const only = ts.isBlock(body) && body.statements.length === 1 ? body.statements[0] : undefined;
  if (only === undefined || !ts.isIfStatement(only)) {
    problems.push('openOrchestrator’s body is not one if');
  } else {
    const test = only.expression;
    if (
      !ts.isCallExpression(test) ||
      !calledAs(test, 'openOrchestratorProject') ||
      test.arguments.length !== 1 ||
      !ts.isIdentifier(test.arguments[0] as ts.Node) ||
      (test.arguments[0] as ts.Identifier).text !== param.name.text
    ) {
      problems.push('the if does not ask openOrchestratorProject of the join id');
    }
    if (only.elseStatement !== undefined) problems.push('the if has an else');
    const then = only.thenStatement;
    const raise = ts.isBlock(then) ? (then.statements.length === 1 ? then.statements[0] : undefined) : then;
    if (raise === undefined || !ts.isExpressionStatement(raise) || !ts.isCallExpression(raise.expression) || !calledAs(raise.expression, 'raiseAppWindow') || raise.expression.arguments.length !== 0) {
      problems.push('the if’s consequent is not the one raiseAppWindow() call');
    }
  }
  const raises = calls.filter((c) => calledAs(c, 'raiseAppWindow'));
  if (raises.length !== 1) problems.push(`raiseAppWindow( is called ${String(raises.length)} times in the file, not once`);
  return problems;
}

/** A copy of `text` with `from` replaced; throws when `from` is not there, so a stale copy never reads as broken. */
function edit(text: string, from: string, to: string): string {
  const at = text.indexOf(from);
  if (at === -1) throw new Error(`the edit's anchor is not in the file: ${from.slice(0, 80)}`);
  return text.slice(0, at) + to + text.slice(at + from.length);
}

describe('OP3: capabilities.ts composes the seam so the raise waits for the setup’s answer (read with the TypeScript parser)', () => {
  const text = readFileSync(CAPABILITIES, 'utf8');
  const SEAM = `    openOrchestrator: (joinId) => {
      if (openOrchestratorProject(joinId)) raiseAppWindow();
    }`;

  it('OP3 the shipping composition: one if on the setup’s answer, the one raise its consequent', () => {
    expect(text).toContain(SEAM);
    expect(openSeamProblems(text)).toEqual([]);
  });

  it('OP3 the raise unconditional, beside the if, before the answer, twice in the file, or the seam not handed reads red; a comment beside it reads green', () => {
    const broken: Record<string, string> = {
      unconditional: edit(text, SEAM, `    openOrchestrator: (joinId) => {
      openOrchestratorProject(joinId);
      raiseAppWindow();
    }`),
      besideTheIf: edit(text, SEAM, `    openOrchestrator: (joinId) => {
      if (openOrchestratorProject(joinId)) void 0;
      raiseAppWindow();
    }`),
      beforeTheAnswer: edit(text, SEAM, `    openOrchestrator: (joinId) => {
      raiseAppWindow();
      if (openOrchestratorProject(joinId)) void 0;
    }`),
      anotherJoin: edit(text, SEAM, `    openOrchestrator: (joinId) => {
      if (openOrchestratorProject('0123456789abcdef')) raiseAppWindow();
    }`),
      withAnElse: edit(text, SEAM, `    openOrchestrator: (joinId) => {
      if (openOrchestratorProject(joinId)) raiseAppWindow();
      else void 0;
    }`),
      twiceInTheFile: `${text}\nexport function elsewhere(): void {\n  raiseAppWindow();\n}\n`,
      notHanded: edit(text, `,\n${SEAM}`, '')
    };
    for (const [name, copy] of Object.entries(broken)) {
      expect(copy, name).not.toBe(text);
      expect(openSeamProblems(copy).length, name).toBeGreaterThan(0);
    }
    const commented = edit(text, SEAM, `    // A comment beside the seam changes nothing it does.\n${SEAM}`);
    expect(openSeamProblems(commented)).toEqual([]);
  });
});
