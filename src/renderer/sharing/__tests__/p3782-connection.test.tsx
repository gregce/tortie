/**
 * Phase 378.2: the connection, turned on where you are (build/p3782/SPEC.md
 * §6 rows C1 to C7, D3 to D11). Every title begins with its row id.
 *
 * With the door off, Share Project… and Settings, Shared Projects draw the
 * Phone page's own steps 1 and 2 (`../../settings/phone/Connection.tsx`), its
 * confirm block and its one Allow among them, through the same calls the Phone
 * page makes. What these hold, each red if its clause is taken out:
 *
 * - C1, THE SHEET WITH THE DOOR OFF: over main's real refused draft (which
 *   names no project), the title still names it; the connection, its two steps
 *   and no third, the one sentence once, Cancel and Turn on; no Mode row, no
 *   Make link, no Open Phone, no word phone.
 * - C2, THE PAGE WITH THE DOOR OFF: the connection above the groups, its switch
 *   row labelled and unchecked, the sentence its caption, two steps; with the
 *   door on, no connection at all.
 * - C3, THE CONNECTION'S PRESSES, over a fake door bridge: at mount a read and,
 *   with focus, one return, and nothing pressed; Turn on, the switch and Try
 *   again each one switch call with the word they mean; Allow one confirm
 *   call handed the status's own lines and hash; a push confirms nothing.
 * - C4, THE SHEET FOLLOWS THE DOOR ON, over a fake sharing bridge: a push that
 *   keeps the door off asks nothing; the one that turns it on asks main for
 *   the draft once more with ONE argument, as the opening asked, and the sheet
 *   draws the door-on face; after that, and after a made link, a push changes
 *   nothing.
 * - C5, THE SAME STEPS: for every status the Phone page's untouched-markup
 *   fixture draws (but its pairings'), the connection's two steps are the
 *   Phone page's steps 1 and 2 byte for byte, step 1's What's this? alone
 *   absent, the confirm block and the approval block among them.
 * - C6, THE WORDS: no word phone of the share surfaces' own (the confirm block,
 *   main's words whose Allow records them, excepted), the sentence once per
 *   face, and §5's counts, 19 on the sheet and 26 on the page.
 * - C7, THE MAIN WINDOW'S STYLES: each Settings rule the step bodies use is
 *   restated in sharing.css under `:where(.modal.sharing-sheet)`, byte for byte
 *   settings.css's declarations, and never without the `:where()`.
 *
 * THE HARNESS. The vitest environment is node, so faces are static markup from
 * react-dom/server. For C3 and C4, `react`'s four hooks this phase's two
 * components call are kept across renders by call order, as React keeps them,
 * while a LIVE run is on, and each effect runs when its dependencies moved (the
 * p3331 harness's shape). A live run calls the component itself, so the
 * element it returns is the view it hands its props to, and a press is that
 * prop called. Outside a live run every hook is React's own.
 */

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { PocketAllowResult, PocketStatus, SharedOwnerStatus, SharedShareDraft } from '@shared/ipc';
// The statuses C5 draws are U1's own, from the one module both files read.
import { NAME, NOW, U1_STATUSES, phoneViewProps } from '../../settings/__tests__/p3782-statuses';

// ---------------------------------------------------------------------------
// The live seam: react's hooks kept by call order while a live run is on
// ---------------------------------------------------------------------------

const hoisted = vi.hoisted(() => ({
  live: null as null | {
    slots: unknown[];
    at: number;
    dirty: boolean;
    pending: { fn: () => unknown; deps: readonly unknown[] | undefined }[];
  }
}));

vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react')>();
  const slot = <T,>(make: () => T): T => {
    const h = hoisted.live;
    if (h === null) throw new Error('no live run');
    const i = h.at;
    h.at += 1;
    if (!(i in h.slots)) h.slots[i] = make();
    return h.slots[i] as T;
  };
  const sameDeps = (a: readonly unknown[] | undefined, b: readonly unknown[] | undefined): boolean =>
    a !== undefined && b !== undefined && a.length === b.length && a.every((v, i) => Object.is(v, b[i]));
  const useEffect = (fn: () => unknown, deps?: readonly unknown[]): void => {
    if (hoisted.live !== null) {
      hoisted.live.pending.push({ fn, deps });
      return;
    }
    actual.useEffect(fn as () => void, deps as unknown[] | undefined);
  };
  const useRef = (init: unknown): { current: unknown } =>
    hoisted.live !== null ? slot(() => ({ current: init })) : actual.useRef(init);
  const useCallback = <F,>(fn: F, deps: readonly unknown[]): F => {
    if (hoisted.live === null) return actual.useCallback(fn as never, deps) as F;
    const cell = slot(() => ({ fn, deps }));
    if (!sameDeps(cell.deps, deps)) {
      cell.fn = fn;
      cell.deps = deps;
    }
    return cell.fn;
  };
  const useState = (init: unknown): [unknown, (next: unknown) => void] => {
    const live = hoisted.live;
    if (live === null) return actual.useState(init) as [unknown, (next: unknown) => void];
    const cell = slot(() => {
      const c = { value: typeof init === 'function' ? (init as () => unknown)() : init, set: (_next: unknown): void => undefined };
      c.set = (next: unknown): void => {
        const value = typeof next === 'function' ? (next as (v: unknown) => unknown)(c.value) : next;
        if (Object.is(value, c.value)) return;
        c.value = value;
        live.dirty = true;
      };
      return c;
    });
    return [cell.value, cell.set];
  };
  const hooks = { useCallback, useEffect, useRef, useState };
  return { ...actual, default: { ...actual, ...hooks }, ...hooks };
});

// The Settings store behind the env picker reads window, localStorage and
// document while zustand builds its first state, so they exist before any
// module under test is imported (Phase 378's and 379's surfaces tests do so).
vi.stubGlobal('window', {
  innerWidth: 1440,
  addEventListener() {},
  removeEventListener() {},
  setTimeout,
  clearTimeout,
  gmux: {}
});
vi.stubGlobal('localStorage', {
  getItem: () => null,
  setItem() {},
  removeItem() {}
});
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  documentElement: { style: { setProperty() {} } },
  querySelector: () => null,
  addEventListener() {},
  removeEventListener() {}
});
// The sheet focuses Cancel a frame later; no frame runs here.
vi.stubGlobal('requestAnimationFrame', () => 0);

const share = await import('../ShareSheet');
const copy = await import('../sharing-copy');
const shared = await import('../../settings/SharedProjectsSection');
const phone = await import('../../settings/PhoneSection');
const connection = await import('../../settings/phone/Connection');
// The door-off sheet draws the connection through a lazy door; held now, a
// static drawing of the sheet draws it as the window does once it landed.
await share.preloadConnection();

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../../../..');
const read = (path: string): string => readFileSync(resolve(ROOT, path), 'utf8');
const noop = (): void => undefined;

// ---------------------------------------------------------------------------
// The statuses: Phase 378.2's untouched-markup fixture's, the very same module
// (`../../settings/__tests__/p3782-statuses.ts`)
// ---------------------------------------------------------------------------

/** Every status p3782-unchanged draws as a face of its own, by the same name. */
const STATUSES = U1_STATUSES;

/** The fixture's faces that are no status's: a pairing's, no bridge, a refused press. */
const NOT_A_STATUS = ['showing', 'match', 'no-bridge', 'refused-press'];

// ---------------------------------------------------------------------------
// Drawing, and reading what was drawn
// ---------------------------------------------------------------------------

type ConnectionViewProps = Parameters<typeof connection.ConnectionView>[0];

function drawConnection(over: Partial<ConnectionViewProps>): string {
  return renderToStaticMarkup(
    <connection.ConnectionView
      frame="sheet"
      status={null}
      busy={false}
      error={null}
      onSetDoor={noop}
      onTurnOn={noop}
      onConfirmDoor={noop}
      onRetryDoor={noop}
      onOpenApproval={noop}
      onSetupAction={noop}
      onCancel={noop}
      {...over}
    />
  );
}

function drawPhone(status: PocketStatus | null): string {
  return renderToStaticMarkup(<phone.PhoneView {...phoneViewProps({ status })} />);
}

/** Each `data-phone-step` element's outer markup, by step id, read by matching `<div>`s. */
function stepsOf(html: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const m of html.matchAll(/<div class="phone-step" data-phone-step="([a-z]+)"/g)) {
    const start = m.index ?? 0;
    let depth = 0;
    const tag = /<div\b|<\/div>/g;
    tag.lastIndex = start;
    for (let t = tag.exec(html); t !== null; t = tag.exec(html)) {
      depth += t[0] === '</div>' ? -1 : 1;
      if (depth === 0) {
        out.set(m[1] ?? '', html.slice(start, t.index + '</div>'.length));
        break;
      }
    }
  }
  return out;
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

/** The markup with the confirm block taken out: main's words, which its Allow records (D10). */
function withoutConfirmBlock(html: string): string {
  const at = html.indexOf(' data-phone-confirm="true"');
  if (at === -1) return html;
  const start = html.lastIndexOf('<div', at);
  let depth = 0;
  const tag = /<div\b|<\/div>/g;
  tag.lastIndex = start;
  for (let t = tag.exec(html); t !== null; t = tag.exec(html)) {
    depth += t[0] === '</div>' ? -1 : 1;
    if (depth === 0) return html.slice(0, start) + html.slice(t.index + '</div>'.length);
  }
  return html;
}

/** Every text node of the markup, attributes left out. */
function textOf(html: string): string {
  return html.replace(/<[^>]+>/g, ' ');
}

const P1 = '/Users/someone/p1';
/** Main's real refused draft with the door off (src/main/pocket/ipc.ts proposeShare's refusal branch). */
const REFUSED_DRAFT: SharedShareDraft = {
  draft: '',
  line: '',
  details: [],
  hash: '',
  name: '',
  folder: P1,
  refusal: 'Turn on the connection first.'
};
const LINE = 'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1).';
const DRAFT: SharedShareDraft = { draft: 'd-1', line: LINE, details: ['Publishes this Mac at mac.tail00000.ts.net:10000'], hash: 'h-1', name: 'p1', folder: P1, refusal: null };
const OFF: SharedOwnerStatus = { doorOn: false, reachable: null, macs: [], invites: [] };
const ON: SharedOwnerStatus = { doorOn: true, reachable: NAME, macs: [], invites: [] };

type SheetProps = Parameters<typeof share.ShareSheetView>[0];

function drawSheet(over: Partial<SheetProps>): string {
  return renderToStaticMarkup(
    <share.ShareSheetView
      name="p1"
      status={OFF}
      draft={REFUSED_DRAFT}
      made={null}
      error={null}
      busy={false}
      copied={false}
      onClose={noop}
      onMakeLink={noop}
      onCopy={noop}
      onCancelInvite={noop}
      {...over}
    />
  );
}

type PageProps = Parameters<typeof shared.SharedProjectsView>[0];

function drawPage(over: Partial<PageProps>): string {
  return renderToStaticMarkup(
    <shared.SharedProjectsView
      status={OFF}
      joins={[]}
      now={NOW}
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

// ---------------------------------------------------------------------------
// The live run: a component called with its hooks kept, its effects run
// ---------------------------------------------------------------------------

interface Live {
  /** The element the component returned on its last render. */
  element(): React.ReactElement<Record<string, unknown>>;
  /** Render again, and run effects, until nothing more moves. */
  settle(): Promise<void>;
  unmount(): void;
}

function live<P>(component: (props: P) => React.ReactNode, props: P): Live {
  const h = { slots: [] as unknown[], at: 0, dirty: false, pending: [] as { fn: () => unknown; deps: readonly unknown[] | undefined }[] };
  const ran: ({ deps: readonly unknown[] | undefined; cleanup: (() => void) | undefined } | undefined)[] = [];
  let element: React.ReactElement<Record<string, unknown>> | null = null;
  const same = (a: readonly unknown[] | undefined, b: readonly unknown[] | undefined): boolean =>
    a !== undefined && b !== undefined && a.length === b.length && a.every((v, i) => Object.is(v, b[i]));
  const render = (): void => {
    h.at = 0;
    h.pending = [];
    h.dirty = false;
    hoisted.live = h;
    try {
      element = component(props) as React.ReactElement<Record<string, unknown>>;
    } finally {
      hoisted.live = null;
    }
    h.pending.forEach((effect, i) => {
      const before = ran[i];
      if (before !== undefined && same(before.deps, effect.deps)) return;
      before?.cleanup?.();
      const cleanup = effect.fn();
      ran[i] = { deps: effect.deps, cleanup: typeof cleanup === 'function' ? (cleanup as () => void) : undefined };
    });
  };
  render();
  return {
    element: () => {
      if (element === null) throw new Error('nothing was rendered');
      return element;
    },
    settle: async () => {
      for (let round = 0; round < 50; round += 1) {
        if (h.dirty) {
          render();
          continue;
        }
        await new Promise((r) => setTimeout(r, 0));
        if (!h.dirty) return;
      }
      throw new Error('the component never settled');
    },
    unmount: () => {
      for (const r of ran) r?.cleanup?.();
    }
  };
}

/** A window and a document of plain EventTargets holding `gmux`, installed as the globals for one live run. */
function installWindow(gmux: Record<string, unknown>, focused: boolean): () => void {
  const g = globalThis as unknown as { window?: unknown; document?: unknown };
  const before = { window: g.window, document: g.document };
  g.window = Object.assign(new EventTarget(), { gmux });
  g.document = Object.assign(new EventTarget(), { visibilityState: 'visible', hasFocus: () => focused });
  return () => {
    g.window = before.window;
    g.document = before.document;
  };
}

let restore: (() => void) | null = null;
afterEach(() => {
  restore?.();
  restore = null;
});

const flush = async (): Promise<void> => {
  for (let i = 0; i < 8; i += 1) await Promise.resolve();
};

// ---------------------------------------------------------------------------
// C1: the share sheet with the door off
// ---------------------------------------------------------------------------

describe('C1: the share sheet with the door off', () => {
  const html = drawSheet({});

  it('C1: over main’s real refused draft, names the project in its title', () => {
    expect(html).toContain('<h2 class="modal-title">Share p1</h2>');
    expect(html).toContain('aria-label="Share p1"');
  });

  it('C1: draws the connection: steps 1 and 2 and no third, the sentence once, Cancel and Turn on', () => {
    expect(html).toContain('data-connection="sheet"');
    expect([...stepsOf(html).keys()]).toEqual(['tailscale', 'publish']);
    expect(html).not.toContain('data-phone-step="pair"');
    expect(html.split(copy.CONNECTION_SAME)).toHaveLength(2);
    expect(html).toMatch(/<button type="button" class="btn btn-secondary">Cancel<\/button>/);
    expect(html).toMatch(/<button type="button" class="btn btn-primary" disabled="" data-sharing-press="turn-on">Turn on<\/button>/);
  });

  it('C1: draws no Mode row, no Make link, no Open Phone and no word phone', () => {
    expect(html).not.toContain('sharing-mode');
    expect(html).not.toContain(copy.BTN_MAKE_LINK);
    expect(html).not.toContain('Open Phone');
    expect(textOf(html)).not.toMatch(/\bphone\b/i);
    // Main's refusal sentence is not drawn: the connection says what to do.
    expect(html).not.toContain(REFUSED_DRAFT.refusal ?? '');
  });

  it('C1: Turn on is enabled once main answered the door is off, and gone once it is on its way', () => {
    const off = drawConnection({ status: STATUSES['off'] ?? null });
    expect(off).toMatch(/class="btn btn-primary" data-sharing-press="turn-on">Turn on</);
    expect(drawConnection({ status: STATUSES['off'] ?? null, busy: true })).toMatch(/disabled="" data-sharing-press="turn-on"/);
    expect(drawConnection({ status: STATUSES['reading'] ?? null })).not.toContain('turn-on');
  });

  it('C1: a press main refused is one line above the steps', () => {
    const sheet = drawConnection({ status: STATUSES['off'] ?? null, error: 'Something was refused.' });
    expect(sheet.indexOf('<div class="modal-error">Something was refused.</div>')).toBeLessThan(sheet.indexOf('data-phone-step="tailscale"'));
    const page = drawConnection({ frame: 'settings', status: STATUSES['off'] ?? null, error: 'Something was refused.' });
    expect(page).toContain('<div class="set-row-error phone-error" role="alert">Something was refused.</div>');
  });
});

// ---------------------------------------------------------------------------
// C2: Settings, Shared Projects with the door off
// ---------------------------------------------------------------------------

describe('C2: Settings, Shared Projects', () => {
  it('C2: with the door off, draws the connection above the groups: the switch row, unchecked, its caption the sentence, then two steps', () => {
    const html = drawPage({
      status: { ...OFF, invites: [{ id: 'inv-1', folder: P1, name: 'p1', end: NOW + 3_600_000 }] }
    });
    const at = html.indexOf('data-connection="settings"');
    expect(at).toBeGreaterThan(-1);
    expect(at).toBeLessThan(html.indexOf('data-shared-folder="/Users/someone/p1"'));
    expect(html).toMatch(
      /<div class="set-row tall" data-connection-switch="true"><div class="set-row-text"><span class="set-row-label">Let other Macs reach this Mac<\/span><span class="set-row-caption" data-connection-note="true">Your iPhone uses the same connection\.<\/span><\/div><button type="button" role="switch" aria-checked="false" aria-label="Let other Macs reach this Mac" disabled=""/
    );
    expect([...stepsOf(html).keys()]).toEqual(['tailscale', 'publish']);
  });

  it('C2: with the door on, draws no connection at all', () => {
    const html = drawPage({ status: ON });
    expect(html).not.toContain('data-connection');
    expect(html).not.toContain(copy.CONNECTION_SAME);
  });

  it('C2: before main answered, draws no connection either, as the parent drew no card', () => {
    expect(drawPage({ status: null })).not.toContain('data-connection');
  });

  it('C2: the switch is checked while main says the door is anything but off', () => {
    const on = drawConnection({ frame: 'settings', status: STATUSES['starting'] ?? null });
    expect(on).toMatch(/role="switch" aria-checked="true" aria-label="Let other Macs reach this Mac"/);
    const off = drawConnection({ frame: 'settings', status: STATUSES['off'] ?? null });
    expect(off).toMatch(/role="switch" aria-checked="false" aria-label="Let other Macs reach this Mac" class/);
  });
});

// ---------------------------------------------------------------------------
// C3: the connection's presses, over a fake door bridge
// ---------------------------------------------------------------------------

interface FakePocket {
  status: ReturnType<typeof vi.fn>;
  recheck: ReturnType<typeof vi.fn>;
  setDoor: ReturnType<typeof vi.fn>;
  confirmDoor: ReturnType<typeof vi.fn>;
  onChanged: ReturnType<typeof vi.fn>;
  openApproval: ReturnType<typeof vi.fn>;
  setupAction: ReturnType<typeof vi.fn>;
}

function mountConnection(opts: { focused: boolean; status: PocketStatus; frame?: 'settings' | 'sheet' }): {
  api: FakePocket;
  view: Live;
  push(s: PocketStatus): void;
} {
  let pushTo: ((s: PocketStatus) => void) | null = null;
  const allowed: PocketAllowResult = { allowed: true, refusal: null, status: opts.status };
  const api: FakePocket = {
    status: vi.fn(async () => opts.status),
    recheck: vi.fn(async () => opts.status),
    setDoor: vi.fn(async () => opts.status),
    confirmDoor: vi.fn(async () => allowed),
    onChanged: vi.fn((cb: (s: PocketStatus) => void) => {
      pushTo = cb;
      return () => {
        pushTo = null;
      };
    }),
    openApproval: vi.fn(async () => true),
    setupAction: vi.fn(async () => true)
  };
  restore = installWindow({ pocket: api }, opts.focused);
  const view = live(connection.Connection, { frame: opts.frame ?? 'sheet', onCancel: noop });
  return {
    api,
    view,
    push: (s) => {
      if (pushTo === null) throw new Error('the connection never followed main’s pushes');
      pushTo(s);
    }
  };
}

/** The connection's view props, as it handed them over on its last render. */
const propsOf = (view: Live): ConnectionViewProps => view.element().props as unknown as ConnectionViewProps;

describe('C3: the connection presses through the Phone page’s own calls', () => {
  const lines = STATUSES['confirm-whole'] as PocketStatus;

  it('C3: at mount reads the status and, with focus, asks one return; it presses nothing', async () => {
    const focused = mountConnection({ focused: true, status: lines });
    await focused.view.settle();
    expect(focused.api.status).toHaveBeenCalledTimes(1);
    expect(focused.api.recheck).toHaveBeenCalledTimes(1);
    expect(focused.api.setDoor).not.toHaveBeenCalled();
    expect(focused.api.confirmDoor).not.toHaveBeenCalled();
    focused.view.unmount();
    restore?.();
    const blurred = mountConnection({ focused: false, status: lines });
    await blurred.view.settle();
    expect(blurred.api.recheck).not.toHaveBeenCalled();
    expect(blurred.api.setDoor).not.toHaveBeenCalled();
    expect(blurred.api.confirmDoor).not.toHaveBeenCalled();
    blurred.view.unmount();
  });

  it('C3: Turn on is one switch call to on, and confirms nothing', async () => {
    const m = mountConnection({ focused: false, status: STATUSES['off'] as PocketStatus });
    await m.view.settle();
    propsOf(m.view).onTurnOn();
    await flush();
    expect(m.api.setDoor.mock.calls).toEqual([[{ on: true }]]);
    expect(m.api.confirmDoor).not.toHaveBeenCalled();
    m.view.unmount();
  });

  it('C3: the switch is the switch call with its own word, on or off; Try again is on', async () => {
    const m = mountConnection({ focused: false, status: STATUSES['off'] as PocketStatus, frame: 'settings' });
    await m.view.settle();
    propsOf(m.view).onSetDoor(true);
    await flush();
    propsOf(m.view).onSetDoor(false);
    await flush();
    propsOf(m.view).onRetryDoor();
    await flush();
    expect(m.api.setDoor.mock.calls).toEqual([[{ on: true }], [{ on: false }], [{ on: true }]]);
    expect(m.api.confirmDoor).not.toHaveBeenCalled();
    m.view.unmount();
  });

  it('C3: Allow is ONE confirm call handed the status’s own lines and hash, unsliced', async () => {
    const m = mountConnection({ focused: false, status: lines });
    await m.view.settle();
    expect(propsOf(m.view).status).toBe(lines);
    propsOf(m.view).onConfirmDoor();
    await flush();
    expect(m.api.confirmDoor).toHaveBeenCalledTimes(1);
    expect(m.api.confirmDoor.mock.calls[0]?.[0]).toEqual({ linesRead: lines.confirmLines, hashRead: lines.confirmHash });
    expect(m.api.setDoor).not.toHaveBeenCalled();
    m.view.unmount();
  });

  it('C3: a status push is adopted and presses nothing', async () => {
    const m = mountConnection({ focused: false, status: STATUSES['off'] as PocketStatus });
    await m.view.settle();
    m.push(lines);
    await m.view.settle();
    expect(propsOf(m.view).status).toBe(lines);
    expect(m.api.setDoor).not.toHaveBeenCalled();
    expect(m.api.confirmDoor).not.toHaveBeenCalled();
    m.view.unmount();
  });

  it('C3: Approve in Tailscale and a setup press reach main’s own two calls, and nothing else', async () => {
    const m = mountConnection({ focused: false, status: STATUSES['approval-opens'] as PocketStatus });
    await m.view.settle();
    propsOf(m.view).onOpenApproval();
    propsOf(m.view).onSetupAction('open-tailscale');
    await flush();
    expect(m.api.openApproval).toHaveBeenCalledTimes(1);
    expect(m.api.setupAction.mock.calls).toEqual([['open-tailscale']]);
    expect(m.api.setDoor).not.toHaveBeenCalled();
    expect(m.api.confirmDoor).not.toHaveBeenCalled();
    m.view.unmount();
  });
});

// ---------------------------------------------------------------------------
// C4: the share sheet follows the door on, over a fake sharing bridge
// ---------------------------------------------------------------------------

describe('C4: the share sheet follows the door on, and asks as the parent asks', () => {
  function mountSheet(first: SharedOwnerStatus): {
    api: {
      status: ReturnType<typeof vi.fn>;
      proposeShare: ReturnType<typeof vi.fn>;
      confirmShare: ReturnType<typeof vi.fn>;
      cancelInvite: ReturnType<typeof vi.fn>;
      onChanged: ReturnType<typeof vi.fn>;
    };
    view: Live;
    push(s: SharedOwnerStatus): void;
    subscribed(): boolean;
    now: { status: SharedOwnerStatus };
  } {
    let pushTo: ((s: SharedOwnerStatus) => void) | null = null;
    const now = { status: first };
    const api = {
      status: vi.fn(async () => now.status),
      proposeShare: vi.fn(async () => (now.status.doorOn ? DRAFT : REFUSED_DRAFT)),
      confirmShare: vi.fn(async () => ({ ok: true, link: 'tortie://join?v=3&e=1', invite: 'i-1', refusal: null })),
      cancelInvite: vi.fn(async () => now.status),
      onChanged: vi.fn((cb: (s: SharedOwnerStatus) => void) => {
        pushTo = cb;
        return () => {
          pushTo = null;
        };
      })
    };
    restore = installWindow({ sharing: api }, false);
    const view = live(share.ShareSheet, { folder: P1, name: 'p1', onClose: noop });
    return {
      api,
      view,
      push: (s) => pushTo?.(s),
      subscribed: () => pushTo !== null,
      now
    };
  }

  const sheetProps = (view: Live): SheetProps => view.element().props as unknown as SheetProps;

  it('C4: a push that keeps the door off asks nothing; the one that turns it on asks the draft ONCE more with one argument, and draws the door-on face', async () => {
    const m = mountSheet(OFF);
    await m.view.settle();
    expect(m.api.proposeShare.mock.calls).toEqual([[P1]]);
    expect(sheetProps(m.view).status).toBe(OFF);
    expect(m.subscribed()).toBe(true);
    const reads = m.api.status.mock.calls.length;
    // A push with the door still off: nothing asked, nothing drawn anew.
    m.push({ ...OFF });
    await m.view.settle();
    expect(m.api.proposeShare.mock.calls).toEqual([[P1]]);
    expect(m.api.status.mock.calls.length).toBe(reads);
    expect(sheetProps(m.view).status).toBe(OFF);
    // The door on: the draft asked once more, exactly as the opening asked it.
    m.now.status = ON;
    m.push(ON);
    m.push(ON);
    await m.view.settle();
    expect(m.api.proposeShare.mock.calls).toEqual([[P1], [P1]]);
    expect(m.api.proposeShare.mock.calls[1]).toHaveLength(1);
    expect(sheetProps(m.view).status).toBe(ON);
    expect(sheetProps(m.view).draft).toBe(DRAFT);
    const html = renderToStaticMarkup(m.view.element());
    expect(html).not.toContain('data-connection');
    expect(html).toContain(`>${copy.ROW_MODE}<`);
    expect(html).toContain(LINE);
    expect(html).toContain(copy.SHARE_REACHABLE);
    expect(html).toMatch(/<button type="button" class="btn btn-primary" data-sharing-press="make-link">Make link<\/button>/);
    // And it follows nothing more.
    expect(m.subscribed()).toBe(false);
    m.view.unmount();
  });

  // The integrator's row (Phase 378.2): the opening's refused draft says the
  // door is off, so once the door is on it is never drawn, not even while main
  // composes the draft asked again. The sheet draws what a mode switch draws
  // while it waits, and the door-on face once main answers.
  it('C4: while the draft is asked again, the door-off sentence is not drawn on the door-on face', async () => {
    const m = mountSheet(OFF);
    await m.view.settle();
    expect(sheetProps(m.view).draft).toBe(REFUSED_DRAFT);
    let answer: (d: SharedShareDraft) => void = () => undefined;
    m.api.proposeShare.mockImplementationOnce(
      () =>
        new Promise<SharedShareDraft>((resolve) => {
          answer = resolve;
        })
    );
    m.now.status = ON;
    m.push(ON);
    await m.view.settle();
    expect(m.api.proposeShare.mock.calls).toEqual([[P1], [P1]]);
    expect(sheetProps(m.view).status).toBe(ON);
    expect(sheetProps(m.view).draft).toBeNull();
    const waiting = renderToStaticMarkup(m.view.element());
    expect(waiting).not.toContain('Turn on the connection first.');
    expect(waiting).not.toContain('data-sharing-refusal');
    expect(waiting).not.toContain('data-connection');
    answer(DRAFT);
    await m.view.settle();
    expect(sheetProps(m.view).draft).toBe(DRAFT);
    expect(renderToStaticMarkup(m.view.element())).toContain(LINE);
    m.view.unmount();
  });

  it('C4: a door turned on before the follow began is read once as it starts', async () => {
    const m = mountSheet(OFF);
    // The opening's read said off; the door is on by the time the follow starts.
    m.now.status = ON;
    await m.view.settle();
    expect(sheetProps(m.view).status).toBe(ON);
    expect(m.api.proposeShare.mock.calls).toEqual([[P1], [P1]]);
    m.view.unmount();
  });

  it('C4: a sheet opened with the door on follows nothing and asks as the parent asked', async () => {
    const m = mountSheet(ON);
    await m.view.settle();
    expect(m.subscribed()).toBe(false);
    expect(m.api.proposeShare.mock.calls).toEqual([[P1]]);
    expect(m.api.status).toHaveBeenCalledTimes(1);
    m.view.unmount();
  });

  it('C4: after a made link a push changes nothing', async () => {
    const m = mountSheet(OFF);
    await m.view.settle();
    m.now.status = ON;
    m.push(ON);
    await m.view.settle();
    sheetProps(m.view).onMakeLink();
    await m.view.settle();
    expect(sheetProps(m.view).made).toEqual({ link: 'tortie://join?v=3&e=1', invite: 'i-1' });
    const asked = m.api.proposeShare.mock.calls.length;
    m.push({ ...ON, invites: [{ id: 'i-1', folder: P1, name: 'p1', end: NOW }] });
    m.push(OFF);
    await m.view.settle();
    expect(m.api.proposeShare.mock.calls.length).toBe(asked);
    expect(sheetProps(m.view).status).toBe(ON);
    m.view.unmount();
  });
});

// ---------------------------------------------------------------------------
// C5: the same steps as the Phone page, byte for byte
// ---------------------------------------------------------------------------

describe('C5: the connection’s two steps are the Phone page’s steps 1 and 2', () => {
  it('C5: draws exactly the statuses of the untouched-markup fixture that are a status’s', () => {
    const fixture = JSON.parse(read('src/renderer/settings/__tests__/fixtures/p3782-unchanged.json')) as { U1: Record<string, string> };
    expect(Object.keys(STATUSES).sort()).toEqual(Object.keys(fixture.U1).filter((k) => !NOT_A_STATUS.includes(k)).sort());
  });

  for (const [name, status] of Object.entries(STATUSES)) {
    it(`C5: ${name}`, () => {
      const page = stepsOf(drawPhone(status));
      const whatsThis = /<details class="set-disclosure" data-phone-whats-this="true">[\s\S]*?<\/details>/;
      expect(page.get('tailscale')).toMatch(whatsThis);
      for (const frame of ['settings', 'sheet'] as const) {
        const drawn = stepsOf(drawConnection({ frame, status }));
        expect([...drawn.keys()], frame).toEqual(['tailscale', 'publish']);
        expect(drawn.get('tailscale'), frame).toBe(page.get('tailscale')?.replace(whatsThis, ''));
        expect(drawn.get('publish'), frame).toBe(page.get('publish'));
      }
    });
  }

  it('C5: the confirm block and the approval block are drawn by the Phone page’s own pieces', () => {
    const confirm = stepsOf(drawConnection({ status: STATUSES['confirm-whole'] ?? null })).get('publish') ?? '';
    expect(confirm).toContain('data-phone-confirm="true"');
    expect(confirm).toContain('data-phone-action="confirm-door"');
    expect(confirm).toContain('data-phone-confirm-details="true"');
    const approval = stepsOf(drawConnection({ status: STATUSES['approval-opens'] ?? null })).get('publish') ?? '';
    expect(approval).toContain('data-phone-approval="true"');
    expect(approval).toContain('data-phone-action="open-approval"');
  });

  it('C5: the steps’ composer is the Phone page’s, cut to two, with What’s this? dropped from step 1', () => {
    for (const status of Object.values(STATUSES)) {
      const all = connection.connectionFaces(status);
      expect(all.map((f) => f.id)).toEqual(['tailscale', 'publish']);
      expect(all.some((f) => f.body.some((p) => p.kind === 'disclosure' && p.which === 'whats-this'))).toBe(false);
      expect(all.some((f) => f.body.some((p) => p.kind === 'pair-card'))).toBe(false);
    }
  });
});

// ---------------------------------------------------------------------------
// C6: the words
// ---------------------------------------------------------------------------

describe('C6: the words of the share surfaces with the door off', () => {
  it('C6: no word phone of their own in any face, the confirm block excepted, and the sentence once per face', () => {
    // Every status but main's no-name refusal, whose sentence names a phone and
    // rides the shared steps (build/p3782/SPEC.md D14, stated, not fixed).
    for (const [name, status] of Object.entries(STATUSES)) {
      for (const frame of ['settings', 'sheet'] as const) {
        const html = drawConnection({ frame, status });
        expect(textOf(withoutConfirmBlock(html)), `${name} ${frame}`).not.toMatch(/\bphone\b/i);
        expect(html.split(copy.CONNECTION_SAME), `${name} ${frame}`).toHaveLength(2);
      }
    }
    for (const html of [drawSheet({}), drawPage({})]) {
      expect(textOf(html)).not.toMatch(/\bphone\b/i);
      expect(html.split(copy.CONNECTION_SAME)).toHaveLength(2);
    }
  });

  it('C6: the sheet reads 19 words with the door off and Tailscale installed, and the page 26 with nothing shared', () => {
    const off = STATUSES['off'] ?? null;
    // The connection is drawn over main's status; in a static drawing the
    // sheet's own connection has none yet, so its face is drawn over `off`.
    const sheet = `<h2 class="modal-title">${copy.shareTitle('p1')}</h2>${drawConnection({ frame: 'sheet', status: off })}`;
    expect(wordsOf(sheet)).toEqual([
      'Share', 'p1', 'Tailscale', 'on', 'this', 'Mac', 'Installed', 'Publish', 'this', 'Mac',
      'Your', 'iPhone', 'uses', 'the', 'same', 'connection.', 'Cancel', 'Turn', 'on'
    ]);
    const page = drawPage({}).replace(/<div data-connection="settings">[\s\S]*$/, '') + drawConnection({ frame: 'settings', status: off });
    expect(wordsOf(page)).toHaveLength(26);
    expect(wordsOf(page).slice(0, 6)).toEqual(['Shared', 'Projects', 'Claude', 'Code', 'sessions', 'only']);
  });

  it('C6: the words for a door that was off are gone, and the three new ones are declared once', () => {
    expect('NEEDS_DOOR' in copy).toBe(false);
    expect('BTN_OPEN_PHONE' in copy).toBe(false);
    expect(copy.CONNECTION_LABEL).toBe('Let other Macs reach this Mac');
    expect(copy.CONNECTION_SAME).toBe('Your iPhone uses the same connection.');
    expect(copy.BTN_TURN_ON).toBe('Turn on');
  });
});

// ---------------------------------------------------------------------------
// C7: the main window's styles for the step bodies
// ---------------------------------------------------------------------------

describe('C7: sharing.css restates the Settings rules the step bodies use', () => {
  const RESTATED = [
    '.set-section-caption',
    '.set-config-lines',
    '.set-config-lines li',
    '.set-config-warning',
    '.set-config-actions',
    '.set-disclosure',
    '.set-disclosure > summary',
    '.set-disclosure > summary:focus-visible',
    '.set-disclosure[open] > summary',
    '.set-disclosure > .set-section-caption',
    '.set-disclosure > .set-section-caption + .set-section-caption',
    '.set-inline-btn',
    '.set-inline-btn:hover:not(:disabled)',
    '.set-inline-btn:disabled',
    '.set-inline-btn:focus-visible'
  ];
  const SCOPE = ':where(.modal.sharing-sheet) ';
  /** Every rule of a stylesheet, comments out, as [selector, declarations squashed]. */
  const rulesOf = (css: string): [string, string][] =>
    [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => [
      (m[1] ?? '').trim().replace(/\s+/g, ' '),
      (m[2] ?? '').trim().replace(/\s+/g, ' ')
    ]);
  const settings = rulesOf(read('src/renderer/settings/settings.css'));
  const sharing = rulesOf(read('src/renderer/sharing/sharing.css'));

  for (const selector of RESTATED) {
    it(`C7: ${selector}, byte for byte under the scope`, () => {
      const own = settings.filter(([s]) => s === selector);
      const restated = sharing.filter(([s]) => s === `${SCOPE}${selector}`);
      expect(own, 'settings.css').toHaveLength(1);
      expect(restated, 'sharing.css').toHaveLength(1);
      expect(restated[0]?.[1]).toBe(own[0]?.[1]);
    });
  }

  it('C7: no rule in sharing.css names a restated class without the scope', () => {
    const named = sharing.filter(([s]) => /\.set-(?:section-caption|config-lines|config-warning|config-actions|disclosure|inline-btn)\b/.test(s));
    expect(named.length).toBe(RESTATED.length);
    for (const [s] of named) expect(s.startsWith(SCOPE), s).toBe(true);
  });
});
