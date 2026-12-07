/**
 * THE JOINING MAC DRAWS EACH SHARED ROW AS ITS OWN AGENT, HELD TO ITS OWN
 * REGISTRY (Phase 380, build/p380/SPEC.md D12 to D14; §8.5 rows J1 to J6).
 *
 * The owner's door is whoever wrote the link, so a row's `agent` passes ONE
 * rule, `sharedAgentOf` in `../sessions.ts`: absent is Claude Code (an owner on
 * 0.121.0 or older, whose scope is Claude Code's alone), an id this Mac can
 * launch is that agent, anything else a plain shell. An agent never refuses an
 * answer, as a name never does (378.1 D4).
 *
 * The service here is the SHIPPING `../sessions.ts` over a joins file and a
 * client handed in through its own deps (`startSharedProjects`): the client
 * answers the `/v1/sessions` the test says. `electron` is a reversible seal and
 * `../../log` is quiet. Nothing here dials, starts a process or opens a window.
 */

import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { PocketSessionsAnswer, PocketSessionsRow } from '@shared/ipc/pocket';
import type { Project, Session } from '@shared/types';

let userData = '';

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(text, 'utf8'),
    decryptString: (buf: Buffer) => buf.toString('utf8')
  },
  BrowserWindow: { getAllWindows: () => [] }
}));

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const quiet = (): void => undefined;
  return { ...real, getLog: () => ({ error: quiet, warn: quiet, info: quiet, debug: quiet }) };
});

const sessions = await import('../sessions');
const { LAUNCHABLE_AGENT_IDS } = await import('../../agents/registry');
type SharedJoinRecord = import('../store').SharedJoinRecord;
type ShareClient = import('../client').ShareClient;

const JOIN = '0123456789abcdef';
const ORCH = 'fedcba9876543210';

/** What the fake owner's door answers next, by join. */
const answers = new Map<string, PocketSessionsAnswer | null>();

function row(sessionId: string, agent?: unknown): PocketSessionsRow {
  const base = {
    sessionId,
    name: `name-${sessionId}`,
    group: 0,
    machine: null,
    statusDot: 'idle',
    statusTitle: 'Idle',
    ageText: null,
    waiting: false,
    question: null,
    end: { offered: false }
  } as unknown as PocketSessionsRow;
  return agent === undefined ? base : ({ ...base, agent } as unknown as PocketSessionsRow);
}

function answer(rows: PocketSessionsRow[]): PocketSessionsAnswer {
  return {
    asked: { show: 'all', group: 'project', sort: 'recent', agent: null, machine: null },
    rows,
    groups: [{ id: 'g'.repeat(16), label: 'p1', machine: null, folder: null, count: rows.length, omitted: 0, waiting: false, collapsed: false }],
    agents: [],
    machines: [],
    total: rows.length,
    omitted: 0,
    at: 1,
    ageNote: '',
    level: 'read'
  } as unknown as PocketSessionsAnswer;
}

function record(id: string, orchestrator: boolean): SharedJoinRecord {
  return {
    id,
    host: 'mac.tail00000.ts.net',
    port: 10000,
    fp: 'A'.repeat(43),
    dk: 'dk',
    dx: 'dx',
    from: 'mac',
    name: 'p1',
    folder: 'p1 on mac',
    label: 'Second Mac',
    open: true,
    joinedAt: 1,
    device: { signing: 's', exchange: 'x', client: 'c', cert: 'cert' } as never,
    ...(orchestrator ? { orchestrator: { clone: '/Users/someone/p1', give: 'read' as const, setup: null, keysGen: 0 } } : {})
  } as SharedJoinRecord;
}

function start(joins: SharedJoinRecord[]): void {
  sessions.resetSharedProjectsForTests();
  const ids = new Map<string, string>();
  sessions.startSharedProjects({
    now: () => 1_800_000_000_000,
    readStore: () => ({ store: { joins }, sealKnown: true }),
    writeStore: () => true,
    clientOf: (j) => {
      const id = joins.find((r) => r.host === j.door.host && r.fp === j.door.fp && r.dk === j.door.dk && !ids.has(r.id))?.id ?? '';
      ids.set(id, id);
      return {
        sessions: async () => answers.get(id) ?? null,
        close: () => undefined
      } as unknown as ShareClient;
    }
  });
}

/** The shared sessions of one join, as main's merge lists them. */
function listed(joinId: string): Session[] {
  return sessions.sharedSessions().filter((s) => s.id.startsWith(`share:${joinId}:`));
}

beforeEach(() => {
  userData = mkdtempSync(join(tmpdir(), 'p380-joiner-'));
  answers.clear();
});

afterEach(() => {
  sessions.resetSharedProjectsForTests();
  rmSync(userData, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// J1 — the one rule
// ---------------------------------------------------------------------------

describe('J1: one agent rule', () => {
  it('J1: absent is Claude Code; an id this Mac can launch is itself; anything else is a shell', () => {
    expect(sessions.sharedAgentOf(undefined)).toBe('claude');
    for (const id of LAUNCHABLE_AGENT_IDS) expect(sessions.sharedAgentOf(id)).toBe(id);
    for (const raw of ['unknown-agent', 'shell', '*', 'SHELL', 'Codex', 'cursoride', 'copilotide', '', 7, null, {}, ['codex'], 'x'.repeat(65_536)]) {
      expect(sessions.sharedAgentOf(raw), typeof raw === 'string' ? raw.slice(0, 20) : JSON.stringify(raw)).toBe('shell');
    }
  });
});

// ---------------------------------------------------------------------------
// J2 to J5 — through the shipping service
// ---------------------------------------------------------------------------

describe('J2 to J5: the rows as main lists them', () => {
  it('J2: an answer from an owner on 0.121.0 (no `agent`) lists every row as Claude Code', async () => {
    start([record(JOIN, false)]);
    answers.set(JOIN, answer([row('s-a'), row('s-b')]));
    await sessions.refreshJoinList(JOIN);
    expect(listed(JOIN).map((s) => [s.id, s.agent])).toEqual([
      [`share:${JOIN}:s-a`, 'claude'],
      [`share:${JOIN}:s-b`, 'claude']
    ]);
  });

  it('J2b: an every-agent owner’s rows are drawn as their own agents', async () => {
    start([record(JOIN, false)]);
    answers.set(JOIN, answer([row('s-claude', 'claude'), row('s-codex', 'codex'), row('s-pi', 'pi'), row('s-gemini', 'gemini'), row('s-opencode', 'opencode')]));
    await sessions.refreshJoinList(JOIN);
    expect(listed(JOIN).map((s) => s.agent)).toEqual(['claude', 'codex', 'pi', 'gemini', 'opencode']);
  });

  it('J3: a hostile agent on one row is drawn as a shell, and every row stays listed', async () => {
    start([record(JOIN, false)]);
    answers.set(
      JOIN,
      answer([row('s-1', 'codex'), row('s-2', 'x'.repeat(65_536)), row('s-3', { id: 'codex' }), row('s-4', '*'), row('s-5', 'shell'), row('s-6', 42), row('s-7', 'pi')])
    );
    await sessions.refreshJoinList(JOIN);
    expect(listed(JOIN).map((s) => s.agent)).toEqual(['codex', 'shell', 'shell', 'shell', 'shell', 'shell', 'pi']);
  });

  it('J4: a row whose agent moves is broadcast; an unchanged read is not', async () => {
    start([record(JOIN, false)]);
    let heard = 0;
    const off = sessions.onSharedSessionsChanged(() => {
      heard += 1;
    });
    try {
      answers.set(JOIN, answer([row('s-1', 'codex')]));
      await sessions.refreshJoinList(JOIN);
      const first = heard;
      expect(first).toBeGreaterThan(0);
      await sessions.refreshJoinList(JOIN);
      expect(heard).toBe(first);
      answers.set(JOIN, answer([row('s-1', 'pi')]));
      await sessions.refreshJoinList(JOIN);
      expect(heard).toBeGreaterThan(first);
      expect(listed(JOIN).map((s) => s.agent)).toEqual(['pi']);
    } finally {
      off();
    }
  });

  it('J5: an Orchestrator join’s rows go through the same rule, its owner’s scope Claude Code’s', async () => {
    start([record(ORCH, true)]);
    answers.set(ORCH, answer([row('s-o1', 'claude'), row('s-o2', 'claude')]));
    await sessions.refreshJoinList(ORCH);
    const rows = listed(ORCH);
    expect(rows.map((s) => s.agent)).toEqual(['claude', 'claude']);
    expect(rows.every((s) => s.machine?.shared?.team === '/Users/someone/p1')).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// J6 — a shared session is no agent's on this Mac's own paths
// ---------------------------------------------------------------------------

describe('J6: the door, a phone and this Mac’s own paths never see a shared row', () => {
  it('J6: the merged list with a shared Codex and pi row, through withoutSharedFacts and ownSessionsOf, lists neither', async () => {
    start([record(JOIN, false)]);
    answers.set(JOIN, answer([row('s-codex', 'codex'), row('s-pi', 'pi')]));
    await sessions.refreshJoinList(JOIN);
    const shared = listed(JOIN);
    expect(shared.map((s) => s.agent)).toEqual(['codex', 'pi']);
    const own = { id: 'own-1', name: 'mine', tmuxName: 't', projectPath: '/Users/someone/p1', cwd: '/Users/someone/p1', agent: 'codex', status: 'idle', createdAt: 1 } as unknown as Session;
    const merged = [own, ...shared];
    const facts = sessions.withoutSharedFacts({ sessions: () => merged, projects: () => [] as Project[] });
    expect(facts.sessions().map((s) => s.id)).toEqual(['own-1']);
    expect(sessions.ownSessionsOf(merged).map((s) => s.id)).toEqual(['own-1']);
    const core = sessions.withoutSharedCore({ listSessions: () => merged, listProjects: () => [], createSession: async () => own });
    expect(core?.listSessions().map((s) => s.id)).toEqual(['own-1']);
  });
});
