/**
 * S4 — the session tab strip ("top" orientation): the app's PRIMARY
 * navigation, one tab per surface (a session, or a split group of up to 6).
 *
 * Phase 18 item 3 moved this out of TerminalRegion, unchanged. It used to
 * render as the terminal region's own header band, which made it a flex
 * SIBLING of the editor panel — so opening a file subtracted the editor's
 * whole width from the strip's, and a project with ten sessions showed three
 * tabs and an overflow chevron (the reported bug). It now sits one level up,
 * spanning the work area above BOTH the terminal and the editor, so a file
 * can never cost sessions their room. The band is at the same y, wears the
 * same `.term-header` classes and draws the same S1 hairline; the terminal's
 * box is unchanged, because the 36px it gives up is consumed by this strip
 * one level up.
 *
 * Everything else here is as it was: tabs reorder by pointer drag within the
 * strip, single tabs dragged into the terminal split it, and the overflow
 * chevron opens a native menu of every surface (src/renderer/app/split/).
 *
 * PHASE 378 (build/p378/SPEC.md D32, D40). Two things.
 *  - THE MARK IN HIS SESSION'S HEADER. When a Mac that joined one of his
 *    folders types into one of his sessions, the session's header says who and
 *    when, `<label> wrote 18:31`, beside the status. A session cannot tell who
 *    wrote to it, so the header tells him and nothing tells the agent. ONE
 *    component, `WroteMark`, exported from here for all three headers: this
 *    strip's tab, the identity strip of the right-hand list
 *    (./TerminalRegion.tsx) and a split's header (./split/SplitSurface.tsx).
 *    Main keeps the mark for the run and pushes it; a relaunch forgets it.
 *  - A TAB ON A PROJECT THIS MAC JOINED offers no new session: the + and its
 *    options are not drawn there, because a session of a shared project starts
 *    on his Mac or not at all. The sessions position control stays.
 */

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from 'react';
import type { Session } from '@shared/types';
import { keyDisplay } from '@shared/keymap';
import { effectiveStatusOf, useApp } from '../state/store';
import type { MenuItemSpec } from '../state/store';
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
import { focusTerminal } from './session-focus';
import {
  AgentIcon,
  agentGlyph,
  Codicon,
  menuGlyph,
  warmAgentMenuIcons
} from '../icons';
import {
  pressBlocksSurfaceDrag,
  sessionGestureProps,
  startSurfaceDrag
} from './split/surface-dnd';
import { groupMenuItems, groupTooltip } from './split/split-menu';
import { useQuickCreateMenu } from './new-session-menu';
import { SessionsPositionButton } from './SessionsPositionButton';
import { useProjectSurfaces } from './surfaces';
// Phase 181. The compact usage meter, at the control end of this band.
import { StripUsageMeter } from './StripUsageMeter';
import { useTermFocused } from './term-focus';
// Phase 378. The header mark, and whether the tab's project was joined.
import { isSharedProject, useSharing } from '../state/sharing-slice';
import { wroteMark } from '../sharing/sharing-copy';
import '../sharing/sharing.css';

// ---------------------------------------------------------------------------
// Phase 378: who wrote to this session from another Mac, and when (D40)
// ---------------------------------------------------------------------------

/**
 * `<label> wrote 18:31`: the last write a joined Mac landed in this session,
 * or nothing. One component for every header that names a session; see this
 * file's header for the three that draw it.
 */
export function WroteMark({
  sessionId,
  className
}: {
  sessionId: string;
  /** Extra class for the surface's own placement. Never for colour. */
  className?: string;
}): React.JSX.Element | null {
  const mark = useSharing((s) => s.wrote[sessionId]);
  return <WroteMarkView sessionId={sessionId} mark={mark} {...(className === undefined ? {} : { className })} />;
}

/** The mark as drawn, from main's fact alone (the surfaces test renders this). */
export function WroteMarkView({
  sessionId,
  mark,
  className
}: {
  sessionId: string;
  mark: { label: string; at: number } | undefined;
  className?: string;
}): React.JSX.Element | null {
  if (mark === undefined) return null;
  const words = wroteMark(mark.label, mark.at);
  return (
    <span
      className={className === undefined ? 'wrote-mark' : `wrote-mark ${className}`}
      data-wrote-session={sessionId}
      title={words}
    >
      {words}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Shared: quick-create split button (＋ opens ⌘T; ˅ native quick-create menu,
// every registry agent — src/renderer/app/new-session-menu.ts)
// ---------------------------------------------------------------------------

function NewSessionSplitButton({ offersNew }: { offersNew: boolean }): React.JSX.Element {
  const setCreateOpen = useApp((s) => s.setCreateOpen);
  const openQuickCreateMenu = useQuickCreateMenu();

  return (
    <div className="strip-new">
      {/* Phase 12.12 item 2 — same control the right dock's toolbar carries
          (./SessionsPositionButton.tsx), so the way back exists in BOTH
          orientations rather than only in the View menu. */}
      <SessionsPositionButton />
      {/* PHASE 378 (D32). A project this Mac joined starts no session here. */}
      {offersNew ? (
        <>
          <button
            type="button"
            className="icon-btn strip-new-main"
            aria-label={`New session (${keyDisplay('session.new')})`}
            title={`New session (${keyDisplay('session.new')})`}
            onClick={() => setCreateOpen(true)}
          >
            <Codicon name="add" size="lg" />
          </button>
          <button
            type="button"
            className="icon-btn strip-new-menu"
            aria-label="New session options"
            title="New session options"
            onClick={(e) => openQuickCreateMenu(e.currentTarget)}
          >
            <Codicon name="chevron-down" size="md" />
          </button>
        </>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tabs
// ---------------------------------------------------------------------------

function SessionTab({
  session,
  surface,
  projectPath,
  activeSurface,
  activeLeafId,
  active,
  now
}: {
  session: Session;
  surface: Surface;
  projectPath: string;
  activeSurface: Surface | null;
  activeLeafId: string;
  active: boolean;
  now: number;
}): React.JSX.Element {
  const lastActivity = useApp((s) => s.lastActivity);
  const setActiveSession = useApp((s) => s.setActiveSession);
  // PHASE 141. Sessions on top is where his eyes already are, so this surface
  // draws the same word the dock draws, from the same component.
  const handback = useSessionHandback(session);

  const status = effectiveStatusOf(session);
  const visual = statusVisual(status, session);
  const rename = useRenameDraft(session);
  const renaming = rename.renaming;

  const tooltip = sessionTooltip(
    session,
    visual,
    lastActivity[session.id],
    now,
    handback
  );
  const ended = status === 'exited' || status === 'restorable';

  return (
    <div
      role="tab"
      aria-selected={active}
      aria-label={sessionAriaLabel(session, visual, handback)}
      tabIndex={active ? 0 : -1}
      data-session-id={session.id}
      data-surface-id={surface.id}
      title={renaming ? undefined : tooltip}
      className={[
        'stab',
        active ? 'active' : '',
        status === 'needs_input' ? 'attention' : '',
        ended ? 'ended' : '',
        // Phase 67: tabs on an unreachable server dim as one condition.
        status === 'unknown' ? 'session-unreachable' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      {...sessionGestureProps({
        session,
        surface,
        projectPath,
        home: 'strip',
        renaming,
        activeSurface,
        activeLeafId
      })}
      onKeyDown={(e) => {
        if (renaming) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActiveSession(session.id);
          // Phase 289. The row asks the one helper rather than the first
          // terminal textarea in the document, so in a split the keyboard
          // goes to the outlined pane.
          focusTerminal();
        }
      }}
    >
      <AgentIcon agent={session.agent} size={16} className="stab-agent" />
      {renaming ? (
        <RenameInput rename={rename} className="stab-rename-input" />
      ) : (
        <span className="stab-name">{session.name}</span>
      )}
      {/* Phase 70: the tab says which machine the session runs on when that
          machine is not this Mac. */}
      <MachineBadge machine={session.machine} className="stab-machine" />
      {isOutsideProject(session) ? (
        <span className="stab-wt" title={session.cwd}>
          <Codicon name="git-branch" size="sm" />
        </span>
      ) : null}
      {/* Phase 141: same word, same slot, one component. */}
      <ResumeVerb session={session} handback={handback} status={status} />
      <ResumeMark session={session} />
      {/* Phase 378 (D40): who wrote to it from another Mac, beside the status. */}
      <WroteMark sessionId={session.id} className="stab-wrote" />
      <span className={`dot dot-${visual.dot}`} />
      {status === 'restorable' ? <SavedMark className="stab-saved" /> : null}
      <EndSessionButton session={session} ended={ended} className="stab-close" />
    </div>
  );
}

/**
 * Group tab (S4A): a surface holding ≥2 splits. split-horizontal icon ·
 * focused leaf's name · "+n" pill · roll-up dot · no × (sessions end only
 * from split headers). Reorders by drag but never re-enters split mode.
 */
function GroupTab({
  surface,
  members,
  projectPath,
  focusedLeafId,
  active
}: {
  surface: Surface;
  members: Session[];
  projectPath: string;
  focusedLeafId: string;
  active: boolean;
}): React.JSX.Element {
  const setMenu = useApp((s) => s.setMenu);
  const selectLeaf = useLayout((s) => s.selectLeaf);

  const statuses = members.map((m) => effectiveStatusOf(m));
  const dot = rollupDot(statuses);
  const attention = statuses.includes('needs_input');
  const focused = members.find((m) => m.id === focusedLeafId) ?? members[0];
  const tooltip = groupTooltip(
    members.map((m, i) => ({
      name: m.name,
      label: statusVisual(statuses[i] ?? 'idle', m).label
    }))
  );

  return (
    <div
      role="tab"
      aria-selected={active}
      aria-label={`${focused?.name ?? 'splits'} and ${members.length - 1} more`}
      tabIndex={active ? 0 : -1}
      data-session-id={focusedLeafId}
      data-surface-id={surface.id}
      title={tooltip}
      className={[
        'stab',
        'stab-group',
        active ? 'active' : '',
        attention ? 'attention' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={() => selectLeaf(projectPath, focusedLeafId)}
      onPointerDown={(e) => {
        // Phase 12.2 parity: group tabs refuse a drag on exactly the same
        // terms as single-session tabs.
        const anyRename = useApp.getState().renamingSessionId !== null;
        if (pressBlocksSurfaceDrag(e, anyRename)) return;
        startSurfaceDrag(
          e.nativeEvent,
          e.currentTarget,
          surface,
          projectPath,
          'strip'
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
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectLeaf(projectPath, focusedLeafId);
          // Phase 289. The group row asks the one helper too. A group is a
          // split by definition, so this is the door where the first pane
          // and the outlined pane differ most often.
          focusTerminal();
        }
      }}
    >
      <Codicon name="split-horizontal" size="lg" className="stab-agent" />
      <span className="stab-name">{focused?.name ?? ''}</span>
      <span className="stab-plus num">+{members.length - 1}</span>
      <span className={`dot dot-${dot === 'none' ? 'idle' : dot}`} />
    </div>
  );
}

/** 2px accent insertion indicator between tabs (S2 spec, strip flavor). */
function StripIndicator({
  index,
  listRef
}: {
  index: number;
  listRef: React.RefObject<HTMLDivElement | null>;
}): React.JSX.Element | null {
  const [left, setLeft] = useState<number | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) {
      setLeft(null);
      return;
    }
    const items = Array.from(
      list.querySelectorAll<HTMLElement>('[data-surface-id]')
    );
    if (items.length === 0) {
      setLeft(null);
      return;
    }
    const at = items[index];
    const last = items[items.length - 1];
    setLeft(
      at !== undefined
        ? at.offsetLeft - 1
        : (last?.offsetLeft ?? 0) + (last?.offsetWidth ?? 0) - 1
    );
  }, [index, listRef]);

  if (left === null) return null;
  return <div className="drop-indicator-v" style={{ left }} />;
}

// ---------------------------------------------------------------------------
// The strip
// ---------------------------------------------------------------------------

function SessionTabStrip({
  surfaces,
  sessionsById,
  projectPath,
  activeSurface,
  activeLeafId,
  termFocused,
  offersNew
}: {
  surfaces: Surface[];
  sessionsById: Map<string, Session>;
  projectPath: string;
  activeSurface: Surface | null;
  activeLeafId: string;
  termFocused: boolean;
  /** False on a project this Mac joined: no session starts from here (D32). */
  offersNew: boolean;
}): React.JSX.Element {
  const setMenu = useApp((s) => s.setMenu);
  const selectLeaf = useLayout((s) => s.selectLeaf);
  const stripDrop = useLayout((s) => s.stripDrop);
  const now = useNow();

  const headerRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [overflow, setOverflow] = useState<{
    has: boolean;
    hiddenAttention: number;
  }>({ has: false, hiddenAttention: 0 });

  // Measure horizontal overflow (» button + amber pill for scrolled-out
  // needs-input tabs). Re-measured on scroll, resize, and session changes.
  const measure = useCallback((): void => {
    const list = listRef.current;
    if (!list) return;
    const has = list.scrollWidth > list.clientWidth + 1;
    let hiddenAttention = 0;
    if (has) {
      const left = list.scrollLeft;
      const right = left + list.clientWidth;
      for (const el of Array.from(
        list.querySelectorAll<HTMLElement>('[data-session-id]')
      )) {
        const visible =
          el.offsetLeft + el.offsetWidth > left + 8 &&
          el.offsetLeft < right - 8;
        if (!visible && el.classList.contains('attention')) {
          hiddenAttention++;
        }
      }
    }
    setOverflow((prev) =>
      prev.has === has && prev.hiddenAttention === hiddenAttention
        ? prev
        : { has, hiddenAttention }
    );
  }, []);

  useLayoutEffect(() => {
    measure();
  });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(list);
    list.addEventListener('scroll', measure, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener('scroll', measure);
    };
  }, [measure]);

  // PHASE 153. The overflow menu below lists the tabs this strip drew, so its
  // rows wear the marks those tabs wear. An agent mark has to be pixels before
  // the menu is composed, so the set on screen is warmed as it changes.
  useEffect(() => {
    void warmAgentMenuIcons(
      surfaces.flatMap((surf) =>
        surf.leafIds.flatMap((id) => {
          const agent = sessionsById.get(id)?.agent;
          return agent === undefined ? [] : [agent as string];
        })
      )
    );
  }, [surfaces, sessionsById]);

  // Keep the active tab scrolled into view when selection moves.
  const activeSurfaceId = activeSurface?.id ?? null;
  useEffect(() => {
    if (activeSurfaceId === null) return;
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-surface-id="${CSS.escape(activeSurfaceId)}"]`
    );
    el?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [activeSurfaceId]);

  const openOverflowMenu = (x: number, y: number): void => {
    const items: MenuItemSpec[] = surfaces.map((surf) => {
      const leafId = surf.leafIds.includes(activeLeafId)
        ? activeLeafId
        : (surf.leafIds[0] ?? '');
      const sess = sessionsById.get(leafId);
      const label = surf.isGroup
        ? `${sess?.name ?? ''} +${surf.leafIds.length - 1}`
        : (sess?.name ?? '');
      const visual = sess
        ? statusVisual(effectiveStatusOf(sess), sess)
        : null;
      // A group tab draws `split-horizontal` and a single tab draws its
      // agent's mark. The row repeats whichever one the tab it names is
      // wearing, so a person picks by the same thing they were looking at.
      const icon = surf.isGroup
        ? menuGlyph('split-horizontal')
        : sess === undefined
          ? {}
          : agentGlyph(sess.agent);
      return {
        label: `${surf.id === activeSurfaceId ? '✓ ' : ''}${label}`,
        ...icon,
        ...(visual ? { hint: visual.label } : {}),
        run: () => selectLeaf(projectPath, leafId)
      };
    });
    setMenu({ x, y, items });
  };

  return (
    <div
      ref={headerRef}
      className={`term-header strip-tabs${termFocused ? ' term-focused' : ''}`}
      data-slot="session-strip"
    >
      <div
        ref={listRef}
        className="stab-list"
        role="tablist"
        aria-label="Sessions"
        onKeyDown={(e) => {
          // Roving arrows across tabs (tablist convention).
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
          const tabs = Array.from(
            listRef.current?.querySelectorAll<HTMLElement>('[role="tab"]') ??
              []
          );
          const cur = tabs.indexOf(document.activeElement as HTMLElement);
          if (cur === -1) return;
          e.preventDefault();
          const next =
            tabs[
              (cur + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) %
                tabs.length
            ];
          next?.focus();
        }}
      >
        {surfaces.map((surf) => {
          if (surf.isGroup) {
            const members = surf.leafIds
              .map((id) => sessionsById.get(id))
              .filter((x): x is Session => x !== undefined);
            return (
              <GroupTab
                key={surf.id}
                surface={surf}
                members={members}
                projectPath={projectPath}
                focusedLeafId={
                  surf.leafIds.includes(activeLeafId)
                    ? activeLeafId
                    : (surf.leafIds[0] ?? '')
                }
                active={surf.id === activeSurfaceId}
              />
            );
          }
          const session = sessionsById.get(surf.id);
          if (!session) return null;
          return (
            <SessionTab
              key={surf.id}
              session={session}
              surface={surf}
              projectPath={projectPath}
              activeSurface={activeSurface}
              activeLeafId={activeLeafId}
              active={surf.id === activeSurfaceId}
              now={now}
            />
          );
        })}
        <div className="stab-filler" />
        {stripDrop !== null ? (
          <StripIndicator index={stripDrop} listRef={listRef} />
        ) : null}
      </div>
      {overflow.has ? (
        <div className="strip-cell">
          <button
            type="button"
            className="icon-btn strip-overflow"
            aria-label="All sessions"
            title="All sessions"
            onClick={(e) => {
              const r = (
                e.currentTarget as HTMLElement
              ).getBoundingClientRect();
              openOverflowMenu(r.left, r.bottom + 4);
            }}
          >
            <Codicon name="chevron-right" size="md" />
            {overflow.hiddenAttention > 0 ? (
              <span className="badge-attention num">
                {overflow.hiddenAttention}
              </span>
            ) : null}
          </button>
        </div>
      ) : null}
      {/* Phase 181. The meters are present when sessions are organized on
          top, which the operator asked for by name.

          PHASE 181.1. They no longer give room back. The meter reserves the
          width its compact form needs and this list yields, so tabs reach the
          chevron above one sooner rather than two providers' numbers running
          into each other. ./StripUsageMeter.tsx measures the reservation. */}
      <StripUsageMeter headerRef={headerRef} listRef={listRef} />
      <NewSessionSplitButton offersNew={offersNew} />
    </div>
  );
}

/**
 * The strip as App mounts it: top of the work area, above the terminal and
 * the editor both. Renders nothing when no project is selected — exactly what
 * the terminal region did with its band in that state.
 */
export function SessionStrip(): React.JSX.Element | null {
  const { project, surfaces, sessionsById, activeSurface, activeLeafId } =
    useProjectSurfaces();
  const termFocused = useTermFocused();

  if (!project) return null;

  return (
    <SessionTabStrip
      surfaces={surfaces}
      sessionsById={sessionsById}
      projectPath={project.path}
      activeSurface={activeSurface}
      activeLeafId={activeLeafId}
      termFocused={termFocused}
      offersNew={!isSharedProject(project)}
    />
  );
}
