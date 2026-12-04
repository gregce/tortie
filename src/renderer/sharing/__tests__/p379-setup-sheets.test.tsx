/**
 * The setup sheet and the rule sheet, drawn (Phase 379, build/p379/SPEC.md
 * D19 to D21, §6, §9.1 rows V1 to V4; Phase 379.1, build/p3791/SPEC.md D2 to
 * D6, rows V1, V2, SQ1 and SQ2, which replace V5: Start is never refused for
 * the Skip all permissions default, so nothing sends a person to Launch
 * defaults, and the ready line is main's). Every title begins with its row id.
 *
 * The vitest environment is node and there is no DOM, so each sheet is read as
 * static markup from react-dom/server through the VIEW it exports (it takes
 * everything it draws as props), and a press is driven by finding its button
 * in the element tree the view returns and calling the handler it carries, as
 * a click would. Where a rule lives in how a file is written (no word spelled
 * in a component, no colour literal) the file is read with the TypeScript
 * parser, comments never counted.
 *
 * Every row a sheet draws is main's (`src/main/sharing/setup.ts`); the rows
 * below are composed here in main's words, as his brief's mocks fill them, so
 * the counts are the counts a person reads. Every name is invented.
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import { describe, expect, it, vi } from 'vitest';
import type { SharedRulesReview, SharedSetup, SharedSetupRow } from '@shared/ipc';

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

const setupSheet = await import('../SetupSheet');
const ruleSheet = await import('../RuleSheet');
const copy = await import('../sharing-copy');

// ---------------------------------------------------------------------------
// Reading what is drawn
// ---------------------------------------------------------------------------

/**
 * The words a person reads in drawn markup: the text of every element, less
 * what is drawn for the eye alone (`aria-hidden`). A token with no letter and
 * no digit (`·`) is not a word. What a review shows (a rule's path, its
 * difference, the key names) is data: its words are taken away by subtracting
 * what `RulesReviewBody` alone draws.
 */
function wordsOf(html: string): string[] {
  const text = html
    .replace(/<(\w+)\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"');
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
}

type El = React.ReactElement<Record<string, unknown>>;

/** Every host element of an element tree (function components are not expanded), in order. */
function hostElements(node: unknown, out: El[] = []): El[] {
  if (Array.isArray(node)) {
    for (const child of node) hostElements(child, out);
    return out;
  }
  if (node === null || typeof node !== 'object' || !('props' in node)) return out;
  const el = node as El;
  if (typeof el.type === 'string') out.push(el);
  if (typeof el.type === 'string' || el.type === React.Fragment) hostElements(el.props['children'], out);
  return out;
}

/** The button whose text is `text`, in a view's own tree. */
function button(tree: unknown, text: string): El {
  const found = hostElements(tree).find((el) => el.type === 'button' && el.props['children'] === text);
  if (found === undefined) throw new Error(`no button ${text}`);
  return found;
}

/** The dialog element of a view's tree: the element that carries the sheet's keyboard. */
function dialog(tree: unknown): El {
  const found = hostElements(tree).find((el) => el.props['role'] === 'dialog');
  if (found === undefined) throw new Error('no dialog');
  return found;
}

function keyEvent(key: string, tagName: string): {
  key: string;
  shiftKey: boolean;
  target: EventTarget;
  currentTarget: HTMLElement;
  preventDefault: () => void;
  stopPropagation: () => void;
  prevented: () => boolean;
} {
  let prevented = false;
  return {
    key,
    shiftKey: false,
    target: { tagName } as unknown as EventTarget,
    currentTarget: { querySelectorAll: () => [] } as unknown as HTMLElement,
    preventDefault: () => {
      prevented = true;
    },
    stopPropagation: () => undefined,
    prevented: () => prevented
  };
}

// ---------------------------------------------------------------------------
// Fixtures in main's words, as the mocks fill them (§6)
// ---------------------------------------------------------------------------

const MAC = 'mac';
const row = (id: SharedSetupRow['id'], state: SharedSetupRow['state'], label: string, detail: string, percent: number | null = null, sub: string | null = null): SharedSetupRow => ({
  id,
  state,
  label,
  detail,
  percent,
  sub
});

/** The setup sheet at o2's moment: the code cloning, keys waiting. */
const SETTING_UP: SharedSetup = {
  joinId: '0123456789abcdef',
  name: 'p1',
  from: MAC,
  folder: '/Users/someone/p1',
  rows: [
    row('joined', 'done', `Joined ${MAC}`, '16:02'),
    row('folder', 'done', 'Shared folder', 'rules 13 · 1 phase held'),
    row('remote', 'done', 'example.invalid', 'can read'),
    row('code', 'running', 'Code', 'cloning · 62%', 62, '1.20 MiB, into ~/p1'),
    row('keys', 'next', 'Keys', `waiting for ${MAC}`),
    row('claude', 'done', 'Claude Code', '2.4.11')
  ],
  ready: false,
  started: false,
  line: null
};

/** Main's ready line when the argv Start would hand holds Skip all permissions (Phase 379.1, D3), spelled here. */
const SEALED_LINE = 'Starts without permission prompts.';

/** The ready sheet at o4's moment: every row done, for a person who sealed Skip all permissions. */
const READY: SharedSetup = {
  ...SETTING_UP,
  rows: [
    row('joined', 'done', `Joined ${MAC}`, '16:02'),
    row('folder', 'done', 'Shared folder', 'rules 13 · 1 phase held'),
    row('remote', 'done', 'example.invalid', 'can read'),
    row('code', 'done', 'Code', '~/p1'),
    row('keys', 'done', 'Keys', `6 from ${MAC}, sealed`),
    row('claude', 'done', 'Claude Code', '2.4.11')
  ],
  ready: true,
  line: SEALED_LINE
};

/** The same moment for a person with Skip all permissions off, or written by hand with no seal: main draws no line. */
const READY_OFF: SharedSetup = { ...READY, line: null };

const REVIEW: SharedRulesReview = {
  joinId: '0123456789abcdef',
  from: MAC,
  version: 'f'.repeat(64),
  files: [{ path: 'rules/a.md', before: null, after: 'one\n' }],
  keyNames: ['P379A_API_KEY', 'P379B_TOKEN']
};

const noop = (): void => undefined;

function setupProps(over: Partial<Parameters<typeof setupSheet.SetupSheetView>[0]> = {}): Parameters<typeof setupSheet.SetupSheetView>[0] {
  return {
    setup: SETTING_UP,
    review: null,
    reviewing: false,
    busy: false,
    refused: null,
    onHide: noop,
    onLater: noop,
    onReview: noop,
    onStart: noop,
    ...over
  };
}

const setupHtml = (over: Partial<Parameters<typeof setupSheet.SetupSheetView>[0]> = {}): string =>
  renderToStaticMarkup(<setupSheet.SetupSheetView {...setupProps(over)} />);

const ruleHtml = (review: SharedRulesReview): string =>
  renderToStaticMarkup(<ruleSheet.RuleSheetView review={review} busy={false} onNotNow={noop} onAccept={noop} />);

/** What a file's CODE spells: JSX text, colour literals, the modules it imports. Comments are never read. */
function codeOf(path: string): { jsxText: string[]; colours: string[]; imports: string[] } {
  const source = ts.createSourceFile(path, readFileSync(resolve(ROOT, path), 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const out = { jsxText: [] as string[], colours: [] as string[], imports: [] as string[] };
  const colour = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;
  const visit = (node: ts.Node): void => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) out.imports.push(node.moduleSpecifier.text);
    if (ts.isJsxText(node) && node.text.trim().length > 0) out.jsxText.push(node.text.trim());
    if ((ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) && colour.test(node.text)) out.colours.push(node.text);
    ts.forEachChild(node, visit);
  };
  visit(source);
  return out;
}

// ---------------------------------------------------------------------------
// V1: the words at or under §6
// ---------------------------------------------------------------------------

describe('V1: the words', () => {
  it('V1: the setup sheet draws its six rows and Hide, at or under 33 words (his brief: 38)', () => {
    const html = setupHtml();
    expect(html).toContain(`>${copy.setupTitle('p1')}<`);
    for (const r of SETTING_UP.rows) {
      expect(html).toContain(`data-setup-row="${r.id}"`);
      expect(html).toContain(r.label);
      expect(html).toContain(r.detail);
    }
    expect(html).toContain('1.20 MiB, into ~/p1');
    expect(html).toMatch(/role="progressbar"[^>]*aria-valuenow="62"/);
    expect(html).toContain('width:62%');
    expect(html).toContain(`>${copy.BTN_HIDE}<`);
    for (const word of [copy.BTN_REVIEW, copy.BTN_LATER, copy.BTN_START, SEALED_LINE]) expect(html).not.toContain(`>${word}<`);
    // A setup that still runs draws no line even if one were handed: the line belongs to the ready face.
    expect(setupHtml({ setup: { ...SETTING_UP, line: SEALED_LINE } })).not.toContain(SEALED_LINE);
    const words = wordsOf(html);
    expect(words.length).toBeLessThanOrEqual(33);
    expect(words.length).toBeLessThanOrEqual(38);
  });

  it('V1: the ready sheet draws its title, the six rows done, main\'s line and Review, Later, Start, at or under 33 words (his brief: 42)', () => {
    const html = setupHtml({ setup: READY, review: REVIEW });
    expect(html).toContain(`>${copy.readyTitle('p1')}<`);
    expect(html).toContain(`<p class="phone-line" data-setup-line="">${SEALED_LINE}</p>`);
    for (const word of [copy.BTN_REVIEW, copy.BTN_LATER, copy.BTN_START]) expect(html).toContain(`>${word}<`);
    expect(html).not.toContain(`>${copy.BTN_HIDE}<`);
    expect(html).not.toContain('role="progressbar"');
    const words = wordsOf(html);
    expect(words.length).toBeLessThanOrEqual(33);
  });

  it('V1 (Phase 379.1, D3, D4): the line is main\'s, drawn as main gives it; with none the ready face says nothing about prompts: Review, Later, Start, exactly 4 words fewer', () => {
    const sealed = setupHtml({ setup: READY, review: REVIEW });
    const off = setupHtml({ setup: READY_OFF, review: REVIEW });
    expect(off).not.toContain('data-setup-line');
    expect(off).not.toContain('data-setup-refusal');
    expect(off).not.toContain('prompts');
    expect(off).toContain(`>${copy.readyTitle('p1')}<`);
    for (const word of [copy.BTN_REVIEW, copy.BTN_LATER, copy.BTN_START]) expect(off).toContain(`>${word}<`);
    expect(wordsOf(sealed).length - wordsOf(off).length).toBe(4);
    expect(off).toBe(sealed.replace(`<p class="phone-line" data-setup-line="">${SEALED_LINE}</p>`, ''));
    // Whatever main says is what is drawn: the sheet composes no line of its own.
    expect(setupHtml({ setup: { ...READY, line: 'Main says this.' }, review: REVIEW })).toContain('data-setup-line="">Main says this.</p>');
  });

  it('V1: the rule sheet draws its title, Not now and Accept: 7 words and the data (his brief: 33 with the data)', () => {
    const changed: SharedRulesReview = { ...REVIEW, files: [{ path: 'rules/shapes/build.js', before: 'const a = 1;\n', after: 'const a = 2;\n' }], keyNames: null };
    const html = ruleHtml(changed);
    expect(html).toContain(`>${copy.ruleTitle(MAC)}<`);
    const data = wordsOf(renderToStaticMarkup(<ruleSheet.RulesReviewBody review={changed} />));
    expect(data.length).toBeGreaterThan(0);
    expect(wordsOf(html).length - data.length).toBe(7);
    expect(wordsOf(ruleHtml({ ...changed, files: [] }))).toEqual([MAC, 'changed', 'a', 'rule', 'Not', 'now', 'Accept']);
  });

  it('V1: every word the two sheets draw is a constant of sharing-copy.ts or main\'s, none spelled in a component, no colour literal, and no window\'s store', () => {
    for (const path of ['src/renderer/sharing/SetupSheet.tsx', 'src/renderer/sharing/RuleSheet.tsx']) {
      const code = codeOf(path);
      expect(code.jsxText).toEqual([]);
      expect(code.colours).toEqual([]);
      // The Settings window mounts the setup sheet too, and loads no store of the main window's with it.
      expect(code.imports.filter((m) => m.startsWith('../state/'))).toEqual([]);
    }
  });

  it('V1: a failed row draws its error mark and main\'s sentence; a next row its number', () => {
    const html = setupHtml({
      setup: { ...SETTING_UP, rows: SETTING_UP.rows.map((r) => (r.id === 'remote' ? row('remote', 'failed', 'example.invalid', 'needs https') : r.id === 'code' ? row('code', 'next', 'Code', 'next') : r)) }
    });
    expect(html).toMatch(/data-setup-row="remote" data-state="failed"[\s\S]*?codicon-error[\s\S]*?needs https/);
    expect(html).toMatch(/data-setup-row="code" data-state="next"[\s\S]*?>4<\/span>/);
  });
});

// ---------------------------------------------------------------------------
// V2: Start is never the default
// ---------------------------------------------------------------------------

describe('V2: Start is never the default', () => {
  it('V2: no form, no focus, Start the primary press, off until main\'s review answered', () => {
    const before = setupHtml({ setup: READY, review: null });
    expect(before).not.toMatch(/autofocus/i);
    expect(before).not.toMatch(/<form\b/);
    expect(before).toMatch(/<button type="button" class="btn btn-primary" disabled=""[^>]*data-sharing-press="start"[^>]*>Start</);
    const after = setupHtml({ setup: READY, review: REVIEW });
    expect(after).toMatch(/<button type="button" class="btn btn-primary"[^>]*data-sharing-press="start"[^>]*>Start</);
    expect(after).not.toMatch(/disabled=""[^>]*data-sharing-press="start"/);
    expect(setupSheet.startMayPress({ setup: READY, review: REVIEW, busy: false })).toBe(true);
    expect(setupSheet.startMayPress({ setup: READY, review: REVIEW, busy: true })).toBe(false);
    expect(setupSheet.startMayPress({ setup: { ...READY, started: true }, review: REVIEW, busy: false })).toBe(false);
    expect(setupSheet.startMayPress({ setup: SETTING_UP, review: REVIEW, busy: false })).toBe(false);
  });

  it('V2 (Phase 379.1, D1): with Skip all permissions off, Start is off until main\'s review answered and on once it did, as with it sealed', () => {
    expect(setupHtml({ setup: READY_OFF, review: null })).toMatch(/disabled=""[^>]*data-sharing-press="start"/);
    const on = setupHtml({ setup: READY_OFF, review: REVIEW });
    expect(on).toMatch(/<button type="button" class="btn btn-primary" data-sharing-press="start">Start</);
    expect(setupSheet.startMayPress({ setup: READY_OFF, review: null, busy: false })).toBe(false);
    expect(setupSheet.startMayPress({ setup: READY_OFF, review: REVIEW, busy: false })).toBe(true);
    expect(setupSheet.startMayPress({ setup: READY_OFF, review: REVIEW, busy: true })).toBe(false);
  });

  it('V2: Return on the sheet presses nothing; Escape is Later once ready and Hide while it sets up', () => {
    let started = 0;
    let later = 0;
    let hidden = 0;
    const ready = setupSheet.SetupSheetView(
      setupProps({ setup: READY, review: REVIEW, onStart: () => (started += 1), onLater: () => (later += 1), onHide: () => (hidden += 1) })
    );
    const enter = keyEvent('Enter', 'DIV');
    (dialog(ready).props['onKeyDown'] as (e: unknown) => void)(enter);
    expect(enter.prevented()).toBe(true);
    expect(started).toBe(0);
    (dialog(ready).props['onKeyDown'] as (e: unknown) => void)(keyEvent('Escape', 'DIV'));
    expect(later).toBe(1);
    const settingUp = setupSheet.SetupSheetView(setupProps({ onHide: () => (hidden += 1) }));
    (dialog(settingUp).props['onKeyDown'] as (e: unknown) => void)(keyEvent('Escape', 'DIV'));
    expect(hidden).toBe(1);
    // The rule sheet's Accept is never the default either.
    const rule = ruleHtml(REVIEW);
    expect(rule).not.toMatch(/autofocus|<form\b/i);
    let accepted = 0;
    let notNow = 0;
    const ruleTree = ruleSheet.RuleSheetView({ review: REVIEW, busy: false, onNotNow: () => (notNow += 1), onAccept: () => (accepted += 1) });
    const ruleEnter = keyEvent('Enter', 'DIV');
    (dialog(ruleTree).props['onKeyDown'] as (e: unknown) => void)(ruleEnter);
    expect(ruleEnter.prevented()).toBe(true);
    expect(accepted).toBe(0);
    (dialog(ruleTree).props['onKeyDown'] as (e: unknown) => void)(keyEvent('Escape', 'DIV'));
    expect(notNow).toBe(1);
  });
});

// ---------------------------------------------------------------------------
// V3: the rule sheet draws a difference per changed file
// ---------------------------------------------------------------------------

describe('V3: the difference', () => {
  it('V3: each changed file is its path and its difference; a new file is drawn whole, a removed one all removed', () => {
    const html = ruleHtml({
      ...REVIEW,
      files: [
        { path: 'rules/shapes/build.js', before: 'const v = 1;\nawait run(v);\nawait fix();\n', after: 'const v = 1;\nconst p = 2;\nawait run(v, p);\nawait fix();\n' },
        { path: 'rules/new.md', before: null, after: 'a\nb\n' },
        { path: 'rules/old.md', before: 'gone\n', after: null }
      ],
      keyNames: null
    });
    expect(html.match(/data-rule-file="/g)).toHaveLength(3);
    for (const path of ['rules/shapes/build.js', 'rules/new.md', 'rules/old.md']) expect(html).toContain(`data-rule-file="${path}"`);
    expect(html).toMatch(/data-rule-line="-"[\s\S]*?await run\(v\);/);
    expect(html).toMatch(/data-rule-line="\+"[\s\S]*?const p = 2;/);
    expect(html).toMatch(/data-rule-line=" "[\s\S]*?await fix\(\);/);
    expect(html).toContain('var(--error-wash)');
    expect(html).toContain('var(--success-wash)');
  });

  it('V3: a change keeps three lines of context, and two changes far apart are two hunks', () => {
    const before = Array.from({ length: 30 }, (_, i) => `line ${String(i + 1)}`).join('\n') + '\n';
    const after = before.replace('line 2\n', 'line two\n').replace('line 28\n', 'line twenty-eight\n');
    const lines = ruleSheet.diffLinesOf(before, after);
    expect(lines.filter((l) => l.mark === '…')).toHaveLength(1);
    expect(lines.filter((l) => l.mark === '-').map((l) => l.text)).toEqual(['line 2', 'line 28']);
    expect(lines.filter((l) => l.mark === '+').map((l) => l.text)).toEqual(['line two', 'line twenty-eight']);
    expect(lines.filter((l) => l.mark === ' ').length).toBeLessThanOrEqual(4 * ruleSheet.RULE_CONTEXT_LINES);
    expect(ruleSheet.diffLinesOf(null, 'x\ny\n')).toEqual([
      { mark: '+', text: 'x' },
      { mark: '+', text: 'y' }
    ]);
    expect(ruleSheet.diffLinesOf('x\n', null)).toEqual([{ mark: '-', text: 'x' }]);
  });

  it('V3: a rule\'s text is drawn as text, never as markup', () => {
    const html = ruleHtml({ ...REVIEW, files: [{ path: 'rules/x.md', before: null, after: '<script>alert(1)</script>\n' }], keyNames: null });
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });
});

// ---------------------------------------------------------------------------
// V4: Review lists the key names
// ---------------------------------------------------------------------------

describe('V4: the key names', () => {
  it('V4: the ready sheet\'s Review draws the rules files whole and the key names under the rows; before Review neither', () => {
    const shut = setupHtml({ setup: READY, review: REVIEW, reviewing: false });
    expect(shut).not.toContain('data-rule-review');
    const open = setupHtml({ setup: READY, review: REVIEW, reviewing: true });
    expect(open).toContain('data-rule-file="rules/a.md"');
    for (const name of REVIEW.keyNames ?? []) expect(open).toContain(`data-rule-name="${name}"`);
    // Review's own drawing adds no word: what it shows is data.
    const data = wordsOf(renderToStaticMarkup(<ruleSheet.RulesReviewBody review={REVIEW} />));
    expect(wordsOf(open).length - data.length).toBe(wordsOf(shut).length);
  });

  it('V4: a release whose names are new: the rule sheet lists them under the notice\'s own sentence', () => {
    const keysOnly: SharedRulesReview = { ...REVIEW, files: [], keyNames: ['P379B_TOKEN'] };
    const html = ruleHtml(keysOnly);
    expect(html).toContain('data-rule-name="P379B_TOKEN"');
    expect(ruleSheet.ruleSheetTitle(keysOnly)).toBe(`${MAC} sent 1 new key`);
    expect(ruleSheet.ruleSheetTitle({ ...keysOnly, keyNames: ['A_KEY', 'B_KEY'] })).toBe(`${MAC} sent 2 new keys`);
    expect(`${ruleSheet.ruleSheetTitle(keysOnly)}.`).toBe(copy.newKeysNotice(MAC, 1));
    expect(ruleSheet.ruleSheetTitle(REVIEW)).toBe(copy.ruleTitle(MAC));
  });
});

// ---------------------------------------------------------------------------
// SQ1, SQ2 (Phase 379.1, D2, D6): nothing sends a person to Launch defaults,
// and the press names what the sheet held. V5's button is gone with its refusal.
// ---------------------------------------------------------------------------

/** What a file's CODE names, comments never read: every identifier, property name and string. */
function namesIn(path: string): Set<string> {
  const source = ts.createSourceFile(path, readFileSync(resolve(ROOT, path), 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const out = new Set<string>();
  const visit = (node: ts.Node): void => {
    if (ts.isIdentifier(node) || ts.isPrivateIdentifier(node)) out.add(node.text);
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isJsxText(node)) out.add(node.text.trim());
    ts.forEachChild(node, visit);
  };
  visit(source);
  return out;
}

describe('SQ1: no Open Launch defaults', () => {
  it('SQ1: no face draws Open Launch defaults, and none of the code that drew it is left', () => {
    const faces = [
      setupHtml(),
      setupHtml({ setup: READY }),
      setupHtml({ setup: READY, review: REVIEW }),
      setupHtml({ setup: READY_OFF, review: REVIEW }),
      setupHtml({ setup: READY_OFF, review: REVIEW, reviewing: true }),
      setupHtml({ setup: READY_OFF, review: REVIEW, busy: true }),
      setupHtml({ setup: READY_OFF, review: REVIEW, refused: `${MAC} changed a rule.` }),
      setupHtml({ setup: { ...READY, started: true }, review: REVIEW })
    ];
    for (const html of faces) {
      expect(html).not.toContain('Open Launch defaults');
      expect(html).not.toContain('Launch defaults');
      expect(html).not.toContain('Skip all permissions');
    }
    const code = namesIn('src/renderer/sharing/SetupSheet.tsx');
    for (const name of ['onOpenLaunchDefaults', 'openLaunchDefaults', 'BTN_OPEN_LAUNCH_DEFAULTS', 'openSettings', 'launch-defaults']) {
      expect(code.has(name), `SetupSheet.tsx names ${name}`).toBe(false);
    }
    // Neither window's mount hands the sheet an opener any more.
    for (const path of ['src/renderer/settings/SharedProjectsSection.tsx', 'src/renderer/settings/SettingsApp.tsx', 'src/renderer/app/lazy-modals.tsx']) {
      expect(namesIn(path).has('onOpenLaunchDefaults'), `${path} names onOpenLaunchDefaults`).toBe(false);
    }
    expect(Object.keys(setupSheet)).not.toContain('openLaunchDefaults');
    const table = copy as unknown as Record<string, unknown>;
    expect(table['BTN_OPEN_LAUNCH_DEFAULTS']).toBeUndefined();
    expect(table['STARTS_WITHOUT_PROMPTS']).toBeUndefined();
  });

  it('SQ1 (V5\'s third case, kept): a press main refused with a sentence draws it in the line\'s place and keeps Review, and Start may be pressed again', () => {
    for (const setup of [READY, READY_OFF]) {
      const html = setupHtml({ setup, review: REVIEW, refused: `${MAC} changed a rule.` });
      expect(html).toContain(`<p class="sharing-sentence" data-setup-refusal="">${MAC} changed a rule.</p>`);
      expect(html).not.toContain('data-setup-line');
      expect(html).toContain(`>${copy.BTN_REVIEW}<`);
      expect(setupSheet.startMayPress({ setup, review: REVIEW, busy: false })).toBe(true);
      expect(html).not.toMatch(/disabled=""[^>]*data-sharing-press="start"/);
    }
    // The Review button is the one the parent drew: the left press of the row, off until main's review answered.
    const tree = setupSheet.SetupSheetView(setupProps({ setup: READY_OFF, review: null, refused: `${MAC} changed a rule.` }));
    expect(button(tree, copy.BTN_REVIEW).props['disabled']).toBe(true);
  });
});

describe('SQ2: the press names what the sheet held', () => {
  it('SQ2: SetupSheet.tsx asks main to start over the review\'s version and names and the setup\'s own line, never a constant', () => {
    const text = readFileSync(resolve(ROOT, 'src/renderer/sharing/SetupSheet.tsx'), 'utf8');
    const call = 'api.start({ joinId, versionRead: review.version, namesRead: review.keyNames ?? [], lineRead: setup.line })';
    expect(text.split(call).length - 1).toBe(1);
    expect([...text.matchAll(/\.start\(/g)]).toHaveLength(1);
  });
});
