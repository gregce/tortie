/**
 * The closed route table (Phase 313), MOVED HERE BYTE FOR BYTE by Phase 330
 * (build/p330/SPEC.md §4.6) so the door process can refuse a path that is not
 * a route before main is told anything. `../routes.ts` re-exports all three
 * names, so no importer moved, and `conformance:pocket` R1 and R4 read the
 * table here. R4's membership sha256 did not move then; Phase 317 moved it on
 * purpose by the `end` row below, Phase 318 by its `choose` and `say` rows, and
 * Phase 316.7 by the read row `sessions` (build/p3167/SPEC.md §3 row 1),
 * Phase 337 by the read row `screen` and the write row `keys`
 * (build/p337/SPEC.md §5.1, D1), Phase 337.1 by the read row
 * `scrollback` (build/p3371/SPEC.md §5.1, D1), Phase 346 by the write
 * row `start` (build/p346/SPEC.md D1), Phase 348 by the write rows
 * `remove` and `paste` (build/p348/SPEC.md D26), and Phase 349 by the write
 * row `rename` (build/p349/SPEC.md §4.1, §2.4).
 *
 * ## Closed means closed
 *
 * {@link POCKET_ROUTES} is every route this door has. There is no default, no
 * wildcard, no prefix match and no fall-through: {@link matchPocketRoute}
 * compares a method and a path for EQUALITY against this list and answers null
 * for everything else. A path that is not in the list does not exist, and the
 * door refuses it before it reads a byte of body.
 *
 * It imports one TYPE from the contract and nothing else, because the door
 * process may import nothing but Node's `net`, `tls`, `http` and `crypto`,
 * `src/shared/` and `./` (`conformance:pocket` W2).
 *
 * ## The peer table is a table of its own (Phase 379, build/p379/SPEC.md D11)
 *
 * {@link POCKET_PEER_ROUTES} holds the four routes a Mac that joined as an
 * orchestrator speaks to this door with: `hold`, `pull`, `propose` and
 * `answer`. They are NOT rows of {@link POCKET_ROUTES} and their ids are NOT
 * `PocketRouteId`s, on purpose: since Phase 333.12 every row of the phone's
 * table is PROPOSED to every person's Phone page and served to every phone once
 * allowed, and these four are never a phone's. So no peer id is in the
 * contract's route ids, the route ledger, an allowed set, a proposal, a confirm
 * line or a frozen set, and a phone's Allow, Phone page and wire do not move.
 * The door process forwards a peer route only while main's posted `peer` set
 * names it (`./listener.ts`), main posts that set non-empty only while a held
 * device or an open invite carries them in its stored scope
 * (`../device-scope.ts`), and main answers a peer request through
 * `../peer-server.ts` alone. Closed the same way the phone's table is: frozen,
 * matched by equality on the method and the path, and nothing else.
 */

import type { PocketRouteId } from '@shared/ipc/pocket';

export interface PocketRoute {
  readonly id: PocketRouteId;
  readonly method: 'GET' | 'POST';
  /** The exact path. No parameter, no prefix, no wildcard. */
  readonly path: string;
  /**
   * True when answering this route changes nothing on this Mac.
   *
   * A ROW WITH `reads: false` IS A WRITE, AND THE SET OF WRITES IS CLOSED
   * (Phase 317, build/p317/SPEC.md §5.3.1; Phase 318, build/p318/SPEC.md
   * §5.1.1; Phase 337, build/p337/SPEC.md §5.1; Phase 346, build/p346/SPEC.md
   * D1; Phase 348, build/p348/SPEC.md D26; Phase 349, build/p349/SPEC.md
   * §4.1): exactly `end`, `choose`, `say`, `keys`, `start`, `remove`, `paste`
   * and `rename`, each a `POST` that is signed,
   * alive outside any window, takes no query string and has its own body cap
   * (`./limits.ts`). `build/conformance-pocket.mjs` R2 and X1 read it. The field is what makes adding a write a visible edit to this
   * table rather than a quiet change inside a handler, and a write's body is
   * parsed in main by `../writes.ts` alone, never here.
   */
  readonly reads: boolean;
  /** Alive only inside a pairing window a person opened. */
  readonly windowOnly: boolean;
  /** Whether the request must carry a signature from an allowed phone. */
  readonly signed: boolean;
}

/**
 * Every route this door has.
 *
 * IT IS FROZEN, and that is not decoration. A closed table a later round can
 * `push` onto at run time is not a closed table, and "the route table is closed"
 * is one of this phase's promises rather than one of its comments. The freeze is
 * what makes the promise hold against code nobody has written yet.
 *
 * `pair` is the one route that is not signed, because a phone that has not
 * paired yet has no key to sign with. It is sealed instead, under a key derived
 * from the one-shot secret in the QR, and it is dead outside the window — so
 * for almost all of the door's life it is not a route at all.
 *
 * `sessions` is the Sessions tab's read (Phase 316.7, build/p3167/SPEC.md
 * §6.2): a signed `GET` whose query names what to show and how, and nothing a
 * person typed (D3, D14).
 *
 * `end` is the first write (Phase 317, build/p317/SPEC.md §5.3.1): a signed
 * `POST` alive outside any window. The session id rides in the signed BODY,
 * never in the path or a query, so the table stays a set of exact strings and
 * the signature covers everything the write says.
 *
 * `choose` and `say` are the reply's two writes (Phase 318, build/p318/SPEC.md
 * §5.1.1, D1), in the same shape and to the same one write path in main
 * (`../writes.ts`) and its ledger: a press on a numbered question main
 * offered, and one message. Their bodies, the question id and the words
 * included, ride in the signed body too.
 *
 * `screen` is the Screen's read (Phase 337, build/p337/SPEC.md §5.1, D1, D2):
 * a signed `GET` whose query names one session and, optionally, the revision
 * the phone already holds, so main may hold it as a long poll inside the
 * door's answer timer. It changes nothing on this Mac and sizes nothing (D7).
 *
 * `keys` is the Screen's write (Phase 337, build/p337/SPEC.md §5.1, D1, D17):
 * a signed `POST` alive outside any window, in the same shape as the reply's
 * two writes and through the same one write path (`../writes.ts`) and ledger.
 * The keys, the question id and the window's mark ride in the signed body.
 *
 * `scrollback` is one page of the Screen's history (Phase 337.1,
 * build/p3371/SPEC.md §5.1, D1, D7): a signed `GET` whose query names one
 * session and the rows it wants by their index from the oldest line tmux
 * holds. Its own row and never a range on `screen`, because a page is a
 * one-shot read that is never held and must not share the long poll's
 * watcher, slot or floor; and its own id, so the Allow line names the new
 * read and the person who allows the phone sees that it can now read what a
 * session printed before. It changes nothing on this Mac and sizes nothing.
 *
 * `start` is the phone's one way to make a session (Phase 346,
 * build/p346/SPEC.md D1, D6, D12): a signed `POST` alive outside any window,
 * through the same one write path (`../writes.ts`) and ledger. Its body names a
 * project main offered and an agent installed where it lives, and nothing
 * else: no path, flag, name or login. The session is made by the Mac's own one
 * guarded create, outside this domain, and the Mac names it; a name typed in
 * New session goes AFTER it, as one `rename` to the id the start answered
 * (Phase 349, build/p349/SPEC.md D2), so the start's body never grows. The
 * offer rides `/v1/sessions` as an optional key rather than a second read, so
 * the "+" and the sheet can never disagree. It waits for the Allow whose lines
 * name it (Phase 333.12).
 *
 * `remove` and `paste` are the Remove and the paste (Phase 348,
 * build/p348/SPEC.md §4.2, §4.6, D26 to D29), appended after `start` in that
 * order: each a signed `POST` alive outside any window, through the same one
 * write path (`../writes.ts`) and ledger. `remove`'s body names one session
 * and a write id, and nothing else (no batch: no Mac batch removes); `paste`'s
 * names one session, the text, and the question id and the window's mark of
 * the picture it was sent against, the keys body's lock. Each waits for its
 * own Allow, and one Allow serves both (Phase 333.12).
 *
 * `rename` is the phone's Rename (Phase 349, build/p349/SPEC.md §4.1, D2, D6),
 * appended after `paste`: a signed `POST` alive outside any window, through
 * the same one write path (`../writes.ts`) and ledger. Its body names one
 * session, a name and a write id, and nothing else (no expected old name: the
 * last rename wins, as between two Mac windows). It renames by the Mac's own
 * verb, outside this domain, and it waits for its own Allow (Phase 333.12).
 */
export const POCKET_ROUTES: readonly PocketRoute[] = Object.freeze([
  { id: 'pair', method: 'POST', path: '/pair', reads: true, windowOnly: true, signed: false },
  { id: 'blocked', method: 'GET', path: '/v1/blocked', reads: true, windowOnly: false, signed: true },
  { id: 'session', method: 'GET', path: '/v1/session', reads: true, windowOnly: false, signed: true },
  { id: 'turns', method: 'GET', path: '/v1/turns', reads: true, windowOnly: false, signed: true },
  { id: 'sessions', method: 'GET', path: '/v1/sessions', reads: true, windowOnly: false, signed: true },
  { id: 'screen', method: 'GET', path: '/v1/screen', reads: true, windowOnly: false, signed: true },
  { id: 'scrollback', method: 'GET', path: '/v1/scrollback', reads: true, windowOnly: false, signed: true },
  { id: 'end', method: 'POST', path: '/v1/end', reads: false, windowOnly: false, signed: true },
  { id: 'choose', method: 'POST', path: '/v1/choose', reads: false, windowOnly: false, signed: true },
  { id: 'say', method: 'POST', path: '/v1/say', reads: false, windowOnly: false, signed: true },
  { id: 'keys', method: 'POST', path: '/v1/keys', reads: false, windowOnly: false, signed: true },
  { id: 'start', method: 'POST', path: '/v1/start', reads: false, windowOnly: false, signed: true },
  { id: 'remove', method: 'POST', path: '/v1/remove', reads: false, windowOnly: false, signed: true },
  { id: 'paste', method: 'POST', path: '/v1/paste', reads: false, windowOnly: false, signed: true },
  { id: 'rename', method: 'POST', path: '/v1/rename', reads: false, windowOnly: false, signed: true }
]);

/**
 * The route for this method and path, or null.
 *
 * Equality on both, and nothing else. A trailing slash, a different case, a
 * path that merely starts with one of these, or any method the table does not
 * name for that path, all answer null.
 */
export function matchPocketRoute(method: string, pathname: string): PocketRoute | null {
  for (const route of POCKET_ROUTES) {
    if (route.method === method && route.path === pathname) return route;
  }
  return null;
}

// ---------------------------------------------------------------------------
// The peer table (Phase 379, build/p379/SPEC.md D11, §7.2)
// ---------------------------------------------------------------------------

/**
 * The four peer routes' ids, in the table's order. Never `PocketRouteId`s, and
 * never `push`, which names Apple's push in this tree and is one of
 * `conformance:pocket` N1's words.
 */
export const POCKET_PEER_ROUTE_IDS = ['hold', 'pull', 'propose', 'answer'] as const;

/**
 * PHASE 382 (build/p382/SPEC.md D1): the five FILES routes' ids, in the
 * table's order, a list of their own. A Mac that joined a Sessions share made
 * with the box ticked (Files and history) reads the shared folder's files and
 * git history through them, read only. `POCKET_PEER_ROUTE_IDS` stays the
 * Orchestrator's four, and no files id is a phone route: none is in
 * {@link POCKET_ROUTES}, an allowed set, the route ledger or a frozen set.
 */
export const POCKET_FILES_ROUTE_IDS = ['tree', 'file', 'changes', 'log', 'commit'] as const;
export type PocketFilesRouteId = (typeof POCKET_FILES_ROUTE_IDS)[number];

/** Every id of the peer table: the Orchestrator's four, then (Phase 382) the five files routes. */
export type PocketPeerRouteId = (typeof POCKET_PEER_ROUTE_IDS)[number] | PocketFilesRouteId;

/**
 * One peer route. Every one is SIGNED by the device it serves, exactly as a
 * phone's read or write is, and alive outside any window: there is no pairing
 * in this table. A `GET` carries its query; a `POST` takes none, its target is
 * its path, and its body is bounded by its own cap (`./limits.ts`'s
 * `POCKET_PEER_BODY_CAPS`) and parsed in main alone.
 */
export interface PocketPeerRoute { readonly id: PocketPeerRouteId; readonly method: 'GET' | 'POST'; readonly path: string }

/**
 * Every peer route this door has (D11), FROZEN for the reason
 * {@link POCKET_ROUTES} is:
 *
 *   - `hold`, `GET /v1/hold`: the ONE request an orchestrator Mac keeps open
 *     to this door. Main answers it at once when it has something for that
 *     Mac (the hub moved, keys it was sent, his sessions' list moved, an ask of
 *     his for it) and otherwise within `PEER_HOLD_MS` (D9, D32).
 *   - `pull`, `GET /v1/pull`: one page of the shared folder's hub, since a
 *     tip the Mac names or whole (D9, D10).
 *   - `propose`, `POST /v1/propose`: one op on the hub (a take, a stage, a
 *     free, a note, a done, a setup step), decided against its tip by the hub's
 *     one queue (D4). An op, never git objects.
 *   - `answer`, `POST /v1/answer`: the orchestrator Mac's answers to his asks of
 *     its own sessions, the way back (D30, D31).
 *
 * PHASE 382 (build/p382/SPEC.md D1) appends five signed GETs after the four,
 * which do not move, each read only and alive outside any window, its body the
 * signed read cap: `tree` (`GET /v1/tree`, one folder's listing), `file`
 * (`GET /v1/file`, one shown file's two sides), `changes` (`GET
 * /v1/changes`, the working changes), `log` (`GET /v1/log`, a page of HEAD's
 * history) and `commit` (`GET /v1/commit`, one commit's files or one file of
 * it). Main answers them through `../peer-server.ts`'s files port alone.
 */
export const POCKET_PEER_ROUTES: readonly PocketPeerRoute[] = Object.freeze([
  { id: 'hold', method: 'GET', path: '/v1/hold' },
  { id: 'pull', method: 'GET', path: '/v1/pull' },
  { id: 'propose', method: 'POST', path: '/v1/propose' },
  { id: 'answer', method: 'POST', path: '/v1/answer' },
  { id: 'tree', method: 'GET', path: '/v1/tree' },
  { id: 'file', method: 'GET', path: '/v1/file' },
  { id: 'changes', method: 'GET', path: '/v1/changes' },
  { id: 'log', method: 'GET', path: '/v1/log' },
  { id: 'commit', method: 'GET', path: '/v1/commit' }
]);

/**
 * The peer route for this method and path, or null. Equality on both, and
 * nothing else, as {@link matchPocketRoute}: no prefix, no case, no slash.
 */
export function matchPocketPeerRoute(method: string, pathname: string): PocketPeerRoute | null {
  for (const route of POCKET_PEER_ROUTES) {
    if (route.method === method && route.path === pathname) return route;
  }
  return null;
}
