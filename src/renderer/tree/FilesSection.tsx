/**
 * S3 — "Files" sidebar section: sticky header (▸/▾ collapse persisted per
 * project, refresh accessory on hover) over the virtualized, git-decorated
 * file tree of the active project. Takes the sidebar space remaining under
 * Sessions and Changes.
 *
 * INTEGRATOR: replace `<div data-slot="tree" />` in app/Sidebar.tsx with
 * `<FilesSection />` (import from '../tree'). Optional `statusFiles` prop
 * feeds decorations from the SCM store's status list instead of this
 * module's own git:status fetcher (see git-status.ts).
 *
 * ## PHASE 90.3 — a folder on another machine now lists rows
 *
 * Phase 90.1 said the files were elsewhere and drew nothing. This section now
 * draws the tree for that tab too, and adds ONE line under the header saying
 * when the folder was read and that Refresh reads it again. Every sentence
 * comes from src/renderer/machines/explorer.ts, which is where the machine
 * vocabulary audit reads them; this module writes none of its own.
 *
 * THERE IS NO TIMER FOR A REMOTE TAB, and the repository watcher is not
 * subscribed for one either, because that watcher reports paths on THIS Mac.
 * PHASE 230. What re-reads a machine is the one hook every remote view shares,
 * ../machines/use-remote-reread.ts: once when the machine starts answering
 * over a refused read, when this section is opened or its tab activated, when
 * the window regains focus, and when one of Tortie's own writes lands over
 * there. Refresh is still the press that reads on demand.
 *
 * ## PHASE 378 — a tab another Mac shared draws nothing
 *
 * A project another Mac SHARED (its machine id begins `share:`) has no folder
 * here (build/p378/SPEC.md D32): the door it came through serves sessions and
 * never files, and its id names no machine. The section asks that FIRST: it is
 * no remote tab (no label, write folder, decoration read or re-read), the tree
 * store holds the root and lists nothing (./store.ts `readsNothing`), no
 * sentence is drawn under the header, and Refresh is off.
 *
 * ## PHASE 382 — unless its owner shared its files and history
 *
 * A Sessions join whose owner ticked Files and history (build/p382/SPEC.md
 * D19, D26, D29) is drawn with the remote face above: its rows come from one
 * `machines:listTree` that main hands to the owner's door, the machine's label
 * is the join's From, and its decorations are the owner's working changes. The
 * rows are read only (`TreeRemote.shared`: no verb that writes, no Copy Path,
 * no drop) and the menu ends with the share's one sentence,
 * `sharedFilesReadOnly`, never a sentence of the remote face's write words. A
 * join with no files reads nothing, exactly as before.
 */

import React, { useEffect, useMemo, useState } from 'react';
import { REMOTE_TREE_MAX_ENTRIES } from '@shared/ipc';
import type { GitFileStatus } from '@shared/types';
import { isSharedMachineId } from '@shared/shared-projects';
import {
  isLocalTarget,
  localPathOf,
  sameTarget,
  targetKey,
  targetOfProject
} from '@shared/workspace-target';
import { useApp } from '../state/store';
// Phase 232. The one action under the sentence for a machine that did not
// answer; it draws nothing unless the link reads quiet.
import { confirmChangedLine } from '../machines/confirm-action';
import { MachineConfirmAction } from '../app/MachineConfirmAction';
import { MachinePrepareAction } from '../app/MachinePrepareAction';
import { onRepoChanged } from '../state/repo-changed';
import {
  remoteTreeDenied,
  remoteTreeMissingBody,
  remoteTreeMissingTitle,
  remoteTreeNotAFolder,
  remoteTreeNoTrash,
  remoteTreeNotConnected,
  remoteTreeTruncated,
  remoteTreeUnreachable,
  remoteWriteRefusedLabel
} from '../machines/explorer';
import {
  machineLabelFor,
  remoteWriteFolderIn
} from '../state/machines-slice';
import { useRemoteReread } from '../machines/use-remote-reread';
import { useSharedPlace } from '../sharing/place';
import {
  remoteChangesAvailable,
  remoteStatusFilesOf,
  useRemoteChanges
} from '../scm/remote-changes';
import type { RereadHeld } from '../machines/reread';
import { Codicon } from '../icons';
import { useTreeDensity } from './density';
import { useTreeGitStatus } from './git-status';
import { useTreeIgnored } from './ignored';
import { sharedTreeRemote, useFileTree } from './store';
import { useTreeHandle } from './tree-handle';
import { FileTree } from './FileTree';
import './tree.css';

// PHASE 165. The Phase 90.1, 90.3 and 154 harness hooks used to be registered
// here at module scope, because this module was the one the Explorer always
// loaded. The Explorer is lazy now and it is not the default subject, so a
// module scope call here would never run on a launch that showed Source
// Control. They are installed by src/renderer/app/probe-registry.ts, on
// harness launches only.

// Collapse persistence (spec: "collapse state persists per project").
const LS_COLLAPSED = 'gmux.filesCollapsed';

/** PHASE 230. One empty list, so a tree with no decorations keeps one prop. */
const NO_STATUS: readonly GitFileStatus[] = [];

function loadCollapsedMap(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(LS_COLLAPSED);
    return raw === null ? {} : (JSON.parse(raw) as Record<string, boolean>);
  } catch {
    return {};
  }
}

function saveCollapsed(projectId: string, collapsed: boolean): void {
  try {
    const map = loadCollapsedMap();
    map[projectId] = collapsed;
    localStorage.setItem(LS_COLLAPSED, JSON.stringify(map));
  } catch {
    /* cosmetic only */
  }
}

/** Three shimmer lines (60/80/40%) — skeleton, not spinner (OPERATE). */
function TreeSkeleton(): React.JSX.Element {
  return (
    <div className="files-skeleton" aria-hidden="true">
      <span style={{ width: '60%' }} />
      <span style={{ width: '80%' }} />
      <span style={{ width: '40%' }} />
    </div>
  );
}

export interface FilesSectionProps {
  /**
   * Optional external decoration source (the SCM store's status list).
   * When provided, this section never fetches git:status itself.
   */
  statusFiles?: readonly GitFileStatus[];
}

export function FilesSection({
  statusFiles
}: FilesSectionProps): React.JSX.Element {
  const projects = useApp((s) => s.projects);
  const activeProjectId = useApp((s) => s.activeProjectId);

  const machineStates = useApp((s) => s.machineStates);

  const project = useMemo(
    () => projects.find((p) => p.id === activeProjectId) ?? null,
    [projects, activeProjectId]
  );

  /**
   * The pair the four sidebar stores are keyed on (Phase 90.1).
   *
   * It is composed once per project change rather than per render, and the
   * stores compare it by value anyway, so a fresh but equal object costs
   * nothing.
   */
  const target = useMemo(() => targetOfProject(project), [project]);
  /** The path this Mac may read, or null for a project on another machine. */
  const localPath = localPathOf(target);
  /** PHASE 378 (D32). A tab another Mac shared: no folder here, and nothing is read. */
  const shared = target !== null && isSharedMachineId(target.machineId);
  /**
   * PHASE 382 (D19, D29). A shared tab whose owner shared its files: drawn as
   * a folder on another machine, read only. Main learns it when the tab opens.
   */
  const place = useSharedPlace(target?.machineId);
  const sharedFiles = shared && place?.files === true;
  /**
   * PHASE 90.3. The machine this tab's files are on, with the two strings the
   * tree needs, or null for a folder on this Mac.
   *
   * The label is that machine's own label and never a name Tortie chose. Both
   * strings are composed in presentation.ts, so this module writes neither.
   */
  const remote = useMemo(() => {
    if (target === null || isLocalTarget(target)) return null;
    // PHASE 378 (D32). A shared tab is no machine's folder.
    if (isSharedMachineId(target.machineId)) {
      // PHASE 382 (D26). Unless its owner shared the files: then it is read
      // as one, with the join's From for its label, no folder Tortie writes
      // under, and the share's one sentence at the end of its menu.
      return sharedTreeRemote(target.machineId, place);
    }
    const label = machineLabelFor(machineStates, target.machineId);
    // PHASE 101. The folder Tortie may change files under on that machine, or
    // null. It decides which of the two notes the menu ends with, and PHASE
    // 102 made it decide three verbs on that menu rather than one, being New
    // File, New Folder and Rename. PHASE 336 made it the open project holding
    // this tree's root, asked in `folder` mode because the root itself is a
    // folder those verbs work in. Main decides every write again, so this
    // copy is presentational.
    const folder = remoteWriteFolderIn(
      machineStates,
      projects,
      target.machineId,
      target.path,
      'folder'
    );
    const writeFolder = 'refused' in folder ? null : folder.folder;
    return {
      machineId: target.machineId,
      label,
      writeFolder,
      // PHASE 229 gave the short menu the same sentence the disabled New file
      // and New folder buttons carry. PHASE 336 made it say which folders
      // Tortie changes files in, rather than sending a person to Settings,
      // and the long menu's note the one verb that is still absent. Both are
      // label forms, read before any action, so neither says that nothing was
      // changed.
      readOnlyNote:
        'refused' in folder
          ? remoteWriteRefusedLabel(folder.refused, label)
          : remoteTreeNoTrash(label)
    };
  }, [target, machineStates, projects, place]);

  /**
   * PHASE 235, item 4. The sentence for a machine whose details changed, or
   * null. Read once here so the memo below and its dependency list ask for it
   * in one place.
   */
  const confirmChanged = useMemo(
    () =>
      remote === null ? null : confirmChangedLine(machineStates, remote.machineId),
    [remote, machineStates]
  );

  const root = useFileTree((s) => s.root);
  const rootLoaded = useFileTree((s) => s.rootLoaded);
  const rootError = useFileTree((s) => s.rootError);
  const bridgeMissing = useFileTree((s) => s.bridgeMissing);
  const remoteRead = useFileTree((s) => s.remote);
  const setRoot = useFileTree((s) => s.setRoot);
  const refreshLoaded = useFileTree((s) => s.refreshLoaded);

  const storeFiles = useTreeGitStatus((s) => s.files);
  /**
   * PHASE 230. The decorations for a folder on a machine come from the
   * remote Changes store's entry for THIS target, and from nothing else.
   * `remoteStatusFilesOf` says why that keeps the Phase 90.3 guard, and what
   * it does not carry. The entry is read once here for the target, so a
   * re-read that changes nothing re-renders nothing.
   */
  const remoteEntry = useRemoteChanges((s) =>
    remote === null || target === null
      ? null
      : (s.byTarget[targetKey(target)] ?? null)
  );
  const rereadChanges = useRemoteChanges((s) => s.reread);
  const remoteStatusFiles = useMemo(
    () =>
      remoteEntry === null || target === null
        ? NO_STATUS
        : remoteStatusFilesOf(remoteEntry, target.path),
    [remoteEntry, target]
  );
  const isRepo = useTreeGitStatus((s) => s.isRepo);
  const setRepo = useTreeGitStatus((s) => s.setRepo);
  const refreshStatus = useTreeGitStatus((s) => s.refresh);
  const applyExternal = useTreeGitStatus((s) => s.applyExternal);

  // Phase 47 item 1: what the repository ignores. The set is remembered per
  // path, so a .gitignore edit has to throw it away rather than add to it.
  const invalidateIgnored = useTreeIgnored((s) => s.invalidate);
  // Phase 47 item 3: row spacing. The tree's key includes it, because
  // @pierre/trees captures density at construction and has no setter.
  const density = useTreeDensity((s) => s.density);

  const [collapsed, setCollapsed] = useState(false);

  /** True when the SCM store feeds decorations (this module never fetches). */
  const externalStatus = statusFiles !== undefined;

  // Follow the active project.
  useEffect(() => {
    void setRoot(target);
    // Under an external decoration source this section normally never touches
    // the git store, because the SCM store feeds it. A target on another
    // machine is the exception, and it has to be: the SCM store reads this Mac
    // only, so it has nothing to feed and the old decorations would sit there
    // under the new machine's badge. `setRepo` re-targets and clears, and
    // fetches nothing because the target is not local.
    if (!externalStatus || localPath === null) {
      void setRepo(target);
    }
    setCollapsed(
      project ? (loadCollapsedMap()[project.id] ?? false) : false
    );
    // statusFiles handled by the effect below when external.
    // PHASE 382 (D19): `sharedFiles` too, so a share whose files main learned
    // once its tab opened is taken again and read (./store.ts `setRoot`).
  }, [project, target, localPath, setRoot, setRepo, externalStatus, sharedFiles]);

  /**
   * PHASE 90.3 FIX ROUND, LIFTED BY PHASE 230. One more read the moment that
   * machine starts answering, and a read at the three other moments a person
   * would expect one.
   *
   * THE BUG THE FIRST MOMENT CLOSES, with the numbers. On a cold boot with a
   * remote tab active the window is drawn before any machine has answered.
   * Measured on 2026-08-19: the link read `quiet` at 1 ms, the Explorer's
   * first read was refused, the section drew the sentence saying Tortie is
   * not connected to that machine, and the link read `connected` at 504 ms.
   * Nothing re-read the folder, so the same sentence and zero rows were still
   * on screen at 44,694 ms. Pressing Refresh fixed it in 200 ms.
   *
   * The eight lines that closed it lived here and in scm/ScmSection.tsx, and
   * research 85 section 4.1 measured the five views that did not carry them.
   * They live in ../machines/reread.ts now and every remote view reads
   * through ../machines/use-remote-reread.ts. This section folds the tree
   * store's one remote slot into the hook's four words: nothing asked until
   * the store's root is this tab's target, in flight while the listing is on
   * the wire, refused for a link shaped answer, and answered for everything
   * the machine itself said, including that the folder is missing, which is
   * an answer asking again would repeat.
   *
   * THE READ is the Refresh button's own remote arm, being the one call to
   * that machine followed by the reconcile Phase 155 added, so a row the
   * re-read found is drawn for the same reason a pressed Refresh draws it.
   * The Explorer names itself `explorer` so the re-read tree/tree-ops.ts
   * already runs after its own folder and rename is not run twice.
   */
  const remoteHeld = useMemo((): RereadHeld => {
    if (remote === null || target === null || remoteRead === null) {
      return 'none';
    }
    if (!sameTarget(root, target)) return 'none';
    if (remoteRead.loading) return 'reading';
    if (
      remoteRead.status === 'unreachable' ||
      remoteRead.status === 'notConnected'
    ) {
      return 'refused';
    }
    return 'answered';
  }, [remote, target, root, remoteRead]);

  useRemoteReread({
    target: remote === null ? null : target,
    held: remoteHeld,
    active: !collapsed,
    writes: ['file'],
    self: 'explorer',
    read: () => {
      // PHASE 230. The rows and their decorations, which is what the local
      // section reads on a watcher tick too (refreshLoaded and refreshStatus
      // below). The decorations read is the one the Changes group runs, over
      // the same entry, and it clears none of that group's sentences.
      void Promise.all([
        refreshLoaded(),
        target === null ? Promise.resolve() : rereadChanges(target)
      ]).finally(() => {
        useTreeHandle.getState().handle?.reconcile();
      });
    }
  });

  // PHASE 230. The decorations' first read, once per target. The local tree's
  // status is read for the active project whatever view is up, so the remote
  // tree's is too, rather than only once Source control has been opened. The
  // store reads once and never on a clock; a target it already holds costs
  // nothing.
  const remoteId = remote === null ? null : remote.machineId;
  useEffect(() => {
    if (remoteId === null || target === null) return;
    if (!remoteChangesAvailable()) return;
    useRemoteChanges.getState().ensure(target);
  }, [remoteId, target]);

  // External decoration source (SCM store) — no fetching. The store drops a
  // target that is not local, because the SCM store reads this Mac only.
  useEffect(() => {
    if (statusFiles !== undefined && localPath !== null && target !== null) {
      applyExternal(target, statusFiles);
    }
  }, [statusFiles, target, localPath, applyExternal]);

  // Refresh listings + decorations when the repo changes on disk
  // (git:changed fires on worktree/index/HEAD changes — branch flips too).
  useEffect(() => {
    // No subscription at all for a project on another machine. The watcher
    // reports paths on this Mac, so a path it sends can only ever be about a
    // folder this tab is not showing.
    if (localPath === null) return;
    // The 150 ms coalescing window (checkout touches many files) is now the
    // renderer-wide one in state/repo-changed.ts, which every other surface
    // shares — so the tree, Changes, History and the editor all repaint in
    // the same tick instead of over 150 ms of visible disagreement.
    return onRepoChanged((repoPath) => {
      if (repoPath !== localPath) return;
      void refreshLoaded();
      invalidateIgnored();
      if (!externalStatus) void refreshStatus();
    });
  }, [
    localPath,
    refreshLoaded,
    refreshStatus,
    externalStatus,
    invalidateIgnored
  ]);

  const toggleCollapsed = (): void => {
    setCollapsed((prev) => {
      const next = !prev;
      if (project) saveCollapsed(project.id, next);
      return next;
    });
  };

  const refresh = (): void => {
    // PHASE 155. Re-reading the folders is only half of a refresh, and it was
    // the half that already worked. The rows come from a diff against a
    // baseline of what the model is believed to hold, and a baseline that has
    // drifted starves that diff for good: he pressed this button on a file
    // that was on disk and in the store, and nothing moved. So the press
    // re-reads the folders AND then makes the rows agree with them, whatever
    // either side believed a moment ago.
    void refreshLoaded().finally(() => {
      useTreeHandle.getState().handle?.reconcile();
    });
    // PHASE 90.3. A tab on another machine has no ignore set to distrust and no
    // git status on this Mac to re-read, so Refresh there is exactly one call
    // to that machine and nothing else.
    if (remote !== null) return;
    invalidateIgnored();
    if (!externalStatus) void refreshStatus();
  };

  /**
   * PHASE 90.3. The refusal a machine answered with, drawn as its sentence, or
   * null when the folder was read.
   *
   * `notConnected` covers a preload with no `machines.listTree` as well as a
   * machine Tortie is not signed in to, and both are true to a person: Tortie
   * is not connected to that machine, so it cannot read that folder.
   */
  const remoteRefusal = useMemo((): React.ReactNode => {
    if (remote === null || remoteRead === null) return null;
    const label = remote.label;
    const at = remoteRead.root;
    // PHASE 235, item 4. WHICH sentence, never how many. A machine whose
    // details changed answers ssh perfectly well and was never asked, so
    // "Tortie is not connected" and "did not answer" are both false about it.
    // The swap happens only where a sentence was going to be drawn anyway, so
    // Phase 230's rule that a stale view keeps its rows and says nothing over
    // them is untouched, and the remote face gains no sentence.
    switch (remoteRead.status) {
      case 'ok':
        return null;
      case 'missing':
        return (
          confirmChanged ?? (
            <>
              {remoteTreeMissingTitle(label)}
              <br />
              {remoteTreeMissingBody(at)}
            </>
          )
        );
      case 'notdir':
        return confirmChanged ?? remoteTreeNotAFolder(at, label);
      case 'denied':
        return confirmChanged ?? remoteTreeDenied(at, label);
      case 'unreachable':
        // PHASE 230. THE STALE SENTENCE BECOMES NOTHING. A re-read the link
        // refused after a good read leaves the rows on screen and draws no
        // sentence over them, the way a local Explorer keeps its rows, and
        // the shared hook reads again when the machine starts answering.
        // `readAt` is null until the first good read lands, so a folder that
        // was never read still says so.
        return remoteRead.readAt === null
          ? (confirmChanged ?? remoteTreeUnreachable(label))
          : null;
      case 'notConnected':
        return remoteRead.readAt === null
          ? (confirmChanged ?? remoteTreeNotConnected(label))
          : null;
    }
  }, [remote, remoteRead, confirmChanged]);

  /**
   * PHASE 90.3. The one line that says the answer was capped.
   *
   * It stays because it names a list on screen that was cut, which is the
   * Phase 99 defect. PHASE 228 LEFT THE READ-AT CLOCK BESIDE IT AS THE ONE
   * SHORT LINE, and PHASE 230 TOOK THE CLOCK OFF, because this section reads
   * again by itself when it is looked at and a local Explorer carries none.
   */
  const readLine =
    collapsed ||
    remote === null ||
    remoteRead === null ||
    remoteRead.status !== 'ok' ||
    remoteRead.readAt === null ||
    !remoteRead.truncated
      ? null
      : (
          <p className="files-remote-note">
            {remoteTreeTruncated(
              remoteRead.shown,
              remoteRead.total,
              REMOTE_TREE_MAX_ENTRIES
            )}
          </p>
        );

  let body: React.ReactNode = null;
  if (!collapsed) {
    if (!project || target === null) {
      body = (
        <div className="section-stub">Open a project to browse its files.</div>
      );
    } else if (remote !== null && remoteRefusal !== null) {
      // Said BEFORE the skeleton. The machine has answered and its answer is
      // that there is nothing to draw, so a shimmer here would be a promise
      // Tortie cannot keep.
      body = (
        <div className="section-stub">
          {remoteRefusal}
          <MachinePrepareAction machineId={remote.machineId} />
          <MachineConfirmAction machineId={remote.machineId} />
        </div>
      );
    } else if (remote !== null) {
      body =
        !rootLoaded || !sameTarget(root, target) ? (
          <TreeSkeleton />
        ) : (
          <FileTree
            key={`${targetKey(target)}:${density}`}
            rootPath={target.path}
            remote={remote}
            // A folder on another machine has no decorations from this Mac,
            // which is the Phase 90.3 guard: the `statusFiles` prop the
            // sidebar hands this section is never read here. PHASE 230 feeds
            // the lane from that machine's own answer instead, being the
            // remote Changes store's entry for this target, so an untracked
            // file over there carries the U the local row carries. `isRepo`
            // stays false because it only decides whether this Mac's git is
            // asked what the folder ignores, and it must not be asked about
            // a folder that is not here; a remote tree is therefore not
            // dimmed, which remoteStatusFilesOf states as the limit.
            statusFiles={remoteStatusFiles}
            isRepo={false}
            density={density}
          />
        );
    } else if (shared) {
      // PHASE 378 (D32). A tab another Mac shared: nothing to draw and nothing
      // to say, because its files are on that Mac and never served here.
      // PHASE 382: a share whose owner shared them is `remote` above.
      body = null;
    } else if (localPath === null) {
      body = (
        <div className="section-stub">Open a project to browse its files.</div>
      );
    } else if (bridgeMissing) {
      // Pre-integration state: fs:readDir isn't wired in this build.
      body = (
        <div className="section-stub">
          File browsing is not available in this build.
        </div>
      );
    } else if (rootError !== null) {
      body = (
        <div className="section-stub">
          Could not read this folder.
          <button type="button" className="files-retry" onClick={refresh}>
            Try again
          </button>
        </div>
      );
    } else if (!rootLoaded || !sameTarget(root, target)) {
      body = <TreeSkeleton />;
    } else {
      body = (
        <FileTree
          // The density is in the key on purpose: @pierre/trees reads it once
          // at construction, so changing it means a fresh tree. Expansion is
          // written to localStorage on unmount and comes straight back;
          // selection, scroll position and an open filter do not.
          key={`${targetKey(target)}:${density}`}
          rootPath={localPath}
          remote={null}
          statusFiles={statusFiles ?? storeFiles}
          isRepo={isRepo}
          density={density}
        />
      );
    }
  }

  return (
    <section
      className={`section-files${collapsed ? ' collapsed' : ''}`}
      data-slot="tree"
    >
      <div className={`section-header${collapsed ? ' collapsed' : ''}`}>
        <button
          type="button"
          className="section-toggle"
          aria-expanded={!collapsed}
          onClick={toggleCollapsed}
        >
          <span className="section-chevron">
            <Codicon name="chevron-down" size="sm" />
          </span>
          Files
        </button>
        <span className="section-spacer" />
        <button
          type="button"
          className="icon-btn files-refresh"
          aria-label="Refresh files"
          title="Refresh files"
          disabled={(localPath === null && remote === null) || bridgeMissing}
          onClick={refresh}
        >
          <Codicon name="refresh" size="md" />
        </button>
      </div>
      {readLine}
      {body}
    </section>
  );
}
