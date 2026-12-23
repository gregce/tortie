/**
 * The editor tab strip — one module for the whole VS Code tab model
 * (Phase 12 item 5): a tab's chrome, its native context menu, and the
 * scrolling `role="tablist"` they live in.
 *
 * Split out of EditorPanel during Phase 12 integration: the panel is about
 * geometry, the keyboard map and which surface to render; the strip is about
 * tabs. They shared a file only because they shipped together.
 *
 * Two kinds of tab live here — a working-tree tab and a history tab, the
 * latter wearing its short SHA because otherwise the live file and a commit's
 * version of it read as the same tab twice (DESIGN-SPEC S5C).
 *
 * PHASE 291.1. The tab's close button never takes the keyboard when pressed
 * (it was never a keyboard stop, and it leaves the document a moment later),
 * and a pointer close that empties the strip gives the keyboard to the
 * session as ⌘W does (./fill.ts, `keyboardAfterPointerClose`).
 */

import React, { useEffect, useRef } from 'react';
import { useApp } from '../state/store';
import type { MenuItemSpec } from '../state/store';
import { showNativeMenu } from '../app/ContextMenu';
import { tabTooltipIdentity } from './tab-identity';
import { remoteTabWriteFolder, tabIsReadOnly } from './tab-readonly';
import { canReveal, reveal } from '../tree/fs-bridge';
import { buildTabMenu } from './tab-menu';
import { Codicon } from '../icons';
import { FileIcon } from '../icons/FileIcon';
import { useEditor } from './store';
import type { EditorTab } from './store';
import { keyboardAfterPointerClose } from './fill';

// ---------------------------------------------------------------------------
// Tab context menu (native — DESIGN.md §3; flat, like every other gmux menu)
// ---------------------------------------------------------------------------

/**
 * The strip reads its own state and hands the composition its answers.
 *
 * PHASE 235 moved the shape itself into ./tab-menu.ts, which is the tree's own
 * arrangement: what is here is the wiring, being the store reads, the clipboard
 * and the Finder call, and what is there is the menu.
 */
function tabMenuItems(tab: EditorTab): (MenuItemSpec | 'sep')[] {
  const ed = useEditor.getState();
  // PHASE 260. The counts are the STRIP's, being the active project's tabs
  // and never a hidden project's (research 119 §4): Close Others, Close to
  // the Right, Close Saved and Close All all act on what is on screen.
  const tabs = ed.visibleTabs();
  return buildTabMenu(
    tab,
    {
      tabCount: tabs.length,
      index: tabs.findIndex((t) => t.id === tab.id),
      anySaved: tabs.some((t) => !t.dirty),
      reveal: canReveal()
    },
    {
      close: () => ed.closeTab(tab.id),
      closeOthers: () => ed.closeOthers(tab.id),
      closeToRight: () => ed.closeToRight(tab.id),
      closeSaved: () => ed.closeSaved(),
      closeAll: () => ed.closeAll(),
      pin: () => ed.pin(tab.id),
      copyText: (text) => void navigator.clipboard.writeText(text),
      reveal: (path) => {
        void reveal(path).catch(() =>
          useApp
            .getState()
            .toast('error', 'Could not reveal the file in Finder')
        );
      }
    }
  );
}

// ---------------------------------------------------------------------------
// Tab button
// ---------------------------------------------------------------------------

/** What the italic tab means, and both gestures that end it. */
const PREVIEW_HINT = 'Preview — double-click the tab or start editing to keep it';

function TabButton({
  tab,
  active,
  focusTerminal
}: {
  tab: EditorTab;
  active: boolean;
  focusTerminal: () => void;
}): React.JSX.Element {
  const activate = useEditor((s) => s.activate);
  const closeTab = useEditor((s) => s.closeTab);
  const pin = useEditor((s) => s.pin);
  const ref = useRef<HTMLDivElement | null>(null);

  // PHASE 291.1. Both pointer closes, the × and the middle click, are one
  // close: the strip that empties gives the keyboard to the session, as ⌘W.
  const closeByPointer = (): void => {
    closeTab(tab.id);
    keyboardAfterPointerClose(focusTerminal);
  };

  // ⌘⌥→ can land on a tab that scrolled out of sight — bring it back.
  useEffect(() => {
    if (active) ref.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [active]);

  // Five answers, one per kind of tab, and they live in ./tab-identity.ts so a
  // test can read them without rendering the strip. A REVIEW tab is the first
  // one asked about, because its `path` is a path on another computer.
  // PHASE 336. A tab holding a file on another machine says it is read only
  // only when it is, by the same answer MonacoHost gives the editor: the
  // machine's confirmation and the projects open on it.
  const machineStates = useApp((s) => s.machineStates);
  const projects = useApp((s) => s.projects);
  const readOnly =
    tab.remote === undefined ||
    tabIsReadOnly(tab, remoteTabWriteFolder(tab, machineStates, projects));
  const identity = tabTooltipIdentity(tab, readOnly);

  // The italic slant is the only thing on screen saying this tab is on loan,
  // and italics teach nobody (Phase 12.4). The tooltip says what it is AND
  // both ways out of it; the accessible name carries the same word, because
  // a slant is invisible to a screen reader.
  const title = tab.preview ? `${identity}\n${PREVIEW_HINT}` : identity;

  return (
    <div
      ref={ref}
      role="tab"
      aria-selected={active}
      {...(tab.preview ? { 'aria-label': `${tab.name} — preview` } : {})}
      tabIndex={0}
      className={`ed-tab${active ? ' active' : ''}`}
      title={title}
      onClick={() => activate(tab.id)}
      onDoubleClick={() => pin(tab.id)}
      onAuxClick={(e) => {
        if (e.button === 1) closeByPointer();
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        activate(tab.id);
        showNativeMenu({ x: e.clientX, y: e.clientY, items: tabMenuItems(tab) });
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') activate(tab.id);
      }}
    >
      {/* Phase 160. The map tab is not a file, so it wears the map codicon
          rather than a file-type icon guessed from a repository root. */}
      {tab.archMap !== undefined ? (
        <Codicon name="map" size="md" className="ed-tab-icon" />
      ) : tab.diagnostics !== undefined ? (
        // Phase 163. The report tab wears the mark the Diagnostics section
        // of Settings already wears, rather than a file icon for a folder.
        <Codicon name="output" size="md" className="ed-tab-icon" />
      ) : (
        <FileIcon path={tab.path} size={14} className="ed-tab-icon" />
      )}
      <span
        className={`ed-tab-name${tab.preview ? ' preview' : ''}${
          tab.deleted ? ' deleted' : ''
        }`}
      >
        {tab.name}
      </span>
      {/* A commit tab and the live file are two tabs with one filename —
          the short SHA is what tells them apart at a glance. */}
      {tab.commit !== null ? (
        <span className="ed-tab-sha">{tab.commit.shortSha}</span>
      ) : null}
      <button
        type="button"
        className={`ed-tab-close${tab.dirty ? ' dirty' : ''}`}
        aria-label={tab.dirty ? `Close ${tab.name} — unsaved` : `Close ${tab.name}`}
        tabIndex={-1}
        // PHASE 291.1. The press keeps the keyboard where it is.
        onMouseDown={(e) => e.preventDefault()}
        onClick={(e) => {
          e.stopPropagation();
          closeByPointer();
        }}
      >
        {/* Dirty tabs wear the dot until hovered, then the × takes its place
            (VS Code) — one slot, so the strip never reflows on hover. */}
        <span className="ed-tab-dot" aria-hidden="true" />
        <Codicon name="close" size="sm" className="ed-tab-x" />
      </button>
    </div>
  );
}


// ---------------------------------------------------------------------------
// The strip
// ---------------------------------------------------------------------------

export function EditorTabStrip({
  tabs,
  activeId,
  focusTerminal
}: {
  tabs: EditorTab[];
  activeId: string | null;
  /** The panel's own, which waits out editor fill (./EditorPanel.tsx). */
  focusTerminal: () => void;
}): React.JSX.Element {
  const listRef = useRef<HTMLDivElement | null>(null);

  // Past ten tabs the strip scrolls, and a filename cut off mid-word at the
  // edge reads as a rendering bug rather than as "there is more this way".
  // A fade marks each end that actually has something hidden behind it —
  // hence measuring instead of a permanent gradient, which would dim the
  // first tab even when the strip fits.
  useEffect(() => {
    const el = listRef.current;
    if (el === null) return;
    const update = (): void => {
      const max = el.scrollWidth - el.clientWidth;
      el.dataset['fadeStart'] = el.scrollLeft > 1 ? 'on' : 'off';
      el.dataset['fadeEnd'] = el.scrollLeft < max - 1 ? 'on' : 'off';
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      ro.disconnect();
    };
  }, [tabs.length]);

  return (
    <div
      ref={listRef}
      className="ed-tabs-list"
      role="tablist"
      aria-label="Open files"
    >
      {tabs.map((tab) => (
        <TabButton
          key={tab.id}
          tab={tab}
          active={tab.id === activeId}
          focusTerminal={focusTerminal}
        />
      ))}
    </div>
  );
}
