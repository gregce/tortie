/**
 * S13 — the Settings window's app shell: nav rail (w:200, --bg-sidebar) +
 * content (--bg-canvas, padding 24, max-w 560). Four sections: General /
 * Agents / Keyboard / Launch defaults. ↑↓ on the rail switches sections;
 * every control is keyboard-reachable; changes apply immediately (no Save).
 *
 * S13 shipped "Hotkeys" — two reference rows typed by hand plus the per-agent
 * recorders. Phase 12.12 replaced it with KEYBOARD, the whole map rendered
 * from src/shared/keymap.ts with the recorders folded in where they belong.
 * There is deliberately no second section: two shortcut lists in one window
 * is the drift this phase exists to end.
 *
 * PHASE 378.2 (build/p3782/SPEC.md D1, D2; his answer of 2026-12-02, "I want
 * to keep Phone but we should use Remote Access for Shared Projects and
 * Machines to bucket them"): the rail draws ONE labelled group, Remote Access,
 * holding Machines then Shared Projects, directly under Phone, which keeps its
 * own row and page; Diagnostics stays last. The group is data on the section
 * list (`group`), drawn by the pure `railRuns` and `SettingsRail`, with no
 * state, no stored key and no section id of its own, so ↑↓ still walks the
 * sections in the drawn order and every `#id` lands where it did.
 *
 * PHASE 379.4 (his answers of 2026-12-06, "move phone under the Remote Access
 * Section of the left sidebar in settings and diganostics out", then "Above
 * Remote Access"): Phone is the group's first row, so Remote Access holds
 * Phone, Machines and Shared Projects, and Diagnostics moves up under
 * Architecture, so the group ends the rail and nothing below it reads as part
 * of it. Every id and every page is unchanged.
 */

import React, { useEffect, useState } from 'react';
import { Codicon, InlineSvg } from '../icons';
// SpecStory's own book mark, monochrome. Derived in Phase 18.5 from the
// vendor's 380x550 export, whose four source paths are recorded in
// docs/research/30 §4.2. Two steps: drop path 4, which is a white knockout
// and would paint an opaque wedge on a dark rail, then fit the long axis to
// 24 and bake the transform (§4.4). Dropping path 4 is what SpecStory itself
// does in its 12x16 menu bar template. The file lives in assets/brand/ and
// not in assets/agents/, because SpecStory is not a launchable agent and a
// non-agent key does not belong in AgentIcon's LOGOS map. No attribution
// line is needed. It is SpecStory's own mark and this app ships as
// com.specstory.tortie.
import specstorySvg from '../assets/brand/specstory.svg?raw';
import { AgentsSection } from './AgentsSection';
import { ArchSection } from './ArchSection';
import { AppearanceSection } from './AppearanceSection';
import { DiagnosticsSection } from './DiagnosticsSection';
import { FoldSection } from './FoldSection';
import { GeneralSection } from './GeneralSection';
import { KeyboardSection } from './KeyboardSection';
import { LaunchDefaultsSection } from './LaunchDefaultsSection';
import { MachinesSection } from './MachinesSection';
import { PhoneSection } from './PhoneSection';
import { SharedProjectsSection } from './SharedProjectsSection';
import { useSettingsStore } from './settings-store';
import { SpecStorySection } from './SpecStorySection';
import './settings.css';

type SectionId =
  | 'general'
  | 'agents'
  | 'keyboard'
  | 'launch-defaults'
  | 'specstory'
  | 'diagnostics'
  | 'appearance'
  | 'machines'
  | 'project-line'
  | 'arch'
  | 'phone'
  | 'shared-projects';

/**
 * A rail entry wears either a codicon, which is what app chrome uses, or a
 * bundled brand SVG for the one section named after a product. Keeping both
 * in one union is why the rail no longer hardcodes Codicon.
 */
type RailIcon = { codicon: string } | { svg: string };

/** The rail's groups (Phase 378.2): one, and it is no section. */
export type RailGroupId = 'remote-access';

/** Each group's label, drawn upper case by the stylesheet, as the house group labels are. */
export const RAIL_GROUPS: Readonly<Record<RailGroupId, string>> = {
  'remote-access': 'Remote Access'
};

/** One rail row: its section, its label, its mark, and the group it is drawn in, if any. */
export interface RailSection {
  id: SectionId;
  label: string;
  icon: RailIcon;
  group?: RailGroupId;
}

/**
 * The rail, in the order it is drawn.
 *
 * Exported so `__tests__/settings-sections.test.ts` reads this array rather
 * than a copy of it. Diagnostics is last and a test holds it there, and since
 * Phase 378.2 the test holds the Remote Access group too.
 */
export const SECTIONS: RailSection[] = [
  { id: 'general', label: 'General', icon: { codicon: 'settings-gear' } },
  { id: 'agents', label: 'Agents', icon: { codicon: 'hubot' } },
  { id: 'keyboard', label: 'Keyboard', icon: { codicon: 'keyboard' } },
  {
    id: 'launch-defaults',
    label: 'Launch defaults',
    icon: { codicon: 'rocket' }
  },
  // Phase 15. Last on the rail: it is the newest section and the least often
  // visited, and inserting it mid-list would move four items people already
  // know the position of.
  //
  // Phase 18.5 replaced the `cloud` codicon here with SpecStory's book. The
  // old glyph was ambiguous, because `cloud` already means "this branch is on
  // a remote" at scm/ref-badges.tsx and scm/BranchesView.tsx. Those two sites
  // keep `cloud`, which is the right glyph there. The book is a solid slab and
  // carries about 2.4 times the ink of the codicons beside it, measured in
  // docs/research/30 §4.5. It ships at the house scale anyway, because it is a
  // brand mark rather than UI furniture, and because this entry sits at the
  // end of the rail. §4.5 also records a 22-of-24 inset variant if review ever
  // judges the weight too heavy.
  { id: 'specstory', label: 'SpecStory', icon: { svg: specstorySvg } },
  // Phase 62 appended this one. A new section is appended rather than
  // inserted, because inserting it mid-list would move entries people already
  // know the position of. Since Phase 87 it is appended BEFORE Diagnostics,
  // which `__tests__/settings-sections.test.ts` pins in last place.
  { id: 'appearance', label: 'Appearance', icon: { codicon: 'symbol-color' } },
  // Phase 68 appended Machines here, after Appearance. Phase 378.2 moved it
  // into the Remote Access group below Phone, the one row that moved.
  //
  // Phase 138 appended this one, under the same rule as Appearance and
  // Machines, and before Diagnostics, which the test pins last. The
  // `comment` glyph, because the one thing this section decides is who writes
  // a sentence. It is not `hubot`, which already means an agent row under
  // Agents, and it is not `sparkle`, which would promise more than one line.
  // Phase 138.1 renamed the LABEL to the name of the feature a person knows,
  // which is the View menu's own row. The section id stays `project-line`,
  // because an id is not user facing and moving one buys nothing.
  { id: 'project-line', label: 'Catch Me Up', icon: { codicon: 'comment' } },
  // Phase 158 appended this one, under the same rule as the sections above,
  // and before Diagnostics, which the test pins last. The `circuit-board`
  // glyph, because that is the mark the Architecture view already wears in
  // the activity bar and the View menu, and the one thing this section
  // decides is who fills in that view's contract.
  { id: 'arch', label: 'Architecture', icon: { codicon: 'circuit-board' } },
  // Phase 35 put Diagnostics in the middle and Phase 87 moved it to the end,
  // because it is the section a person opens when something is wrong rather
  // than when they are setting something up. Phase 379.4 moved it here, last
  // of the rows in no group, at his word, because sitting under the Remote
  // Access group it read as one of the group's rows. A new section in no group
  // is appended before it; `__tests__/settings-sections.test.ts` holds it here.
  { id: 'diagnostics', label: 'Diagnostics', icon: { codicon: 'output' } },
  // Phase 316.1 appended this one, before Diagnostics, which was last then;
  // since Phase 379.4 it is the Remote Access group's first row. The `device-mobile`
  // glyph, because the section is about the phone and nothing else in Tortie
  // draws that mark, so it cannot be read as pointing somewhere else. It is
  // the one section a menu row opens straight to: Tortie → Pair a Phone…
  // loads this window at `#phone` (`sectionFromHash` below).
  { id: 'phone', label: 'Phone', icon: { codicon: 'device-mobile' }, group: 'remote-access' },
  // PHASE 378.2: THE REMOTE ACCESS GROUP. Since Phase 379.4 Phone is its
  // first row and the group ends the rail: three rows, each a way another
  // device reaches this Mac's work or this Mac reaches another's, and each
  // page unchanged.
  //
  // Phase 68 appended Machines (after Appearance until Phase 378.2 moved it
  // here). The `vm` glyph, not `server` and not `remote`. A machine here is
  // another computer a person owns and signs in to as themselves, which is
  // what that glyph draws. `remote` already means "this branch is on a
  // remote" everywhere else in this app.
  { id: 'machines', label: 'Machines', icon: { codicon: 'vm' }, group: 'remote-access' },
  // Phase 378 appended Shared Projects directly after Phone, where it still
  // sits, now inside the group; its page turns the connection on where it is
  // (Phase 378.2), so it no longer sends a person to Phone. The
  // `organization` glyph: people sharing one thing, which no other surface in
  // Tortie draws, so it points nowhere else.
  {
    id: 'shared-projects',
    label: 'Shared Projects',
    icon: { codicon: 'organization' },
    group: 'remote-access'
  },
  // Phase 181 appended a Usage section here and Phase 181.1 took it away
  // again the next day, at the operator's word. The meters are a group inside
  // Agents now, in ./UsageGroup.tsx, because that tab is where a person
  // already goes to decide what an agent is and does. There is no rail row to
  // replace, no menu row and no chord: Settings never deep linked to a
  // section, so Agents is the only door and it is the one that opens.
];

/**
 * The section a location hash names, or null (Phase 316.1).
 *
 * Settings never deep linked to a section before this phase. Tortie → Pair a
 * Phone… is the first door that opens one directly, and main does it by
 * loading this window at `#phone`. Only an id already on the rail is read, so
 * a hash can choose among the sections and can never make one.
 */
export function sectionFromHash(hash: string): SectionId | null {
  const id = hash.startsWith('#') ? hash.slice(1) : hash;
  return SECTIONS.find((s) => s.id === id)?.id ?? null;
}

/** The window's own location hash, or '' where there is no window. */
function locationHash(): string {
  return (globalThis as { location?: Location }).location?.hash ?? '';
}

/** A run of rail rows drawn together: a group's, or rows in no group (`group` null). */
export interface RailRun {
  group: RailGroupId | null;
  sections: RailSection[];
}

/**
 * The rail's runs, in order (Phase 378.2, D2): consecutive rows of one group
 * make one run, and so do consecutive rows of none. Pure, so a test reads the
 * rail's shape from the very list the window draws.
 */
export function railRuns(sections: readonly RailSection[]): RailRun[] {
  const runs: RailRun[] = [];
  for (const section of sections) {
    const group = section.group ?? null;
    const last = runs[runs.length - 1];
    if (last !== undefined && last.group === group) last.sections.push(section);
    else runs.push({ group, sections: [section] });
  }
  return runs;
}

export interface SettingsRailProps {
  sections: readonly RailSection[];
  /** The section drawn now: its row is marked active and `aria-current`. */
  active: SectionId;
  onSelect(id: SectionId): void;
  /** ↑↓ on the rail, handed in. */
  onKeyDown(e: React.KeyboardEvent): void;
}

/**
 * The rail as drawn, from props alone (Phase 378.2, D2). A run in a group is
 * drawn inside one element with `role="group"`, labelled by its group's label;
 * every row is the button it always was.
 */
export function SettingsRail({ sections, active, onSelect, onKeyDown }: SettingsRailProps): React.JSX.Element {
  const row = (s: RailSection): React.JSX.Element => (
    <button
      key={s.id}
      type="button"
      className={`set-nav-item${active === s.id ? ' active' : ''}`}
      aria-current={active === s.id ? 'page' : undefined}
      onClick={() => onSelect(s.id)}
    >
      {'svg' in s.icon ? (
        <InlineSvg svg={s.icon.svg} size={16} />
      ) : (
        <Codicon name={s.icon.codicon} size="lg" />
      )}
      {s.label}
    </button>
  );
  return (
    <nav className="set-nav" aria-label="Settings sections" onKeyDown={onKeyDown}>
      {railRuns(sections).map((run) => {
        if (run.group === null) return run.sections.map(row);
        const labelId = `set-nav-group-${run.group}`;
        return (
          <div
            key={run.group}
            className="set-nav-group"
            role="group"
            aria-labelledby={labelId}
            data-settings-group={run.group}
          >
            <div id={labelId} className="set-nav-group-label">
              {RAIL_GROUPS[run.group]}
            </div>
            {run.sections.map(row)}
          </div>
        );
      })}
    </nav>
  );
}

export function SettingsApp(): React.JSX.Element {
  const [section, setSectionState] = useState<SectionId>(
    () => sectionFromHash(locationHash()) ?? 'general'
  );

  // The hash follows the rail, so a later `#phone` from the menu is always a
  // change the page hears, even when the person had been on Phone before.
  // `replaceState` is a same-document history write: it is not a navigation,
  // and the trusted-window policy's navigation lock never sees it.
  const setSection = (next: SectionId): void => {
    setSectionState(next);
    try {
      history.replaceState(null, '', `#${next}`);
    } catch {
      // No history in this context. The rail still moves.
    }
  };
  const init = useSettingsStore((s) => s.init);
  const ensureScan = useSettingsStore((s) => s.ensureScan);
  const available = useSettingsStore((s) => s.available);

  // Phase 164. Settings is a surface that draws from the agent scan, in its
  // General, Agents, Launch defaults, Keyboard, SpecStory and machine pages,
  // and this is the one mount they all sit under, so the scan is asked for
  // here once rather than in each section.
  useEffect(() => {
    init();
    ensureScan();
  }, [init, ensureScan]);

  // Phase 316.1. A menu row that asks for a section while this window is
  // already open moves the hash, and the page follows it.
  useEffect(() => {
    const onHash = (): void => {
      const next = sectionFromHash(locationHash());
      if (next !== null) setSectionState(next);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const idx = SECTIONS.findIndex((s) => s.id === section);
  const onNavKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const next =
      SECTIONS[
        (idx + (e.key === 'ArrowDown' ? 1 : -1) + SECTIONS.length) %
          SECTIONS.length
      ];
    if (next) {
      setSection(next.id);
      // Keep focus with the active tab so ↑↓ keeps working.
      requestAnimationFrame(() => {
        document
          .querySelector<HTMLButtonElement>('.set-nav-item.active')
          ?.focus();
      });
    }
  };

  if (!available) {
    return (
      <div className="set-shell">
        <div className="set-content">
          <h1 className="set-title">Settings</h1>
          <div className="set-card">
            <div className="set-empty-line">
              Settings are not available in this build — quit and reopen Tortie;
              if this keeps happening, reinstall it.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="set-shell">
      <SettingsRail sections={SECTIONS} active={section} onSelect={setSection} onKeyDown={onNavKeyDown} />
      <main className="set-content">
        {section === 'general' ? <GeneralSection /> : null}
        {section === 'agents' ? <AgentsSection /> : null}
        {section === 'keyboard' ? <KeyboardSection /> : null}
        {section === 'launch-defaults' ? <LaunchDefaultsSection /> : null}
        {section === 'specstory' ? <SpecStorySection /> : null}
        {section === 'diagnostics' ? <DiagnosticsSection /> : null}
        {section === 'appearance' ? <AppearanceSection /> : null}
        {section === 'machines' ? <MachinesSection /> : null}
        {section === 'project-line' ? <FoldSection /> : null}
        {section === 'arch' ? <ArchSection /> : null}
        {section === 'phone' ? <PhoneSection /> : null}
        {section === 'shared-projects' ? <SharedProjectsSection /> : null}
      </main>
    </div>
  );
}
