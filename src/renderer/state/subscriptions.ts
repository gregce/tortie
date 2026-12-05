/**
 * The renderer's ONE lifecycle owner (Phase 42 stage 4, audit §target
 * lifecycle paths): hydration and event subscription, separated so a retry
 * can hydrate again WITHOUT attaching a second set of bridge handlers.
 *
 * Before this module existed, `boot()` did both in one body, and every call
 * re-registered sessions.onChanged, the notice channel and the rest. The
 * single-boot path never noticed; the tmux-missing retry path accumulated a
 * duplicate handler set per click of "Check again", so one notice could
 * toast twice. Now:
 *
 *   bootApp()      → hydrateAppState() then startAppSubscriptions()
 *   retryBootApp() → the same, and the start is a NO-OP while handlers are live
 *
 * `startAppSubscriptions` returns its disposer. The store's boot path keeps
 * the subscriptions for the life of the window (there is nothing to hand
 * them back to — the window IS the lifetime); the disposer exists for tests
 * and for any future owner that unmounts the shell.
 *
 * The notice SENTENCES live here with the channel they arrive on: main sends
 * the fact, this module writes the words, the notices slice only queues the
 * toast.
 *
 * PHASE 123. The two boot verbs are HERE now, as `bootApp` and `retryBootApp`.
 * They were two members of the store's own state, so store.ts imported this
 * module and this module imported shell-open.ts, which imported store.ts back.
 * That closed a runtime cycle of five modules, and the new graph gate refuses
 * it. Booting a window is a lifecycle step and this file is the lifecycle
 * owner, so the two verbs came to the owner and the arrow between the two files
 * now points one way. The four boot FIELDS stay in the store, because they are
 * state. Nothing about what a boot does changed: the same two statements run in
 * the same order they ran in.
 *
 * PHASE 378 (build/p378/SPEC.md D14, D20, D30, D40). Shared Projects arrives on
 * five events, and this file is where each one lands. On HIS Mac: the sharing
 * status (`sharing:changed`, read once at hydration), the join notice
 * (`sharing:joined`, a sticky info toast `<label> joined <name>.` with its one
 * action, Remove; main latches it per device, so it is said once) and the
 * header mark (`sharing:wrote`). On THE SECOND MAC: the joins
 * (`sharing:joins`, which opens and closes a joined project's tab) and a link
 * that arrived (`sharing:arrival`, a nudge with no payload: the link is PULLED
 * with `sharing:takeArrival`, at hydration for a cold launch and on each nudge,
 * and the slice's slot rule decides whether it is drawn). None of the five
 * sends anything anywhere.
 *
 * PHASE 379 (build/p379/SPEC.md D16, D21, D28, D37). Orchestrator lands here
 * too, and moves none of the five above. The join notice of a Mac that joined
 * AS AN ORCHESTRATOR carries two actions, `Send keys` and `Remove` (`actions`,
 * beside the one `action` a Sessions Mac's notice still carries); which Mac it
 * is, the owner's status says, read once when the notice beats it. Send keys
 * is his press: main reads, seals and answers one sentence (../state/
 * sharing-slice.ts `sendKeysTo`). The team of an Orchestrator folder
 * (`sharing:team`) is adopted as it comes; a changed rule or new key names
 * waiting for the second person (`sharing:review`) are each one notice with
 * Review, which opens the rule sheet; and the write marks main holds are read
 * once at hydration, so a reloaded window draws them (D37).
 */

import type { StoreApi } from 'zustand';
import type { InstalledGmuxApi, SessionActivityInfo } from '@shared/ipc';
import type { DurabilityNotice, GmuxNotice } from '@shared/notice';
import { isDurabilityNotice } from '@shared/notice';
// PHASE 357. The words for a session list that stopped reading correctly, said
// once, in the shared copy file main's refusal and the phone's line read too.
import {
  MANIFEST_STOPPED_NOTICE,
  MANIFEST_STOPPED_RESTART
} from '@shared/manifest-stopped-copy';
import { formatScrollbackBytes } from '@shared/scrollback';
import type { GmuxErrorPayload, GmuxErrorRemedy } from '@shared/types';
import type { AppState, BootBlock } from './app-state';
import { errorPayload, errorText } from './errors';
import { loadLocal } from './local';
import { LS_ACTIVE_PROJECT } from './projects-slice';
import { pullPendingShellOpen } from './shell-open';
import type { HandbackState, SessionHandback } from '@shared/session-gates';
import { useApp } from './store';
import { gmuxBridge } from '../bridge';
// PHASE 312. One reader for the choice field and one for the composed question,
// beside `readHandback` below and checked for the same reason.
import { readChoice, readQuestion } from '../choice';
// PHASE 378. Shared Projects' events land here; the words are the copy file's.
import type { SharedJoinedNotice, SharedReviewPending, SharedTakenBack } from '@shared/ipc';
import { SHARED_MACHINE_PREFIX } from '@shared/shared-projects';
import {
  BTN_REMOVE,
  BTN_REVIEW,
  BTN_SEND_KEYS,
  joinedNotice,
  linkTakenBackNotice,
  newKeysNotice,
  ruleChangedNotice
} from '../sharing/sharing-copy';
import {
  adoptJoins,
  adoptWriteMarks,
  applyJoins,
  applyOwnerStatus,
  applyTeam,
  applyWroteMark,
  isOrchestratorMac,
  offerArrival,
  openRuleSheet,
  openStartedSession,
  removeJoinedMac,
  sendKeysTo,
  useSharing
} from './sharing-slice';

type AppStore = StoreApi<AppState>;

// ---------------------------------------------------------------------------
// PHASE 141 — reading the handback off the activity update.
//
// WHY THIS IS A CHECKED READ RATHER THAN A FIELD ACCESS. The activity update is
// a message that crossed a process boundary, and this one field is the only one
// on it whose value decides whether a person is offered a verb that types into
// a live session. A field that arrived misshapen, from a build of main older or
// newer than this window, is dropped whole and the row keeps whatever it had.
// That is the same rule the configuration overlay follows: an invalid row is
// dropped whole, never partially merged.
//
// Three answers, and each one means something different to the caller.
//   undefined — the update said nothing about the handback. Leave the record.
//   null      — main says there is nothing to say here. Delete the record.
//   a record  — replace it.
// ---------------------------------------------------------------------------

/** The states a record may carry. `none` is main clearing it, and is not one. */
const HANDBACK_STATES: readonly HandbackState[] = [
  'left',
  'returning',
  'unconfirmed'
];

export function readHandback(
  update: SessionActivityInfo
): SessionHandback | null | undefined {
  const raw = (update as { handback?: unknown }).handback;
  if (raw === undefined) return undefined;
  if (raw === null) return null;
  if (typeof raw !== 'object') return undefined;
  const { state, leftAt } = raw as { state?: unknown; leftAt?: unknown };
  if (state === 'none') return null;
  if (typeof state !== 'string') return undefined;
  if (!HANDBACK_STATES.includes(state as HandbackState)) return undefined;
  return {
    state: state as HandbackState,
    leftAt: typeof leftAt === 'number' && Number.isFinite(leftAt) ? leftAt : 0
  };
}

/**
 * Fetch main's truth (projects + sessions) and adopt it, including the boot
 * toasts and the tmux-missing block. Safe to call again: a retry re-fetches
 * and re-adopts, and the union below means a project added while the list
 * was in flight is never dropped.
 */
export async function hydrateAppState(store: AppStore): Promise<void> {
  const gmux = gmuxBridge();
  if (!gmux) return;
  const { getState, setState } = store;
  try {
    // PHASE 81, and its position is load bearing (Phase 81.1). It is asked
    // BEFORE the two lists are awaited, not after them. It sat after them
    // once, and any failure in this try that was not a boot block code then
    // skipped it, so every Restore control stayed greyed for the whole run
    // under a sentence that was no longer true, and quitting was the only way
    // out. Restore worked in that state before Phase 81, so it was a
    // regression. Not awaited, because the session list must not wait on it
    // and this only decides whether Restore is pressable yet.
    void readShellPathReady(store);
    const [projects, sessions] = await Promise.all([
      gmux.projects.list(),
      gmux.sessions.list()
    ]);
    // A project added WHILE this list was in flight is also main's truth
    // — it went through projects:add and is in the manifest; it is just
    // newer than the snapshot. Overwriting would silently drop it, which
    // is what a ⌘O (or the screenshot harness) in the first second used
    // to do. Union, keeping the manifest's order and appending the ones
    // this read could not have seen.
    const known = new Set(projects.map((p) => p.id));
    const merged = [
      ...projects,
      ...getState().projects.filter((p) => !known.has(p.id))
    ];
    const savedActive = loadLocal<string | null>(LS_ACTIVE_PROJECT, null);
    const activeProjectId =
      getState().activeProjectId ??
      merged.find((p) => p.id === savedActive)?.id ??
      merged[0]?.id ??
      null;
    setState({
      ready: true,
      bootBlock: null,
      bootErrorDetail: null,
      bootBlockMessage: null,
      bootRemedy: null,
      projects: merged,
      activeProjectId
    });
    getState().applySessions(sessions);
    // §6.7 — T1 restore moment: sessions were running while gmux was
    // closed. One calm toast, no friction.
    if (sessions.some((x) => x.status === 'running')) {
      getState().toast(
        'success',
        'Restored. Your sessions were never interrupted.'
      );
    }
    const restorable = sessions.filter((x) => x.status === 'restorable');
    if (restorable.length > 0) {
      getState().toast(
        'info',
        restorable.length === 1
          ? '1 session is saved and ready to restore.'
          : `${restorable.length} sessions are saved and ready to restore.`
      );
    }
    // PHASE 71. The link state of every machine, read once here.
    //
    // It is read separately from the session list because it answers a question
    // the session list cannot: a confirmed machine that is asleep produces no
    // session row on this Mac at all, so without this read the window would
    // have nothing to draw for a person who left an agent running there. The
    // read never blocks the boot: a build with no machines surface, or a read
    // that fails, leaves the list empty and every other surface as it was.
    void readMachineStates(store);
    // PHASE 109. Which agents each machine has, as main last heard. The read
    // hands back what is already in main's memory and starts no scan, so it
    // never contacts a machine and never slows the boot. Not awaited for the
    // same reason the machine states read is not.
    void readMachineAgents(store);
    // PHASE 378. What main holds about sharing, read once: his Mac's sharing
    // status, the projects this Mac joined, and a link that arrived before this
    // window was there to pull it (a cold launch by a link, D20). Not awaited,
    // for the reason the two machine reads above are not: none of it may slow
    // the boot, and a build without the member skips all three.
    void readSharing();
    // Phase 51: a folder passed to a cold launch (`tortie .` or a Finder
    // open while Tortie was not running). The pull is take-and-clear
    // main-side, so this and the shell-open-pending menu action can both
    // exist without ever opening the same folder twice. Since Phase 61 the
    // pull carries an optional file that opens after the project does.
    void pullPendingShellOpen();
  } catch (err) {
    const payload = errorPayload(err);
    // Phase 41: three codes, three screens. Each one also carries the sentence
    // main composed, because the version block's sentence holds two numbers
    // that exist nowhere in the renderer.
    const block = payload === null ? null : BOOT_BLOCK_BY_CODE[payload.code];
    if (payload !== null && block !== undefined) {
      setState({
        ready: true,
        bootBlock: block,
        bootBlockMessage: payload.message,
        bootErrorDetail: payload.detail ?? null,
        // PHASE 217. What main measured about the block, when it measured
        // anything. An older main sends no remedy and the screen draws exactly
        // what it drew before, which is why this is read defensively rather
        // than assumed.
        bootRemedy: remedyOf(payload)
      });
    } else {
      setState({ ready: true });
      getState().toast('error', errorText(err), { sticky: true });
    }
  }
}

/**
 * The machines surface, when this build has one (Phase 71).
 *
 * It is optional on the bridge, exactly as `config` is, so a build without it
 * shows no Machines section and reports no machines. Feature-detected here
 * rather than assumed, so the boot of a build without it is unchanged.
 */
function machinesExtras(): InstalledGmuxApi['machines'] | null {
  const gmux = gmuxBridge();
  if (!gmux) return null;
  return gmux.machines ?? null;
}

/**
 * Read the machine link state once and adopt it.
 *
 * Failures are swallowed on purpose. This list is a statement about other
 * computers, and no failure to read it should stop a person from using the
 * sessions on the one in front of them.
 */
async function readMachineStates(store: AppStore): Promise<void> {
  const machines = machinesExtras();
  if (machines === null || typeof machines.state !== 'function') return;
  try {
    store.getState().applyMachineStates(await machines.state());
  } catch {
    /* a machine list that could not be read leaves the previous one alone */
  }
}

/**
 * Read the held machine agent answers once and adopt them (Phase 109).
 *
 * `fresh: false` reads main's memory and starts nothing, so this costs one
 * round trip and never contacts a machine. A bridge without the method is an
 * older preload; the list then stays empty, and an empty list draws every
 * tile on, because only a positive absent may grey one. Failures are
 * swallowed on the same terms as the machine states read above.
 */
async function readMachineAgents(store: AppStore): Promise<void> {
  const machines = machinesExtras();
  if (machines === null || typeof machines.agents !== 'function') return;
  try {
    store.getState().applyMachineAgents(await machines.agents(null, false));
  } catch {
    /* an answer that could not be read leaves the previous one alone */
  }
}

/**
 * The sharing member, when this build's preload has one (Phase 378). Feature
 * detected for the reason `machinesExtras` is: a build without it boots and
 * draws exactly as before.
 */
function sharingExtras(): InstalledGmuxApi['sharing'] | null {
  const gmux = gmuxBridge();
  if (!gmux) return null;
  const sharing = (gmux as Partial<Pick<InstalledGmuxApi, 'sharing'>>).sharing;
  return sharing ?? null;
}

/**
 * Read what main holds about sharing, once (Phase 378). Main's memory and its
 * own sealed store only: no read here reaches another Mac. Failures are
 * swallowed on the machine reads' terms: sharing is a statement about other
 * computers and must never stop this one.
 */
async function readSharing(): Promise<void> {
  const sharing = sharingExtras();
  if (sharing === null) return;
  await Promise.all([
    sharing.status().then(applyOwnerStatus, () => undefined),
    // Adopted, never switched to: the boot's project list already holds every
    // open join's tab, and a launch keeps the tab he left in front.
    sharing.joins().then(adoptJoins, () => undefined),
    // PHASE 379 (D37). The write marks main holds in memory, so a reloaded
    // window draws `<label> wrote HH:MM` again. A preload without the member
    // reads none, as before.
    typeof sharing.writeMarks === 'function'
      ? sharing.writeMarks().then(adoptWriteMarks, () => undefined)
      : Promise.resolve(),
    pullArrival()
  ]);
}

/**
 * Pull the link waiting in main's slot, if one is, and offer it to the join
 * sheet (D20). The slice's slot rule decides: it never replaces a link he is
 * looking at.
 */
async function pullArrival(): Promise<void> {
  const sharing = sharingExtras();
  if (sharing === null) return;
  try {
    const arrival = await sharing.takeArrival();
    if (arrival !== null) offerArrival(arrival);
  } catch {
    /* a slot that could not be read leaves the window as it was */
  }
}

/**
 * The join notice (D14): `<label> joined <name>.`, sticky, with Remove. Main
 * latches it per device and logs only the label and the project; this only
 * says it. The label is the joining Mac's own, held to the session name rule in
 * main and cut to 64 characters there.
 */
export function showJoinedNotice(store: AppStore, joined: SharedJoinedNotice): void {
  const remove = { label: BTN_REMOVE, run: () => removeJoinedMac(joined.device) };
  // PHASE 379 (D28). A Mac that joined as an orchestrator gets two actions,
  // Send keys first, and a Sessions Mac's notice is exactly Phase 378's.
  const say = (orchestrator: boolean): void => {
    const text = joinedNotice(joined.label, joined.name);
    if (!orchestrator) {
      store.getState().toast('info', text, { sticky: true, action: remove });
      return;
    }
    store.getState().toast('info', text, {
      sticky: true,
      actions: [{ label: BTN_SEND_KEYS, run: () => sendKeysTo(joined.device) }, remove]
    });
  };
  const held = useSharing.getState().owner?.macs.find((m) => m.device === joined.device);
  if (held !== undefined) {
    say(isOrchestratorMac(held));
    return;
  }
  // The notice can arrive before the status that lists the Mac: the status is
  // read once, adopted, and then the notice is said. A preload with no status
  // read, or a read that fails, says the Sessions form, which offers no key.
  const sharing = sharingExtras();
  if (sharing === null || typeof sharing.status !== 'function') {
    say(false);
    return;
  }
  void sharing.status().then(
    (status) => {
      applyOwnerStatus(status);
      const mac = status.macs.find((m) => m.device === joined.device);
      say(mac !== undefined && isOrchestratorMac(mac));
    },
    () => say(false)
  );
}

/**
 * PHASE 379 (D21). What waits for the second person's Accept, said once per
 * push: `<his Mac> changed a rule.` and `<his Mac> sent <n> new keys.`, each
 * sticky with Review, which opens the rule sheet for that join. The Mac is
 * named by the join's own From; a join this window does not hold says
 * nothing, because the setup sheet and Settings draw what waits for it.
 * Nothing is accepted here: Accept is the sheet's, over what it shows.
 */
export function showReviewNotice(store: AppStore, pending: SharedReviewPending): void {
  // THE INTEGRATOR (Phase 379): main's review event names the join by its bare
  // 16 hex (./setup.ts's run), the window's joins by their machine id,
  // `share:<16 hex>`; both spellings name one join, so the two are compared bare.
  const bare = (id: string): string => (id.startsWith(SHARED_MACHINE_PREFIX) ? id.slice(SHARED_MACHINE_PREFIX.length) : id);
  const join = useSharing.getState().joins.find((j) => bare(j.id) === bare(pending.joinId));
  if (join === undefined) return;
  const review = { label: BTN_REVIEW, run: () => openRuleSheet(pending.joinId) };
  if (pending.rules) {
    store.getState().toast('info', ruleChangedNotice(join.from), { sticky: true, action: review });
  }
  if (Number.isSafeInteger(pending.keys) && pending.keys > 0) {
    store.getState().toast('info', newKeysNotice(join.from, pending.keys), { sticky: true, action: review });
  }
}

/**
 * THE FIX ROUND (Phase 379, lens C): main took a link back because the
 * folder's hub could not be made after his press. Said once, here, whether or
 * not the share sheet is still open; the sheet draws the row failed itself.
 */
export function showTakenBackNotice(store: AppStore, takenBack: SharedTakenBack): void {
  if (typeof takenBack?.name !== 'string' || takenBack.name.length === 0) return;
  store.getState().toast('error', linkTakenBackNotice(takenBack.name), { sticky: true });
}

/**
 * Ask main whether the login shell PATH is installed, and flip the flag when
 * it says so.
 *
 * PHASE 81. The five Restore controls are off until this resolves. A build
 * whose preload has no such method starts with the flag already true, so this
 * function returns at once and the controls behave the way they always did.
 * A failure is swallowed: main awaits the same promise on the restore path,
 * so a flag that never flipped would cost the person a disabled button and
 * never a wrong restore. The call itself always resolves, at worst on the
 * capture's own 10,000 ms deadline.
 */
async function readShellPathReady(store: AppStore): Promise<void> {
  const gmux = gmuxBridge();
  if (!gmux) return;
  const sessions = gmux.sessions;
  if (typeof sessions.shellPathReady !== 'function') {
    store.getState().applyShellPathReady();
    return;
  }
  try {
    await sessions.shellPathReady();
    store.getState().applyShellPathReady();
  } catch {
    /* the controls stay off; main's own wait is what keeps a restore right */
  }
}

/**
 * The remedy a boot block payload carries, or null (Phase 217).
 *
 * It is read STRUCTURALLY and it fails closed, exactly as main's own reader
 * does. A remedy that is not the shape this build understands is dropped
 * whole, never read partially, because the command inside it is the one thing
 * on that screen that could end somebody's work.
 */
function remedyOf(payload: GmuxErrorPayload): GmuxErrorRemedy | null {
  const remedy: unknown = payload.remedy;
  if (remedy === null || typeof remedy !== 'object' || Array.isArray(remedy)) {
    return null;
  }
  const { lines, command } = remedy as Record<string, unknown>;
  if (!Array.isArray(lines) || !lines.every((l) => typeof l === 'string')) {
    return null;
  }
  if (command !== null && typeof command !== 'string') return null;
  return { lines: lines as string[], command };
}

/** Which main-process failure stops the boot, and with which screen. */
const BOOT_BLOCK_BY_CODE: Partial<
  Record<GmuxErrorPayload['code'], Exclude<BootBlock, null>>
> = {
  TMUX_NOT_FOUND: 'tmux-missing',
  TMUX_BUNDLE_INCOMPLETE: 'tmux-bundle-incomplete',
  TMUX_VERSION_UNTESTED: 'tmux-version-blocked'
};

// ---------------------------------------------------------------------------
// The notice sentences
// ---------------------------------------------------------------------------

const shortName = (name: string): string =>
  name.length > 16 ? `${name.slice(0, 15)}…` : name;

/**
 * The degraded states, kept in their own function so the `never` at the
 * foot of it is a real exhaustiveness check. It cannot cover the three
 * scrollback kinds handled in `showNotice`, which share one interface with a
 * union-typed `kind` rather than being a discriminated union.
 */
function showDegraded(store: AppStore, notice: DurabilityNotice): void {
  const { getState } = store;
  const gmux = gmuxBridge();
  if (notice.kind === 'snapshot-failed') {
    // Disk full first: it is the one cause the user can clear, and the
    // sentence tells them what to do regardless of which pass failed.
    if (notice.outOfSpace) {
      getState().toast(
        'error',
        'The disk is full. Your sessions are not being saved.',
        { sticky: true }
      );
      return;
    }
    // Phase 26.3 — the end confirm promised "saved first", so when the
    // end-time capture fails the sentence must name the session and
    // say what a later Restore still does. The full sentence ("its
    // scrollback could not be saved. Restore will bring back the
    // conversation only") is 111 characters and the toast physically
    // holds 58, so it is compressed: "was not saved" is the scrollback
    // loss, and "Restore resumes it" is the half that still works.
    // PHASE 84, item 2. A session on another machine gets its own sentence,
    // and it is ahead of the local one because the local one ends with a
    // promise that is false over there. "Restore resumes it" is true on this
    // Mac, where the conversation comes back. A session on another machine
    // comes back with its folder and its program and no conversation, and the
    // copy this notice is about is the only thing that would have held what it
    // printed. So the second half says what is left rather than what to press.
    if (
      notice.remote === true &&
      notice.atSessionEnd === true &&
      notice.sessionName !== undefined
    ) {
      getState().toast(
        'error',
        `"${shortName(notice.sessionName)}" was not saved. Nothing more of it is here.`,
        { sticky: true }
      );
      return;
    }
    if (notice.atSessionEnd === true && notice.sessionName !== undefined) {
      getState().toast(
        'error',
        `"${shortName(notice.sessionName)}" was not saved. Restore resumes it.`,
        { sticky: true }
      );
      return;
    }
    getState().toast(
      'error',
      `${notice.sessions === 1 ? '1 session' : `${notice.sessions} sessions`} could not be saved.`,
      { sticky: true }
    );
    return;
  }
  if (notice.kind === 'snapshot-repaired') {
    getState().toast(
      'info',
      `"${shortName(notice.sessionName)}" came back from an earlier save.`,
      { sticky: true }
    );
    return;
  }
  if (notice.kind === 'manifest-unreadable') {
    // NOT the damaged sentence. The file is intact and Tortie could not
    // open it, which is a permission or a read only volume, and the user
    // needs to look at the folder rather than hunt for a quarantine.
    const fsExtras = gmux ? gmux.fs : null;
    const reveal = fsExtras?.reveal;
    getState().toast('error', 'Tortie cannot read your session list.', {
      sticky: true,
      ...(typeof reveal === 'function'
        ? {
            action: {
              label: 'Show the file',
              run: () => void reveal(notice.path)
            }
          }
        : {})
    });
    return;
  }
  if (notice.kind === 'restore-shortfall') {
    // Two lines beside no button, so about 29 characters a line. The
    // session name is shortened first and the sentence names the ONE
    // thing that did not come back.
    const short = shortName(notice.sessionName);
    getState().toast(
      'error',
      notice.stage === 'both'
        ? `"${short}" came back empty.`
        : notice.stage === 'scrollback'
          ? `"${short}" lost its saved output.`
          : `"${short}" came back without its agent.`,
      { sticky: true }
    );
    return;
  }
  if (notice.kind === 'manifest-quarantined') {
    // The path is the point of this one. A quarantine the user cannot
    // find reads exactly like a delete, so the toast carries the reveal
    // rather than the path, which would not fit in two lines.
    //
    // THE SENTENCES ARE SHORT BECAUSE THE COLUMN IS NARROW. With the
    // action button beside it the text column measured 182 px, which is
    // two lines of about 26 characters. The first drafts were 57 and 56
    // characters and both clamped, so the user read "Your session list
    // was damaged. An earlier copy is…" and never saw the outcome. These
    // are 42 and 39.
    const fsExtras = gmux ? gmux.fs : null;
    const reveal = fsExtras?.reveal;
    getState().toast(
      'error',
      notice.recoveredAt !== null
        ? 'Session list damaged. It was rebuilt.'
        : 'Session list damaged. None came back.',
      {
        sticky: true,
        ...(typeof reveal === 'function'
          ? {
              action: {
                label: 'Show the file',
                run: () => void reveal(notice.quarantinePath)
              }
            }
          : {})
      }
    );
    return;
  }
  if (notice.kind === 'depth-degraded') {
    getState().toast(
      'error',
      `Sessions are keeping ${notice.actualLines.toLocaleString()} lines, ` +
        `not ${notice.requestedLines.toLocaleString()}.`,
      { sticky: true }
    );
    return;
  }
  if (notice.kind === 'backup-failing') {
    // Two lines of about 29 characters with no button beside it. The
    // sentence has to say that the copies stopped, and NOT that the
    // session list is damaged, because it is not: what has been lost is
    // the copy that would bring it back. 38 characters.
    getState().toast('error', 'Session list backups are failing.', {
      sticky: true
    });
    return;
  }
  if (notice.kind === 'restore-incomplete') {
    getState().toast(
      'error',
      `"${shortName(notice.sessionName)}" did not finish coming back.`,
      { sticky: true }
    );
    return;
  }
  if (notice.kind === 'update-incomplete') {
    // Phase 24. The post update self check found the swapped bundle
    // missing a resource. The reinstall sentence is honest because no
    // user data lives in the bundle: sessions are on the tmux server
    // and the manifest is in userData, so putting a fresh Tortie.app
    // in place recovers everything. The missing labels are in the log.
    getState().toast(
      'error',
      'This update is missing files. Reinstall Tortie to repair it.',
      { sticky: true }
    );
    return;
  }
  if (notice.kind === 'unclean-exit') {
    // Phase 35. The previous run did not exit cleanly: the run sentinel
    // survived, and main already wrote the boot.unclean_exit record with
    // the crash dump delta. This is INFO, never error, because the crash
    // already happened, the sessions live in the tmux server, and there is
    // nothing degraded about the run the user is in now. The second half
    // of the research sentence ("Details are in the logs.") does not fit
    // the toast's 58 characters beside the first, so it moved into the
    // action, which is where it already pointed.
    const logExtras = gmux ? gmux.log : null;
    const openFolder = logExtras?.openFolder;
    getState().toast('info', 'Tortie quit unexpectedly last time.', {
      sticky: true,
      ...(typeof openFolder === 'function'
        ? {
            action: {
              label: 'View logs',
              run: () => void openFolder()
            }
          }
        : {})
    });
    return;
  }
  if (notice.kind === 'env-unresolved') {
    // Phase 33. The pane exists and the agent is running. What is missing
    // is a variable this launch promised — an agents.json row's
    // launch.envPassthrough, or since Phase 269 a name the person set in
    // Settings then Launch defaults, the two being unioned by
    // envPassthroughFor. The login shell probe found it unset, empty or over
    // the size cap, or the probe itself failed. Main sends the fact once per
    // session per run.
    // There is no action button, because there is nothing Tortie can run
    // for the user. The fix is in their own shell startup files. Two lines
    // of about 29 characters, matching the restore shortfall pattern.
    const short = shortName(notice.sessionName);
    getState().toast(
      'error',
      notice.probeFailed
        ? `"${short}" started without its shell variables.`
        : notice.names.length === 1
          ? `"${short}" started without ${notice.names[0]}.`
          : `"${short}" started without ${notice.names.length} of its variables.`,
      { sticky: true }
    );
    return;
  }
  if (notice.kind === 'login-fell-back') {
    // Phase 202. The session came back. What did not come back is the login
    // its row named, because the person removed it or its folder is gone, so
    // it is running under the default login instead. There is no action
    // button: the fix is to add that login again and start a new session, and
    // Tortie will not sign anybody in. Two lines of about 29 characters,
    // matching the pattern above.
    const short = shortName(notice.sessionName);
    getState().toast(
      'info',
      `"${short}" came back on the default login.`,
      { sticky: true }
    );
    return;
  }
  if (notice.kind === 'shell-path-fallback') {
    // Phase 81. The login shell did not print its PATH, so every pane this
    // run gets the fallback, which carries no version managed node directory.
    // The sentence says the consequence and not the mechanism, because "your
    // shell did not print its PATH" is not something a person can act on and
    // "agents may not start" is. 47 characters, which is two lines of about
    // 26 beside the action button. The shell's own name is in the log, which
    // is where the action goes, because a path does not fit here.
    const logExtras = gmux ? gmux.log : null;
    const openFolder = logExtras?.openFolder;
    getState().toast('error', 'Your shell did not answer. Agents may not start.', {
      sticky: true,
      ...(typeof openFolder === 'function'
        ? {
            action: {
              label: 'View logs',
              run: () => void openFolder()
            }
          }
        : {})
    });
    return;
  }
  if (notice.kind === 'remote-resume') {
    // Phase 89. A session on another machine came back and the command that
    // continues its conversation did not land once. Two lines of about 29
    // characters with no button beside it, which is the same shape the
    // restore shortfall sentence above measured.
    //
    // THERE IS NO SENTENCE FOR THE GOOD ANSWER, and main sends none. A command
    // that landed exactly once is sitting on the screen of that session where
    // the person can read it, so nothing is degraded and a toast would be a
    // dashboard line rather than a notice.
    //
    // There is no action button on any of the three, because the thing to do
    // is in that session on the other machine and Tortie cannot press it from
    // here. The three sentences measure 51, 48 and 54 characters with the
    // longest name this helper can produce, against the 58 the column holds.
    const short = shortName(notice.sessionName);
    getState().toast(
      'error',
      notice.landing === 'twice'
        ? `"${short}" was typed twice. Clear the line.`
        : notice.landing === 'absent'
          ? `"${short}" came back without its resume.`
          : `Tortie cannot read "${short}" on that machine.`,
      { sticky: true }
    );
    return;
  }
  if (notice.kind === 'remote-work-cut-off') {
    // Phase 118. A copy onto another machine was ended because the person
    // quit. The folder on that machine may hold part of the project, and the
    // next attempt refuses that path by name, so this is the one moment a
    // person can be told.
    //
    // THE PATH IS NOT IN THE SENTENCE. Two lines of about 26 characters beside
    // the action button have no room for a folder on another computer, so the
    // path is in the log and the action goes there. Measured with the longest
    // name `shortName` can produce: 53 characters against the 58 the column
    // holds.
    const short = shortName(notice.machineLabel);
    const logExtras = gmux ? gmux.log : null;
    const openFolder = logExtras?.openFolder;
    getState().toast(
      'error',
      notice.count === 1
        ? `The copy to "${short}" stopped when you quit.`
        : `${notice.count} copies to machines stopped when you quit.`,
      {
        sticky: true,
        ...(typeof openFolder === 'function'
          ? {
              action: {
                label: 'View logs',
                run: () => void openFolder()
              }
            }
          : {})
      }
    );
    return;
  }
  if (notice.kind === 'manifest-stopped') {
    // PHASE 357 (build/p357/SPEC.md D15). The session list stopped reading
    // correctly while Tortie ran. The sessions themselves keep running, so the
    // sentence says so, and its one action is the one thing that helps: a
    // restart the person presses, never an automatic one. Sticky, which is
    // what gives a sentence this long the lines it needs (Toasts.tsx). One
    // sentence whatever the file check said; only the log names that. A window
    // with no bridge gets the same toast with no button.
    getState().toast('error', MANIFEST_STOPPED_NOTICE, {
      sticky: true,
      ...(gmux !== undefined && typeof gmux.relaunch === 'function'
        ? {
            action: {
              label: MANIFEST_STOPPED_RESTART,
              run: () => void gmux.relaunch()
            }
          }
        : {})
    });
    return;
  }
  // A kind added to the shared union without a sentence here fails the
  // build, rather than shipping a degraded state nobody is told about.
  const unhandled: never = notice;
  return unhandled;
}

function showNotice(store: AppStore, notice: GmuxNotice): void {
  const { getState } = store;
  if (isDurabilityNotice(notice)) {
    showDegraded(store, notice);
    return;
  }
  const gmux = gmuxBridge();
  const openSettings = (): void => {
    void gmux?.openSettings?.();
  };
  if (notice.kind === 'discarding') {
    // A toast is clamped to TWO LINES (S10, .toast-text) and beside the
    // action button and the dismiss × that is about 29 characters a
    // line — MEASURED in the running app, where the first two drafts of
    // this sentence were cut off mid-word with the remedy missing
    // entirely. So the toast carries only the session and the loss.
    // What the user must not misunderstand — that a deeper setting
    // helps the NEXT session, not this one — is the first sentence of
    // the card [Change depth] opens, which is where they can act on it.
    const short = shortName(notice.sessionName ?? '');
    getState().toast('info', `"${short}" is discarding old output.`, {
      sticky: true,
      action: { label: 'Change depth', run: openSettings }
    });
    return;
  }
  if (notice.kind === 'saved-large') {
    getState().toast(
      'info',
      `Saved scrollback is using ${formatScrollbackBytes(notice.bytes ?? 0)}. ` +
        'You can save less of each session.',
      {
        sticky: true,
        action: { label: 'Open settings', run: openSettings }
      }
    );
    return;
  }
  getState().toast(
    'error',
    'Low disk space. Sessions may not be saved when you quit.',
    { sticky: true }
  );
}

// ---------------------------------------------------------------------------
// The subscriptions
// ---------------------------------------------------------------------------

let activeDispose: (() => void) | null = null;

/**
 * Attach every bridge event handler the shell lives on, exactly once.
 *
 * Idempotent: while a handler set is live, calling this again registers
 * NOTHING and returns the live disposer — that is what lets retryBoot() go
 * through the same boot() body as the first attempt. Disposing detaches
 * every handler and re-arms the next start (which will also re-drain: the
 * pending queue is destructive on main's side, so a second drain only ever
 * returns notices posted since).
 */
export function startAppSubscriptions(store: AppStore): () => void {
  if (activeDispose !== null) return activeDispose;
  const gmux = gmuxBridge();
  if (!gmux) return () => undefined;
  const { getState, setState } = store;

  const activityExtras = gmux;
  const scrollbackExtras = gmux.scrollback ?? null;
  const specstoryExtras = gmux.specstory ?? null;
  // Phase 19 item 9. Only the backlog drain lives here; the notices
  // themselves arrive on scrollback.onNotice, the channel they all share.
  const noticeExtras = gmux.notice ?? null;

  const unsubs: Array<() => void> = [];
  const keep = (unsub: (() => void) | undefined): void => {
    if (typeof unsub === 'function') unsubs.push(unsub);
  };

  keep(gmux.sessions.onChanged((sessions) => {
    getState().applySessions(sessions);
  }));
  keep(gmux.sessions.onStatusChanged((sessionId, status) => {
    getState().applySessionStatus(sessionId, status);
  }));

  // ⌘J excerpts and last-output times (Phase 13). These used to be
  // scraped off the visible pane's byte stream; main now sources them
  // from the same poll that decides status, so HIDDEN sessions have
  // them too.
  // Phase 13.7 — the two things scrollback is allowed to say unasked.
  // Both are durability EVENTS with an irreversible consequence, not
  // readings: output is being thrown away, or it may not be saveable at
  // all. Each speaks once (main latches them), names what it is about,
  // and offers the action. There is no counterpart that reports a
  // healthy state, by design.
  //
  // Phase 19 item 9 widened this one subscription to carry the degraded
  // durability states as well (src/shared/notice.ts). The rule is the same
  // rule, which is why they share a channel rather than getting a second
  // one: a notice exists only when a layer is degraded, it speaks once,
  // and there is nothing that reports a healthy state.
  keep(scrollbackExtras?.onNotice((notice) => showNotice(store, notice)));
  // Drain the notices main had to post before this window existed. The
  // manifest integrity check is the reason: it runs while the database is
  // being opened, which is before there is anything to broadcast to. The
  // drain is destructive and happens once, so nothing is ever said twice.
  if (typeof noticeExtras?.pending === 'function') {
    void noticeExtras.pending().then(
      (pending) => {
        for (const notice of pending) showNotice(store, notice);
      },
      () => undefined
    );
  }

  // Phase 15 — SpecStory capture, failures only. Main runs the flush that
  // recovers the tail of a captured conversation when a session ends, and
  // says nothing when it works. These are the two cases where the user
  // asked for capture and did not get it, and each is said ONCE.
  //
  // The toast carries the session and the consequence, in the two lines
  // (~29 characters each, beside the dismiss ×) that S10 actually gives —
  // main's longer sentence, with the CLI's own reason in it, is in the
  // app log where a diagnosis belongs.
  keep(
    specstoryExtras?.onNotice?.((notice) => {
      const name = shortName(notice.sessionName);
      if (notice.kind === 'declined') {
        // Said at create time, next to the session it is about, because the
        // alternative is finding an empty .specstory/history days later.
        getState().toast(
          'info',
          `"${name}" is running without SpecStory capture.`
        );
        return;
      }
      getState().toast(
        'error',
        `SpecStory may not have saved the end of "${name}".`,
        { sticky: true }
      );
    })
  );

  // Phase 71. Main pushes the whole machine list whenever any machine's link
  // changes, and whenever the machines file changes. There is one push and one
  // handler, so the window never has to poll main for it.
  const machinesApi = machinesExtras();
  keep(
    machinesApi?.onStateChanged?.((states) => {
      getState().applyMachineStates(states);
    })
  );

  // Phase 109. Main pushes every machine's agent answer whenever a scan lands
  // or a create teaches it something. One push and one handler, the same shape
  // as the machine states above, and no polling anywhere.
  keep(
    machinesApi?.onAgentsChanged?.((views) => {
      getState().applyMachineAgents(views);
    })
  );

  // PHASE 378. Shared Projects' five events (this file's header says which
  // Mac each is for). One handler each, no polling, and none sends anything.
  const sharingApi = sharingExtras();
  keep(sharingApi?.onChanged?.((status) => applyOwnerStatus(status)));
  keep(sharingApi?.onJoined?.((joined) => showJoinedNotice(store, joined)));
  keep(sharingApi?.onWrote?.((mark) => applyWroteMark(mark)));
  keep(sharingApi?.onJoins?.((joins) => void applyJoins(joins)));
  keep(sharingApi?.onArrival?.(() => void pullArrival()));
  // PHASE 379. An Orchestrator folder's team as it moves (D16), and what waits
  // for the second person's Accept (D21). Neither sends anything.
  keep(sharingApi?.onTeam?.((team) => applyTeam(team)));
  keep(sharingApi?.onReview?.((pending) => showReviewNotice(store, pending)));
  // THE FIX ROUND (lens C). Start made a session, in this window's sheet or the
  // Settings window's: THIS window opens it (its project's tab, the session in
  // front). Since Phase 379.2 Settings' Open on that join sends the same event
  // with the clone's folder, and this window brings the project back. And a
  // link main took back is said here, sheet open or not.
  keep(sharingApi?.onStarted?.((started) => void openStartedSession(started)));
  keep(sharingApi?.onTakenBack?.((takenBack) => showTakenBackNotice(store, takenBack)));

  keep(
    activityExtras.onActivityChanged?.((updates) => {
      setState((s) => {
        const excerpts = { ...s.excerpts };
        const lastActivity = { ...s.lastActivity };
        // PHASE 311. The fourth fact on this channel, and it rides here for
        // the same reason the third one does: it must never become a status.
        // Main composes it from the hook body it already parses and from the
        // screen's own reading (Phase 312), redacts it and clips it, and this
        // reads it exactly as it reads the excerpt.
        const questions = { ...s.questions };
        // PHASE 141. The third fact on this channel, and it rides here for one
        // reason: this is main's channel for per session facts that are NOT the
        // status, so a fact that must never become a status has no other honest
        // road into the window. It touches no dot and no `SessionStatus`.
        const handbacks = { ...s.handbacks };
        // PHASE 312. The fourth fact on this channel, and it rides here for the
        // same reason the handback above does: it must never become a status,
        // and this is main's channel for per session facts that are not one.
        const choices = { ...s.choices };
        for (const u of updates) {
          if (u.excerpt !== undefined) excerpts[u.sessionId] = u.excerpt;
          if (u.lastActivityAt !== undefined) {
            lastActivity[u.sessionId] = u.lastActivityAt;
          }
          // PHASE 312. The same three answers, read by the same rule — see
          // `readChoice`, which is where the checking lives.
          const choice = readChoice(u);
          if (choice === null) delete choices[u.sessionId];
          else if (choice !== undefined) choices[u.sessionId] = choice;
          // PHASES 311 AND 312, RECONCILED. ONE reader, ONE record, and the
          // question's life is the WAIT's rather than the choice's. This loop
          // held two rules about one field — an unchecked read of the update's
          // own field for the hook's half and a delete keyed on the CHOICE
          // clearing for the screen's — and which won depended on the order
          // happened to sit in. Main composes the one answer out of both sources
          // and sends its own clear as an empty string; `readQuestion` reads it,
          // and a choice going away says nothing about the question, because a
          // hook fires for tool calls that draw no numbered choice at all.
          const question = readQuestion(u);
          if (question === null) delete questions[u.sessionId];
          else if (question !== undefined) questions[u.sessionId] = question;
          const handback = readHandback(u);
          // Three answers, and they are deliberately different. `undefined` is
          // an update that says nothing about the handback and leaves the
          // record alone, which is every ordinary tick. `null` is main saying
          // there is nothing to say about this session, and it deletes the
          // record rather than storing a fourth state. Anything else replaces
          // it.
          if (handback === null) delete handbacks[u.sessionId];
          else if (handback !== undefined) handbacks[u.sessionId] = handback;
        }
        return { excerpts, questions, lastActivity, handbacks, choices };
      });
    })
  );

  const dispose = (): void => {
    activeDispose = null;
    for (const unsub of unsubs) {
      try {
        unsub();
      } catch {
        /* a handler that is already gone is the state we want */
      }
    }
  };
  activeDispose = dispose;
  return dispose;
}

/** Whether a handler set is currently attached (tests). */
export function appSubscriptionsActive(): boolean {
  return activeDispose !== null;
}

// ---------------------------------------------------------------------------
// The two boot verbs
// ---------------------------------------------------------------------------

/**
 * Bring one window up: hydrate main's truth, then attach the bridge handlers.
 *
 * PHASE 123 MOVED THIS OUT OF THE STORE, and it is a module function rather
 * than a store action for a reason a caller can see. A component used to read
 * it with `useApp((s) => s.boot)`, which returned the same function reference
 * on every render, so an imported binding is the same thing with one less
 * subscription. There is nothing to select, because a boot verb holds no state.
 *
 * Safe to call again. Hydration re-fetches and the subscription start is a
 * no-op while a handler set is live, which is what the retry below relies on.
 */
export async function bootApp(): Promise<void> {
  if (!window.gmux) return;
  await hydrateAppState(useApp);
  startAppSubscriptions(useApp);
}

/**
 * The "Check again" button on a boot block screen.
 *
 * Phase 41: the version block is the one a retry is really for. The user ends
 * the old server themselves and presses Check again, and main re-probes because
 * it never remembers a block.
 */
export async function retryBootApp(): Promise<void> {
  useApp.setState({ bootBlock: null, bootBlockMessage: null, bootRemedy: null });
  await bootApp();
}
