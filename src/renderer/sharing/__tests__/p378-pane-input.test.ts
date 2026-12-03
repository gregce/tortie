/**
 * Rows R1 to R4 (Phase 378, build/p378/SPEC.md D37, D38): what the shared pane
 * sends, and when. The pane's input is ./key-map.ts, and these rows drive it
 * as the pane wires it, over a recording writer that counts every write the
 * bridge would carry to main.
 *
 *  R1  At Read, 100 keys, a paste and a digit reach 0 calls: through the
 *      SHIPPING xterm, unopened, made with the pane's own `disableStdin` rule
 *      and wired to the sender even though the pane wires nothing at Read (the
 *      worst case), and through the sender called directly. Beside it, the same
 *      drive at Read and write DOES reach the writer, so a writer that cannot
 *      see a call is not what makes the first half pass.
 *  R2  The key map: every one of the contract's 37 names from the bytes tmux
 *      measured for it (build/fixtures/screen/keys-encoding.json, read here and
 *      never from the module under test), text with every control taken out,
 *      the sequences the door has no name for dropped, and a write's 64-item
 *      and 1,024-byte bounds, a named key other than Backspace alone.
 *  R3  `choose`, and never the key, only for a digit the session's reply offer
 *      lists as pressable while the picture asks.
 *  R4  The message line only while the offer says `canSay`, and at Read never.
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it, vi } from 'vitest';
import type { Terminal as XTerm } from '@xterm/xterm';
import type { PocketKeyItem, PocketReplyOffer, PocketScreen, PocketWriteAnswer } from '@shared/ipc';
import { POCKET_SCREEN_KEY_NAMES } from '@shared/ipc';
import { SCREEN_NOT_TYPABLE, SCREEN_QUESTION_MOVED } from '@shared/screen-copy';

// xterm's browser bundle touches window at import; nothing else here does.
vi.stubGlobal('window', globalThis);
vi.stubGlobal('navigator', { userAgent: 'node', platform: 'MacIntel' });

const { Terminal } = await import('@xterm/xterm');
const keyMap = await import('../key-map');
const { PASTE_TOO_LONG } = await import('../sharing-copy');
const {
  itemsOfData,
  KEYS_GAP_MS,
  namesProduced,
  pasteRefusal,
  pressedMarker,
  sayLineShown,
  SharedInput,
  stdinDisabled,
  takeBatch,
  withinCap
} = keyMap;

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');

// ---------------------------------------------------------------------------
// A recording writer and a picture
// ---------------------------------------------------------------------------

interface Recorded {
  verb: 'keys' | 'paste' | 'choose' | 'say';
  input: unknown;
}

function recordingWriter(answer: (verb: Recorded['verb']) => PocketWriteAnswer = (verb) => done(verb)): {
  calls: Recorded[];
  writer: import('../key-map').SharedWriter;
} {
  const calls: Recorded[] = [];
  const reply = (verb: Recorded['verb'], input: unknown): Promise<PocketWriteAnswer> => {
    calls.push({ verb, input });
    return Promise.resolve(answer(verb));
  };
  return {
    calls,
    writer: {
      keys: (input) => reply('keys', input),
      paste: (input) => reply('paste', input),
      choose: (input) => reply('choose', input),
      say: (input) => reply('say', input)
    }
  };
}

function done(verb: Recorded['verb']): PocketWriteAnswer {
  return { verb: verb === 'paste' ? 'keys' : verb, write: 'a'.repeat(32), outcome: 'done', reason: null, sentence: null };
}

function screen(over: Partial<PocketScreen> = {}): PocketScreen {
  return {
    cols: 80,
    rows: 24,
    cursor: { x: 0, y: 0, visible: true },
    alternate: false,
    ground: '#1e1e1e',
    ink: '#d4d4d4',
    caret: '#d4d4d4',
    styles: [],
    lines: [],
    turn: '0000000000000001-1',
    asking: false,
    dialog: null,
    typable: true,
    depth: null,
    space: null,
    ...over
  };
}

const OFFER: PocketReplyOffer = { question: 'q-1', mark: 'm-1', pressable: ['1', '2'], command: null, canSay: true };

/** A sender over a fake clock, with every reader the pane hands it. */
function sender(opts: {
  level: 'read' | 'read-write';
  picture?: PocketScreen | null;
  offer?: PocketReplyOffer | null;
  writer?: import('../key-map').SharedWriter;
}): {
  input: InstanceType<typeof SharedInput>;
  lines: (string | null)[];
  sends: number;
  tick(ms: number): void;
  setPicture(next: PocketScreen, revision?: string): void;
  setLevel(next: 'read' | 'read-write'): void;
} {
  let level = opts.level;
  let now = 1_000_000;
  let picture = opts.picture === undefined ? screen() : opts.picture;
  let revision = 'aaaaaaaaaaaa';
  const timers: { at: number; run: () => void }[] = [];
  const lines: (string | null)[] = [];
  const state = { sends: 0 };
  const input = new SharedInput({
    sessionId: 'share:0123456789abcdef:s1',
    writer: () => opts.writer ?? null,
    canWrite: () => level === 'read-write',
    picture: () => (picture === null ? null : { screen: picture, revision }),
    offer: () => opts.offer ?? null,
    onLine: (line) => lines.push(line),
    onSend: () => {
      state.sends += 1;
    },
    onLanded: () => undefined,
    now: () => now,
    setTimer: (run, ms) => {
      const timer = { at: now + ms, run };
      timers.push(timer);
      return timer;
    },
    clearTimer: (handle) => {
      const i = timers.indexOf(handle as (typeof timers)[number]);
      if (i >= 0) timers.splice(i, 1);
    }
  });
  return {
    input,
    lines,
    get sends() {
      return state.sends;
    },
    tick(ms) {
      now += ms;
      for (const timer of [...timers].sort((a, b) => a.at - b.at)) {
        if (timer.at <= now && timers.includes(timer)) {
          timers.splice(timers.indexOf(timer), 1);
          timer.run();
        }
      }
    },
    setPicture(next, rev = revision) {
      picture = next;
      revision = rev;
      input.pictureChanged();
    },
    setLevel(next) {
      level = next;
    }
  };
}

/** Let every answered promise settle. */
const settle = async (): Promise<void> => {
  for (let i = 0; i < 5; i += 1) await Promise.resolve();
};

/** One hundred keys a person might press: letters, digits, Return, arrows, Ctrl-C, Escape, Backspace. */
const HUNDRED_KEYS: string[] = Array.from({ length: 100 }, (_, i) =>
  ['a', 'Z', '7', '\r', '\u001b[A', '\u0003', '\u001b', '\u007f', '漢', ' '][i % 10] ?? 'a'
);

// ---------------------------------------------------------------------------
// R1
// ---------------------------------------------------------------------------

describe('R1 at Read, 100 keys, a paste and a digit reach 0 calls', () => {
  it('R1 the pane\'s rule: only Read and write takes input', () => {
    expect(stdinDisabled('read')).toBe(true);
    expect(stdinDisabled(null)).toBe(true);
    expect(stdinDisabled(undefined)).toBe(true);
    expect(stdinDisabled('read-write')).toBe(false);
  });

  /** Drive the SHIPPING xterm, unopened, made with the pane's rule and wired to the sender anyway. */
  async function throughXterm(level: 'read' | 'read-write'): Promise<Recorded[]> {
    const { calls, writer } = recordingWriter();
    const s = sender({
      level,
      picture: screen({ asking: true, dialog: 'abcdefabcdef' }),
      offer: OFFER,
      writer
    });
    const term: XTerm = new Terminal({ cols: 80, rows: 24, allowProposedApi: true, disableStdin: stdinDisabled(level) });
    const sub = term.onData((data) => s.input.data(data));
    for (const key of HUNDRED_KEYS) {
      term.input(key, true);
      s.tick(KEYS_GAP_MS);
      await settle();
    }
    try {
      term.paste('pasted words');
    } catch {
      /* an unopened terminal has no textarea to clear after the paste's data event */
    }
    term.input('1', true);
    s.input.paste('pasted words');
    await settle();
    sub.dispose();
    term.dispose();
    return calls;
  }

  it('R1 through the shipping xterm with the pane\'s disableStdin: 0 calls at Read', async () => {
    expect(await throughXterm('read')).toEqual([]);
  });

  it('R1 the terminal itself: at Read xterm hands its input to nobody, so not one key reaches onData', () => {
    const term: XTerm = new Terminal({ cols: 80, rows: 24, allowProposedApi: true, disableStdin: stdinDisabled('read') });
    let events = 0;
    const sub = term.onData(() => {
      events += 1;
    });
    for (const key of HUNDRED_KEYS) term.input(key, true);
    try {
      term.paste('pasted words');
    } catch {
      /* an unopened terminal has no textarea to clear after the paste's data event */
    }
    term.input('1', true);
    sub.dispose();
    term.dispose();
    expect(events).toBe(0);
  });

  it('R1 the control: the same drive at Read and write does reach the writer', async () => {
    expect((await throughXterm('read-write')).length).toBeGreaterThan(0);
  });

  it('R1 the sender asks the level at every key: 0 calls at Read, called directly', async () => {
    const { calls, writer } = recordingWriter();
    const s = sender({ level: 'read', picture: screen({ asking: true }), offer: OFFER, writer });
    for (const key of HUNDRED_KEYS) {
      s.input.data(key);
      s.tick(KEYS_GAP_MS);
    }
    s.input.paste('pasted words');
    s.input.data('1');
    expect(await s.input.say('a message')).toBe(false);
    await settle();
    expect(calls).toEqual([]);
    expect(s.lines).toEqual([]);
    expect(s.sends).toBe(0);
  });

  it('R1 a level lowered while keys wait sends none of them', async () => {
    const gate: { release: (() => void) | null } = { release: null };
    const calls: Recorded[] = [];
    const writer: import('../key-map').SharedWriter = {
      keys: (input) => {
        calls.push({ verb: 'keys', input });
        return new Promise((resolve) => {
          gate.release = () => resolve(done('keys'));
        });
      },
      paste: () => Promise.resolve(done('paste')),
      choose: () => Promise.resolve(done('choose')),
      say: () => Promise.resolve(done('say'))
    };
    const s = sender({ level: 'read-write', writer });
    s.input.data('a');
    s.input.data('b');
    s.input.data('c');
    expect(calls.length).toBe(1);
    s.setLevel('read');
    gate.release?.();
    await settle();
    s.tick(KEYS_GAP_MS * 4);
    await settle();
    expect(calls.length).toBe(1);
  });
});

// ---------------------------------------------------------------------------
// R2
// ---------------------------------------------------------------------------

interface KeysFixture {
  modes: Record<string, Record<string, { keys: Record<string, string> }>>;
}

const FIXTURE = JSON.parse(
  readFileSync(join(ROOT, 'build', 'fixtures', 'screen', 'keys-encoding.json'), 'utf8')
) as KeysFixture;

const fromHex = (hex: string): string =>
  String.fromCharCode(...(hex.match(/../g) ?? []).map((h) => parseInt(h, 16)));

/** The bytes a key name types, as tmux 3.7b measured them, or the Ctrl rule it measured for the rest. */
function measuredBytes(name: string): string {
  const measured = FIXTURE.modes['3.7b']?.normal?.keys[name];
  if (measured !== undefined) return fromHex(measured);
  const ctrl = /^C-([a-z])$/.exec(name);
  if (ctrl !== null) return String.fromCharCode((ctrl[1] ?? 'a').charCodeAt(0) - 0x60);
  throw new Error(`no measured bytes for ${name}`);
}

describe('R2 the key map: the 37 names, text, and a write\'s bounds', () => {
  it('R2 every one of the contract\'s 37 names maps from the bytes tmux measured, to a name that types those bytes', () => {
    expect(POCKET_SCREEN_KEY_NAMES.length).toBe(37);
    for (const name of POCKET_SCREEN_KEY_NAMES) {
      const bytes = measuredBytes(name);
      const items = itemsOfData(bytes);
      expect(items, name).toHaveLength(1);
      const item = items[0] as { k: string };
      expect('k' in item, name).toBe(true);
      // Ctrl-I and Ctrl-M are Tab's and Enter's bytes: one name each, the same bytes.
      expect(measuredBytes(item.k), name).toBe(bytes);
    }
    expect([...namesProduced()].sort()).toEqual([...POCKET_SCREEN_KEY_NAMES].sort());
  });

  it('R2 the arrows in xterm\'s application mode, as tmux measured them, are the same four names', () => {
    const decckm = FIXTURE.modes['3.7b']?.decckm?.keys ?? {};
    for (const name of ['Up', 'Down', 'Left', 'Right']) {
      expect(itemsOfData(fromHex(decckm[name] ?? '')), name).toEqual([{ k: name }]);
    }
  });

  it('R2 a sequence the door has no name for is dropped whole, never guessed at', () => {
    const normal = FIXTURE.modes['3.7b']?.normal?.keys ?? {};
    for (const name of ['Home', 'End', 'DC', 'C-Up', 'S-Up', 'M-b']) {
      expect(itemsOfData(fromHex(normal[name] ?? '')), name).toEqual([]);
    }
    // A focus report, a device answer and an OSC: dropped, and the text around them kept.
    expect(itemsOfData('a\u001b[Ib\u001b[?1;2cc\u001b]11;rgb:0/0/0\u0007d')).toEqual([{ t: 'a' }, { t: 'b' }, { t: 'c' }, { t: 'd' }]);
  });

  it('R2 text keeps every character and loses every control', () => {
    expect(itemsOfData('hello 漢字 😀')).toEqual([{ t: 'hello 漢字 😀' }]);
    expect(itemsOfData('a\u0000b\u0085c\u009bd')).toEqual([{ t: 'abcd' }]);
    expect(itemsOfData('ab\rcd')).toEqual([{ t: 'ab' }, { k: 'Enter' }, { t: 'cd' }]);
    expect(itemsOfData('x\ny')).toEqual([{ t: 'x' }, { k: 'C-j' }, { t: 'y' }]);
    // A lone half of a surrogate pair never reaches a text item.
    expect(itemsOfData('a\ud800b')).toEqual([{ t: 'ab' }]);
  });

  it('R2 a write holds at most 64 items and 1,024 bytes of text, and a named key other than Backspace alone', () => {
    // 200 items that never join: text and Backspace in turn.
    const alternating: PocketKeyItem[] = Array.from({ length: 200 }, (_, i) => (i % 2 === 0 ? { t: 'x' } : { k: 'BSpace' }));
    const first = takeBatch(alternating);
    expect(first.batch).toHaveLength(64);
    expect(first.rest).toHaveLength(136);
    // 2,000 bytes of text in one-byte items: joined, and cut at 1,024.
    const typed: PocketKeyItem[] = Array.from({ length: 2000 }, () => ({ t: 'y' }));
    const cut = takeBatch(typed);
    expect(cut.batch).toEqual([{ t: 'y'.repeat(1024) }]);
    expect(cut.rest).toHaveLength(976);
    // A named key stands alone, before and after text.
    expect(takeBatch([{ k: 'Escape' }, { t: 'a' }]).batch).toEqual([{ k: 'Escape' }]);
    expect(takeBatch([{ t: 'a' }, { k: 'Enter' }, { t: 'b' }]).batch).toEqual([{ t: 'a' }]);
    expect(takeBatch([{ t: 'a' }, { k: 'BSpace' }, { t: 'b' }]).batch).toEqual([{ t: 'a' }, { k: 'BSpace' }, { t: 'b' }]);
    // One text item over the cap is cut at characters, every piece under it.
    const pieces = withinCap({ t: '漢'.repeat(500) });
    expect(pieces.length).toBe(2);
    for (const piece of pieces) expect(new TextEncoder().encode((piece as { t: string }).t).length).toBeLessThanOrEqual(1024);
    expect(pieces.map((p) => (p as { t: string }).t).join('')).toBe('漢'.repeat(500));
  });

  it('R2 the sender: one write in flight, the Mac\'s gap between writes, and nothing typed against a picture that takes no keys', async () => {
    const { calls, writer } = recordingWriter();
    const s = sender({ level: 'read-write', writer });
    s.input.data('a');
    s.input.data('b');
    s.input.data('\r');
    expect(calls.map((c) => c.input)).toEqual([
      { sessionId: 'share:0123456789abcdef:s1', keys: [{ t: 'a' }], turn: '0000000000000001-1', dialog: null }
    ]);
    await settle();
    // The gap: the next write waits KEYS_GAP_MS from the last one's start.
    expect(calls).toHaveLength(1);
    s.tick(KEYS_GAP_MS);
    await settle();
    expect(calls.map((c) => (c.input as { keys: PocketKeyItem[] }).keys)).toEqual([[{ t: 'a' }], [{ t: 'b' }]]);
    s.tick(KEYS_GAP_MS);
    await settle();
    expect((calls[2]?.input as { keys: PocketKeyItem[] }).keys).toEqual([{ k: 'Enter' }]);
    // A picture that takes no keys: nothing is sent, and the Mac's own sentence is said.
    s.setPicture(screen({ typable: false }));
    s.input.data('z');
    s.tick(KEYS_GAP_MS * 2);
    await settle();
    expect(calls).toHaveLength(3);
    expect(s.lines.at(-1)).toBe(SCREEN_NOT_TYPABLE);
  });

  it('R2 inside a question, one batch per picture: a key against the picture a batch was sent against is never sent', async () => {
    const { calls, writer } = recordingWriter();
    const asking = screen({ asking: true, dialog: 'abcdefabcdef', turn: '0000000000000001-7' });
    const s = sender({ level: 'read-write', writer, picture: asking });
    s.input.data('y');
    await settle();
    s.tick(KEYS_GAP_MS);
    s.input.data('e');
    await settle();
    expect(calls).toHaveLength(1);
    expect(s.lines.at(-1)).toBe(SCREEN_QUESTION_MOVED);
    // A picture whose question id moved releases it.
    s.setPicture({ ...asking, turn: '0000000000000001-8' }, 'bbbbbbbbbbbb');
    s.tick(KEYS_GAP_MS);
    s.input.data('s');
    await settle();
    expect(calls.map((c) => (c.input as { keys: PocketKeyItem[] }).keys)).toEqual([[{ t: 'y' }], [{ t: 's' }]]);
  });

  it('R2 a paste INTO the terminal (a drop, a deliver) is one paste write, its line breaks back, never a run of Enters', async () => {
    const { calls, writer } = recordingWriter();
    const s = sender({ level: 'read-write', writer, picture: screen({ turn: '0000000000000003-1' }) });
    const term: XTerm = new Terminal({ cols: 80, rows: 24, allowProposedApi: true, disableStdin: stdinDisabled('read-write') });
    await new Promise<void>((resolve) => term.write(keyMap.BRACKETED_PASTE_ON, resolve));
    const sub = term.onData((data) => s.input.data(data));
    try {
      term.paste('first line\nsecond line\r\nthird');
    } catch {
      /* an unopened terminal has no textarea to clear after the paste's data event */
    }
    await settle();
    sub.dispose();
    term.dispose();
    expect(calls).toEqual([
      {
        verb: 'paste',
        input: {
          sessionId: 'share:0123456789abcdef:s1',
          text: 'first line\nsecond line\nthird',
          turn: '0000000000000003-1',
          dialog: null
        }
      }
    ]);
    expect(keyMap.pastedText('plain')).toBeNull();
  });

  it('R2 a paste goes alone in its write, stamped with the picture he pasted against, and over 16,384 bytes is refused here', async () => {
    const { calls, writer } = recordingWriter();
    const s = sender({ level: 'read-write', writer, picture: screen({ turn: '0000000000000002-1' }) });
    s.input.paste('line one\nline two');
    await settle();
    expect(calls).toEqual([
      {
        verb: 'paste',
        input: { sessionId: 'share:0123456789abcdef:s1', text: 'line one\nline two', turn: '0000000000000002-1', dialog: null }
      }
    ]);
    expect(pasteRefusal('x'.repeat(16_384))).toBeNull();
    expect(pasteRefusal('x'.repeat(16_385))).toBe(PASTE_TOO_LONG);
    s.tick(KEYS_GAP_MS);
    s.input.paste('x'.repeat(16_385));
    await settle();
    expect(calls).toHaveLength(1);
    expect(s.lines.at(-1)).toBe(PASTE_TOO_LONG);
  });
});

// ---------------------------------------------------------------------------
// R3
// ---------------------------------------------------------------------------

describe('R3 choose only for a pressable marker while the picture asks', () => {
  it('R3 the rule', () => {
    const asking = screen({ asking: true });
    expect(pressedMarker('1', asking, OFFER)).toBe('1');
    expect(pressedMarker('2', asking, OFFER)).toBe('2');
    expect(pressedMarker('3', asking, OFFER)).toBeNull();
    expect(pressedMarker('1', screen({ asking: false }), OFFER)).toBeNull();
    expect(pressedMarker('1', asking, null)).toBeNull();
    expect(pressedMarker('1', asking, { ...OFFER, question: null, mark: null })).toBeNull();
    expect(pressedMarker('12', asking, { ...OFFER, pressable: ['12'] })).toBeNull();
    expect(pressedMarker('a', asking, { ...OFFER, pressable: ['a'] })).toBeNull();
  });

  it('R3 a pressable digit is choose with the offer\'s question and mark, and never the key', async () => {
    const { calls, writer } = recordingWriter();
    const s = sender({ level: 'read-write', writer, picture: screen({ asking: true, dialog: 'abcdefabcdef' }), offer: OFFER });
    s.input.data('2');
    await settle();
    expect(calls).toEqual([
      { verb: 'choose', input: { sessionId: 'share:0123456789abcdef:s1', question: 'q-1', mark: 'm-1', marker: '2' } }
    ]);
  });

  it('R3 a digit the offer does not list, or one while nothing asks, is a key', async () => {
    const { calls, writer } = recordingWriter();
    const s = sender({ level: 'read-write', writer, picture: screen({ asking: true, dialog: 'abcdefabcdef' }), offer: OFFER });
    s.input.data('9');
    await settle();
    expect(calls.map((c) => c.verb)).toEqual(['keys']);
    const quiet = recordingWriter();
    const q = sender({ level: 'read-write', writer: quiet.writer, picture: screen({ asking: false }), offer: OFFER });
    q.input.data('1');
    await settle();
    expect(quiet.calls.map((c) => c.verb)).toEqual(['keys']);
  });
});

// ---------------------------------------------------------------------------
// R4
// ---------------------------------------------------------------------------

describe('R4 the message line only while the offer says canSay', () => {
  it('R4 the rule the pane draws its line by', () => {
    expect(sayLineShown('read-write', OFFER)).toBe(true);
    expect(sayLineShown('read-write', { ...OFFER, canSay: false })).toBe(false);
    expect(sayLineShown('read-write', null)).toBe(false);
    expect(sayLineShown('read', OFFER)).toBe(false);
    expect(sayLineShown(null, OFFER)).toBe(false);
  });

  it('R4 a message is one say with his words as they are; a refusal keeps them and says the Mac\'s sentence', async () => {
    const ok = recordingWriter();
    const s = sender({ level: 'read-write', writer: ok.writer, offer: OFFER });
    expect(await s.input.say('  run the tests  ')).toBe(true);
    expect(ok.calls).toEqual([{ verb: 'say', input: { sessionId: 'share:0123456789abcdef:s1', text: '  run the tests  ' } }]);
    const sentence = 'The session is busy.';
    const no = recordingWriter(() => ({ verb: 'say', write: 'b'.repeat(32), outcome: 'refused', reason: 'unsayable', sentence }));
    const r = sender({ level: 'read-write', writer: no.writer, offer: OFFER });
    expect(await r.input.say('hello')).toBe(false);
    expect(r.lines.at(-1)).toBe(sentence);
  });
});

// ---------------------------------------------------------------------------
// R3b, R3c (Phase 378's fix round, lens 3): the offer follows the picture's
// mark, and a digit waits for the offer at the picture it was pressed against
// ---------------------------------------------------------------------------

const { OfferFollow, offerMarkOf, OFFER_GAP_MS, OFFER_WAIT_MS } = await import('../offer-follow');

/** What a session offers while nothing asks: no option, a message may go. */
const QUIET_OFFER: PocketReplyOffer = { question: null, mark: null, pressable: [], command: null, canSay: true };

/**
 * The pane's two halves over one fake clock: the follower reading a fake
 * session (each read answers what the session offers WHEN IT IS ASKED, as the
 * door composes it), and the sender over the offer the follower holds, wired
 * exactly as SharedPane.tsx wires them.
 */
function pane(start: PocketScreen): {
  input: InstanceType<typeof SharedInput>;
  follow: InstanceType<typeof OfferFollow>;
  calls: Recorded[];
  lines: (string | null)[];
  reads: () => number;
  held: () => PocketReplyOffer | null;
  draw(next: PocketScreen): void;
  offers(next: PocketReplyOffer): void;
  hang(on: boolean): void;
  tick(ms: number): Promise<void>;
} {
  let now = 5_000_000;
  let picture: PocketScreen = start;
  let revision = 1;
  let offerNow: PocketReplyOffer = QUIET_OFFER;
  let heldOffer: PocketReplyOffer | null = null;
  let hanging = false;
  let reads = 0;
  const timers: { at: number; run: () => void }[] = [];
  const lines: (string | null)[] = [];
  const { calls, writer } = recordingWriter();
  const setTimer = (run: () => void, ms: number): unknown => {
    const timer = { at: now + ms, run };
    timers.push(timer);
    return timer;
  };
  const clearTimer = (handle: unknown): void => {
    const i = timers.indexOf(handle as (typeof timers)[number]);
    if (i >= 0) timers.splice(i, 1);
  };
  const follow = new OfferFollow({
    read: () => {
      reads += 1;
      const answered = offerNow;
      return hanging ? new Promise<PocketReplyOffer | null>(() => undefined) : Promise.resolve(answered);
    },
    mark: () => offerMarkOf(picture),
    enabled: () => true,
    took: (offer) => {
      heldOffer = offer;
    },
    now: () => now,
    setTimer,
    clearTimer
  });
  const input = new SharedInput({
    sessionId: 'share:0123456789abcdef:s1',
    writer: () => writer,
    canWrite: () => true,
    picture: () => ({ screen: picture, revision: String(revision).padStart(12, '0') }),
    offer: () => heldOffer,
    onLine: (line) => lines.push(line),
    onSend: () => undefined,
    onLanded: () => follow.again(),
    offerAt: (screen) => follow.at(offerMarkOf(screen), (heldOffer?.pressable.length ?? 0) === 0),
    now: () => now,
    setTimer,
    clearTimer
  });
  return {
    input,
    follow,
    calls,
    lines,
    reads: () => reads,
    held: () => heldOffer,
    draw(next) {
      picture = next;
      revision += 1;
      input.pictureChanged();
      follow.picture();
    },
    offers(next) {
      offerNow = next;
    },
    hang(on) {
      hanging = on;
    },
    async tick(ms) {
      await settle();
      now += ms;
      for (const timer of [...timers].sort((a, b) => a.at - b.at)) {
        if (timer.at <= now && timers.includes(timer)) {
          timers.splice(timers.indexOf(timer), 1);
          timer.run();
        }
      }
      await settle();
    }
  };
}

describe('R3b the offer is asked again whenever the picture’s mark moves (the fix round)', () => {
  it('R3b THE HOOK LEADS THE DRAW: the question id moves, the question is drawn 20 ms later, and the offer is read again with no key pressed', async () => {
    const quiet = screen({ turn: '0000000000000001-1' });
    const p = pane(quiet);
    p.draw(quiet);
    await p.tick(OFFER_GAP_MS + 1);
    expect(p.reads()).toBe(1);
    // The hook: the question id moves while the screen does not ask yet, and
    // the offer read at that moment holds no option.
    p.draw(screen({ turn: '0000000000000002-1' }));
    await p.tick(0);
    expect(p.reads()).toBe(2);
    expect(p.held()?.pressable).toEqual([]);
    // 20 ms later Claude Code draws its question: the id does not move.
    p.offers(OFFER);
    await p.tick(20);
    p.draw(screen({ turn: '0000000000000002-1', asking: true, dialog: 'abcdefabcdef' }));
    // A second read, no sooner than a second after the first started.
    await p.tick(OFFER_GAP_MS);
    expect(p.reads()).toBe(3);
    expect(p.held()).toEqual(OFFER);
    // And the digit he presses now is the press, never the key.
    p.input.data('1');
    await p.tick(0);
    expect(p.calls).toEqual([
      { verb: 'choose', input: { sessionId: 'share:0123456789abcdef:s1', question: 'q-1', mark: 'm-1', marker: '1' } }
    ]);
  });

  it('R3b one read in flight, reads at least a second apart, and a burst of pictures is one read more, not one each', async () => {
    const p = pane(screen());
    p.draw(screen());
    await p.tick(0);
    expect(p.reads()).toBe(1);
    for (let i = 0; i < 10; i += 1) {
      p.draw(screen({ asking: true, dialog: `abcdefabcd${String(i).padStart(2, '0')}` }));
      await p.tick(100);
    }
    // Ten marks inside one second: ONE more read, started when the gap ended.
    expect(p.reads()).toBe(2);
    // A mark moved right after it started waits the gap again.
    p.draw(screen({ asking: true, dialog: 'ffffffffffff' }));
    await p.tick(OFFER_GAP_MS / 2);
    expect(p.reads()).toBe(2);
    await p.tick(OFFER_GAP_MS / 2 + 1);
    expect(p.reads()).toBe(3);
    // Nothing moved since: nothing more.
    await p.tick(OFFER_GAP_MS * 3);
    expect(p.reads()).toBe(3);
  });

  it('R3b a landed write reads again with no mark moved, so a prompt emptied or filled is offered as it is', async () => {
    const p = pane(screen());
    p.draw(screen());
    await p.tick(OFFER_GAP_MS + 1);
    expect(p.reads()).toBe(1);
    p.offers({ ...QUIET_OFFER, canSay: false });
    p.input.data('x');
    await p.tick(OFFER_GAP_MS + 1);
    expect(p.calls.map((c) => c.verb)).toEqual(['keys']);
    expect(p.reads()).toBe(2);
    expect(p.held()?.canSay).toBe(false);
  });
});

describe('R3c a digit inside a question waits for the offer at its own picture (the fix round)', () => {
  it('R3c pressed at once over an offer read at the picture before: held, one read now, then choose; nothing sent meanwhile', async () => {
    const p = pane(screen());
    p.draw(screen({ turn: '0000000000000002-1' }));
    await p.tick(0);
    expect(p.reads()).toBe(1);
    expect(p.held()?.pressable).toEqual([]);
    // The question is drawn and he presses at once, inside the gap.
    p.offers(OFFER);
    p.draw(screen({ turn: '0000000000000002-1', asking: true, dialog: 'abcdefabcdef' }));
    p.input.data('2');
    expect(p.calls).toEqual([]);
    await p.tick(0);
    expect(p.reads()).toBe(2);
    expect(p.calls).toEqual([
      { verb: 'choose', input: { sessionId: 'share:0123456789abcdef:s1', question: 'q-1', mark: 'm-1', marker: '2' } }
    ]);
  });

  it('R3c the question moved while its offer was read: nothing he typed against it is sent, and the strip says why', async () => {
    const p = pane(screen());
    p.draw(screen({ turn: '0000000000000002-1' }));
    await p.tick(OFFER_GAP_MS + 1);
    p.hang(true);
    p.offers(OFFER);
    p.draw(screen({ turn: '0000000000000002-1', asking: true, dialog: 'abcdefabcdef' }));
    p.input.data('1');
    p.input.data('x');
    // The next question replaces it before the read answers.
    p.draw(screen({ turn: '0000000000000003-1', asking: true, dialog: '0123456789ab' }));
    await p.tick(OFFER_WAIT_MS + 1);
    expect(p.calls).toEqual([]);
    expect(p.lines.at(-1)).toBe(SCREEN_QUESTION_MOVED);
  });

  it('R3c a read that never answers lets the digit go at the bound, decided over the offer held: the key', async () => {
    const p = pane(screen());
    p.draw(screen({ turn: '0000000000000002-1' }));
    await p.tick(OFFER_GAP_MS + 1);
    p.hang(true);
    p.draw(screen({ turn: '0000000000000002-1', asking: true, dialog: 'abcdefabcdef' }));
    p.input.data('1');
    await p.tick(OFFER_WAIT_MS - 1);
    expect(p.calls).toEqual([]);
    await p.tick(2);
    expect(p.calls.map((c) => c.verb)).toEqual(['keys']);
  });

  it('R3c THE OPTIONS READ AFTER THEIR PICTURE (the probe’s LV): an offer read at the question’s own picture that lists nothing to press is asked once more for a digit, which is then choose', async () => {
    const asking = screen({ turn: '0000000000000002-1', asking: true, dialog: 'abcdefabcdef' });
    const p = pane(asking);
    // The question is drawn; the owner's Mac has not read its options yet.
    p.draw(asking);
    await p.tick(OFFER_GAP_MS + 1);
    expect(p.reads()).toBe(1);
    expect(p.held()?.pressable).toEqual([]);
    // Its options are read on his Mac now; the picture does not move.
    p.offers(OFFER);
    p.input.data('1');
    expect(p.calls).toEqual([]);
    await p.tick(0);
    expect(p.reads()).toBe(2);
    expect(p.calls).toEqual([
      { verb: 'choose', input: { sessionId: 'share:0123456789abcdef:s1', question: 'q-1', mark: 'm-1', marker: '1' } }
    ]);
  });

  it('R3c once a picture: a question that truly offers nothing to press asks one more read for the first digit, and none for the next', async () => {
    const asking = screen({ turn: '0000000000000002-1', asking: true, dialog: 'abcdefabcdef' });
    const p = pane(asking);
    p.draw(asking);
    await p.tick(OFFER_GAP_MS + 1);
    p.input.data('1');
    await p.tick(0);
    expect(p.reads()).toBe(2);
    expect(p.calls.map((c) => c.verb)).toEqual(['keys']);
    // The batch answered done: the lock holds this picture; a new picture of the same question, another key.
    p.draw(screen({ turn: '0000000000000003-1', asking: true, dialog: 'abcdefabcdef' }));
    await p.tick(OFFER_GAP_MS + 1);
    const before = p.reads();
    p.input.data('2');
    await p.tick(0);
    // One more read for this picture's first digit, none after it.
    expect(p.reads()).toBe(before + 1);
    p.draw(screen({ turn: '0000000000000004-1', asking: true, dialog: 'abcdefabcdef' }));
    await p.tick(OFFER_GAP_MS + 1);
    const settled = p.reads();
    p.input.data('3');
    await p.tick(0);
    p.input.data('4');
    await p.tick(0);
    expect(p.reads()).toBe(settled + 1);
  });

  it('R3c an offer read at the drawn picture holds nothing back, and outside a question a digit is never held', async () => {
    const p = pane(screen());
    p.offers(OFFER);
    const asking = screen({ turn: '0000000000000002-1', asking: true, dialog: 'abcdefabcdef' });
    p.draw(asking);
    await p.tick(0);
    expect(p.reads()).toBe(1);
    p.input.data('1');
    expect(p.calls.map((c) => c.verb)).toEqual(['choose']);
    const q = pane(screen());
    q.draw(screen());
    await q.tick(0);
    q.draw(screen({ turn: '0000000000000009-1' }));
    q.input.data('1');
    expect(q.calls.map((c) => c.verb)).toEqual(['keys']);
    expect(q.reads()).toBe(1);
  });
});
