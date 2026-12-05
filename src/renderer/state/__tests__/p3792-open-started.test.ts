/**
 * Phase 379.2, D3: what the main window does with `sharing:started`
 * (build/p3792/SPEC.md §6 row OP5). Every title begins with its row id.
 *
 * `openStartedSession` is driven over the REAL app store with a fake bridge:
 * the sessions list main answers, the project add (main's own refusal for a
 * folder that is gone included) and the project list. Start's event names a
 * session; since Phase 379.2 Settings' Open on a started Orchestrator join
 * sends the same event with the clone's folder appended. Each case below is
 * red if its clause is taken out:
 *
 *   - Start's event for a listed session opens its project with the session in
 *     front, and for a session not listed adds nothing (the parent's, both);
 *   - Open's event for a listed session does the same, and an ended one is put
 *     in front with no restore asked, because a restore is a press;
 *   - Open's event for a session that is no longer listed opens the clone's
 *     project alone, once, with no session put in front;
 *   - Open's event whose folder main refuses says main's own sentence as the
 *     add's toast, opens nothing, puts nothing in front and throws nothing.
 *
 * Every path, id and name is invented.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Project, Session } from '@shared/types';

/** Every bridge call the store made, in order. */
let calls: string[] = [];
let listRows: Session[] = [];
/** The sentence main refuses the add with, or null to answer it. */
let addRefusal: string | null = null;
let knownProjects: Project[] = [];

/** A rejection shaped the way Electron hands one of main's refusals over. */
function mainRefusal(channel: string, message: string): Error {
  return new Error(`Error invoking remote method '${channel}': ${JSON.stringify({ code: 'INVALID_INPUT', message })}`);
}

const FOLDER = '/Users/someone/p1';
const ELSEWHERE: Project = { id: 'p-0', path: '/Users/someone/elsewhere', name: 'elsewhere' };
const CLONE: Project = { id: 'p-1', path: FOLDER, name: 'p1' };

const bridge: Record<string, unknown> = {
  sessions: {
    list: () => {
      calls.push('list');
      return Promise.resolve(listRows);
    },
    restore: (id: string) => {
      calls.push(`restore:${id}`);
      return Promise.resolve({ id });
    },
    restart: (id: string) => {
      calls.push(`restart:${id}`);
      return Promise.resolve({ id });
    },
    create: (input: { name: string }) => {
      calls.push(`create:${input.name}`);
      return Promise.resolve({ id: 'created', ...input });
    }
  },
  projects: {
    add: (path: string) => {
      calls.push(`add:${path}`);
      if (addRefusal !== null) return Promise.reject(mainRefusal('projects:add', addRefusal));
      const project = path === FOLDER ? CLONE : { id: `p-${path}`, path, name: path };
      if (!knownProjects.some((p) => p.id === project.id)) knownProjects = [...knownProjects, project];
      return Promise.resolve(project);
    },
    list: () => {
      calls.push('projects');
      return Promise.resolve(knownProjects);
    }
  },
  sharing: {},
  // The View menu's two radios, which the store tells when it builds its first state.
  setSessionsPosition: () => Promise.resolve(),
  setProjectsPosition: () => Promise.resolve()
};

// The app store reads window, localStorage and document while zustand builds
// its first state, so they exist before any module under test is imported.
vi.stubGlobal('window', {
  innerWidth: 1440,
  addEventListener() {},
  removeEventListener() {},
  setTimeout,
  clearTimeout,
  gmux: bridge
});
vi.stubGlobal('localStorage', {
  getItem: () => null,
  setItem() {},
  removeItem() {}
});
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  documentElement: { style: { setProperty() {} } },
  querySelector: () => null,
  addEventListener() {},
  removeEventListener() {}
});
vi.mock('../clone', () => ({ cloneAction: () => () => undefined }));

const { useApp } = await import('../store');
const { openStartedSession } = await import('../sharing-slice');

const JOIN = '0123456789abcdef';

function orchestrator(over: Partial<Session> = {}): Session {
  return {
    id: 'local-7',
    name: 'orchestrator',
    tmuxName: 'orchestrator',
    projectPath: FOLDER,
    cwd: FOLDER,
    agent: 'claude',
    status: 'running',
    createdAt: 1,
    ...over
  };
}

/** Start's own event, and Open's with the clone's folder. */
const START_EVENT = { joinId: JOIN, sessionId: 'local-7' };
const OPEN_EVENT = { joinId: JOIN, sessionId: 'local-7', folder: FOLDER };

beforeEach(() => {
  calls = [];
  listRows = [];
  addRefusal = null;
  knownProjects = [ELSEWHERE];
  useApp.setState({
    projects: [ELSEWHERE],
    activeProjectId: ELSEWHERE.id,
    activeSessionByProject: {},
    sessions: [],
    toasts: []
  });
});

const activeSessionOf = (projectId: string): string | undefined => useApp.getState().activeSessionByProject[projectId];

describe('OP5: Start’s event, as at the parent', () => {
  it('OP5 for a listed session: its project opened and the session put in front', async () => {
    listRows = [orchestrator()];
    await openStartedSession(START_EVENT);
    expect(calls).toEqual(['list', `add:${FOLDER}`, 'projects']);
    expect(useApp.getState().activeProjectId).toBe(CLONE.id);
    expect(activeSessionOf(CLONE.id)).toBe('local-7');
    expect(useApp.getState().toasts).toEqual([]);
  });

  it('OP5 for a session not listed: nothing added, nothing moved', async () => {
    await openStartedSession(START_EVENT);
    expect(calls).toEqual(['list']);
    expect(useApp.getState().activeProjectId).toBe(ELSEWHERE.id);
    expect(useApp.getState().activeSessionByProject).toEqual({});
  });
});

describe('OP5: Open’s event, the clone’s folder appended (Phase 379.2, D3)', () => {
  it('OP5 for a listed session: its project opened and the session put in front, as for Start’s', async () => {
    listRows = [orchestrator()];
    await openStartedSession(OPEN_EVENT);
    expect(calls).toEqual(['list', `add:${FOLDER}`, 'projects']);
    expect(useApp.getState().activeProjectId).toBe(CLONE.id);
    expect(activeSessionOf(CLONE.id)).toBe('local-7');
  });

  it('OP5 a listed session’s own project is the one opened, whatever folder the event names', async () => {
    listRows = [orchestrator()];
    await openStartedSession({ ...OPEN_EVENT, folder: '/Users/someone/elsewhere-else' });
    expect(calls).toEqual(['list', `add:${FOLDER}`, 'projects']);
    expect(activeSessionOf(CLONE.id)).toBe('local-7');
  });

  it('OP5 for an ended session still listed: put in front, and no restore, restart or create asked', async () => {
    listRows = [orchestrator({ status: 'exited', exitCode: 0 })];
    await openStartedSession(OPEN_EVENT);
    expect(activeSessionOf(CLONE.id)).toBe('local-7');
    expect(calls.filter((c) => /^(restore|restart|create):/.test(c))).toEqual([]);
  });

  it('OP5 for a session no longer listed (ended and removed): the clone’s project opened alone, once, with no session in front', async () => {
    listRows = [orchestrator({ id: 'local-8', projectPath: '/Users/someone/p2', cwd: '/Users/someone/p2' })];
    await openStartedSession(OPEN_EVENT);
    expect(calls).toEqual(['list', `add:${FOLDER}`, 'projects']);
    expect(useApp.getState().activeProjectId).toBe(CLONE.id);
    expect(useApp.getState().activeSessionByProject).toEqual({});
    expect(calls.filter((c) => /^(restore|restart|create):/.test(c))).toEqual([]);
  });

  it('OP5 a folder main refuses: main’s own sentence as the add’s toast, nothing opened or put in front, and no throw', async () => {
    addRefusal = 'That folder does not exist.';
    await expect(openStartedSession(OPEN_EVENT)).resolves.toBeUndefined();
    expect(calls).toEqual(['list', `add:${FOLDER}`]);
    expect(useApp.getState().activeProjectId).toBe(ELSEWHERE.id);
    expect(useApp.getState().activeSessionByProject).toEqual({});
    const toasts = useApp.getState().toasts;
    expect(toasts).toHaveLength(1);
    expect(toasts[0]).toMatchObject({ kind: 'error', text: 'That folder does not exist.' });
  });

  it('OP5 a folder that is empty, or not a string, is no folder: nothing added, as for Start’s event', async () => {
    await openStartedSession({ ...OPEN_EVENT, folder: '' });
    await openStartedSession({ ...START_EVENT, folder: undefined });
    expect(calls).toEqual(['list', 'list']);
    expect(useApp.getState().activeProjectId).toBe(ELSEWHERE.id);
  });
});
