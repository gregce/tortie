/**
 * Phase 380.1's surfaces (build/p3801/SPEC.md §3.4, rows R1 to R3): a Sessions
 * share made from that phase on also reaches the folder's shell sessions on
 * this Mac, so the Settings row it is true of says so with the shell mark, and
 * the empty face's Sessions line names shells. Every title begins with its row
 * id.
 *
 * WHAT THESE HOLD, each red if its clause is taken out:
 *
 * - R1, ONE MARK PER ROW (D12, D13): a joined Mac's row and an open link's row
 *   main calls every agent's AND shells' draw the shell mark after the label,
 *   `Shell sessions too` its hover and accessible name and no word on the
 *   resting face; a row reaching Claude Code alone keeps Claude Code's mark; an
 *   every-agent row without shells (a share made under Phase 380) draws
 *   nothing; no row ever carries both; and the reach is main's fact alone,
 *   `shells` believed only beside `everyAgent`, so absent or contradictory reads
 *   narrower, never wider.
 * - R2, WHAT DOES NOT MOVE (D14): the share sheet draws main's new Sessions line
 *   with no mark; the join sheet and the joining sheet read Phase 380's words
 *   exactly, spelled here, because before Join this Mac cannot know what the
 *   owner's build reaches; the empty face reads 59 words and its page 61.
 * - R3, EVERY WORD ONCE (D15): `SHELLS_TOO` and the new Sessions line declared
 *   once, in sharing-copy.ts, and spelled by no other renderer file; neither
 *   says phone nor uses tmux's vocabulary.
 *
 * The vitest environment is node: the views are static markup from
 * react-dom/server, as Phase 380's surfaces test reads them.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import type { SharedArrival, SharedJoinedMac, SharedOpenInvite, SharedOwnerStatus, SharedShareDraft } from '@shared/ipc';

// The Settings store behind the env picker and the app store read window,
// localStorage and document while zustand builds its first state.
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

const copy = await import('../sharing-copy');
const share = await import('../ShareSheet');
const join_ = await import('../JoinSheet');
const joining = await import('../JoiningSheet');
const settings = await import('../../settings/SharedProjectsSection');
const { agentSvgFor } = await import('../../icons/AgentIcon');

const noop = (): void => undefined;

/** The words a person reads in drawn markup, as Phase 378's surfaces test counts them. */
function wordsOf(html: string): string[] {
  const text = html
    .replace(/<details\b[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>[\s\S]*?<\/details>/g, ' $1 ')
    .replace(/<(\w+)\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"');
  return text.split(/\s+/).filter((w) => w.length > 0);
}

/** Each mark as AgentIcon draws it: the svg the icon table holds for the id. */
const CLAUDE_SVG = agentSvgFor('claude').svg;
const SHELL_SVG = agentSvgFor('shell').svg;
const count = (html: string, needle: string): number => html.split(needle).length - 1;

// ---------------------------------------------------------------------------
// Fixtures: every path and name invented
// ---------------------------------------------------------------------------

const FOLDER = '/Users/someone/p1';
const END = new Date(2026, 11, 3, 16, 2, 0).getTime();
const JOINED = new Date(2026, 11, 2, 16, 2, 0).getTime();
const NOW = new Date(2026, 11, 2, 18, 0, 0).getTime();
const ON: SharedOwnerStatus = { doorOn: true, reachable: 'mac.tail00000.ts.net', macs: [], invites: [] };

const CLAUDE_MAC: SharedJoinedMac = { device: 'dev-c', label: 'older', folder: FOLDER, name: 'p1', level: 'read', joinedAt: JOINED };
const EVERY_MAC: SharedJoinedMac = { ...CLAUDE_MAC, device: 'dev-e', label: 'agents', everyAgent: true };
const SHELL_MAC: SharedJoinedMac = { ...CLAUDE_MAC, device: 'dev-s', label: 'newer', everyAgent: true, shells: true };
const ORCH_MAC: SharedJoinedMac = { ...CLAUDE_MAC, device: 'dev-o', label: 'builder', flavor: 'orchestrator', keysSent: null };
const CLAUDE_LINK: SharedOpenInvite = { id: 'i-c', folder: FOLDER, name: 'p1', end: END };
const EVERY_LINK: SharedOpenInvite = { ...CLAUDE_LINK, id: 'i-e', everyAgent: true };
const SHELL_LINK: SharedOpenInvite = { ...CLAUDE_LINK, id: 'i-s', everyAgent: true, shells: true };

/** Main's Sessions line for a draft made since Phase 380.1 (D3), as main composes it. */
const SESSIONS_LINE =
  'Lets the first Mac that opens your link before Thu 16:02 read agent and shell sessions of p1 (/Users/someone/p1).';
const DRAFT: SharedShareDraft = {
  draft: 'd-1',
  line: SESSIONS_LINE,
  details: ['Publishes this Mac at mac.tail00000.ts.net:10000'],
  hash: 'h-1',
  name: 'p1',
  folder: FOLDER,
  refusal: null
};

const ARRIVAL: SharedArrival = { handle: 'h1', project: 'p1', from: 'mac', ends: 1_800_000_000_000, refusal: null };

function page(status: SharedOwnerStatus | null): string {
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

/** The markup of one row of the page, by its data attribute, read by matching `<div>`s. */
function rowOf(html: string, attr: string): string {
  const start = html.indexOf(`<div class="set-row`, html.indexOf(attr) - 40);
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

// ---------------------------------------------------------------------------
// R1: one mark per row (D12, D13)
// ---------------------------------------------------------------------------

describe('R1: Settings, Shared Projects marks the rows that reach shells', () => {
  const shellMark = `<span class="set-shared-shell" role="img" title="${copy.SHELLS_TOO}" aria-label="${copy.SHELLS_TOO}">`;

  it('R1: the shell glyph is not Claude Code’s, so the two marks can be told apart', () => {
    expect(SHELL_SVG).not.toBe(CLAUDE_SVG);
    expect(copy.SHELLS_TOO).toBe('Shell sessions too');
  });

  it('R1: a Mac and a link that reach shells carry the shell mark after the label, its words on hover and as its name', () => {
    const html = page({ ...ON, macs: [SHELL_MAC], invites: [SHELL_LINK] });
    for (const attr of ['data-shared-device="dev-s"', 'data-shared-invite="i-s"']) {
      const row = rowOf(html, attr);
      const label = attr.includes('device') ? 'newer' : copy.linkOpenUntil(END);
      expect(row, attr).toContain(`<span class="set-row-label">${label}${shellMark}`);
      expect(count(row, SHELL_SVG), attr).toBe(1);
      expect(count(row, CLAUDE_SVG), attr).toBe(0);
      expect(row, attr).not.toContain('set-shared-claude');
    }
    // The words stay off the resting face: the hover is an attribute.
    expect(wordsOf(html).join(' ')).not.toContain(copy.SHELLS_TOO);
  });

  it('R1: a Claude Code row keeps its mark, an every-agent row without shells draws nothing, an Orchestrator Mac keeps Claude Code’s', () => {
    const html = page({ ...ON, macs: [CLAUDE_MAC, EVERY_MAC, ORCH_MAC], invites: [CLAUDE_LINK, EVERY_LINK] });
    for (const attr of ['data-shared-device="dev-c"', 'data-shared-invite="i-c"', 'data-shared-device="dev-o"']) {
      const row = rowOf(html, attr);
      expect(count(row, CLAUDE_SVG), attr).toBe(1);
      expect(count(row, SHELL_SVG), attr).toBe(0);
      expect(row, attr).not.toContain('set-shared-shell');
    }
    for (const attr of ['data-shared-device="dev-e"', 'data-shared-invite="i-e"']) {
      const row = rowOf(html, attr);
      expect(count(row, CLAUDE_SVG), attr).toBe(0);
      expect(count(row, SHELL_SVG), attr).toBe(0);
      expect(row, attr).not.toContain('role="img"');
    }
  });

  it('R1: no row ever carries both marks, whatever main sent', () => {
    const odd: SharedJoinedMac[] = [
      { ...CLAUDE_MAC, device: 'x-1', shells: true },
      { ...CLAUDE_MAC, device: 'x-2', everyAgent: true, shells: true },
      { ...CLAUDE_MAC, device: 'x-3', everyAgent: true, shells: 'yes' as unknown as true },
      { ...ORCH_MAC, device: 'x-4', shells: true }
    ];
    const html = page({ ...ON, macs: odd });
    for (const mac of odd) {
      const row = rowOf(html, `data-shared-device="${mac.device}"`);
      expect(count(row, 'role="img"'), mac.device).toBeLessThanOrEqual(1);
      expect(count(row, CLAUDE_SVG) + count(row, SHELL_SVG), mac.device).toBeLessThanOrEqual(1);
    }
  });

  it('R1: the reach is main’s fact alone; shells is believed only beside everyAgent, so absent or odd reads narrower', () => {
    expect(settings.reachMarkOf({})).toBe('claude');
    expect(settings.reachMarkOf({ everyAgent: true })).toBeNull();
    expect(settings.reachMarkOf({ everyAgent: true, shells: true })).toBe('shell');
    // A `shells` main sent on a row it did not call every agent's: Claude Code's alone.
    expect(settings.reachMarkOf({ shells: true })).toBe('claude');
    // A value main never sends is not believed.
    expect(settings.reachMarkOf({ everyAgent: true, shells: 'yes' as unknown as true })).toBeNull();
    expect(settings.reachesShells({ shells: true })).toBe(false);
    expect(settings.reachesShells({ everyAgent: true })).toBe(false);
    expect(settings.reachesShells({ everyAgent: true, shells: true })).toBe(true);
  });

  it('R1: the shell mark sits where Claude Code’s does, by the same tokens-only rule', () => {
    const css = readFileSync(resolve(ROOT, 'src/renderer/sharing/sharing.css'), 'utf8');
    const at = css.indexOf('.set-shared-claude,\n.set-shared-shell {');
    expect(at, 'the two marks share one rule').toBeGreaterThan(-1);
    const rule = css.slice(at, css.indexOf('}', at));
    const decls = [...rule.matchAll(/([a-z-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], (m[2] ?? '').trim()]);
    expect(decls.map(([p]) => p)).toEqual(['display', 'vertical-align', 'margin-left', 'color']);
    for (const [prop, value] of decls) {
      expect(value, `${prop}: ${value}`).toMatch(/^(?:inline-flex|middle|var\(--[a-z0-9-]+\))$/);
    }
    expect(css.split('.set-shared-shell')).toHaveLength(2);
  });

  it('R1: the page reads the same words for every kind of share: a mark adds none', () => {
    const claude = wordsOf(page({ ...ON, macs: [{ ...CLAUDE_MAC, label: 'm' }], invites: [CLAUDE_LINK] }));
    const shells = wordsOf(page({ ...ON, macs: [{ ...SHELL_MAC, label: 'm' }], invites: [SHELL_LINK] }));
    expect(shells).toEqual(claude);
    expect(shells).toHaveLength(25);
  });
});

// ---------------------------------------------------------------------------
// R2: what does not move (D14)
// ---------------------------------------------------------------------------

describe('R2: the sheets keep their words, and the empty face names shells', () => {
  it('R2: the share sheet draws main’s Sessions line, which names shells, with no mark', () => {
    const html = renderToStaticMarkup(
      <share.ShareSheetView
        name="p1"
        status={ON}
        draft={DRAFT}
        made={null}
        error={null}
        busy={false}
        copied={false}
        mode="sessions"
        onClose={noop}
        onMakeLink={noop}
        onCopy={noop}
        onCancelInvite={noop}
      />
    );
    expect(html).toContain(`<p class="sharing-glyph-line"><span>${SESSIONS_LINE}</span></p>`);
    expect(count(html, CLAUDE_SVG)).toBe(0);
    expect(count(html, SHELL_SVG)).toBe(0);
    expect(html).not.toContain(copy.SHELLS_TOO);
  });

  it('R2: the join sheet reads Phase 380’s seventeen words, spelled here', () => {
    const html = renderToStaticMarkup(<join_.JoinSheetView arrival={ARRIVAL} onJoin={noop} onCancel={noop} onPasteText={noop} />);
    expect(wordsOf(html)).toEqual(JOIN_WORDS_380);
    expect(html).not.toMatch(/shell/i);
  });

  it('R2: the joining sheet reads Phase 380’s nineteen words, spelled here', () => {
    const html = renderToStaticMarkup(
      <joining.JoiningSheetView
        attempt={{ handle: 'h1', project: 'p1', from: 'mac', progress: { handle: 'h1', step: 'finding', since: 0, refusal: null } }}
        now={12_000}
        onStop={noop}
        onHide={noop}
        onDone={noop}
      />
    );
    expect(wordsOf(html)).toEqual(JOINING_WORDS_380);
    expect(html).not.toMatch(/shell/i);
  });

  it('R2: the empty face’s Sessions line names shells: 59 words, the page 61', () => {
    const html = page(ON);
    expect(html).toContain(`<span class="set-row-caption">They see your agent and shell sessions, and type into them if you allow.</span>`);
    const start = html.indexOf('<div data-shared-empty="true">');
    expect(start).toBeGreaterThan(-1);
    expect(wordsOf(html)).toHaveLength(61);
    expect(wordsOf(html.slice(start))).toHaveLength(59);
  });
});

/** The join sheet as Phase 380 drew it for a Sessions link (`p380-surfaces` R3 counts 17). */
const JOIN_WORDS_380 = [
  'Join', 'a', 'Shared', 'Project',
  'Invite', 'link',
  'Project', 'p1',
  'From', 'mac',
  'You', 'get', 'Sessions,', 'to', 'read',
  'Cancel', 'Join'
];
/** The joining sheet as Phase 380 drew it while it finds the Mac (`p378-surfaces` S3 counts 19). */
const JOINING_WORDS_380 = [
  'Joining', 'p1',
  'Finding', 'mac', '0:12',
  'The', 'first', 'time', 'can', 'take', 'a', 'few', 'minutes.',
  'Join', 'next',
  'Sessions', 'next',
  'Stop', 'Hide'
];

// ---------------------------------------------------------------------------
// R3: every word once (D15)
// ---------------------------------------------------------------------------

/** Every non-test source file under src/renderer. */
function rendererSources(): string[] {
  const out: string[] = [];
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== '__tests__') walk(path);
      } else if (/\.(ts|tsx)$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)) {
        out.push(path);
      }
    }
  };
  walk(resolve(ROOT, 'src/renderer'));
  return out;
}

describe('R3: each new word is declared once', () => {
  const files = rendererSources();
  const copyFile = resolve(ROOT, 'src/renderer/sharing/sharing-copy.ts');

  it('R3: SHELLS_TOO and the Sessions line are declared in sharing-copy.ts and quoted by no other renderer file', () => {
    expect(files.length).toBeGreaterThan(100);
    const text = readFileSync(copyFile, 'utf8');
    expect(text.split("export const SHELLS_TOO = 'Shell sessions too';")).toHaveLength(2);
    expect(text.split("sessions: 'They see your agent and shell sessions, and type into them if you allow.',")).toHaveLength(2);
    for (const spelling of ["'Shell sessions too'", "'They see your agent and shell sessions"]) {
      const holders = files.filter((f) => readFileSync(f, 'utf8').includes(spelling)).map((f) => f.slice(ROOT.length + 1));
      expect(holders, spelling).toEqual(['src/renderer/sharing/sharing-copy.ts']);
    }
  });

  it('R3: no component spells the new words in what it draws', () => {
    for (const file of files.filter((f) => f !== copyFile)) {
      // Comments may tell the history; drawn text may not.
      const code = readFileSync(file, 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/(^|[^:])\/\/.*$/gm, '$1');
      expect(code, file).not.toContain('Shell sessions too');
      expect(code, file).not.toContain('agent and shell');
    }
  });

  it('R3: the new words say no phone and use none of tmux’s vocabulary', () => {
    for (const word of [copy.SHELLS_TOO, copy.FLAVOR_LINE.sessions]) {
      expect(word).not.toMatch(/\b(phone|iPhone|pane|window|prefix|tmux)\b/i);
    }
  });
});
