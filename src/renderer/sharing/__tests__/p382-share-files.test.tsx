/**
 * Phase 382 (build/p382/SPEC.md D30, §5, §8.1, his ruling 1): the share sheet's
 * one checkbox, `Files and history`, on by default, in Sessions mode alone, each
 * value its own draft from main, and Make link pressed only over a draft whose
 * files match the box. Every row's title begins with its id.
 *
 *   SF1  the box is drawn ticked, under Mode, in Sessions mode, with its one word
 *   SF2  `proposeFor` asks main `(folder, undefined, true)` with the box ticked and
 *        exactly the parent's `(folder)` without it; an Orchestrator draft never
 *        carries it
 *   SF3  Make link is off over a draft of the box's other value, and nothing of
 *        such a draft is drawn
 *   SF4  no box in Orchestrator mode; the box is off while a press is under way
 *        and after it
 *   SF5  the sheet as mounted opens asking with the box ticked, a press of the box
 *        asks main again with the other value and draws nothing of the old draft
 *        meanwhile, and Make link over the old draft records nothing
 *   SF6  the words: `Files and history`, and the band `Read only. These files are
 *        on <From>.`
 *
 * Every path and name is invented. No Electron, no bridge but a fake one.
 */

import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { liveRun, type Live, type LiveRun } from '../../settings/__tests__/live-react';
import type { SharedOwnerStatus, SharedShareDraft } from '@shared/ipc';

const hoisted = vi.hoisted(() => ({ live: null as LiveRun | null }));

vi.mock('react', async (importOriginal) =>
  (await import('../../settings/__tests__/live-react')).liveReact(await importOriginal<typeof import('react')>(), hoisted)
);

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

const share = await import('../ShareSheet');
const copy = await import('../sharing-copy');

const noop = (): void => undefined;
const P1 = '/Users/someone/p1';
const LINE = 'Lets the first Mac that opens your link before Thu 16:02 read agent and shell sessions of p1 (/Users/someone/p1).';
const LINE_FILES =
  'Lets the first Mac that opens your link before Thu 16:02 read agent and shell sessions, files and history of p1 (/Users/someone/p1).';
const DRAFT: SharedShareDraft = { draft: 'd-1', line: LINE, details: ['Publishes this Mac at mac.tail00000.ts.net:10000'], hash: 'h-1', name: 'p1', folder: P1, refusal: null };
const DRAFT_FILES: SharedShareDraft = { ...DRAFT, draft: 'd-2', line: LINE_FILES, hash: 'h-2', files: true };
const ORCH_DRAFT: SharedShareDraft = { ...DRAFT, draft: 'd-3', hash: 'h-3', flavor: 'orchestrator', folderLine: null };
const ON: SharedOwnerStatus = { doorOn: true, reachable: 'mac.tail00000.ts.net', macs: [], invites: [] };

type SheetProps = Parameters<typeof share.ShareSheetView>[0];

function view(over: Partial<SheetProps>): string {
  return renderToStaticMarkup(
    <share.ShareSheetView
      name="p1"
      status={ON}
      draft={DRAFT_FILES}
      made={null}
      error={null}
      busy={false}
      copied={false}
      files
      onClose={noop}
      onMakeLink={noop}
      onCopy={noop}
      onCancelInvite={noop}
      {...over}
    />
  );
}

/** The checkbox as drawn, or null. */
function boxOf(html: string): string | null {
  return /<input[^>]*data-sharing-files[^>]*>/.exec(html)?.[0] ?? null;
}

describe('SF1: the box is drawn ticked, under Mode, in Sessions mode', () => {
  it('SF1: ticked by default, with its one word, after the Mode row', () => {
    const html = view({});
    const box = boxOf(html);
    expect(box).not.toBeNull();
    expect(box).toContain('type="checkbox"');
    expect(box).toContain('checked=""');
    expect(box).not.toContain('disabled=""');
    expect(html).toContain(`<span class="preset-label">${copy.FILES_AND_HISTORY}</span>`);
    expect(html.indexOf('data-sharing-files')).toBeGreaterThan(html.indexOf('data-sharing-mode="orchestrator"'));
    // Main's line is drawn as main composed it, the words its own.
    expect(html).toContain(LINE_FILES);
  });

  it('SF1: unticked draws the box unticked over the draft without files', () => {
    const html = view({ files: false, draft: DRAFT });
    expect(boxOf(html)).not.toContain('checked=""');
    expect(html).toContain(LINE);
  });

  it('SF1: a view handed no box value draws no box, the parent’s face', () => {
    expect(boxOf(view({ files: undefined, draft: DRAFT }))).toBeNull();
  });
});

describe('SF2: each value is its own ask', () => {
  it('SF2: ticked asks (folder, undefined, true); unticked exactly the parent’s (folder); Orchestrator never carries the box', async () => {
    const calls: unknown[][] = [];
    const api = {
      proposeShare: (...args: unknown[]): Promise<SharedShareDraft> => {
        calls.push(args);
        return Promise.resolve(DRAFT);
      }
    };
    await share.proposeFor(api as never, P1, 'sessions', true);
    await share.proposeFor(api as never, P1, 'sessions', false);
    await share.proposeFor(api as never, P1, 'sessions');
    await share.proposeFor(api as never, P1, 'orchestrator', true);
    expect(calls).toEqual([[P1, undefined, true], [P1], [P1], [P1, 'orchestrator']]);
  });
});

describe('SF3: Make link only over a draft of the box’s value', () => {
  it('SF3: the press rule reads the box', () => {
    expect(share.shareMayPress({ status: ON, draft: DRAFT_FILES, made: null, busy: false, files: true })).toBe(true);
    expect(share.shareMayPress({ status: ON, draft: DRAFT, made: null, busy: false, files: false })).toBe(true);
    expect(share.shareMayPress({ status: ON, draft: DRAFT, made: null, busy: false, files: true })).toBe(false);
    expect(share.shareMayPress({ status: ON, draft: DRAFT_FILES, made: null, busy: false, files: false })).toBe(false);
    // An Orchestrator draft never carries the box, so the box's value is not asked of it.
    expect(share.shareMayPress({ status: ON, draft: ORCH_DRAFT, made: null, busy: false, mode: 'orchestrator', files: true })).toBe(true);
  });

  it('SF3: nothing of a draft of the other value is drawn, and Make link is off over it', () => {
    const stale = view({ files: true, draft: DRAFT });
    expect(stale).not.toContain(LINE);
    expect(stale).toMatch(/class="btn btn-primary" disabled=""[^>]*data-sharing-press="make-link"/);
    const staleOff = view({ files: false, draft: DRAFT_FILES });
    expect(staleOff).not.toContain(LINE_FILES);
  });

  it('SF3: a refused draft is drawn whichever value asked, and Make link is not drawn over it', () => {
    const refused: SharedShareDraft = { ...DRAFT, refusal: 'That folder cannot be shared.', draft: '', line: '', hash: '' };
    const html = view({ files: true, draft: refused });
    expect(html).toContain('That folder cannot be shared.');
    expect(html).not.toContain('data-sharing-press="make-link"');
  });
});

describe('SF4: no box in Orchestrator mode; off while pressed and after', () => {
  it('SF4: Orchestrator mode draws no box', () => {
    expect(boxOf(view({ mode: 'orchestrator', draft: ORCH_DRAFT }))).toBeNull();
  });

  it('SF4: busy and made draw the box off', () => {
    expect(boxOf(view({ busy: true }))).toContain('disabled=""');
    expect(boxOf(view({ made: { link: 'tortie://join?v=3&e=1', invite: 'i-1' } }))).toContain('disabled=""');
  });
});

// ---------------------------------------------------------------------------
// SF5: the sheet as mounted, over a fake sharing bridge
// ---------------------------------------------------------------------------

function installWindow(gmux: Record<string, unknown>): () => void {
  const g = globalThis as unknown as { window?: unknown; document?: unknown };
  const before = { window: g.window, document: g.document };
  g.window = Object.assign(new EventTarget(), { gmux });
  g.document = Object.assign(new EventTarget(), { visibilityState: 'visible', hasFocus: () => true });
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

describe('SF5: the sheet as mounted asks with the box ticked, and again for each value', () => {
  function mount(): { api: Record<string, ReturnType<typeof vi.fn>>; view: Live; answer: { next: ((d: SharedShareDraft) => void) | null } } {
    const answer: { next: ((d: SharedShareDraft) => void) | null } = { next: null };
    const api = {
      status: vi.fn(async () => ON),
      proposeShare: vi.fn(async (_folder: string, _flavor?: string, files?: boolean) => (files === true ? DRAFT_FILES : DRAFT)),
      confirmShare: vi.fn(async () => ({ ok: true, link: 'tortie://join?v=3&e=1', invite: 'i-1', refusal: null })),
      cancelInvite: vi.fn(async () => ON),
      onChanged: vi.fn(() => () => undefined)
    };
    restore = installWindow({ sharing: api });
    const live = liveRun(hoisted, share.ShareSheet, { folder: P1, name: 'p1', onClose: noop });
    return { api, view: live, answer };
  }
  const props = (live: Live): SheetProps => live.element().props as unknown as SheetProps;

  it('SF5: opens ticked, asking main with the box', async () => {
    const m = mount();
    await m.view.settle();
    expect(m.api.proposeShare!.mock.calls).toEqual([[P1, undefined, true]]);
    expect(props(m.view).files).toBe(true);
    expect(props(m.view).draft).toBe(DRAFT_FILES);
    expect(renderToStaticMarkup(m.view.element())).toContain(LINE_FILES);
    m.view.unmount();
  });

  it('SF5: unticking asks the parent’s (folder), draws nothing of the old draft meanwhile, and a press over it records nothing', async () => {
    const m = mount();
    await m.view.settle();
    let resolve: (d: SharedShareDraft) => void = () => undefined;
    m.api.proposeShare!.mockImplementationOnce(
      () =>
        new Promise<SharedShareDraft>((r) => {
          resolve = r;
        })
    );
    props(m.view).onFiles?.(false);
    await m.view.settle();
    expect(m.api.proposeShare!.mock.calls).toEqual([[P1, undefined, true], [P1]]);
    expect(props(m.view).files).toBe(false);
    expect(props(m.view).draft).toBeNull();
    const waiting = renderToStaticMarkup(m.view.element());
    expect(waiting).not.toContain(LINE_FILES);
    expect(waiting).not.toContain(LINE);
    props(m.view).onMakeLink();
    await m.view.settle();
    expect(m.api.confirmShare).not.toHaveBeenCalled();
    resolve(DRAFT);
    await m.view.settle();
    expect(props(m.view).draft).toBe(DRAFT);
    props(m.view).onMakeLink();
    await m.view.settle();
    expect(m.api.confirmShare!.mock.calls).toEqual([[{ draft: 'd-1', linesRead: [...DRAFT.details, LINE], hashRead: 'h-1' }]]);
    m.view.unmount();
  });

  it('SF5: after the press the box is the invite’s and a press of it asks nothing', async () => {
    const m = mount();
    await m.view.settle();
    props(m.view).onMakeLink();
    await m.view.settle();
    expect(m.api.confirmShare!.mock.calls).toEqual([[{ draft: 'd-2', linesRead: [...DRAFT_FILES.details, LINE_FILES], hashRead: 'h-2' }]]);
    props(m.view).onFiles?.(false);
    await m.view.settle();
    expect(m.api.proposeShare!.mock.calls).toHaveLength(1);
    expect(props(m.view).files).toBe(true);
    m.view.unmount();
  });
});

describe('SF6: the words', () => {
  it('SF6: the box’s word and the band', () => {
    expect(copy.FILES_AND_HISTORY).toBe('Files and history');
    expect(copy.sharedFilesReadOnly('studio')).toBe('Read only. These files are on studio.');
  });
});
