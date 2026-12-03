/**
 * Row G1's companions (Phase 378, build/p378/SPEC.md D35, D36): the rules
 * ./grid-stream.ts adds around the measure, each driven through the SHIPPING
 * xterm, unopened, with the composer's widths, as row G1 runs it.
 *
 *  G1b  NOTHING BUT THE CONVERTER'S OWN SEQUENCES REACHES THE TERMINAL. A run
 *       that carries escape sequences, a terminal query, a carriage return, a
 *       line feed and a bell is written as its printable characters alone, so
 *       the terminal ANSWERS nothing (a pane that types would send an answer
 *       back as keys), changes no mode and moves no line.
 *  G1c  A LINE THAT GOES ON: a row the door marks as going on into the next,
 *       full to its last column, is continued by the terminal itself, so the
 *       next line reads as wrapped and a copy joins the two; a marked row that
 *       is not full is placed as any other.
 *  G1d  THE PANE SCROLLED BACK: history rows above the frozen live rows land in
 *       the terminal's own scrollback, every row reading as the door sent it,
 *       and the live rows exactly where the live picture put them.
 *  G1e  A PAGE IS CHECKED BEFORE IT IS JOINED: the next page asked overlaps the
 *       rows held; a page in another space or width, shallower than seen, not
 *       ending where asked, or whose shared rows read other text is `moved`; a
 *       page that brings nothing new is `busy`; nothing from the bridge is
 *       `silent`; at most 3,000 rows are ever held.
 *
 * And G1's three rules, ONE ROW EACH. Over the committed corpus the three back
 * each other up (a run placed at its column hides a tab written raw; a tab
 * written as spaces makes appended runs land right; and the corpus holds no
 * character the two measured tmux builds count differently), so the measure
 * alone stays green with any one of them taken out. Each row below is red
 * without its own rule and only its own:
 *
 *  G1 placement  a run lands at the column the door counted, whatever the run
 *                before it drew;
 *  G1 tab        the cells a tab covers carry the tab's own ground;
 *  G1 widths     a character the composer counts two cells wide and xterm's own
 *                Unicode 6 counts as one (an emoji) is drawn where the composer
 *                put it, which only the composer's own table does. (The two
 *                measured tmux builds never disagree here: of the 4,515 code
 *                points their tables give different widths, none is drawn
 *                differently through the composer, measured by this builder
 *                on 2026-12-02. What the pane must never fall back to is
 *                xterm's own table, which a shared session's row would give.)
 */

import { describe, expect, it, vi } from 'vitest';
import type { Terminal as XTerm } from '@xterm/xterm';
import type { PocketScreen, PocketScreenRun, PocketScrollbackAnswer } from '@shared/ipc';
import { SCROLLBACK_BUSY, SCROLLBACK_MOVED } from '@shared/screen-copy';

vi.stubGlobal('window', globalThis);
vi.stubGlobal('navigator', { userAgent: 'node', platform: 'MacIntel' });

const { Terminal } = await import('@xterm/xterm');
const { registerTmuxWidths } = await import('../../terminal/tmux-widths');
const { composeScreen } = await import('../../../main/screen/compose');
const grid = await import('../grid-stream');
const {
  DOOR_GRID_WIDTHS,
  HISTORY_ROWS_MAX,
  joinPage,
  nextPageAsk,
  PAGE_OVERLAP_ROWS,
  PAGE_ROWS,
  rowsToStream,
  rowText,
  screenRows,
  screenToStream,
  startHold
} = grid;

const STYLE = { fg: '#d4d4d4', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false };

function screenOf(cols: number, lines: PocketScreenRun[][], over: Partial<PocketScreen> = {}): PocketScreen {
  return {
    cols,
    rows: lines.length,
    cursor: { x: 0, y: 0, visible: true },
    alternate: false,
    ground: '#1e1e1e',
    ink: '#d4d4d4',
    caret: '#d4d4d4',
    styles: [STYLE],
    lines,
    turn: '0000000000000001-1',
    asking: false,
    dialog: null,
    typable: true,
    depth: null,
    space: null,
    ...over
  };
}

const run = (text: string, cells = [...text].length): PocketScreenRun => ({ text, style: 0, cells });

function terminal(cols: number, rows: number, scrollback = 0): XTerm {
  const term = new Terminal({ cols, rows, allowProposedApi: true, scrollback });
  registerTmuxWidths(term, DOOR_GRID_WIDTHS);
  return term;
}

const write = (term: XTerm, data: string): Promise<void> => new Promise((resolve) => term.write(data, resolve));

describe('G1 the measure\'s three rules, one row each', () => {
  it('G1 placement: a run lands at the column the door counted, whatever the run before it drew', async () => {
    // The door says the first run covers four columns; its text draws two.
    const screen = screenOf(20, [[run('ab', 4), run('X', 1)]]);
    const term = terminal(20, 1);
    await write(term, screenToStream(screen) ?? '');
    expect(term.buffer.active.getLine(0)?.getCell(4)?.getChars()).toBe('X');
    term.dispose();
  });

  it('G1 tab: the cells a tab covers carry the tab\'s own ground', async () => {
    const red = { ...STYLE, fg: '#ffffff', bg: '#ff0000' };
    const screen = { ...screenOf(20, [[run('a'), { text: '\t', style: 1, cells: 7 }, run('b')]]), styles: [STYLE, red] };
    const term = terminal(20, 1);
    await write(term, screenToStream(screen) ?? '');
    const line = term.buffer.active.getLine(0);
    for (let x = 1; x <= 7; x += 1) {
      const cell = line?.getCell(x);
      expect(cell?.isBgRGB(), `column ${String(x)}`).toBe(true);
      expect(cell?.getBgColor(), `column ${String(x)}`).toBe(0xff0000);
    }
    expect(line?.getCell(8)?.getChars()).toBe('b');
    term.dispose();
  });

  it('G1 widths: a character the composer counts wider than xterm\'s own table is drawn where the composer put it', async () => {
    // U+1F600: two cells to the composer (tmux 3.7b's table), one to xterm's Unicode 6.
    const composed = composeScreen(
      {
        styled: 'A\u{1f600}B C',
        display: { paneId: '%1', cols: 20, rows: 1, cursorX: 0, cursorY: 0, cursorVisible: true, alternate: false, history: 0 },
        displayLine: 'x',
        steady: true
      } as Parameters<typeof composeScreen>[0],
      { turn: '0000000000000000-0', status: 'running', typable: false }
    );
    if (composed === 'large') throw new Error('composed as large');
    const term = terminal(20, 1);
    await write(term, screenToStream(composed.screen) ?? '');
    const want = composed.screen.lines[0]?.map((r) => r.text).join('') ?? '';
    expect(term.buffer.active.getLine(0)?.translateToString(true)).toBe(want);
    // The emoji takes columns 1 and 2, and B is at the composer's column 3.
    expect(term.buffer.active.getLine(0)?.getCell(1)?.getWidth()).toBe(2);
    expect(term.buffer.active.getLine(0)?.getCell(3)?.getChars()).toBe('B');
    term.dispose();
  });
});

describe('G1b nothing but the converter\'s own sequences reaches the terminal', () => {
  it('G1b a hostile run is written as its printable characters, and the terminal answers nothing', async () => {
    const hostile = 'a\u001b[?1049hb\u001b[cc\u001b]2;title\u0007d\re\nf\u0007g\u009bh';
    const screen = screenOf(40, [[run(hostile, 8)], [run('next')]]);
    const term = terminal(40, 2);
    let answered = '';
    const sub = term.onData((data) => {
      answered += data;
    });
    await write(term, screenToStream(screen) ?? '');
    // No query answered, no screen switched, no line moved: the escapes lost
    // their ESC and are only characters now, and the controls are gone.
    expect(answered).toBe('');
    expect(term.buffer.active.type).toBe('normal');
    expect(term.buffer.active.getLine(0)?.translateToString(true)).toBe('a[?1049hb[cc]2;titledefgh');
    expect(term.buffer.active.getLine(1)?.translateToString(true)).toBe('next');
    sub.dispose();
    term.dispose();
  });

  it('G1b a tab run is its spaces, never more than the grid is wide', () => {
    expect(grid.runText(run('\t', 6))).toBe('      ');
    expect(grid.runText(run('\t', 9_999), 40)).toBe(' '.repeat(40));
  });
});

describe('G1c a line that goes on is continued by the terminal itself', () => {
  it('G1c a marked full row wraps into the next, which reads as wrapped; an unmarked one does not', async () => {
    const lines = [[run('abcdefghij')], [run('klm')], [run('0123456789')], [run('nop')]];
    const screen = screenOf(10, lines, { wraps: [0] });
    const term = terminal(10, 4);
    await write(term, screenToStream(screen) ?? '');
    const buf = term.buffer.active;
    expect(buf.getLine(0)?.translateToString(true)).toBe('abcdefghij');
    expect(buf.getLine(1)?.translateToString(true)).toBe('klm');
    expect(buf.getLine(1)?.isWrapped).toBe(true);
    expect(buf.getLine(3)?.isWrapped).toBe(false);
    term.dispose();
  });

  it('G1c a marked row that is not full is placed as any other row', async () => {
    const screen = screenOf(10, [[run('short')], [run('next')]], { wraps: [0] });
    const term = terminal(10, 2);
    await write(term, screenToStream(screen) ?? '');
    expect(term.buffer.active.getLine(1)?.translateToString(true)).toBe('next');
    expect(term.buffer.active.getLine(1)?.isWrapped).toBe(false);
    term.dispose();
  });
});

describe('G1d the pane scrolled back writes the history into the terminal\'s own scrollback', () => {
  it('G1d every history row in order, then the live rows where the live picture put them', async () => {
    const live = screenOf(30, [[run('live top 漢字')], [run('\t', 8), run('after tab')], [run('> ')]], {
      cursor: { x: 2, y: 2, visible: true }
    });
    const history = Array.from({ length: 50 }, (_, i) => ({
      runs: [run(`history line ${String(i)} 😀`, `history line ${String(i)} `.length + 2)],
      styles: [STYLE],
      goesOn: false
    }));
    const term = terminal(30, 3, HISTORY_ROWS_MAX);
    await write(term, rowsToStream([...history, ...screenRows(live)], 30, 3, live.cursor) ?? '');
    const buf = term.buffer.active;
    expect(buf.baseY).toBe(50);
    for (let i = 0; i < 50; i += 1) {
      expect(buf.getLine(i)?.translateToString(true).replace(/ +$/, '')).toBe(`history line ${String(i)} 😀`);
    }
    // The live rows read exactly as the live form draws them.
    const alone = terminal(30, 3);
    await write(alone, screenToStream(live) ?? '');
    for (let r = 0; r < 3; r += 1) {
      expect(buf.getLine(50 + r)?.translateToString(true)).toBe(alone.buffer.active.getLine(r)?.translateToString(true));
    }
    expect(buf.cursorY).toBe(2);
    expect(buf.cursorX).toBe(2);
    term.dispose();
    alone.dispose();
  });
});

describe('G1e a page is checked before it is joined', () => {
  const live = screenOf(20, [[run('live')]], { depth: 300, space: 'abcdefabcdef' });
  const text = (i: number): string => `line ${String(i)}`;
  function pageOf(from: number, count: number, over: Partial<PocketScrollbackAnswer> = {}): PocketScrollbackAnswer {
    return {
      sessionId: 's',
      at: 1,
      from,
      depth: 300,
      wrap: 20,
      space: 'abcdefabcdef',
      styles: [STYLE],
      rows: Array.from({ length: count }, (_, i) => [run(text(from + i))]),
      why: null,
      sentence: null,
      ...over
    };
  }

  it('G1e a picture with no depth or space offers no scrollback', () => {
    expect(startHold(screenOf(20, [[run('x')]]))).toBeNull();
    expect(startHold({ ...live, depth: 0 })).toBeNull();
    expect(startHold({ ...live, space: null })).toBeNull();
  });

  it('G1e the first page is the rows right above the live top; the next overlaps what is held', () => {
    const hold = startHold(live);
    expect(hold).not.toBeNull();
    const first = nextPageAsk(hold!);
    expect(first).toEqual({ from: 300 - PAGE_ROWS, count: PAGE_ROWS, depth: 300, wrap: 20, keep: 'bottom', overlap: 0 });
    const joined = joinPage(hold!, first!, pageOf(first!.from, first!.count));
    expect(joined.kind).toBe('joined');
    if (joined.kind !== 'joined') return;
    expect(joined.hold.lowest).toBe(300 - PAGE_ROWS);
    expect(joined.hold.rows.map(rowText)).toEqual(Array.from({ length: PAGE_ROWS }, (_, i) => text(300 - PAGE_ROWS + i)));
    const second = nextPageAsk(joined.hold);
    expect(second?.overlap).toBe(PAGE_OVERLAP_ROWS);
    expect((second?.from ?? 0) + (second?.count ?? 0)).toBe(joined.hold.lowest + PAGE_OVERLAP_ROWS);
    const again = joinPage(joined.hold, second!, pageOf(second!.from, second!.count));
    expect(again.kind).toBe('joined');
    if (again.kind !== 'joined') return;
    expect(again.hold.lowest).toBe(second!.from);
    expect(again.hold.rows.map(rowText)).toEqual(Array.from({ length: 300 - second!.from }, (_, i) => text(second!.from + i)));
  });

  it('G1e a history that moved under the pane is said and never stitched in', () => {
    const hold = startHold(live)!;
    const first = nextPageAsk(hold)!;
    const joined = joinPage(hold, first, pageOf(first.from, first.count));
    if (joined.kind !== 'joined') throw new Error('first page refused');
    const second = nextPageAsk(joined.hold)!;
    const moved = { kind: 'refused', why: 'moved', sentence: SCROLLBACK_MOVED };
    // The shared rows read other text: the history was trimmed under the pane.
    const shifted = pageOf(second.from, second.count);
    shifted.rows = shifted.rows.map((_, i) => [run(text(second.from + i - 3))]);
    expect(joinPage(joined.hold, second, shifted)).toEqual(moved);
    expect(joinPage(joined.hold, second, pageOf(second.from, second.count, { space: '000000000000' }))).toEqual(moved);
    expect(joinPage(joined.hold, second, pageOf(second.from, second.count, { wrap: 21 }))).toEqual(moved);
    expect(joinPage(joined.hold, second, pageOf(second.from, second.count, { depth: 299 }))).toEqual(moved);
    expect(joinPage(joined.hold, second, pageOf(second.from, second.count - 1))).toEqual(moved);
    // The Mac's own words, as it sent them, and the owner not answering.
    expect(joinPage(joined.hold, second, { ...pageOf(0, 0), from: null, depth: null, wrap: null, space: null, why: 'busy', sentence: 'x' })).toEqual({
      kind: 'refused',
      why: 'busy',
      sentence: 'x'
    });
    expect(joinPage(joined.hold, second, null)).toEqual({ kind: 'silent' });
    // A page that brings only rows already held is busy.
    const only = pageOf(second.from + second.count - second.overlap, second.overlap);
    expect(joinPage(joined.hold, { ...second, from: only.from ?? 0, count: second.overlap }, only)).toEqual({
      kind: 'refused',
      why: 'busy',
      sentence: SCROLLBACK_BUSY
    });
  });

  it('G1e never more than 3,000 rows are held, and none past the oldest line', () => {
    let hold = startHold({ ...live, depth: 9_000 })!;
    let pages = 0;
    for (;;) {
      const ask = nextPageAsk(hold);
      if (ask === null) break;
      const page = pageOf(ask.from, ask.count, { depth: 9_000 });
      const joined = joinPage(hold, ask, page);
      if (joined.kind !== 'joined') throw new Error(`page ${String(pages)} refused`);
      hold = joined.hold;
      pages += 1;
    }
    expect(hold.rows.length).toBe(HISTORY_ROWS_MAX);
    const shallow = startHold({ ...live, depth: 5 })!;
    expect(nextPageAsk(shallow)).toEqual({ from: 0, count: 5, depth: 5, wrap: 20, keep: 'bottom', overlap: 0 });
  });
});
