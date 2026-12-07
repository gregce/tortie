/**
 * Phase 378's surfaces, drawn (build/p378/SPEC.md §5, §8.1 rows S1 to S4, §9,
 * D20, D23, D27, D40, D42 to D45). Every title begins with its row id.
 *
 * The vitest environment is node and there is no DOM, so the sheets are read
 * as static markup from react-dom/server, through the VIEW each sheet exports
 * (it takes everything it draws as props), and the decisions beside them are
 * driven directly. Where a rule lives in how a component is wired rather than
 * in what it draws, the file is read as text, as p141-handback-surface reads
 * the two row surfaces.
 *
 * WHAT THESE HOLD, each red if its clause is taken out:
 *
 * - S1, THE SHARE SHEET: its words exactly, before and after the press; Make
 *   link primary and never the default (no focus on it, no form, Return
 *   presses nothing); the lines his press sends, in the door's order; the
 *   door that is off drawing the connection where Make link was (since Phase
 *   378.2, which turns the connection on in the sheet rather than sending
 *   him to Phone).
 * - S2, THE JOIN SHEET: Join dropped for 600 ms after the sheet draws and after
 *   what it draws changes, never the default, a refused link's one sentence in
 *   place of the rows; the joining sheet's three rows; the slot rule on this
 *   side (a newer link never replaces one he is looking at).
 * - S3, THE WORDS: every surface counted at rest against §5 and his brief.
 * - S4, THE MENUS AND THE PAGE: Share Project… on a tab of this Mac only, Join
 *   a Shared Project… after Clone, the File rows spelled as the renderer
 *   spells them, and the Settings page (its rail place is settings-sections).
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type {
  SharedArrival,
  SharedJoin,
  SharedOwnerStatus,
  SharedShareDraft
} from '@shared/ipc';
import type { Project, Session, SessionMachine } from '@shared/types';

// The app store reads window, localStorage and document while zustand builds
// its first state, so they exist before any module under test is imported.
// `gmux.sharing` is present, so the + menu offers its sharing row.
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
// Phase 378.2: the door-off face draws the connection, which sits behind a
// lazy door; held now, a static drawing draws it as the window does.
await share.preloadConnection();
const join = await import('../JoinSheet');
const joining = await import('../JoiningSheet');
const copy = await import('../sharing-copy');
const slice = await import('../../state/sharing-slice');
const settings = await import('../../settings/SharedProjectsSection');
const { WroteMarkView } = await import('../../app/SessionStrip');
const { SharedWithList } = await import('../../app/SessionDock');
const { projectTabMenuItems } = await import('../../app/Titlebar');
const { projectMenuItems } = await import('../../app/project-menu');

// ---------------------------------------------------------------------------
// The word count, as a person reads the surface at rest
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

/** His brief's counts (frames/words.json), the ceiling for every surface. */
const BRIEF = { share: 37, join: 21, joining: 28, notice: 6, list: 7, header: 3, page: 36 } as const;

// ---------------------------------------------------------------------------
// Fixtures: every path and name invented
// ---------------------------------------------------------------------------

// MOVED BY PHASE 380 (build/p380/SPEC.md D3, D18): main's Sessions draft is an
// every-agent one, and its line says agent sessions (one word fewer).
// MOVED BY PHASE 380.1 (build/p3801/SPEC.md D3, D14): it reaches shells too
// and says agent and shell sessions with no `your` (one word more).
const LINE =
  'Lets the first Mac that opens your link before Thu 16:02 read agent and shell sessions of p1 (/Users/someone/p1).';

const DRAFT: SharedShareDraft = {
  draft: 'd-1',
  line: LINE,
  details: ['Publishes this Mac at mac.tail00000.ts.net:10000', 'Allows "phone", key AAAA, to reach every session'],
  hash: 'h-1',
  name: 'p1',
  folder: '/Users/someone/p1',
  refusal: null
};

const ON: SharedOwnerStatus = { doorOn: true, reachable: 'mac.tail00000.ts.net', macs: [], invites: [] };
const OFF: SharedOwnerStatus = { doorOn: false, reachable: null, macs: [], invites: [] };

const LINK = 'tortie://join?v=3&h=bWFj&p=10000&fp=A&dk=B&dx=C&ps=D&e=1800000000000';

const noop = (): void => undefined;

function shareView(over: Partial<Parameters<typeof share.ShareSheetView>[0]> = {}): string {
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

const ARRIVAL: SharedArrival = { handle: 'h1', project: 'p1', from: 'mac', ends: 1_800_000_000_000, refusal: null };

function keyEvent(key: string, tagName: string): {
  key: string;
  shiftKey: boolean;
  target: EventTarget;
  currentTarget: HTMLElement;
  preventDefault: () => void;
  stopPropagation: () => void;
  prevented: () => boolean;
} {
  let prevented = false;
  return {
    key,
    shiftKey: false,
    target: { tagName } as unknown as EventTarget,
    currentTarget: { querySelectorAll: () => [] } as unknown as HTMLElement,
    preventDefault: () => {
      prevented = true;
    },
    stopPropagation: noop,
    prevented: () => prevented
  };
}

// ---------------------------------------------------------------------------
// S1: the share sheet
// ---------------------------------------------------------------------------

describe('S1: the share sheet', () => {
  it('S1: draws its words exactly before the press, Make link primary and never focused', () => {
    const html = shareView();
    expect(html).toContain('>Share p1<');
    expect(html).toContain(LINE);
    expect(html).toContain(copy.SHARE_REACHABLE);
    expect(html).toContain('mac.tail00000.ts.net');
    expect(html).toContain(`<summary>${copy.DISCLOSE_DETAILS}</summary>`);
    expect(html).toMatch(/class="btn btn-primary"[^>]*data-sharing-press="make-link"[^>]*>Make link</);
    expect(html).toContain(`>${copy.BTN_CANCEL}<`);
    // Never the default: no focus on it, no form whose Return would submit it.
    expect(html).not.toMatch(/autofocus/i);
    expect(html).not.toMatch(/<form\b/);
    expect(html).not.toContain(copy.BTN_DONE);
    expect(html).not.toContain(copy.LABEL_INVITE_LINK);
  });

  it('S1: after the press draws the link in a read-only field, Copy, Cancel invite and Done, and no Make link', () => {
    const html = shareView({ made: { link: LINK, invite: 'i-1' } });
    expect(html).toContain(`>${copy.LABEL_INVITE_LINK}<`);
    expect(html).toMatch(/<input[^>]*readonly=""[^>]*value="tortie:\/\/join\?v=3&amp;h=bWFj/i);
    expect(html).toContain(`${copy.BTN_COPY}</button>`);
    expect(html).toContain(`>${copy.BTN_CANCEL_INVITE}<`);
    expect(html).toContain(`>${copy.BTN_DONE}<`);
    expect(html).not.toContain(copy.BTN_MAKE_LINK);
  });

  it('S1: Return presses nothing on the sheet; Escape closes it; a focused button keeps its own Return', () => {
    let closed = 0;
    const close = (): void => {
      closed++;
    };
    const inField = keyEvent('Enter', 'INPUT');
    share.sheetKeyDown(inField, close);
    expect(inField.prevented()).toBe(true);
    expect(closed).toBe(0);
    const onButton = keyEvent('Enter', 'BUTTON');
    share.sheetKeyDown(onButton, close);
    expect(onButton.prevented()).toBe(false);
    expect(closed).toBe(0);
    share.sheetKeyDown(keyEvent('Escape', 'DIV'), close);
    expect(closed).toBe(1);
  });

  it('S1: every sharing sheet takes the sheet keyboard and none the form keyboard that submits on Return', () => {
    for (const file of ['ShareSheet.tsx', 'JoinSheet.tsx', 'JoiningSheet.tsx']) {
      const text = read(`src/renderer/sharing/${file}`);
      expect(text, file).toContain('onKeyDown={(e) => sheetKeyDown(e, ');
      expect(text, file).not.toContain('modalKeyDown(');
      expect(text, file).not.toMatch(/\bautoFocus\b/);
    }
  });

  it('S1: sends the lines in the door order, its own lines and then the share line', () => {
    expect(share.shareLinesRead(DRAFT)).toEqual([...DRAFT.details, LINE]);
  });

  it('S1: Make link waits for a draft main did not refuse, a door that is on, and no press under way', () => {
    expect(share.shareMayPress({ status: ON, draft: DRAFT, made: null, busy: false })).toBe(true);
    expect(share.shareMayPress({ status: ON, draft: null, made: null, busy: false })).toBe(false);
    expect(share.shareMayPress({ status: ON, draft: DRAFT, made: null, busy: true })).toBe(false);
    expect(share.shareMayPress({ status: OFF, draft: DRAFT, made: null, busy: false })).toBe(false);
    expect(share.shareMayPress({ status: ON, draft: { ...DRAFT, refusal: 'No.' }, made: null, busy: false })).toBe(false);
    expect(share.shareMayPress({ status: ON, draft: DRAFT, made: { link: LINK, invite: 'i' }, busy: false })).toBe(false);
  });

  // MOVED BY PHASE 378.2 (build/p3782/SPEC.md D5, D7): Q6's second half is
  // replaced. A door that is off no longer sends him to Phone: the sheet turns
  // the connection on where it is, and still offers no Make link.
  it('S1: a door that is off draws the connection and offers no Make link (Q6, Phase 378.2)', () => {
    const html = shareView({ status: OFF, draft: { ...DRAFT, refusal: 'Refused.' } });
    expect(html).toContain('data-connection="sheet"');
    expect(html).toContain(copy.CONNECTION_SAME);
    expect(html).toContain(`>${copy.BTN_TURN_ON}<`);
    expect(html).not.toContain('Open Phone');
    expect(html).not.toContain(copy.BTN_MAKE_LINK);
    expect(html).not.toContain(LINE);
    expect(html).not.toContain('Refused.');
  });

  it('S1: a refused draft draws main’s one sentence and no Make link', () => {
    const html = shareView({ draft: { ...DRAFT, refusal: 'Eight links are open.' } });
    expect(html).toContain('Eight links are open.');
    expect(html).not.toContain(copy.BTN_MAKE_LINK);
    expect(html).not.toContain(LINE);
  });

  it('S1: the raise draws the device’s line, Cancel and Allow, and nothing else', () => {
    const line = 'Allows "mac", key AAAA, to read and write to the Claude Code sessions in /Users/someone/p1';
    const html = renderToStaticMarkup(<share.RaiseConfirmView lines={[line]} busy={false} onClose={noop} onAllow={noop} />);
    expect(html).toContain(line.replace(/"/g, '&quot;'));
    expect(html).toContain(`>${copy.BTN_CANCEL}<`);
    expect(html).toContain(`>${copy.BTN_ALLOW}<`);
    expect(wordsOf(html)).toEqual([...line.split(' '), copy.BTN_CANCEL, copy.BTN_ALLOW]);
  });
});

// ---------------------------------------------------------------------------
// S2: the join sheet, the joining sheet and the slot
// ---------------------------------------------------------------------------

describe('S2: the join sheet', () => {
  it('S2: Join is inert for 600 ms after the sheet draws or what it draws changes', () => {
    expect(join.JOIN_INERT_MS).toBe(600);
    const armedAt = 1000 + join.JOIN_INERT_MS;
    expect(join.joinPressLands(ARRIVAL, armedAt, 1000)).toBe(false);
    expect(join.joinPressLands(ARRIVAL, armedAt, 1599)).toBe(false);
    expect(join.joinPressLands(ARRIVAL, armedAt, 1600)).toBe(true);
    expect(join.joinPressLands({ ...ARRIVAL, refusal: 'This link has expired.' }, 0, 10_000)).toBe(false);
    expect(join.joinPressLands(null, 0, 10_000)).toBe(false);
  });

  it('S2: the arm is set during the render that draws an arrival, and Join asks it before it sends', () => {
    const text = read('src/renderer/sharing/JoinSheet.tsx');
    // Re-armed whenever the arrival drawn is not the one armed for.
    expect(text).toContain('armed.current.arrival !== arrival');
    expect(text).toContain('performance.now() + JOIN_INERT_MS');
    const onJoin = text.slice(text.indexOf('onJoin={() => {'));
    const ask = onJoin.indexOf('joinPressLands(');
    const send = onJoin.indexOf('startJoin(');
    expect(ask).toBeGreaterThan(-1);
    expect(send).toBeGreaterThan(ask);
  });

  it('S2: draws what the link says, Join primary, never focused, and the field holds the received mark alone (Phase 379.5)', () => {
    const html = renderToStaticMarkup(
      <join.JoinSheetView arrival={ARRIVAL} onJoin={noop} onCancel={noop} onPasteText={noop} />
    );
    expect(html).toContain(`>${copy.JOIN_TITLE}<`);
    expect(html).toContain(`<dt>${copy.ROW_PROJECT}</dt><dd>p1</dd>`);
    expect(html).toContain(`<dt>${copy.ROW_FROM}</dt><dd>mac</dd>`);
    expect(html).toContain(`<dt>${copy.ROW_YOU_GET}</dt><dd>${copy.YOU_GET_READ}</dd>`);
    // MOVED BY PHASE 380 (D18): a Sessions link draws no Claude Code line.
    expect(html).not.toContain(copy.CLAUDE_ONLY);
    expect(html).toMatch(/<button type="button" class="btn btn-primary" data-sharing-press="join">Join<\/button>/);
    // Phase 379.5: the constant stands for the link, and nothing of the link
    // itself is in the markup.
    expect(html).toMatch(new RegExp(`<input id="sharing-join-link"[^>]*value="${copy.JOIN_LINK_RECEIVED}"`));
    expect(html).not.toMatch(/autofocus|placeholder/i);
  });

  it('S2 (379.5): a refused link, or none, leaves the field empty', () => {
    for (const arrival of [{ ...ARRIVAL, refusal: 'This link no longer works.' }, null]) {
      const html = renderToStaticMarkup(
        <join.JoinSheetView arrival={arrival} onJoin={noop} onCancel={noop} onPasteText={noop} />
      );
      expect(html).toMatch(/<input id="sharing-join-link"[^>]*value=""/);
      expect(html).not.toContain(copy.JOIN_LINK_RECEIVED);
      expect(html).not.toContain('sharing-link-received');
    }
  });

  it('S2: a refused link draws its one sentence in place of the rows, and Join cannot be pressed', () => {
    const html = renderToStaticMarkup(
      <join.JoinSheetView
        arrival={{ ...ARRIVAL, refusal: 'This link no longer works.' }}
        onJoin={noop}
        onCancel={noop}
        onPasteText={noop}
      />
    );
    expect(html).toContain('This link no longer works.');
    expect(html).not.toContain(`<dt>${copy.ROW_PROJECT}</dt>`);
    expect(html).not.toContain(copy.YOU_GET_READ);
    expect(html).toMatch(/<button type="button" class="btn btn-primary" disabled=""[^>]*>Join</);
  });

  it('S2: the joining sheet’s rows run in order, each next, running or done', () => {
    expect([0, 1, 2].map((i) => joining.rowFace(i, 'finding'))).toEqual(['running', 'next', 'next']);
    expect([0, 1, 2].map((i) => joining.rowFace(i, 'join'))).toEqual(['done', 'running', 'next']);
    expect([0, 1, 2].map((i) => joining.rowFace(i, 'sessions'))).toEqual(['done', 'done', 'running']);
    expect([0, 1, 2].map((i) => joining.rowFace(i, 'done'))).toEqual(['done', 'done', 'done']);
  });

  it('S2: the joining sheet says Finding with the time so far, and main’s refusal in place of the rows', () => {
    const attempt = {
      handle: 'h1',
      project: 'p1',
      from: 'mac',
      progress: { handle: 'h1', step: 'finding' as const, since: 1_000, refusal: null }
    };
    const running = renderToStaticMarkup(
      <joining.JoiningSheetView attempt={attempt} now={13_000} onStop={noop} onHide={noop} onDone={noop} />
    );
    expect(running).toContain('Finding mac');
    expect(running).toContain('>0:12<');
    expect(running).toContain(copy.FIRST_TIME_NOTE);
    expect(running).toContain(`>${copy.BTN_STOP}<`);
    expect(running).toContain(`>${copy.BTN_HIDE}<`);
    const refused = renderToStaticMarkup(
      <joining.JoiningSheetView
        attempt={{ ...attempt, progress: { ...attempt.progress, step: 'refused', refusal: 'This link no longer works.' } }}
        now={13_000}
        onStop={noop}
        onHide={noop}
        onDone={noop}
      />
    );
    expect(refused).toContain('This link no longer works.');
    expect(refused).not.toContain(copy.BTN_STOP);
    expect(refused).toContain(`>${copy.BTN_DONE}<`);
  });
});

describe('S2: the slot on this side (D20)', () => {
  beforeEach(() => {
    slice.useSharing.setState({ sheet: null, held: null, attempt: null });
  });

  it('S2: a link with nothing up opens the join sheet', () => {
    expect(slice.offerArrival(ARRIVAL)).toBe(true);
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'join', arrival: ARRIVAL });
  });

  it('S2: a newer link never replaces the one he is looking at', () => {
    slice.offerArrival(ARRIVAL);
    expect(slice.offerArrival({ ...ARRIVAL, handle: 'h2', project: 'other' })).toBe(false);
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'join', arrival: ARRIVAL });
  });

  it('S2: a link fills the empty sheet Join a Shared Project… opened', () => {
    slice.openJoinSheet();
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'join', arrival: null });
    expect(slice.offerArrival(ARRIVAL)).toBe(true);
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'join', arrival: ARRIVAL });
  });

  it('S2: a link waits behind his share sheet and is drawn when it closes', () => {
    slice.openShareSheet('/Users/someone/p1', 'p1');
    expect(slice.offerArrival(ARRIVAL)).toBe(false);
    expect(slice.useSharing.getState().sheet?.kind).toBe('share');
    slice.closeSharingSheet();
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'join', arrival: ARRIVAL });
  });

  it('S2: a Join under way drops a newer link', () => {
    slice.useSharing.setState({
      sheet: { kind: 'joining' },
      attempt: { handle: 'h1', project: 'p1', from: 'mac', progress: { handle: 'h1', step: 'join', since: 0, refusal: null } }
    });
    expect(slice.offerArrival({ ...ARRIVAL, handle: 'h2' })).toBe(false);
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'joining' });
  });

  it('S2: his own paste replaces what was drawn, because he chose it (D27)', () => {
    slice.offerArrival(ARRIVAL);
    const pasted = { ...ARRIVAL, handle: 'h3', project: 'p2' };
    slice.showPastedArrival(pasted);
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'join', arrival: pasted });
  });

  it('S2: Cancel hands main the handle it drew, so the slot takes the next link; an empty sheet hands nothing', () => {
    const released: string[] = [];
    const sharing = (globalThis as unknown as { window: { gmux: Record<string, unknown> } }).window.gmux;
    sharing.sharing = {
      stopJoin: (handle: string) => {
        released.push(handle);
        return Promise.resolve();
      }
    };
    slice.offerArrival(ARRIVAL);
    slice.cancelJoinSheet();
    expect(slice.useSharing.getState().sheet).toBeNull();
    expect(released).toEqual(['h1']);
    slice.openJoinSheet();
    slice.cancelJoinSheet();
    expect(released).toEqual(['h1']);
    // Done on a refusal releases the link that Join judged again and refused.
    slice.useSharing.setState({
      sheet: { kind: 'joining' },
      attempt: { handle: 'h9', project: 'p1', from: 'mac', progress: { handle: 'h9', step: 'refused', since: 0, refusal: 'x' } }
    });
    slice.dismissJoining();
    expect(released).toEqual(['h1', 'h9']);
    expect(slice.useSharing.getState().attempt).toBeNull();
    sharing.sharing = {};
  });
});

// ---------------------------------------------------------------------------
// S3: every surface at or under its count
// ---------------------------------------------------------------------------

describe('S3: the words on each surface', () => {
  it('S3: the share sheet reads 34 words before the press and 37 after, the brief’s 37', () => {
    // §5 counted 30 and 33 and left out D42's own `Details`; both are counted here. Phase 379's Mode row
    // (`Mode` `Sessions` `Orchestrator`, build/p379/SPEC.md §6) adds three to each: 37 is the brief's s1.
    // MOVED BY PHASE 380 (D3): main's every-agent line is one word shorter, so 34 and 37 became 33 and 36.
    // MOVED BY PHASE 380.1 (build/p3801/SPEC.md D3, D14, its fix round): main's line says `read agent
    // and shell sessions`, one word more than 0.122.0's `read your agent sessions`, so 34 and 37: the
    // brief's 37 after the press, and no further word fits.
    const before = wordsOf(shareView());
    const after = wordsOf(shareView({ made: { link: LINK, invite: 'i-1' } }));
    expect(before).toHaveLength(34);
    expect(after).toHaveLength(37);
    expect(after.length).toBeLessThanOrEqual(BRIEF.share);
  });

  // MOVED BY PHASE 380 (D18): 21 less the four of `Claude Code sessions only`.
  it('S3: the join sheet reads 17 words, under the brief’s 21', () => {
    const html = renderToStaticMarkup(
      <join.JoinSheetView arrival={ARRIVAL} onJoin={noop} onCancel={noop} onPasteText={noop} />
    );
    expect(wordsOf(html)).toHaveLength(17);
    expect(wordsOf(html).length).toBeLessThanOrEqual(BRIEF.join);
  });

  // MOVED BY PHASE 380 (D18): the third row is `Sessions`, two words fewer.
  it('S3: the joining sheet reads 19 words, under the brief’s 28', () => {
    const html = renderToStaticMarkup(
      <joining.JoiningSheetView
        attempt={{ handle: 'h1', project: 'p1', from: 'mac', progress: { handle: 'h1', step: 'finding', since: 0, refusal: null } }}
        now={12_000}
        onStop={noop}
        onHide={noop}
        onDone={noop}
      />
    );
    expect(wordsOf(html)).toHaveLength(19);
    expect(wordsOf(html).length).toBeLessThanOrEqual(BRIEF.joining);
  });

  // MOVED BY PHASE 380 (D18): 79 less the join sheet's 4, the joining sheet's 2
  // and the share line's 1.
  // MOVED BY PHASE 380.1 (build/p3801/SPEC.md D14, its fix round): main's share
  // line gains `and shell` and drops `your`, so 73; the join and joining sheets
  // do not move.
  it('S3: the three sheets of Sessions read 73 words together, under the brief’s 86', () => {
    // Phase 379's Mode row adds three words to the share sheet (build/p379/SPEC.md §6).
    const total =
      wordsOf(shareView({ made: { link: LINK, invite: 'i-1' } })).length +
      wordsOf(renderToStaticMarkup(<join.JoinSheetView arrival={ARRIVAL} onJoin={noop} onCancel={noop} onPasteText={noop} />))
        .length +
      wordsOf(
        renderToStaticMarkup(
          <joining.JoiningSheetView
            attempt={{ handle: 'h1', project: 'p1', from: 'mac', progress: { handle: 'h1', step: 'finding', since: 0, refusal: null } }}
            now={12_000}
            onStop={noop}
            onHide={noop}
            onDone={noop}
          />
        )
      ).length;
    expect(total).toBe(73);
    expect(total).toBeLessThanOrEqual(86);
  });

  it('S3: the notice reads 4 words with its Remove, under the brief’s 6', () => {
    const words = [...copy.joinedNotice('mac', 'p1').split(' '), copy.BTN_REMOVE];
    expect(words).toHaveLength(4);
    expect(words.length).toBeLessThanOrEqual(BRIEF.notice);
  });

  it('S3: Shared with reads at most 7 words, and only when a Mac joined', () => {
    const mac = {
      device: 'dev-1',
      label: 'mac',
      folder: '/Users/someone/p1',
      name: 'p1',
      level: 'read-write' as const,
      joinedAt: 0
    };
    const owner = { ...ON, macs: [mac] };
    const macs = slice.macsSharingFolder(owner, '/Users/someone/p1');
    const html = renderToStaticMarkup(<SharedWithList macs={macs} name="p1" />);
    expect(wordsOf(html)).toEqual(['Shared', 'with', '1', 'mac', 'read', 'and', 'write']);
    expect(wordsOf(html).length).toBeLessThanOrEqual(BRIEF.list);
    // Another folder, or nobody joined: the section is not drawn at all.
    expect(slice.macsSharingFolder(owner, '/Users/someone/p2')).toEqual([]);
    expect(slice.macsSharingFolder(null, '/Users/someone/p1')).toEqual([]);
    expect(renderToStaticMarkup(<SharedWithList macs={[]} name="p1" />)).toBe('');
  });

  it('S3: the header mark reads 3 words, the label, wrote and the minute', () => {
    const at = new Date(2026, 11, 2, 18, 31, 40).getTime();
    const html = renderToStaticMarkup(<WroteMarkView sessionId="s-1" mark={{ label: 'mac', at }} />);
    expect(wordsOf(html)).toEqual(['mac', 'wrote', '18:31']);
    expect(wordsOf(html).length).toBeLessThanOrEqual(BRIEF.header);
    expect(renderToStaticMarkup(<WroteMarkView sessionId="s-2" mark={undefined} />)).toBe('');
  });

  it('S3: the marks follow main’s pushes per session, the newest winning (D40)', () => {
    slice.useSharing.setState({ wrote: {} });
    slice.applyWroteMark({ sessionId: 's-1', label: 'mac', at: 1 });
    slice.applyWroteMark({ sessionId: 's-2', label: 'other', at: 2 });
    slice.applyWroteMark({ sessionId: 's-1', label: 'mac', at: 3 });
    expect(slice.useSharing.getState().wrote).toEqual({
      's-1': { sessionId: 's-1', label: 'mac', at: 3 },
      's-2': { sessionId: 's-2', label: 'other', at: 2 }
    });
  });

  // MOVED BY PHASE 380 (D17): 29 less the page's glyph line; the mark each
  // Claude Code row carries says its words on hover, never on the face.
  it('S3: the Settings page reads 25 words with one Mac and one link, under §5’s 30 and the brief’s 36', () => {
    const now = new Date(2026, 11, 2, 18, 0, 0).getTime();
    const joinedAt = new Date(2026, 11, 2, 16, 2, 0).getTime();
    const end = new Date(2026, 11, 3, 16, 2, 0).getTime();
    const status: SharedOwnerStatus = {
      ...ON,
      macs: [{ device: 'dev-1', label: 'mac', folder: '/Users/someone/p1', name: 'P1', level: 'read', joinedAt }],
      invites: [{ id: 'i-1', folder: '/Users/someone/p1', name: 'P1', end }]
    };
    const html = renderToStaticMarkup(
      <settings.SharedProjectsView
        status={status}
        joins={[]}
        now={now}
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
    expect(wordsOf(html)).toHaveLength(25);
    expect(wordsOf(html).length).toBeLessThanOrEqual(30);
    expect(wordsOf(html).length).toBeLessThanOrEqual(BRIEF.page);
  });
});

// ---------------------------------------------------------------------------
// S4: the menus and the page
// ---------------------------------------------------------------------------

describe('S4: the menus', () => {
  const local: Project = { id: 'p-1', path: '/Users/someone/p1', name: 'p1' };
  const remote: Project = { id: 'p-2', path: '/srv/p1', name: 'p1', machineId: 'studio' };
  const joined: Project = { id: 'p-3', path: '/Users/someone/p1', name: 'p1', machineId: 'share:0123456789abcdef' };

  it('S4: a tab’s own menu offers Share Project… above Close project, for a project on this Mac only', () => {
    const labels = (p: Project): string[] => projectTabMenuItems(p, noop).map((r) => r.label);
    expect(labels(local)).toEqual([copy.MENU_SHARE_PROJECT, 'Close project']);
    expect(labels(remote)).toEqual(['Close project']);
    expect(labels(joined)).toEqual(['Close project']);
  });

  it('S4: Share Project… on a tab opens the share sheet for that folder and sends nothing', () => {
    slice.useSharing.setState({ sheet: null, held: null, attempt: null });
    projectTabMenuItems(local, noop)[0]?.run();
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'share', folder: '/Users/someone/p1', name: 'p1' });
  });

  it('S4: the + menu offers Join a Shared Project… after Clone', () => {
    const labels = projectMenuItems(true)
      .filter((r): r is Exclude<typeof r, 'sep'> => r !== 'sep')
      .map((r) => r.label);
    expect(labels.slice(-2)).toEqual(['Clone Repository…', copy.MENU_JOIN_SHARED_PROJECT]);
  });

  it('S4: the File menu’s two rows follow Clone, spelled as the renderer spells them, unaccelerated', () => {
    const menu = read('src/main/menu.ts');
    const clone = menu.indexOf("item('Clone Repository…', 'clone-repository'");
    const shareRow = menu.indexOf(`item('${copy.MENU_SHARE_PROJECT}', 'share-project')`);
    const joinRow = menu.indexOf(`item('${copy.MENU_JOIN_SHARED_PROJECT}', 'join-shared-project')`);
    const recent = menu.indexOf('openRecentMenuItem({');
    expect(clone).toBeGreaterThan(-1);
    expect(shareRow).toBeGreaterThan(clone);
    expect(joinRow).toBeGreaterThan(shareRow);
    expect(recent).toBeGreaterThan(joinRow);
  });

  it('S4: the dock’s row menu is native and a raise goes to the confirmation', () => {
    const dock = read('src/renderer/app/SessionDock.tsx');
    const row = dock.slice(dock.indexOf('function SharedWithRow('), dock.indexOf('function SharedWithSection('));
    expect(row.length).toBeGreaterThan(100);
    expect(row).toContain('setMenu({');
    expect(row).toContain('openRaiseSheet(mac.device)');
    expect(row).toContain('lowerJoinedMac(mac.device)');
    expect(row).toContain('label: MENU_REMOVE');
  });
});

describe('S4: the Settings page', () => {
  const view = (over: Partial<Parameters<typeof settings.SharedProjectsView>[0]>): string =>
    renderToStaticMarkup(
      <settings.SharedProjectsView
        status={ON}
        joins={[]}
        now={0}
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

  // MOVED BY PHASE 378.2 (build/p3782/SPEC.md D5, D7): the page turns the
  // connection on where it is, and no longer sends him to Phone.
  // MOVED BY PHASE 379.3 (build/p3793/SPEC.md D1, D2): with nothing shared the
  // page draws the empty face, under the connection.
  it('S4: with the door off draws the connection, then the empty face, when nothing is shared', () => {
    const html = view({ status: OFF });
    expect(html).toContain('data-connection="settings"');
    expect(html).toContain(copy.CONNECTION_LABEL);
    expect(html).toContain(copy.CONNECTION_SAME);
    expect(html).not.toContain('Open Phone');
    expect(html).not.toContain(copy.BTN_INVITE_MAC);
    expect(html.indexOf('data-connection="settings"')).toBeLessThan(html.indexOf('data-shared-empty="true"'));
    expect(html.split('data-shared-empty="true"')).toHaveLength(2);
  });

  it('S4: groups his folders, the Macs first, with the level pressed and Invite a Mac', () => {
    const status: SharedOwnerStatus = {
      ...ON,
      macs: [{ device: 'dev-1', label: 'mac', folder: '/a', name: 'A', level: 'read', joinedAt: 0 }],
      invites: [
        { id: 'i-1', folder: '/b', name: 'B', end: 0 },
        { id: 'i-2', folder: '/a', name: 'A', end: 0 }
      ]
    };
    const groups = settings.sharedFolderGroups(status);
    expect(groups.map((g) => [g.folder, g.macs.length, g.invites.length])).toEqual([
      ['/a', 1, 1],
      ['/b', 0, 1]
    ]);
    const html = view({ status });
    expect(html).toMatch(/role="radio" aria-checked="true" class="set-segment on"[^>]*data-shared-level="read">Read</);
    expect(html).toMatch(/role="radio" aria-checked="false" class="set-segment"[^>]*data-shared-level="read-write">Read and write</);
    expect(html.split(`>${copy.BTN_INVITE_MAC}<`)).toHaveLength(3);
  });

  it('S4: on the Mac that joined, Joined lists each join with Open and Leave', () => {
    const joins: SharedJoin[] = [
      { id: 'share:0123456789abcdef', name: 'p1', folder: '/Users/someone/p1', from: 'mac', open: false, answering: true, level: 'read' }
    ];
    const html = view({ joins });
    expect(html).toContain(`>${copy.JOINED_GROUP}<`);
    expect(html).toContain('p1 on mac');
    expect(html).toContain(`>${copy.BTN_OPEN}<`);
    expect(html).toContain(`>${copy.BTN_LEAVE}<`);
  });

  it('S4: no effect on the page starts anything but the two reads of main’s own state', () => {
    const text = read('src/renderer/settings/SharedProjectsSection.tsx');
    const effect = text.slice(text.indexOf('useEffect(() => {'), text.indexOf('/** Run one press'));
    const calls = [...effect.matchAll(/api\.(\w+)\(/g)].map((m) => m[1]);
    expect(calls).toEqual(['status', 'joins', 'onChanged', 'onJoins']);
  });
});

// ---------------------------------------------------------------------------
// The events and the Join, over a bridge this file holds
// ---------------------------------------------------------------------------

/** The stubbed window's bridge, which each test below fills with what it needs. */
const bridge = (globalThis as unknown as { window: { gmux: Record<string, unknown> } }).window.gmux;

const { useApp } = await import('../../state/store');
const { showJoinedNotice } = await import('../../state/subscriptions');

describe('S3: the join notice (D14)', () => {
  it('S3: says `<label> joined <name>.`, sticky, with Remove, and Remove removes that Mac', async () => {
    const toasts: { kind: string; text: string; opts: { sticky?: boolean; action?: { label: string; run: () => void } } }[] = [];
    useApp.setState({
      toast: (kind: string, text: string, opts?: (typeof toasts)[number]['opts']) => {
        toasts.push({ kind, text, opts: opts ?? {} });
      }
    } as never);
    const removed: string[] = [];
    bridge.sharing = {
      removeMac: (device: string) => {
        removed.push(device);
        return Promise.resolve(ON);
      }
    };
    showJoinedNotice(useApp, { device: 'dev-1', label: 'mac', name: 'p1' });
    expect(toasts).toHaveLength(1);
    expect(toasts[0]?.kind).toBe('info');
    expect(toasts[0]?.text).toBe('mac joined p1.');
    expect(toasts[0]?.opts.sticky).toBe(true);
    expect(toasts[0]?.opts.action?.label).toBe(copy.BTN_REMOVE);
    toasts[0]?.opts.action?.run();
    expect(removed).toEqual(['dev-1']);
    bridge.sharing = {};
  });
});

describe('S2: the Join lands on its tab (D30, D34)', () => {
  const SHARED: Project = { id: 'p-share', path: '/Users/someone/p1', name: 'p1', machineId: 'share:0123456789abcdef' };
  const JOINED: SharedJoin = {
    id: 'share:0123456789abcdef',
    name: 'p1',
    folder: '/Users/someone/p1',
    from: 'mac',
    open: true,
    answering: true,
    level: 'read'
  };

  beforeEach(() => {
    slice.useSharing.setState({ sheet: null, held: null, attempt: null, joins: [], joinsKnown: true });
    useApp.setState({ projects: [{ id: 'p-local', path: '/Users/someone/here', name: 'here' }], activeProjectId: 'p-local' });
  });

  it('S2: a launch adopts the joins it finds open and switches to none of them', async () => {
    slice.useSharing.setState({ joins: [], joinsKnown: false });
    let reads = 0;
    bridge.projects = {
      list: () => {
        reads++;
        return Promise.resolve([{ id: 'p-local', path: '/Users/someone/here', name: 'here' }, SHARED]);
      }
    };
    // A push that beats the boot read is adopted too, never switched to.
    await slice.applyJoins([JOINED]);
    expect(useApp.getState().activeProjectId).toBe('p-local');
    expect(reads).toBe(0);
    slice.useSharing.setState({ joins: [], joinsKnown: false });
    slice.adoptJoins([JOINED]);
    expect(slice.useSharing.getState().joins).toEqual([JOINED]);
    expect(slice.useSharing.getState().joinsKnown).toBe(true);
    expect(useApp.getState().activeProjectId).toBe('p-local');
    // And the boot read is the adopting one.
    const subs = read('src/renderer/state/subscriptions.ts');
    const boot = subs.slice(subs.indexOf('async function readSharing('), subs.indexOf('async function pullArrival('));
    expect(boot).toContain('sharing.joins().then(adoptJoins, ');
    expect(boot).not.toContain('applyJoins(');
  });

  it('S2: a join main opens reads the project list again and makes its tab the active one', async () => {
    bridge.projects = { list: () => Promise.resolve([{ id: 'p-local', path: '/Users/someone/here', name: 'here' }, SHARED]) };
    await slice.applyJoins([JOINED]);
    expect(useApp.getState().projects.map((p) => p.id)).toEqual(['p-local', 'p-share']);
    expect(useApp.getState().activeProjectId).toBe('p-share');
    // The same list again changes nothing: no read, no switch.
    useApp.setState({ activeProjectId: 'p-local' });
    await slice.applyJoins([JOINED]);
    expect(useApp.getState().activeProjectId).toBe('p-local');
  });

  it('S2: a join that went (Leave) takes its tab, and the active project falls back', async () => {
    slice.useSharing.setState({ joins: [JOINED] });
    useApp.setState({ projects: [{ id: 'p-local', path: '/x', name: 'x' }, SHARED], activeProjectId: 'p-share' });
    bridge.projects = { list: () => Promise.resolve([{ id: 'p-local', path: '/x', name: 'x' }]) };
    await slice.applyJoins([]);
    expect(useApp.getState().projects.map((p) => p.id)).toEqual(['p-local']);
    expect(useApp.getState().activeProjectId).toBe('p-local');
  });

  it('S2: Join sends once for the handle, draws the steps, and on done closes and opens the tab', async () => {
    let calls = 0;
    let finish: (p: { handle: string; step: 'done'; since: number; refusal: null }) => void = noop;
    bridge.sharing = {
      join: (handle: string) => {
        calls++;
        if (calls === 1) return new Promise((res) => (finish = res as typeof finish));
        return Promise.resolve({ handle, step: 'join', since: 5, refusal: null });
      },
      joins: () => Promise.resolve([JOINED])
    };
    bridge.projects = { list: () => Promise.resolve([{ id: 'p-local', path: '/x', name: 'x' }, SHARED]) };
    const run = slice.startJoin(ARRIVAL);
    expect(slice.useSharing.getState().sheet).toEqual({ kind: 'joining' });
    expect(slice.useSharing.getState().attempt?.progress.step).toBe('finding');
    // A second press while it runs starts nothing.
    await slice.startJoin(ARRIVAL);
    expect(calls).toBe(1);
    finish({ handle: 'h1', step: 'done', since: 9, refusal: null });
    await run;
    expect(slice.useSharing.getState().sheet).toBeNull();
    expect(slice.useSharing.getState().attempt).toBeNull();
    expect(useApp.getState().activeProjectId).toBe('p-share');
    bridge.sharing = {};
  });

  it('S2: a refused link is never joined: nothing is sent', async () => {
    let calls = 0;
    bridge.sharing = {
      join: () => {
        calls++;
        return Promise.resolve({ handle: 'h1', step: 'done', since: 0, refusal: null });
      }
    };
    await slice.startJoin({ ...ARRIVAL, refusal: 'This link has expired.' });
    expect(calls).toBe(0);
    expect(slice.useSharing.getState().attempt).toBeNull();
    bridge.sharing = {};
  });

  it('S2: a refusal behind a hidden sheet is said by a notice, never to nobody', async () => {
    const toasts: string[] = [];
    useApp.setState({ toast: (_k: string, text: string) => toasts.push(text) } as never);
    let finish: (p: unknown) => void = noop;
    bridge.sharing = {
      join: () => new Promise((res) => (finish = res)),
      joins: () => Promise.resolve([])
    };
    const run = slice.startJoin(ARRIVAL);
    slice.hideJoining();
    expect(slice.useSharing.getState().sheet).toBeNull();
    finish({ handle: 'h1', step: 'refused', since: 1, refusal: 'This link no longer works.' });
    await run;
    expect(toasts).toEqual(['This link no longer works.']);
    expect(slice.useSharing.getState().attempt).toBeNull();
    bridge.sharing = {};
  });
});

describe('S4: the File rows’ arms', () => {
  it('S4: Share Project… opens the sheet for a project on this Mac and answers one sentence otherwise', () => {
    const text = read('src/renderer/app/menu-actions.ts');
    const arm = text.slice(text.indexOf("case 'share-project': {"), text.indexOf("case 'join-shared-project': {"));
    // MOVED BY PHASE 379.3 (build/p3793/SPEC.md D7): the rule is declared once,
    // `canShareProject` in ../shareable.ts, which the tab's menu and Settings ask too.
    expect(arm).toContain('!canShareProject(project)');
    expect(arm).toContain("s.toast('info', SHARE_NEEDS_LOCAL)");
    expect(arm).toContain('openShareSheet(project.path, project.name)');
    expect(arm.indexOf('if (sheetOpen) return;')).toBeGreaterThan(-1);
  });

  it('S4: a project this Mac joined offers no new session in the dock or the strip (D32)', () => {
    const dock = read('src/renderer/app/SessionDock.tsx');
    expect(dock).toContain('const joined = isSharedProject(project);');
    expect(dock).toMatch(/\{joined \? null : \(\s*<>\s*<button/);
    const strip = read('src/renderer/app/SessionStrip.tsx');
    expect(strip).toContain('offersNew={!isSharedProject(project)}');
    expect(strip).toMatch(/\{offersNew \? \(\s*<>\s*<button/);
  });
});

describe('the reads the surfaces share', () => {
  it('a joined tab wears the owner’s Mac: its sessions’ machine, else the join’s From', () => {
    const joined: Project = { id: 'p', path: '/Users/someone/p1', name: 'p1', machineId: 'share:0123456789abcdef' };
    const carried: SessionMachine = {
      id: 'share:0123456789abcdef',
      label: 'mac',
      color: 'green',
      answering: true,
      canRestore: false,
      restoreReason: null
    };
    const session = { id: 'share:0123456789abcdef:s', machine: carried } as unknown as Session;
    const joins: SharedJoin[] = [
      { id: 'share:0123456789abcdef', name: 'p1', folder: '/Users/someone/p1', from: 'mac-from-link', open: true, answering: false, level: null }
    ];
    expect(slice.sharedTabMachine(joined, [session], joins)).toBe(carried);
    expect(slice.sharedTabMachine(joined, [], joins)?.label).toBe('mac-from-link');
    expect(slice.sharedTabMachine(joined, [], joins)?.answering).toBe(false);
    expect(slice.sharedTabMachine(joined, [], [])).toBeNull();
    expect(slice.sharedTabMachine({ machineId: 'studio' }, [session], joins)).toBeNull();
  });

  it('the clock words are D3’s: a fixed day word and a 24-hour minute', () => {
    const at = new Date(2026, 11, 3, 9, 5, 0).getTime();
    expect(copy.dayClockOf(at)).toBe('Thu 09:05');
    expect(copy.linkOpenUntil(at)).toBe('Link open until Thu 09:05');
    expect(copy.elapsedOf(80_400)).toBe('1:20');
    expect(copy.elapsedOf(-5)).toBe('0:00');
    const now = new Date(2026, 11, 3, 18, 0, 0).getTime();
    expect(copy.joinedAtLine(new Date(2026, 11, 3, 16, 2).getTime(), now)).toBe('Joined today at 16:02');
    expect(copy.joinedAtLine(new Date(2026, 11, 2, 16, 2).getTime(), now)).toBe('Joined yesterday at 16:02');
    expect(copy.joinedAtLine(new Date(2026, 10, 30, 16, 2).getTime(), now)).toBe('Joined Mon at 16:02');
    expect(copy.joinedAtLine(new Date(2026, 10, 2, 16, 2).getTime(), now)).toBe('Joined 2 Nov 2026');
  });
});
