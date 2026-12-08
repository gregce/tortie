/**
 * Phase 382 (build/p382/SPEC.md D31, §8.1): Settings, Shared Projects marks the
 * rows whose share includes the project's files and history, and no other row.
 *
 *   FM1  a joined Mac and an open link main sends `files: true` for carry ONE
 *        `span.set-shared-files` after the reach mark, its words its hover and
 *        its accessible name, never words on the resting face
 *   FM2  a row main sent no `files` for, one with `files` not exactly `true`, and
 *        an Orchestrator row draw no files mark, and otherwise exactly what they
 *        drew before this phase
 *   FM3  the mark is drawn by tokens only, by the reach marks' own declarations
 *
 * Every path and name is invented.
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import type { SharedJoinedMac, SharedOpenInvite, SharedOwnerStatus } from '@shared/ipc';

vi.stubGlobal('window', {
  innerWidth: 1440,
  addEventListener() {},
  removeEventListener() {},
  setTimeout,
  clearTimeout,
  gmux: {}
});
vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  documentElement: { style: { setProperty() {} } },
  querySelector: () => null,
  addEventListener() {},
  removeEventListener() {}
});

const ROOT = resolve(__dirname, '../../../..');
const copy = await import('../../sharing/sharing-copy');
const settings = await import('../SharedProjectsSection');

const noop = (): void => undefined;
const FOLDER = '/Users/someone/p1';
const END = new Date(2026, 11, 3, 16, 2, 0).getTime();
const JOINED = new Date(2026, 11, 2, 16, 2, 0).getTime();
const NOW = new Date(2026, 11, 2, 18, 0, 0).getTime();
const ON: SharedOwnerStatus = { doorOn: true, reachable: 'mac.tail00000.ts.net', macs: [], invites: [] };

const SHELL_MAC: SharedJoinedMac = { device: 'dev-s', label: 'newer', folder: FOLDER, name: 'p1', level: 'read', joinedAt: JOINED, everyAgent: true, shells: true };
const FILES_MAC: SharedJoinedMac = { ...SHELL_MAC, device: 'dev-f', label: 'files', files: true };
const ODD_MAC: SharedJoinedMac = { ...SHELL_MAC, device: 'dev-x', label: 'odd', files: 'yes' as unknown as true };
const ORCH_MAC: SharedJoinedMac = { device: 'dev-o', label: 'builder', folder: FOLDER, name: 'p1', level: 'read', joinedAt: JOINED, flavor: 'orchestrator', keysSent: null, files: true };
const SHELL_LINK: SharedOpenInvite = { id: 'i-s', folder: FOLDER, name: 'p1', end: END, everyAgent: true, shells: true };
const FILES_LINK: SharedOpenInvite = { ...SHELL_LINK, id: 'i-f', files: true };

const MARK = `<span class="set-shared-files" role="img" title="${copy.FILES_AND_HISTORY}" aria-label="${copy.FILES_AND_HISTORY}">`;

function page(status: SharedOwnerStatus): string {
  return renderToStaticMarkup(
    <settings.SharedProjectsView
      status={status}
      joins={[]}
      now={NOW}
      busy={false}
      copied={null}
      onLevel={noop}
      onRemove={noop}
      onCopyLink={noop}
      onCancelInvite={noop}
      onInvite={noop}
      onOpenJoin={noop}
      onLeave={noop}
    />
  );
}

function rowOf(html: string, attr: string): string {
  const start = html.indexOf('<div class="set-row', html.indexOf(attr) - 40);
  expect(start, attr).toBeGreaterThan(-1);
  let depth = 0;
  const tag = /<div\b|<\/div>/g;
  tag.lastIndex = start;
  for (let t = tag.exec(html); t !== null; t = tag.exec(html)) {
    depth += t[0] === '</div>' ? -1 : 1;
    if (depth === 0) return html.slice(start, t.index + '</div>'.length);
  }
  throw new Error(`${attr} never closed`);
}

const count = (html: string, needle: string): number => html.split(needle).length - 1;

describe('FM1: a row whose share includes files carries the files mark', () => {
  it('FM1: a Mac and a link with files: one mark each, after the shell mark, its words only on hover', () => {
    const html = page({ ...ON, macs: [FILES_MAC], invites: [FILES_LINK] });
    for (const attr of ['data-shared-device="dev-f"', 'data-shared-invite="i-f"']) {
      const row = rowOf(html, attr);
      expect(count(row, MARK), attr).toBe(1);
      expect(row.indexOf(MARK), attr).toBeGreaterThan(row.indexOf('set-shared-shell'));
    }
    const text = html.replace(/<[^>]+>/g, ' ');
    expect(text).not.toContain(copy.FILES_AND_HISTORY);
  });
});

describe('FM2: no other row moves', () => {
  it('FM2: without files, with files not exactly true, and on an Orchestrator row: no mark, the row as it drew before', () => {
    const before = page({ ...ON, macs: [SHELL_MAC], invites: [SHELL_LINK] });
    expect(before).not.toContain('set-shared-files');
    const html = page({ ...ON, macs: [SHELL_MAC, ODD_MAC, ORCH_MAC], invites: [SHELL_LINK] });
    for (const attr of ['data-shared-device="dev-s"', 'data-shared-device="dev-x"', 'data-shared-device="dev-o"', 'data-shared-invite="i-s"']) {
      expect(rowOf(html, attr), attr).not.toContain('set-shared-files');
    }
    // The shell Mac's row and the link's are what they were without the others beside them.
    expect(rowOf(html, 'data-shared-device="dev-s"')).toBe(rowOf(before, 'data-shared-device="dev-s"'));
    expect(rowOf(html, 'data-shared-invite="i-s"')).toBe(rowOf(before, 'data-shared-invite="i-s"'));
    expect(settings.reachesFiles(FILES_MAC)).toBe(true);
    expect(settings.reachesFiles(ODD_MAC)).toBe(false);
    expect(settings.reachesFiles(ORCH_MAC)).toBe(false);
  });
});

describe('FM3: the mark is drawn by tokens alone', () => {
  it('FM3: one rule for the files mark, the reach marks’ declarations, tokens only', () => {
    const css = readFileSync(resolve(ROOT, 'src/renderer/sharing/sharing.css'), 'utf8');
    const at = css.indexOf('.set-shared-files {');
    expect(at).toBeGreaterThan(-1);
    const rule = css.slice(at, css.indexOf('}', at));
    expect(rule).toContain('margin-left: var(--space-2);');
    expect(rule).toContain('color: var(--text-secondary);');
    expect(rule).not.toMatch(/#[0-9a-f]{3,8}\b|rgb|hsl/i);
  });
});
