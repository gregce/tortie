/**
 * The setup sheet, on the SECOND Mac (Phase 379, build/p379/SPEC.md D19 to
 * D22; his brief G8, mocks o2 and o4): where one Orchestrator join's setup
 * stands, in six rows drawn in the Phone page's step style, and Start.
 *
 * THE ROWS ARE MAIN'S. `src/main/sharing/setup.ts` composes every row's label,
 * its right-hand words, its bar and the line under it (`SharedSetupRow`) and
 * keeps them in the join record, so a relaunch draws where the setup stood;
 * this sheet draws main's bytes and composes none of them. A row is done (the
 * check), running (the turn), failed (the error mark) or next (its number);
 * Claude Code's row carries its mark. The Code row's bar is the clone engine's
 * own (`.clone-bar`), showing git's percent within its phase and never a
 * number git did not print.
 *
 * TWO FACES. While a row Start needs still runs: title `Setting up <name>`
 * and `Hide`, which closes the sheet while the setup goes on (Settings, Shared
 * Projects, `Set up` brings it back). Once every row Start needs is done:
 * title `<name> is ready`, main's one line about the session Start makes, and
 * `Review`, `Later`, `Start`. THE LINE IS MAIN'S (Phase 379.1,
 * build/p3791/SPEC.md D3, D4): `SharedSetup.line`, `Starts without permission
 * prompts.` exactly when the person's own launch defaults turn Claude Code's
 * prompts off, and null otherwise, when the sheet says nothing about prompts;
 * it follows Launch defaults while the sheet is open, on main's `sharing:setup`.
 * Start is never refused for the Skip all permissions default, so no press here
 * sends a person to Launch defaults. Review draws the version's rules files
 * whole and the key names under the rows (`RulesReviewBody`); Later closes. A
 * press main refused with a sentence draws it in the line's place. 33 words a
 * face, at most.
 *
 * START IS NEVER THE DEFAULT. No form, no focus on it, and Return on the sheet
 * presses nothing (`sheetKeyDown`); it is off until main's review answered, so
 * the press names the rules version and the key names the sheet READ, and the
 * line it drew, and main records exactly those (refusal 8) and starts nothing
 * the line did not describe (D6). A press while one runs is that one. Once it
 * answers, the sheet closes: the orchestrator runs in the clone's project,
 * whose tab the clone opened.
 *
 * IT NAMES NO WINDOW'S STORE. The main window's sharing sheets
 * (`../app/lazy-modals.tsx`) and the Settings window's `Set up` each hand it
 * the join and their own close, so the Settings window loads none of the main
 * window's stores with it, the rule the share sheet keeps. Every colour and
 * measure is a token; its two inline styles (the bar's width, a failed row's
 * mark) are token-only because the phase gives it no stylesheet of its own.
 *
 * THE CODE ROW'S PRESS (Phase 383, build/p383/SPEC.md D9, D11). Before Start,
 * while main sends the copies a join may use (`SharedSetup.copies`), the Code
 * row's right-hand words are a press (`CopyChoice`) with main's words as its
 * text: it reads main's copies once and opens a NATIVE menu of them, a fresh
 * copy and `Use a folder I already have…`, and sends the one item pressed.
 * Main's sentence for a folder it would not use is drawn under the rows, as
 * given, until the next press answers. After Start nothing chooses again
 * (379.6 D7): the row is main's words, drawn as before, with no press.
 */

import React, { useEffect, useRef, useState } from 'react';
import type { SharedCopies, SharedRulesReview, SharedSetup, SharedSetupRow } from '@shared/ipc';
import { gmuxBridge } from '../bridge';
import { AgentIcon, Codicon } from '../icons';
import { CopyChoice } from './CopyChoice';
import { RulesReviewBody, bareJoinId } from './RuleSheet';
import { sheetKeyDown } from './ShareSheet';
import { BTN_HIDE, BTN_LATER, BTN_REVIEW, BTN_START, readyTitle, setupTitle } from './sharing-copy';
import '../settings/phone-section.css';
import '../app/clone-repo.css';
import './sharing.css';

/** The bridge's sharing member, or null where there is no preload. */
function sharingApi(): NonNullable<ReturnType<typeof gmuxBridge>>['sharing'] | null {
  const api = gmuxBridge()?.sharing;
  return api === undefined || api === null ? null : api;
}

/** The bar runs the step's width: the step body lays its children out at their own width. */
const BAR_STYLE: React.CSSProperties = { alignSelf: 'stretch', marginTop: 0 };
/** A failed row's mark, in the error colour, in the slot the number and the check share. */
const FAILED_STYLE: React.CSSProperties = { color: 'var(--error)' };

/** One row's mark: done, running, failed or next. */
function RowMark({ row, index }: { row: SharedSetupRow; index: number }): React.JSX.Element {
  switch (row.state) {
    case 'done':
      return <Codicon name="check" className="phone-step-mark phone-step-done" />;
    case 'running':
      return <span className="phone-step-mark sharing-spin" aria-hidden="true" />;
    case 'failed':
      return (
        <span className="phone-step-mark phone-step-num" style={FAILED_STYLE} aria-hidden="true">
          <Codicon name="error" size="sm" />
        </span>
      );
    case 'next':
      return (
        <span className="phone-step-mark phone-step-num" aria-hidden="true">
          {String(index + 1)}
        </span>
      );
  }
}

/**
 * One of the six rows, as main composed it. `choice`, the Code row's press
 * before Start, is drawn in the place of its right-hand words, which it
 * carries as its own text (Phase 383).
 */
function SetupRowView({ row, index, choice = null }: { row: SharedSetupRow; index: number; choice?: React.ReactNode }): React.JSX.Element {
  const bar = row.state === 'running' && row.percent !== null;
  return (
    <div
      className="phone-step"
      data-setup-row={row.id}
      data-state={row.state}
      data-done={row.state === 'done' ? 'true' : undefined}
      data-current={row.state === 'running' ? 'true' : undefined}
    >
      <div className="phone-step-head">
        <RowMark row={row} index={index} />
        <span className="phone-step-title">
          {row.id === 'claude' ? <AgentIcon agent="claude" size={14} className="sharing-glyph" /> : null}
          {row.label}
        </span>
        {choice !== null ? (
          <span className="phone-step-state" title={row.detail}>
            {choice}
          </span>
        ) : row.detail.length > 0 ? (
          <span className="phone-step-state" title={row.detail}>
            {row.detail}
          </span>
        ) : null}
      </div>
      {bar || row.sub !== null ? (
        <div className="phone-step-body">
          {bar ? (
            <div
              className="clone-bar"
              style={BAR_STYLE}
              role="progressbar"
              aria-label={row.label}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={row.percent ?? 0}
            >
              <div className="clone-bar-fill" style={{ width: `${String(row.percent ?? 0)}%` }} />
            </div>
          ) : null}
          {row.sub !== null ? <p className="phone-line">{row.sub}</p> : null}
        </div>
      ) : null}
    </div>
  );
}

export interface SetupSheetViewProps {
  setup: SharedSetup;
  /** Main's review once it answered: what Review shows and what Start names. Null until then. */
  review: SharedRulesReview | null;
  /** Review was pressed: the files and the names are drawn under the rows. */
  reviewing: boolean;
  /** A Start is in flight. */
  busy: boolean;
  /** The last press's refusal, main's one sentence, or null (a refusal with nothing to say draws none). */
  refused: string | null;
  /** Main's sentence from the Code row's last press (Phase 383, D5), or null. */
  copySentence?: string | null;
  /** Main's copies after the Code row's press read or answered them. */
  onCopies?(copies: SharedCopies): void;
  onHide(): void;
  onLater(): void;
  onReview(): void;
  onStart(): void;
}

/** PURE. Whether Start may be pressed now: ready, not started, main's review answered, no press in flight. */
export function startMayPress(props: Pick<SetupSheetViewProps, 'setup' | 'review' | 'busy'>): boolean {
  return props.setup.ready && !props.setup.started && props.review !== null && !props.busy;
}

/**
 * PURE. Whether the Code row draws its press (Phase 383, D11): main sent the
 * copies, which it does only before Start, and Start has not run.
 */
export function codeRowChooses(setup: SharedSetup): boolean {
  return !setup.started && setup.copies !== undefined && setup.copies !== null;
}

/** A view with no listener: what a press answered is dropped. */
const noCopies = (): void => undefined;

/** The sheet as drawn, from props alone (the tests render this). */
export function SetupSheetView(props: SetupSheetViewProps): React.JSX.Element {
  const { setup, review, reviewing } = props;
  const ready = setup.ready && !setup.started;
  const chooses = codeRowChooses(setup);
  const copySentence = chooses && props.copySentence !== undefined && props.copySentence !== null && props.copySentence !== '' ? props.copySentence : null;
  const title = ready ? readyTitle(setup.name) : setupTitle(setup.name);
  return (
    <div className="modal-scrim">
      <div
        className="modal sharing-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-sharing-sheet="setup"
        data-setup-face={ready ? 'ready' : 'setting-up'}
        // Escape is Hide while it sets up and Later once ready; Return presses nothing.
        onKeyDown={(e) => sheetKeyDown(e, ready ? props.onLater : props.onHide)}
      >
        <h2 className="modal-title">{title}</h2>
        <div className="sharing-steps phone-steps">
          {setup.rows.map((row, i) => (
            <SetupRowView
              key={row.id}
              row={row}
              index={i}
              choice={
                chooses && row.id === 'code' ? (
                  <CopyChoice target={{ joinId: setup.joinId }} text={row.detail} onCopies={props.onCopies ?? noCopies} />
                ) : null
              }
            />
          ))}
        </div>
        {copySentence !== null ? (
          // Main's sentence for a folder it would not use (D5), as given.
          <p className="sharing-sentence" data-setup-copy-sentence="">
            {copySentence}
          </p>
        ) : null}
        {ready ? (
          props.refused !== null ? (
            <p className="sharing-sentence" data-setup-refusal="">
              {props.refused}
            </p>
          ) : setup.line !== null ? (
            // Main's line, drawn only when it is true of the session Start makes (Phase 379.1, D3, D4).
            <p className="phone-line" data-setup-line="">
              {setup.line}
            </p>
          ) : null
        ) : null}
        {ready && reviewing && review !== null ? <RulesReviewBody review={review} /> : null}
        <div className="modal-actions">
          {ready ? (
            <>
              <button
                type="button"
                className="btn btn-secondary modal-action-alt"
                disabled={review === null}
                aria-pressed={reviewing}
                onClick={props.onReview}
              >
                {BTN_REVIEW}
              </button>
              <button type="button" className="btn btn-secondary" onClick={props.onLater}>
                {BTN_LATER}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!startMayPress(props)}
                data-sharing-press="start"
                onClick={props.onStart}
              >
                {BTN_START}
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-secondary" onClick={props.onHide}>
              {BTN_HIDE}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * The setup sheet as a window mounts it: the main window's sharing sheets
 * (`../app/lazy-modals.tsx`) and the Settings window's `Set up`
 * (`../settings/SharedProjectsSection.tsx`) each hand it the join and their
 * own close. It names neither window's store, so the Settings window loads no
 * store of the main window's with it (the rule the share sheet keeps). Main's
 * setup is read on open and followed through `sharing:setup`, its line among
 * it, and once it is ready main's review is read for Start's two reads.
 */
export function SetupSheet(props: { joinId: string; onClose: () => void }): React.JSX.Element | null {
  const joinId = bareJoinId(props.joinId);
  const closeRef = useRef(props.onClose);
  closeRef.current = props.onClose;
  const [setup, setSetup] = useState<SharedSetup | null>(null);
  const [review, setReview] = useState<SharedRulesReview | null>(null);
  const [reviewing, setReviewing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [refused, setRefused] = useState<string | null>(null);
  const [copySentence, setCopySentence] = useState<string | null>(null);

  // The setup, read on open and followed.
  useEffect(() => {
    const api = sharingApi();
    if (api === null) return;
    let live = true;
    void api.setup(joinId).then(
      (next) => {
        if (!live) return;
        // Not an Orchestrator join (left, or kept as a Sessions join): nothing to draw.
        if (next === null) closeRef.current();
        else setSetup(next);
      },
      () => undefined
    );
    const off = api.onSetup((next) => {
      if (!live || bareJoinId(next.joinId) !== joinId) return;
      setSetup(next);
      // Main's line is in the setup itself; a press's answer is about the moment
      // it was pressed, so a setup that moved since asks the sheet again.
      setRefused(null);
    });
    return () => {
      live = false;
      off();
    };
  }, [joinId]);

  // Once ready, main's review: the version and the names Start will name. Read
  // again whenever main's setup moves while the sheet is up.
  const readyKey = setup !== null && setup.ready && !setup.started ? JSON.stringify(setup.rows) : null;
  useEffect(() => {
    const api = sharingApi();
    if (api === null || readyKey === null) return;
    let live = true;
    void api.review(joinId).then(
      (next) => {
        if (live) setReview(next);
      },
      () => undefined
    );
    return () => {
      live = false;
    };
  }, [joinId, readyKey]);

  if (setup === null) return null;

  const start = (): void => {
    const api = sharingApi();
    if (api === null || review === null || busy) return;
    setBusy(true);
    setRefused(null);
    // The press names what the sheet drew: the version and the names Review read, and main's line (D6).
    void api.start({ joinId, versionRead: review.version, namesRead: review.keyNames ?? [], lineRead: setup.line }).then(
      (answer) => {
        setBusy(false);
        if (answer.ok) {
          // The orchestrator runs in the clone's project. Main added that
          // project, and a window lists projects only when it asks, so main
          // tells every window the session Start made (`sharing:started`)
          // and the MAIN window opens it, whichever window this sheet is in
          // (the fix round, lens C: pressed in Settings, it was opened
          // nowhere).
          closeRef.current();
          return;
        }
        // Main's sentence, or none: a press over a line main no longer draws
        // is refused with nothing to say, and main sends the setup again.
        setRefused(answer.sentence);
        // A rule or a name moved since the sheet read it: read them again.
        void api.review(joinId).then(setReview, () => undefined);
      },
      () => {
        setBusy(false);
      }
    );
  };

  return (
    <SetupSheetView
      setup={setup}
      review={review}
      reviewing={reviewing}
      busy={busy}
      refused={refused}
      copySentence={copySentence}
      onCopies={(copies) => {
        // Main's word on the press; the next press's answer replaces it.
        setCopySentence(copies.sentence);
        // The Code row is main's: read the setup once more, so the row draws
        // the choice whether or not main's `sharing:setup` has come yet.
        const api = sharingApi();
        if (api === null) return;
        void api.setup(joinId).then(
          (next) => {
            if (next !== null) setSetup(next);
          },
          () => undefined
        );
      }}
      onHide={() => closeRef.current()}
      onLater={() => closeRef.current()}
      onReview={() => setReviewing((r) => !r)}
      onStart={start}
    />
  );
}
