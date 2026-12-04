/**
 * Phase 379.1: with Skip all permissions sealed, the setup sheet is the
 * parent's, byte for byte (build/p3791/SPEC.md D7, §6 rows UF1 to UF7). Every
 * title begins with its row id.
 *
 * His standing ruling: a person with Skip all permissions sealed sees exactly
 * what the parent shows them. The fixture beside this file,
 * `fixtures/p3791-ready-face.json`, is the markup the UNTOUCHED tree drew: this
 * file was written first and run over the parent's code (`3a493fcf`, its
 * `SetupSheet.tsx` sha256 b9fcc9b8…57b3 and `RuleSheet.tsx` 3cae7176…5683)
 * before any line of the phase changed, and its output recorded (the spec's
 * order, §6). It holds every face a sealed person meets:
 *
 * - UF1, SETTING UP: the Code row running at 62 %, keys waiting, and Hide.
 * - UF2, READY, before main's review answered: the line, Review and Start off.
 * - UF3, READY: the line, Review, Later, Start.
 * - UF4, REVIEWING: the rules files and the key names drawn under the rows.
 * - UF5, BUSY: a Start in flight.
 * - UF6 and UF7, REFUSED by a rule or by names that moved since the sheet read
 *   them: main's sentence takes the line's place and Review stays.
 *
 * ONE FILE, BOTH TREES. The parent's setup carries `refusal` and its view takes
 * `openLaunchDefaults` and `onOpenLaunchDefaults`; this phase's setup carries
 * `line` and its view takes neither. Each setup here carries both trees' fields
 * and the props carry both trees' props, through a cast: vitest does not check
 * types and the cast keeps `tsc` quiet, so the very same file draws under the
 * parent and under this phase. A sealed person's setup holds main's line once
 * every row Start needs is done (`setup.ts`'s `startLineOf`), and none while a
 * row still runs, so UF1's `line` is null as main answers it.
 *
 * THE FIXTURE IS WRITTEN ONLY ON PURPOSE: `P3791_WRITE_FACE=<path>` names a file
 * OUTSIDE the repository, the markup is written there, and a person copies it
 * in. No battery sets it, and a path inside the repository is refused, so a run
 * can never rewrite the truth it is held to.
 *
 * The vitest environment is node: the view is read as static markup from
 * react-dom/server. Its handlers are not markup, so each is a no-op. Every name
 * is invented, and every row is composed in main's words with fixed times.
 */

import { existsSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import type { SharedRulesReview, SharedSetup, SharedSetupRow } from '@shared/ipc';

// The app store reads window, localStorage and document while zustand builds
// its first state, so they exist before any module under test is imported (the
// setup sheets' own test does the same). No bridge member is drawn by the view.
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

const setupSheet = await import('../SetupSheet');

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../../../..');
const FIXTURE = join(HERE, 'fixtures', 'p3791-ready-face.json');

const noop = (): void => undefined;

// ---------------------------------------------------------------------------
// The faces, in main's words (the setup sheets' own fixtures)
// ---------------------------------------------------------------------------

const MAC = 'mac';
/** Main's ready line when the argv Start would hand holds Skip all permissions (D3). */
const SEALED_LINE = 'Starts without permission prompts.';

const row = (
  id: SharedSetupRow['id'],
  state: SharedSetupRow['state'],
  label: string,
  detail: string,
  percent: number | null = null,
  sub: string | null = null
): SharedSetupRow => ({ id, state, label, detail, percent, sub });

/** A setup carrying both trees' fields: the parent's `refusal` (null: sealed) and this phase's `line`. */
function sealedSetup(fields: Omit<SharedSetup, 'line'> & { line: string | null }): SharedSetup {
  return { ...fields, refusal: null } as unknown as SharedSetup;
}

const SETTING_UP = sealedSetup({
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
});

const READY = sealedSetup({
  joinId: '0123456789abcdef',
  name: 'p1',
  from: MAC,
  folder: '/Users/someone/p1',
  rows: [
    row('joined', 'done', `Joined ${MAC}`, '16:02'),
    row('folder', 'done', 'Shared folder', 'rules 13 · 1 phase held'),
    row('remote', 'done', 'example.invalid', 'can read'),
    row('code', 'done', 'Code', '~/p1'),
    row('keys', 'done', 'Keys', `6 from ${MAC}, sealed`),
    row('claude', 'done', 'Claude Code', '2.4.11')
  ],
  ready: true,
  started: false,
  line: SEALED_LINE
});

const REVIEW: SharedRulesReview = {
  joinId: '0123456789abcdef',
  from: MAC,
  version: 'f'.repeat(64),
  files: [
    { path: 'rules/a.md', before: null, after: 'one\n' },
    { path: 'rules/shapes/build.js', before: null, after: 'const x = 1;\n' }
  ],
  keyNames: ['P379A_API_KEY', 'P379B_TOKEN']
};

type ViewProps = Parameters<typeof setupSheet.SetupSheetView>[0];

/** Both trees' props: this phase's, and the parent's two Launch defaults props beside them. */
function draw(over: { setup: SharedSetup; review?: SharedRulesReview | null; reviewing?: boolean; busy?: boolean; refused?: string | null }): string {
  const props = {
    setup: over.setup,
    review: over.review ?? null,
    reviewing: over.reviewing ?? false,
    busy: over.busy ?? false,
    refused: over.refused ?? null,
    openLaunchDefaults: false,
    onHide: noop,
    onLater: noop,
    onReview: noop,
    onStart: noop,
    onOpenLaunchDefaults: noop
  } as unknown as ViewProps;
  return renderToStaticMarkup(<setupSheet.SetupSheetView {...props} />);
}

/** Every face a person with Skip all permissions sealed meets, keyed by row id. */
function drawn(): Record<string, string> {
  return {
    UF1: draw({ setup: SETTING_UP }),
    UF2: draw({ setup: READY }),
    UF3: draw({ setup: READY, review: REVIEW }),
    UF4: draw({ setup: READY, review: REVIEW, reviewing: true }),
    UF5: draw({ setup: READY, review: REVIEW, busy: true }),
    UF6: draw({ setup: READY, review: REVIEW, refused: `${MAC} changed a rule.` }),
    UF7: draw({ setup: READY, review: REVIEW, refused: `${MAC} sent 2 new keys.` })
  };
}

// ---------------------------------------------------------------------------
// The drawing, the fixture, and (on purpose only) its writing
// ---------------------------------------------------------------------------

const DRAWN = drawn();

/** True when `path` is the repository or anything under it, read by real path. */
function insideRepository(path: string): boolean {
  const root = realpathSync(ROOT);
  const dir = existsSync(dirname(path)) ? realpathSync(dirname(path)) : resolve(dirname(path));
  return dir === root || dir.startsWith(`${root}/`);
}

const WRITE = process.env['P3791_WRITE_FACE'] ?? '';
if (WRITE !== '') {
  if (!isAbsolute(WRITE) || insideRepository(WRITE)) {
    throw new Error(`P3791_WRITE_FACE names ${WRITE}; the fixture is written OUTSIDE the repository and copied in by a person, never over itself`);
  }
  writeFileSync(WRITE, `${JSON.stringify(DRAWN, null, 2)}\n`);
}

const FIXED: Record<string, string> | null = existsSync(FIXTURE) ? (JSON.parse(readFileSync(FIXTURE, 'utf8')) as Record<string, string>) : null;

const NAMES: Readonly<Record<string, string>> = {
  UF1: 'setting up, the Code row at 62 %',
  UF2: 'ready, before main’s review answered',
  UF3: 'ready',
  UF4: 'reviewing, the rules and the key names drawn',
  UF5: 'busy, a Start in flight',
  UF6: 'refused: a rule moved since the sheet read it',
  UF7: 'refused: two names arrived since the sheet read them'
};

describe('UF: with Skip all permissions sealed, every face of the setup sheet is the parent’s', () => {
  it('UF: the fixture holds exactly the faces this file draws, recorded from the untouched tree', () => {
    expect(FIXED, 'fixtures/p3791-ready-face.json is missing').not.toBeNull();
    expect(Object.keys(FIXED ?? {}).sort()).toEqual(Object.keys(DRAWN).sort());
    // The sealed line is on every ready face that has no refusal, once, as the parent drew it.
    for (const id of ['UF2', 'UF3', 'UF4', 'UF5']) expect(FIXED?.[id]?.split(`>${SEALED_LINE}<`).length, id).toBe(2);
    for (const id of ['UF1', 'UF6', 'UF7']) expect(FIXED?.[id], id).not.toContain(SEALED_LINE);
  });
  for (const id of Object.keys(DRAWN)) {
    it(`${id}: ${NAMES[id] ?? id}, byte for byte`, () => {
      expect(DRAWN[id]).toBe(FIXED?.[id]);
    });
  }
});
