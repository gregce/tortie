/**
 * The live seam two test files share: React's hooks kept by call order while a
 * LIVE run is on, and the run that calls a component with them kept and its
 * effects run when their dependencies moved. Moved here by Phase 379.3's
 * integrator, unchanged, from the copy `../../sharing/__tests__/p3782-connection.test.tsx`
 * carried and `p3793-empty-face.test.tsx` repeated (the latter added `useMemo`
 * and `useReducer`); `p3331-steps.test.tsx` keeps its own, which records and
 * injects as these do not.
 *
 * A test file hoists the holder and mocks `react` through this module, because
 * `vi.mock` runs before any import:
 *
 *   const hoisted = vi.hoisted(() => ({ live: null as LiveRun | null }));
 *   vi.mock('react', async (importOriginal) =>
 *     (await import('./live-react')).liveReact(await importOriginal(), hoisted));
 *
 * Outside a live run every hook is React's own. A live run calls the component
 * itself, so the element it returns is the view it hands its props to, and a
 * press is that prop called. This module imports no React of its own.
 */

import type React from 'react';

type Effect = { fn: () => unknown; deps: readonly unknown[] | undefined };

/** One live run's hooks, kept slot by slot in call order. */
export interface LiveRun {
  slots: unknown[];
  at: number;
  dirty: boolean;
  pending: Effect[];
}

/** The hoisted holder: `live` is set only while a live run renders. */
export interface LiveHolder {
  live: LiveRun | null;
}

const sameDeps = (a: readonly unknown[] | undefined, b: readonly unknown[] | undefined): boolean =>
  a !== undefined && b !== undefined && a.length === b.length && a.every((v, i) => Object.is(v, b[i]));

/** `react` with its six hooks kept while `hoisted.live` is set, React's own otherwise. */
export function liveReact<R extends typeof React>(actual: R, hoisted: LiveHolder): R {
  const slot = <T,>(make: () => T): T => {
    const h = hoisted.live;
    if (h === null) throw new Error('no live run');
    const i = h.at;
    h.at += 1;
    if (!(i in h.slots)) h.slots[i] = make();
    return h.slots[i] as T;
  };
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
  const useMemo = <T,>(make: () => T, deps: readonly unknown[]): T => {
    if (hoisted.live === null) return actual.useMemo(make, deps);
    const cell = slot(() => ({ value: make(), deps }));
    if (!sameDeps(cell.deps, deps)) {
      cell.value = make();
      cell.deps = deps;
    }
    return cell.value;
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
  const useReducer = (reduce: (s: unknown, a: unknown) => unknown, init: unknown): [unknown, (a?: unknown) => void] => {
    const live = hoisted.live;
    if (live === null) return actual.useReducer(reduce as never, init as never) as unknown as [unknown, (a?: unknown) => void];
    const cell = slot(() => {
      const c = { value: init, dispatch: (_a?: unknown): void => undefined };
      c.dispatch = (a?: unknown): void => {
        c.value = reduce(c.value, a);
        live.dirty = true;
      };
      return c;
    });
    return [cell.value, cell.dispatch];
  };
  const hooks = { useCallback, useEffect, useMemo, useReducer, useRef, useState };
  return { ...actual, default: { ...actual, ...hooks }, ...hooks } as R;
}

/** A component under a live run. */
export interface Live {
  /** The element the component returned on its last render. */
  element(): React.ReactElement<Record<string, unknown>>;
  /** Render again, and run effects, until nothing more moves. */
  settle(): Promise<void>;
  unmount(): void;
}

/** Call `component` with its hooks kept in `hoisted`, running each effect whose dependencies moved. */
export function liveRun<P>(hoisted: LiveHolder, component: (props: P) => React.ReactNode, props: P): Live {
  const h: LiveRun = { slots: [], at: 0, dirty: false, pending: [] };
  const ran: ({ deps: readonly unknown[] | undefined; cleanup: (() => void) | undefined } | undefined)[] = [];
  let element: React.ReactElement<Record<string, unknown>> | null = null;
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
      if (before !== undefined && sameDeps(before.deps, effect.deps)) return;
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
