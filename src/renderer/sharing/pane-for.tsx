/**
 * THE ONE SWITCH between the two panes a session can be drawn in (Phase 378,
 * build/p378/SPEC.md D35).
 *
 * A session on this Mac, or on a machine Tortie signs in to, is a byte stream
 * Tortie attaches to: `TerminalPane`, unchanged by this phase. A session the
 * other Mac SHARED is the door's grid: ./SharedPane.tsx, which attaches
 * nothing. The terminal host and every leaf of a split ask this one switch, so
 * no surface can draw a shared session in the attaching pane (which would ask
 * main to attach an id main refuses) or a local one in the grid's.
 *
 * The shared pane is behind a lazy door (../lazy/door.ts, Phase 165), so a
 * launch that never opens a shared session parses none of it: its chunk is
 * fetched the first time a shared session is drawn, and for that frame or two
 * the pane's own ground is drawn in its place.
 */

import React from 'react';
import type { Session } from '@shared/types';
import { isSharedMachineId, isSharedSessionId } from '@shared/shared-projects';
import { TerminalPane } from '../terminal/TerminalPane';
import { lazyDoor } from '../lazy/door';

const door = lazyDoor(() => import('./SharedPane'));

/** Whether a session is one the other Mac shared: its id, or its machine's, says so. */
export function isSharedSession(session: Pick<Session, 'id' | 'machine'>): boolean {
  return isSharedSessionId(session.id) || isSharedMachineId(session.machine?.id);
}

export interface PaneForProps {
  session: Session;
  /** The active pane in the visible stack takes the keyboard. */
  focused: boolean;
}

/** The pane for one session: the shared grid's, or the attaching terminal's. */
export function PaneFor({ session, focused }: PaneForProps): React.JSX.Element {
  if (isSharedSession(session)) return <SharedPaneLazy sessionId={session.id} focused={focused} />;
  return <TerminalPane sessionId={session.id} status={session.status} focused={focused} />;
}

/** The shared pane through its door; the pane's ground while its chunk is on the way. */
function SharedPaneLazy({ sessionId, focused }: { sessionId: string; focused: boolean }): React.JSX.Element {
  const mod = door.use(true);
  if (mod === null) return <div className="gmux-terminal-pane" data-session-id={sessionId} />;
  return <mod.SharedPane sessionId={sessionId} focused={focused} />;
}
