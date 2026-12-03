/**
 * Phase 378 (build/p378/SPEC.md D32): the guards the integrator added where a
 * builder named a surface it could not edit. A target another Mac SHARED (its
 * machine id begins `share:`) has no folder here and its id names no machine,
 * so each surface below asks nothing for it, and beside each the same surface
 * handed a target that is not shared still reaches the recorder, so a recorder
 * that cannot see a call is not what makes a row pass.
 *
 *  - I1 Search: `run()` over a shared target asks neither this Mac's search nor
 *    a machine's.
 *  - I2 Context: syncing a shared target reads no machine's context.
 *  - I3 Drops and image pastes: a shared session's pane accepts none, and the
 *    overlay says why in its own words, never "Session not running".
 *  - I4 New Session (the menu row and ⌘T's shared path): a shared tab opens no
 *    create sheet and says where sessions start.
 *
 * The Sidebar's own guard (Source Control, Search, Context and Architecture
 * draw nothing for a shared tab) is the one statement in src/renderer/app/
 * Sidebar.tsx that keeps their sections from mounting; these rows hold the
 * stores under it, so a section that mounted anyway would still ask nothing.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Project, Session } from '@shared/types';

/** Every bridge call, as `gmux.<member>.<method>`. */
const calls: string[] = [];

/** Any member at any depth, callable; a subscription answers an unsubscribe. */
function recorder(path: string): unknown {
  const target = function stub(): void {};
  return new Proxy(target, {
    get(_t, prop) {
      if (prop === 'then') return undefined;
      if (typeof prop === 'symbol') return undefined;
      return recorder(`${path}.${prop}`);
    },
    apply() {
      calls.push(path);
      const last = path.slice(path.lastIndexOf('.') + 1);
      if (last.startsWith('on')) return () => undefined;
      // A machine's read answers the shape its store reads: "not connected".
      if (last === 'searchContent' || last === 'readContext') return Promise.resolve({ mode: 'notConnected' });
      return Promise.resolve(null);
    }
  });
}

vi.stubGlobal('window', {
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent: () => true,
  setTimeout,
  clearTimeout,
  requestAnimationFrame: (cb: () => void) => setTimeout(cb, 0),
  cancelAnimationFrame: (h: ReturnType<typeof setTimeout>) => clearTimeout(h),
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  gmux: recorder('gmux')
});
vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  querySelector: () => null
});
vi.stubGlobal('navigator', { userAgent: 'node', platform: 'MacIntel', clipboard: { writeText: () => Promise.resolve() } });

const { useApp } = await import('../../state/store');
const { useSearch } = await import('../../search/store');
const { useContext: useContextStore } = await import('../../context/store');
const { paneAccepts, promiseFor } = await import('../../terminal/drop/target');
const { runMenuAction } = await import('../../app/menu-actions');
const { DROP_ON_SHARED, NO_NEW_SESSION_HERE } = await import('../sharing-copy');

const SHARED = 'share:0123456789abcdef';
const TOKEN = 'p1 on his-mac';

const sharedProject: Project = { id: SHARED, path: TOKEN, name: 'p1', machineId: SHARED };
const machineProject: Project = { id: 'proj-far', path: '/home/someone/p1', name: 'p1', machineId: 'far' };
const localProject: Project = { id: 'proj-local', path: '/Users/someone/here', name: 'here' };

function session(over: Partial<Session>): Session {
  return {
    id: 'local-1',
    name: 'claude-1',
    tmuxName: 'claude-1',
    projectPath: '/Users/someone/here',
    cwd: '/Users/someone/here',
    agent: 'claude',
    status: 'running',
    createdAt: 1_800_000_000_000,
    ...over
  } as Session;
}

const sharedSession = session({
  id: `${SHARED}:s1`,
  projectPath: TOKEN,
  cwd: TOKEN,
  machine: {
    id: SHARED,
    label: 'his-mac',
    color: 'blue',
    answering: true,
    canRestore: false,
    restoreReason: null,
    shared: { level: 'read-write' }
  }
} as Partial<Session>);

/** Let every promise a call started settle. */
async function settle(): Promise<void> {
  for (let i = 0; i < 5; i += 1) await new Promise((r) => setTimeout(r, 0));
}

const asked = (part: string): string[] => calls.filter((c) => c.includes(part));

beforeEach(() => {
  calls.length = 0;
});

describe('Phase 378 D32: the integrator\'s guards', () => {
  it('I1: Search runs nothing over a shared target; a machine\'s target is asked', async () => {
    const search = useSearch.getState();
    search.syncProject({ machineId: SHARED, path: TOKEN });
    useSearch.getState().setQuery('needle words');
    calls.length = 0;
    useSearch.getState().run();
    await settle();
    expect(asked('search')).toEqual([]);
    expect(asked('machines')).toEqual([]);
    // Control: a folder on a machine reaches the machine's search.
    useSearch.getState().syncProject({ machineId: 'far', path: '/home/someone/p1' });
    useSearch.getState().setQuery('needle words');
    calls.length = 0;
    useSearch.getState().run();
    await settle();
    expect(asked('machines.searchContent').length).toBeGreaterThan(0);
  });

  it('I2: Context reads no machine for a shared target; a machine\'s target is read', async () => {
    useContextStore.getState().syncProject({ machineId: SHARED, path: TOKEN });
    await settle();
    expect(asked('readContext')).toEqual([]);
    // Control.
    calls.length = 0;
    useContextStore.getState().syncProject({ machineId: 'far', path: '/home/someone/p1' });
    await settle();
    expect(asked('machines.readContext').length).toBeGreaterThan(0);
  });

  it('I3: a shared pane takes no drop and says so in its own words', () => {
    expect(paneAccepts(sharedSession)).toBe(false);
    expect(promiseFor(sharedSession, true)).toEqual({ promise: 'blocked', label: DROP_ON_SHARED });
    expect(promiseFor(sharedSession, false, 3)).toEqual({ promise: 'blocked', label: DROP_ON_SHARED });
    // Control: a session on this Mac is never told the shared words.
    expect(promiseFor(session({}), true).label).not.toBe(DROP_ON_SHARED);
  });

  it('I4: New Session on a shared tab opens no sheet and says where sessions start', () => {
    const toasts: string[] = [];
    useApp.setState({
      projects: [sharedProject, machineProject, localProject],
      activeProjectId: SHARED,
      sessions: [sharedSession],
      createOpen: false,
      sessionSheet: null,
      bootBlock: null,
      toast: (_kind: string, text: string) => void toasts.push(text)
    } as never);
    runMenuAction('new-session');
    expect(useApp.getState().createOpen).toBe(false);
    expect(toasts).toEqual([NO_NEW_SESSION_HERE]);
    // Control: on a tab on this Mac the sheet opens.
    useApp.setState({ activeProjectId: localProject.id } as never);
    runMenuAction('new-session');
    expect(useApp.getState().createOpen).toBe(true);
  });
});
