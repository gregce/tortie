/**
 * Row G1 (Phase 378, build/p378/SPEC.md §0.1 item 6, §2.3 and D35): THE GRID
 * MEASURE, committed.
 *
 * The spec step chose how the shared pane draws the door's grid BY THIS
 * MEASURE: 61 screens the SHIPPING composer made (the committed
 * `sample-claude-2.1.287` screen and 60 seeded synthetic screens of 80 to 200
 * columns and 24 to 50 rows, holding CJK, half-width kana, emoji, VS16, ZWJ
 * families, flags, combining marks, box drawing, Claude's block glyphs, tabs and
 * the SGR forms below), each written into the SHIPPING xterm 6.0.0, unopened, as
 * the p368 tests run it, with Tortie's own `registerTmuxWidths` handed the
 * composer's table, and read back row by row and run by run. Its fifth run read
 * 0 of 2,200 rows and 0 of 26,528 runs wrong, 12,704 of the runs wide.
 *
 * WHAT MOVED FROM THE SCRATCH SCRIPT, AND WHAT DID NOT. The corpus is the
 * script's byte for byte: the same seed (`0x378`), the same generator reading
 * the high bits (its second run read the low bits and drew no wide character),
 * the same tokens, the same SGR forms and the same sizes, so the counts below
 * pin it and a change to the generator is a red row rather than a quieter
 * corpus. The stream is NOT the script's: it is `screenToStream`, the one
 * converter the pane draws with, so this row and the pane cannot disagree. The
 * comparison is the script's own: a row's text against the runs' text (a tab as
 * the spaces it covers), both trimmed of the trailing spaces xterm keeps for a
 * written space, and each run's first cell holding the run's first character in
 * the run's ink.
 *
 * The time a write takes is printed and never asserted: it is a fact about a
 * loaded machine, and the script measured it at a load of 15 to 22.
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { describe, expect, it, vi } from 'vitest';
import type { Terminal as XTerm } from '@xterm/xterm';
import type { PocketScreen } from '@shared/ipc';

// xterm's browser bundle touches window at import; nothing else here does.
vi.stubGlobal('window', globalThis);
vi.stubGlobal('navigator', { userAgent: 'node', platform: 'MacIntel' });

const { Terminal } = await import('@xterm/xterm');
const { composeScreen } = await import('../../../main/screen/compose');
const { registerTmuxWidths } = await import('../../terminal/tmux-widths');
const { DOOR_GRID_WIDTHS, screenToStream } = await import('../grid-stream');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');

/** The scratch script's seeded generator, reading the HIGH bits. */
function generator(seed0: number): (n: number) => number {
  let seed = seed0;
  return (n) => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return (seed >>> 16) % n;
  };
}

/**
 * The script's tokens, SPELLED AS ESCAPES on purpose: written as characters,
 * an editor that composes `e` and a combining acute into one `é` moved the
 * corpus to 26,642 runs and nobody could see why. The fifth is a heart with
 * VS16, the sixth a ZWJ family, the seventh `e` with a combining acute, the
 * eighth a flag; `résumé` keeps its composed `é`.
 */
const TOKENS = [
  'claude', 'Bash(npm test)', '\u{6f22}\u{5b57}\u{30c6}\u{30b9}\u{30c8}', '\u{1f600}', '\u{2764}\u{fe0f}',
  '\u{1f468}\u{200d}\u{1f469}\u{200d}\u{1f467}', 'e\u{301}', '\u{1f1ef}\u{1f1f5}', '\u{2500}\u{2500}\u{2500}\u{2500}\u{2500}',
  '\u{2590}\u{259b}\u{2588}\u{2588}\u{2588}\u{259c}\u{258c}', '\u{273b}', '\u{23fa}', '\u{2502}', 'r\u{e9}sum\u{e9}',
  '\u{ff8a}\u{ff9d}\u{ff76}\u{ff78}', '\t', 'x', '42', '\u{b7}', '\u{2026}', '\u{203a}', '\u{2713}', '\u{23bf}',
  '\u{2588}\u{2580}\u{2580}'
];
const SGR = ['0', '1', '2', '3', '4', '9', '31', '32', '33', '90', '38;5;208', '38;2;215;135;135', '48;5;236', '48;2;0;0;0', '22', '23', '24', '29', '39', '49'];

/** The 61 screens: the committed sample, then 60 synthetic ones the shipping composer made. */
function corpus(): { name: string; screen: PocketScreen | null }[] {
  const rnd = generator(0x378);
  const styledRow = (cols: number): string => {
    let out = '';
    let used = 0;
    while (used < cols - 12) {
      if (rnd(3) === 0) out += `\u001b[${SGR[rnd(SGR.length)] ?? '0'}m`;
      const t = TOKENS[rnd(TOKENS.length)] ?? 'x';
      out += `${t} `;
      used += [...t].length * 2 + 1;
    }
    return out;
  };
  const sample = JSON.parse(
    readFileSync(join(ROOT, 'build', 'fixtures', 'screen', 'sample-claude-2.1.287.json'), 'utf8')
  ) as { screen: PocketScreen };
  const out: { name: string; screen: PocketScreen | null }[] = [{ name: 'sample-claude-2.1.287', screen: sample.screen }];
  for (let i = 0; i < 60; i += 1) {
    const cols = [80, 100, 120, 160, 200][i % 5] ?? 80;
    const rows = [24, 30, 40, 50][i % 4] ?? 24;
    const lines: string[] = [];
    for (let r = 0; r < rows; r += 1) lines.push(rnd(5) === 0 ? '' : styledRow(cols));
    const composed = composeScreen(
      {
        styled: lines.join('\n'),
        display: { paneId: '%1', cols, rows, cursorX: 0, cursorY: 0, cursorVisible: true, alternate: false, history: 0 },
        displayLine: 'x',
        steady: true
      } as Parameters<typeof composeScreen>[0],
      { turn: '0000000000000000-0', status: 'running', typable: false }
    );
    out.push({ name: `synthetic-${String(i)}`, screen: composed === 'large' ? null : composed.screen });
  }
  return out;
}

function write(term: XTerm, data: string): Promise<void> {
  return new Promise((resolve) => term.write(data, resolve));
}

const shown = (run: { text: string; cells: number }): string =>
  run.text.includes('\t') ? ' '.repeat(run.cells) : run.text;

describe('G1 the grid measure: the door\'s grid written into Tortie\'s terminal reads back exactly', () => {
  it('G1 0 of 2,200 rows and 0 of 26,528 runs differ, over the committed sample and 60 composed screens', async () => {
    const screens = corpus();
    let large = 0;
    let screensWrong = 0;
    let rowsTotal = 0;
    let rowsWrong = 0;
    let runsTotal = 0;
    let runsWrong = 0;
    let wideRuns = 0;
    const times: number[] = [];
    const examples: string[] = [];
    for (const { name, screen } of screens) {
      if (screen === null) {
        large += 1;
        continue;
      }
      const term = new Terminal({ cols: screen.cols, rows: screen.rows, allowProposedApi: true, scrollback: 0 });
      registerTmuxWidths(term, DOOR_GRID_WIDTHS);
      const data = screenToStream(screen);
      expect(data, `${name}: a size the door could send`).not.toBeNull();
      const t0 = performance.now();
      await write(term, data ?? '');
      times.push(performance.now() - t0);
      let wrongHere = false;
      const buf = term.buffer.active;
      screen.lines.forEach((line, r) => {
        rowsTotal += 1;
        const want = line.map(shown).join('').replace(/ +$/, '');
        const got = (buf.getLine(r)?.translateToString(true) ?? '').replace(/ +$/, '');
        if (got !== want) {
          rowsWrong += 1;
          wrongHere = true;
          if (examples.length < 6) examples.push(`${name} row ${String(r)}: want ${JSON.stringify(want.slice(0, 60))} got ${JSON.stringify(got.slice(0, 60))}`);
        }
        let x = 0;
        for (const run of line) {
          runsTotal += 1;
          if ([...run.text].some((c) => (c.codePointAt(0) ?? 0) > 0x2e80)) wideRuns += 1;
          const cell = buf.getLine(r)?.getCell(x);
          const style = screen.styles[run.style];
          const fg = cell?.isFgRGB() ? `#${cell.getFgColor().toString(16).padStart(6, '0')}` : null;
          const okChar = cell !== undefined && shown(run).startsWith(cell.getChars() || ' ');
          const okInk = run.text.trim() === '' || fg === style?.fg;
          if (!okChar || !okInk) {
            runsWrong += 1;
            wrongHere = true;
            if (examples.length < 6) {
              examples.push(`${name} row ${String(r)} col ${String(x)}: run ${JSON.stringify(run.text.slice(0, 12))} cell ${JSON.stringify(cell?.getChars())} fg ${String(fg)} want ${String(style?.fg)}`);
            }
          }
          x += run.cells;
        }
      });
      if (wrongHere) screensWrong += 1;
      term.dispose();
    }
    times.sort((a, b) => a - b);
    const pick = (q: number): number => Number((times[Math.min(times.length - 1, Math.floor(q * times.length))] ?? 0).toFixed(2));
    console.log(
      `[G1] ${String(screens.length - large)} screens, ${String(rowsTotal)} rows, ${String(runsTotal)} runs (${String(wideRuns)} wide): ` +
        `${String(rowsWrong)} rows and ${String(runsWrong)} runs wrong; write ms middle ${String(pick(0.5))}, p95 ${String(pick(0.95))}, worst ${String(pick(1))}`
    );
    // The corpus, pinned: the script's own counts.
    expect(screens.length).toBe(61);
    expect(large).toBe(0);
    expect(rowsTotal).toBe(2200);
    expect(runsTotal).toBe(26528);
    expect(wideRuns).toBe(12704);
    // The measure.
    expect(examples).toEqual([]);
    expect(rowsWrong).toBe(0);
    expect(runsWrong).toBe(0);
    expect(screensWrong).toBe(0);
  }, 60_000);
});
