/**
 * Where a joined project's files are, as the window's remote face asks it
 * (Phase 382, build/p382/SPEC.md §6.2, D19, D24, D28, D29).
 *
 * A Sessions join whose owner shared its files and history is drawn with the
 * face a project on another machine already has (the Explorer, Source
 * Control's history and changes, a read only editor), and that face asks three
 * questions of the machine a target names: its label, whether it answers, and
 * the folder Tortie may write under there. A joined project's machine id is
 * `share:<joinId>` and names no machine, so each of those three questions asks
 * this module FIRST for a `share:` id (`../state/machines-slice.ts`), and the
 * answers are the join's own: the label is the From its link named, answering
 * is the join's, and there is no folder to write under, ever.
 *
 * `files` is MAIN'S: main asks the owner's door once when the join's tab opens
 * and keeps the answer in memory (`SharedJoin.files`), so a join from before
 * this phase, or one whose link was made without the box, reads false and its
 * tab draws exactly what it drew before (D29). `revision` moves when main's
 * live read of the owner's working changes moved (D24); the remote reread hook
 * reads every looked-at view of that share again once per move.
 *
 * WHY A STORE OF ITS OWN, and not a read of `../state/sharing-slice.ts`. The
 * machines slice is part of the app store, and the sharing slice imports the
 * app store, so a read of the sharing slice from the machines slice would close
 * a runtime import cycle (`build/assert-no-runtime-cycles.mjs` allows none).
 * This module imports nothing of the window: the sharing slice hands it the
 * joins whenever they move (`notePlaces`), and every reader asks it.
 *
 * Nothing here is written to disk: the places live in memory for the run, and
 * a place carries no file, folder or commit name of the owner's (D25).
 */

import { create } from 'zustand';
import type { SharedJoin } from '@shared/ipc';
import { isSharedMachineId } from '@shared/shared-projects';

/** One joined project, as the remote face reads it. */
export interface SharedPlace {
  /** The owner's Mac as the link named it (`SharedJoin.from`). */
  readonly label: string;
  /** Whether the owner's door answers this Mac now. */
  readonly answering: boolean;
  /** Whether the owner shared its files and history, as main last heard (D19). */
  readonly files: boolean;
  /** Moves when main's live read of the owner's working changes moved (D24). */
  readonly revision: number;
}

/**
 * A join as main sends it, read with the two fields Phase 382 appends to
 * `SharedJoin` (`files?: true`, `filesRevision?: number`). They are read
 * strictly: only `true` is files, only a finite number a revision, so a main
 * from before this phase reads as no files, narrower and never wider.
 */
type JoinView = SharedJoin & { readonly files?: unknown; readonly filesRevision?: unknown };

interface PlacesState {
  readonly byId: Readonly<Record<string, SharedPlace>>;
}

/** The places, by the join's machine id (`share:<joinId>`). */
export const useSharedPlaces = create<PlacesState>(() => ({ byId: {} }));

/** One join, as a place. */
export function placeOfJoin(join: SharedJoin): SharedPlace {
  const view = join as JoinView;
  // An Orchestrator join keeps its own copy of the code (D29): its tab is a
  // project on this Mac's disk, never a remote face, so it never has files here.
  const sessions = view.flavor !== 'orchestrator';
  const revision = typeof view.filesRevision === 'number' && Number.isFinite(view.filesRevision) ? view.filesRevision : 0;
  return {
    label: view.from,
    answering: view.answering === true,
    files: sessions && view.files === true,
    revision
  };
}

function samePlace(a: SharedPlace | undefined, b: SharedPlace): boolean {
  return (
    a !== undefined &&
    a.label === b.label &&
    a.answering === b.answering &&
    a.files === b.files &&
    a.revision === b.revision
  );
}

/**
 * The joins main holds, as places. The sharing slice calls this whenever its
 * joins move; a list that moves no place writes nothing, so a reader that
 * subscribes is not woken for nothing.
 */
export function notePlaces(joins: readonly SharedJoin[]): void {
  const before = useSharedPlaces.getState().byId;
  const next: Record<string, SharedPlace> = {};
  let moved = false;
  for (const join of joins) {
    if (!isSharedMachineId(join.id)) continue;
    const place = placeOfJoin(join);
    const old = before[join.id];
    next[join.id] = samePlace(old, place) && old !== undefined ? old : place;
    if (next[join.id] !== old) moved = true;
  }
  if (!moved && Object.keys(before).length === Object.keys(next).length) return;
  useSharedPlaces.setState({ byId: next });
}

/** The place a machine id names, or null: a machine id that is not `share:`, or a join main no longer lists. */
export function sharedPlaceOf(machineId: string | null | undefined): SharedPlace | null {
  if (!isSharedMachineId(machineId)) return null;
  return useSharedPlaces.getState().byId[machineId as string] ?? null;
}

/** The same, for a component, which draws again when the place moves. */
export function useSharedPlace(machineId: string | null | undefined): SharedPlace | null {
  return useSharedPlaces((s) => (isSharedMachineId(machineId) ? (s.byId[machineId as string] ?? null) : null));
}

/**
 * Whether a target's machine id is a joined project whose files the owner
 * shared. False for every other id, a share without files and a join main no
 * longer lists: each of those reads nothing, as before this phase.
 */
export function sharedFilesOn(machineId: string | null | undefined): boolean {
  return sharedPlaceOf(machineId)?.files === true;
}

/**
 * Whether a target is a joined project that READS NOTHING: a `share:` id with
 * no files (Phase 378's D32, unchanged for it). One predicate, so the Explorer,
 * Source Control and the editor cannot disagree about which shared tabs draw.
 */
export function sharedReadsNothing(machineId: string | null | undefined): boolean {
  return isSharedMachineId(machineId) && !sharedFilesOn(machineId);
}

/**
 * PHASE 382 (D29). Whether a sidebar view of a shared tab is the empty view:
 * every view of a share but the Explorer, unless its owner shared the files,
 * when Source Control draws too. Search, Context and Architecture stay empty
 * for every share. Never true for a tab that is not a share.
 */
export function sharedViewIsBlank(shared: boolean, files: boolean, view: string): boolean {
  if (!shared || view === 'explorer') return false;
  return !(files && view === 'scm');
}
