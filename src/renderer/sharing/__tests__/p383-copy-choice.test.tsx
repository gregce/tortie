/**
 * The copy choice, drawn and pressed (Phase 383, build/p383/SPEC.md D8 to D11,
 * §5, rows CU1 to CU7, and CU8 and CU9 for the words and the colours). Every
 * title begins with its row id.
 *
 * The vitest environment is node and there is no DOM, so each sheet is read as
 * static markup from react-dom/server through the VIEW it exports, and a press
 * is the press's own function (`pressCopyChoice`) over a host that records
 * every call, which is what the button's click runs. Where a rule lives in how
 * a file is written (the press read only inside a click, no menu drawn in the
 * DOM, no word spelled in a component) the file is read with the TypeScript
 * parser, comments never counted.
 *
 * PHASE 383.1 (build/p3831/SPEC.md D6, §6): a reading with no choice leaves
 * Into on the arrival's words, because Tortie's default never takes an open
 * copy. CU2 and CU6's reading of a press that chose nothing moved on purpose;
 * CU10 is new.
 *
 * Every folder, branch and id is invented.
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import { describe, expect, it, vi } from 'vitest';
import type { PopupMenuInput, SharedArrival, SharedCopies, SharedSetup, SharedSetupRow } from '@shared/ipc';
import type { CopyChoiceHost, CopyTarget } from '../CopyChoice';

// The app store reads window, localStorage and document while zustand builds
// its first state, so they exist before any module under test is imported.
vi.stubGlobal('window', {
  innerWidth: 1440,
  addEventListener() {},
  removeEventListener() {},
  setTimeout,
  clearTimeout,
  gmux: { sharing: {} }
});
vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  documentElement: { style: { setProperty() {} } },
  querySelector: () => null,
  addEventListener() {},
  removeEventListener() {}
});
vi.mock('../../state/clone', () => ({ cloneAction: () => () => undefined }));

const ROOT = resolve(__dirname, '../../../..');
const read = (path: string): string => readFileSync(resolve(ROOT, path), 'utf8');

const choice = await import('../CopyChoice');
const join = await import('../JoinSheet');
const setupSheet = await import('../SetupSheet');
const copy = await import('../sharing-copy');

const noop = (): void => undefined;

/** The words a person reads in drawn markup, less what is drawn for the eye alone (`aria-hidden`). */
function wordsOf(html: string): string[] {
  const text = html
    .replace(/<(\w+)\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"');
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
}

/** The text of one element's markup, tags taken away. */
const textOf = (html: string): string => html.replace(/<[^>]+>/g, '').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&');

/** The join sheet's Into row: its `<dd>`'s hover and its drawn text, as probe:p379 reads them. */
function intoOf(html: string): { title: string | null; text: string; button: boolean } | null {
  const m = new RegExp(`<dt>${copy.ROW_INTO}</dt><dd(?: title="([^"]*)")?>([\\s\\S]*?)</dd>`).exec(html);
  if (m === null) return null;
  return { title: m[1] ?? null, text: textOf(m[2] ?? ''), button: (m[2] ?? '').includes('data-sharing-press="copy"') };
}

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const ARRIVAL: SharedArrival = { handle: 'a1b2c3d4e5f60718293a4b5c6d7e8f90', project: 'p1', from: 'mac', ends: 1_800_000_000_000, refusal: null };
const ORCH: SharedArrival = { ...ARRIVAL, flavor: 'orchestrator', into: '~/p1' };
const ORCH_EITHER: SharedArrival = { ...ORCH, into: '~/p1-2', intoExisting: '~/p1' };

const C1 = '0123456789abcdef';
const C2 = 'fedcba9876543210';
const C3 = '00112233aabbccdd';

const COPIES: SharedCopies = {
  copies: [
    { id: C1, folder: '~/code/p1', branch: 'main', changes: 0 },
    { id: C2, folder: '~/wt/p1', branch: 'feature', changes: 2 },
    { id: C3, folder: '~/work/p1', branch: null, changes: null }
  ],
  fresh: '~/p1',
  chosen: null,
  sentence: null,
  sure: false
};

function joinView(arrival: SharedArrival | null, copies: SharedCopies | null = null): string {
  return renderToStaticMarkup(
    <join.JoinSheetView arrival={arrival} copies={copies} onCopies={noop} onJoin={noop} onCancel={noop} onPasteText={noop} />
  );
}

/** A host that answers as main would and records every call, in order. */
function recordingHost(opts: {
  copies?: unknown;
  copiesThrows?: boolean;
  pick?: (input: PopupMenuInput) => string | null;
  answer?: unknown;
}): {
  host: CopyChoiceHost;
  calls: { name: string; arg: unknown }[];
} {
  const calls: { name: string; arg: unknown }[] = [];
  const host = {
    sharing: {
      copies: async (input: unknown) => {
        calls.push({ name: 'copies', arg: input });
        if (opts.copiesThrows === true) throw new Error('no');
        return (opts.copies === undefined ? COPIES : opts.copies) as SharedCopies | null;
      },
      chooseCopy: async (input: unknown) => {
        calls.push({ name: 'chooseCopy', arg: input });
        return (opts.answer === undefined ? { ...COPIES, chosen: C2 } : opts.answer) as SharedCopies | null;
      }
    },
    popupMenu: async (input: PopupMenuInput) => {
      calls.push({ name: 'popupMenu', arg: input });
      return opts.pick === undefined ? null : opts.pick(input);
    }
  } as unknown as CopyChoiceHost;
  return { host, calls };
}

// ---------------------------------------------------------------------------
// CU1, CU2: Into
// ---------------------------------------------------------------------------

describe('CU1, CU2: the join sheet’s Into row', () => {
  it('CU1: with no copies read, the rows are the parent’s byte for byte on both 379.2 faces', () => {
    const parentOne = [
      { label: 'Project', value: 'p1' },
      { label: 'From', value: 'mac' },
      { label: 'You get', value: 'Sessions and its folder' },
      { label: 'You give', value: 'Your sessions, to read' },
      { label: 'Into', value: '~/p1' }
    ];
    expect(join.joinRowsOf(ORCH)).toEqual(parentOne);
    expect(join.joinRowsOf(ORCH, null)).toEqual(parentOne);
    const parentEither = [...parentOne.slice(0, 4), { label: 'Into', value: '~/p1 or ~/p1-2', title: '~/p1 if it is already a clone of this project' }];
    expect(join.joinRowsOf(ORCH_EITHER)).toEqual(parentEither);
    expect(join.joinRowsOf(ORCH_EITHER, null)).toEqual(parentEither);
    // Drawn: the same words and the same hover the parent's <dd> carried, now the press's text; the counts stand.
    expect(intoOf(joinView(ORCH))).toEqual({ title: '~/p1', text: '~/p1', button: true });
    expect(intoOf(joinView(ORCH_EITHER))).toEqual({ title: '~/p1 if it is already a clone of this project', text: '~/p1 or ~/p1-2', button: true });
    expect(wordsOf(joinView(ORCH))).toHaveLength(30);
    expect(wordsOf(joinView(ORCH_EITHER))).toHaveLength(32);
    // A Sessions link draws no Into and no press.
    expect(joinView(ARRIVAL)).not.toContain('data-sharing-press="copy"');
    expect(joinView({ ...ARRIVAL, into: '~/p1' })).not.toContain(copy.ROW_INTO);
    // A link main refused draws no rows and no press.
    expect(joinView({ ...ORCH, refusal: 'That link has ended.' })).not.toContain('data-sharing-press="copy"');
  });

  it('CU2 (Phase 383.1): with no choice Into is the arrival’s row byte for byte on both 379.2 faces, whatever the press read; a chosen copy names itself then the fresh folder, with the 379.2 hover', () => {
    // No choice, or an id the reading does not hold: Tortie's default, which never takes an open copy.
    for (const arrival of [ORCH, ORCH_EITHER]) {
      for (const copies of [COPIES, { ...COPIES, chosen: 'ffffffffffffffff' }, { ...COPIES, sure: true }, { ...COPIES, fresh: null }]) {
        expect(join.joinRowsOf(arrival, copies)).toEqual(join.joinRowsOf(arrival));
        expect(intoOf(joinView(arrival, copies))).toEqual(intoOf(joinView(arrival)));
      }
    }
    // The person's choice: a copy, a fresh copy.
    expect(join.intoFromCopies({ ...COPIES, chosen: C3 })).toEqual({ value: '~/work/p1 or ~/p1', title: '~/work/p1 if it is already a clone of this project' });
    expect(join.joinRowsOf(ORCH, { ...COPIES, chosen: C3 }).at(-1)).toEqual({
      label: 'Into',
      value: '~/work/p1 or ~/p1',
      title: '~/work/p1 if it is already a clone of this project'
    });
    expect(intoOf(joinView(ORCH, { ...COPIES, chosen: C1 }))).toEqual({ title: '~/code/p1 if it is already a clone of this project', text: '~/code/p1 or ~/p1', button: true });
    expect(join.intoFromCopies({ ...COPIES, chosen: 'fresh' })).toEqual({ value: '~/p1' });
    // Main sure (after Join), or no folder free: the chosen copy alone.
    expect(join.intoFromCopies({ ...COPIES, chosen: C1, sure: true })).toEqual({ value: '~/code/p1' });
    expect(join.intoFromCopies({ ...COPIES, chosen: C1, fresh: null })).toEqual({ value: '~/code/p1' });
    // A fresh copy chosen with no folder free: the arrival's words stand.
    expect(join.intoFromCopies({ ...COPIES, chosen: 'fresh', fresh: null })).toBeNull();
    expect(join.joinRowsOf(ORCH_EITHER, { ...COPIES, copies: [], fresh: null }).at(-1)).toEqual(join.joinRowsOf(ORCH_EITHER).at(-1));
    // Main named no folder before Join: no Into, whatever a reading holds.
    expect(join.joinRowsOf({ ...ORCH, into: null }, COPIES).map((r) => r.label)).not.toContain('Into');
    // A Sessions link: copies change nothing.
    expect(join.joinRowsOf(ARRIVAL, COPIES)).toEqual(join.joinRowsOf(ARRIVAL));
  });

  it('CU2: main’s sentence for a folder it would not use is drawn under the rows, as given, and nothing else is', () => {
    const sentence = 'That folder is held by another shared project.';
    const html = joinView(ORCH, { ...COPIES, sentence });
    expect(html).toContain(`<p class="sharing-sentence" data-sharing-refusal="copy">${sentence}</p>`);
    expect(html.indexOf(sentence)).toBeGreaterThan(html.indexOf('</dl>'));
    expect(joinView(ORCH, COPIES)).not.toContain('data-sharing-refusal="copy"');
    expect(joinView(ORCH)).not.toContain('data-sharing-refusal="copy"');
  });
});

// ---------------------------------------------------------------------------
// CU3 to CU5: the press
// ---------------------------------------------------------------------------

describe('CU3 to CU5: the press', () => {
  it('CU3: a press reads main’s copies ONCE, then opens ONE native menu at the button’s corner, in that order', async () => {
    const { host, calls } = recordingHost({});
    const outcome = await choice.pressCopyChoice(host, { handle: ARRIVAL.handle }, { x: 10.4, y: 20.6 });
    expect(calls.map((c) => c.name)).toEqual(['copies', 'popupMenu']);
    expect(calls[0]?.arg).toEqual({ handle: ARRIVAL.handle });
    expect(calls[1]?.arg).toEqual({ x: 10, y: 21, items: choice.copyMenuItems(COPIES) });
    expect(outcome).toEqual({ kind: 'dismissed', copies: COPIES });
  });

  it('CU3: nothing reads main or opens a menu but the button’s click: read with the TypeScript parser', () => {
    const files = ['src/renderer/sharing/CopyChoice.tsx', 'src/renderer/sharing/JoinSheet.tsx', 'src/renderer/sharing/SetupSheet.tsx'];
    const reached: string[] = [];
    for (const file of files) {
      const sf = ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      const walk = (node: ts.Node, inEffect: boolean, inClick: boolean, inPress: boolean): void => {
        let effect = inEffect;
        let click = inClick;
        let press = inPress;
        if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && /^use(Layout)?Effect$/.test(node.expression.text)) effect = true;
        if (ts.isJsxAttribute(node) && node.name.getText(sf) === 'onClick') click = true;
        if (ts.isFunctionDeclaration(node) && node.name?.text === 'pressCopyChoice') press = true;
        if (ts.isCallExpression(node)) {
          const callee = node.expression;
          const name = ts.isPropertyAccessExpression(callee) ? callee.name.text : ts.isIdentifier(callee) ? callee.text : '';
          if (['copies', 'chooseCopy', 'popupMenu', 'pressCopyChoice'].includes(name)) {
            reached.push(`${file}:${name}:${effect ? 'effect' : click ? 'click' : press ? 'press' : 'other'}`);
          }
        }
        ts.forEachChild(node, (child) => walk(child, effect, click, press));
      };
      walk(sf, false, false, false);
    }
    // The menu, the read and the send live inside `pressCopyChoice`; it runs from the click alone,
    // and the bridge host's own popupMenu arrow is a member the press calls, never a call of its own.
    expect(reached.filter((r) => r.endsWith(':effect'))).toEqual([]);
    expect(reached.filter((r) => r.includes(':pressCopyChoice:'))).toEqual(['src/renderer/sharing/CopyChoice.tsx:pressCopyChoice:click']);
    expect(reached.filter((r) => !r.startsWith('src/renderer/sharing/CopyChoice.tsx'))).toEqual([]);
    for (const name of ['copies', 'chooseCopy']) {
      expect(reached.filter((r) => r.includes(`:${name}:`)).every((r) => r.endsWith(':press'))).toBe(true);
    }
  });

  it('CU3: no menu is drawn in the page: no DOM menu, no ContextMenu, no listbox or select', () => {
    const src = read('src/renderer/sharing/CopyChoice.tsx');
    expect(src).not.toMatch(/ContextMenu|role=["']menu|role=["']listbox|<select\b|<ul\b|<li\b/);
    expect(src).toMatch(/aria-haspopup="menu"/);
  });

  it('CU4: the menu’s items, in order: each copy with its branch and changes, a separator, a fresh copy, the panel', () => {
    expect(choice.copyMenuItems(COPIES)).toEqual([
      { id: `copy:${C1}`, label: '~/code/p1', sublabel: 'main · no changes' },
      { id: `copy:${C2}`, label: '~/wt/p1', sublabel: 'feature · 2 uncommitted changes' },
      { id: `copy:${C3}`, label: '~/work/p1' },
      { id: 'separator', label: '', type: 'separator' },
      { id: 'fresh', label: 'A fresh copy in ~/p1' },
      { id: 'pick', label: 'Use a folder I already have…' }
    ]);
    // No folder free: no fresh copy. No copy: no separator.
    expect(choice.copyMenuItems({ ...COPIES, fresh: null }).map((i) => i.id)).toEqual([`copy:${C1}`, `copy:${C2}`, `copy:${C3}`, 'separator', 'pick']);
    expect(choice.copyMenuItems({ ...COPIES, copies: [] })).toEqual([
      { id: 'fresh', label: 'A fresh copy in ~/p1' },
      { id: 'pick', label: 'Use a folder I already have…' }
    ]);
    expect(choice.copyMenuItems({ ...COPIES, copies: [], fresh: null })).toEqual([{ id: 'pick', label: 'Use a folder I already have…' }]);
    // The line under a folder, every shape.
    expect(copy.copySublabel('main', 1)).toBe('main · 1 uncommitted change');
    expect(copy.copySublabel('main', 12)).toBe('main · 12 uncommitted changes');
    expect(copy.copySublabel('main', 0)).toBe('main · no changes');
    expect(copy.copySublabel('main', null)).toBe('main');
    expect(copy.copySublabel(null, 3)).toBe('3 uncommitted changes');
    expect(copy.copySublabel(null, null)).toBeNull();
    expect(copy.copySublabel('', -1)).toBeNull();
    expect(copy.copySublabel('main', 1.5)).toBe('main');
  });

  it('CU5: each item sends exactly one choice of its own shape, and no path, ever', async () => {
    const cases: [string, unknown, CopyTarget][] = [
      [`copy:${C2}`, { copy: C2 }, { handle: ARRIVAL.handle }],
      ['fresh', { fresh: true }, { joinId: 'j1' }],
      ['pick', { pick: true }, { joinId: 'j1' }]
    ];
    for (const [item, press, target] of cases) {
      const { host, calls } = recordingHost({ pick: () => item });
      const outcome = await choice.pressCopyChoice(host, target, { x: 0, y: 0 });
      const sent = calls.filter((c) => c.name === 'chooseCopy');
      expect(sent).toEqual([{ name: 'chooseCopy', arg: { ...target, choice: press } }]);
      expect(outcome).toEqual({ kind: 'answered', copies: { ...COPIES, chosen: C2 } });
      // Never a folder in what goes back.
      for (const c of calls.filter((x) => x.name !== 'popupMenu')) {
        expect(JSON.stringify(c.arg)).not.toMatch(/~|\/p1/);
      }
    }
  });

  it('CU5: a dismissal, a separator, a copy the reading did not hold, and a fresh copy with no folder free send nothing', async () => {
    const picks: [string | null, SharedCopies][] = [
      [null, COPIES],
      ['separator', COPIES],
      ['copy:ffffffffffffffff', COPIES],
      [C1, COPIES],
      ['fresh', { ...COPIES, fresh: null }]
    ];
    for (const [item, copies] of picks) {
      const { host, calls } = recordingHost({ copies, pick: () => item });
      const outcome = await choice.pressCopyChoice(host, { joinId: 'j1' }, { x: 0, y: 0 });
      expect(calls.map((c) => c.name)).toEqual(['copies', 'popupMenu']);
      expect(outcome).toEqual({ kind: 'dismissed', copies });
    }
  });

  it('CU5: the target goes to main with its one key, whatever the caller held', async () => {
    const { host, calls } = recordingHost({ pick: () => 'pick' });
    const held = { handle: ARRIVAL.handle, folder: '~/x' } as unknown as CopyTarget;
    await choice.pressCopyChoice(host, held, { x: 0, y: 0 });
    expect(calls[0]?.arg).toEqual({ handle: ARRIVAL.handle });
    expect(calls[2]?.arg).toEqual({ handle: ARRIVAL.handle, choice: { pick: true } });
  });

  it('CU5: a sheet gone before the menu gets none, and one gone before the send sends nothing', async () => {
    {
      const { host, calls } = recordingHost({ pick: () => 'pick' });
      const outcome = await choice.pressCopyChoice(host, { joinId: 'j1' }, { x: 0, y: 0 }, () => false);
      expect(calls.map((c) => c.name)).toEqual(['copies']);
      expect(outcome).toEqual({ kind: 'dismissed', copies: null });
    }
    {
      let asks = 0;
      const { host, calls } = recordingHost({ pick: () => 'pick' });
      const outcome = await choice.pressCopyChoice(host, { joinId: 'j1' }, { x: 0, y: 0 }, () => (asks += 1) < 2);
      expect(calls.map((c) => c.name)).toEqual(['copies', 'popupMenu']);
      expect(outcome).toEqual({ kind: 'dismissed', copies: null });
    }
  });

  it('CU5: a window with no bridge, a read that fails or answers nothing, and an answer of null open no menu and draw nothing', async () => {
    expect(await choice.pressCopyChoice(undefined, { joinId: 'j1' }, { x: 0, y: 0 })).toEqual({ kind: 'unsupported' });
    for (const opts of [{ copiesThrows: true }, { copies: null }, { copies: { copies: 'x' } }]) {
      const { host, calls } = recordingHost(opts);
      expect(await choice.pressCopyChoice(host, { joinId: 'j1' }, { x: 0, y: 0 })).toEqual({ kind: 'unread' });
      expect(calls.map((c) => c.name)).toEqual(['copies']);
    }
    const { host, calls } = recordingHost({ pick: () => 'fresh', answer: null });
    expect(await choice.pressCopyChoice(host, { joinId: 'j1' }, { x: 0, y: 0 })).toEqual({ kind: 'unread' });
    expect(calls.map((c) => c.name)).toEqual(['copies', 'popupMenu', 'chooseCopy']);
  });
});

// ---------------------------------------------------------------------------
// CU6: Join's inert window, Return and Escape
// ---------------------------------------------------------------------------

describe('CU6: Join stays inert after the Into words change', () => {
  it('CU6: the words the sheet arms on are the Into words it draws, and null with no Into', () => {
    expect(join.intoTextOf(ORCH, null)).toBe('~/p1');
    expect(join.intoTextOf(ORCH_EITHER, null)).toBe('~/p1 or ~/p1-2');
    // Phase 383.1: a press that chose nothing leaves the arrival's words; a chosen copy names itself.
    expect(join.intoTextOf(ORCH, COPIES)).toBe('~/p1');
    expect(join.intoTextOf(ORCH, { ...COPIES, chosen: C1 })).toBe('~/code/p1 or ~/p1');
    expect(join.intoTextOf(ORCH, { ...COPIES, chosen: 'fresh' })).toBe('~/p1');
    expect(join.intoTextOf(ARRIVAL, COPIES)).toBeNull();
    expect(join.intoTextOf({ ...ORCH, refusal: 'x' }, COPIES)).toBeNull();
    expect(join.intoTextOf(null, COPIES)).toBeNull();
    // A press inside the inert window is dropped, as before.
    expect(join.joinPressLands(ORCH, 5000 + join.JOIN_INERT_MS, 5000 + join.JOIN_INERT_MS - 1)).toBe(false);
    expect(join.joinPressLands(ORCH, 5000 + join.JOIN_INERT_MS, 5000 + join.JOIN_INERT_MS)).toBe(true);
  });

  it('CU6: the mounted sheet re-arms when the arrival OR the Into words change, and keeps Return and Escape (read with the parser)', () => {
    const src = read('src/renderer/sharing/JoinSheet.tsx');
    const sf = ts.createSourceFile('JoinSheet.tsx', src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    let into: string | null = null;
    let arm: { test: string; then: string } | null = null;
    let keys: string | null = null;
    const walk = (node: ts.Node): void => {
      if (ts.isVariableDeclaration(node) && node.name.getText(sf) === 'into' && node.initializer !== undefined) into = node.initializer.getText(sf);
      if (ts.isIfStatement(node) && node.thenStatement.getText(sf).includes('armed.current =')) {
        arm = { test: node.expression.getText(sf), then: node.thenStatement.getText(sf).replace(/\s+/g, ' ') };
      }
      if (ts.isJsxAttribute(node) && node.name.getText(sf) === 'onKeyDown') keys = node.initializer?.getText(sf) ?? null;
      ts.forEachChild(node, walk);
    };
    walk(sf);
    expect(into).toBe('intoTextOf(arrival, copies)');
    expect(arm).toEqual({
      test: 'armed.current === null || armed.current.arrival !== arrival || armed.current.into !== into',
      then: '{ armed.current = { arrival, into, at: performance.now() + JOIN_INERT_MS }; }'
    });
    expect(keys).toBe('{(e) => sheetKeyDown(e, onCancel)}');
    // The press is a plain button: Return on it opens the menu and never reaches Join.
    expect(read('src/renderer/sharing/CopyChoice.tsx')).toMatch(/<button\s+type="button"/);
  });
});

// ---------------------------------------------------------------------------
// CU10 (Phase 383.1, build/p3831/SPEC.md D6): a press that chose nothing changes no Into word
// ---------------------------------------------------------------------------

describe('CU10: a press that chose nothing leaves Into as it was at rest', () => {
  it('CU10: intoFromCopies is null for every reading with no choice, and the drawn Into after a dismissed press is the Into at rest, so Join is not re-armed', () => {
    const readings: SharedCopies[] = [
      COPIES,
      { ...COPIES, copies: [] },
      { ...COPIES, fresh: null },
      { ...COPIES, copies: [], fresh: null },
      { ...COPIES, sure: true }
    ];
    for (const r of readings) expect(join.intoFromCopies(r)).toBeNull();
    for (const arrival of [ORCH, ORCH_EITHER]) {
      for (const r of readings) {
        expect(join.intoTextOf(arrival, r)).toBe(join.intoTextOf(arrival, null));
        expect(intoOf(joinView(arrival, r))).toEqual(intoOf(joinView(arrival)));
      }
    }
  });
});

// ---------------------------------------------------------------------------
// CU7: the setup sheet's Code row
// ---------------------------------------------------------------------------

const row = (id: SharedSetupRow['id'], state: SharedSetupRow['state'], label: string, detail: string, sub: string | null = null): SharedSetupRow => ({
  id,
  state,
  label,
  detail,
  percent: null,
  sub
});

const ROWS: SharedSetupRow[] = [
  row('joined', 'done', 'Joined', 'mac'),
  row('folder', 'done', 'Shared folder', 'made'),
  row('remote', 'done', 'Code over https', 'reached'),
  row('code', 'done', 'Code', '~/code/p1', 'main · no changes'),
  row('keys', 'next', 'Builder keys', 'next'),
  row('claude', 'done', 'Claude Code', 'signed in')
];

const SETUP: SharedSetup = { joinId: 'j1', name: 'p1', from: 'mac', folder: '/Users/x/code/p1', rows: ROWS, ready: true, started: false, line: null };

function setupView(setup: SharedSetup, copySentence: string | null = null): string {
  return renderToStaticMarkup(
    <setupSheet.SetupSheetView
      setup={setup}
      review={null}
      reviewing={false}
      busy={false}
      refused={null}
      copySentence={copySentence}
      onCopies={noop}
      onHide={noop}
      onLater={noop}
      onReview={noop}
      onStart={noop}
    />
  );
}

/** One row's `.phone-step-state` span, as probe:p379 reads it. */
function stateOf(html: string, id: string): { title: string; inner: string } | null {
  const m = new RegExp(`data-setup-row="${id}"[\\s\\S]*?<span class="phone-step-state" title="([^"]*)">([\\s\\S]*?)</span></div>`).exec(html);
  return m === null ? null : { title: m[1] ?? '', inner: m[2] ?? '' };
}

describe('CU7: the setup sheet’s Code row', () => {
  it('CU7: before Start, with main’s copies, the Code row’s words are the press, and its text is main’s words', () => {
    const html = setupView({ ...SETUP, copies: COPIES });
    const code = stateOf(html, 'code');
    expect(code?.title).toBe('~/code/p1');
    expect(code?.inner).toContain('data-sharing-press="copy"');
    expect(textOf(code?.inner ?? '')).toBe('~/code/p1');
    // One press on the sheet's rows, and only on the Code row.
    expect(html.match(/data-sharing-press="copy"/g)).toHaveLength(1);
    expect(stateOf(html, 'keys')?.inner).toBe('next');
    // The counts stand: the press adds no word.
    expect(wordsOf(html)).toEqual(wordsOf(setupView(SETUP)));
    expect(setupSheet.codeRowChooses({ ...SETUP, copies: COPIES })).toBe(true);
  });

  it('CU7: after Start, or with no copies from main, the Code row is main’s words as the parent drew them, with no press', () => {
    const started = { ...SETUP, started: true };
    expect(setupView({ ...started, copies: COPIES })).not.toContain('data-sharing-press="copy"');
    expect(setupView({ ...started, copies: COPIES })).toBe(setupView(started));
    expect(setupView(SETUP)).not.toContain('data-sharing-press="copy"');
    expect(setupView({ ...SETUP, copies: null } as unknown as SharedSetup)).toBe(setupView(SETUP));
    expect(stateOf(setupView(SETUP), 'code')).toEqual({ title: '~/code/p1', inner: '~/code/p1' });
    expect(setupSheet.codeRowChooses(started)).toBe(false);
    expect(setupSheet.codeRowChooses({ ...started, copies: COPIES })).toBe(false);
    // While the setup still runs, the press is there too (D11: change it until Start).
    const running = { ...SETUP, ready: false, rows: ROWS.map((r) => (r.id === 'code' ? { ...r, state: 'running' as const, detail: 'cloning' } : r)) };
    expect(stateOf(setupView({ ...running, copies: COPIES }), 'code')?.inner).toContain('data-sharing-press="copy"');
  });

  it('CU7: main’s sentence is drawn under the rows while the press is there, and never after Start', () => {
    const sentence = 'That folder holds no copy of this project’s code.';
    const html = setupView({ ...SETUP, copies: COPIES }, sentence);
    expect(html).toContain(`<p class="sharing-sentence" data-setup-copy-sentence="">${sentence}</p>`);
    expect(html.indexOf('data-setup-copy-sentence')).toBeGreaterThan(html.lastIndexOf('data-setup-row='));
    expect(setupView({ ...SETUP, started: true, copies: COPIES }, sentence)).not.toContain(sentence);
    expect(setupView(SETUP, sentence)).not.toContain(sentence);
    expect(setupView({ ...SETUP, copies: COPIES }, null)).not.toContain('data-setup-copy-sentence');
  });
});

// ---------------------------------------------------------------------------
// CU8, CU9: the words and the colours
// ---------------------------------------------------------------------------

describe('CU8, CU9: the words and the colours', () => {
  it('CU8: the menu’s words are spelled once, in sharing-copy.ts, and say no remote, clone, worktree, repository, pane, window or phone', () => {
    expect(copy.freshCopyIn('~/p1-2')).toBe('A fresh copy in ~/p1-2');
    expect(copy.USE_A_FOLDER_I_HAVE).toBe('Use a folder I already have…');
    expect(copy.NO_CHANGES).toBe('no changes');
    const said = [copy.freshCopyIn('x'), copy.USE_A_FOLDER_I_HAVE, copy.NO_CHANGES, copy.uncommittedChanges(1), copy.uncommittedChanges(2)].join(' ');
    expect(said).not.toMatch(/remote|clone|worktree|repositor|pane|window|phone/i);
    // No word is spelled inside the press: its file holds no JSX text and no string a menu item draws.
    const src = read('src/renderer/sharing/CopyChoice.tsx');
    const sf = ts.createSourceFile('CopyChoice.tsx', src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const texts: string[] = [];
    const labels: string[] = [];
    const walk = (node: ts.Node): void => {
      if (ts.isJsxText(node) && node.getText(sf).trim() !== '') texts.push(node.getText(sf).trim());
      if (ts.isPropertyAssignment(node) && ['label', 'sublabel'].includes(node.name.getText(sf)) && ts.isStringLiteral(node.initializer) && node.initializer.text !== '') {
        labels.push(node.initializer.text);
      }
      ts.forEachChild(node, walk);
    };
    walk(sf);
    expect(texts).toEqual([]);
    expect(labels).toEqual([]);
  });

  it('CU9: the press’s rules name tokens alone, no colour literal', () => {
    const css = read('src/renderer/sharing/sharing.css');
    const block = css.slice(css.indexOf('the copy choice (383)'));
    expect(block).toContain('.sharing-copy-choice');
    expect(block).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|\b\d+px\b/);
  });
});
