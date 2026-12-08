/**
 * pocket:* — Settings then Phone, and the owner that holds the door together
 * (Phase 313; published through Tailscale Funnel since Phase 330).
 *
 * ## Two doors, and it matters which is which
 *
 * The channels here are the RENDERER's door: a person pressing a button in
 * Tortie, on this Mac, inside a window Tortie created. They never leave the
 * machine and `../typed-ipc.ts` already refuses any sender Tortie did not make.
 * Some of them CHANGE something — allow a phone, remove one, withdraw the
 * agreement — and that is not a contradiction of "this phase has no write
 * route": the door's own route table is read only and holds none of them. A
 * phone can never reach anything in this file.
 *
 * ## What this module assembles, and what it refuses to own
 *
 * Five modules, one lifetime. `./bind.ts` starts the door process, which
 * listens on loopback and holds the certificate; `./funnel.ts` publishes that
 * listener to the internet through the Mac's own Tailscale; `./server.ts`
 * decides what a forwarded request may be; `./routes.ts` composes the three
 * answers; `./pairing.ts` decides whose request it is. This file is the only
 * place they meet, because the door cannot start without the confirmed fields,
 * the fields are Tailscale's facts and the store's phones, the phones arrive
 * through the pairing window, and the verifier answers from the same phone set
 * — so splitting them would be five readers of one truth.
 *
 * IT OWNS NO SOCKET AND NO KEY. The listener is the door process's and the
 * certificate is `./tls.ts`'s, reached only to sign an allowed phone's client
 * certificate. It spawns nothing itself: the one child is `./funnel.ts`'s and
 * the one process is `./bind.ts`'s, and both are reached from {@link
 * PocketHost.openNow} alone, behind the gate, inside the queue.
 *
 * ## The order a person switches it on in (Phase 330, build/p330/SPEC.md §1)
 *
 *   Pair (the switch on) → Tailscale is read once → the lines → Allow → the
 *   door process listens on loopback → Funnel publishes it → listening → the
 *   code shows
 *
 * `pocket:setDoor` writes `enabled` and `bindAtLaunch` TOGETHER and queues a
 * read of Tailscale, which chooses the public port and draws the lines. Those
 * lines name the internet, the tailnet, the port and the program, and nothing
 * starts until `pocket:confirmDoor` records the agreement (CLAUDE.md refusal
 * 8). NEITHER CALL WAITS ON TAILSCALE: each returns once its job is queued and
 * the sheet follows `pocket:changed`, so the switch stays pressable while
 * Tailscale's approval page is open and an off press ends the child at once.
 *
 * AND THE DOOR IS PUBLISHED ONLY WHILE ITS CURRENT FIELDS ARE THE CONFIRMED
 * ONES. Every press here that moves a hashed field closes the door until the
 * person confirms again, except the two that only take away (Phase 333.12,
 * build/p33312/SPEC.md D11): Remove of one phone while another remains, and
 * the alerts turned off, each of which records the narrower door itself in
 * main (`narrowPocketDoor`). What moves a field from OUTSIDE (a different
 * tailnet, a new name, a different program) is found by the read every start
 * makes, and the door stays shut with the gate's sentence; a restart after an
 * unexpected exit never restarts onto a moved field.
 *
 * ## The routes a person allowed (Phase 333.12, build/p33312/SPEC.md §4)
 *
 * The hashed `routes` are the routes a person ALLOWED (`./allowed-routes.ts`),
 * never this build's table, so the update that adds a route moves no hash and
 * switches no paired phone off. The door serves the routes that are both
 * allowed and in this build; a route of this build that is not allowed WAITS,
 * answered `404 route` by the door process and by main, and the sheet draws the
 * PROPOSAL's lines (the allowed set with the waiting routes in it) with Allow.
 * Only that Allow allows a waiting route: {@link PocketHost.confirmDoor}
 * records the proposal and then writes the allowed set, which nothing else
 * writes.
 *
 * ## The switch handles ONE PRESS AT A TIME (Phase 316.1, his ruling of
 * ## 2026-09-23)
 *
 * Every start and every stop of the door and of its Funnel child runs through
 * ONE serial queue this owner holds ({@link PocketHost.serially}), and the LAST
 * press of the switch decides: each `setDoor` counts itself as it arrives, a
 * start that is superseded before it forks or spawns does not, and a start
 * that is superseded after closes what it opened before the next press runs.
 *
 * ## One Allow starts the door once (Phase 333.12.2, build/p33122/SPEC.md)
 *
 * A confirm queues a start only while no start is queued or running, because
 * the one in flight asks the gate after its read and again at its end (D1). A
 * start that finds the door's Funnel child already adopted answers `held` and
 * does nothing, and the two writes after it leave a held door's state alone
 * (D2, D3). A switch-on press that replaces a restart ends the adopted child
 * and then the door process before it reads Tailscale, as the restart does
 * (D4). A start that loses ends what it made, the child first and the door
 * process second, so nothing on the internet reaches a door that is going
 * (D5). A person's mouse could not send two Allows (SPEC §3); two reached main
 * only through the bridge or two scripted clicks in one task, and main is the
 * one place that counts starts. And a door process is never left listening
 * with no child behind a refused face (SPEC §As built, D13 to D15): a start or
 * a switch-on press ends one whose child died before it reads, and a start
 * whose door process died while Tailscale approved ends its child rather than
 * adopt one that publishes to a dead port. A confirm made while a stop waits
 * its turn queues a start behind that stop (the fix round, D16), because the
 * stop closes whatever the door has or the start in flight opens; and a
 * confirm made after the start in flight last read the gate is queued when
 * that start ends (D17), because that start did not open for it.
 *
 * ## A device has its own limits (Phase 377, build/p377/SPEC.md D8, D9, D11, D14)
 *
 * A stored device row may carry a scope: one project's folder on this Mac, a
 * level, and the agent, Claude Code's or since Phase 380 every launchable
 * agent's (`./device-scope.ts`; Orchestrator's always Claude Code's). A row with
 * none is a phone and is answered exactly as before. Which device asked is
 * known only once the signature holds, and only by the verified id; the
 * scope is then read from the sealed store by that id, never from anything
 * the device sent. Four private methods answer for it, each reading the store
 * fresh: the row ({@link PocketHost.deviceOf}), the routes it is served now,
 * the door's set narrowed by its level and none for an id no longer stored
 * ({@link PocketHost.deviceRoutes}), whether one route serves it
 * ({@link PocketHost.deviceServes}), and the writes it reaches
 * ({@link PocketHost.writeDevice}). The handler asks the third after the
 * signature and in refusal 7; the reads are handed the verified id and
 * answered by `./device-routes.ts`; the write path is handed the fourth. A
 * held device is never a push destination. NOTHING HERE WRITES A SCOPE: every
 * row the pairing makes has none, and every press that writes the store keeps
 * the rows it read (D16). Since Phase 378 one writer does, and it is not here:
 * the join's `fulfil()`, reached through `./invites.ts` (below).
 *
 * ## A Mac joins by a link (Phase 378, build/p378/SPEC.md D5 to D17, D31, D40)
 *
 * This host holds `./invites.ts`'s {@link PocketInvites}: the links he made
 * with Share Project…, each a slot in the door's hash that his press on the
 * share sheet recorded, and each one a SECOND KIND OF WINDOW beside the
 * phone's. The rules this host keeps for them, and a later round must not undo
 * any:
 *
 *   - THE PHONE IS ASKED FIRST. `/pair` hands a presentation to the phone's
 *     window as it always did, and to the invites only when that window
 *     answers `refused`, so a phone pairs, and is answered, byte for byte as
 *     before. `pending` and its alerts word are the phone's alone.
 *   - CERTIFICATE-LESS ADMISSION IS ONE OR: the phone's window, an open
 *     invite, or a join's ten minutes of re-serve. The door process is told
 *     the OR and, beside an open one, its own deadline (`windowUntil`, the
 *     latest of them), which it holds itself.
 *   - THE TIMER RE-ARMS ({@link PocketHost.armDoorTimer}). At each deadline it
 *     sweeps the dead invites (each a subtraction, `./invites.ts`), tells the
 *     door what is open now and arms itself for the next one while anything is
 *     alive; the parent's window timer returned un-armed while a window still
 *     read open, which left an invite in the hash past its end (research 148
 *     case F1). A wake sweeps and re-arms too, and every read of the fields
 *     sweeps first ({@link PocketHost.fields}), so nothing decides over a link
 *     past its end even before the timer fires.
 *   - A JOIN IS TOLD ONCE PER DEVICE: the door process is handed the new pin,
 *     the notice is said once (a latch kept for the run), and one log line
 *     names the Mac's own label and the project, and nothing else.
 *   - REMOVE FORGETS THE DOOR ONLY WHEN NO PHONE, NO MAC AND NO INVITE IS
 *     LEFT; a Mac's Remove takes its join row and its write marks with it.
 *   - A LEVEL IS LOWERED WITH NO PRESS (a narrowing, store first) and RAISED
 *     ONLY BY HIS ALLOW over the device's line as it would read, on a door
 *     that is confirmed now, so the Allow agrees to the raise and to nothing
 *     else.
 *   - A WRITE A HELD DEVICE LANDED is told by the write path after the act,
 *     and marks that session with the Mac's label and the time, in memory; a
 *     phone's write marks nothing.
 *
 * The invite's secret never passes through this file but in the one answer
 * to his press ({@link PocketHost.confirmShare}) and in Copy link, which
 * writes the clipboard here and answers a boolean.
 *
 * ## An Orchestrator share (Phase 379, build/p379/SPEC.md D11 to D13, D25, D28, D31)
 *
 * An Orchestrator share is a Phase 378 share whose stored routes also name the
 * four PEER routes (`hold`, `pull`, `propose`, `answer`), a table of their own
 * that no phone is ever offered, proposed or served. The rules this host keeps
 * for it, beside the ones above, and a later round must not undo any:
 *
 *   - ONE DISPATCH. Every request the door process forwards reaches main
 *     through the one handler this host makes: a peer route (`./door/wire.ts`'s
 *     `isDoorPeerRequest`) goes to `./peer-server.ts`'s handler and every other
 *     request to the shipping `createPocketHandler`, unchanged, so a phone is
 *     answered byte for byte as before. Each handler is made once, and both
 *     ask ONE verifier ({@link PocketHost.verifyRequest}), so a nonce is spent
 *     once whichever table its route is in.
 *   - THE PEER SET IS POSTED EMPTY unless a held device or an open invite
 *     names all four peer routes, and unless the composer handed a peer port.
 *     The door process forwards a peer route only while that set names it. The
 *     start carries it, and an update is posted only when it moves, so a door
 *     with no Orchestrator share is told nothing it was not told before.
 *   - THE WAY BACK IS SIGNED HERE AND NOWHERE ELSE ({@link PocketHost.signWayback}):
 *     the door's own signing key never leaves this domain, and an ask is signed
 *     under the REVERSE binding, the second Mac's exchange key first in the
 *     salt, so a request signed for one direction is refused in the other.
 *   - A DEVICE'S KEYS ARE ITS PUBLIC ONES ({@link PocketHost.deviceKeys}), and
 *     no member of the sharing port answers a private key.
 *   - REMOVE TAKES THE RELEASE WITH IT. The keys sealed for a Mac are dropped
 *     through the peer port in the same press as its row, before the press's
 *     first await, and the sharing side is told the Mac left. Keys it already
 *     fetched stay with it, and Settings says so.
 *   - THE HUB IS NOT THE DOOR'S. A project's remote, its hub and the keys sent
 *     are the composition's ({@link PocketOrchestratorPort}), because this
 *     domain spawns nothing and reads no repository: this host only asks. An
 *     Orchestrator share is refused before his press when the project has no
 *     https remote, its hub is made after the record and the store write, and
 *     a hub that could not be made takes its link back (a subtraction).
 *
 * ## Files and history (Phase 382, build/p382/SPEC.md D3 to D6, D31)
 *
 * A Sessions share made with the box ticked carries the five files routes in
 * its stored routes ({@link PocketHost.proposeShare}'s `files`, passed only
 * when it is exactly `true`). The posted peer set is `./device-scope.ts`'s
 * `postedPeerRoutesOf` alone, the five only while a device or open invite holds
 * them and a files port ({@link PocketHostDeps.files}) was composed; the
 * status rows that hold them say `files`. This module reads no folder: the
 * files port does, after the peer handler's asks.
 *
 * ## What this module does not do
 *
 * It reads no credential and names neither `main/credentials/` nor
 * `main/logins/`, nor (Phase 379) a builder key: what a Mac is sent reaches
 * the door only as the peer port's answer. It sets no status. It writes no
 * tailnet policy, holds no Tailscale credential and calls no LocalAPI, by
 * refusal (research 128 §3.2).
 * It opens two URLs and one app, each only on a person's press: Tailscale's
 * approval page, only after `./funnel.ts`'s check says it is Tailscale's own
 * login host; and since Phase 333.1 Tailscale's download page and the
 * Tailscale app, each only when {@link PocketHost.setupActionsNow} lists it,
 * and never under a harness launch. The one thing it writes outside itself is
 * the admin's approval link, to the clipboard, on Copy link.
 *
 * ## A return to the window checks again (Phase 333.1, build/p3331/SPEC.md D7)
 *
 * `pocket:recheck` is the Settings window coming back to the front. It reads
 * Tailscale only while {@link PocketHost.rechecks} says a return could now
 * see a step finished, and only while a program is there to read (on an
 * allowed door, only the program the person allowed). It counts no press, it
 * runs inside the one queue, it starts the door at most once per press, and
 * it never runs after the person's own off press in this run, even one Tortie
 * could not save. There is no timer and no poll.
 *
 * ## A code waits for the Mac's public name (Phase 332, build/p332/SPEC.md §4.9)
 *
 * While the door is published and its name is not confirmed, the name's own
 * DNS servers are asked through `./public-name.ts`, which owns every packet.
 * The check starts at the end of a counted start and nowhere else, stops in
 * every unpublish, sleeps on the quit-cleared timer, and decides nothing from
 * a clock. `pairable` is its one answer; {@link PocketHost.beginPairing}
 * refuses without it.
 *
 * Since Phase 332.1 (build/p3321/SPEC.md §5.3) the check is DRAWN: each run is
 * stamped on the names deps' monotonic clock, keeps its last round's answers,
 * and `status().nameProgress` carries them to the sheet, which decides nothing
 * from them (`conformance:pocket` D10).
 *
 * ## A phone that asks for the joins (Phase 381, build/p381/SPEC.md D4, D17)
 *
 * The composer may hand `phone`, the facts and writes of
 * `../sharing/phone-shares.ts` with the projects this Mac joined. This host
 * hands its facts to `./device-routes.ts` as `phoneShared`, which answers them
 * to a phone that asks with the word alone, and its writes to a PHONE's write
 * device alone ({@link PocketHost.writeDevice}'s `scope === undefined` arm). A
 * held device keeps the door's own writes and reads, the peer handler is
 * untouched, and the read switch hands `blocked` its query with the id still
 * last. Nothing else here names it.
 */

import { app, shell, type IpcMain, type WebContents } from 'electron';
// Its own line (Phase 333.1): the line above is an ablation's anchor, read byte for byte.
import { clipboard } from 'electron';
// Phase 379: the way back's nonce and the list's revision (D31, D32).
import { createHash, randomBytes } from 'node:crypto';

import {
  EVT_POCKET_CHANGED,
  POCKET_ALLOWED_NOT_SAVED,
  POCKET_FUNNEL_RESTARTING,
  POCKET_NAME_SENTENCES,
  POCKET_ROUTE_IDS,
  POCKET_SETUP_ACTIONS,
  pocketConfirmFace,
  pocketFunnelSentence,
  type PocketAllowInput,
  type PocketAllowResult,
  type PocketFunnelRefusal,
  type PocketFunnelView,
  type PocketNameCheck,
  type PocketNameProgress,
  type PocketPairingOffer,
  type PocketPairingView,
  type PocketPushKeyResult,
  type PocketRouteId,
  type PocketSessionsAnswer,
  type PocketSetupAction,
  type PocketStatus,
  type PocketSwitchInput,
  type PocketTailscaleState
} from '@shared/ipc/pocket';
import type {
  SharedJoinedMac,
  SharedJoinedNotice,
  SharedOpenInvite,
  SharedOwnerStatus,
  SharedShareDraft,
  SharedShareResult,
  SharedTakenBack,
  SharedWroteMark
} from '@shared/ipc/sharing';
import { normalizeCloneUrl } from '@shared/clone-url';
import type { SharedFlavor } from '@shared/shared-projects';
import { LOCAL_MACHINE_ID } from '@shared/workspace-target';
import { broadcastEvent } from '../typed-events';
import { gmuxError } from '../errors';
import { isHarnessLaunch } from '../harness/launch-gate';
import { getLog } from '../log';
import { TAILSCALE_APP_BUNDLE, TAILSCALE_APP_PROGRAM } from '../machines/tailscale';
import type { PhoneShares } from '../sharing/phone-shares';
import { handle } from '../typed-ipc';
import {
  DOOR_SENTENCES,
  onPocketDoorExit,
  pocketDoorStatus,
  pocketShutdownStarted,
  startPocketDoor,
  stopPocketDoor,
  updatePocketDoor,
  type DoorStartInput
} from './bind';
import { allowedRoutesFor, proposedRoutes, servedRoutesOf, waitingRoutesOf } from './allowed-routes';
import { createDeviceRoutes } from './device-routes';
import {
  POCKET_EVERY_AGENT,
  POCKET_EVERY_AGENT_AND_SHELL,
  holdsFilesRoutes,
  holdsOrchestratorRoutes,
  isOrchestratorScope,
  loweredScopeOf,
  postedPeerRoutesOf,
  raisedScopeOf,
  servedForDevice,
  sessionInScope,
  type PocketDeviceAgent,
  type PocketDeviceScope
} from './device-scope';
import { scopedPocketWrites } from './device-writes';
import { pairingBindingOf, signRequest } from './door-crypto';
import type { PocketPeerRouteId } from './door/table';
import { isDoorPeerRequest, type DoorPin, type DoorSpawner } from './door/wire';
import { PocketInvites, SHARE_MOVED, isOrchestratorInvite } from './invites';
import {
  FUNNEL_PORTS,
  TAILSCALE_DOWNLOAD_PAGE,
  approvalCopyText,
  approvalOpens,
  armFunnelRestart,
  choosePublicPort,
  defaultFunnelDeps,
  funnelProgramOf,
  funnelShutdownStarted,
  nextRestartDelay,
  portsHeld,
  readServe,
  readTailnet,
  servesThisDoor,
  startFunnel,
  sweepFunnelOrphan,
  type FunnelDeps,
  type FunnelProgram,
  type FunnelResolution,
  type FunnelRun,
  type TailnetRead
} from './funnel';
import {
  EMPTY_POCKET_FIELDS,
  POCKET_CONFIRM_ACKNOWLEDGEMENT,
  PocketPairing,
  PocketRequestVerifier,
  assertPocketDoorMayBind,
  confirmPocketDoor,
  describePocketDoor,
  devicesWithScope,
  doorPinsOf,
  fieldsWithInvite,
  forgetPocketDoor,
  inviteFieldsOf,
  narrowPocketDoor,
  newIdentity,
  openIdentity,
  phoneView,
  pocketConfirmStatus,
  isPushTokenDigest,
  nameConfirmedCounts,
  nameTargetOf,
  phoneIdOf,
  pocketRecordOnFile,
  pushTokenDigest,
  readPocketStore,
  restorePocketRecord,
  shareLineOf,
  spkiPinOf,
  storeWithoutForgetOwed,
  writePocketStore,
  POCKET_DEAD_TOKEN_MEMORY,
  type PocketConfirmState,
  type PocketExecutionFields,
  type PocketIdentity,
  type PocketNameConfirmed,
  type PocketPairAnswer,
  type PocketPhoneFields,
  type PocketPushDestination,
  type PocketSealedPresentation,
  type PocketStore,
  type PocketTailnetFacts
} from './pairing';
import {
  NAME_STREAK_START,
  askNameRound,
  defaultNameCheckDeps,
  nextNameStreak,
  type NameAnswer,
  type NameCheckDeps,
  type NameRound,
  type NameRoundCache,
  type NameStreak,
  type NameVerdict
} from './public-name';
import {
  pocketRouteIds,
  type PocketFacts,
  type PocketRoute,
  type PocketWrites
} from './routes';
import { createPocketHandler } from './server';
import type { PocketHandlerDeps } from './server';
import { createPeerHandler, type PocketFilesPort, type PocketPeerPort } from './peer-server';
import {
  NO_WRITE_DEVICE,
  createPocketWriteHandler,
  phoneWriteDevice,
  type PocketWriteDevice
} from './writes';
import { issueClientCertificate, pocketTlsMaterial } from './tls';

const pocketLog = getLog('pocket');

/** What the launch step did, as one word a test and a log line can read. */
export type PocketLaunchOutcome = 'off' | 'refused' | 'opened';

/** A switch press, or one sentence saying it was not one. */
function switchOf(input: unknown): boolean {
  if (input === null || typeof input !== 'object') throw notASwitch();
  const on = (input as { on?: unknown }).on;
  if (typeof on !== 'boolean') throw notASwitch();
  return on;
}

function notASwitch(): Error {
  return gmuxError(
    'INVALID_INPUT',
    'Tortie could not read that switch, so it changed nothing.'
  );
}

/** Strings, every one, or null: what a press says it read (Phase 378). */
function linesOf(value: unknown): string[] | null {
  if (!Array.isArray(value) || value.length > 256) return null;
  const out: string[] = [];
  for (const one of value as unknown[]) {
    if (typeof one !== 'string') return null;
    out.push(one);
  }
  return out;
}

/**
 * His press on Make link, read whole or not at all (Phase 378, D5): a draft
 * handle, the lines he read and the hash they were drawn from, all strings.
 * The window is a renderer and its input is held to its shape here.
 */
function consentOf(input: unknown): { draft: string; linesRead: string[]; hashRead: string } | null {
  if (input === null || typeof input !== 'object') return null;
  const value = input as { draft?: unknown; linesRead?: unknown; hashRead?: unknown };
  const linesRead = linesOf(value.linesRead);
  if (typeof value.draft !== 'string' || typeof value.hashRead !== 'string' || linesRead === null) return null;
  return { draft: value.draft, linesRead, hashRead: value.hashRead };
}

/**
 * The store a Remove writes with the forget it OWES (Phase 378's fix round,
 * lens 1; D17): the last phone or Mac leaving while a link is open defers the
 * forget the Remove would have made, and says so in the same write, so the last
 * link's Cancel or end pays it. Any other Remove's store as it was.
 */
function owedForgetOf(store: PocketStore, device: string, linksOpen: boolean): PocketStore {
  // The one store write that filters a device out stays removePhone's own
  // (`conformance:pocket` X9): this only asks whether it is the last one.
  const last = store.phones.length === 1 && store.phones[0]?.id === device;
  return linksOpen && last ? { ...store, forgetWhenEmpty: true } : store;
}

/**
 * The store with `device`'s join row taken out (Phase 378, D17), and the
 * `joins` key kept only while it holds a row, as the store's writer keeps it.
 * Every other key is the store's own.
 */
function storeWithoutJoinOf(store: PocketStore, device: string): PocketStore {
  const { joins, ...rest } = store;
  const left = (joins ?? []).filter((join) => join.device !== device);
  return left.length === 0 ? rest : { ...rest, joins: left };
}

/** His Allow on a raise, read whole or not at all (Phase 378, D16). */
function raiseConsentOf(input: unknown): { device: string; linesRead: string[]; hashRead: string } | null {
  if (input === null || typeof input !== 'object') return null;
  const value = input as { device?: unknown; linesRead?: unknown; hashRead?: unknown };
  const linesRead = linesOf(value.linesRead);
  if (typeof value.device !== 'string' || typeof value.hashRead !== 'string' || linesRead === null) return null;
  return { device: value.device, linesRead, hashRead: value.hashRead };
}

/**
 * PHASE 380 (build/p380/SPEC.md D16), PHASE 380.1 (build/p3801/SPEC.md D12):
 * a Sessions Mac's or open link's status row with what its agent reaches
 * appended: `everyAgent` when the agent is either wide literal, and `shells`
 * after it when the agent is exactly the one that reaches the folder's shells.
 * A Claude Code row is answered as it is, key for key the parent's. Asked for
 * Sessions rows alone: an Orchestrator row is Claude Code's by every reader and
 * never reaches here.
 */
/**
 * PHASE 382 (build/p382/SPEC.md D31): a Sessions Mac's or open link's status
 * row with `files` appended when its stored routes hold the five files routes;
 * any other row is answered as it is, key for key the parent's.
 */
function withFilesMark<Row extends object>(row: Row, routes: readonly string[]): Row | (Row & { files: true }) {
  return holdsFilesRoutes(routes) ? { ...row, files: true } : row;
}

function withAgentReach<Row extends object>(
  row: Row,
  agent: PocketDeviceAgent
): Row | (Row & { everyAgent: true }) | (Row & { everyAgent: true; shells: true }) {
  if (agent === POCKET_EVERY_AGENT_AND_SHELL) return { ...row, everyAgent: true, shells: true };
  if (agent === POCKET_EVERY_AGENT) return { ...row, everyAgent: true };
  return row;
}

/**
 * Is this remote one the second Mac's clone may read (Phase 379, D5, D13): one
 * `normalizeCloneUrl` reads, as https, holding no sign-in details of its own?
 * An http remote, a local path, a remote with a token in it and none at all are
 * not. The very rule the hub's project file is written by
 * (`src/main/sharing/orchestrator.ts`'s `httpsRemoteOf`), so a share this host
 * lets through is never one the hub then refuses.
 */
function cloneableRemote(raw: string | null): boolean {
  if (raw === null) return false;
  const read = normalizeCloneUrl(raw);
  return read !== null && read.strippedCredential !== true && read.url.startsWith('https://');
}

/**
 * The peer port when the composer handed none (Phase 379): every route answers
 * nothing, which the peer handler refuses `404`, and a removal drops nothing.
 * The peer set is posted empty first, so the door process forwards it nothing.
 */
const ABSENT_PEER: PocketPeerPort = {
  hold: async () => null,
  pull: async () => null,
  propose: async () => null,
  answer: async () => null,
  deviceRemoved: () => undefined
};

/**
 * The query a joined Mac reads its list with (`SHARE_SESSIONS_TARGET`,
 * `src/main/sharing/client.ts`), so a list's revision is composed over the
 * very answer that Mac draws (Phase 379, D14, D32).
 */
const LIST_REVISION_QUERY = 'show=all&group=project&sort=recent';

/** Phase 379 (D13): an Orchestrator share with no composition to make its folder. */
const ORCHESTRATOR_UNAVAILABLE = 'Tortie cannot make a shared folder here. Nothing was changed.';

/** Phase 379 (D13, row O3): an Orchestrator share of a project the second Mac could not clone. */
const ORCHESTRATOR_NO_REMOTE = 'Orchestrator needs an https remote to clone from. Nothing was changed.';

/** Phase 379 (D13): a hub that could not be made, when the composition gave no sentence of its own. */
const HUB_NOT_MADE = 'Tortie could not make the shared folder, so the link was taken back.';

/**
 * One setup press, by its closed word (Phase 333.1, D12), compared by
 * membership. Never a URL and never a path: a renderer that sends either is
 * answered with a sentence and nothing is opened.
 */
function setupActionOf(input: unknown): PocketSetupAction {
  for (const word of POCKET_SETUP_ACTIONS) if (input === word) return word;
  throw gmuxError('INVALID_INPUT', 'Tortie could not read that press, so it changed nothing.');
}

/** The three setup presses' doors (Phase 333.1, D12). TESTS ONLY; production takes Electron's shell and clipboard. */
export interface PocketSetupSeam {
  openExternal(url: string): Promise<void>;
  openPath(path: string): Promise<string>;
  writeClipboard(text: string): void;
}

/**
 * Electron's own three, READ AT CALL TIME (Phase 333.1, D12; r2 §Attack F23):
 * each member is an arrow whose body names `shell` or `clipboard`, so nothing
 * here reads either at module load, and a test's `electron` mock that has no
 * `shell` or `clipboard` loads this module unharmed.
 */
const electronSetupSeam: PocketSetupSeam = {
  openExternal: (url) => shell.openExternal(url),
  openPath: (path) => shell.openPath(path),
  writeClipboard: (text) => clipboard.writeText(text)
};

/**
 * THE ALERTS' PORT (Phase 316.5, build/p3165/SPEC.md §5.2.2): what the sheet's
 * Apple push key row and the alert sentence need from the composition that
 * sends the alerts, which this domain may not name.
 *
 * The door names neither the key's store, the file panel nor the sender
 * (`conformance:pocket` R3), so the composer hands this port in and the host
 * only calls it. NO MEMBER ANSWERS KEY MATERIAL (`conformance:pocket` K3): the
 * key's id, which is public, a sentence, whether a key was kept, and nothing.
 */
export interface PocketAlertsPort {
  /** The kept key's id, or null (none kept, or not read yet). A cache: never a read of the key. */
  keyId(): string | null;
  /** The push's standing sentence, or null while the alerts are not armed. */
  sentence(): string | null;
  /** The file panel, the read and the keep, on a person's press. */
  chooseKey(sender: WebContents): Promise<PocketPushKeyResult>;
  forgetKey(): Promise<void>;
  /** The host changed something: ask again whether the alerts are armed. */
  changed(): void;
}

/**
 * WHAT AN ORCHESTRATOR SHARE ASKS OUTSIDE THE DOOR (Phase 379,
 * build/p379/SPEC.md D1 to D3, D13, D28; rows O3, O4): this domain spawns
 * nothing and reads no repository, so the project's remote, its hub and the
 * keys a Mac was sent are the composition's, over `src/main/sharing/`, handed
 * in by `src/main/capabilities.ts` and by tests alone. NO MEMBER ANSWERS A KEY:
 * an address a clone may read, a result, a count. Absent, an Orchestrator share
 * is refused with one sentence, and a Sessions share never asks it.
 */
export interface PocketOrchestratorPort {
  /**
   * The project's remote as its own git configuration holds it, or null when
   * it has none: what the composition last read of the folder, asked
   * synchronously and never a read started here. A folder it has not read yet
   * answers null and the share is refused, the safe direction. This host
   * decides whether the address is one a clone may read (`normalizeCloneUrl`,
   * https, D13).
   */
  remoteOf(folder: string): string | null;
  /**
   * Make the hub, the folder and the hub row of one shared folder (D1 to D3),
   * asked AFTER his press's record and store write (D13). Answers once made, or
   * one sentence when it could not be, in which case the link is taken back.
   */
  makeHub(folder: string, name: string): Promise<{ ok: true } | { ok: false; sentence: string }>;
  /** How many builder keys were sealed for this Mac, or null when none were (D28: Send keys, then Send again). */
  keysSent?(deviceId: string): number | null;
  /**
   * PHASE 379 (D6; the integrator): one Orchestrator folder's Shared folder
   * line, null while its folder is made and its rules read, else ONE sentence
   * the composition wrote (this host composes no word of it).
   */
  folderLine?(folder: string): string | null;
}

/** What the owner needs from outside `src/main/pocket/`. */
export interface PocketHostDeps {
  /**
   * Everything the three reads may ask main. Every member is a read, and that
   * type IS the refusal: there is no member a route could set a status with.
   */
  facts: PocketFacts;
  /**
   * The phone's writes (Phase 317, build/p317/SPEC.md §5.4): the one
   * implementation in `src/main/sessions/pocket-writes.ts`, handed in by
   * `src/main/capabilities.ts` and tests alone. ABSENT, every write route
   * answers 404 before anything (the push seam, the tests).
   */
  writes?: PocketWrites;
  /**
   * Awaited after the gate and before anything starts, every time the door
   * opens — from the launch step and from a person's press alike (Phase 316).
   * The composer passes the session core's boot, because every route reads the
   * core and a door must not answer before there is anything to answer from.
   * A throw keeps the door shut and says so.
   */
  beforeOpen?(): Promise<unknown>;
  now?(): number;
  /**
   * The Funnel child's seams (Phase 330). TESTS AND `../harness/push-seam.ts`
   * ONLY (`conformance:pocket` U4); production takes `./funnel.ts`'s own.
   */
  tailscale?: FunnelDeps;
  /**
   * How the door process is started (Phase 330). TESTS AND
   * `../harness/push-seam.ts` ONLY (`conformance:pocket` U4); production forks
   * the real `utilityProcess` in `./bind.ts`.
   */
  door?: DoorSpawner;
  /**
   * The wake (Phase 330, SPEC §4.3): while the door is published, a resume
   * queues one check that Tailscale still publishes it, and brings the Mac's
   * name check forward (Phase 332). The composer hands `WakeMark.onResume`.
   * Returns the unsubscribe.
   */
  onResume?(cb: () => void): () => void;
  /**
   * The Mac's name check's seams (Phase 332). TESTS ONLY (`conformance:pocket`
   * D4): production and `../harness/push-seam.ts` take `./public-name.ts`'s
   * own, which a development build points at a loopback stand-in through
   * `GMUX_POCKET_NAME_SERVERS` and a packaged build never does.
   */
  names?: NameCheckDeps;
  /**
   * The alerts' port (Phase 316.5). PRODUCTION: `../capabilities.ts`, and
   * tests (`conformance:pocket` K3). The push seam composes its own engine
   * and hands none, so its sheet has no key row to press.
   */
  alerts?: PocketAlertsPort;
  /**
   * The three setup presses' doors (Phase 333.1, D12). TESTS ONLY
   * (`conformance:pocket` U4's rule): production takes Electron's `shell` and
   * `clipboard`, read when a press is acted on.
   */
  setup?: PocketSetupSeam;
  /**
   * THE PEER PORT (Phase 379, build/p379/SPEC.md D11, D25, §7.3): what the four
   * peer routes are answered with, `src/main/sharing/peer-door.ts`'s, handed in
   * by `src/main/capabilities.ts` and tests alone. Its answers are what a hold,
   * a pull, a proposal or an answer composed; what a Mac is sent reaches the
   * door only as sealed bytes inside them. ABSENT, the peer set is posted
   * empty and every peer route is refused before anything is read.
   */
  peer?: PocketPeerPort;
  /**
   * THE FILES PORT (Phase 382, build/p382/SPEC.md D5, D6): what the five files
   * routes are answered with, `src/main/sharing/files-door.ts`'s, handed in by
   * `src/main/capabilities.ts` and tests alone. ABSENT, the five are never
   * posted and every files route is refused before anything is read.
   */
  files?: PocketFilesPort;
  /** What an Orchestrator share asks outside the door (Phase 379, {@link PocketOrchestratorPort}). */
  orchestrator?: PocketOrchestratorPort;
  /**
   * HIS PHONE, SHOWN THE PROJECTS THIS MAC JOINED (Phase 381,
   * build/p381/SPEC.md D4, D17): `../sharing/phone-shares.ts`'s facts and
   * writes, made once by `src/main/capabilities.ts` over {@link facts} and
   * {@link writes}. Handed to the reads as `phoneShared` and to a PHONE's
   * writes alone; a held device, the peer handler and every other reader keep
   * the door's own. ABSENT, no request reaches anything new.
   */
  readonly phone?: PhoneShares;
}

/**
 * WHAT THE HOST HANDS THE SHARING REGISTRAR (Phase 378, build/p378/SPEC.md
 * §6.3): the owner's half of Shared Projects, on the Mac whose sessions are
 * shared. `src/main/sharing/ipc.ts` registers the `sharing:*` channels over
 * it and `src/main/capabilities.ts` broadcasts its three events; nothing else
 * reaches a share through this domain. Every member answers a status, a draft,
 * a result or a boolean: NO MEMBER ANSWERS A SECRET but {@link confirmShare}'s
 * link, the one answer to his press on Make link (D7, D46).
 *
 * Since Phase 379 (build/p379/SPEC.md §7.3) it also hands the sharing side
 * what an Orchestrator share needs of the door: the flavor of a share, the way
 * back signed under this door's own key ({@link signWayback}, which answers
 * headers and never the key), a joined Mac's PUBLIC keys, this door's exchange
 * key, a list's revision, the write marks for a window that reloaded, and a
 * word when a Mac is removed. Still no member answers a secret or a private
 * key.
 */
export interface PocketSharingPort {
  sharingStatus(): SharedOwnerStatus;
  /**
   * Phase 379 (D13): a renderer's `flavor` that is not exactly `orchestrator` reads as a Sessions share.
   * Phase 382 (D3): `files` exactly `true` on a Sessions share drafts the files and history routes.
   */
  proposeShare(folder: string, flavor?: SharedFlavor, files?: boolean): SharedShareDraft;
  confirmShare(input: { draft: string; linesRead: string[]; hashRead: string }): SharedShareResult;
  cancelInvite(id: string): SharedOwnerStatus;
  copyInviteLink(id: string): boolean;
  setDeviceLevel(device: string, level: 'read'): SharedOwnerStatus;
  proposeRaise(device: string): { lines: string[]; hash: string } | null;
  confirmRaise(input: { device: string; linesRead: string[]; hashRead: string }): SharedOwnerStatus;
  removePhone(device: string): Promise<unknown>;
  onJoined(cb: (j: { device: string; label: string; name: string }) => void): () => void;
  onWrote(cb: (w: { sessionId: string; label: string; at: number }) => void): () => void;
  onSharingChanged(cb: () => void): () => void;
  /**
   * THE FIX ROUND (Phase 379, lens C): told when a link was taken back because
   * its folder's hub could not be made after his press, so the main window says
   * so whether or not the sheet is open. Optional: a port with none says nothing.
   */
  onTakenBack?(cb: (takenBack: SharedTakenBack) => void): () => void;
  /** This Mac's own public name, or null (D28: the second Mac refuses a link to its own door). */
  ownPublicName(): string | null;
  /**
   * Phase 379 (D30, D31; row O5): the four signature headers of one way-back
   * ask to an Orchestrator Mac, signed by this door's own key under the REVERSE
   * binding, or null for any device that is not one. Never the key.
   */
  signWayback(deviceId: string, method: 'GET' | 'POST', target: string, body: Buffer): Record<string, string> | null;
  /** Phase 379 (D24, D31; row O6): an Orchestrator Mac's PUBLIC keys, label and scope, or null. No private key. */
  deviceKeys(deviceId: string): { exchangeKey: string; signingKey: string; label: string; scope: PocketDeviceScope } | null;
  /** Phase 379 (D24): this door's exchange key (`dx`), public, or null before it has one. */
  doorExchangeKey(): string | null;
  /** Phase 379 (D4): this door's signing key (`dk`), public, or null before it has one: his Mac's member id. */
  doorSigningKey(): string | null;
  /** Phase 379 (D14, D32; row O8): 12 hex over what an Orchestrator Mac's list draws, or null. Never moved by an age. */
  listRevision(deviceId: string): string | null;
  /** Phase 379 (D37; row O9): the write marks this run holds, for a window that reloaded. */
  writeMarks(): SharedWroteMark[];
  /** Phase 379 (D25, D28; row O7): told the id of every device Remove takes out. */
  onDeviceRemoved(cb: (deviceId: string) => void): () => void;
}

/** The longest a timer is armed for: Node's own ceiling, past which it fires at once. */
const DOOR_TIMER_MAX_MS = 2_147_483_647;

/** `app.isPackaged`, and false outside Electron, as `./funnel.ts` reads it. */
function packagedApp(): boolean {
  try {
    return app.isPackaged;
  } catch {
    return false; // not an Electron run
  }
}

/**
 * One run of the Mac's name check (Phase 332, build/p332/SPEC.md §4.9): from
 * one counted start until it confirms, ends, or the door stops publishing.
 */
interface NameRun {
  /** This run's number. */
  readonly n: number;
  /** The tailnet, public name and public port as `fields()` said at its start. */
  readonly target: PocketNameConfirmed;
  /** `reask`: one round over a kept confirmation. `checking`: until a yes round. */
  mode: 'reask' | 'checking';
  streak: NameStreak;
  /** The zone's servers, found once per run. */
  readonly cache: NameRoundCache;
  /** The armed timer's cancel, or null. */
  cancel: (() => void) | null;
  inFlight: boolean;
  /** The last round's verdict, so a verdict that repeats is logged once. */
  last: NameVerdict | null;
  /** When this run began, on the names deps' monotonic clock (Phase 332.1). Read by nameProgressNow alone. */
  readonly startedAt: number;
  /** When the armed timer asks next, or null before the first gap. Read by nameProgressNow alone. */
  nextAt: number | null;
  /** When the run confirmed, or null. Read by nameProgressNow alone. */
  endedAt: number | null;
  /** The last answered round, server order, kinds only. Read by nameProgressNow alone. */
  answers: readonly NameAnswer[];
}

/** What the sheet says when the door could not open because the sessions were not up. */
const SESSIONS_NOT_READY =
  'Tortie could not start its sessions, so the door did not open.';

/**
 * What the sheet says, and `pocket:confirmDoor` answers, while the door's
 * lines name no public name or no public port and no Tailscale read has
 * failed to say why (the Phase 330 fix round): the lines were never read, so
 * there is nothing to agree to. Try again is the press that reads them.
 */
const NOTHING_TO_ALLOW =
  'Tortie has not read Tailscale for this door yet, so there is nothing to ' +
  'allow. Press Try again. Nothing was changed.';

/** What `beginPairing` says when the door is not published. */
const NOT_PUBLISHED =
  'The door is not answering, so there is no code to show. Turn it on and ' +
  'allow it first. Nothing was opened.';

/**
 * Refusals that a restart after an unexpected exit tries again, because they
 * can pass on their own: Tailscale restarting under an update (research 132
 * O6), a busy serve config, the door process dying once. The rest need a
 * person and are left on the sheet with their sentence.
 */
const RETRIED: ReadonlySet<PocketFunnelRefusal> = new Set([
  'not-running',
  'unreadable',
  'busy',
  'failed',
  'no-tailscale'
]);

/**
 * The READ's refusals a return to the window re-checks (Phase 333.1, D7 (g)):
 * each is a step the person finishes in Tailscale, and a read can see it
 * finished. NEVER `shields-up`, which only a spawn of the Funnel child can see,
 * so a return there would fork and spawn on every focus.
 */
const RETURN_READ_WORDS: ReadonlySet<PocketFunnelRefusal> = new Set(['no-tailscale', 'not-running', 'signed-out']);

/**
 * One press of the door's switch, as a start remembers it (Phase 316.1).
 *
 * `n` is its place in the order the presses arrived in. `superseded` settles
 * the moment a LATER press arrives, so a start waiting on the sessions or on
 * Tailscale's approval for a press that is no longer the last one stops
 * waiting at once.
 */
interface SwitchPress {
  readonly n: number;
  readonly superseded: Promise<void>;
}

/** A press, and the one function that says a later press arrived. */
function pressNumbered(n: number): { press: SwitchPress; supersede: () => void } {
  let supersede = (): void => undefined;
  const superseded = new Promise<void>((resolve) => {
    supersede = resolve;
  });
  return { press: { n, superseded }, supersede };
}

/**
 * What one start came to. `retry` is a refusal a restart may try again.
 * `held` (Phase 333.12.2, D2): the door already has its Funnel child, so this
 * start did nothing and wrote nothing.
 */
type OpenOutcome = 'published' | 'stopped' | 'retry' | 'held';

type GoodRead = Extract<TailnetRead, { ok: true }>;

/**
 * The owner: the store, the pairing window, the verifier, the handler, the
 * door process and the Funnel child, and (Phase 378) the links he made.
 */
export class PocketHost implements PocketSharingPort {
  private store: PocketStore | null = null;
  private identity: PocketIdentity | null = null;
  /** Rows the last store read dropped for having no client key. */
  private droppedPhones = 0;
  private readonly addedAt = new Map<string, number>();
  /**
   * The LAST press of the switch (Phase 316.1). Every `setDoor` that changes
   * anything replaces it, synchronously, before its first await.
   */
  private lastPress = pressNumbered(0);
  /**
   * THE SWITCH'S ONE QUEUE (Phase 316.1). The tail of every door job so far.
   * It never rejects, so a job that failed cannot stop the next press.
   */
  private doorJobs: Promise<void> = Promise.resolve();
  /** Door jobs queued or running that may start the door. */
  private opening = 0;
  /**
   * STARTS queued or running (Phase 333.12.2, D1), counted by start() alone.
   * Not `opening`: a return's job counts there too, and a return may decline.
   */
  private starts = 0;
  /**
   * Was the newest start queued AFTER the newest {@link stop}? (Phase
   * 333.12.2's fix round, D16.) start() sets it and stop() clears it, each
   * before its first await. A stop queued behind the start in flight closes
   * whatever that start opens, so that start no longer answers a confirm
   * made after the stop, and the confirm queues a start of its own.
   */
  private startAfterStop = false;
  /**
   * STOPS queued or running (the fix round, D16), counted by stop() alone. A
   * published door with one waiting is about to close, so a confirm made now
   * starts it again behind that stop rather than leave it shut.
   */
  private stops = 0;
  /**
   * A confirm {@link queueStart} did not queue, because a start was in flight
   * to answer it, with no read of the gate inside a door job since (the fix
   * round, D17). Every read of the gate a door job makes clears it. A start
   * that ends with it set read the gate for the last time BEFORE that confirm
   * (a refusal at the gate, or a close at its end, while the confirm arrived),
   * so its finally queues that confirm's own start.
   */
  private startOwed = false;

  private readonly funnel: FunnelDeps;
  /** This run's last successful Tailscale read, or null before the first. */
  private read: GoodRead | null = null;
  /** The last Tailscale read's refusal, cleared by a read that succeeds. */
  private readRefusal: PocketFunnelRefusal | null = null;
  /** The last start's sentence: the listener's, Funnel's, or the sessions'. */
  private startRefusal: string | null = null;
  /**
   * The last start's refusal WORD, set and cleared WITH {@link startRefusal}
   * at every site (Phase 333.1, D5); null where the sentence is not
   * Tailscale's (the sessions, the door process, a port that could not be
   * saved, lines that name nothing).
   */
  private startRefusalWord: PocketFunnelRefusal | null = null;
  /**
   * The approval link a start that refused `not-approved` printed, kept only
   * when {@link approvalOpens} passes it (Phase 333.1, D6). MAIN'S ALONE: it
   * never crosses to the renderer; Copy link writes it to the clipboard.
   */
  private adminLink: string | null = null;
  /** The switch was pressed on in this run and not off since (Phase 333.1, D8). Memory only. */
  private pressedOnThisRun = false;
  /**
   * The last switch press of this run was OFF, saved or not (Phase 333.1, D8;
   * r2 §Attack F18). After it, only the person's next on press starts or reads
   * the door. Memory only.
   */
  private switchedOffThisRun = false;
  /**
   * A return has forked the door process and spawned the Funnel child since
   * the last press, confirm or counted start (Phase 333.1, D8b): at most once
   * per press. Memory only.
   */
  private returnForked = false;
  /** The Funnel child while the door is published. */
  private run: FunnelRun | null = null;
  private funnelState: PocketFunnelView['state'] = 'idle';
  /** The approval URL the start is waiting on, held only for that wait. */
  private approvalUrl: string | null = null;
  /** The restart's pending timer, and the spacing it was armed with. */
  private restartCancel: (() => void) | null = null;
  private restartDelay = 0;
  /**
   * THE DOOR'S ONE TIMER (Phase 378, D13): armed for the next moment a
   * window, an invite or a re-serve shuts, and armed again at its fire while
   * any is alive ({@link armDoorTimer}).
   */
  private windowTimer: ReturnType<typeof setTimeout> | null = null;
  /**
   * The links he made, and the joins they made (Phase 378, `./invites.ts`):
   * sealed in the store, a slot each in the door's hash while open.
   */
  private readonly invites: PocketInvites;
  /** True while a sweep runs, so the sweep's own reads of the fields never sweep again. */
  private sweeping = false;
  /** The devices whose join this run has told (D14): a latch per device, kept for the run. */
  private readonly joinTold = new Set<string>();
  /**
   * The invites open when the last presentation came in, by id, to their
   * project's name (D14): the name the notice says for the join that spends
   * one, which the join takes out of the store.
   */
  private presentedNames: ReadonlyMap<string, string> = new Map();
  /** Per session: the Mac that last wrote to it, and when (D40). Memory only. */
  private readonly marks = new Map<string, { readonly device: string; readonly label: string; readonly at: number }>();
  private readonly joinedListeners = new Set<(joined: SharedJoinedNotice) => void>();
  private readonly wroteListeners = new Set<(wrote: SharedWroteMark) => void>();
  private readonly sharingListeners = new Set<() => void>();
  /** Phase 379 (D25, D28): told the id of every device Remove takes out. */
  private readonly removedListeners = new Set<(deviceId: string) => void>();
  /**
   * The peer set last posted to the door process, its ids joined, or null
   * before a start carried one (Phase 379, D11): an update is posted only when
   * the set moves.
   */
  private peerPosted: string | null = null;
  /**
   * The Orchestrator draft the share sheet shows now, by its handle, and its
   * folder (Phase 379, D13): `./invites.ts` keeps one draft, so this keeps one,
   * and a press on it asks the remote again before its record. Any newer
   * proposal replaces it.
   */
  private orchestratorDraft: { readonly draft: string; readonly folder: string } | null = null;
  /** Per folder, what a hub that could not be made said, until one is (Phase 379, D13). Memory only. */
  private readonly hubRefusals = new Map<string, string>();
  /**
   * THE FIX ROUND (lens C): per folder, how many hubs are being made after his
   * press now, so the status says `making` and the share sheet draws its Shared
   * folder row running until main's word, never `made` before. Memory only.
   */
  private readonly hubsMaking = new Map<string, number>();
  /** THE FIX ROUND (lens C): told when a link was taken back because its folder could not be made. */
  private readonly takenBackListeners = new Set<(takenBack: SharedTakenBack) => void>();
  /** The Mac's name check's seams (Phase 332). */
  private readonly names: NameCheckDeps;
  /** The name check running now, or null. */
  private nameRun: NameRun | null = null;
  /**
   * The run the sheet draws (Phase 332.1): the running one, or the one that
   * just confirmed, until the next run or the door stops publishing. A
   * separate field because a confirmation ends `nameRun`, and `nameCheckNow`
   * reads that end. Read by nameProgressNow alone (D10).
   */
  private nameShown: NameRun | null = null;
  /** How many name check runs this owner has started. */
  private nameRuns = 0;

  readonly pairing: PocketPairing;
  readonly verifier: PocketRequestVerifier;
  /**
   * The request handler the door process forwards to: since Phase 379 THE ONE
   * DISPATCH (D11), a peer route to the peer handler and every other request
   * to the shipping `createPocketHandler`.
   */
  readonly handler: DoorStartInput['handle'];
  /** The six reads, per device (Phase 377); the same object the read switch answers through. */
  private readonly reads: ReturnType<typeof createDeviceRoutes>;

  constructor(private readonly deps: PocketHostDeps) {
    this.funnel = deps.tailscale ?? defaultFunnelDeps();
    this.names = deps.names ?? defaultNameCheckDeps({ packaged: packagedApp(), env: process.env });
    this.pairing = new PocketPairing({
      identity: () => this.identityNow(),
      fieldsNow: () => this.fields(),
      savePhones: (phones) => this.savePhones(phones),
      // THE PUBLIC KEY, NOT THE CERTIFICATE. And null unless the door is
      // published, which is what makes the window refuse to open on a door
      // with nothing to pin or nothing a phone can reach.
      publicKeyPin: () => this.doorPin(),
      // The door's own key signs the allowed phone's client certificate. Only
      // while it is listening: that is when main holds the material.
      issueCertificate: (clientKey) => this.certificateFor(clientKey),
      ...(deps.now !== undefined ? { now: deps.now } : {})
    });
    // PHASE 378 (build/p378/SPEC.md D5 to D13): the links he made, over the
    // same store, record and certificate as the phone's window. Their fields
    // are the door's WITHOUT a sweep, because the sweep is theirs.
    this.invites = new PocketInvites({
      fields: () => this.currentFields(),
      identity: () => this.identityNow(),
      store: () => this.readStore(),
      writeStore: (next) => this.writeStore(next),
      // The same pin the phone's code carries, and null on the same terms: no
      // link is made or copied for a door nothing can reach.
      publicKeyPin: () => this.doorPin(),
      issueCertificate: (clientKey) => this.certificateFor(clientKey),
      now: () => this.now()
    });
    this.invites.onJoined((device) => this.joined(device));
    this.verifier = new PocketRequestVerifier({
      identity: () => this.identityNow(),
      phones: () => this.fields().phones,
      ...(deps.now !== undefined ? { now: deps.now } : {})
    });
    // PHASE 377 (build/p377/SPEC.md D9): the reads, answered for the device
    // that asked. A phone's go through the one `createPocketRoutes(facts)`
    // this host has always made; a held device's over its scope's facts; an
    // id no longer stored answers nothing.
    const routes = createDeviceRoutes({
      facts: deps.facts,
      // PHASE 381 (D17): a phone that asks for the joins reads them; nothing else does.
      ...(deps.phone !== undefined ? { phoneShared: deps.phone } : {}),
      device: (phoneId) => this.deviceOf(phoneId),
      served: (phoneId) => this.deviceRoutes(phoneId)
    });
    // PHASE 379 (D14, D32): a list's revision is composed through the very reads
    // a device's own `/v1/sessions` is answered through.
    this.reads = routes;
    // THE ONE WRITE PATH (Phase 317, SPEC §5.3.4). Its last check asks the
    // same three things refusal 7 asks, with nothing awaited before the act.
    const write = createPocketWriteHandler({
      shuttingDown: () => pocketShutdownStarted(),
      stillPaired: (phoneId) => this.stillPaired(phoneId),
      // PHASE 377 (D11): the writes THIS device reaches, what it sees and
      // what its level serves. A phone's are the host's writes, as before.
      device: (phoneId) => this.writeDevice(phoneId),
      ...(deps.now !== undefined ? { now: deps.now } : {}),
      // PHASE 333.12 (D8): the last check asks this too, because the door
      // process's copy of the served set can lag main's.
      routeServed: (id) => this.routeServed(id),
      // PHASE 378 (D40): a write that landed, told after the act, so his
      // session's header names the Mac that wrote and when.
      wrote: (session, phoneId) => this.wrote(session, phoneId)
    });
    const pocket = createPocketHandler({
      shuttingDown: () => pocketShutdownStarted(),
      // PHASE 333.12 (D8): a route a person has not allowed is refused
      // `route` before anything of the request is read, and again before a
      // read's answer leaves.
      routeServed: (id) => this.routeServed(id),
      // PHASE 377 (D8): served to THIS device, asked once the signature holds
      // and again in refusal 7. A phone's answer is routeServed's.
      deviceServes: (phoneId, id) => this.deviceServes(phoneId, id),
      // PHASE 378 (D12): `/pair` is alive while the phone's window, an open
      // invite or a join's re-serve is.
      pairingWindowOpen: () => this.certlessOpen(),
      // RESEARCH 136 (Phase 316.5): a `pending` answer says whether this Mac
      // can send an alert, so the phone asks iOS for alerts only when it can.
      // Asked here because only the host holds the alerts' port; the pairing
      // owner answers the state alone.
      // PHASE 378 (D10): THE PHONE'S WINDOW IS ASKED FIRST, and its answer
      // stands; only a presentation it refused is handed to the invites, so a
      // phone pairs and is answered byte for byte as before. Synchronous all
      // the way to the join's store write, so main's one thread decides who
      // presented first.
      present: (presentation) => {
        const answer = this.pairing.present(presentation);
        if (answer.state === 'refused') return this.presentToInvites(presentation);
        return answer.state === 'pending' && this.alertsCanSend() ? { state: 'pending', alerts: true } : answer;
      },
      // PHASE 379 (D11): the one verifier, which the peer handler asks too.
      verify: (input) => this.verifyRequest(input),
      // Asked again after the answer is composed and before it is sent (the
      // Phase 316.1 fix round): `removePhone` writes the store BEFORE its first
      // await, so a phone removed while its request was in flight is refused
      // `unpaired` here rather than answered. A store that cannot be read
      // answers no, which refuses.
      stillPaired: (phoneId) => this.stillPaired(phoneId),
      write,
      answer: async (route: PocketRoute, query, closing, phoneId) => {
        // The closed table, answered. There is no default arm: a route id this
        // switch does not name cannot exist, because `POCKET_ROUTES` is the
        // only producer of the type. PHASE 377 (D9): every read is handed the
        // id the signature was verified for, LAST, so it is answered over that
        // device's own scope; this arrow names nothing but its parameters and
        // `routes` (`gate:onlyadd` R5 drives it cut out of this file).
        switch (route.id) {
          case 'blocked':
            // PHASE 381 (D17): the query is handed too, the id still last; a
            // query that is not exactly the word reads the plain list.
            return routes.blocked(query, phoneId);
          case 'session': {
            const id = query.get('id');
            return id === null ? null : await routes.session(id, phoneId);
          }
          case 'turns': {
            const id = query.get('id');
            return id === null
              ? null
              : await routes.turns(
                  id,
                  {
                    limit: query.get('limit'),
                    from: query.get('from'),
                    to: query.get('to')
                  },
                  phoneId
                );
          }
          case 'sessions':
            // Phase 316.7: the whole query goes to the route, which reads its
            // five closed parameters and refuses anything else with null.
            return routes.sessions(query, phoneId);
          case 'screen':
            // Phase 337: the whole query goes to the route, which reads `id`
            // and `since` and refuses anything else with null, and `closing`
            // with it, so a held poll ends the moment the quit starts or this
            // door stops (build/p337/SPEC.md D3).
            return routes.screen(query, closing, phoneId);
          case 'scrollback':
            // Phase 337.1: the whole query goes to the route, which reads its
            // six names and refuses anything else with null, and `closing`
            // with it, so a page waiting its turn or its read answers at once
            // when the quit starts or this door stops (build/p3371/SPEC.md
            // D14, §Attack B3).
            return routes.scrollback(query, closing, phoneId);
          case 'pair':
            // Answered in `./server.ts`, because presenting reads nothing of
            // main's state and must not reach this composer at all.
            return null;
          case 'end':
          case 'choose':
          case 'say':
          case 'keys':
          case 'start':
          case 'remove':
          case 'paste':
            // The writes (Phase 317's end, Phase 318's choose and say, Phase
            // 337's keys, Phase 346's start, Phase 348's remove and paste) go
            // to the one write path in `./server.ts` and never reach this
            // composer of reads.
            return null;
        }
      }
    });
    // PHASE 379 (build/p379/SPEC.md D11, D12): the four peer routes, answered
    // over the peer port the composer handed, only for a device whose STORED
    // scope names them, through the same verifier and refusal 7's same asks.
    const peer = createPeerHandler({
      shuttingDown: () => pocketShutdownStarted(),
      peerServed: (id) => this.peerServed(id),
      verify: (input) => this.verifyRequest(input),
      device: (phoneId) => this.deviceOf(phoneId),
      stillPaired: (phoneId) => this.stillPaired(phoneId),
      peer: deps.peer ?? ABSENT_PEER,
      // PHASE 382 (D6): the files port, or none: every files route then 404.
      ...(deps.files === undefined ? {} : { files: deps.files })
    });
    // THE ONE DISPATCH (D11): a peer route to the peer handler, every other
    // request to the shipping handler as it arrived. Nothing else is decided.
    this.handler = (request, door) => (isDoorPeerRequest(request) ? peer(request, door) : pocket(request, door));
    // THE DOOR PROCESS DIED UNASKED. The same path as the child exiting: the
    // child is stopped first, then the whole door starts again.
    onPocketDoorExit(() => {
      if (this.run === null) return;
      pocketLog.warn('the door process stopped unexpectedly');
      this.unexpectedlyDown();
    });
    // PHASE 378 (D13): a wake sweeps the invites and arms the door's timer
    // again before the published door's own check.
    deps.onResume?.(() => {
      this.sweepInvites();
      this.syncWindow();
      this.wakeCheck();
    });
  }

  private now(): number {
    return this.deps.now?.() ?? Date.now();
  }

  /**
   * The listening door's public-key pin, base64url, or null unless the door is
   * published. The phone's code and (Phase 378) a link both carry it.
   */
  private doorPin(): string | null {
    const door = pocketDoorStatus();
    return door.listening && this.published() ? spkiPinOf(door.publicKeyFingerprint) : null;
  }

  /**
   * The certificate the door's own key signs over a client key, base64url
   * DER, or null while the door is not listening (main holds the material only
   * then). The phone's Allow and (Phase 378) a join's `fulfil()` both ask it.
   */
  private certificateFor(clientKey: string): string | null {
    const material = pocketTlsMaterial();
    if (material === null || !pocketDoorStatus().listening) return null;
    try {
      return issueClientCertificate(material.key, clientKey, this.now()).toString('base64url');
    } catch {
      return null;
    }
  }

  /**
   * Is this phone still one the person allowed? Asked again after an answer is
   * composed and before it leaves (refusal 7), and by the write path last,
   * before its act. The store is written BEFORE any await in `removePhone`, so
   * a phone removed while its request was in flight reads no here. A store
   * that cannot be read answers no, which refuses.
   */
  private stillPaired(phoneId: string): boolean {
    return this.readStore()?.phones.some((p) => p.id === phoneId) === true;
  }

  /**
   * THE ONE VERIFIER, ASKED BY BOTH HANDLERS (Phase 379, D11): the phone's
   * table and the peer table are signed alike, so one clock and one nonce
   * memory hold for both, and a nonce spent through either is spent. Answers
   * the id the signature held for, or the refusal's word.
   */
  private verifyRequest(input: Parameters<PocketHandlerDeps['verify']>[0]): ReturnType<PocketHandlerDeps['verify']> {
    const verdict = this.verifier.verify({
      method: input.method,
      target: input.target,
      body: input.body,
      channel: input.channel,
      headers: input.headers
    });
    return verdict.ok ? { ok: true, phoneId: verdict.phone.id } : { ok: false, reason: verdict.reason };
  }

  // -------------------------------------------------------------------------
  // The store
  // -------------------------------------------------------------------------

  /**
   * The store, read fresh whenever it is not held.
   *
   * It is NOT cached across a failed seal read. `sealKnown` false means the app
   * is not ready or the keystore is unavailable, so the answer is not known YET
   * and remembering the safe answer would drop a real agreement for the whole
   * run. `../config/confirm-record.ts` states the rule and this follows it.
   */
  private readStore(): PocketStore | null {
    if (this.store !== null) return this.store;
    const read = readPocketStore();
    if (!read.sealKnown) return null;
    if (read.store !== null) {
      this.store = read.store;
      this.droppedPhones = read.droppedPhones;
      this.identity = openIdentity(read.store.identity);
      for (const phone of read.store.phones) {
        if (!this.addedAt.has(phone.id)) this.addedAt.set(phone.id, 0);
      }
    }
    return this.store;
  }

  /**
   * Write the store and hold it, or answer false and hold what was. A store
   * that holds a device again owes no forget (Phase 378's fix round, D17): a
   * phone allowed, or a Mac joined, after a Remove deferred one cancels it, so
   * the next Remove of the last device decides afresh.
   */
  private writeStore(next: PocketStore): boolean {
    const held = next.forgetWhenEmpty === true && next.phones.length > 0 ? storeWithoutForgetOwed(next) : next;
    if (!writePocketStore(held)) return false;
    this.store = held;
    return true;
  }

  /**
   * The identity, minted on first use and sealed at once.
   *
   * Minting it starts nothing: no socket opens, nothing is sent and nothing
   * outside this Mac can be reached by it. The door still refuses to start
   * until a person has confirmed it.
   */
  private identityNow(): PocketIdentity {
    const store = this.readStore();
    if (store !== null && this.identity !== null) return this.identity;
    const minted = newIdentity();
    const next: PocketStore = {
      identity: minted.sealed,
      phones: store?.phones ?? [],
      publicPort: store?.publicPort ?? 0,
      tailnetFacts: store?.tailnetFacts ?? null,
      bindAtLaunch: store?.bindAtLaunch ?? false,
      enabled: store?.enabled ?? false,
      pushAlerts: store?.pushAlerts ?? false,
      deadPushTokens: store?.deadPushTokens ?? [],
      nameConfirmed: store?.nameConfirmed ?? null,
      allowedRoutes: store?.allowedRoutes ?? null
    };
    if (!writePocketStore(next)) {
      throw gmuxError(
        'INVALID_INPUT',
        'Tortie could not save the key this door answers with, so it set ' +
          'nothing up. Nothing was changed.'
      );
    }
    this.store = next;
    this.identity = minted.identity;
    return minted.identity;
  }

  private savePhones(phones: readonly PocketPhoneFields[]): boolean {
    const store = this.readStore();
    if (store === null) return false;
    if (!this.writeStore({ ...store, phones: [...phones] })) return false;
    const now = this.now();
    for (const phone of phones) {
      if (!this.addedAt.has(phone.id)) this.addedAt.set(phone.id, now);
    }
    // The door process admits the new phone's handshake from this line.
    this.postPins();
    return true;
  }

  /**
   * The paired phones' client-key pins, as the door process checks them; since
   * Phase 382's third round each says `files` when its device holds the five
   * files routes (`./pairing.ts`'s `doorPinsOf`, the one rule).
   */
  private pins(): DoorPin[] {
    return doorPinsOf(this.fields().phones);
  }

  /**
   * Hand the door process the pins as they stand now. A phone no longer in
   * them has every open socket cut by the door process at once, before any
   * queued close runs.
   */
  private postPins(): void {
    if (!pocketDoorStatus().listening) return;
    updatePocketDoor({ pins: this.pins() });
    // PHASE 379 (D11): a device in or out can move the peer set too.
    this.postPeer();
  }

  /**
   * THE SERVED SET (Phase 333.12, D6, D8, D21): this build's routes that a
   * person allowed, in the table's order. It reads the store's allowed set
   * through {@link fields} and this build's table, and NO RECORD: it is asked
   * on every request, the door runs only on a record the gate read
   * `confirmed`, and the allowed set only grows after its record is written.
   *
   * ONE CROSS-VERSION CORNER, stated (the fix round, lens 1): a 0.111.x Mac
   * whose Allow records its own eleven and writes no store leaves this build's
   * wider set on disk, so back here this names a route that record does not
   * cover. The gate reads `changed` over it, `mayOpen` opens no door and no
   * request reaches this answer, and the Allow that reopens the door names the
   * route (`p33312-allowed-routes.test.ts` C11b).
   */
  private servedRoutes(): readonly PocketRouteId[] {
    return servedRoutesOf(this.fields().routes, pocketRouteIds());
  }

  /** Is this route one a person allowed? Main's one answer, asked three times (D8). */
  private routeServed(id: PocketRouteId): boolean {
    return this.servedRoutes().includes(id);
  }

  // -------------------------------------------------------------------------
  // A device's own limits (Phase 377, build/p377/SPEC.md D8, D9, D11)
  // -------------------------------------------------------------------------

  /**
   * The stored row this verified id names, read fresh, or null when it was
   * removed, is unknown, or the store cannot be read. A row with no scope is a
   * phone. NOTHING THE DEVICE SENT IS READ HERE: the scope is the Mac's own.
   */
  private deviceOf(phoneId: string): PocketPhoneFields | null {
    return this.readStore()?.phones.find((p) => p.id === phoneId) ?? null;
  }

  /**
   * The routes this device is served now: the door's served set for a phone,
   * that set narrowed by its level's one declared list for a held device
   * (`servedForDevice`), and none for an id no longer stored. Never wider than
   * {@link servedRoutes}.
   */
  private deviceRoutes(phoneId: string): readonly PocketRouteId[] {
    const row = this.deviceOf(phoneId);
    if (row === null) return [];
    return servedForDevice(this.servedRoutes(), row.scope);
  }

  /** Is this route served to THIS device? Asked after the signature, in refusal 7, and by the write path (D8). */
  private deviceServes(phoneId: string, id: PocketRouteId): boolean {
    return this.deviceRoutes(phoneId).includes(id);
  }

  /**
   * The writes one verified device reaches (D11). An id no longer stored
   * reaches none, so its write is refused `route` before anything is read. A
   * phone reaches the host's writes, every session seen and every route its
   * door serves. A held device reaches the host's writes through
   * `scopedPocketWrites`, which hands a session it does not see to the phone's
   * own verbs as the id nobody has; what it sees is read fresh, from the core's
   * list, at each ask (D10, D15).
   */
  private writeDevice(phoneId: string): PocketWriteDevice {
    const row = this.deviceOf(phoneId);
    if (row === null) return NO_WRITE_DEVICE;
    const scope = row.scope;
    // PHASE 381 (D17): a PHONE's writes relay a joined session's; a held device keeps the door's own.
    if (scope === undefined) return phoneWriteDevice(this.deps.phone?.writes ?? this.deps.writes);
    const sees = (sessionId: string): boolean =>
      this.deps.facts.sessions().some((s) => s.id === sessionId && sessionInScope(s, scope));
    return {
      writes: this.deps.writes === undefined ? undefined : scopedPocketWrites(this.deps.writes, sees),
      sees,
      serves: (id) => this.deviceServes(phoneId, id)
    };
  }

  /**
   * Whether a person allowed the phone to start sessions (Phase 346,
   * build/p346/SPEC.md §4.11, D2, D9): what the Sessions answer's `start` key
   * asks, to say `waiting` or carry the offer. NEVER A WRITE'S CHECK: the
   * write path asks {@link routeServed} itself, at its own last check and in
   * the `still` it hands the act.
   */
  startAllowed(): boolean {
    return this.routeServed('start');
  }

  /**
   * Whether a person allowed the phone to remove ended sessions (Phase 348,
   * build/p348/SPEC.md §4.2 step 5, D49): what `/v1/session`'s `removeConfirm`
   * asks before it offers Remove. NEVER A WRITE'S CHECK: the write path asks
   * {@link routeServed} itself, at its own last check.
   */
  removeAllowed(): boolean {
    return this.routeServed('remove');
  }

  /**
   * Whether a person allowed the phone to paste (Phase 348, D30): what the
   * screen answer asks before its `paste` flag may leave. NEVER A WRITE'S
   * CHECK: the write path asks {@link routeServed} itself, at its own last
   * check and in the `still` it hands the paste.
   */
  pasteAllowed(): boolean {
    return this.routeServed('paste');
  }

  /**
   * Whether a person allowed the phone to rename sessions (Phase 349,
   * build/p349/SPEC.md §4.2 step 6, D13): what a row's `rename` and the
   * Sessions answer's `renames` ask before either is offered. NEVER A WRITE'S
   * CHECK: the write path asks {@link routeServed} itself, at its own last
   * check.
   */
  renameAllowed(): boolean {
    return this.routeServed('rename');
  }

  /**
   * Hand the door process the served set as it stands now (D7, D22). No socket
   * is cut when it moves: every request is asked. Nothing while the door is not
   * listening; the start carries it.
   */
  private postRoutes(): void {
    if (!pocketDoorStatus().listening) return;
    updatePocketDoor({ routes: this.servedRoutes() });
  }

  // -------------------------------------------------------------------------
  // The peer routes (Phase 379, build/p379/SPEC.md D11, D12)
  // -------------------------------------------------------------------------

  /**
   * THE PEER SET (D11): all four peer routes while a held device or an open
   * invite names all four in its stored routes, and none otherwise, and none
   * at all when the composer handed no peer port. Read through the fields, so
   * an invite past its end is swept first. What ONE device may reach is
   * narrower, its own scope's peer routes, which the peer handler asks after
   * the signature; this is what the door process may forward at all.
   */
  private peerRoutes(): readonly PocketPeerRouteId[] {
    // PHASE 382 (build/p382/SPEC.md D5): the ONE composer, over the fields and
    // which ports were composed: the four for an Orchestrator share, the five
    // files routes for a Sessions share made with the box, none otherwise.
    return postedPeerRoutesOf(this.fields(), { peer: this.deps.peer !== undefined, files: this.deps.files !== undefined });
  }

  /** Is this peer route one the door serves now (D11)? Main's own answer, which the peer handler asks first. */
  private peerServed(id: PocketPeerRouteId): boolean {
    return this.peerRoutes().includes(id);
  }

  /** The peer set a start message carries, remembered as the last one posted (D11). */
  private peerAtStart(): readonly PocketPeerRouteId[] {
    const set = this.peerRoutes();
    this.peerPosted = set.join(',');
    return set;
  }

  /**
   * Hand the door process the peer set ONLY WHEN IT MOVED since the last one
   * posted or started with (D11), so a door with no Orchestrator share is
   * posted nothing it was not posted before. Nothing while it is not
   * listening; the start carries it.
   */
  private postPeer(): void {
    if (!pocketDoorStatus().listening) return;
    const set = this.peerRoutes();
    const key = set.join(',');
    if (key === this.peerPosted) return;
    this.peerPosted = key;
    updatePocketDoor({ peer: set });
  }

  /**
   * THE PROPOSAL (Phase 333.12, D5): what the next door Allow agrees to. With
   * no record, this build's whole table, so a first Allow allows every route;
   * otherwise the allowed set with this build's routes added. With nothing
   * waiting it is `fields` byte for byte. The sheet draws its lines, and
   * {@link confirmDoor} records it; the pairing Allow never does.
   */
  private proposal(fields: PocketExecutionFields, state: PocketConfirmState): PocketExecutionFields {
    return { ...fields, routes: proposedRoutes(fields.routes, pocketRouteIds(), state !== 'never') };
  }

  /**
   * The facts the hash is computed from: this run's read when there is one,
   * and otherwise the stored facts (SPEC §4.4).
   */
  private facts(): PocketTailnetFacts | null {
    if (this.read !== null) {
      return {
        funnelProgram: this.read.funnelProgram,
        tailnet: this.read.tailnet,
        publicName: this.read.publicName
      };
    }
    return this.readStore()?.tailnetFacts ?? null;
  }

  /**
   * The door's execution bearing fields, as they are right now.
   *
   * ITS ROUTES ARE THE ALLOWED SET, ALWAYS (Phase 333.12, D4): the store's
   * `allowedRoutes`, or the eleven every 0.111.x Mac answered, and never this
   * build's table, record or no record. The table enters only the proposal,
   * the served set and the waiting set.
   *
   * EVERY READ SWEEPS THE INVITES FIRST (Phase 378, D13): an invite past its
   * end leaves the store and the hash, by its own subtraction, before anything
   * is decided over the fields, so no gate, verifier or answer ever reads a
   * link that has expired.
   */
  fields(): PocketExecutionFields {
    this.sweepInvites();
    return this.currentFields();
  }

  /**
   * The fields as the store holds them NOW, with no sweep (Phase 378): what
   * the invites read, because the sweep is theirs and must not sweep itself.
   * Everything else asks {@link fields}.
   */
  private currentFields(): PocketExecutionFields {
    const store = this.readStore();
    const facts = this.facts();
    return {
      funnelProgram: facts?.funnelProgram ?? EMPTY_POCKET_FIELDS.funnelProgram,
      tailnet: facts?.tailnet ?? EMPTY_POCKET_FIELDS.tailnet,
      publicName: facts?.publicName ?? EMPTY_POCKET_FIELDS.publicName,
      publicPort: store?.publicPort ?? EMPTY_POCKET_FIELDS.publicPort,
      bindAtLaunch: store?.bindAtLaunch ?? false,
      routes: allowedRoutesFor(store?.allowedRoutes ?? null),
      phones: store?.phones ?? EMPTY_POCKET_FIELDS.phones,
      pushAlerts: store?.pushAlerts ?? EMPTY_POCKET_FIELDS.pushAlerts,
      // PHASE 378 (D4): every invite the store holds, its hashed facts alone,
      // copied field by field, so no secret ever rides in the fields.
      invites: (store?.invites ?? []).map(inviteFieldsOf)
    };
  }

  /**
   * Sweep the dead invites, once at a time (Phase 378, D13): each leaves by
   * its own subtraction (`./invites.ts`). True when one left. A sweep's own
   * reads of the fields never start another.
   */
  private sweepInvites(): boolean {
    if (this.sweeping) return false;
    this.sweeping = true;
    let swept = false;
    try {
      swept = this.invites.sweep();
    } finally {
      this.sweeping = false;
    }
    // PHASE 378'S FIX ROUND (D17): an invite's end that leaves nothing pays
    // the forget a Remove deferred. The close waits its turn on the door's
    // queue and the window hears the change once this read has returned, so a
    // read that swept never runs a press inside itself.
    if (swept && this.forgetIfEmptied()) {
      void this.closeUnlessConfirmed();
      queueMicrotask(() => this.changed());
    }
    return swept;
  }

  /**
   * THE FORGET A REMOVE DEFERRED (Phase 378's fix round, lens 1; D17).
   * Removing the last phone or Mac forgets the door, as before this phase,
   * but an open invite defers that until it goes, and the store says one is
   * owed (`forgetWhenEmpty`, written by that Remove in the same write as the
   * row it took, taken out by any write that holds a device again). Once a
   * Cancel or an invite's end leaves no phone, no Mac and no invite, the door
   * is forgotten here, so removing everything and cancelling everything ends
   * the same way in either order: the door stops until his Allow. A door no
   * Remove emptied (Share then Cancel on a door with no device) owes nothing
   * and keeps the record Cancel put back (D8). True when it forgot.
   */
  private forgetIfEmptied(): boolean {
    const store = this.readStore();
    if (store === null || store.forgetWhenEmpty !== true) return false;
    if (store.phones.length > 0 || (store.invites ?? []).length > 0) return false;
    forgetPocketDoor();
    this.writeStore(storeWithoutForgetOwed(store));
    pocketLog.info('the door was forgotten: its last device was removed and its last link has ended');
    return true;
  }

  // -------------------------------------------------------------------------
  // What the sheet draws
  // -------------------------------------------------------------------------

  /**
   * MAY THESE LINES BE AGREED TO NOW? (The Phase 330 fix round.) Only over a
   * public name Tailscale gave and a public port Tortie chose, and never while
   * the last Tailscale read or port choice failed: those lines name no
   * address, or an address Tailscale just said it cannot publish, and a person
   * is never asked to agree to them. ONE PREDICATE: `status().confirmable` is
   * this, the sheet draws the lines and Allow only on it, and
   * {@link confirmDoor} records nothing without it.
   */
  private confirmable(fields: PocketExecutionFields): boolean {
    return (
      fields.publicName.length > 0 &&
      FUNNEL_PORTS.includes(fields.publicPort) &&
      this.readRefusal === null
    );
  }

  /** Why {@link confirmable} said no, as the one sentence the sheet draws. */
  private unconfirmableSentence(fields: PocketExecutionFields): string {
    return this.readRefusal !== null
      ? pocketFunnelSentence(this.readRefusal, fields.publicPort)
      : NOTHING_TO_ALLOW;
  }

  /** True while a counted start's child is alive. */
  private published(): boolean {
    return this.run !== null && this.run.alive && this.funnelState === 'publishing';
  }

  status(): PocketStatus {
    // THE STAT, ONCE PER STATUS (Phase 333.1, D3): at most eight stat and
    // access calls and no process, handed to step 1 and to the setup presses.
    // The program is reached only through `funnelProgramOf`: never a read.
    const resolution = this.funnel.resolve();
    const fields = this.fields();
    const gate = pocketConfirmStatus(fields);
    // THE LINES ARE THE PROPOSAL'S (Phase 333.12, D5): the allowed set with
    // every waiting route in it. With nothing waiting, `fields` byte for byte.
    // ONE proposal for the lines, the hash and the routes the honesty sentence
    // beside Allow is composed over (the fix round), so all three say the one
    // thing that Allow grants.
    const proposal = this.proposal(fields, gate.state);
    const offered = describePocketDoor(proposal);
    // PHASE 333.12 (D6) and its fix round, named once since Phase 333.12.1, because the face is composed over the
    // same two lists the answer carries.
    const routesOffered = servedRoutesOf(proposal.routes, pocketRouteIds());
    const routesWaiting = waitingRoutesOf(fields.routes, pocketRouteIds(), gate.state === 'confirmed' || gate.state === 'changed');
    const door = pocketDoorStatus();
    const store = this.readStore();
    const listening = door.listening && this.published();
    const tailscale = this.tailscaleNow(funnelProgramOf(resolution), store?.enabled === true);
    const ready = tailscale === 'ready';
    const state: PocketStatus['state'] =
      store?.enabled !== true
        ? 'off'
        : listening
          ? 'listening'
          : this.opening > 0 || this.funnelState === 'restarting'
            ? 'opening'
            : 'refused';
    // THE ORDER (SPEC §4.11): Tailscale's own refusal, then the gate's, then
    // the last start's. Tailscale being off is never drawn as "this door
    // changed", and lines that name nothing are never drawn as a door waiting
    // to be allowed (the fix round). A door that is OFF composes no read
    // sentence: the last read belongs to a press the person has since undone.
    const confirmable = this.confirmable(fields);
    const readSentence = state === 'off' || confirmable ? null : this.unconfirmableSentence(fields);
    const waiting = this.funnelState === 'approval' ? this.approvalUrl : null;
    const opens = approvalOpens(waiting);
    return {
      state,
      publicName: fields.publicName.length === 0 ? null : fields.publicName,
      publicPort: fields.publicPort,
      bindAtLaunch: fields.bindAtLaunch,
      certificateFingerprint: door.certificateFingerprint,
      refusal:
        state === 'listening'
          ? null
          : (readSentence ?? gate.refusal ?? this.startRefusal ?? door.sentence),
      phones: fields.phones.map((p) =>
        phoneView(p, this.addedAt.get(p.id) ?? 0, new Set(store?.deadPushTokens ?? []))
      ),
      droppedPhones: this.droppedPhones,
      funnel: {
        state: this.funnelState,
        asksApproval: this.read?.asksApproval ?? false,
        approvalOpens: opens,
        approvalText: waiting !== null && !opens ? waiting : null,
        refused: this.funnelRefused()
      },
      confirmState: gate.state,
      confirmLines: offered.lines,
      confirmHash: offered.hash,
      // THE FACE (Phase 333.12.1, D1): from the SAME proposal the lines and the hash come from.
      confirmFace: pocketConfirmFace(proposal, routesOffered, routesWaiting, gate.state),
      confirmable,
      nameCheck: this.nameCheckNow(),
      pairable: this.pairable(),
      // STEP 1 (Phase 333.1, D2, D4): drawn only. The account and the tailnet
      // are this run's read's, and only while that read answered.
      tailscale,
      account: ready ? (this.read?.account ?? null) : null,
      tailnet: ready ? (this.read?.tailnet ?? null) : null,
      rechecks: this.rechecks(),
      setupActions: this.setupActionsNow(resolution),
      nameProgress: this.nameProgressNow(),
      routes: POCKET_ROUTE_IDS,
      // PHASE 333.12 (D6): main answers the lists; the sheet spells none.
      routesAllowed: this.servedRoutes(),
      routesWaiting,
      // THE FIX ROUND: what the confirm block's Allow agrees to answer, so the
      // honesty sentence beside it says what it grants (lens 1's minor).
      routesOffered,
      pushAlerts: fields.pushAlerts,
      // THE PORT'S TWO READS, and nothing else of it (K3): an id that is
      // public and a sentence. Neither reads the key.
      pushKeyId: this.deps.alerts?.keyId() ?? null,
      pushSentence: this.deps.alerts?.sentence() ?? null
    };
  }

  /**
   * STEP 1's STATE (Phase 333.1, D2), from the stat and THIS RUN's last read,
   * never from the stored facts: a tailnet an earlier run wrote is no proof
   * Tailscale runs now. With the switch off, the stat alone, because the last
   * read belongs to a press the person has since undone. `on` is handed in by
   * `status()` from the store it already read. Called once, by `status()`.
   */
  private tailscaleNow(program: FunnelProgram, on: boolean): PocketTailscaleState {
    const statMissing = !program.ok && program.reason === 'no-tailscale';
    if (!on) return statMissing ? 'missing' : 'installed';
    if (statMissing || this.readRefusal === 'no-tailscale') return 'missing';
    if (this.readRefusal === 'not-running') return 'stopped';
    if (this.readRefusal === 'signed-out') return 'signed-out';
    if (this.read !== null && this.readRefusal === null) return 'ready';
    return 'installed';
  }

  /**
   * The refusal's WORD the sheet draws (Phase 333.1, D5): the read's, else the
   * start's; null while the switch is off and while the door listens.
   */
  private funnelRefused(): PocketFunnelRefusal | null {
    if (this.readStore()?.enabled !== true) return null;
    if (pocketDoorStatus().listening && this.published()) return null;
    return this.readRefusal ?? this.startRefusalWord;
  }

  /** Would a return to the window re-check this refusal? (Phase 333.1, D7.) `held`: the openings the caller's own job holds. */
  private rechecks(held: 0 | 1 = 0): boolean {
    if (this.readStore()?.enabled !== true || this.switchedOffThisRun) return false; // (a) the switch, as the person last left it
    if (this.published()) return false; // (b)
    if (this.opening !== held) return false; // (c)
    if (this.funnelState !== 'idle') return false; // (d)
    if (this.restartCancel !== null) return false; // (e)
    if (pocketShutdownStarted() || funnelShutdownStarted()) return false; // (f)
    if (this.returnForked) return false; // (i)
    const refusal =
      this.readRefusal !== null
        ? RETURN_READ_WORDS.has(this.readRefusal)
        : this.startRefusalWord === 'not-approved'; // (g)
    if (!refusal) return false;
    return pocketConfirmStatus(this.fields()).state === 'confirmed' || this.pressedOnThisRun; // (h)
  }

  /**
   * MAY A RETURN RUN THIS PROGRAM? (Phase 333.1, D7b.) Only one the stat finds,
   * and on CONFIRMED fields only the program the person allowed: a Tailscale
   * that appeared at another pinned path is run by a press, never by a focus.
   * Not part of {@link rechecks}, so a first setup's wish for the code is kept
   * while the person is still installing.
   */
  private returnMayRun(program: FunnelProgram): boolean {
    return (
      program.ok &&
      (pocketConfirmStatus(this.fields()).state !== 'confirmed' || program.path === this.fields().funnelProgram)
    );
  }

  /**
   * THE SETUP PRESSES MAIN WOULD ACT ON NOW (Phase 333.1, D11), in
   * {@link POCKET_SETUP_ACTIONS} order: Get Tailscale while step 1 says it is
   * missing; Open Tailscale while it says stopped or signed out, or a start
   * refused `shields-up`, and ONLY when this run resolved the program to the
   * app's own copy at its pinned place, never under a development override, so
   * no probe can open his real Tailscale; Copy link while main holds an admin
   * link, and not once the quit has begun. Step 1's state is read from the
   * same stat and read as {@link tailscaleNow} reads them, and the two are held
   * to agree by `p3331-setup.test.ts`.
   */
  private setupActionsNow(resolution: FunnelResolution): PocketSetupAction[] {
    const program = funnelProgramOf(resolution);
    const word = this.readStore()?.enabled === true ? this.readRefusal : null;
    const missing = (!program.ok && program.reason === 'no-tailscale') || word === 'no-tailscale';
    const waitsOnTheApp =
      (!missing && (word === 'not-running' || word === 'signed-out')) || this.funnelRefused() === 'shields-up';
    const theApp =
      !resolution.overrideSet &&
      resolution.resolution.source === 'pinned' &&
      resolution.resolution.path === TAILSCALE_APP_PROGRAM;
    const quitting = pocketShutdownStarted() || funnelShutdownStarted();
    const listed: PocketSetupAction[] = [];
    if (missing) listed.push('get-tailscale');
    if (waitsOnTheApp && theApp) listed.push('open-tailscale');
    if (this.adminLink !== null && !quitting) listed.push('copy-admin-link');
    return listed;
  }

  // -------------------------------------------------------------------------
  // The switch's one queue (Phase 316.1, his ruling of 2026-09-23)
  // -------------------------------------------------------------------------

  /**
   * Run one door job after every door job before it has settled.
   *
   * THIS IS THE ONLY WAY THE DOOR OR ITS FUNNEL CHILD IS STARTED OR STOPPED.
   * {@link openNow}, {@link recoverNow} and {@link closeNow} are reached from
   * inside a job and nowhere else. A job that rejects rejects its own caller
   * and never the queue.
   */
  private serially<T>(job: () => Promise<T>): Promise<T> {
    const run = this.doorJobs.then(job);
    this.doorJobs = run.then(
      () => undefined,
      () => undefined
    );
    return run;
  }

  /**
   * Resolves once the queue is empty, including any job a job queued. A TEST
   * HELPER: no IPC answer waits on it, because a start may wait on Tailscale's
   * approval for minutes.
   */
  async idle(): Promise<void> {
    let tail: Promise<void> | null = null;
    while (tail !== this.doorJobs) {
      tail = this.doorJobs;
      await tail;
    }
  }

  /**
   * A press of the switch arrived: it is now the LAST press, and every start
   * of an earlier one is superseded. Synchronous, and called before the
   * press's first await.
   */
  private pressed(): SwitchPress {
    this.lastPress.supersede();
    this.lastPress = pressNumbered(this.lastPress.press.n + 1);
    return this.lastPress.press;
  }

  /** Has a press arrived since `press`? Then `press` no longer decides. */
  private superseded(press: SwitchPress): boolean {
    return press.n !== this.lastPress.press.n;
  }

  /**
   * Open the door, or remember the sentence that says why not. It opens for
   * the LAST press as it stands now, and waits its turn in the queue. A start
   * asked for while another is queued or running is not queued at all
   * ({@link queueStart}), unless a {@link stop} was queued after that one (the
   * fix round, D16), and the launch's start, which calls this itself, is held
   * by {@link openNow}'s first statement when a door is already up (Phase
   * 333.12.2, D1, D2, D6).
   */
  async start(): Promise<void> {
    const press = this.lastPress.press;
    this.opening += 1;
    this.starts += 1;
    this.startAfterStop = true;
    try {
      await this.serially(async () => {
        const outcome = await this.openNow(press);
        if (outcome !== 'published' && outcome !== 'held' && this.funnelState !== 'restarting') this.funnelState = 'idle';
      });
    } finally {
      this.starts -= 1;
      this.opening -= 1;
      // THE CONFIRM THIS START NEVER READ (the fix round, D17): it arrived
      // after this start's last read of the gate, so this start did not open
      // for it, and it is queued now, under confirmDoor's own condition.
      if (this.startOwed) {
        this.startOwed = false;
        if (this.readStore()?.enabled === true && (!this.published() || this.stops > 0)) this.queueStart();
      }
      this.changed();
    }
  }

  /** The same start, queued and not awaited: the IPC answer never waits on it. */
  private queueStart(): void {
    // ONE START IN FLIGHT (Phase 333.12.2, D1): the start already queued or
    // running opens whatever the person has just allowed, because it asks the
    // gate after its read and again at its end. A second start behind it read
    // the door's own Funnel child as a port somebody else holds and left the
    // door answering behind a refused face. UNLESS A STOP WAS QUEUED AFTER IT
    // (the fix round, D16): that stop closes whatever the start opens, so a
    // confirm made after the stop is a start of its own, queued behind it.
    // And a confirm the start in flight never reads is OWED (D17): it is
    // queued when that start ends.
    if (this.starts > 0 && this.startAfterStop) {
      this.startOwed = true;
      return;
    }
    void this.start();
  }

  /**
   * THE RETURN (Phase 333.1, D9): the Settings window came back to the front.
   * It answers the status at once, always. It queues ONE job only when
   * {@link rechecks} and {@link returnMayRun} hold, under the last press and
   * COUNTING NO PRESS, holding `opening` from before its first await as a start
   * does, so a second return while it is queued or running is dropped rather
   * than queued (`rechecks` asks `opening`). Inside the job, what ran or queued
   * while it waited decides again: a restart that published, a confirm's start
   * queued behind it, an off press. Then confirmed fields start exactly as
   * launch does, the gate first; unconfirmed fields pressed on in this run are
   * read and their lines drawn. Nothing else: no timer, no poll.
   */
  recheck(): PocketStatus {
    if (!this.rechecks()) return this.status();
    if (!this.returnMayRun(funnelProgramOf(this.funnel.resolve()))) return this.status();
    const press = this.lastPress.press; // never this.pressed(): a return is not a press
    this.opening += 1;
    void this.serially(async () => {
      try {
        if (this.superseded(press)) return;
        // r2 §Attack F19, F20: what ran or queued while this return waited decides again.
        if (!this.rechecks(1)) return;
        if (!this.returnMayRun(funnelProgramOf(this.funnel.resolve()))) return;
        if (pocketConfirmStatus(this.fields()).state === 'confirmed') {
          const outcome = await this.openNow(press, 'start', { returned: true });
          if (outcome !== 'published' && outcome !== 'held' && this.funnelState !== 'restarting') this.funnelState = 'idle';
        } else if (this.pressedOnThisRun) {
          await this.readOnReturn(press);
        }
      } finally {
        this.opening -= 1;
        this.changed();
      }
    });
    this.changed();
    return this.status();
  }

  /** The funnel's state, drawn at once. */
  private setFunnel(state: PocketFunnelView['state']): void {
    this.funnelState = state;
    this.changed();
  }

  /**
   * THE ORPHAN SWEEP, then THE READ, the order every job that may spawn asks
   * them in (SPEC §4.3 steps 5 and 6): an orphan of a crashed run still holds
   * its port, and the read must not mistake it for somebody else's.
   *
   * A successful read replaces this run's facts, and the stored ones when they
   * differ (observations: writing them confirms nothing).
   */
  private async sweepAndRead(): Promise<GoodRead | null> {
    if ((await sweepFunnelOrphan(this.funnel)) === 'still-running') {
      this.orphanWouldNotEnd();
      return null;
    }
    this.setFunnel('reading');
    const read = await readTailnet(this.funnel);
    if (!read.ok) {
      this.readRefusal = read.reason;
      pocketLog.warn(`Tailscale could not be read: ${read.reason}`);
      return null;
    }
    this.readRefusal = null;
    this.read = read;
    // A READ THAT ASKS APPROVAL FORGETS THE NAME (Phase 332): the Funnel this
    // Mac publishes through is being set up again, so its name is asked again.
    if (read.asksApproval) this.forgetNameConfirmed();
    // A READ THAT SHOWS FUNNEL'S TWO CAPABILITIES DROPS THE ADMIN LINK (Phase
    // 333.1, D6): it was approved. One that still lacks them keeps it, so a
    // return before the approval still offers Copy link.
    if (!read.asksApproval) this.adminLink = null;
    const store = this.readStore();
    const stored = store?.tailnetFacts ?? null;
    if (
      store !== null &&
      (stored === null ||
        stored.funnelProgram !== read.funnelProgram ||
        stored.tailnet !== read.tailnet ||
        stored.publicName !== read.publicName)
    ) {
      this.writeStore({
        ...store,
        tailnetFacts: {
          funnelProgram: read.funnelProgram,
          tailnet: read.tailnet,
          publicName: read.publicName
        }
      });
    }
    return read;
  }

  /**
   * A Funnel child a crashed run left publishing was proved ours by `ps` and
   * would not end: its record is kept, and the start refuses `port-taken`.
   */
  private orphanWouldNotEnd(): void {
    this.startRefusal = pocketFunnelSentence('port-taken', this.fields().publicPort);
    this.startRefusalWord = 'port-taken';
  }

  /**
   * The start itself, run only inside a door job (SPEC §4.3).
   *
   * A DOOR THAT ALREADY HAS ITS CHILD IS ASKED ABOUT BEFORE ANYTHING (Phase
   * 333.12.2, D2): while a counted start's Funnel child is adopted, a start
   * answers `held` before the press, the gate, the sessions, the sweep or the
   * read, so a held door writes nothing whatever the press. A door process
   * with no child is then ended, as the restart waiting to would (D13), and a
   * start adopts its child only while the door process it forked still
   * listens (D14).
   *
   * THE GATE IS ASKED FIRST, before Tailscale is read at all, so a door nobody
   * confirmed never gets as far as a program. AND THE PRESS IS ASKED BESIDE
   * IT: a start whose press is no longer the last one forks and spawns
   * nothing, and the statement IMMEDIATELY before the fork and before the spawn
   * is that question (`conformance:pocket` L5).
   *
   * `options.returned` is handed by {@link recheck} alone (Phase 333.1, D9):
   * a return stops after its read while Tailscale still has not approved the
   * start that refused `not-approved`, and otherwise marks itself before the
   * fork, so a return forks and spawns at most once per press (D8b).
   */
  private async openNow(
    press: SwitchPress,
    why: 'start' | 'restart' = 'start',
    options: { returned?: boolean } = {}
  ): Promise<OpenOutcome> {
    // 0. A DOOR THAT ALREADY HAS ITS CHILD IS NOT STARTED AGAIN (Phase
    // 333.12.2, D2): its read would count that child's port as somebody
    // else's, refuse `port-taken` and turn a published door into a refused
    // face over a door process and a child that still answer. `this.run` is
    // set only by a counted start's adopt, inside this queue.
    if (this.run !== null) return 'held';
    // 0b. A DOOR PROCESS WITH NO CHILD IS ENDED BEFORE ANYTHING ELSE (Phase
    // 333.12.2, the integrator's D13): its child died unasked and the restart
    // that would end it is still waiting. A start that then refused at its
    // read (Tailscale stopped) left it listening behind a refused face, and a
    // start that forked joined it with the pins and routes it had then.
    if (pocketDoorStatus().listening) await this.unpublish();
    // 1, 2.
    if (this.superseded(press)) return 'stopped';
    if (!this.mayOpen()) return 'stopped';
    // 3, 4.
    if (this.deps.beforeOpen !== undefined) {
      try {
        // A LATER PRESS ENDS THE WAIT.
        await Promise.race([this.deps.beforeOpen(), press.superseded]);
      } catch {
        if (this.superseded(press)) return 'stopped';
        this.startRefusal = SESSIONS_NOT_READY;
        this.startRefusalWord = null;
        pocketLog.warn('the phone door did not open: the sessions were not ready');
        this.changed();
        return 'retry';
      }
      if (this.superseded(press)) return 'stopped';
      if (!this.mayOpen()) return 'stopped';
    }
    // 5, 6. A read that moved a field moves the hash, and the gate refuses.
    const read = await this.sweepAndRead();
    if (this.superseded(press)) {
      this.setFunnel('idle');
      return 'stopped';
    }
    if (read === null) {
      this.setFunnel('idle');
      return this.readRefusal !== null && !RETRIED.has(this.readRefusal) ? 'stopped' : 'retry';
    }
    // A RETURN DOES NOT START AGAIN WHAT TAILSCALE HAS NOT APPROVED (Phase
    // 333.1, D9): after a start that refused `not-approved`, a read that still
    // lacks Funnel's two capabilities means nobody has approved it yet.
    if (options.returned === true && this.startRefusalWord === 'not-approved' && read.asksApproval) {
      this.setFunnel('idle');
      return 'stopped';
    }
    if (!this.mayOpen()) {
      this.setFunnel('idle');
      return 'stopped';
    }
    const fields = this.fields();
    // NOTHING OPENS ONTO A NAME OR A PORT THAT IS NOT ONE (the fix round): a
    // door process given port 0 is refused by the wire and was reported,
    // fourteen seconds later, as a door that could not open. `confirmDoor`
    // records no agreement over such fields; this is the same rule asked again
    // by the one path that forks.
    if (!this.confirmable(fields)) {
      this.startRefusal = this.unconfirmableSentence(fields);
      this.startRefusalWord = null;
      pocketLog.warn('the phone door did not open: it has no public name or port');
      this.setFunnel('idle');
      return 'stopped';
    }
    // A CONFIRMED PORT THAT IS HELD REFUSES AND NEVER MOVES: a phone was told
    // it. Only a person's switch chooses again.
    if (portsHeld(read.serve).has(fields.publicPort)) {
      this.startRefusal = pocketFunnelSentence('port-taken', fields.publicPort);
      this.startRefusalWord = 'port-taken';
      pocketLog.warn('the phone door did not open: port-taken');
      this.setFunnel('idle');
      return 'stopped';
    }
    // A RETURN FORKS AND SPAWNS AT MOST ONCE PER PRESS (Phase 333.1, D8b):
    // marked here, after the port check, so the last-press check stays the
    // statement immediately before the fork.
    if (options.returned === true) this.returnForked = true;
    // 7, 8. The door process listens on 127.0.0.1:0.
    this.setFunnel('starting');
    if (this.superseded(press)) {
      this.setFunnel('idle');
      return 'stopped';
    }
    const door = await startPocketDoor({
      handle: this.handler,
      publicHost: { name: fields.publicName, port: fields.publicPort },
      pins: this.pins(),
      // PHASE 378 (D12, D13): what admits a socket with no certificate, the
      // phone's window, a stored invite (a relaunch keeps them) or a re-serve,
      // with its own deadline, which the door process holds itself.
      windowOpen: this.certlessOpen(),
      windowUntil: this.certlessUntil() ?? undefined,
      // PHASE 379 (D11): the peer routes it may forward, empty unless a held
      // device or an open invite is an Orchestrator's, remembered as posted.
      peer: this.peerAtStart(),
      // PHASE 333.12 (D7): the routes a person allowed, and no other.
      routes: this.servedRoutes(),
      ...(this.deps.door !== undefined ? { spawn: this.deps.door } : {})
    });
    // 9.
    if (this.superseded(press)) {
      if (door.ok) await stopPocketDoor();
      this.setFunnel('idle');
      return 'stopped';
    }
    if (!door.ok) {
      this.startRefusal = door.sentence;
      this.startRefusalWord = null;
      pocketLog.warn(`the phone door did not open: ${door.reason}`);
      this.setFunnel('idle');
      return door.reason === 'quitting' ? 'stopped' : 'retry';
    }
    // PHASE 333.12 (D22): an Allow pressed between the fork and the listen
    // posted nowhere, so the served set is handed over once more now.
    this.postRoutes();
    // PHASE 379 (D11): and the peer set, should a join or a link have moved it
    // while the door was not yet listening (posted only when it moved).
    this.postPeer();
    // 10, 11. The approval wait lives here, raced against the press. Every
    // way out but a counted start stops the child (inside `startFunnel`) and
    // the door process (the `finally` below).
    let outcome: OpenOutcome = 'retry';
    try {
      if (this.superseded(press)) {
        outcome = 'stopped';
        return outcome;
      }
      const started = await startFunnel(
        this.funnel,
        {
          program: fields.funnelProgram,
          publicName: fields.publicName,
          publicPort: fields.publicPort,
          localPort: door.localPort
        },
        press.superseded,
        {
          onApproval: (url) => {
            // A start that waited on approval asks for the name again (Phase 332).
            this.forgetNameConfirmed();
            this.approvalUrl = url;
            this.setFunnel('approval');
          },
          onApproved: () => {
            this.approvalUrl = null;
            this.setFunnel('starting');
          }
        }
      );
      // Kept before it is dropped (Phase 333.1, D6): a start that refuses
      // `not-approved` after printing Tailscale's own page hands the person
      // the link to send to their admin.
      const urlSeen = this.approvalUrl;
      this.approvalUrl = null;
      if (started.kind === 'superseded') {
        outcome = 'stopped';
        return outcome;
      }
      if (started.kind === 'refused') {
        this.startRefusal = pocketFunnelSentence(started.reason, fields.publicPort);
        this.startRefusalWord = started.reason;
        // ONLY A LINK TORTIE WOULD OPEN IS KEPT (D6, §Attack F9): one that
        // fails `approvalOpens` is kept nowhere, never drawn beside "ask your
        // admin" as an address to send.
        if (started.reason === 'not-approved' && urlSeen !== null && approvalOpens(urlSeen)) {
          this.adminLink = urlSeen;
        }
        outcome = RETRIED.has(started.reason) ? 'retry' : 'stopped';
        return outcome;
      }
      if (this.superseded(press)) {
        await started.run.stop();
        outcome = 'stopped';
        return outcome;
      }
      // 11b. THE DOOR PROCESS THIS START FORKED STILL LISTENS (Phase 333.12.2,
      // the integrator's D14). It can die while Tailscale waits on approval,
      // and the exit is heard only once a child is adopted, so the child would
      // publish to a dead port behind a refused face that says Tortie is
      // trying again, with nothing armed to. The child is ended first.
      const forked = pocketDoorStatus();
      if (!forked.listening || forked.localPort !== door.localPort) {
        await started.run.stop();
        this.startRefusal = DOOR_SENTENCES['bind-failed'];
        this.startRefusalWord = null;
        pocketLog.warn('the phone door did not open: its door process stopped while Funnel started');
        outcome = 'retry';
        return outcome;
      }
      // 12. THE COUNTED START. The restart's spacing starts again at its floor.
      this.adopt(started.run);
      this.startRefusal = null;
      this.startRefusalWord = null;
      // Published: no admin link is needed, and the next return is a new one.
      this.adminLink = null;
      this.returnForked = false;
      this.cancelRestart();
      this.restartDelay = 0;
      this.funnelState = 'publishing';
      outcome = 'published';
    } finally {
      if (outcome !== 'published') {
        this.funnelState = 'idle';
        await stopPocketDoor();
        this.changed();
      }
    }
    pocketLog.info('the phone door is published');
    // PHASE 378 (D13): the door's timer armed, so an invite a relaunch kept
    // shuts at its own end. The start message carried the window itself.
    this.armDoorTimer();
    // 13. A press that withdrew the agreement while this start was running (a
    // Remove, the alerts flipped) found nothing published to close, so the
    // door that just opened is asked again by the same rule and closes until
    // the person confirms.
    await this.closeNowUnlessConfirmed();
    // 14. THE MAC'S NAME (Phase 332): checked from here and from nowhere else,
    // only for a door that is still published after step 13.
    if (this.published()) this.beginNameCheck(why);
    this.changed();
    return this.published() ? 'published' : 'stopped';
  }

  /** Hold the published child, and hear if it exits unasked. */
  private adopt(run: FunnelRun): void {
    this.run = run;
    run.onExit((unexpected) => {
      if (!unexpected || this.run !== run) return;
      this.run = null;
      pocketLog.warn('the Funnel child stopped unexpectedly');
      this.unexpectedlyDown();
    });
  }

  /**
   * The child, or the door process, went away unasked (SPEC §4.2.7). Nothing
   * restarts during a quit or with the door switched off; otherwise the sheet
   * says Tortie is trying again, and a restart is armed at the floor, doubling.
   */
  private unexpectedlyDown(): void {
    this.stopNameCheck();
    if (funnelShutdownStarted() || pocketShutdownStarted()) return;
    if (this.readStore()?.enabled !== true) return;
    this.setFunnel('restarting');
    this.armRestart();
  }

  private armRestart(): void {
    if (this.restartCancel !== null) return;
    const delay = nextRestartDelay(this.restartDelay);
    this.restartDelay = delay;
    const press = this.lastPress.press;
    this.restartCancel = armFunnelRestart(this.funnel, delay, () => {
      this.restartCancel = null;
      void this.serially(() => this.recoverNow(press));
    });
  }

  private cancelRestart(): void {
    this.restartCancel?.();
    this.restartCancel = null;
  }

  /**
   * THE RESTART, run only inside a door job, and only while the press that
   * armed it is still the last press (SPEC §4.2.7). The child is stopped first
   * and then the door process, and the start is the ordinary {@link openNow},
   * whose fresh read must return exactly the confirmed program, tailnet and
   * name. A MOVED FIELD NEVER RESTARTS: the gate reads `changed`, the door
   * stays closed and the sheet draws the new lines.
   */
  private async recoverNow(press: SwitchPress): Promise<void> {
    if (this.superseded(press) || this.readStore()?.enabled !== true) {
      if (this.funnelState === 'restarting') this.setFunnel('idle');
      return;
    }
    await this.unpublish();
    this.funnelState = 'restarting';
    this.opening += 1;
    let outcome: OpenOutcome = 'stopped';
    try {
      outcome = await this.openNow(press, 'restart');
    } finally {
      this.opening -= 1;
    }
    if (outcome === 'retry' && !this.superseded(press) && !funnelShutdownStarted()) {
      this.setFunnel('restarting');
      this.armRestart();
    } else if (outcome !== 'published') {
      this.setFunnel('idle');
    }
    this.changed();
  }

  /**
   * On a wake, while the door is published: Tailscale must still publish it.
   * One check job, and it spawns only when the door is on.
   */
  private wakeCheck(): void {
    if (this.run === null || this.readStore()?.enabled !== true) return;
    this.nameCheckSoon();
    const press = this.lastPress.press;
    void this.serially(async () => {
      if (this.superseded(press) || this.run === null) return;
      if (await this.stillPublished()) return;
      await this.recoverNow(press);
    });
  }

  /** Does Tailscale's own serve config still publish this door? */
  private async stillPublished(): Promise<boolean> {
    const run = this.run;
    if (run === null || !run.alive) return false;
    const program = funnelProgramOf(this.funnel.resolve());
    if (!program.ok) return false;
    const fields = this.fields();
    const served = await readServe(this.funnel, program.path);
    return (
      served !== undefined &&
      this.run === run &&
      run.alive &&
      servesThisDoor(served, {
        publicName: fields.publicName,
        publicPort: fields.publicPort,
        localPort: pocketDoorStatus().localPort
      })
    );
  }

  /**
   * May the door open right now? Only when the person has it switched on AND
   * the gate says its fields are the confirmed ones. A refusal is remembered
   * as the sheet's sentence. Nothing here starts anything.
   */
  private mayOpen(): boolean {
    // A READ OF THE GATE (the fix round, D17): every confirm so far is seen.
    this.startOwed = false;
    if (this.readStore()?.enabled !== true) return false;
    try {
      assertPocketDoorMayBind(this.fields());
    } catch {
      // The gate's sentence is drawn from the gate itself (`status()`), so it
      // is not kept here: a kept copy would outlive the agreement it was about.
      pocketLog.warn('the phone door did not open: its details are not the confirmed ones');
      this.changed();
      return false;
    }
    return true;
  }

  /**
   * Stop publishing: the CHILD FIRST, so nothing on the internet reaches a
   * door that is going, then the door process. The window stays: a restart
   * serves the same key at the same name.
   */
  private async unpublish(): Promise<void> {
    this.stopNameCheck();
    const run = this.run;
    this.run = null;
    try {
      if (run !== null) await run.stop();
    } finally {
      await stopPocketDoor();
    }
  }

  /**
   * Stop answering. The nonce memory and the window go with it. It waits its
   * turn in the queue, so it never lands inside a start.
   */
  async stop(): Promise<void> {
    // THE START IN FLIGHT ANSWERS NO LATER CONFIRM (Phase 333.12.2's fix round,
    // D16): this close is queued behind it and closes whatever it opens, and
    // a door published now is about to close.
    this.startAfterStop = false;
    this.stops += 1;
    try {
      await this.serially(() => this.closeNow());
    } finally {
      this.stops -= 1;
    }
  }

  /** The stop itself, run only inside a door job. */
  private async closeNow(): Promise<void> {
    this.cancelRestart();
    this.restartDelay = 0;
    await this.unpublish();
    this.funnelState = 'idle';
    this.approvalUrl = null;
    this.verifier.clear();
    this.cancelWindow();
    this.changed();
  }

  /**
   * Close a published door whose current fields are no longer the confirmed
   * ones. Called after every press that moves a hashed field. A closed door
   * stays closed, and nothing here ever OPENS one. It waits its turn.
   */
  private closeUnlessConfirmed(): Promise<void> {
    return this.serially(() => this.closeNowUnlessConfirmed());
  }

  /** The same question, run only inside a door job. */
  private async closeNowUnlessConfirmed(): Promise<void> {
    if (!pocketDoorStatus().listening && this.run === null) return;
    // A READ OF THE GATE (the fix round, D17): a confirm made while the close
    // below runs is owed a start of its own.
    this.startOwed = false;
    if (pocketConfirmStatus(this.fields()).state === 'confirmed') return;
    await this.closeNow();
  }

  /**
   * The launch step (Phase 316), called once from `installMainCapabilities`.
   *
   * IT STARTS ONLY ON CONFIRMED FIELDS. Nothing happens unless the sealed store
   * says the person turned the door on (`enabled`) AND asked for it at launch
   * (`bindAtLaunch`); a person who never turned it on pays one read of a file
   * that is not there. Then the orphan sweep, whatever the gate says, and the
   * start's own order: the gate on the stored facts, the sessions, the sweep
   * again (no record reads nothing), the read, the gate again.
   */
  async openAtLaunch(): Promise<PocketLaunchOutcome> {
    const store = this.readStore();
    if (store === null || !store.enabled || !store.bindAtLaunch) return 'off';
    // PHASE 378'S FIX ROUND (D17): a forget owed when the last link went while
    // Tortie was not running (its end passed overnight, or a quit landed
    // between the link's write and the forget) is paid before the gate reads.
    this.sweepInvites();
    this.forgetIfEmptied();
    // THE ORPHAN FIRST, WHATEVER THE GATE SAYS (SPEC §4.13): a child a crashed
    // run left publishing is ended even when this launch will not open the
    // door, because nothing else would ever end it. With no record this reads
    // one missing file and runs nothing.
    await this.serially(async () => {
      if ((await sweepFunnelOrphan(this.funnel)) === 'still-running') this.orphanWouldNotEnd();
    });
    await this.start();
    if (this.published()) return 'opened';
    pocketLog.warn('the phone door stayed shut at launch');
    return 'refused';
  }

  /**
   * Every change the sheet must see, and the alerts' question asked again
   * (Phase 316.5): a Remove, a switch, a confirm, a drop or a Tailscale read
   * can each move where an alert may go, and the port decides what to do
   * about it on its own queue.
   */
  private changed(): void {
    this.announce();
    this.deps.alerts?.changed();
    // PHASE 378: what Settings, Shared Projects draws reads the door's state
    // too (on, published, its Macs and links), so it is told every change.
    for (const listener of [...this.sharingListeners]) {
      try {
        listener();
      } catch (err) {
        pocketLog.warn(`a sharing listener threw: ${err instanceof Error ? err.name : typeof err}`);
      }
    }
  }

  /**
   * Broadcast the status, and NOTHING ELSE (Phase 316.5): the alerts' port
   * calls this when its own sentence or key moved, so it never asks the port
   * to re-arm, which is what keeps the two from calling each other in a loop.
   */
  announce(): void {
    try {
      broadcastEvent(EVT_POCKET_CHANGED, this.status());
    } catch (err) {
      // A WORD and never what the error said (`conformance:pocket` G1, Phase
      // 317): an error's own text can carry whatever it was handed.
      pocketLog.warn(
        `could not push the pocket status: ${err instanceof Error ? err.name : typeof err}`
      );
    }
  }

  // -------------------------------------------------------------------------
  // The Mac's public name (Phase 332, build/p332/SPEC.md §4.9)
  // -------------------------------------------------------------------------

  /**
   * Start checking the Mac's public name. Called from ONE place, the end of a
   * counted start in {@link openNow}, and only while the door is published:
   * never when the sheet opens, never while the door is off, never from a read.
   *
   * A confirmation kept for the door as it stands is asked about ONCE, and a
   * code may show meanwhile (the switch-on round); a restart after an
   * unexpected exit asks nothing over one. Otherwise the name is checked until
   * a round answers it.
   */
  private beginNameCheck(why: 'start' | 'restart'): void {
    this.stopNameCheck();
    const fields = this.fields();
    const counts = nameConfirmedCounts(this.readStore()?.nameConfirmed ?? null, fields);
    if (counts && why === 'restart') return;
    this.nameRuns += 1;
    const run: NameRun = {
      n: this.nameRuns,
      target: nameTargetOf(fields),
      mode: counts ? 'reask' : 'checking',
      streak: NAME_STREAK_START,
      cache: { servers: null },
      cancel: null,
      inFlight: false,
      last: null,
      startedAt: this.names.monotonic(),
      nextAt: null,
      endedAt: null,
      answers: []
    };
    this.nameRun = run;
    this.nameShown = run;
    if (counts) pocketLog.info('asking once whether the Mac’s name still answers');
    else pocketLog.info('checking the Mac’s name before pairing');
    this.nameRoundNow(run);
  }

  /**
   * Stop the name check: its timer is cancelled and its run forgotten. A round
   * in flight is not cancelled; {@link nameRoundNow}'s guard drops its answer.
   * The first line of {@link unpublish} and of {@link unexpectedlyDown}.
   */
  private stopNameCheck(): void {
    const run = this.nameRun;
    this.nameRun = null;
    this.nameShown = null;
    run?.cancel?.();
  }

  /**
   * Ask one round, now, for this run. Nothing is asked while the door is not
   * published, once the switch is off, or once the quit has begun, and no timer
   * is armed then: a paused run waits for the next counted start to replace it.
   *
   * THE SWITCH IS READ HERE AND IN THE WRITE GUARD (the integrator's round):
   * the off writes `enabled: false` before its first await, and the check
   * stops only when the off's close reaches the queue, which waits on any job
   * already in it. A gap that ends in between asks nothing.
   */
  private nameRoundNow(run: NameRun): void {
    if (this.nameRun !== run || run.inFlight) return;
    if (funnelShutdownStarted() || pocketShutdownStarted() || !this.published()) return;
    if (this.readStore()?.enabled !== true) return;
    run.cancel = null;
    run.inFlight = true;
    const failed: NameRound = { verdict: 'unreadable', reason: 'error', answers: [] };
    void askNameRound(this.names, run.target.publicName, run.cache)
      .then(
        (round) => this.settleNameRound(run, round),
        () => this.settleNameRound(run, failed)
      )
      .catch(() => {
        // Nothing thrown while an answer is applied leaves this chain unheard.
        pocketLog.warn('the Mac’s name check could not apply an answer');
      });
    // THE ROUND STARTS, told to the sheet (Phase 332.1): the dots breathe once.
    // `announce`, not `changed`: nothing an alert reads has moved.
    if (run.mode === 'checking') this.announce();
  }

  /**
   * One round's answer. THE WRITE GUARD is synchronous and nothing is awaited
   * between it and the write: an answer that lands after an off, a Remove, a
   * quit, a restart or a moved field writes nothing and arms nothing. The off
   * is read from the switch it wrote, not from the close it queued, because
   * that close can wait behind another door job while this answer lands.
   */
  private settleNameRound(run: NameRun, round: NameRound): void {
    run.inFlight = false;
    if (
      this.nameRun !== run ||
      funnelShutdownStarted() ||
      pocketShutdownStarted() ||
      !this.published() ||
      this.readStore()?.enabled !== true ||
      !nameConfirmedCounts(run.target, this.fields())
    ) {
      return;
    }
    const checkBefore = this.nameCheckNow();
    const pairableBefore = this.pairable();
    const { verdict, reason } = round;
    if (run.last !== verdict) pocketLog.info(`the Mac’s name check read ${verdict}: ${reason}`);
    run.last = verdict;
    run.answers = round.answers;
    if (run.mode === 'reask') {
      if (verdict !== 'no') {
        // Still answers, or could not be read: the confirmation stands.
        this.nameRun = null;
      } else {
        this.forgetNameConfirmed();
        run.mode = 'checking';
        const step = nextNameStreak(NAME_STREAK_START, verdict);
        run.streak = step.streak;
        this.armNameRound(run, step.gapMs);
      }
    } else {
      const opened = run.streak.opened;
      const step = nextNameStreak(run.streak, verdict);
      run.streak = step.streak;
      if (step.confirmed) {
        run.endedAt = this.names.monotonic();
        this.nameRun = null;
        this.rememberNameConfirmed(run.target);
        pocketLog.info('the Mac’s name answers, so pairing is open');
      } else {
        if (step.streak.opened && !opened && verdict === 'no') {
          pocketLog.info('the Mac’s name still does not answer, so pairing is open');
        } else if (step.streak.opened && !opened) {
          pocketLog.info('the Mac’s name could not be checked, so pairing is open');
        }
        this.armNameRound(run, step.gapMs);
      }
    }
    if (this.nameCheckNow() !== checkBefore || this.pairable() !== pairableBefore) this.changed();
    else if (run.mode === 'checking') this.announce();
  }

  /**
   * The name check's one timer, measured from the END of a round, on the
   * quit-cleared timer of `./funnel.ts` and the names deps' own clock.
   */
  private armNameRound(run: NameRun, gapMs: number): void {
    run.nextAt = this.names.monotonic() + gapMs;
    run.cancel = armFunnelRestart(this.names, gapMs, () => {
      run.cancel = null;
      this.nameRoundNow(run);
    });
  }

  /**
   * The wake: a Mac that slept through a gap does not wait out the rest of it,
   * because a timer does not count the sleep. Only for a run still checking,
   * with no round in flight, on a door still published.
   */
  private nameCheckSoon(): void {
    const run = this.nameRun;
    if (run === null || run.mode !== 'checking' || run.inFlight || !this.published()) return;
    run.cancel?.();
    run.cancel = null;
    this.nameRoundNow(run);
  }

  /**
   * What the sheet draws while the Mac's name is checked (Phase 332.1). Null
   * before a run, for a switch-on round (which stays invisible: Pair shows at
   * once over a remembered name), and while the door is not published or the
   * switch is off. After a confirmation the last round stays, frozen, until
   * the next run. DECIDES NOTHING (`conformance:pocket` D10): Pair is
   * `pairable` alone.
   */
  private nameProgressNow(): PocketNameProgress | null {
    const run = this.nameShown;
    if (run === null || run.mode !== 'checking' || !this.published() || this.readStore()?.enabled !== true) return null;
    const now = this.names.monotonic();
    const ended = run.endedAt !== null;
    return {
      answers: [...run.answers],
      asking: !ended && run.inFlight,
      elapsedMs: Math.max(0, Math.round((run.endedAt ?? now) - run.startedAt)),
      nextInMs: ended || run.inFlight || run.nextAt === null ? null : Math.max(0, Math.round(run.nextAt - now))
    };
  }

  /** What the sheet is told about the Mac's name. */
  private nameCheckNow(): PocketNameCheck {
    if (nameConfirmedCounts(this.readStore()?.nameConfirmed ?? null, this.fields())) return 'confirmed';
    const run = this.nameRun;
    if (run === null) return 'none';
    return run.streak.opened ? 'unreadable' : 'checking';
  }

  /**
   * THE ONE PREDICATE (Phase 332): may a pairing code show now? Only while the
   * door listens and is published, and its name answered or could not be
   * confirmed (a round that could not be read, or a no that lasted
   * `NAME_OPEN_AFTER_ROUNDS` rounds). `status().pairable` is this,
   * {@link beginPairing} asks it, and the sheet never works it out again.
   */
  private pairable(): boolean {
    // The switch too (the integrator's round): between an off and the close it
    // queued, the door still listens while status() already says `off`.
    if (!pocketDoorStatus().listening || !this.published() || this.readStore()?.enabled !== true) return false;
    const check = this.nameCheckNow();
    return check === 'confirmed' || check === 'unreadable';
  }

  /**
   * Forget the confirmation. HELD FOR THE RUN whatever the seal answers, as
   * {@link dropPushToken} is: the next launch reads what was written.
   */
  private forgetNameConfirmed(): void {
    const store = this.readStore();
    if (store === null || store.nameConfirmed === null) return;
    const next: PocketStore = { ...store, nameConfirmed: null };
    try {
      writePocketStore(next);
    } catch {
      // Held for the run all the same.
    }
    this.store = next;
  }

  /**
   * Remember the name answered for these fields. A seal that cannot keep it
   * still holds it for this run, so a refusing keystore never locks anyone
   * out, and the next launch asks again.
   */
  private rememberNameConfirmed(target: PocketNameConfirmed): void {
    const store = this.readStore();
    if (store === null) return;
    const next: PocketStore = { ...store, nameConfirmed: target };
    try {
      writePocketStore(next);
    } catch {
      // Held for the run all the same.
    }
    this.store = next;
  }

  // -------------------------------------------------------------------------
  // The windows' edges, told to the door process (Phase 378, D12, D13)
  // -------------------------------------------------------------------------

  /**
   * Shut the phone's window and destroy its secret. Certificate-less admission
   * stays open while an invite or a re-serve is alive (D12), so the door
   * process is told the OR, never a bare `false`.
   */
  private cancelWindow(): void {
    this.pairing.cancel();
    this.syncWindow();
  }

  /**
   * THE DEADLINES OF WHAT LETS A SOCKET WITH NO CERTIFICATE IN (D12): the
   * phone's window, each open invite's end, and the moment the last open
   * invite or join's re-serve ends (`./invites.ts`'s own reading of both).
   * Empty when none is alive. The invites are swept first.
   */
  private certlessDeadlines(): number[] {
    this.sweepInvites();
    const out: number[] = [];
    const phone = this.pairing.windowDeadline();
    if (phone !== null) out.push(phone);
    for (const invite of this.invites.alive()) out.push(invite.end);
    const last = this.invites.deadline();
    if (last !== null) out.push(last);
    return out;
  }

  /** Is `/pair` alive now (D12): the phone's window OR an open invite OR a join's re-serve. */
  private certlessOpen(): boolean {
    this.sweepInvites();
    return this.pairing.windowOpen() || this.invites.alive().length > 0 || this.invites.reservesAlive();
  }

  /**
   * The moment the door process stops letting a socket with no certificate in
   * whatever it hears after (D12): the LATEST deadline alive, or null when
   * nothing is.
   */
  private certlessUntil(): number | null {
    if (!this.certlessOpen()) return null;
    const deadlines = this.certlessDeadlines();
    return deadlines.length === 0 ? null : Math.max(...deadlines);
  }

  /**
   * Tell the door process what admits a socket with no certificate now: an
   * open window WITH its own deadline, or a shut one (D12). Nothing while it
   * is not listening; the start carries it.
   */
  private postWindow(): void {
    if (!pocketDoorStatus().listening) return;
    const until = this.certlessUntil();
    if (until === null) updatePocketDoor({ windowOpen: false });
    else updatePocketDoor({ windowOpen: true, windowUntil: until });
    // PHASE 379 (D11): an invite opened, cancelled or ended can move the peer set too.
    this.postPeer();
  }

  /** The door process told, and the door's timer armed for what is alive now. */
  private syncWindow(): void {
    this.postWindow();
    this.armDoorTimer();
  }

  /**
   * THE DOOR'S ONE TIMER, AND IT RE-ARMS (D13). Armed for the EARLIEST
   * deadline alive; at its fire it sweeps the dead invites (each its own
   * subtraction), tells the door process what is open now, and arms itself
   * again for the next deadline while anything is alive, which nothing before
   * this phase did: the parent's window timer returned un-armed when the window
   * still read open, so a newer window, or an invite, outlived its end in the
   * door and in the hash (research 148 case F1). With nothing alive it arms
   * nothing, and the door process has been told the window shut.
   */
  private armDoorTimer(): void {
    if (this.windowTimer !== null) clearTimeout(this.windowTimer);
    this.windowTimer = null;
    const deadlines = this.certlessDeadlines();
    if (deadlines.length === 0) return;
    const next = Math.min(...deadlines);
    this.windowTimer = setTimeout(
      () => {
        this.windowTimer = null;
        this.sweepInvites();
        this.postWindow();
        this.armDoorTimer();
        this.changed();
      },
      Math.min(DOOR_TIMER_MAX_MS, Math.max(0, next - this.now()) + 50)
    );
    this.windowTimer.unref?.();
  }

  // -------------------------------------------------------------------------
  // Shared Projects on this Mac (Phase 378, build/p378/SPEC.md §6.3)
  // -------------------------------------------------------------------------

  /**
   * A presentation the phone's window refused, handed to the invites (D10):
   * each live invite in turn, then each live re-serve. The names of the
   * invites open now are kept for the notice first, because a join takes its
   * invite out of the store before it is told. Synchronous.
   */
  private presentToInvites(presentation: PocketSealedPresentation): PocketPairAnswer | null {
    this.sweepInvites();
    this.presentedNames = new Map(this.invites.alive().map((invite) => [invite.id, invite.name]));
    const answer = this.invites.present(presentation);
    // OUTSIDE THE PHONE'S OWN WINDOW A REFUSAL IS `/pair` WITH NO WINDOW (the
    // fix round, lens 1): null, which `./server.ts` answers 404, the bytes the
    // parent answered there. A phone whose window shut while a link holds
    // `/pair` open then reads the refusal it read before this phase, "The code
    // expired", never "Your Mac did not allow this iPhone"; inside the window
    // a refusal is the 200 it always was. A Mac's refusal reads the same either
    // way on the Mac that joins ("This link no longer works").
    return answer.state === 'refused' && !this.pairing.windowOpen() ? null : answer;
  }

  /**
   * A MAC JOINED (D11, D14): `fulfil()` wrote it, and this runs inside the
   * same synchronous `/pair`. The door process is handed its pin, so its next
   * handshake is let in, and the window (now its re-serve) with its deadline.
   * Then, ONCE PER DEVICE for the run, the notice and ONE log line naming only
   * the Mac's own label and the project. A relaunch tells nothing again: the
   * join is on disk, and nothing calls this for it.
   */
  private joined(device: PocketPhoneFields): void {
    const scope = device.scope;
    if (scope === undefined) return;
    if (!this.addedAt.has(device.id)) this.addedAt.set(device.id, this.now());
    this.postPins();
    this.syncWindow();
    if (!this.joinTold.has(device.id)) {
      this.joinTold.add(device.id);
      const macLabel = device.label;
      const projectTitle = this.presentedNames.get(scope.invite) ?? this.projectNameOf(scope.project);
      pocketLog.info(`a Mac joined a shared project: ${macLabel} joined ${projectTitle}`);
      for (const listener of [...this.joinedListeners]) {
        try {
          listener({ device: device.id, label: macLabel, name: projectTitle });
        } catch (err) {
          pocketLog.warn(`a join listener threw: ${err instanceof Error ? err.name : typeof err}`);
        }
      }
    }
    this.changed();
  }

  /**
   * A WRITE LANDED (D40), told by the write path after the act. A held
   * device's marks his session with its label and the time, in memory, and is
   * told to the window; a phone's marks nothing. A relaunch forgets the marks.
   */
  private wrote(sessionId: string, phoneId: string): void {
    const row = this.deviceOf(phoneId);
    if (row?.scope === undefined) return;
    const mark = { device: phoneId, label: row.label, at: this.now() };
    this.marks.set(sessionId, mark);
    for (const listener of [...this.wroteListeners]) {
      try {
        listener({ sessionId, label: mark.label, at: mark.at });
      } catch (err) {
        pocketLog.warn(`a write listener threw: ${err instanceof Error ? err.name : typeof err}`);
      }
    }
  }

  /** How many keys the composition sealed for this Mac (Phase 379, D28): a whole count, else null. */
  private keysSentTo(deviceId: string): number | null {
    const sent = this.deps.orchestrator?.keysSent?.(deviceId) ?? null;
    return typeof sent === 'number' && Number.isInteger(sent) && sent >= 0 ? sent : null;
  }

  /** A project's name as his tabs draw it, by its folder on this Mac, else the folder's last part. */
  private projectNameOf(folder: string): string {
    const open = this.deps.facts
      .projects()
      .find((p) => p.path === folder && (p.machineId === undefined || p.machineId === LOCAL_MACHINE_ID));
    if (open !== undefined && open.name.length > 0) return open.name;
    const last = folder.slice(folder.lastIndexOf('/') + 1);
    return last.length > 0 ? last : folder;
  }

  /**
   * Is the door ON for sharing (D6, Q6): confirmed as it stands and published,
   * so a link names a door that answers.
   */
  private doorOn(fields: PocketExecutionFields): boolean {
    return pocketConfirmStatus(fields).state === 'confirmed' && pocketDoorStatus().listening && this.published();
  }

  /** What Settings, Shared Projects and the Shared with section draw (§6.1). Reads only; never a secret. */
  sharingStatus(): SharedOwnerStatus {
    const fields = this.fields();
    const on = this.doorOn(fields);
    const joinedAt = new Map((this.readStore()?.joins ?? []).map((join) => [join.device, join.at]));
    const macs: SharedJoinedMac[] = [];
    for (const phone of fields.phones) {
      const scope = phone.scope;
      if (scope === undefined) continue;
      const mac: SharedJoinedMac = {
        device: phone.id,
        label: phone.label,
        folder: scope.project,
        name: this.projectNameOf(scope.project),
        level: scope.level,
        joinedAt: joinedAt.get(phone.id) ?? this.addedAt.get(phone.id) ?? 0
      };
      // PHASE 379 (D28): an Orchestrator Mac says so, with how many keys it was
      // sent (Send keys, then Send again). A Sessions Mac's row is the parent's,
      // key for key: the contract's two fields are optional.
      // PHASE 380 (build/p380/SPEC.md D16): a Sessions Mac whose scope reaches
      // every agent says so; a Claude Code Mac's row is the parent's, key for
      // key, and an Orchestrator Mac never carries it (its scope is Claude
      // Code's by its reader). PHASE 380.1 (build/p3801/SPEC.md D12): and one
      // whose scope also reaches the folder's shells says that too.
      if (isOrchestratorScope(scope)) {
        macs.push({ ...mac, flavor: 'orchestrator', keysSent: this.keysSentTo(phone.id) });
      } else {
        // PHASE 382 (D31): a Mac that also reads the folder's files says so.
        macs.push(withFilesMark(withAgentReach(mac, scope.agent), scope.routes));
      }
    }
    // PHASE 379 (D13, D6; the integrator): an Orchestrator invite says so, and
    // every folder an Orchestrator invite or Mac names gets its Shared folder
    // line. With no Orchestrator share the status is the parent's key for key.
    const orchestratorFolders = new Set<string>(macs.filter((mac) => mac.flavor === 'orchestrator').map((mac) => mac.folder));
    const invites: SharedOpenInvite[] = this.invites.alive().map((invite) => {
      const open: SharedOpenInvite = { id: invite.id, folder: invite.project, name: invite.name, end: invite.end };
      // PHASE 380 (D16), 380.1 (D12): an every-agent link says so, and one that
      // also reaches shells says that; a Claude Code link's row is the parent's.
      if (!isOrchestratorInvite(invite)) return withFilesMark(withAgentReach(open, invite.agent), invite.routes);
      orchestratorFolders.add(invite.project);
      return { ...open, flavor: 'orchestrator' };
    });
    const port = this.deps.orchestrator;
    const status: SharedOwnerStatus = { doorOn: on, reachable: on ? fields.publicName : null, macs, invites };
    if (port?.folderLine === undefined || orchestratorFolders.size === 0) return status;
    // THE FIX ROUND (lens C): a folder whose hub is still being made says so, and no line yet.
    return {
      ...status,
      folders: [...orchestratorFolders].sort().map((folder) =>
        (this.hubsMaking.get(folder) ?? 0) > 0 ? { folder, line: null, making: true as const } : { folder, line: port.folderLine?.(folder) ?? null }
      )
    };
  }

  /**
   * Share Project…'s sheet (D3, D5, D6): ONE hashed line from main, the rest
   * of the door's lines for Details, and the hash his press must name, over
   * the door as it stands with the drafted invite in it. It mints a draft in
   * memory and writes NOTHING. `./invites.ts` refuses with one sentence, and
   * mints nothing, while the door is not confirmed and published, at its
   * limit of open invites, when the door's pins would pass their cap, or for
   * a folder an invite cannot carry.
   */
  proposeShare(folder: string, flavor?: SharedFlavor, files?: boolean): SharedShareDraft {
    const asked = typeof folder === 'string' ? folder : '';
    // PHASE 382 (build/p382/SPEC.md D3): files only when the renderer sent
    // EXACTLY `true`, and never on an Orchestrator share; anything else is the
    // draft before this phase, byte for byte.
    const withFiles = files === true && flavor !== 'orchestrator';
    // PHASE 379 (D13): a newer proposal replaces the draft his press may name,
    // as `./invites.ts` replaces its own, and the flavor is the closed pair: a
    // renderer's word reads as the narrower share unless it is exactly
    // `orchestrator`. A Sessions draft is drawn, and answered, as before.
    this.orchestratorDraft = null;
    const orchestrator = flavor === 'orchestrator';
    // AN ORCHESTRATOR SHARE (D13, row O3) is refused, and mints nothing, when
    // there is no composition to make its folder or the project has no remote
    // the second Mac's clone could read; otherwise its draft's routes name the
    // four peer routes and its one line says its folder is used too.
    const refusal = orchestrator ? this.orchestratorRefusal(asked) : null;
    const drafted =
      refusal !== null
        ? { refusal }
        : orchestrator
          ? this.invites.draft(asked, asked.length > 0 ? this.projectNameOf(asked) : '', 'orchestrator')
          : withFiles
            ? this.invites.draft(asked, asked.length > 0 ? this.projectNameOf(asked) : '', 'sessions', true)
            : this.invites.draft(asked, asked.length > 0 ? this.projectNameOf(asked) : '');
    if ('refusal' in drafted) {
      return {
        draft: '',
        line: '',
        details: [],
        hash: '',
        name: '',
        folder: asked,
        refusal: drafted.refusal,
        ...(orchestrator ? { flavor: 'orchestrator' as const, folderLine: null } : {})
      };
    }
    if (orchestrator) this.orchestratorDraft = { draft: drafted.draft, folder: drafted.invite.project };
    const line = shareLineOf(drafted.invite);
    const summary = describePocketDoor(fieldsWithInvite(this.fields(), drafted.invite));
    return {
      draft: drafted.draft,
      line,
      details: summary.lines.filter((one) => one !== line),
      hash: summary.hash,
      name: drafted.invite.name,
      folder: drafted.invite.project,
      refusal: null,
      // PHASE 379: an Orchestrator draft says so, with what the last hub of this
      // folder that could not be made said. A Sessions draft is the parent's,
      // key for key.
      ...(orchestrator
        ? { flavor: 'orchestrator' as const, folderLine: this.hubRefusals.get(drafted.invite.project) ?? null }
        : {}),
      // PHASE 382 (D30): a draft made with the box says so; every other draft is the parent's, key for key.
      ...(withFiles ? { files: true as const } : {})
    };
  }

  /**
   * Why an Orchestrator share of this folder may not be made now, or null
   * (Phase 379, D13): no composition to make its folder, or no remote a clone
   * may read over https. Asked at the proposal and again at his press, before
   * anything is minted or recorded. Reads only.
   */
  private orchestratorRefusal(folder: string): string | null {
    const port = this.deps.orchestrator;
    if (port === undefined) return ORCHESTRATOR_UNAVAILABLE;
    let remote: string | null = null;
    try {
      remote = port.remoteOf(folder);
    } catch {
      remote = null; // a composition that could not say reads as no remote: refused
    }
    return cloneableRemote(typeof remote === 'string' ? remote : null) ? null : ORCHESTRATOR_NO_REMOTE;
  }

  /**
   * HIS PRESS ON MAKE LINK (D5, D7). `./invites.ts` refuses unless the draft
   * is the one shown, the door is confirmed and published now (so the record
   * the press writes agrees to the invite and to nothing else) and the hash he
   * read is the door with the invite in it; then it records, and stores. The
   * door process is told the window it opens. The answer carries the link: the
   * ONE answer that ever carries its secret to the window.
   */
  confirmShare(input: { draft: string; linesRead: string[]; hashRead: string }): SharedShareResult {
    const refused = (refusal: string): SharedShareResult => ({ ok: false, link: null, invite: null, refusal });
    const consent = consentOf(input);
    if (consent === null) return refused(SHARE_MOVED);
    // PHASE 379 (D13): a press on an Orchestrator draft asks again whether its
    // folder can be shared so, before anything is recorded.
    const pressed = this.orchestratorDraft;
    if (pressed !== null && pressed.draft === consent.draft) {
      const refusal = this.orchestratorRefusal(pressed.folder);
      if (refusal !== null) {
        this.changed();
        return refused(refusal);
      }
    }
    const made = this.invites.confirm({ draft: consent.draft, linesRead: consent.linesRead, hashRead: consent.hashRead });
    if ('refusal' in made) {
      this.changed();
      return refused(made.refusal);
    }
    this.syncWindow();
    // PHASE 379 (D13, row O4): the record and the store write are done, so an
    // Orchestrator share's hub, folder and hub row are made now.
    this.makeHubFor(made.invite);
    this.changed();
    return { ok: true, link: made.link, invite: made.invite, refusal: null };
  }

  /**
   * THE HUB OF AN ORCHESTRATOR SHARE, MADE AFTER HIS PRESS (Phase 379, D1 to
   * D3, D13; row O4): asked once the invite his press made is recorded and
   * stored, and only for an invite whose STORED routes name all four peer
   * routes, so a Sessions share never asks. The composition makes the hub, the
   * folder and the hub row; this host only waits for its word.
   */
  private makeHubFor(inviteId: string): void {
    const invite = this.invites.alive().find((one) => one.id === inviteId);
    if (invite === undefined || !holdsOrchestratorRoutes(invite.routes)) return;
    this.orchestratorDraft = null;
    const settle = (made: { ok: true } | { ok: false; sentence: string }): void => this.hubMade(invite.project, invite.id, made);
    const port = this.deps.orchestrator;
    if (port === undefined) {
      settle({ ok: false, sentence: ORCHESTRATOR_UNAVAILABLE });
      return;
    }
    let making: Promise<{ ok: true } | { ok: false; sentence: string }>;
    try {
      making = port.makeHub(invite.project, invite.name);
    } catch {
      settle({ ok: false, sentence: HUB_NOT_MADE });
      return;
    }
    // THE FIX ROUND (lens C): counted as being made until main's word, so the
    // status his press's sheet reads says `making`, never made, before it is.
    const folder = invite.project;
    this.hubsMaking.set(folder, (this.hubsMaking.get(folder) ?? 0) + 1);
    const done = (): void => {
      const left = (this.hubsMaking.get(folder) ?? 1) - 1;
      if (left > 0) this.hubsMaking.set(folder, left);
      else this.hubsMaking.delete(folder);
    };
    void making.then(
      (made) => {
        done();
        settle(made);
      },
      () => {
        done();
        settle({ ok: false, sentence: HUB_NOT_MADE });
      }
    );
  }

  /**
   * The composition's word on a hub (D13). Made: any earlier failure of that
   * folder is forgotten. Not made: what it said is kept for the folder's next
   * proposal, and THE LINK IS TAKEN BACK the way Cancel takes it, a
   * subtraction back to the record before it (`./invites.ts`), so no Mac joins
   * an Orchestrator share that has no folder. One log line, words only.
   */
  private hubMade(folder: string, inviteId: string, made: { ok: true } | { ok: false; sentence: string }): void {
    if (made.ok) {
      this.hubRefusals.delete(folder);
      this.changed();
      return;
    }
    this.hubRefusals.set(folder, typeof made.sentence === 'string' && made.sentence.length > 0 ? made.sentence : HUB_NOT_MADE);
    pocketLog.warn('a shared folder could not be made, so its link was taken back');
    const name = this.invites.alive().find((one) => one.id === inviteId)?.name ?? null;
    if (this.invites.cancel(inviteId) === 'cancelled') {
      this.forgetIfEmptied();
      this.syncWindow();
      void this.closeUnlessConfirmed();
      // THE FIX ROUND (lens C): he is told, sheet open or not. Only for a link
      // this took back: one a join spent, or he cancelled, is not taken back.
      if (name !== null) {
        for (const listener of [...this.takenBackListeners]) {
          try {
            listener({ name, folder });
          } catch {
            pocketLog.warn('a listener of a link taken back failed');
          }
        }
      }
    }
    this.changed();
  }

  /**
   * Cancel an open invite (D8): a subtraction back to the record before it,
   * by `./invites.ts`. One already spent by a join answers `joined` there and
   * changes nothing here: the Mac it made is removed by Remove. The door is
   * told what is open now, and a door whose record no longer matches closes.
   */
  cancelInvite(id: string): SharedOwnerStatus {
    if (typeof id === 'string') this.invites.cancel(id);
    // THE FIX ROUND (D17): the last link cancelled after a Remove took the last
    // device forgets the door as that Remove would have; the close below runs.
    this.forgetIfEmptied();
    this.syncWindow();
    void this.closeUnlessConfirmed();
    this.changed();
    return this.sharingStatus();
  }

  /**
   * Copy link, later (D46): main reads the sealed secret, composes the link
   * and writes the clipboard itself, and the window is answered a boolean,
   * never the link. Never from a harness launch, so no probe writes his
   * clipboard.
   */
  copyInviteLink(id: string): boolean {
    if (typeof id !== 'string') return false;
    if (isHarnessLaunch(process.env) && this.deps.setup === undefined) return false;
    const link = this.invites.copyLink(id);
    if (link === null) return false;
    (this.deps.setup ?? electronSetupSeam).writeClipboard(link);
    return true;
  }

  /**
   * LOWER A JOINED MAC TO READ (D15 (b), D16): a narrowing, with no press. The
   * store first, its level `read` and its routes the read list's own, then,
   * when the door was confirmed before, the narrower door recorded in main. It
   * holds at the device's next request, which asks its level afresh. Raising
   * is never here: it is {@link confirmRaise}, his Allow.
   */
  setDeviceLevel(device: string, level: 'read'): SharedOwnerStatus {
    if (level !== 'read' || typeof device !== 'string') return this.sharingStatus();
    const store = this.readStore();
    if (store === null || store.phones.find((p) => p.id === device)?.scope?.level !== 'read-write') {
      return this.sharingStatus();
    }
    const phones = devicesWithScope(store.phones, device, loweredScopeOf);
    if (phones === null) return this.sharingStatus();
    const before = this.fields();
    const wasConfirmed = pocketConfirmStatus(before).state === 'confirmed';
    if (!this.writeStore({ ...store, phones })) return this.sharingStatus();
    if (wasConfirmed) narrowPocketDoor(before, this.fields());
    void this.closeUnlessConfirmed();
    this.changed();
    return this.sharingStatus();
  }

  /**
   * The door with one joined Mac raised to Read and write (D16), or null: no
   * such Mac at Read, or a door that is not confirmed as it stands, because
   * an Allow over the raise must agree to the raise and to nothing else.
   */
  private raisedFields(device: string): PocketExecutionFields | null {
    if (typeof device !== 'string') return null;
    const fields = this.fields();
    if (pocketConfirmStatus(fields).state !== 'confirmed') return null;
    if (fields.phones.find((p) => p.id === device)?.scope?.level !== 'read') return null;
    const phones = devicesWithScope(fields.phones, device, raisedScopeOf);
    return phones === null ? null : { ...fields, phones };
  }

  /**
   * What the raise's confirmation draws (D16, D45): the Mac's line as it
   * would read, which is the one line the raise moves, and the hash of the
   * door with it raised.
   */
  proposeRaise(device: string): { lines: string[]; hash: string } | null {
    const raised = this.raisedFields(device);
    if (raised === null) return null;
    const now = new Set(describePocketDoor(this.fields()).lines);
    const summary = describePocketDoor(raised);
    return { lines: summary.lines.filter((one) => !now.has(one)), hash: summary.hash };
  }

  /**
   * HIS ALLOW ON THE RAISE (D16): the record over the raised door, checked
   * against the hash he read (a stale one throws, as every confirm does), and
   * only then the store. A store write that fails puts the record before it
   * back, so the door is never recorded wider than it is stored.
   */
  confirmRaise(input: { device: string; linesRead: string[]; hashRead: string }): SharedOwnerStatus {
    const consent = raiseConsentOf(input);
    if (consent === null) return this.sharingStatus();
    const raised = this.raisedFields(consent.device);
    if (raised === null) return this.sharingStatus();
    const prior = pocketRecordOnFile();
    const record = confirmPocketDoor(raised, {
      acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT,
      linesRead: consent.linesRead,
      hashRead: consent.hashRead
    });
    if (record === null) return this.sharingStatus();
    const store = this.readStore();
    const phones = store === null ? null : devicesWithScope(store.phones, consent.device, raisedScopeOf);
    const saved = store !== null && phones !== null && this.writeStore({ ...store, phones });
    if (!saved) {
      // The record goes back as it was, over the door as it still stands: a
      // raise is never recorded unstored.
      if (prior.record !== null) restorePocketRecord(this.fields(), prior.record, record.hash);
      void this.closeUnlessConfirmed();
    }
    this.changed();
    return this.sharingStatus();
  }

  onJoined(cb: (joined: SharedJoinedNotice) => void): () => void {
    this.joinedListeners.add(cb);
    return () => {
      this.joinedListeners.delete(cb);
    };
  }

  onWrote(cb: (wrote: SharedWroteMark) => void): () => void {
    this.wroteListeners.add(cb);
    return () => {
      this.wroteListeners.delete(cb);
    };
  }

  /** THE FIX ROUND (lens C): told when a link was taken back because its folder could not be made. */
  onTakenBack(cb: (takenBack: SharedTakenBack) => void): () => void {
    this.takenBackListeners.add(cb);
    return () => {
      this.takenBackListeners.delete(cb);
    };
  }

  /** Told whenever what {@link sharingStatus} answers may have moved. */
  onSharingChanged(cb: () => void): () => void {
    this.sharingListeners.add(cb);
    return () => {
      this.sharingListeners.delete(cb);
    };
  }

  /**
   * THE THIRD FIX ROUND (Phase 379, the second reverify's nit): what
   * {@link sharingStatus} answers moved OUTSIDE the door, a Send keys press
   * that sealed a new generation for a Mac (its `keysSent`), from whichever
   * surface pressed it; so every listener is told and the status is pushed, and
   * a Settings, Shared Projects page already open says D28's line on Remove.
   * Nothing of the door moved, so only the sharing listeners are told: no
   * announce and no alerts' question.
   */
  sharingMoved(): void {
    for (const listener of [...this.sharingListeners]) {
      try {
        listener();
      } catch (err) {
        pocketLog.warn(`a sharing listener threw: ${err instanceof Error ? err.name : typeof err}`);
      }
    }
  }

  /** This Mac's own public name, or null (D28). */
  ownPublicName(): string | null {
    const name = this.fields().publicName;
    return name.length > 0 ? name : null;
  }

  // -------------------------------------------------------------------------
  // An Orchestrator share on this Mac (Phase 379, build/p379/SPEC.md §7.3)
  // -------------------------------------------------------------------------

  /**
   * ONE WAY-BACK ASK, SIGNED BY THIS DOOR (D30, D31; rows O5, PR10): the four
   * headers the second Mac's way-back door verifies, over exactly these bytes,
   * for an Orchestrator Mac still stored here and for no other device. Signed
   * with this door's own signing key, which never leaves this domain, under
   * the REVERSE binding: the X25519 secret the forward binding uses, salted
   * with the second Mac's exchange key FIRST and this door's second, so an ask
   * signed for the way back is refused at this door and a request signed for
   * this door is refused on the way back. The phone header is this door's own
   * id (`phoneIdOf` of its signing key), the one row the second Mac keeps for
   * it. Answers headers, or null; never the key.
   */
  signWayback(deviceId: string, method: 'GET' | 'POST', target: string, body: Buffer): Record<string, string> | null {
    if (typeof deviceId !== 'string' || typeof target !== 'string' || (method !== 'GET' && method !== 'POST')) return null;
    if (!(body instanceof Uint8Array)) return null;
    const row = this.deviceOf(deviceId);
    if (row === null || !isOrchestratorScope(row.scope)) return null;
    const identity = this.readStore() === null ? null : this.identity;
    if (identity === null) return null;
    const timestamp = String(this.now());
    const nonce = randomBytes(16).toString('hex');
    try {
      const signature = signRequest(identity.signPrivate, {
        method,
        target,
        bodySha256: createHash('sha256').update(body).digest('hex'),
        timestamp,
        nonce,
        // THE REVERSE BINDING: the device's exchange key first in the salt.
        binding: pairingBindingOf(identity.exchangePrivate, row.exchangeKey, row.exchangeKey, identity.exchangePublic)
      });
      return {
        'x-tortie-phone': phoneIdOf(identity.signPublic),
        'x-tortie-timestamp': timestamp,
        'x-tortie-nonce': nonce,
        'x-tortie-signature': signature
      };
    } catch {
      return null; // a stored key that does not read as one signs nothing
    }
  }

  /**
   * AN ORCHESTRATOR MAC'S PUBLIC KEYS (D24, D31; row O6): its exchange and
   * signing keys, its own label and its stored scope, as a new object of
   * exactly those four, or null for a phone, a Sessions Mac and an id no
   * longer stored. The store holds no private key of a device, and nothing of
   * this door's own is in the answer.
   */
  deviceKeys(deviceId: string): { exchangeKey: string; signingKey: string; label: string; scope: PocketDeviceScope } | null {
    if (typeof deviceId !== 'string') return null;
    const row = this.deviceOf(deviceId);
    const scope = row?.scope;
    if (row === null || scope === undefined || !isOrchestratorScope(scope)) return null;
    return { exchangeKey: row.exchangeKey, signingKey: row.signingKey, label: row.label, scope };
  }

  /** This door's exchange key (`dx`), public, or null while the store cannot be read (D24's additional data). */
  doorExchangeKey(): string | null {
    return this.readStore() === null ? null : (this.identity?.exchangePublic ?? null);
  }

  /**
   * This door's signing key (`dk`), public, or null while the store cannot be
   * read (D4): his Mac's member id in the shared folder is derived from it, as
   * the second Mac derives it from the link's `dk`. The private half never
   * leaves this domain.
   */
  doorSigningKey(): string | null {
    return this.readStore() === null ? null : (this.identity?.signPublic ?? null);
  }

  /**
   * WHAT AN ORCHESTRATOR MAC'S LIST DRAWS, AS 12 HEX (D14, D32; row O8): the
   * first 12 hex of sha256 over its level, its groups' labels and each row's
   * id, name, status dot and words, whether it waits and its question, in the
   * order of the very `/v1/sessions` answer that Mac reads, composed through
   * its own scoped reads. Never a row's age, the answer's clock or its age
   * note, so time passing moves nothing and the hold answers only for a change
   * that Mac would draw. Null for any device that is not an Orchestrator Mac.
   */
  listRevision(deviceId: string): string | null {
    if (typeof deviceId !== 'string') return null;
    const row = this.deviceOf(deviceId);
    if (row === null || !isOrchestratorScope(row.scope)) return null;
    let answer: PocketSessionsAnswer | null;
    try {
      answer = this.reads.sessions(new URLSearchParams(LIST_REVISION_QUERY), deviceId);
    } catch {
      return null; // a list that cannot be read now has no revision
    }
    if (answer === null) return null;
    const drawn = [
      answer.level ?? null,
      answer.groups.map((group) => group.label),
      answer.rows.map((r) => [r.sessionId, r.name, r.statusDot, r.statusTitle, r.waiting, r.question])
    ];
    return createHash('sha256').update(JSON.stringify(drawn), 'utf8').digest('hex').slice(0, 12);
  }

  /**
   * THE WRITE MARKS THIS RUN HOLDS (D37; row O9), what {@link onWrote} told,
   * one per session, for a window that reloaded. Memory only: they still end
   * when Tortie quits.
   */
  writeMarks(): SharedWroteMark[] {
    return [...this.marks].map(([sessionId, mark]) => ({ sessionId, label: mark.label, at: mark.at }));
  }

  /** Told the id of every device Remove takes out (D25, D28), after its row is gone. */
  onDeviceRemoved(cb: (deviceId: string) => void): () => void {
    this.removedListeners.add(cb);
    return () => {
      this.removedListeners.delete(cb);
    };
  }

  // -------------------------------------------------------------------------
  // The person's presses
  // -------------------------------------------------------------------------

  /**
   * Turn the door on or off. The person's switch, and the first step of the
   * order in this module's header.
   *
   * ON writes `enabled` and `bindAtLaunch` together, minting the door's keys
   * on the way if this is the first time, and QUEUES the press's job: the
   * orphan sweep, one read of Tailscale, the public port chosen and written
   * (this press confirms its port), and then, only when these exact fields
   * were confirmed before, the start. It returns once the job is queued.
   *
   * OFF IS RECORDED BEFORE ITS FIRST AWAIT, counts itself as the last press —
   * which ends a start that is waiting on Tailscale's approval at once — and
   * then closes the door: the child first, then the door process.
   */
  async setDoor(input: PocketSwitchInput): Promise<PocketStatus> {
    const on = switchOf(input);
    if (!on) {
      this.pressed();
      let saved = true;
      // THE PERSON'S OFF (Phase 333.1, D8, D8b; r2 §Attack F18): after it, no
      // return reads or starts the door in this run, whether or not the switch
      // could be saved. Here, after the press is counted and before the first
      // await, and never between those two lines.
      this.pressedOnThisRun = false;
      this.switchedOffThisRun = true;
      this.returnForked = false;
      this.adminLink = null;
      try {
        const store = this.readStore();
        // OFF KEEPS THE NAME (Phase 332's fix round): "starts again if they
        // clear the setting" is the next switch-on's one round, which asks
        // again and shows Pair meanwhile, as the build before this phase did;
        // a no there forgets it and checking starts. Forgetting it here held
        // Pair back 20 s on every off and on.
        if (store !== null && (store.enabled || store.bindAtLaunch)) {
          saved = this.writeStore({ ...store, enabled: false, bindAtLaunch: false });
        }
      } catch {
        saved = false;
      }
      await this.serially(() => this.closeNow());
      if (!saved) {
        throw gmuxError(
          'INVALID_INPUT',
          'The door is closed, but Tortie could not save the switch, so it ' +
            'will ask again when Tortie next starts.'
        );
      }
      this.changed();
      return this.status();
    }
    if (pocketShutdownStarted() || funnelShutdownStarted()) {
      throw gmuxError('INVALID_INPUT', `${DOOR_SENTENCES.quitting} Nothing was changed.`);
    }
    this.identityNow();
    const store = this.readStore();
    if (store === null) {
      throw gmuxError(
        'INVALID_INPUT',
        'Tortie could not read what it saved about this door, so it turned ' +
          'nothing on. Nothing was changed.'
      );
    }
    if (!store.enabled || !store.bindAtLaunch) {
      if (!this.writeStore({ ...store, enabled: true, bindAtLaunch: true })) {
        throw gmuxError(
          'INVALID_INPUT',
          'Tortie could not save the switch, so the door stays off. Nothing ' +
            'was changed.'
        );
      }
    }
    // Counted only now: a press refused above changed nothing, so it
    // supersedes nothing either.
    const press = this.pressed();
    // THE PERSON'S ON (Phase 333.1, D8, D8b, D6): a door nobody has allowed is
    // read on a return only in the run whose press started the setup.
    this.pressedOnThisRun = true;
    this.switchedOffThisRun = false;
    this.returnForked = false;
    this.adminLink = null;
    this.opening += 1;
    void this.serially(async () => {
      try {
        if (this.superseded(press)) return;
        if (this.published() && pocketConfirmStatus(this.fields()).state === 'confirmed') return;
        // A person's press replaces a restart that was waiting its turn.
        this.cancelRestart();
        // ... AND ENDS WHAT THAT RESTART WOULD HAVE ENDED (Phase 333.12.2, D4):
        // the door process died under a live child, so the child goes first and
        // then the door process, as recoverNow does, before Tailscale is read.
        // A door process whose CHILD died is ended too (the integrator's D15),
        // or a read that refuses leaves it listening with the restart cancelled.
        if (this.run !== null || pocketDoorStatus().listening) await this.unpublish();
        if (!(await this.readAtPress(press))) return;
        if (this.superseded(press)) return;
        if (pocketConfirmStatus(this.fields()).state === 'confirmed') {
          const outcome = await this.openNow(press);
          if (outcome !== 'published') this.setFunnel('idle');
        } else {
          this.setFunnel('idle');
        }
      } finally {
        this.opening -= 1;
        this.changed();
      }
    });
    this.changed();
    return this.status();
  }

  /**
   * THE PRESS'S READ: the orphan sweep, Tailscale read once, and the public
   * port chosen — the stored one while it is free, else 8443, else 10000 — and
   * written, because this press confirms it. Never 443.
   */
  private async readAtPress(press: SwitchPress): Promise<boolean> {
    const read = await this.sweepAndRead();
    if (read === null || this.superseded(press)) {
      this.setFunnel('idle');
      return false;
    }
    const store = this.readStore();
    if (store === null) return false;
    const chosen = choosePublicPort(store.publicPort, portsHeld(read.serve), read.funnelPorts);
    if (!chosen.ok) {
      this.readRefusal = chosen.reason;
      pocketLog.warn(`no public port: ${chosen.reason}`);
      this.setFunnel('idle');
      return false;
    }
    if (chosen.port !== store.publicPort && !this.writeStore({ ...store, publicPort: chosen.port })) {
      this.startRefusal =
        'Tortie could not save the port it chose, so the door stays shut. Nothing was changed.';
      this.startRefusalWord = null;
      this.setFunnel('idle');
      return false;
    }
    this.startRefusal = null;
    this.startRefusalWord = null;
    return true;
  }

  /**
   * A RETURN'S READ on fields nobody has allowed (Phase 333.1, D9): the
   * press's read, {@link readAtPress}, with ONE difference, the port. A return
   * NEVER MOVES A STORED PORT, because only a person's switch chooses again: a
   * port is chosen and written only when none is stored; a stored one that is
   * held is refused `port-taken`, and one the tailnet's policy no longer
   * allows `funnel-ports`. EVERY REFUSAL IS KEPT AS THE READ'S, never as a
   * start's sentence (§Attack F3), so `confirmable` is false and no Allow is
   * drawn over a held port; the sentence and Try again are. Nothing starts.
   */
  private async readOnReturn(press: SwitchPress): Promise<void> {
    const read = await this.sweepAndRead();
    if (read === null || this.superseded(press)) {
      this.setFunnel('idle');
      return;
    }
    const store = this.readStore();
    if (store === null) {
      this.setFunnel('idle');
      return;
    }
    const held = portsHeld(read.serve);
    if (store.publicPort === 0) {
      const chosen = choosePublicPort(0, held, read.funnelPorts);
      if (!chosen.ok) {
        this.readRefusal = chosen.reason;
        pocketLog.warn(`no public port: ${chosen.reason}`);
      } else if (this.writeStore({ ...store, publicPort: chosen.port })) {
        this.startRefusal = null;
        this.startRefusalWord = null;
      } else {
        // The port stays 0, so nothing is confirmable and Try again is drawn:
        // the press's own read then says the port could not be saved.
        pocketLog.warn('a return could not save the port it chose');
      }
    } else if (held.has(store.publicPort)) {
      this.readRefusal = 'port-taken';
    } else {
      // The press's own rule, asked of the stored port: anything but that
      // port back means the tailnet's policy no longer allows it.
      const kept = choosePublicPort(store.publicPort, held, read.funnelPorts);
      if (!kept.ok || kept.port !== store.publicPort) {
        this.readRefusal = 'funnel-ports';
      } else {
        this.startRefusal = null;
        this.startRefusalWord = null;
      }
    }
    this.setFunnel('idle');
  }

  /**
   * Open a pairing window and answer the QR. Refused unless the door is
   * published and its public name answers or could not be confirmed ({@link
   * pairable}, Phase 332, asked before AND after the read that follows), and
   * Tailscale's serve config is read back first (SPEC §4.3): a code is never
   * drawn for a door Tailscale stopped publishing. When it has, the restart
   * runs and the refusal says so.
   */
  async beginPairing(): Promise<PocketPairingOffer> {
    if (!pocketDoorStatus().listening || !this.published()) {
      throw gmuxError('INVALID_INPUT', NOT_PUBLISHED);
    }
    // THE NAME FIRST (Phase 332): a phone that scans before the Mac's name is
    // on the internet keeps the miss for five minutes, longer than the window.
    if (!this.pairable()) {
      throw gmuxError('INVALID_INPUT', `${POCKET_NAME_SENTENCES.checking} No code was shown.`);
    }
    if (!(await this.stillPublished())) {
      if (this.run !== null) {
        const press = this.lastPress.press;
        this.setFunnel('restarting');
        void this.serially(() => this.recoverNow(press));
      }
      throw gmuxError('INVALID_INPUT', `${POCKET_FUNNEL_RESTARTING} No code was shown.`);
    }
    // AND AGAIN AFTER THE READ (the fix round): a switch-on round that answers
    // no while Tailscale is read takes Pair away, and the window must not open
    // on the answer from before it.
    if (!this.pairable()) {
      throw gmuxError('INVALID_INPUT', `${POCKET_NAME_SENTENCES.checking} No code was shown.`);
    }
    const offer = this.pairing.open();
    // PHASE 378 (D12, D13): the door process told the window is open, with its
    // own deadline, and the door's timer armed for it.
    this.syncWindow();
    this.changed();
    return offer;
  }

  cancelPairing(): PocketPairingView {
    this.cancelWindow();
    this.changed();
    return this.pairing.view();
  }

  /**
   * The person allowed the phone in front of them, and this is the LAST step.
   *
   * The acknowledgement is supplied here and nowhere else.
   */
  allowPhone(input: PocketAllowInput): PocketAllowResult {
    const outcome = this.pairing.allow({
      acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT,
      linesRead: input.linesRead,
      hashRead: input.hashRead
    });
    // An allow that recorded the agreement and then could not save the phone
    // leaves the door's fields unconfirmed, and a published door closes.
    if (!outcome.allowed) void this.closeUnlessConfirmed();
    this.changed();
    return {
      allowed: outcome.allowed,
      refusal: outcome.refusal,
      status: this.status()
    };
  }

  /**
   * Confirm the door — the lines the person read, which are the PROPOSAL's
   * (Phase 333.12, D5, D9) — and queue the start. The second step of the
   * order in this module's header.
   *
   * THE ONE WRITER OF THE ALLOWED SET, AND IN THIS ORDER (D9): the record over
   * the proposal first, then, when the proposal's routes are not the allowed
   * set, the store's `allowedRoutes`, then the door process told what it now
   * serves (no restart on a published door). Record first, store second, is
   * the pairing path's order and its safe direction: a store write that fails
   * after the record leaves the door reading `changed`, which closes it, and
   * the press answers {@link POCKET_ALLOWED_NOT_SAVED}. Never wider.
   *
   * The record is written BEFORE anything is queued, so a caller that does not
   * wait reads `confirmed` straight after. THE ANSWER DOES NOT WAIT ON
   * TAILSCALE: the start's own read, the approval and the read-back follow
   * through `pocket:changed`.
   */
  async confirmDoor(input: PocketAllowInput): Promise<PocketAllowResult> {
    const fields = this.fields();
    // NO AGREEMENT TO LINES THAT NAME NOTHING (the fix round): before the read
    // lands they read `https://:0`, and after a failed read or port choice they
    // name what Tailscale just refused. Asked before the record, synchronously,
    // so nothing is written and nothing is queued.
    if (!this.confirmable(fields)) {
      this.changed();
      return { allowed: false, refusal: this.unconfirmableSentence(fields), status: this.status() };
    }
    const gate = pocketConfirmStatus(fields);
    const proposal = this.proposal(fields, gate.state);
    const record = confirmPocketDoor(proposal, {
      acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT,
      linesRead: input.linesRead,
      hashRead: input.hashRead
    });
    // The allowed set moves only when the lines just recorded named a route it
    // does not hold (or no longer name one it does), and only after that record.
    // THE GUARD NAMES THE RECORD (the fix round, lens 1's K18): a record that
    // could not be sealed writes nothing here, so the store's set is never
    // wider than the record's (D21). `conformance:pocket` AR4 and C6b hold it.
    let saved = true;
    if (
      record !== null &&
      (proposal.routes.length !== fields.routes.length || proposal.routes.some((id) => !fields.routes.includes(id)))
    ) {
      const store = this.readStore();
      saved = store !== null && this.writeStore({ ...store, allowedRoutes: [...proposal.routes] });
    }
    // An agreement recorded is a new start's to make (Phase 333.1, D8b, D6):
    // the next return is a new one, and the admin link belonged to the last.
    if (record !== null) {
      this.returnForked = false;
      this.adminLink = null;
    }
    if (record !== null && saved) {
      // A published door serves what was just allowed, with no restart (D9).
      this.postRoutes();
      // `start` opens only a door the person has switched on, and a published
      // door only when a stop waiting its turn is about to close it (the fix
      // round, D16): forgetting and allowing again must not leave it shut.
      if (this.readStore()?.enabled === true && (!this.published() || this.stops > 0)) {
        this.queueStart();
      }
    }
    // Recorded and not saved: the fields are not the record's, so a published
    // door closes until the person allows it again (D9a).
    if (record !== null && !saved) void this.closeUnlessConfirmed();
    this.changed();
    return {
      allowed: record !== null && saved,
      refusal:
        record === null
          ? 'Tortie could not record what you agreed to, so it confirmed ' +
            'nothing. Nothing was changed.'
          : saved
            ? null
            : POCKET_ALLOWED_NOT_SAVED,
      status: this.status()
    };
  }

  /**
   * Drop one phone. THE OTHERS STAND, AND KEEP READING (Phase 333.12, D11c,
   * his answer 9).
   *
   * The phone leaves the store BEFORE the first await, and the door process
   * is handed the pins at once, so the removed phone's open sockets are cut
   * before any queued close runs, and its next handshake is refused before a
   * byte of HTTP. Its spent nonces are forgotten too. Then, when the door was
   * confirmed before the press and another phone remains, the narrower door
   * is recorded in main (`narrowPocketDoor`, which only takes away), so the
   * other phones and their alerts go on with no Allow. Otherwise, as before
   * this phase, the agreement is withdrawn and the door asks again: removing
   * the LAST phone stops the door until Allow.
   *
   * SINCE PHASE 378 (build/p378/SPEC.md D17) the same press removes a Mac
   * that joined by a link, and takes its join row (so its certificate is
   * never served again) and its write marks with it. And the agreement is
   * withdrawn ONLY WHEN NO PHONE, NO MAC AND NO OPEN INVITE IS LEFT: with a
   * link still open the door is narrowed and stays confirmed, so removing the
   * last device never kills a link he has not cancelled. A narrowing that
   * could not record, with something left, leaves the record to read
   * `changed`, and the door closes until his Allow. Since the fix round that
   * Remove's forget is OWED, not dropped: the store says so, and the last
   * link's Cancel or end pays it ({@link forgetIfEmptied}), so the order of
   * the presses never leaves a door published for nobody.
   */
  async removePhone(phoneId: string): Promise<PocketStatus> {
    // THE FIX ROUND: the fields FIRST, because reading them sweeps a link past
    // its end out of the store, so the store read next is the one written back
    // and never brings a swept link back.
    const before = this.fields();
    const read = this.readStore();
    if (read === null) return this.status();
    // PHASE 378 (D17): a joined Mac's join row goes in the same write as its
    // row, so its certificate is never served again. THE FIX ROUND (lens 1):
    // and the LAST device removed while a link is open owes the forget it
    // would have made; the same write says so, and `forgetIfEmptied` pays it
    // when the last link goes.
    const store = owedForgetOf(storeWithoutJoinOf(read, phoneId), phoneId, (before.invites ?? []).length > 0);
    const kept = store.phones.filter((p) => p.id !== phoneId);
    if (kept.length === store.phones.length) return this.status();
    const wasConfirmed = pocketConfirmStatus(before).state === 'confirmed';
    if (!this.writeStore({ ...store, phones: kept })) return this.status();
    this.postPins();
    // PHASE 378 (D12, D17): a Mac removed inside its join's re-serve took the
    // re-serve with it, so the door process is told what is open now.
    if ((read.joins ?? []).some((join) => join.device === phoneId)) this.syncWindow();
    this.addedAt.delete(phoneId);
    this.verifier.forget(phoneId);
    this.forgetMarks(phoneId);
    // PHASE 379 (D25, D28; row O7): the keys sealed for it go too, and the
    // sharing side hears it left, before this press's first await.
    this.deviceLeft(phoneId);
    const invitesLeft = (this.fields().invites ?? []).length;
    const narrowed =
      wasConfirmed && (kept.length > 0 || invitesLeft > 0) && narrowPocketDoor(before, this.fields()) !== null;
    if (!narrowed) {
      // PHASE 378 (D17): forgotten only with nothing left that the door's
      // agreement still covers: no phone, no Mac and no open invite.
      if (kept.length === 0 && invitesLeft === 0) forgetPocketDoor();
    }
    await this.closeUnlessConfirmed();
    this.changed();
    return this.status();
  }

  /** A removed Mac's write marks go with it (D17, D40). */
  private forgetMarks(phoneId: string): void {
    for (const [session, mark] of [...this.marks]) {
      if (mark.device === phoneId) this.marks.delete(session);
    }
  }

  /**
   * A DEVICE REMOVE TOOK OUT (Phase 379, D25, D28; row O7): the release sealed
   * for it is dropped through the peer port, and every listener of the sharing
   * side is told its id. Keys it already fetched stay with it: nothing here can
   * reach another Mac. A port or listener that throws stops neither.
   */
  private deviceLeft(phoneId: string): void {
    try {
      this.deps.peer?.deviceRemoved(phoneId);
    } catch (err) {
      pocketLog.warn(`the peer port could not drop a release: ${err instanceof Error ? err.name : typeof err}`);
    }
    // PHASE 382 (D6): the files port drops what it queued for the device.
    try {
      this.deps.files?.deviceRemoved(phoneId);
    } catch (err) {
      pocketLog.warn(`the files port could not drop a device: ${err instanceof Error ? err.name : typeof err}`);
    }
    for (const listener of [...this.removedListeners]) {
      try {
        listener(phoneId);
      } catch (err) {
        pocketLog.warn(`a removal listener threw: ${err instanceof Error ? err.name : typeof err}`);
      }
    }
  }

  /** Withdraw the agreement. The door stops answering at once. */
  async forgetDoor(): Promise<PocketStatus> {
    forgetPocketDoor();
    await this.stop();
    return this.status();
  }

  /**
   * Open Tailscale's approval page, on a person's press. ONLY the URL the
   * start holds, and only after it is checked again: `https:` on exactly
   * `login.tailscale.com`, no port, no credentials. False when there is
   * nothing it will open.
   */
  async openApproval(): Promise<boolean> {
    const url = this.approvalUrl;
    if (this.funnelState !== 'approval' || url === null || !approvalOpens(url)) return false;
    await shell.openExternal(url);
    return true;
  }

  /**
   * One setup press (Phase 333.1, D12): ONE closed word, acted on only when
   * {@link setupActionsNow} lists it at this moment, and never under a harness
   * launch, so no probe opens his browser or his Tailscale or writes his
   * clipboard. Get Tailscale opens Tailscale's download page; Open Tailscale
   * opens the Tailscale app's bundle and answers whether it opened; Copy link
   * writes the held admin link after asking {@link approvalOpens} again,
   * spelled by {@link approvalCopyText} as every parser reads it (the 333.1
   * reverify). Nothing takes a URL or a path from the renderer.
   */
  async setupAction(input: unknown): Promise<boolean> {
    const action = setupActionOf(input);
    if (isHarnessLaunch(process.env)) return false;
    if (this.setupActionsNow(this.funnel.resolve()).includes(action)) {
      const seam = this.deps.setup ?? electronSetupSeam;
      switch (action) {
        case 'get-tailscale':
          await seam.openExternal(TAILSCALE_DOWNLOAD_PAGE);
          return true;
        case 'open-tailscale':
          return (await seam.openPath(TAILSCALE_APP_BUNDLE)) === '';
        case 'copy-admin-link': {
          // The held link, asked of approvalOpens again, and written as
          // approvalCopyText spells it, never as the program printed it: a
          // second person pastes it, and a backslash can name two hosts to two
          // parsers (the 333.1 reverify).
          const link = this.adminLink;
          if (link === null || !approvalOpens(link)) return false;
          const copied = approvalCopyText(link);
          if (copied === null) return false;
          seam.writeClipboard(copied);
          return true;
        }
      }
    }
    return false;
  }

  // -------------------------------------------------------------------------
  // The push (Phase 314)
  // -------------------------------------------------------------------------

  /**
   * Turn the alerts through Apple on or off.
   *
   * THE SWITCH IS A HASHED FIELD. Turning it ON moves the door's hash and the
   * door asks again; the confirm that follows is the person's, through
   * {@link confirmDoor}. Turning it OFF only takes away (Phase 333.12, D11):
   * when the door was confirmed before the press, main records the door with
   * the alerts off in the same press (`narrowPocketDoor`), so the door neither
   * closes nor restarts and a waiting route still waits. It stops the push at
   * once either way, because {@link pushDestinations} reads the switch first.
   */
  async setPushAlerts(on: boolean): Promise<PocketStatus> {
    let store: PocketStore | null;
    try {
      // A store to hold the switch, minted the way the pairing mints one. It
      // opens nothing and sends nothing.
      this.identityNow();
      store = this.readStore();
    } catch {
      store = null;
    }
    if (store === null || store.pushAlerts === on) return this.status();
    const before = this.fields();
    const wasConfirmed = pocketConfirmStatus(before).state === 'confirmed';
    if (!this.writeStore({ ...store, pushAlerts: on })) return this.status();
    // Off narrows in main, still before the first await; on asks as before.
    if (!on && wasConfirmed) narrowPocketDoor(before, this.fields());
    // A hashed field moved: a published door closes unless it is confirmed.
    // The store is written BEFORE this first await.
    await this.closeUnlessConfirmed();
    this.changed();
    return this.status();
  }

  /**
   * Where an alert may go RIGHT NOW, and it is usually nowhere.
   *
   * `[]` unless the switch is on AND the door's current fields are the ones a
   * person confirmed. It does not depend on the door being PUBLISHED: the push
   * reads the confirmed fields — the stored Tailscale facts when this run has
   * not read Tailscale — and never the socket.
   *
   * The answer carries the token and it is main's alone: it is never logged,
   * never broadcast and never in any answer to the renderer.
   */
  pushDestinations(): readonly PocketPushDestination[] {
    const store = this.readStore();
    if (store === null || !store.pushAlerts) return [];
    const fields = this.fields();
    if (pocketConfirmStatus(fields).state !== 'confirmed') return [];
    const dead = new Set(store.deadPushTokens);
    const out: PocketPushDestination[] = [];
    for (const phone of fields.phones) {
      // PHASE 377 (D14): a held device is never a push destination. Its
      // sessions' names go to Apple only for a phone he paired.
      if (phone.scope !== undefined) continue;
      if (phone.pushToken.length === 0 || phone.pushEnvironment === '') continue;
      const tokenDigest = pushTokenDigest(phone.pushToken);
      if (dead.has(tokenDigest)) continue;
      out.push({
        phoneId: phone.id,
        token: phone.pushToken,
        environment: phone.pushEnvironment,
        tokenDigest
      });
    }
    return out;
  }

  /**
   * Whether this Mac can send an alert at all (Phase 316.5, research 136): the
   * alerts switch is on, the door's fields are the ones a person confirmed,
   * and an Apple push key is kept. ALERTS ARE HIS ALONE: only the Mac that
   * holds the phone app's key can send, so a phone pairing with any other Mac
   * is never asked for alerts and never told to pair again for them.
   *
   * It reads the port's `keyId()`, which is a cache and never a read of the
   * key: `null` until the one lazy read has answered, and the sheet that
   * opens a pairing window has asked for it by then. `/pair`'s `pending`
   * answer says it, through the handler's `present` above.
   */
  alertsCanSend(): boolean {
    const store = this.readStore();
    if (store === null || !store.pushAlerts) return false;
    if (pocketConfirmStatus(this.fields()).state !== 'confirmed') return false;
    return (this.deps.alerts?.keyId() ?? null) !== null;
  }

  /**
   * Apple said this token is no longer good. Remember its digest so nothing is
   * ever sent to it again, across restarts, and change nothing else. THE HASH
   * DOES NOT MOVE, and a seal that cannot be written still drops it for this
   * run (Phase 314).
   */
  dropPushToken(tokenDigest: string): void {
    if (!isPushTokenDigest(tokenDigest)) return;
    const store = this.readStore();
    if (store === null || store.deadPushTokens.includes(tokenDigest)) return;
    const next: PocketStore = {
      ...store,
      deadPushTokens: [...store.deadPushTokens, tokenDigest].slice(-POCKET_DEAD_TOKEN_MEMORY)
    };
    writePocketStore(next);
    this.store = next;
    this.changed();
  }

  // -------------------------------------------------------------------------
  // The Apple push key (Phase 316.5, build/p3165/SPEC.md §5.2.2)
  // -------------------------------------------------------------------------

  /**
   * Choose the key, on a person's press. The port opens the panel, reads the
   * file and keeps it; this host holds none of it and is told only whether it
   * was kept. With no port there is nothing to choose.
   */
  async choosePushKey(sender: WebContents): Promise<PocketPushKeyResult> {
    const port = this.deps.alerts;
    if (port === undefined) return { kept: false, refusal: null };
    return port.chooseKey(sender);
  }

  /** Forget the kept key. Nothing moves in the door's hash: the key is not a hashed field. */
  async forgetPushKey(): Promise<PocketStatus> {
    await this.deps.alerts?.forgetKey();
    return this.status();
  }
}

/**
 * Register the sheet's channels.
 *
 * `handle` is THE typed invoke registrar and it already refuses any sender
 * Tortie did not create, so no check is repeated here.
 */
export function registerPocketIpc(ipc: IpcMain, host: PocketHost): void {
  handle(ipc, 'pocket:status', () => host.status());
  handle(ipc, 'pocket:setDoor', (_event, input) => host.setDoor(input));
  handle(ipc, 'pocket:setPushAlerts', (_event, input) =>
    host.setPushAlerts(switchOf(input))
  );
  handle(ipc, 'pocket:beginPairing', () => host.beginPairing());
  handle(ipc, 'pocket:cancelPairing', () => host.cancelPairing());
  handle(ipc, 'pocket:pairingState', () => host.pairing.view());
  handle(ipc, 'pocket:allowPhone', (_event, input) => host.allowPhone(input));
  handle(ipc, 'pocket:removePhone', (_event, phoneId) => host.removePhone(phoneId));
  handle(ipc, 'pocket:confirmDoor', (_event, input) => host.confirmDoor(input));
  handle(ipc, 'pocket:forgetDoor', () => host.forgetDoor());
  handle(ipc, 'pocket:openApproval', () => host.openApproval());
  handle(ipc, 'pocket:choosePushKey', (event) => host.choosePushKey(event.sender));
  handle(ipc, 'pocket:forgetPushKey', () => host.forgetPushKey());
  // Phase 333.1: the window's return, and one setup press by its word.
  handle(ipc, 'pocket:recheck', () => host.recheck());
  handle(ipc, 'pocket:setupAction', (_event, action) => host.setupAction(action));
}
