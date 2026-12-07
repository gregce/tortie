/**
 * THE JOINING MAC'S DOOR, ASKED FOR THE JOINS (Phase 381, build/p381/SPEC.md
 * §8.1 rows D1 to D5): the word read once in `../device-routes.ts`, a held
 * device never reaching it, and the host handing the phone's writes to a phone
 * alone.
 *
 * The facts are fixed rows in invented folders: this Mac's own Claude Code and
 * shell in `/Users/joiner/own`, and one session of a project it joined,
 * `share:<16 hex>:<owner id>`, which only the phone's second set of facts
 * lists, as `../../sharing/phone-shares.ts` makes it. The host is the shipping
 * `PocketHost` with its device read stood in; nothing binds, forks or spawns.
 */

import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';

import type { Session } from '@shared/types';
import type { PocketFacts, PocketWrites } from '../routes';

let userData = '';
const MARKER = '--tortie-p381-door-test--';

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false },
  shell: { openExternal: async () => undefined },
  clipboard: { writeText: () => undefined },
  BrowserWindow: { getAllWindows: () => [] },
  ipcMain: { handle: () => undefined },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(`${MARKER}${text}`, 'utf8'),
    decryptString: (buf: Buffer) => {
      const text = buf.toString('utf8');
      if (!text.startsWith(MARKER)) throw new Error('not ours');
      return text.slice(MARKER.length);
    }
  }
}));

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const quiet = (): void => undefined;
  return { ...real, getLog: () => ({ error: quiet, warn: quiet, info: quiet, debug: quiet }) };
});

userData = mkdtempSync(join(tmpdir(), 'p381-door-'));

const { createDeviceRoutes } = await import('../device-routes');
const { createPocketRoutes } = await import('../routes');
const { PocketHost } = await import('../ipc');
const { statusVisual } = await import('@shared/status-words');
const { fakeNameDeps } = await import('./dns-fixtures');

afterAll(() => {
  rmSync(userData, { recursive: true, force: true });
});

const NOW = 1_800_000_000_000;
const OWN = '/Users/joiner/own';
const SHARED = 'share:0123456789abcdef:s-claude-p1';
const S = (id: string, agent: string, project: string, status = 'idle'): Session =>
  ({ id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath: project, cwd: project, agent, status, createdAt: NOW - 3_600_000 }) as Session;
const OWN_SESSIONS = [S('j-own', 'claude', OWN, 'needs_input'), S('j-own-shell', 'shell', OWN)];
const sharedSession = {
  ...S('x', 'claude', 'p1 on mac', 'needs_input'),
  id: SHARED,
  machine: { id: 'share:0123456789abcdef', label: 'mac', color: 'blue', answering: true, canRestore: false, restoreReason: null, shared: { level: 'read' } }
} as unknown as Session;

const facts = {
  sessions: () => OWN_SESSIONS,
  projects: () => [{ id: 'j-proj', path: OWN, name: 'own' }],
  blockedSince: () => new Map<string, number>([['j-own', NOW - 60_000]]),
  wakes: () => [],
  activity: () => undefined,
  statusWord: (s: Session) => {
    const w = statusVisual(s.status, s);
    return { dot: w.dot, label: w.label };
  },
  agentLabel: (a: string) => a,
  machineLabel: (s: Session) => s.machine?.label ?? null,
  emptyLine: 'Nothing needs you.',
  catchUp: async () => null,
  lastTurn: async () => ({ answerText: null, turnCount: 0 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  now: () => NOW
} as unknown as PocketFacts;
const joinedFacts = {
  ...facts,
  sessions: () => [...OWN_SESSIONS, sharedSession],
  projects: () => [...facts.projects(), { id: 'share:0123456789abcdef', path: 'p1 on mac', name: 'p1', machineId: 'share:0123456789abcdef' }]
} as unknown as PocketFacts;
const phoneShared = { facts: joinedFacts, levelOf: (id: string) => (id === SHARED ? ('read' as const) : null) };

const PHONE = 'phone-1';
const HELD = 'held-1';
const heldScope = { project: OWN, level: 'read', agent: 'claude', routes: ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback'] } as never;
const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback'] as never;
const device = (id: string) => (id === PHONE ? { scope: undefined } : id === HELD ? { scope: heldScope } : null);
const withJoins = createDeviceRoutes({ facts, phoneShared, device, served: () => ALL });
const parent = createDeviceRoutes({ facts, device, served: () => ALL });
const q = (text: string): URLSearchParams => new URLSearchParams(text);
const J = (value: unknown): string => JSON.stringify(value);

describe('p381 — the joining Mac\'s door, asked for the joins', () => {
  it('D1 the word lists the joined session, marked, with `with` last in `asked`; a by-id read of it is answered', async () => {
    const answer = withJoins.sessions(q('show=all&with=shared'), PHONE)!;
    expect(Object.keys(answer.asked).at(-1)).toBe('with');
    const row = answer.rows.find((r) => r.sessionId === SHARED)!;
    expect(row.shared).toBe('read');
    expect(answer.groups[row.group]?.shared).toBe('read');
    for (const r of answer.rows.filter((x) => x.sessionId !== SHARED)) expect('shared' in r).toBe(false);
    const blocked = withJoins.blocked(q('with=shared'), PHONE)!;
    expect(blocked.rows.find((r) => r.sessionId === SHARED)?.shared).toBe('read');
    const page = await withJoins.session(SHARED, PHONE);
    expect(page?.session.shared).toBe('read');
    expect(await parent.session(SHARED, PHONE)).toBeNull();
    // Without the word, a by-id read of this Mac's own session is the parent's.
    expect(J(await withJoins.session('j-own', PHONE))).toBe(J(await parent.session('j-own', PHONE)));
  });

  it('D2 every other spelling: blocked reads the plain list, sessions 404', () => {
    const plain = J(parent.blocked(PHONE));
    for (const text of ['with=shared&with=shared', 'with=', 'with=all', 'WITH=shared', 'with=shared&x=1', '']) {
      expect(J(withJoins.blocked(q(text), PHONE)), text).toBe(plain);
    }
    for (const text of ['show=all&with=', 'show=all&with=all', 'show=all&with=Shared', 'show=all&with=shared&with=shared']) {
      expect(withJoins.sessions(q(text), PHONE), text).toBeNull();
    }
    for (const text of ['show=all', 'show=active&group=machine&sort=name', '']) {
      expect(J(withJoins.sessions(q(text), PHONE)), text).toBe(J(parent.sessions(q(text), PHONE)));
    }
    // The one-argument form of every caller before this phase reads the plain list.
    expect(J(withJoins.blocked(PHONE))).toBe(plain);
    expect(withJoins.blocked()).toBeNull();
    expect(withJoins.blocked(q('with=shared'))).toBeNull();
  });

  it('D3 a held device reads as at the parent with and without the word (404 for sessions with it)', async () => {
    expect(J(withJoins.sessions(q('show=all'), HELD))).toBe(J(parent.sessions(q('show=all'), HELD)));
    expect(withJoins.sessions(q('show=all&with=shared'), HELD)).toBeNull();
    expect(J(withJoins.blocked(q('with=shared'), HELD))).toBe(J(parent.blocked(HELD)));
    expect(await withJoins.session(SHARED, HELD)).toBeNull();
    expect(await withJoins.screen(q(`id=${SHARED}`), () => false, HELD)).toBeNull();
  });

  it('D4 the host hands the phone\'s writes to a phone alone; a held device keeps the door\'s own', async () => {
    const acted: string[] = [];
    const verb = (who: string) =>
      ({
        end: async (i: { sessionId: string }) => (acted.push(`${who} end ${i.sessionId}`), { outcome: 'done' }),
        choose: async () => ({ outcome: 'done' }),
        say: async () => ({ outcome: 'done' }),
        keys: async (i: { sessionId: string }) => (acted.push(`${who} keys ${i.sessionId}`), { outcome: 'done' }),
        start: async () => ({ outcome: 'failed', sentence: 'never' }),
        remove: async () => ({ outcome: 'done' }),
        paste: async () => ({ outcome: 'done' }),
        rename: async () => ({ outcome: 'done', name: 'n' })
      }) as unknown as PocketWrites;
    const doorWrites = verb('door');
    const phoneWrites = verb('phone');
    const host = new PocketHost({
      facts,
      writes: doorWrites,
      phone: { facts: joinedFacts, writes: phoneWrites, levelOf: phoneShared.levelOf },
      now: () => NOW,
      names: fakeNameDeps(),
      onResume: () => () => undefined
    });
    const inner = host as unknown as {
      deviceOf(id: string): unknown;
      writeDevice(id: string): { writes: PocketWrites | undefined };
      reads: ReturnType<typeof createDeviceRoutes>;
    };
    inner.deviceOf = (id: string) => (id === PHONE ? { id: PHONE } : id === HELD ? { id: HELD, scope: heldScope } : null);
    expect(inner.writeDevice(PHONE).writes).toBe(phoneWrites);
    const held = inner.writeDevice(HELD).writes!;
    await held.keys({ sessionId: 'j-own', keys: [{ t: 'x' }], turn: 't', dialog: null }, () => true);
    expect(acted).toEqual(['door keys j-own']);
    // The host's reads: the phone asking with the word sees the join; the held device does not.
    expect(inner.reads.sessions(q('show=all&with=shared'), PHONE)?.rows.some((r) => r.sessionId === SHARED)).toBe(true);
    expect(inner.reads.sessions(q('show=all&with=shared'), HELD)).toBeNull();
  });

  it('D5 the door\'s own composition, which the alerts and the way back read, holds no joined row', () => {
    const own = createPocketRoutes(facts);
    expect(J(own.blocked())).not.toContain('share:');
    expect(J(own.sessions(q('show=all')))).not.toContain('share:');
    expect(J(createPocketRoutes(joinedFacts).sessions(q('show=all')))).toContain('share:');
  });
});
