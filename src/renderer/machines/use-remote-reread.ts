/**
 * ONE hook that reads a remote view again at the right moments (Phase 230).
 *
 * ## The four moments, and nothing on a clock
 *
 *   sign in   the machine starts answering while the view holds a link shaped
 *             refusal: one more read, once per sign in. This is the Phase
 *             90.3 fix round shape that lived in tree/FilesSection.tsx and
 *             scm/ScmSection.tsx, lifted here and applied to every view
 *   looked    the view is opened, or its tab is activated, or its group is
 *             expanded, while the store already holds an answer for the target
 *   focus     the window regains focus, or the document becomes visible again
 *   write     one of Tortie's OWN writes lands on that machine, announced by
 *             the site that read the answer (../machines/remote-writes.ts)
 *   moved     PHASE 382 (build/p382/SPEC.md D24), a joined project alone: main's
 *             live read of the owner's working changes moved
 *             (`SharedJoin.filesRevision`, read through ../sharing/place.ts).
 *             A view that is looked at, and holds an answer, reads once more
 *             per move, through the same coalescing window. Main's read runs
 *             on the joins' own 3 s tick while the tab is open and the window
 *             is in front; this hook adds no clock of its own
 *
 * NO TIMER POLL. The one timer in this file is a 150 ms coalescing window,
 * being the same window ../state/repo-changed.ts uses for the local watcher,
 * and it is armed only by one of the four moments above. It never re-arms
 * itself, so a view that nobody touches makes no read at all; the harness
 * drive ../app/remote-boot-drive.ts counts reads across 2.5 s of nothing
 * happening and fails if the count moves. Research 85 section 8 rules that a
 * remote folder is never a subscription, and this hook is not one.
 *
 * ## What the consumer says, and what it does not
 *
 * The consumer folds its own store into one word, `held` (../machines/
 * reread.ts says the four), says whether it is looking (`active`), names the
 * read to run, and may name itself as `self` so a store that already re-reads
 * after its own write does not read twice, and may narrow which write kinds
 * it cares about. The hook asks the app store whether the machine is
 * answering, through `machineAnswering`, which reads the ONE link fact
 * `MachineStateView.link` carries. Phase 231 splits that fact in two; if it
 * lands after this, the question here is the LINK, being whether an ask of
 * that machine would be attempted at all, and never the session feed.
 *
 * ## Why the moments are read through a ref
 *
 * The looked, focus and write effects fire on the MOMENT and not on every
 * change of the answer, so they read `held`, `answering` and `active` from a
 * ref written on every render rather than listing them as dependencies. A
 * looked effect keyed on the held answer would fire again when the read it
 * caused landed, which is the shape of a loop.
 */

import { useCallback, useEffect, useRef } from 'react';
import { isLocalTarget, targetKey } from '@shared/workspace-target';
import type { WorkspaceTarget } from '@shared/workspace-target';
import { useApp } from '../state/store';
import { machineAnswering } from '../state/machines-slice';
import { useSharedPlace } from '../sharing/place';
import { createSignInRetry, rereadNow } from './reread';
import type { RereadHeld } from './reread';
import { onRemoteWrite, onWindowLooked } from './remote-writes';
import type { RemoteWriteKind } from './remote-writes';

/**
 * How long two moments may sit before they are one read. The local watcher
 * bus uses the same number, so a burst of writes repaints a remote view in the
 * same rhythm a burst of local changes repaints a local one.
 */
export const REMOTE_REREAD_COALESCE_MS = 150;

const EVERY_KIND: readonly RemoteWriteKind[] = ['file', 'index', 'commit'];

export interface RemoteRereadSpec {
  /** The tab's target. Null, or a folder on this Mac, makes the hook inert. */
  target: WorkspaceTarget | null;
  /** What the store holds for that target, folded into one word. */
  held: RereadHeld;
  /** Whether the view is looking. Defaults to true. Collapsed groups say false. */
  active?: boolean;
  /** Which write kinds this view re-reads for. Defaults to all three. */
  writes?: readonly RemoteWriteKind[];
  /** This view's own announcer name, so its own write does not read twice. */
  self?: string;
  /** The read. It is the store's refresh, never a new call. */
  read: () => void;
}

/**
 * PHASE 382 (build/p382/SPEC.md D24). The moved moment, decided: given the
 * revision this view last saw (null before its first), the share's revision
 * now (null for anything that is not a share with files), and what the view
 * holds and whether it looks, whether ONE read is owed, and the revision it
 * has now seen. The first revision a view sees is where it starts and never a
 * move; a view that is not looking, or holds no answer yet, reads nothing.
 */
export function movedRead(
  seen: number | null,
  revision: number | null,
  held: RereadHeld,
  active: boolean
): { seen: number | null; read: boolean } {
  if (revision === null) return { seen: null, read: false };
  if (seen === null || seen === revision) return { seen: revision, read: false };
  return { seen: revision, read: active && held === 'answered' };
}

/**
 * Re-read a remote view at the four moments. Returns nothing; the store the
 * consumer reads from is what changes.
 */
export function useRemoteReread(spec: RemoteRereadSpec): void {
  const { target, held, read } = spec;
  const active = spec.active ?? true;
  const writes = spec.writes ?? EVERY_KIND;
  const self = spec.self;

  const remote = target !== null && !isLocalTarget(target) ? target : null;
  const key = remote === null ? null : targetKey(remote);
  const machineId = remote === null ? null : remote.machineId;
  const machineStates = useApp((s) => s.machineStates);
  // PHASE 382 (D24, D28). A joined project's place, subscribed, so its
  // answering and its live revision move this hook; `machineAnswering` reads
  // the same place for a `share:` id.
  const place = useSharedPlace(machineId);
  const answering =
    machineId !== null &&
    (place !== null ? place.answering : machineAnswering(machineStates, machineId));
  const revision = place !== null && place.files ? place.revision : null;

  // The latest of everything a moment reads, so the moment effects below can
  // key on the moment alone.
  const latest = useRef({ held, active, answering, read, writes, self });
  latest.current = { held, active, answering, read, writes, self };

  const retry = useRef(createSignInRetry()).current;
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);

  /** One read for every moment that lands inside the window. */
  const schedule = useCallback((): void => {
    if (pending.current !== null) return;
    pending.current = setTimeout(() => {
      pending.current = null;
      latest.current.read();
    }, REMOTE_REREAD_COALESCE_MS);
  }, []);

  // A view that unmounts with a read pending reads nothing.
  useEffect(
    () => () => {
      if (pending.current !== null) clearTimeout(pending.current);
      pending.current = null;
    },
    []
  );

  // -- sign in ---------------------------------------------------------------
  useEffect(() => {
    if (retry.consider(key, answering, held)) schedule();
  }, [retry, key, answering, held, schedule]);

  // -- looked: the view opened, the tab activated, the group expanded --------
  //
  // Keyed on the moment, being the target and whether the view is looking, and
  // deliberately not on the held answer, for the reason in the header.
  useEffect(() => {
    if (key === null || !active) return;
    const now = latest.current;
    if (rereadNow({ key, answering: now.answering, held: now.held, active })) {
      schedule();
    }
  }, [key, active, schedule]);

  // -- focus: the person came back to the window -----------------------------
  useEffect(() => {
    if (key === null) return;
    return onWindowLooked(() => {
      const now = latest.current;
      if (
        rereadNow({
          key,
          answering: now.answering,
          held: now.held,
          active: now.active
        })
      ) {
        schedule();
      }
    });
  }, [key, schedule]);

  // -- moved: PHASE 382 (D24), the owner's working changes moved --------------
  //
  // Keyed on the revision alone, read once per move. The first revision a
  // mount sees is where it starts, never a move: the view's own first read
  // (or the looked moment) already reads what that revision says.
  // Held with the key it was seen for, so a view moved to another share starts
  // there rather than reading the other share's number as a move.
  const seenRevision = useRef<{ key: string | null; seen: number | null }>({ key: null, seen: null });
  useEffect(() => {
    const now = latest.current;
    const seen = seenRevision.current.key === key ? seenRevision.current.seen : null;
    const next = movedRead(seen, key === null ? null : revision, now.held, now.active);
    seenRevision.current = { key, seen: next.seen };
    if (next.read) schedule();
  }, [key, revision, schedule]);

  // -- write: one of Tortie's own writes landed on that machine --------------
  useEffect(() => {
    if (key === null || machineId === null) return;
    return onRemoteWrite((write) => {
      if (write.machineId !== machineId) return;
      const now = latest.current;
      if (now.self !== undefined && write.by === now.self) return;
      if (!now.writes.includes(write.kind)) return;
      if (
        rereadNow({
          key,
          answering: now.answering,
          held: now.held,
          active: now.active
        })
      ) {
        schedule();
      }
    });
  }, [key, machineId, schedule]);
}
