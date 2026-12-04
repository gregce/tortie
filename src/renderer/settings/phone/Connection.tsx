/**
 * The connection, turned on where you are (Phase 378.2, build/p3782/SPEC.md D3
 * to D7; his words of 2026-12-02, "I want to keep Phone but we should use
 * Remote Access for Shared Projects and Machines to bucket them").
 *
 * Share Project… and Settings, Shared Projects need the connection on, and
 * before this phase each said so and sent a person to Settings, Phone. Now each
 * draws THIS: the Phone page's own steps 1 and 2, Tailscale on this Mac and
 * Publish this Mac, from the same composer (`checklistOf`), in the same frame
 * (`StepsCard`), with the same bodies (`DoorStepPieces`), the confirm block and
 * its one Allow among them, and the Phone switch's own on press. ONE
 * CONNECTION STAYS: the door is Tortie's one way in from the internet and a
 * joined Mac is a device on it (research 148 §13.2), so what this changes is
 * where the door is set up, never what it is.
 *
 * THE SAME MAIN-SIDE CALLS, AND NO OTHER (D3, D4). It reads `pocket:status`,
 * follows `pocket:changed`, and presses through the three things the renderer
 * does to the door, each written once in `../PhoneSection.tsx`: the return
 * (`useDoorReturn`), the one switch call (`setDoorTo`) and the one confirm call
 * (`confirmDoorRead`). A local `confirmDoor` helper is called by the Allow
 * alone; a local `setDoor` helper by the switch, Turn on and Try again alone.
 * Nothing here starts, confirms or re-reads the door from an effect, a timer
 * or a push (`conformance:pocket` RA1).
 *
 * IT PAIRS NOTHING. No wish, no code and no pair card: step 3 is cut, and
 * `DoorStepPieces` handed no pair card draws none. Step 1's What's this? is
 * dropped too, because its sentence says only a phone you pair gets an answer,
 * which a joined Mac makes false; the one sentence beside the steps,
 * `CONNECTION_SAME`, is what explains the connection here.
 *
 * TWO FRAMES. `settings`: a card with the switch row (`CONNECTION_LABEL`, the
 * sentence as its caption, the house Switch), then the steps in Settings' card.
 * `sheet`: the steps in the share sheet's own card, the sentence, then the
 * sheet's actions row, Cancel (focused at open by the sheet, as before) and
 * Turn on, which is never focused and which Return never presses. A press main
 * refused is one line above the steps. Once the door is on, neither surface
 * draws this: each draws the parent's door-on face.
 *
 * WHY THERE ARE TWO EXPORTS, on PhoneSection's precedent: `ConnectionView`
 * draws and takes everything it draws as a prop, so the tests render it on a
 * server with no bridge; `Connection` reads the bridge and hands it over.
 */

import React, { useCallback, useEffect, useState } from 'react';
import type { PocketSetupAction, PocketStatus } from '@shared/ipc';
import { gmuxBridge } from '../../bridge';
import { errorText } from '../../state/errors';
import { BTN_CANCEL, BTN_TURN_ON, CONNECTION_LABEL, CONNECTION_SAME } from '../../sharing/sharing-copy';
import { DoorStepPieces, confirmDoorRead, setDoorTo, useDoorReturn } from '../PhoneSection';
import { Switch } from '../Switch';
import { StepsCard } from './StepsCard';
import { checklistOf, type StepFace } from './steps';

/**
 * The Phone page's steps 1 and 2, as that page composes them (D5): its
 * composer's three faces, cut to the first two, and step 1's What's this?
 * dropped. The current step is worked out by the composer over all three
 * before the cut, so a step is marked here exactly as Phone marks it.
 */
export function connectionFaces(status: PocketStatus | null): readonly StepFace[] {
  return checklistOf(status, 'start', false)
    .slice(0, 2)
    .map((face) => ({ ...face, body: face.body.filter((piece) => !(piece.kind === 'disclosure' && piece.which === 'whats-this')) }));
}

/** Where the connection is drawn: Settings, Shared Projects, or the share sheet. */
export type ConnectionFrame = 'settings' | 'sheet';

export interface ConnectionViewProps {
  frame: ConnectionFrame;
  /** Main's door status, or null until the first read answers. */
  status: PocketStatus | null;
  busy: boolean;
  /** Main's sentence for the last press it refused, or null. */
  error: string | null;
  /** Settings' switch. */
  onSetDoor(on: boolean): void;
  /** The share sheet's Turn on. */
  onTurnOn(): void;
  onConfirmDoor(): void;
  onRetryDoor(): void;
  onOpenApproval(): void;
  onSetupAction(action: PocketSetupAction): void;
  /** The share sheet's Cancel. */
  onCancel?(): void;
  /** The share sheet's Cancel, which the sheet focuses at open. */
  cancelRef?: React.Ref<HTMLButtonElement>;
}

/** The connection as drawn, from props alone (the tests render this). */
export function ConnectionView(props: ConnectionViewProps): React.JSX.Element {
  const { frame, status, busy, error } = props;
  const faces = connectionFaces(status);
  const steps = (
    <StepsCard
      className={frame === 'sheet' ? 'sharing-steps phone-steps' : 'set-card phone-steps'}
      faces={faces}
      body={(face) => (
        <DoorStepPieces
          status={status}
          busy={busy}
          onConfirmDoor={props.onConfirmDoor}
          onRetryDoor={props.onRetryDoor}
          onOpenApproval={props.onOpenApproval}
          onSetupAction={props.onSetupAction}
          face={face}
        />
      )}
    />
  );
  // THE ONE SENTENCE, drawn here and nowhere else, once per face (D9).
  const note = (
    <span className={frame === 'sheet' ? 'sharing-connection-note' : 'set-row-caption'} data-connection-note>
      {CONNECTION_SAME}
    </span>
  );

  if (frame === 'settings') {
    return (
      <div data-connection="settings">
        {error === null ? null : (
          <div className="set-row-error phone-error" role="alert">
            {error}
          </div>
        )}
        <div className="set-card">
          <div className="set-row tall" data-connection-switch>
            <div className="set-row-text">
              <span className="set-row-label">{CONNECTION_LABEL}</span>
              {note}
            </div>
            <Switch
              checked={status !== null && status.state !== 'off'}
              disabled={busy || status === null}
              label={CONNECTION_LABEL}
              onChange={props.onSetDoor}
            />
          </div>
        </div>
        {steps}
      </div>
    );
  }

  // The sheet: Turn on while main says the door is off or has not answered,
  // never focused and never pressed by Return (the sheet's keyboard).
  const turnOn = status === null || status.state === 'off';
  return (
    <div data-connection="sheet">
      {error === null ? null : <div className="modal-error">{error}</div>}
      {steps}
      <p className="sharing-sentence">{note}</p>
      <div className="modal-actions">
        <button ref={props.cancelRef} type="button" className="btn btn-secondary" onClick={props.onCancel}>
          {BTN_CANCEL}
        </button>
        {turnOn ? (
          <button
            type="button"
            className="btn btn-primary"
            disabled={busy || status === null}
            data-sharing-press="turn-on"
            onClick={props.onTurnOn}
          >
            {BTN_TURN_ON}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export interface ConnectionProps {
  frame: ConnectionFrame;
  /** The share sheet's Cancel. */
  onCancel?(): void;
  /** The share sheet's Cancel, which the sheet focuses at open. */
  cancelRef?: React.Ref<HTMLButtonElement>;
}

/**
 * The connection as either window mounts it: main's door status, read when it
 * opens and followed through main's pushes, and every change a press.
 */
export function Connection({ frame, onCancel, cancelRef }: ConnectionProps): React.JSX.Element {
  const api = gmuxBridge()?.pocket ?? null;
  const [status, setStatus] = useState<PocketStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** Every status this view holds arrives here. */
  const adopt = useCallback((s: PocketStatus): void => {
    setStatus(s);
  }, []);

  // Read once when it opens, then follow main's pushes, as Phone does. A read
  // is main's memory: nothing here asks Tailscale anything.
  useEffect(() => {
    if (api === null) return;
    let alive = true;
    void api
      .status()
      .then((s) => {
        if (alive) adopt(s);
      })
      .catch(() => undefined);
    const off = api.onChanged((s) => {
      if (alive) adopt(s);
    });
    return () => {
      alive = false;
      off();
    };
  }, [api, adopt]);

  // THE RETURN, Phone's own effect (D16): coming back to the window asks main
  // once, and main reads Tailscale only where a press already would.
  useDoorReturn(api, adopt);

  const run = useCallback(async <T,>(work: () => Promise<T>): Promise<T | null> => {
    setBusy(true);
    setError(null);
    try {
      return await work();
    } catch (err) {
      setError(errorText(err));
      return null;
    } finally {
      setBusy(false);
    }
  }, []);

  if (api === null) {
    return (
      <ConnectionView
        frame={frame}
        status={null}
        busy={false}
        error={null}
        onSetDoor={() => undefined}
        onTurnOn={() => undefined}
        onConfirmDoor={() => undefined}
        onRetryDoor={() => undefined}
        onOpenApproval={() => undefined}
        onSetupAction={() => undefined}
        onCancel={onCancel}
        cancelRef={cancelRef}
      />
    );
  }

  // The Allow's helper: the lines and the hash of the status the block drew.
  const confirmDoor = async (current: PocketStatus): Promise<void> => {
    const result = await run(() => confirmDoorRead(api, current));
    if (result === null) return;
    adopt(result.status);
    if (!result.allowed) setError(result.refusal);
  };

  // The switch's, Turn on's and Try again's helper: it reads Tailscale and
  // records no agreement, so the lines are read before anything starts.
  const setDoor = (on: boolean): void => {
    void run(() => setDoorTo(api, on)).then((s) => {
      if (s !== null) adopt(s);
    });
  };

  return (
    <ConnectionView
      frame={frame}
      status={status}
      busy={busy}
      error={error}
      onSetDoor={(on) => {
        setDoor(on);
      }}
      onTurnOn={() => {
        setDoor(true);
      }}
      onConfirmDoor={() => {
        if (status !== null) void confirmDoor(status);
      }}
      onRetryDoor={() => {
        setDoor(true);
      }}
      onOpenApproval={() => {
        void run(() => api.openApproval());
      }}
      onSetupAction={(action) => {
        // One closed word; main acts only on a press its status lists (D12).
        void run(() => api.setupAction(action));
      }}
      onCancel={onCancel}
      cancelRef={cancelRef}
    />
  );
}
