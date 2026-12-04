/**
 * THE WAY BACK, ON HIS MAC (Phase 379, build/p379/SPEC.md D31, D32, D34;
 * research 147 §9.10; his brief G10): he opens the second person's
 * orchestrator from his own list and draws it with Phase 378's pane, though
 * the second Mac has no listener and never will.
 *
 * ## One client per Orchestrator device, with Phase 378's eight members
 *
 * A Mac that joined one of his folders as an orchestrator holds ONE request
 * open to his door (the peer route `hold`, `../pocket/peer-server.ts`). This
 * module is the other end of that request for his reads and writes: each
 * Orchestrator device gets a {@link WaybackShareClient} with the eight members
 * `./client.ts`'s `ShareClient` has, so `sharedTargetOf` (`./sessions.ts`)
 * hands Phase 378's pane, strips and writes this client for a way-back session
 * and they draw it unchanged. `sessions()` is the list the second Mac last
 * PUSHED; `session`, `screen`, `scrollback`, `keys`, `paste`, `say` and
 * `choose` are ASKS: whole requests, the phone's own targets and bodies,
 * queued per device until his door answers that device's hold with them
 * ({@link takeAsks}, called by `./peer-door.ts`), and settled when the second
 * Mac's answer comes back up its `POST /v1/answer` ({@link deliver}).
 *
 * ## Signed when handed, under the reverse binding
 *
 * An ask is signed at the moment it is handed to a hold, so its clock is
 * fresh, through the host's `signWayback`: his door's identity key signs it
 * under the REVERSE of the binding the device signs its own requests under,
 * and never leaves `src/main/pocket/` (`conformance:pocket` PR10). The
 * second Mac's way-back door verifies it with his door's public key as its
 * one row (`./wayback-door.ts`).
 *
 * ## A key never lands late (D31, attack-wayback stalekeys)
 *
 * A WRITE NOT HANDED TO A HOLD WITHIN {@link WAYBACK_WRITE_WAIT_MS} IS NEVER
 * HANDED (`conformance:pocket` WB4, row W10): it answers
 * `<Mac> is not answering. Nothing was sent.` and is gone, so a key typed while
 * the second Mac is away cannot arrive eleven seconds later into a prompt that
 * has moved on. An ask handed but not answered within {@link WAYBACK_ANSWER_MS}
 * answers as Phase 378's client does (row W11): a read `null`, a write
 * `<Mac> did not answer. It may not have been done.` NOTHING IS RETRIED.
 *
 * ## A page of history is 64 rows (D30, D31)
 *
 * The phone's page is 128 rows; an answer on the way back is a request body
 * under the door's 1 MiB cap and its 15 s request clock, so a page asks at
 * most `WAYBACK_PAGE_ROWS`, declared once in `./wayback-door.ts`, which holds
 * it on the second Mac.
 *
 * ## Every name from the second Mac is held before it leaves (D34)
 *
 * The pushed list's session names and group labels, and a session page's
 * name, come from another Mac and are drawn in his window. Each goes through
 * Phase 378.1's one holder, `sharedNameOf` (`./held-text.ts`: trimmed, cut to
 * `SESSION_NAME_MAX_UNITS` (120) UTF-16 units at a whole character, trimmed
 * again, the one name rule and, since this phase, no direction mark), then is
 * held to `visibleTextRefusal`, which refuses the bidi, control, line and
 * invisible shapes `sessionNameRefusal` lets through (`conformance:pocket`
 * WB5, row W12). A refused session name draws {@link WAYBACK_NAME_FALLBACK},
 * Phase 378.1's word; a refused label keeps the last good one. This is ONE
 * function, {@link heldNameOf}, and its one line is the one build/p379/SPEC.md
 * §13.4 names: 378.1's cut, then this phase's hold. Every answer is also held to the shapes the
 * phone refuses outside of (`./client.ts`'s four `…AnswerHolds`), so an answer
 * that does not hold is no answer.
 *
 * THE FIX ROUND (lens B): a screen's and a history page's SENTENCE, which the
 * strip draws whole, is written out by Phase 378.1's `heldSentence` here, as
 * `./client.ts` writes a forward screen's and page's out, so a bidi override,
 * a control or a line mark the second Mac put there never reaches his strip
 * (`conformance:pocket` WB7, row W15). A write's sentence already is, through
 * `writeAnswerOf`.
 *
 * ## His list, as the team section reads it (D15)
 *
 * {@link waybackSessions} answers each device's pushed rows as
 * `share:<16 hex of the device>:<its own id>` sessions on the machine
 * `share:<16 hex>`, labelled with the device's stored label, with
 * `machine.shared.team` the device scope's folder, which is HIS folder of the
 * project, so `sessionInProject` lists them in his project's tab. A device
 * answers while one of its holds reached his door within
 * {@link WAYBACK_QUIET_MS}; its rows draw hollow otherwise. Its level is the
 * one the second Mac's own composer told it (`level`, Phase 378 D31): the
 * second person's grant, read and never guessed.
 *
 * ## What it does not do
 *
 * It opens no connection of its own: everything rides the device's hold and
 * answer, which `./peer-door.ts` serves. It holds no key (it asks the host to
 * sign), starts no process, sets no status and writes no file. It logs no ask,
 * no answer, no name and no key: no log call here at all.
 */

import { randomBytes } from 'node:crypto';

import type {
  PocketKeyItem,
  PocketScreenAnswer,
  PocketScrollbackAnswer,
  PocketSessionAnswer,
  PocketSessionWriteId,
  PocketSessionsAnswer,
  PocketWriteAnswer
} from '@shared/ipc/pocket';
import { SHARED_MACHINE_PREFIX } from '@shared/shared-projects';
import type { Session } from '@shared/types';
import { visibleTextRefusal } from '@shared/visible-text';
import { POCKET_PEER_BODY_CAPS } from '../pocket/door/limits';
import type { PeerAsk } from '../pocket/peer-server';
import {
  SHARE_LABEL_FALLBACK,
  SHARE_WRITE_NOT_SENT,
  SHARE_WRITE_NOT_TAKEN,
  SHARE_WRITE_NO_ANSWER,
  freshWriteId,
  queryValue,
  screenAnswerHolds,
  scrollbackAnswerHolds,
  sessionAnswerHolds,
  sessionsAnswerHolds,
  sortedBodyOf,
  writeAnswerOf,
  type ShareScrollbackAsk
} from './client';
import { SHARE_SESSION_NAME_FALLBACK, heldSentence, sharedNameOf } from './held-text';
import { folderTokenOf, sharedColorOf, sharedStatusOf } from './sessions';
import { WAYBACK_PAGE_ROWS } from './wayback-door';

// ---------------------------------------------------------------------------
// The numbers
// ---------------------------------------------------------------------------

/**
 * A WRITE NOT HANDED TO A HOLD WITHIN THIS IS NEVER HANDED (D31, WB4): it
 * answers that nothing was sent. One second: longer than a hold's leg through
 * Funnel, shorter than a person notices a key gone missing.
 */
export const WAYBACK_WRITE_WAIT_MS = 1_000;

/** An ask's answer not back within this answers as Phase 378's client does (D31): a read null, a write "may not have been done". */
export const WAYBACK_ANSWER_MS = 15_000;

/** Asks waiting for a hold, per device; past it a read answers null and a write that nothing was sent. */
export const WAYBACK_QUEUE_MAX = 64;

/** A device answers while one of its holds reached his door within this (D17's thirty seconds). */
export const WAYBACK_QUIET_MS = 30_000;

/** How often the devices' answering is looked at again, so a quiet device's rows draw hollow. */
export const WAYBACK_LIVE_CHECK_MS = 5_000;

/** What a session name the second Mac sent draws when it is refused (D34): Phase 378.1's word, its own constant. */
export const WAYBACK_NAME_FALLBACK = SHARE_SESSION_NAME_FALLBACK;

/** The most answers one `POST /v1/answer` may settle. */
const ANSWERS_MAX = 4_096;

/** The four headers' bytes at most, as an ask carries them in JSON, for the budget before they are signed. */
const HEADERS_BYTES_MAX = 400;

/** A read carries no body. */
const EMPTY = Buffer.alloc(0);

// ---------------------------------------------------------------------------
// D34: a name from another Mac
// ---------------------------------------------------------------------------

/**
 * A NAME FROM THE SECOND MAC, HELD (D34, WB5): Phase 378.1's holder first
 * (`sharedNameOf`: the cut, the one name rule, no direction mark; null for a
 * value that is not a string), then held to `visibleTextRefusal`, or null when
 * refused. The one line build/p379/SPEC.md §13.4 names, made at landing.
 */
export function heldNameOf(raw: unknown): string | null {
  const cut = sharedNameOf(raw) ?? '';
  return cut.length > 0 && visibleTextRefusal(cut) === null ? cut : null;
}

/** A session name as his window draws it: held, or {@link WAYBACK_NAME_FALLBACK}. */
function sessionNameOf(raw: unknown): string {
  return heldNameOf(raw) ?? WAYBACK_NAME_FALLBACK;
}

// ---------------------------------------------------------------------------
// The host, as the way back reads it
// ---------------------------------------------------------------------------

/**
 * What this module asks of the door's host (`../pocket/ipc.ts`'s
 * `PocketSharingPort`, build/p379/SPEC.md §7.3): to sign an ask under the
 * reverse binding, and a device's public facts. Never a private key.
 * `deviceKeys` answers an ORCHESTRATOR device alone (a phone, a Sessions Mac
 * and an id no longer stored answer null, the host's row O6), so a non-null
 * answer is the one test this module makes of a device; of its scope it reads
 * the folder alone, so it names none of the door's scope modules (Phase 377's
 * DS9: the scope lives in `src/main/pocket/`).
 */
export interface WaybackHostPort {
  signWayback(deviceId: string, method: 'GET' | 'POST', target: string, body: Buffer): Record<string, string> | null;
  deviceKeys(deviceId: string): { exchangeKey: string; signingKey: string; label: string; scope: { readonly project: string } } | null;
}

export interface WaybackClientDeps {
  host(): WaybackHostPort | null;
  now?(): number;
}

// ---------------------------------------------------------------------------
// The asks
// ---------------------------------------------------------------------------

/** The route an ask names: one of the seven the second Mac serves. */
type AskRoute = 'session' | 'screen' | 'scrollback' | 'keys' | 'paste' | 'say' | 'choose';

/** What became of one ask. */
type AskOutcome =
  | { readonly kind: 'answer'; readonly status: 200 | 404; readonly body: unknown }
  | { readonly kind: 'notsent' }
  | { readonly kind: 'noanswer' };

const NOT_SENT: AskOutcome = Object.freeze({ kind: 'notsent' });
const NO_ANSWER: AskOutcome = Object.freeze({ kind: 'noanswer' });

interface QueuedAsk {
  readonly ask: string;
  readonly route: AskRoute;
  readonly method: 'GET' | 'POST';
  readonly target: string;
  readonly body: Buffer;
  readonly write: boolean;
  readonly at: number;
  handed: boolean;
  settled: boolean;
  handTimer: ReturnType<typeof setTimeout> | null;
  answerTimer: ReturnType<typeof setTimeout> | null;
  settle(outcome: AskOutcome): void;
}

/** One Orchestrator device, as his Mac holds it. */
class WaybackDevice {
  /** The first 16 hex of the device id: its sessions' machine id. */
  readonly short: string;
  list: PocketSessionsAnswer | null = null;
  /** Group id → the last label of it that held (D34: a refused label keeps the last good one). */
  readonly labels = new Map<string, string>();
  lastSeen: number | null = null;
  /** What the window was last told about its answering. */
  answeringTold: boolean | null = null;
  readonly queue: QueuedAsk[] = [];
  readonly pending = new Map<string, QueuedAsk>();
  readonly screens = new Map<string, Promise<PocketScreenAnswer | null>>();
  readonly firstSeen = new Map<string, number>();
  readonly client: WaybackShareClient;

  constructor(readonly deviceId: string) {
    this.short = deviceId.slice(0, 16);
    this.client = new WaybackShareClient(deviceId);
  }
}

let deps: { host(): WaybackHostPort | null; now(): number } = { host: () => null, now: () => Date.now() };
let running = false;
const devices = new Map<string, WaybackDevice>();
const askListeners = new Set<(deviceId: string) => void>();
const sessionListeners = new Set<() => void>();
let liveTimer: ReturnType<typeof setInterval> | null = null;

function now(): number {
  return deps.now();
}

/** The host's facts of an Orchestrator device, or null: an unknown id, a phone, a Sessions Mac (the host's own test, row O6). */
function orchestratorKeys(deviceId: string): ReturnType<WaybackHostPort['deviceKeys']> {
  const host = deps.host();
  if (host === null || typeof deviceId !== 'string') return null;
  return host.deviceKeys(deviceId);
}

/** The device's state, made the first time it is asked about while it is an Orchestrator device; dropped once it is not. */
function deviceFor(deviceId: string): WaybackDevice | null {
  if (!running) return null;
  if (orchestratorKeys(deviceId) === null) {
    if (devices.has(deviceId)) dropWaybackDevice(deviceId);
    return null;
  }
  let device = devices.get(deviceId);
  if (device === undefined) {
    device = new WaybackDevice(deviceId);
    devices.set(deviceId, device);
  }
  return device;
}

function tellSessions(): void {
  for (const cb of [...sessionListeners]) {
    try {
      cb();
    } catch {
      // One listener failing never unplugs another.
    }
  }
}

function tellAsk(deviceId: string): void {
  for (const cb of [...askListeners]) {
    try {
      cb(deviceId);
    } catch {
      // As above.
    }
  }
}

function answeringOf(device: WaybackDevice): boolean {
  return device.lastSeen !== null && now() - device.lastSeen <= WAYBACK_QUIET_MS;
}

/** Tell the window when a device with a list starts or stops answering. */
function checkAnswering(device: WaybackDevice): void {
  if (device.list === null) return;
  const answering = answeringOf(device);
  if (device.answeringTold === answering) return;
  device.answeringTold = answering;
  tellSessions();
}

/** A hold of this device reached his door: it answers. */
function seen(device: WaybackDevice): void {
  device.lastSeen = now();
  checkAnswering(device);
}

/**
 * Queue one ask for a device's next hold (D31, D32). A write waits at most
 * {@link WAYBACK_WRITE_WAIT_MS} to be handed and every ask at most
 * {@link WAYBACK_ANSWER_MS} to be answered; nothing is retried.
 */
function ask(deviceId: string, route: AskRoute, method: 'GET' | 'POST', target: string, body: Buffer): Promise<AskOutcome> {
  const device = deviceFor(deviceId);
  const write = method === 'POST';
  if (device === null || device.queue.length >= WAYBACK_QUEUE_MAX) return Promise.resolve(write ? NOT_SENT : NO_ANSWER);
  return new Promise<AskOutcome>((resolve) => {
    const item: QueuedAsk = {
      ask: randomBytes(16).toString('hex'),
      route,
      method,
      target,
      body,
      write,
      at: now(),
      handed: false,
      settled: false,
      handTimer: null,
      answerTimer: null,
      settle: (outcome) => {
        if (item.settled) return;
        item.settled = true;
        if (item.handTimer !== null) clearTimeout(item.handTimer);
        if (item.answerTimer !== null) clearTimeout(item.answerTimer);
        item.handTimer = null;
        item.answerTimer = null;
        const at = device.queue.indexOf(item);
        if (at !== -1) device.queue.splice(at, 1);
        device.pending.delete(item.ask);
        resolve(outcome);
      }
    };
    // A KEY NEVER LANDS LATE (WB4): a write still queued after a second is
    // answered "nothing was sent" and taken out, so no later hold carries it.
    if (write) {
      item.handTimer = setTimeout(() => {
        if (!item.handed) item.settle(NOT_SENT);
      }, WAYBACK_WRITE_WAIT_MS);
      item.handTimer.unref?.();
    }
    item.answerTimer = setTimeout(() => item.settle(write && !item.handed ? NOT_SENT : NO_ANSWER), WAYBACK_ANSWER_MS);
    item.answerTimer.unref?.();
    device.queue.push(item);
    tellAsk(deviceId);
  });
}

/** The answer's body when it is a 200, else undefined. */
function okBody(outcome: AskOutcome): unknown {
  return outcome.kind === 'answer' && outcome.status === 200 ? outcome.body : undefined;
}

/** The device's stored label: the `<Mac>` of every sentence. */
function labelOf(deviceId: string): string {
  return deps.host()?.deviceKeys(deviceId)?.label ?? SHARE_LABEL_FALLBACK;
}

/** A write's answer, or his Mac's own when none came (D31), as `./client.ts` answers a forward write. */
function writeAnswered(verb: PocketSessionWriteId | 'paste', write: string, outcome: AskOutcome, from: string): PocketWriteAnswer {
  const named = verb as PocketSessionWriteId;
  if (outcome.kind === 'notsent') return { verb: named, write, outcome: 'refused', reason: 'unreachable', sentence: SHARE_WRITE_NOT_SENT(from) };
  if (outcome.kind === 'noanswer') return { verb: named, write, outcome: 'failed', reason: null, sentence: SHARE_WRITE_NO_ANSWER(from) };
  if (outcome.status === 200) {
    const answer = writeAnswerOf({ status: 200, body: Buffer.from(JSON.stringify(outcome.body) ?? '', 'utf8') });
    if (answer !== null) return answer;
  }
  // A refusal before any act, or an answer that does not hold: nothing was done.
  return { verb: named, write, outcome: 'refused', reason: 'stopped', sentence: SHARE_WRITE_NOT_TAKEN(from) };
}

// ---------------------------------------------------------------------------
// The client a pane draws through
// ---------------------------------------------------------------------------

/**
 * ONE ORCHESTRATOR DEVICE'S CLIENT (D31): `./client.ts`'s `ShareClient`'s
 * eight members, read from the pushed list or asked down the device's hold.
 */
export class WaybackShareClient {
  constructor(readonly deviceId: string) {}

  /** The list the second Mac last pushed, its names held. */
  async sessions(): Promise<PocketSessionsAnswer | null> {
    return devices.get(this.deviceId)?.list ?? null;
  }

  /** One session's page; its name held (D34). */
  async session(ownerId: string): Promise<PocketSessionAnswer | null> {
    const raw = okBody(await ask(this.deviceId, 'session', 'GET', `/v1/session?id=${queryValue(ownerId)}`, EMPTY));
    if (!sessionAnswerHolds(raw)) return null;
    return { ...raw, session: { ...raw.session, name: sessionNameOf(raw.session.name) } };
  }

  /** A screen, held on the second Mac until it moves; two panes asking the same picture share one ask. */
  screen(ownerId: string, since: string | null): Promise<PocketScreenAnswer | null> {
    const target = `/v1/screen?id=${queryValue(ownerId)}${since === null ? '' : `&since=${queryValue(since)}`}`;
    const device = deviceFor(this.deviceId);
    if (device === null) return Promise.resolve(null);
    const held = device.screens.get(target);
    if (held !== undefined) return held;
    const poll = ask(this.deviceId, 'screen', 'GET', target, EMPTY)
      .then((outcome) => {
        const raw = okBody(outcome);
        // THE FIX ROUND (lens B): a screen's sentence is the strip's whole
        // text and comes from the second Mac, so it is written out as Phase
        // 378.1 writes a forward screen's out (`heldSentence`, WB7).
        return screenAnswerHolds(raw) ? { ...raw, sentence: heldSentence(raw.sentence) } : null;
      })
      .finally(() => {
        device.screens.delete(target);
      });
    device.screens.set(target, poll);
    return poll;
  }

  /** One page of history, at most {@link WAYBACK_PAGE_ROWS} rows (D31). Never held. */
  async scrollback(ownerId: string, page: ShareScrollbackAsk): Promise<PocketScrollbackAnswer | null> {
    const count = Math.max(1, Math.min(WAYBACK_PAGE_ROWS, Math.floor(page.count)));
    const target =
      `/v1/scrollback?id=${queryValue(ownerId)}&from=${queryValue(String(page.from))}&count=${queryValue(String(count))}` +
      `&depth=${queryValue(String(page.depth))}&wrap=${queryValue(String(page.wrap))}&keep=${queryValue(page.keep)}`;
    const raw = okBody(await ask(this.deviceId, 'scrollback', 'GET', target, EMPTY));
    // A page refused says the second Mac's sentence in the strip, written out (WB7).
    return scrollbackAnswerHolds(raw) ? { ...raw, sentence: heldSentence(raw.sentence) } : null;
  }

  async keys(ownerId: string, input: { keys: readonly PocketKeyItem[]; turn: string; dialog: string | null }): Promise<PocketWriteAnswer> {
    const write = freshWriteId();
    const body = sortedBodyOf({ dialog: input.dialog, keys: input.keys, session: ownerId, turn: input.turn, write });
    return writeAnswered('keys', write, await ask(this.deviceId, 'keys', 'POST', '/v1/keys', body), labelOf(this.deviceId));
  }

  async paste(ownerId: string, input: { text: string; turn: string; dialog: string | null }): Promise<PocketWriteAnswer> {
    const write = freshWriteId();
    const body = sortedBodyOf({ dialog: input.dialog, session: ownerId, text: input.text, turn: input.turn, write });
    return writeAnswered('paste', write, await ask(this.deviceId, 'paste', 'POST', '/v1/paste', body), labelOf(this.deviceId));
  }

  async say(ownerId: string, text: string): Promise<PocketWriteAnswer> {
    const write = freshWriteId();
    const body = sortedBodyOf({ session: ownerId, text, write });
    return writeAnswered('say', write, await ask(this.deviceId, 'say', 'POST', '/v1/say', body), labelOf(this.deviceId));
  }

  async choose(ownerId: string, input: { question: string; mark: string; marker: string }): Promise<PocketWriteAnswer> {
    const write = freshWriteId();
    const body = sortedBodyOf({ mark: input.mark, marker: input.marker, question: input.question, session: ownerId, write });
    return writeAnswered('choose', write, await ask(this.deviceId, 'choose', 'POST', '/v1/choose', body), labelOf(this.deviceId));
  }

  /** Nothing to close: the device's lines are the second Mac's. */
  close(): void {}
}

// ---------------------------------------------------------------------------
// The pushed list
// ---------------------------------------------------------------------------

/** What a held list draws: the same fields the second Mac fingerprints. */
function drawnOf(device: WaybackDevice): string {
  const list = device.list;
  if (list === null) return '';
  return JSON.stringify([
    answeringOf(device),
    list.level ?? null,
    list.groups.map((g) => g.label),
    list.rows.map((r) => [r.sessionId, r.name, r.statusDot, r.statusTitle, r.waiting, r.question, r.group])
  ]);
}

/**
 * Take a pushed list (D30, D34): held to the phone's shape whole or dropped
 * whole, then every session name and group label held before it is kept.
 */
function takeList(device: WaybackDevice, raw: unknown, folder: string): void {
  if (!sessionsAnswerHolds(raw)) return;
  const before = drawnOf(device);
  const own = folder.slice(folder.lastIndexOf('/') + 1);
  const groups = raw.groups.map((group) => {
    const held = heldNameOf(group.label);
    if (held !== null) device.labels.set(group.id, held);
    return { ...group, label: held ?? device.labels.get(group.id) ?? (own.length > 0 ? own : WAYBACK_NAME_FALLBACK) };
  });
  const rows = raw.rows.map((row) => ({ ...row, name: sessionNameOf(row.name) }));
  device.list = { ...raw, groups, rows };
  device.answeringTold = answeringOf(device);
  if (drawnOf(device) !== before) tellSessions();
}

/** A POST body as it arrived: bytes or text parsed once, under the answer route's cap, or an object as handed. */
function envelopeOf(body: unknown): Record<string, unknown> | null {
  let parsed: unknown = body;
  if (body instanceof Uint8Array || typeof body === 'string') {
    const bytes = typeof body === 'string' ? Buffer.byteLength(body, 'utf8') : body.byteLength;
    if (bytes > POCKET_PEER_BODY_CAPS.answer) return null;
    try {
      parsed = JSON.parse(typeof body === 'string' ? body : Buffer.from(body.buffer, body.byteOffset, body.byteLength).toString('utf8'));
    } catch {
      return null;
    }
  }
  return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : null;
}

// ---------------------------------------------------------------------------
// The surface (build/p379/SPEC.md §7.6)
// ---------------------------------------------------------------------------

/** Start answering Orchestrator devices' holds with his asks. The wiring hands the door's host. */
export function startWaybackClients(next: WaybackClientDeps): void {
  stopWaybackClients();
  deps = { host: next.host, now: next.now ?? (() => Date.now()) };
  running = true;
  liveTimer = setInterval(() => {
    for (const device of devices.values()) checkAnswering(device);
  }, WAYBACK_LIVE_CHECK_MS);
  liveTimer.unref?.();
}

/** Stop: every ask waiting answers as unanswered, every list is forgotten. The disposer's, and the tests'. */
export function stopWaybackClients(): void {
  running = false;
  if (liveTimer !== null) clearInterval(liveTimer);
  liveTimer = null;
  for (const id of [...devices.keys()]) dropWaybackDevice(id);
}

/**
 * A DEVICE GONE (Remove, or no longer an Orchestrator device): its list is
 * forgotten and every ask of it answers now, a read null and a write that
 * nothing was sent, or, once handed, that it may not have been done.
 */
export function dropWaybackDevice(deviceId: string): void {
  const device = devices.get(deviceId);
  if (device === undefined) return;
  devices.delete(deviceId);
  for (const item of [...device.queue, ...device.pending.values()]) item.settle(item.write && !item.handed ? NOT_SENT : NO_ANSWER);
  if (device.list !== null) tellSessions();
}

/** Every Orchestrator device's pushed sessions, as his list draws them (D15, D31). */
export function waybackSessions(): Session[] {
  const out: Session[] = [];
  for (const device of devices.values()) {
    const keys = orchestratorKeys(device.deviceId);
    const list = device.list;
    if (keys === null || list === null) continue;
    const machineId = `${SHARED_MACHINE_PREFIX}${device.short}`;
    const folder = keys.scope.project;
    const token = folderTokenOf(folder.slice(folder.lastIndexOf('/') + 1) || folder, keys.label);
    const answering = answeringOf(device);
    const kept = new Set<string>();
    for (const row of list.rows) {
      const id = `${machineId}:${row.sessionId}`;
      kept.add(id);
      let first = device.firstSeen.get(id);
      if (first === undefined) {
        first = now();
        device.firstSeen.set(id, first);
      }
      out.push({
        id,
        name: row.name,
        tmuxName: '',
        projectPath: token,
        cwd: token,
        agent: 'claude',
        ...sharedStatusOf(row),
        createdAt: first,
        machine: {
          id: machineId,
          label: keys.label,
          color: sharedColorOf(device.short),
          answering,
          canRestore: false,
          restoreReason: null,
          shared: { level: list.level ?? null, team: folder }
        },
        // Its record is on the second Mac, never looked for here.
        recordAbsence: 'remote'
      });
    }
    for (const id of [...device.firstSeen.keys()]) if (!kept.has(id)) device.firstSeen.delete(id);
  }
  return out;
}

/** The client and the second Mac's own id a way-back session is read and written through, or null (D31). */
export function waybackTargetOf(sessionId: string): { client: WaybackShareClient; ownerId: string } | null {
  if (typeof sessionId !== 'string' || !sessionId.startsWith(SHARED_MACHINE_PREFIX)) return null;
  const rest = sessionId.slice(SHARED_MACHINE_PREFIX.length);
  const short = rest.slice(0, 16);
  if (!/^[0-9a-f]{16}$/.test(short) || rest.charAt(16) !== ':') return null;
  const ownerId = rest.slice(17);
  if (ownerId.length === 0) return null;
  let found: WaybackDevice | null = null;
  for (const device of devices.values()) {
    if (device.short !== short) continue;
    // Two devices sharing sixteen hex is no target at all, never the wrong one.
    if (found !== null) return null;
    found = device;
  }
  if (found === null || orchestratorKeys(found.deviceId) === null) return null;
  return { client: found.client, ownerId };
}

/**
 * THE ASKS ONE HOLD ANSWER CARRIES (D32), taken in the order they were made,
 * at most `budgetBytes` of them as JSON, each signed NOW under the reverse
 * binding. A write past {@link WAYBACK_WRITE_WAIT_MS} is never handed (WB4).
 * Called by `./peer-door.ts` for a device whose hold it verified.
 */
export function takeAsks(deviceId: string, budgetBytes: number): PeerAsk[] {
  const host = deps.host();
  const device = deviceFor(deviceId);
  if (host === null || device === null) return [];
  seen(device);
  const out: PeerAsk[] = [];
  let used = 2;
  const t = now();
  while (device.queue.length > 0) {
    const item = device.queue[0];
    if (item === undefined) break;
    if (item.write && t - item.at > WAYBACK_WRITE_WAIT_MS) {
      item.settle(NOT_SENT);
      continue;
    }
    const unsigned = { ask: item.ask, route: item.route, method: item.method, target: item.target, body: item.body.toString('utf8') };
    const estimate = Buffer.byteLength(JSON.stringify(unsigned), 'utf8') + HEADERS_BYTES_MAX + 1;
    if (used + estimate > budgetBytes) {
      // One that could never fit any hold answers now rather than block the queue.
      if (out.length === 0 && estimate + 2 > budgetBytes) {
        item.settle(item.write ? NOT_SENT : NO_ANSWER);
        continue;
      }
      break;
    }
    const signed = host.signWayback(deviceId, item.method, item.target, item.body);
    const headers = signed === null ? null : signatureHeadersOf(signed);
    if (headers === null) {
      item.settle(item.write ? NOT_SENT : NO_ANSWER);
      continue;
    }
    device.queue.shift();
    item.handed = true;
    if (item.handTimer !== null) clearTimeout(item.handTimer);
    item.handTimer = null;
    device.pending.set(item.ask, item);
    const peer: PeerAsk = { ...unsigned, headers };
    out.push(peer);
    used += Buffer.byteLength(JSON.stringify(peer), 'utf8') + 1;
  }
  return out;
}

/** The four signature headers, and nothing else, from what the host signed; null when one is missing. */
function signatureHeadersOf(signed: Record<string, string>): Record<string, string> | null {
  const names = ['x-tortie-phone', 'x-tortie-timestamp', 'x-tortie-nonce', 'x-tortie-signature'] as const;
  const out: Record<string, string> = {};
  for (const name of names) {
    const v = signed[name];
    if (typeof v !== 'string' || v.length === 0) return null;
    out[name] = v;
  }
  return out;
}

/**
 * ONE `POST /v1/answer` FROM A DEVICE (D30, D31): each answer settles the ask
 * of THIS device it names, once; an answer naming an ask it was never handed,
 * or one already settled, is dropped. A pushed list replaces the last. False
 * when the device is no Orchestrator device or the body does not read.
 */
export function deliver(deviceId: string, body: unknown): boolean {
  const keys = orchestratorKeys(deviceId);
  const device = keys === null ? null : deviceFor(deviceId);
  if (keys === null || device === null) return false;
  const envelope = envelopeOf(body);
  if (envelope === null) return false;
  const answers = envelope['answers'];
  if (!Array.isArray(answers) || answers.length > ANSWERS_MAX) return false;
  seen(device);
  for (const raw of answers as unknown[]) {
    if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) continue;
    const a = raw as Record<string, unknown>;
    const id = a['ask'];
    if (typeof id !== 'string') continue;
    const item = device.pending.get(id);
    if (item === undefined) continue;
    if (a['status'] === 200 && Object.hasOwn(a, 'body')) item.settle({ kind: 'answer', status: 200, body: a['body'] });
    else if (a['status'] === 404) item.settle({ kind: 'answer', status: 404, body: null });
  }
  if (Object.hasOwn(envelope, 'list')) takeList(device, envelope['list'], keys.scope.project);
  return true;
}

/** Told each time an ask is queued for a device, so its parked hold is answered at once (D32). */
export function onAsk(cb: (deviceId: string) => void): () => void {
  askListeners.add(cb);
  return () => askListeners.delete(cb);
}

/** Told when what {@link waybackSessions} answers moved: a list pushed, a device starting or stopping answering, a device gone. */
export function onWaybackSessionsChanged(cb: () => void): () => void {
  sessionListeners.add(cb);
  return () => sessionListeners.delete(cb);
}

/** Tests only: forget everything, as a fresh process would. */
export function resetWaybackClientsForTests(): void {
  stopWaybackClients();
  askListeners.clear();
  sessionListeners.clear();
  deps = { host: () => null, now: () => Date.now() };
}
