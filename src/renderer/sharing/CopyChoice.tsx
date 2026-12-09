/**
 * The press that chooses the copy of the code an Orchestrator join uses (Phase
 * 383, build/p383/SPEC.md D8 to D11, §5): the join sheet's Into row before
 * Join, and the setup sheet's Code row after it, until Start.
 *
 * ONE PRESS, ONE READ, ONE NATIVE MENU (D9). The button's text is the row's
 * own words, which the sheet that mounts it hands in (the join sheet's Into,
 * the setup sheet's Code row as main composed it), so no resting face gains a
 * word. Its press asks main `sharing:copies` ONCE and opens a NATIVE menu
 * through `ui:popupMenu` at the button's bottom left corner: each copy main
 * offered (its folder, with its branch and its changes under it), a separator,
 * `A fresh copy in <folder>` when a folder is free, and `Use a folder I
 * already have…`. The item pressed goes back as ONE `sharing:chooseCopy`;
 * a dismissed menu sends nothing. Nothing reads main or opens a menu from an
 * effect, a timer or a push: `pressCopyChoice` runs inside the button's click
 * alone, and the folder panel is main's, opened by main on the pick item.
 *
 * THE WINDOW NEVER SENDS A PATH (D9). A copy goes back as the opaque id main
 * minted for that reading, a new copy as `{ fresh: true }`, the panel as
 * `{ pick: true }`; a folder the menu draws is main's words and is never sent.
 * Before Join the press names the arrival's handle, after Join the join's id.
 *
 * WHAT IT ANSWERS. Main's copies, read or answered, go to the sheet that
 * mounts it (`onCopies`), which draws its row and main's sentence from them;
 * a press that read nothing draws nothing. Since Phase 383.1
 * (build/p3831/SPEC.md D6) a dismissed menu, which chose nothing, leaves the
 * join sheet's Into on the arrival's words. One press at a time: a second
 * click while one runs is that one.
 *
 * IT IMPORTS NO STORE. The Settings window draws the setup sheet too and must
 * not load the main window's state; the bridge is the one way out, and a test
 * hands a host of its own.
 */

import React, { useEffect, useRef } from 'react';
import type { InstalledGmuxApi, PopupMenuItem, SharedCopies, SharedCopyPress } from '@shared/ipc';
import { gmuxBridge } from '../bridge';
import { Codicon } from '../icons';
import { USE_A_FOLDER_I_HAVE, copySublabel, freshCopyIn } from './sharing-copy';
import './sharing.css';

/** Whose copy is chosen: an arrival before Join, a join after it. Exactly one key. */
export type CopyTarget = { handle: string } | { joinId: string };

/** The two bridge members a press reaches, and the menu. */
export interface CopyChoiceHost {
  sharing: Pick<InstalledGmuxApi['sharing'], 'copies' | 'chooseCopy'>;
  popupMenu: InstalledGmuxApi['popupMenu'];
}

/** A menu item's id for a copy: never a bare id, so no copy can read as the two items after it. */
const COPY_ITEM = 'copy:';
const FRESH_ITEM = 'fresh';
const PICK_ITEM = 'pick';

/** The target as it goes to main: a fresh object with its one key, whatever the caller's held. */
function targetOf(target: CopyTarget): CopyTarget {
  return 'handle' in target ? { handle: target.handle } : { joinId: target.joinId };
}

/** Whether main's answer is copies the menu can be built from. */
export function readableCopies(answer: unknown): answer is SharedCopies {
  if (answer === null || typeof answer !== 'object') return false;
  const c = answer as Partial<SharedCopies>;
  return Array.isArray(c.copies) && (c.fresh === null || typeof c.fresh === 'string');
}

/**
 * PURE. The menu's items, in D9's order: each copy main offered with its line,
 * a separator, the fresh copy when main named a free folder, and the panel.
 */
export function copyMenuItems(copies: SharedCopies): PopupMenuItem[] {
  const items: PopupMenuItem[] = [];
  for (const copy of copies.copies) {
    const sub = copySublabel(copy.branch, copy.changes);
    items.push(sub === null ? { id: COPY_ITEM + copy.id, label: copy.folder } : { id: COPY_ITEM + copy.id, label: copy.folder, sublabel: sub });
  }
  if (items.length > 0) items.push({ id: 'separator', label: '', type: 'separator' });
  if (copies.fresh !== null) items.push({ id: FRESH_ITEM, label: freshCopyIn(copies.fresh) });
  items.push({ id: PICK_ITEM, label: USE_A_FOLDER_I_HAVE });
  return items;
}

/**
 * PURE. What a pressed item asks main for, or null for an item this reading
 * did not offer (a dismissal, a separator, a copy the reading did not hold,
 * the fresh copy when no folder was free). Never a path.
 */
export function pressOfItem(item: string | null, copies: SharedCopies): SharedCopyPress | null {
  if (item === null) return null;
  if (item === PICK_ITEM) return { pick: true };
  if (item === FRESH_ITEM) return copies.fresh === null ? null : { fresh: true };
  if (!item.startsWith(COPY_ITEM)) return null;
  const id = item.slice(COPY_ITEM.length);
  return copies.copies.some((c) => c.id === id) ? { copy: id } : null;
}

/** What one press came to. `copies`, when present, is main's latest word, for the sheet to draw. */
export type CopyChoiceOutcome =
  | { kind: 'unsupported' }
  | { kind: 'unread' }
  | { kind: 'dismissed'; copies: SharedCopies | null }
  | { kind: 'answered'; copies: SharedCopies };

/**
 * One press (D9). `at` is the button's bottom left corner, where the menu
 * opens. `still`, when handed, is asked after each wait: a sheet that went away
 * meanwhile gets no menu and sends no choice.
 */
export async function pressCopyChoice(
  host: CopyChoiceHost | undefined,
  target: CopyTarget,
  at: { x: number; y: number },
  still?: () => boolean
): Promise<CopyChoiceOutcome> {
  if (
    host === undefined ||
    typeof host.sharing?.copies !== 'function' ||
    typeof host.sharing.chooseCopy !== 'function' ||
    typeof host.popupMenu !== 'function'
  ) {
    return { kind: 'unsupported' };
  }
  let read: unknown;
  try {
    read = await host.sharing.copies(targetOf(target));
  } catch {
    return { kind: 'unread' };
  }
  if (!readableCopies(read)) return { kind: 'unread' };
  const copies = read;
  if (still !== undefined && !still()) return { kind: 'dismissed', copies: null };
  const items = copyMenuItems(copies);
  let item: string | null;
  try {
    item = await host.popupMenu({ x: Math.round(at.x), y: Math.round(at.y), items });
  } catch {
    return { kind: 'dismissed', copies };
  }
  const choice = pressOfItem(item, copies);
  if (choice === null) return { kind: 'dismissed', copies };
  if (still !== undefined && !still()) return { kind: 'dismissed', copies: null };
  let answer: unknown;
  try {
    answer = await host.sharing.chooseCopy({ ...targetOf(target), choice });
  } catch {
    return { kind: 'unread' };
  }
  // Null: the choice is no longer this join's to make (Start ran, or it left).
  return readableCopies(answer) ? { kind: 'answered', copies: answer } : { kind: 'unread' };
}

/** The installed bridge as a host, or undefined where there is no preload. */
function bridgeHost(): CopyChoiceHost | undefined {
  const api = gmuxBridge();
  if (api === undefined) return undefined;
  return { sharing: api.sharing, popupMenu: (input) => api.popupMenu(input) };
}

export interface CopyChoiceProps {
  target: CopyTarget;
  /** The row's own words, drawn as given: the button adds none. */
  text: string;
  /** Main's copies after a press read or answered them. */
  onCopies(copies: SharedCopies): void;
  /** A test's host; the bridge otherwise. */
  host?: CopyChoiceHost;
}

/** The button. Its press is the only thing that reads main or opens the menu. */
export function CopyChoice({ target, text, onCopies, host }: CopyChoiceProps): React.JSX.Element {
  const live = useRef(true);
  const busy = useRef(false);
  useEffect(() => {
    live.current = true;
    return () => {
      live.current = false;
    };
  }, []);
  return (
    <button
      type="button"
      className="sharing-copy-choice"
      data-sharing-press="copy"
      aria-haspopup="menu"
      onClick={(e) => {
        if (busy.current) return;
        busy.current = true;
        const r = e.currentTarget.getBoundingClientRect();
        void pressCopyChoice(host ?? bridgeHost(), target, { x: r.left, y: r.bottom }, () => live.current).then(
          (outcome) => {
            busy.current = false;
            if (!live.current) return;
            if ((outcome.kind === 'answered' || outcome.kind === 'dismissed') && outcome.copies !== null) onCopies(outcome.copies);
          },
          () => {
            busy.current = false;
          }
        );
      }}
    >
      <span className="sharing-copy-text">{text}</span>
      <Codicon name="chevron-down" size="sm" className="sharing-copy-mark" />
    </button>
  );
}
