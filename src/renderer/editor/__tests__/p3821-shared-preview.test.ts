/**
 * Phase 382.1 (build/p3821/SPEC.md D3, D4, §6): a shared document is told by
 * where its TAB came from, never by how its root is spelled.
 *
 *   P1a  with the tab's flag set, on every root (three that begin with `/`,
 *        and an honest token), no image of any kind loads
 *   P1b  with the flag set, on every root, a link opens only inside the
 *        share, through it; `/…`, a climb out and a scheme answer nothing
 *   P1c  with the flag set, on every root, a link naming a scheme or a
 *        leading `/` is drawn and does nothing; `window.open` is never called
 *   P2   with the flag clear, a document on this Mac and one on a machine
 *        resolve byte for byte as the parent did (literals read from the
 *        parent's own resolvers, build/p3821/SPEC.md §0.1)
 *   P3   with the flag clear, a root that names no folder (an honest token,
 *        an empty root) is still refused, byte for byte as the parent did
 *   P4   the wiring, read with the TypeScript parser: the flag comes from the
 *        tab's own `remote`, reaches both resolvers and the anchor, and the
 *        spelling predicate is gone; `sharedRemoteOf` driven on every root a
 *        share's tab can carry and read to name the machine id alone (the
 *        fix round, the attack's E10)
 *   P5   (the fix round) a shared document draws no `<source>`, so a
 *        `<picture>`'s `srcset` names no file; any other document is handed
 *        no `source` entry and draws it as the parent did
 *
 * The window is stubbed as `./p382-shared-editor.test.ts` stubs it, with
 * `window.open` recorded. Every path and name is invented.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import ts from 'typescript';
import { describe, expect, it, vi } from 'vitest';

const stored = new Map<string, string>();
const storage = {
  getItem: (k: string): string | null => stored.get(k) ?? null,
  setItem: (k: string, v: string): void => void stored.set(k, v),
  removeItem: (k: string): void => void stored.delete(k)
};
const windowOpens: unknown[][] = [];
vi.stubGlobal(
  'window',
  Object.assign(new EventTarget(), {
    setTimeout,
    clearTimeout,
    localStorage: storage,
    open: (...args: unknown[]) => {
      windowOpens.push(args);
      return null;
    }
  })
);
vi.stubGlobal('localStorage', storage);
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  querySelector: () => null
});
vi.stubGlobal('navigator', { userAgent: 'node', platform: 'MacIntel' });

const asset = await import('../markdown/asset-url');
const { sharedLinkRequest, sharedRemoteOf } = await import('../markdown/MarkdownPreview');
const { MarkdownDocument, previewComponents } = await import('../markdown/markdown-impl');
const { renderToStaticMarkup } = await import('react-dom/server');
const React = await import('react');

const ROOT = resolve(import.meta.dirname, '../../../..');
const SHARE = 'share:0123456789abcdef';

/** The roots a share's tab can carry: three a link could spell with a `/` first, and the honest token. */
const SHARE_ROOTS = ['/x on Their Mac', '/.. on Their Mac', '/ on Their Mac', 'p1 on Their Mac'] as const;
const IMAGES = [
  '/a.png',
  'a.png',
  '../../../../Users/someone/pic.png',
  '/../../../Users/someone/pic.png',
  'https://example.invalid/a.png',
  'data:image/png;base64,AA',
  'gmux-asset://local/Users/someone/pic.png'
];
const LINKS = ['/etc/hosts', '../../../../etc/hosts', './b.md', '../src/a.txt', '/src/a.txt'];

function drawAnchor(file: string, root: string, shared: boolean, href: string): string {
  const comps = previewComponents(file, root, () => undefined, shared);
  return renderToStaticMarkup(React.createElement(comps.a as React.FC<Record<string, unknown>>, { href, node: undefined }, 'x'));
}

function drawImage(file: string, root: string, shared: boolean, src: string): string {
  const comps = previewComponents(file, root, () => undefined, shared);
  return renderToStaticMarkup(React.createElement(comps.img as React.FC<Record<string, unknown>>, { src, alt: 'pic', node: undefined }));
}

/** What a document under `root` answers, in the parent's harness's shape. */
function reading(root: string, shared: boolean): Record<string, unknown> {
  const file = `${root}/docs/README.md`;
  const images: Record<string, unknown> = {};
  for (const src of IMAGES.slice(0, 6)) images[src] = asset.resolveAssetSrc(src, file, root, shared);
  const links: Record<string, unknown> = {};
  for (const href of LINKS) links[href] = asset.resolveLinkPath(href, file, root, shared);
  const anchors: Record<string, string> = {};
  for (const [label, href] of [
    ['https', 'https://example.invalid/a'],
    ['mailto', 'mailto:someone@example.invalid'],
    ['abs', '/etc/hosts'],
    ['rel', './b.md'],
    ['http', 'HTTP://example.invalid'],
    ['file', 'file:///etc/hosts']
  ] as const) {
    anchors[label] = drawAnchor(file, root, shared, href);
  }
  return { images, links, anchors, fileLink: asset.resolveLinkPath('file:///etc/hosts', file, root, shared) };
}

/** A document on a folder (this Mac or a machine), as the parent answered it. */
function folderReading(root: string): Record<string, unknown> {
  const local = (p: string): { kind: 'local'; url: string } => ({ kind: 'local', url: `gmux-asset://local${p}` });
  return {
    images: {
      '/a.png': local(`${root}/a.png`),
      'a.png': local(`${root}/docs/a.png`),
      '../../../../Users/someone/pic.png': local('/Users/someone/pic.png'),
      '/../../../Users/someone/pic.png': local('/Users/someone/pic.png'),
      'https://example.invalid/a.png': { kind: 'remote', url: 'https://example.invalid/a.png' },
      'data:image/png;base64,AA': { kind: 'inline', url: 'data:image/png;base64,AA' }
    },
    links: {
      '/etc/hosts': `${root}/etc/hosts`,
      '../../../../etc/hosts': '/etc/hosts',
      './b.md': `${root}/docs/b.md`,
      '../src/a.txt': `${root}/src/a.txt`,
      '/src/a.txt': `${root}/src/a.txt`
    },
    anchors: {
      https: '<a href="https://example.invalid/a" title="https://example.invalid/a">x</a>',
      mailto: '<span>x</span>',
      abs: `<a href="/etc/hosts" title="${root}/etc/hosts">x</a>`,
      rel: `<a href="./b.md" title="${root}/docs/b.md">x</a>`,
      http: '<a href="HTTP://example.invalid" title="HTTP://example.invalid">x</a>',
      file: '<span>x</span>'
    },
    fileLink: null
  };
}

/** A root that names no folder, as the parent refused it. `inside` is the share's own prefix for a link. */
function refusedReading(inside: string): Record<string, unknown> {
  const none = { kind: 'unsupported' };
  return {
    images: Object.fromEntries(IMAGES.slice(0, 6).map((src) => [src, none])),
    links: {
      '/etc/hosts': null,
      '../../../../etc/hosts': null,
      './b.md': `${inside}/docs/b.md`,
      '../src/a.txt': `${inside}/src/a.txt`,
      '/src/a.txt': null
    },
    anchors: {
      https: '<span>x</span>',
      mailto: '<span>x</span>',
      abs: '<span>x</span>',
      rel: `<a href="./b.md" title="${inside}/docs/b.md">x</a>`,
      http: '<span>x</span>',
      file: '<span>x</span>'
    },
    fileLink: null
  };
}

describe('P1: a share’s tab refuses whatever its root is spelled', () => {
  it('P1a: no image of any kind loads, on every root', () => {
    for (const root of SHARE_ROOTS) {
      const file = `${root}/docs/README.md`;
      for (const src of IMAGES) {
        expect(asset.resolveAssetSrc(src, file, root, true), `${root} ${src}`).toEqual({ kind: 'unsupported' });
        expect(drawImage(file, root, true, src), `${root} ${src}`).not.toContain('gmux-asset');
      }
    }
  });

  it('P1b: a link opens only inside the share, through it, on every root', () => {
    for (const root of SHARE_ROOTS) {
      const file = `${root}/docs/README.md`;
      for (const href of ['/etc/hosts', '../../../../etc/hosts', '/src/a.txt', 'file:///etc/hosts']) {
        expect(asset.resolveLinkPath(href, file, root, true), `${root} ${href}`).toBeNull();
      }
      const inside = asset.resolveLinkPath('./b.md', file, root, true);
      expect(inside, root).toBe(`${root}/docs/b.md`);
      const share = { machineId: SHARE, machineLabel: 'Their Mac', repoPath: root };
      const req = sharedLinkRequest(inside ?? '', root, share);
      expect(req, root).toMatchObject({ repoPath: root, relPath: 'docs/b.md', remote: share });
    }
  });

  it('P1c: a scheme or a leading `/` is drawn and does nothing, on every root', () => {
    windowOpens.length = 0;
    for (const root of SHARE_ROOTS) {
      const file = `${root}/docs/README.md`;
      for (const href of ['https://example.invalid/a', 'HTTP://example.invalid', 'mailto:someone@example.invalid', 'file:///etc/hosts', '/etc/hosts']) {
        expect(drawAnchor(file, root, true, href), `${root} ${href}`).toBe('<span>x</span>');
      }
    }
    expect(windowOpens).toEqual([]);
  });
});

describe('P2: a tab that is not a share resolves as the parent did', () => {
  it('P2: a document on this Mac, and one on a machine, byte for byte', () => {
    for (const root of ['/Users/someone/p1', '/home/someone/api']) {
      expect(reading(root, false), root).toEqual(folderReading(root));
    }
  });
});

describe('P3: a root that names no folder is still refused', () => {
  it('P3: an honest token and an empty root, with the flag clear, as the parent refused them', () => {
    expect(reading('p1 on Their Mac', false)).toEqual(refusedReading('p1 on Their Mac'));
    expect(reading('', false)).toEqual(refusedReading(''));
    expect(asset.readsAsShared(false, '')).toBe(true);
    expect(asset.readsAsShared(false, 'p1 on Their Mac')).toBe(true);
    expect(asset.readsAsShared(false, '/x on Their Mac')).toBe(false);
    expect(asset.readsAsShared(true, '/Users/someone/p1')).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// P4, the wiring
// ---------------------------------------------------------------------------

function sourceOf(rel: string): ts.SourceFile {
  const path = resolve(ROOT, rel);
  return ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
}

function each(node: ts.Node, visit: (n: ts.Node) => void): void {
  visit(node);
  node.forEachChild((child) => each(child, visit));
}

function functionNamed(file: ts.SourceFile, name: string): ts.FunctionDeclaration {
  let found: ts.FunctionDeclaration | null = null;
  each(file, (n) => {
    if (ts.isFunctionDeclaration(n) && n.name?.text === name) found = n;
  });
  if (found === null) throw new Error(`${file.fileName} declares no function ${name}`);
  return found;
}

function callsIn(node: ts.Node, callee: string): ts.CallExpression[] {
  const out: ts.CallExpression[] = [];
  each(node, (n) => {
    if (ts.isCallExpression(n) && n.expression.getText() === callee) out.push(n);
  });
  return out;
}

/** The predicate's old name, spelled so this file does not name it. */
const OLD_PREDICATE = ['isShared', 'DocRoot'].join('');

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) sourceFiles(path, out);
    else if (/\.(ts|tsx|mts|cts)$/.test(name)) out.push(path);
  }
  return out;
}

describe('P4: the flag is the tab’s, and reaches every resolver', () => {
  it('P4: MarkdownPreview reads the flag from the tab and hands it, as `shared !== null`', () => {
    const file = sourceOf('src/renderer/editor/markdown/MarkdownPreview.tsx');
    const decls: string[] = [];
    each(file, (n) => {
      if (ts.isVariableDeclaration(n) && n.name.getText() === 'shared') decls.push(n.initializer?.getText() ?? '');
    });
    expect(decls).toEqual(['sharedRemoteOf(tab)']);
    const attrs: string[] = [];
    each(file, (n) => {
      if ((ts.isJsxSelfClosingElement(n) || ts.isJsxOpeningElement(n)) && n.tagName.getText() === 'impl.MarkdownDocument') {
        for (const a of n.attributes.properties) {
          if (ts.isJsxAttribute(a) && a.name.getText() === 'shared') {
            attrs.push(a.initializer !== undefined && ts.isJsxExpression(a.initializer) ? (a.initializer.expression?.getText() ?? '') : '');
          }
        }
      }
    });
    expect(attrs).toEqual(['shared !== null']);
    const reader = functionNamed(file, 'sharedRemoteOf');
    expect(callsIn(reader, 'isSharedMachineId').length).toBe(1);
    expect(file.getFullText()).not.toContain('sharedPlaceOf');
  });

  it('P4: markdown-impl hands the flag to previewComponents, both resolvers and the anchor', () => {
    const file = sourceOf('src/renderer/editor/markdown/markdown-impl.tsx');
    const doc = functionNamed(file, 'MarkdownDocument');
    const made = callsIn(doc, 'previewComponents');
    expect(made.length).toBe(1);
    expect(made[0]?.arguments.map((a) => a.getText())).toEqual(['filePath', 'rootPath', 'onOpenFile', 'shared']);
    const comps = functionNamed(file, 'previewComponents');
    expect(comps.parameters.map((p) => `${p.name.getText()}${p.questionToken ? '?' : ''}${p.initializer ? '=' : ''}`)).toEqual([
      'filePath',
      'rootPath',
      'onOpenFile',
      'shared'
    ]);
    for (const resolver of ['resolveLinkPath', 'resolveAssetSrc']) {
      const calls = callsIn(comps, resolver);
      expect(calls.length, resolver).toBe(1);
      expect(calls[0]?.arguments.length, resolver).toBe(4);
      expect(calls[0]?.arguments[3]?.getText(), resolver).toBe('shared');
    }
    const asks = callsIn(comps, 'readsAsShared').map((c) => c.arguments.map((a) => a.getText()).join(', '));
    expect(asks).toEqual(['shared, rootPath']);
  });

  it('P4: asset-url asks one predicate, the tab’s flag first, and the spelling predicate is gone', () => {
    const file = sourceOf('src/renderer/editor/markdown/asset-url.ts');
    const pred = functionNamed(file, 'readsAsShared');
    const ret = pred.body?.statements;
    expect(ret?.length).toBe(1);
    expect(ret?.[0]?.getText()).toBe("return shared || !rootPath.startsWith('/');");
    for (const resolver of ['resolveAssetSrc', 'resolveLinkPath']) {
      const fn = functionNamed(file, resolver);
      expect(fn.parameters.map((p) => `${p.name.getText()}${p.questionToken ? '?' : ''}${p.initializer ? '=' : ''}`).at(-1), resolver).toBe('shared');
      expect(callsIn(fn, 'readsAsShared').map((c) => c.arguments.map((a) => a.getText()).join(', ')), resolver).toEqual(['shared, rootPath']);
    }
    const named = sourceFiles(resolve(ROOT, 'src')).filter((p) => readFileSync(p, 'utf8').includes(OLD_PREDICATE));
    expect(named).toEqual([]);
  });

  it('P4: sharedRemoteOf, driven: a share’s remote is itself; a machine’s and none are null', () => {
    const share = { machineId: SHARE, machineLabel: 'Their Mac', repoPath: 'p1 on Their Mac' };
    expect(sharedRemoteOf({ remote: share })).toBe(share);
    expect(sharedRemoteOf({ remote: { machineId: 'studio', machineLabel: 'Studio', repoPath: '/home/someone/api' } })).toBeNull();
    expect(sharedRemoteOf({})).toBeNull();
  });

  // THE FIX ROUND (the attack's E10): a reader that also asked the root's spelling
  // (`&& !tab.remote?.repoPath.startsWith('/')`) passed every row above, because
  // they drove one honest token. A share's tab is a share's on EVERY root, its
  // own `repoPath` and `path` beside it, and the one decision reads the machine id
  // and nothing else.
  it('P4: sharedRemoteOf, driven on every root a share’s tab can carry, the tab’s own root and path beside it', () => {
    for (const root of [...SHARE_ROOTS, '/Users/someone/p1', '']) {
      const remote = { machineId: SHARE, machineLabel: 'Their Mac', repoPath: root };
      const tab = { remote, repoPath: root, path: `${root}/docs/README.md` };
      expect(sharedRemoteOf(tab), root).toBe(remote);
      const machine = { machineId: 'studio', machineLabel: 'Studio', repoPath: root };
      expect(sharedRemoteOf({ remote: machine, repoPath: root, path: `${root}/docs/README.md` } as never), root).toBeNull();
    }
  });

  it('P4: sharedRemoteOf reads the tab’s machine id alone: no root, no path, no spelling', () => {
    const reader = functionNamed(sourceOf('src/renderer/editor/markdown/MarkdownPreview.tsx'), 'sharedRemoteOf');
    const members = new Set<string>();
    const calls = new Set<string>();
    each(reader.body as ts.Node, (n) => {
      if (ts.isPropertyAccessExpression(n)) members.add(n.name.text);
      if (ts.isElementAccessExpression(n)) members.add(`[${n.argumentExpression.getText()}]`);
      if (ts.isCallExpression(n)) calls.add(n.expression.getText());
    });
    expect([...members].sort()).toEqual(['machineId', 'remote']);
    expect([...calls]).toEqual(['isSharedMachineId']);
  });

  it('P4: a share’s tab, read by the shipping sharedRemoteOf, refuses on every root', () => {
    windowOpens.length = 0;
    for (const root of SHARE_ROOTS) {
      const file = `${root}/docs/README.md`;
      const tab = { remote: { machineId: SHARE, machineLabel: 'Their Mac', repoPath: root }, repoPath: root, path: file };
      const flag = sharedRemoteOf(tab) !== null;
      for (const src of IMAGES) expect(drawImage(file, root, flag, src), `${root} ${src}`).not.toContain('gmux-asset');
      for (const href of ['https://example.invalid/a', '/etc/hosts', 'file:///etc/hosts']) {
        expect(drawAnchor(file, root, flag, href), `${root} ${href}`).toBe('<span>x</span>');
      }
    }
    expect(windowOpens).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// P5, THE FIX ROUND: a `<picture>`'s `<source srcset>` in a shared document
// ---------------------------------------------------------------------------

describe('P5: a shared document draws no `<source>`, any other draws it as before', () => {
  const SRCSET = 'gmux-asset://local/Users/someone/pic.png 1x';

  function drawSource(root: string, shared: boolean): string {
    const comps = previewComponents(`${root}/docs/README.md`, root, () => undefined, shared) as Record<string, unknown>;
    const Source = (comps.source ?? 'source') as React.ElementType;
    return renderToStaticMarkup(React.createElement('picture', null, React.createElement(Source, { srcSet: SRCSET })));
  }

  it('P5: with the tab’s flag, on every root, the `<source>` is not drawn and names no file', () => {
    for (const root of SHARE_ROOTS) {
      expect(drawSource(root, true), root).toBe('<picture></picture>');
    }
    expect(drawSource('p1 on Their Mac', false)).toBe('<picture></picture>');
  });

  it('P5: the shipping document, windowed and whole, draws a shared `<picture>` with no `<source>` and no file', () => {
    const picture = '<picture><source srcset="gmux-asset://local/Users/someone/pic.png"><img src="/Users/someone/pic.png" alt="pic"></picture>';
    const footnote = 'A note.[^1]\n\n[^1]: The note.';
    for (const tail of ['', `\n\n${footnote}`]) {
      const source = `# Doc\n\n${picture}${tail}\n`;
      for (const root of SHARE_ROOTS) {
        const html = renderToStaticMarkup(
          React.createElement(MarkdownDocument, { source, filePath: `${root}/docs/README.md`, rootPath: root, shared: true, highlighter: null, onOpenFile: () => undefined })
        );
        expect(html, `${root} ${tail === '' ? 'windowed' : 'whole'}`).toContain('<picture>');
        expect(html, root).not.toContain('<source');
        expect(html, root).not.toContain('gmux-asset');
      }
      const local = renderToStaticMarkup(
        React.createElement(MarkdownDocument, { source, filePath: '/Users/someone/p1/docs/README.md', rootPath: '/Users/someone/p1', shared: false, highlighter: null, onOpenFile: () => undefined })
      );
      expect(local, tail === '' ? 'windowed' : 'whole').toContain('<source srcSet="gmux-asset://local/Users/someone/pic.png"/>');
    }
  });

  it('P5: a tab that is not a share has no `source` entry at all, as the parent', () => {
    for (const root of ['/Users/someone/p1', '/home/someone/api']) {
      const comps = previewComponents(`${root}/docs/README.md`, root, () => undefined, false) as Record<string, unknown>;
      expect(Object.prototype.hasOwnProperty.call(comps, 'source'), root).toBe(false);
      expect(drawSource(root, false), root).toBe(`<picture><source srcSet="${SRCSET}"/></picture>`);
    }
  });
});
