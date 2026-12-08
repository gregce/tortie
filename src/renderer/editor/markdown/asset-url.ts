/**
 * Resolving a markdown image reference to something the renderer may load.
 *
 * The renderer half of the `gmux-asset:` contract; main owns the handler
 * (src/main/assets/protocol.ts) and the URL shape is mirrored here rather
 * than imported, because renderer code cannot reach into main.
 *
 * PHASE 382 (build/p382/SPEC.md D27). A markdown file of a project another Mac
 * shared is that Mac's bytes, drawn here. Its root is the joined tab's token
 * (`<name> on <From>`), which names no folder on THIS Mac, so nothing in it
 * may resolve to one.
 *
 * PHASE 382.1 (build/p3821/SPEC.md D3, D4). Such a document is told by WHERE
 * ITS TAB CAME FROM, never by how its root is spelled: the caller hands every
 * resolver a required `shared` flag, true when the tab's machine is a share
 * (`MarkdownPreview.tsx`'s `sharedRemoteOf`), because a project's name is the
 * link's and a token can begin with `/` (a volume root is shared as `/`). A
 * root that names no folder at all still reads as shared, a second refusal
 * that only ever adds one. Both resolvers ask {@link readsAsShared} first: no
 * image loads at all (each is drawn as the preview's blocked placeholder, a
 * `data:` URI and an honest `docs/shot.png` included, because the shot would
 * be a file on this disk), and a link opens
 * only a document-relative path that stays inside the share, answered as
 * `<token>/<relative>`, which the preview opens through the share, read only.
 * A link that leaves it, or begins with `/`, is drawn and does nothing. A
 * tab that is not a share, whose root is an absolute path (this Mac, or a
 * machine's folder), resolves exactly as before.
 */

import { dirOf } from '../paths';

const ASSET_SCHEME = 'gmux-asset';
const ASSET_HOST = 'local';

/** What a resolved `src` turned out to be. */
export type ResolvedAsset =
  | { kind: 'local'; url: string }
  /** data: URI — allowed by CSP, passed through untouched. */
  | { kind: 'inline'; url: string }
  /** http(s) — blocked on purpose (a badge is a tracking pixel's twin). */
  | { kind: 'remote'; url: string }
  /** Anything else (mailto:, file:, javascript:…): render nothing. */
  | { kind: 'unsupported' };

/**
 * PHASE 382.1 (D4). Whether a document reads as a shared one: its TAB is a
 * share's (`shared`, the one decision), or its root names no folder (every
 * folder Tortie opens, on this Mac or on a machine, is an absolute path), a
 * second refusal that never takes one away.
 */
export function readsAsShared(shared: boolean, rootPath: string): boolean {
  return shared || !rootPath.startsWith('/');
}

/**
 * PHASE 382 (D27). A document-relative link inside a shared document, as
 * `<root>/<relative>`, or null when it leaves the root (a `..` past it), is
 * empty, or begins with `/`.
 */
function sharedLinkPath(clean: string, filePath: string, rootPath: string): string | null {
  if (clean.startsWith('/')) return null;
  if (filePath !== rootPath && !filePath.startsWith(`${rootPath}/`)) return null;
  const dir = dirOf(filePath).slice(rootPath.length + 1);
  const out: string[] = [];
  for (const seg of [...(dir === '' ? [] : dir.split('/')), ...clean.split('/')]) {
    if (seg === '' || seg === '.') continue;
    if (seg === '..') {
      if (out.length === 0) return null;
      out.pop();
      continue;
    }
    out.push(seg);
  }
  return out.length === 0 ? null : `${rootPath}/${out.join('/')}`;
}

/** Collapse `.`/`..` segments; the path is already absolute. */
function normalizeAbsolute(path: string): string {
  const out: string[] = [];
  for (const seg of path.split('/')) {
    if (seg === '' || seg === '.') continue;
    if (seg === '..') {
      out.pop();
      continue;
    }
    out.push(seg);
  }
  return '/' + out.join('/');
}

function assetUrl(absPath: string): string {
  const encoded = absPath
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
  return `${ASSET_SCHEME}://${ASSET_HOST}${encoded}`;
}

/**
 * Resolve one `src`/`href` from a markdown document.
 *
 * @param src      the raw attribute value
 * @param filePath absolute path of the markdown file (relative refs hang off
 *                 its directory, exactly like every markdown renderer)
 * @param rootPath absolute project root — a leading `/` in a README means the
 *                 repository root, not the filesystem root
 * @param shared   the TAB is a share's (Phase 382.1): required, never defaulted
 */
export function resolveAssetSrc(
  src: string,
  filePath: string,
  rootPath: string,
  shared: boolean
): ResolvedAsset {
  const value = src.trim();
  if (value === '') return { kind: 'unsupported' };
  // PHASE 382 (D27). A shared document loads no image, of any kind.
  if (readsAsShared(shared, rootPath)) return { kind: 'unsupported' };
  if (value.startsWith('data:')) return { kind: 'inline', url: value };
  if (/^https?:\/\//i.test(value)) return { kind: 'remote', url: value };
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return { kind: 'unsupported' };

  // Strip a query/hash a static file server would have eaten.
  const clean = value.split(/[?#]/)[0] ?? '';
  if (clean === '') return { kind: 'unsupported' };

  const abs = clean.startsWith('/')
    ? normalizeAbsolute(`${rootPath}/${clean}`)
    : normalizeAbsolute(`${dirOf(filePath)}/${clean}`);
  return { kind: 'local', url: assetUrl(abs) };
}

/**
 * Absolute filesystem path a document-relative LINK points at (used to open
 * a sibling `.md` in the editor instead of navigating). Returns null for
 * anything that is not a document-relative path. `shared` as
 * {@link resolveAssetSrc} takes it.
 */
export function resolveLinkPath(
  href: string,
  filePath: string,
  rootPath: string,
  shared: boolean
): string | null {
  const value = href.trim();
  if (value === '' || value.startsWith('#')) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return null;
  const clean = value.split(/[?#]/)[0] ?? '';
  if (clean === '') return null;
  // PHASE 382 (D27). A shared document's link stays inside the share, or is inert.
  if (readsAsShared(shared, rootPath)) return sharedLinkPath(clean, filePath, rootPath);
  return clean.startsWith('/')
    ? normalizeAbsolute(`${rootPath}/${clean}`)
    : normalizeAbsolute(`${dirOf(filePath)}/${clean}`);
}
