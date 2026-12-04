/**
 * Phase 87. Diagnostics is last on the Settings rail, and a test holds it
 * there.
 *
 * The house rule for a new Settings section is to append it. Phase 15, Phase
 * 35, Phase 62 and Phase 68 each appended, and each wrote in its own comment
 * that it was last. That is why Diagnostics ended up in the middle. Phase 87
 * moved Diagnostics to the end because it is the section a person opens when
 * something is wrong rather than when they are setting something up.
 *
 * Nothing but a test keeps it there. The next appended section would silently
 * take the last place, and nobody would notice until the rail was read. So the
 * order is written down here.
 *
 * The vitest environment is node. This file imports the real array from
 * SettingsApp.tsx rather than keeping a copy of it, so a reorder in the module
 * is a failure here.
 *
 * PHASE 378.2 (build/p3782/SPEC.md D1, D2, D13, §6 rows R1 to R6; his answer
 * of 2026-12-02, "I want to keep Phone but we should use Remote Access for
 * Shared Projects and Machines to bucket them"): the rail draws ONE labelled
 * group, Remote Access, holding Machines then Shared Projects, directly under
 * Phone, which keeps its own row; Diagnostics stays last and outside it.
 * Machines is the one row that moved. The group is data on the same list and
 * no section, so every hash lands where it did and the group's name lands
 * nowhere. The rail's markup is read from the pure `SettingsRail`, and its
 * height (R7) from settings.css and the tokens, so a rail that no longer fits
 * the Settings window at its minimum, or that would squeeze its rows rather
 * than scroll, is red here before any app run.
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { RAIL_GROUPS, SECTIONS, SettingsRail, railRuns, sectionFromHash } from '../SettingsApp';

const HERE = dirname(fileURLToPath(import.meta.url));

const ids = SECTIONS.map((s) => s.id);
const noop = (): void => undefined;

describe('the Settings rail', () => {
  it('ends with Diagnostics', () => {
    expect(ids[ids.length - 1]).toBe('diagnostics');
  });

  it('carries Diagnostics exactly once', () => {
    expect(ids.filter((id) => id === 'diagnostics')).toHaveLength(1);
  });

  // Phase 181.1. The Usage page is gone and the meters moved into Agents. A
  // rail row that came back would be a second door to one group.
  it('has no Usage page', () => {
    expect(ids).not.toContain('usage');
  });

  it('R1: draws the twelve sections in this order', () => {
    // A new section is appended BEFORE diagnostics. Change this list in the
    // same commit that changes the rail, and keep diagnostics last.
    expect(ids).toEqual([
      'general',
      'agents',
      'keyboard',
      'launch-defaults',
      'specstory',
      'appearance',
      // Phase 68 appended `machines` here; Phase 378.2 moved it into the
      // Remote Access group below Phone, the one row that moved.
      // Phase 138 appended this one before diagnostics.
      'project-line',
      // Phase 158 appended this one before diagnostics.
      'arch',
      // Phase 316.1 appended this one before diagnostics.
      'phone',
      // Phase 378.2: the Remote Access group, directly under Phone.
      'machines',
      // Phase 378 appended this one before diagnostics, after Phone; since
      // Phase 378.2 it is the group's second row.
      'shared-projects',
      // Phase 181 appended a `usage` section here. Phase 181.1 removed it the
      // next day: the meters are a group inside Agents now, and no rail row,
      // menu row or chord names a Usage page any more.
      'diagnostics'
    ]);
    expect(ids.filter((id) => id === 'diagnostics')).toHaveLength(1);
    expect(ids).not.toContain('usage');
  });

  // S4: Phase 378's page, after Phone and before Diagnostics, named as its
  // menus name it and wearing a glyph no other rail row wears. MOVED BY PHASE
  // 378.2 (D1): Machines now sits between Phone and Shared Projects, in the
  // group, so Shared Projects is the group's second row, still directly
  // before Diagnostics.
  it('S4: puts Shared Projects after Phone, second in the group, with Diagnostics still last', () => {
    const at = ids.indexOf('shared-projects');
    expect(at).toBe(ids.indexOf('phone') + 2);
    expect(ids[at - 1]).toBe('machines');
    expect(ids[at + 1]).toBe('diagnostics');
    const row = SECTIONS[at];
    expect(row?.label).toBe('Shared Projects');
    expect(row?.icon).toEqual({ codicon: 'organization' });
    const others = SECTIONS.filter((s) => s.id !== 'shared-projects').map((s) => JSON.stringify(s.icon));
    expect(others).not.toContain(JSON.stringify({ codicon: 'organization' }));
  });
});

// Phase 378.2: the Remote Access group (D1, D2).
describe('the Settings rail’s one group', () => {
  const byId = new Map(SECTIONS.map((s) => [s.id, s]));

  it('R2: the rail is three runs, nine rows in no group, Remote Access holding Machines then Shared Projects, then Diagnostics', () => {
    const runs = railRuns(SECTIONS);
    expect(runs.map((run) => [run.group, run.sections.map((s) => s.id)])).toEqual([
      [null, ['general', 'agents', 'keyboard', 'launch-defaults', 'specstory', 'appearance', 'project-line', 'arch', 'phone']],
      ['remote-access', ['machines', 'shared-projects']],
      [null, ['diagnostics']]
    ]);
    expect(RAIL_GROUPS['remote-access']).toBe('Remote Access');
    expect(Object.keys(RAIL_GROUPS)).toEqual(['remote-access']);
    // Only the two rows wear the group.
    expect(SECTIONS.filter((s) => s.group !== undefined).map((s) => s.id)).toEqual(['machines', 'shared-projects']);
  });

  it('R3: Phone keeps its own row, outside the group and directly above it', () => {
    expect(byId.get('phone')?.group).toBeUndefined();
    const first = SECTIONS.findIndex((s) => s.group === 'remote-access');
    expect(SECTIONS[first - 1]?.id).toBe('phone');
  });

  it('R4: Diagnostics is in no group, so the group does not run to the rail’s end', () => {
    expect(byId.get('diagnostics')?.group).toBeUndefined();
    expect(SECTIONS[SECTIONS.length - 1]?.group).toBeUndefined();
  });

  it('R5: the drawn rail holds exactly one labelled group, Remote Access, around exactly Machines then Shared Projects', () => {
    const html = renderToStaticMarkup(createElement(SettingsRail, { sections: SECTIONS, active: 'machines', onSelect: noop, onKeyDown: noop }));
    /** Each button's words, its marks' markup taken out. */
    const buttonLabels = (fragment: string): string[] =>
      [...fragment.matchAll(/<button\b[^>]*>([\s\S]*?)<\/button>/g)].map((m) => (m[1] ?? '').replace(/<[^>]+>/g, '').trim());
    expect(html.match(/role="group"/g)).toHaveLength(1);
    const open = /<div class="set-nav-group" role="group" aria-labelledby="([^"]+)" data-settings-group="remote-access">/.exec(html);
    expect(open).not.toBeNull();
    const labelId = open?.[1] ?? '';
    expect(html).toContain(`<div id="${labelId}" class="set-nav-group-label">Remote Access</div>`);
    // The group's element, to its own end: its label and exactly two buttons.
    const start = open?.index ?? -1;
    const groupHtml = html.slice(start, html.indexOf('</button></div>', start) + '</button></div>'.length);
    expect(buttonLabels(groupHtml)).toEqual(['Machines', 'Shared Projects']);
    // Every other row is outside it, each once, in the list's order.
    const outside = html.slice(0, start) + html.slice(start + groupHtml.length);
    expect(buttonLabels(outside)).toEqual(SECTIONS.filter((s) => s.group === undefined).map((s) => s.label));
    // The active row is marked as it was, inside the group too, and only it.
    expect(groupHtml).toMatch(/<button type="button" class="set-nav-item active" aria-current="page">[\s\S]*?Machines<\/button>/);
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
  });
});

// Phase 378.2 (D2): the rail fits the window at its minimum, every row whole.
describe('the Settings rail’s room', () => {
  /** A rule's declarations in settings.css, by its exact selector, comments out. */
  const css = readFileSync(join(HERE, '..', 'settings.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const rule = (selector: string): Record<string, string> => {
    const found = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => (m[1] ?? '').trim() === selector);
    expect(found, selector).toHaveLength(1);
    return Object.fromEntries(
      (found[0]?.[2] ?? '')
        .split(';')
        .map((d) => d.split(':').map((x) => x.trim()))
        .filter((d) => d.length === 2 && d[0] !== '')
        .map(([k, v]) => [k, v])
    );
  };
  const tokens = readFileSync(join(HERE, '..', '..', 'styles', 'tokens.css'), 'utf8');
  /** A length in px: `12px`, or a token the tokens file sets in px. */
  const px = (value: string | undefined): number => {
    const v = (value ?? '').trim();
    const token = /^var\((--[a-z0-9-]+)\)$/.exec(v);
    const raw = token === null ? v : (new RegExp(`${token[1] ?? ''}:\\s*([0-9.]+px)`).exec(tokens)?.[1] ?? '');
    const n = /^([0-9.]+)px$/.exec(raw);
    if (n === null) throw new Error(`not a px length: ${v}`);
    return Number(n[1]);
  };

  it('R7: the rail measures 448px against the 452px a 640x480 window holds, scrolls rather than squeezes, and sets the group 6px off', () => {
    const nav = rule('.set-nav');
    const group = rule('.set-nav-group');
    const label = rule('.set-nav-group-label');
    const item = rule('.set-nav-item');
    expect(rule('.set-nav > *')['flex-shrink']).toBe('0');
    expect(nav['overflow-y']).toBe('auto');
    // One padding all round, as D2 sets it.
    const pad = px(nav['padding']);
    const gap = px(nav['gap']);
    const row = px(item['height']);
    const groupMargin = px((group['margin'] ?? '').split(/\s+/)[0]);
    expect((group['margin'] ?? '').split(/\s+/)[1]).toBe('0');
    const runs = railRuns(SECTIONS);
    const children = runs.reduce((n, run) => n + (run.group === null ? run.sections.length : 1), 0);
    const groupHeight = (run: (typeof runs)[number]): number =>
      px(label['height']) + run.sections.length * (row + px(group['gap'])) + 2 * groupMargin;
    const height =
      2 * pad +
      runs.reduce((h, run) => h + (run.group === null ? run.sections.length * row : groupHeight(run)), 0) +
      (children - 1) * gap;
    expect(height).toBe(448);
    // The window's inner height at its 640x480 minimum: 480 less the 28px title bar.
    expect(height).toBeLessThanOrEqual(480 - 28);
    // The label sits gap + margin under Phone, and Diagnostics as far under the group.
    expect(gap + groupMargin).toBe(6);
    expect(px(label['line-height'])).toBe(px(label['height']));
    expect(label['text-transform']).toBe('uppercase');
  });
});

// Phase 316.1. Tortie → Pair a Phone… is the first door that opens a section
// directly, and it does it with a location hash. The hash may only choose a
// section already on the rail.
describe('the Settings rail, opened at a section', () => {
  it('opens Phone at #phone', () => {
    expect(sectionFromHash('#phone')).toBe('phone');
  });

  it('S4: opens Shared Projects at its own id and nothing like it', () => {
    expect(sectionFromHash('#shared-projects')).toBe('shared-projects');
    expect(sectionFromHash('#Shared-Projects')).toBeNull();
    expect(sectionFromHash('#shared')).toBeNull();
  });

  it('R6: every id lands from its hash, the grouped two among them, and the group’s name lands nowhere', () => {
    for (const id of ids) expect(sectionFromHash(`#${id}`)).toBe(id);
    expect(sectionFromHash('#machines')).toBe('machines');
    expect(sectionFromHash('#shared-projects')).toBe('shared-projects');
    expect(sectionFromHash('#remote-access')).toBeNull();
    expect(sectionFromHash('#Remote-Access')).toBeNull();
    expect(sectionFromHash('remote-access')).toBeNull();
  });

  it('reads every rail id and nothing else', () => {
    for (const id of ids) expect(sectionFromHash(`#${id}`)).toBe(id);
    expect(sectionFromHash('#usage')).toBeNull();
    expect(sectionFromHash('#')).toBeNull();
    expect(sectionFromHash('')).toBeNull();
    expect(sectionFromHash('#Phone')).toBeNull();
    expect(sectionFromHash('#phone?x=1')).toBeNull();
  });
});
