/**
 * Phase 291.1: every decline gives the keyboard back.
 *
 * The recorded defect (build/p2911/SPEC.md §0.1, measured at the parent):
 * Escape or a click outside Go to File (⌘P) and Go to Symbol (⌘⇧O), and
 * Escape, Cancel or the scrim on any confirmation and on New Session, left
 * `document.activeElement` on `body`, and what the person typed next arrived
 * in no session. Each surface's own control held the keyboard and then left
 * the document with it.
 *
 * What is held here, and L6 and L8 are red at the parent:
 *  - the one record factory (../layer-keyboard.ts): it never records `body`
 *    or its own surface, keeps the first record while the surface is open,
 *    gives the keyboard back to the very element, else to the terminal, once,
 *    leaves a keyboard the person put elsewhere alone, arms 291's key-repeat
 *    hold only when it gives, and `forget` gives nothing;
 *  - the two palettes' stores, driven for real: a close gives back, a pick
 *    (a hit, `:412`, a symbol) gives nothing;
 *  - the keyboard ladder, driven for real over Quick Open: Escape held through
 *    the close repeats into nothing, and a fresh press goes through;
 *  - read as text, the backdrops, the confirmation and New Session ask the
 *    leaf where the spec says, and the confirmation's and New Session's records
 *    driven through their two leaf calls in order.
 *
 * The harness is p291-sheet-keyboard.test.ts's shape (node environment, no
 * jsdom): hand-built elements that model the two browser rules (a `focus()`
 * on an element that is not drawn or has left the document is refused, and a
 * focused element leaving the document drops the keyboard to `body`), the
 * ladder's listener taken out of the hook, and a store double.
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  braceBlock as block,
  stripComments as strip
} from '../../../shared/__tests__/source-scan';

// ---------------------------------------------------------------------------
// The doubles
// ---------------------------------------------------------------------------

/** An element that answers `closest`, and takes the keyboard while drawn. */
class FakeElement {
  tagName = 'DIV';
  isConnected = true;
  drawn = true;
  asked = 0;
  constructor(
    readonly name: string,
    readonly inside: readonly string[] = [],
    readonly dataset: Record<string, string> = {}
  ) {}
  closest(selector: string): FakeElement | null {
    return this.inside.includes(selector) ? this : null;
  }
  focus(): void {
    this.asked += 1;
    if (!this.isConnected || !this.drawn) return;
    doc.activeElement = this;
  }
}

const h = vi.hoisted(() => {
  const spies = {
    focusTerminal: vi.fn(),
    requestOpenFile: vi.fn(),
    noteOpened: vi.fn(),
    toggleOverview: vi.fn(() => Promise.resolve())
  };
  const editor = { tab: null as object | null };
  const listeners: Array<(e: unknown) => void> = [];
  return { spies, editor, listeners };
});

const project = { id: 'p', name: 'p', path: '/p' };

const store = {
  bootBlock: null as string | null,
  projects: [project] as Array<{ id: string; name: string; path: string }>,
  activeProjectId: 'p' as string | null,
  machineStates: {},
  confirm: null as object | null,
  createOpen: false,
  newProjectOpen: false,
  remoteProjectOpen: false,
  shortcutsOpen: false,
  attentionOpen: false,
  overview: null as object | null,
  sessionFocus: false,
  sessionSheet: null as object | null,
  renamingSessionId: null as string | null,
  activeProject: () => project,
  activeSession: () => null,
  toast: vi.fn(),
  noteTerminalInput: (): void => {}
};

const body = new FakeElement('body');
const doc = { body, activeElement: body as FakeElement | null };

vi.mock('react', async () => {
  const actual = await vi.importActual<typeof import('react')>('react');
  return {
    ...actual,
    useEffect: (effect: () => unknown) => {
      effect();
    }
  };
});
vi.mock('../../state/store', () => ({ useApp: { getState: () => store } }));
vi.mock('../../state/machines-slice', () => ({ machineLabelFor: () => 'Mac' }));
vi.mock('../../state/open-file', () => ({
  requestOpenFile: h.spies.requestOpenFile
}));
vi.mock('../../quickopen/recents', () => ({
  noteOpened: h.spies.noteOpened,
  recentKeys: () => []
}));
vi.mock('../../session-manager/open', () => ({
  openSessionManager: vi.fn(),
  closeSessionManager: vi.fn(),
  otherLayerOpen: () => false,
  sheetIsTopLayer: () => false,
  reclaimSessionSheetFocus: () => false,
  renameFocusedManageRow: vi.fn(),
  leaveSessionManagerFor: vi.fn()
}));
vi.mock('../../session-manager/escape', () => ({
  sessionSheetTookEscape: () => false
}));
vi.mock('../../state/layout', () => ({
  useLayout: { getState: () => ({ navigate: vi.fn() }) }
}));
vi.mock('../session-focus', () => ({
  focusTerminal: h.spies.focusTerminal,
  jumpToSession: vi.fn()
}));
vi.mock('../focus-flight', () => ({ toggleSessionFocus: vi.fn() }));
vi.mock('../fill-chord', () => ({ runFillChord: vi.fn() }));
vi.mock('../../overview/open-overview', () => ({
  backOrLeaveOverview: vi.fn(),
  overviewChordYields: () => false,
  toggleOverview: h.spies.toggleOverview
}));
vi.mock('../../overview/session-keys', () => ({ askRailTookEscape: () => false }));
vi.mock('../../overview/story', () => ({ storyTookEscape: () => false }));
vi.mock('../../arch/picker', () => ({ openAimPicker: vi.fn() }));
vi.mock('../../search/focus', () => ({
  focusInsideSearch: () => false,
  focusSearchInput: vi.fn(),
  selectionSeed: () => undefined
}));
vi.mock('../../search/results-focus', () => ({ focusResultsList: () => false }));
vi.mock('../../search/store', () => ({
  useSearch: { getState: () => ({ stepResult: () => false }) }
}));
vi.mock('../../settings/settings-store', () => ({
  archSurfacesOn: () => false,
  useSettingsStore: { getState: () => ({}) }
}));
vi.mock('../../state/clone', () => ({ cloneAction: () => undefined }));
vi.mock('../open-recent-on-machine', () => ({ openRecentOnMachine: vi.fn() }));
vi.mock('../../state/shell-open', () => ({ pullPendingShellOpen: vi.fn() }));
vi.mock('../../editor/store', () => ({
  useEditor: { getState: () => ({ activeTab: () => h.editor.tab }) }
}));
vi.mock('../../editor/fill', () => ({
  toggleEditorFill: vi.fn(),
  afterTheEditorFill: (then: () => void) => {
    then();
  }
}));
vi.mock('../../editor/redline-commands', () => ({ runRedlineCommand: vi.fn() }));
vi.mock('../../editor/reshape-commands', () => ({
  runReshapeCommand: () => false
}));
vi.mock('../../arch/open-map', () => ({ openArchMapForActiveProject: vi.fn() }));
vi.mock('../../diagnostics/open-report', () => ({
  openDiagnosticsReport: vi.fn()
}));
// No quick open or symbols surface in the bridge: the palettes open and say
// so, which is all these rows need of them.
vi.mock('../../bridge', () => ({
  gmuxBridge: () => ({ onMenuAction: () => () => {} })
}));

vi.stubGlobal('HTMLElement', FakeElement);
vi.stubGlobal('Element', FakeElement);
vi.stubGlobal('HTMLInputElement', class {});
vi.stubGlobal('document', doc);
vi.stubGlobal('window', {
  addEventListener: (type: string, listener: (e: unknown) => void) => {
    if (type === 'keydown') h.listeners.push(listener);
  },
  removeEventListener() {},
  setTimeout,
  clearTimeout,
  localStorage: { getItem: () => null, setItem() {} }
});

const { heldKeyRepeat } = await import('../keyboard-return');
// At the parent the leaf does not exist. The store rows below must still be
// read there, red on their own assertions, so a missing leaf answers null and
// the factory rows are red on that.
const layer = await import('../layer-keyboard').catch(() => null);
const { useQuickOpen } = await import('../../quickopen/store');
const { useSymbols } = await import('../../search/symbols-store');
const { useKeyboardMap } = await import('../keyboard');

useKeyboardMap();
const onKeyDown = h.listeners[0] as (e: unknown) => void;

function leaf(): NonNullable<typeof layer> {
  if (layer === null) throw new Error('../layer-keyboard.ts does not exist');
  return layer;
}

const terminal = new FakeElement('terminal-textarea', ['.gmux-terminal-mount']);
const file = new FakeElement('file-text', ['.ed-panel']);
const qoInput = new FakeElement('qo-input', ['.qo-panel']);
const symInput = new FakeElement('symbol-input', ['.symbol-palette']);
const confirmButton = new FakeElement('confirm-end', ['[role="alertdialog"]']);
const nameField = new FakeElement('name-field', [
  '.modal[aria-label="New session"]'
]);

/** A focused element leaving the document drops the keyboard to `body`. */
function leaves(el: FakeElement): void {
  el.isConnected = false;
  if (doc.activeElement === el) doc.activeElement = body;
}

/**
 * The keyboard is on that very element. Compared by identity and printed by
 * name, because a diff of two element doubles is not readable.
 */
function expectHolds(el: FakeElement, why?: string): void {
  expect(doc.activeElement?.name, why).toBe(el.name);
  expect(doc.activeElement === el, why ?? 'the very element').toBe(true);
}

/** A keydown as the ladder sees it, with both stops recorded. */
function keydown(key: string, repeat: boolean) {
  const e = {
    key,
    code: key === 'Escape' ? 'Escape' : `Key${key.toUpperCase()}`,
    metaKey: false,
    ctrlKey: false,
    altKey: false,
    shiftKey: false,
    repeat,
    target: doc.activeElement,
    preventDefault: vi.fn(),
    stopPropagation: vi.fn(),
    stopImmediatePropagation: vi.fn()
  };
  onKeyDown(e);
  return e;
}

beforeEach(() => {
  for (const el of [terminal, file, qoInput, symInput, confirmButton, nameField]) {
    el.isConnected = true;
    el.drawn = true;
    el.asked = 0;
  }
  // Close whatever a row left open and spend its record, with the keyboard
  // somewhere that is not unclaimed, so nothing is given.
  doc.activeElement = terminal;
  useQuickOpen.getState().close();
  useSymbols.getState().close();
  if (layer !== null) {
    for (const k of [
      layer.quickOpenKeyboard,
      layer.symbolKeyboard,
      layer.confirmKeyboard,
      layer.createKeyboard,
      layer.sheetKeyboard
    ]) {
      k.forget();
    }
  }
  // End any hold a row armed.
  heldKeyRepeat({ repeat: false });
  h.editor.tab = null;
  for (const spy of Object.values(h.spies)) spy.mockClear();
  h.spies.focusTerminal.mockImplementation(() => {
    terminal.focus();
  });
  terminal.asked = 0;
  doc.activeElement = body;
});

// ---------------------------------------------------------------------------
// The factory
// ---------------------------------------------------------------------------

describe('the layer record (Phase 291.1)', () => {
  const SURFACE = '.p2911-surface';
  const own = (): FakeElement => new FakeElement('surface-field', [SURFACE]);

  it('L1 remember skips body and the surface itself; a second remember while open keeps the first record', () => {
    const k = leaf().layerKeyboard(SURFACE);
    doc.activeElement = body;
    k.remember();
    doc.activeElement = body;
    k.giveBack();
    expect(h.spies.focusTerminal, 'nothing recorded: the terminal').toHaveBeenCalledTimes(1);

    h.spies.focusTerminal.mockClear();
    const field = own();
    doc.activeElement = field;
    k.remember();
    field.asked = 0;
    doc.activeElement = body;
    k.giveBack();
    expect(field.asked, 'the surface is never a place').toBe(0);
    expect(h.spies.focusTerminal).toHaveBeenCalledTimes(1);

    h.spies.focusTerminal.mockClear();
    doc.activeElement = file;
    k.remember();
    doc.activeElement = field;
    // Asked to open again while open, with its own field holding the keyboard.
    k.remember();
    leaves(field);
    k.giveBack();
    expect(doc.activeElement?.name, 'the first record stands').toBe(file.name);
    expect(h.spies.focusTerminal).not.toHaveBeenCalled();
  });

  it('L2 giveBack gives the keyboard to the very element recorded; a place gone or not drawn asks the fallback once', () => {
    const k = leaf().layerKeyboard(SURFACE);
    doc.activeElement = file;
    k.remember();
    doc.activeElement = body;
    k.giveBack();
    expectHolds(file);
    expect(h.spies.focusTerminal).not.toHaveBeenCalled();

    const gone = new FakeElement('gone-row');
    doc.activeElement = gone;
    k.remember();
    gone.isConnected = false;
    doc.activeElement = body;
    k.giveBack();
    expect(h.spies.focusTerminal).toHaveBeenCalledTimes(1);
    expectHolds(terminal);

    h.spies.focusTerminal.mockClear();
    const hidden = new FakeElement('hidden-row');
    doc.activeElement = hidden;
    k.remember();
    hidden.drawn = false;
    doc.activeElement = body;
    k.giveBack();
    expect(hidden.asked, 'asked, and refused').toBe(1);
    expect(h.spies.focusTerminal).toHaveBeenCalledTimes(1);
    expectHolds(terminal);
  });

  it('L3 a keyboard the person put outside the surface is left; the record is spent once paid', () => {
    const k = leaf().layerKeyboard(SURFACE);
    doc.activeElement = terminal;
    k.remember();
    const elsewhere = new FakeElement('sidebar-row');
    doc.activeElement = elsewhere;
    k.giveBack();
    expectHolds(elsewhere);
    expect(h.spies.focusTerminal).not.toHaveBeenCalled();

    doc.activeElement = file;
    k.remember();
    doc.activeElement = body;
    k.giveBack();
    expectHolds(file);
    doc.activeElement = body;
    k.giveBack();
    expectHolds(body, 'a second giveBack gives nothing');
    expect(h.spies.focusTerminal).not.toHaveBeenCalled();
  });

  it('L4 giveBack arms the hold only when it gives; forget spends the record and arms nothing', () => {
    const k = leaf().layerKeyboard(SURFACE);
    doc.activeElement = terminal;
    k.remember();
    doc.activeElement = body;
    k.giveBack();
    expect(heldKeyRepeat({ repeat: true }), 'a repeat after a give-back').toBe(true);
    expect(heldKeyRepeat({ repeat: false }), 'a fresh press').toBe(false);
    expect(heldKeyRepeat({ repeat: true }), 'the hold ended').toBe(false);

    doc.activeElement = terminal;
    k.remember();
    doc.activeElement = new FakeElement('sidebar-row');
    k.giveBack();
    expect(heldKeyRepeat({ repeat: true }), 'nothing given, nothing held').toBe(false);

    doc.activeElement = terminal;
    k.remember();
    k.forget();
    doc.activeElement = body;
    k.giveBack();
    expectHolds(body, 'forgotten: nothing is given');
    expect(h.spies.focusTerminal).not.toHaveBeenCalled();
    expect(heldKeyRepeat({ repeat: true }), 'forget arms nothing').toBe(false);
  });

  it('L5 read as text: two imports, no clock, frame or observer, the sheet delegates, five selectors', () => {
    const dir = join(dirname(fileURLToPath(import.meta.url)), '..');
    const text = strip(readFileSync(join(dir, 'layer-keyboard.ts'), 'utf8'));
    const froms = [...text.matchAll(/from '([^']+)'/g)].map((m) => m[1]);
    expect(froms.sort()).toEqual(['./keyboard-return', './session-focus']);
    for (const banned of [
      'MutationObserver',
      'setTimeout',
      'setInterval',
      'requestAnimationFrame',
      'queueMicrotask',
      'whenGone'
    ]) {
      expect(text, banned).not.toContain(banned);
    }
    const sheet = strip(readFileSync(join(dir, 'shortcuts-keyboard.ts'), 'utf8'));
    expect(sheet).toContain('sheetKeyboard.remember();');
    expect(sheet).toContain('sheetKeyboard.giveBack();');
    const selectors = [...text.matchAll(/= layerKeyboard\('([^']+)'\)/g)].map(
      (m) => m[1]
    );
    expect(selectors).toEqual([
      '.modal-shortcuts',
      '.qo-panel',
      '.symbol-palette',
      '[role="alertdialog"]',
      '.modal[aria-label="New session"]'
    ]);
  });
});

// ---------------------------------------------------------------------------
// The palettes, through their real stores
// ---------------------------------------------------------------------------

describe('Go to File and Go to Symbol give the keyboard back on a decline (Phase 291.1)', () => {
  it.each([
    ['a terminal', terminal],
    ['an open file', file]
  ])('L6 THE ROW RED AT THE PARENT: ⌘P opened from %s, then closed: that very element holds it', (_n, origin) => {
    doc.activeElement = origin;
    useQuickOpen.getState().openPalette();
    expect(useQuickOpen.getState().open).toBe(true);
    // The input's autoFocus takes it.
    doc.activeElement = qoInput;
    useQuickOpen.getState().close();
    expectHolds(origin);
    if (origin !== terminal) expect(h.spies.focusTerminal).not.toHaveBeenCalled();
  });

  it('L7 a pick gives nothing: a hit, and `:412`', () => {
    doc.activeElement = terminal;
    useQuickOpen.getState().openPalette();
    doc.activeElement = qoInput;
    terminal.asked = 0;
    useQuickOpen.setState({
      hits: [{ repoPath: '/p', relPath: 'a.ts' } as never],
      selected: 0,
      query: ''
    });
    useQuickOpen.getState().accept(false);
    expect(h.spies.requestOpenFile).toHaveBeenCalledTimes(1);
    expect(useQuickOpen.getState().open).toBe(false);
    expect(terminal.asked, 'the origin is not asked').toBe(0);
    expectHolds(qoInput);
    // The record is spent: a later close gives nothing either.
    doc.activeElement = body;
    useQuickOpen.getState().close();
    expectHolds(body);

    h.spies.requestOpenFile.mockClear();
    h.editor.tab = { repoPath: '/p', relPath: 'a.ts', path: '/p/a.ts', commit: null };
    doc.activeElement = terminal;
    useQuickOpen.getState().openPalette();
    doc.activeElement = qoInput;
    useQuickOpen.setState({ query: ':412' });
    useQuickOpen.getState().accept(false);
    expect(h.spies.requestOpenFile).toHaveBeenCalledTimes(1);
    expect(terminal.asked).toBe(0);
    doc.activeElement = body;
    useQuickOpen.getState().close();
    expectHolds(body);
    expect(h.spies.focusTerminal).not.toHaveBeenCalled();
  });

  it.each([
    ['a terminal', terminal],
    ['an open file', file]
  ])('L8 THE ROW RED AT THE PARENT: ⌘⇧O opened from %s, then closed: that very element holds it', (_n, origin) => {
    doc.activeElement = origin;
    useSymbols.getState().openPalette();
    expect(useSymbols.getState().open).toBe(true);
    doc.activeElement = symInput;
    useSymbols.getState().close();
    expectHolds(origin);
  });

  it('L8 ⌘⇧O pressed again while open keeps the first record, and a symbol picked gives nothing', () => {
    doc.activeElement = file;
    useSymbols.getState().openPalette();
    doc.activeElement = symInput;
    useSymbols.getState().openPalette('#');
    useSymbols.getState().close();
    expectHolds(file);

    doc.activeElement = terminal;
    useSymbols.getState().openPalette();
    doc.activeElement = symInput;
    terminal.asked = 0;
    useSymbols.setState({
      hits: [{ relPath: 'a.ts', line: 1, column: 1, endColumn: 2 } as never],
      selected: 0,
      repoPath: '/p'
    });
    useSymbols.getState().accept();
    expect(h.spies.requestOpenFile).toHaveBeenCalledTimes(1);
    expect(terminal.asked).toBe(0);
    doc.activeElement = body;
    useSymbols.getState().close();
    expectHolds(body, 'the record was spent by the pick');
  });

  it("L9 read as text: each backdrop's press is prevented before it closes", () => {
    const renderer = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
    for (const [rel, cls, closeCall] of [
      ['quickopen/QuickOpenPalette.tsx', 'className="qo-backdrop"', 'store.close();'],
      ['search/SymbolPalette.tsx', 'className="attention-backdrop"', 'close();']
    ] as const) {
      const text = strip(readFileSync(join(renderer, rel), 'utf8'));
      const at = text.indexOf(cls);
      expect(at, rel).toBeGreaterThan(-1);
      const handler = text.slice(at, text.indexOf('/>', at));
      const prevented = handler.indexOf('e.preventDefault();');
      expect(prevented, rel).toBeGreaterThan(-1);
      expect(prevented, rel).toBeLessThan(handler.indexOf(closeCall));
    }
  });

  it('L10 Escape held through the palette\'s close: the ladder swallows its repeats, and a fresh press goes through', () => {
    doc.activeElement = terminal;
    useQuickOpen.getState().openPalette();
    doc.activeElement = qoInput;
    const first = keydown('Escape', false);
    expect(first.preventDefault).toHaveBeenCalled();
    expect(useQuickOpen.getState().open).toBe(false);
    expectHolds(terminal);
    for (let i = 0; i < 12; i += 1) {
      const e = keydown('Escape', true);
      expect(e.preventDefault, `repeat ${String(i + 1)} is swallowed`).toHaveBeenCalled();
      expect(e.stopImmediatePropagation, `repeat ${String(i + 1)} reaches no other listener`).toHaveBeenCalled();
    }
    const fresh = keydown('a', false);
    expect(fresh.preventDefault).not.toHaveBeenCalled();
    expect(fresh.stopImmediatePropagation).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// The confirmation and New Session
// ---------------------------------------------------------------------------

const APP = join(dirname(fileURLToPath(import.meta.url)), '..');

describe('every confirmation gives the keyboard back on a decline (Phase 291.1)', () => {
  const dialog = strip(readFileSync(join(APP, 'ConfirmDialog.tsx'), 'utf8'));

  it('L11 read as text: one layout effect on a boolean, forget before every action, the scrim prevented inside its closing branch', () => {
    expect(dialog.match(/useLayoutEffect\(/g) ?? []).toHaveLength(1);
    expect(dialog).toMatch(/const showing = confirm !== null;/);
    const at = dialog.indexOf('useLayoutEffect(');
    const end = dialog.indexOf('}, [showing]);', at);
    expect(end, 'keyed on the boolean, never on the spec').toBeGreaterThan(at);
    const effect = dialog.slice(at, end);
    expect(effect).not.toContain('useEffect(');
    expect(effect).toContain('if (!showing) return;');
    expect(effect).toContain('confirmKeyboard.remember();');
    expect(effect).toMatch(/return \(\) => \{\s*confirmKeyboard\.giveBack\(\);/);
    for (const action of ['const run = (): void => {', 'const runAlt = (): void => {']) {
      const body = block(dialog, action);
      const forget = body.indexOf('confirmKeyboard.forget();');
      expect(forget, action).toBeGreaterThan(-1);
      expect(forget, action).toBeLessThan(body.indexOf('setConfirm(null);'));
    }
    const scrimAt = dialog.indexOf('className="modal-scrim"');
    const scrim = block(dialog.slice(scrimAt), 'if (e.target === e.currentTarget) {');
    expect(scrim).toContain('e.preventDefault();');
    expect(scrim.indexOf('e.preventDefault();')).toBeLessThan(
      scrim.indexOf('setConfirm(null);')
    );
    expect(dialog.slice(scrimAt, dialog.indexOf('role="alertdialog"'))).not.toMatch(
      /\{\s*e\.preventDefault\(\);\s*if \(e\.target/
    );
  });

  it('L12 the confirmation driven through its two leaf calls: the origin holds the keyboard', () => {
    const k = leaf().confirmKeyboard;
    for (const origin of [terminal, file]) {
      doc.activeElement = origin;
      k.remember();
      confirmButton.isConnected = true;
      confirmButton.focus();
      leaves(confirmButton);
      k.giveBack();
      expectHolds(origin);
    }
  });

  it('L13 a confirm press: nothing is given, the keyboard stays on body', () => {
    const k = leaf().confirmKeyboard;
    doc.activeElement = terminal;
    k.remember();
    confirmButton.focus();
    k.forget();
    leaves(confirmButton);
    terminal.asked = 0;
    k.giveBack();
    expectHolds(body);
    expect(terminal.asked).toBe(0);
    expect(h.spies.focusTerminal).not.toHaveBeenCalled();
  });
});

describe('New Session gives the keyboard back on a decline (Phase 291.1)', () => {
  const modal = strip(readFileSync(join(APP, 'CreateSessionModal.tsx'), 'utf8'));

  it("L14 read as text: the record is a child drawn first in the sheet, its one layout effect the open and the leave; Create forgets first; the scrim prevented after the copy refusal", () => {
    // The record is taken by a child component's layout effect, which React
    // runs before the sheet's own (the name field's select()), and its
    // cleanup is the sheet leaving. The sheet's own first layout effect stays
    // the selection, which p261-name-selection.test.tsx reads.
    const record = block(modal, 'function SheetKeyboardRecord(): null {');
    expect(record).not.toBe('');
    expect(record.match(/useLayoutEffect\(/g) ?? []).toHaveLength(1);
    expect(record).not.toContain('useEffect(');
    expect(record).toMatch(
      /useLayoutEffect\(\(\) => \{\s*createKeyboard\.remember\(\);\s*return \(\) => \{\s*createKeyboard\.giveBack\(\);\s*\};\s*\}, \[\]\);/
    );
    expect(modal.match(/createKeyboard\.(remember|giveBack)\(/g) ?? []).toHaveLength(2);
    const component = modal.slice(
      modal.indexOf('export function CreateSessionModal('),
      modal.indexOf('function SheetKeyboardRecord(')
    );
    const scrimOpen = component.indexOf('className="modal-scrim"');
    const sheet = component.indexOf('className="modal"', scrimOpen);
    const drawn = component.indexOf('<SheetKeyboardRecord />', scrimOpen);
    expect(drawn, 'drawn inside the scrim').toBeGreaterThan(scrimOpen);
    expect(drawn, 'and before the sheet, so its effect runs first').toBeLessThan(sheet);
    expect(component.match(/<SheetKeyboardRecord \/>/g) ?? []).toHaveLength(1);
    const ok = block(component, 'if (ok) {');
    expect(ok.indexOf('createKeyboard.forget();')).toBeGreaterThan(-1);
    expect(ok.indexOf('createKeyboard.forget();')).toBeLessThan(ok.indexOf('setOpen(false);'));
    const scrimAt = component.indexOf('className="modal-scrim"');
    const scrim = component.slice(scrimAt, component.indexOf('role="dialog"', scrimAt));
    const busy = scrim.indexOf('if (cloneBusy) return;');
    const branch = block(scrim, 'if (e.target === e.currentTarget) {');
    expect(busy).toBeGreaterThan(-1);
    expect(scrim.indexOf('if (e.target === e.currentTarget) {')).toBeGreaterThan(busy);
    expect(branch.indexOf('e.preventDefault();')).toBeGreaterThan(-1);
    expect(branch.indexOf('e.preventDefault();')).toBeLessThan(branch.indexOf('setOpen(false);'));
  });

  it.each([
    ['a terminal', terminal],
    ['an open file', file]
  ])('L15 New Session opened from %s and declined: that very element holds it', (_n, origin) => {
    const k = leaf().createKeyboard;
    doc.activeElement = origin;
    k.remember();
    nameField.focus();
    leaves(nameField);
    k.giveBack();
    expectHolds(origin);
  });

  it('L16 the wrong order (the field already holding the keyboard) records nothing, and a decline asks the terminal once', () => {
    const k = leaf().createKeyboard;
    nameField.focus();
    k.remember();
    leaves(nameField);
    nameField.asked = 0;
    k.giveBack();
    expect(nameField.asked).toBe(0);
    expect(h.spies.focusTerminal).toHaveBeenCalledTimes(1);
    expectHolds(terminal);
  });
});
