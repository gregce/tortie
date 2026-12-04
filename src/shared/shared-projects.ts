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
 *
 * PHASE 379 APPENDS (build/p379/SPEC.md §7.1): the flavor an invite shares, the
 * shared folder's name, and the three caps a release of builder keys is held
 * to. The predicates above do not move: an Orchestrator join's sessions, and on
 * his Mac the second Mac's sessions read back through the way back, are
 * `share:` ids like any other, and every verb still asks them first.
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

// ---------------------------------------------------------------------------
// PHASE 379 — Orchestrator (build/p379/SPEC.md §7.1). Appended; nothing above
// moves.
// ---------------------------------------------------------------------------

/**
 * What one invite shares (D13, D18). `sessions` is Phase 378's share, read and
 * hashed byte for byte as it was. `orchestrator` is his press on Share with
 * Mode set to Orchestrator: the joined Mac also keeps a copy of the project's
 * shared folder and may take in it, which the hashed line names. A field that
 * carries a flavor and is absent means `sessions`, so every record and answer a
 * build before this one wrote reads as a Sessions share and never wider.
 */
export type SharedFlavor = 'sessions' | 'orchestrator';

/**
 * The shared folder's name inside a project (D2): `<project>/.tortie-shared/`,
 * ignored by the project's own git. Tortie writes it and runs nothing from it
 * (D22, refusal 1); `gate:sharedfolder` reads every spawn against this name.
 */
export const SHARED_FOLDER_NAME = '.tortie-shared';

/** At most this many builder keys in one release (D24). */
export const SHARED_KEYS_MAX = 16;
/** At most this many bytes in one key's value (D24). A value is printable ASCII, so a byte is a character. */
export const SHARED_KEY_VALUE_MAX = 4_096;
/** At most this many bytes of values in one release, every key's together (D24). */
export const SHARED_KEYS_TOTAL_MAX = 8_192;

/**
 * Why a shared session's one button is drawn off in the session manager (D36):
 * it runs on another Mac, and only that Mac's own verbs reach it. Drawn as the
 * hover of End on a live row and of Restore on an ended one, the way an
 * unreachable row's End carries its reason.
 */
export const SHARED_SESSION_ELSEWHERE = 'This session is on another Mac.';
