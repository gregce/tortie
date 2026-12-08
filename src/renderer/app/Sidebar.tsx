/**
 * S3 — Sidebar (round 1): hosts ONE view at a time, chosen from the
 * activity bar — Source Control (branch header + Changes/History, the SCM
 * stream's components), Explorer (the tree stream's git-decorated file
 * tree), or Search (Phase 14: the ⌘⇧F content-search view). Sessions moved
 * OUT of the sidebar onto the terminal region (TerminalRegion tab strip /
 * SessionDock right list).
 *
 * The view header is the sidebar's slice of the 36px HEADER BAND (S1): the
 * SCM view's header IS <BranchHeader/> (already 36px with the shared
 * hairline); the Explorer view renders its own band header here and hides
 * FilesSection's internal 28px section header via CSS (app.css) so exactly
 * one hairline crosses the band.
 *
 * Tree decorations are fed FROM the SCM store's status list so the tree and
 * the Changes section can never disagree (Phase 4 integration).
 *
 * Phase 18 (item 1) — the sidebar SIZES itself against the live window, and
 * can be dragged shut. Three things make that generic rather than per-view,
 * and they are the reason a Context view (docs/research/29) will inherit all
 * of it for free:
 *
 *   - the resizer is a sibling of the view host, not part of any view;
 *   - the ceiling is a FUNCTION of the live window (chrome-geometry's
 *     `sidebarMaxWidth`), not the 400px constant it used to be, so a wide
 *     display gives the tree half the glass and a narrow one still leaves
 *     the terminal its floor;
 *   - dragging below the snap threshold calls `toggleSidebar` — the exact
 *     action the activity bar's icon calls — so "hidden" stays ONE truth and
 *     the icon's selected state, the View-menu radio and ⌘B cannot disagree
 *     with what is on screen (the Phase 14.7 lesson).
 *
 * The stored width is the user's INTENT and is never rewritten by a window
 * resize; what renders is `clampSidebarWidth(stored, liveWindow)`. Shrink the
 * window and grow it back and the chosen width returns exactly.
 *
 * PHASE 382 (build/p382/SPEC.md D26, D29). A project another Mac shared draws
 * the Explorer, and Source Control too once its owner shared its files and
 * history (`sharedViewIsBlank`, ../sharing/place.ts); Search, Context and
 * Architecture stay the empty view for every share. Its create buttons are off
 * and their hover is the share's one band, never a remote write sentence.
 */

import React, { useMemo, useRef } from 'react';
import { isSharedMachineId } from '@shared/shared-projects';
import { localPathOf, targetOfProject } from '@shared/workspace-target';
import { liveChromeGeometry, useApp } from '../state/store';
import {
  machineLabelFor,
  remoteWriteFolderIn,
  type RemoteWriteRefusal
} from '../state/machines-slice';
import {
  activityBarIsRow,
  activityBarRenderedWidth,
  clampSidebarWidth,
  dockRenderedWidth,
  projectsRenderedWidth,
  SIDEBAR_MIN,
  SIDEBAR_SNAP,
  useWindowWidth
} from '../state/chrome-geometry';
import { useGit } from '../state/git';
import { effectiveSidebarView } from '../state/sidebar-views';
// Phase 175. The Architecture switch, subscribed so the pane goes away in the
// same session the person turns the surface off.
import { useSettingsStore } from '../settings/settings-store';
import { useResizeHandle } from '../controls';
// PHASE 165. The five subjects are mounted through their lazy doors. Each
// door fetches its subject's chunk on the first show of that subject and
// renders the empty band, or nothing, for the frame or two it takes; the
// keyboard map, the menu and the activity rail reach the subjects' stores
// through leaves, so nothing they do waits for a chunk. The Explorer's band
// header is drawn here, from four leaf stores, which is why those four are
// imported from their own files rather than through the tree barrel.
import { ArchHeaderLazy, ArchViewLazy } from '../arch/lazy';
import { ContextHeaderLazy, ContextSectionLazy } from '../context/lazy';
import { BranchHeaderLazy, ScmSectionLazy } from '../scm/lazy';
import { SearchHeaderLazy, SearchSectionLazy } from '../search/lazy';
import { FilesSectionLazy } from '../tree/lazy';
import {
  densityHint,
  densityLabel,
  TREE_DENSITIES,
  useTreeDensity
} from '../tree/density';
import { canMutate } from '../tree/fs-ops-bridge';
import { useFileTree } from '../tree/store';
import { useTreeHandle } from '../tree/tree-handle';
import { Codicon } from '../icons';
// Phase 135. The same component App.tsx mounts as the 48px column. It is
// drawn here as a 36px row while the projects are on the left, and only
// one of the two is ever on screen.
import { ActivityBar } from './ActivityBar';
import { remoteWriteRefusedLabel } from '../machines/explorer';
// PHASE 382 (build/p382/SPEC.md D26, D29). A joined project's files, when the
// owner shared them, and the one sentence its write buttons carry.
import { sharedViewIsBlank, useSharedPlace } from '../sharing/place';
import { sharedFilesReadOnly } from '../sharing/sharing-copy';

/**
 * The machine a tab's folder is on, as a label, or null when it is this Mac.
 *
 * PHASE 90.3. One hook, read by the band and by the two create buttons, so the
 * sidebar answers "whose files are these" in exactly one place. It compares the
 * PAIR through `localPathOf` rather than looking at a path, which is the rule
 * Phase 90.1 put in `@shared/workspace-target` and the reason two projects with
 * the same path on two computers cannot be confused for each other.
 *
 * PHASE 336. `refused` is why Tortie will not change files in this project's
 * folder on that machine, or null when it will, asked of the project's own
 * root in `folder` mode. A project open on a confirmed machine is a folder
 * Tortie may write under, as a project open on this Mac is, so it is null for
 * every ordinary project and the two buttons behave as they do here.
 */
function useMachineWrite(): {
  label: string;
  refused: RemoteWriteRefusal | null;
  /** PHASE 382 (D26). A joined project: nothing here writes its files, ever. */
  shared: boolean;
} | null {
  const projects = useApp((s) => s.projects);
  const activeProjectId = useApp((s) => s.activeProjectId);
  const machineStates = useApp((s) => s.machineStates);
  const target = useMemo(
    () =>
      targetOfProject(projects.find((p) => p.id === activeProjectId) ?? null),
    [projects, activeProjectId]
  );
  if (target === null || localPathOf(target) !== null) return null;
  const folder = remoteWriteFolderIn(
    machineStates,
    projects,
    target.machineId,
    target.path,
    'folder'
  );
  return {
    label: machineLabelFor(machineStates, target.machineId),
    refused: 'refused' in folder ? folder.refused : null,
    shared: isSharedMachineId(target.machineId)
  };
}

/**
 * PHASE 382 (D26). The hover of a create button that is off: a joined
 * project's one sentence, which names the Mac its files are on, and never a
 * sentence of the remote face's write words; otherwise the face's own.
 */
function createRefusedTitle(machine: { label: string; refused: RemoteWriteRefusal; shared: boolean }): string {
  return machine.shared ? sharedFilesReadOnly(machine.label) : remoteWriteRefusedLabel(machine.refused, machine.label);
}

/*
 * PHASE 228 TOOK THE MACHINE BAND OFF EVERY VIEW. Phase 90.3 drew a two line
 * band, "Files live on X" and what Tortie does there, under the header of all
 * five views of a tab whose folder is on a machine, for research 54 finding 15.
 * The operator's rule of 2026-09-07 is that a remote tab feels almost identical
 * to a local one, and the tab already names the machine in the tab spine and
 * in the project header, so the band said it a third time in 26 words on every
 * view. Nothing replaces it; the sentences are gone from machines/project-tab.ts
 * and ../machines/__tests__/p228-off-the-face.test.ts pins that no component
 * draws them again.
 */

/**
 * Explorer view header — the band slice above the tree ([h:36], S3B).
 *
 * Six actions, in VS Code's order: the two that CREATE, then the four that
 * change how the tree is being looked at. New File / New Folder call the same
 * `TreeOps.newEntry` the context menu calls — the Phase 12.9
 * inline-rename-on-create flow, not a second one — and the mounted tree
 * decides where they land from the current selection (tree/header-actions.ts).
 *
 * Phase 47 added the fourth of those four, row spacing. It is a native menu
 * rather than a cycling button because there are three choices and a button
 * that cycles through three states cannot say what the next one will be.
 */
function ExplorerHeader(): React.JSX.Element {
  const refreshLoaded = useFileTree((s) => s.refreshLoaded);
  const setMenu = useApp((s) => s.setMenu);
  const density = useTreeDensity((s) => s.density);
  const setDensity = useTreeDensity((s) => s.setDensity);
  // Phase 12.9 item 4: the name filter lives inside @pierre/trees' shadow
  // root and opens by TYPING on a focused tree — a real gesture, and an
  // invisible one. This button is the discoverable half; the mounted tree
  // registers what it may call (tree/tree-handle.ts).
  const treeHandle = useTreeHandle((s) => s.handle);
  const filterOpen = useTreeHandle((s) => s.filterOpen);
  const expandedCount = useTreeHandle((s) => s.expandedCount);

  // An older preload without the mutation channels hides nothing here — it
  // DISABLES, because a create button that vanished would read as a missing
  // feature rather than as a build that cannot write files.
  //
  // PHASE 90.3 added the third condition. A tab whose folder was on another
  // machine had no write path at all, so both buttons were drawn off.
  //
  // PHASE 101 SPLIT THAT CONDITION IN TWO. A machine a person has confirmed a
  // folder for takes a new file, so the first button became pressable there.
  // New folder stayed off on every machine, because nothing in the product
  // made a folder on another computer.
  //
  // PHASE 102 BROUGHT THE SECOND BUTTON BACK ON. `dir-new` makes a folder on
  // that machine, so both buttons now read the same condition and both are
  // pressable on a machine that carried a confirmed folder. They are still two
  // constants, because they gate two different writes and a later round may
  // move one without the other.
  //
  // PHASE 336. The condition is now the project's own folder: pressable in a
  // project open on a confirmed machine, as on this Mac, with nothing asked.
  const machine = useMachineWrite();
  const machineRefused = machine?.refused ?? null;
  const canCreateFolder =
    treeHandle !== null && canMutate() && machineRefused === null;
  const canCreateFile =
    treeHandle !== null && canMutate() && machineRefused === null;

  const create = (kind: 'file' | 'dir'): void => {
    if (treeHandle === null) return;
    treeHandle.ops.newEntry(treeHandle.newEntryTarget(), kind);
  };

  const openDensityMenu = (e: React.MouseEvent): void => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMenu({
      x: rect.right - 8,
      y: rect.bottom + 2,
      // `ui:popupMenu` has no native check state — the ✓ prefix (with two
      // spaces aligning the rest) is the convention the branch menu set.
      items: TREE_DENSITIES.map((option) => ({
        label: `${option === density ? '✓ ' : '  '}${densityLabel(option)}`,
        sublabel: densityHint(option),
        run: (): void => {
          if (option !== density) setDensity(option);
        }
      }))
    });
  };

  return (
    <div className="view-header" data-slot="view-header">
      <span className="view-header-title">Explorer</span>
      <span className="view-header-spacer" />
      <button
        type="button"
        className="icon-btn view-header-action"
        aria-label="New file"
        title={
          machine === null || machineRefused === null
            ? 'New file'
            : createRefusedTitle({ ...machine, refused: machineRefused })
        }
        disabled={!canCreateFile}
        onClick={() => create('file')}
      >
        <Codicon name="new-file" size="lg" />
      </button>
      <button
        type="button"
        className="icon-btn view-header-action"
        aria-label="New folder"
        title={
          machine === null || machineRefused === null
            ? 'New folder'
            : createRefusedTitle({ ...machine, refused: machineRefused })
        }
        disabled={!canCreateFolder}
        onClick={() => create('dir')}
      >
        <Codicon name="new-folder" size="lg" />
      </button>
      <button
        type="button"
        className={`icon-btn view-header-action${filterOpen ? ' active' : ''}`}
        aria-label="Filter files by name"
        aria-pressed={filterOpen}
        title="Filter files by name"
        disabled={treeHandle === null}
        onClick={() => treeHandle?.toggleFilter()}
      >
        <Codicon name="filter" size="lg" />
      </button>
      <button
        type="button"
        className="icon-btn view-header-action"
        aria-label={`Row spacing: ${densityLabel(density)}`}
        aria-haspopup="menu"
        title={`Row spacing: ${densityLabel(density)}`}
        onClick={openDensityMenu}
      >
        <Codicon name="three-bars" size="lg" />
      </button>
      <button
        type="button"
        className="icon-btn view-header-action"
        aria-label="Refresh files"
        title="Refresh files"
        onClick={() => void refreshLoaded()}
      >
        <Codicon name="refresh" size="lg" />
      </button>
      <button
        type="button"
        className="icon-btn view-header-action"
        aria-label="Collapse all folders"
        title="Collapse all folders"
        // Nothing open is not an error, and not a click that quietly does
        // nothing either — the control simply has no work.
        disabled={treeHandle === null || expandedCount === 0}
        onClick={() => treeHandle?.collapseAll()}
      >
        <Codicon name="collapse-all" size="lg" />
      </button>
    </div>
  );
}

export function Sidebar(): React.JSX.Element {
  const projects = useApp((s) => s.projects);
  const activeProjectId = useApp((s) => s.activeProjectId);
  const viewByProject = useApp((s) => s.sidebarViewByProject);
  const storedWidth = useApp((s) => s.sidebarWidth);
  const setSidebarWidth = useApp((s) => s.setSidebarWidth);
  // The activity bar's own action, reused verbatim: drag-to-hide must land in
  // the identical state a click on the active view's icon produces.
  const toggleSidebar = useApp((s) => s.toggleSidebar);
  // The Context view's write verbs used to be read here by a hook called on
  // every render of every subject. Since Phase 165 the hook is called inside
  // the Context subject's own chunk (context/ContextSubject.tsx), so a launch
  // that never shows that subject never reaches the install and enable stores.

  // PHASE 63 read the constant rather than the literal here, for the reason
  // written at ActivityBar.tsx's copy of this line. PHASE 175 reads it through
  // `effectiveSidebarView`, because turning the Architecture switch off while
  // the Architecture view is the ACTIVE one has to put the pane away in the
  // same session, and the probe caught this copy still drawing it after the
  // rail mark and all three menu rows had gone. `archOn` is SUBSCRIBED, so
  // the flip re-renders the sidebar.
  const archOn = useSettingsStore((s) => s.settings.arch.enabled);
  const view = effectiveSidebarView(
    activeProjectId !== null ? viewByProject[activeProjectId] : undefined,
    archOn
  );

  const project = useMemo(
    () => projects.find((p) => p.id === activeProjectId) ?? null,
    [projects, activeProjectId]
  );
  /** PHASE 378 (D32). A tab another Mac shared: no view but the Explorer reads anything. */
  const shared = isSharedMachineId(project?.machineId);
  /**
   * PHASE 382 (D29). A joined project whose owner shared its files and
   * history: Source Control draws too, through the remote face. Search,
   * Context and Architecture stay the empty view they are for every share.
   */
  const sharedFiles = useSharedPlace(project?.machineId)?.files === true;
  const sharedBlank = sharedViewIsBlank(shared, sharedFiles, view);

  // One status source for the whole sidebar: the SCM store's list feeds the
  // tree's decorations (null → the tree fetches for itself, e.g. non-repo).
  //
  // PHASE 90.3. The lookup key is `localPathOf(target)` and never the project's
  // bare path. `useGit` holds git status read on THIS Mac, so a tab whose folder
  // is on another machine must find nothing here: a local repository at the same
  // path would otherwise decorate that machine's rows with this Mac's changes,
  // which is the wrong machine defect this phase exists to remove.
  //
  // PHASE 230. A remote tree draws decorations now, and they do not pass
  // through here: tree/FilesSection.tsx reads them from the remote Changes
  // store's entry for that machine and folder (scm/remote-changes.ts,
  // `remoteStatusFilesOf`). This guard is unchanged and still answers null.
  const localRepoPath = useMemo(
    () => localPathOf(targetOfProject(project)),
    [project]
  );
  const scmStatusFiles = useGit((s) => {
    if (localRepoPath === null) return null;
    const status = s.repos[localRepoPath]?.status;
    return status?.isRepo === true ? status.files : null;
  });

  const asideRef = useRef<HTMLElement | null>(null);

  // "At least 50% of the window", re-evaluated on every window resize through
  // the app's ONE resize subscription. Presentation clamps; the store keeps
  // what the user asked for.
  //
  // The ceiling also yields to whatever the session dock is occupying. That is
  // not bookkeeping: without it, half of a 1400px window plus a 320px dock
  // leaves the terminal 12 CSS pixels, and a 12px terminal is a live tmux pane
  // reflowed to two columns (chrome-geometry.ts, rule 2).
  const windowWidth = useWindowWidth();
  const orientation = useApp((s) => s.sessionOrientation);
  const dockCollapsed = useApp((s) => s.dockCollapsed);
  const dockWidth = useApp((s) => s.rightListWidth);
  const projectsPosition = useApp((s) => s.projectsPosition);
  const projectsCollapsed = useApp((s) => s.projectsCollapsed);
  const dockReserved = dockRenderedWidth(
    { orientation, dockCollapsed, dockWidth },
    windowWidth
  );
  // PHASE 129. The project rail takes width from the same row, so the
  // sidebar's ceiling has to yield to it exactly as it yields to the dock.
  // Without this term a 200px rail plus a 320px dock plus a 50% sidebar lays
  // the terminal out inside the reflow band, which is the failure the whole
  // budget exists to stop (chrome-geometry.ts, rule 2).
  const projectsReserved = projectsRenderedWidth(
    { projectsPosition, projectsCollapsed },
    windowWidth
  );
  // PHASE 135. The activity bar gives its 48px back while it is drawn as the
  // row inside this sidebar, so the ceiling has to know which shape it is in.
  // The sidebar is only mounted while it is visible, so the predicate here
  // reduces to "are the projects on the left", but it is written as the shared
  // function so the drawing below and the arithmetic here cannot disagree.
  const activityShape = { projectsPosition, sidebarVisible: true } as const;
  const activityRow = activityBarIsRow(activityShape);
  const activityReserved = activityBarRenderedWidth(activityShape);
  const renderedWidth = clampSidebarWidth(
    storedWidth,
    windowWidth,
    dockReserved,
    projectsReserved,
    activityReserved
  );

  const handle = useResizeHandle({
    anchor: 'left',
    panelRef: asideRef,
    width: renderedWidth,
    min: SIDEBAR_MIN,
    // A function, not a number: a window resize — or a dock collapsing —
    // MID-DRAG must move the ceiling under the drag rather than leave a stale
    // one behind.
    max: () => liveChromeGeometry().sidebarMax,
    onWidth: setSidebarWidth,
    snapAt: SIDEBAR_SNAP,
    onSnap: toggleSidebar,
    label: 'Resize sidebar'
  });

  return (
    <aside
      ref={asideRef}
      className={`sidebar sidebar-view-${view}`}
      data-slot="sidebar"
      style={{ width: renderedWidth, flexBasis: renderedWidth }}
    >
      {/* PHASE 135. The activity bar as a 36px row, FIRST, above every view's
          own header band, with the sidebar's own view header under it. It used
          to carry a bottom hairline that continued the project rail's band
          hairline across the window; Phase 284 drew both transparent with
          every other rule in the surround (activity-bar.css), so the row is
          still 36px and nothing under it moved. App.tsx draws the 48px column
          instead whenever this row is not drawn. */}
      {activityRow ? <ActivityBar variant="row" /> : null}
      {sharedBlank ? (
        // PHASE 378 (build/p378/SPEC.md D32). A project another Mac shared has
        // no folder here: Source Control, Search, Context and Architecture
        // each read one, so for such a tab they draw nothing and ask nothing.
        // The Explorer guards itself (tree/FilesSection.tsx). PHASE 382 (D29):
        // a share whose files the owner shared draws Source Control too,
        // through the remote face, which reads the owner's door through main.
        <div className="sidebar-view" data-view={view} tabIndex={-1} />
      ) : view === 'scm' ? (
        <div className="sidebar-view" data-view="scm" tabIndex={-1}>
          {/* Band: ⎇ branch · ↑↓ ahead/behind · refresh ([h:36], S3A). */}
          <BranchHeaderLazy />
          <div className="sidebar-rest">
            <ScmSectionLazy />
          </div>
        </div>
      ) : view === 'search' ? (
        // Phase 14. No `.sidebar-rest` wrapper: the results list IS the
        // scroller, and nesting it inside another one would give the view two
        // scrollbars and break the sticky "Show more" footer.
        <div className="sidebar-view" data-view="search" tabIndex={-1}>
          <SearchHeaderLazy />
          <SearchSectionLazy />
        </div>
      ) : view === 'context' ? (
        // Phase 22. It keeps `.sidebar-rest`, which is not cosmetic: that
        // wrapper is the element zoom.css binds `--zoom-context` to and the
        // element the zoom shot-probe looks for, so the view zooms with the
        // same one-line rule Explorer and Source Control use rather than with
        // Search's exception.
        <div className="sidebar-view" data-view="context" tabIndex={-1}>
          <ContextHeaderLazy />
          <div className="sidebar-rest">
            {/* SEAM 3, closed. The door mounts the section WITH its actions
                object, built by context/ContextSubject.tsx inside the chunk,
                so the write verbs are in the row menus. Phase 22 shipped this
                with nothing, so no user could install, remove or update a
                skill from the app. */}
            <ContextSectionLazy />
          </div>
        </div>
      ) : view === 'arch' ? (
        // Phase 63. It keeps `.sidebar-rest` for the reason Context keeps it:
        // that wrapper is the element zoom.css binds `--zoom-arch` to, so the
        // view zooms with the same one line rule Explorer, Source Control and
        // Context use rather than with Search's exception.
        <div className="sidebar-view" data-view="arch" tabIndex={-1}>
          <ArchHeaderLazy />
          <div className="sidebar-rest">
            <ArchViewLazy />
          </div>
        </div>
      ) : (
        <div className="sidebar-view" data-view="explorer" tabIndex={-1}>
          <ExplorerHeader />
          <div className="sidebar-rest">
            {/* Decorations fed from the SCM store's status list. */}
            <FilesSectionLazy
              {...(scmStatusFiles !== null
                ? { statusFiles: scmStatusFiles }
                : {})}
            />
          </div>
        </div>
      )}

      {/* Outside the view switch on purpose: every view the sidebar will ever
          host gets the same edge, with no per-view wiring. */}
      <div
        className={`sidebar-resizer${handle.dragging ? ' dragging' : ''}`}
        {...handle.props}
      />
    </aside>
  );
}
