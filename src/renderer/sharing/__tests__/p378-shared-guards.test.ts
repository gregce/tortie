/**
 * Row S5 (Phase 378, build/p378/SPEC.md D32): a target another Mac SHARED asks
 * nothing it cannot answer.
 *
 * A joined project is a tab whose machine id begins `share:` and whose folder
 * is on the other Mac; its door serves sessions and never files, and the id
 * names no machine Tortie signs in to. Every surface this row drives is handed
 * such a target, and the bridge it would read is a RECORDER: a stand-in for
 * `window.gmux` that answers any member at any depth and writes down every
 * call. The surfaces: the Explorer's store (`setRoot`, `loadDir`, `relist`,
 * `refreshLoaded`), Quick Open (open, warm, query), the editor's open, the
 * session's right-click menu (its scrollback line), and the session menu, its
 * × and its rename. Each must call NOTHING for the shared target, and beside
 * each, the same surface handed a target on this Mac or a machine must reach
 * the recorder, so a recorder that cannot see a call is not what makes a row
 * pass.
 *
 * The menus are read by their labels, against the words the policy spells.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Project, Session } from '@shared/types';

/** Every bridge call, as `gmux.<member>.<method>`. */
const calls: string[] = [];

/**
 * The recorder: any member at any depth, callable. A subscription answers an
 * unsubscribe; anything else answers a promise of nothing.
 */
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
      return Promise.resolve(null);
    }
  });
}

vi.mock('../../editor/monaco-loader', () => ({
  loadMonaco: async () => ({}),
  rememberLoaded: () => undefined,
  getLoadedMonaco: () => null,
  rekeyTabResources: () => undefined,
  workingModel: () => null,
  getWorkingModel: () => null,
  resetWorkingModel: () => undefined,
  disposeModels: () => undefined,
  saveViewState: () => undefined,
  takeViewState: () => null,
  dropViewState: () => undefined
}));

vi.stubGlobal('window', {
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent: () => true,
  setTimeout,
  clearTimeout,
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  gmux: recorder('gmux')
});
vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  querySelector: () => null
});
vi.stubGlobal('navigator', { userAgent: 'node', platform: 'MacIntel', clipboard: { writeText: () => Promise.resolve() } });

const { useFileTree } = await import('../../tree/store');
const { useApp } = await import('../../state/store');
const { useQuickOpen } = await import('../../quickopen/store');
const { useEditor } = await import('../../editor/store');
const { showTerminalMenu, terminalMenuItems } = await import('../../terminal/terminal-menu');
const { closeSession, EndSessionButton, sessionMenuItems } = await import('../../app/session-actions');

const SHARED = 'share:0123456789abcdef';
const FOLDER = '/Users/someone/p1';

const sharedProject: Project = { id: 'proj-shared', path: FOLDER, name: 'p1', machineId: SHARED };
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
  projectPath: FOLDER,
  cwd: FOLDER,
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
const settle = async (): Promise<void> => {
  for (let i = 0; i < 10; i += 1) await Promise.resolve();
};

beforeEach(() => {
  calls.length = 0;
});

describe('S5 a shared target asks nothing it cannot answer', () => {
  it('S5 the Explorer\'s store: a shared root lists nothing, by any of its four verbs', async () => {
    const target = { machineId: SHARED, path: FOLDER };
    await useFileTree.getState().setRoot(target);
    await useFileTree.getState().loadDir(`${FOLDER}/src`);
    await useFileTree.getState().relist([FOLDER, `${FOLDER}/src`]);
    await useFileTree.getState().refreshLoaded();
    await settle();
    expect(calls).toEqual([]);
    const s = useFileTree.getState();
    expect(s.root).toEqual(target);
    expect(s.entriesByDir).toEqual({});
    expect(s.remote).toBeNull();
    expect(s.rootLoaded).toBe(true);
  });

  it('S5 the Explorer\'s store, the control: a folder on this Mac and one on a machine are read', async () => {
    // The recorder answers nothing a store can read, so the read's own handling
    // may throw; the call it made is what this control is about.
    await useFileTree.getState().setRoot({ machineId: 'local', path: '/Users/someone/here' }).catch(() => undefined);
    await settle();
    expect(calls).toContain('gmux.fs.readDir');
    calls.length = 0;
    await useFileTree.getState().setRoot({ machineId: 'studio', path: '/home/someone/api' }).catch(() => undefined);
    await settle();
    expect(calls).toContain('gmux.machines.listTree');
  });

  it('S5 Quick Open: with a shared tab in front, nothing is warmed, ranked or read over a link', async () => {
    useApp.setState({ projects: [sharedProject], activeProjectId: sharedProject.id });
    useQuickOpen.getState().openPalette();
    useQuickOpen.getState().setQuery('readme');
    await settle();
    expect(calls).toEqual([]);
    expect(useQuickOpen.getState().elsewhere).toBeNull();
    useQuickOpen.getState().close();
  });

  it('S5 Quick Open, the control: a tab on this Mac is warmed and queried', async () => {
    useApp.setState({ projects: [localProject, sharedProject], activeProjectId: localProject.id });
    useQuickOpen.getState().openPalette();
    await settle();
    expect(calls).toContain('gmux.quickOpen.warm');
    expect(calls).toContain('gmux.quickOpen.query');
    // Every project in scope: the shared one is still no root.
    calls.length = 0;
    useQuickOpen.setState({ allProjects: true });
    useQuickOpen.getState().warm();
    await settle();
    expect(calls.filter((c) => c.startsWith('gmux.machines'))).toEqual([]);
    useQuickOpen.getState().close();
  });

  it('S5 the editor\'s open: a request naming a shared project makes no tab and reads nothing', async () => {
    const before = useEditor.getState().tabs.length;
    useEditor.getState().openFromRequest({
      repoPath: FOLDER,
      relPath: 'README.md',
      path: `${FOLDER}/README.md`,
      mode: 'file',
      source: 'machine',
      preview: false,
      remote: { machineId: SHARED, machineLabel: 'his-mac', repoPath: FOLDER }
    });
    await settle();
    expect(calls).toEqual([]);
    expect(useEditor.getState().tabs.length).toBe(before);
  });

  it('S5 the editor\'s open, the control: the same request on a machine opens a tab and reads it there', async () => {
    const before = useEditor.getState().tabs.length;
    useEditor.getState().openFromRequest({
      repoPath: '/home/someone/api',
      relPath: 'README.md',
      path: '/home/someone/api/README.md',
      mode: 'file',
      source: 'machine',
      preview: false,
      remote: { machineId: 'studio', machineLabel: 'Studio', repoPath: '/home/someone/api' }
    });
    await settle();
    expect(useEditor.getState().tabs.length).toBe(before + 1);
    expect(calls.some((c) => c.startsWith('gmux.machines'))).toBe(true);
  });

  it('S5 the session\'s right-click menu: no verb that starts a session, and no read of this Mac\'s server', async () => {
    const labels = terminalMenuItems(sharedSession)
      .filter((item): item is Exclude<typeof item, 'sep'> => item !== 'sep')
      .map((item) => item.label);
    expect(labels).not.toContain('New Session…');
    expect(labels).not.toContain('Split Session');
    expect(labels).toContain('Copy');
    const setMenu = vi.fn();
    useApp.setState({ setMenu } as never);
    showTerminalMenu(sharedSession, 10, 10, { selection: null });
    await settle();
    expect(calls).toEqual([]);
    // Drawn at once, with no scrollback read before it.
    expect(setMenu).toHaveBeenCalledTimes(1);
    // At Read, Paste is off: the pane takes no input there.
    const atRead = { ...sharedSession, machine: { ...sharedSession.machine!, shared: { level: 'read' as const } } };
    const paste = terminalMenuItems(atRead).find((item) => item !== 'sep' && item.label === 'Paste');
    expect(paste !== undefined && paste !== 'sep' && paste.disabled === true).toBe(true);
  });

  it('S5 the session\'s right-click menu, the control: a session on this Mac reads its scrollback line', async () => {
    const local = session({});
    expect(
      terminalMenuItems(local)
        .filter((item): item is Exclude<typeof item, 'sep'> => item !== 'sep')
        .map((item) => item.label)
    ).toContain('New Session…');
    showTerminalMenu(local, 10, 10, { selection: null });
    await settle();
    expect(calls).toContain('gmux.scrollback.session');
  });

  it('S5 the session menu: the copy rows and none of End, Remove, Rename, Restart, Restore or a read of this Mac\'s records', () => {
    const shared = sessionMenuItems(sharedSession, sharedSession.id)
      .filter((item): item is Exclude<typeof item, 'sep'> => item !== 'sep')
      .map((item) => item.label);
    for (const refused of [
      'End session…',
      'Remove',
      'Rename',
      'Restart',
      'Restore',
      'Show what it loaded…',
      'Catch me up…'
    ]) {
      expect(shared, refused).not.toContain(refused);
    }
    expect(shared).toContain('Copy directory path');
    expect(shared.some((label) => /saved output/i.test(label))).toBe(false);
    expect(shared.some((label) => /review/i.test(label))).toBe(false);
    // The ended form of the same session: still none.
    const ended = sessionMenuItems({ ...sharedSession, status: 'exited' }, sharedSession.id)
      .filter((item): item is Exclude<typeof item, 'sep'> => item !== 'sep')
      .map((item) => item.label);
    for (const refused of ['Remove', 'Restart', 'Restore']) expect(ended, refused).not.toContain(refused);
    // The control: a session on this Mac keeps its verbs.
    const local = sessionMenuItems(session({}), 'local-1')
      .filter((item): item is Exclude<typeof item, 'sep'> => item !== 'sep')
      .map((item) => item.label);
    expect(local).toContain('Rename');
    expect(local).toContain('End session…');
  });

  it('S5 the ×: not drawn for a shared session, and its path ends nothing', () => {
    expect(EndSessionButton({ session: sharedSession, ended: false, className: 'x' })).toBeNull();
    expect(EndSessionButton({ session: session({}), ended: false, className: 'x' })).not.toBeNull();
    const endSession = vi.fn();
    const removeSession = vi.fn();
    useApp.setState({ endSession, removeSession } as never);
    closeSession(sharedSession);
    closeSession({ ...sharedSession, status: 'exited' });
    expect(endSession).not.toHaveBeenCalled();
    expect(removeSession).not.toHaveBeenCalled();
    closeSession(session({}));
    expect(endSession).toHaveBeenCalledTimes(1);
  });
});
