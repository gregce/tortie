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
 *
 * PHASE 379 (build/p379/SPEC.md D16, D17, D19, D21, D28, D37). Orchestrator
 * adds four things here and moves nothing above.
 *
 *   teams    per folder ON THIS MAC, the team main read from the tree it last
 *            materialized (`sharing:team`, then the event of the same name):
 *            the other Mac and whether it answers, who holds each phase, the
 *            release, the other Mac's setup line (his Mac only), the files it
 *            dropped. The dock's team section and the region's strip draw it;
 *            nothing here writes to the folder. Main broadcasts a team that
 *            MOVED and never one that went (his last Orchestrator Mac
 *            removed, the second person's Leave), so every folder holding a
 *            team, and the active tab's folder, is asked again whenever the
 *            owner's status or the joins move, and a null answer takes the
 *            team away.
 *   sheets   two more kinds, `setup` and `rule`, each naming its join: the
 *            setup sheet (six rows, then Start) and the changed rule's sheet.
 *            ../sharing/SetupSheet.tsx and RuleSheet.tsx draw them, mounted by
 *            ../app/lazy-modals.tsx on these kinds as Phase 378's four are.
 *   marks    the write marks main holds are READ at hydration
 *            (`sharing:writeMarks`, D37), so a reloaded window draws them; an
 *            event that landed first is never replaced by an older mark.
 *   keys     Send keys (D24, D28): one call, main's one sentence said as a
 *            notice. No key's name or value passes through this store.
 *
 * THE STRIP'S ONE QUESTION, whose Mac this is (D17). `<his Mac> is not
 * answering. Takes and notes wait.` is true on the SECOND Mac alone: on his
 * Mac the hub is local and his takes never wait, whatever the other Mac does.
 * A team carries no role, so it is read from the owner's status: on his Mac a
 * team exists only while an Orchestrator Mac of that folder is joined (main's
 * coordinator answers null otherwise), so a folder an Orchestrator Mac joined
 * on THIS Mac's door is his; any other folder with a team is the second
 * Mac's. Before the owner's status is read nothing is said.
 *
 * PHASE 382 (build/p382/SPEC.md D19, D24, D28). A join main lists may carry
 * `files` (its owner shared the files and history, learned when its tab
 * opened) and `filesRevision` (moved by main's live read). Both ride on the
 * join as main sent them, in memory; every move of the joins is handed to
 * ../sharing/place.ts, which the remote face asks for a `share:` id.
 */

import { create } from 'zustand';
import { useEffect } from 'react';
import type {
  SharedArrival,
  SharedJoin,
  SharedJoinedMac,
  SharedJoinProgress,
  SharedOwnerStatus,
  SharedStarted,
  SharedTeam,
  SharedWroteMark
} from '@shared/ipc';
import { MACHINE_DEFAULT_COLOR } from '@shared/machines';
import { isSharedMachineId } from '@shared/shared-projects';
import type { Project, Session, SessionMachine } from '@shared/types';
import { isLocalTarget, targetOfProject } from '@shared/workspace-target';
import { gmuxBridge } from '../bridge';
import { JOINED_SESSIONS_ONLY, keepsKeysNotice, stripNotAnswering } from '../sharing/sharing-copy';
import { notePlaces } from '../sharing/place';
import { errorText } from './errors';
import { useApp } from './store';

/** The sharing sheets. At most one is up. */
export type SharingSheet =
  | { readonly kind: 'share'; readonly folder: string; readonly name: string }
  | { readonly kind: 'raise'; readonly device: string }
  | { readonly kind: 'join'; readonly arrival: SharedArrival | null }
  | { readonly kind: 'joining' }
  // Phase 379 (D19, D21): the second Mac's setup of one Orchestrator join, and
  // a changed rule (or new key names) waiting for its Accept.
  | { readonly kind: 'setup'; readonly joinId: string }
  | { readonly kind: 'rule'; readonly joinId: string };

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
  /** Phase 379 (D16): the team of each Orchestrator folder on this Mac, by that folder. */
  teams: Readonly<Record<string, SharedTeam>>;
}

export const useSharing = create<SharingState>(() => ({
  owner: null,
  joins: [],
  joinsKnown: false,
  wrote: {},
  sheet: null,
  held: null,
  attempt: null,
  teams: {}
}));

/**
 * PHASE 382 (build/p382/SPEC.md D28). Every move of the joins is handed to
 * ../sharing/place.ts, which the remote face's three machine questions ask for
 * a `share:` id (its label, whether it answers, whether its files were shared).
 * Handed rather than read there, because the machines slice is part of the app
 * store and this store imports the app store: a read the other way would close
 * a runtime import cycle. `files` and `filesRevision` ride on each join as main
 * sends them (D19, D24); nothing here writes them anywhere.
 */
useSharing.subscribe((s, prev) => {
  if (s.joins !== prev.joins) notePlaces(s.joins);
});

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
  // Phase 379: a Mac joined or removed can make or end a team on his Mac,
  // and main says only a team that moved, so each folder asked about is asked
  // again (see `teams` in this file's header).
  refreshTeams();
}

export function applyWroteMark(mark: SharedWroteMark): void {
  useSharing.setState((s) => ({ wrote: { ...s.wrote, [mark.sessionId]: mark } }));
}

/**
 * The marks main held when this window asked (D37), adopted under any mark an
 * event already brought: per session the later of the two is kept, so a read
 * that answers after a newer write never takes that write's mark back.
 */
export function adoptWriteMarks(marks: readonly SharedWroteMark[]): void {
  useSharing.setState((s) => {
    const wrote: Record<string, SharedWroteMark> = { ...s.wrote };
    for (const mark of marks) {
      const held = wrote[mark.sessionId];
      if (held === undefined || held.at < mark.at) wrote[mark.sessionId] = mark;
    }
    return { wrote };
  });
}

// ---------------------------------------------------------------------------
// Phase 379: the team of each Orchestrator folder (D16, D17)
// ---------------------------------------------------------------------------

/** The reads in flight, one per folder: a second ask while one runs is the same ask. */
const teamReads = new Map<string, Promise<void>>();

/**
 * THE INTEGRATOR (Phase 379, D20): after Start on the second Mac, the session
 * Start made is opened as a create here would open it: its project's tab
 * (main added the project, and this window lists projects only when it asks)
 * and the session in front, whatever its status: putting a session in front
 * starts nothing, because a restore is a press.
 *
 * PHASE 379.2 (build/p3792/SPEC.md D3): Open on that join after Start sends
 * the same event with the clone's folder. When the session is not listed (it
 * ended and was removed), that folder's project is opened alone, and a folder
 * that is gone is main's own add refusal, which the add says as a toast.
 * Start's event carries no folder, so a session it names that is not listed
 * opens nothing, as before.
 */
export async function openStartedSession(started: Pick<SharedStarted, 'sessionId' | 'folder'>): Promise<void> {
  const sessions = (await useApp.getState().refreshSessions()) ?? useApp.getState().sessions;
  const session = sessions.find((s) => s.id === started.sessionId);
  if (session === undefined) {
    const folder = started.folder;
    if (typeof folder === 'string' && folder.length > 0) await useApp.getState().addProjectPath(folder);
    return;
  }
  const project = await useApp.getState().addProjectPath(session.projectPath);
  if (project === null) return;
  useApp.getState().setActiveSession(session.id);
}

/** A team main pushed (`sharing:team`): it replaces what this folder had. */
export function applyTeam(team: SharedTeam): void {
  if (typeof team?.folder !== 'string' || team.folder.length === 0) return;
  useSharing.setState((s) => ({ teams: { ...s.teams, [team.folder]: team } }));
}

/**
 * Ask main for one folder's team. Main answers from memory and reaches no other
 * Mac; null takes the folder's team away. A read that fails changes nothing.
 */
export function refreshTeam(folder: string): Promise<void> {
  const api = sharingApi();
  if (api === null || typeof api.team !== 'function' || folder.length === 0) return Promise.resolve();
  const running = teamReads.get(folder);
  if (running !== undefined) return running;
  const read = api
    .team(folder)
    .then(
      (team) => {
        useSharing.setState((s) => {
          if (team === null || team === undefined) {
            if (s.teams[folder] === undefined) return {};
            const teams = { ...s.teams };
            delete teams[folder];
            return { teams };
          }
          return { teams: { ...s.teams, [folder]: team } };
        });
      },
      () => undefined
    )
    .finally(() => {
      teamReads.delete(folder);
    });
  teamReads.set(folder, read);
  return read;
}

/**
 * The owner's status or the joins moved: ask again for every folder that has a
 * team (one that went is taken away; main never says so itself) and for the
 * active tab's folder on this Mac (one that came is drawn before main's first
 * push of it). Every other folder costs nothing: a team that appears there is
 * pushed when it moves, and asked for when its tab is next in front.
 */
export function refreshTeams(): void {
  const folders = new Set(Object.keys(useSharing.getState().teams));
  const app = useApp.getState();
  const active = app.projects.find((p) => p.id === app.activeProjectId);
  if (active !== undefined && isLocalTarget(targetOfProject(active))) folders.add(active.path);
  for (const folder of folders) void refreshTeam(folder);
}

/** One folder's team as the store holds it, or null. */
export function teamOf(teams: Readonly<Record<string, SharedTeam>>, folder: string | null): SharedTeam | null {
  return folder === null ? null : (teams[folder] ?? null);
}

/**
 * The team of the folder a tab on this Mac shows, read from the store, and
 * asked of main once each time the folder changes. Null for no folder (a tab on
 * another machine, or one another Mac shared, passes null) and while no team is
 * known: a folder that is no Orchestrator project draws exactly what it drew.
 */
export function useTeam(folder: string | null): SharedTeam | null {
  const team = useSharing((s) => teamOf(s.teams, folder));
  useEffect(() => {
    if (folder !== null) void refreshTeam(folder);
  }, [folder]);
  return team;
}

/** Whether a Mac that joined his folder joined as an orchestrator (D13, D28). */
export function isOrchestratorMac(mac: Pick<SharedJoinedMac, 'flavor'>): boolean {
  return mac.flavor === 'orchestrator';
}

/**
 * Whether this Mac holds the hub of `folder`: an Orchestrator Mac joined it on
 * THIS Mac's door. See the strip's one question in this file's header.
 */
export function holdsHub(owner: SharedOwnerStatus | null, folder: string): boolean {
  return macsSharingFolder(owner, folder).some(isOrchestratorMac);
}

/**
 * D17's strip: true while the team's other Mac is his and does not answer, so
 * a take or a note made here waits. False on his Mac (the hub is local), with
 * no team, and before the owner's status is known.
 */
export function teamWaitsHere(owner: SharedOwnerStatus | null, team: SharedTeam | null): boolean {
  if (team === null || owner === null || team.other.answering) return false;
  return !holdsHub(owner, team.folder);
}

/**
 * His press on Send keys (D24, D28), from the joined notice, the dock's native
 * menu or Settings: main reads the values from his login shell, seals them to
 * that Mac and answers counts and its one sentence, which is said as a sticky
 * notice because it says what cannot be taken back. The renderer never holds a
 * key's name or value.
 */
export function sendKeysTo(device: string): void {
  const api = sharingApi();
  if (api === null || typeof api.sendKeys !== 'function') return;
  void api.sendKeys(device).then(
    (result) => {
      if (typeof result?.sentence === 'string' && result.sentence.length > 0) {
        useApp.getState().toast('info', result.sentence, { sticky: true });
      }
    },
    (err: unknown) => {
      useApp.getState().toast('error', errorText(err), { sticky: true });
    }
  );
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
  // Phase 379: a join made or left can make or end a team on this Mac.
  refreshTeams();
  if (!joinsKnown && activate === null) return;
  // Phase 379 (D15): an Orchestrator join has no tab of its own (its sessions
  // are listed in the clone's tab), so only a join with a tab opens or closes
  // one here.
  const tabbed = (j: SharedJoin): boolean => j.open && j.flavor !== 'orchestrator';
  const wasOpen = new Set(prev.filter(tabbed).map((j) => j.id));
  const nowOpen = new Set(next.filter(tabbed).map((j) => j.id));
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

/**
 * Main's answer to one join notice: the label and the project, and Remove.
 *
 * PHASE 379 (D28). Remove cannot take a sent key back, so the Remove of a Mac
 * that was sent keys says so once it is gone: `<label> keeps the keys it was
 * sent.`, from the label the owner's status held before the press.
 */
export function removeJoinedMac(device: string): void {
  const api = sharingApi();
  if (api === null) return;
  const before = useSharing.getState().owner?.macs.find((m) => m.device === device);
  void api.removeMac(device).then((status) => {
    applyOwnerStatus(status);
    const gone = !status.macs.some((m) => m.device === device);
    if (gone && before !== undefined && (before.keysSent ?? 0) > 0) {
      useApp.getState().toast('info', keepsKeysNotice(before.label), { sticky: true });
    }
  }, () => undefined);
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
 * Phase 379 (D19). The setup sheet of one Orchestrator join: after its Join,
 * and from Settings' `Set up` (Hide closed it and the setup went on). A sheet
 * he has up is never replaced by it; a Join under way is shown instead, as
 * Join a Shared Project… shows it.
 */
export function openSetupSheet(joinId: string): void {
  const s = useSharing.getState();
  if (s.attempt !== null) {
    useSharing.setState({ sheet: { kind: 'joining' } });
    return;
  }
  if (s.sheet !== null && s.sheet.kind !== 'setup' && s.sheet.kind !== 'rule') return;
  useSharing.setState({ sheet: { kind: 'setup', joinId } });
}

/**
 * Phase 379 (D21). Review on `<his Mac> changed a rule.` or `<his Mac> sent
 * <n> new keys.`: the sheet that shows what changed, with Not now and Accept.
 * Like the setup sheet, it never takes a sheet he has up from under him.
 */
export function openRuleSheet(joinId: string): void {
  const s = useSharing.getState();
  if (s.sheet !== null && s.sheet.kind !== 'setup' && s.sheet.kind !== 'rule') return;
  useSharing.setState({ sheet: { kind: 'rule', joinId } });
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
    const joined = fresh ?? same;
    // PHASE 379 (D18, D19). An Orchestrator join has no tab: its setup sheet
    // comes up in the joining sheet's place, when he was looking at it. A
    // link that said Orchestrator whose door served no hold is a Sessions
    // join, which lands on its tab as Phase 378's does and says so once.
    if (joined !== undefined && joined.flavor === 'orchestrator') {
      await applyJoins(joins, null);
      if (shown) openSetupSheet(joined.id);
      return;
    }
    await applyJoins(joins, joined?.id ?? null);
    if (arrival.flavor === 'orchestrator' && joined !== undefined) {
      useApp.getState().toast('info', JOINED_SESSIONS_ONLY);
    }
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
