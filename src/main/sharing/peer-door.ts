/**
 * HIS MAC'S PEER PORT: what the four peer routes do once the door has verified
 * the Mac that asks (Phase 379, build/p379/SPEC.md D9, D10, D11, D25, D31,
 * D32; §7.3).
 *
 * `../pocket/peer-server.ts` (`createPeerHandler`) makes every refusal a peer
 * request meets on its way here: the quit, the posted peer set, the signature,
 * the device's own peer routes, and refusal 7 after the answer. By the time a
 * call reaches this module the device IS a paired Mac whose stored scope names
 * the four peer routes for ONE folder, and this module only answers it. It
 * never trusts a field of the request to say which folder, which device or
 * which member: the folder is the device's stored scope's, the member is
 * derived from the signing key the door verified (`memberIdOf`), and a release
 * is the one sealed to THAT device.
 *
 * ## The four answers
 *
 *   1. **`hold`** (D32): answered at once, after a {@link PEER_HOLD_GATHER_MS}
 *      gather so a burst of asks rides one answer, when an ask is queued for the
 *      device, when the hub's tip, the device's released keys generation or its
 *      sessions' list revision differ from what its query says it holds, or on
 *      closing; otherwise at `PEER_HOLD_MS` (12 s, under the door's 15 s answer
 *      bound) with nothing new. Every answer carries the hub's tip, so a
 *      member's cache never sits behind the hub for longer than one hold.
 *   2. **`pull`** (D9, D10): one page of the hub's tree, from `Hub.page`. A
 *      `since` is passed on only when it is exactly 40 lowercase hex, and an
 *      `after` only when it is a path D5 or D6 accepts (`isTreePath`); when
 *      either is present and does not hold, both are dropped and the whole tree
 *      is answered from its first page, so no peer string reaches a git
 *      argument unchecked (the hub reads `since` again). A page whose JSON
 *      would pass the door's answer cap is no answer (row Y11).
 *   3. **`propose`** (D4): exactly `{ "op": <one op>, "write": <32 hex> }`, the
 *      op held to `hubOpOf`'s one grammar, decided by the hub's one queue
 *      against its tip as the member the door verified. Never a git object,
 *      never a member named by the body.
 *   4. **`answer`** (D31): the way back's answers to his asks, handed to the
 *      way-back client keyed by the VERIFIED device, which drops an answer to an
 *      ask it never sent.
 *
 * ## Only the device's own release (D25)
 *
 * A hold carries `keys` only when `releaseFor(<the verified device>, <its
 * query's generation>)` answers a release above that generation. Nothing else
 * carries a release, and no hold can name another device: the id is the one
 * the door verified, never a query value (row Y10). `deviceRemoved` deletes
 * the release (Remove cannot take back keys already fetched; it stops the next
 * fetch).
 *
 * ## Asks are taken only by the answer that carries them
 *
 * This port is the way-back queue's one taker. It counts the asks the queue
 * says it queued (`onAsk`) against those its takes hand back, and takes them
 * only as a hold answers, within `PEER_HOLD_ASKS_MAX_BYTES`. A take that budget
 * cut short leaves the rest counted, so the next hold answers at once with them;
 * an empty take proves the queue empty (it hands or drops every ask it holds
 * while an answer has room for one) and resets the count, so an ask the queue
 * dropped on its own clock costs one empty answer, never a loop. A hold answered
 * for any other reason than its own (closing, the 12 s bound turning its
 * `closing()` true, a second hold of the same device superseding it, the quit)
 * takes NONE, so a hold whose line may be gone never spends an ask the live one
 * would carry. A removed device's holds answer nothing at once.
 *
 * ## What it does not do
 *
 * It opens no listener, spawns nothing, reads no file, writes no status and
 * holds no key: the sealed release is bytes it is handed and passes on. It logs
 * nothing of a request, an answer, a release or an ask (no log call here at
 * all).
 */

import { DOOR_ANSWER_MAX_BYTES } from '../pocket/door/wire';
import { PEER_HOLD_ASKS_MAX_BYTES, PEER_HOLD_MS, PEER_PULL_PAGE_BYTES, POCKET_PEER_BODY_CAPS } from '../pocket/door/limits';
import { isOrchestratorScope } from '../pocket/device-scope';
import type { PocketPhoneFields } from '../pocket/pairing';
import type { PeerAsk, PocketPeerPort } from '../pocket/peer-server';
import type { HubAnswer, HubPage } from './hub';
import { dropRelease as keysDropRelease, releaseFor as keysReleaseFor } from './keys';
import { hubFor as orchestratorHubFor, noteDeviceHold, type HoldAnswer } from './orchestrator';
import { COMMIT_ID, WRITE_ID, hubOpOf, isTreePath, memberIdOf, type HubOp } from './state-files';
import { deliver as waybackDeliver, onAsk as waybackOnAsk, takeAsks as waybackTakeAsks } from './wayback-client';

// ---------------------------------------------------------------------------
// The numbers
// ---------------------------------------------------------------------------

/** How long a hold waits, once it has a reason to answer, for more asks to ride with it (D32). */
export const PEER_HOLD_GATHER_MS = 20;
/** How often a held hold asks `closing()` and the hub's tip: the screen watch's own tick, 100 ms. */
export const PEER_HOLD_TICK_MS = 100;
/** How often a held hold asks the release and the list revision again when nothing pokes it. */
export const PEER_HOLD_RECHECK_MS = 1_000;

/** 12 lowercase hex: a sessions list revision (§7.3 `listRevision`). */
const REVISION = /^[0-9a-f]{12}$/;
/** A whole number of generations, in its one spelling. */
const GENERATION = /^(?:0|[1-9][0-9]{0,15})$/;

// ---------------------------------------------------------------------------
// The seams
// ---------------------------------------------------------------------------

/** The part of a hub this port asks (`./hub.ts`'s `Hub`). */
export interface PeerHub {
  tip(): string | null;
  page(since: string | null, after: string | null): Promise<HubPage>;
  propose(op: HubOp, member: string, write: string): Promise<HubAnswer>;
  onMoved(cb: (tip: string) => void): () => void;
}

/** What the port is handed. Production takes the defaults; every member is replaceable in a test. */
export interface PeerDoorDeps {
  /** The hub of a folder on this Mac, or null (`./orchestrator.ts`). */
  hubFor(folder: string): PeerHub | null;
  /** A device's release above `since`, or null (`./keys.ts`). */
  releaseFor(deviceId: string, since: number): { gen: number; sealed: unknown } | null;
  /** Remove's: the device's release deleted (`./keys.ts`). */
  dropRelease(deviceId: string): void;
  /** His asks for a device, within a byte budget, taken from the queue (`./wayback-client.ts`). */
  takeAsks(deviceId: string, budgetBytes: number): PeerAsk[];
  /** The way back's answers, keyed by the verified device (`./wayback-client.ts`). */
  deliver(deviceId: string, body: unknown): boolean;
  /** Told when an ask is queued for a device (`./wayback-client.ts`). */
  onAsk(cb: (deviceId: string) => void): () => void;
  /** 12 hex over the device's scoped sessions answer's drawn fields, or null (the host's `listRevision`). */
  listRevision(deviceId: string): string | null;
  /** Told when a device's hold begins and ends, so the team can say whether it answers (`./orchestrator.ts`). */
  noteHold(deviceId: string, holding: boolean): void;
  holdMs: number;
  gatherMs: number;
  tickMs: number;
  recheckMs: number;
}

/** The host member this port reads (`PocketSharingPort.listRevision`, §7.3). */
export interface PeerDoorHost {
  listRevision(deviceId: string): string | null;
}

/** The port, and the three things the composer may ask of it beside the routes. */
export interface PeerDoor extends PocketPeerPort {
  /**
   * Ask every held hold of one device (or of every device) whether it now has a
   * reason to answer: the composer pokes after his Send keys and when his
   * sessions change, so a release or a list revision answers at once rather
   * than at the next {@link PEER_HOLD_RECHECK_MS}.
   */
  poke(deviceId?: string): void;
  /** Holds held now, for the tests and the probe. */
  held(): number;
  /** The quit's: every hold answered as closing, the ask subscription dropped. */
  close(): void;
}

// ---------------------------------------------------------------------------
// The query and body readers: what a peer sends, held to one grammar each
// ---------------------------------------------------------------------------

/** What a hold's query says the member holds: the hub's tip, its keys generation and the list revision. */
export interface HoldQuery {
  readonly hub: string | null;
  readonly keys: number;
  readonly list: string | null;
}

/**
 * A hold's query, read strictly: `hub` 40 lowercase hex, `keys` a whole number
 * in its one spelling, `list` 12 lowercase hex. Anything else reads as holding
 * nothing (null, 0, null), which answers at once with what there is: a member
 * that sent nonsense is told the truth, never trusted.
 */
export function holdQueryOf(query: URLSearchParams): HoldQuery {
  const hub = query.get('hub');
  const keys = query.get('keys');
  const list = query.get('list');
  return {
    hub: hub !== null && COMMIT_ID.test(hub) ? hub : null,
    keys: keys !== null && GENERATION.test(keys) && Number.isSafeInteger(Number(keys)) ? Number(keys) : 0,
    list: list !== null && REVISION.test(list) ? list : null
  };
}

/**
 * A pull's query (D9): `since` only as 40 lowercase hex and `after` only as a
 * path D5 or D6 accepts; when either is present and does not hold, BOTH are
 * dropped and the whole tree is answered from its first page.
 */
export function pullQueryOf(query: URLSearchParams): { since: string | null; after: string | null } {
  const since = query.get('since');
  const after = query.get('after');
  const sinceOk = since === null || since === '' || COMMIT_ID.test(since);
  const afterOk = after === null || after === '' || isTreePath(after);
  if (!sinceOk || !afterOk) return { since: null, after: null };
  return {
    since: since !== null && since !== '' ? since : null,
    after: after !== null && after !== '' ? after : null
  };
}

/** A body as one plain JSON object, or null. */
function objectBodyOf(body: Buffer, cap: number): Record<string, unknown> | null {
  if (body.length === 0 || body.length > cap) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(body.toString('utf8'));
  } catch {
    return null;
  }
  return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : null;
}

/**
 * A propose body (D4, §7.5, the client's `proposeBodyOf`): exactly `op` and
 * `write`, the op held to `hubOpOf`'s one grammar, the write id 32 lowercase
 * hex. Anything else is null: no member, no folder and no git object is ever
 * read from a body.
 */
export function proposeBodyOf(body: Buffer): { op: HubOp; write: string } | null {
  const r = objectBodyOf(body, POCKET_PEER_BODY_CAPS.propose);
  if (r === null) return null;
  const keys = Object.keys(r).sort();
  if (keys.length !== 2 || keys[0] !== 'op' || keys[1] !== 'write') return null;
  const write = r['write'];
  if (typeof write !== 'string' || !WRITE_ID.test(write)) return null;
  const op = hubOpOf(r['op']);
  return op === null ? null : { op, write };
}

/**
 * An answer body (D31, §7.5): exactly `answers` (an array) and, optionally,
 * `list`. What each answer holds is the way-back client's to read; this only
 * refuses what is not that shape.
 */
export function answerBodyOf(body: Buffer): { answers: unknown[]; list?: unknown } | null {
  const r = objectBodyOf(body, POCKET_PEER_BODY_CAPS.answer);
  if (r === null) return null;
  const keys = Object.keys(r);
  if (!keys.includes('answers') || keys.some((k) => k !== 'answers' && k !== 'list')) return null;
  const answers = r['answers'];
  if (!Array.isArray(answers)) return null;
  return keys.includes('list') ? { answers, list: r['list'] } : { answers };
}

/** Is a page within the bound (D10, row Y11): its file text at most `PEER_PULL_PAGE_BYTES`, its JSON within the door's answer cap. */
export function pageWithinBound(page: HubPage): boolean {
  let text = 0;
  for (const f of page.files) text += f.text === null ? 0 : Buffer.byteLength(f.text, 'utf8');
  if (text > PEER_PULL_PAGE_BYTES) return false;
  return Buffer.byteLength(JSON.stringify(page), 'utf8') <= DOOR_ANSWER_MAX_BYTES;
}

// ---------------------------------------------------------------------------
// The port
// ---------------------------------------------------------------------------

/** One hold held: who asked, what it holds, and how it ends. */
interface Held {
  readonly device: PocketPhoneFields;
  /**
   * Answer now. `answer` takes the asks that wait; every other way of ending
   * (`closing`, `superseded`) takes none, and `removed` answers nothing.
   */
  finish(how: 'answer' | 'closing' | 'superseded' | 'removed'): void;
  /** Arm the gather if it is not armed. */
  arm(): void;
  /** Does it have a reason to answer now? */
  reason(): boolean;
}

function defaultDeps(host: () => PeerDoorHost | null): PeerDoorDeps {
  return {
    hubFor: (folder) => orchestratorHubFor(folder),
    releaseFor: (deviceId, since) => keysReleaseFor(deviceId, since),
    dropRelease: (deviceId) => keysDropRelease(deviceId),
    takeAsks: (deviceId, budget) => waybackTakeAsks(deviceId, budget),
    deliver: (deviceId, body) => waybackDeliver(deviceId, body),
    onAsk: (cb) => waybackOnAsk(cb),
    listRevision: (deviceId) => host()?.listRevision(deviceId) ?? null,
    noteHold: (deviceId, holding) => noteDeviceHold(deviceId, holding),
    holdMs: PEER_HOLD_MS,
    gatherMs: PEER_HOLD_GATHER_MS,
    tickMs: PEER_HOLD_TICK_MS,
    recheckMs: PEER_HOLD_RECHECK_MS
  };
}

/**
 * HIS MAC'S `PocketPeerPort` (§7.3). `src/main/capabilities.ts` makes ONE and
 * hands it to the host as `PocketHostDeps.peer`; the host reads it only through
 * `createPeerHandler`. `host` is read lazily, because the host is made with this
 * port in hand.
 */
export function createPeerDoor(input: { host: () => PeerDoorHost | null } & Partial<PeerDoorDeps>): PeerDoor {
  const { host, ...overrides } = input;
  const deps: PeerDoorDeps = { ...defaultDeps(host), ...overrides };
  const holds = new Set<Held>();
  /** Per device, the asks the queue said it queued (`onAsk`) that no take has handed back yet. */
  const announced = new Map<string, number>();
  let closed = false;

  const forDevice = (deviceId: string | undefined): Held[] =>
    [...holds].filter((h) => deviceId === undefined || h.device.id === deviceId);

  const askSubscription = deps.onAsk((deviceId) => {
    announced.set(deviceId, (announced.get(deviceId) ?? 0) + 1);
    for (const h of forDevice(deviceId)) h.arm();
  });

  /**
   * His asks for a device, taken now within the answer's budget. What the take
   * left stays counted; an empty take means the queue holds nothing and resets
   * the count (a count above the truth costs one empty answer, never more).
   */
  function take(deviceId: string): PeerAsk[] {
    const asks = deps.takeAsks(deviceId, PEER_HOLD_ASKS_MAX_BYTES);
    const left = asks.length === 0 ? 0 : (announced.get(deviceId) ?? 0) - asks.length;
    if (left > 0) announced.set(deviceId, left);
    else announced.delete(deviceId);
    return asks;
  }

  /** The answer a hold leaves with: the hub's tip, its OWN release above its query, the list revision, the asks. */
  function compose(device: PocketPhoneFields, folder: string, q: HoldQuery, takeAsks: boolean): HoldAnswer {
    const tip = deps.hubFor(folder)?.tip() ?? null;
    const release = deps.releaseFor(device.id, q.keys);
    const keys =
      release !== null && Number.isSafeInteger(release.gen) && release.gen > q.keys ? { gen: release.gen, sealed: release.sealed } : null;
    const asks = takeAsks ? take(device.id) : [];
    return { hub: tip, keys, list: deps.listRevision(device.id), asks };
  }

  async function hold(device: PocketPhoneFields, query: URLSearchParams, closing: () => boolean): Promise<unknown | null> {
    const scope = device.scope;
    if (closed || scope === undefined || !isOrchestratorScope(scope)) return null;
    // A hold that arrives as the door closes takes nothing and answers nothing.
    if (closing()) return null;
    // A second hold of the same device supersedes the first: it answers at once
    // and takes no ask, so the hold that is alive gets them.
    for (const h of forDevice(device.id)) h.finish('superseded');
    const folder = scope.project;
    const q = holdQueryOf(query);
    deps.noteHold(device.id, true);
    try {
      return await new Promise<unknown | null>((resolve) => {
        let done = false;
        let gather: ReturnType<typeof setTimeout> | null = null;
        let end: ReturnType<typeof setTimeout> | null = null;
        let tick: ReturnType<typeof setInterval> | null = null;
        let lastRecheck = Date.now();
        const unsubscribe: Array<() => void> = [];

        const held: Held = {
          device,
          finish(how) {
            if (done) return;
            done = true;
            if (gather !== null) clearTimeout(gather);
            if (end !== null) clearTimeout(end);
            if (tick !== null) clearInterval(tick);
            for (const off of unsubscribe) off();
            holds.delete(held);
            resolve(how === 'removed' ? null : compose(device, folder, q, how === 'answer'));
          },
          arm() {
            if (done || gather !== null) return;
            gather = setTimeout(() => held.finish('answer'), deps.gatherMs);
          },
          reason() {
            if ((announced.get(device.id) ?? 0) > 0) return true;
            if ((deps.hubFor(folder)?.tip() ?? null) !== q.hub) return true;
            const release = deps.releaseFor(device.id, q.keys);
            if (release !== null && release.gen > q.keys) return true;
            return deps.listRevision(device.id) !== q.list;
          }
        };
        holds.add(held);

        // The hub of THIS folder moving wakes the hold; a hub opened later is
        // seen on the next tick.
        const hub = deps.hubFor(folder);
        if (hub !== null) unsubscribe.push(hub.onMoved(() => held.arm()));

        // At once when it already has a reason: what it holds is behind, or asks wait.
        if (held.reason()) held.arm();

        // THE TICK: closing and the tip every tick, the rest a second apart
        // (sooner when the composer pokes). Never a git call, never a file read.
        tick = setInterval(() => {
          if (done) return;
          if (closing() || closed) {
            held.finish('closing');
            return;
          }
          if ((deps.hubFor(folder)?.tip() ?? null) !== q.hub) {
            held.arm();
            return;
          }
          const at = Date.now();
          if (at - lastRecheck >= deps.recheckMs) {
            lastRecheck = at;
            if (held.reason()) held.arm();
          }
        }, deps.tickMs);
        // THE HOLD'S END: at PEER_HOLD_MS with whatever there is.
        end = setTimeout(() => held.finish('answer'), deps.holdMs);
      });
    } finally {
      deps.noteHold(device.id, false);
    }
  }

  async function pull(device: PocketPhoneFields, query: URLSearchParams): Promise<unknown | null> {
    const scope = device.scope;
    if (closed || scope === undefined || !isOrchestratorScope(scope)) return null;
    const hub = deps.hubFor(scope.project);
    if (hub === null) return null;
    const { since, after } = pullQueryOf(query);
    const page = await hub.page(since, after);
    return pageWithinBound(page) ? page : null;
  }

  async function propose(device: PocketPhoneFields, body: Buffer): Promise<unknown | null> {
    const scope = device.scope;
    if (closed || scope === undefined || !isOrchestratorScope(scope)) return null;
    const hub = deps.hubFor(scope.project);
    if (hub === null) return null;
    const parsed = proposeBodyOf(body);
    if (parsed === null) return null;
    // The member is the DEVICE the door verified, never a field of the op (D4).
    return hub.propose(parsed.op, memberIdOf(device.signingKey), parsed.write);
  }

  async function answer(device: PocketPhoneFields, body: Buffer): Promise<unknown | null> {
    const scope = device.scope;
    if (closed || scope === undefined || !isOrchestratorScope(scope)) return null;
    const parsed = answerBodyOf(body);
    if (parsed === null) return null;
    return { ok: deps.deliver(device.id, parsed) };
  }

  function deviceRemoved(deviceId: string): void {
    deps.dropRelease(deviceId);
    announced.delete(deviceId);
    for (const h of forDevice(deviceId)) h.finish('removed');
  }

  return {
    hold,
    pull,
    propose,
    answer,
    deviceRemoved,
    poke(deviceId) {
      for (const h of forDevice(deviceId)) if (h.reason()) h.arm();
    },
    held: () => holds.size,
    close() {
      if (closed) return;
      closed = true;
      askSubscription();
      for (const h of [...holds]) h.finish('closing');
    }
  };
}
