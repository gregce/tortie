/**
 * WHEN THE SHARED PANE ASKS ITS SESSION'S REPLY OFFER AGAIN (Phase 378's fix
 * round, lens 3; build/p378/SPEC.md D38).
 *
 * The offer (`sharing:session`'s `reply`) says which options of a question may
 * be pressed and whether one message may go. The pane asked it only when a
 * picture's question id moved. Claude Code's hook moves that id about 20 ms
 * BEFORE its question is drawn, so the one read a question got usually saw no
 * option to press, nothing asked again, and a digit went as a key (12 of 15
 * live, across his two Macs).
 *
 * THE PHONE'S OWN RULE, ported (ios/Tortie/Screens/SessionScreen.swift,
 * `StatusFollow`), with the window's mark added: a picture whose MARK (its
 * question id, whether it asks, and the window's mark while it asks) differs
 * from the mark the last read STARTED at asks for a read; at most one is in
 * flight, and reads start at least {@link OFFER_GAP_MS} apart; a change seen
 * meanwhile is read once both have ended, if the newest picture still
 * differs. A landed write asks again whatever the mark, because a prompt
 * emptied or filled moves no mark.
 *
 * AND ONE ASK THAT WAITS FOR NOTHING ({@link OfferFollow.at}): a digit typed
 * inside a question whose offer was read at another mark asks a read at the
 * drawn mark NOW (no gap), and the pane's sender holds that digit until it
 * lands, at most {@link OFFER_WAIT_MS}, then decides between `choose` and the
 * key over the offer of the picture he pressed against. So does a digit over
 * an offer read at its own mark that lists NOTHING to press, ONCE per mark:
 * the owner's Mac lists a question's options when its own reader of that
 * session has read them, which can come after the picture that draws them
 * (the probe's LV, 2026-12-02: the offer was read at the question's own mark
 * before its options were, the picture never moved again, and the digit went
 * as a key).
 *
 * Pure: the read, the mark, the clock and the timers are handed in, so the
 * rows that hold it (R3b, R3c) drive it with no window. It reads no answer's
 * words, sets no status and sends nothing but the read.
 */

import type { PocketReplyOffer, PocketScreen } from '@shared/ipc';

/** The least time between two reads' starts: the phone's second. */
export const OFFER_GAP_MS = 1_000;
/** The longest a digit waits for an offer read at its picture's mark. */
export const OFFER_WAIT_MS = 2_000;

/** A picture's mark: what decides whether the offer read at another picture still says what this one offers. */
export function offerMarkOf(screen: Pick<PocketScreen, 'turn' | 'asking' | 'dialog'>): string {
  return `${screen.turn}\u0000${screen.asking ? '1' : '0'}\u0000${screen.dialog ?? ''}`;
}

/** What the follower is handed. Every reader is asked when it is needed and never captured. */
export interface OfferFollowDeps {
  /** One read of the session's reply offer; null for no answer. */
  read(): Promise<PocketReplyOffer | null>;
  /** The drawn picture's mark now, or null before the first picture. */
  mark(): string | null;
  /** Whether the offer is asked at all now: Read and write only (D38). */
  enabled(): boolean;
  /** A read landed: the offer it read (null for none), and the mark it started at. */
  took(offer: PocketReplyOffer | null, mark: string | null): void;
  now(): number;
  setTimer(run: () => void, ms: number): unknown;
  clearTimer(handle: unknown): void;
}

interface Waiter {
  readonly mark: string;
  /** The first read whose landing lets it go: one that started at or after this number. */
  readonly need: number;
  /** Let it go: once, whichever comes first. */
  readonly resolve: () => void;
  timer: unknown;
}

/** THE PANE'S ONE FOLLOWER of its session's reply offer. Memory only. */
export class OfferFollow {
  private reading = false;
  /** A read may start at or after this, but for an urgent one. */
  private coolingUntil = 0;
  private cooling: unknown = null;
  /** A change, or a landed write, arrived while a read was in flight or cooling. */
  private wanted = false;
  /** A landed write's ask: read again even when the mark has not moved. */
  private forced = false;
  /** A digit's ask: start as soon as nothing is in flight, the gap ignored. */
  private urgent = false;
  /** The mark the last read STARTED at. */
  private seen: string | null = null;
  /** The mark the read whose answer is held started at; null before the first. */
  private readAt: string | null = null;
  /** How many reads have started; the read in flight, or the last, is this number. */
  private started = 0;
  /** The number of the read whose answer is held. */
  private landed = 0;
  /** The mark a digit last asked one more read at, over an offer that listed nothing to press. */
  private freshAt: string | null = null;
  private waiters: Waiter[] = [];
  private stopped = false;

  constructor(private readonly deps: OfferFollowDeps) {}

  /** A picture was drawn: read again when its mark differs from the one the last read started at. */
  picture(): void {
    const mark = this.deps.mark();
    if (mark === null) return;
    if (this.seen === null || mark !== this.seen) this.ask(false, false);
  }

  /** A write landed, or the level rose: read again whatever the mark. */
  again(): void {
    this.ask(true, false);
  }

  /**
   * The offer at `mark`, for a digit pressed against it: null when the offer
   * held was read at `mark` and nothing is in flight; otherwise a read at the
   * drawn mark is asked NOW, and the promise resolves when a read started at
   * `mark` lands, when the drawn picture has moved off `mark`, after
   * {@link OFFER_WAIT_MS}, or when the follower stops. It never rejects.
   *
   * `empty`: the offer held lists nothing to press. Then ONE more read is
   * asked even at its own mark, and waited for, once per mark: a second digit
   * at the same picture is decided over what that read said.
   */
  at(mark: string, empty = false): Promise<void> | null {
    if (this.stopped || !this.deps.enabled()) return null;
    const current = !this.reading && this.readAt === mark;
    const again = empty && this.readAt === mark && this.freshAt !== mark;
    if (current && !again) return null;
    if (again) this.freshAt = mark;
    // The read to wait for: the one in flight when it started at this mark and
    // nothing more is wanted of it, else the next to start.
    const need = !again && this.reading && this.seen === mark ? this.started : this.started + 1;
    const waited = new Promise<void>((resolve) => {
      const waiter: Waiter = {
        mark,
        need,
        resolve: () => {
          if (!this.waiters.includes(waiter)) return;
          this.waiters = this.waiters.filter((w) => w !== waiter);
          this.deps.clearTimer(waiter.timer);
          resolve();
        },
        timer: null
      };
      this.waiters.push(waiter);
      waiter.timer = this.deps.setTimer(() => waiter.resolve(), OFFER_WAIT_MS);
    });
    if (need > this.started) this.ask(false, true);
    return waited;
  }

  /** The pane went away or its level fell: nothing more is asked, and every waiter is let go. */
  stop(): void {
    this.stopped = true;
    if (this.cooling !== null) this.deps.clearTimer(this.cooling);
    this.cooling = null;
    this.wanted = false;
    for (const w of [...this.waiters]) w.resolve();
    this.waiters = [];
  }

  /** Whether a read is in flight. For the rows. */
  inFlight(): boolean {
    return this.reading;
  }

  private ask(force: boolean, urgent: boolean): void {
    if (this.stopped || !this.deps.enabled()) return;
    if (force) this.forced = true;
    if (urgent) this.urgent = true;
    if (this.reading || (!this.urgent && this.deps.now() < this.coolingUntil)) {
      this.wanted = true;
      return;
    }
    this.start();
  }

  private start(): void {
    this.wanted = false;
    this.forced = false;
    this.urgent = false;
    const mark = this.deps.mark();
    this.seen = mark;
    this.reading = true;
    this.started += 1;
    const number = this.started;
    this.coolingUntil = this.deps.now() + OFFER_GAP_MS;
    if (this.cooling !== null) this.deps.clearTimer(this.cooling);
    this.cooling = this.deps.setTimer(() => {
      this.cooling = null;
      this.next();
    }, OFFER_GAP_MS);
    void this.deps
      .read()
      .then(
        (offer) => offer,
        () => null
      )
      .then((offer) => {
        this.reading = false;
        if (this.stopped) return;
        this.readAt = mark;
        this.landed = number;
        this.deps.took(offer, mark);
        this.settleWaiters();
        this.next();
      });
  }

  /** A read ended or its gap passed: read again for what came meanwhile, if the newest picture still differs. */
  private next(): void {
    if (this.stopped || this.reading || !this.wanted) return;
    if (!this.urgent && this.deps.now() < this.coolingUntil) return;
    const mark = this.deps.mark();
    if (!this.forced && !this.urgent && mark === this.seen) {
      this.wanted = false;
      return;
    }
    this.start();
  }

  /** Let go every waiter whose read landed at its mark, or whose picture moved on. */
  private settleWaiters(): void {
    const drawn = this.deps.mark();
    for (const w of [...this.waiters]) {
      if ((this.landed >= w.need && this.readAt === w.mark) || drawn !== w.mark) w.resolve();
    }
  }
}
