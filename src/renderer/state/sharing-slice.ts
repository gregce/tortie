/**
 * Shared Projects in the main window (Phase 378, build/p378/SPEC.md D14, D20,
 * D23, D30, D34, D40, D44): what main said about sharing, and which of the
 * four sharing sheets is up.
 *
 * ITS OWN STORE, NOT A SLICE OF `useApp`, as `useClone`, `useGit` and
 * `useUsage` are: it holds what main pushed about sharing and the one sheet
 * that is up, and nothing in the app store reads either. It names the app
 * store only to land a finished join on its tab and to say a refusal nobody
 * was looking at.
 *
 * WHAT IT HOLDS
 *
 *   owner    his Mac's own sharing: the Macs that joined his folders and the
 *            invites still open (`sharing:status`, then `sharing:changed`).
 *            The dock's Shared with section draws from it.
 *   joins    the projects THIS Mac joined (`sharing:joins`, then
 *            `sharing:joins`). A join's tab opens when main says it is open.
 *   wrote    per session of his, the Mac that last wrote and when (D40). Main
 *            keeps it for the run and pushes it; a relaunch forgets it.
 *   sheet    the one sharing sheet that is up, or none.
 *   held     a link that arrived while his share or raise sheet was up. It
 *            waits for that sheet to close, so a link never takes a sheet
 *            from under his press and is never lost to one.
 *   attempt  a Join under way, with where main says it stands. It outlives
 *            the joining sheet: Hide closes the sheet and the attempt runs on.
 *
 * NO LINK AND NO SECRET EVER LIVES HERE. An arrival is the fields the join
 * sheet draws and an opaque handle (D20); the link his press made lives only
 * in the share sheet's own state while it is up (D7), and Copy link later is
 * main's write to the clipboard (D46).
 *
 * THE SLOT RULE ON THIS SIDE (D20). A link that arrives while a join sheet
 * holding a link, or a Join under way, is up is DROPPED: a page or an agent
 * can fire one while he reads, and it must never swap what he is about to
 * press. Main holds the same rule for its own slot, which keeps the first link
 * until its sheet closes, so every way the join sheet closes without a Join
 * (Cancel, Escape, the scrim, Done on a refusal) hands main the handle it drew
 * through `sharing:stopJoin`, which empties the slot and sends nothing. A join
 * sheet that is up with nothing in it yet (he chose Join a Shared Project… and
 * has not pasted) takes the link, because there is nothing for it to replace.
 */

import { create } from 'zustand';
import type {
  SharedArrival,
  SharedJoin,
  SharedJoinProgress,
  SharedOwnerStatus,
  SharedWroteMark
} from '@shared/ipc';
import { MACHINE_DEFAULT_COLOR } from '@shared/machines';
import { isSharedMachineId } from '@shared/shared-projects';
import type { Project, Session, SessionMachine } from '@shared/types';
import { gmuxBridge } from '../bridge';
import { stripNotAnswering } from '../sharing/sharing-copy';
import { useApp } from './store';

/** The four sharing sheets. At most one is up. */
export type SharingSheet =
  | { readonly kind: 'share'; readonly folder: string; readonly name: string }
  | { readonly kind: 'raise'; readonly device: string }
  | { readonly kind: 'join'; readonly arrival: SharedArrival | null }
  | { readonly kind: 'joining' };

/** A Join under way: what the joining sheet names, and main's last answer. */
export interface SharingAttempt {
  readonly handle: string;
  readonly project: string;
  readonly from: string;
  readonly progress: SharedJoinProgress;
}

export interface SharingState {
  owner: SharedOwnerStatus | null;
  joins: readonly SharedJoin[];
  /**
   * Whether `joins` is main's list yet. Until the boot read lands, a join main
   * lists as open is one whose tab the project list ALREADY holds, so it is
   * adopted and never switched to: a launch keeps the tab he left in front.
   */
  joinsKnown: boolean;
  wrote: Readonly<Record<string, SharedWroteMark>>;
  sheet: SharingSheet | null;
  held: SharedArrival | null;
  attempt: SharingAttempt | null;
}

export const useSharing = create<SharingState>(() => ({
  owner: null,
  joins: [],
  joinsKnown: false,
  wrote: {},
  sheet: null,
  held: null,
  attempt: null
}));

/** How often the joining sheet asks main where a Join stands. Main's memory, not a dial. */
export const JOIN_STEP_POLL_MS = 500;

/** The bridge's sharing member, or null where there is no preload. */
function sharingApi(): NonNullable<ReturnType<typeof gmuxBridge>>['sharing'] | null {
  const api = gmuxBridge()?.sharing;
  return api === undefined || api === null ? null : api;
}

// ---------------------------------------------------------------------------
// What main pushed
// ---------------------------------------------------------------------------

export function applyOwnerStatus(status: SharedOwnerStatus): void {
  useSharing.setState({ owner: status });
}

export function applyWroteMark(mark: SharedWroteMark): void {
  useSharing.setState((s) => ({ wrote: { ...s.wrote, [mark.sessionId]: mark } }));
}

/**
 * The boot read of the joins (hydration): adopted as they stand and nothing
 * switched to, because the project list main answered at boot already holds
 * every open join's tab. From here on, a change is {@link applyJoins}'.
 */
export function adoptJoins(joins: readonly SharedJoin[]): void {
  useSharing.setState({ joins, joinsKnown: true });
}

/**
 * The joins main holds, adopted. A join whose tab main now says is open gets
 * its tab, and the last one opened becomes the active project; a join that
 * went (Leave) or closed takes its tab with it. The tab list is READ from main
 * after the change, exactly as a folder on another machine is opened
 * (`addRemoteProject`), so the ids and the order are main's. Before the boot
 * read has landed nothing is switched to: see `joinsKnown`.
 */
export async function applyJoins(next: readonly SharedJoin[], activate: string | null = null): Promise<void> {
  const { joins: prev, joinsKnown } = useSharing.getState();
  useSharing.setState({ joins: next, joinsKnown: true });
  if (!joinsKnown && activate === null) return;
  const wasOpen = new Set(prev.filter((j) => j.open).map((j) => j.id));
  const nowOpen = new Set(next.filter((j) => j.open).map((j) => j.id));
  const opened = [...nowOpen].filter((id) => !wasOpen.has(id));
  const closed = [...wasOpen].filter((id) => !nowOpen.has(id));
  const target = activate ?? opened[opened.length - 1] ?? null;
  if (opened.length === 0 && closed.length === 0 && target === null) return;
  const projects = gmuxBridge()?.projects;
  if (projects === undefined) return;
  let list: Project[];
  try {
    list = await projects.list();
  } catch {
    return;
  }
  useApp.setState({ projects: list });
  const app = useApp.getState();
  const landing = target === null ? undefined : list.find((p) => p.machineId === target);
  if (landing !== undefined) {
    app.setActiveProject(landing.id);
  } else if (app.activeProjectId !== null && !list.some((p) => p.id === app.activeProjectId)) {
    app.setActiveProject(list[0]?.id ?? null);
  }
}

/** Main's answer to one join notice: the label and the project, and Remove. */
export function removeJoinedMac(device: string): void {
  const api = sharingApi();
  if (api === null) return;
  void api.removeMac(device).then(applyOwnerStatus, () => undefined);
}

/** Lower a joined Mac to Read: a narrowing, so no confirmation (D16). */
export function lowerJoinedMac(device: string): void {
  const api = sharingApi();
  if (api === null) return;
  void api.setLevel({ device, level: 'read' }).then(applyOwnerStatus, () => undefined);
}

// ---------------------------------------------------------------------------
// The sheets
// ---------------------------------------------------------------------------

/** Share Project…, from a tab's menu or the File menu: his folder and its name. */
export function openShareSheet(folder: string, name: string): void {
  useSharing.setState({ sheet: { kind: 'share', folder, name } });
}

/** Read and write, from the Shared with row's menu: the raise asks first (D16). */
export function openRaiseSheet(device: string): void {
  useSharing.setState({ sheet: { kind: 'raise', device } });
}

/**
 * Join a Shared Project…, from the + menu or the File menu: the same sheet a
 * link fills, empty, for a link he pastes (D27). A Join under way is shown
 * instead, because there is one attempt at a time.
 */
export function openJoinSheet(): void {
  const s = useSharing.getState();
  if (s.attempt !== null) {
    useSharing.setState({ sheet: { kind: 'joining' } });
    return;
  }
  if (s.sheet !== null) return;
  useSharing.setState({ sheet: { kind: 'join', arrival: null } });
}

/**
 * A link that arrived from outside (`open-url`, pulled from main's slot). See
 * the slot rule in this file's header: it never replaces a link he is looking
 * at, it waits behind his own share or raise sheet, and it fills an empty join
 * sheet. Answers whether it is now drawn.
 */
export function offerArrival(arrival: SharedArrival): boolean {
  const s = useSharing.getState();
  if (s.attempt !== null) return false;
  if (s.sheet === null) {
    useSharing.setState({ sheet: { kind: 'join', arrival }, held: null });
    return true;
  }
  if (s.sheet.kind === 'join') {
    if (s.sheet.arrival !== null) return false;
    useSharing.setState({ sheet: { kind: 'join', arrival } });
    return true;
  }
  if (s.sheet.kind === 'joining') return false;
  useSharing.setState({ held: arrival });
  return false;
}

/** What his own paste read back (D27): he chose it, so it replaces what was drawn. */
export function showPastedArrival(arrival: SharedArrival): void {
  const s = useSharing.getState();
  if (s.sheet?.kind !== 'join') return;
  useSharing.setState({ sheet: { kind: 'join', arrival } });
}

/** Close whichever sheet is up; a link that waited behind it is drawn now. */
export function closeSharingSheet(): void {
  const { held } = useSharing.getState();
  useSharing.setState({ sheet: held === null ? null : { kind: 'join', arrival: held }, held: null });
}

/**
 * Cancel on the join sheet (and Escape, and a press on the scrim). MAIN'S SLOT
 * HOLDS THE FIRST LINK UNTIL ITS SHEET CLOSES, and drops every newer one while
 * it does (src/main/sharing/arrival.ts), so the sheet closing says so:
 * `sharing:stopJoin` with the handle it drew, which for a handle no Join was
 * started for empties the slot and sends nothing. Without it the next link
 * would be dropped for as long as Tortie runs.
 */
export function cancelJoinSheet(): void {
  const s = useSharing.getState();
  const handle = s.sheet?.kind === 'join' ? (s.sheet.arrival?.handle ?? null) : null;
  closeSharingSheet();
  releaseHandle(handle);
}

/** Tell main a drawn link's sheet is gone; nothing for no handle. */
function releaseHandle(handle: string | null): void {
  const api = sharingApi();
  if (api === null || handle === null || handle.length === 0) return;
  void api.stopJoin(handle).catch(() => undefined);
}

// ---------------------------------------------------------------------------
// The Join (D21, D34)
// ---------------------------------------------------------------------------

let pollTimer: ReturnType<typeof setInterval> | null = null;

function stopPolling(): void {
  if (pollTimer !== null) {
    clearInterval(pollTimer);
    pollTimer = null;
  }
}

/** Whether `step` ends an attempt. */
export function joinEnded(step: SharedJoinProgress['step']): boolean {
  return step === 'done' || step === 'refused' || step === 'stopped';
}

/**
 * His press on Join: THE ONE PATH THAT SENDS ANYTHING TO THE MAC A LINK NAMES
 * (D21), and only for a link main read and did not refuse. The first
 * `sharing:join` starts the attempt and answers when it ends; while it runs,
 * the joining sheet asks again every {@link JOIN_STEP_POLL_MS} for where it
 * stands, which main answers from memory at once.
 *
 * On `done` the join's tab opens and becomes the active project. On `refused`
 * the sheet says main's sentence, or, when he hid the sheet, a notice does. On
 * `stopped` (his Stop) the sheet closes. Nothing is retried.
 */
export async function startJoin(arrival: SharedArrival): Promise<void> {
  const api = sharingApi();
  if (api === null || arrival.refusal !== null) return;
  if (useSharing.getState().attempt !== null) return;
  const handle = arrival.handle;
  const before = new Set(useSharing.getState().joins.map((j) => j.id));
  useSharing.setState({
    sheet: { kind: 'joining' },
    attempt: {
      handle,
      project: arrival.project,
      from: arrival.from,
      progress: { handle, step: 'finding', since: Date.now(), refusal: null }
    }
  });
  const ended = api.join(handle);
  stopPolling();
  pollTimer = setInterval(() => {
    void api.join(handle).then(
      (progress) => {
        const now = useSharing.getState().attempt;
        if (now === null || now.handle !== handle || joinEnded(progress.step)) return;
        if (now.progress.step === progress.step && now.progress.since === progress.since) return;
        useSharing.setState({ attempt: { ...now, progress } });
      },
      () => undefined
    );
  }, JOIN_STEP_POLL_MS);
  let end: SharedJoinProgress;
  try {
    end = await ended;
  } catch {
    end = { handle, step: 'refused', since: Date.now(), refusal: null };
  } finally {
    stopPolling();
  }
  await finishJoin(arrival, end, before);
}

async function finishJoin(arrival: SharedArrival, end: SharedJoinProgress, before: ReadonlySet<string>): Promise<void> {
  const shown = useSharing.getState().sheet?.kind === 'joining';
  if (end.step === 'done') {
    useSharing.setState((s) => ({ attempt: null, sheet: s.sheet?.kind === 'joining' ? null : s.sheet }));
    const api = sharingApi();
    if (api === null) return;
    let joins: SharedJoin[];
    try {
      joins = await api.joins();
    } catch {
      return;
    }
    const fresh = joins.find((j) => !before.has(j.id));
    const same = joins.find((j) => j.name === arrival.project && j.from === arrival.from);
    await applyJoins(joins, (fresh ?? same)?.id ?? null);
    return;
  }
  if (end.step === 'stopped') {
    useSharing.setState((s) => ({ attempt: null, sheet: s.sheet?.kind === 'joining' ? null : s.sheet }));
    return;
  }
  // Refused: the sheet keeps the attempt to draw main's sentence; a hidden
  // sheet hands it to a notice, so a refusal is never said to nobody.
  if (shown) {
    useSharing.setState((s) => (s.attempt === null ? s : { attempt: { ...s.attempt, progress: end } }));
    return;
  }
  useSharing.setState({ attempt: null });
  // Main's one sentence, or, when the attempt never reached main's answer, the
  // sheet's own words for a Mac that did not answer.
  useApp.getState().toast('error', end.refusal ?? stripNotAnswering(arrival.from), { sticky: true });
}

/** Stop: main ends the attempt and writes nothing (D34). */
export function stopJoin(): void {
  const s = useSharing.getState();
  const api = sharingApi();
  if (s.attempt === null || api === null) return;
  void api.stopJoin(s.attempt.handle).catch(() => undefined);
}

/** Hide: the sheet goes and the attempt runs on (D34). */
export function hideJoining(): void {
  useSharing.setState((s) => ({ sheet: s.sheet?.kind === 'joining' ? null : s.sheet }));
}

/**
 * Done, on a refused attempt's sheet: the attempt is over and the sheet goes.
 * A link refused when Join judged it again stays in main's slot so the sheet
 * could say why; Done releases it, as Cancel does.
 */
export function dismissJoining(): void {
  const handle = useSharing.getState().attempt?.handle ?? null;
  useSharing.setState((s) => ({ attempt: null, sheet: s.sheet?.kind === 'joining' ? null : s.sheet }));
  releaseHandle(handle);
}

// ---------------------------------------------------------------------------
// Reads the surfaces share
// ---------------------------------------------------------------------------

/** Whether a project is one this Mac joined (its folder is on his Mac). */
export function isSharedProject(project: Pick<Project, 'machineId'> | null | undefined): boolean {
  return project !== null && project !== undefined && isSharedMachineId(project.machineId);
}

/**
 * The badge a joined project's tab wears: the owner's Mac as the link named it
 * (D30). A shared session already carries that machine, as main composed it,
 * so its first session's is the badge; with none yet, the join's own `from`.
 * Null for any other tab, and for a join this window has not heard of yet.
 */
export function sharedTabMachine(
  project: Pick<Project, 'machineId'>,
  sessions: readonly Session[],
  joins: readonly SharedJoin[]
): SessionMachine | null {
  const id = project.machineId;
  if (id === undefined || !isSharedMachineId(id)) return null;
  const carried = sessions.find((s) => s.machine?.id === id)?.machine;
  if (carried !== undefined) return carried;
  const join = joins.find((j) => j.id === id);
  if (join === undefined) return null;
  return {
    id,
    label: join.from,
    color: MACHINE_DEFAULT_COLOR,
    answering: join.answering,
    canRestore: false,
    restoreReason: null
  };
}

/** The Macs that joined one of his folders, in main's order (D44). */
export function macsSharingFolder(owner: SharedOwnerStatus | null, folder: string): SharedOwnerStatus['macs'] {
  if (owner === null) return [];
  return owner.macs.filter((m) => m.folder === folder);
}
