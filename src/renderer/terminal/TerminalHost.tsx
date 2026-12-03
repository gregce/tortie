/**
 * TerminalHost — mounts TerminalPanes ONLY for visible sessions.
 *
 * Hidden sessions cost nothing (no xterm instance, no attach PTY — the
 * architecture's biggest scalability lever); switching sessions unmounts
 * one pane (detach) and mounts another (fresh attach + tmux redraw).
 *
 * Pure component: the app stream's store decides which sessions are
 * visible/focused and passes them down. In v1 exactly one session is
 * visible per project tab, but the host lays out any number as a column
 * (future splits).
 *
 * PHASE 378. Each visible session is drawn by `PaneFor`, the one switch
 * between the attaching pane and the pane that draws a session another Mac
 * SHARED from its door's grid (../sharing/pane-for.tsx). A session on this Mac
 * or a machine is drawn by `TerminalPane` exactly as before.
 */

import React from 'react';
import type { Session } from '@shared/types';
import { keyDisplay } from '@shared/keymap';
import { PaneFor } from '../sharing/pane-for';
import './terminal.css';

export interface TerminalHostProps {
  /** All known sessions (lookup source for the visible ids). */
  sessions: Session[];
  /** Sessions whose panes should exist right now (usually one). */
  visibleSessionIds: string[];
  /** Which visible pane owns the keyboard. */
  focusedSessionId?: string | null;
  /**
   * PHASE 378. The tab is a project another Mac shared: with no session
   * selected it draws its ground and no line about starting one, because a
   * shared tab starts nothing on this Mac (build/p378/SPEC.md D32).
   */
  shared?: boolean;
}

export function TerminalHost({
  sessions,
  visibleSessionIds,
  focusedSessionId = null,
  shared = false
}: TerminalHostProps): React.JSX.Element {
  const byId = new Map(sessions.map((s) => [s.id, s]));
  const visible: Session[] = [];
  for (const id of visibleSessionIds) {
    const session = byId.get(id);
    if (session) visible.push(session);
  }

  return (
    <div className="gmux-terminal-host" data-slot-owner="terminal">
      {visible.length === 0 && shared ? null : visible.length === 0 ? (
        <div className="gmux-terminal-empty">
          <div className="gmux-terminal-empty-title">No session selected</div>
          <div>
            Press {keyDisplay('session.new')} to start a new session.
          </div>
        </div>
      ) : (
        visible.map((session) => (
          <PaneFor
            key={session.id}
            session={session}
            focused={session.id === focusedSessionId}
          />
        ))
      )}
    </div>
  );
}
