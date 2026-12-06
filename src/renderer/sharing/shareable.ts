/**
 * Which open projects can be shared from this Mac, and the press that picks one
 * (Phase 379.3, build/p3793/SPEC.md D6 to D10).
 *
 * THE RULE, DECLARED ONCE (D7). A project can be shared from here when its
 * folder is on THIS Mac and it is not a project this Mac joined: a folder on
 * another machine, or a joined one, is not his to share. A tab's own menu
 * (`projectTabMenuItems` in ../app/Titlebar.tsx), the File menu's Share
 * Project… (`share-project` in ../app/menu-actions.ts) and Settings, Shared
 * Projects' `Share a Project…` all ask `canShareProject`, so the three cannot
 * come to disagree. A joined project's `machineId` is `share:<id>`, which is
 * already not this Mac; the second clause is the rule said outright.
 *
 * THE PRESS READS AT THE PRESS (D6, D8). `pressShareProject` reads the open
 * projects (`projects.list()`, main's own memory: no other computer is asked)
 * when the button is pressed and never before, keeps the ones the rule keeps,
 * and asks for a NATIVE menu of them through `ui:popupMenu` (the house's
 * Settings pattern, `pressMachineMore` in ../settings/MachineRow.tsx). It draws
 * nothing itself: it answers one of five outcomes and the page acts on it. The
 * project it answers is one of the list it built the menu from, never read
 * again.
 *
 * THIS MODULE IMPORTS NO STORE: not the app store, not the sharing slice, not
 * the bridge. The Settings window draws its own page and must not pull in the
 * main window's state; the host is handed in.
 */

import type { InstalledGmuxApi, PopupMenuItem } from '@shared/ipc';
import { isSharedMachineId } from '@shared/shared-projects';
import type { Project } from '@shared/types';
import { isLocalTarget, targetOfProject } from '@shared/workspace-target';

/** Whether a project can be shared from this Mac: its folder is here, and this Mac did not join it (D7). */
export function canShareProject(project: Pick<Project, 'path' | 'machineId'>): boolean {
  return isLocalTarget(targetOfProject(project)) && !isSharedMachineId(project.machineId);
}

/**
 * The menu's rows (D8): the projects `canShareProject` keeps, in the list's
 * order (main's), named as their tabs are. Two kept projects of one name each
 * show their folder under the name, so the two rows are never alike.
 */
export function shareMenuItems(projects: readonly Project[]): PopupMenuItem[] {
  const kept = projects.filter(canShareProject);
  const named = new Map<string, number>();
  for (const project of kept) named.set(project.name, (named.get(project.name) ?? 0) + 1);
  return kept.map((project) =>
    (named.get(project.name) ?? 0) > 1
      ? { id: project.id, label: project.name, sublabel: project.path }
      : { id: project.id, label: project.name }
  );
}

/** What one press came to. The page draws from it; this module draws nothing. */
export type ShareProjectOutcome =
  | { kind: 'unsupported' }
  | { kind: 'unread' }
  | { kind: 'none' }
  | { kind: 'dismissed' }
  | { kind: 'picked'; project: Project };

/** The two bridge members the press reaches. */
export type ShareProjectHost = Pick<InstalledGmuxApi, 'projects' | 'popupMenu'>;

/**
 * One press of `Share a Project…` (D8). `at` is the button's bottom left
 * corner, where the menu opens. `still`, when handed, is asked once the list
 * has answered: a page that went away meanwhile gets no menu (`dismissed`).
 */
export async function pressShareProject(
  host: ShareProjectHost | undefined,
  at: { x: number; y: number },
  still?: () => boolean
): Promise<ShareProjectOutcome> {
  if (host === undefined || typeof host.projects?.list !== 'function' || typeof host.popupMenu !== 'function') {
    return { kind: 'unsupported' };
  }
  let list: Project[];
  try {
    list = await host.projects.list();
  } catch {
    return { kind: 'unread' };
  }
  if (!Array.isArray(list)) return { kind: 'unread' };
  const kept = list.filter(canShareProject);
  const items = shareMenuItems(kept);
  if (items.length === 0) return { kind: 'none' };
  if (still !== undefined && !still()) return { kind: 'dismissed' };
  let picked: string | null;
  try {
    picked = await host.popupMenu({ x: Math.round(at.x), y: Math.round(at.y), items });
  } catch {
    return { kind: 'dismissed' };
  }
  if (picked === null || !items.some((item) => item.id === picked)) return { kind: 'dismissed' };
  const project = kept.find((p) => p.id === picked);
  return project === undefined ? { kind: 'dismissed' } : { kind: 'picked', project };
}
