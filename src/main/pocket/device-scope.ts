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
 * row WITH a scope reaches the Claude Code sessions of one project on this
 * Mac, at one of two levels, and nothing else.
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
 * ## What this module does not do
 *
 * It is PURE: no file, no Electron, no clock, no log. It decides; the door,
 * the reads (`./device-routes.ts`) and the writes (`./device-writes.ts`) ask.
 */

import type { PocketRouteId } from '@shared/ipc/pocket';
import type { Session } from '@shared/types';
import { LOCAL_MACHINE_ID } from '@shared/workspace-target';

/** The one agent a scoped device reaches (D1): Claude Code's registry id. Never configurable. */
export const POCKET_DEVICE_AGENT = 'claude' as const;

/** The two levels, in his words "Read" and "Read and write". */
export type PocketDeviceLevel = 'read' | 'read-write';

/** A device's limits (D1). Absent on a phone. */
export interface PocketDeviceScope {
  /** The folder on THIS Mac, as `Session.projectPath` records it. */
  readonly project: string;
  readonly level: PocketDeviceLevel;
  readonly agent: typeof POCKET_DEVICE_AGENT;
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
 * exactly `agent`, `invite`, `level`, `project` and `routes`; `agent` exactly
 * {@link POCKET_DEVICE_AGENT}; `level` one of the two words; `project` a folder
 * {@link isPocketScopeProject} accepts; `routes` a stored copy
 * {@link pocketScopeRoutesOf} accepts; `invite` 32 lowercase hex. Anything
 * else is null, and the row that carried it is dropped whole by the store's
 * reader, never read as a phone. Phase 377's three-key scope is one of them.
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
  if (agent !== POCKET_DEVICE_AGENT) return null;
  if (level !== 'read' && level !== 'read-write') return null;
  if (!isPocketScopeProject(project)) return null;
  if (routes === null) return null;
  if (!isLowerHex(invite, 32)) return null;
  return Object.freeze({ project, level, agent: POCKET_DEVICE_AGENT, routes, invite });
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
 */
export function scopeRoutesFor(level: PocketDeviceLevel): readonly PocketRouteId[] {
  return Object.freeze([...POCKET_LEVEL_ROUTES[level]].sort());
}

/**
 * D15 (b): the scope a lowering writes, with no press: `read`, its stored
 * routes narrowed to the read list, every other key the same. A lowering only
 * takes away, so the door records it as a subtraction (`./pairing.ts`'s
 * `isPocketSubtraction` composes its expectation through this).
 */
export function loweredScopeOf(scope: PocketDeviceScope): PocketDeviceScope {
  const read = POCKET_LEVEL_ROUTES.read;
  return Object.freeze({
    project: scope.project,
    level: 'read',
    agent: POCKET_DEVICE_AGENT,
    routes: Object.freeze(scope.routes.filter((id) => read.includes(id))),
    invite: scope.invite
  });
}

/**
 * D16: the scope a raise writes, only through a person's press over the line
 * it draws: `read-write`, its stored routes the read-write list
 * ({@link scopeRoutesFor}), every other key the same.
 */
export function raisedScopeOf(scope: PocketDeviceScope): PocketDeviceScope {
  return Object.freeze({
    project: scope.project,
    level: 'read-write',
    agent: POCKET_DEVICE_AGENT,
    routes: scopeRoutesFor('read-write'),
    invite: scope.invite
  });
}

/**
 * D1: a listed session inside the scope. On this Mac (no `machine`, no
 * `machineGone`), its agent the scope's, its project the scope's folder by
 * `===`. A shell, another agent, another project or another machine is not.
 */
export function sessionInScope(session: Session, scope: PocketDeviceScope): boolean {
  return (
    session.machine === undefined &&
    session.machineGone === undefined &&
    session.agent === scope.agent &&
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
