/**
 * Phase 382.2 (build/p3822/SPEC.md D2, §6). The request an Explorer row sends.
 *
 *   T1  a machine's root and a share's root: a row marked M, A, R or UU asks
 *       Diff; untracked, ignored or unmarked asks File; the remote reference
 *       is the tree's; `throughLink` only when set; `preview` is `!keep`
 *   T2  a root on this Mac: the parent's composition, byte for byte (a control)
 *   T3  the marks a remote tree is actually fed (`remoteStatusFilesOf` folded
 *       by `treeGitLane`) give Diff for the modified file and File for the
 *       untracked one; a folder not read yet gives File for both (D2's stated
 *       window)
 *   T4  FileTree's `openRel` asks `explorerOpenRequest` and composes no `mode`
 *       of its own (read with the TypeScript parser)
 *   T5  the fix round: every remote Changes-list open (the Changes list's
 *       machine and share open, a session's review) asks `mode: 'diff'`
 *       itself, because since this phase the store lands a remote request by
 *       its mode and no longer forces Diff (read with the TypeScript parser)
 *
 * Every path and name is invented.
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import ts from 'typescript';
import { describe, expect, it, vi } from 'vitest';
import type { GitFileState, GitFileStatus } from '@shared/types';

vi.stubGlobal('window', { gmux: { machines: {} } });

const { explorerOpenRequest } = await import('../open-request');
const { openModeFor, treeGitLane } = await import('../decorations');
const { remoteStatusFilesOf } = await import('../../scm/remote-changes');
type TreeRemote = import('../use-tree-model').TreeRemote;
type RemoteChangesEntry = import('../../scm/remote-changes').RemoteChangesEntry;

const MACHINE: TreeRemote = {
  machineId: 'm-studio',
  label: 'Studio',
  writeFolder: '/srv/demo/api',
  readOnlyNote: ''
};
const SHARE: TreeRemote = {
  machineId: 'share:0123456789abcdef',
  label: 'studio',
  writeFolder: null,
  readOnlyNote: '',
  shared: true
};

const mark = (x: GitFileState, y: GitFileState, path = 'f'): GitFileStatus => ({
  path,
  indexState: x,
  worktreeState: y
});

const MARKED: [string, GitFileStatus][] = [
  ['M', mark('.', 'M')],
  ['A', mark('A', '.')],
  ['R', { ...mark('R', '.'), origPath: 'old.ts' }],
  ['UU', mark('U', 'U')]
];
const PLAIN: [string, GitFileStatus | undefined][] = [
  ['untracked', mark('?', '?')],
  ['ignored', mark('!', '!')],
  ['unmarked', undefined]
];

describe('T1: a remote root asks Diff exactly for a row its marks say changed', () => {
  for (const [place, remote, root] of [
    ['machine', MACHINE, '/srv/demo/api'],
    ['share', SHARE, 'p1 on studio']
  ] as const) {
    for (const [name, status] of MARKED) {
      it(`T1: ${place}, a row marked ${name} asks diff`, () => {
        const req = explorerOpenRequest({ rootPath: root, rel: 'src/a.ts', keep: false, throughLink: false, status, remote });
        expect(req.mode).toBe('diff');
      });
    }
    for (const [name, status] of PLAIN) {
      it(`T1: ${place}, an ${name} row asks file`, () => {
        const req = explorerOpenRequest({ rootPath: root, rel: 'src/a.ts', keep: false, throughLink: false, status, remote });
        expect(req.mode).toBe('file');
      });
    }
    it(`T1: ${place}, the remote reference is the tree's, throughLink only when set, preview is !keep`, () => {
      const plain = explorerOpenRequest({ rootPath: root, rel: 'docs/guide.md', keep: false, throughLink: false, status: undefined, remote });
      expect(plain).toEqual({
        repoPath: root,
        relPath: 'docs/guide.md',
        path: `${root}/docs/guide.md`,
        mode: 'file',
        source: 'tree',
        preview: true,
        remote: { machineId: remote.machineId, machineLabel: remote.label, repoPath: root }
      });
      expect('throughLink' in plain).toBe(false);
      const kept = explorerOpenRequest({ rootPath: root, rel: 'docs/guide.md', keep: true, throughLink: true, status: undefined, remote });
      expect(kept.preview).toBe(false);
      expect(kept.throughLink).toBe(true);
    });
  }
});

/** The parent's `openRel` composition (278bbaec), copied as the control. */
function parentRequest(rootPath: string, rel: string, keep: boolean, throughLink: boolean, status: GitFileStatus | undefined): unknown {
  const remote = null as TreeRemote | null;
  return {
    repoPath: rootPath,
    relPath: rel,
    path: rootPath + '/' + rel,
    mode: remote === null && openModeFor(status) === 'diff' ? 'diff' : 'file',
    source: 'tree',
    preview: !keep,
    ...(throughLink ? { throughLink: true as const } : {}),
    ...(remote === null ? {} : { remote: { machineId: '', machineLabel: '', repoPath: rootPath } })
  };
}

describe('T2: a root on this Mac is the parent byte for byte (a control)', () => {
  const rows: [string, GitFileStatus | undefined][] = [...MARKED, ...PLAIN, ['deleted', mark('.', 'D')]];
  for (const [name, status] of rows) {
    for (const keep of [false, true]) {
      for (const throughLink of [false, true]) {
        it(`T2: ${name}, keep ${keep}, throughLink ${throughLink}`, () => {
          const head = explorerOpenRequest({ rootPath: '/Users/someone/p1', rel: 'src/a.ts', keep, throughLink, status, remote: null });
          expect(JSON.stringify(head)).toBe(JSON.stringify(parentRequest('/Users/someone/p1', 'src/a.ts', keep, throughLink, status)));
        });
      }
    }
  }
});

function entry(readAt: number): RemoteChangesEntry {
  return {
    machineId: 'm-studio',
    path: '/srv/demo/api',
    repoPath: '/srv/demo/api',
    files: [{ path: 'src/a.ts', origPath: null, status: 'M', indexState: '.', worktreeState: 'M' }],
    untracked: [{ path: 'notes.txt', origPath: null, status: '?', indexState: '?', worktreeState: '?' }],
    notRepo: false,
    readAt
  } as unknown as RemoteChangesEntry;
}

describe('T3: the marks a remote tree is fed', () => {
  const ask = (e: RemoteChangesEntry, rel: string): string => {
    const lane = treeGitLane(remoteStatusFilesOf(e, '/srv/demo/api'), [], new Set());
    return explorerOpenRequest({ rootPath: '/srv/demo/api', rel, keep: false, throughLink: false, status: lane.byPath.get(rel), remote: MACHINE }).mode;
  };
  it('T3: after the first read, the modified file asks diff and the untracked one file', () => {
    expect(ask(entry(1_700_000_000_000), 'src/a.ts')).toBe('diff');
    expect(ask(entry(1_700_000_000_000), 'notes.txt')).toBe('file');
  });
  it('T3: before the first read (readAt 0) both ask file, the stated window', () => {
    expect(ask(entry(0), 'src/a.ts')).toBe('file');
    expect(ask(entry(0), 'notes.txt')).toBe('file');
  });
});

/** T4's reader: what `openRel`'s body holds. */
function openRelFacts(source: string): { callsComposer: boolean; modeKeys: number; found: boolean } {
  const file = ts.createSourceFile('FileTree.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let body: ts.Node | null = null;
  const find = (n: ts.Node): void => {
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.name.text === 'openRel' && n.initializer !== undefined) {
      body = n.initializer;
      return;
    }
    ts.forEachChild(n, find);
  };
  find(file);
  if (body === null) return { callsComposer: false, modeKeys: 0, found: false };
  let callsComposer = false;
  let modeKeys = 0;
  const walk = (n: ts.Node): void => {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'explorerOpenRequest') callsComposer = true;
    if ((ts.isPropertyAssignment(n) || ts.isShorthandPropertyAssignment(n)) && n.name.getText(file) === 'mode') modeKeys += 1;
    ts.forEachChild(n, walk);
  };
  walk(body);
  return { callsComposer, modeKeys, found: true };
}

describe('T4: openRel composes no mode of its own', () => {
  const source = readFileSync(resolve(__dirname, '../FileTree.tsx'), 'utf8');
  it('T4: openRel calls explorerOpenRequest and names no mode', () => {
    expect(openRelFacts(source)).toEqual({ callsComposer: true, modeKeys: 0, found: true });
  });
  it('T4, its reader: a literal mode back in openRel reads red', () => {
    const planted = source.replace('explorerOpenRequest({', "explorerOpenRequest({ mode: 'file',");
    expect(planted).not.toBe(source);
    expect(openRelFacts(planted).modeKeys).toBe(1);
  });
});

/**
 * Every object handed to `requestOpenFile(` in a file that carries a
 * `remote` key, by the `mode` it names (its initializer's text, or null).
 */
function remoteOpenModes(path: string, source: string): (string | null)[] {
  const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const out: (string | null)[] = [];
  const walk = (n: ts.Node): void => {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'requestOpenFile') {
      const arg = n.arguments[0];
      if (arg !== undefined && ts.isObjectLiteralExpression(arg)) {
        const props = arg.properties.filter(ts.isPropertyAssignment);
        if (props.some((p) => p.name.getText(file) === 'remote')) {
          const mode = props.find((p) => p.name.getText(file) === 'mode');
          out.push(mode === undefined ? null : mode.initializer.getText(file));
        }
      }
    }
    ts.forEachChild(n, walk);
  };
  walk(file);
  return out;
}

describe('T5: what means "what changed" asks Diff itself (the fix round)', () => {
  const sites = [
    ['src/renderer/scm/ScmSection.tsx', '../../scm/ScmSection.tsx'],
    ['src/renderer/app/session-actions.tsx', '../../app/session-actions.tsx']
  ] as const;
  for (const [name, rel] of sites) {
    const source = readFileSync(resolve(__dirname, rel), 'utf8');
    it(`T5: ${name}'s remote opens each ask mode 'diff'`, () => {
      const modes = remoteOpenModes(name, source);
      expect(modes.length).toBeGreaterThan(0);
      expect(modes.every((m) => m === "'diff'"), modes.join(' ')).toBe(true);
    });
    it(`T5, its reader: ${name} asking 'file' reads red`, () => {
      const at = source.indexOf("mode: 'diff',\n      source: 'machine'") === -1
        ? source.indexOf("mode: 'diff',\n    source: 'machine'")
        : source.indexOf("mode: 'diff',\n      source: 'machine'");
      expect(at).toBeGreaterThan(-1);
      const planted = source.slice(0, at) + "mode: 'file'," + source.slice(at + "mode: 'diff',".length);
      expect(remoteOpenModes(name, planted)).toContain("'file'");
    });
  }
});
