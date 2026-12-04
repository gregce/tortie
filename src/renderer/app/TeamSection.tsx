/**
 * THE TEAM IN THE LIST (Phase 379, build/p379/SPEC.md D15 to D17; his brief's
 * G7, screens o3, o5, o6 and e1).
 *
 * An Orchestrator project is one project on two Macs, and each Mac's tab of it
 * lists the other Mac's sessions too (`sessionInProject`, src/shared/team.ts).
 * The dock draws them here, under its own rows, in two sections:
 *
 *   <the other Mac> n   its sessions, one row each, the dot hollow while it
 *                       does not answer; on his Mac, while the second Mac sets
 *                       itself up, the row `Setting up · <step> <percent>%`.
 *   Phases n            one row per phase a Mac holds, `<key> <stage>` and
 *                       the holder's badge (`MachineBadge`), its quiet `you`
 *                       form for this Mac's own; then the release row, `No
 *                       train` or `Train <stage>` with its holder's badge; then
 *                       `<n> files not read` when the folder held a file that
 *                       does not parse, each path and reason on its hover.
 *
 * WHAT IT READS AND WHAT IT WRITES. The team is main's (`sharing:team`, read
 * from the tree main last materialized, every label from THIS Mac's own
 * records, never a file), and the session rows are main's session list. It
 * writes NOTHING to the folder: no row takes, frees or notes, the Phases and
 * release rows have no gesture and no menu, and a session row only selects its
 * session, or opens that session's own menu, which for a session another Mac
 * shares is Phase 378's copy rows alone (`sessionMenuItems`). Every verb such a
 * row could reach asks the session's own id and machine, so none is ever aimed
 * at this Mac.
 *
 * QUIET (D17). While the other Mac does not answer, its session dots go
 * hollow and its badges lose their colour (the badge's own quiet form), as a
 * machine badge does for a machine that went quiet: the label still says who
 * holds a phase, and the colour no longer claims they can act on it. On
 * the SECOND Mac the release row adds `, as of HH:MM`: there the phases are a
 * copy of his hub, last known current at that minute. On his Mac it never does,
 * because the hub is his and what it says is never stale; the same fact decides
 * the strip over a local session's pane (../state/sharing-slice.ts
 * `teamWaitsHere`, drawn by ./TerminalRegion.tsx).
 *
 * THE WORDS are ../sharing/sharing-copy.ts's and no others (the brief's word
 * counts are the ceiling: 16 to 20 on o3, o5 and o6). Every colour is a token:
 * the section reuses the dock's own classes (the Shared with section's frame,
 * the session row, the status dot and the machine badge) and draws no new one.
 */

import React from 'react';
import type { SharedTeam, SharedTeamClaim } from '@shared/ipc';
import { MACHINE_DEFAULT_COLOR } from '@shared/machines';
import type { MachineColor } from '@shared/machines';
import type { Session, SessionMachine } from '@shared/types';
import { teamFolderOf } from '@shared/team';
import { effectiveStatusOf, useApp } from '../state/store';
import { teamWaitsHere, useSharing, useTeam } from '../state/sharing-slice';
import {
  NO_TRAIN,
  TEAM_PHASES,
  TEAM_YOU,
  asOfTail,
  filesNotRead,
  teamSetupLine,
  trainRow
} from '../sharing/sharing-copy';
import '../sharing/sharing.css';
import { AgentIcon, Codicon } from '../icons';
import { MachineBadge } from './MachineBadge';
import { sessionAriaLabel, sessionMenuItems, sessionTooltip } from './session-actions';
import { selectSessionByPointer } from './split/surface-dnd';
import { statusVisual } from './status';

/** The sessions of a tab's list that are the other Mac's: each carries its team folder (D15). */
export function teamSessionsOf(sessions: readonly Session[]): Session[] {
  return sessions.filter((s) => teamFolderOf(s) !== null);
}

/**
 * The machine a claim's badge draws. This Mac's own claim is the quiet `you`
 * form; the other Mac's is its label in its colour, quiet while it does not
 * answer. A colour is never chosen here: the other Mac's sessions carry the
 * one main gave it, and with none listed the house default stands.
 */
export function claimBadgeMachine(claim: SharedTeamClaim, answering: boolean, color: MachineColor): SessionMachine {
  return {
    id: claim.member,
    label: claim.you ? TEAM_YOU : claim.label,
    color,
    answering: claim.you ? false : answering,
    canRestore: false,
    restoreReason: null
  };
}

/** What the release row says (D17): `No train` or `Train <stage>`, with `, as of HH:MM` where takes wait. */
export function releaseText(team: SharedTeam, waits: boolean): string {
  const head = team.release === null ? NO_TRAIN : trainRow(team.release.stage);
  return waits ? `${head}${asOfTail(team.asOf)}` : head;
}

/** One row per file the folder dropped, as the hover of `<n> files not read`. */
export function droppedTitle(team: SharedTeam): string {
  return team.dropped.map((d) => `${d.path} · ${d.reason}`).join('\n');
}

function ClaimBadge({
  claim,
  answering,
  color
}: {
  claim: SharedTeamClaim;
  answering: boolean;
  color: MachineColor;
}): React.JSX.Element | null {
  const machine = claimBadgeMachine(claim, answering, color);
  return <MachineBadge machine={machine} className="srow-machine" title={machine.label} />;
}

/** One of the other Mac's sessions: it selects, and its menu is that session's own. */
function TeamSessionRow({
  session,
  quiet,
  selected,
  now
}: {
  session: Session;
  quiet: boolean;
  selected: boolean;
  now: number;
}): React.JSX.Element {
  const lastActivity = useApp((s) => s.lastActivity[session.id]);
  const status = effectiveStatusOf(session);
  const visual = statusVisual(status, session);
  // No listbox roles: the keyboard road is the session list above and the
  // strip, so these rows claim none they do not offer; the one in front says
  // so with `aria-current`.
  return (
    <li>
      <div
        aria-current={selected ? 'true' : undefined}
        aria-label={sessionAriaLabel(session, visual)}
        data-session-id={session.id}
        title={sessionTooltip(session, visual, lastActivity, now)}
        className={['srow', selected ? 'selected' : '', status === 'needs_input' ? 'attention' : '']
          .filter(Boolean)
          .join(' ')}
        onClick={() => selectSessionByPointer(session.id)}
        onContextMenu={(e) => {
          e.preventDefault();
          useApp.getState().setMenu({ x: e.clientX, y: e.clientY, items: sessionMenuItems(session, session.id) });
        }}
      >
        <AgentIcon agent={session.agent} size={16} className="srow-agent" />
        <span className="srow-name">{session.name}</span>
        <span className="srow-space" />
        <span className={`dot dot-${quiet ? 'none' : visual.dot}`} />
      </div>
    </li>
  );
}

export interface TeamSectionViewProps {
  team: SharedTeam;
  /** The other Mac's sessions this tab lists, in the list's order. */
  sessions: readonly Session[];
  /** The focused session's id, so its row draws selected. */
  selectedId: string | null;
  /** Whether a take made on this Mac waits (the second Mac, his Mac not answering). */
  waits: boolean;
  now: number;
}

/** The two sections as drawn, from everything they draw. Exported for p379-team.test.tsx (TM1 to TM3). */
export function TeamSectionView({ team, sessions, selectedId, waits, now }: TeamSectionViewProps): React.JSX.Element {
  const quiet = !team.other.answering;
  const color = sessions.find((s) => s.machine !== undefined)?.machine?.color ?? MACHINE_DEFAULT_COLOR;
  const dotOf = (kind: 'working' | 'idle'): string => `dot dot-${quiet ? 'none' : kind}`;
  return (
    <div data-slot="team" data-team-folder={team.folder}>
      <section className="dock-shared" aria-label={team.other.label} data-team-section="mac">
        <div className="dock-shared-head">
          <span>{team.other.label}</span>
          {sessions.length > 0 ? <span className="num">{sessions.length}</span> : null}
        </div>
        <ul className="dock-shared-list" aria-label={team.other.label}>
          {sessions.map((session) => (
            <TeamSessionRow
              key={session.id}
              session={session}
              quiet={quiet || session.machine?.answering === false}
              selected={session.id === selectedId}
              now={now}
            />
          ))}
          {team.setup !== null ? (
            <li className="dock-shared-row" data-team-row="setup">
              <span className={dotOf('working')} />
              <span className="dock-shared-name">{teamSetupLine(team.setup.step, team.setup.percent)}</span>
            </li>
          ) : null}
        </ul>
      </section>
      <section className="dock-shared" aria-label={TEAM_PHASES} data-team-section="phases">
        <div className="dock-shared-head">
          <span>{TEAM_PHASES}</span>
          {team.claims.length > 0 ? <span className="num">{team.claims.length}</span> : null}
        </div>
        <ul className="dock-shared-list">
          {team.claims.map((claim) => (
            <li key={claim.key} className="dock-shared-row" data-team-claim={claim.key}>
              <span className="num">{claim.key}</span>
              <span className="dock-shared-name">{claim.stage}</span>
              <ClaimBadge claim={claim} answering={!quiet} color={color} />
            </li>
          ))}
          <li className="dock-shared-row" data-team-row="release">
            <span className={dotOf(team.release === null ? 'idle' : 'working')} />
            <span className="dock-shared-name">{releaseText(team, waits)}</span>
            {team.release !== null ? <ClaimBadge claim={team.release} answering={!quiet} color={color} /> : null}
          </li>
          {team.dropped.length > 0 ? (
            <li className="dock-shared-row" data-team-row="dropped" title={droppedTitle(team)}>
              <Codicon name="warning" size="md" />
              <span className="dock-shared-name">{filesNotRead(team.dropped.length)}</span>
            </li>
          ) : null}
        </ul>
      </section>
    </div>
  );
}

/**
 * The team section for a tab on this Mac: null for a folder that is no
 * Orchestrator project on this Mac, so every other tab's dock is the dock it
 * was. `sessions` are the tab's listed sessions; the other Mac's are picked
 * out of them here.
 */
export function TeamSection({
  folder,
  sessions,
  selectedId,
  now
}: {
  folder: string;
  sessions: readonly Session[];
  selectedId: string | null;
  now: number;
}): React.JSX.Element | null {
  const team = useTeam(folder);
  const owner = useSharing((s) => s.owner);
  if (team === null) return null;
  return (
    <TeamSectionView
      team={team}
      sessions={teamSessionsOf(sessions)}
      selectedId={selectedId}
      waits={teamWaitsHere(owner, team)}
      now={now}
    />
  );
}
