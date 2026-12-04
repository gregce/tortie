/**
 * The active project's SURFACES, derived once for every session surface that
 * renders them.
 *
 * Three components need the same answer to the same question — "what does this
 * project show, and which of it is selected?": the hoisted session tab strip
 * (top orientation), the terminal region, and the right-hand dock. Until
 * Phase 18 two of them carried a verbatim copy of the derivation, and the
 * copies had already drifted in one place: the dock resolved its selection
 * straight out of `activeSessionByProject`, so a remembered id belonging to a
 * session that had since ended left the dock with nothing selected while the
 * terminal happily fell back to the last session. One derivation, one answer.
 *
 * Nothing here reconciles or persists — the layout store owns that, and
 * TerminalRegion is the single caller that prunes (a hook called by three
 * components must not have three chances to write).
 *
 * PHASE 379 (build/p379/SPEC.md D15). Which sessions a project LISTS is
 * `sessionInProject` (src/shared/team.ts): the Phase 90.3 pair exactly as
 * before, OR, for a tab on this Mac, a session whose team folder is that tab's
 * folder. That second arm is the other Mac's sessions of an Orchestrator
 * project, which belong to this Mac's tab of the project as the mocks draw
 * them; a session with no team is listed exactly as it was. It decides where a
 * session is LISTED and nothing else: every verb still asks the session's own
 * id and machine, so a team session listed here is never aimed at this Mac.
 * The team's single surfaces come after this Mac's own (`teamLast`, in
 * ../state/layout.ts beside the actions that read the same order), so the
 * dock's own list is the head of this order and a drag measured against it
 * lands where it was dropped.
 */

import { useMemo } from 'react';
import type { Project, Session } from '@shared/types';
import { sessionInProject } from '@shared/team';
import { targetOfProject } from '@shared/workspace-target';
import { useApp } from '../state/store';
import { lastOwnSession } from '../state/sessions-slice';
import {
  deriveSurfaces,
  focusedLeafOf,
  layoutKeyForProject,
  surfaceOf,
  teamIdsOf,
  teamLast,
  useLayout
} from '../state/layout';
import type { Surface } from '../state/layout';

export interface ProjectSurfaces {
  /** The active project, or null when no tab is selected. */
  project: Project | null;
  /** Its sessions, in store order. */
  projectSessions: Session[];
  /** Tabs / rows: one per single session or split group, in layout order. */
  surfaces: Surface[];
  sessionsById: Map<string, Session>;
  /** The surface holding the selection (falls back to the last surface). */
  activeSurface: Surface | null;
  /** The focused leaf inside `activeSurface` ('' when there is none). */
  activeLeafId: string;
  /**
   * The selected session's id, ALWAYS resolved against sessions that exist —
   * a remembered id for a session that has gone falls back to the last one.
   */
  selectedId: string | null;
}

/**
 * The sessions a project tab lists, in store order (D15). Pure, so the dock,
 * the strip and the region read one answer and a test can ask it directly.
 */
export function sessionsOfProject(
  project: Pick<Project, 'path' | 'machineId'> | null,
  sessions: readonly Session[]
): Session[] {
  if (project === null) return [];
  const target = targetOfProject(project);
  return sessions.filter((x) => sessionInProject(x, target));
}

export function useProjectSurfaces(): ProjectSurfaces {
  const sessions = useApp((s) => s.sessions);
  const projects = useApp((s) => s.projects);
  const activeProjectId = useApp((s) => s.activeProjectId);
  const activeSessionByProject = useApp((s) => s.activeSessionByProject);
  const layouts = useLayout((s) => s.layouts);

  const project = useMemo(
    () => projects.find((p) => p.id === activeProjectId) ?? null,
    [projects, activeProjectId]
  );

  // PHASE 90.3. The PAIR, being the machine and the folder. A bare path
  // comparison put a session on another machine into a tab on this Mac whenever
  // the two folders had the same path. PHASE 379 (D15): the pair, or a team
  // session in its local tab, by the one rule every listing site asks.
  const projectSessions = useMemo(
    () => sessionsOfProject(project, sessions),
    [sessions, project]
  );

  const remembered =
    activeProjectId !== null
      ? activeSessionByProject[activeProjectId]
      : undefined;
  // Phase 379 (D15): with nothing remembered, this Mac's own last session, not
  // the other Mac's (../state/sessions-slice.ts `lastOwnSession`).
  const selected =
    projectSessions.find((x) => x.id === remembered) ??
    lastOwnSession(projectSessions) ??
    null;

  // Session ids as a stable string: the array identity changes on every store
  // update (status ticks, activity), the ID LIST is what the derivation
  // actually depends on.
  const sessionIdsKey = projectSessions.map((x) => x.id).join(',');
  // PHASE 379. Which of them are the other Mac's (D15), as a string for the
  // same reason: their singles are drawn last (../state/layout.ts `teamLast`).
  const teamIdsKey = [...teamIdsOf(projectSessions)].join(',');
  const surfaces = useMemo(
    () =>
      teamLast(
        deriveSurfaces(
          // Phase 38: layouts key by the project's path, which survives a
          // close and reopen. The project row's UUID does not. Phase 90.3 made
          // that key the target, so a folder on another machine keeps its own
          // record instead of sharing one with a local folder of the same path.
          project ? layouts[layoutKeyForProject(project)] : undefined,
          sessionIdsKey === '' ? [] : sessionIdsKey.split(',')
        ),
        new Set(teamIdsKey === '' ? [] : teamIdsKey.split(','))
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [layouts, project, sessionIdsKey, teamIdsKey]
  );

  const sessionsById = useMemo(
    () => new Map(projectSessions.map((x) => [x.id, x])),
    [projectSessions]
  );

  const activeSurface = surfaceOf(surfaces, selected?.id ?? null);
  const activeLeafId =
    activeSurface === null
      ? ''
      : focusedLeafOf(
          activeSurface,
          selected?.id ?? null,
          project ? layouts[layoutKeyForProject(project)] : undefined
        );

  return {
    project,
    projectSessions,
    surfaces,
    sessionsById,
    activeSurface,
    activeLeafId,
    selectedId: selected?.id ?? null
  };
}
