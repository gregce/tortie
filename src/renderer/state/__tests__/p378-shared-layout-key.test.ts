/**
 * Phase 378 (build/p378/SPEC.md D30) — a JOINED project's split layout keys and
 * splits like any other tab's.
 *
 * A joined project's machine id is `share:<16 hex>`, which holds a colon, and
 * its `path` is a TOKEN (`<name> on <Mac>`), never an absolute path, because
 * the owner's door never tells this Mac his folder. Before the integrator's
 * edit to `../layout.ts` every layout write for such a tab was refused with a
 * console error, and the key was split at the wrong colon, so a split or a
 * reorder there never stuck and the tab's own sessions never matched its
 * record.
 *
 * L1: a split on the active joined tab is written under
 * `share:<16 hex>:<token>` with no console error, and holds its group.
 * L2: the record survives the boot migration, which used to drop any key that
 * did not start with `/` or `<machine>:/`.
 * L3: the split names only that tab's own sessions: a local project whose path
 * is the same text and a second joined project are not mixed in.
 */

import { afterEach, describe, expect, it, vi } from 'vitest';
import type { useApp as UseApp } from '../store';
import type * as LayoutModule from '../layout';

const cell = new Map<string, string>();

function installGlobals(): void {
  vi.stubGlobal('window', {
    innerWidth: 1440,
    addEventListener() {},
    removeEventListener() {},
    gmux: { setSessionsPosition: () => Promise.resolve() }
  });
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => cell.get(k) ?? null,
    setItem: (k: string, v: string) => {
      cell.set(k, v);
    },
    removeItem: (k: string) => {
      cell.delete(k);
    }
  });
  vi.stubGlobal('document', {
    body: {
      classList: { add() {}, remove() {}, contains: () => false }
    }
  });
}

async function boot(seed: Record<string, unknown> = {}): Promise<{
  useApp: typeof UseApp;
  layout: typeof LayoutModule;
}> {
  cell.clear();
  for (const [k, v] of Object.entries(seed)) cell.set(k, JSON.stringify(v));
  installGlobals();
  vi.resetModules();
  const store = await import('../store');
  const layout = await import('../layout');
  return { useApp: store.useApp, layout };
}

const JOIN = 'share:0123456789abcdef';
const OTHER_JOIN = 'share:fedcba9876543210';
const TOKEN = 'p1 on studio';
const KEY = `${JOIN}:${TOKEN}`;

function shared(id: string, machineId: string, path: string) {
  return {
    id,
    name: id,
    tmuxName: '',
    projectPath: path,
    cwd: path,
    agent: 'claude',
    status: 'idle',
    createdAt: 0,
    machine: {
      id: machineId,
      label: 'studio',
      color: 'blue',
      answering: true,
      canRestore: false,
      restoreReason: null,
      shared: { level: 'read' }
    },
    recordAbsence: 'remote'
  };
}

function seedJoined(useApp: typeof UseApp): void {
  useApp.setState({
    projects: [
      { id: JOIN, path: TOKEN, name: 'p1', machineId: JOIN },
      { id: OTHER_JOIN, path: TOKEN, name: 'p1', machineId: OTHER_JOIN }
    ],
    activeProjectId: JOIN,
    sessions: [
      shared(`${JOIN}:a`, JOIN, TOKEN),
      shared(`${JOIN}:b`, JOIN, TOKEN),
      shared(`${OTHER_JOIN}:c`, OTHER_JOIN, TOKEN)
    ]
  } as never);
}

function storedRecord(): Record<string, unknown> {
  const raw = cell.get('gmux.splitLayouts');
  return raw === undefined ? {} : (JSON.parse(raw) as Record<string, unknown>);
}

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('a joined project\'s layout record (Phase 378, D30)', () => {
  it('L1: a split on the active joined tab is written under share:<16 hex>:<token>, with no error', async () => {
    const { useApp, layout } = await boot();
    seedJoined(useApp);
    const errors = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    vi.useFakeTimers();
    layout.useLayout.getState().splitWith(TOKEN, `${JOIN}:a`, 'right', `${JOIN}:b`);
    vi.advanceTimersByTime(250);
    expect(errors).not.toHaveBeenCalled();
    const record = storedRecord();
    expect(Object.keys(record)).toEqual([KEY]);
    const entry = record[KEY] as { groups: Record<string, { root: unknown }> };
    const groups = Object.values(entry.groups);
    expect(groups).toHaveLength(1);
    expect(groups[0]?.root).toEqual({
      type: 'branch',
      dir: 'row',
      ratio: 0.5,
      a: { type: 'leaf', sessionId: `${JOIN}:a` },
      b: { type: 'leaf', sessionId: `${JOIN}:b` }
    });
  });

  it('L2: the record survives the boot migration', async () => {
    const entry = { order: ['g1'], groups: { g1: { root: { type: 'leaf', sessionId: `${JOIN}:a` }, focused: `${JOIN}:a` } } };
    const { layout } = await boot({ 'gmux.splitLayouts': { [KEY]: entry } });
    vi.useFakeTimers();
    layout.useLayout.getState().migrateLegacyLayouts([{ id: JOIN, path: TOKEN, name: 'p1', machineId: JOIN }]);
    vi.advanceTimersByTime(250);
    expect(layout.useLayout.getState().layouts[KEY]).toEqual(entry);
  });

  it('L3: the split names only that tab\'s own sessions', async () => {
    const { useApp, layout } = await boot();
    seedJoined(useApp);
    vi.useFakeTimers();
    // The other join's session is refused as a leaf of this tab: the pair is
    // compared whole, machine id and token.
    layout.useLayout.getState().splitWith(TOKEN, `${JOIN}:a`, 'right', `${OTHER_JOIN}:c`);
    vi.advanceTimersByTime(250);
    const entry = storedRecord()[KEY] as { groups?: Record<string, unknown> } | undefined;
    expect(Object.keys(entry?.groups ?? {})).toHaveLength(0);
  });
});
