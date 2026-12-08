/**
 * Phase 382 (build/p382/SPEC.md D19, D25, D26, D29, §8.1, §9): the Explorer of
 * a project another Mac shared.
 *
 *   ST1  a share whose owner shared its files lists through the bridge, one
 *        `machines:listTree` naming the share and the tab's token; a share
 *        without files lists nothing (Phase 378's S5, held here beside its twin)
 *   ST2  a share whose files main learns once its tab opened is taken again and
 *        read, though its target did not move
 *   ST3  the row menu of a shared tree: Open, Open in New Tab and Copy Relative
 *        Path, the share's one sentence last, and nothing that writes, starts a
 *        program here or names a path on this Mac
 *   ST4  no `gmux.treeOpen.` key is composed for a shared tree
 *   ST5  a drop on a shared tree lands nothing and says `DROP_ON_SHARED`
 *
 * The bridge is a recorder that writes down every call. Every path and name is
 * invented.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import type React from 'react';
import type { SharedJoin } from '@shared/ipc';
import { liveRun, type LiveRun } from '../../settings/__tests__/live-react';

const hoisted = vi.hoisted(() => ({ live: null as LiveRun | null }));
vi.mock('react', async (importOriginal) =>
  (await import('../../settings/__tests__/live-react')).liveReact(await importOriginal<typeof import('react')>(), hoisted)
);

const calls: { path: string; args: unknown[] }[] = [];

function recorder(path: string): unknown {
  const target = function stub(): void {};
  return new Proxy(target, {
    get(_t, prop) {
      if (prop === 'then') return undefined;
      if (typeof prop === 'symbol') return undefined;
      return recorder(`${path}.${prop}`);
    },
    apply(_t, _this, args: unknown[]) {
      calls.push({ path, args });
      const last = path.slice(path.lastIndexOf('.') + 1);
      if (last.startsWith('on')) return () => undefined;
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
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  gmux: recorder('gmux')
});
vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  querySelector: () => null
});
vi.stubGlobal('navigator', { userAgent: 'node', platform: 'MacIntel', clipboard: { writeText: () => Promise.resolve() } });

const { useFileTree } = await import('../store');
const { notePlaces } = await import('../../sharing/place');
const { buildTreeMenu } = await import('../tree-menu');
const { storageKeyFor } = await import('../use-tree-model');
const { useTreeDrag } = await import('../use-tree-drag');
const { useApp } = await import('../../state/store');
const copy = await import('../../sharing/sharing-copy');

const SHARED = 'share:0123456789abcdef';
const TOKEN = 'p1 on studio';

function join(files: boolean): SharedJoin {
  return {
    id: SHARED,
    name: 'p1',
    folder: '/Users/someone/p1',
    from: 'studio',
    open: true,
    answering: true,
    level: 'read',
    ...(files ? { files: true as const } : {})
  };
}

const settle = async (): Promise<void> => {
  for (let i = 0; i < 10; i += 1) await Promise.resolve();
};

const listTrees = (): { path: string; args: unknown[] }[] => calls.filter((c) => c.path === 'gmux.machines.listTree');

beforeEach(() => {
  calls.length = 0;
});

describe('ST1: a share with files lists through the bridge; one without lists nothing', () => {
  it('ST1: without files, the root is held and nothing is read', async () => {
    notePlaces([join(false)]);
    await useFileTree.getState().setRoot({ machineId: SHARED, path: TOKEN });
    await useFileTree.getState().refreshLoaded();
    await settle();
    expect(calls).toEqual([]);
    expect(useFileTree.getState().remote).toBeNull();
    await useFileTree.getState().setRoot(null);
  });

  it('ST1: with files, ONE listTree names the share and its token', async () => {
    notePlaces([join(true)]);
    await useFileTree.getState().setRoot({ machineId: SHARED, path: TOKEN }).catch(() => undefined);
    await settle();
    const lists = listTrees();
    expect(lists).toHaveLength(1);
    expect(lists[0]?.args[0]).toMatchObject({ machineId: SHARED, root: TOKEN });
    expect(calls.filter((c) => c.path.startsWith('gmux.fs.'))).toEqual([]);
    await useFileTree.getState().setRoot(null);
  });
});

describe('ST2: the same root is taken again when its files turn on', () => {
  it('ST2: a held share without files reads once main says files', async () => {
    notePlaces([join(false)]);
    await useFileTree.getState().setRoot({ machineId: SHARED, path: TOKEN });
    await settle();
    expect(listTrees()).toHaveLength(0);
    notePlaces([join(true)]);
    await useFileTree.getState().setRoot({ machineId: SHARED, path: TOKEN }).catch(() => undefined);
    await settle();
    expect(listTrees()).toHaveLength(1);
    // And an equal root asked again with nothing turned reads nothing more.
    await useFileTree.getState().setRoot({ machineId: SHARED, path: TOKEN }).catch(() => undefined);
    await settle();
    expect(listTrees()).toHaveLength(1);
    await useFileTree.getState().setRoot(null);
    notePlaces([]);
  });
});

describe('ST3: the row menu of a shared tree', () => {
  const labels = (items: ReturnType<typeof buildTreeMenu>): string[] =>
    items.map((i) => (i === 'sep' ? '—' : i.label)).filter((l) => l !== '—');
  const noAction = (): void => undefined;
  const actions = {
    open: noAction,
    history: noAction,
    newEntry: noAction,
    rename: noAction,
    duplicate: noAction,
    reveal: noAction,
    copyPaths: noAction,
    trash: noAction
  };
  const note = copy.sharedFilesReadOnly('studio');

  it('ST3: a file row: Open, Open in New Tab, Copy Relative Path and the share’s one sentence, nothing else', () => {
    const items = buildTreeMenu(
      { canonical: 'src/a.txt', selection: ['src/a.txt'], destDir: 'src/', openable: true },
      // Every capability on, as a build that can write would set them: the share alone must hold the rows.
      { mutate: true, duplicate: true, reveal: true, readOnlyNote: note, remoteCreateFile: true, remoteWriteEntries: true, shared: true },
      actions,
      [{ label: 'Some App', run: noAction }]
    );
    expect(labels(items)).toEqual(['Open', 'Open in New Tab', 'Copy Relative Path', note]);
    const last = items[items.length - 1];
    expect(last !== 'sep' && last?.disabled).toBe(true);
  });

  it('ST3: a folder row and the root: no create, no rename, no Copy Path', () => {
    const folder = buildTreeMenu(
      { canonical: 'src/', selection: ['src/'], destDir: 'src/', openable: true },
      { mutate: true, duplicate: true, reveal: true, readOnlyNote: note, remoteCreateFile: true, remoteWriteEntries: true, shared: true },
      actions
    );
    expect(labels(folder)).toEqual(['Copy Relative Path', note]);
    const root = buildTreeMenu(
      { canonical: null, selection: [], destDir: '', openable: false },
      { mutate: true, duplicate: true, reveal: true, readOnlyNote: note, shared: true },
      actions
    );
    expect(root).toEqual([]);
  });

  it('ST3, the control: the same rows on a machine without the share carry Copy Path', () => {
    const items = buildTreeMenu(
      { canonical: 'src/a.txt', selection: ['src/a.txt'], destDir: 'src/', openable: true },
      { mutate: false, duplicate: false, reveal: false, readOnlyNote: 'Read only on studio' },
      actions
    );
    expect(labels(items)).toContain('Copy Path');
  });
});

describe('ST4: no expansion key for a shared tree', () => {
  it('ST4: a shared tree composes no key; a machine’s folder still does', () => {
    expect(storageKeyFor(TOKEN, SHARED, true)).toBeNull();
    expect(storageKeyFor('/home/someone/api', 'studio')).toBe('studio:/home/someone/api');
  });
});

describe('ST5: a drop on a shared tree lands nothing', () => {
  function dragHook(): ReturnType<typeof useTreeDrag> {
    let out: ReturnType<typeof useTreeDrag> | null = null;
    const Host = (): React.ReactNode => {
      out = useTreeDrag({
        rootPath: TOKEN,
        isRemote: true,
        remoteLabel: 'studio',
        model: { getSelectedPaths: () => [] } as never,
        hostRef: { current: null },
        opsRef: { current: { drop: () => calls.push({ path: 'ops.drop', args: [] }), importPaths: () => calls.push({ path: 'ops.import', args: [] }) } } as never,
        linksRef: { current: { folders: new Set(), files: new Set() } } as never,
        treeShadow: null as never
      });
      return null;
    };
    liveRun(hoisted, Host, {});
    if (out === null) throw new Error('the hook did not run');
    return out;
  }

  it('ST5: refused with one sentence, nothing moved or brought in', async () => {
    notePlaces([join(true)]);
    await useFileTree.getState().setRoot({ machineId: SHARED, path: TOKEN }).catch(() => undefined);
    const toasts: string[] = [];
    const before = useApp.getState().toast;
    useApp.setState({ toast: ((_kind: string, text: string) => void toasts.push(text)) as never });
    const prevented: string[] = [];
    const drag = dragHook();
    drag.onDrop({
      nativeEvent: { dataTransfer: { types: ['Files'], files: [] } },
      preventDefault: () => prevented.push('default'),
      stopPropagation: () => prevented.push('propagation')
    } as never);
    expect(toasts).toEqual([copy.DROP_ON_SHARED]);
    expect(prevented).toEqual(['default', 'propagation']);
    expect(calls.filter((c) => c.path.startsWith('ops.'))).toEqual([]);
    useApp.setState({ toast: before });
    await useFileTree.getState().setRoot(null);
    notePlaces([]);
  });
});
