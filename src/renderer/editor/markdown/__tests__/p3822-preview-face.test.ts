/**
 * Phase 382.2 (build/p3822/SPEC.md D3, §6). The markdown preview's face.
 *
 *   P1  `previewFaceOf`: the skeleton while the read is in flight (the parent
 *       said "This file is empty" for as long as the read took), the empty
 *       state only for a file whose read answered empty, the document
 *       otherwise, and a load error first whatever else
 *   P2  `MarkdownPreview` chooses its body by `previewFaceOf` and tests no
 *       `source` of its own (read with the TypeScript parser)
 *   P3  the fix round's D10: a document on another machine opens a link on
 *       THAT machine, through the tab's own `remote`, and only inside its
 *       folder; a share's arm and a document on this Mac are as before
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import ts from 'typescript';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../../monaco-loader', () => ({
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
// A bridge that answers every call with nothing, so the stores this module's
// imports start hear a bridge and stay quiet.
function quiet(path: string): unknown {
  return new Proxy(function stub(): void {}, {
    get: (_t, prop) => (prop === 'then' || typeof prop === 'symbol' ? undefined : quiet(`${path}.${prop}`)),
    apply: () => (path.slice(path.lastIndexOf('.') + 1).startsWith('on') ? () => undefined : Promise.resolve(null))
  });
}
vi.stubGlobal('window', Object.assign(new EventTarget(), { setTimeout, clearTimeout, gmux: quiet('gmux') }));
vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
vi.stubGlobal('document', { body: { classList: { add() {}, remove() {}, contains: () => false } }, querySelector: () => null });

const { previewFaceOf, sharedLinkRequest } = await import('../MarkdownPreview');

describe('P1: the face', () => {
  const base = { loadError: null, ready: true, loading: false, source: '# Guide\n' };
  it('P1: loading with an empty source and everything ready is the skeleton', () => {
    expect(previewFaceOf({ ...base, loading: true, source: '' })).toBe('skeleton');
  });
  it('P1: loaded and empty is the empty state', () => {
    expect(previewFaceOf({ ...base, source: '' })).toBe('empty');
    expect(previewFaceOf({ ...base, source: '  \n\n' })).toBe('empty');
  });
  it('P1: loaded with text is the document', () => {
    expect(previewFaceOf(base)).toBe('document');
  });
  it('P1: not ready is the skeleton, loaded or not', () => {
    expect(previewFaceOf({ ...base, ready: false })).toBe('skeleton');
    expect(previewFaceOf({ ...base, ready: false, source: '' })).toBe('skeleton');
  });
  it('P1: a load error is the error whatever else', () => {
    for (const ready of [true, false]) {
      for (const loading of [true, false]) {
        for (const source of ['', '# Guide\n']) {
          expect(previewFaceOf({ loadError: 'chunk failed', ready, loading, source })).toBe('error');
        }
      }
    }
  });
});

/** What `MarkdownPreview`'s own body holds. */
function renderFacts(source: string): { faceCalls: number; passesLoading: boolean; sourceTrims: number; found: boolean } {
  const file = ts.createSourceFile('MarkdownPreview.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let fn: ts.FunctionDeclaration | null = null;
  for (const stmt of file.statements) {
    if (ts.isFunctionDeclaration(stmt) && stmt.name?.text === 'MarkdownPreview') fn = stmt;
  }
  if (fn === null) return { faceCalls: 0, passesLoading: false, sourceTrims: 0, found: false };
  let faceCalls = 0;
  let passesLoading = false;
  let sourceTrims = 0;
  const walk = (n: ts.Node): void => {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'previewFaceOf') {
      faceCalls += 1;
      const arg = n.arguments[0];
      if (arg !== undefined && ts.isObjectLiteralExpression(arg)) {
        for (const p of arg.properties) {
          if (ts.isPropertyAssignment(p) && p.name.getText(file) === 'loading' && p.initializer.getText(file) === 'tab.loading') {
            passesLoading = true;
          }
        }
      }
    }
    // `source.trim()`, or any test of `source` being blank, is the face's.
    if (
      ts.isPropertyAccessExpression(n) &&
      n.name.text === 'trim' &&
      ts.isIdentifier(n.expression) &&
      n.expression.text === 'source'
    ) {
      sourceTrims += 1;
    }
    ts.forEachChild(n, walk);
  };
  walk(fn as ts.Node);
  return { faceCalls, passesLoading, sourceTrims, found: true };
}

describe('P2: the render reads the face', () => {
  const source = readFileSync(resolve(__dirname, '../MarkdownPreview.tsx'), 'utf8');
  it('P2: one previewFaceOf call handed tab.loading, and no source.trim() of its own', () => {
    expect(renderFacts(source)).toEqual({ faceCalls: 1, passesLoading: true, sourceTrims: 0, found: true });
  });
  it('P2, its reader: the render testing source itself again reads red', () => {
    const planted = source.replace("face === 'empty' ? (", "source.trim() === '' ? (");
    expect(planted).not.toBe(source);
    expect(renderFacts(planted).sourceTrims).toBe(1);
  });
});

/** The link arms of `MarkdownPreview`'s `onOpenFile`, by the variable each hands `sharedLinkRequest`. */
function linkFacts(source: string): { machineDecl: string | null; through: string[]; localArmLast: boolean } {
  const file = ts.createSourceFile('MarkdownPreview.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let machineDecl: string | null = null;
  const through: string[] = [];
  let localArmLast = false;
  const walk = (n: ts.Node): void => {
    if (ts.isVariableDeclaration(n) && n.name.getText(file) === 'machine') machineDecl = n.initializer?.getText(file) ?? null;
    if (ts.isVariableDeclaration(n) && n.name.getText(file) === 'onOpenFile' && n.initializer !== undefined) {
      const calls: string[] = [];
      const inner = (m: ts.Node): void => {
        if (ts.isCallExpression(m) && ts.isIdentifier(m.expression)) {
          if (m.expression.text === 'sharedLinkRequest') through.push(m.arguments.map((a) => a.getText(file)).join(', '));
          calls.push(m.expression.text);
        }
        ts.forEachChild(m, inner);
      };
      inner(n.initializer);
      // The plain request of a document on this Mac comes after both arms.
      const last = calls.lastIndexOf('requestOpenFile');
      const lastThrough = calls.lastIndexOf('sharedLinkRequest');
      localArmLast = last > lastThrough;
    }
    ts.forEachChild(n, walk);
  };
  walk(file);
  return { machineDecl, through, localArmLast };
}

describe('P3: a document on another machine opens its links there (the fix round, D10)', () => {
  const machine = { machineId: 'm-loop', machineLabel: 'Loop', repoPath: '/srv/demo/api' };
  it('P3: a link inside the folder opens on that machine, through its remote', () => {
    expect(sharedLinkRequest('/srv/demo/api/docs/other.md', '/srv/demo/api', machine)).toEqual({
      repoPath: '/srv/demo/api',
      relPath: 'docs/other.md',
      path: '/srv/demo/api/docs/other.md',
      mode: 'file',
      source: 'tree',
      preview: false,
      remote: machine
    });
  });
  it('P3: a link outside the folder opens nothing, never a path on this Mac', () => {
    expect(sharedLinkRequest('/etc/hosts', '/srv/demo/api', machine)).toBeNull();
    expect(sharedLinkRequest('/srv/demo/api-other/x.md', '/srv/demo/api', machine)).toBeNull();
  });
  const source = readFileSync(resolve(__dirname, '../MarkdownPreview.tsx'), 'utf8');
  it('P3: onOpenFile hands the share its arm and a machine its own, before the plain open of this Mac', () => {
    expect(linkFacts(source)).toEqual({
      machineDecl: 'shared === null ? (tab.remote ?? null) : null',
      through: ['absPath, repoPath, shared', 'absPath, repoPath, machine'],
      localArmLast: true
    });
  });
  it('P3, its reader: the machine arm taken out reads red', () => {
    const at = source.indexOf('if (machine !== null) {');
    expect(at).toBeGreaterThan(-1);
    const end = source.indexOf('return;', at) + 'return;'.length;
    const planted = source.slice(0, at) + source.slice(source.indexOf('}', end) + 1);
    expect(linkFacts(planted).through).toEqual(['absPath, repoPath, shared']);
  });
});
