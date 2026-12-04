/**
 * THE SETUP SHEET'S OWN PRESS AND ITS OWN FOLLOW, driven (Phase 379.1's fix
 * round, build/p3791/SPEC.md §As built; rows SQ3 and SQ4, beside SQ1 and SQ2
 * in p379-setup-sheets.test.tsx). Every title begins with its row id.
 *
 * Lens A planted two edits into `SetupSheet` that every row and the app run
 * kept green: a press that asked main for the setup again and named THAT line
 * (SQ2 reads the call's text, which the plant kept byte for byte by shadowing
 * `setup`), and an `onSetup` that no longer cleared a refused press's sentence
 * (so the old sentence kept the line's place and the next press carried a line
 * the face never showed). These rows read what the sheet DOES, not how it is
 * spelled.
 *
 * HOW. The vitest environment is node and there is no DOM, so `SetupSheet`,
 * the component a window mounts, is run here as the plain function it is,
 * under a hook runtime of this file's own: `useState`, `useRef` and
 * `useEffect` keep their slots across renders by call order, as React's do,
 * and an effect runs after the render that queued it when its dependencies
 * moved. The bridge is a fake `window.gmux.sharing` that answers what main
 * would and records every request. So the sheet's own code runs: its effects
 * read the setup and follow `sharing:setup`, its press composes what it sends,
 * its answer handler keeps or clears the refusal. What the face draws is read
 * from the view's own element tree for the props the sheet hands it, never
 * rendered. Every name is invented.
 */

import type React from 'react';
import { describe, expect, it, vi } from 'vitest';
import type { SharedRulesReview, SharedSetup, SharedSetupRow, SharedStartResult } from '@shared/ipc';

// ---------------------------------------------------------------------------
// The hook runtime: slots by call order, effects after the render that queued them
// ---------------------------------------------------------------------------

const hooks = vi.hoisted(() => {
  const slots: unknown[] = [];
  const effects: ({ deps: readonly unknown[] | undefined; cleanup: (() => void) | undefined } | undefined)[] = [];
  const queued: (() => void)[] = [];
  const at = { slot: 0, effect: 0 };
  const held = (i: number): boolean => Object.prototype.hasOwnProperty.call(slots, i);
  return {
    /** A fresh mount: no slot, no effect. */
    reset(): void {
      slots.length = 0;
      effects.length = 0;
      queued.length = 0;
      at.slot = 0;
      at.effect = 0;
    },
    /** Before each render: the hooks are called again in the same order. */
    begin(): void {
      at.slot = 0;
      at.effect = 0;
    },
    /** After each render: the effects whose dependencies moved. */
    runEffects(): void {
      for (const run of queued.splice(0)) run();
    },
    useState<T>(init: T | (() => T)): [T, (next: T | ((prev: T) => T)) => void] {
      const i = at.slot++;
      if (!held(i)) slots[i] = typeof init === 'function' ? (init as () => T)() : init;
      const set = (next: T | ((prev: T) => T)): void => {
        slots[i] = typeof next === 'function' ? (next as (prev: T) => T)(slots[i] as T) : next;
      };
      return [slots[i] as T, set];
    },
    useRef<T>(init: T): { current: T } {
      const i = at.slot++;
      if (!held(i)) slots[i] = { current: init };
      return slots[i] as { current: T };
    },
    useEffect(effect: () => void | (() => void), deps?: readonly unknown[]): void {
      const i = at.effect++;
      const prev = effects[i];
      const moved =
        prev === undefined ||
        deps === undefined ||
        prev.deps === undefined ||
        deps.length !== prev.deps.length ||
        deps.some((d, k) => !Object.is(d, prev.deps?.[k]));
      if (!moved) return;
      queued.push(() => {
        prev?.cleanup?.();
        const cleanup = effect();
        effects[i] = { deps, cleanup: typeof cleanup === 'function' ? cleanup : undefined };
      });
    }
  };
});

vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react')>();
  const swapped = { ...actual, useState: hooks.useState, useRef: hooks.useRef, useEffect: hooks.useEffect };
  return { ...swapped, default: swapped };
});

// ---------------------------------------------------------------------------
// Main, faked at the bridge: what it answers and what it was sent
// ---------------------------------------------------------------------------

const JOIN = '0123456789abcdef';
/** Main's ready line, spelled here (build/p3791/SPEC.md D3). */
const LINE = 'Starts without permission prompts.';
const CHANGED_RULE = 'mac changed a rule.';

const ROWS: SharedSetupRow[] = [
  { id: 'joined', state: 'done', label: 'Joined mac', detail: '10:42', percent: null, sub: null },
  { id: 'folder', state: 'done', label: 'Shared folder', detail: 'rules 2 · 1 phase held', percent: null, sub: null },
  { id: 'remote', state: 'done', label: 'example.invalid', detail: 'can read', percent: null, sub: null },
  { id: 'code', state: 'done', label: 'Code', detail: '~/p1', percent: null, sub: null },
  { id: 'keys', state: 'done', label: 'Keys', detail: '2 from mac, sealed', percent: null, sub: null },
  { id: 'claude', state: 'done', label: 'Claude Code', detail: '2.1.226', percent: null, sub: null }
];
const READY_OFF: SharedSetup = { joinId: JOIN, name: 'p1', from: 'mac', folder: '~/p1', rows: ROWS, ready: true, started: false, line: null };
const READY_SEALED: SharedSetup = { ...READY_OFF, line: LINE };
const REVIEW: SharedRulesReview = {
  joinId: JOIN,
  from: 'mac',
  version: 'a'.repeat(64),
  files: [{ path: 'rules/a.md', before: null, after: 'one\n' }],
  keyNames: ['P379A_API_KEY', 'P379B_TOKEN']
};

const main = {
  /** What `sharing:setup` answers now. */
  setup: READY_OFF as SharedSetup,
  /** What Start answers, in order. */
  answers: [] as SharedStartResult[],
  /** Every `sharing:start` request, as sent. */
  sent: [] as unknown[],
  /** How often the sheet asked main for the setup. */
  setupAsked: 0,
  /** The sheet's `sharing:setup` listener, while it listens. */
  follow: null as ((next: SharedSetup) => void) | null,
  closed: 0
};

// The app store reads window, localStorage and document while zustand builds
// its first state, so they exist before any module under test is imported.
vi.stubGlobal('window', {
  innerWidth: 1440,
  addEventListener() {},
  removeEventListener() {},
  setTimeout,
  clearTimeout,
  gmux: {
    sharing: {
      setup: async (_joinId: string): Promise<SharedSetup> => {
        main.setupAsked += 1;
        return main.setup;
      },
      onSetup: (cb: (next: SharedSetup) => void): (() => void) => {
        main.follow = cb;
        return () => {
          main.follow = null;
        };
      },
      review: async (_joinId: string): Promise<SharedRulesReview> => REVIEW,
      start: async (input: unknown): Promise<SharedStartResult> => {
        main.sent.push(JSON.parse(JSON.stringify(input)) as unknown);
        return main.answers.shift() ?? { ok: false, sessionId: null, sentence: null };
      }
    }
  }
});
vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  documentElement: { style: { setProperty() {} } },
  querySelector: () => null,
  addEventListener() {},
  removeEventListener() {}
});
vi.mock('../../state/clone', () => ({ cloneAction: () => () => undefined }));

const { SetupSheet, SetupSheetView } = await import('../SetupSheet');
type ViewProps = import('../SetupSheet').SetupSheetViewProps;

// ---------------------------------------------------------------------------
// Mounting, drawing and reading the face
// ---------------------------------------------------------------------------

/** One render of the mounted sheet, its queued effects run after it. Null while it draws nothing. */
function render(): ViewProps | null {
  hooks.begin();
  const el = SetupSheet({
    joinId: JOIN,
    onClose: () => {
      main.closed += 1;
    }
  }) as React.ReactElement<ViewProps> | null;
  hooks.runEffects();
  if (el === null) return null;
  expect(el.type).toBe(SetupSheetView);
  return el.props;
}

/** Let the bridge's answers land and draw again until the props hold still. */
async function settle(): Promise<ViewProps> {
  let props: ViewProps | null = null;
  for (let i = 0; i < 6; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    props = render();
  }
  if (props === null) throw new Error('the sheet drew nothing');
  return props;
}

/** A fresh mount over what main answers now. */
async function mount(setup: SharedSetup, answers: SharedStartResult[]): Promise<ViewProps> {
  hooks.reset();
  main.setup = setup;
  main.answers = [...answers];
  main.sent = [];
  main.setupAsked = 0;
  main.follow = null;
  main.closed = 0;
  expect(render()).toBeNull();
  return settle();
}

type El = React.ReactElement<Record<string, unknown>>;

/** Every host element of an element tree (function components are not expanded), in order. */
function hostElements(node: unknown, out: El[] = []): El[] {
  if (Array.isArray(node)) {
    for (const child of node) hostElements(child, out);
    return out;
  }
  if (node === null || typeof node !== 'object' || !('props' in node)) return out;
  const el = node as El;
  if (typeof el.type === 'string') out.push(el);
  if (typeof el.type === 'string' || typeof el.type === 'symbol') hostElements(el.props['children'], out);
  return out;
}

/** What the face draws in the line's place for these props: main's line, a press's refusal, or neither. */
function drawn(props: ViewProps): { line: unknown; refusal: unknown } {
  const tree = hostElements(SetupSheetView(props));
  const pick = (attr: string): unknown => tree.find((el) => el.type === 'p' && attr in el.props)?.props['children'] ?? null;
  return { line: pick('data-setup-line'), refusal: pick('data-setup-refusal') };
}

const READ = { joinId: JOIN, versionRead: REVIEW.version, namesRead: REVIEW.keyNames };

// ---------------------------------------------------------------------------
// SQ3, SQ4
// ---------------------------------------------------------------------------

describe('SQ3: the press names the line the sheet drew', () => {
  it('SQ3 (the fix round): main moved before its setup reached this window, and the press still names the line the face drew, asking main for nothing but Start; once main\'s setup arrives, the press names the new line', async () => {
    let p = await mount(READY_OFF, [
      { ok: false, sessionId: null, sentence: null },
      { ok: true, sessionId: 'local-1', sentence: null }
    ]);
    expect(main.setupAsked).toBe(1);
    expect(p.review).toEqual(REVIEW);
    expect(drawn(p)).toEqual({ line: null, refusal: null });

    // Skip all permissions sealed in Settings: main draws the line now, and its setup has not reached this window.
    main.setup = READY_SEALED;
    p.onStart();
    expect(main.sent).toEqual([{ ...READ, lineRead: null }]);
    p = await settle();
    // Main refused it with nothing to say: no sentence takes the line's place, and the sheet asked main for no setup.
    expect(p.refused).toBeNull();
    expect(p.busy).toBe(false);
    expect(main.setupAsked).toBe(1);
    expect(main.closed).toBe(0);

    // Main's setup arrives: the face draws the line, and the next press names it.
    main.follow?.(READY_SEALED);
    p = await settle();
    expect(drawn(p)).toEqual({ line: LINE, refusal: null });
    p.onStart();
    expect(main.sent.at(-1)).toEqual({ ...READ, lineRead: LINE });
    await settle();
    expect(main.closed).toBe(1);
    expect(main.setupAsked).toBe(1);
  });

  it('SQ3 (the fix round): the reverse: drawn with the line, main took it off before its setup arrived, and the press names the line the face drew', async () => {
    const p = await mount(READY_SEALED, [{ ok: false, sessionId: null, sentence: null }]);
    expect(drawn(p)).toEqual({ line: LINE, refusal: null });
    main.setup = READY_OFF;
    p.onStart();
    expect(main.sent).toEqual([{ ...READ, lineRead: LINE }]);
    expect(main.setupAsked).toBe(1);
  });
});

describe('SQ4: a setup that arrives clears a refused press\'s sentence', () => {
  it('SQ4 (the fix round): a press main refused with a sentence draws it in the line\'s place; main\'s next setup clears it, so the face draws main\'s line of now and the next press names that line', async () => {
    let p = await mount(READY_SEALED, [
      { ok: false, sessionId: null, sentence: CHANGED_RULE },
      { ok: true, sessionId: 'local-1', sentence: null }
    ]);
    expect(drawn(p)).toEqual({ line: LINE, refusal: null });
    p.onStart();
    p = await settle();
    expect(p.refused).toBe(CHANGED_RULE);
    expect(drawn(p)).toEqual({ line: null, refusal: CHANGED_RULE });

    // Skip all permissions taken off in Settings: main's setup arrives with no line.
    main.setup = READY_OFF;
    main.follow?.(READY_OFF);
    p = await settle();
    expect(p.refused).toBeNull();
    expect(drawn(p)).toEqual({ line: null, refusal: null });
    p.onStart();
    expect(main.sent.at(-1)).toEqual({ ...READ, lineRead: null });
  });

  it('SQ4 (the fix round): and the other way: a refusal drawn over no line gives way to main\'s line when it arrives', async () => {
    let p = await mount(READY_OFF, [{ ok: false, sessionId: null, sentence: CHANGED_RULE }]);
    p.onStart();
    p = await settle();
    expect(drawn(p)).toEqual({ line: null, refusal: CHANGED_RULE });
    main.setup = READY_SEALED;
    main.follow?.(READY_SEALED);
    p = await settle();
    expect(drawn(p)).toEqual({ line: LINE, refusal: null });
  });
});
