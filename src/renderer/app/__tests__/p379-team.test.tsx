/**
 * Phase 379: the team in the list (build/p379/SPEC.md D15 to D17, D28, §10,
 * §9.1 rows TM1 to TM8), and the renderer's three carried and named lines it
 * owns (D18's landing, D19 and D21's sheets, D37's marks). Every title begins
 * with its row or decision id.
 *
 * The vitest environment is node and there is no DOM, so a surface is read as
 * static markup through the VIEW it exports (it takes everything it draws as
 * props), the decisions beside it are driven directly over the real stores,
 * and where a rule lives in how a component is wired it is read as text, as
 * Phase 378's surfaces test reads the dock. Every path, label and member below
 * is invented.
 *
 * WHAT THESE HOLD, each red if its clause is taken out:
 *
 * - TM1, the section's words and order: the other Mac, its sessions and (his
 *   Mac, during setup) its setup line; then Phases, a row per claim and the
 *   release row; each at or under the brief's count for its mock.
 * - TM2, quiet: hollow dots and quiet badges while the other Mac does not
 *   answer, and `, as of HH:MM` on the second Mac alone.
 * - TM3, `you` in the badge's quiet form for this Mac's own claims.
 * - TM4, the strip `<his Mac> is not answering. Takes and notes wait.` over a
 *   local session on the second Mac; never on his Mac; Phase 378's strip when
 *   the other Mac's session is in front.
 * - TM5, a team session is listed in its local tab (the dock, the strip, the
 *   region, the store, the layout and focus) and never anywhere else, its
 *   singles come after this Mac's own, and no verb on it is aimed at this Mac.
 * - TM6, the tab's dot and badge count it.
 * - TM7, `Send Keys` in a Shared with row's native menu, for an Orchestrator
 *   Mac alone, built for `ui:popupMenu`.
 * - TM8, the joined notice's two actions for an Orchestrator Mac, one for a
 *   Sessions Mac, the flavor read from the owner's status.
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SharedJoinedMac, SharedOwnerStatus, SharedTeam, SharedTeamClaim } from '@shared/ipc';
import type { Project, Session, SessionMachine } from '@shared/types';

// The app store reads window, localStorage and document while zustand builds
// its first state, so they exist before any module under test is imported.
const cell = new Map<string, string>();
vi.stubGlobal('window', {
  innerWidth: 1440,
  addEventListener() {},
  removeEventListener() {},
  setTimeout,
  clearTimeout,
  gmux: {
    sharing: {},
    setSessionsPosition: () => Promise.resolve(),
    setProjectsPosition: () => Promise.resolve()
  }
});
vi.stubGlobal('localStorage', {
  getItem: (k: string) => cell.get(k) ?? null,
  setItem: (k: string, v: string) => {
    cell.set(k, v);
  },
  removeItem: (k: string) => {
    cell.delete(k);
  }
});
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  documentElement: { style: { setProperty() {} } },
  querySelector: () => null,
  addEventListener() {},
  removeEventListener() {}
});
vi.stubGlobal('requestAnimationFrame', (fn: FrameRequestCallback) => {
  fn(0);
  return 0;
});
vi.mock('../../state/clone', () => ({ cloneAction: () => () => undefined }));

const ROOT = resolve(__dirname, '../../../..');
const read = (path: string): string => readFileSync(resolve(ROOT, path), 'utf8');

const teamMod = await import('../TeamSection');
const dockMod = await import('../SessionDock');
const regionMod = await import('../TerminalRegion');
const surfacesMod = await import('../surfaces');
const tabsMod = await import('../project-tabs-data');
const focusMod = await import('../session-focus');
const actionsMod = await import('../session-actions');
const copy = await import('../../sharing/sharing-copy');
const slice = await import('../../state/sharing-slice');
const subs = await import('../../state/subscriptions');
const sessionsSlice = await import('../../state/sessions-slice');
const { useApp } = await import('../../state/store');
const { useLayout, teamLast, teamIdsOf, deriveSurfaces } = await import('../../state/layout');

/** The stubbed window's bridge, which each test below fills with what it needs. */
const bridge = (globalThis as unknown as { window: { gmux: Record<string, unknown> } }).window.gmux;

// ---------------------------------------------------------------------------
// Fixtures: every path, label and member invented
// ---------------------------------------------------------------------------

const HERE = '/Users/someone/p1';
const THERE = '/Users/other/p1';
const SHARE = 'share:0123456789abcdef';
const ME = 'aaaaaaaaaaaa';
const THEM = 'bbbbbbbbbbbb';
const AS_OF = new Date(2026, 11, 3, 16, 44, 0).getTime();

const LOCAL_PROJECT: Project = { id: 'p-1', path: HERE, name: 'p1' };
const OTHER_PROJECT: Project = { id: 'p-2', path: '/Users/someone/p2', name: 'p2' };
/** A folder on another machine at the same path as the team folder: a different tab. */
const REMOTE_PROJECT: Project = { id: 'p-r', path: HERE, name: 'p1', machineId: 'studio' };

function teamMachine(over: Partial<SessionMachine> = {}): SessionMachine {
  return {
    id: SHARE,
    label: 'mac2',
    color: 'cyan',
    answering: true,
    canRestore: false,
    restoreReason: null,
    shared: { level: 'read', team: HERE },
    ...over
  };
}

function localSession(id: string, over: Partial<Session> = {}): Session {
  return {
    id,
    name: id,
    tmuxName: id,
    projectPath: HERE,
    cwd: HERE,
    agent: 'claude',
    status: 'running',
    createdAt: 1,
    ...over
  } as Session;
}

/** One of the other Mac's sessions, listed in this Mac's tab of the project. */
function teamSession(id: string, over: Partial<Session> = {}): Session {
  return {
    id: `${SHARE}:${id}`,
    name: id,
    tmuxName: '',
    projectPath: THERE,
    cwd: THERE,
    agent: 'claude',
    status: 'running',
    createdAt: 2,
    machine: teamMachine(),
    recordAbsence: 'remote',
    ...over
  } as Session;
}

/** A Sessions join's session: shared, but with no team. */
function joinedSession(id: string): Session {
  return teamSession(id, { machine: teamMachine({ shared: { level: 'read' } }) });
}

function claim(key: string, stage: string, you: boolean, label = 'mac2'): SharedTeamClaim {
  return { key, stage, member: you ? ME : THEM, label: you ? 'this' : label, you, since: AS_OF - 60_000 };
}

function teamOf(over: Partial<SharedTeam> = {}): SharedTeam {
  return {
    folder: HERE,
    other: { member: THEM, label: 'mac2', answering: true },
    claims: [claim('553', 'verify', true), claim('554', 'integrator', true), claim('555', 'build', false)],
    release: null,
    setup: null,
    asOf: AS_OF,
    dropped: [],
    ...over
  };
}

const NO_OWNER: SharedOwnerStatus = { doorOn: true, reachable: 'mac.tail00000.ts.net', macs: [], invites: [] };

function mac(flavor: 'sessions' | 'orchestrator', over: Partial<SharedJoinedMac> = {}): SharedJoinedMac {
  return { device: 'dev-1', label: 'mac2', folder: HERE, name: 'p1', level: 'read', joinedAt: 0, flavor, ...over };
}

/**
 * The words a person reads in drawn markup: the text of every element, less
 * what is drawn for the eye alone. Attribute values (a hover) are not text.
 */
function wordsOf(html: string): string[] {
  const text = html
    .replace(/<(\w+)\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"');
  return text.split(/\s+/).filter((w) => w.length > 0);
}

const view = (team: SharedTeam, sessions: Session[], waits = false, selectedId: string | null = null): string =>
  renderToStaticMarkup(
    <teamMod.TeamSectionView team={team} sessions={sessions} selectedId={selectedId} waits={waits} now={AS_OF} />
  );

// ---------------------------------------------------------------------------
// TM1 to TM3: the section, drawn
// ---------------------------------------------------------------------------

describe('TM1: the team section’s words and order', () => {
  it('TM1: his Mac (o5): the other Mac and its count, its session, then Phases, the claims and No train', () => {
    const html = view(teamOf(), [teamSession('orchestrator')]);
    expect(wordsOf(html)).toEqual([
      'mac2', '1', 'orchestrator',
      copy.TEAM_PHASES, '3',
      '553', 'verify', copy.TEAM_YOU,
      '554', 'integrator', copy.TEAM_YOU,
      '555', 'build', 'mac2',
      ...copy.NO_TRAIN.split(' ')
    ]);
    // At or under the brief's 17 for o5.
    expect(wordsOf(html).length).toBeLessThanOrEqual(17);
    // The other Mac's section comes before Phases, and the release row last.
    expect(html.indexOf('data-team-section="mac"')).toBeLessThan(html.indexOf('data-team-section="phases"'));
    expect(html.indexOf('data-team-claim="555"')).toBeLessThan(html.indexOf('data-team-row="release"'));
  });

  it('TM1: his Mac during the setup (o3): the setup line in the other Mac’s section, no count with no session', () => {
    const team = teamOf({ claims: [claim('553', 'build', true)], setup: { step: 'code', percent: 62 } });
    const html = view(team, []);
    expect(wordsOf(html)).toEqual([
      'mac2',
      ...copy.teamSetupLine('code', 62).split(' '),
      copy.TEAM_PHASES, '1',
      '553', 'build', copy.TEAM_YOU,
      ...copy.NO_TRAIN.split(' ')
    ]);
    expect(copy.teamSetupLine('code', 62)).toBe('Setting up · cloning the code 62%');
    expect(wordsOf(html).length).toBeLessThanOrEqual(16);
    expect(html.indexOf('data-team-row="setup"')).toBeLessThan(html.indexOf('data-team-section="phases"'));
  });

  it('TM1: the second Mac (o6): his two sessions and his claims named by his label, under 20', () => {
    const team = teamOf({
      other: { member: THEM, label: 'mac1', answering: true },
      claims: [claim('553', 'verify', false, 'mac1'), claim('554', 'build', false, 'mac1'), claim('555', 'build', true)]
    });
    const html = view(team, [teamSession('orchestrator'), teamSession('design')]);
    expect(wordsOf(html)).toEqual([
      'mac1', '2', 'orchestrator', 'design',
      copy.TEAM_PHASES, '3',
      '553', 'verify', 'mac1',
      '554', 'build', 'mac1',
      '555', 'build', copy.TEAM_YOU,
      ...copy.NO_TRAIN.split(' ')
    ]);
    expect(wordsOf(html).length).toBeLessThanOrEqual(20);
  });

  it('TM1: a train names its stage and its holder; files not read say how many, the paths on the hover', () => {
    const team = teamOf({
      claims: [],
      release: claim('release', 'candidate', false),
      dropped: [
        { path: 'state/claims/x.json', reason: 'shape' },
        { path: 'state/notes/y.json', reason: 'text' }
      ]
    });
    const html = view(team, []);
    expect(wordsOf(html)).toEqual([
      'mac2',
      copy.TEAM_PHASES,
      ...copy.trainRow('candidate').split(' '), 'mac2',
      ...copy.filesNotRead(2).split(' ')
    ]);
    expect(html).toContain('title="state/claims/x.json · shape\nstate/notes/y.json · text"');
  });

  it('TM1: nothing in the section writes to the folder: Phases and release rows carry no gesture', () => {
    const text = read('src/renderer/app/TeamSection.tsx');
    // The only handlers are the session row's select and its own menu.
    expect([...text.matchAll(/on[A-Z][a-zA-Z]+=\{/g)].map((m) => m[0])).toEqual(['onClick={', 'onContextMenu={']);
    // No bridge call at all: the section reads, the slice asks main.
    expect(text).not.toMatch(/window\.gmux|gmuxBridge|sharing\.\w+\(/);
  });
});

describe('TM2: quiet rows and `, as of` while the other Mac does not answer', () => {
  const quiet = teamOf({ other: { member: THEM, label: 'mac1', answering: false } });

  it('TM2: the second Mac: hollow dots, quiet badges and the release row’s `, as of HH:MM`', () => {
    const html = view(quiet, [teamSession('orchestrator'), teamSession('design')], true);
    const dots = [...html.matchAll(/class="dot (dot-[a-z]+)"/g)].map((m) => m[1]);
    expect(dots).toEqual(['dot-none', 'dot-none', 'dot-none']);
    expect(html).not.toMatch(/class="machine-badge srow-machine"/);
    expect([...html.matchAll(/class="machine-badge quiet srow-machine"/g)]).toHaveLength(3);
    const release = html.slice(html.lastIndexOf('<li', html.indexOf('data-team-row="release"')));
    expect(wordsOf(release)).toEqual(['No', 'train,', 'as', 'of', '16:44']);
    expect(copy.NO_TRAIN + copy.asOfTail(AS_OF)).toBe('No train, as of 16:44');
  });

  it('TM2: his Mac: the rows go quiet, and no `, as of`, because his hub is never stale', () => {
    const html = view(quiet, [teamSession('orchestrator')], false);
    expect(html).toContain('class="dot dot-none"');
    expect(html).not.toContain(', as of');
  });

  it('TM2: answering, nothing is quiet and no `, as of`', () => {
    const html = view(teamOf(), [teamSession('orchestrator')], false);
    expect(html).not.toContain('dot-none');
    expect(html).toContain('class="dot dot-working"');
    expect(html).toContain('class="dot dot-idle"');
    expect(html).not.toContain(', as of');
  });

  it('TM2: a session its own machine says is not answering is hollow too', () => {
    const html = view(teamOf(), [teamSession('orchestrator', { machine: teamMachine({ answering: false }) })]);
    const first = html.slice(html.indexOf('data-session-id'), html.indexOf('data-team-section="phases"'));
    expect(first).toContain('class="dot dot-none"');
  });

  it('TM2: whose Mac waits is read from the owner’s status: his Mac holds the hub, the second Mac does not', () => {
    const hub: SharedOwnerStatus = { ...NO_OWNER, macs: [mac('orchestrator')] };
    expect(slice.teamWaitsHere(hub, quiet)).toBe(false);
    expect(slice.teamWaitsHere(NO_OWNER, quiet)).toBe(true);
    // A Sessions Mac of the same folder does not make this Mac the hub.
    expect(slice.teamWaitsHere({ ...NO_OWNER, macs: [mac('sessions')] }, quiet)).toBe(true);
    expect(slice.teamWaitsHere(NO_OWNER, teamOf())).toBe(false);
    expect(slice.teamWaitsHere(null, quiet)).toBe(false);
    expect(slice.teamWaitsHere(NO_OWNER, null)).toBe(false);
  });
});

describe('TM3: `you` for this Mac’s own claims', () => {
  it('TM3: this Mac’s claim is the badge’s quiet `you`; the other Mac’s is its label in its colour', () => {
    const own = teamMod.claimBadgeMachine(claim('553', 'verify', true), true, 'cyan');
    expect(own.label).toBe(copy.TEAM_YOU);
    expect(own.answering).toBe(false);
    const theirs = teamMod.claimBadgeMachine(claim('555', 'build', false), true, 'cyan');
    expect(theirs.label).toBe('mac2');
    expect(theirs.answering).toBe(true);
    expect(theirs.color).toBe('cyan');
    const html = view(teamOf(), [teamSession('orchestrator')]);
    expect(html).toContain(`<span class="machine-badge quiet srow-machine" data-machine-color="cyan" title="${copy.TEAM_YOU}" aria-label="${copy.TEAM_YOU}">${copy.TEAM_YOU}</span>`);
    expect(html).toContain('<span class="machine-badge srow-machine" data-machine-color="cyan" title="mac2" aria-label="mac2">mac2</span>');
  });

  it('TM3: with no session of the other Mac listed, the badge takes the house default colour', () => {
    const html = view(teamOf(), []);
    expect(html).toContain('data-machine-color="blue"');
  });
});

// ---------------------------------------------------------------------------
// TM4: the strip over a local session
// ---------------------------------------------------------------------------

describe('TM4: the strip over a local pane while the hold fails', () => {
  const local = localSession('s-1');
  const theirs = teamSession('orchestrator');

  it('TM4: the second Mac, his Mac not answering, a local session in front: takes and notes wait', () => {
    const bar = regionMod.regionBarOf({
      sessions: [local, theirs],
      machineId: undefined,
      silent: [],
      front: local,
      waits: { label: 'mac1' }
    });
    expect(bar).toEqual({ kind: 'team', label: 'mac1' });
    const html = renderToStaticMarkup(<regionMod.TeamWaitStrip label="mac1" />);
    expect(wordsOf(html).join(' ')).toBe('mac1 is not answering. Takes and notes wait.');
    expect(wordsOf(html)).toHaveLength(8);
    expect(html).toContain('class="shared-strip"');
  });

  it('TM4: the other Mac’s session in front draws Phase 378’s strip for it instead', () => {
    expect(
      regionMod.regionBarOf({ sessions: [local, theirs], silent: [], front: theirs, waits: { label: 'mac1' } })
    ).toEqual({ kind: 'shared' });
  });

  it('TM4: his Mac (nothing waits), and a tab with no session, draw what they drew', () => {
    expect(regionMod.regionBarOf({ sessions: [local, theirs], silent: [], front: local, waits: null })).toEqual({
      kind: 'restore'
    });
    expect(regionMod.regionBarOf({ sessions: [], silent: [], front: null, waits: { label: 'mac1' } })).toEqual({
      kind: 'restore'
    });
  });

  it('TM4: the other Mac’s unreachable word never raises the machine bar on a local tab; this Mac’s own still does', () => {
    const unseen = teamSession('lost', { status: 'unknown' });
    expect(regionMod.regionBarOf({ sessions: [local, unseen], silent: [], front: local, waits: null })).toEqual({
      kind: 'restore'
    });
    const mine = localSession('s-2', { status: 'unknown' });
    expect(regionMod.regionBarOf({ sessions: [mine, unseen], silent: [], front: mine, waits: { label: 'mac1' } }).kind).toBe(
      'unreachable'
    );
  });

  it('TM4: a shared tab draws its strip as before, whoever is in front', () => {
    expect(regionMod.regionBarOf({ sessions: [], machineId: SHARE, silent: [], front: null, waits: null })).toEqual({
      kind: 'shared'
    });
  });

  it('TM4: the region’s bars read the team of the active local tab, and the strip’s words are the copy file’s', () => {
    const text = read('src/renderer/app/TerminalRegion.tsx');
    const bars = text.slice(text.indexOf('export function RegionBars('), text.indexOf('// The ended state'));
    expect(bars).toContain('const team = useTeam(teamFolder);');
    expect(bars).toContain('teamWaitsHere(owner, team)');
    expect(text).toContain('{takesWaitStrip(label)}');
  });
});

// ---------------------------------------------------------------------------
// TM5: listed in its local tab, never aimed at this Mac
// ---------------------------------------------------------------------------

describe('TM5: a team session is listed in the local tab and its layout; no verb on it is aimed at this Mac', () => {
  const l1 = localSession('s-1');
  const l2 = localSession('s-2', { createdAt: 3 });
  const t1 = teamSession('orchestrator');
  const j1 = joinedSession('joined');

  beforeEach(() => {
    cell.clear();
    useLayout.setState({ layouts: {} });
    useApp.setState({
      projects: [LOCAL_PROJECT, OTHER_PROJECT, REMOTE_PROJECT],
      activeProjectId: LOCAL_PROJECT.id,
      activeSessionByProject: {},
      sessions: [l1, t1, l2, j1]
    } as never);
  });

  it('TM5: the tab of its team folder lists it; another folder, a remote tab of the same path and a Sessions join do not', () => {
    const ids = (p: Project | null): string[] => surfacesMod.sessionsOfProject(p, useApp.getState().sessions).map((x) => x.id);
    expect(ids(LOCAL_PROJECT)).toEqual(['s-1', t1.id, 's-2']);
    expect(ids(OTHER_PROJECT)).toEqual([]);
    expect(ids(REMOTE_PROJECT)).toEqual([]);
    // A Sessions join's session (no team) is listed under its pair alone.
    expect(ids({ id: SHARE, path: THERE, name: 'p1', machineId: SHARE })).toEqual([t1.id, j1.id]);
    expect(useApp.getState().projectSessions(LOCAL_PROJECT.id).map((x) => x.id)).toEqual(['s-1', t1.id, 's-2']);
  });

  it('TM5: the store selects it in the local tab and keeps the selection while it is listed', () => {
    useApp.getState().setActiveSession(t1.id);
    expect(useApp.getState().activeSession()?.id).toBe(t1.id);
    useApp.getState().applySessions([l1, t1, l2]);
    expect(useApp.getState().activeSessionByProject[LOCAL_PROJECT.id]).toBe(t1.id);
  });

  it('TM5: with nothing remembered, the tab falls back to this Mac’s own last session, never the other Mac’s', () => {
    useApp.setState({ sessions: [l1, l2, t1] } as never);
    expect(useApp.getState().activeSession()?.id).toBe('s-2');
    useApp.getState().applySessions([l1, l2, t1]);
    expect(useApp.getState().activeSessionByProject[LOCAL_PROJECT.id]).toBe('s-2');
    // A tab that lists only the other Mac's sessions (the second Mac before
    // Start) falls back to the last of them; one with none, to nothing.
    expect(sessionsSlice.lastOwnSession([t1])?.id).toBe(t1.id);
    expect(sessionsSlice.lastOwnSession([])).toBeUndefined();
    // And the region's bar slot resolves the same session in front.
    const text = read('src/renderer/app/TerminalRegion.tsx');
    expect(text).toContain('const front = sessions.find((x) => x.id === remembered) ?? lastOwnSession(sessions) ?? null;');
    const surfacesText = read('src/renderer/app/surfaces.ts');
    expect(surfacesText).toContain('lastOwnSession(projectSessions) ??');
  });

  it('TM5: the layout splits with it, because the layout lists it too', () => {
    useLayout.getState().splitWith(HERE, 's-1', 'right', t1.id);
    const record = useLayout.getState().layouts[HERE];
    expect(record).toBeDefined();
    const group = Object.values(record?.groups ?? {})[0];
    expect(JSON.stringify(group?.root)).toContain(t1.id);
  });

  it('TM5: its single surface comes after this Mac’s own, so a dock drag lands where it is dropped', () => {
    // A record where the team session sits first, as an older order left it.
    useLayout.setState({ layouts: { [HERE]: { order: [t1.id, 's-1', 's-2'], groups: {} } } });
    const sessions = useApp.getState().projectSessions(LOCAL_PROJECT.id);
    const derived = deriveSurfaces(useLayout.getState().layouts[HERE], sessions.map((x) => x.id));
    expect(teamLast(derived, teamIdsOf(sessions)).map((x) => x.id)).toEqual(['s-1', 's-2', t1.id]);
    // The dock's own list is the head of that order: s-1 dropped at its foot
    // (index 2 of the dock's two rows) lands under s-2.
    useLayout.getState().reorderSurface(HERE, 's-1', 2);
    expect(useLayout.getState().layouts[HERE]?.order).toEqual(['s-2', 's-1', t1.id]);
    // A team single dragged ahead of this Mac's own draws the same order and writes nothing.
    const before = useLayout.getState().layouts;
    useLayout.getState().reorderSurface(HERE, t1.id, 0);
    expect(useLayout.getState().layouts).toBe(before);
    // A project with no team session is ordered exactly as derived.
    const plain = deriveSurfaces(undefined, ['a', 'b']);
    expect(teamLast(plain, new Set())).toBe(plain);
  });

  it('TM5: the dock draws its own rows in its list and the team’s in the team section', () => {
    const text = read('src/renderer/app/SessionDock.tsx');
    expect(text).toContain('surf.isGroup || teamFolderOf(sessionsById.get(surf.id) ?? {}) === null');
    expect(text).toContain('{listSurfaces.map((surf) => {');
    expect(text).toContain('<span className="dock-count num">{ownCount}</span>');
    expect(text).toMatch(/<TeamSection\s+folder=\{project\.path\}/);
    // The team section sits under this list and above Shared with.
    expect(text.indexOf('<TeamSection')).toBeLessThan(text.indexOf('<SharedWithSection folder'));
  });

  it('TM5: its row in the team section selects it through the store and draws it selected when it is in front', () => {
    const html = view(teamOf(), [t1], false, t1.id);
    expect(html).toContain(`aria-current="true" aria-label="`);
    expect(html).toMatch(/class="srow selected"/);
    expect(view(teamOf(), [t1], false, 's-1')).not.toContain('aria-current');
    const text = read('src/renderer/app/TeamSection.tsx');
    expect(text).toContain('onClick={() => selectSessionByPointer(session.id)}');
  });

  it('TM5: its row offers the shared session’s own menu, Phase 378’s copy rows alone, and nothing that ends, renames or restores', () => {
    const items = actionsMod.sessionMenuItems(t1, t1.id);
    const labels = items.filter((i): i is Exclude<typeof i, 'sep'> => i !== 'sep').map((i) => i.label);
    for (const verb of ['End', 'Remove', 'Rename', 'Restart', 'Restore']) {
      expect(labels.some((label) => label.startsWith(verb))).toBe(false);
    }
    const text = read('src/renderer/app/TeamSection.tsx');
    expect(text).toContain('items: sessionMenuItems(session, session.id)');
    expect(text).not.toContain('EndSessionButton');
    expect(text).not.toContain('RenameInput');
    expect(text).not.toContain('openInSplitItems');
  });

  it('TM5: focus lands in the local tab that lists it; with none open, it opens the team folder on this Mac, never its pair', async () => {
    const added: string[] = [];
    bridge.projects = {
      add: (path: string) => {
        added.push(path);
        return Promise.resolve({ id: 'p-new', path, name: 'p1' });
      },
      list: () => Promise.resolve([OTHER_PROJECT, { id: 'p-new', path: HERE, name: 'p1' }])
    };
    // A tab already lists it.
    useApp.setState({ activeProjectId: OTHER_PROJECT.id } as never);
    expect(await focusMod.jumpToSession(t1.id)).toEqual({ ok: true });
    expect(useApp.getState().activeProjectId).toBe(LOCAL_PROJECT.id);
    expect(useApp.getState().activeSessionByProject[LOCAL_PROJECT.id]).toBe(t1.id);
    expect(added).toEqual([]);
    // No tab lists it: the team folder opens as a folder on this Mac.
    useApp.setState({ projects: [OTHER_PROJECT], activeProjectId: OTHER_PROJECT.id } as never);
    expect(await focusMod.jumpToSession(t1.id)).toEqual({ ok: true });
    expect(added).toEqual([HERE]);
    expect(useApp.getState().activeProjectId).toBe('p-new');
    bridge.projects = undefined;
  });
});

// ---------------------------------------------------------------------------
// TM6: the badge
// ---------------------------------------------------------------------------

describe('TM6: the tab’s badge counts it', () => {
  it('TM6: a team session needing input lights its local tab and counts in its badge; no other tab', () => {
    const sessions = [localSession('s-1', { status: 'idle' }), teamSession('orchestrator', { status: 'needs_input' })];
    expect(tabsMod.tabRollup(LOCAL_PROJECT, sessions)).toEqual({ dot: 'attention', attentionCount: 1, sessionCount: 2 });
    expect(tabsMod.tabRollup(OTHER_PROJECT, sessions)).toEqual({ dot: 'none', attentionCount: 0, sessionCount: 0 });
    expect(tabsMod.tabRollup(REMOTE_PROJECT, sessions)).toEqual({ dot: 'none', attentionCount: 0, sessionCount: 0 });
    useApp.setState({ sessions } as never);
    expect(useApp.getState().attentionCountFor(HERE, undefined)).toBe(1);
    expect(useApp.getState().attentionCountFor(HERE, 'studio')).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// TM7: Send Keys in the native menu
// ---------------------------------------------------------------------------

describe('TM7: `Send Keys` in the Shared with row’s native menu, for an Orchestrator Mac alone', () => {
  const labels = (m: SharedJoinedMac): string[] =>
    dockMod.sharedWithMenuItems(m, 'p1').map((i) => (i === 'sep' ? 'sep' : i.label));

  it('TM7: an Orchestrator Mac: Read, Read and write, Send Keys, then Remove…', () => {
    expect(labels(mac('orchestrator'))).toEqual([
      `✓ ${copy.LEVEL_LABEL.read}`,
      copy.LEVEL_LABEL['read-write'],
      copy.MENU_SEND_KEYS,
      'sep',
      copy.MENU_REMOVE
    ]);
    expect(copy.MENU_SEND_KEYS).toBe('Send Keys');
  });

  it('TM7: a Sessions Mac, and a Mac a build before this one listed, draw Phase 378’s menu', () => {
    const phase378 = [`✓ ${copy.LEVEL_LABEL.read}`, copy.LEVEL_LABEL['read-write'], 'sep', copy.MENU_REMOVE];
    expect(labels(mac('sessions'))).toEqual(phase378);
    const { flavor: _drop, ...older } = mac('sessions');
    expect(labels(older as SharedJoinedMac)).toEqual(phase378);
  });

  it('TM7: Send Keys is his press: one call for that device, and main’s sentence said as a sticky notice', async () => {
    const sent: string[] = [];
    bridge.sharing = {
      sendKeys: (device: string) => {
        sent.push(device);
        return Promise.resolve({ sent: 2, failed: 0, sentence: 'Sent 2 keys to mac2. Remove cannot take them back.' });
      }
    };
    const toasts: { text: string; sticky?: boolean }[] = [];
    useApp.setState({ toast: (_k: string, text: string, opts?: { sticky?: boolean }) => toasts.push({ text, ...opts }) } as never);
    const item = dockMod.sharedWithMenuItems(mac('orchestrator', { device: 'dev-7' }), 'p1').find(
      (i) => i !== 'sep' && i.label === copy.MENU_SEND_KEYS
    );
    if (item === undefined || item === 'sep') throw new Error('no Send Keys row');
    item.run();
    await Promise.resolve();
    await Promise.resolve();
    expect(sent).toEqual(['dev-7']);
    expect(toasts).toEqual([{ text: 'Sent 2 keys to mac2. Remove cannot take them back.', sticky: true }]);
    bridge.sharing = {};
  });

  it('TM7: the menu is native: the row hands the built rows to `setMenu`, the `ui:popupMenu` bridge, and draws none', () => {
    const text = read('src/renderer/app/SessionDock.tsx');
    const row = text.slice(text.indexOf('function SharedWithRow('), text.indexOf('function SharedWithSection('));
    expect(row).toContain('items: sharedWithMenuItems(mac, name)');
    expect(row).toContain('setMenu({');
    expect(row).toContain('...(isOrchestratorMac(mac) ? [{ label: MENU_SEND_KEYS, run: () => sendKeysTo(mac.device) }] : [])');
    expect(row).not.toMatch(/<menu|role="menu"/);
  });
});

// ---------------------------------------------------------------------------
// TM8: the joined notice
// ---------------------------------------------------------------------------

describe('TM8: the joined notice’s two actions', () => {
  type Opts = { sticky?: boolean; action?: { label: string; run: () => void }; actions?: readonly { label: string; run: () => void }[] };
  let toasts: { kind: string; text: string; opts: Opts }[] = [];

  beforeEach(() => {
    toasts = [];
    useApp.setState({
      toast: (kind: string, text: string, opts?: Opts) => {
        toasts.push({ kind, text, opts: opts ?? {} });
      }
    } as never);
  });

  it('TM8: an Orchestrator Mac: `<label> joined <name>.`, sticky, Send keys then Remove, each doing its own thing', async () => {
    slice.useSharing.setState({ owner: { ...NO_OWNER, macs: [mac('orchestrator', { device: 'dev-1' })] } });
    const sent: string[] = [];
    const removed: string[] = [];
    bridge.sharing = {
      sendKeys: (device: string) => {
        sent.push(device);
        return Promise.resolve({ sent: 1, failed: 0, sentence: 'Sent 1 keys to mac2. Remove cannot take them back.' });
      },
      removeMac: (device: string) => {
        removed.push(device);
        return Promise.resolve(NO_OWNER);
      }
    };
    subs.showJoinedNotice(useApp, { device: 'dev-1', label: 'mac2', name: 'p1' });
    expect(toasts).toHaveLength(1);
    const notice = toasts[0];
    expect(notice?.text).toBe(copy.joinedNotice('mac2', 'p1'));
    expect(notice?.opts.sticky).toBe(true);
    expect(notice?.opts.action).toBeUndefined();
    expect(notice?.opts.actions?.map((a) => a.label)).toEqual([copy.BTN_SEND_KEYS, copy.BTN_REMOVE]);
    expect(wordsOf(`${notice?.text ?? ''} ${copy.BTN_SEND_KEYS} ${copy.BTN_REMOVE}`)).toHaveLength(6);
    notice?.opts.actions?.[0]?.run();
    notice?.opts.actions?.[1]?.run();
    await Promise.resolve();
    expect(sent).toEqual(['dev-1']);
    expect(removed).toEqual(['dev-1']);
    bridge.sharing = {};
  });

  it('TM8: a Sessions Mac’s notice is Phase 378’s: one action, Remove, and no key is offered', () => {
    slice.useSharing.setState({ owner: { ...NO_OWNER, macs: [mac('sessions', { device: 'dev-2' })] } });
    subs.showJoinedNotice(useApp, { device: 'dev-2', label: 'mac2', name: 'p1' });
    expect(toasts[0]?.opts.action?.label).toBe(copy.BTN_REMOVE);
    expect(toasts[0]?.opts.actions).toBeUndefined();
  });

  it('TM8: a notice that beats the owner’s status reads it once, then says the form the Mac joined in', async () => {
    slice.useSharing.setState({ owner: NO_OWNER });
    let reads = 0;
    bridge.sharing = {
      status: () => {
        reads++;
        return Promise.resolve({ ...NO_OWNER, macs: [mac('orchestrator', { device: 'dev-3' })] });
      }
    };
    subs.showJoinedNotice(useApp, { device: 'dev-3', label: 'mac2', name: 'p1' });
    expect(toasts).toHaveLength(0);
    await new Promise((res) => setTimeout(res, 0));
    expect(reads).toBe(1);
    expect(toasts[0]?.opts.actions?.map((a) => a.label)).toEqual([copy.BTN_SEND_KEYS, copy.BTN_REMOVE]);
    // The status read is adopted, so the next notice of that Mac reads nothing.
    expect(slice.useSharing.getState().owner?.macs.map((m) => m.device)).toEqual(['dev-3']);
    bridge.sharing = {};
  });

  it('TM8: a Remove of a Mac that was sent keys says it keeps them', async () => {
    slice.useSharing.setState({ owner: { ...NO_OWNER, macs: [mac('orchestrator', { device: 'dev-4', keysSent: 3 })] } });
    bridge.sharing = { removeMac: () => Promise.resolve(NO_OWNER) };
    slice.removeJoinedMac('dev-4');
    await new Promise((res) => setTimeout(res, 0));
    expect(toasts.map((t) => t.text)).toEqual([copy.keepsKeysNotice('mac2')]);
    // One that was sent nothing says nothing.
    toasts = [];
    slice.useSharing.setState({ owner: { ...NO_OWNER, macs: [mac('orchestrator', { device: 'dev-5', keysSent: null })] } });
    slice.removeJoinedMac('dev-5');
    await new Promise((res) => setTimeout(res, 0));
    expect(toasts).toEqual([]);
    bridge.sharing = {};
  });
});

// ---------------------------------------------------------------------------
// The renderer's named lines beside the rows
// ---------------------------------------------------------------------------

describe('D16: the teams main pushes, and the ones that went', () => {
  it('D16: a pushed team is held by its folder; a re-read that answers null takes it away', async () => {
    slice.useSharing.setState({ teams: {} });
    slice.applyTeam(teamOf());
    expect(slice.teamOf(slice.useSharing.getState().teams, HERE)?.other.label).toBe('mac2');
    let answer: SharedTeam | null = null;
    bridge.sharing = { team: () => Promise.resolve(answer) };
    // The owner's status moving asks again for every folder asked about.
    slice.applyOwnerStatus(NO_OWNER);
    await new Promise((res) => setTimeout(res, 0));
    expect(slice.useSharing.getState().teams[HERE]).toBeUndefined();
    answer = teamOf({ claims: [] });
    await slice.refreshTeam(HERE);
    expect(slice.useSharing.getState().teams[HERE]?.claims).toEqual([]);
    bridge.sharing = {};
  });

  it('D16: a status that moved asks for the active tab’s folder and each folder with a team, and no other', async () => {
    slice.useSharing.setState({ teams: { '/Users/someone/p3': teamOf({ folder: '/Users/someone/p3' }) } });
    useApp.setState({ projects: [LOCAL_PROJECT, OTHER_PROJECT, REMOTE_PROJECT], activeProjectId: LOCAL_PROJECT.id } as never);
    const asked: string[] = [];
    bridge.sharing = {
      team: (folder: string) => {
        asked.push(folder);
        return Promise.resolve(folder === HERE ? teamOf() : null);
      }
    };
    slice.applyOwnerStatus(NO_OWNER);
    await new Promise((res) => setTimeout(res, 0));
    expect(asked.sort()).toEqual([HERE, '/Users/someone/p3']);
    expect(Object.keys(slice.useSharing.getState().teams)).toEqual([HERE]);
    // A remote tab in front asks for no team.
    asked.length = 0;
    useApp.setState({ activeProjectId: REMOTE_PROJECT.id } as never);
    slice.useSharing.setState({ teams: {} });
    slice.applyOwnerStatus(NO_OWNER);
    await new Promise((res) => setTimeout(res, 0));
    expect(asked).toEqual([]);
    bridge.sharing = {};
  });
});

describe('D18, D19: an Orchestrator join opens its setup sheet, not a tab', () => {
  it('D19: the setup and rule sheets never take a sheet he has up; a Join under way is shown instead', () => {
    slice.useSharing.setState({ sheet: null, attempt: null, held: null });
    slice.openSetupSheet('share:1111111111111111');
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'setup', joinId: 'share:1111111111111111' });
    slice.openRuleSheet('share:1111111111111111');
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'rule', joinId: 'share:1111111111111111' });
    slice.useSharing.setState({ sheet: { kind: 'share', folder: HERE, name: 'p1' } });
    slice.openSetupSheet('share:1111111111111111');
    slice.openRuleSheet('share:1111111111111111');
    expect(slice.useSharing.getState().sheet?.kind).toBe('share');
    slice.useSharing.setState({ sheet: null });
  });

  const ARRIVAL = { handle: 'h-1', project: 'p1', from: 'mac1', ends: AS_OF + 3_600_000, refusal: null, flavor: 'orchestrator' as const, into: '~/p1' };
  const JOIN_O = { id: 'share:6666666666666666', name: 'p1', folder: 'p1 on mac1', from: 'mac1', open: true, answering: true, level: null, flavor: 'orchestrator' as const, give: 'read' as const };

  it('D18: a done Join of an Orchestrator link brings up its setup sheet in the joining sheet’s place', async () => {
    let reads = 0;
    bridge.projects = {
      list: () => {
        reads++;
        return Promise.resolve([LOCAL_PROJECT]);
      }
    };
    bridge.sharing = {
      join: (handle: string) => Promise.resolve({ handle, step: 'done', since: 1, refusal: null }),
      joins: () => Promise.resolve([JOIN_O])
    };
    slice.useSharing.setState({ sheet: null, attempt: null, held: null, joins: [], joinsKnown: true });
    await slice.startJoin(ARRIVAL);
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'setup', joinId: JOIN_O.id });
    expect(slice.useSharing.getState().attempt).toBeNull();
    expect(reads).toBe(0);
    slice.useSharing.setState({ sheet: null, joins: [] });
    bridge.projects = undefined;
    bridge.sharing = {};
  });

  it('D18: an Orchestrator link whose door served no hold lands as a Sessions join and says so once', async () => {
    const toasts: string[] = [];
    useApp.setState({ toast: (_k: string, text: string) => toasts.push(text) } as never);
    const shared: Project = { id: 'p-s', path: 'p1 on mac1', name: 'p1', machineId: 'share:7777777777777777' };
    bridge.projects = { list: () => Promise.resolve([LOCAL_PROJECT, shared]) };
    bridge.sharing = {
      join: (handle: string) => Promise.resolve({ handle, step: 'done', since: 1, refusal: null }),
      joins: () => Promise.resolve([{ ...JOIN_O, id: 'share:7777777777777777', flavor: 'sessions' as const, give: null }])
    };
    slice.useSharing.setState({ sheet: null, attempt: null, held: null, joins: [], joinsKnown: true });
    await slice.startJoin(ARRIVAL);
    expect(slice.useSharing.getState().sheet).toBeNull();
    expect(useApp.getState().activeProjectId).toBe('p-s');
    expect(toasts).toEqual([copy.JOINED_SESSIONS_ONLY]);
    // A Sessions link says nothing of it.
    toasts.length = 0;
    slice.useSharing.setState({ joins: [] });
    await slice.startJoin({ ...ARRIVAL, handle: 'h-2', flavor: 'sessions' });
    expect(toasts).toEqual([]);
    slice.useSharing.setState({ sheet: null, joins: [] });
    bridge.projects = undefined;
    bridge.sharing = {};
  });

  it('D18: an Orchestrator join opens no tab and reads no project list; a Sessions join still does', async () => {
    let reads = 0;
    bridge.projects = {
      list: () => {
        reads++;
        return Promise.resolve([LOCAL_PROJECT]);
      }
    };
    slice.useSharing.setState({ joins: [], joinsKnown: true });
    const orchestrator = { id: 'share:2222222222222222', name: 'p1', folder: 'p1 on mac1', from: 'mac1', open: true, answering: true, level: null, flavor: 'orchestrator' as const, give: 'read' as const };
    await slice.applyJoins([orchestrator]);
    expect(reads).toBe(0);
    const sessions = { ...orchestrator, id: 'share:3333333333333333', flavor: 'sessions' as const, give: null };
    await slice.applyJoins([orchestrator, sessions]);
    expect(reads).toBe(1);
    bridge.projects = undefined;
  });
});

describe('D21: what waits for the second person’s Accept', () => {
  it('D21: a changed rule and new keys are each one notice with Review, which opens the rule sheet', () => {
    const toasts: { text: string; action?: { label: string; run: () => void } }[] = [];
    useApp.setState({ toast: (_k: string, text: string, opts?: { action?: { label: string; run: () => void } }) => toasts.push({ text, ...opts }) } as never);
    slice.useSharing.setState({
      sheet: null,
      attempt: null,
      joins: [{ id: 'share:4444444444444444', name: 'p1', folder: 'p1 on mac1', from: 'mac1', open: true, answering: true, level: 'read', flavor: 'orchestrator', give: 'read' }]
    });
    subs.showReviewNotice(useApp, { joinId: 'share:4444444444444444', rules: true, keys: 2 });
    expect(toasts.map((t) => t.text)).toEqual([copy.ruleChangedNotice('mac1'), copy.newKeysNotice('mac1', 2)]);
    expect(toasts.map((t) => t.action?.label)).toEqual([copy.BTN_REVIEW, copy.BTN_REVIEW]);
    toasts[0]?.action?.run();
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'rule', joinId: 'share:4444444444444444' });
    // A join this window does not hold says nothing.
    subs.showReviewNotice(useApp, { joinId: 'share:5555555555555555', rules: true, keys: 0 });
    expect(toasts).toHaveLength(2);
    slice.useSharing.setState({ sheet: null, joins: [] });
  });

  it('D21: main names the join by its bare 16 hex (./setup.ts), the window by `share:<16 hex>`; the notice is said all the same (the integrator)', () => {
    const toasts: { text: string }[] = [];
    useApp.setState({ toast: (_k: string, text: string) => toasts.push({ text }) } as never);
    slice.useSharing.setState({
      sheet: null,
      attempt: null,
      joins: [{ id: 'share:4444444444444444', name: 'p1', folder: 'p1 on mac1', from: 'mac1', open: true, answering: true, level: 'read', flavor: 'orchestrator', give: 'read' }]
    });
    subs.showReviewNotice(useApp, { joinId: '4444444444444444', rules: true, keys: 0 });
    expect(toasts.map((t) => t.text)).toEqual([copy.ruleChangedNotice('mac1')]);
    subs.showReviewNotice(useApp, { joinId: '5555555555555555', rules: true, keys: 0 });
    expect(toasts).toHaveLength(1);
    slice.useSharing.setState({ sheet: null, joins: [] });
  });
});

describe('D37: write marks survive a reload', () => {
  it('D37: the marks main holds are adopted at hydration, and never replace a newer mark an event brought', () => {
    slice.useSharing.setState({ wrote: {} });
    slice.applyWroteMark({ sessionId: 's-1', label: 'mac2', at: 200 });
    slice.adoptWriteMarks([
      { sessionId: 's-1', label: 'mac2', at: 100 },
      { sessionId: 's-2', label: 'mac2', at: 150 }
    ]);
    expect(slice.useSharing.getState().wrote).toEqual({
      's-1': { sessionId: 's-1', label: 'mac2', at: 200 },
      's-2': { sessionId: 's-2', label: 'mac2', at: 150 }
    });
    const text = read('src/renderer/state/subscriptions.ts');
    const boot = text.slice(text.indexOf('async function readSharing('), text.indexOf('async function pullArrival('));
    expect(boot).toContain('sharing.writeMarks().then(adoptWriteMarks, ');
  });
});
