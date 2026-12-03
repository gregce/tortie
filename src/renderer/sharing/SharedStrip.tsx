/**
 * THE STRIP OVER A SHARED SESSION'S PANE (Phase 378, build/p378/SPEC.md D37 to
 * D39), and the little the pane tells it.
 *
 * A tab whose project lives on another Mac's door draws ONE strip in the
 * region's bar slot, where `UnreachableBar` stands for a machine
 * (src/renderer/app/TerminalRegion.tsx `RegionBars`), and never that bar: its
 * sentence is about a machine Tortie signs in to, and this is a Mac that lets
 * this one read. The strip says one of three things, in the words of
 * ./sharing-copy.ts and no others:
 *
 *   - `<From> is not answering.` while the client says the door does not
 *     answer, or the pane's own last read came back with nothing; the pane
 *     keeps its last picture, and the strip's hover is that picture's time;
 *   - `Read and write.` once the owner raised this Mac in his Settings, or,
 *     in its place, the one sentence the last write or page was refused with
 *     (the owner's own words, carried on the answer);
 *   - `Read only. <From> has not let this Mac write.` otherwise, which is
 *     what a link gives, and what a level not answered yet reads as.
 *
 * READ FROM TWO PLACES AND NOTHING ELSE (D39): the session row main built from
 * the door's own sessions answer (`machine.shared.level`, D31, and
 * `machine.answering`, the client's state), and {@link useSharedPaneViews},
 * the one fact each mounted pane publishes about its own reads and writes. No
 * level is guessed from what the door happens to offer.
 *
 * Remote feels identical to local: nothing here explains that the session is
 * on another Mac beyond these three lines.
 */

import React from 'react';
import { create } from 'zustand';
import type { Session } from '@shared/types';
import { isSharedMachineId } from '@shared/shared-projects';
import { useApp } from '../state/store';
import { clockOf, STRIP_READ_WRITE, stripNotAnswering, stripReadOnly } from './sharing-copy';
import './shared-pane.css';

/** What one mounted shared pane says about itself. Memory only, gone with the pane. */
export interface SharedPaneView {
  /** Epoch ms the pane's reads started failing, or null while they answer. */
  readonly failedSince: number | null;
  /** Epoch ms of the picture the pane holds, or null before its first. */
  readonly lastAt: number | null;
  /** The one sentence the last refused write or page was answered with, or null. */
  readonly line: string | null;
}

const NO_VIEW: SharedPaneView = Object.freeze({ failedSince: null, lastAt: null, line: null });

interface SharedPaneViewsState {
  readonly views: Readonly<Record<string, SharedPaneView>>;
  /** Merge a pane's own facts. A field left out keeps its value. */
  patch(sessionId: string, next: Partial<SharedPaneView>): void;
  /** The pane unmounted: its facts go with it. */
  drop(sessionId: string): void;
}

/** Each mounted shared pane's facts, by session id. The strip reads them; the pane writes them. */
export const useSharedPaneViews = create<SharedPaneViewsState>((set) => ({
  views: {},
  patch(sessionId, next) {
    set((s) => {
      const was = s.views[sessionId] ?? NO_VIEW;
      const merged: SharedPaneView = { ...was, ...next };
      if (merged.failedSince === was.failedSince && merged.lastAt === was.lastAt && merged.line === was.line) return {};
      return { views: { ...s.views, [sessionId]: merged } };
    });
  },
  drop(sessionId) {
    set((s) => {
      if (s.views[sessionId] === undefined) return {};
      const views = { ...s.views };
      delete views[sessionId];
      return { views };
    });
  }
}));

/** One pane's facts, or the facts of a pane that has said nothing yet. */
export function viewOf(views: Readonly<Record<string, SharedPaneView>>, sessionId: string | null): SharedPaneView {
  return sessionId === null ? NO_VIEW : (views[sessionId] ?? NO_VIEW);
}

/** What the strip draws: its one sentence, and the hover a kept picture carries. */
export interface StripWords {
  readonly text: string;
  readonly title: string | null;
}

/**
 * THE STRIP'S WORDS, pure (D39): the session the strip speaks for, and its
 * pane's facts. Null when the session is not a shared one, so a caller draws
 * the bar it always drew.
 */
export function stripWordsFor(session: Session | null, view: SharedPaneView): StripWords | null {
  const machine = session?.machine;
  if (session === null || machine === undefined || !isSharedMachineId(machine.id)) return null;
  const from = machine.label;
  if (!machine.answering || view.failedSince !== null) {
    return { text: stripNotAnswering(from), title: view.lastAt === null ? null : clockOf(view.lastAt) };
  }
  const level = machine.shared?.level ?? null;
  if (level === 'read-write') return { text: view.line ?? STRIP_READ_WRITE, title: null };
  if (view.line !== null) return { text: view.line, title: null };
  return { text: stripReadOnly(from), title: null };
}

/**
 * The session the strip speaks for: the one the tab remembers as selected (a
 * split's focused leaf), as the region resolves it (../app/surfaces.ts), else
 * the tab's last. The level and the door are the join's, so any session of the
 * tab says the same of those; a refused write is the pane's own, so the
 * selected one's is said.
 */
export function stripSession(sessions: readonly Session[], remembered: string | undefined): Session | null {
  return sessions.find((one) => one.id === remembered) ?? sessions[sessions.length - 1] ?? null;
}

/** The strip itself, for the region's bar slot of a tab another Mac shared. */
export function SharedStrip({ sessions }: { sessions: readonly Session[] }): React.JSX.Element | null {
  const views = useSharedPaneViews((s) => s.views);
  const remembered = useApp((s) =>
    s.activeProjectId === null ? undefined : s.activeSessionByProject[s.activeProjectId]
  );
  const session = stripSession(sessions, remembered);
  const words = stripWordsFor(session, viewOf(views, session?.id ?? null));
  if (words === null) return null;
  return (
    <div className="shared-strip" role="status" {...(words.title === null ? {} : { title: words.title })}>
      <span className="shared-strip-text">{words.text}</span>
    </div>
  );
}
