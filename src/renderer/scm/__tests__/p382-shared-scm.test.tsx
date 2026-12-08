/**
 * Phase 382 (build/p382/SPEC.md D14, D26, D29, §8.1, §9): Source Control of a
 * project another Mac shared, whose owner shared its files and history.
 *
 *   SC1  Changes and History are drawn; no commit box, no Stage or Unstage, and
 *        the same face for a machine's folder draws the commit box and the verbs
 *        (the control, so a face that draws nothing is not what makes SC1 pass)
 *   SC2  the Runs group is not mounted for a share, and is for a machine
 *   SC3  the Branch group draws the branch's name alone for a share
 *   SC4  the remote changes store composes no stage, unstage or commit for a
 *        share, even when asked directly
 *
 * Every path and name is invented. The bridge is a set of recorders.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import type { MachineReviewFile, SharedJoin } from '@shared/ipc';

const calls: string[] = [];
const rec = (name: string) =>
  vi.fn(async () => {
    calls.push(name);
    return null;
  });

vi.stubGlobal('window', {
  addEventListener() {},
  removeEventListener() {},
  setTimeout,
  clearTimeout,
  requestAnimationFrame: () => 0,
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
  gmux: {
    sessions: { restore: () => Promise.resolve({}), discard: () => Promise.resolve() },
    setSessionsPosition: () => Promise.resolve(),
    machines: {
      reviewFiles: rec('reviewFiles'),
      readBranch: rec('readBranch'),
      readHistory: rec('readHistory'),
      readRuns: rec('readRuns'),
      stage: rec('stage'),
      unstage: rec('unstage'),
      commit: rec('commit')
    }
  }
});
vi.stubGlobal('requestAnimationFrame', () => 0);
vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  documentElement: { style: { setProperty() {} } },
  querySelector: () => null,
  addEventListener() {},
  removeEventListener() {}
});

const { ScmSection } = await import('../ScmSection');
const { RemoteRunsSection } = await import('../RemoteRunsSection');
const { sharedBranchEntry } = await import('../RemoteBranchSection');
const { useRemoteChanges } = await import('../remote-changes');
const { useApp } = await import('../../state/store');
const { notePlaces } = await import('../../sharing/place');

const SHARED = 'share:0123456789abcdef';
const TOKEN = 'p1 on studio';
const MACHINE = { machineId: 'studio', path: '/home/someone/api' };

const JOIN: SharedJoin = {
  id: SHARED,
  name: 'p1',
  folder: '/Users/someone/p1',
  from: 'studio',
  open: true,
  answering: true,
  level: 'read-write',
  files: true
};

function file(path: string, indexState: string, workState: string): MachineReviewFile {
  return { path, origPath: null, status: 'M', indexState, workState } as unknown as MachineReviewFile;
}

/** Hand the changes store an answer for a target, as a read that landed would. */
function hold(machineId: string, path: string): void {
  const key = machineId === 'local' ? path : `${machineId}:${path}`;
  const entry = {
    machineId,
    path,
    repoPath: path,
    files: [file('src/staged.txt', 'M', '.'), file('src/changed.txt', '.', 'M')],
    total: 2,
    untracked: [file('new.txt', '?', '?')],
    untrackedTotal: 1,
    note: null,
    notRepo: false,
    loading: false,
    refreshing: false,
    failed: false,
    readAt: 1,
    writing: false,
    writeVerb: null,
    writeOutcome: null,
    writeRefusal: null,
    headSha: 'a'.repeat(40),
    committing: false,
    commitOutcome: null,
    commitSentences: [],
    commitMachineSaid: null,
    commitGuardSha: '',
    checking: false,
    checkOutcome: null,
    checkHeadSha: ''
  };
  useRemoteChanges.setState((s) => ({ byTarget: { ...s.byTarget, [key]: entry as never } }));
  // A server render reads each store's INITIAL state (zustand's server
  // snapshot), so the same answer is held there for the drawing.
  const initial = useRemoteChanges.getInitialState() as { byTarget: Record<string, unknown> };
  initial.byTarget = { ...initial.byTarget, [key]: entry };
}

function face(machineId: string, path: string): string {
  const tab = { projects: [{ id: 'p', path, name: 'p1', machineId }], activeProjectId: 'p' };
  useApp.setState(tab as never);
  // The server snapshot is the initial state: the active tab is held there too.
  Object.assign(useApp.getInitialState(), tab);
  return renderToStaticMarkup(<ScmSection />);
}

beforeEach(() => {
  calls.length = 0;
  notePlaces([JOIN]);
});

describe('SC1: Changes and History, read only', () => {
  it('SC1: a share draws the rows, History and Branch, and no commit box or verb', () => {
    hold(SHARED, TOKEN);
    const html = face(SHARED, TOKEN);
    expect(html).toContain('data-section-root="changes"');
    expect(html).toContain('src/staged.txt'.split('/').pop());
    expect(html).toContain('data-section-root="remote-history"');
    expect(html).toContain('data-section-root="remote-branch"');
    expect(html).not.toContain('data-scm-remote-commit');
    expect(html).not.toContain('data-scm-group-verb');
    expect(html).not.toContain('data-section-root="remote-runs"');
  });

  it('SC1, the control: a machine’s folder draws the commit box and the verbs', () => {
    hold(MACHINE.machineId, MACHINE.path);
    const html = face(MACHINE.machineId, MACHINE.path);
    expect(html).toContain('data-scm-remote-commit');
    expect(html).toContain('data-scm-group-verb="stage"');
    expect(html).toContain('data-scm-group-verb="unstage"');
  });
});

describe('SC2: no Runs for a share', () => {
  it('SC2: the Runs group is not mounted for a share, and is for a machine', () => {
    expect(RemoteRunsSection({ target: { machineId: SHARED, path: TOKEN }, label: 'studio' })).toBeNull();
    expect(RemoteRunsSection({ target: MACHINE, label: 'Studio' })).not.toBeNull();
  });
});

describe('SC3: the branch’s name alone', () => {
  it('SC3: a share’s branch row carries no commit, nothing it follows and no counts', () => {
    const entry = sharedBranchEntry({
      machineId: SHARED,
      path: TOKEN,
      machineLabel: 'studio',
      mode: 'ok',
      branch: 'main',
      sha: 'a'.repeat(40),
      shortSha: 'aaaaaaa',
      upstream: 'origin/main',
      upstreamGone: true,
      ahead: 3,
      behind: 1,
      trackUnreadable: true,
      identity: 'known',
      loading: false,
      refreshing: false,
      readAt: 1,
      elapsedMs: 1,
      refused: false
    } as never);
    expect(entry).toMatchObject({ branch: 'main', shortSha: null, upstream: null, upstreamGone: false, trackUnreadable: false, ahead: 0, behind: 0 });
  });
});

describe('SC4: the store composes no write for a share', () => {
  it('SC4: stage, unstage and commit asked directly reach nothing; the control reaches the bridge', async () => {
    const share = { machineId: SHARED, path: TOKEN };
    useRemoteChanges.getState().setMessage(share, 'a message');
    await useRemoteChanges.getState().stage(share, ['src/changed.txt']);
    await useRemoteChanges.getState().unstage(share, ['src/staged.txt']);
    await useRemoteChanges.getState().commit(share);
    expect(calls.filter((c) => c === 'stage' || c === 'unstage' || c === 'commit')).toEqual([]);
    await useRemoteChanges.getState().stage(MACHINE, ['src/changed.txt']);
    expect(calls).toContain('stage');
  });
});
