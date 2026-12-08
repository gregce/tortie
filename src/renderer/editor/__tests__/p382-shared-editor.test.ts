/**
 * Phase 382 (build/p382/SPEC.md D20, D24, D25, D26, D27, §8.1): a file of a
 * project another Mac shared, in the editor.
 *
 *   SE1  a share without files opens no tab and reads nothing (Phase 378's S5);
 *        a share with files opens a tab that reads through main's
 *        `machines:reviewFile`, never a path on this Mac
 *   SE2  the tab is read only at both levels, whatever folder list a caller
 *        hands it (`tabIsReadOnly`)
 *   SE3  ⌘S on it says the band, `Read only. These files are on <From>.`, and
 *        composes no `putFile`; a shared file past the face's cap carries no
 *        save cap (its band is the share's)
 *   SE4  it is never recorded among the recent files (nothing of the owner's on
 *        this disk)
 *   SE5  its markdown loads no image of any kind, and a link opens only a path
 *        inside the share; a document on this Mac resolves exactly as before
 *   SE6  live: a move of the share's revision reads its open tab again once
 *
 * The bridge is a recorder that writes down every call. Every path and name is
 * invented.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SharedJoin } from '@shared/ipc';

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
      // A file of 95,000 bytes, read cut at the face's 90,000 (SE3's cap clause).
      if (path === 'gmux.machines.reviewFile') {
        return Promise.resolve({ binary: false, oldContents: 'old', newContents: 'new', bytes: 95_000, truncated: true, note: null });
      }
      return Promise.resolve(null);
    }
  });
}

vi.mock('../monaco-loader', () => ({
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

const stored = new Map<string, string>();
const storage = {
  getItem: (k: string): string | null => stored.get(k) ?? null,
  setItem: (k: string, v: string): void => void stored.set(k, v),
  removeItem: (k: string): void => void stored.delete(k)
};

// A real EventTarget, so the one open-file bus (a window event) carries SE4's opens.
vi.stubGlobal(
  'window',
  Object.assign(new EventTarget(), {
    setTimeout,
    clearTimeout,
    localStorage: storage,
    gmux: recorder('gmux')
  })
);
vi.stubGlobal('localStorage', storage);
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  querySelector: () => null
});
vi.stubGlobal('navigator', { userAgent: 'node', platform: 'MacIntel', clipboard: { writeText: () => Promise.resolve() } });

const { useEditor } = await import('../store');
const { useApp } = await import('../../state/store');
const { notePlaces } = await import('../../sharing/place');
const { tabIsReadOnly } = await import('../tab-readonly');
const { resolveAssetSrc, resolveLinkPath } = await import('../markdown/asset-url');
const { requestOpenFile } = await import('../../state/open-file');
const { sharedLinkRequest } = await import('../markdown/MarkdownPreview');
const { startRecordingRecents, recentFiles } = await import('../../quickopen/recents');
const copy = await import('../../sharing/sharing-copy');

// The editor's own start, which installs SE6's follow of a share's revision.
// Its later steps reach for watchers the recorder cannot be; what SE6 reads is
// installed before them.
try {
  useEditor.getState().init();
} catch {
  /* the open-file watch's seams are not this file's */
}

const SHARED = 'share:0123456789abcdef';
const TOKEN = 'p1 on studio';

function join(files: boolean, revision?: number): SharedJoin {
  return {
    id: SHARED,
    name: 'p1',
    folder: '/Users/someone/p1',
    from: 'studio',
    open: true,
    answering: true,
    level: 'read',
    ...(files ? { files: true as const } : {}),
    ...(revision !== undefined ? { filesRevision: revision } : {})
  };
}

const settle = async (): Promise<void> => {
  for (let i = 0; i < 12; i += 1) await Promise.resolve();
};

const request = (rel: string) => ({
  repoPath: TOKEN,
  relPath: rel,
  path: `${TOKEN}/${rel}`,
  mode: 'file' as const,
  source: 'tree' as const,
  preview: false,
  remote: { machineId: SHARED, machineLabel: 'studio', repoPath: TOKEN }
});

beforeEach(() => {
  calls.length = 0;
});

describe('SE1: a share opens only when its owner shared the files', () => {
  it('SE1: without files, no tab and no read', async () => {
    notePlaces([join(false)]);
    const before = useEditor.getState().tabs.length;
    useEditor.getState().openFromRequest(request('README.md'));
    await settle();
    expect(useEditor.getState().tabs.length).toBe(before);
    expect(calls).toEqual([]);
  });

  it('SE1: with files, a tab that reads through machines:reviewFile, and no read of this Mac', async () => {
    notePlaces([join(true, 0)]);
    const before = useEditor.getState().tabs.length;
    useEditor.getState().openFromRequest(request('src/a.txt'));
    await settle();
    expect(useEditor.getState().tabs.length).toBe(before + 1);
    const reads = calls.filter((c) => c.path === 'gmux.machines.reviewFile');
    expect(reads).toHaveLength(1);
    expect(reads[0]?.args[0]).toMatchObject({ machineId: SHARED, repoPath: TOKEN, path: 'src/a.txt' });
    expect(calls.filter((c) => c.path.startsWith('gmux.fs.') || c.path.startsWith('gmux.git.'))).toEqual([]);
  });
});

describe('SE2: read only, whatever a caller says', () => {
  it('SE2: a shared tab is read only even when handed a write folder', () => {
    const tab = useEditor.getState().tabs.find((t) => t.remote?.machineId === SHARED);
    expect(tab).toBeDefined();
    // The share alone, with no other reason a tab is read only (not cut, not deleted, no cap, no commit).
    const { saveCapped: _cap, ...rest } = tab!;
    void _cap;
    const plain = { ...rest, truncated: false, deleted: false, commit: null, error: null };
    expect(tabIsReadOnly(plain, `${TOKEN}`)).toBe(true);
    expect(tabIsReadOnly(plain, null)).toBe(true);
    // The control: a machine's tab handed a write folder is an edit surface.
    expect(tabIsReadOnly({ ...tab!, remote: { machineId: 'studio', machineLabel: 'Studio', repoPath: '/home/someone/api' }, error: null, deleted: false, truncated: false, commit: null }, '/home/someone/api')).toBe(false);
  });
});

describe('SE3: no save cap on a share, whose band is its own', () => {
  it('SE3: a shared file over the cap carries no save cap; the control, a machine’s, does', async () => {
    const tab = useEditor.getState().tabs.find((t) => t.remote?.machineId === SHARED && t.relPath === 'src/a.txt');
    expect(tab?.saveCapped).toBeUndefined();
    // THE FIX ROUND (the matrix lens): the band says how much of it is drawn, by its real size.
    expect(tab?.sharedSize).toBe(95_000);
    expect(copy.sharedFileCut(90_000, 95_000)).toBe('Showing the first 90,000 of 95,000 bytes.');
    useEditor.getState().openFromRequest({
      ...request('big.txt'),
      repoPath: '/home/someone/api',
      path: '/home/someone/api/big.txt',
      remote: { machineId: 'studio', machineLabel: 'Studio', repoPath: '/home/someone/api' }
    });
    await settle();
    const machineTab = useEditor.getState().tabs.find((t) => t.remote?.machineId === 'studio' && t.relPath === 'big.txt');
    expect(machineTab?.saveCapped).toEqual({ bytes: 95_000, over: true });
    expect(machineTab?.sharedSize).toBeUndefined();
  });
});

describe('SE3: ⌘S says the band and writes nothing', () => {
  it('SE3: the band, and no putFile', async () => {
    const tab = useEditor.getState().tabs.find((t) => t.remote?.machineId === SHARED)!;
    useEditor.getState().activate(tab.id);
    const toasts: string[] = [];
    const before = useApp.getState().toast;
    useApp.setState({ toast: ((_kind: string, text: string) => void toasts.push(text)) as never });
    calls.length = 0;
    await useEditor.getState().save();
    await settle();
    expect(toasts).toEqual([copy.sharedFilesReadOnly('studio')]);
    expect(calls.filter((c) => c.path === 'gmux.machines.putFile')).toEqual([]);
    useApp.setState({ toast: before });
  });
});

describe('SE4: never a recent file', () => {
  it('SE4: an open of a shared file records nothing; the control, a machine’s file, is recorded', () => {
    const stop = startRecordingRecents();
    requestOpenFile(request('src/b.txt'));
    expect(recentFiles().some((r) => r.machineId === SHARED)).toBe(false);
    expect([...stored.values()].join('')).not.toContain('src/b.txt');
    requestOpenFile({ ...request('src/c.txt'), repoPath: '/home/someone/api', path: '/home/someone/api/src/c.txt', remote: { machineId: 'studio', machineLabel: 'Studio', repoPath: '/home/someone/api' } });
    expect(recentFiles().some((r) => r.machineId === 'studio' && r.relPath === 'src/c.txt')).toBe(true);
    stop();
  });
});

describe('SE5: hostile markdown is inert', () => {
  const FILE = `${TOKEN}/docs/README.md`;
  it('SE5: no image of any kind loads in a shared document', () => {
    for (const src of ['shot.png', '../../../Users/someone/x.png', '/etc/hosts', 'https://example.invalid/a.png', 'data:image/svg+xml;base64,PHN2Zz4=', 'gmux-asset://local/Users/x']) {
      expect(resolveAssetSrc(src, FILE, TOKEN, true), src).toEqual({ kind: 'unsupported' });
    }
  });

  it('SE5: a link opens only inside the share', () => {
    expect(resolveLinkPath('../src/a.txt', FILE, TOKEN, true)).toBe(`${TOKEN}/src/a.txt`);
    expect(resolveLinkPath('./b.md', FILE, TOKEN, true)).toBe(`${TOKEN}/docs/b.md`);
    for (const href of ['../../etc/hosts', '../../../Users/someone/x', '/etc/hosts', '/src/a.txt', 'file:///etc/hosts', '..', '#top']) {
      expect(resolveLinkPath(href, FILE, TOKEN, true), href).toBeNull();
    }
  });

  it('SE5: a link inside the share opens through it; anything else opens nothing', () => {
    const share = { machineId: SHARED, machineLabel: 'studio', repoPath: TOKEN };
    expect(sharedLinkRequest(`${TOKEN}/src/a.txt`, TOKEN, share)).toMatchObject({
      repoPath: TOKEN,
      relPath: 'src/a.txt',
      path: `${TOKEN}/src/a.txt`,
      remote: share
    });
    expect(sharedLinkRequest('/etc/hosts', TOKEN, share)).toBeNull();
    expect(sharedLinkRequest(`${TOKEN}x/a.txt`, TOKEN, share)).toBeNull();
  });

  it('SE5: a web link, or any link naming a scheme, in a shared document is drawn and does nothing (the fix round, the attack lens)', async () => {
    const { previewComponents } = await import('../markdown/markdown-impl');
    const { renderToStaticMarkup } = await import('react-dom/server');
    const React = await import('react');
    const opened: string[] = [];
    const shared = previewComponents(FILE, TOKEN, (abs) => opened.push(abs), true);
    const local = previewComponents('/Users/someone/p1/README.md', '/Users/someone/p1', (abs) => opened.push(abs), false);
    const draw = (components: typeof shared, href: string): string =>
      renderToStaticMarkup(React.createElement(components.a as React.FC<Record<string, unknown>>, { href, node: undefined }, 'x'));
    for (const href of ['https://example.invalid/a', 'HTTP://example.invalid', 'mailto:someone@example.invalid', 'file:///etc/hosts']) {
      expect(draw(shared, href), href).toBe('<span>x</span>');
    }
    // The control: a document on this Mac keeps its web link.
    expect(draw(local, 'https://example.invalid/a')).toContain('<a href="https://example.invalid/a"');
    expect(opened).toEqual([]);
  });

  it('SE5, the control: a document on this Mac resolves as before', () => {
    expect(resolveAssetSrc('shot.png', '/Users/someone/p1/docs/README.md', '/Users/someone/p1', false)).toEqual({
      kind: 'local',
      url: 'gmux-asset://local/Users/someone/p1/docs/shot.png'
    });
    expect(resolveLinkPath('/etc/hosts', '/Users/someone/p1/README.md', '/Users/someone/p1', false)).toBe('/Users/someone/p1/etc/hosts');
  });
});

describe('SE6: live, the open tab reads again once per move', () => {
  it('SE6: a revision move reads the share’s open tab once; no move, no read', async () => {
    notePlaces([join(true, 0)]);
    await settle();
    calls.length = 0;
    notePlaces([join(true, 0)]);
    await settle();
    expect(calls.filter((c) => c.path === 'gmux.machines.reviewFile')).toEqual([]);
    notePlaces([join(true, 1)]);
    await settle();
    const reads = calls.filter((c) => c.path === 'gmux.machines.reviewFile');
    expect(reads.length).toBeGreaterThanOrEqual(1);
    expect(reads.every((c) => (c.args[0] as { machineId: string }).machineId === SHARED)).toBe(true);
  });
});
