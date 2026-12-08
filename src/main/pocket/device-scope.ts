/**
 * What a paired device may reach, when it is held to less than a phone
 * (Phase 377, build/p377/SPEC.md D1, D2, D7).
 *
 * ## A device with no scope is a phone
 *
 * Every stored device is a {@link import('./pairing').PocketPhoneFields} row.
 * A row with no `scope` is a phone and reaches everything the door serves,
 * exactly as before this phase: nothing here is asked for it, and
 * {@link servedForDevice} hands it back the very array the door served. A
 * row WITH a scope reaches the sessions its scope names (Claude Code's, since
 * Phase 380 every launchable agent's, and since Phase 380.1 every launchable
 * agent's and the folder's shell sessions: see "The agent" below) of one
 * project on this Mac, at one of two levels, and nothing else.
 *
 * ## The scope lives on this Mac, and the device never names it
 *
 * A scope is read only from the sealed store (`./pairing.ts`'s reader, under
 * the key `scopedPhones`), through {@link pocketDeviceScopeOf}, whole or not at
 * all. No query, header or body a device sends is ever read into one, and the
 * Mac that asks is never trusted to filter: every limit below is asked by the
 * Mac that owns the sessions.
 *
 * ## The project is a FOLDER, compared as it was recorded
 *
 * `project` is the folder as `Session.projectPath` records it, compared by
 * `===` and never folded, normalized, resolved or lower-cased: one spelling is
 * one scope (`conformance:samefolder` rule 23's principle). A folder, rather
 * than a project tab's id, because a tab closed and opened again gets a new id
 * and a share would end without anybody saying so (SPEC §14 Q1).
 *
 * ## The levels are ONE list each
 *
 * {@link POCKET_LEVEL_ROUTES} is the whole of what a level means, in the route
 * ledger's order, frozen. `read` is the six signed reads; `read-write` adds
 * `choose`, `say`, `keys` and `paste`. `start`, `end`, `remove`, `rename` and
 * `pair` are in neither, on his word of 2026-12-01 ("yeah leave those out").
 * A later change of mind is a change to that list and to nothing else.
 *
 * ## A scope carries the routes it was agreed over (Phase 378)
 *
 * Since Phase 378 a scope is written for the first time, by a join through an
 * invite (build/p378/SPEC.md D2, D9), and it holds FIVE keys: the folder, the
 * level and the agent as before, the `routes` it was agreed over, and the
 * `invite` it came through. `routes` is a sorted copy of the level's list as
 * it stood at the press that agreed to it, and the device is served the door's
 * set ∩ its level's list TODAY ∩ that stored copy ({@link servedForDevice}): a
 * later build that widens a level's list serves a joined device nothing new
 * until a person allows lines that say so, and one that narrows it narrows the
 * device at once (research 148 §3.3). Phase 377's three-key scope no longer
 * parses; no shipping store holds one (377 D16), so none is lost. The lowered
 * and raised scopes a person's press writes are composed here, once each
 * ({@link loweredScopeOf}, {@link raisedScopeOf}).
 *
 * ## An orchestrator's scope keeps its five keys (Phase 379)
 *
 * A Mac that joins by an Orchestrator link also takes in the folder's shared
 * folder through the door's peer table (`./door/table.ts`'s
 * `POCKET_PEER_ROUTES`, build/p379/SPEC.md D11, D12). Its scope is the same
 * five keys and the same hashed tuple: its stored `routes` are the level's list
 * and {@link POCKET_ORCHESTRATOR_ROUTES}, sorted, 14 at Read and write, inside
 * the 16. Three rules hold it, and a later round must not undo any of them:
 *
 *   - {@link servedForDevice} answers every route it answered before, exactly as
 *     before: the four are not phone routes, the door's served set never holds
 *     one, so the intersection drops them for every device.
 *   - {@link peerRoutesForDevice} is the ONE answer to "which peer routes does
 *     this device reach": the four ∩ its stored routes for a scope, none for a
 *     phone. Nothing reads a peer route from a level, so no level grants one.
 *   - {@link raisedScopeOf} and {@link loweredScopeOf} KEEP the stored peer
 *     routes, so a raise or a lowering never ends Orchestrator, and a lowering
 *     is still a subtraction (`./pairing.ts`'s `isPocketSubtraction` composes
 *     through it). For a scope with no peer route each answers what it answered
 *     before, byte for byte, so a Sessions device's hash never moves.
 *
 * 0.119.0's reader (this file at `68e59e0b`) reads such a scope WHOLE, because
 * its route ids are 1 to 16 lowercase letters, and hashes it equal, because
 * the tuple did not change; it serves it Read alone, its peer ids unknown
 * there and never served. A downgrade is never wider (D12).
 *
 * ## The agent is one of three literals (Phase 380, build/p380/SPEC.md D1 to
 * D7; Phase 380.1, build/p3801/SPEC.md D1 to D8)
 *
 * The scope's `agent` key holds exactly one of three values, asked by ONE
 * membership test ({@link isPocketDeviceAgent}, three `===`), and nothing else
 * parses:
 *
 *   - {@link POCKET_DEVICE_AGENT}, `'claude'`: Claude Code's sessions alone.
 *     Every scope written before Phase 380 holds it, and keeps it byte for
 *     byte, so its hash and his record do not move; every Orchestrator scope
 *     holds it, always.
 *   - {@link POCKET_EVERY_AGENT}, `'*'`: the sessions of every agent in the
 *     compiled launchable list (`../agents/registry`'s `LAUNCHABLE_AGENT_IDS`,
 *     which no configuration reaches), never a shell, an id an `agents.json`
 *     overlay alone holds, or an IDE capture row (Phase 346's start rule, his
 *     answer 7; refusal 5). 0.122.0 SHIPPED it with exactly that meaning, so
 *     links and Macs made under it exist, and it KEEPS that meaning: no shell,
 *     ever, whatever a later build adds (no silent widening, 380.1 D6). Only a
 *     join through a Sessions invite made by his press in 0.122.0 wrote one.
 *   - {@link POCKET_EVERY_AGENT_AND_SHELL}, `'*+shell'` (Phase 380.1, D1, D8):
 *     every agent `'*'` reaches AND a shell session (the agent `'shell'`,
 *     exactly) in the scope's folder on this Mac, as a paired phone reaches
 *     shells. Only a join through a Sessions invite made by his press since
 *     Phase 380.1 writes one (`./invites.ts`'s `draftNow`); nothing turns a
 *     `'claude'` or `'*'` Mac or open link into one: he removes it and shares
 *     again.
 *
 * Each is a VALUE of the existing key, never a sixth key and never the key's
 * absence, so a row that lost its key never reads wider, and no two stored
 * facts can contradict each other about one reach. Four rules hold them, and a
 * later round must not undo any of them:
 *
 *   - {@link pocketDeviceScopeOf} refuses ANY agent but {@link
 *     POCKET_DEVICE_AGENT} beside ANY peer route, so an Orchestrator scope
 *     claiming more than Claude Code is dropped whole at every read, and a
 *     literal a later round adds is refused there with no new line.
 *   - {@link sessionInScope}'s agent test ({@link agentInScope}) asks the
 *     compiled list and never compares a session's agent with the scope's, so a
 *     session whose agent were literally `'*'` or `'*+shell'` is outside; its
 *     `'*'` arm names no shell, and only its `'*+shell'` arm adds exactly
 *     `'shell'`.
 *   - {@link raisedScopeOf} and {@link loweredScopeOf} KEEP the stored agent: a
 *     level press never moves it.
 *   - ONE agent change is a subtraction, in ONE direction: `'*+shell'` lowered
 *     to `'*'` ({@link shellsTakenFrom}, which `./pairing.ts`'s
 *     `isPocketSubtraction` composes through). Never `'*'` to `'*+shell'`, never
 *     to or from `'claude'`. No press offers it yet: it is the door's statement
 *     that taking shells away needs no second Allow.
 *
 * 0.119.0 to 0.121.0 compare the agent with `'claude'` and drop a `'*'` row
 * whole, so a downgrade unpairs an every-agent Mac (its record reads `changed`
 * and asks one Allow) and is never wider (380 D7). 0.119.0 to 0.122.0 compare
 * it with fixed literals too and drop a `'*+shell'` row and invite whole, so a
 * downgrade to any of them unpairs a Mac that reached shells, the same way: its
 * record reads `changed`, the door publishes nothing until his Allow, and after
 * it that Mac is refused at the handshake (380.1 D7, measured at 0.122.0 and
 * 0.121.0 by build/p3801/shell-at).
 *
 * ## A Sessions scope may carry files (Phase 382)
 *
 * Since Phase 382 (build/p382/SPEC.md D1 to D5) a Sessions scope's or invite's
 * stored `routes` may also hold the five FILES routes ({@link
 * POCKET_FILES_ROUTES}: `changes`, `commit`, `file`, `log`, `tree`), through
 * which a joined Mac reads the folder's files and git history, read only: 11
 * routes at Read, 15 at Read and write, inside the 16, and still the same five
 * keys and the same hashed tuple. Five rules hold them, and a later round must
 * not undo any of them:
 *
 *   - Only a draft made with the box ticked composes them
 *     ({@link scopeRoutesFor}'s `files`, for a Sessions flavor alone), and a
 *     join copies an invite's routes; NO press, raise, lowering, boot pass or
 *     migration adds them to a scope or invite that lacked them (his ruling 1:
 *     no silent widening).
 *   - The readers ({@link pocketDeviceScopeOf}, the invite's, the join's check)
 *     refuse a row holding ANY of the five but not all five, or any of the five
 *     beside any Orchestrator route, whole.
 *   - {@link raisedScopeOf} and {@link loweredScopeOf} KEEP them, as they keep
 *     the Orchestrator's four; a lowering keeping them is still a subtraction.
 *   - {@link peerRoutesForDevice} answers the four ∩ stored ∪ the five ∩ stored,
 *     none for a phone, and {@link postedPeerRoutesOf} is the ONE composer of
 *     what the door process may forward.
 *   - {@link servedForDevice} never serves one: the door's served set holds no
 *     files id, so a Sessions device's phone reads are exactly as before.
 *
 * 0.123.0's reader reads such a scope whole (its ids are lowercase letters and
 * there are at most 16) and hashes it equal, and serves that Mac its sessions
 * alone: narrower, never wider (research 150 O24).
 *
 * ## What this module does not do
 *
 * It is PURE: no file, no Electron, no clock, no log. It decides; the door,
 * the reads (`./device-routes.ts`) and the writes (`./device-writes.ts`) ask.
 */

import type { PocketRouteId } from '@shared/ipc/pocket';
import type { SharedFlavor } from '@shared/shared-projects';
import type { AgentKind, LaunchableAgentId, Session } from '@shared/types';
import { LOCAL_MACHINE_ID } from '@shared/workspace-target';
import { LAUNCHABLE_AGENT_IDS } from '../agents/registry';
import { POCKET_FILES_ROUTE_IDS, POCKET_PEER_ROUTE_IDS, type PocketPeerRouteId } from './door/table';

/** Claude Code's registry id (D1): a scope's agent before Phase 380, and every Orchestrator scope's. Never configurable. */
export const POCKET_DEVICE_AGENT = 'claude' as const;

/** PHASE 380 (build/p380/SPEC.md D1): every launchable agent's sessions. A Sessions scope's or invite's alone. */
export const POCKET_EVERY_AGENT = '*' as const;

/**
 * PHASE 380.1 (build/p3801/SPEC.md D1): every launchable agent's sessions AND the
 * folder's shell sessions. A Sessions scope's or invite's alone.
 */
export const POCKET_EVERY_AGENT_AND_SHELL = '*+shell' as const;

/** The three agent literals a scope or an invite may hold (Phase 380, D1; 380.1 D1); nothing else parses. */
export type PocketDeviceAgent = typeof POCKET_DEVICE_AGENT | typeof POCKET_EVERY_AGENT | typeof POCKET_EVERY_AGENT_AND_SHELL;

/**
 * PHASE 380.1 (D1): one of the three literals, by `===`, and nothing else. The
 * ONE membership test the scope's reader, the invite's reader and the join's
 * check (`./pairing.ts`) ask, so the three can never disagree on what parses.
 */
export function isPocketDeviceAgent(value: unknown): value is PocketDeviceAgent {
  return value === POCKET_DEVICE_AGENT || value === POCKET_EVERY_AGENT || value === POCKET_EVERY_AGENT_AND_SHELL;
}

/**
 * PHASE 380.1 (D8): a shell session's agent, the literal `AgentKind` gives it.
 * Declared ONCE, here, and not exported: only {@link agentInScope}'s
 * `'*+shell'` arm names it.
 */
const SHELL_SESSION_AGENT: Extract<AgentKind, 'shell'> = 'shell';

/** The two levels, in his words "Read" and "Read and write". */
export type PocketDeviceLevel = 'read' | 'read-write';

/** A device's limits (D1). Absent on a phone. */
export interface PocketDeviceScope {
  /** The folder on THIS Mac, as `Session.projectPath` records it. */
  readonly project: string;
  readonly level: PocketDeviceLevel;
  /**
   * {@link POCKET_DEVICE_AGENT}, since Phase 380 {@link POCKET_EVERY_AGENT}, or
   * since Phase 380.1 {@link POCKET_EVERY_AGENT_AND_SHELL} (D1).
   */
  readonly agent: PocketDeviceAgent;
  /**
   * PHASE 378 (build/p378/SPEC.md D2): the routes a person's press agreed to
   * for this device, sorted, at most {@link POCKET_SCOPE_ROUTES_MAX}: a copy of
   * its level's list as that press read it. Intersected, never trusted alone
   * ({@link servedForDevice}). A route id this build does not have may be here,
   * written by a later build; it is never served, because the door's set never
   * holds it.
   */
  readonly routes: readonly PocketRouteId[];
  /** PHASE 378 (D2): the id of the invite this device joined through, 32 lowercase hex. */
  readonly invite: string;
}

/** The longest project path a scope holds, in UTF-16 units (D2). */
export const POCKET_SCOPE_PROJECT_MAX = 4096;

/** The most routes a stored scope holds (Phase 378, D2). */
export const POCKET_SCOPE_ROUTES_MAX = 16;

/**
 * D7: ONE declared list per level, frozen literals, in the route ledger's
 * order (`./route-ledger.ts`). Nothing else says what a level serves.
 */
export const POCKET_LEVEL_ROUTES: Readonly<Record<PocketDeviceLevel, readonly PocketRouteId[]>> = Object.freeze({
  read: Object.freeze<readonly PocketRouteId[]>(['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback']),
  'read-write': Object.freeze<readonly PocketRouteId[]>([
    'blocked',
    'session',
    'turns',
    'sessions',
    'screen',
    'scrollback',
    'choose',
    'say',
    'keys',
    'paste'
  ])
});

/**
 * PHASE 379 (build/p379/SPEC.md D12): the peer routes an Orchestrator join's
 * stored scope carries beside its level's list, sorted: the door's peer table
 * (`./door/table.ts`'s `POCKET_PEER_ROUTE_IDS`) and nothing else. Never a
 * level's: no level grants one, and {@link servedForDevice} never serves one.
 */
export const POCKET_ORCHESTRATOR_ROUTES: readonly string[] = Object.freeze(['answer', 'hold', 'propose', 'pull']);

/**
 * PHASE 382 (build/p382/SPEC.md D2): the five files routes a Sessions scope or
 * invite made with the box carries beside its level's list, sorted: the door's
 * `POCKET_FILES_ROUTE_IDS` and nothing else. Never a level's, never an
 * Orchestrator's, and never served as a phone route ({@link servedForDevice}).
 */
export const POCKET_FILES_ROUTES: readonly string[] = Object.freeze(['changes', 'commit', 'file', 'log', 'tree']);

/** The keys a stored scope has, sorted: exactly these and no other (Phase 378, D2). */
const SCOPE_KEYS = ['agent', 'invite', 'level', 'project', 'routes'] as const;

/** A route id as a stored scope may spell one (D2): 1 to 16 lowercase letters. */
const SCOPE_ROUTE_ID = /^[a-z]{1,16}$/;

/**
 * Is this `length` lowercase hex? Written as a length and a character class
 * rather than one fixed-width hex pattern, which is the hook server's
 * token-in-a-path matcher `conformance:pocket` A2 refuses anywhere in this
 * domain (as `./pairing.ts`'s `isPushTokenDigest` is). An invite's id (D1) is
 * 32 of them, a device's id 32, a record's hash 64.
 */
export function isLowerHex(value: unknown, length: number): value is string {
  return typeof value === 'string' && value.length === length && /^[0-9a-f]+$/.test(value);
}

/**
 * A folder a scope may name (D2): a string of 1 to
 * {@link POCKET_SCOPE_PROJECT_MAX} UTF-16 units that starts with `/` and holds
 * no NUL. One rule, asked by the scope's reader and by the invite that will
 * write one (`./invites.ts`), so an invite never names a folder its join could
 * not hold.
 */
export function isPocketScopeProject(project: unknown): project is string {
  return (
    typeof project === 'string' &&
    project.length > 0 &&
    project.length <= POCKET_SCOPE_PROJECT_MAX &&
    project.startsWith('/') &&
    !project.includes('\0')
  );
}

/**
 * D2: a stored copy of routes, whole, or null: an array of at most
 * {@link POCKET_SCOPE_ROUTES_MAX} route ids, each 1 to 16 lowercase letters,
 * in strictly ascending order (sorted, so no repeat). Tortie writes it sorted,
 * so one that is not was not written by Tortie. Answered frozen.
 */
export function pocketScopeRoutesOf(raw: unknown): readonly PocketRouteId[] | null {
  if (!Array.isArray(raw) || raw.length > POCKET_SCOPE_ROUTES_MAX) return null;
  const out: string[] = [];
  for (const id of raw as readonly unknown[]) {
    if (typeof id !== 'string' || !SCOPE_ROUTE_ID.test(id)) return null;
    const last = out[out.length - 1];
    if (last !== undefined && !(last < id)) return null;
    out.push(id);
  }
  return Object.freeze(out as PocketRouteId[]);
}

/**
 * D2: the scope, whole, or null. Only a plain object whose own keys are
 * exactly `agent`, `invite`, `level`, `project` and `routes`; `agent` one of
 * the three literals {@link isPocketDeviceAgent} accepts (Phase 380, D1;
 * Phase 380.1, D1), and anything but {@link POCKET_DEVICE_AGENT} never beside a
 * peer route (380 D2, 380.1 D2); `level` one of the two words;
 * `project` a folder {@link isPocketScopeProject} accepts; `routes` a stored
 * copy {@link pocketScopeRoutesOf} accepts; `invite` 32 lowercase hex.
 * Anything else is null, and the row that carried it is dropped whole by the
 * store's reader, never read as a phone. Phase 377's three-key scope is one of
 * them.
 */
export function pocketDeviceScopeOf(raw: unknown): PocketDeviceScope | null {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const keys = Object.keys(raw).sort();
  if (keys.length !== SCOPE_KEYS.length || keys.some((key, i) => key !== SCOPE_KEYS[i])) return null;
  const r = raw as Record<string, unknown>;
  const agent = r['agent'];
  const level = r['level'];
  const project = r['project'];
  const routes = pocketScopeRoutesOf(r['routes']);
  const invite = r['invite'];
  if (!isPocketDeviceAgent(agent)) return null;
  if (level !== 'read' && level !== 'read-write') return null;
  if (!isPocketScopeProject(project)) return null;
  if (routes === null) return null;
  if (!isLowerHex(invite, 32)) return null;
  // PHASE 380 (D2), 380.1 (D2): Orchestrator stays Claude Code's. ANY agent
  // but Claude Code beside even one peer route is refused whole, so no store
  // can make an Orchestrator scope that reaches more, and a later literal is
  // refused here with no new line.
  if (agent !== POCKET_DEVICE_AGENT && holdsAnyOrchestratorRoute(routes)) return null;
  // PHASE 382 (D2): the files routes all five or none, and never beside an
  // Orchestrator route.
  if (!filesRoutesWhole(routes)) return null;
  // The literal read, never a re-derived one (D2).
  return Object.freeze({ project, level, agent, routes, invite });
}

/**
 * D7, and D2 since Phase 378: the routes this device is served. For a phone
 * (no scope) the door's served set ITSELF, the same array, so nothing a phone
 * is answered can move; for a scoped device that set filtered by its level's
 * one list AS ITS STORED COPY NARROWS IT, in the door's order, so it is never
 * wider than what the door serves, than what its level means today, or than
 * what a person's press agreed to.
 */
export function servedForDevice(
  doorServed: readonly PocketRouteId[],
  scope: PocketDeviceScope | undefined
): readonly PocketRouteId[] {
  if (scope === undefined) return doorServed;
  // The level's list as this device's stored copy narrows it (D2): a route
  // that list holds today and the press never read waits for a press.
  const agreed = scope.routes;
  const level = POCKET_LEVEL_ROUTES[scope.level].filter((id) => agreed.includes(id));
  return Object.freeze(doorServed.filter((id) => level.includes(id)));
}

/**
 * The stored copy a press writes for a level (D2): the level's one list,
 * sorted, frozen. The invite's routes ({@link POCKET_LEVEL_ROUTES}`.read`'s)
 * and a raise's are composed here and nowhere else.
 *
 * PHASE 379 (build/p379/SPEC.md D12, D13): an Orchestrator invite's copy is the
 * level's list ∪ {@link POCKET_ORCHESTRATOR_ROUTES}, sorted. With no flavor, or
 * `sessions`, it is the level's list alone, the array it always was.
 */
export function scopeRoutesFor(level: PocketDeviceLevel, flavor?: SharedFlavor, files?: boolean): readonly PocketRouteId[] {
  // PHASE 382 (D3): the five files routes for a Sessions copy alone, and only
  // when `files` is exactly `true`; an Orchestrator copy never holds them.
  const withFiles = files === true && flavor !== 'orchestrator';
  const routes: readonly string[] =
    flavor === 'orchestrator'
      ? [...POCKET_LEVEL_ROUTES[level], ...POCKET_ORCHESTRATOR_ROUTES]
      : withFiles
        ? [...POCKET_LEVEL_ROUTES[level], ...POCKET_FILES_ROUTES]
        : POCKET_LEVEL_ROUTES[level];
  return Object.freeze([...routes].sort() as PocketRouteId[]);
}

/** Is this stored route id one of the five files routes (Phase 382, D2)? */
function isFilesRoute(id: string): boolean {
  return POCKET_FILES_ROUTES.includes(id);
}

/**
 * PHASE 382 (D2): does this stored copy of routes hold EVERY one of the five
 * files routes? The ONE spelling of "this share includes files and history",
 * asked of a scope, an invite, the lines a person reads and the status rows.
 */
export function holdsFilesRoutes(routes: readonly string[]): boolean {
  return POCKET_FILES_ROUTES.every((id) => routes.includes(id));
}

/** PHASE 382 (D2): does this stored copy of routes hold ANY of the five files routes? */
export function holdsAnyFilesRoute(routes: readonly string[]): boolean {
  return routes.some((id) => isFilesRoute(id));
}

/**
 * PHASE 382 (D2): may a stored copy of routes be read whole, as far as the files
 * routes go? None of the five; or all five and no Orchestrator route. ANY of
 * the five without all of them, or beside any of the four, is refused, so a
 * half-files row or a files Orchestrator row cannot slip through. Asked by the
 * scope's reader, the invite's reader and the join's check (`./pairing.ts`).
 */
export function filesRoutesWhole(routes: readonly string[]): boolean {
  if (!holdsAnyFilesRoute(routes)) return true;
  return holdsFilesRoutes(routes) && !holdsAnyOrchestratorRoute(routes);
}

/** Is this stored route id one of the peer table's (D12)? */
function isOrchestratorRoute(id: string): boolean {
  return POCKET_ORCHESTRATOR_ROUTES.includes(id);
}

/**
 * PHASE 380 (build/p380/SPEC.md D2): does this stored copy of routes hold ANY
 * of the four peer routes? Asked beside any agent but {@link
 * POCKET_DEVICE_AGENT} (380.1 D2) by the scope's reader, the invite's reader
 * and the join's check (`./pairing.ts`), each of which refuses that agent beside
 * even one, so an Orchestrator scope or invite is Claude Code's whatever a
 * store says. ANY rather than
 * {@link holdsOrchestratorRoutes}'s EVERY, so a half-Orchestrator row cannot
 * slip through either.
 */
export function holdsAnyOrchestratorRoute(routes: readonly string[]): boolean {
  return routes.some((id) => isOrchestratorRoute(id));
}

/**
 * D12: a level's stored copy with the scope's own peer routes KEPT, sorted,
 * frozen. A scope that holds none is answered `levelRoutes` itself, so a
 * Sessions device's raise writes exactly the copy it wrote before this phase.
 */
function withKeptPeerRoutes(levelRoutes: readonly PocketRouteId[], scope: PocketDeviceScope): readonly PocketRouteId[] {
  // PHASE 382 (D2): the five files routes are kept beside the four.
  const kept = scope.routes.filter((id) => isOrchestratorRoute(id) || isFilesRoute(id));
  if (kept.length === 0) return levelRoutes;
  return Object.freeze([...levelRoutes, ...kept].sort());
}

/**
 * D15 (b): the scope a lowering writes, with no press: `read`, its stored
 * routes narrowed to the read list, every other key the same. A lowering only
 * takes away, so the door records it as a subtraction (`./pairing.ts`'s
 * `isPocketSubtraction` composes its expectation through this).
 *
 * PHASE 379 (D12): the stored peer routes are KEPT, because a lowering takes
 * the four writes away and never the shared folder: Orchestrator ends only by
 * Remove. A scope with none narrows exactly as before.
 *
 * PHASE 380 (D6): the stored agent is KEPT. A lowering of an every-agent Mac
 * stays every agent's, so it is still a subtraction; it never narrows to
 * Claude Code with no word. A `'*+shell'` Mac lowered keeps its shells (380.1
 * D6): taking them away is {@link shellsTakenFrom}'s, never a level's.
 */
export function loweredScopeOf(scope: PocketDeviceScope): PocketDeviceScope {
  const read = POCKET_LEVEL_ROUTES.read;
  return Object.freeze({
    project: scope.project,
    level: 'read',
    agent: scope.agent,
    routes: Object.freeze(scope.routes.filter((id) => read.includes(id) || isOrchestratorRoute(id) || isFilesRoute(id))),
    invite: scope.invite
  });
}

/**
 * D16: the scope a raise writes, only through a person's press over the line
 * it draws: `read-write`, its stored routes the read-write list
 * ({@link scopeRoutesFor}), every other key the same.
 *
 * PHASE 379 (D12): with its stored peer routes KEPT ({@link withKeptPeerRoutes}),
 * so a raise never ends Orchestrator; a scope with none is raised exactly as
 * before.
 *
 * PHASE 380 (D6): the stored agent is KEPT. A raise of a Claude Code Mac stays
 * Claude Code's: no level press ever widens which agents a Mac reaches.
 */
export function raisedScopeOf(scope: PocketDeviceScope): PocketDeviceScope {
  return Object.freeze({
    project: scope.project,
    level: 'read-write',
    agent: scope.agent,
    routes: withKeptPeerRoutes(scopeRoutesFor('read-write'), scope),
    invite: scope.invite
  });
}

/**
 * PHASE 380.1 (build/p3801/SPEC.md D5): the scope with its shells taken away,
 * `'*+shell'` lowered to `'*'`, every other key the same; any other scope is
 * answered as it is. The ONE composer of the one agent change that is a
 * subtraction (`./pairing.ts`'s `isPocketSubtraction`, shape (c), composes its
 * expectation through it), and only in that direction: nothing here, or
 * anywhere, composes `'*'` to `'*+shell'`. No press calls it in Phase 380.1.
 */
export function shellsTakenFrom(scope: PocketDeviceScope): PocketDeviceScope {
  if (scope.agent !== POCKET_EVERY_AGENT_AND_SHELL) return scope;
  return Object.freeze({
    project: scope.project,
    level: scope.level,
    agent: POCKET_EVERY_AGENT,
    routes: scope.routes,
    invite: scope.invite
  });
}

/**
 * PHASE 379 (D12, D13): does this stored copy of routes hold every one of the
 * four peer routes? The ONE spelling of "Orchestrator", asked of a device's
 * scope ({@link isOrchestratorScope}), of an invite (`./invites.ts`) and of the
 * lines a person reads (`./pairing.ts`), so the three can never disagree.
 */
export function holdsOrchestratorRoutes(routes: readonly string[]): boolean {
  return POCKET_ORCHESTRATOR_ROUTES.every((id) => routes.includes(id));
}

/**
 * PHASE 379 (D12): is this an Orchestrator join's scope, every one of the four
 * peer routes stored? A phone (no scope) and a Sessions device are not.
 */
export function isOrchestratorScope(scope: PocketDeviceScope | undefined): boolean {
  return scope !== undefined && holdsOrchestratorRoutes(scope.routes);
}

/** None, frozen: a phone's peer routes, and a Sessions device's. */
const NO_PEER_ROUTES: readonly PocketPeerRouteId[] = Object.freeze([]);

/**
 * PHASE 379 (D12): the peer routes THIS device reaches, in the peer table's
 * order: the four ∩ its stored routes for a scope, NONE for a phone. The one
 * answer `../peer-server.ts` asks, before the port and again after it. A stored
 * route is the door's own record of what his press agreed to; nothing a device
 * sends is read into it.
 */
export function peerRoutesForDevice(scope: PocketDeviceScope | undefined): readonly PocketPeerRouteId[] {
  if (scope === undefined) return NO_PEER_ROUTES;
  const stored: readonly string[] = scope.routes;
  // PHASE 382 (D5): the four ∩ stored, then the five files routes, in the
  // peer table's order, and those only when ALL five are stored: a scope
  // holding some of them never parses, and is never served one here either.
  return Object.freeze([
    ...POCKET_PEER_ROUTE_IDS.filter((id) => isOrchestratorRoute(id) && stored.includes(id)),
    ...(holdsFilesRoutes(stored) ? POCKET_FILES_ROUTE_IDS.filter((id) => isFilesRoute(id)) : [])
  ]);
}

/**
 * PHASE 382 (build/p382/SPEC.md D5): THE PEER SET the door process may forward,
 * the ONE composer `./ipc.ts`'s `peerRoutes()` asks: the Orchestrator's four
 * while a held device or an open invite holds all four AND a peer port was
 * composed, then the five files routes while a held device or an open invite
 * holds all five AND a files port was composed, in the peer table's order. A
 * door with neither posts nothing, as before this phase. What ONE device
 * reaches is narrower ({@link peerRoutesForDevice}).
 */
export function postedPeerRoutesOf(
  fields: { phones: readonly { scope?: PocketDeviceScope }[]; invites?: readonly { routes: readonly string[] }[] },
  ports: { peer: boolean; files: boolean }
): readonly PocketPeerRouteId[] {
  const invites = fields.invites ?? [];
  const orchestrator =
    ports.peer &&
    (fields.phones.some((phone) => isOrchestratorScope(phone.scope)) ||
      invites.some((invite) => holdsOrchestratorRoutes(invite.routes)));
  const files =
    ports.files &&
    (fields.phones.some((phone) => phone.scope !== undefined && holdsFilesRoutes(phone.scope.routes)) ||
      invites.some((invite) => holdsFilesRoutes(invite.routes)));
  const set: PocketPeerRouteId[] = [];
  if (orchestrator) set.push(...POCKET_PEER_ROUTE_IDS);
  if (files) set.push(...POCKET_FILES_ROUTE_IDS);
  return Object.freeze(set);
}

/**
 * PHASE 380.1 (build/p3801/SPEC.md D8): is a session's agent inside a scope's
 * agent? For {@link POCKET_DEVICE_AGENT} exactly Claude Code, as before Phase
 * 380; for {@link POCKET_EVERY_AGENT} one of the compiled `LAUNCHABLE_AGENT_IDS`
 * and NEVER a shell, exactly as 0.122.0 answered it; for {@link
 * POCKET_EVERY_AGENT_AND_SHELL} that, or exactly {@link SHELL_SESSION_AGENT}.
 * ONE `LAUNCHABLE_AGENT_IDS.includes(` call, and no arm compares the session's
 * agent with the scope's own literal.
 */
function agentInScope(agent: string, scopeAgent: PocketDeviceAgent): boolean {
  if (scopeAgent === POCKET_DEVICE_AGENT) return agent === POCKET_DEVICE_AGENT;
  const launchable = LAUNCHABLE_AGENT_IDS.includes(agent as LaunchableAgentId);
  if (scopeAgent === POCKET_EVERY_AGENT) return launchable;
  return launchable || agent === SHELL_SESSION_AGENT;
}

/**
 * D1: a listed session inside the scope. On this Mac (no `machine`, no
 * `machineGone`), its project the scope's folder by `===`, and its agent
 * inside the scope's agent ({@link agentInScope}): Claude Code alone, every
 * compiled launchable agent (Phase 380, D5), or those and a shell session
 * (Phase 380.1, D8). An overlay-only id, an IDE capture row, a session whose
 * agent is one of the scope's own literals, another project or another machine
 * (a shell there included) is not.
 */
export function sessionInScope(session: Session, scope: PocketDeviceScope): boolean {
  return (
    session.machine === undefined &&
    session.machineGone === undefined &&
    agentInScope(session.agent, scope.agent) &&
    session.projectPath === scope.project
  );
}

/**
 * A project row inside the scope: its folder the scope's by `===`, on this Mac
 * (no `machineId`, or {@link LOCAL_MACHINE_ID}). The blocked read names
 * projects from these rows.
 */
export function projectInScope(project: { path: string; machineId?: string }, scope: PocketDeviceScope): boolean {
  return (
    project.path === scope.project && (project.machineId === undefined || project.machineId === LOCAL_MACHINE_ID)
  );
}
