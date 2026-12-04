/**
 * S4 — Orientation "right": the VS Code-terminal-style session list docked
 * at the window's right edge (w:200 persisted, drag 160–320). Toolbar is
 * this region's slice of the 36px HEADER BAND; rows are 24px, same store,
 * states, menus, and shortcuts as the tab strip. Rendered by App only when
 * orientation === 'right' and a project is open.
 *
 * Round 2: rows are SURFACES — single sessions or split groups (S4A).
 * Pointer drag reorders rows (2px accent line between rows); dragging a
 * single row across into the terminal splits it; split headers drag back
 * here to pop out at the indicated index.
 *
 * Phase 18 item 4: the dock COLLAPSES to a 48px rail of agent icons
 * (./SessionRail.tsx) — the width complaint answered without hiding the
 * status glance. `dockCollapsed` is the one truth for that state; the band's
 * chevron and a drag past `DOCK_SNAP` both write it, and the stored width is
 * left alone so expanding restores it exactly.
 *
 * Phase 129 item 2: the keyboard follows the pointer. A click on a row selects
 * it and hands the keyboard to its terminal; an arrow press moves the
 * selection and leaves the keyboard here, so the next arrow moves it again.
 * `onListKeyDown` below is the one implementation for both densities, and
 * ./session-list-keyboard.ts holds the rule and the measurement behind it.
 *
 * PHASE 378 (build/p378/SPEC.md D32, D44). Two things, one on each Mac.
 *  - ON HIS MAC, a SHARED WITH section under the sessions: for the active
 *    project on this Mac, the heading and the count, and a row for each Mac
 *    that joined that folder by a link, with its level as a chip. Right-click
 *    opens a NATIVE menu (`setMenu`, through `ui:popupMenu`): Read, Read and
 *    write, Remove…. Lowering is a narrowing and needs no press; raising opens
 *    the confirmation that draws the line it would record; Remove… asks first.
 *    Absent when no Mac has joined, so the dock of a person who shares nothing
 *    is the dock it was.
 *  - ON THE SECOND MAC, a tab on a project it JOINED (`machineId` `share:…`)
 *    offers no new session: the + and its options are not drawn and there is
 *    no ⌘T stub, because a session there starts on his Mac or not at all.
 *
 * PHASE 379 (build/p379/SPEC.md D15, D17, D28, §10). An Orchestrator project
 * is one project on two Macs, and this Mac's tab of it lists the other Mac's
 * sessions too (./surfaces.ts). The dock draws them in ./TeamSection.tsx, under
 * this list and above Shared with: the other Mac's sessions, the Phases each
 * Mac holds, the release row and, on his Mac during the second Mac's setup,
 * its setup line. So this list holds this Mac's own rows (and any split), its
 * count and its stub count them alone, and the order a drag is measured in is
 * exactly the head of the tab's order (../state/layout.ts `teamLast`). A
 * project with no team draws the dock it drew. And a `Shared with` row of a Mac
 * that joined AS AN ORCHESTRATOR gains `Send Keys` in its native menu, after
 * Read and write: his press seals the builder keys he chose to that Mac (D24),
 * and main says what was sent and that Remove cannot take it back.
 */

import React, { useRef } from 'react';
import type { SharedJoinedMac } from '@shared/ipc';
import type { Session } from '@shared/types';
import { keyDisplay } from '@shared/keymap';
import { teamFolderOf } from '@shared/team';
import { isLocalTarget, targetOfProject } from '@shared/workspace-target';
import { effectiveStatusOf, useApp } from '../state/store';
import type { MenuItemSpec } from '../state/store';
import {
  isOrchestratorMac,
  isSharedProject,
  lowerJoinedMac,
  macsSharingFolder,
  openRaiseSheet,
  removeJoinedMac,
  sendKeysTo,
  useSharing
} from '../state/sharing-slice';
import {
  BTN_REMOVE,
  LEVEL_CHIP,
  LEVEL_LABEL,
  MENU_REMOVE,
  MENU_SEND_KEYS,
  SHARED_WITH,
  removeBody,
  removeTitle
} from '../sharing/sharing-copy';
import '../sharing/sharing.css';
import {
  DOCK_MIN,
  DOCK_RAIL_W,
  DOCK_SNAP,
  clampDockWidth,
  dockMaxWidth,
  useWindowWidth
} from '../state/chrome-geometry';
import { useLayout } from '../state/layout';
import type { Surface } from '../state/layout';
import { rollupDot, statusVisual } from './status';
import { useNow } from '../format';
import {
  RenameInput,
  ResumeMark,
  ResumeVerb,
  EndSessionButton,
  SavedMark,
  isOutsideProject,
  sessionAriaLabel,
  sessionTooltip,
  useRenameDraft,
  useSessionHandback
} from './session-actions';
import { MachineBadge } from './MachineBadge';
import { AgentIcon, Codicon } from '../icons';
import { useResizeHandle } from '../controls';
import {
  handKeyboardToTheTerminal,
  pressBlocksSurfaceDrag,
  sessionGestureProps,
  startSurfaceDrag
} from './split/surface-dnd';
import { releaseSessionListKeyboard } from './session-list-keyboard';
import { focusTerminal } from './session-focus';
import { groupMenuItems, groupTooltip } from './split/split-menu';
import { useQuickCreateMenu } from './new-session-menu';
// The insertion indicator is shared with the collapsed rail (Phase 60);
// importing it from a third module avoids a SessionDock <-> SessionRail
// import cycle.
import { DockIndicator } from './DockIndicator';
import { SessionsPositionButton } from './SessionsPositionButton';
import { SessionRail } from './SessionRail';
// Phase 181. The subscription usage meters, at the operator's placement: the
// foot of the sessions pane in both densities, and the top strip has its own.
import { UsageMeter } from './UsageMeter';
import { useProjectSurfaces } from './surfaces';
// Phase 379 (D17). The other Mac's sessions and the Phases, for a tab on this Mac.
import { TeamSection } from './TeamSection';

function DockRow({
  session,
  surface,
  projectPath,
  activeSurface,
  activeLeafId,
  selected,
  now
}: {
  session: Session;
  surface: Surface;
  projectPath: string;
  activeSurface: Surface | null;
  activeLeafId: string;
  selected: boolean;
  now: number;
}): React.JSX.Element {
  const lastActivity = useApp((s) => s.lastActivity);
  // PHASE 141. The row reads its own handback record for the card sentence and
  // for its accessible name. The word itself reads the record again inside
  // `ResumeVerb`, so a surface that draws the word never has to plumb it.
  const handback = useSessionHandback(session);
  const status = effectiveStatusOf(session);
  const visual = statusVisual(status, session);
  const rename = useRenameDraft(session);
  const renaming = rename.renaming;

  const ended = status === 'exited' || status === 'restorable';

  return (
    <li>
      <div
        role="option"
        aria-selected={selected}
        aria-label={sessionAriaLabel(session, visual, handback)}
        data-session-id={session.id}
        data-surface-id={surface.id}
        title={
          renaming
            ? undefined
            : sessionTooltip(
                session,
                visual,
                lastActivity[session.id],
                now,
                handback
              )
        }
        className={[
          'srow',
          selected ? 'selected' : '',
          status === 'needs_input' ? 'attention' : '',
          ended ? 'ended' : '',
          // Phase 67: rows on an unreachable server dim as one condition.
          status === 'unknown' ? 'session-unreachable' : ''
        ]
          .filter(Boolean)
          .join(' ')}
        {...sessionGestureProps({
          session,
          surface,
          projectPath,
          home: 'dock',
          renaming,
          activeSurface,
          activeLeafId
        })}
      >
        <AgentIcon agent={session.agent} size={16} className="srow-agent" />
        {renaming ? (
          <RenameInput rename={rename} className="srow-rename-input" />
        ) : (
          <span className="srow-name">{session.name}</span>
        )}
        {/* Phase 70: a row that lives on another machine says so, right after
            the name. A row on this Mac draws nothing. */}
        <MachineBadge machine={session.machine} className="srow-machine" />
        {isOutsideProject(session) ? (
          <span className="srow-wt chip chip-sm" title={session.cwd}>
            ⎇wt
          </span>
        ) : null}
        <span className="srow-space" />
        {/* Phase 141: the word for a session whose agent left, in the slot the
            resume mark already occupies and immediately before the dot. The dot
            itself is untouched and stays hollow. */}
        <ResumeVerb session={session} handback={handback} status={status} />
        <ResumeMark session={session} />
        <span className={`dot dot-${visual.dot}`} />
        {status === 'restorable' ? <SavedMark className="srow-saved" /> : null}
        <EndSessionButton session={session} ended={ended} className="srow-close" />
      </div>
    </li>
  );
}

/** Group row (S4A): split-horizontal icon · focused name · +n · dot; no ×. */
function GroupDockRow({
  surface,
  members,
  projectPath,
  focusedLeafId,
  selected
}: {
  surface: Surface;
  members: Session[];
  projectPath: string;
  focusedLeafId: string;
  selected: boolean;
}): React.JSX.Element {
  const setMenu = useApp((s) => s.setMenu);
  const selectLeaf = useLayout((s) => s.selectLeaf);

  const statuses = members.map((m) => effectiveStatusOf(m));
  const dot = rollupDot(statuses);
  const attention = statuses.includes('needs_input');
  const focused = members.find((m) => m.id === focusedLeafId) ?? members[0];

  return (
    <li>
      <div
        role="option"
        aria-selected={selected}
        aria-label={`${focused?.name ?? 'splits'} and ${members.length - 1} more`}
        data-session-id={focusedLeafId}
        data-surface-id={surface.id}
        title={groupTooltip(
          members.map((m, i) => ({
            name: m.name,
            label: statusVisual(statuses[i] ?? 'idle', m).label
          }))
        )}
        className={[
          'srow',
          'srow-group',
          selected ? 'selected' : '',
          attention ? 'attention' : ''
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={() => {
          // Phase 129 item 2: a click selects AND hands the keyboard over,
          // exactly as a single-session row's click does.
          selectLeaf(projectPath, focusedLeafId);
          handKeyboardToTheTerminal();
        }}
        onPointerDown={(e) => {
          // Phase 12.2 parity: group rows refuse a drag on exactly the same
          // terms as single-session rows.
          const anyRename = useApp.getState().renamingSessionId !== null;
          if (pressBlocksSurfaceDrag(e, anyRename)) return;
          startSurfaceDrag(
            e.nativeEvent,
            e.currentTarget,
            surface,
            projectPath,
            'dock'
          );
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          setMenu({
            x: e.clientX,
            y: e.clientY,
            items: groupMenuItems(projectPath, surface, members, focusedLeafId)
          });
        }}
      >
        <Codicon name="split-horizontal" size="lg" className="srow-agent" />
        <span className="srow-name">{focused?.name ?? ''}</span>
        <span className="srow-plus num">+{members.length - 1}</span>
        <span className="srow-space" />
        <span className={`dot dot-${dot === 'none' ? 'idle' : dot}`} />
      </div>
    </li>
  );
}

/**
 * One Mac that joined his folder (D44): its label and its level, and the
 * native menu that changes either. The ✓ marks the level it has, the way the
 * strip's overflow menu marks the tab on screen.
 *
 * PHASE 379 (§10, D28). A Mac that joined as an orchestrator also offers Send
 * Keys, after Read and write and before Remove…: his press, the same as the
 * notice's and Settings', and nothing about a key passes through the menu.
 */
function SharedWithRow({ mac, name }: { mac: SharedJoinedMac; name: string }): React.JSX.Element {
  const setMenu = useApp((s) => s.setMenu);
  return (
    <li
      className="dock-shared-row"
      data-shared-device={mac.device}
      title={mac.label}
      onContextMenu={(e) => {
        e.preventDefault();
        setMenu({
          x: e.clientX,
          y: e.clientY,
          items: sharedWithMenuItems(mac, name)
        });
      }}
    >
      <Codicon name="device-desktop" size="md" />
      <span className="dock-shared-name">{mac.label}</span>
      <span className="dock-shared-level">{LEVEL_CHIP[mac.level]}</span>
    </li>
  );
}

/**
 * The row's native menu, built when it opens and drawn by main through
 * `ui:popupMenu` (`setMenu`), never in the DOM. Exported for p379-team.test.tsx
 * (TM7), which reads its rows for a Sessions Mac and an Orchestrator Mac.
 */
export function sharedWithMenuItems(mac: SharedJoinedMac, name: string): (MenuItemSpec | 'sep')[] {
  const mark = (on: boolean): string => (on ? '✓ ' : '');
  return [
    {
      label: `${mark(mac.level === 'read')}${LEVEL_LABEL.read}`,
      run: () => {
        if (mac.level !== 'read') lowerJoinedMac(mac.device);
      }
    },
    {
      label: `${mark(mac.level === 'read-write')}${LEVEL_LABEL['read-write']}`,
      run: () => {
        if (mac.level !== 'read-write') openRaiseSheet(mac.device);
      }
    },
    // Phase 379 (§10): an Orchestrator Mac alone.
    ...(isOrchestratorMac(mac) ? [{ label: MENU_SEND_KEYS, run: () => sendKeysTo(mac.device) }] : []),
    'sep',
    {
      label: MENU_REMOVE,
      destructive: true,
      run: () =>
        useApp.getState().setConfirm({
          title: removeTitle(mac.label),
          body: removeBody(name),
          confirmLabel: BTN_REMOVE,
          destructive: true,
          onConfirm: () => removeJoinedMac(mac.device)
        })
    }
  ];
}

/**
 * The Shared with section (D44): the Macs that joined the active project's
 * folder. Null for a project on another machine or one this Mac joined, and
 * when nobody has joined, so it costs the dock nothing then.
 */
function SharedWithSection({ folder, name }: { folder: string; name: string }): React.JSX.Element | null {
  const owner = useSharing((s) => s.owner);
  return <SharedWithList macs={macsSharingFolder(owner, folder)} name={name} />;
}

/**
 * The section as drawn, from the Macs alone. Exported for the surfaces test,
 * which counts its words and reads that nothing is drawn with no Mac joined.
 */
export function SharedWithList({ macs, name }: { macs: readonly SharedJoinedMac[]; name: string }): React.JSX.Element | null {
  if (macs.length === 0) return null;
  return (
    <section className="dock-shared" aria-label={SHARED_WITH} data-slot="shared-with">
      <div className="dock-shared-head">
        <span>{SHARED_WITH}</span>
        <span className="num">{macs.length}</span>
      </div>
      <ul className="dock-shared-list">
        {macs.map((mac) => (
          <SharedWithRow key={mac.device} mac={mac} name={name} />
        ))}
      </ul>
    </section>
  );
}

export function SessionDock(): React.JSX.Element | null {
  const setActiveSession = useApp((s) => s.setActiveSession);
  const setCreateOpen = useApp((s) => s.setCreateOpen);
  const storedWidth = useApp((s) => s.rightListWidth);
  const setWidth = useApp((s) => s.setRightListWidth);
  const collapsed = useApp((s) => s.dockCollapsed);
  const setDockCollapsed = useApp((s) => s.setDockCollapsed);
  const dockDrop = useLayout((s) => s.dockDrop);
  const openQuickCreateMenu = useQuickCreateMenu();
  const now = useNow();

  const asideRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  // One derivation for the strip, the terminal region and this dock
  // (./surfaces.ts) — the copy that used to live here had already drifted.
  const {
    project,
    projectSessions,
    surfaces,
    sessionsById,
    activeSurface,
    activeLeafId
  } = useProjectSurfaces();

  // Persist intent, clamp presentation (state/chrome-geometry.ts): the store
  // keeps the width the user chose and this renders what fits today.
  const windowWidth = useWindowWidth();
  const expandedWidth = clampDockWidth(storedWidth, windowWidth);
  const width = collapsed ? DOCK_RAIL_W : expandedWidth;

  const handle = useResizeHandle({
    anchor: 'right',
    panelRef: asideRef,
    width,
    // Collapsed, the handle is the way back OUT of the rail, so its floor is
    // the rail itself; the first width past DOCK_SNAP expands the dock.
    min: collapsed ? DOCK_RAIL_W : DOCK_MIN,
    max: () => dockMaxWidth(),
    onWidth: (px) => {
      if (!collapsed) {
        setWidth(px);
        return;
      }
      if (px >= DOCK_SNAP) {
        setDockCollapsed(false);
        setWidth(px);
      }
    },
    ...(collapsed
      ? {}
      : { snapAt: DOCK_SNAP, onSnap: () => setDockCollapsed(true) }),
    // On the rail the divider is a pointer-only affordance: at 48px there is
    // nothing to resize, and the band's chevron is the keyboard path (a real
    // tab stop, one Tab away from the list itself).
    keyboard: !collapsed,
    // Distinct from the band chevron's "Show session names": two controls with
    // the SAME accessible name reads as one control announced twice. This one
    // is the drag edge, so it is named for the drag.
    label: collapsed ? 'Expand session list' : 'Resize session list'
  });

  if (!project) return null;
  // PHASE 378. A project this Mac joined by a link, and a project whose folder
  // is on this Mac: the two the dock draws differently (D32, D44).
  const joined = isSharedProject(project);
  const local = isLocalTarget(targetOfProject(project));
  // PHASE 379 (D15, D17). This list draws this Mac's own rows and any split;
  // the other Mac's single sessions are the team section's, and they are the
  // tail of the tab's order (../state/layout.ts `teamLast`), so this list is its
  // head and a drag measured against it lands where it is dropped. With no team
  // session both are the whole list, as before.
  const listSurfaces = surfaces.filter(
    (surf) => surf.isGroup || teamFolderOf(sessionsById.get(surf.id) ?? {}) === null
  );
  const ownCount = projectSessions.filter((x) => teamFolderOf(x) === null).length;

  /**
   * The list's own keys, one implementation for both densities (S4).
   *
   * PHASE 129 ITEM 2. The arrows move the SELECTION and leave the keyboard on
   * the list, so the next arrow moves the selection again. They used to lose
   * it on the first press, because selecting a session mounts a pane and the
   * pane focused itself; ./session-list-keyboard.ts holds the measurement and
   * the guard that stopped it. Enter is unchanged in meaning and is still the
   * one key that moves the keyboard into the terminal.
   */
  const onListKeyDown = (e: React.KeyboardEvent): void => {
    // Phase 379: the rows of the list that holds the keyboard. The collapsed
    // rail draws every surface; the expanded list draws this Mac's own.
    const rows = collapsed ? surfaces : listSurfaces;
    if (rows.length === 0) return;
    const idx = rows.findIndex((x) => x.id === activeSurface?.id);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next =
        e.key === 'ArrowDown'
          ? rows[Math.min(idx + 1, rows.length - 1)]
          : rows[Math.max(idx - 1, 0)];
      if (next) {
        const leafId = next.leafIds[0];
        if (leafId !== undefined) {
          setActiveSession(leafId);
          // A selection the person cannot see is not a selection. The list
          // scrolls the newly selected row into view and nothing else moves,
          // which is why `block: 'nearest'` is the right verb here.
          const surfaceId = next.id;
          requestAnimationFrame(() => {
            document
              .querySelector<HTMLElement>(
                `[data-slot="session-dock"] [data-surface-id="${CSS.escape(surfaceId)}"]`
              )
              ?.scrollIntoView({ block: 'nearest' });
          });
        }
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      // Enter activates: hand the keyboard to the terminal (S4). The release
      // is what lets a pane that is still attaching finish the hand over,
      // because its textarea does not exist yet for `focusTerminal` to find.
      releaseSessionListKeyboard();
      focusTerminal();
    }
  };

  /**
   * The collapse toggle: one button, two directions, spatial rather than
   * verbal. Expanded it is the first action in the toolbar cluster; collapsed
   * it is the rail's entire band slice.
   */
  const collapseButton = (
    <button
      type="button"
      className="icon-btn"
      aria-label={collapsed ? 'Show session names' : 'Collapse session list'}
      aria-expanded={!collapsed}
      title={collapsed ? 'Show session names' : 'Collapse session list'}
      onClick={() => setDockCollapsed(!collapsed)}
    >
      <Codicon name={collapsed ? 'chevron-left' : 'chevron-right'} size="lg" />
    </button>
  );

  if (collapsed) {
    return (
      <aside
        ref={asideRef}
        className="session-dock collapsed"
        data-slot="session-dock"
        style={{ width, flexBasis: width }}
      >
        <div
          className={`dock-resizer${handle.dragging ? ' dragging' : ''}`}
          {...handle.props}
        />
        <div className="dock-toolbar">{collapseButton}</div>
        <SessionRail
          surfaces={surfaces}
          sessionsById={sessionsById}
          projectPath={project.path}
          activeSurfaceId={activeSurface?.id ?? null}
          activeLeafId={activeLeafId}
          onListKeyDown={onListKeyDown}
        />
        {/* Pinned at the rail's foot, exactly where the activity bar pins its
            gear — the two 48px bookends now answer their own placement the
            same way. It is here rather than in the 36px band because two 24px
            buttons at 48px wide would touch both edges and each other; and it
            is here rather than nowhere because "ONE STORE VALUE, three
            controls" (SessionsPositionButton) stops being true the moment
            collapsing the dock is the thing that hides the third control. */}
        {/* Phase 181. The meters stay present when the dock is collapsed,
            which the operator asked for by name. At 48px they are bars only
            and the numbers move to the hover card. Above the footer rather
            than inside it, because that band is a fixed 36px row holding one
            24px button and a second control would touch both edges. */}
        <UsageMeter density="mini" />
        <div className="rail-footer">
          <SessionsPositionButton />
        </div>
      </aside>
    );
  }

  return (
    <aside
      ref={asideRef}
      className="session-dock"
      data-slot="session-dock"
      style={{ width, flexBasis: width }}
    >
      <div
        className={`dock-resizer${handle.dragging ? ' dragging' : ''}`}
        {...handle.props}
      />
      {/* Band slice: SESSIONS n · spacer · ＜ ＋ ˅ ([h:36], S4). */}
      <div className="dock-toolbar">
        <span className="dock-title">Sessions</span>
        {ownCount > 0 ? (
          <span className="dock-count num">{ownCount}</span>
        ) : null}
        <span className="dock-spacer" />
        {collapseButton}
        {/* Phase 12.12 item 2 — the position toggle sits before the ＋˅ pair
            so that pair stays one object; same component, same slot, in the
            top strip (src/renderer/app/SessionStrip.tsx). */}
        <SessionsPositionButton />
        {/* PHASE 378 (D32). A project this Mac joined starts no session here. */}
        {joined ? null : (
          <>
            <button
              type="button"
              className="icon-btn"
              aria-label={`New session (${keyDisplay('session.new')})`}
              title={`New session (${keyDisplay('session.new')})`}
              onClick={() => setCreateOpen(true)}
            >
              <Codicon name="add" size="lg" />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="New session options"
              title="New session options"
              onClick={(e) => openQuickCreateMenu(e.currentTarget)}
            >
              <Codicon name="chevron-down" size="md" />
            </button>
          </>
        )}
      </div>
      {listSurfaces.length === 0 ? (
        joined ? null : (
          <div className="dock-stub">
            No sessions yet — press {keyDisplay('session.new')}.
          </div>
        )
      ) : (
        <ul
          ref={listRef}
          className="dock-list"
          role="listbox"
          aria-label="Sessions"
          tabIndex={0}
          onKeyDown={onListKeyDown}
        >
          {listSurfaces.map((surf) => {
            if (surf.isGroup) {
              const members = surf.leafIds
                .map((id) => sessionsById.get(id))
                .filter((x): x is Session => x !== undefined);
              return (
                <GroupDockRow
                  key={surf.id}
                  surface={surf}
                  members={members}
                  projectPath={project.path}
                  focusedLeafId={
                    surf.leafIds.includes(activeLeafId)
                      ? activeLeafId
                      : (surf.leafIds[0] ?? '')
                  }
                  selected={surf.id === activeSurface?.id}
                />
              );
            }
            const sess = sessionsById.get(surf.id);
            if (!sess) return null;
            return (
              <DockRow
                key={surf.id}
                session={sess}
                surface={surf}
                projectPath={project.path}
                activeSurface={activeSurface}
                activeLeafId={activeLeafId}
                selected={surf.id === activeSurface?.id}
                now={now}
              />
            );
          })}
          {dockDrop !== null ? (
            <DockIndicator index={dockDrop} listRef={listRef} />
          ) : null}
        </ul>
      )}
      {/* PHASE 379 (D17). The other Mac's sessions and the Phases, for a tab
          on this Mac that is an Orchestrator project; nothing otherwise. */}
      {local ? (
        <TeamSection
          folder={project.path}
          sessions={projectSessions}
          selectedId={activeLeafId === '' ? null : activeLeafId}
          now={now}
        />
      ) : null}
      {/* PHASE 378 (D44). The Macs that joined this folder, on his Mac only. */}
      {local ? <SharedWithSection folder={project.path} name={project.name} /> : null}
      {/* Phase 181. The foot of the sessions pane, which is the placement the
          operator's own screenshots show. It draws nothing at all while both
          providers are off, which is every fresh install. */}
      <UsageMeter density="full" />
    </aside>
  );
}
