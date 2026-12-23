/**
 * Confirm dialog — S6 modal chrome; destructive confirms use the error fill
 * (DESIGN.md §3 buttons: destructive only inside confirms).
 *
 * PHASE 291.1. The dialog's confirm button takes the keyboard, and leaves the
 * document with the dialog, so every decline (Escape, Cancel, a click on the
 * scrim) left the keyboard on `body`. A decline did nothing, so it gives the
 * keyboard back where it was when the dialog opened (./layer-keyboard.ts);
 * the confirm and alternative buttons give nothing and land where they did.
 */

import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { useApp } from '../state/store';
import { trapTabKey } from './focus-trap';
import { confirmKeyboard } from './layer-keyboard';

export function ConfirmDialog(): React.JSX.Element | null {
  const confirm = useApp((s) => s.confirm);
  const setConfirm = useApp((s) => s.setConfirm);
  const confirmRef = useRef<HTMLButtonElement | null>(null);
  // A boolean and never the spec, so a confirmation replaced by another
  // while one is up stays one record.
  const showing = confirm !== null;

  // Before the confirm button's focus, which is a frame later; the cleanup
  // runs once React has taken the dialog out of the document.
  useLayoutEffect(() => {
    if (!showing) return;
    confirmKeyboard.remember();
    return () => {
      confirmKeyboard.giveBack();
    };
  }, [showing]);

  useEffect(() => {
    if (confirm) requestAnimationFrame(() => confirmRef.current?.focus());
  }, [confirm]);

  if (!confirm) return null;

  const run = (): void => {
    const { onConfirm } = confirm;
    confirmKeyboard.forget();
    setConfirm(null);
    onConfirm();
  };

  const runAlt = (): void => {
    const { onAlt } = confirm;
    confirmKeyboard.forget();
    setConfirm(null);
    onAlt?.();
  };

  return (
    <div
      className="modal-scrim"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          // The press's own focus step would take the keyboard back off the
          // place the close gives it to.
          e.preventDefault();
          setConfirm(null);
        }
      }}
    >
      <div
        className="modal"
        role="alertdialog"
        aria-modal="true"
        aria-label={confirm.title}
        onKeyDown={(e) => {
          // aria-modal promises the shell behind the scrim is inert; make
          // the keyboard honor it (Tab cycles inside the dialog).
          trapTabKey(e, e.currentTarget);
          if (e.key === 'Escape') {
            e.stopPropagation();
            setConfirm(null);
          }
          if (e.key === 'Enter') {
            // Let a focused button run its NATIVE activation — otherwise
            // Enter on [Cancel] would confirm a destructive action.
            if ((e.target as HTMLElement).tagName === 'BUTTON') return;
            e.preventDefault();
            run();
          }
        }}
      >
        <h2 className="modal-title">{confirm.title}</h2>
        <p className="modal-body">{confirm.body}</p>
        <div className="modal-actions">
          {confirm.altLabel !== undefined ? (
            <button
              type="button"
              className="btn btn-secondary modal-action-alt"
              onClick={runAlt}
            >
              {confirm.altLabel}
            </button>
          ) : null}
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setConfirm(null)}
          >
            Cancel
          </button>
          <button
            ref={confirmRef}
            type="button"
            className={`btn ${confirm.destructive ? 'btn-destructive' : 'btn-primary'}`}
            onClick={run}
          >
            {confirm.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
