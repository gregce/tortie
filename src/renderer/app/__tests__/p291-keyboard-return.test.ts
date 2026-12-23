/**
 * Phase 291: the one wait that gives the keyboard back, and its two verbs.
 *
 * `whenGone` is Phase 289's observer made a helper, so the Catch Me Up page
 * and the filled editor wait the same way and nothing writes a second one.
 * The rows here hold its shape over a hand built observer (the vitest
 * environment is node, and jsdom is not a dependency): one shot, answered
 * only by the delivery that leaves the thing gone, cancellable, and null when
 * there is nothing to wait for. `giveKeyboardBack` and `keyboardIsUnclaimed`
 * are driven over elements that model the browser rule the defects are made
 * of: an element that has left the document, or is not drawn, refuses
 * `focus()` without a word. The last rows read the sources as text: no clock
 * and no frame in the helper, and no second observer anywhere it serves.
 *
 * Every row is red at the parent, where ../keyboard-return.ts does not exist.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';

interface FakeObserver {
  connected: boolean;
  targets: unknown[];
  deliver(): void;
}

const observers: FakeObserver[] = [];

class Observer {
  private readonly entry: FakeObserver;
  constructor(private readonly callback: () => void) {
    this.entry = {
      connected: false,
      targets: [],
      deliver: () => {
        if (this.entry.connected) this.callback();
      }
    };
    observers.push(this.entry);
  }
  observe(target: unknown): void {
    this.entry.targets.push(target);
    this.entry.connected = true;
  }
  disconnect(): void {
    this.entry.connected = false;
  }
}

interface Place {
  name: string;
  isConnected: boolean;
  drawn: boolean;
  asked: number;
  focus(options?: unknown): void;
  closest(sel: string): unknown;
}

const body: Place = place('body');
let active: Place = body;

function place(name: string, inside: string[] = []): Place {
  const el: Place = {
    name,
    isConnected: true,
    drawn: true,
    asked: 0,
    focus: () => {
      el.asked += 1;
      if (!el.isConnected || !el.drawn) return;
      active = el;
    },
    closest: (sel) => (inside.includes(sel) ? el : null)
  };
  return el;
}

vi.stubGlobal('MutationObserver', Observer);
vi.stubGlobal('document', {
  body,
  get activeElement(): Place {
    return active;
  }
});

const {
  whenGone,
  giveKeyboardBack,
  keyboardIsUnclaimed,
  holdKeyRepeats,
  heldKeyRepeat
} = await import('../keyboard-return');

afterEach(() => {
  observers.length = 0;
  active = body;
});

const node = {} as Node;
/** The doubles stand in for an element; the helper reads only what they carry. */
const asElement = (p: Place): HTMLElement => p as unknown as HTMLElement;

describe('whenGone (Phase 291)', () => {
  it('R1 answers null, and arms nothing, when the thing is already gone', () => {
    const then = vi.fn();
    expect(whenGone(() => false, [[node, { childList: true }]], then)).toBeNull();
    expect(observers).toHaveLength(0);
    expect(then).not.toHaveBeenCalled();
  });

  it('R2 calls then once, after the delivery that leaves it gone, and disconnects', () => {
    let there = true;
    const then = vi.fn();
    const other = {} as Node;
    const cancel = whenGone(
      () => there,
      [
        [node, { childList: true }],
        [other, { attributes: true }]
      ],
      then
    );
    expect(cancel).not.toBeNull();
    expect(observers).toHaveLength(1);
    expect(observers[0]?.targets).toEqual([node, other]);
    there = false;
    observers[0]?.deliver();
    expect(then).toHaveBeenCalledTimes(1);
    expect(observers[0]?.connected).toBe(false);
    observers[0]?.deliver();
    expect(then).toHaveBeenCalledTimes(1);
  });

  it('R3 keeps waiting through a delivery that leaves it there', () => {
    let there = true;
    const then = vi.fn();
    whenGone(() => there, [[node, { childList: true }]], then);
    observers[0]?.deliver();
    expect(then).not.toHaveBeenCalled();
    expect(observers[0]?.connected).toBe(true);
    there = false;
    observers[0]?.deliver();
    expect(then).toHaveBeenCalledTimes(1);
  });

  it('R4 the cancel disconnects and then never runs', () => {
    let there = true;
    const then = vi.fn();
    const cancel = whenGone(() => there, [[node, { childList: true }]], then);
    cancel?.();
    expect(observers[0]?.connected).toBe(false);
    there = false;
    observers[0]?.deliver();
    expect(then).not.toHaveBeenCalled();
  });
});

describe('giveKeyboardBack and keyboardIsUnclaimed (Phase 291)', () => {
  it('R5 gives it to the origin when it takes it, else calls the fallback once', () => {
    const fallback = vi.fn();
    const origin = place('terminal');
    giveKeyboardBack(asElement(origin), fallback);
    expect(active).toBe(origin);
    expect(fallback).not.toHaveBeenCalled();

    active = body;
    const gone = place('gone');
    gone.isConnected = false;
    giveKeyboardBack(asElement(gone), fallback);
    expect(gone.asked, 'an element out of the document is not asked').toBe(0);
    expect(fallback).toHaveBeenCalledTimes(1);

    const hidden = place('hidden');
    hidden.drawn = false;
    giveKeyboardBack(asElement(hidden), fallback);
    expect(hidden.asked).toBe(1);
    expect(active).toBe(body);
    expect(fallback).toHaveBeenCalledTimes(2);

    giveKeyboardBack(null, fallback);
    expect(fallback).toHaveBeenCalledTimes(3);
  });

  it('R5b reads body as unclaimed, a place outside the surface as claimed', () => {
    expect(keyboardIsUnclaimed()).toBe(true);
    active = place('in-sheet', ['.modal-shortcuts']);
    expect(keyboardIsUnclaimed('.modal-shortcuts')).toBe(true);
    expect(keyboardIsUnclaimed()).toBe(false);
    active = place('elsewhere');
    expect(keyboardIsUnclaimed('.modal-shortcuts')).toBe(false);
  });
});

describe('a key held through a close (Phase 291, the fix round)', () => {
  it('R5c nothing is held until a close holds it', () => {
    expect(heldKeyRepeat({ repeat: true })).toBe(false);
    expect(heldKeyRepeat({ repeat: false })).toBe(false);
  });

  it('R5d after a hold every repeat is swallowed, and the first fresh press ends it and goes through', () => {
    holdKeyRepeats();
    expect(heldKeyRepeat({ repeat: true })).toBe(true);
    expect(heldKeyRepeat({ repeat: true })).toBe(true);
    expect(heldKeyRepeat({ repeat: false }), 'a fresh press is never swallowed').toBe(false);
    expect(heldKeyRepeat({ repeat: true }), 'the hold has ended').toBe(false);
  });

  it('R5e a hold with no key down (a click, a menu row) ends at the next press, which goes through', () => {
    holdKeyRepeats();
    expect(heldKeyRepeat({ repeat: false })).toBe(false);
    expect(heldKeyRepeat({ repeat: true })).toBe(false);
  });
});

describe('how it waits, read as text (Phase 291)', () => {
  const renderer = join(__dirname, '..', '..');
  const strip = (text: string): string =>
    text
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .replace(/(^|[^:])\/\/[^\n]*/g, '$1');
  const read = (rel: string): string =>
    strip(readFileSync(join(renderer, rel), 'utf8'));

  it('R6 the helper imports nothing and names no clock and no frame', () => {
    const helper = read('app/keyboard-return.ts');
    expect(helper).not.toMatch(/^\s*import\b/m);
    expect(helper).toContain('new MutationObserver');
    for (const name of [
      'setTimeout',
      'setInterval',
      'requestAnimationFrame',
      'nextFrame',
      'frameWithin'
    ]) {
      expect(helper, name).not.toContain(name);
    }
  });

  it.each([
    'overview/overview-flight.ts',
    'editor/fill.ts',
    'app/shortcuts-keyboard.ts',
    'app/ShortcutsOverlay.tsx'
  ])('R6 %s writes no observer of its own', (rel) => {
    expect(read(rel)).not.toContain('new MutationObserver');
  });
});
