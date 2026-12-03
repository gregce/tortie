/**
 * The two sheets on HIS Mac that end in a press over a hashed line (Phase 378,
 * build/p378/SPEC.md D3, D5, D16, D42): Share, and the raise to Read and write.
 *
 * SHARE (D42). Title `Share <name>`; Claude Code's mark and main's share line
 * ("Lets the first Mac that opens your link before Thu 16:02 read your Claude
 * Code sessions of p1 (/Users/someone/p1).", the hashed fact his press records,
 * D3); one step row, `This Mac can be reached` with the public name, drawn done
 * in the Phone page's step style; the rest of the door's lines under a shut
 * `Details`. Before the press, `Make link` and `Cancel`; after it, the read-only
 * `Invite link` field with `Copy`, then `Cancel invite` and `Done`.
 *
 * MAKE LINK IS PRIMARY AND NEVER THE DEFAULT. Nothing puts the focus on it,
 * Return does not press it, and the sheet's keyboard is the trap and Escape
 * alone. A press that records a consent is made with a pointer or a deliberate
 * Tab, never by a Return meant for something else.
 *
 * THE LINK LIVES IN THIS COMPONENT'S STATE AND NOWHERE ELSE (D7). It arrives in
 * `sharing:confirmShare`'s answer, the one IPC answer that carries a secret, is
 * drawn in the field and copied by Copy, and goes when the sheet does. Nothing
 * stores it, logs it or hands it to the app store. Copy link later, from
 * Settings, is main's own write to the clipboard (D46).
 *
 * THE RAISE (D16). The device's line as Read and write would read it, main's
 * hashed fact, then `Cancel` and `Allow`. Lowering never comes here: it is a
 * narrowing, and needs no press beyond the one that asked for it.
 *
 * BOTH WINDOWS DRAW THESE. The main window draws Share from a tab's menu and
 * the File menu, and the raise from the Shared with row's menu; the Settings
 * window draws both from Shared Projects (Invite a Mac, Read and write). Each
 * sheet takes what it draws as props and reaches main through the bridge
 * alone, so the Settings bundle that imports this file pulls in no app store.
 * Both windows carry the S6 sheet chrome (`styles/app.css`, which globals.css
 * imports). Each sheet is a VIEW drawn from props alone, which the tests
 * render, and a component that holds its state and asks main.
 */

import React, { useEffect, useRef, useState } from 'react';
import type { SharedOwnerStatus, SharedShareDraft } from '@shared/ipc';
import { gmuxBridge } from '../bridge';
import { AgentIcon, Codicon } from '../icons';
import { trapTabKey } from '../app/focus-trap';
import {
  BTN_ALLOW,
  BTN_CANCEL,
  BTN_CANCEL_INVITE,
  BTN_COPY,
  BTN_DONE,
  BTN_MAKE_LINK,
  BTN_OPEN_PHONE,
  DISCLOSE_DETAILS,
  LABEL_INVITE_LINK,
  NEEDS_DOOR,
  SHARE_REACHABLE,
  shareTitle
} from './sharing-copy';
import '../settings/phone-section.css';
import './sharing.css';

/** The bridge's sharing member, or null where there is no preload. */
function sharingApi(): NonNullable<ReturnType<typeof gmuxBridge>>['sharing'] | null {
  const api = gmuxBridge()?.sharing;
  return api === undefined || api === null ? null : api;
}

/**
 * The lines his press says he read, in the order main described the door:
 * the door's own lines and then the share line, which `describePocketDoor`
 * draws after every device line (D4). ONE composer, so the sheet and its test
 * cannot send two orders.
 */
export function shareLinesRead(draft: Pick<SharedShareDraft, 'line' | 'details'>): string[] {
  return [...draft.details, draft.line];
}

/**
 * The keyboard of both sheets: Tab stays inside, Escape closes, and RETURN
 * PRESSES NOTHING on its own. A focused button still answers its own Return
 * natively (Cancel cancels), which is the button's, not the sheet's.
 */
export function sheetKeyDown(
  e: {
    key: string;
    shiftKey: boolean;
    target: EventTarget | null;
    currentTarget: HTMLElement;
    preventDefault(): void;
    stopPropagation(): void;
  },
  close: () => void
): void {
  trapTabKey(e, e.currentTarget);
  if (e.key === 'Escape') {
    e.stopPropagation();
    close();
    return;
  }
  if (e.key === 'Enter' && (e.target as { tagName?: string } | null)?.tagName !== 'BUTTON') {
    e.preventDefault();
  }
}

/** Claude Code's mark and one line: the glyph says what is shared (his ask). */
function GlyphLine({ text }: { text: string }): React.JSX.Element {
  return (
    <p className="sharing-glyph-line">
      <AgentIcon agent="claude" size={14} className="sharing-glyph" />
      <span>{text}</span>
    </p>
  );
}

/** The one step row, done: this Mac can be reached at its public name. */
function ReachableRow({ name }: { name: string }): React.JSX.Element {
  return (
    <div className="sharing-steps">
      <div className="phone-step" data-done="true">
        <div className="phone-step-head">
          <Codicon name="check" className="phone-step-mark phone-step-done" />
          <span className="phone-step-title">{SHARE_REACHABLE}</span>
          <span className="phone-step-state" title={name}>
            {name}
          </span>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Share
// ---------------------------------------------------------------------------

export interface ShareSheetViewProps {
  /** The project's name, for the title until main's draft names it. */
  name: string;
  status: SharedOwnerStatus | null;
  draft: SharedShareDraft | null;
  /** The link his press made, and the invite it opened. */
  made: { link: string; invite: string | null } | null;
  /** Main's refusal of the press, one sentence. */
  error: string | null;
  busy: boolean;
  copied: boolean;
  onClose(): void;
  onOpenPhone(): void;
  onMakeLink(): void;
  onCopy(): void;
  onCancelInvite(): void;
  cancelRef?: React.Ref<HTMLButtonElement>;
  copyRef?: React.Ref<HTMLButtonElement>;
}

/** Whether Make link may be pressed: a draft main did not refuse, the door on, no press under way. */
export function shareMayPress(view: Pick<ShareSheetViewProps, 'status' | 'draft' | 'made' | 'busy'>): boolean {
  const doorOff = view.status !== null && !view.status.doorOn;
  return !view.busy && view.draft !== null && view.draft.refusal === null && !doorOff && view.made === null;
}

/** The share sheet as drawn, from props alone (the tests render this). */
export function ShareSheetView(props: ShareSheetViewProps): React.JSX.Element {
  const { status, draft, made, error, busy, copied } = props;
  const doorOff = status !== null && !status.doorOn;
  const title = shareTitle(draft?.name ?? props.name);
  const refusal = doorOff ? null : (draft?.refusal ?? null);
  const showLine = !doorOff && refusal === null && draft !== null;
  return (
    <div
      className="modal-scrim"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && made === null) props.onClose();
      }}
    >
      <div
        className="modal sharing-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-sharing-sheet="share"
        onKeyDown={(e) => sheetKeyDown(e, props.onClose)}
      >
        <h2 className="modal-title">{title}</h2>

        {doorOff ? (
          <p className="sharing-sentence" data-sharing-refusal="door">
            {NEEDS_DOOR}
          </p>
        ) : refusal !== null ? (
          <p className="sharing-sentence" data-sharing-refusal="draft">
            {refusal}
          </p>
        ) : showLine ? (
          <>
            <GlyphLine text={draft.line} />
            {status !== null && status.reachable !== null ? <ReachableRow name={status.reachable} /> : null}
          </>
        ) : null}

        {made !== null ? (
          <div className="field sharing-link-field">
            <label className="field-label" htmlFor="sharing-invite-link">
              {LABEL_INVITE_LINK}
            </label>
            <div className="field-row">
              <input
                id="sharing-invite-link"
                className="input input-mono"
                readOnly
                value={made.link}
                spellCheck={false}
                autoComplete="off"
                onFocus={(e) => e.currentTarget.select()}
              />
              <button
                ref={props.copyRef}
                type="button"
                className="btn btn-secondary sharing-copy"
                onClick={props.onCopy}
              >
                <Codicon name={copied ? 'check' : 'copy'} size="sm" />
                {BTN_COPY}
              </button>
            </div>
          </div>
        ) : null}

        {showLine && draft.details.length > 0 ? (
          <details className="sharing-details">
            <summary>{DISCLOSE_DETAILS}</summary>
            <ul className="sharing-lines">
              {draft.details.map((line, i) => (
                <li key={`${String(i)}:${line}`}>{line}</li>
              ))}
            </ul>
          </details>
        ) : null}

        {error !== null ? <div className="modal-error">{error}</div> : null}

        <div className="modal-actions">
          {made === null ? (
            <>
              {doorOff ? (
                <button type="button" className="btn btn-secondary modal-action-alt" onClick={props.onOpenPhone}>
                  {BTN_OPEN_PHONE}
                </button>
              ) : null}
              <button ref={props.cancelRef} type="button" className="btn btn-secondary" onClick={props.onClose}>
                {BTN_CANCEL}
              </button>
              {doorOff || refusal !== null ? null : (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!shareMayPress(props)}
                  data-sharing-press="make-link"
                  onClick={props.onMakeLink}
                >
                  {BTN_MAKE_LINK}
                </button>
              )}
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-secondary modal-action-alt"
                disabled={busy}
                onClick={props.onCancelInvite}
              >
                {BTN_CANCEL_INVITE}
              </button>
              <button type="button" className="btn btn-primary" onClick={props.onClose}>
                {BTN_DONE}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export interface ShareSheetProps {
  /** His folder, exactly as his sessions record it. */
  folder: string;
  /** The project's name, for the title until main's draft names it. */
  name: string;
  onClose(): void;
  /** Where Open Phone goes: the Phone page, or the nearest door to it. */
  onOpenPhone(): void;
}

/** The share sheet as either window mounts it: it asks main and holds the press. */
export function ShareSheet({ folder, name, onClose, onOpenPhone }: ShareSheetProps): React.JSX.Element {
  const [status, setStatus] = useState<SharedOwnerStatus | null>(null);
  const [draft, setDraft] = useState<SharedShareDraft | null>(null);
  const [made, setMade] = useState<{ link: string; invite: string | null } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const cancelRef = useRef<HTMLButtonElement | null>(null);
  const copyRef = useRef<HTMLButtonElement | null>(null);

  // Ask main for the line once, when the sheet opens: a draft in main's memory
  // and nothing written (D5). Its secret never comes here. The focus goes to
  // Cancel, so a stray Return cancels and never shares.
  useEffect(() => {
    const api = sharingApi();
    if (api === null) return;
    let alive = true;
    void Promise.all([api.status(), api.proposeShare(folder)]).then(
      ([s, d]) => {
        if (!alive) return;
        setStatus(s);
        setDraft(d);
      },
      () => undefined
    );
    requestAnimationFrame(() => cancelRef.current?.focus());
    return () => {
      alive = false;
    };
  }, [folder]);

  useEffect(() => {
    if (made !== null) requestAnimationFrame(() => copyRef.current?.focus());
  }, [made]);

  return (
    <ShareSheetView
      name={name}
      status={status}
      draft={draft}
      made={made}
      error={error}
      busy={busy}
      copied={copied}
      cancelRef={cancelRef}
      copyRef={copyRef}
      onClose={onClose}
      onOpenPhone={onOpenPhone}
      onMakeLink={() => {
        const api = sharingApi();
        if (api === null || draft === null || !shareMayPress({ status, draft, made, busy })) return;
        setBusy(true);
        setError(null);
        void api.confirmShare({ draft: draft.draft, linesRead: shareLinesRead(draft), hashRead: draft.hash }).then(
          (result) => {
            setBusy(false);
            if (result.ok && result.link !== null) setMade({ link: result.link, invite: result.invite });
            else setError(result.refusal);
          },
          () => setBusy(false)
        );
      }}
      onCopy={() => {
        if (made === null) return;
        void navigator.clipboard.writeText(made.link).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1500);
        });
      }}
      onCancelInvite={() => {
        const api = sharingApi();
        const invite = made?.invite ?? null;
        if (api === null || invite === null) {
          onClose();
          return;
        }
        setBusy(true);
        void api.cancelInvite(invite).then(onClose, onClose);
      }}
    />
  );
}

// ---------------------------------------------------------------------------
// The raise (D16)
// ---------------------------------------------------------------------------

export interface RaiseConfirmViewProps {
  lines: readonly string[];
  busy: boolean;
  onClose(): void;
  onAllow(): void;
  cancelRef?: React.Ref<HTMLButtonElement>;
}

/**
 * The small confirmation a raise needs, as drawn: the device's line as Read
 * and write would read it, which is the fact his press records, then `Cancel`
 * and `Allow`. Cancel takes the focus, so a stray Return cancels.
 */
export function RaiseConfirmView({ lines, busy, onClose, onAllow, cancelRef }: RaiseConfirmViewProps): React.JSX.Element {
  return (
    <div
      className="modal-scrim"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal sharing-sheet sharing-raise"
        role="alertdialog"
        aria-modal="true"
        aria-label={lines[0] ?? BTN_ALLOW}
        data-sharing-sheet="raise"
        onKeyDown={(e) => sheetKeyDown(e, onClose)}
      >
        {lines.map((line, i) => (
          <p key={`${String(i)}:${line}`} className="sharing-raise-line">
            {line}
          </p>
        ))}
        <div className="modal-actions">
          <button ref={cancelRef} type="button" className="btn btn-secondary" onClick={onClose}>
            {BTN_CANCEL}
          </button>
          <button type="button" className="btn btn-primary" disabled={busy} onClick={onAllow}>
            {BTN_ALLOW}
          </button>
        </div>
      </div>
    </div>
  );
}

export interface RaiseConfirmProps {
  /** Phase 377's device id of the Mac to raise to Read and write. */
  device: string;
  onClose(): void;
  /** Main's status after the press, whichever way it answered. */
  onDone(status: SharedOwnerStatus): void;
}

/** The raise as either window mounts it: main's proposal, then his Allow. */
export function RaiseConfirm({ device, onClose, onDone }: RaiseConfirmProps): React.JSX.Element | null {
  const [proposal, setProposal] = useState<{ lines: string[]; hash: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const cancelRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const api = sharingApi();
    if (api === null) {
      onClose();
      return;
    }
    let alive = true;
    void api.proposeRaise(device).then(
      (p) => {
        if (!alive) return;
        if (p === null) onClose();
        else setProposal(p);
      },
      () => {
        if (alive) onClose();
      }
    );
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [device]);

  useEffect(() => {
    if (proposal !== null) requestAnimationFrame(() => cancelRef.current?.focus());
  }, [proposal]);

  if (proposal === null) return null;

  return (
    <RaiseConfirmView
      lines={proposal.lines}
      busy={busy}
      cancelRef={cancelRef}
      onClose={onClose}
      onAllow={() => {
        const api = sharingApi();
        if (api === null || busy) return;
        setBusy(true);
        void api.confirmRaise({ device, linesRead: proposal.lines, hashRead: proposal.hash }).then(
          (status) => {
            onDone(status);
            onClose();
          },
          () => onClose()
        );
      }}
    />
  );
}
