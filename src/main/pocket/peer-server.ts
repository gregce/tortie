/**
 * THE PEER HANDLER (Phase 379, build/p379/SPEC.md D11, D12, §7.3): main's answer
 * to a request of the door's peer table, the four routes a Mac that joined as an
 * orchestrator speaks to this door with (`./door/table.ts`'s
 * `POCKET_PEER_ROUTES`): `hold`, `pull`, `propose` and `answer`.
 *
 * ## Apart from the phone's handler, and never inside it
 *
 * The phone's handler (`./server.ts`) does not change and never sees a peer
 * request. The host composes ONE dispatch on the route id (`./ipc.ts`, through
 * `./door/wire.ts`'s `isDoorPeerRequest`): a peer request to the handler this
 * module makes, every other request to `createPocketHandler`'s. A peer route is
 * never a phone route: its id is in no allowed set, ledger, proposal, confirm
 * line or frozen set, and the door process forwards it only while main's posted
 * peer set names it (`./door/listener.ts`). Nothing a peer request carries
 * reaches the session write path (`./writes.ts`), whose eight writes and ledger
 * stay the phone's: a `propose` and an `answer` are answered here.
 *
 * ## The refusals, in this order (`conformance:pocket` PR3)
 *
 * 1. **The shutdown has begun, or the door that accepted it is stopping.**
 * 2. **The route is not one main posted** (`peerServed`), asked before the
 *    signature, so a peer route nobody may use spends no nonce. The door
 *    process asked the same; its copy may lag main's.
 * 6. **The signature does not hold**, for every reason the one verifier names
 *    (the phone's own: headers, an unknown device, the channel, the clock, a
 *    spent nonce, the signature).
 * - **The device does not reach this route**: its stored scope's peer routes
 *   (`./device-scope.ts`'s `peerRoutesForDevice`) do not hold it. A phone (no
 *   scope) reaches none, a Sessions device none, an id no longer stored none.
 *
 * Then the PORT, handed the VERIFIED device's own stored fields, so its stored
 * scope, never a field of the request, says which folder's hub it reaches. And
 * then:
 *
 * 7. **Admitted AGAIN before it leaves**: the quit, the device still paired,
 *    the route still posted, the route still the device's, the door that
 *    accepted it still open, with nothing awaited from the first of those to
 *    the return. A Remove that landed during a held request answers nothing.
 *
 * EVERY REFUSAL ANSWERS 404 AND NO BODY, and its reason is a WORD logged once
 * per word per process, never a value.
 *
 * ## A peer POST is a write once the port has it
 *
 * An answer the port gave to a `propose` or an `answer` leaves marked `acted`,
 * so `./bind.ts` never replaces it with a 404 when the door begins to stop after
 * it was composed; the door process cuts a late one rather than answer 404
 * (`./door/listener.ts`). A refusal before the port is a 404 as any refusal is.
 * THE FIX ROUND (lens B): it leaves BEFORE refusal 7, so a take the hub decided
 * while a Remove landed is answered as decided and never 404 (the removed Mac
 * learns its own op's outcome, as a removed phone learns its own write's);
 * refusal 7 is a read's, and a POST the port did not answer (null).
 *
 * ## The hold is bounded here, whatever the port does (D9, D32; PR8)
 *
 * The port's `hold` is handed a `closing()` that turns true when the door
 * closes AND once the hold has lasted `PEER_HOLD_MS` (12 s, under the door
 * process's 15 s answer bound), so a hold that only watches `closing()`
 * answers with nothing new at 12 s and at once on closing. Beside it this
 * handler watches the same two clocks itself: on closing it stops waiting at
 * once (refusal 7 answers), and a port that has not answered
 * {@link PEER_HOLD_GRACE_MS} after the 12 s is answered for, 404, still inside
 * the door's bound, so a held request never outlives the door's answer timer.
 *
 * ## The files routes (Phase 382, build/p382/SPEC.md D1, D6)
 *
 * Five signed GETs more, `tree`, `file`, `changes`, `log` and `commit`, take
 * the very same order: the quit, the posted set, the signature, the device's
 * own stored routes ({@link peerRoutesForDevice}: only a Sessions share made
 * with the box holds them), then the FILES port ({@link PocketFilesPort},
 * `../sharing/files-door.ts`'s, handed the verified device's stored fields and
 * the request's query), then refusal 7 with nothing awaited. A files answer is
 * a read: never `acted`. With no files port composed every files route answers
 * 404 and nothing is read.
 *
 * ## What this module does not do
 *
 * It binds nothing, opens no socket and parses no body: the port does, after
 * the signature held. It holds no key and names no credential store; what an
 * orchestrator Mac is handed beyond the hub reaches this door only as the
 * port's answer (`conformance:pocket` PR9). It sets no status and starts no
 * process. It logs a refusal's word, never a header, a query, a body or a name.
 */

import { getLog } from '../log';
import type { DoorAdmission, DoorAnswer, DoorRequestHandler } from './bind';
import { peerRoutesForDevice } from './device-scope';
import { PEER_HOLD_MS } from './door/limits';
import { POCKET_FILES_ROUTE_IDS, type PocketFilesRouteId, type PocketPeerRouteId } from './door/table';
import type { DoorPeerRequest } from './door/wire';
import type { PocketPhoneFields, PocketRefusalReason } from './pairing';
import type { PocketHandlerDeps } from './server';

const pocketLog = getLog('pocket');

/**
 * How long past the hold's 12 s a port that has not answered is waited for
 * before this handler answers for it (404): one second, so the worst held
 * request ends by 13.1 s, under the door process's 15 s answer bound.
 */
export const PEER_HOLD_GRACE_MS = 1_000;

/** How often a held request's two clocks are read while the port holds it. */
const PEER_HOLD_POLL_MS = 100;

/**
 * One ask of his for the orchestrator Mac's OWN sessions, riding a hold answer
 * down to it (D30, D31): a whole request his main signed under the way back's
 * binding, which that Mac's way-back door verifies and answers with the door's
 * own composers over its own sessions and limits. `ask` is the id his way-back
 * client chose, so an answer is matched to its ask and an answer to an id never
 * sent is dropped; `route` one of the seven routes the way-back door answers;
 * `target` the path and, for a `GET`, its query; `body` the request body as
 * UTF-8 text, every one a JSON the way-back client composed, `''` for a `GET`;
 * `headers` exactly the four `x-tortie-*` signature headers.
 */
export interface PeerAsk { ask: string; route: string; method: 'GET' | 'POST'; target: string; body: string; headers: Record<string, string> }

/**
 * What the peer routes reach (D11, §7.3), implemented by
 * `../sharing/peer-door.ts` and handed in by the host. Every member is handed
 * the VERIFIED device's stored fields; each answers the object this door sends
 * back as JSON, or null for nothing to answer (a 404). A body it is handed is
 * the signed bytes the door process forwarded, unparsed.
 */
export interface PocketPeerPort {
  hold(device: PocketPhoneFields, query: URLSearchParams, closing: () => boolean): Promise<unknown | null>;
  pull(device: PocketPhoneFields, query: URLSearchParams): Promise<unknown | null>;
  propose(device: PocketPhoneFields, body: Buffer): Promise<unknown | null>;
  answer(device: PocketPhoneFields, body: Buffer): Promise<unknown | null>;
  deviceRemoved(deviceId: string): void;
}

/**
 * PHASE 382 (build/p382/SPEC.md D6, §6.1): what the five files routes reach,
 * implemented by `../sharing/files-door.ts` and handed in by the host. `read`
 * is handed the VERIFIED device's stored fields, so its stored scope's folder,
 * never a field of the request, says which folder is read; the route; the
 * request's query; and a `closing()` that ends its wait. It answers the object
 * sent back as JSON, or null for nothing to answer (a 404).
 */
export interface PocketFilesPort {
  read(device: PocketPhoneFields, route: PocketFilesRouteId, query: URLSearchParams, closing: () => boolean): Promise<unknown | null>;
  deviceRemoved(deviceId: string): void;
}

/** What the peer handler asks of everything around it. Every member but the ports is a read. */
export interface PocketPeerHandlerDeps {
  shuttingDown(): boolean;
  peerServed(id: PocketPeerRouteId): boolean;
  verify: PocketHandlerDeps['verify'];
  device(phoneId: string): PocketPhoneFields | null;
  stillPaired(phoneId: string): boolean;
  peer: PocketPeerPort;
  /** PHASE 382 (D6): the files port; absent, every files route answers 404. */
  readonly files?: PocketFilesPort;
}

/** Is this peer route one of the five files routes (Phase 382, D1)? */
function isFilesRoute(route: PocketPeerRouteId): route is PocketFilesRouteId {
  return (POCKET_FILES_ROUTE_IDS as readonly string[]).includes(route);
}

/** The query of a target the door process already bounded, as parameters. */
function queryOf(target: string): URLSearchParams {
  const at = target.indexOf('?');
  return new URLSearchParams(at === -1 ? '' : target.slice(at + 1));
}

/** Does this stored device reach this peer route (D12)? A phone, a Sessions device and no device do not. */
function reaches(device: PocketPhoneFields | null, route: PocketPeerRouteId): device is PocketPhoneFields {
  return device !== null && peerRoutesForDevice(device.scope).includes(route);
}

/**
 * Wait for the port's hold, but never past the hold's own bound: at once when
 * the door closes, and {@link PEER_HOLD_GRACE_MS} after `over()` turns true
 * for a port that has not answered. A port that rejects first rejects here, so
 * the caller logs its class as it does any port's; one that rejects after the
 * bound won is already answered, and `Promise.race` holds that rejection.
 */
async function heldWithin(
  work: Promise<unknown | null>,
  over: () => boolean,
  closing: () => boolean
): Promise<unknown | null> {
  let timer: ReturnType<typeof setInterval> | undefined;
  const bound = new Promise<null>((resolve) => {
    let overAt: number | null = null;
    timer = setInterval(() => {
      if (closing()) {
        resolve(null);
        return;
      }
      if (!over()) return;
      overAt ??= Date.now();
      if (Date.now() - overAt >= PEER_HOLD_GRACE_MS) resolve(null);
    }, PEER_HOLD_POLL_MS);
    timer.unref?.();
  });
  try {
    return await Promise.race([work, bound]);
  } finally {
    if (timer !== undefined) clearInterval(timer);
  }
}

/**
 * The handler for the peer table, handed to the host's one dispatch.
 *
 * It owns its own bounded refusal log, so one process has one line per reason
 * however many times a door is opened and closed.
 */
export function createPeerHandler(deps: PocketPeerHandlerDeps): DoorRequestHandler<DoorPeerRequest> {
  /** One line per reason per process. A WORD, and never a value. */
  const logged = new Set<string>();
  const refuse = (reason: PocketRefusalReason): DoorAnswer => {
    if (!logged.has(reason)) {
      logged.add(reason);
      pocketLog.warn(`refused a peer request at the door: ${reason}`);
    }
    return { status: 404, body: null };
  };

  return async function handle(request, door: DoorAdmission): Promise<DoorAnswer> {
    // REFUSAL 1, asked of the quit AND of the door that accepted this request.
    const closing = (): boolean => deps.shuttingDown() || door.stopping();
    if (closing()) return refuse('shutdown');
    // The peer set main posted, before the signature, so a route nobody may
    // use spends no nonce.
    if (!deps.peerServed(request.route)) return refuse('route');
    // REFUSAL 6.
    const verdict = deps.verify({
      method: request.method,
      target: request.target,
      body: Buffer.from(request.body),
      channel: request.channel,
      headers: request.headers
    });
    if (!verdict.ok) return refuse(verdict.reason);
    /** The device this request was verified for, asked about again at refusal 7. */
    const verifiedPhone = verdict.phoneId;
    // THE DEVICE'S OWN PEER ROUTES (D12): its stored scope, never the request.
    const device = deps.device(verifiedPhone);
    if (device === null) return refuse('unpaired');
    if (!reaches(device, request.route)) return refuse('route');

    let answer: unknown | null;
    try {
      if (isFilesRoute(request.route)) {
        // PHASE 382 (D6): a files read, after the device's own routes and
        // before refusal 7. No files port composed: nothing is read.
        const files = deps.files;
        answer = files === undefined ? null : await files.read(device, request.route, queryOf(request.target), closing);
      } else if (request.route === 'hold') {
        // THE HOLD'S BOUND (PR8): the port's `closing()` holds once the door
        // closes or the hold has lasted PEER_HOLD_MS, and this handler waits no
        // longer than that bound and its grace.
        const startedAt = Date.now();
        const over = (): boolean => closing() || Date.now() - startedAt >= PEER_HOLD_MS;
        answer = await heldWithin(deps.peer.hold(device, queryOf(request.target), over), over, closing);
      } else if (request.route === 'pull') {
        answer = await deps.peer.pull(device, queryOf(request.target));
      } else if (request.route === 'propose') {
        answer = await deps.peer.propose(device, Buffer.from(request.body));
      } else {
        answer = await deps.peer.answer(device, Buffer.from(request.body));
      }
    } catch (err) {
      // A class name and never its text: a caught value may carry what it was handed.
      pocketLog.warn(`the peer port threw: ${err instanceof Error ? err.name : typeof err}`);
      answer = null;
    }

    // A PEER POST THE PORT ANSWERED HAS ACTED (a hub op decided, answers
    // delivered): its answer leaves whatever refusal 7 would now say, as a
    // phone's write does after its act (Phase 317), because a 404 would tell
    // the Mac nothing was done when its take landed (D11; the fix round, lens
    // B). A removed Mac learns only its own op's outcome, and the door process
    // lets a revoked socket finish a write's answer and nothing else.
    if (request.method === 'POST' && answer !== null && answer !== undefined) return { status: 200, body: JSON.stringify(answer), acted: true };
    // REFUSAL 7. Nothing is awaited from here to the return.
    if (deps.shuttingDown()) return refuse('shutdown');
    if (!deps.stillPaired(verifiedPhone)) return refuse('unpaired');
    if (!deps.peerServed(request.route)) return refuse('route');
    if (!reaches(deps.device(verifiedPhone), request.route)) return refuse('route');
    if (closing()) return refuse('shutdown');
    // Nothing to answer, null or absent alike, is a 404 and never a body of `null`.
    if (answer === null || answer === undefined) return refuse('route');
    const body = JSON.stringify(answer);
    // A PEER POST THE PORT ANSWERED HAS ACTED (a hub op decided, answers
    // delivered), so the answer is never replaced by a 404 after this.
    return request.method === 'POST' ? { status: 200, body, acted: true } : { status: 200, body };
  };
}
