/**
 * Shared Projects (Phase 378, build/p378/SPEC.md §6.1, D30, D32): the few names
 * both processes ask about a project and a session that live on ANOTHER Mac and
 * reach this one through that Mac's door, by a link he made.
 *
 * A JOINED project is a project in main's list whose `machineId` begins
 * `share:` (`share:<joinId>`), and each of its sessions has the id
 * `share:<joinId>:<the owner's own id>`. It is never in the manifest, it has no
 * folder on this Mac, and no ssh, tmux or file call may ever be aimed at it. So
 * every surface that would read a project's folder, and every main path that
 * would start or attach a process, asks one of the two predicates below FIRST
 * and does nothing for a shared target (D32). They test the prefix and nothing
 * else, because a shared id is made in one place (`src/main/sharing/sessions.ts`)
 * and a test that tried to parse it would be a second reading of it.
 *
 * `SharedLevel` is what the Mac that owns the sessions has let this one do:
 * `read` (the screen and its history) or `read-write` (the four writes, which
 * only his press in his Settings raises). It is Phase 377's `PocketDeviceLevel`
 * spelled again here on purpose: `src/shared` may not import `src/main`, and the
 * two must read the same two words (the door's answer carries the owner's word,
 * D31).
 */

/** Every shared project's machine id, and every shared session's id, begins with this. */
export const SHARED_MACHINE_PREFIX = 'share:';

/** True for a project's `machineId` (or a session's `machine.id`) that names a joined Mac's door. */
export function isSharedMachineId(id: string | null | undefined): boolean {
  return typeof id === 'string' && id.startsWith(SHARED_MACHINE_PREFIX);
}

/** True for a session id that names a session on a joined Mac. The same prefix, asked of a session id. */
export function isSharedSessionId(id: string): boolean {
  return typeof id === 'string' && id.startsWith(SHARED_MACHINE_PREFIX);
}

/** What the owner's Mac lets this one do: read, or read and write (Phase 377's two levels). */
export type SharedLevel = 'read' | 'read-write';

/** At most this many open invites on one door (D6, research 148 §3.8). */
export const SHARED_INVITES_MAX = 8;
