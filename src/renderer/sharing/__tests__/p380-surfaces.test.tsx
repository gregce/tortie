/**
 * Phase 380's surfaces (build/p380/SPEC.md §3.3 and §3.4, rows R1 to R4): a
 * Sessions share made from that phase on reaches every launchable agent's
 * sessions of its folder, so the window draws each shared session as its own
 * agent and stops saying Claude Code where it is no longer true. Every title
 * begins with its row id.
 *
 * WHAT THESE HOLD, each red if its clause is taken out:
 *
 * - R1, THE PANE FOR EVERY AGENT (D15): every shared session, of any agent or a
 *   shell, goes to the shared pane through the one switch; no file of the
 *   shared pane names a session's agent; the dock row, the strip's tab and the
 *   split header draw the session's own mark (`AgentIcon agent={session.agent}`),
 *   so Gemini draws Gemini's and a shell or an unknown id the shell's; and the
 *   message line is drawn only from the owner's reply offer, never from an agent.
 * - R2, SETTINGS (D16, D17): no line at the top of the page; Claude Code's mark,
 *   with `Claude Code sessions only` as its hover and name, after the label of
 *   a Mac or link row main did not call every agent's (a pre-380 share, an
 *   Orchestrator one, a status from an older main), and nothing more on an
 *   every-agent row; the empty face's Sessions line says agent sessions.
 * - R3, THE SHEETS (D18): the share sheet's mark only before an Orchestrator
 *   draft's line; the join sheet's Claude Code line only for an Orchestrator
 *   link; the joining sheet's third row `Sessions`, with no mark.
 * - R4, EVERY WORD ONCE (D19): each moved word declared once, in
 *   sharing-copy.ts, spelled by no other renderer file, and none says phone or
 *   uses tmux's vocabulary.
 *
 * The vitest environment is node: the views are static markup from
 * react-dom/server; where a rule lives in how a component is wired, its file
 * is read as text, as Phase 378's surfaces test does.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import {
  POCKET_NO_REPLY,
  type SharedArrival,
  type SharedJoinedMac,
  type SharedOpenInvite,
  type SharedOwnerStatus,
  type SharedShareDraft
} from '@shared/ipc';
import { LAUNCHABLE_AGENT_IDS } from '../../../main/agents/registry';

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
const read = (path: string): string => readFileSync(resolve(ROOT, path), 'utf8');

const copy = await import('../sharing-copy');
const share = await import('../ShareSheet');
const join_ = await import('../JoinSheet');
const joining = await import('../JoiningSheet');
const settings = await import('../../settings/SharedProjectsSection');
const { isSharedSession } = await import('../pane-for');
const { sayLineShown } = await import('../key-map');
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

/** Claude Code's mark as AgentIcon draws it: the svg the icon table holds for `claude`. */
const CLAUDE_SVG = agentSvgFor('claude').svg;
const marks = (html: string): number => html.split(CLAUDE_SVG).length - 1;

// ---------------------------------------------------------------------------
// Fixtures: every path and name invented
// ---------------------------------------------------------------------------

const FOLDER = '/Users/someone/p1';
const END = new Date(2026, 11, 3, 16, 2, 0).getTime();
const JOINED = new Date(2026, 11, 2, 16, 2, 0).getTime();
const NOW = new Date(2026, 11, 2, 18, 0, 0).getTime();
const ON: SharedOwnerStatus = { doorOn: true, reachable: 'mac.tail00000.ts.net', macs: [], invites: [] };

const CLAUDE_MAC: SharedJoinedMac = { device: 'dev-c', label: 'older', folder: FOLDER, name: 'p1', level: 'read', joinedAt: JOINED };
const EVERY_MAC: SharedJoinedMac = { ...CLAUDE_MAC, device: 'dev-e', label: 'newer', everyAgent: true };
const ORCH_MAC: SharedJoinedMac = { ...CLAUDE_MAC, device: 'dev-o', label: 'builder', flavor: 'orchestrator', keysSent: null };
const CLAUDE_LINK: SharedOpenInvite = { id: 'i-c', folder: FOLDER, name: 'p1', end: END };
const EVERY_LINK: SharedOpenInvite = { ...CLAUDE_LINK, id: 'i-e', everyAgent: true };

// MOVED BY PHASE 380.1 (build/p3801/SPEC.md D3, D14): main's Sessions draft
// now reaches shells too, and its line says so; it is still drawn with no mark.
const SESSIONS_LINE =
  'Lets the first Mac that opens your link before Thu 16:02 read agent and shell sessions of p1 (/Users/someone/p1).';
const ORCH_LINE =
  'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1) and use its shared folder.';
const DRAFT: SharedShareDraft = {
  draft: 'd-1',
  line: SESSIONS_LINE,
  details: ['Publishes this Mac at mac.tail00000.ts.net:10000'],
  hash: 'h-1',
  name: 'p1',
  folder: FOLDER,
  refusal: null
};
const ORCH_DRAFT: SharedShareDraft = { ...DRAFT, draft: 'd-2', line: ORCH_LINE, hash: 'h-2', flavor: 'orchestrator', folderLine: null };

const ARRIVAL: SharedArrival = { handle: 'h1', project: 'p1', from: 'mac', ends: 1_800_000_000_000, refusal: null };
const ORCH_ARRIVAL: SharedArrival = { ...ARRIVAL, flavor: 'orchestrator', into: '~/p1' };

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

function shareView(draft: SharedShareDraft, mode: 'sessions' | 'orchestrator' = 'sessions'): string {
  return renderToStaticMarkup(
    <share.ShareSheetView
      name="p1"
      status={ON}
      draft={draft}
      made={null}
      error={null}
      busy={false}
      copied={false}
      mode={mode}
      onClose={noop}
      onMakeLink={noop}
      onCopy={noop}
      onCancelInvite={noop}
    />
  );
}

const joinView = (arrival: SharedArrival | null): string =>
  renderToStaticMarkup(<join_.JoinSheetView arrival={arrival} onJoin={noop} onCancel={noop} onPasteText={noop} />);

// ---------------------------------------------------------------------------
// R1: the pane for every agent (D15)
// ---------------------------------------------------------------------------

describe('R1: a shared session of any agent is drawn as that agent, in the shared pane', () => {
  const machine = { id: 'share:0123456789abcdef', label: 'mac', shared: { level: 'read' as const } };

  it('R1: every launchable agent, a shell and an unknown id go to the shared pane by the one switch', () => {
    expect(LAUNCHABLE_AGENT_IDS.length).toBeGreaterThanOrEqual(13);
    for (const agent of [...LAUNCHABLE_AGENT_IDS, 'shell', 'not-an-agent']) {
      const session = { id: `share:0123456789abcdef:${agent}`, machine, agent };
      expect(isSharedSession(session as never), agent).toBe(true);
    }
    expect(isSharedSession({ id: 's-local', machine: undefined } as never)).toBe(false);
  });

  it('R1: no file of the shared pane names a session’s agent', () => {
    for (const file of ['pane-for.tsx', 'SharedPane.tsx', 'grid-stream.ts', 'key-map.ts', 'offer-follow.ts', 'SharedStrip.tsx']) {
      const text = read(`src/renderer/sharing/${file}`);
      expect(text, file).not.toMatch(/\.agent\b/);
      expect(text, file).not.toMatch(/agent\s*===|===\s*['"]claude['"]/);
    }
  });

  it('R1: the dock row, the strip’s tab and the split header draw the session’s own mark, Gemini’s for Gemini and the shell’s for a shell', () => {
    for (const [file, cls] of [
      ['src/renderer/app/SessionDock.tsx', 'srow-agent'],
      ['src/renderer/app/SessionStrip.tsx', 'stab-agent'],
      ['src/renderer/app/TerminalRegion.tsx', 'identity-agent']
    ] as const) {
      expect(read(file), file).toContain(`<AgentIcon agent={session.agent} size={16} className="${cls}" />`);
    }
    expect(agentSvgFor('gemini').svg).not.toBe(CLAUDE_SVG);
    expect(agentSvgFor('codex').svg).not.toBe(CLAUDE_SVG);
    expect(agentSvgFor('shell').svg).toBe(agentSvgFor('not-an-agent').svg);
    expect(agentSvgFor('shell').svg).not.toBe(CLAUDE_SVG);
  });

  it('R1: the message line is the owner’s reply offer’s alone: none without one, at any level', () => {
    expect(sayLineShown('read-write', POCKET_NO_REPLY)).toBe(false);
    expect(sayLineShown('read-write', null)).toBe(false);
    expect(sayLineShown('read', { ...POCKET_NO_REPLY, canSay: true })).toBe(false);
    expect(sayLineShown('read-write', { ...POCKET_NO_REPLY, canSay: true })).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// R2: Settings, Shared Projects (D16, D17)
// ---------------------------------------------------------------------------

describe('R2: Settings, Shared Projects says each share’s reach on its own row', () => {
  it('R2: no line at the top of the page, with or without a share', () => {
    for (const status of [null, ON, { ...ON, macs: [CLAUDE_MAC], invites: [CLAUDE_LINK] }]) {
      const html = page(status);
      expect(html).not.toContain('sharing-glyph-line');
      expect(html).not.toContain('set-shared-glyph');
      expect(wordsOf(html).slice(0, 2)).toEqual(['Shared', 'Projects']);
      expect(wordsOf(html)).not.toContain('only');
    }
    expect(marks(page(ON))).toBe(0);
  });

  it('R2: a Mac and a link that reach Claude Code alone carry its mark, its words on hover and as its name', () => {
    const html = page({ ...ON, macs: [CLAUDE_MAC], invites: [CLAUDE_LINK] });
    const mark = `<span class="set-shared-claude" role="img" title="${copy.CLAUDE_ONLY}" aria-label="${copy.CLAUDE_ONLY}">`;
    for (const attr of ['data-shared-device="dev-c"', 'data-shared-invite="i-c"']) {
      const row = rowOf(html, attr);
      expect(row, attr).toContain(`<span class="set-row-label">${attr.includes('device') ? 'older' : copy.linkOpenUntil(END)}${mark}`);
      expect(marks(row), attr).toBe(1);
    }
    // The words stay off the resting face: the hover is an attribute.
    expect(wordsOf(html).join(' ')).not.toContain(copy.CLAUDE_ONLY);
  });

  it('R2: an every-agent Mac and link draw nothing more; an Orchestrator Mac keeps the mark', () => {
    const html = page({ ...ON, macs: [EVERY_MAC, ORCH_MAC], invites: [EVERY_LINK] });
    expect(marks(rowOf(html, 'data-shared-device="dev-e"'))).toBe(0);
    expect(marks(rowOf(html, 'data-shared-invite="i-e"'))).toBe(0);
    expect(rowOf(html, 'data-shared-device="dev-e"')).toContain('<span class="set-row-label">newer</span>');
    expect(marks(rowOf(html, 'data-shared-device="dev-o"'))).toBe(1);
  });

  it('R2: the reach is main’s fact alone, and absent reads narrower, never wider', () => {
    expect(settings.reachesClaudeAlone({})).toBe(true);
    expect(settings.reachesClaudeAlone({ everyAgent: undefined })).toBe(true);
    expect(settings.reachesClaudeAlone({ everyAgent: true })).toBe(false);
    // A value main never sends is read as Claude Code alone.
    expect(settings.reachesClaudeAlone({ everyAgent: 'yes' as unknown as true })).toBe(true);
  });

  it('R2: the page reads the same words for either kind of share: the mark adds none', () => {
    const older = wordsOf(page({ ...ON, macs: [CLAUDE_MAC], invites: [CLAUDE_LINK] }));
    const newer = wordsOf(page({ ...ON, macs: [{ ...EVERY_MAC, label: 'older' }], invites: [EVERY_LINK] }));
    expect(newer).toEqual(older);
    expect(older).toHaveLength(25);
  });

  // MOVED BY PHASE 380.1 (build/p3801/SPEC.md D13): the line says agent and
  // shell sessions, two words more, so the page with nothing on it reads 61.
  it('R2: the empty face’s Sessions line says agent sessions, and the Orchestrator line does not move', () => {
    expect(copy.FLAVOR_LINE.sessions).toBe('They see your agent and shell sessions, and type into them if you allow.');
    expect(copy.FLAVOR_LINE.orchestrator).toBe('Their Mac clones the project and runs its own orchestrator beside yours.');
    const html = page(ON);
    expect(html).toContain('data-shared-empty="true"');
    expect(html).toContain(`<span class="set-row-caption">${copy.FLAVOR_LINE.sessions}</span>`);
    expect(wordsOf(html)).toHaveLength(61);
  });
});

// ---------------------------------------------------------------------------
// R3: the sheets (D18)
// ---------------------------------------------------------------------------

describe('R3: the sheets draw the mark only before a line that names Claude Code', () => {
  it('R3: the share sheet draws a Sessions draft’s line with no mark, and an Orchestrator draft’s after it', () => {
    const sessions = shareView(DRAFT);
    expect(sessions).toContain(`<p class="sharing-glyph-line"><span>${SESSIONS_LINE}</span></p>`);
    expect(marks(sessions)).toBe(0);
    const orchestrator = shareView(ORCH_DRAFT, 'orchestrator');
    expect(orchestrator).toMatch(/<p class="sharing-glyph-line"><span class="gmux-icon sharing-glyph"[^>]*>/);
    expect(orchestrator).toContain(`</span><span>${ORCH_LINE}</span></p>`);
    expect(marks(orchestrator)).toBe(1);
  });

  it('R3: the join sheet draws its Claude Code line for an Orchestrator link alone', () => {
    for (const arrival of [ARRIVAL, null, { ...ARRIVAL, refusal: 'This link no longer works.' }]) {
      const html = joinView(arrival);
      expect(html, String(arrival?.refusal)).not.toContain(copy.CLAUDE_ONLY);
      expect(html).not.toContain('sharing-glyph-line');
      expect(marks(html)).toBe(0);
    }
    const orchestrator = joinView(ORCH_ARRIVAL);
    expect(orchestrator).toContain(`<span>${copy.CLAUDE_ONLY}</span></p>`);
    expect(marks(orchestrator)).toBe(1);
    expect(wordsOf(joinView(ARRIVAL))).toHaveLength(17);
  });

  it('R3: the joining sheet’s third row is `Sessions`, with no mark, at every step', () => {
    expect(copy.STEP_SESSIONS).toBe('Sessions');
    for (const step of ['finding', 'join', 'sessions', 'done'] as const) {
      const html = renderToStaticMarkup(
        <joining.JoiningSheetView
          attempt={{ handle: 'h1', project: 'p1', from: 'mac', progress: { handle: 'h1', step, since: 0, refusal: null } }}
          now={12_000}
          onStop={noop}
          onHide={noop}
          onDone={noop}
        />
      );
      expect(html, step).toMatch(/data-sharing-step="sessions"[\s\S]*?<span class="phone-step-title">Sessions<\/span>/);
      expect(marks(html), step).toBe(0);
      expect(html, step).not.toContain('Claude Code');
    }
  });
});

// ---------------------------------------------------------------------------
// R4: every word once (D19)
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

describe('R4: each moved word is declared once', () => {
  const files = rendererSources();
  const copyFile = resolve(ROOT, 'src/renderer/sharing/sharing-copy.ts');

  it('R4: the moved words are declared in sharing-copy.ts and quoted by no other renderer file', () => {
    expect(files.length).toBeGreaterThan(100);
    const text = readFileSync(copyFile, 'utf8');
    expect(text.split("export const CLAUDE_ONLY = 'Claude Code sessions only';")).toHaveLength(2);
    expect(text.split("export const STEP_SESSIONS = 'Sessions';")).toHaveLength(2);
    // MOVED BY PHASE 380.1 (D13, D15): the Sessions line names shells.
    expect(text.split("sessions: 'They see your agent and shell sessions, and type into them if you allow.',")).toHaveLength(2);
    for (const spelling of ["'Claude Code sessions only'", "'They see your agent and shell sessions", "'Claude Code sessions'"]) {
      const holders = files.filter((f) => readFileSync(f, 'utf8').includes(spelling)).map((f) => f.slice(ROOT.length + 1));
      expect(holders, spelling).toEqual(spelling === "'Claude Code sessions'" ? [] : ['src/renderer/sharing/sharing-copy.ts']);
    }
  });

  it('R4: no component spells Claude Code’s sessions in what it draws', () => {
    for (const file of files.filter((f) => f !== copyFile)) {
      // Comments may tell the history; drawn text may not.
      const code = readFileSync(file, 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/(^|[^:])\/\/.*$/gm, '$1');
      expect(code, file).not.toContain('Claude Code sessions');
      expect(code, file).not.toContain('agent sessions');
    }
  });

  it('R4: the moved words say no phone and use none of tmux’s vocabulary', () => {
    for (const word of [copy.CLAUDE_ONLY, copy.STEP_SESSIONS, copy.FLAVOR_LINE.sessions]) {
      expect(word).not.toMatch(/\b(phone|iPhone|pane|window|prefix|tmux)\b/i);
    }
  });
});
