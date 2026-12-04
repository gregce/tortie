/**
 * Which project LISTS a session (Phase 379, build/p379/SPEC.md D15).
 *
 * THE OTHER MAC'S SESSIONS BELONG TO THIS MAC'S PROJECT. An Orchestrator
 * project is one project on two Macs. On the second Mac his sessions arrive
 * through Phase 378's listing, and on his Mac the second Mac's arrive through
 * the way back (D31); both are `share:<16 hex>:<id>` sessions whose pair names
 * the other Mac's door and the other Mac's folder, which no tab on this Mac
 * holds. Each carries `machine.shared.team`, THIS Mac's folder of the project,
 * so the dock, the strip, the tab's dot and badge, the attention counts, the
 * layout and focus list it in the local tab of that folder, as the mocks draw
 * (o5, o6, o8). An Orchestrator join has no tab of its own.
 *
 * ONE RULE, `sessionInProject`: the pair exactly as `sameTarget` over
 * `targetOfSession` has always decided it, OR a LOCAL target whose path is the
 * session's team folder, byte for byte. Never case-folded and never
 * normalised (Phase 274's rule, src/shared/workspace-target.ts): both sides are
 * strings this Mac stored.
 *
 * IT DECIDES WHERE A SESSION IS LISTED AND NOTHING ELSE. A verb never asks it.
 * Every verb still asks `isSharedSessionId` and the session's OWN machine, so a
 * team session listed in a local tab can never have a verb aimed at this Mac:
 * the pane reads and writes it through the other Mac's door, and main refuses
 * every lifecycle verb on it (`sessionActionGates`, D36). A session with no team
 * is listed exactly as before this phase, in every surface.
 *
 * Pure: it reads two fields of a session and two of a target. It imports
 * `./workspace-target` and nothing else.
 */

import { isLocalTarget, sameTarget, targetOfSession } from './workspace-target';

/**
 * This Mac's folder of the Orchestrator project a session belongs to, or null
 * for every session that is not a team session (every session a build before
 * this phase made among them). An empty string is no folder.
 */
export function teamFolderOf(session: { machine?: { shared?: { team?: string } } }): string | null {
  const team = session.machine?.shared?.team;
  return typeof team === 'string' && team.length > 0 ? team : null;
}

/**
 * Whether the project tab `target` names lists `session`: the pair as today, or
 * a local target whose path equals the session's team folder. A null target is
 * no tab, and lists nothing.
 */
export function sessionInProject(
  session: { projectPath: string; machine?: { id: string; shared?: { team?: string } } },
  target: { machineId: string; path: string } | null
): boolean {
  if (target === null) return false;
  if (sameTarget(targetOfSession(session), target)) return true;
  const team = teamFolderOf(session);
  return team !== null && isLocalTarget(target) && target.path === team;
}
