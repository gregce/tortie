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

/**
 * The rail, in the order it is drawn.
 *
 * Exported so `__tests__/settings-sections.test.ts` reads this array rather
 * than a copy of it. Diagnostics is last and a test holds it there.
 */
export const SECTIONS: { id: SectionId; label: string; icon: RailIcon }[] = [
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
  // Phase 68 appended this one, under the same rule as Appearance above, and
  // since Phase 87 it is appended before Diagnostics rather than at the end.
  // The `vm` glyph, not `server` and not `remote`. A machine here is another
  // computer a person owns and signs in to as themselves, which is what that
  // glyph draws. `remote` already means "this branch is on a remote"
  // everywhere else in this app.
  { id: 'machines', label: 'Machines', icon: { codicon: 'vm' } },
  // Phase 138 appended this one, under the same rule as Appearance and
  // Machines above, and before Diagnostics, which the test pins last. The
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
  // Phase 316.1 appended this one, under the same rule as the sections above,
  // and before Diagnostics, which the test pins last. The `device-mobile`
  // glyph, because the section is about the phone and nothing else in Tortie
  // draws that mark, so it cannot be read as pointing somewhere else. It is
  // the one section a menu row opens straight to: Tortie → Pair a Phone…
  // loads this window at `#phone` (`sectionFromHash` below).
  { id: 'phone', label: 'Phone', icon: { codicon: 'device-mobile' } },
  // Phase 378 appended this one, under the same rule as the sections above,
  // and before Diagnostics, which the test pins last. Directly after Phone,
  // because a share rides the phone door and its page sends a person there
  // when the door is off. The `organization` glyph: people sharing one thing,
  // which no other surface in Tortie draws, so it points nowhere else.
  {
    id: 'shared-projects',
    label: 'Shared Projects',
    icon: { codicon: 'organization' }
  },
  // Phase 181 appended a Usage section here and Phase 181.1 took it away
  // again the next day, at the operator's word. The meters are a group inside
  // Agents now, in ./UsageGroup.tsx, because that tab is where a person
  // already goes to decide what an agent is and does. There is no rail row to
  // replace, no menu row and no chord: Settings never deep linked to a
  // section, so Agents is the only door and it is the one that opens.
  // Phase 35 put this here for the reason SpecStory above gives, being that it
  // was the newest section and the least often visited. Phase 87 moved it to
  // the end and it now sits last on purpose. Diagnostics is the one section a
  // person opens when something is wrong rather than when they are setting
  // something up, so it belongs after the sections they came for.
  // `__tests__/settings-sections.test.ts` holds it in last place, and a new
  // section is appended before it rather than after it.
  { id: 'diagnostics', label: 'Diagnostics', icon: { codicon: 'output' } }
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
      <nav
        className="set-nav"
        aria-label="Settings sections"
        onKeyDown={onNavKeyDown}
      >
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`set-nav-item${section === s.id ? ' active' : ''}`}
            aria-current={section === s.id ? 'page' : undefined}
            onClick={() => setSection(s.id)}
          >
            {'svg' in s.icon ? (
              <InlineSvg svg={s.icon.svg} size={16} />
            ) : (
              <Codicon name={s.icon.codicon} size="lg" />
            )}
            {s.label}
          </button>
        ))}
      </nav>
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
        {section === 'shared-projects' ? (
          <SharedProjectsSection onOpenPhone={() => setSection('phone')} onOpenLaunchDefaults={() => setSection('launch-defaults')} />
        ) : null}
      </main>
    </div>
  );
}
