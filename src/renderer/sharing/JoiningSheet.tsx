/**
 * The joining sheet, on the SECOND Mac (Phase 378, build/p378/SPEC.md D34,
 * D43): where a Join stands, in three rows drawn in the Phone page's step
 * style.
 *
 * Title `Joining <name>`. `Finding <From>` with the time so far while the
 * first `/pair` is in flight, DNS included, and under it `The first time can
 * take a few minutes.`, because a public name took about eight minutes to
 * resolve the first time (research 147 §9.10). Then `Join` and `Sessions`:
 * each `next` until it is reached, its own time while it runs, and a check
 * once done. `Stop` and `Hide`. 19 words.
 *
 * PHASE 380 (build/p380/SPEC.md D18): the third row was Claude Code's mark and
 * `Claude Code sessions`. A Sessions share made since reaches every agent's
 * sessions, and before the owner answers this Mac cannot know which kind the
 * link is, so the row names no agent and draws no mark, for every attempt.
 *
 * STOP ends the attempt and main writes nothing; HIDE closes the sheet and the
 * attempt runs on (the slice holds it, not this component), so a Join that
 * finishes behind a closed sheet still lands on its tab, and one refused there
 * is said by a notice.
 *
 * THE ROWS ARE MAIN'S. `sharing:join` answers where the attempt stands
 * (`finding`, `join`, `sessions`) and since when; this sheet only draws that
 * and ticks the clock once a second while a row runs. A refusal is main's one
 * sentence (D28), drawn in place of the rows with `Done`.
 */

import React, { useEffect, useState } from 'react';
import type { SharedJoinStep } from '@shared/ipc';
import { Codicon } from '../icons';
import { sheetKeyDown } from './ShareSheet';
import {
  dismissJoining,
  hideJoining,
  stopJoin,
  useSharing
} from '../state/sharing-slice';
import type { SharingAttempt } from '../state/sharing-slice';
import {
  BTN_DONE,
  BTN_HIDE,
  BTN_STOP,
  FIRST_TIME_NOTE,
  STATE_NEXT,
  STEP_JOIN,
  STEP_SESSIONS,
  elapsedOf,
  findingRow,
  joiningTitle,
  stripNotAnswering
} from './sharing-copy';
import '../settings/phone-section.css';
import './sharing.css';

/** The three rows, in order, and the step each is the running one for. None draws a mark (D18). */
const ROWS: readonly { step: Exclude<SharedJoinStep, 'done' | 'refused' | 'stopped'> }[] = [
  { step: 'finding' },
  { step: 'join' },
  { step: 'sessions' }
];

/** A row's face at a step: done, running or next. Pure, for the test. */
export function rowFace(row: number, step: SharedJoinStep): 'done' | 'running' | 'next' {
  if (step === 'done') return 'done';
  const at = ROWS.findIndex((r) => r.step === step);
  if (at < 0) return 'next';
  if (row < at) return 'done';
  return row === at ? 'running' : 'next';
}

export interface JoiningSheetViewProps {
  attempt: SharingAttempt;
  /** The clock, for the running row's time. */
  now: number;
  onStop(): void;
  onHide(): void;
  onDone(): void;
}

/** The sheet as drawn, from props alone (the tests render this). */
export function JoiningSheetView({ attempt, now, onStop, onHide, onDone }: JoiningSheetViewProps): React.JSX.Element {
  const { progress } = attempt;
  const refused = progress.step === 'refused';
  const title = joiningTitle(attempt.project);
  const titles = [findingRow(attempt.from), STEP_JOIN, STEP_SESSIONS];
  return (
    <div className="modal-scrim">
      <div
        className="modal sharing-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-sharing-sheet="joining"
        // Escape is Hide while the Join runs and Done once it was refused;
        // Return presses nothing, as on every sharing sheet.
        onKeyDown={(e) => sheetKeyDown(e, refused ? onDone : onHide)}
      >
        <h2 className="modal-title">{title}</h2>
        {refused ? (
          <p className="sharing-sentence" data-sharing-refusal="join">
            {progress.refusal ?? stripNotAnswering(attempt.from)}
          </p>
        ) : (
          <div className="sharing-steps phone-steps">
            {ROWS.map((row, i) => {
              const face = rowFace(i, progress.step);
              return (
                <div
                  key={row.step}
                  className="phone-step"
                  data-sharing-step={row.step}
                  data-done={face === 'done' ? 'true' : undefined}
                  data-current={face === 'running' ? 'true' : undefined}
                >
                  <div className="phone-step-head">
                    {face === 'done' ? (
                      <Codicon name="check" className="phone-step-mark phone-step-done" />
                    ) : face === 'running' ? (
                      <span className="phone-step-mark sharing-spin" aria-hidden="true" />
                    ) : (
                      <span className="phone-step-mark phone-step-num" aria-hidden="true">
                        {String(i + 1)}
                      </span>
                    )}
                    <span className="phone-step-title">{titles[i]}</span>
                    {face === 'done' ? null : (
                      <span className="phone-step-state num">
                        {face === 'running' ? elapsedOf(now - progress.since) : STATE_NEXT}
                      </span>
                    )}
                  </div>
                  {i === 0 && face === 'running' ? (
                    <div className="phone-step-body">
                      <p className="phone-line">{FIRST_TIME_NOTE}</p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
        <div className="modal-actions">
          {refused ? (
            <button type="button" className="btn btn-primary" onClick={onDone}>
              {BTN_DONE}
            </button>
          ) : (
            <>
              <button type="button" className="btn btn-secondary modal-action-alt" onClick={onStop}>
                {BTN_STOP}
              </button>
              <button type="button" className="btn btn-secondary" onClick={onHide}>
                {BTN_HIDE}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** The joining sheet as the main window mounts it: the slice's attempt, a one second clock. */
export function JoiningSheet(): React.JSX.Element | null {
  const sheet = useSharing((s) => s.sheet);
  const attempt = useSharing((s) => s.attempt);
  const [now, setNow] = useState(() => Date.now());
  const running = attempt !== null && attempt.progress.step !== 'refused';

  useEffect(() => {
    if (!running) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  if (sheet?.kind !== 'joining' || attempt === null) return null;
  return <JoiningSheetView attempt={attempt} now={now} onStop={stopJoin} onHide={hideJoining} onDone={dismissJoining} />;
}
