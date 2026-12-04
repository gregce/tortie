/**
 * The rule sheet, on the SECOND Mac (Phase 379, build/p379/SPEC.md D20, D21;
 * his brief G8 part 7, mock o7): what a changed rule or a new key name asks
 * before the second person's sessions may run it.
 *
 * WHAT IT DRAWS. Title `<his Mac> changed a rule`; under it each changed file's
 * path in the hub's tree and its difference, a removed line on the error wash
 * and an added one on the success wash, read in a diff of Tortie's own drawing
 * (jsdiff's hunks, the library the editor's diff already loads, three lines of
 * context); a file the accepted version did not hold is drawn whole. When only
 * key names wait, the title is the notice's own sentence and the names are
 * listed. `Not now` closes and records nothing; `Accept` records the version
 * the sheet READ by its hash, and the names it listed, and only then do the
 * files reach the shared folder (refusal 8). 7 words and the data.
 *
 * WHAT IT NEVER DOES. Accept is never the default: there is no form and no
 * focus on it, and Return on the sheet presses nothing (`sheetKeyDown`). The
 * text it draws is the rule's own bytes, held to `visibleTextRefusal` by main
 * before it reached here (`src/main/sharing/state-files.ts`), so a bidi
 * override never reaches this sheet; it is drawn in a `pre`, never as markup,
 * and nothing in it is run. Every colour and measure is a token
 * (src/renderer/styles/tokens.css): the phase gives this sheet no stylesheet
 * of its own, so its few rules are token-only inline styles below, and the
 * chrome is the house's (`.modal`, `.sharing-sheet`, `.modal-actions`).
 *
 * {@link RulesReviewBody} is the files and the names alone: the ready sheet's
 * Review draws it under its rows (`./SetupSheet.tsx`), each rules file whole.
 */

import React, { useEffect, useRef, useState } from 'react';
import { structuredPatch } from 'diff';
import type { SharedRulesReview } from '@shared/ipc';
import { SHARED_MACHINE_PREFIX } from '@shared/shared-projects';
import { gmuxBridge } from '../bridge';
import { Codicon } from '../icons';
import { sheetKeyDown } from './ShareSheet';
import { BTN_ACCEPT, BTN_NOT_NOW, newKeysNotice, ruleTitle } from './sharing-copy';
import '../settings/phone-section.css';
import './sharing.css';

/** The bridge's sharing member, or null where there is no preload. */
function sharingApi(): NonNullable<ReturnType<typeof gmuxBridge>>['sharing'] | null {
  const api = gmuxBridge()?.sharing;
  return api === undefined || api === null ? null : api;
}

/** A join named by its own id or by its project's machine id, as its own id. */
export function bareJoinId(id: string): string {
  return id.startsWith(SHARED_MACHINE_PREFIX) ? id.slice(SHARED_MACHINE_PREFIX.length) : id;
}

// ---------------------------------------------------------------------------
// The difference, as lines
// ---------------------------------------------------------------------------

/** One line of a drawn difference: a mark (` `, `-`, `+`, or `…` between hunks) and its text. */
export interface DiffLine {
  readonly mark: ' ' | '-' | '+' | '…';
  readonly text: string;
}

/** Lines of context kept around a change. */
export const RULE_CONTEXT_LINES = 3;

/** A text's lines, its final newline ending the last line rather than opening an empty one. */
function linesOf(text: string): string[] {
  const lines = text.split('\n');
  if (lines.length > 1 && lines[lines.length - 1] === '') lines.pop();
  return lines;
}

/**
 * PURE. The difference of one file as the sheet draws it: a file the accepted
 * version did not hold is all `+`, one the new version drops all `-`, and a
 * changed file its hunks, `…` between two of them.
 */
export function diffLinesOf(before: string | null, after: string | null): DiffLine[] {
  if (before === null) return linesOf(after ?? '').map((text) => ({ mark: '+', text }));
  if (after === null) return linesOf(before).map((text) => ({ mark: '-', text }));
  const patch = structuredPatch('a', 'b', before, after, undefined, undefined, { context: RULE_CONTEXT_LINES });
  const out: DiffLine[] = [];
  patch.hunks.forEach((hunk, i) => {
    if (i > 0) out.push({ mark: '…', text: '' });
    for (const line of hunk.lines) {
      const head = line.charAt(0);
      // jsdiff's "\ No newline at end of file" is about the file's last byte, not a line of it.
      if (head === '\\') continue;
      out.push({ mark: head === '-' ? '-' : head === '+' ? '+' : ' ', text: line.slice(1) });
    }
  });
  return out;
}

// ---------------------------------------------------------------------------
// Token-only styles: the phase gives these two sheets no stylesheet of their own
// ---------------------------------------------------------------------------

const PATH_STYLE: React.CSSProperties = {
  margin: '0 0 var(--space-3)',
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--lh-sm)',
  color: 'var(--text-secondary)',
  overflowWrap: 'anywhere'
};

const BOX_STYLE: React.CSSProperties = {
  margin: '0 0 var(--space-5)',
  padding: 'var(--space-3) 0',
  border: '1px solid var(--border)',
  borderRadius: 'var(--r-md)',
  background: 'var(--bg-surface)',
  maxHeight: 'calc(var(--space-10) * 6)',
  overflow: 'auto',
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--lh-sm)'
};

const LINE_STYLE: Readonly<Record<DiffLine['mark'], React.CSSProperties>> = {
  ' ': { display: 'flex', gap: 'var(--space-4)', padding: '0 var(--space-5)', color: 'var(--text-primary)' },
  '-': { display: 'flex', gap: 'var(--space-4)', padding: '0 var(--space-5)', color: 'var(--text-primary)', background: 'var(--error-wash)' },
  '+': { display: 'flex', gap: 'var(--space-4)', padding: '0 var(--space-5)', color: 'var(--text-primary)', background: 'var(--success-wash)' },
  '…': { display: 'flex', gap: 'var(--space-4)', padding: '0 var(--space-5)', color: 'var(--text-muted)' }
};

const MARK_STYLE: Readonly<Record<DiffLine['mark'], React.CSSProperties>> = {
  ' ': { flex: '0 0 auto', color: 'var(--text-muted)' },
  '-': { flex: '0 0 auto', color: 'var(--error)' },
  '+': { flex: '0 0 auto', color: 'var(--success)' },
  '…': { flex: '0 0 auto', color: 'var(--text-muted)' }
};

const TEXT_STYLE: React.CSSProperties = { margin: 0, whiteSpace: 'pre', font: 'inherit', color: 'inherit' };

const NAMES_STYLE: React.CSSProperties = {
  margin: '0 0 var(--space-5)',
  padding: 0,
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-2)'
};

const NAME_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--space-3)',
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-sm)',
  color: 'var(--text-primary)'
};

/** The rule sheet is wider than the house sheet: a difference is read line by line. */
export const RULE_SHEET_STYLE: React.CSSProperties = { width: 'min(calc(var(--space-10) * 15), calc(100vw - var(--space-9)))' };

// ---------------------------------------------------------------------------
// The files and the names
// ---------------------------------------------------------------------------

/** One file: its path in the hub's tree, then its difference. */
function RuleFile({ path, before, after }: SharedRulesReview['files'][number]): React.JSX.Element {
  const lines = diffLinesOf(before, after);
  return (
    <div data-rule-file={path}>
      <p style={PATH_STYLE} data-rule-data="path">
        {path}
      </p>
      <div style={BOX_STYLE} data-rule-data="diff" role="group" aria-label={path}>
        {lines.map((line, i) => (
          <div key={`${String(i)}${line.mark}`} style={LINE_STYLE[line.mark]} data-rule-line={line.mark}>
            <span style={MARK_STYLE[line.mark]} aria-hidden="true">
              {line.mark}
            </span>
            <pre style={TEXT_STYLE}>{line.text}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The files that changed, each drawn as its difference, then the key names that wait. Data only: no word of its own. */
export function RulesReviewBody({ review }: { review: Pick<SharedRulesReview, 'files' | 'keyNames'> }): React.JSX.Element {
  return (
    <div data-rule-review="">
      {review.files.map((file) => (
        <RuleFile key={file.path} {...file} />
      ))}
      {review.keyNames !== null && review.keyNames.length > 0 ? (
        <ul style={NAMES_STYLE} data-rule-data="names">
          {review.keyNames.map((name) => (
            <li key={name} style={NAME_STYLE} data-rule-name={name}>
              <Codicon name="key" size="sm" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/**
 * PURE. The sheet's title: `<his Mac> changed a rule` when a file changed, else
 * the notice's own sentence for the names that wait, without its full stop.
 */
export function ruleSheetTitle(review: Pick<SharedRulesReview, 'from' | 'files' | 'keyNames'>): string {
  if (review.files.length > 0 || review.keyNames === null || review.keyNames.length === 0) return ruleTitle(review.from);
  return newKeysNotice(review.from, review.keyNames.length).replace(/\.$/, '');
}

export interface RuleSheetViewProps {
  review: SharedRulesReview;
  busy: boolean;
  onNotNow(): void;
  onAccept(): void;
}

/** The sheet as drawn, from props alone (the tests render this). */
export function RuleSheetView({ review, busy, onNotNow, onAccept }: RuleSheetViewProps): React.JSX.Element {
  const title = ruleSheetTitle(review);
  return (
    <div className="modal-scrim">
      <div
        className="modal sharing-sheet"
        style={RULE_SHEET_STYLE}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-sharing-sheet="rule"
        // Escape is Not now; Return presses nothing, as on every sharing sheet.
        onKeyDown={(e) => sheetKeyDown(e, onNotNow)}
      >
        <h2 className="modal-title">{title}</h2>
        <RulesReviewBody review={review} />
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onNotNow}>
            {BTN_NOT_NOW}
          </button>
          <button type="button" className="btn btn-primary" disabled={busy} data-sharing-press="accept" onClick={onAccept}>
            {BTN_ACCEPT}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * The rule sheet as the main window mounts it (`../app/lazy-modals.tsx`, on the
 * slice's `rule` kind, from a notice's Review): handed the join and the
 * window's close, naming no store. Main's review is read once on open and again
 * when main says a new one waits. Accept records what THIS sheet drew: the
 * version and the names in the answer it holds, never a fresher one.
 */
export function RuleSheet(props: { joinId: string; onClose: () => void }): React.JSX.Element | null {
  const joinId = bareJoinId(props.joinId);
  // The mount may hand a fresh closure each render: the reads below call the latest one.
  const closeRef = useRef(props.onClose);
  closeRef.current = props.onClose;
  const [review, setReview] = useState<SharedRulesReview | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const api = sharingApi();
    if (api === null) return;
    let live = true;
    const read = (): void => {
      void api.review(joinId).then(
        (next) => {
          if (!live) return;
          // Nothing waits any more (accepted elsewhere, or the join left): the sheet goes.
          if (next === null) closeRef.current();
          else setReview(next);
        },
        () => undefined
      );
    };
    read();
    const off = api.onReview((pending) => {
      if (bareJoinId(pending.joinId) === joinId) read();
    });
    return () => {
      live = false;
      off();
    };
  }, [joinId]);

  if (review === null) return null;

  // Accept records what THIS sheet drew, then asks main what still waits: the
  // sheet goes when nothing does, and otherwise draws what waits now (a rule
  // that moved again since it was read, or a name that came since), so nothing
  // is ever accepted that the person did not read.
  const accept = (): void => {
    const api = sharingApi();
    if (api === null || busy) return;
    setBusy(true);
    void (async () => {
      try {
        if (review.files.length > 0) await api.acceptRules({ joinId, versionRead: review.version });
        if (review.keyNames !== null && review.keyNames.length > 0) await api.acceptKeys({ joinId, namesRead: review.keyNames });
        const next = await api.review(joinId);
        if (next === null) closeRef.current();
        else setReview(next);
      } catch {
        // Main did not answer: the sheet stays as it was, and Accept may be pressed again.
      } finally {
        setBusy(false);
      }
    })();
  };

  return <RuleSheetView review={review} busy={busy} onNotNow={() => closeRef.current()} onAccept={accept} />;
}
