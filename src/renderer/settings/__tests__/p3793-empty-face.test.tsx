/**
 * Phase 379.3: the empty Shared Projects page (build/p3793/SPEC.md §6 rows E1
 * to E10 and E13; E11 and E12 are `../../sharing/__tests__/p3793-shareable.test.ts`).
 * Every title begins with its row id.
 *
 * THE FIXTURE FIRST. `fixtures/p3793-parent.json` is the markup the UNTOUCHED
 * tree drew for spec §0.1's six cases: this file was written before any line
 * of the phase changed, run over the parent's code with
 * `P3793_WRITE_PARENT=<a path outside the repository>`, and its output copied
 * in; its five pinned cases hash to the sha256 the spec step read from the
 * parent's own module (row E0). No battery sets the variable, and a path inside
 * the repository is refused, so a run can never rewrite the truth it is held to.
 *
 * WHAT THESE HOLD, each red if its clause is taken out:
 *
 * - E1 to E7, WHEN THE FACE DRAWS (D1, D2): only once main's status was read,
 *   with no shared folder group, no join and the joins read; in its place the
 *   page is the parent's byte for byte, and with it, the page with the face
 *   taken out is.
 * - E8, THE WORDS: §5's words exactly, spelled here and not read from the copy,
 *   59 of them since Phase 380.1 (57 under Phase 380, 58 before it).
 * - PHASE 380 (build/p380/SPEC.md D17): the page's glyph line is gone and each
 *   Mac or link row reaching Claude Code alone carries the mark; E1 to E7 hold
 *   the page to the parent's fixture with exactly those moves applied (at380),
 *   and the fixture is not rewritten.
 * - E9, THE STRUCTURE (D3, D4): existing classes, one new tokens-only rule.
 * - E10, THE HOVER (D9): drawn only once a press found none.
 * - E13, THE PRESS (D6 to D10): the section over a fake bridge, in
 *   p3782-connection's live-harness shape: no read at mount, one read per
 *   press, a native menu of exactly the local projects, the pick opening the
 *   share sheet, focus turning the button back on with nothing read.
 *
 * THE HARNESS. The vitest environment is node, so faces are static markup from
 * react-dom/server. For E13, `react`'s hooks are kept across renders by call
 * order while a LIVE run is on, and each effect runs when its dependencies
 * moved; outside a live run every hook is React's own. The seam is
 * `./live-react.ts`, which p3782-connection's test shares.
 */

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { liveRun, type Live, type LiveRun } from './live-react';
import type { PopupMenuInput, SharedJoin, SharedOwnerStatus } from '@shared/ipc';
import type { Project } from '@shared/types';

// ---------------------------------------------------------------------------
// The live seam: react's hooks kept by call order while a live run is on
// ---------------------------------------------------------------------------

const hoisted = vi.hoisted(() => ({ live: null as LiveRun | null }));

vi.mock('react', async (importOriginal) =>
  (await import('./live-react')).liveReact(await importOriginal<typeof import('react')>(), hoisted)
);

// The Settings store behind the env picker reads window, localStorage and
// document while zustand builds its first state, so they exist before any
// module under test is imported (Phase 378.2's tests do the same).
vi.stubGlobal('window', {
  innerWidth: 1440,
  addEventListener() {},
  removeEventListener() {},
  setTimeout,
  clearTimeout,
  gmux: {}
});
vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  documentElement: { style: { setProperty() {} } },
  querySelector: () => null,
  addEventListener() {},
  removeEventListener() {}
});
vi.stubGlobal('requestAnimationFrame', () => 0);

const shared = await import('../SharedProjectsSection');
const copy = await import('../../sharing/sharing-copy');

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../../../..');
const FIXTURE = join(HERE, 'fixtures', 'p3793-parent.json');
const read = (path: string): string => readFileSync(resolve(ROOT, path), 'utf8');
const noop = (): void => undefined;

const ON: SharedOwnerStatus = { doorOn: true, reachable: 'mac.tail00000.ts.net', macs: [], invites: [] };
const OFF: SharedOwnerStatus = { doorOn: false, reachable: null, macs: [], invites: [] };
const NOTE_FOLDER = '/Users/someone/p1';
const NOTE = 'Studio keeps the keys it was sent.';
const JOIN: SharedJoin = { id: 'share:0123456789abcdef', name: 'p3', folder: '/Users/someone/p3', from: 'Studio', open: true, answering: true, level: 'read' };
const INVITE_END = new Date(2026, 11, 3, 17, 30).getTime();

type PageProps = Parameters<typeof shared.SharedProjectsView>[0];

function drawPage(over: Partial<PageProps>): string {
  return renderToStaticMarkup(
    <shared.SharedProjectsView
      status={ON}
      joins={[]}
      now={0}
      busy={false}
      copied={null}
      onLevel={noop}
      onRemove={noop}
      onCopyLink={noop}
      onCancelInvite={noop}
      onInvite={noop}
      onOpenJoin={noop}
      onLeave={noop}
      {...over}
    />
  );
}

/** Spec §0.1's six cases, with §0.1's exact inputs (case 6's end from LOCAL date parts). */
const CASES = {
  unread: { status: null },
  nothing: {},
  'door-off': { status: OFF },
  'note-alone': { notes: { [NOTE_FOLDER]: NOTE } },
  'join-alone': { joins: [JOIN] },
  'invite-alone': { status: { ...ON, invites: [{ id: 'i-1', folder: NOTE_FOLDER, name: 'p1', end: INVITE_END }] } }
} as const satisfies Record<string, Partial<PageProps>>;

const DRAWN: Record<string, string> = Object.fromEntries(
  Object.entries(CASES).map(([name, over]) => [name, drawPage(over as Partial<PageProps>)])
);

/** True when `path` is the repository or anything under it, read by real path. */
function insideRepository(path: string): boolean {
  const root = realpathSync(ROOT);
  const dir = existsSync(dirname(path)) ? realpathSync(dirname(path)) : resolve(dirname(path));
  return dir === root || dir.startsWith(`${root}/`);
}

const WRITE = process.env['P3793_WRITE_PARENT'] ?? '';
if (WRITE !== '') {
  if (!isAbsolute(WRITE) || insideRepository(WRITE)) {
    throw new Error(`P3793_WRITE_PARENT names ${WRITE}; the fixture is written OUTSIDE the repository and copied in by a person`);
  }
  writeFileSync(WRITE, `${JSON.stringify(DRAWN, null, 2)}\n`);
}

const FIXED: Record<string, string> | null = existsSync(FIXTURE)
  ? (JSON.parse(readFileSync(FIXTURE, 'utf8')) as Record<string, string>)
  : null;

const sha = (s: string): string => createHash('sha256').update(s).digest('hex');

/** Spec §0.1's sha256 of the parent's markup, rendered by the spec step at the parent commit. */
const PARENT_SHA: Readonly<Record<string, string>> = {
  unread: '4aea629f2e0b8eaac5ec4f57a08ddc539efee7fcabb556abd12fdc061df4bb90',
  nothing: '4aea629f2e0b8eaac5ec4f57a08ddc539efee7fcabb556abd12fdc061df4bb90',
  'door-off': '2127a9fdf29faed7941b707e11cbf3dae5489f015b1d5d3fa36f793b32142934',
  'note-alone': '5ff73afe0ed4299d17757f90747d6cb5d4a48eb8a4c1d81f8e86a5f1519cdbe7',
  'join-alone': '2d046b82bfa9e84f26147e39e5dd18d49e41b3840454fa899b3cc6dbaa3507ba'
};

// ---------------------------------------------------------------------------
// Reading what was drawn
// ---------------------------------------------------------------------------

const FACE_OPEN = '<div data-shared-empty="true">';

/** The face's outer markup, read by matching `<div>`s, or null when it is not drawn. */
function faceOf(html: string): string | null {
  const start = html.indexOf(FACE_OPEN);
  if (start === -1) return null;
  let depth = 0;
  const tag = /<div\b|<\/div>/g;
  tag.lastIndex = start;
  for (let t = tag.exec(html); t !== null; t = tag.exec(html)) {
    depth += t[0] === '</div>' ? -1 : 1;
    if (depth === 0) return html.slice(start, t.index + '</div>'.length);
  }
  throw new Error('the face never closed');
}

/** The markup with the face taken out. */
function withoutFace(html: string): string {
  const face = faceOf(html);
  return face === null ? html : html.replace(face, '');
}

/** How many faces the markup draws. */
const faces = (html: string): number => html.split(FACE_OPEN).length - 1;

/**
 * MOVED BY PHASE 380 (build/p380/SPEC.md D17): the parent's page with exactly
 * that phase's moves applied, read from the parent's own bytes and never from
 * the code under test (the fixture is not rewritten): the glyph line under the
 * title taken out, and its mark, wrapped with `Claude Code sessions only` as
 * hover and name, after the label of every Mac and link row (no case here
 * says `everyAgent`).
 */
const PARENT_GLYPH = /<p class="sharing-glyph-line set-shared-glyph">(<span class="gmux-icon sharing-glyph"[^>]*>[\s\S]*?<\/span>)<span>Claude Code sessions only<\/span><\/p>/;
function at380(parent: string | undefined): string {
  const glyph = PARENT_GLYPH.exec(parent ?? '');
  if (glyph === null) throw new Error('the parent page drew no glyph line');
  const mark = `<span class="set-shared-claude" role="img" title="Claude Code sessions only" aria-label="Claude Code sessions only">${glyph[1] ?? ''}</span>`;
  return (parent ?? '')
    .replace(glyph[0], '')
    .replace(/(data-shared-(?:device|invite)="[^"]*"><div class="set-row-text"><span class="set-row-label">[^<]*)<\/span>/g, `$1${mark}</span>`);
}

/**
 * The words a person reads in drawn markup, as Phase 378's surfaces test
 * counts them: the text of every element, less what is drawn for the eye alone
 * (`aria-hidden`) and less what a SHUT disclosure holds beyond its summary.
 */
function wordsOf(html: string): string[] {
  const text = html
    .replace(/<details\b[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>[\s\S]*?<\/details>/g, ' $1 ')
    .replace(/<(\w+)\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"');
  return text.split(/\s+/).filter((w) => w.length > 0);
}

// ---------------------------------------------------------------------------
// E0: the fixture
// ---------------------------------------------------------------------------

describe('E0: the parent fixture', () => {
  it('E0: holds the six cases, and the five pinned ones hash to spec §0.1', () => {
    expect(FIXED, 'fixtures/p3793-parent.json is missing').not.toBeNull();
    expect(Object.keys(FIXED ?? {}).sort()).toEqual(Object.keys(CASES).sort());
    for (const [name, hash] of Object.entries(PARENT_SHA)) expect(sha(FIXED?.[name] ?? ''), name).toBe(hash);
  });
});

// ---------------------------------------------------------------------------
// E1 to E7: when the face draws, and that nothing else moves
// ---------------------------------------------------------------------------

describe('E1 to E7: the face draws only with nothing shared, nothing joined and both answers in', () => {
  // MOVED BY PHASE 380 (D17): every comparison with the parent below reads the
  // parent's page through at380, its moves and nothing else.
  it('E1: status not read: the parent’s page at Phase 380, and no face', () => {
    expect(DRAWN['unread']).toBe(at380(FIXED?.['unread']));
    expect(DRAWN['unread']).not.toContain('data-shared-empty');
  });

  it('E2: door on, nothing shared or joined: one face, after the title and no glyph line; without it, the parent’s page at Phase 380', () => {
    const html = DRAWN['nothing'] ?? '';
    expect(faces(html)).toBe(1);
    expect(html.indexOf(FACE_OPEN)).toBeGreaterThan(html.indexOf(copy.SHARED_PROJECTS_TITLE));
    expect(html).not.toContain(copy.CLAUDE_ONLY);
    expect(withoutFace(html)).toBe(at380(FIXED?.['nothing']));
    expect(shared.drawsEmptyFace({ status: ON, joins: [] })).toBe(true);
  });

  it('E3: joins not yet read: no face, the parent’s page at Phase 380', () => {
    const html = drawPage({ joinsRead: false });
    expect(html).not.toContain('data-shared-empty');
    expect(html).toBe(at380(FIXED?.['nothing']));
    expect(drawPage({ joinsRead: true })).toBe(DRAWN['nothing']);
  });

  it('E4: an open invite alone: no face, the parent’s page at Phase 380, the link’s row marked', () => {
    expect(DRAWN['invite-alone']).not.toContain('data-shared-empty');
    expect(DRAWN['invite-alone']).toBe(at380(FIXED?.['invite-alone']));
    expect(DRAWN['invite-alone']).toContain('class="set-shared-claude"');
  });

  it('E5: a join alone: no face, the parent’s page at Phase 380', () => {
    expect(DRAWN['join-alone']).not.toContain('data-shared-empty');
    expect(DRAWN['join-alone']).toBe(at380(FIXED?.['join-alone']));
  });

  it('E6: a removal note alone: the face, then the note, each once; without the face, the parent’s page at Phase 380', () => {
    const html = DRAWN['note-alone'] ?? '';
    expect(faces(html)).toBe(1);
    expect(html.split(NOTE)).toHaveLength(2);
    expect(html.indexOf(FACE_OPEN)).toBeLessThan(html.indexOf(NOTE));
    expect(withoutFace(html)).toBe(at380(FIXED?.['note-alone']));
  });

  it('E7: door off, nothing shared: the connection first, then the face; without it, the parent’s page at Phase 380', () => {
    const html = DRAWN['door-off'] ?? '';
    expect(faces(html)).toBe(1);
    const connection = html.indexOf('data-connection="settings"');
    expect(connection).toBeGreaterThan(-1);
    expect(connection).toBeLessThan(html.indexOf(FACE_OPEN));
    expect(withoutFace(html)).toBe(at380(FIXED?.['door-off']));
  });
});

// ---------------------------------------------------------------------------
// E8 to E10: the words, the structure, the hover
// ---------------------------------------------------------------------------

/** §5's words, spelled here, never read from the copy. */
const SPELLED = [
  "Let another person's Mac work on one of your projects. Nothing is shared yet.",
  'Sessions',
  // MOVED BY PHASE 380 (D17): a Sessions share made now reaches every agent's sessions.
  // MOVED BY PHASE 380.1 (build/p3801/SPEC.md D13): and the folder's shell sessions.
  'They see your agent and shell sessions, and type into them if you allow.',
  'Orchestrator',
  'Their Mac clones the project and runs its own orchestrator beside yours.',
  'Share a Project…',
  'Got a link from someone? Click it on this Mac and Tortie opens it.'
];

describe('E8 to E10: the face as drawn', () => {
  const face = faceOf(DRAWN['nothing'] ?? '') ?? '';

  it('E8: reads §5’s words exactly, in order, 59 of them, and no word phone', () => {
    expect(wordsOf(face)).toEqual(SPELLED.join(' ').split(' '));
    // MOVED BY PHASE 380.1 (D13): `and shell` adds two to Phase 380's 57.
    expect(wordsOf(face)).toHaveLength(59);
    expect(Object.keys(copy.FLAVOR_LINE).sort()).toEqual(['orchestrator', 'sessions']);
    expect(wordsOf(face).join(' ')).not.toMatch(/\bphone\b/i);
    // The hover is the button's alone and drawn only after a press found none.
    expect(copy.SHARE_OPEN_FIRST).toBe('Open a project on this Mac first.');
    // The page with the door on and nothing shared: the title's 2 and the face's 59 (Phase 380:
    // the parent's 6 lost the glyph line's 4, and the face its Claude Code; Phase 380.1: the
    // face's Sessions line gained `and shell`).
    expect(wordsOf(DRAWN['nothing'] ?? '')).toHaveLength(61);
  });

  it('E9: the structure is the page’s existing classes, and the one new rule is tokens only', () => {
    expect(face).toMatch(
      new RegExp(
        '^<div data-shared-empty="true">' +
          '<p class="set-shared-line" data-shared-empty-line="lead">[^<]+</p>' +
          '<div class="set-card" data-shared-empty-modes="true">' +
          '<div class="set-row tall" data-shared-empty-mode="sessions"><div class="set-row-text"><span class="set-row-label">Sessions</span><span class="set-row-caption">[^<]+</span></div></div>' +
          '<div class="set-row tall" data-shared-empty-mode="orchestrator"><div class="set-row-text"><span class="set-row-label">Orchestrator</span><span class="set-row-caption">[^<]+</span></div></div>' +
          '</div>' +
          '<div class="set-shared-invite"><button type="button" class="btn btn-primary" data-shared-share="project">Share a Project…</button></div>' +
          '<p class="set-shared-line" data-shared-empty-line="foot">[^<]+</p>' +
          '</div>$'
      )
    );
    const css = read('src/renderer/sharing/sharing.css');
    const at = css.indexOf('.set-shared-line {');
    expect(at).toBeGreaterThan(-1);
    const rule = css.slice(at, css.indexOf('}', at));
    const decls = [...rule.matchAll(/([a-z-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], (m[2] ?? '').trim()]);
    expect(decls.map(([p]) => p)).toEqual(['margin', 'font-size', 'line-height', 'color']);
    for (const [prop, value] of decls) {
      expect(value, `${prop}: ${value}`).toMatch(/^(?:0|var\(--[a-z0-9-]+\))(?:\s+(?:0|var\(--[a-z0-9-]+\)))*$/);
    }
  });

  it('E10: the hover only once a press found none; busy turns the button off with no hover', () => {
    expect(face).not.toContain('title=');
    expect(face).not.toMatch(/data-shared-share="project"[^>]*disabled/);
    expect(face).not.toMatch(/disabled=""[^>]*data-shared-share="project"/);
    const none = faceOf(drawPage({ shareNone: true })) ?? '';
    expect(none).toContain(
      '<div class="set-shared-invite" title="Open a project on this Mac first."><button type="button" class="btn btn-primary" disabled="" title="Open a project on this Mac first." data-shared-share="project">'
    );
    const busy = faceOf(drawPage({ busy: true })) ?? '';
    expect(busy).toContain('<div class="set-shared-invite"><button type="button" class="btn btn-primary" disabled="" data-shared-share="project">');
    expect(busy).not.toContain('title=');
  });
});

// ---------------------------------------------------------------------------
// E13: the press, over a fake bridge
// ---------------------------------------------------------------------------

function live<P>(component: (props: P) => React.ReactNode, props: P): Live {
  return liveRun(hoisted, component, props);
}

/** A window of a plain EventTarget holding `gmux`, installed as the global for one live run. */
function installWindow(gmux: Record<string, unknown>): { win: EventTarget; restore: () => void } {
  const g = globalThis as unknown as { window?: unknown };
  const before = g.window;
  const win = Object.assign(new EventTarget(), { gmux, setTimeout, clearTimeout });
  g.window = win;
  return { win, restore: () => (g.window = before) };
}

let restore: (() => void) | null = null;
afterEach(() => {
  restore?.();
  restore = null;
});

const LOCAL_A: Project = { id: 'p-a', path: '/Users/someone/p1', name: 'p1' };
const LOCAL_B: Project = { id: 'p-b', path: '/Users/someone/p2', name: 'p2', machineId: 'local' };
const REMOTE: Project = { id: 'p-r', path: '/srv/p1', name: 'p1', machineId: 'studio' };
const JOINED: Project = { id: 'p-j', path: '/Users/someone/p1', name: 'p1', machineId: 'share:0123456789abcdef' };

function mount(opts: { list: () => Promise<Project[]>; menu: (input: PopupMenuInput) => Promise<string | null> }): {
  view: Live;
  win: EventTarget;
  list: ReturnType<typeof vi.fn>;
  menu: ReturnType<typeof vi.fn>;
  calls: string[];
} {
  const calls: string[] = [];
  const list = vi.fn(opts.list);
  const menu = vi.fn(opts.menu);
  const sharing = {
    status: vi.fn(async () => {
      calls.push('status');
      return ON;
    }),
    joins: vi.fn(async () => {
      calls.push('joins');
      return [];
    }),
    onChanged: vi.fn(() => noop),
    onJoins: vi.fn(() => noop)
  };
  const installed = installWindow({ sharing, projects: { list }, popupMenu: menu });
  restore = installed.restore;
  const view = live(shared.SharedProjectsSection as () => React.ReactNode, undefined as never);
  return { view, win: installed.win, list, menu, calls };
}

/** The page's view element, as the section handed it its props on its last render. */
function pageOf(view: Live): React.ReactElement<PageProps> {
  const children = (view.element().props as { children: React.ReactNode[] }).children;
  return children[0] as React.ReactElement<PageProps>;
}

/** The share sheet element the section draws over the page, if any. */
function sheetOf(view: Live): React.ReactElement<{ folder: string; name: string }> | null {
  const children = (view.element().props as { children: React.ReactNode[] }).children;
  const found = children.find(
    (c) => c !== null && typeof c === 'object' && 'props' in (c as object) && 'folder' in ((c as React.ReactElement<Record<string, unknown>>).props ?? {})
  );
  return (found as React.ReactElement<{ folder: string; name: string }> | undefined) ?? null;
}

const flush = async (): Promise<void> => {
  for (let i = 0; i < 8; i += 1) await Promise.resolve();
};

describe('E13: Share a Project… reads at the press and opens the share sheet', () => {
  it('E13: at mount the project list is never read, and the face is drawn once both answers are in', async () => {
    const m = mount({ list: async () => [LOCAL_A], menu: async () => null });
    await m.view.settle();
    expect(m.list).not.toHaveBeenCalled();
    expect(m.menu).not.toHaveBeenCalled();
    expect(m.calls.sort()).toEqual(['joins', 'status']);
    expect(pageOf(m.view).props.joinsRead).toBe(true);
    expect(pageOf(m.view).props.shareNone).toBe(false);
    expect(renderToStaticMarkup(pageOf(m.view))).toContain(FACE_OPEN);
    m.view.unmount();
  });

  it('E13: a press that finds none turns the button off with the hover; focus turns it on again, reading nothing', async () => {
    const m = mount({ list: async () => [REMOTE, JOINED], menu: async () => null });
    await m.view.settle();
    pageOf(m.view).props.onShareProject?.({ x: 10, y: 20 });
    await flush();
    await m.view.settle();
    expect(m.list).toHaveBeenCalledTimes(1);
    expect(m.menu).not.toHaveBeenCalled();
    expect(pageOf(m.view).props.shareNone).toBe(true);
    expect(renderToStaticMarkup(pageOf(m.view))).toContain('disabled="" title="Open a project on this Mac first."');
    m.win.dispatchEvent(new Event('focus'));
    await m.view.settle();
    expect(pageOf(m.view).props.shareNone).toBe(false);
    expect(m.list).toHaveBeenCalledTimes(1);
    expect(renderToStaticMarkup(pageOf(m.view))).not.toContain(copy.SHARE_OPEN_FIRST);
    m.view.unmount();
  });

  it('E13: a press with two local projects asks for a native menu of exactly those, and the pick opens the share sheet', async () => {
    const m = mount({ list: async () => [LOCAL_A, REMOTE, LOCAL_B, JOINED], menu: async () => 'p-b' });
    await m.view.settle();
    expect(sheetOf(m.view)).toBeNull();
    pageOf(m.view).props.onShareProject?.({ x: 10.4, y: 20.6 });
    await flush();
    await m.view.settle();
    expect(m.list).toHaveBeenCalledTimes(1);
    expect(m.menu).toHaveBeenCalledTimes(1);
    expect(m.menu.mock.calls[0]?.[0]).toEqual({
      x: 10,
      y: 21,
      items: [
        { id: 'p-a', label: 'p1' },
        { id: 'p-b', label: 'p2' }
      ]
    });
    const sheet = sheetOf(m.view);
    expect(sheet?.props.folder).toBe('/Users/someone/p2');
    expect(sheet?.props.name).toBe('p2');
    m.view.unmount();
  });

  it('E13: a dismissed menu opens nothing, and a second press while the first is asking calls nothing', async () => {
    let answer: (id: string | null) => void = noop;
    const m = mount({
      list: async () => [LOCAL_A],
      menu: () =>
        new Promise<string | null>((r) => {
          answer = r;
        })
    });
    await m.view.settle();
    pageOf(m.view).props.onShareProject?.({ x: 0, y: 0 });
    await flush();
    pageOf(m.view).props.onShareProject?.({ x: 0, y: 0 });
    await flush();
    expect(m.list).toHaveBeenCalledTimes(1);
    expect(m.menu).toHaveBeenCalledTimes(1);
    answer(null);
    await flush();
    await m.view.settle();
    expect(sheetOf(m.view)).toBeNull();
    // The first press answered: the next one asks again.
    pageOf(m.view).props.onShareProject?.({ x: 0, y: 0 });
    await flush();
    expect(m.list).toHaveBeenCalledTimes(2);
    m.view.unmount();
  });

  it('E13: a page that went away while the list was read asks for no menu', async () => {
    let answer: (list: Project[]) => void = noop;
    const m = mount({
      list: () =>
        new Promise<Project[]>((r) => {
          answer = r;
        }),
      menu: async () => 'p-a'
    });
    await m.view.settle();
    pageOf(m.view).props.onShareProject?.({ x: 0, y: 0 });
    await flush();
    m.view.unmount();
    answer([LOCAL_A]);
    await flush();
    expect(m.menu).not.toHaveBeenCalled();
  });
});
