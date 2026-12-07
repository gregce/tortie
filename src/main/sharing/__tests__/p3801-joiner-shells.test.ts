/**
 * THE JOINING MAC DRAWS A SHARED SHELL AS A SHELL, AND OFFERS IT NO PRESS AND
 * NO MESSAGE (Phase 380.1, build/p3801/SPEC.md D11; §8.5 row J1).
 *
 * Nothing on the joining Mac moved in Phase 380.1: an owner's `'shell'` is no
 * launchable id, so `sharedAgentOf` already answered `shell` for it (measured
 * at 0.122.0, build/p3801/fixtures/parent-shell.jsonl step 8), and the session
 * page reaches the window through `sharedPageOf` with the owner's reply offer,
 * which for a shell is the empty one. This row holds both through the SHIPPING
 * `../sessions.ts`, over a joins file and a client handed in through its own
 * deps, as `./p380-joiner-agents.test.ts` does. Nothing here dials, starts a
 * process or opens a window.
 */

import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { PocketSessionAnswer, PocketSessionsAnswer, PocketSessionsRow } from '@shared/ipc/pocket';
import type { Session } from '@shared/types';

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
type SharedJoinRecord = import('../store').SharedJoinRecord;
type ShareClient = import('../client').ShareClient;

const JOIN = '0123456789abcdef';

/** What the fake owner's door answers next. */
let next: PocketSessionsAnswer | null = null;

function row(sessionId: string, agent: string): PocketSessionsRow {
  return {
    sessionId,
    name: `name-${sessionId}`,
    group: 0,
    machine: null,
    statusDot: 'idle',
    statusTitle: 'Idle',
    ageText: null,
    waiting: false,
    question: null,
    end: { offered: false },
    agent
  } as unknown as PocketSessionsRow;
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
    level: 'read-write'
  } as unknown as PocketSessionsAnswer;
}

function record(): SharedJoinRecord {
  return {
    id: JOIN,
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
    device: { signing: 's', exchange: 'x', client: 'c', cert: 'cert' } as never
  } as SharedJoinRecord;
}

function listed(): Session[] {
  return sessions.sharedSessions().filter((s) => s.id.startsWith(`share:${JOIN}:`));
}

beforeEach(() => {
  userData = mkdtempSync(join(tmpdir(), 'p3801-joiner-'));
  next = null;
  sessions.resetSharedProjectsForTests();
  const joins = [record()];
  sessions.startSharedProjects({
    now: () => 1_800_000_000_000,
    readStore: () => ({ store: { joins }, sealKnown: true }),
    writeStore: () => true,
    clientOf: () =>
      ({
        sessions: async () => next,
        close: () => undefined
      }) as unknown as ShareClient
  });
});

afterEach(() => {
  sessions.resetSharedProjectsForTests();
  rmSync(userData, { recursive: true, force: true });
});

describe('J1: a shared shell is a shell, with no press and no message', () => {
  it('J1: an owner’s Claude Code, Codex and two shell rows list four, the shells drawn as shells; a shell’s page carries no reply offer', async () => {
    next = answer([row('s-claude', 'claude'), row('s-codex', 'codex'), row('s-shell', 'shell'), row('s-shell2', 'shell')]);
    await sessions.refreshJoinList(JOIN);
    expect(listed().map((s) => [s.id, s.agent])).toEqual([
      [`share:${JOIN}:s-claude`, 'claude'],
      [`share:${JOIN}:s-codex`, 'codex'],
      [`share:${JOIN}:s-shell`, 'shell'],
      [`share:${JOIN}:s-shell2`, 'shell']
    ]);
    expect(sessions.sharedAgentOf('shell')).toBe('shell');
    // The owner's page of a shell: the door composes the empty offer for it (no reply agent).
    const shellPage = {
      session: {
        sessionId: 's-shell',
        name: 'name-s-shell',
        agent: 'shell',
        reply: { question: null, mark: null, pressable: [], command: null, canSay: false }
      },
      at: 7
    } as unknown as PocketSessionAnswer;
    const page = sessions.sharedPageOf('s-shell', shellPage);
    expect(page.session.reply?.pressable ?? []).toEqual([]);
    expect(page.session.reply?.question ?? null).toBeNull();
    expect(page.session.reply?.canSay ?? false).toBe(false);
    // And a page with no offer at all reaches the window with none.
    const bare = sessions.sharedPageOf('s-shell', { session: { sessionId: 's-shell', name: 'name-s-shell' }, at: 7 } as unknown as PocketSessionAnswer);
    expect(bare.session).toEqual({ sessionId: 's-shell', name: 'name-s-shell' });
  });
});
