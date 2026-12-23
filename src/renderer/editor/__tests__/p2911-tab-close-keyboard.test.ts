/**
 * Phase 291.1: the editor tab's close and the fill left behind.
 *
 * The recorded defects (build/p2911/SPEC.md §0.1, measured at the parent):
 *  - a click on the last tab's × left `document.activeElement` on `body`,
 *    from the terminal (the press itself took the keyboard onto the button,
 *    which then left the document) and from the file, filled or not, and a
 *    middle click on the last tab did the same; ⌘W gives it to the session;
 *  - closing the last tab while the editor filled the window left the window
 *    filled, so the next file opened filled: the panel's own "fill cannot
 *    outlive what it fills with" rule lives in the panel, which the lazy door
 *    stops rendering the moment no tab is left.
 *
 * What is held here, and T1 and T3 are red at the parent:
 *  - `keyboardAfterPointerClose` gives the session the keyboard only when the
 *    strip on screen is empty and the keyboard is on nothing or inside the
 *    panel, and never otherwise (a tab left, a dirty tab's confirmation up,
 *    the keyboard in the terminal or the sidebar);
 *  - `leaveFillWhenNoTabIsLeft` puts the remembered layout back through the
 *    chrome slice's REAL `exitEditorFill`, and does nothing with a tab left
 *    or no fill;
 *  - read as text, the ×'s press is prevented, both pointer closes are one
 *    close, the panel passes its own `focusTerminal`, the lazy door asks from
 *    one effect, and neither export waits, watches or counts.
 *
 * `fill.ts` is driven over the real chrome slice (a zustand store built from
 * `createChromeSlice`) and an editor store double, in the node environment
 * with a hand-built document, as p291-fill-keyboard.test.ts drives it.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  braceBlock as block,
  stripComments as strip
} from '../../../shared/__tests__/source-scan';

interface Holder {
  name: string;
  closest(sel: string): unknown;
}

function holder(name: string, inside: readonly string[] = []): Holder {
  const el: Holder = {
    name,
    closest: (sel: string) => (inside.includes(sel) ? el : null)
  };
  return el;
}

const body = holder('body');
const terminal = holder('terminal-textarea', ['.gmux-terminal-mount']);
const fileText = holder('file-text', ['.ed-panel']);
const tabStrip = holder('tab', ['.ed-panel']);
const sidebar = holder('sidebar-row', ['[data-slot="sidebar"]']);

const dom = { active: body as Holder };
vi.stubGlobal('document', {
  body,
  get activeElement(): unknown {
    return dom.active;
  },
  querySelector: () => null
});

const editor = {
  panelOpen: true,
  tabs: [] as Array<{ id: string; dirty: boolean }>,
  visibleTabs: (): Array<{ id: string; dirty: boolean }> => editor.tabs,
  /** The store's close: a dirty tab raises its confirmation and stays. */
  closeTab: vi.fn((id: string) => {
    const tab = editor.tabs.find((t) => t.id === id);
    if (tab === undefined || tab.dirty) return;
    editor.tabs = editor.tabs.filter((t) => t.id !== id);
  })
};

vi.mock('../store', () => ({ useEditor: { getState: () => editor } }));
vi.mock('../../bridge', () => ({ gmuxBridge: () => undefined }));
vi.mock('../../settings/settings-store', () => ({ archSurfacesOn: () => false }));
vi.mock('../../state/local', () => ({
  loadLocal: (_key: string, fallback: unknown) => fallback,
  saveLocal: vi.fn()
}));
vi.mock('../../state/store', async () => {
  const { create } = await import('zustand');
  const { createChromeSlice } = await import('../../state/chrome-slice');
  type Creator = (...a: unknown[]) => Record<string, unknown>;
  const useApp = create<Record<string, unknown>>()((...a) => ({
    ...(createChromeSlice as unknown as Creator)(...a)
  }));
  return {
    useApp,
    liveChromeGeometry: () => ({ windowWidth: 1600, workArea: 1200 })
  };
});

const { useApp } = await import('../../state/store');
const fill = await import('../fill');

interface Chrome {
  sidebarVisible: boolean;
  dockCollapsed: boolean;
  editorFill: object | null;
  enterEditorFill(): void;
  exitEditorFill(): void;
}
const chrome = (): Chrome => useApp.getState() as unknown as Chrome;

/** The export, or a row that is red at the parent where it does not exist. */
function exported<K extends 'keyboardAfterPointerClose' | 'leaveFillWhenNoTabIsLeft'>(
  name: K
): NonNullable<(typeof fill)[K]> {
  const f = (fill as Partial<typeof fill>)[name];
  if (typeof f !== 'function') throw new Error(`fill.ts exports no ${name}`);
  return f as NonNullable<(typeof fill)[K]>;
}

const realExit = chrome().exitEditorFill;
const exit = vi.fn(() => {
  realExit();
});

beforeEach(() => {
  dom.active = body;
  editor.tabs = [];
  editor.closeTab.mockClear();
  useApp.setState({
    sidebarVisible: true,
    dockCollapsed: false,
    editorFill: null,
    exitEditorFill: exit
  } as never);
  exit.mockClear();
});

describe("the tab strip's pointer close (Phase 291.1)", () => {
  it.each([
    ['on body', body],
    ['in the file', fileText],
    ['on the tab itself', tabStrip]
  ])('T1 THE ROW RED AT THE PARENT: the strip emptied with the keyboard %s asks the session once', (_n, at) => {
    const after = exported('keyboardAfterPointerClose');
    editor.tabs = [{ id: 'a', dirty: false }];
    dom.active = at;
    editor.closeTab('a');
    const f = vi.fn();
    after(f);
    expect(f).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['in the terminal', terminal],
    ['in the sidebar', sidebar]
  ])('T1 the strip emptied with the keyboard %s asks nothing', (_n, at) => {
    const after = exported('keyboardAfterPointerClose');
    dom.active = at;
    const f = vi.fn();
    after(f);
    expect(f).not.toHaveBeenCalled();
  });

  it('T1 a tab left on the strip asks nothing', () => {
    const after = exported('keyboardAfterPointerClose');
    editor.tabs = [
      { id: 'a', dirty: false },
      { id: 'b', dirty: false }
    ];
    dom.active = fileText;
    editor.closeTab('a');
    const f = vi.fn();
    after(f);
    expect(f).not.toHaveBeenCalled();
  });

  it("T6 a dirty last tab's close raises its confirmation and empties nothing: nothing is asked", () => {
    const after = exported('keyboardAfterPointerClose');
    editor.tabs = [{ id: 'a', dirty: true }];
    dom.active = fileText;
    editor.closeTab('a');
    expect(editor.tabs).toHaveLength(1);
    const f = vi.fn();
    after(f);
    expect(f).not.toHaveBeenCalled();
  });
});

describe('the fill left behind (Phase 291.1)', () => {
  it('T3 THE ROW RED AT THE PARENT: no tab left with a fill set: the remembered layout comes back', () => {
    const leave = exported('leaveFillWhenNoTabIsLeft');
    chrome().enterEditorFill();
    expect(chrome().sidebarVisible).toBe(false);
    expect(chrome().dockCollapsed).toBe(true);
    leave(false);
    expect(exit).toHaveBeenCalledTimes(1);
    expect(chrome().editorFill).toBeNull();
    expect(chrome().sidebarVisible).toBe(true);
    expect(chrome().dockCollapsed).toBe(false);
  });

  it('T4 a tab left with a fill set, and no tab left with no fill, change nothing', () => {
    const leave = exported('leaveFillWhenNoTabIsLeft');
    chrome().enterEditorFill();
    leave(true);
    expect(exit).not.toHaveBeenCalled();
    expect(chrome().editorFill).not.toBeNull();
    expect(chrome().sidebarVisible).toBe(false);

    useApp.setState({ editorFill: null, sidebarVisible: false } as never);
    leave(false);
    expect(exit).not.toHaveBeenCalled();
    expect(chrome().sidebarVisible, 'a layout nobody filled is left as it is').toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Read as text
// ---------------------------------------------------------------------------

const EDITOR = join(__dirname, '..');

describe('the wiring, read as text (Phase 291.1)', () => {
  it("T2 the ×'s press is prevented, both pointer closes are one close, and the panel hands the strip its focusTerminal", () => {
    const tabs = strip(readFileSync(join(EDITOR, 'EditorTabs.tsx'), 'utf8'));
    const x = tabs.slice(tabs.indexOf('className={`ed-tab-close'));
    const xProps = x.slice(0, x.indexOf('<span'));
    expect(xProps).toMatch(/onMouseDown=\{\(e\) => e\.preventDefault\(\)\}/);
    const one = block(tabs, 'const closeByPointer = (): void => {');
    const close = one.indexOf('closeTab(tab.id);');
    expect(close).toBeGreaterThan(-1);
    expect(one.indexOf('keyboardAfterPointerClose(focusTerminal);')).toBeGreaterThan(close);
    const onClick = block(x, 'onClick={(e) => {');
    expect(onClick).toContain('closeByPointer();');
    expect(onClick).not.toContain('closeTab(');
    const aux = block(tabs, 'onAuxClick={(e) => {');
    expect(aux).toContain('closeByPointer();');
    expect(aux).not.toContain('closeTab(');
    const panel = strip(readFileSync(join(EDITOR, 'EditorPanel.tsx'), 'utf8'));
    const strip_ = panel.slice(panel.indexOf('<EditorTabStrip'));
    expect(strip_.slice(0, strip_.indexOf('/>'))).toContain(
      'focusTerminal={focusTerminal}'
    );
  });

  it('T5 the lazy door asks from one effect keyed on [hasTabs]', () => {
    const door = strip(readFileSync(join(EDITOR, 'lazy.tsx'), 'utf8'));
    const calls = door.match(/leaveFillWhenNoTabIsLeft\(/g) ?? [];
    expect(calls).toHaveLength(1);
    const at = door.indexOf('leaveFillWhenNoTabIsLeft(hasTabs);');
    expect(at).toBeGreaterThan(-1);
    const effectAt = door.lastIndexOf('useEffect(', at);
    expect(effectAt).toBeGreaterThan(-1);
    const effect = door.slice(effectAt, door.indexOf('}, [hasTabs]);', effectAt));
    expect(effect).toContain('leaveFillWhenNoTabIsLeft(hasTabs);');
    expect(door.indexOf('}, [hasTabs]);', effectAt)).toBeGreaterThan(at);
  });

  it('T7 neither new export waits, watches or counts', () => {
    const text = strip(readFileSync(join(EDITOR, 'fill.ts'), 'utf8'));
    for (const name of [
      'export function keyboardAfterPointerClose(',
      'export function leaveFillWhenNoTabIsLeft('
    ]) {
      const body = block(text, name);
      expect(body, name).not.toBe('');
      for (const banned of [
        'MutationObserver',
        'whenGone',
        'setTimeout',
        'setInterval',
        'requestAnimationFrame',
        'queueMicrotask'
      ]) {
        expect(body, `${name} ${banned}`).not.toContain(banned);
      }
    }
  });
});
