/**
 * Phase 379's surfaces, drawn (build/p379/SPEC.md §6, §9.1 rows U1 to U8,
 * D13, D18, D23, D28, D29, Q10). Every title begins with its row id.
 *
 * The vitest environment is node and there is no DOM, so each surface is read
 * as static markup from react-dom/server through the VIEW it exports (it takes
 * everything it draws as props), the decisions beside it are driven directly,
 * and where a rule lives in how a component is wired rather than in what it
 * draws, the file is read as text, as Phase 378's surfaces test does.
 *
 * WHAT THESE HOLD, each red if its clause is taken out:
 *
 * - U1, THE SHARE SHEET'S MODE: the segments, Sessions where the sheet opens,
 *   off after the press; a Sessions draft asked of main with ONE argument as
 *   the parent asked it; Make link only over a draft of the mode drawn; main's
 *   Orchestrator line; the Shared folder row in each of its faces, and a link
 *   main took back withdrawn; 37 words for Sessions and 45 for Orchestrator.
 * - U2, THE JOIN SHEET: an Orchestrator link's You get, You give and Into rows
 *   in order, 30 words; a Sessions link's three rows and 21 words untouched.
 *   Since Phase 379.2 (build/p3792/SPEC.md rows IN4, IN5, OP6): Into names
 *   main's existing folder first, `~/p1 or ~/p1-2` with its hover, 32 words,
 *   the parent's markup byte for byte when main names none; its two composers
 *   in U7; and in U4 the main window's subscription hands on the whole event.
 * - U3, SETTINGS ON HIS MAC: Mode as a label for an Orchestrator group alone,
 *   Send keys then Send again on an Orchestrator Mac's row, the Builder keys
 *   row, a Remove that says what a keyed Mac keeps; Phase 378's page unmoved.
 * - U4, SETTINGS ON THE SECOND MAC: You give's level and its confirmation over
 *   main's line, and Set up reopening the setup sheet through its own door.
 *   Since Phase 379.2's fix round (OP7): a setup main pushes under the join's
 *   own id reaches the joined row, so Set up turns to Open while the page is
 *   open, and the fixtures name the join by main's id, as main does.
 * - U5, THE PICKER'S BUILDER SCOPE: only names the allow shape takes are
 *   offered, a typed name it refuses draws its reason, the chosen names are
 *   ticked and not locked, the press waits for a change, and the cap.
 * - U6, A TOAST'S TWO ACTIONS: `actions` drawn as two buttons after `action`,
 *   and `action` alone drawn as it was.
 * - U7, THE WORDS: every word a surface of this phase draws comes from
 *   sharing-copy.ts, and main's sentences read as §6 says them.
 * - U8, THE COLOURS: tokens only.
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import type {
  SharedArrival,
  SharedJoin,
  SharedJoinedMac,
  SharedOwnerStatus,
  SharedSetup,
  SharedShareDraft
} from '@shared/ipc';
import type { SharedFlavor } from '@shared/shared-projects';
import { RECEIVED_KEY_NAME_ENDING, receivedKeyNameDenied, receivedKeyNameSignIn } from '@shared/received-keys';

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
vi.mock('../../state/clone', () => ({ cloneAction: () => () => undefined }));

const ROOT = resolve(__dirname, '../../../..');
const read = (path: string): string => readFileSync(resolve(ROOT, path), 'utf8');

const share = await import('../ShareSheet');
const join = await import('../JoinSheet');
const copy = await import('../sharing-copy');
const settings = await import('../../settings/SharedProjectsSection');
const picker = await import('../../settings/EnvPickerSheet');
const envCopy = await import('../../settings/env-copy');
const toasts = await import('../../app/Toasts');
const { Codicon } = await import('../../icons');

// ---------------------------------------------------------------------------
// The word count, as a person reads the surface at rest (Phase 378's reading)
// ---------------------------------------------------------------------------

/**
 * The words a person reads in drawn markup: the text of every element, less
 * what is drawn for the eye alone (`aria-hidden`: a step's number, a codicon),
 * less what a SHUT disclosure holds beyond its summary. Attribute values (a
 * tooltip, the link in a read-only field) are not text and are not counted.
 */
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

/** §6's own counting, which does not count the middle dot between two halves of a line. */
const spoken = (words: readonly string[]): string[] => words.filter((w) => w !== '·');

/** His brief's counts (frames/words.json): the ceiling for each surface. */
const BRIEF = { shareSessions: 37, shareOrchestrator: 45, page: 36 } as const;

// ---------------------------------------------------------------------------
// Fixtures: every path and name invented
// ---------------------------------------------------------------------------

const FOLDER = '/Users/someone/p1';
// MOVED BY PHASE 380 (build/p380/SPEC.md D3): main's Sessions draft is an
// every-agent one; the Orchestrator line below does not move.
// MOVED BY PHASE 380.1 (build/p3801/SPEC.md D3, D14): it reaches the folder's
// shells too, and its line says so.
const SESSIONS_LINE =
  'Lets the first Mac that opens your link before Thu 16:02 read agent and shell sessions of p1 (/Users/someone/p1).';
const ORCHESTRATOR_LINE =
  'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1) and use its shared folder.';
const DETAILS = ['Publishes this Mac at mac.tail00000.ts.net:10000', 'Allows "phone", key AAAA, to reach every session'];

const SESSIONS_DRAFT: SharedShareDraft = {
  draft: 'd-1',
  line: SESSIONS_LINE,
  details: DETAILS,
  hash: 'h-1',
  name: 'p1',
  folder: FOLDER,
  refusal: null
};
const ORCHESTRATOR_DRAFT: SharedShareDraft = {
  ...SESSIONS_DRAFT,
  draft: 'd-2',
  line: ORCHESTRATOR_LINE,
  hash: 'h-2',
  flavor: 'orchestrator',
  folderLine: null
};

const ON: SharedOwnerStatus = { doorOn: true, reachable: 'mac.tail00000.ts.net', macs: [], invites: [] };
const LINK = 'tortie://join?v=3&h=bWFj&p=10000&fp=A&dk=B&dx=C&ps=D&m=o&e=1800000000000';
const MADE = { link: LINK, invite: 'i-1' };
const INVITE = { id: 'i-1', folder: FOLDER, name: 'p1', end: 1_800_000_000_000 };

const noop = (): void => undefined;

function shareView(over: Partial<Parameters<typeof share.ShareSheetView>[0]> = {}): string {
  return renderToStaticMarkup(
    <share.ShareSheetView
      name="p1"
      status={ON}
      draft={SESSIONS_DRAFT}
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

/** An Orchestrator sheet, its Shared folder row read by the one composer the component uses. */
function orchestratorView(over: {
  made?: typeof MADE | null;
  after?: SharedOwnerStatus | null;
  draft?: SharedShareDraft;
  macsAtPress?: readonly string[] | null;
} = {}): string {
  const draft = over.draft ?? ORCHESTRATOR_DRAFT;
  const made = over.made === undefined ? null : over.made;
  const folder = share.shareFolderFace({
    draft,
    made,
    status: over.after ?? null,
    macsAtPress: over.macsAtPress ?? []
  });
  return shareView({ mode: 'orchestrator', draft, made, folder });
}

// ---------------------------------------------------------------------------
// U1: the share sheet's Mode, the Orchestrator line and the Shared folder row
// ---------------------------------------------------------------------------

describe('U1: the share sheet', () => {
  it('U1: draws Mode with Sessions pressed where the sheet opens, and Orchestrator beside it', () => {
    const html = shareView();
    expect(html).toContain(`>${copy.ROW_MODE}<`);
    expect(html).toMatch(/role="radio" aria-checked="true" class="sharing-segment on"[^>]*data-sharing-mode="sessions">Sessions</);
    expect(html).toMatch(/role="radio" aria-checked="false" class="sharing-segment"[^>]*data-sharing-mode="orchestrator">Orchestrator</);
    // A Sessions sheet draws no Shared folder row: it is an Orchestrator draft's alone.
    expect(html).not.toContain(copy.STEP_SHARED_FOLDER);
  });

  it('U1: the segments are off after the press, because the mode is the invite’s (Q10)', () => {
    const html = shareView({ made: MADE });
    const segments = html.match(/<button[^>]*class="sharing-segment[^"]*"[^>]*>/g) ?? [];
    expect(segments).toHaveLength(2);
    for (const one of segments) expect(one).toContain('disabled=""');
    const before = shareView().match(/<button[^>]*class="sharing-segment[^"]*"[^>]*>/g) ?? [];
    for (const one of before) expect(one).not.toContain('disabled=""');
  });

  it('U1: a Sessions draft is asked of main exactly as the parent asked it, with one argument', async () => {
    const calls: unknown[][] = [];
    const api = {
      proposeShare: (...args: unknown[]): Promise<SharedShareDraft> => {
        calls.push(args);
        return Promise.resolve(SESSIONS_DRAFT);
      }
    };
    await share.proposeFor(api as never, FOLDER, 'sessions');
    await share.proposeFor(api as never, FOLDER, 'orchestrator');
    expect(calls).toEqual([[FOLDER], [FOLDER, 'orchestrator']]);
    // The sheet opens on Sessions and asks main only through the one composer.
    // PHASE 382 (build/p382/SPEC.md D30) moved these pins on purpose: the sheet
    // opens with Files and history ticked, and a mode pressed keeps the box.
    const text = read('src/renderer/sharing/ShareSheet.tsx');
    const sheet = text.slice(text.indexOf('export function ShareSheet('), text.indexOf('// The raise (D16)'));
    expect(sheet).toContain("proposeFor(api, folder, 'sessions', true)");
    expect(sheet).toContain('proposeFor(api, folder, next, files)');
    expect(sheet).not.toContain('api.proposeShare(');
  });

  it('U1: Make link is pressed only over a draft of the mode drawn', () => {
    expect(share.shareMayPress({ status: ON, draft: SESSIONS_DRAFT, made: null, busy: false })).toBe(true);
    expect(share.shareMayPress({ status: ON, draft: SESSIONS_DRAFT, made: null, busy: false, mode: 'orchestrator' })).toBe(false);
    expect(share.shareMayPress({ status: ON, draft: ORCHESTRATOR_DRAFT, made: null, busy: false, mode: 'orchestrator' })).toBe(true);
    expect(share.shareMayPress({ status: ON, draft: ORCHESTRATOR_DRAFT, made: null, busy: false, mode: 'sessions' })).toBe(false);
    // The sheet draws nothing of a draft of the other mode while main composes.
    const stale = shareView({ mode: 'orchestrator', draft: SESSIONS_DRAFT });
    expect(stale).not.toContain(SESSIONS_LINE);
    expect(stale).toMatch(/class="btn btn-primary" disabled=""[^>]*data-sharing-press="make-link"/);
    // The press asks the same rule with the mode drawn.
    const text = read('src/renderer/sharing/ShareSheet.tsx');
    // PHASE 382 (D30) moved this pin on purpose: the box's value is asked too.
    expect(text).toContain('shareMayPress({ status, draft, made, busy, mode, files })');
  });

  it('U1: an Orchestrator draft draws main’s one line and the Shared folder row, next before the press', () => {
    const html = orchestratorView();
    expect(html).toContain(ORCHESTRATOR_LINE);
    expect(html).toMatch(/data-sharing-mode="orchestrator">Orchestrator</);
    expect(html).toContain(`>${copy.STEP_SHARED_FOLDER}<`);
    expect(html).toContain('data-sharing-step="folder"');
    expect(html).not.toContain(`>${copy.FOLDER_MADE}<`);
    expect(html).toMatch(/data-sharing-press="make-link"[^>]*>Make link</);
  });

  it('U1: after the press the row reads made, and the link, Copy and Cancel invite are drawn', () => {
    const after: SharedOwnerStatus = { ...ON, invites: [INVITE] };
    const html = orchestratorView({ made: MADE, after });
    expect(html).toMatch(/data-sharing-step="folder" data-done="true"/);
    expect(html).toContain(`>${copy.FOLDER_MADE}<`);
    expect(html).toContain(`>${copy.LABEL_INVITE_LINK}<`);
    expect(html).toContain(`>${copy.BTN_CANCEL_INVITE}<`);
    expect(html).toContain(`>${copy.BTN_DONE}<`);
  });

  it('U1: the row follows main: running until main answers, its sentence, and a link taken back', () => {
    const face = (after: SharedOwnerStatus | null, macsAtPress: readonly string[] = []): unknown =>
      share.shareFolderFace({ draft: ORCHESTRATOR_DRAFT, made: MADE, status: after, macsAtPress });
    const alive: SharedOwnerStatus = { ...ON, invites: [INVITE] };
    expect(face(null)).toEqual({ face: 'running' });
    // A status that names folders names this one or the row waits.
    expect(face({ ...alive, folders: [] } as SharedOwnerStatus)).toEqual({ face: 'running' });
    expect(face({ ...alive, folders: [{ folder: FOLDER, line: null }] } as SharedOwnerStatus)).toEqual({ face: 'done' });
    expect(face({ ...alive, folders: [{ folder: FOLDER, line: 'rules/a.sh did not read' }] } as SharedOwnerStatus)).toEqual({
      face: 'warn',
      line: 'rules/a.sh did not read'
    });
    // The link gone with no Mac joined since: taken back.
    expect(face(ON)).toEqual({ face: 'failed', line: copy.FOLDER_NOT_MADE });
    expect(face({ ...ON, folders: [{ folder: FOLDER, line: 'The folder is not Tortie’s.' }] } as SharedOwnerStatus)).toEqual({
      face: 'failed',
      line: 'The folder is not Tortie’s.'
    });
    // The link gone because a Mac of this folder joined: the share went through.
    const joined: SharedJoinedMac = { device: 'dev-2', label: 'mac', folder: FOLDER, name: 'p1', level: 'read', joinedAt: 0, flavor: 'orchestrator' };
    expect(face({ ...ON, macs: [joined] })).toEqual({ face: 'done' });
    expect(face({ ...ON, macs: [joined] }, ['dev-2'])).toEqual({ face: 'failed', line: copy.FOLDER_NOT_MADE });
    // Before the press: main's sentence for this folder, or next. A Sessions draft: no row.
    expect(share.shareFolderFace({ draft: { ...ORCHESTRATOR_DRAFT, folderLine: 'Last time: no.' }, made: null, status: null, macsAtPress: null })).toEqual({
      face: 'warn',
      line: 'Last time: no.'
    });
    expect(share.shareFolderFace({ draft: SESSIONS_DRAFT, made: MADE, status: alive, macsAtPress: [] })).toBeNull();
    expect(share.shareFolderFace({ draft: { ...ORCHESTRATOR_DRAFT, refusal: 'No remote.' }, made: null, status: null, macsAtPress: null })).toBeNull();
  });

  it('U9 (the fix round, lens C): the Shared folder row is running while main says the folder is being made, made only after; a link taken back is a notice of ten words at most', () => {
    const face = (after: SharedOwnerStatus | null): unknown => share.shareFolderFace({ draft: ORCHESTRATOR_DRAFT, made: MADE, status: after, macsAtPress: [] });
    const alive: SharedOwnerStatus = { ...ON, invites: [INVITE] };
    expect(face({ ...alive, folders: [{ folder: FOLDER, line: null, making: true }] } as SharedOwnerStatus)).toEqual({ face: 'running' });
    expect(face({ ...alive, folders: [{ folder: FOLDER, line: null }] } as SharedOwnerStatus)).toEqual({ face: 'done' });
    // Drawn: no `made` while it is being made.
    const html = orchestratorView({ made: MADE, after: { ...alive, folders: [{ folder: FOLDER, line: null, making: true }] } as SharedOwnerStatus });
    expect(html).toMatch(/data-sharing-step="folder"[^>]*data-current="true"/);
    expect(html).not.toContain(`>${copy.FOLDER_MADE}<`);
    // `making` is read only as the literal true.
    expect(share.foldersOfStatus({ ...alive, folders: [{ folder: FOLDER, line: null, making: 'yes' }] } as unknown as SharedOwnerStatus)).toEqual([{ folder: FOLDER, line: null }]);
    const notice = copy.linkTakenBackNotice('p1');
    expect(notice).toBe('Link to p1 taken back: shared folder not made.');
    expect(notice.split(/\s+/).length).toBeLessThanOrEqual(10);
  });

  it('U1: a link main took back is not drawn, and nothing is left to cancel', () => {
    const html = orchestratorView({ made: MADE, after: ON });
    expect(html).toMatch(/data-sharing-step="folder"[^>]*data-failed="true"/);
    expect(html).toContain(`>${copy.FOLDER_NOT_MADE}<`);
    expect(html).not.toContain(copy.LABEL_INVITE_LINK);
    expect(html).not.toContain(LINK.slice(0, 20));
    expect(html).not.toContain(copy.BTN_CANCEL_INVITE);
    expect(html).toContain(`>${copy.BTN_DONE}<`);
  });

  it('U1: an Orchestrator draft main refused says its sentence, keeps Mode, and offers no Make link', () => {
    const html = shareView({ mode: 'orchestrator', draft: { ...ORCHESTRATOR_DRAFT, refusal: 'This project has no remote to clone over https.' } });
    expect(html).toContain('This project has no remote to clone over https.');
    expect(html).toContain(`>${copy.ROW_MODE}<`);
    expect(html).not.toContain(copy.BTN_MAKE_LINK);
    expect(html).not.toContain(copy.STEP_SHARED_FOLDER);
  });

  // MOVED BY PHASE 380 (D3): main's every-agent line is one word shorter.
  // MOVED BY PHASE 380.1 (build/p3801/SPEC.md D3, D14, its fix round): main's line says
  // `read agent and shell sessions`, one word more than 0.122.0's, so 37: the brief's count.
  it('U1: the Sessions sheet reads 37 words after the press, the brief’s count (s1)', () => {
    const words = wordsOf(shareView({ made: MADE }));
    expect(words).toHaveLength(37);
    expect(words.length).toBeLessThanOrEqual(BRIEF.shareSessions);
  });

  it('U1: the Orchestrator sheet reads 45 words after the press, the brief’s count (o1), and 41 before', () => {
    const after = wordsOf(orchestratorView({ made: MADE, after: { ...ON, invites: [INVITE] } }));
    expect(after).toHaveLength(45);
    expect(after.length).toBeLessThanOrEqual(BRIEF.shareOrchestrator);
    // D13's line is 24 words with a one-word name.
    expect(ORCHESTRATOR_LINE.split(' ')).toHaveLength(24);
    expect(wordsOf(orchestratorView())).toHaveLength(41);
  });
});

// ---------------------------------------------------------------------------
// U2: the join sheet's You give and Into rows
// ---------------------------------------------------------------------------

const ARRIVAL: SharedArrival = { handle: 'h1', project: 'p1', from: 'mac', ends: 1_800_000_000_000, refusal: null };
const ORCHESTRATOR_ARRIVAL: SharedArrival = { ...ARRIVAL, flavor: 'orchestrator', into: '~/p1' };

function joinView(arrival: SharedArrival): string {
  return renderToStaticMarkup(<join.JoinSheetView arrival={arrival} onJoin={noop} onCancel={noop} onPasteText={noop} />);
}

describe('U2: the join sheet', () => {
  // MOVED BY PHASE 383 (build/p383/SPEC.md D9): Into's words are the copy choice's text, inside its button,
  // so a row's drawn text is read with the tags taken away; the words and their order are the parent's.
  it('U2: an Orchestrator link draws You get, You give and Into, in that order, after Project and From', () => {
    const html = joinView(ORCHESTRATOR_ARRIVAL);
    const rows = [...html.matchAll(/<dt>([^<]*)<\/dt><dd[^>]*>([\s\S]*?)<\/dd>/g)].map((m) => [m[1], (m[2] ?? '').replace(/<[^>]+>/g, '')]);
    expect(rows).toEqual([
      [copy.ROW_PROJECT, 'p1'],
      [copy.ROW_FROM, 'mac'],
      [copy.ROW_YOU_GET, copy.YOU_GET_ORCHESTRATOR],
      [copy.ROW_YOU_GIVE, copy.YOU_GIVE_READ],
      [copy.ROW_INTO, '~/p1']
    ]);
    expect(copy.YOU_GET_ORCHESTRATOR).toBe('Sessions and its folder');
    expect(copy.YOU_GIVE_READ).toBe('Your sessions, to read');
  });

  it('U2: reads 30 words, §6’s count for the Orchestrator join sheet', () => {
    expect(wordsOf(joinView(ORCHESTRATOR_ARRIVAL))).toHaveLength(30);
  });

  // MOVED BY PHASE 380 (D18): a Sessions link draws no Claude Code line, 21 less 4.
  it('U2: a Sessions link draws Phase 378’s three rows and 17 words', () => {
    const html = joinView(ARRIVAL);
    expect(html).toContain(`<dt>${copy.ROW_YOU_GET}</dt><dd>${copy.YOU_GET_READ}</dd>`);
    expect(html).not.toContain(copy.ROW_YOU_GIVE);
    expect(html).not.toContain(copy.ROW_INTO);
    expect(wordsOf(html)).toHaveLength(17);
    // A Sessions link that carries an Into by mistake still draws no Into.
    expect(joinView({ ...ARRIVAL, into: '~/p1' })).not.toContain(copy.ROW_INTO);
  });

  it('U2: an Orchestrator link main named no folder for draws no Into row, and You give still', () => {
    const html = joinView({ ...ORCHESTRATOR_ARRIVAL, into: null });
    expect(html).toContain(copy.ROW_YOU_GIVE);
    expect(html).not.toContain(copy.ROW_INTO);
    expect(join.joinRowsOf({ ...ORCHESTRATOR_ARRIVAL, into: '' }).map((r) => r.label)).not.toContain(copy.ROW_INTO);
  });

  // MOVED BY PHASE 383 (D9): the <dd> keeps the parent's hover, and its words are the copy choice's text.
  it('IN4 (U2 extended, Phase 379.2 D7, D10): with ~/p1 already holding a git repository, Into reads ~/p1 or ~/p1-2, its hover saying when the first is used, 32 words', () => {
    const html = joinView({ ...ORCHESTRATOR_ARRIVAL, into: '~/p1-2', intoExisting: '~/p1' });
    expect(html).toContain(
      `<dt>${copy.ROW_INTO}</dt><dd title="~/p1 if it is already a clone of this project"><button type="button" class="sharing-copy-choice" data-sharing-press="copy" aria-haspopup="menu"><span class="sharing-copy-text">~/p1 or ~/p1-2</span>`
    );
    const rows = [...html.matchAll(/<dt>([^<]*)<\/dt><dd[^>]*>([\s\S]*?)<\/dd>/g)].map((m) => m[1]);
    expect(rows).toEqual([copy.ROW_PROJECT, copy.ROW_FROM, copy.ROW_YOU_GET, copy.ROW_YOU_GIVE, copy.ROW_INTO]);
    expect(wordsOf(html)).toHaveLength(32);
    expect(join.joinRowsOf({ ...ORCHESTRATOR_ARRIVAL, into: '~/p1-2', intoExisting: '~/p1' }).at(-1)).toEqual({
      label: copy.ROW_INTO,
      value: '~/p1 or ~/p1-2',
      title: '~/p1 if it is already a clone of this project'
    });
  });

  // MOVED BY PHASE 383 (D9): the parent's <dd> and hover byte for byte, its words now the copy choice's text.
  it('IN4 with no existing folder the Into row is the parent’s markup byte for byte, its hover the folder, 30 words', () => {
    for (const intoExisting of [undefined, null, '']) {
      const html = joinView({ ...ORCHESTRATOR_ARRIVAL, ...(intoExisting === undefined ? {} : { intoExisting }) });
      expect(html).toContain(`<dt>${copy.ROW_INTO}</dt><dd title="~/p1"><button type="button" class="sharing-copy-choice" data-sharing-press="copy" aria-haspopup="menu"><span class="sharing-copy-text">~/p1</span>`);
      expect(html).not.toContain(' or ');
      expect(wordsOf(html)).toHaveLength(30);
    }
    // The parent's rows, every one with no hover of its own.
    expect(join.joinRowsOf(ORCHESTRATOR_ARRIVAL).every((r) => !('title' in r))).toBe(true);
    // An existing folder with no Into to stand beside is drawn nowhere: main names a folder used or none.
    expect(joinView({ ...ORCHESTRATOR_ARRIVAL, into: null, intoExisting: '~/p1' })).not.toContain(copy.ROW_INTO);
    // A Sessions link never draws Into, whatever it carries.
    expect(joinView({ ...ARRIVAL, into: '~/p1-2', intoExisting: '~/p1' })).not.toContain(copy.ROW_INTO);
  });
});

// ---------------------------------------------------------------------------
// U3: Settings on his Mac
// ---------------------------------------------------------------------------

const JOINED_AT = new Date(2026, 11, 2, 16, 2, 0).getTime();
const NOW = new Date(2026, 11, 2, 18, 0, 0).getTime();

const ORCH_MAC: SharedJoinedMac = {
  device: 'dev-1',
  label: 'mac',
  folder: FOLDER,
  name: 'P1',
  level: 'read',
  joinedAt: JOINED_AT,
  flavor: 'orchestrator',
  keysSent: null
};
const SESSIONS_MAC: SharedJoinedMac = { device: 'dev-9', label: 'mac', folder: FOLDER, name: 'P1', level: 'read', joinedAt: JOINED_AT };

const SIX = ['A_API_KEY', 'B_TOKEN', 'C_SECRET', 'D_KEY', 'E_TOKEN', 'F_TOKEN'];

function page(over: Partial<Parameters<typeof settings.SharedProjectsView>[0]> = {}): string {
  return renderToStaticMarkup(
    <settings.SharedProjectsView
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

describe('U3: Settings on his Mac', () => {
  it('U3: an Orchestrator group draws Mode as a label, Send keys on its Mac, and Builder keys with Choose…', () => {
    const html = page({
      status: { ...ON, macs: [ORCH_MAC] },
      keys: { [FOLDER]: { chosen: SIX, offered: 36, sentTo: 0 } }
    });
    expect(html).toMatch(/data-shared-mode="orchestrator"[\s\S]*?>Mode<[\s\S]*?class="set-shared-mode">Orchestrator</);
    // A label, never a control: no segment draws a mode in Settings (Q10).
    expect(html).not.toContain('data-sharing-mode');
    expect(html).toMatch(/data-shared-send-keys="dev-1">Send keys</);
    expect(html).toContain(`>${copy.ROW_BUILDER_KEYS}<`);
    expect(html).toContain('>6 of 36<');
    expect(html).toContain(`>${copy.BTN_CHOOSE}<`);
  });

  it('U3: after the first send the button reads Send again, and the line says to how many Macs', () => {
    const html = page({
      status: { ...ON, macs: [{ ...ORCH_MAC, keysSent: 6 }] },
      keys: { [FOLDER]: { chosen: SIX, offered: 36, sentTo: 1 } }
    });
    expect(html).toMatch(/data-shared-send-keys="dev-1">Send again</);
    expect(html).not.toContain('>Send keys<');
    expect(html).toContain('>6 of 36 · sent to 1 Mac<');
    expect(settings.sendKeysLabel({ keysSent: null })).toBe(copy.BTN_SEND_KEYS);
    expect(settings.sendKeysLabel({})).toBe(copy.BTN_SEND_KEYS);
    expect(settings.sendKeysLabel({ keysSent: 0 })).toBe(copy.BTN_SEND_AGAIN);
    expect(copy.builderKeysLine(6, 36, 2)).toBe('6 of 36 · sent to 2 Macs');
    expect(copy.builderKeysLine(0, 4, 0)).toBe('0 of 4');
  });

  // MOVED BY PHASE 380 (D17): the page's glyph line is gone, 34 less 4.
  it('U3: reads 30 of §6’s words with the brief’s Mac sent its keys, under the brief’s 36 (e2)', () => {
    const html = page({
      status: { ...ON, macs: [{ ...ORCH_MAC, keysSent: 6 }] },
      keys: { [FOLDER]: { chosen: SIX, offered: 36, sentTo: 1 } }
    });
    const words = wordsOf(html);
    expect(spoken(words)).toHaveLength(30);
    expect(words.length).toBeLessThanOrEqual(BRIEF.page);
  });

  // MOVED BY PHASE 380 (D17): the page's glyph line is gone, 29 less 4.
  it('U3: a Sessions group draws Phase 378’s page: no Mode, no Send keys, no Builder keys, 25 words', () => {
    const end = new Date(2026, 11, 3, 16, 2, 0).getTime();
    const html = page({
      status: { ...ON, macs: [SESSIONS_MAC], invites: [{ id: 'i-9', folder: FOLDER, name: 'P1', end }] },
      keys: { [FOLDER]: { chosen: SIX, offered: 36, sentTo: 0 } }
    });
    expect(html).not.toContain(copy.ROW_MODE);
    expect(html).not.toContain(copy.BTN_SEND_KEYS);
    expect(html).not.toContain(copy.ROW_BUILDER_KEYS);
    expect(wordsOf(html)).toHaveLength(25);
  });

  it('U3: an open Orchestrator link with no Mac yet makes its group an Orchestrator group, once main says so', () => {
    const invite = { id: 'i-2', folder: FOLDER, name: 'P1', end: 1_800_000_000_000 };
    expect(settings.groupIsOrchestrator({ folder: FOLDER, name: 'P1', macs: [], invites: [invite] })).toBe(false);
    const said = { ...invite, flavor: 'orchestrator' as SharedFlavor };
    expect(settings.groupIsOrchestrator({ folder: FOLDER, name: 'P1', macs: [], invites: [said] })).toBe(true);
    expect(page({ status: { ...ON, invites: [said] } })).toContain(copy.ROW_BUILDER_KEYS);
  });

  it('U3: a Remove of a Mac that was sent keys says it keeps them; one sent nothing says nothing', () => {
    expect(settings.keepsKeys({ keysSent: 6 })).toBe(true);
    expect(settings.keepsKeys({ keysSent: null })).toBe(false);
    expect(settings.keepsKeys({})).toBe(false);
    expect(copy.keepsKeysNotice('mac')).toBe('mac keeps the keys it was sent.');
    const text = read('src/renderer/settings/SharedProjectsSection.tsx');
    const arm = text.slice(text.indexOf('onRemove={(device) => {'), text.indexOf('onSendKeys={(device) => {'));
    expect(arm).toContain('keepsKeys(before)');
    expect(arm).toContain('keepsKeysNotice(before.label)');
    // Removing the folder's last Mac takes its group away; the line still stands.
    const alone = page({ status: ON, notes: { [FOLDER]: copy.keepsKeysNotice('mac') } });
    expect(alone).toMatch(/class="set-shared-note set-shared-note-alone" role="status"[^>]*>mac keeps the keys it was sent\.</);
    // While the group is there, the line is under it, once.
    const under = page({ status: { ...ON, macs: [ORCH_MAC] }, notes: { [FOLDER]: copy.keepsKeysNotice('mac') } });
    expect(under.split('mac keeps the keys it was sent.')).toHaveLength(2);
    expect(under).not.toContain('set-shared-note-alone');
  });

  it('U3: Send keys asks main once and draws main’s one sentence under the group', () => {
    const text = read('src/renderer/settings/SharedProjectsSection.tsx');
    const arm = text.slice(text.indexOf('onSendKeys={(device) => {'), text.indexOf('onChooseKeys={'));
    expect(arm.split('api.sendKeys(').length - 1).toBe(1);
    expect(arm).toContain('sayNote(mac.folder, result.sentence)');
    const html = page({ status: { ...ON, macs: [ORCH_MAC] }, notes: { [FOLDER]: 'Sent 6 keys to mac. Remove cannot take them back.' } });
    expect(html).toContain('Sent 6 keys to mac. Remove cannot take them back.');
  });

  it('U3: the Shared folder line is drawn only while main has a sentence for the folder (D6)', () => {
    const quiet = page({ status: { ...ON, macs: [ORCH_MAC] } });
    expect(quiet).not.toContain(copy.STEP_SHARED_FOLDER);
    const said = page({ status: { ...ON, macs: [ORCH_MAC], folders: [{ folder: FOLDER, line: 'rules/b.sh holds a character Tortie does not use.' }] } as SharedOwnerStatus });
    expect(said).toContain(`>${copy.STEP_SHARED_FOLDER}<`);
    expect(said).toContain('rules/b.sh holds a character Tortie does not use.');
  });
});

// ---------------------------------------------------------------------------
// U4: Settings on the second Mac
// ---------------------------------------------------------------------------

const ORCH_JOIN: SharedJoin = {
  id: 'share:0123456789abcdef',
  name: 'p1',
  folder: FOLDER,
  from: 'mac',
  open: false,
  answering: true,
  level: 'read',
  flavor: 'orchestrator',
  give: 'read'
};
const SESSIONS_JOIN: SharedJoin = { id: 'share:fedcba9876543210', name: 'p1', folder: FOLDER, from: 'mac', open: false, answering: true, level: 'read' };
/** The id main names ORCH_JOIN by in every setup it answers or pushes (`setupOf`): the join's own, with no `share:`. */
const MAIN_JOIN_ID = '0123456789abcdef';

describe('U4: Settings on the second Mac', () => {
  it('U4: an Orchestrator join draws Set up until Start, then Open, and You give with Read pressed', () => {
    const html = page({ joins: [ORCH_JOIN] });
    expect(html).toMatch(/data-shared-join-open="setup">Set up</);
    expect(html).toContain(`>${copy.ROW_YOU_GIVE}<`);
    expect(html).toMatch(/aria-checked="true" class="set-segment on"[^>]*data-shared-give="read">Read</);
    expect(html).toMatch(/aria-checked="false" class="set-segment"[^>]*data-shared-give="read-write">Read and write</);
    const started = page({
      joins: [ORCH_JOIN],
      setups: { [ORCH_JOIN.id]: { joinId: MAIN_JOIN_ID, name: 'p1', from: 'mac', folder: '~/p1', rows: [], ready: true, started: true, line: null } }
    });
    expect(started).toMatch(/data-shared-join-open="open">Open</);
    expect(started).not.toContain('>Set up<');
    const raised = page({ joins: [{ ...ORCH_JOIN, give: 'read-write' }] });
    expect(raised).toMatch(/aria-checked="true" class="set-segment on"[^>]*data-shared-give="read-write">Read and write</);
  });

  it('OP7 (Phase 379.2’s fix round): a setup main pushes under the join’s own id reaches the joined row, so Set up turns to Open while the page is open', () => {
    const notStarted: SharedSetup = { joinId: MAIN_JOIN_ID, name: 'p1', from: 'mac', folder: '~/p1', rows: [], ready: false, started: false, line: null };
    const pushed: SharedSetup = { ...notStarted, ready: true, started: true };
    const before = { [ORCH_JOIN.id]: notStarted };
    expect(page({ joins: [ORCH_JOIN], setups: before })).toMatch(/data-shared-join-open="setup">Set up</);
    // Kept under the row's own id, the one the page's read keys by and the row reads.
    const after = settings.withPushedSetup(before, pushed);
    expect(Object.keys(after)).toEqual([ORCH_JOIN.id]);
    expect(after[ORCH_JOIN.id]).toBe(pushed);
    const html = page({ joins: [ORCH_JOIN], setups: after });
    expect(html).toMatch(/data-shared-join-open="open">Open</);
    expect(html).not.toContain('>Set up<');
    // The parent kept it under main's id, where no row reads it, so the row went on saying Set up.
    expect(page({ joins: [ORCH_JOIN], setups: { ...before, [MAIN_JOIN_ID]: pushed } })).toMatch(/data-shared-join-open="setup">Set up</);
    // A push naming the row's own id lands on the same row; another join's push leaves this row as it was.
    expect(Object.keys(settings.withPushedSetup(before, { ...pushed, joinId: ORCH_JOIN.id }))).toEqual([ORCH_JOIN.id]);
    const other = settings.withPushedSetup(before, { ...pushed, joinId: 'fedcba9876543210' });
    expect(other[ORCH_JOIN.id]).toBe(notStarted);
    expect(page({ joins: [ORCH_JOIN], setups: other })).toMatch(/data-shared-join-open="setup">Set up</);
    // The page's one push arm keeps every push through it, never under main's own id.
    const text = read('src/renderer/settings/SharedProjectsSection.tsx');
    const at = text.indexOf('api.onSetup((setup) => {');
    expect(at).toBeGreaterThan(0);
    expect(text.indexOf('api.onSetup(', at + 1)).toBe(-1);
    const arm = text.slice(at, text.indexOf('})', at));
    expect(arm).toContain('setSetups((s) => withPushedSetup(s, setup));');
    expect(arm).not.toContain('setup.joinId');
  });

  it('U4: a Sessions join draws Phase 378’s row, and the Orchestrator row adds §6’s seven words', () => {
    const sessions = page({ joins: [SESSIONS_JOIN] });
    expect(sessions).not.toContain(copy.ROW_YOU_GIVE);
    expect(sessions).toMatch(/data-shared-join-open="open">Open</);
    expect(wordsOf(page({ joins: [ORCH_JOIN] })).length - wordsOf(sessions).length).toBe(7);
  });

  it('U4: Read and write asks over main’s line with Allow and Cancel; Read lowers with no press', () => {
    // Phase 379.1 (build/p3791/SPEC.md D8): what the grant reaches, true with prompts on or off, in the parent's 15 words.
    const line = 'Lets mac type into your Claude Code sessions of p1, and do anything they can.';
    expect(line.split(' ')).toHaveLength(15);
    const html = renderToStaticMarkup(<share.RaiseConfirmView lines={[line]} busy={false} onClose={noop} onAllow={noop} />);
    expect(wordsOf(html)).toEqual([...line.split(' '), copy.BTN_CANCEL, copy.BTN_ALLOW]);
    expect(wordsOf(html)).toHaveLength(17);
    const text = read('src/renderer/settings/SharedProjectsSection.tsx');
    const arm = text.slice(text.indexOf('onGive={(joinId, level) => {'), text.indexOf('onCopyLink={(invite) => {'));
    expect(arm).toContain("if (level === 'read-write') {");
    expect(arm).toContain('setGiving(joinId);');
    expect(arm).toContain('api.lowerGive(joinId)');
    const confirm = text.slice(text.indexOf('export function GiveConfirm('));
    expect(confirm.length).toBeGreaterThan(200);
    // The press names the line it read, so the record is over what was drawn (refusal 8).
    expect(confirm).toContain('api.confirmGive({ joinId, lineRead: proposal.line })');
    expect(confirm).toContain('lines={[proposal.line]}');
  });

  it('U4: Set up reopens the setup sheet over the page, through a door of its own', () => {
    const text = read('src/renderer/settings/SharedProjectsSection.tsx');
    expect(text).toContain("lazyDoor(() => import('../sharing/SetupSheet'))");
    expect(text).not.toMatch(/from\s+['"]\.\.\/sharing\/SetupSheet['"]/);
    expect(text).toContain('onSetUp={(joinId) => setSettingUp(joinId)}');
    expect(text).toMatch(/<setupMod\.SetupSheet\s+key=\{settingUp\}\s+joinId=\{settingUp\}/);
    // The page's own open reads are Phase 378's four, untouched (its S4).
    const effect = text.slice(text.indexOf('useEffect(() => {'), text.indexOf('/** Run one press'));
    expect([...effect.matchAll(/api\.(\w+)\(/g)].map((m) => m[1])).toEqual(['status', 'joins', 'onChanged', 'onJoins']);
    expect(settings.joinOpenLabel(ORCH_JOIN, undefined)).toBe(copy.BTN_SET_UP);
    expect(settings.joinOpenLabel(SESSIONS_JOIN, undefined)).toBe(copy.BTN_OPEN);
  });

  it('U4: the main window mounts the setup and rule sheets on the slice’s two kinds', () => {
    const lazy = read('src/renderer/app/lazy-modals.tsx');
    expect(lazy).toContain("case 'setup':");
    // THE FIX ROUND (lens C): the session Start made is opened by the MAIN window from main's `sharing:started`
    // event, whichever window's sheet pressed Start, so the mount hands the sheet no opener of its own.
    expect(lazy).toContain('<mod.SetupSheet key={sheet.joinId} joinId={sheet.joinId} onClose={closeSharingSheet} />');
    const subs = read('src/renderer/state/subscriptions.ts');
    // OP6 (Phase 379.2, D3): the whole event is handed on, so Open's folder reaches the opener; Start's has none.
    expect(subs).toContain('keep(sharingApi?.onStarted?.((started) => void openStartedSession(started)));');
    expect(subs).not.toContain('openStartedSession(started.sessionId)');
    expect(subs).toContain('keep(sharingApi?.onTakenBack?.((takenBack) => showTakenBackNotice(store, takenBack)));');
    expect(lazy).toContain("case 'rule':");
    expect(lazy).toContain('<mod.RuleSheet key={sheet.joinId} joinId={sheet.joinId} onClose={closeSharingSheet} />');
    const modals = read('src/renderer/app/modals.ts');
    expect(modals).toContain("export { SetupSheet } from '../sharing/SetupSheet';");
    expect(modals).toContain("export { RuleSheet } from '../sharing/RuleSheet';");
  });
});

// ---------------------------------------------------------------------------
// U5: the picker in its builder scope
// ---------------------------------------------------------------------------

const SHELL = ['PATH', 'HOME', 'GITHUB_TOKEN', 'STRIPE_SECRET_KEY', 'ANTHROPIC_API_KEY', 'GOPATH', 'NODE_OPTIONS', 'AWS_SECRET_ACCESS_KEY', 'GIT_CONFIG_KEY'];

function builderModel(over: Partial<Parameters<typeof picker.envPickerModel>[0]> = {}) {
  return picker.envPickerModel({
    scope: 'builder',
    existing: [],
    inherited: [],
    agentEnvKeys: [],
    candidates: { names: SHELL, probeFailed: false },
    query: '',
    ticked: [],
    cap: 16,
    initial: [],
    ...over
  });
}

describe('U5: the picker’s builder scope', () => {
  it('U5: offers only the names the allow shape takes, in the shell’s order', () => {
    expect(builderModel().rows.map((r) => r.name)).toEqual(['GITHUB_TOKEN', 'STRIPE_SECRET_KEY', 'AWS_SECRET_ACCESS_KEY']);
  });

  it('U5: a typed name the rule refuses draws its reason in the reserved line, and is never a row', () => {
    const path = builderModel({ query: 'PATH' });
    expect(path.noteIsRefusal).toBe(true);
    expect(path.note).toBe(RECEIVED_KEY_NAME_ENDING);
    expect(path.rows).toHaveLength(0);
    const signIn = builderModel({ query: 'ANTHROPIC_API_KEY' });
    expect(signIn.note).toBe(receivedKeyNameSignIn('ANTHROPIC_API_KEY'));
    expect(signIn.rows).toHaveLength(0);
    const denied = builderModel({ query: 'GIT_CONFIG_KEY' });
    expect(denied.note).toBe(receivedKeyNameDenied('_CONFIG'));
    // The reason is drawn, in the error style, as the picker draws a refusal.
    const html = renderToStaticMarkup(
      <picker.EnvPickerSheetView
        target={{ kind: 'builder', folder: FOLDER, name: 'p1' }}
        model={path}
        query="PATH"
        cursor={-1}
        onQuery={noop}
        onCursor={noop}
        onToggle={noop}
        onCancel={noop}
        onCommit={noop}
      />
    );
    expect(html).toMatch(/class="set-env-note error" role="alert">A key name ends in _API_KEY, _TOKEN, _SECRET or _KEY\.</);
  });

  it('U5: a name his shell does not export yet is a typed row, as on every picker', () => {
    const typed = builderModel({ query: 'NEW_SERVICE_TOKEN' });
    expect(typed.rows[0]).toMatchObject({ name: 'NEW_SERVICE_TOKEN', typed: true, note: envCopy.ENV_PICKER_NOTE_TYPED });
    expect(typed.noteIsRefusal).toBe(false);
  });

  it('U5: the names already chosen arrive ticked and NOT locked, and the press waits for a change', () => {
    const open = builderModel({ ticked: ['GITHUB_TOKEN'], initial: ['GITHUB_TOKEN'] });
    expect(open.rows.find((r) => r.name === 'GITHUB_TOKEN')).toMatchObject({ ticked: true, locked: false });
    expect(open.canCommit).toBe(false);
    expect(builderModel({ ticked: [], initial: ['GITHUB_TOKEN'] }).canCommit).toBe(true);
    expect(builderModel({ ticked: ['GITHUB_TOKEN', 'STRIPE_SECRET_KEY'], initial: ['GITHUB_TOKEN'] }).chosen).toEqual([
      'GITHUB_TOKEN',
      'STRIPE_SECRET_KEY'
    ]);
    // The other scopes keep their rule: nothing to add, nothing to press.
    const shared = picker.envPickerModel({
      scope: 'shared',
      existing: [],
      inherited: [],
      agentEnvKeys: [],
      candidates: { names: SHELL, probeFailed: false },
      query: '',
      ticked: [],
      cap: 16
    });
    expect(shared.canCommit).toBe(false);
  });

  it('U5: sixteen keys is the cap, said on the rows that cannot be ticked and to a seventeenth typed', () => {
    const sixteen = Array.from({ length: 16 }, (_, i) => `K${String(i)}_TOKEN`);
    const full = builderModel({ candidates: { names: [...sixteen, 'MORE_TOKEN'], probeFailed: false }, ticked: sixteen });
    expect(full.capReason).toBe(copy.BUILDER_KEYS_CAP);
    expect(full.rows.find((r) => r.name === 'MORE_TOKEN')).toMatchObject({ capped: true, ticked: false });
    expect(builderModel({ ticked: sixteen, query: 'SEVENTEENTH_TOKEN' }).note).toBe(copy.BUILDER_KEYS_CAP);
  });

  it('U5: titled for the project, committed by Save, and never named in Launch defaults’ target', () => {
    const html = renderToStaticMarkup(
      <picker.EnvPickerSheetView
        target={{ kind: 'builder', folder: FOLDER, name: 'p1' }}
        model={builderModel({ ticked: ['GITHUB_TOKEN'], initial: [] })}
        query=""
        cursor={0}
        onQuery={noop}
        onCursor={noop}
        onToggle={noop}
        onCancel={noop}
        onCommit={noop}
      />
    );
    expect(html).toContain('>Builder keys for p1<');
    expect(html).toMatch(/class="btn btn-primary">Save</);
    const section = read('src/renderer/settings/SharedProjectsSection.tsx');
    expect(section).toContain("target={{ kind: 'builder', folder: choosing.folder, name: choosing.name }}");
    expect(section).toContain('api.setKeyNames({ folder, names })');
  });
});

// ---------------------------------------------------------------------------
// U6: a toast's two actions
// ---------------------------------------------------------------------------

describe('U6: a toast’s two actions', () => {
  it('U6: `actions` draws two text buttons in order, each one press', () => {
    const ran: string[] = [];
    const toast = {
      id: 7,
      kind: 'info' as const,
      text: 'mac joined p1.',
      sticky: true,
      actions: [
        { label: copy.BTN_SEND_KEYS, run: () => ran.push('send') },
        { label: copy.BTN_REMOVE, run: () => ran.push('remove') }
      ]
    };
    const html = renderToStaticMarkup(<toasts.ToastRow toast={toast} dismiss={noop} />);
    const buttons = [...html.matchAll(/<button type="button" class="btn-text">([^<]*)<\/button>/g)].map((m) => m[1]);
    expect(buttons).toEqual([copy.BTN_SEND_KEYS, copy.BTN_REMOVE]);
    for (const press of toasts.toastPresses(toast)) press.run();
    expect(ran).toEqual(['send', 'remove']);
    expect(wordsOf(html).filter((w) => w.length > 0)).toEqual(['mac', 'joined', 'p1.', 'Send', 'keys', 'Remove']);
  });

  it('U6: `action` alone draws exactly the element it drew before', () => {
    /** The element Toasts drew for one toast before Phase 379, copied from the parent's file. */
    const ICONS = { info: 'info', success: 'pass', error: 'error' } as const;
    function Parent({ toast }: { toast: { kind: 'info' | 'success' | 'error'; text: string; sticky?: boolean; action?: { label: string; run: () => void } } }): React.JSX.Element {
      const sticky = toast.sticky ?? toast.kind === 'error';
      return (
        <div className={`toast${sticky ? ' toast-sticky' : ''}`}>
          <span className={`toast-icon ${toast.kind}`}>
            <Codicon name={ICONS[toast.kind]} size="lg" />
          </span>
          <span className="toast-text">{toast.text}</span>
          {toast.action ? (
            <button type="button" className="btn-text" onClick={noop}>
              {toast.action.label}
            </button>
          ) : null}
          {sticky ? (
            <button type="button" className="icon-btn" aria-label="Dismiss" onClick={noop}>
              <Codicon name="close" size="md" />
            </button>
          ) : null}
        </div>
      );
    }
    const cases = [
      { id: 1, kind: 'info' as const, text: 'Saved.', action: { label: 'View logs', run: noop } },
      { id: 2, kind: 'error' as const, text: 'It stopped.', action: { label: 'Restart', run: noop } },
      { id: 3, kind: 'success' as const, text: 'Done.' },
      { id: 4, kind: 'info' as const, text: 'mac joined p1.', sticky: true, action: { label: copy.BTN_REMOVE, run: noop } }
    ];
    for (const toast of cases) {
      expect(renderToStaticMarkup(<toasts.ToastRow toast={toast} dismiss={noop} />)).toBe(
        renderToStaticMarkup(<Parent toast={toast} />)
      );
    }
  });

  it('U6: `action` stays first beside `actions`, and at most two of `actions` are drawn', () => {
    const one = { label: 'One', run: noop };
    const two = { label: 'Two', run: noop };
    const three = { label: 'Three', run: noop };
    expect(toasts.toastPresses({ action: one, actions: [two, three] }).map((p) => p.label)).toEqual(['One', 'Two', 'Three']);
    expect(toasts.toastPresses({ actions: [one, two, three] }).map((p) => p.label)).toEqual(['One', 'Two']);
    expect(toasts.toastPresses({}).map((p) => p.label)).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// U7: every word from sharing-copy.ts
// ---------------------------------------------------------------------------

describe('U7: the words', () => {
  /** The phase's words a surface draws, with §6's spelling. */
  const WORDS: Record<string, string> = {
    ROW_MODE: 'Mode',
    STEP_SHARED_FOLDER: 'Shared folder',
    FOLDER_MADE: 'made',
    YOU_GET_ORCHESTRATOR: 'Sessions and its folder',
    ROW_YOU_GIVE: 'You give',
    YOU_GIVE_READ: 'Your sessions, to read',
    ROW_INTO: 'Into',
    JOINED_SESSIONS_ONLY: 'Joined for sessions only.',
    // Phase 379.1: the ready line is main's (`SharedSetup.line`), and Open Launch defaults is gone with its refusal.
    BTN_REVIEW: 'Review',
    BTN_LATER: 'Later',
    BTN_START: 'Start',
    BTN_NOT_NOW: 'Not now',
    BTN_ACCEPT: 'Accept',
    BTN_SEND_KEYS: 'Send keys',
    BTN_SEND_AGAIN: 'Send again',
    MENU_SEND_KEYS: 'Send Keys',
    TEAM_PHASES: 'Phases',
    NO_TRAIN: 'No train',
    TEAM_YOU: 'you',
    ROW_BUILDER_KEYS: 'Builder keys',
    BTN_CHOOSE: 'Choose…',
    BTN_SET_UP: 'Set up'
  };

  it('U7: sharing-copy.ts says each word as §6 spells it', () => {
    const table = copy as unknown as Record<string, unknown>;
    for (const [name, word] of Object.entries(WORDS)) expect(table[name], name).toBe(word);
    // Phase 379.1: neither the line nor the button that sent a person to Launch defaults is the renderer's any more.
    expect(table['STARTS_WITHOUT_PROMPTS']).toBeUndefined();
    expect(table['BTN_OPEN_LAUNCH_DEFAULTS']).toBeUndefined();
    expect(copy.FLAVOR_LABEL).toEqual({ sessions: 'Sessions', orchestrator: 'Orchestrator' });
    expect(copy.setupTitle('p1')).toBe('Setting up p1');
    expect(copy.readyTitle('p1')).toBe('p1 is ready');
    expect(copy.ruleTitle('mac')).toBe('mac changed a rule');
    expect(copy.ruleChangedNotice('mac')).toBe('mac changed a rule.');
    expect(copy.newKeysNotice('mac', 2)).toBe('mac sent 2 new keys.');
    expect(copy.joinedNotice('mac', 'p1')).toBe('mac joined p1.');
    expect(copy.trainRow('release')).toBe('Train release');
    expect(copy.NO_TRAIN + copy.asOfTail(new Date(2026, 11, 2, 16, 44).getTime())).toBe('No train, as of 16:44');
    expect(copy.teamSetupLine('code', 62)).toBe('Setting up · cloning the code 62%');
    // IN5 (Phase 379.2, D10): Into's two composers, spelled exactly, and no phone word.
    expect(copy.intoEither('~/p1', '~/p1-2')).toBe('~/p1 or ~/p1-2');
    expect(copy.intoExistingNote('~/p1')).toBe('~/p1 if it is already a clone of this project');
    expect(`${copy.intoEither('a', 'b')} ${copy.intoExistingNote('a')}`).not.toMatch(/phone/i);
    expect(copy.filesNotRead(1)).toBe('1 file not read');
    expect(copy.takesWaitStrip('mac')).toBe('mac is not answering. Takes and notes wait.');
    // Each surface's notice is at or under §6's ten words.
    for (const line of [copy.joinedNotice('mac', 'p1'), copy.keepsKeysNotice('mac'), copy.ruleChangedNotice('mac'), copy.newKeysNotice('mac', 2)]) {
      expect(line.split(' ').length).toBeLessThanOrEqual(10);
    }
  });

  it('U7: no surface of this phase spells one of those words itself', () => {
    const files = [
      'src/renderer/sharing/ShareSheet.tsx',
      'src/renderer/sharing/JoinSheet.tsx',
      'src/renderer/settings/SharedProjectsSection.tsx',
      'src/renderer/settings/EnvPickerSheet.tsx',
      'src/renderer/app/Toasts.tsx'
    ];
    for (const file of files) {
      // Comments say the words freely; code and JSX text do not.
      const code = read(file)
        .replace(/\/\*[\s\S]*?\*\//g, ' ')
        .replace(/^\s*\/\/.*$/gm, ' ');
      for (const word of [...Object.values(WORDS), 'Sessions', 'Orchestrator', 'Save', 'not made']) {
        // A single lowercase word (`made`, `you`) is also a property name in a
        // type (`Pick<…, 'made'>`), so for it only a drawn spelling counts.
        if (!/^[a-z]+$/.test(word)) expect(code.includes(`'${word}'`), `${file} spells '${word}'`).toBe(false);
        expect(code.includes(`{'${word}'}`), `${file} draws {'${word}'}`).toBe(false);
        expect(code.includes(`>${word}<`), `${file} draws >${word}<`).toBe(false);
      }
    }
  });

  it('U7: main’s sentences read as §6 says them', () => {
    // Phase 379.1 (build/p3791/SPEC.md D3, D8): the ready line is main's, said once; no Skip sentence is left; and
    // D29's line says what the grant reaches.
    const setupText = read('src/main/sharing/setup.ts');
    expect(setupText.split("'Starts without permission prompts.'").length - 1).toBe(1);
    expect(setupText).not.toContain('Turn on Skip all permissions');
    expect(read('src/main/sharing/wayback-door.ts')).toContain(
      'return `Lets ${join.from} type into your Claude Code sessions of ${join.name}, and do anything they can.`;'
    );
    expect(read('src/main/sharing/keys.ts')).toContain('Remove cannot take them back.');
    expect(read('src/main/sharing/keys.ts')).toContain('could not be sent.');
  });
});

// ---------------------------------------------------------------------------
// U8: no colour literal
// ---------------------------------------------------------------------------

describe('U8: the colours', () => {
  it('U8: every colour on these surfaces is a token', () => {
    const files = [
      'src/renderer/sharing/sharing.css',
      'src/renderer/sharing/ShareSheet.tsx',
      'src/renderer/sharing/JoinSheet.tsx',
      'src/renderer/settings/SharedProjectsSection.tsx',
      'src/renderer/settings/EnvPickerSheet.tsx',
      'src/renderer/app/Toasts.tsx'
    ];
    for (const file of files) {
      const code = read(file).replace(/\/\*[\s\S]*?\*\//g, ' ');
      expect(code, file).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
      expect(code, file).not.toMatch(/\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix)\(/);
      expect(code, file).not.toMatch(/:\s*(?:white|black|red|green|blue|gray|grey|orange|yellow)\b/);
    }
    // Every colour the phase's new rules name is a `var(--…)`.
    const css = read('src/renderer/sharing/sharing.css');
    const phase = css.slice(css.indexOf('Phase 379 (§6, D13)'));
    for (const m of phase.matchAll(/(?:^|[\s;{])(color|background|border(?:-[a-z]+)?|box-shadow)\s*:\s*([^;]+);/g)) {
      const value = (m[2] ?? '').trim();
      if (/^(?:0|none|transparent)$/.test(value)) continue;
      expect(value, `${m[1]}: ${value}`).toMatch(/var\(--[a-z0-9-]+\)/);
    }
  });
});
