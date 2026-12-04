/**
 * Toasts — the one surface the store speaks to the user through.
 *
 * The SENTENCES for durability and capture notices are not here: they live
 * in ./subscriptions with the event handlers that receive those notices,
 * because a sentence and the channel it arrives on belong to one owner.
 * This slice owns only the queue and its two verbs.
 *
 * PHASE 379 (build/p379/SPEC.md D28) gave a toast a second way to carry a
 * press: `actions`, at most two, drawn in order after `action`. An
 * Orchestrator Mac's join notice carries `Send keys` and `Remove` on it. The
 * one `action` every toast before it used stays exactly as it was, read and
 * drawn the same way, so no notice that does not ask for `actions` changes.
 */

import type { StateCreator } from 'zustand';
import type { AppState } from './app-state';

export type ToastKind = 'info' | 'success' | 'error';

/** One press a toast offers. Running it dismisses the toast. */
export interface ToastAction {
  label: string;
  run: () => void;
}

/** The most presses `actions` may carry: two buttons beside the text, no more (D28). */
export const TOAST_ACTIONS_MAX = 2;

export interface Toast {
  id: number;
  kind: ToastKind;
  text: string;
  sticky?: boolean;
  action?: ToastAction;
  /**
   * Phase 379 (D28): two presses, drawn after `action` in this order. Beyond
   * {@link TOAST_ACTIONS_MAX} the rest are not drawn: a toast has room for
   * two buttons beside its text.
   */
  actions?: readonly ToastAction[];
}

export interface NoticesSlice {
  toasts: Toast[];

  toast(kind: ToastKind, text: string, opts?: Partial<Toast>): void;
  dismissToast(id: number): void;
}

let toastSeq = 1;

export const createNoticesSlice: StateCreator<AppState, [], [], NoticesSlice> = (
  set,
  get
) => ({
  toasts: [],

  toast(kind, text, opts) {
    const id = toastSeq++;
    set((s) => ({ toasts: [...s.toasts, { id, kind, text, ...opts }] }));
    const sticky = opts?.sticky ?? kind === 'error';
    if (!sticky) {
      setTimeout(() => get().dismissToast(id), 5_000);
    }
  },

  dismissToast(id) {
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
  }
});
