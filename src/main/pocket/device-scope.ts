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
}

/** The longest project path a scope holds, in UTF-16 units (D2). */
export const POCKET_SCOPE_PROJECT_MAX = 4096;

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

/** The keys a stored scope has, sorted: exactly these and no other. */
const SCOPE_KEYS = ['agent', 'level', 'project'] as const;

/**
 * D2: the scope, whole, or null. Only a plain object whose own keys are
 * exactly `agent`, `level` and `project`; `agent` exactly
 * {@link POCKET_DEVICE_AGENT}; `level` one of the two words; `project` a
 * string of 1 to {@link POCKET_SCOPE_PROJECT_MAX} UTF-16 units that starts
 * with `/` and holds no NUL. Anything else is null, and the row that carried
 * it is dropped whole by the store's reader, never read as a phone.
 */
export function pocketDeviceScopeOf(raw: unknown): PocketDeviceScope | null {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const keys = Object.keys(raw).sort();
  if (keys.length !== SCOPE_KEYS.length || keys.some((key, i) => key !== SCOPE_KEYS[i])) return null;
  const r = raw as Record<string, unknown>;
  const agent = r['agent'];
  const level = r['level'];
  const project = r['project'];
  if (agent !== POCKET_DEVICE_AGENT) return null;
  if (level !== 'read' && level !== 'read-write') return null;
  if (typeof project !== 'string') return null;
  if (project.length === 0 || project.length > POCKET_SCOPE_PROJECT_MAX) return null;
  if (!project.startsWith('/') || project.includes('\0')) return null;
  return Object.freeze({ project, level, agent: POCKET_DEVICE_AGENT });
}

/**
 * D7: the routes this device is served. For a phone (no scope) the door's
 * served set ITSELF, the same array, so nothing a phone is answered can move;
 * for a scoped device that set filtered by its level's one list, in the
 * door's order, so it is never wider than what the door serves.
 */
export function servedForDevice(
  doorServed: readonly PocketRouteId[],
  scope: PocketDeviceScope | undefined
): readonly PocketRouteId[] {
  if (scope === undefined) return doorServed;
  const level = POCKET_LEVEL_ROUTES[scope.level];
  return Object.freeze(doorServed.filter((id) => level.includes(id)));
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
