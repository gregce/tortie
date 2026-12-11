/**
 * Phase 382.2 (build/p3822/SPEC.md D1, D4 to D7, §6). Where a file on another
 * machine or in a shared project lands, driven through the REAL editor store
 * and tab IO with Monaco's models held in memory and the bridge a recorder.
 *
 *   L1  an Explorer request (`file`) for an unchanged plain file lands File,
 *       Diff offered, both sides held
 *   L2  markdown in a shared project lands the stored markdown mode, and on
 *       a machine File whatever is stored (the fix round's D9); SVG lands
 *       Preview
 *   L3  a raster image and a binary file land File, not `image`, read by ONE
 *       `machines.reviewFile`, drawing the parent's binary sentence
 *   L4  a request for `diff` (a Changes-list row, a session's review) and a
 *       commit's file land Diff
 *   L5  every such tab offers Diff, and pressing it reads nothing
 *   L6  every remote landing reads `machines.reviewFile` once and nothing of
 *       this Mac
 *   L7  read only by kind (D7): a share's never writable; a machine's writable
 *       only inside a project Tortie writes in over there, and at once
 *   L8  a re-open keeps the tab's mode and reads nothing again
 *   L9  in flight: the File and Preview landings hold `''` while loading, and
 *       the preview's face is the skeleton
 *   L10 a remote markdown too large to render in one piece opens in Source on
 *       its first read only
 *   L11 a share's live re-read moves a clean File view's model, two reads out
 *       at once included (the fix round); a dirty one, or one holding text no
 *       read brought, is left
 *   L12 a large shared file keeps its cut, its size and its band; a machine's
 *       keeps its save cap
 *
 * Every path and name is invented.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SharedJoin } from '@shared/ipc';

// --- Monaco's models, in memory --------------------------------------------
const mon = vi.hoisted(() => {
  const models = new Map<string, { value: string; getValue: () => string; isDisposed: () => boolean }>();
  const make = (value: string) => {
    const m = { value, getValue: () => m.value, isDisposed: () => false };
    return m;
  };
  return { models, make, resets: [] as [string, string][] };
});
vi.mock('../monaco-loader', () => ({
  loadMonaco: async () => ({}),
  rememberLoaded: () => undefined,
  getLoadedMonaco: () => null,
  rekeyTabResources: () => undefined,
  workingModel: (key: string) => mon.models.get(key) ?? null,
  getWorkingModel: (key: string) => mon.models.get(key) ?? null,
  resetWorkingModel: (key: string, contents: string) => {
    mon.resets.push([key, contents]);
    const m = mon.models.get(key);
    if (m !== undefined) m.value = contents;
  },
  disposeModels: (key: string) => void mon.models.delete(key),
  saveViewState: () => undefined,
  takeViewState: () => null,
  dropViewState: () => undefined
}));

// --- the bridge, a recorder with a few answers -------------------------------
interface Pair {
  binary: boolean;
  oldContents: string;
  newContents: string;
  bytes: number;
  truncated: boolean;
  note: string | null;
}
const calls: { path: string; args: unknown[] }[] = [];
/** What `machines.reviewFile` answers, by `<machineId>|<relPath>`. */
const files = new Map<string, Pair>();
/** A read held until its gate opens, by the same key. */
const holds = new Map<string, Promise<void>>();

const text = (oldContents: string, newContents = oldContents): Pair => ({
  binary: false,
  oldContents,
  newContents,
  bytes: newContents.length,
  truncated: false,
  note: null
});
const binary = (): Pair => ({ binary: true, oldContents: '', newContents: '', bytes: 2048, truncated: false, note: null });

const answers: Record<string, (...args: unknown[]) => unknown> = {
  'gmux.machines.reviewFile': async (input) => {
    const { machineId, path } = input as { machineId: string; path: string };
    const key = `${machineId}|${path}`;
    const hold = holds.get(key);
    if (hold !== undefined) await hold;
    const pair = files.get(key);
    if (pair === undefined) throw new Error(`no answer for ${key}`);
    return pair;
  },
  'gmux.machines.readCommitFile': async () => ({
    binary: false,
    oldContents: 'before\n',
    newContents: 'after\n',
    oldBytes: 7,
    newBytes: 6
  })
};

function recorder(path: string): unknown {
  return new Proxy(function stub(): void {}, {
    get(_t, prop) {
      if (prop === 'then' || typeof prop === 'symbol') return undefined;
      return recorder(`${path}.${prop}`);
    },
    apply(_t, _this, args: unknown[]) {
      calls.push({ path, args });
      const answer = answers[path];
      if (answer !== undefined) return answer(...args);
      if (path.slice(path.lastIndexOf('.') + 1).startsWith('on')) return () => undefined;
      return Promise.resolve(null);
    }
  });
}

const stored = new Map<string, string>();
const storage = {
  getItem: (k: string): string | null => stored.get(k) ?? null,
  setItem: (k: string, v: string): void => void stored.set(k, v),
  removeItem: (k: string): void => void stored.delete(k)
};
vi.stubGlobal(
  'window',
  Object.assign(new EventTarget(), { setTimeout, clearTimeout, localStorage: storage, gmux: recorder('gmux') })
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
const { tabIsReadOnly, remoteTabWriteFolder } = await import('../tab-readonly');
const { binaryFileNote } = await import('../tab-io');
const { previewFaceOf } = await import('../markdown/MarkdownPreview');
const { previewDeferred } = await import('../markdown/large-prose');
const { sharedFileCut } = await import('../../sharing/sharing-copy');
const { remoteTabId } = await import('../tab-identity');
type EditorTab = import('../tab-types').EditorTab;
type OpenFileRequest = import('../../state/open-file').OpenFileRequest;

try {
  // The editor's own start, which installs a share's live re-read (L10, L11).
  useEditor.getState().init();
} catch {
  /* the open-file watch's seams are not this file's */
}

const MACHINE = 'm-loop';
const MACHINE_REPO = '/srv/demo/api';
const SHARED = 'share:0123456789abcdef';
const TOKEN = 'p1 on studio';
const PLACES = [
  { place: 'machine', machineId: MACHINE, label: 'Loop', repo: MACHINE_REPO },
  { place: 'share', machineId: SHARED, label: 'studio', repo: TOKEN }
] as const;
type Place = (typeof PLACES)[number];

let revision = 0;
function join(): SharedJoin {
  return {
    id: SHARED,
    name: 'p1',
    folder: '/Users/someone/p1',
    from: 'studio',
    open: true,
    answering: true,
    level: 'read',
    files: true,
    filesRevision: revision
  };
}
/** The owner's working changes moved: every open tab of the share reads again. */
function bump(): void {
  revision += 1;
  notePlaces([join()]);
}

const settle = async (): Promise<void> => {
  for (let i = 0; i < 4; i += 1) await new Promise((r) => setTimeout(r, 0));
};

function req(p: Place, rel: string, over: Partial<OpenFileRequest> = {}): OpenFileRequest {
  return {
    repoPath: p.repo,
    relPath: rel,
    path: `${p.repo}/${rel}`,
    mode: 'file',
    source: 'tree',
    preview: false,
    remote: { machineId: p.machineId, machineLabel: p.label, repoPath: p.repo },
    ...over
  };
}
function tabOf(p: Place, rel: string, commit = false): EditorTab {
  const tab = useEditor
    .getState()
    .tabs.find((t) => t.remote?.machineId === p.machineId && t.relPath === rel && (t.commit !== null) === commit);
  if (tab === undefined) throw new Error(`no tab for ${p.place} ${rel}`);
  return tab;
}
const reads = (p: Place, rel: string): number =>
  calls.filter(
    (c) =>
      c.path === 'gmux.machines.reviewFile' &&
      (c.args[0] as { machineId: string }).machineId === p.machineId &&
      (c.args[0] as { path: string }).path === rel
  ).length;
const readsOfThisMac = (): string[] =>
  calls
    .map((c) => c.path)
    .filter((p) => p.startsWith('gmux.fs.read') || p === 'gmux.git.showHead' || p === 'gmux.git.commitFileDiff');

async function open(p: Place, rel: string, pair: Pair, over: Partial<OpenFileRequest> = {}): Promise<EditorTab> {
  files.set(`${p.machineId}|${rel}`, pair);
  useEditor.getState().openFromRequest(req(p, rel, over));
  await settle();
  return tabOf(p, rel, over.commit !== undefined);
}

beforeEach(() => {
  calls.length = 0;
  files.clear();
  holds.clear();
  stored.clear();
  mon.models.clear();
  mon.resets.length = 0;
  useEditor.setState({ tabs: [], activeId: null, panelOpen: false });
  notePlaces([join()]);
});

describe('L1: an unchanged plain file lands File, Diff offered', () => {
  for (const p of PLACES) {
    it(`L1: ${p.place}`, async () => {
      const tab = await open(p, 'src/a.txt', text('alpha\n'));
      expect([tab.mode, tab.canDiff]).toEqual(['file', true]);
      expect([tab.savedContents, tab.headContents, tab.loading, tab.error]).toEqual(['alpha\n', 'alpha\n', false, null]);
    });
  }
});

/** Where an unchanged markdown lands: a share by the stored mode, a machine in File (D9). */
const mdLanding = (p: Place, pref: 'preview' | 'file' | 'split'): string => (p.place === 'machine' ? 'file' : pref);

describe('L2: markdown by its stored mode in a share, in File on a machine, SVG in Preview', () => {
  for (const p of PLACES) {
    for (const [pref, stated] of [[null, 'preview'], ['file', 'file'], ['split', 'split']] as const) {
      const want = mdLanding(p, stated);
      it(`L2: ${p.place}, markdown with ${pref ?? 'no'} preference lands ${want}`, async () => {
        if (pref !== null) stored.set('gmux.markdownMode', pref);
        const tab = await open(p, 'guide.md', text('# Guide\n\nTwo lines.\n'));
        expect([tab.mode, tab.canDiff, tab.markdown]).toEqual([want, true, true]);
      });
    }
    it(`L2: ${p.place}, SVG lands Preview as a picture`, async () => {
      const tab = await open(p, 'pic.svg', text('<svg xmlns="http://www.w3.org/2000/svg"/>\n'));
      expect([tab.mode, tab.image, tab.svg, tab.canDiff]).toEqual(['preview', true, true, true]);
    });
  }
});

describe('L3: a raster image and a binary file draw the parent sentence', () => {
  for (const p of PLACES) {
    for (const rel of ['shot.png', 'blob.bin']) {
      it(`L3: ${p.place}, ${rel}`, async () => {
        const tab = await open(p, rel, binary());
        expect([tab.mode, tab.image, tab.loading]).toEqual(['file', false, false]);
        expect(tab.error).toBe(binaryFileNote(rel));
        expect(tab.error).toBe(`${rel} is a binary file. There is no text diff to show.`);
        expect(reads(p, rel)).toBe(1);
        expect(readsOfThisMac()).toEqual([]);
      });
    }
  }
});

describe('L4: what means "what changed" stays Diff', () => {
  for (const p of PLACES) {
    it(`L4: ${p.place}, a Changes-list row and a renamed one land Diff`, async () => {
      // ScmSection's machine open and a session's review send this shape.
      const scm = await open(p, 'src/c.txt', text('old\n', 'new\n'), { mode: 'diff', source: 'machine' });
      expect([scm.mode, scm.canDiff]).toEqual(['diff', true]);
      const renamed = await open(p, 'src/d.txt', text('old\n', 'new\n'), {
        mode: 'diff',
        source: 'machine',
        origPath: 'src/old-d.txt',
        remote: { machineId: p.machineId, machineLabel: p.label, repoPath: p.repo, origPath: 'src/old-d.txt' }
      });
      expect([renamed.mode, renamed.canDiff, renamed.origRelPath]).toEqual(['diff', true, 'src/old-d.txt']);
    });
    it(`L4: ${p.place}, a commit's file lands Diff, read by readCommitFile`, async () => {
      const tab = await open(p, 'src/e.txt', text('unused\n'), {
        mode: 'diff',
        source: 'history',
        commit: { sha: 'a'.repeat(40), shortSha: 'aaaaaaa', status: 'M' }
      });
      expect([tab.mode, tab.canDiff, tab.savedContents]).toEqual(['diff', true, 'after\n']);
      expect(calls.filter((c) => c.path === 'gmux.machines.readCommitFile')).toHaveLength(1);
      expect(reads(p, 'src/e.txt')).toBe(0);
    });
  }
});

describe('L5: Diff is one press away and reads nothing', () => {
  for (const p of PLACES) {
    it(`L5: ${p.place}`, async () => {
      const tab = await open(p, 'src/f.txt', text('same\n'));
      expect(tab.canDiff).toBe(true);
      calls.length = 0;
      useEditor.getState().setMode(tab.id, 'diff');
      await settle();
      const after = tabOf(p, 'src/f.txt');
      expect(after.mode).toBe('diff');
      expect([after.headContents, after.savedContents]).toEqual(['same\n', 'same\n']);
      expect(calls.filter((c) => c.path.startsWith('gmux.fs.') || c.path.startsWith('gmux.git.') || c.path.startsWith('gmux.machines.'))).toEqual([]);
    });
  }
});

describe('L6: one read, on that computer, for every landing', () => {
  const kinds: [string, Pair][] = [
    ['src/g.txt', text('g\n')],
    ['g.md', text('# g\n')],
    ['g.svg', text('<svg/>\n')],
    ['g.png', binary()],
    ['g.bin', binary()],
    ['g-changed.txt', text('was\n', 'is\n')]
  ];
  for (const p of PLACES) {
    it(`L6: ${p.place}`, async () => {
      for (const [rel, pair] of kinds) await open(p, rel, pair);
      for (const [rel] of kinds) expect(reads(p, rel), rel).toBe(1);
      expect(readsOfThisMac()).toEqual([]);
    });
  }
});

const machineState = (): unknown[] => [
  {
    id: MACHINE,
    label: 'Loop',
    color: 'blue',
    link: 'connected',
    everAnswered: true,
    lastAnsweredAt: 0,
    detail: null,
    savesInProjects: true,
    writeRoot: null
  }
];

describe('L7: who may type is unchanged, and a writable tab takes it at once', () => {
  it('L7: a share’s tab is read only with or without a write folder', async () => {
    const tab = await open(PLACES[1], 'src/h.txt', text('h\n'));
    expect(tab.mode).toBe('file');
    expect(tabIsReadOnly(tab, TOKEN)).toBe(true);
    expect(tabIsReadOnly(tab, null)).toBe(true);
    useEditor.getState().markDirty(tab.id, true);
    expect(tabOf(PLACES[1], 'src/h.txt').dirty).toBe(false);
  });
  it('L7: a machine’s tab is writable inside a project open there, at once, and read only outside', async () => {
    useApp.setState({
      machineStates: machineState(),
      projects: [{ id: 'p:api', path: MACHINE_REPO, name: 'api', machineId: MACHINE }]
    } as never);
    const tab = await open(PLACES[0], 'src/h.txt', text('h\n'));
    expect(tab.mode).toBe('file');
    const app = useApp.getState();
    const folder = remoteTabWriteFolder(tab, app.machineStates, app.projects);
    expect(folder).not.toBeNull();
    expect(tabIsReadOnly(tab, folder)).toBe(false);
    expect(tabIsReadOnly(tab, null)).toBe(true);
    useEditor.getState().markDirty(tab.id, true);
    expect(tabOf(PLACES[0], 'src/h.txt').dirty).toBe(true);
    useApp.setState({ projects: [] } as never);
  });
  it('L7: a machine’s file past the save cap is read only with a folder', async () => {
    const big = 'x'.repeat(95_000);
    const tab = await open(PLACES[0], 'src/big.txt', { ...text(big), bytes: 95_000 });
    expect(tab.saveCapped).toEqual({ bytes: 95_000, over: false });
    expect(tabIsReadOnly(tab, MACHINE_REPO)).toBe(true);
  });
});

describe('L8: a re-open keeps the mode and reads nothing again', () => {
  for (const p of PLACES) {
    it(`L8: ${p.place}`, async () => {
      await open(p, 'src/r.txt', text('r\n', 'r2\n'), { mode: 'diff', source: 'machine' });
      useEditor.getState().openFromRequest(req(p, 'src/r.txt'));
      await settle();
      expect(tabOf(p, 'src/r.txt').mode).toBe('diff');
      const s = await open(p, 'src/s.txt', text('s\n'));
      expect(s.mode).toBe('file');
      useEditor.getState().setMode(s.id, 'diff');
      useEditor.getState().openFromRequest(req(p, 'src/s.txt'));
      await settle();
      expect(tabOf(p, 'src/s.txt').mode).toBe('diff');
      expect([reads(p, 'src/r.txt'), reads(p, 'src/s.txt')]).toEqual([1, 1]);
    });
  }
});

describe('L9: in flight, the skeleton', () => {
  for (const p of PLACES) {
    it(`L9: ${p.place}`, async () => {
      let open1: () => void = () => undefined;
      holds.set(`${p.machineId}|src/slow.txt`, new Promise<void>((r) => (open1 = r)));
      holds.set(`${p.machineId}|slow.md`, new Promise<void>((r) => (open1 = ((prev) => () => (prev(), r()))(open1))));
      files.set(`${p.machineId}|src/slow.txt`, text('slow\n'));
      files.set(`${p.machineId}|slow.md`, text('# Slow\n'));
      useEditor.getState().openFromRequest(req(p, 'src/slow.txt'));
      useEditor.getState().openFromRequest(req(p, 'slow.md'));
      await settle();
      const plain = tabOf(p, 'src/slow.txt');
      const md = tabOf(p, 'slow.md');
      expect([plain.mode, plain.loading, plain.savedContents]).toEqual(['file', true, '']);
      expect([md.mode, md.loading, md.savedContents]).toEqual([mdLanding(p, 'preview'), true, '']);
      expect(previewFaceOf({ loadError: null, ready: true, loading: md.loading, source: md.savedContents })).toBe('skeleton');
      open1();
      await settle();
      const landed = tabOf(p, 'slow.md');
      expect(previewFaceOf({ loadError: null, ready: true, loading: landed.loading, source: landed.savedContents })).toBe('document');
      expect(tabOf(p, 'src/slow.txt').savedContents).toBe('slow\n');
    });
  }
});

const BIG_MD = `# Big\n\nA note[^1].\n\n[^1]: The note.\n\n${'Plain words in a long document. '.repeat(10_000)}\n`;

describe('L10: a markdown too large to render in one piece opens in Source, on its first read only', () => {
  it('L10: the source is one the preview defers (precondition)', () => {
    expect(previewDeferred(BIG_MD)).toBe(true);
  });
  for (const p of PLACES) {
    it(`L10: ${p.place}, the first read lands Source (a share demoted from Preview)`, async () => {
      const tab = await open(p, 'big.md', { ...text(BIG_MD), bytes: 300_000 });
      expect(tab.mode).toBe('file');
    });
  }
  it('L10: share, a mode the person picks stays across a live re-read', async () => {
    const tab = await open(PLACES[1], 'big.md', { ...text(BIG_MD), bytes: 300_000 });
    useEditor.getState().setMode(tab.id, 'preview');
    files.set(`${SHARED}|big.md`, { ...text(`${BIG_MD}more\n`), bytes: 300_005 });
    bump();
    await settle();
    expect(reads(PLACES[1], 'big.md')).toBe(2);
    expect(tabOf(PLACES[1], 'big.md').mode).toBe('preview');
  });
});

describe('L11: a share’s live re-read reaches the File view', () => {
  const share = PLACES[1];
  async function landed(rel: string): Promise<EditorTab> {
    const tab = await open(share, rel, text('v1\n'));
    expect(tab.mode).toBe('file');
    // MonacoHost builds the model from the first read.
    mon.models.set(tab.id, mon.make('v1\n'));
    files.set(`${SHARED}|${rel}`, text('v2\n'));
    return tab;
  }
  const patch = (id: string, fields: Partial<EditorTab>): void =>
    useEditor.setState((s) => ({ tabs: s.tabs.map((t) => (t.id === id ? { ...t, ...fields } : t)) }));
  /** Bump the revision with the read held, run `during`, then let it answer. */
  async function heldBump(rel: string, during: () => void): Promise<void> {
    let release: () => void = () => undefined;
    holds.set(`${SHARED}|${rel}`, new Promise<void>((r) => (release = r)));
    bump();
    await settle();
    during();
    release();
    await settle();
  }

  it('L11: a clean File view shows the new bytes, once', async () => {
    const tab = await landed('src/live.txt');
    bump();
    await settle();
    expect(mon.models.get(tab.id)?.value).toBe('v2\n');
    expect(tabOf(share, 'src/live.txt').savedContents).toBe('v2\n');
    expect(mon.resets).toEqual([[tab.id, 'v2\n']]);
  });
  it('L11 control: a tab dirty before and through the read keeps its model', async () => {
    const tab = await landed('src/dirty.txt');
    patch(tab.id, { dirty: true });
    bump();
    await settle();
    expect(mon.models.get(tab.id)?.value).toBe('v1\n');
  });
  it('L11 control: a tab that went dirty during the read keeps its model', async () => {
    const tab = await landed('src/went-dirty.txt');
    await heldBump('src/went-dirty.txt', () => patch(tab.id, { dirty: true }));
    expect(mon.models.get(tab.id)?.value).toBe('v1\n');
  });
  it('L11 control: a tab dirty when the read began keeps its model', async () => {
    const tab = await landed('src/was-dirty.txt');
    patch(tab.id, { dirty: true });
    await heldBump('src/was-dirty.txt', () => patch(tab.id, { dirty: false }));
    expect(mon.models.get(tab.id)?.value).toBe('v1\n');
  });
  /**
   * THE FIX ROUND. Two reads out at once, each handed the bytes the owner had
   * when it answered. The build asked whether the baseline was still the one
   * the read began from, so the later read moved nothing and the File view
   * stayed one version behind while the tab held the latest.
   */
  async function twoOut(rel: string, first: string, second: string, order: 'in' | 'out'): Promise<EditorTab> {
    const tab = await landed(rel);
    const key = `${SHARED}|${rel}`;
    let releaseA: () => void = () => undefined;
    let releaseB: () => void = () => undefined;
    holds.set(key, new Promise<void>((r) => (releaseA = r)));
    bump();
    await settle();
    holds.set(key, new Promise<void>((r) => (releaseB = r)));
    bump();
    await settle();
    const [one, two] = order === 'in' ? [releaseA, releaseB] : [releaseB, releaseA];
    files.set(key, text(first));
    one();
    await settle();
    files.set(key, text(second));
    two();
    await settle();
    expect(reads(share, rel)).toBe(3);
    return tab;
  }
  it('L11: two reads out at once, answered in order, end the File view on the latest', async () => {
    const tab = await twoOut('src/overlap.txt', 'v2\n', 'v3\n', 'in');
    expect(tabOf(share, 'src/overlap.txt').savedContents).toBe('v3\n');
    expect(mon.models.get(tab.id)?.value).toBe('v3\n');
    expect(mon.resets).toEqual([
      [tab.id, 'v2\n'],
      [tab.id, 'v3\n']
    ]);
  });
  it('L11: two reads out at once, answered out of order, leave the File view on the bytes the tab holds', async () => {
    const tab = await twoOut('src/overlap-out.txt', 'v3\n', 'v2\n', 'out');
    const now = tabOf(share, 'src/overlap-out.txt');
    expect(mon.models.get(tab.id)?.value).toBe(now.savedContents);
  });
  it('L11 control: a model holding text no read brought moves nothing, with the tab still clean', async () => {
    const tab = await landed('src/raced.txt');
    await heldBump('src/raced.txt', () => {
      const m = mon.models.get(tab.id);
      if (m !== undefined) m.value = 'typed\n';
    });
    expect(mon.models.get(tab.id)?.value).toBe('typed\n');
  });
  it('L11: a model replaced during the read by one holding the tab\u2019s bytes follows', async () => {
    const tab = await landed('src/rebuilt.txt');
    const second = mon.make('v1\n');
    await heldBump('src/rebuilt.txt', () => void mon.models.set(tab.id, second));
    expect(second.value).toBe('v2\n');
  });
  it('L11 control: a read whose model was replaced by one holding other text moves nothing', async () => {
    const tab = await landed('src/replaced.txt');
    const first = mon.models.get(tab.id);
    const second = mon.make('fresh\n');
    await heldBump('src/replaced.txt', () => void mon.models.set(tab.id, second));
    expect([first?.value, second.value]).toEqual(['v1\n', 'fresh\n']);
  });
  it('L11 control: an unchanged re-read resets nothing', async () => {
    const tab = await landed('src/same.txt');
    files.set(`${SHARED}|src/same.txt`, text('v1\n'));
    bump();
    await settle();
    expect(reads(share, 'src/same.txt')).toBe(2);
    expect(mon.resets).toEqual([]);
    expect(mon.models.get(tab.id)?.value).toBe('v1\n');
  });
  it('L11 control: the first read moves no model, even one already there', async () => {
    // A model under the tab's id before its first read (the model guard alone
    // would pass): only the first-read clause keeps it.
    const id = remoteTabId(SHARED, TOKEN, 'src/first.txt');
    mon.models.set(id, mon.make('held\n'));
    files.set(`${SHARED}|src/first.txt`, text('first\n'));
    useEditor.getState().openFromRequest(req(share, 'src/first.txt'));
    await settle();
    expect(tabOf(share, 'src/first.txt').id).toBe(id);
    expect(mon.resets).toEqual([]);
    expect(mon.models.get(id)?.value).toBe('held\n');
  });
});

describe('L12: a large file keeps its cut and its band', () => {
  it('L12: share, past 90,000 bytes', async () => {
    const tab = await open(PLACES[1], 'big.txt', {
      ...text('y'.repeat(90_000)),
      bytes: 95_000,
      truncated: true
    });
    expect([tab.mode, tab.truncated, tab.sharedSize, tab.saveCapped]).toEqual(['file', true, 95_000, undefined]);
    expect(tabIsReadOnly(tab, null)).toBe(true);
    expect(sharedFileCut(90_000, 95_000)).toBe('Showing the first 90,000 of 95,000 bytes.');
  });
  it('L12: machine, past the save cap', async () => {
    const tab = await open(PLACES[0], 'big.txt', { ...text('y'.repeat(95_000)), bytes: 95_000 });
    expect([tab.mode, tab.saveCapped, tab.sharedSize]).toEqual(['file', { bytes: 95_000, over: false }, undefined]);
  });
});
