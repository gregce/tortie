/**
 * Phase 379.3: which projects can be shared, and the press that picks one
 * (build/p3793/SPEC.md §6 rows E11 and E12; D6 to D10). Every title begins
 * with its row id.
 *
 * - E11, THE RULE AND THE PRESS: `canShareProject` keeps a project on this Mac
 *   that this Mac did not join; `shareMenuItems` lists exactly those, in the
 *   list's order, named as their tabs are, a folder under each of two alike;
 *   `pressShareProject` answers each of its five outcomes over a fake host,
 *   reads the list once per press and hands back a project of THAT list.
 * - E12, ONE SPELLING: the tab's menu and the File menu ask `canShareProject`
 *   and spell the rule nowhere else; `shareable.ts` imports no store.
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import type { PopupMenuInput } from '@shared/ipc';
import type { Project } from '@shared/types';
import { canShareProject, pressShareProject, shareMenuItems, type ShareProjectHost } from '../shareable';

const ROOT = resolve(__dirname, '../../../..');
const read = (path: string): string => readFileSync(resolve(ROOT, path), 'utf8');

// Every path and name invented.
const P1_A: Project = { id: 'a', path: '/Users/someone/one/p1', name: 'p1' };
const P1_B: Project = { id: 'b', path: '/Users/someone/two/p1', name: 'p1', machineId: 'local' };
const P2: Project = { id: 'c', path: '/Users/someone/p2', name: 'p2' };
const REMOTE: Project = { id: 'd', path: '/srv/p1', name: 'p1', machineId: 'studio' };
const JOINED: Project = { id: 'e', path: '/Users/someone/one/p1', name: 'p1', machineId: 'share:0123456789abcdef' };
const EMPTY_NAME: Project = { id: 'f', path: '/srv/empty', name: '', machineId: 'studio' };
const LONG_NAME: Project = { id: 'g', path: '/srv/long', name: 'x'.repeat(300), machineId: 'share:fedcba9876543210' };

const HOSTILE: Project[] = [P1_A, REMOTE, P2, JOINED, EMPTY_NAME, P1_B, LONG_NAME];

function host(over: {
  list?: () => Promise<Project[]>;
  menu?: (input: PopupMenuInput) => Promise<string | null>;
}): { host: ShareProjectHost; list: ReturnType<typeof vi.fn>; menu: ReturnType<typeof vi.fn> } {
  const list = vi.fn(over.list ?? (async () => HOSTILE));
  const menu = vi.fn(over.menu ?? (async () => null));
  return { host: { projects: { list }, popupMenu: menu } as unknown as ShareProjectHost, list, menu };
}

describe('E11: the rule', () => {
  it('E11: a project on this Mac can be shared; one on another machine or one this Mac joined cannot', () => {
    expect(canShareProject({ path: '/a' })).toBe(true);
    expect(canShareProject({ path: '/a', machineId: 'local' })).toBe(true);
    expect(canShareProject({ path: '/a', machineId: '' })).toBe(true);
    expect(canShareProject({ path: '/a', machineId: 'studio' })).toBe(false);
    expect(canShareProject({ path: '/a', machineId: 'share:0123456789abcdef' })).toBe(false);
    expect(canShareProject({ path: '/a', machineId: 'share:' })).toBe(false);
    expect(canShareProject({ path: '/a', machineId: 'SHARE:x' })).toBe(false);
  });

  it('E11: the menu lists the local ones in the list’s order, a folder under each of two alike', () => {
    expect(shareMenuItems(HOSTILE)).toEqual([
      { id: 'a', label: 'p1', sublabel: '/Users/someone/one/p1' },
      { id: 'c', label: 'p2' },
      { id: 'b', label: 'p1', sublabel: '/Users/someone/two/p1' }
    ]);
    expect(shareMenuItems([])).toEqual([]);
    expect(shareMenuItems([REMOTE, JOINED])).toEqual([]);
    // One of a name alone: no folder under it, even when a remote or joined project shares the name.
    expect(shareMenuItems([P1_A, REMOTE, JOINED])).toEqual([{ id: 'a', label: 'p1' }]);
    // A name is a tab's name, kept as given, however long or empty.
    const long = 'x'.repeat(300);
    expect(shareMenuItems([{ id: 'h', path: '/Users/someone/h', name: '' }, { id: 'i', path: '/Users/someone/i', name: long }])).toEqual([
      { id: 'h', label: '' },
      { id: 'i', label: long }
    ]);
  });
});

describe('E11: the press', () => {
  it('E11: unsupported with no host or no popupMenu, and the list is never read', async () => {
    expect(await pressShareProject(undefined, { x: 0, y: 0 })).toEqual({ kind: 'unsupported' });
    const list = vi.fn(async () => HOSTILE);
    const noMenu = { projects: { list } } as unknown as ShareProjectHost;
    expect(await pressShareProject(noMenu, { x: 0, y: 0 })).toEqual({ kind: 'unsupported' });
    const noList = { projects: {}, popupMenu: vi.fn() } as unknown as ShareProjectHost;
    expect(await pressShareProject(noList, { x: 0, y: 0 })).toEqual({ kind: 'unsupported' });
    expect(list).not.toHaveBeenCalled();
  });

  it('E11: unread when the list is refused: no menu', async () => {
    const h = host({ list: async () => Promise.reject(new Error('refused')) });
    expect(await pressShareProject(h.host, { x: 0, y: 0 })).toEqual({ kind: 'unread' });
    expect(h.menu).not.toHaveBeenCalled();
  });

  it('E11: none when only remote and joined projects are open: no menu', async () => {
    const h = host({ list: async () => [REMOTE, JOINED, EMPTY_NAME, LONG_NAME] });
    expect(await pressShareProject(h.host, { x: 0, y: 0 })).toEqual({ kind: 'none' });
    expect(h.menu).not.toHaveBeenCalled();
    const empty = host({ list: async () => [] });
    expect(await pressShareProject(empty.host, { x: 0, y: 0 })).toEqual({ kind: 'none' });
  });

  it('E11: dismissed when the menu answers null or an id it was not handed', async () => {
    for (const answer of [null, 'd', 'e', 'nope']) {
      const h = host({ menu: async () => answer });
      expect(await pressShareProject(h.host, { x: 0, y: 0 }), String(answer)).toEqual({ kind: 'dismissed' });
    }
  });

  it('E11: picked hands back the project of the list read at the press, by id, read once', async () => {
    const h = host({ menu: async () => 'b' });
    const outcome = await pressShareProject(h.host, { x: 10.4, y: 20.6 });
    expect(outcome).toEqual({ kind: 'picked', project: P1_B });
    expect(h.list).toHaveBeenCalledTimes(1);
    expect(h.menu).toHaveBeenCalledTimes(1);
    expect(h.menu.mock.calls[0]?.[0]).toEqual({ x: 10, y: 21, items: shareMenuItems(HOSTILE) });
  });

  it('E11: a page that went away while the list was read gets no menu', async () => {
    const h = host({ menu: async () => 'a' });
    expect(await pressShareProject(h.host, { x: 0, y: 0 }, () => false)).toEqual({ kind: 'dismissed' });
    expect(h.menu).not.toHaveBeenCalled();
    expect(await pressShareProject(h.host, { x: 0, y: 0 }, () => true)).toEqual({ kind: 'picked', project: P1_A });
  });
});

describe('E12: the rule is spelled once', () => {
  it('E12: the tab’s menu and the File menu ask canShareProject, and neither spells the rule', () => {
    for (const file of ['src/renderer/app/Titlebar.tsx', 'src/renderer/app/menu-actions.ts']) {
      const text = read(file);
      expect(text, file).toContain('canShareProject(project)');
      expect(text, file).not.toContain('isLocalTarget(targetOfProject(');
    }
    const titlebar = read('src/renderer/app/Titlebar.tsx');
    const tab = titlebar.slice(titlebar.indexOf('export function projectTabMenuItems('), titlebar.indexOf('export function useTabMachineOf('));
    expect(tab).toContain('if (canShareProject(project)) {');
    const actions = read('src/renderer/app/menu-actions.ts');
    const arm = actions.slice(actions.indexOf("case 'share-project': {"), actions.indexOf("case 'join-shared-project': {"));
    expect(arm).toContain('if (project === null || !canShareProject(project)) {');
  });

  it('E12: shareable.ts imports only shared modules, never a store, a slice or the bridge', () => {
    const text = read('src/renderer/sharing/shareable.ts');
    const from = [...text.matchAll(/\bfrom\s+['"]([^'"]+)['"]/g)].map((m) => m[1] ?? '');
    expect(from.length).toBeGreaterThan(0);
    for (const spec of from) expect(spec, spec).toMatch(/^@shared\//);
    expect(text).not.toMatch(/import\(/);
    expect(text).not.toMatch(/\brequire\(/);
  });
});
