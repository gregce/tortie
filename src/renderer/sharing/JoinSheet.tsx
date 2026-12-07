/**
 * The join sheet, on the SECOND Mac (Phase 378, build/p378/SPEC.md D20 to D23,
 * D27, D28, D43): what a `tortie://join` link fills, or what a pasted link
 * fills, and the one press that sends anything to the Mac it names.
 *
 * Title `Join a Shared Project`; the field `Invite link`; the rows `Project`,
 * `From` and `You get` (`Sessions, to read`); `Cancel` and `Join`. 17 words
 * since Phase 380 (21, the brief's count, before it). A link main refused
 * draws its one sentence in place of the rows (D28).
 *
 * PHASE 380 (build/p380/SPEC.md D18): Claude Code's mark and `Claude Code
 * sessions only` are drawn under the rows for an ORCHESTRATOR link alone,
 * whose owner always shares Claude Code's sessions. A Sessions link cannot
 * say which agents before Join, because its owner may be on 0.121.0 (Claude
 * Code's alone) or later (every agent's), and `Sessions, to read` is true of
 * both, so it draws no line, and neither does an empty sheet. An Orchestrator
 * link main refused keeps the line, as every sheet drew it before.
 *
 * NOTHING IS SENT BEFORE JOIN (D21). The rows are main's reading of the link,
 * made by the parser with no lookup; this sheet holds an opaque handle and the
 * display fields, never the link's keys or its secret (D20). A paste goes to
 * main ONCE, through the same parser (`sharing:readLink`), and the field is
 * cleared; nothing typed is sent, because a link is never typed.
 *
 * JOIN IS NEVER THE DEFAULT, AND NOTHING ARMS IT FOR A MOMENT (D23). The sheet
 * has no default button: Return in the field presses nothing, and the focus
 * starts in the field. And for {@link JOIN_INERT_MS} after the sheet draws, or
 * after what it draws changes, a press on Join is DROPPED: a page or an agent
 * can fire a link while he types, and the press he meant for something else
 * must not land on Join.
 *
 * PHASE 379, AN ORCHESTRATOR LINK (build/p379/SPEC.md D18, D29, §6). A link
 * whose arrival main reads as `orchestrator` (its `m=o`) draws, after Project
 * and From: `You get` `Sessions and its folder`; `You give` `Your sessions, to
 * read`, because joining gives his Mac this Mac's Claude Code sessions of the
 * project to read, and the second person consents to that way back BEFORE
 * anything is sent (THE CAP; research 148 Q4, his yes); and `Into` with the
 * folder the code is cloned into, named before Join (main composes it). 30
 * words, the glyph line among them. A Sessions link draws Phase 378's three
 * rows. Join's rules above hold for both, unchanged.
 *
 * PHASE 379.2 (build/p3792/SPEC.md D7, D10): when `~/<name>` already holds its
 * own `.git` folder (main's `intoExisting`), Into names both folders, that one
 * first (`~/p1 or ~/p1-2`), its hover saying when the first is used, because
 * before Join the share's remote is not known; 32 words then.
 *
 * PHASE 379.5 (his report of 2026-12-06, "when i click on the link from the
 * receiving mac, it opens the dialog but doesn't paste into the URL section",
 * and his choice, "Masked link"): once main has read a link, clicked or
 * pasted, the field shows `tortie://join · secret hidden`, still taking a paste
 * and nothing typed, exactly as the empty field did, so the sheet no longer looks as if the link never
 * arrived. The text is a constant: nothing of the link reaches this window, as
 * D20 holds. A link main refused, or none, leaves the field empty.
 */

import React, { useEffect, useRef } from 'react';
import type { SharedArrival } from '@shared/ipc';
import { gmuxBridge } from '../bridge';
import { AgentIcon } from '../icons';
import { sheetKeyDown } from './ShareSheet';
import {
  cancelJoinSheet,
  showPastedArrival,
  startJoin,
  useSharing
} from '../state/sharing-slice';
import {
  BTN_CANCEL,
  BTN_JOIN,
  CLAUDE_ONLY,
  JOIN_LINK_RECEIVED,
  JOIN_TITLE,
  LABEL_INVITE_LINK,
  ROW_FROM,
  ROW_INTO,
  ROW_PROJECT,
  ROW_YOU_GET,
  ROW_YOU_GIVE,
  YOU_GET_ORCHESTRATOR,
  YOU_GET_READ,
  YOU_GIVE_READ,
  intoEither,
  intoExistingNote
} from './sharing-copy';
import './sharing.css';

/** Whether an arrival is an Orchestrator link: main said so (`m=o`); absent means Sessions (§7.1). */
export function arrivalIsOrchestrator(arrival: Pick<SharedArrival, 'flavor'> | null): boolean {
  return arrival?.flavor === 'orchestrator';
}

/** One row of the join sheet: its label, its value, and a hover of its own when it has one. */
export interface JoinRow {
  label: string;
  value: string;
  title?: string;
}

/**
 * The rows a readable link fills, in order (D18, D43): what Phase 378 drew for
 * a Sessions link, and for an Orchestrator link what it gets, what it gives
 * and where the code goes. One composer, so the sheet and its test cannot
 * disagree on an order. Since Phase 379.2 (D7, D10) Into names main's
 * `intoExisting` first when main sends one, with its own hover.
 */
export function joinRowsOf(arrival: SharedArrival): JoinRow[] {
  if (!arrivalIsOrchestrator(arrival)) {
    return [
      { label: ROW_PROJECT, value: arrival.project },
      { label: ROW_FROM, value: arrival.from },
      { label: ROW_YOU_GET, value: YOU_GET_READ }
    ];
  }
  const rows: JoinRow[] = [
    { label: ROW_PROJECT, value: arrival.project },
    { label: ROW_FROM, value: arrival.from },
    { label: ROW_YOU_GET, value: YOU_GET_ORCHESTRATOR },
    { label: ROW_YOU_GIVE, value: YOU_GIVE_READ }
  ];
  const into = arrival.into ?? null;
  if (into !== null && into !== '') {
    const existing = arrival.intoExisting ?? null;
    if (existing !== null && existing !== '' && existing !== into) {
      rows.push({ label: ROW_INTO, value: intoEither(existing, into), title: intoExistingNote(existing) });
    } else {
      rows.push({ label: ROW_INTO, value: into });
    }
  }
  return rows;
}

/** How long Join stays inert after the sheet draws or its rows change (D23). */
export const JOIN_INERT_MS = 600;

/**
 * Whether a press at `now` lands on Join. Pure, so the rule is held by a test
 * rather than by a timer: a press inside the inert window is dropped, and a
 * link main refused, or none at all, is never joined.
 */
export function joinPressLands(arrival: SharedArrival | null, armedAt: number, now: number): boolean {
  if (arrival === null || arrival.refusal !== null) return false;
  return now >= armedAt;
}

export interface JoinSheetViewProps {
  arrival: SharedArrival | null;
  /** Join's press, already held to the inert window by the caller. */
  onJoin(): void;
  onCancel(): void;
  /** A paste in the field: its text, to be read by main once. */
  onPasteText(text: string): void;
  fieldRef?: React.Ref<HTMLInputElement>;
}

/** The sheet as drawn, from props alone (the tests render this). */
export function JoinSheetView({ arrival, onJoin, onCancel, onPasteText, fieldRef }: JoinSheetViewProps): React.JSX.Element {
  const refusal = arrival?.refusal ?? null;
  const readable = arrival !== null && refusal === null;
  return (
    <div
      className="modal-scrim"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        className="modal sharing-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={JOIN_TITLE}
        data-sharing-sheet="join"
        // Tab stays inside, Escape closes, and RETURN PRESSES NOTHING: a
        // focused button still answers its own Return (Cancel cancels), and
        // anywhere else Return is swallowed, so no Return ever reaches Join.
        onKeyDown={(e) => sheetKeyDown(e, onCancel)}
      >
        <h2 className="modal-title">{JOIN_TITLE}</h2>
        <div className="field">
          <label className="field-label" htmlFor="sharing-join-link">
            {LABEL_INVITE_LINK}
          </label>
          <input
            id="sharing-join-link"
            ref={fieldRef}
            className={readable ? 'input input-mono sharing-link-received' : 'input input-mono'}
            value={readable ? JOIN_LINK_RECEIVED : ''}
            spellCheck={false}
            autoComplete="off"
            onChange={() => undefined}
            onPaste={(e) => {
              e.preventDefault();
              const text = e.clipboardData.getData('text/plain');
              if (text.length > 0) onPasteText(text);
            }}
          />
        </div>
        {refusal !== null ? (
          <p className="sharing-sentence" data-sharing-refusal="link">
            {refusal}
          </p>
        ) : readable ? (
          <dl className="sharing-rows">
            {joinRowsOf(arrival).map((row) => (
              <div key={row.label} className="sharing-row">
                <dt>{row.label}</dt>
                <dd title={row.title ?? (row.label === ROW_INTO ? row.value : undefined)}>{row.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {arrivalIsOrchestrator(arrival) ? (
          // Phase 380 (D18): an Orchestrator link alone says Claude Code.
          <p className="sharing-glyph-line">
            <AgentIcon agent="claude" size={14} className="sharing-glyph" />
            <span>{CLAUDE_ONLY}</span>
          </p>
        ) : null}
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            {BTN_CANCEL}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!readable}
            data-sharing-press="join"
            onClick={onJoin}
          >
            {BTN_JOIN}
          </button>
        </div>
      </div>
    </div>
  );
}

/** The join sheet as the main window mounts it: the slice's arrival, main's reads. */
export function JoinSheet(): React.JSX.Element | null {
  const sheet = useSharing((s) => s.sheet);
  const arrival = sheet?.kind === 'join' ? sheet.arrival : null;
  const fieldRef = useRef<HTMLInputElement | null>(null);
  // When Join may first land: the render that draws the sheet, then every
  // render that draws a different arrival. Set DURING that render rather than
  // in an effect after it, so no press can fall between the draw and the arm.
  const armed = useRef<{ arrival: SharedArrival | null; at: number } | null>(null);
  if (armed.current === null || armed.current.arrival !== arrival) {
    armed.current = { arrival, at: performance.now() + JOIN_INERT_MS };
  }

  useEffect(() => {
    requestAnimationFrame(() => fieldRef.current?.focus());
  }, []);

  if (sheet?.kind !== 'join') return null;

  return (
    <JoinSheetView
      arrival={arrival}
      fieldRef={fieldRef}
      onCancel={cancelJoinSheet}
      onJoin={() => {
        if (!joinPressLands(arrival, armed.current?.at ?? Number.POSITIVE_INFINITY, performance.now())) return;
        if (arrival !== null) void startJoin(arrival);
      }}
      onPasteText={(text) => {
        const api = gmuxBridge()?.sharing;
        if (api === undefined || api === null) return;
        void api.readLink(text).then(showPastedArrival, () => undefined);
      }}
    />
  );
}
