/**
 * Phase 291: closing the editor out of editor fill gives the keyboard back.
 *
 * The recorded defect (Phase 289's attack verifier, A2, and this phase's
 * parent measurement): after ⇧⌘B fills the window with the editor, every
 * close (⌘E, ⌘W on the last tab, View → Editor, File → Close Editor Tab)
 * left `document.activeElement` on `body`, and what a person typed arrived in
 * no session. The close is a store write and asked the terminal to take the
 * keyboard in the same task, while ../editor.css still held the terminal
 * region at `display: none` under the filled panel, and an element that is
 * not drawn refuses the keyboard.
 *
 * What is held here, and the first two rows are red at the parent:
 *  - View → Editor and Close Editor Tab, through the shipping
 *    `runMenuAction`, do not ask the terminal in the menu's task, and the
 *    terminal holds the keyboard once the commit takes the filled panel out;
 *  - the place recorded when the editor was filled gets it back, the very
 *    element; a place inside the panel, gone with it, sends it to the
 *    terminal; a keyboard the person put elsewhere in between is left alone;
 *  - filling again before the commit cancels the wait;
 *  - with nothing filled the close acts in its own task, as it always did;
 *  - read as text, the panel's own close and the two menu arms ask the wait.
 *
 * The DOM is hand built (node environment, no jsdom), modelling the rule:
 * the terminal's textarea refuses `focus()` while a filled panel is in the
 * document, and a focused element that leaves the document drops the
 * keyboard to `body`. `reactCommits()` is React's flush of the close: the
 * panel leaves the work row and the mutation is delivered.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// ---------------------------------------------------------------------------
// The DOM doubles
// ---------------------------------------------------------------------------

interface Holder {
  name: string;
  isConnected: boolean;
  asked: number;
  focus(options?: unknown): void;
  closest(sel: string): unknown;
}

interface FakeObserver {
  connected: boolean;
  deliver(): void;
}

const h = vi.hoisted(() => {
  const dom = {
    active: null as unknown,
    panelInRow: false,
    filled: false,
    observers: [] as Array<{ connected: boolean; deliver(): void }>
  };
  const spies = {
    focusTerminal: vi.fn(),
    toggleOverview: vi.fn(() => Promise.resolve())
  };
  return { dom, spies };
});

const row = { name: 'work-row' };
const panel = {
  name: 'ed-panel ed-fill',
  parentElement: row,
  get isConnected(): boolean {
    return h.dom.panelInRow;
  },
  closest: (sel: string) => (sel === '.ed-panel' ? panel : null)
};

function holder(
  name: string,
  kind: 'terminal' | 'in-panel' | 'plain'
): Holder {
  let connected = true;
  const el: Holder = {
    name,
    get isConnected(): boolean {
      return kind === 'in-panel' ? h.dom.panelInRow && connected : connected;
    },
    set isConnected(v: boolean) {
      connected = v;
    },
    asked: 0,
    focus: () => {
      el.asked += 1;
      if (!el.isConnected) return;
      // The rule the defect is made of: the terminal region is not drawn
      // while the filled panel is in the work row.
      if (kind === 'terminal' && h.dom.panelInRow && h.dom.filled) return;
      h.dom.active = el;
    },
    closest: (sel: string) =>
      kind === 'in-panel' && sel === '.ed-panel'
        ? panel
        : kind === 'terminal' && sel === '.gmux-terminal-mount'
          ? el
          : null
  };
  return el;
}

const body = holder('body', 'plain');
const terminal = holder('terminal-textarea', 'terminal');
const fileText = holder('file-text', 'in-panel');

function active(): Holder {
  return h.dom.active as Holder;
}

class Observer {
  private readonly entry: FakeObserver;
  constructor(private readonly callback: () => void) {
    this.entry = {
      connected: false,
      deliver: () => {
        if (this.entry.connected) this.callback();
      }
    };
    h.dom.observers.push(this.entry);
  }
  observe(): void {
    this.entry.connected = true;
  }
  disconnect(): void {
    this.entry.connected = false;
  }
}

vi.stubGlobal('MutationObserver', Observer);
vi.stubGlobal('HTMLElement', class {});
vi.stubGlobal('Element', class {});
vi.stubGlobal('document', {
  body,
  get activeElement(): unknown {
    return h.dom.active;
  },
  querySelector: (sel: string): unknown => {
    if (sel === '.ed-panel.ed-fill') {
      return h.dom.panelInRow && h.dom.filled ? panel : null;
    }
    return null;
  }
});
vi.stubGlobal('window', {
  addEventListener() {},
  removeEventListener() {}
});

/** React's flush of the close: the filled panel leaves the work row. */
function reactCommits(): void {
  const wasInPanel = active() === fileText;
  h.dom.panelInRow = false;
  if (wasInPanel) h.dom.active = body;
  for (const o of [...h.dom.observers]) o.deliver();
}

// ---------------------------------------------------------------------------
// The stores and the seams menu-actions.ts reads (p293-doors.test.ts's set)
// ---------------------------------------------------------------------------

const store = {
  bootBlock: null as string | null,
  projects: [] as Array<{ id: string }>,
  activeProjectId: null as string | null,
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
  editorFill: null as object | null,
  activeSession: () => null,
  toast: vi.fn(),
  enterEditorFill: vi.fn(() => {
    store.editorFill = {};
    h.dom.panelInRow = true;
    h.dom.filled = true;
    // A focused terminal under a box that stops being drawn drops the
    // keyboard to `body`, which is what ⇧⌘B from the terminal does.
    if (active() === terminal) h.dom.active = body;
  }),
  exitEditorFill: vi.fn(() => {
    store.editorFill = null;
  })
};

const editor = {
  panelOpen: true,
  tabs: [{}] as object[],
  visibleTabs: (): object[] => editor.tabs,
  togglePanel: vi.fn(() => {
    editor.panelOpen = !editor.panelOpen;
  }),
  closeActive: vi.fn(() => {
    editor.tabs = editor.tabs.slice(1);
  })
};

vi.mock('../../state/store', () => ({
  useApp: { getState: () => store },
  liveChromeGeometry: () => ({ windowWidth: 1600, workArea: 1200 })
}));
vi.mock('../../state/chrome-geometry', () => ({ editorIsOverlay: () => false }));
vi.mock('../store', () => ({ useEditor: { getState: () => editor } }));
vi.mock('../../session-manager/open', () => ({
  openSessionManager: vi.fn(),
  closeSessionManager: vi.fn(),
  otherLayerOpen: () => false,
  sheetIsTopLayer: () => false,
  reclaimSessionSheetFocus: vi.fn(),
  renameFocusedManageRow: vi.fn(),
  leaveSessionManagerFor: vi.fn()
}));
vi.mock('../../session-manager/escape', () => ({
  sessionSheetTookEscape: () => false
}));
vi.mock('../../state/layout', () => ({
  useLayout: { getState: () => ({ navigate: vi.fn() }) }
}));
vi.mock('../../app/session-focus', () => ({
  focusTerminal: h.spies.focusTerminal,
  jumpToSession: vi.fn()
}));
vi.mock('../../app/focus-flight', () => ({ toggleSessionFocus: vi.fn() }));
vi.mock('../../app/fill-chord', () => ({ runFillChord: vi.fn() }));
vi.mock('../../overview/open-overview', () => ({
  backOrLeaveOverview: vi.fn(),
  overviewChordYields: () => false,
  toggleOverview: h.spies.toggleOverview
}));
vi.mock('../../overview/session-keys', () => ({ askRailTookEscape: () => false }));
vi.mock('../../overview/story', () => ({ storyTookEscape: () => false }));
vi.mock('../../quickopen/store', () => ({
  useQuickOpen: { getState: () => ({ open: false, close: vi.fn() }) }
}));
vi.mock('../../search/symbols-store', () => ({
  useSymbols: { getState: () => ({ open: false, close: vi.fn() }) }
}));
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
vi.mock('../../app/open-recent-on-machine', () => ({
  openRecentOnMachine: vi.fn()
}));
vi.mock('../../state/shell-open', () => ({ pullPendingShellOpen: vi.fn() }));
vi.mock('../redline-commands', () => ({ runRedlineCommand: vi.fn() }));
vi.mock('../reshape-commands', () => ({ runReshapeCommand: () => false }));
vi.mock('../../arch/open-map', () => ({ openArchMapForActiveProject: vi.fn() }));
vi.mock('../../diagnostics/open-report', () => ({
  openDiagnosticsReport: vi.fn()
}));
vi.mock('../../bridge', () => ({
  gmuxBridge: () => ({ onMenuAction: () => () => {} })
}));

const { runMenuAction } = await import('../../app/menu-actions');
const fill = await import('../fill');

type MenuAction = Parameters<typeof runMenuAction>[0];
const menu = (action: string): void => runMenuAction(action as MenuAction);

/** The real helper's order: the outlined pane, here the one textarea. */
function terminalTakes(): void {
  terminal.focus();
}

beforeEach(() => {
  h.dom.observers.length = 0;
  h.dom.panelInRow = false;
  h.dom.filled = false;
  h.dom.active = body;
  terminal.isConnected = true;
  store.editorFill = null;
  store.enterEditorFill.mockClear();
  store.exitEditorFill.mockClear();
  editor.panelOpen = true;
  editor.tabs = [{}];
  h.spies.focusTerminal.mockReset();
  h.spies.focusTerminal.mockImplementation(terminalTakes);
  // Spend any record a row left behind: an unfilled close clears it.
  // (Guarded so the parent, which has no such export, is read on R7 and R8's
  // own assertions rather than on this line.)
  if (typeof fill.afterTheEditorFill === 'function') {
    fill.afterTheEditorFill(() => {});
  }
  h.spies.focusTerminal.mockClear();
});

/** ⇧⌘B with the keyboard where `from` is. */
function fillFrom(from: Holder): void {
  h.dom.active = from;
  fill.toggleEditorFill();
  expect(store.enterEditorFill).toHaveBeenCalledTimes(1);
  expect(h.dom.panelInRow).toBe(true);
}

// ---------------------------------------------------------------------------

describe('the menu rows out of editor fill (Phase 291)', () => {
  it('R7 View → Editor: no ask in the menu task, the terminal once the panel goes', () => {
    fillFrom(fileText);
    menu('toggle-editor');
    expect(editor.togglePanel).toHaveBeenCalled();
    // At the parent the terminal was asked here, refused, and the keyboard
    // stayed on `body`.
    expect(h.spies.focusTerminal).not.toHaveBeenCalled();
    reactCommits();
    expect(h.spies.focusTerminal).toHaveBeenCalledTimes(1);
    expect(active().name).toBe('terminal-textarea');
  });

  it('R8 Close Editor Tab on the last tab: the same', () => {
    fillFrom(fileText);
    menu('close-editor-tab');
    expect(editor.closeActive).toHaveBeenCalled();
    expect(h.spies.focusTerminal).not.toHaveBeenCalled();
    reactCommits();
    expect(h.spies.focusTerminal).toHaveBeenCalledTimes(1);
    expect(active().name).toBe('terminal-textarea');
  });
});

describe('afterTheEditorFill (Phase 291)', () => {
  it('R9 the place recorded at the fill gets the keyboard back, the very element', () => {
    fillFrom(terminal);
    expect(active().name, 'the fill drops it').toBe('body');
    const then = vi.fn();
    fill.afterTheEditorFill(then);
    expect(active().name, "nothing is asked in the close's task").toBe("body");
    reactCommits();
    expect(active()).toBe(terminal);
    expect(then).not.toHaveBeenCalled();
  });

  it('R10 a recorded place inside the editor panel sends it to the fallback', () => {
    fillFrom(fileText);
    const then = vi.fn(terminalTakes);
    fill.afterTheEditorFill(then);
    reactCommits();
    expect(then).toHaveBeenCalledTimes(1);
    expect(active()).toBe(terminal);
  });

  it('R10b a place inside a panel that stays drawn after the fill is never handed it', () => {
    fillFrom(fileText);
    h.dom.active = body;
    const then = vi.fn(terminalTakes);
    fill.afterTheEditorFill(then);
    // The fill comes off and the panel stays in the row: the file's text is
    // still in the document and could take the keyboard, and is not asked.
    h.dom.filled = false;
    for (const o of [...h.dom.observers]) o.deliver();
    expect(fileText.isConnected).toBe(true);
    expect(then).toHaveBeenCalledTimes(1);
    expect(active()).toBe(terminal);
  });

  it('R11 a keyboard the person put elsewhere in between is left alone', () => {
    fillFrom(terminal);
    const then = vi.fn(terminalTakes);
    fill.afterTheEditorFill(then);
    const elsewhere = holder('sidebar-row', 'plain');
    h.dom.active = elsewhere;
    reactCommits();
    expect(active()).toBe(elsewhere);
    expect(then).not.toHaveBeenCalled();
  });

  it('R12 filling again before the commit cancels the wait', () => {
    fillFrom(terminal);
    const then = vi.fn(terminalTakes);
    fill.afterTheEditorFill(then);
    expect(h.dom.observers.filter((o) => o.connected)).toHaveLength(1);
    // The fill came off and the editor filled again before React answered.
    store.editorFill = null;
    h.dom.active = body;
    fill.toggleEditorFill();
    expect(h.dom.observers.filter((o) => o.connected)).toHaveLength(0);
    reactCommits();
    expect(then).not.toHaveBeenCalled();
    expect(active()).toBe(body);
  });

  it('R13 with no fill drawn, then runs in the same task and nothing waits', () => {
    const then = vi.fn();
    fill.afterTheEditorFill(then);
    expect(then).toHaveBeenCalledTimes(1);
    expect(h.dom.observers).toHaveLength(0);
    // The unfilled menu row is today's path, byte for byte.
    h.dom.active = fileText;
    h.dom.panelInRow = false;
    menu('toggle-editor');
    expect(h.spies.focusTerminal).toHaveBeenCalledTimes(1);
  });
});

describe('every close of the editor asks the wait, read as text (Phase 291)', () => {
  const renderer = join(__dirname, '..', '..');
  const strip = (text: string): string =>
    text
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .replace(/(^|[^:])\/\/[^\n]*/g, '$1');
  const read = (rel: string): string =>
    strip(readFileSync(join(renderer, rel), 'utf8'));

  it("R14 the panel's own close runs its body through afterTheEditorFill", () => {
    const code = read('editor/EditorPanel.tsx');
    const at = code.indexOf('function focusTerminal(): void {');
    expect(at).toBeGreaterThan(-1);
    const fnBody = code.slice(at, code.indexOf('\n}\n', at));
    expect(fnBody).toMatch(/^function focusTerminal\(\): void \{\s*afterTheEditorFill\(\(\) => \{/);
    expect((fnBody.match(/\bfocusSessionTerminal\(\)/g) ?? []).length).toBe(1);
    expect(fnBody.indexOf('[data-slot="terminal-stack"]')).toBeGreaterThan(
      fnBody.indexOf('focusSessionTerminal()')
    );
  });

  it('R14 the two menu arms name afterTheEditorFill(focusTerminal)', () => {
    const code = read('app/menu-actions.ts');
    for (const arm of ["case 'close-editor-tab':", "case 'toggle-editor':"]) {
      const at = code.indexOf(arm);
      expect(at, arm).toBeGreaterThan(-1);
      const fnBody = code.slice(at, code.indexOf('return;\n    }', at));
      expect(fnBody, arm).toContain('afterTheEditorFill(focusTerminal)');
      expect(fnBody, arm).not.toMatch(/\bfocusTerminal\(\)/);
    }
  });

  it('R14 the toggle records before it fills, and never on its way out', () => {
    const code = read('editor/fill.ts');
    const at = code.indexOf('export function toggleEditorFill');
    const fnBody = code.slice(at, code.indexOf('\n}\n', at));
    const leaving = fnBody.slice(0, fnBody.indexOf('app.exitEditorFill();\n    return;'));
    expect(leaving).not.toContain('fillOrigin');
    const record = fnBody.indexOf('fillOrigin = keyboardHolder()');
    expect(record).toBeGreaterThan(-1);
    expect(record).toBeLessThan(fnBody.indexOf('app.enterEditorFill()'));
  });
});
