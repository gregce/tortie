/**
 * Phase 291: the shortcuts sheet gives the keyboard back, and Catch Me Up's
 * chord does nothing behind a sheet or a palette.
 *
 * The recorded defect (Phase 289's attack verifier, A4, and this phase's
 * parent measurement): with the ⌘/ sheet open over Catch Me Up, ⇧⌘U closed
 * the page BEHIND the sheet, and Escape then closed the sheet with the
 * keyboard falling to `body`. The parent measurement showed the second half
 * on its own too: the sheet's close dropped the keyboard by every door, page
 * or no page, because nothing gave it back.
 *
 * What is held here, and the first row is red at the parent:
 *  - ⇧⌘U and View → Catch Me Up under the shortcuts sheet, every other layer
 *    `otherLayerOpen()` names, New Session and the two palettes do nothing,
 *    and the chord is prevented so neither menu row carrying it fires;
 *  - with no layer they still toggle the page, which they must to close it;
 *  - a recorded per-agent ⇧⌘U under the sheet starts nothing behind it;
 *  - the sheet records where the keyboard was when it opened (never `body`,
 *    never the sheet itself) and gives it back there on close, else to the
 *    terminal; a keyboard the person put elsewhere is left alone; the record
 *    is spent once paid;
 *  - read as text, the sheet asks the leaf from one layout effect, and its
 *    scrim press is prevented before it closes.
 *
 * The keyboard ladder and `runMenuAction` are the shipping files, driven
 * over the harness shape of p293-doors.test.ts (node environment, the
 * listener taken out of the hook, a store double whose verbs really write).
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// ---------------------------------------------------------------------------
// The doubles
// ---------------------------------------------------------------------------

/** An element that answers `closest`, and takes the keyboard while drawn. */
class FakeElement {
  tagName = 'DIV';
  isConnected = true;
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
    if (!this.isConnected) return;
    doc.activeElement = this;
  }
}

const h = vi.hoisted(() => {
  const spies = {
    toast: vi.fn(),
    openSessionManager: vi.fn(),
    closeSessionManager: vi.fn(),
    reclaimSessionSheetFocus: vi.fn(() => false),
    renameFocusedManageRow: vi.fn(),
    sessionSheetTookEscape: vi.fn(() => false),
    runFillChord: vi.fn(() => Promise.resolve()),
    toggleSessionFocus: vi.fn(() => Promise.resolve()),
    toggleOverview: vi.fn(() => Promise.resolve()),
    backOrLeaveOverview: vi.fn(() => Promise.resolve()),
    overviewChordYields: vi.fn(() => false),
    openAimPicker: vi.fn(() => Promise.resolve()),
    focusTerminal: vi.fn(),
    jumpToSession: vi.fn(),
    leaveSessionManagerFor: vi.fn()
  };
  const palettes = { quickOpen: false, symbols: false };
  const listeners: Array<(e: unknown) => void> = [];
  return { spies, palettes, listeners };
});

function restingFields() {
  return {
    bootBlock: null as string | null,
    projects: [] as Array<{ id: string }>,
    activeProjectId: null as string | null,
    confirm: null as { kind: string; id: string } | null,
    createOpen: false,
    newProjectOpen: false,
    remoteProjectOpen: false,
    shortcutsOpen: false,
    attentionOpen: false,
    overview: null as { kind: string } | null,
    sessionFocus: false,
    sessionSheet: null as { tab: 'managed' | 'past' } | null,
    renamingSessionId: null as string | null
  };
}

const store = {
  ...restingFields(),
  activeSession: () => null,
  setShortcutsOpen(on: boolean): void {
    store.shortcutsOpen = on;
  },
  toast: h.spies.toast,
  // A letter typed into a terminal tells the status reader; nothing here reads it.
  noteTerminalInput: (): void => {}
};

const body = new FakeElement('body');
const doc = { body, activeElement: body as FakeElement | null };

function otherLayerOpen(): boolean {
  return (
    store.confirm !== null ||
    store.newProjectOpen ||
    store.remoteProjectOpen ||
    store.shortcutsOpen ||
    store.attentionOpen ||
    h.palettes.quickOpen ||
    h.palettes.symbols
  );
}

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
vi.mock('../../session-manager/open', () => ({
  openSessionManager: h.spies.openSessionManager,
  closeSessionManager: h.spies.closeSessionManager,
  otherLayerOpen: () => otherLayerOpen(),
  sheetIsTopLayer: () => store.sessionSheet !== null && !otherLayerOpen(),
  reclaimSessionSheetFocus: h.spies.reclaimSessionSheetFocus,
  renameFocusedManageRow: h.spies.renameFocusedManageRow,
  leaveSessionManagerFor: h.spies.leaveSessionManagerFor
}));
vi.mock('../../session-manager/escape', () => ({
  sessionSheetTookEscape: h.spies.sessionSheetTookEscape
}));
vi.mock('../../state/layout', () => ({
  useLayout: { getState: () => ({ navigate: vi.fn() }) }
}));
vi.mock('../session-focus', () => ({
  focusTerminal: h.spies.focusTerminal,
  jumpToSession: h.spies.jumpToSession
}));
vi.mock('../focus-flight', () => ({
  toggleSessionFocus: h.spies.toggleSessionFocus
}));
vi.mock('../fill-chord', () => ({ runFillChord: h.spies.runFillChord }));
vi.mock('../../overview/open-overview', () => ({
  backOrLeaveOverview: h.spies.backOrLeaveOverview,
  overviewChordYields: h.spies.overviewChordYields,
  toggleOverview: h.spies.toggleOverview
}));
vi.mock('../../overview/session-keys', () => ({ askRailTookEscape: () => false }));
vi.mock('../../overview/story', () => ({ storyTookEscape: () => false }));
vi.mock('../../quickopen/store', () => ({
  useQuickOpen: {
    getState: () => ({ open: h.palettes.quickOpen, close: vi.fn() })
  }
}));
vi.mock('../../search/symbols-store', () => ({
  useSymbols: {
    getState: () => ({ open: h.palettes.symbols, close: vi.fn() })
  }
}));
vi.mock('../../arch/picker', () => ({ openAimPicker: h.spies.openAimPicker }));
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
vi.mock('../../editor/store', () => ({ useEditor: { getState: () => ({}) } }));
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
  removeEventListener() {}
});

const { useKeyboardMap } = await import('../keyboard');
const { runMenuAction } = await import('../menu-actions');
// At the parent the leaf does not exist. The D3 rows above it must still be
// read there, red on their own assertions, so a missing leaf answers with two
// verbs that do nothing, and the D4 rows are red on theirs.
const sheet = await import('../shortcuts-keyboard').catch(() => ({
  rememberKeyboardForTheSheet: (): void => {},
  giveKeyboardBackFromTheSheet: (): void => {}
}));

useKeyboardMap();
const onKeyDown = h.listeners[0] as (e: unknown) => void;

function pressCatchMeUp(): { preventDefault: ReturnType<typeof vi.fn> } {
  const e = {
    key: 'u',
    code: 'KeyU',
    metaKey: true,
    ctrlKey: false,
    altKey: false,
    shiftKey: true,
    repeat: false,
    target: doc.activeElement,
    preventDefault: vi.fn(),
    stopPropagation: vi.fn()
  };
  onKeyDown(e);
  return e;
}

type MenuAction = Parameters<typeof runMenuAction>[0];
const menu = (action: string): void => runMenuAction(action as MenuAction);

const terminal = new FakeElement('terminal-textarea', ['.gmux-terminal-mount']);
const page = new FakeElement('overview-layer', ['.overview-layer']);
const sheetInput = new FakeElement('sheet-input', ['.modal-shortcuts']);

beforeEach(() => {
  Object.assign(store, restingFields());
  h.palettes.quickOpen = false;
  h.palettes.symbols = false;
  doc.activeElement = body;
  terminal.isConnected = true;
  for (const spy of Object.values(h.spies)) spy.mockClear();
  h.spies.overviewChordYields.mockReturnValue(false);
  h.spies.focusTerminal.mockImplementation(() => {
    terminal.focus();
  });
  // Spend any record a row left behind.
  sheet.giveKeyboardBackFromTheSheet();
  h.spies.focusTerminal.mockClear();
  doc.activeElement = body;
});

// ---------------------------------------------------------------------------
// D3: ⇧⌘U and the row under a layer
// ---------------------------------------------------------------------------

describe('Catch Me Up under a sheet or a palette (Phase 291)', () => {
  it('R15 ⇧⌘U with the page and the shortcuts sheet open is prevented and closes nothing', () => {
    store.overview = { kind: 'project' };
    store.shortcutsOpen = true;
    doc.activeElement = sheetInput;
    const e = pressCatchMeUp();
    expect(e.preventDefault).toHaveBeenCalled();
    expect(h.spies.toggleOverview).not.toHaveBeenCalled();
    expect(store.overview).not.toBeNull();
  });

  it('R16 View → Catch Me Up in the same state does nothing', () => {
    store.overview = { kind: 'project' };
    store.shortcutsOpen = true;
    menu('show-overview');
    expect(h.spies.toggleOverview).not.toHaveBeenCalled();
  });

  const LAYERS: Array<[string, () => void]> = [
    ['a confirm', () => (store.confirm = { kind: 'end', id: 's1' })],
    ['New Project', () => (store.newProjectOpen = true)],
    ['the remote sheet', () => (store.remoteProjectOpen = true)],
    ['the attention list', () => (store.attentionOpen = true)],
    ['New Session', () => (store.createOpen = true)],
    ['Quick Open', () => (h.palettes.quickOpen = true)],
    ['Go to Symbol', () => (h.palettes.symbols = true)]
  ];

  it.each(LAYERS)('R17 under %s, the chord and the row do nothing', (_name, open) => {
    open();
    const e = pressCatchMeUp();
    expect(e.preventDefault).toHaveBeenCalled();
    menu('show-overview');
    expect(h.spies.toggleOverview).not.toHaveBeenCalled();
  });

  it('R17 with no layer the chord and the row still toggle the page, to close it', () => {
    store.overview = { kind: 'project' };
    pressCatchMeUp();
    menu('show-overview');
    expect(h.spies.toggleOverview).toHaveBeenCalledTimes(2);
  });

  it('R18 a recorded per-agent ⇧⌘U under the sheet is prevented before the yield', () => {
    h.spies.overviewChordYields.mockReturnValue(true);
    store.shortcutsOpen = true;
    const e = pressCatchMeUp();
    expect(e.preventDefault).toHaveBeenCalled();
    expect(h.spies.overviewChordYields).not.toHaveBeenCalled();
    expect(h.spies.toggleOverview).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// D4: the sheet's own record
// ---------------------------------------------------------------------------

describe("the shortcuts sheet's keyboard (Phase 291)", () => {
  it('R19 the record skips body and anything inside the sheet', () => {
    doc.activeElement = body;
    sheet.rememberKeyboardForTheSheet();
    doc.activeElement = body;
    sheet.giveKeyboardBackFromTheSheet();
    expect(h.spies.focusTerminal, 'nothing recorded: the terminal').toHaveBeenCalledTimes(1);

    h.spies.focusTerminal.mockClear();
    doc.activeElement = sheetInput;
    sheet.rememberKeyboardForTheSheet();
    sheetInput.asked = 0;
    sheet.giveKeyboardBackFromTheSheet();
    expect(sheetInput.asked, 'the sheet is never a place').toBe(0);
    expect(h.spies.focusTerminal).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['a terminal', terminal],
    ['an open file', new FakeElement('file-text', ['.ed-panel'])],
    ['the Catch Me Up page', page]
  ])('R20 its close gives the keyboard back to %s', (_name, origin) => {
    doc.activeElement = origin;
    sheet.rememberKeyboardForTheSheet();
    // The field takes it, then the close takes the sheet out of the document.
    doc.activeElement = sheetInput;
    doc.activeElement = body;
    sheet.giveKeyboardBackFromTheSheet();
    expect(doc.activeElement?.name).toBe(origin.name);
    if (origin !== terminal) expect(h.spies.focusTerminal).not.toHaveBeenCalled();
  });

  it('R21 a place that left the document sends the keyboard to the terminal once', () => {
    const gone = new FakeElement('gone-row');
    doc.activeElement = gone;
    sheet.rememberKeyboardForTheSheet();
    gone.isConnected = false;
    doc.activeElement = body;
    sheet.giveKeyboardBackFromTheSheet();
    expect(h.spies.focusTerminal).toHaveBeenCalledTimes(1);
    expect(doc.activeElement?.name).toBe(terminal.name);
  });

  it('R22 a keyboard outside the sheet and off body is left where it is', () => {
    doc.activeElement = terminal;
    sheet.rememberKeyboardForTheSheet();
    const elsewhere = new FakeElement('sidebar-row');
    doc.activeElement = elsewhere;
    sheet.giveKeyboardBackFromTheSheet();
    expect(doc.activeElement?.name).toBe(elsewhere.name);
    expect(h.spies.focusTerminal).not.toHaveBeenCalled();
  });

  it('R23 the record is spent once paid', () => {
    doc.activeElement = page;
    sheet.rememberKeyboardForTheSheet();
    doc.activeElement = body;
    sheet.giveKeyboardBackFromTheSheet();
    expect(doc.activeElement?.name).toBe('overview-layer');
    doc.activeElement = body;
    sheet.giveKeyboardBackFromTheSheet();
    expect(doc.activeElement?.name, 'a second close gives nothing').toBe('body');
    expect(h.spies.focusTerminal).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// The fix round: a key held through the sheet's close
// ---------------------------------------------------------------------------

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

describe("a key held through the sheet's close (Phase 291, the fix round)", () => {
  it('R25 THE ROW RED AT THE PARENT: Escape held on the sheet: its repeats reach nothing past the close, and a fresh press goes through', () => {
    doc.activeElement = terminal;
    sheet.rememberKeyboardForTheSheet();
    doc.activeElement = sheetInput;
    // The first press closes the sheet; its close gives the keyboard back.
    doc.activeElement = body;
    sheet.giveKeyboardBackFromTheSheet();
    expect(doc.activeElement?.name).toBe(terminal.name);
    for (let i = 0; i < 12; i += 1) {
      const e = keydown('Escape', true);
      expect(e.preventDefault, `repeat ${String(i + 1)} is swallowed`).toHaveBeenCalled();
      expect(e.stopImmediatePropagation, `repeat ${String(i + 1)} reaches no other listener and not the session`).toHaveBeenCalled();
    }
    const fresh = keydown('a', false);
    expect(fresh.preventDefault, 'a fresh press is the person typing').not.toHaveBeenCalled();
    expect(fresh.stopImmediatePropagation).not.toHaveBeenCalled();
    const later = keydown('a', true);
    expect(later.stopImmediatePropagation, 'the hold ended at the fresh press').not.toHaveBeenCalled();
  });

  it('R25b a close that left the keyboard where the person put it holds no key', () => {
    keydown('a', false);
    doc.activeElement = terminal;
    sheet.rememberKeyboardForTheSheet();
    const elsewhere = new FakeElement('sidebar-row');
    doc.activeElement = elsewhere;
    sheet.giveKeyboardBackFromTheSheet();
    const e = keydown('Escape', true);
    expect(e.stopImmediatePropagation).not.toHaveBeenCalled();
  });

  it('R25c with no sheet closed, a held key repeats as it always did', () => {
    doc.activeElement = terminal;
    keydown('a', false);
    const e = keydown('a', true);
    expect(e.preventDefault).not.toHaveBeenCalled();
    expect(e.stopImmediatePropagation).not.toHaveBeenCalled();
  });
});

describe('the sheet asks the leaf, read as text (Phase 291)', () => {
  const dir = join(dirname(fileURLToPath(import.meta.url)), '..');
  const strip = (text: string): string =>
    text
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .replace(/(^|[^:])\/\/[^\n]*/g, '$1');
  const overlay = strip(readFileSync(join(dir, 'ShortcutsOverlay.tsx'), 'utf8'));

  it('R24 one layout effect names both leaf calls', () => {
    const effects = overlay.match(/useLayoutEffect\(/g) ?? [];
    expect(effects).toHaveLength(1);
    const at = overlay.indexOf('useLayoutEffect(');
    const effect = overlay.slice(at, overlay.indexOf('}, [open]);', at));
    expect(effect).toContain('if (!open) return;');
    expect(effect).toContain('rememberKeyboardForTheSheet()');
    expect(effect).toMatch(/return \(\) => \{\s*giveKeyboardBackFromTheSheet\(\);/);
  });

  it('R26 the ladder asks the hold first, and the sheet holds before it gives the keyboard back', () => {
    const ladder = strip(readFileSync(join(dir, 'keyboard.ts'), 'utf8'));
    const at = ladder.indexOf('const onKeyDown = (e: KeyboardEvent): void => {');
    expect(at).toBeGreaterThan(-1);
    const head = ladder.slice(at, ladder.indexOf('const s = useApp.getState();', at));
    expect(head).toMatch(/if \(heldKeyRepeat\(e\)\) \{\s*e\.preventDefault\(\);\s*e\.stopImmediatePropagation\(\);\s*return;\s*\}/);
    // Phase 291.1 moved the record into ./layer-keyboard.ts, one factory for
    // the sheet, the palettes, the confirmations and New Session; the sheet's
    // leaf is its instance, and the hold's order is read where it now lives.
    const sheetLeaf = strip(readFileSync(join(dir, 'shortcuts-keyboard.ts'), 'utf8'));
    expect(sheetLeaf).toContain('sheetKeyboard.giveBack();');
    const factory = strip(readFileSync(join(dir, 'layer-keyboard.ts'), 'utf8'));
    const leaf = factory.slice(factory.indexOf('giveBack() {'));
    const unclaimed = leaf.indexOf('if (!keyboardIsUnclaimed(selector)) return;');
    const hold = leaf.indexOf('holdKeyRepeats();');
    expect(unclaimed).toBeGreaterThan(-1);
    expect(hold).toBeGreaterThan(unclaimed);
    expect(hold).toBeLessThan(leaf.indexOf('giveKeyboardBack(place, focusTerminal);'));
  });

  it("R24 the scrim's press is prevented before it closes the sheet", () => {
    const at = overlay.indexOf('onMouseDown={(e) => {');
    expect(at).toBeGreaterThan(-1);
    const handler = overlay.slice(at, overlay.indexOf('}}', at));
    const prevented = handler.indexOf('e.preventDefault();');
    expect(prevented).toBeGreaterThan(-1);
    expect(prevented).toBeLessThan(handler.indexOf('setOpen(false)'));
  });
});
