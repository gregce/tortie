/**
 * Phase 378.2: what this phase must NOT move, held byte for byte (build/p3782/
 * SPEC.md §6 rows U1 to U3, D4, D7, D12). Every title begins with its row id.
 *
 * The fixture beside this file, `fixtures/p3782-unchanged.json`, is the markup
 * the UNTOUCHED tree drew: this file was written first, run over the parent's
 * code before any line of the phase changed, and its output recorded (the
 * spec step's order, §6). It holds:
 *
 * - U1, THE PHONE PAGE: `PhoneView` over every face its steps, its pair card
 *   and its rows draw. Phase 378.2 moves the step bodies' loop and pieces into
 *   `DoorStepPieces` and the return, the confirm call and the switch call into
 *   three exports (D4); none of that may move a drawn byte.
 * - U2, SETTINGS, SHARED PROJECTS WITH THE DOOR ON: the parent's page, because
 *   the connection is drawn only while the door is off (D7).
 * - U3, THE SHARE SHEET WITH THE DOOR ON: the parent's faces before and after
 *   the press, a refused draft that names its project, and Orchestrator's
 *   faces (D7, D8: only a draft that names no project gains the name).
 *
 * PHASE 380 MOVES U2 AND U3 ON PURPOSE (build/p380/SPEC.md D17, D18): the
 * drawn markup is compared with the parent's markup with exactly that phase's
 * moves applied (`pageAt380`, `sheetAt380`), and the fixture stays the
 * parent's truth, unrewritten.
 *
 * THE FIXTURE IS WRITTEN ONLY ON PURPOSE: `P3782_WRITE_UNCHANGED=<path>` names
 * a file OUTSIDE the repository, the markup is written there, and a person
 * copies it in. No battery sets it, and a path inside the repository is
 * refused, so a run can never rewrite the truth it is held to.
 *
 * THE CLOCK. Every time a view draws in local words (`Joined today at 16:02`,
 * `Link open until Thu 16:02`) is built from LOCAL date parts, as Phase 378's
 * surfaces test builds them, so the markup is the same in every time zone.
 * Every other number is fixed. Every path and name is invented.
 *
 * The vitest environment is node: the views are read as static markup from
 * react-dom/server. Their handlers are not markup, so each is a no-op here.
 */

import { existsSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import type {
  PocketPairingOffer,
  PocketPairingView,
  SharedJoin,
  SharedJoinedMac,
  SharedOpenInvite,
  SharedOwnerStatus,
  SharedShareDraft
} from '@shared/ipc';
// U1's statuses, shared with the connection test (row C5) so the two read the
// very same ones (the integrator's extraction of a copy both files carried).
import { AGREED, LINES, NAME, NOW, READY, U1_STATUSES, phoneViewProps, st } from './p3782-statuses';

// The Settings store behind the env picker reads window, localStorage and
// document while zustand builds its first state, so they exist before any
// module under test is imported (Phase 378's and 379's surfaces tests do the
// same). No bridge member is drawn by a view, so none is given.
vi.stubGlobal('window', {
  innerWidth: 1440,
  addEventListener() {},
  removeEventListener() {},
  setTimeout,
  clearTimeout,
  gmux: {}
});
vi.stubGlobal('localStorage', {
  getItem: () => null,
  setItem() {},
  removeItem() {}
});
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  documentElement: { style: { setProperty() {} } },
  querySelector: () => null,
  addEventListener() {},
  removeEventListener() {}
});

const phone = await import('../PhoneSection');
const shared = await import('../SharedProjectsSection');
const share = await import('../../sharing/ShareSheet');

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../../../..');
const FIXTURE = join(HERE, 'fixtures', 'p3782-unchanged.json');

const noop = (): void => undefined;

// ---------------------------------------------------------------------------
// U1's statuses: every face the Phone page draws (`./p3782-statuses.ts`), and
// the pairing faces, which are this file's alone
// ---------------------------------------------------------------------------

/**
 * The code's own expiry, the number its QR encodes, written as the instant it was when the fixture was made:
 * NOW + 170 s on a Mac in America/New_York. NOW is a LOCAL time (it keeps every drawn clock the same in any
 * timezone), so `NOW + 170_000` here encoded another number on the gates lane, which runs in UTC, and the QR
 * drew other modules (gates run 47312772180). `expiresAt` stays relative to NOW, as the countdown reads it.
 */
const OFFER_ENCODED_EXPIRY = 1_796_338_970_000;
const OFFER: PocketPairingOffer = { payload: JSON.stringify({ v: 3, h: NAME, p: 8443, fp: 'A'.repeat(43), e: OFFER_ENCODED_EXPIRY }), expiresAt: NOW + 170_000 };
const WAITING_VIEW: PocketPairingView = { state: 'waiting', expiresAt: OFFER.expiresAt, label: null, fingerprint: null, lines: [], hash: null, warning: '' };
const PRESENTED_VIEW: PocketPairingView = {
  state: 'presented',
  expiresAt: NOW + 60_000,
  label: 'iPhone of someone',
  fingerprint: 'ABCD EFGH IJKL MNOP QRST UVWX',
  lines: [...LINES.slice(0, 3), 'Allows "iPhone of someone", key ABCD, to reach every session'],
  hash: 'b'.repeat(64),
  warning: 'Only allow a phone you hold.'
};

type PhoneProps = Parameters<typeof phone.PhoneView>[0];

function drawPhone(over: Partial<PhoneProps>): string {
  return renderToStaticMarkup(<phone.PhoneView {...phoneViewProps(over)} />);
}

/** What a face needs beyond its status: the check's age, a notice. */
const U1_EXTRA: Readonly<Record<string, Partial<PhoneProps>>> = {
  'published-naming': { nameAgeMs: 3_000 },
  'set-up': { notice: { text: 'Paired with iPhone of someone.', phoneId: 'ph-1' } }
};

/** The faces that are a pairing's, the page with no bridge, and a refused press: never a connection's. */
const U1_PAIRING: Readonly<Record<string, Partial<PhoneProps>>> = {
  showing: { status: st({ ...READY, ...AGREED, state: 'listening', pairable: true, nameCheck: 'confirmed' }), offer: OFFER, view: WAITING_VIEW, wished: true },
  match: { status: st({ ...READY, ...AGREED, state: 'listening', pairable: true, nameCheck: 'confirmed' }), offer: OFFER, view: PRESENTED_VIEW },
  'no-bridge': { supported: false },
  'refused-press': { status: st({ state: 'off' }), error: 'Tailscale on this Mac is signed out. Sign in, then try again.' }
};

function drawnU1(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [name, status] of Object.entries(U1_STATUSES)) out[name] = drawPhone({ status, ...(U1_EXTRA[name] ?? {}) });
  for (const [name, props] of Object.entries(U1_PAIRING)) out[name] = drawPhone(props);
  return out;
}

// ---------------------------------------------------------------------------
// U2: Settings, Shared Projects, with the door on
// ---------------------------------------------------------------------------

const FOLDER = '/Users/someone/p1';
const OTHER = '/Users/someone/p2';
const JOINED_AT = new Date(2026, 11, 3, 16, 2).getTime();
const ENDS = new Date(2026, 11, 3, 17, 30).getTime();
const ON: SharedOwnerStatus = { doorOn: true, reachable: NAME, macs: [], invites: [] };
const MAC: SharedJoinedMac = { device: 'dev-1', label: 'Studio', folder: FOLDER, name: 'p1', level: 'read', joinedAt: JOINED_AT };
const INVITE: SharedOpenInvite = { id: 'inv-1', folder: FOLDER, name: 'p1', end: ENDS };
const ORCH_MAC: SharedJoinedMac = { device: 'dev-2', label: 'Laptop', folder: OTHER, name: 'p2', level: 'read-write', joinedAt: JOINED_AT, flavor: 'orchestrator', keysSent: 2 };
const ORCH_INVITE: SharedOpenInvite = { id: 'inv-2', folder: OTHER, name: 'p2', end: ENDS, flavor: 'orchestrator' };
const JOIN: SharedJoin = { id: 'j-1', name: 'p3', folder: '/Users/someone/joined/p3', from: 'Studio', open: true, answering: true, level: 'read' };
const ORCH_JOIN: SharedJoin = { id: 'j-2', name: 'p4', folder: '/Users/someone/joined/p4', from: 'Studio', open: true, answering: true, level: 'read', flavor: 'orchestrator', give: 'read' };

type PageProps = Parameters<typeof shared.SharedProjectsView>[0];

function drawPage(over: Partial<PageProps>): string {
  return renderToStaticMarkup(
    <shared.SharedProjectsView
      status={ON}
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
      {...over}
    />
  );
}

function drawnU2(): Record<string, string> {
  return {
    nothing: drawPage({}),
    'one-mac-one-link': drawPage({ status: { ...ON, macs: [MAC], invites: [INVITE] }, copied: 'inv-1' }),
    orchestrator: drawPage({
      status: { ...ON, macs: [MAC, ORCH_MAC], invites: [INVITE, ORCH_INVITE], folders: [{ folder: OTHER, line: 'The rules file did not read.' }] },
      keys: { [OTHER]: { chosen: ['A_KEY', 'B_KEY'], offered: 12, sentTo: 1 } },
      notes: { [OTHER]: 'Sent 2 keys to Laptop.' }
    }),
    joined: drawPage({
      joins: [JOIN, ORCH_JOIN],
      setups: { 'j-2': { joinId: 'j-2', name: 'p4', from: 'Studio', folder: ORCH_JOIN.folder, rows: [], ready: false, started: false, line: null } },
      notes: { 'j-2': 'Studio has not answered yet.' }
    }),
    busy: drawPage({ status: { ...ON, macs: [MAC], invites: [INVITE] }, busy: true })
  };
}

// ---------------------------------------------------------------------------
// U3: the share sheet, with the door on
// ---------------------------------------------------------------------------

const SESSIONS_LINE = 'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1).';
const ORCHESTRATOR_LINE = 'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1) and use its shared folder.';
const DETAILS = [`Publishes this Mac at ${NAME}:10000`, 'Allows "iPhone of someone", key AAAA, to reach every session'];
const DRAFT: SharedShareDraft = { draft: 'd-1', line: SESSIONS_LINE, details: DETAILS, hash: 'h-1', name: 'p1', folder: FOLDER, refusal: null };
const ORCH_DRAFT: SharedShareDraft = { ...DRAFT, draft: 'd-2', line: ORCHESTRATOR_LINE, hash: 'h-2', flavor: 'orchestrator', folderLine: null };
const LINK = 'tortie://join?v=3&h=bWFj&p=10000&fp=A&dk=B&dx=C&ps=D&e=1800000000000';
const MADE = { link: LINK, invite: 'i-1' };

type SheetProps = Parameters<typeof share.ShareSheetView>[0];

function drawSheet(over: Partial<SheetProps>): string {
  return renderToStaticMarkup(
    <share.ShareSheetView
      name="p1"
      status={ON}
      draft={DRAFT}
      made={null}
      error={null}
      busy={false}
      copied={false}
      onClose={noop}
      onMakeLink={noop}
      onCopy={noop}
      onCancelInvite={noop}
      {...over}
    />
  );
}

function drawnU3(): Record<string, string> {
  return {
    unread: drawSheet({ status: null, draft: null }),
    before: drawSheet({}),
    'before-busy': drawSheet({ busy: true }),
    after: drawSheet({ made: MADE }),
    'after-copied': drawSheet({ made: MADE, copied: true }),
    'refused-p1': drawSheet({ draft: { ...DRAFT, refusal: 'Eight invites are open. Cancel one first.' } }),
    'made-refused': drawSheet({ error: 'The door holds no more devices. Remove one first.' }),
    'orchestrator-next': drawSheet({ mode: 'orchestrator', draft: ORCH_DRAFT, folder: { face: 'next' } }),
    'orchestrator-asking': drawSheet({ mode: 'orchestrator', draft: DRAFT }),
    'orchestrator-running': drawSheet({ mode: 'orchestrator', draft: ORCH_DRAFT, made: MADE, folder: { face: 'running' } }),
    'orchestrator-done': drawSheet({ mode: 'orchestrator', draft: ORCH_DRAFT, made: MADE, folder: { face: 'done' } }),
    'orchestrator-warn': drawSheet({ mode: 'orchestrator', draft: { ...ORCH_DRAFT, folderLine: 'The rules file did not read.' }, folder: { face: 'warn', line: 'The rules file did not read.' } }),
    'orchestrator-failed': drawSheet({ mode: 'orchestrator', draft: ORCH_DRAFT, made: MADE, folder: { face: 'failed', line: 'not made' } })
  };
}

// ---------------------------------------------------------------------------
// The drawing, the fixture, and (on purpose only) its writing
// ---------------------------------------------------------------------------

const DRAWN = { U1: drawnU1(), U2: drawnU2(), U3: drawnU3() };

/** True when `path` is the repository or anything under it, read by real path. */
function insideRepository(path: string): boolean {
  const root = realpathSync(ROOT);
  const dir = existsSync(dirname(path)) ? realpathSync(dirname(path)) : resolve(dirname(path));
  return dir === root || dir.startsWith(`${root}/`);
}

const WRITE = process.env['P3782_WRITE_UNCHANGED'] ?? '';
if (WRITE !== '') {
  if (!isAbsolute(WRITE) || insideRepository(WRITE)) {
    throw new Error(`P3782_WRITE_UNCHANGED names ${WRITE}; the fixture is written OUTSIDE the repository and copied in by a person, never over itself`);
  }
  writeFileSync(WRITE, `${JSON.stringify(DRAWN, null, 2)}\n`);
}

type Fixture = Record<'U1' | 'U2' | 'U3', Record<string, string>>;
const FIXED: Fixture | null = existsSync(FIXTURE) ? (JSON.parse(readFileSync(FIXTURE, 'utf8')) as Fixture) : null;

function rowsOf(row: 'U1' | 'U2' | 'U3'): string[] {
  return Object.keys(DRAWN[row]);
}

/**
 * MOVED BY PHASE 380 (build/p380/SPEC.md D17, D18): the parent's markup with
 * exactly Phase 380's moves applied, read from the parent's own bytes and
 * never from the code under test. The fixture is the parent's truth and is not
 * rewritten. ON THE PAGE: the glyph line under the title taken out, and its
 * mark, wrapped with `Claude Code sessions only` as hover and name, after the
 * label of every Mac and link row (none of these statuses says `everyAgent`).
 * ON THE SHARE SHEET: a Sessions draft's line drawn with no mark.
 */
const PARENT_GLYPH = /<p class="sharing-glyph-line set-shared-glyph">(<span class="gmux-icon sharing-glyph"[^>]*>[\s\S]*?<\/span>)<span>Claude Code sessions only<\/span><\/p>/;
function pageAt380(parent: string): string {
  const glyph = PARENT_GLYPH.exec(parent);
  if (glyph === null) throw new Error('the parent page drew no glyph line');
  const mark = `<span class="set-shared-claude" role="img" title="Claude Code sessions only" aria-label="Claude Code sessions only">${glyph[1] ?? ''}</span>`;
  return parent
    .replace(glyph[0], '')
    .replace(/(data-shared-(?:device|invite)="[^"]*"><div class="set-row-text"><span class="set-row-label">[^<]*)<\/span>/g, `$1${mark}</span>`);
}
const sheetAt380 = (parent: string): string =>
  parent.replace(/(<p class="sharing-glyph-line">)<span class="gmux-icon sharing-glyph"[^>]*>[\s\S]*?<\/span>/, '$1');

describe('U1: the Phone page draws every face as the untouched tree drew it', () => {
  it('U1: the fixture holds exactly the faces this file draws', () => {
    expect(FIXED, 'fixtures/p3782-unchanged.json is missing').not.toBeNull();
    expect(Object.keys(FIXED?.U1 ?? {}).sort()).toEqual(rowsOf('U1').sort());
  });
  for (const name of rowsOf('U1')) {
    it(`U1: ${name}, byte for byte`, () => {
      expect(DRAWN.U1[name]).toBe(FIXED?.U1[name]);
    });
  }
});

describe('U2: Settings, Shared Projects with the door on is the parent’s page', () => {
  it('U2: the fixture holds exactly the pages this file draws', () => {
    expect(Object.keys(FIXED?.U2 ?? {}).sort()).toEqual(rowsOf('U2').sort());
  });
  for (const name of rowsOf('U2')) {
    // MOVED BY PHASE 379.3 (build/p3793/SPEC.md D1, D2, §6): with nothing shared
    // the page now draws the empty face, once; with it taken out the page is
    // still the parent's byte for byte. The fixture is the parent's truth and
    // is not rewritten.
    if (name === 'nothing') {
      it('U2: nothing, byte for byte but for the one empty face', () => {
        const html = DRAWN.U2[name] ?? '';
        const open = '<div data-shared-empty="true">';
        expect(html.split(open)).toHaveLength(2);
        const start = html.indexOf(open);
        let depth = 0;
        let end = -1;
        const tag = /<div\b|<\/div>/g;
        tag.lastIndex = start;
        for (let t = tag.exec(html); t !== null; t = tag.exec(html)) {
          depth += t[0] === '</div>' ? -1 : 1;
          if (depth === 0) {
            end = t.index + '</div>'.length;
            break;
          }
        }
        expect(end).toBeGreaterThan(start);
        expect(html.slice(0, start) + html.slice(end)).toBe(pageAt380(FIXED?.U2[name] ?? ''));
      });
      continue;
    }
    it(`U2: ${name}, byte for byte but for Phase 380's moves`, () => {
      expect(DRAWN.U2[name]).toBe(pageAt380(FIXED?.U2[name] ?? ''));
    });
  }
});

describe('U3: the share sheet with the door on is the parent’s sheet', () => {
  it('U3: the fixture holds exactly the sheets this file draws', () => {
    expect(Object.keys(FIXED?.U3 ?? {}).sort()).toEqual(rowsOf('U3').sort());
  });
  for (const name of rowsOf('U3')) {
    // MOVED BY PHASE 380 (D18): a Sessions draft's line has no mark; every
    // Orchestrator face is the parent's byte for byte.
    const orchestrator = name.startsWith('orchestrator');
    it(`U3: ${name}, byte for byte${orchestrator ? '' : " but for Phase 380's move"}`, () => {
      expect(DRAWN.U3[name]).toBe(orchestrator ? FIXED?.U3[name] : sheetAt380(FIXED?.U3[name] ?? ''));
    });
  }
});
