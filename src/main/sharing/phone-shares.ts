/**
 * HIS PHONE, SHOWN THE PROJECTS THIS MAC JOINED (Phase 381,
 * build/p381/SPEC.md D4 to D19).
 *
 * ## What this module is
 *
 * The door's facts and writes for a PHONE THAT ASKED for the joins, made ONCE
 * by `src/main/capabilities.ts` over the door's own (`withoutSharedFacts`'s
 * facts and the phone's writes), and handed to the host as `phone` and to
 * nothing else: the alerts, the way back's doors, the phone's start and a
 * held device keep the door's own objects, so an alert, a way-back answer or a
 * Mac held to his door never names another person's session (D4, D17).
 *
 * ## The rows (D5 to D9)
 *
 * `sessions()` is the door's own list and the rows of every join this Mac lists
 * NOW (`./sessions.ts`'s {@link joinSessionsForPhone}: an open Sessions join's
 * and an Orchestrator join's, never the way back's), each only while its shared
 * id is one a phone can name ({@link isPhoneSessionId}, the writes' grammar);
 * `projects()` the door's own and one row per such join. So the one composer
 * (`../pocket/routes.ts`, unchanged) groups a join under the owner's project
 * name and its From. A shared row offers no End, Rename, Remove or Start,
 * carries no conversation (`catchUp` null, no turns), and its question and
 * choices come only from a page relayed under {@link PAGE_FRESH_MS} ago.
 *
 * ## The relay (D10 to D16)
 *
 * A read or a write on a shared id goes through the client this Mac already
 * holds for that join, so the owner's door keeps deciding the scope and the
 * level, and this Mac narrows at Read:
 *
 *  - the resolver ({@link PhoneSharesDeps.target}, `joinTargetForPhone`) is
 *    asked as each relay begins and AGAIN as the statement right before every
 *    client call, after every await; null is the id nobody has (D10);
 *  - the screen is read UNHELD (`screenNow`), at most once a
 *    {@link PHONE_SHARE_SCREEN_EVERY_MS} per session, and the PHONE's poll is
 *    held here, up to {@link PHONE_SHARE_HOLD_MS}, so a phone never takes a
 *    slot the window's panes use (D11);
 *  - at Read the screen carries no `typable`, `paste` or `pages`, the page no
 *    reply, and a write sends nothing (D12, D15);
 *  - every relayed read answers inside {@link PHONE_SHARE_READ_MS}, a write
 *    inside {@link PHONE_SHARE_WRITE_MS}, each below the door's own answer
 *    clock, and a write is sent once and never again (D13, D15);
 *  - at most ONE relayed read is in flight per join, the next no sooner than
 *    {@link PHONE_SHARE_GAP_MS} after the last began (D14);
 *  - every relayed read is handed its relay and so goes by the client's phone
 *    read path (the fix round): it begins only while a line stays free for the
 *    window's list and writes, a window request that would wait cuts it, and
 *    it ends, line included, by its bound;
 *  - End, Remove and Rename on any shared id, and every verb on a shared id the
 *    resolver does not answer, reach the door's own verb as the id nobody has
 *    ({@link POCKET_NO_SESSION}), so they answer an unknown id's bytes (D16).
 *
 * ## What it does not do
 *
 * It logs nothing (D19): no name, screen, page, text, key or sentence crosses
 * a log line here. It sets no status, starts nothing and holds no key.
 */

import {
  POCKET_NO_REPLY,
  type PocketEndOffer,
  type PocketReplyOffer,
  type PocketScreen,
  type PocketScreenAnswer,
  type PocketScrollbackAnswer,
  type PocketWriteAnswer
} from '@shared/ipc/pocket';
import type { SessionChoiceInfo, SessionChoiceOption } from '@shared/ipc/sessions';
import { isSharedSessionId, type SharedLevel } from '@shared/shared-projects';
import type { Project, Session } from '@shared/types';
import { POCKET_NO_SESSION } from '../pocket/device-writes';
import type {
  PocketFacts,
  PocketPasteOutcome,
  PocketPasteRefusal,
  PocketReplyOutcome,
  PocketReplyRefusal,
  PocketStillAllowed,
  PocketWrites
} from '../pocket/routes';
import { SHARE_WRITE_NOT_TAKEN, SHARE_WRITE_NO_ANSWER, type PhoneShareClient, type ShareRelay } from './client';
import { heldSentence } from './held-text';
import { joinProjectsForPhone, joinSessionsForPhone, joinTargetForPhone, sharedSessionPartsOf } from './sessions';

/** D11: one relayed screen read of one shared session, at most this often. */
export const PHONE_SHARE_SCREEN_EVERY_MS = 1_000;
/** D11, D13: how long the phone's screen poll is held here before `unchanged`. */
export const PHONE_SHARE_HOLD_MS = 10_000;
/** D13: the bound on any other relayed read (the page, a page of history). */
export const PHONE_SHARE_READ_MS = 10_000;
/** D13: the bound on a relayed write; past it, `failed`, never sent again. */
export const PHONE_SHARE_WRITE_MS = 12_000;
/** D14: the least time between two relayed reads' starts on one join. */
export const PHONE_SHARE_GAP_MS = 250;

/** D12: a relayed page's question and choices are drawn only while this fresh. */
const PAGE_FRESH_MS = 15_000;
/** D12: a relayed page is dropped once this old. */
const PAGE_KEEP_MS = 30_000;
/** How finely a wait asks `closing()`. */
const WAIT_SLICE_MS = 50;
/** The revision an unreachable screen answer carries when there is no other: 12 hex. */
const NO_REVISION = '000000000000';
/** The most choices a relayed page's question keeps. */
const PAGE_CHOICES_MAX = 64;

/** What the resolver answers for a shared id: the join's client, the owner's id, the level and the owner's From. */
export interface PhoneShareTarget {
  client: PhoneShareClient;
  ownerId: string;
  level: SharedLevel;
  from: string;
}

/** The phone's facts and writes with the joins (D4), and the level of a shared row (D8). */
export interface PhoneShares {
  readonly facts: PocketFacts;
  readonly writes: PocketWrites;
  levelOf(sessionId: string): SharedLevel | null;
}

/** What {@link createPhoneShares} is handed. */
export interface PhoneSharesDeps {
  /** The door's own facts (`withoutSharedFacts`'s). */
  facts: PocketFacts;
  /** The door's own writes. */
  writes: PocketWrites;
  now?(): number;
  /** The one resolver; `./sessions.ts`'s {@link joinTargetForPhone} unless a test hands its own. */
  target?(sessionId: string): PhoneShareTarget | null;
}

/**
 * D6, JS12: a session id a phone can name, the writes' own grammar
 * (`../pocket/writes.ts` `isSessionId`, read one character at a time): 1 to 128
 * of `[A-Za-z0-9._:-]`. A joined row whose shared id is not one is not listed,
 * because the phone could neither open it nor write to it.
 */
export function isPhoneSessionId(value: string): boolean {
  if (typeof value !== 'string' || value.length < 1 || value.length > 128) return false;
  for (const ch of value) {
    const letter = (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z');
    const digit = ch >= '0' && ch <= '9';
    const mark = ch === '.' || ch === '_' || ch === ':' || ch === '-';
    if (!letter && !digit && !mark) return false;
  }
  return true;
}

/** Every member of {@link PocketFacts}, each named, so a member added later does not compile without a decision. */
type EveryFact = { readonly [K in keyof Required<PocketFacts>]: PocketFacts[K] };

/** A reply's refusals a relayed `keys`, `say` or `choose` may carry back (`../pocket/routes.ts` `PocketReplyRefusal`). */
const REPLY_REASONS: readonly PocketReplyRefusal[] = [
  'gone',
  'changed',
  'unpressable',
  'unsayable',
  'stopped',
  'empty',
  'long',
  'character',
  'unreachable'
];
/** A paste's refusals a relayed `paste` may carry back (`../pocket/routes.ts` `PocketPasteRefusal`). */
const PASTE_REASONS: readonly PocketPasteRefusal[] = ['gone', 'changed', 'unreachable', 'machine', 'empty', 'long', 'character', 'stopped'];

/** The four writes a phone may relay (D15). */
type RelayedVerb = 'keys' | 'paste' | 'say' | 'choose';

/**
 * D15: THE ONE MAP from the owner's answer to the verb's outcome. `done` is
 * done; `refused` keeps the owner's reason where it is one of that verb's, else
 * `stopped`; `failed` keeps its sentence; `busy` (another write in flight at
 * the owner) is refused `stopped`. Every sentence was held by the client.
 */
export function relayedOutcomeOf(verb: 'paste', answer: PocketWriteAnswer, from: string): PocketPasteOutcome;
export function relayedOutcomeOf(verb: 'keys' | 'say' | 'choose', answer: PocketWriteAnswer, from: string): PocketReplyOutcome;
export function relayedOutcomeOf(verb: RelayedVerb, answer: PocketWriteAnswer, from: string): PocketReplyOutcome | PocketPasteOutcome {
  if (answer.outcome === 'done') return { outcome: 'done' };
  if (answer.outcome === 'failed') return { outcome: 'failed', sentence: answer.sentence ?? SHARE_WRITE_NO_ANSWER(from) };
  const sentence = answer.sentence ?? SHARE_WRITE_NOT_TAKEN(from);
  const said = answer.outcome === 'refused' ? answer.reason : null;
  if (verb === 'paste') {
    const reason = PASTE_REASONS.find((r) => r === said) ?? 'stopped';
    return { outcome: 'refused', reason, sentence };
  }
  const reason = REPLY_REASONS.find((r) => r === said) ?? 'stopped';
  return { outcome: 'refused', reason, sentence };
}

/** A relayed page, as kept for the phone (D12): its question and choices held, its reply copied. */
interface Page {
  readonly at: number;
  readonly question: string | null;
  readonly options: SessionChoiceOption[];
  readonly reply: PocketReplyOffer;
}

/** One join's relayed reads (D14): at most one in flight, starts at least the gap apart. */
interface Lane {
  busy: boolean;
  started: number;
  readonly waiting: Set<() => void>;
}

/** What one relayed read came to: the client's answer, or no turn before the bound or the close. */
type Relayed<T> = { readonly late: false; readonly value: T | null } | { readonly late: true };

const END_NONE: PocketEndOffer = Object.freeze({ state: 'none' }) as PocketEndOffer;

/**
 * D4: the phone's facts and writes, with the joins, made ONCE. See the file
 * header for every rule; each is held where it is written below.
 */
export function createPhoneShares(deps: PhoneSharesDeps): PhoneShares {
  const base = deps.facts;
  const own = deps.writes;
  const now = (): number => deps.now?.() ?? Date.now();
  const target = (sessionId: string): PhoneShareTarget | null => (deps.target ?? joinTargetForPhone)(sessionId);
  const pages = new Map<string, Page>();
  const lanes = new Map<string, Lane>();
  const lastScreenAt = new Map<string, number>();

  /** Wait `ms`, or less when `stop()` holds, asking it every {@link WAIT_SLICE_MS}. */
  const pause = async (ms: number, stop: () => boolean): Promise<void> => {
    const until = now() + ms;
    while (!stop()) {
      const left = until - now();
      if (left <= 0) return;
      await new Promise<void>((resolve) => setTimeout(resolve, Math.min(left, WAIT_SLICE_MS)));
    }
  };

  /**
   * D14: ONE relayed read of one join, run once its lane is free and the gap
   * has passed, and answered by the bound. `start` is told the moment the lane
   * is taken. The lane is held until the client's own promise settles, so a
   * read that outlived its bound still counts as the one in flight. `read` is
   * handed the relay (the fix round): the rest of the bound and the poll's
   * close, so the client's read, its line included, ends by the bound too and
   * never holds the line the window needs.
   */
  const relayRead = async <T>(
    sessionId: string,
    until: number,
    stop: () => boolean,
    start: () => void,
    read: (relay: ShareRelay) => Promise<T | null>
  ): Promise<Relayed<T>> => {
    const key = sharedSessionPartsOf(sessionId)?.joinId ?? sessionId;
    let lane = lanes.get(key);
    if (lane === undefined) {
      lane = { busy: false, started: Number.NEGATIVE_INFINITY, waiting: new Set() };
      lanes.set(key, lane);
    }
    for (;;) {
      if (stop() || now() >= until) return { late: true };
      if (!lane.busy) {
        const gap = lane.started + PHONE_SHARE_GAP_MS - now();
        if (gap <= 0) break;
        await pause(Math.min(gap, until - now()), stop);
        continue;
      }
      const held = lane;
      await new Promise<void>((resolve) => {
        const wake = (): void => {
          clearTimeout(timer);
          held.waiting.delete(wake);
          resolve();
        };
        const timer = setTimeout(wake, Math.max(0, Math.min(until - now(), WAIT_SLICE_MS)));
        held.waiting.add(wake);
      });
    }
    lane.busy = true;
    lane.started = now();
    start();
    const taken = lane;
    const running = read({ ms: Math.max(0, until - now()), stop }).then(
      (value) => value,
      () => null
    );
    void running.finally(() => {
      taken.busy = false;
      for (const wake of [...taken.waiting]) wake();
    });
    let timer: ReturnType<typeof setTimeout> | undefined;
    const bound = new Promise<'late'>((resolve) => {
      timer = setTimeout(() => resolve('late'), Math.max(0, until - now()));
    });
    try {
      const settled = await Promise.race([running, bound]);
      return settled === 'late' ? { late: true } : { late: false, value: settled };
    } finally {
      if (timer !== undefined) clearTimeout(timer);
    }
  };

  /** A write's answer by its bound (D13), or null: the client call keeps running, its answer unread. */
  const bounded = async (sent: Promise<PocketWriteAnswer>): Promise<PocketWriteAnswer | null> => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const bound = new Promise<null>((resolve) => {
      timer = setTimeout(() => resolve(null), PHONE_SHARE_WRITE_MS);
    });
    try {
      return await Promise.race([sent.then((a) => a, () => null), bound]);
    } finally {
      if (timer !== undefined) clearTimeout(timer);
    }
  };

  /** A relayed page still fresh enough to draw (D9, D12), pruning those past keeping. */
  const pageOf = (sessionId: string): Page | null => {
    const at = now();
    for (const [id, page] of pages) if (at - page.at > PAGE_KEEP_MS) pages.delete(id);
    const page = pages.get(sessionId);
    return page !== undefined && at - page.at <= PAGE_FRESH_MS ? page : null;
  };

  /** The page's choices, each marker digits and each text held (D12), or none. */
  const optionsOf = (raw: unknown): SessionChoiceOption[] => {
    if (!Array.isArray(raw)) return [];
    const out: SessionChoiceOption[] = [];
    for (const option of raw.slice(0, PAGE_CHOICES_MAX)) {
      if (typeof option !== 'object' || option === null) return [];
      const { marker, text } = option as { marker?: unknown; text?: unknown };
      if (typeof marker !== 'string' || !/^[0-9]{1,16}$/.test(marker) || typeof text !== 'string') return [];
      out.push({ marker, text: heldSentence(text) ?? '' });
    }
    return out;
  };

  /** D12: relay one page into the cache. Answers nothing: the conversation is the owner's. */
  const relayPage = async (sessionId: string): Promise<void> => {
    const relayed = await relayRead(
      sessionId,
      now() + PHONE_SHARE_READ_MS,
      () => false,
      () => undefined,
      (relay) => {
        const t = target(sessionId);
        return t === null ? Promise.resolve(null) : t.client.session(t.ownerId, relay);
      }
    );
    if (relayed.late || relayed.value === null) return;
    const page = relayed.value.session;
    const offered = page.reply;
    const reply: PocketReplyOffer =
      offered === undefined
        ? POCKET_NO_REPLY
        : { question: offered.question, mark: offered.mark, pressable: [...offered.pressable], command: null, canSay: offered.canSay };
    pages.set(sessionId, {
      at: now(),
      question: typeof page.question === 'string' && page.question.length > 0 ? heldSentence(page.question) : null,
      options: optionsOf((page as { choices?: unknown }).choices),
      reply
    });
  };

  /** D12, D13: an answer that says the owner cannot be read now. */
  const unreachableScreen = (sessionId: string): PocketScreenAnswer => ({
    sessionId,
    revision: NO_REVISION,
    at: now(),
    unchanged: false,
    screen: null,
    why: 'unreachable',
    sentence: null
  });

  /** D12: at Read the screen takes no keys, no paste and no page; at Read and write it is the owner's. */
  const narrowed = (answer: PocketScreenAnswer, level: SharedLevel): PocketScreenAnswer => {
    if (level === 'read-write' || answer.screen === null) return answer;
    const screen: PocketScreen = { ...answer.screen, typable: false };
    delete screen.paste;
    delete screen.pages;
    return { ...answer, screen };
  };

  /**
   * D11: the PHONE's screen poll for a shared session, held here. The owner is
   * read unheld at once; an answer whose revision is not `since` is answered;
   * otherwise it is read again no sooner than a second after the last read, until
   * the revision moves, `closing()`, or the hold ends, when the phone's own
   * revision is answered `unchanged`.
   */
  const relayScreen = async (sessionId: string, since: string | null, closing: () => boolean): Promise<PocketScreenAnswer> => {
    const until = now() + PHONE_SHARE_HOLD_MS;
    const held = (): PocketScreenAnswer =>
      since === null
        ? unreachableScreen(sessionId)
        : { sessionId, revision: since, at: now(), unchanged: true, screen: null, why: null, sentence: null };
    for (;;) {
      const last = lastScreenAt.get(sessionId);
      if (last !== undefined) {
        const wait = last + PHONE_SHARE_SCREEN_EVERY_MS - now();
        if (wait > 0) await pause(Math.min(wait, until - now()), closing);
      }
      if (closing() || now() >= until) return held();
      const relayed = await relayRead(
        sessionId,
        until,
        closing,
        () => {
          lastScreenAt.set(sessionId, now());
          for (const [id, at] of lastScreenAt) if (now() - at > PAGE_KEEP_MS) lastScreenAt.delete(id);
        },
        (relay) => {
          const t = target(sessionId);
          return t === null ? Promise.resolve(null) : t.client.screenNow(t.ownerId, relay);
        }
      );
      if (relayed.late) return held();
      const answer = relayed.value;
      const t = target(sessionId);
      if (answer === null || t === null) return unreachableScreen(sessionId);
      if (since === null || answer.revision !== since) return narrowed(answer, t.level);
    }
  };

  const facts: EveryFact = {
    // D5, D6: the door's own, then the joins this Mac lists now, each a row a phone can name.
    sessions: () => [...base.sessions(), ...joinSessionsForPhone().filter((s) => isPhoneSessionId(s.id))],
    projects: (): readonly Project[] => [...base.projects(), ...joinProjectsForPhone()],
    blockedSince: base.blockedSince.bind(base),
    wakes: base.wakes.bind(base),
    // D9, D12: a shared row's question and choices only from a page relayed under 15 s ago.
    activity: (sessionId) => {
      if (!isSharedSessionId(sessionId)) return base.activity(sessionId);
      const page = pageOf(sessionId);
      if (page === null) return undefined;
      const choice: SessionChoiceInfo = page.options.length > 0 ? { atChoice: true, options: page.options } : { atChoice: false };
      return page.question === null ? { choice } : { question: page.question, choice };
    },
    statusWord: base.statusWord.bind(base),
    agentLabel: base.agentLabel.bind(base),
    machineLabel: base.machineLabel.bind(base),
    emptyLine: base.emptyLine,
    listStopped: base.listStopped?.bind(base),
    // D12: a shared id's refresh relays the owner's page into the cache and answers no counts.
    refresh: async (sessionId) => {
      if (isSharedSessionId(sessionId)) {
        await relayPage(sessionId);
        return null;
      }
      return base.refresh === undefined ? null : await base.refresh(sessionId);
    },
    // D9: no conversation is carried; the composer's turns answer the remote note.
    catchUp: (sessionId) => (isSharedSessionId(sessionId) ? Promise.resolve(null) : base.catchUp(sessionId)),
    lastTurn: (sessionId) => (isSharedSessionId(sessionId) ? Promise.resolve({ answerText: null, turnCount: 0 }) : base.lastTurn(sessionId)),
    turns: (sessionId, range) => (isSharedSessionId(sessionId) ? Promise.resolve({ turns: [], more: false }) : base.turns(sessionId, range)),
    handoff: (session: Session) => (isSharedSessionId(session.id) ? null : base.handoff(session)),
    // D9: no End, Remove or Rename on a shared row.
    endOffer: base.endOffer === undefined ? undefined : (session) => (isSharedSessionId(session.id) ? END_NONE : base.endOffer!(session)),
    // D12: the owner's reply at Read and write, from a fresh relayed page; none at Read.
    replyOffer: async (session, drawn) => {
      if (!isSharedSessionId(session.id)) return base.replyOffer === undefined ? POCKET_NO_REPLY : await base.replyOffer(session, drawn);
      const t = target(session.id);
      const page = pageOf(session.id);
      if (t === null || t.level !== 'read-write' || page === null) return POCKET_NO_REPLY;
      // The command was dropped once, where the page was kept (`relayPage`).
      return { question: page.reply.question, mark: page.reply.mark, pressable: [...page.reply.pressable], command: page.reply.command, canSay: page.reply.canSay };
    },
    screen:
      base.screen === undefined
        ? undefined
        : (session, since, closing) =>
            isSharedSessionId(session.id) ? relayScreen(session.id, since, closing) : base.screen!(session, since, closing),
    // D13: a page of history, relayed and bounded; unreachable past the bound.
    scrollback:
      base.scrollback === undefined
        ? undefined
        : async (session, ask, closing): Promise<PocketScrollbackAnswer> => {
            if (!isSharedSessionId(session.id)) return base.scrollback!(session, ask, closing);
            const relayed = await relayRead(
              session.id,
              now() + PHONE_SHARE_READ_MS,
              closing,
              () => undefined,
              (relay) => {
                const t = target(session.id);
                return t === null
                  ? Promise.resolve(null)
                  : t.client.scrollback(t.ownerId, { from: ask.from, count: ask.count, depth: ask.depth, wrap: ask.wrap, keep: ask.keep }, relay);
              }
            );
            if (!relayed.late && relayed.value !== null) return relayed.value;
            return { sessionId: session.id, at: now(), from: null, depth: null, wrap: null, space: null, styles: [], rows: [], why: 'unreachable', sentence: null };
          },
    // The phone's start keeps the door's own (`withoutSharedCore`).
    start: base.start?.bind(base),
    removeConfirmOf:
      base.removeConfirmOf === undefined ? undefined : (session) => (isSharedSessionId(session.id) ? null : base.removeConfirmOf!(session)),
    pasteAllowed: base.pasteAllowed?.bind(base),
    renameOffer: base.renameOffer === undefined ? undefined : (session) => !isSharedSessionId(session.id) && base.renameOffer!(session),
    renames: base.renames?.bind(base),
    now: base.now?.bind(base)
  };

  /**
   * D15: one relayed write, once. Resolved as it begins; at Read, or once the
   * door's last check fails, refused with nothing sent; otherwise the client's
   * verb, as the statement after that check with nothing awaited between,
   * bounded, never retried. An id the resolver does not answer is the door's
   * own verb's, handed the id nobody has (D16).
   */
  const writes: PocketWrites = {
    // D16: End, Remove and Rename on a shared id are the id nobody has's.
    end: (input) => own.end({ sessionId: isSharedSessionId(input.sessionId) ? POCKET_NO_SESSION : input.sessionId, batch: input.batch }),
    remove: (input) => own.remove({ sessionId: isSharedSessionId(input.sessionId) ? POCKET_NO_SESSION : input.sessionId }),
    rename: (input) => own.rename({ sessionId: isSharedSessionId(input.sessionId) ? POCKET_NO_SESSION : input.sessionId, name: input.name }),
    start: (input, still) => own.start(input, still),
    keys: async (input, still: PocketStillAllowed) => {
      if (!isSharedSessionId(input.sessionId)) return own.keys(input, still);
      const t = target(input.sessionId);
      if (t === null) return own.keys({ sessionId: POCKET_NO_SESSION, keys: input.keys, turn: input.turn, dialog: input.dialog }, still);
      if (t.level !== 'read-write' || !still()) return { outcome: 'refused', reason: 'stopped', sentence: SHARE_WRITE_NOT_TAKEN(t.from) };
      const answer = await bounded(t.client.keys(t.ownerId, { keys: input.keys, turn: input.turn, dialog: input.dialog }));
      return answer === null ? { outcome: 'failed', sentence: SHARE_WRITE_NO_ANSWER(t.from) } : relayedOutcomeOf('keys', answer, t.from);
    },
    paste: async (input, still: PocketStillAllowed) => {
      if (!isSharedSessionId(input.sessionId)) return own.paste(input, still);
      const t = target(input.sessionId);
      if (t === null) return own.paste({ sessionId: POCKET_NO_SESSION, text: input.text, turn: input.turn, dialog: input.dialog }, still);
      if (t.level !== 'read-write' || !still()) return { outcome: 'refused', reason: 'stopped', sentence: SHARE_WRITE_NOT_TAKEN(t.from) };
      const answer = await bounded(t.client.paste(t.ownerId, { text: input.text, turn: input.turn, dialog: input.dialog }));
      return answer === null ? { outcome: 'failed', sentence: SHARE_WRITE_NO_ANSWER(t.from) } : relayedOutcomeOf('paste', answer, t.from);
    },
    say: async (input, still: PocketStillAllowed) => {
      if (!isSharedSessionId(input.sessionId)) return own.say(input, still);
      const t = target(input.sessionId);
      if (t === null) return own.say({ sessionId: POCKET_NO_SESSION, text: input.text }, still);
      if (t.level !== 'read-write' || !still()) return { outcome: 'refused', reason: 'stopped', sentence: SHARE_WRITE_NOT_TAKEN(t.from) };
      const answer = await bounded(t.client.say(t.ownerId, input.text));
      return answer === null ? { outcome: 'failed', sentence: SHARE_WRITE_NO_ANSWER(t.from) } : relayedOutcomeOf('say', answer, t.from);
    },
    choose: async (input, still: PocketStillAllowed) => {
      if (!isSharedSessionId(input.sessionId)) return own.choose(input, still);
      const t = target(input.sessionId);
      if (t === null) {
        return own.choose({ sessionId: POCKET_NO_SESSION, question: input.question, mark: input.mark, marker: input.marker }, still);
      }
      if (t.level !== 'read-write' || !still()) return { outcome: 'refused', reason: 'stopped', sentence: SHARE_WRITE_NOT_TAKEN(t.from) };
      const answer = await bounded(t.client.choose(t.ownerId, { question: input.question, mark: input.mark, marker: input.marker }));
      return answer === null ? { outcome: 'failed', sentence: SHARE_WRITE_NO_ANSWER(t.from) } : relayedOutcomeOf('choose', answer, t.from);
    }
  };

  return {
    facts,
    writes,
    // D8: the level a shared row is marked with, `read` when its owner sent none (the narrower).
    levelOf: (sessionId) => (isSharedSessionId(sessionId) ? (target(sessionId)?.level ?? null) : null)
  };
}
