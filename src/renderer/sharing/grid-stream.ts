/**
 * THE DOOR'S GRID, WRITTEN INTO TORTIE'S OWN TERMINAL (Phase 378,
 * build/p378/SPEC.md D35 and D36; the measure is §0.1 item 6 and §2.3).
 *
 * A session on the Mac that shared a project reaches this Mac as the door's
 * GRID, never as bytes: rows of runs, each run text of one style and the
 * columns it covers by tmux 3.7b's own widths, the colours already resolved on
 * that Mac (`PocketScreen`, src/shared/ipc/pocket.ts). The local pane draws a
 * byte stream (src/renderer/terminal/TerminalPane.tsx), and the spec chose,
 * BY A MEASURE, to write the grid into the very terminal component that pane
 * uses rather than build a grid component: 61 screens the shipping composer
 * made, written by THIS converter into the shipping xterm with Tortie's own
 * width provider, read back with 0 of 2,200 rows and 0 of 26,528 runs
 * differing in text, column or ink. `__tests__/p378-grid-measure.test.ts`
 * (row G1) is that measure, committed, over this module, so the converter the
 * pane draws with and the converter the measure proved are one.
 *
 * THE THREE RULES THE MEASURE FOUND, and each is a line below:
 *
 *  1. EVERY RUN IS PLACED AT THE COLUMN THE DOOR COUNTED (`ESC[r;cH` before
 *     it), never appended to the run before it. Written row by row with the
 *     runs appended, 896 rows and 1,279 runs differed, every one a tab.
 *  2. A TAB IS WRITTEN AS THE SPACES IT COVERS. The composer makes a tab its
 *     own run of one cell spanning to the next tab stop (src/main/screen/
 *     compose.ts), and a tab handed to xterm moves the cursor to xterm's own
 *     stop instead of filling the cells.
 *  3. THE TERMINAL IS HANDED THE COMPOSER'S WIDTHS, {@link DOOR_GRID_WIDTHS},
 *     because the door cut every row with tmux 3.7b's table whatever tmux the
 *     other Mac runs, and a run is only where the door put it if xterm agrees
 *     about how many cells each character takes.
 *
 * WHAT THIS MODULE REFUSES TO PASS ON. The grid is another Mac's bytes, so the
 * text of a run is written with every C0 control, DEL and C1 control taken
 * out (the tab is rule 2's spaces). A run is meant to hold printable cells and
 * nothing else; a door that put an escape inside one would otherwise be
 * writing its own sequences into this Mac's terminal, among them the queries
 * a terminal ANSWERS on its input, which a pane that types would then send
 * back as keys. Only this module's own sequences reach the terminal: the
 * clear, the placements, the pens and the cursor. A run that starts past the
 * last column is dropped, and a tab never covers more than the grid's width.
 *
 * A LINE THAT GOES ON (Phase 348's wrap marks, `wraps`). A row the door marks
 * as going on into the next is full to its last column, and the next row's
 * first run is then written with NO placement, so the terminal wraps into it
 * itself and marks that line wrapped: a copy of a long line the other Mac's
 * terminal wrapped comes back as one line, as it does in a local pane. A
 * marked row that is not full is placed as any other row.
 *
 * TWO FORMS. {@link screenToStream} is the live picture: clear, every run
 * placed absolutely, the cursor. {@link rowsToStream} is the pane scrolled
 * back (D36): history rows above the frozen live rows, written in order so
 * the history scrolls into the terminal's own scrollback, each run placed by
 * its column on its own line, and the cursor where the live picture had it.
 *
 * THE HISTORY, HELD BY INDEX (D36; the phone's rules, ios/Tortie/Screens/
 * ScreenScrollback.swift, where they are measured). tmux numbers a session's
 * history from the oldest line it holds, the live screen's top row is index
 * `depth`, and a live picture carries that depth and the pane's `space`. The
 * pane scrolled back holds indices `[lowest, depth)` above the frozen live
 * rows, and asks for older ones a page at a time ({@link nextPageAsk}): at most
 * {@link PAGE_ROWS} rows, the last {@link PAGE_OVERLAP_ROWS} of them rows it
 * already holds, the bottom kept when the Mac must cut. EVERY PAGE IS CHECKED
 * BEFORE IT IS JOINED ({@link joinPage}): its space and width are the ones
 * held, its depth is at least the deepest seen, it ends where it was asked to,
 * and the rows it shares with what is held read the same text, so a history
 * trimmed at its limit, cleared or rewrapped under the pane is said, in the
 * Mac's own words, and never stitched in. At most {@link HISTORY_ROWS_MAX}
 * rows are held.
 *
 * PURE. It reads no clock, no store and no bridge, and writes nothing.
 */

import type { CellWidthTable } from '@shared/cell-widths';
import {
  POCKET_SCROLLBACK_MAX_COUNT,
  type PocketScreen,
  type PocketScreenRun,
  type PocketScreenStyle,
  type PocketScrollbackAnswer,
  type PocketScrollbackKeep
} from '@shared/ipc';
import { SCROLLBACK_BUSY, SCROLLBACK_MOVED } from '@shared/screen-copy';

/**
 * The widths the door's composer cut every row with (rule 3). The shared
 * pane hands its terminal THIS table, through Tortie's one registration
 * (`registerTmuxWidths`, src/renderer/terminal/tmux-widths.ts), and never the
 * session row's: a shared session's row names no table, because no tmux on
 * this Mac draws it, and the grid it is drawn from was cut by this one.
 */
export const DOOR_GRID_WIDTHS: CellWidthTable = '3.7b';

/** The most columns and rows a grid may have: the door's own caps (D15 of Phase 337). */
const MAX_COLS = 512;
const MAX_ROWS = 200;

const ESC = '\u001b';

/** One row of the grid as the pane writes it: its runs, the style table they index, and whether its line goes on. */
export interface GridRow {
  readonly runs: readonly PocketScreenRun[];
  readonly styles: readonly PocketScreenStyle[];
  readonly goesOn: boolean;
}

/** Where the cursor goes after a write, and whether it shows. */
export interface GridCursor {
  readonly x: number;
  readonly y: number;
  readonly visible: boolean;
}

/** `#rrggbb` as xterm's `r;g;b`, or null for anything else. */
function rgbOf(hex: unknown): string | null {
  if (typeof hex !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(hex)) return null;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${String(r)};${String(g)};${String(b)}`;
}

/**
 * One style as ONE pen: a reset, then the ink as 24-bit colour, the ground
 * as 24-bit colour when it is not the terminal's own, then bold, dim,
 * italic, underline and strike. A style index the table does not hold, or a
 * colour that is not `#rrggbb`, draws in the terminal's own pen.
 */
export function sgrOf(style: PocketScreenStyle | undefined): string {
  if (style === undefined) return `${ESC}[0m`;
  const parts = ['0'];
  const fg = rgbOf(style.fg);
  if (fg !== null) parts.push(`38;2;${fg}`);
  const bg = style.bg === null ? null : rgbOf(style.bg);
  if (bg !== null) parts.push(`48;2;${bg}`);
  if (style.bold === true) parts.push('1');
  if (style.dim === true) parts.push('2');
  if (style.italic === true) parts.push('3');
  if (style.underline === true) parts.push('4');
  if (style.strike === true) parts.push('9');
  return `${ESC}[${parts.join(';')}m`;
}

/** C0 controls, DEL and C1 controls: never written into the terminal. */
function isControl(code: number): boolean {
  return code <= 0x1f || (code >= 0x7f && code <= 0x9f);
}

/**
 * The characters a run writes (rules 2 and the refusal above): a run holding
 * a tab is the spaces it covers, at most `cols`; any other run is its text
 * with every control taken out.
 */
export function runText(run: PocketScreenRun, cols: number = MAX_COLS): string {
  const text = typeof run.text === 'string' ? run.text : '';
  if (text.includes('\t')) {
    const cells = Number.isInteger(run.cells) ? Math.min(Math.max(run.cells, 0), cols) : 0;
    return ' '.repeat(cells);
  }
  let out = '';
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (!isControl(code)) out += ch;
  }
  return out;
}

/** The columns a run covers, as the door counted them, or 0 for a run that names none. */
function cellsOf(run: PocketScreenRun): number {
  return Number.isInteger(run.cells) && run.cells > 0 ? run.cells : 0;
}

/** Whether a row's runs reach its last column exactly: the only kind of row a wrap continues. */
function isFull(runs: readonly PocketScreenRun[], cols: number): boolean {
  let used = 0;
  for (const run of runs) used += cellsOf(run);
  return used === cols;
}

/** A grid size the door could have sent: whole, at least 1, at most its caps. */
function sizeOk(cols: unknown, rows: unknown): cols is number {
  return (
    Number.isInteger(cols) &&
    Number.isInteger(rows) &&
    (cols as number) >= 1 &&
    (cols as number) <= MAX_COLS &&
    (rows as number) >= 1 &&
    (rows as number) <= MAX_ROWS
  );
}

/** The cursor's placement and visibility, clamped into the grid. */
function cursorOf(cursor: GridCursor | null, cols: number, rows: number): string {
  if (cursor === null) return `${ESC}[0m`;
  const x = Number.isInteger(cursor.x) ? Math.min(Math.max(cursor.x, 0), cols - 1) : 0;
  const y = Number.isInteger(cursor.y) ? Math.min(Math.max(cursor.y, 0), rows - 1) : 0;
  return `${ESC}[0m${ESC}[${String(y + 1)};${String(x + 1)}H${ESC}[?25${cursor.visible === true ? 'h' : 'l'}`;
}

/** The rows of a live picture, each with the picture's style table and its wrap mark. */
export function screenRows(screen: PocketScreen): GridRow[] {
  const marks = new Set(Array.isArray(screen.wraps) ? screen.wraps : []);
  const rows: GridRow[] = [];
  const count = Math.min(Array.isArray(screen.lines) ? screen.lines.length : 0, screen.rows);
  for (let r = 0; r < count; r += 1) {
    const runs = screen.lines[r];
    rows.push({ runs: Array.isArray(runs) ? runs : [], styles: screen.styles, goesOn: marks.has(r) });
  }
  return rows;
}

/** The rows of one page of history, each with the page's own style table and its wrap mark. */
export function pageRows(page: PocketScrollbackAnswer): GridRow[] {
  const marks = new Set(Array.isArray(page.wraps) ? page.wraps : []);
  return page.rows.map((runs, r) => ({
    runs: Array.isArray(runs) ? runs : [],
    styles: page.styles,
    goesOn: marks.has(r)
  }));
}

/**
 * THE LIVE PICTURE AS ONE STREAM (D35): `ESC[0m ESC[H ESC[2J`, then every run
 * placed at its own row and column behind its own pen, then the cursor. Null
 * for a picture whose size the door could not have sent, which the pane draws
 * as nothing.
 */
export function screenToStream(screen: PocketScreen): string | null {
  if (!sizeOk(screen.cols, screen.rows)) return null;
  const cols = screen.cols;
  const rows = screenRows(screen);
  let out = `${ESC}[0m${ESC}[H${ESC}[2J`;
  rows.forEach((row, r) => {
    // A line that went on from the row above continues where that row ended:
    // its first run is written with no placement, and the terminal wraps.
    const continues = r > 0 && rows[r - 1]?.goesOn === true && isFull(rows[r - 1]?.runs ?? [], cols);
    let x = 0;
    row.runs.forEach((run, i) => {
      const cells = cellsOf(run);
      if (x < cols) {
        const place = i === 0 && continues ? '' : `${ESC}[${String(r + 1)};${String(x + 1)}H`;
        out += place + sgrOf(row.styles[run.style]) + runText(run, cols);
      }
      x += cells;
    });
  });
  return out + cursorOf(screen.cursor, cols, screen.rows);
}

/**
 * THE PANE SCROLLED BACK (D36): the rows in order, oldest first, so a terminal
 * of the live picture's height pushes every row above the last `rows` into its
 * own scrollback. The terminal is cleared with its scrollback first; each row
 * starts at its line's first column and each run is placed by its column on
 * that line (`ESC[cG`), so the history lands exactly as the live picture does;
 * a row whose line goes on is followed by the next with no line break, and the
 * terminal wraps. Null for a width the door could not have sent.
 */
export function rowsToStream(
  rows: readonly GridRow[],
  cols: number,
  liveRows: number,
  cursor: GridCursor | null
): string | null {
  if (!sizeOk(cols, liveRows)) return null;
  let out = `${ESC}[0m${ESC}[H${ESC}[2J${ESC}[3J`;
  rows.forEach((row, r) => {
    const continues = r > 0 && rows[r - 1]?.goesOn === true && isFull(rows[r - 1]?.runs ?? [], cols);
    if (r > 0 && !continues) out += `${ESC}[0m\r\n`;
    let x = 0;
    row.runs.forEach((run, i) => {
      const cells = cellsOf(run);
      if (x < cols) {
        const place = i === 0 && continues ? '' : `${ESC}[${String(x + 1)}G`;
        out += place + sgrOf(row.styles[run.style]) + runText(run, cols);
      }
      x += cells;
    });
  });
  return out + cursorOf(cursor, cols, liveRows);
}

// ---------------------------------------------------------------------------
// The history, held by index (D36)
// ---------------------------------------------------------------------------

/** The most history rows the pane holds scrolled back (D36). */
export const HISTORY_ROWS_MAX = 3_000;
/** The rows one page asks for: the phone's ask, the door's cap. */
export const PAGE_ROWS = POCKET_SCROLLBACK_MAX_COUNT;
/** The rows a page shares with the rows held, read again to prove the history did not move. */
export const PAGE_OVERLAP_ROWS = 8;

/** What the pane holds scrolled back: an index space, and the history rows of it it has. */
export interface HistoryHold {
  /** The pane the index space is (the live picture's `space`). */
  readonly space: string;
  /** The width that index space was read at. */
  readonly wrap: number;
  /** The deepest history size seen in this space: the floor a page's depth must reach. */
  readonly depthSeen: number;
  /** The index of `rows[0]`; the frozen picture's depth while nothing is held. */
  readonly lowest: number;
  /** The history rows held, oldest first, up to the frozen picture's top. */
  readonly rows: readonly GridRow[];
  /** Each held row's text, for the overlap check. */
  readonly texts: readonly string[];
}

/** One page asked: the door's five fields, and how many of its rows are held already. */
export interface PageAsk {
  readonly from: number;
  readonly count: number;
  readonly depth: number;
  readonly wrap: number;
  readonly keep: PocketScrollbackKeep;
  readonly overlap: number;
}

/** What became of a page. */
export type PageJoin =
  | { readonly kind: 'joined'; readonly hold: HistoryHold; readonly added: number }
  | { readonly kind: 'refused'; readonly why: 'moved' | 'busy' | 'ended' | 'unreachable'; readonly sentence: string | null }
  | { readonly kind: 'silent' };

/** A row's text as a terminal shows it: the runs' characters, trailing spaces dropped. */
export function rowText(row: GridRow): string {
  return row.runs.map((run) => runText(run)).join('').replace(/ +$/, '');
}

/**
 * The hold a live picture offers, or null: a picture of the alternate
 * screen, one whose read was not steady, or one with no history carries no
 * depth, and offers no scrollback (Phase 337.1 D3).
 */
export function startHold(screen: PocketScreen): HistoryHold | null {
  const { depth, space, cols } = screen;
  if (depth === null || space === null || !Number.isInteger(depth) || depth <= 0) return null;
  if (!Number.isInteger(cols) || cols < 1) return null;
  return { space, wrap: cols, depthSeen: depth, lowest: depth, rows: [], texts: [] };
}

/**
 * THE NEXT PAGE (D36), or null when nothing older can be asked: the rows just
 * above the oldest held, at most {@link PAGE_ROWS} with up to
 * {@link PAGE_OVERLAP_ROWS} of the held ones at its bottom, never past the
 * oldest line tmux holds and never more than {@link HISTORY_ROWS_MAX} held.
 * `from + count` never passes `depth`: the overlap rows are held history.
 */
export function nextPageAsk(hold: HistoryHold): PageAsk | null {
  const overlap = Math.min(PAGE_OVERLAP_ROWS, hold.rows.length);
  const fresh = Math.min(PAGE_ROWS - overlap, hold.lowest, HISTORY_ROWS_MAX - hold.rows.length);
  if (fresh <= 0) return null;
  const from = hold.lowest - fresh;
  return { from, count: fresh + overlap, depth: hold.depthSeen, wrap: hold.wrap, keep: 'bottom', overlap };
}

/**
 * A PAGE CHECKED, THEN JOINED (D36). Null from the bridge is the owner not
 * answering (`silent`); a `why` is the Mac's own word and sentence; a page in
 * another space or width, shallower than seen, not ending where it was asked,
 * or whose shared rows read other text is `moved`; a page that brought nothing
 * new is `busy`. Otherwise the new rows go above the held ones.
 */
export function joinPage(hold: HistoryHold, ask: PageAsk, page: PocketScrollbackAnswer | null): PageJoin {
  if (page === null) return { kind: 'silent' };
  if (page.why !== null) return { kind: 'refused', why: page.why, sentence: page.sentence };
  const moved: PageJoin = { kind: 'refused', why: 'moved', sentence: SCROLLBACK_MOVED };
  if (page.space !== hold.space || page.wrap !== hold.wrap) return moved;
  if (page.from === null || page.depth === null || page.depth < hold.depthSeen) return moved;
  const rows = pageRows(page);
  const end = ask.from + ask.count;
  if (page.from < ask.from || page.from + rows.length !== end) return moved;
  for (let j = 0; j < ask.overlap; j += 1) {
    const shared = rows[rows.length - ask.overlap + j];
    if (shared === undefined || rowText(shared) !== hold.texts[j]) return moved;
  }
  const added = rows.length - ask.overlap;
  if (added <= 0) return { kind: 'refused', why: 'busy', sentence: SCROLLBACK_BUSY };
  const fresh = rows.slice(0, added);
  return {
    kind: 'joined',
    added,
    hold: {
      ...hold,
      lowest: page.from,
      depthSeen: Math.max(hold.depthSeen, page.depth),
      rows: [...fresh, ...hold.rows],
      texts: [...fresh.map(rowText), ...hold.texts]
    }
  };
}
