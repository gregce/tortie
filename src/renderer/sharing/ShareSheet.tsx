/**
 * The two sheets on HIS Mac that end in a press over a hashed line (Phase 378,
 * build/p378/SPEC.md D3, D5, D16, D42): Share, and the raise to Read and write.
 *
 * SHARE (D42). Title `Share <name>`; main's share line ("Lets the first Mac
 * that opens your link before Thu 16:02 read agent and shell sessions of
 * p1 (/Users/someone/p1).", the hashed fact his press records, D3; since Phase
 * 380.1, build/p3801/SPEC.md D14, it names shells), after Claude
 * Code's mark only for an Orchestrator draft, whose line names Claude Code
 * (Phase 380, build/p380/SPEC.md D18: a Sessions draft made since reaches
 * every agent's sessions, and the renderer draws main's bytes); one step row, `This Mac can be reached` with the public name, drawn done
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
 *
 * PHASE 379, MODE (build/p379/SPEC.md D13, §6, Q10). Under the title, `Mode`
 * with two segments, `Sessions` and `Orchestrator`; Sessions is where the sheet
 * opens, and a Sessions share asks main exactly as the parent asked
 * (`proposeShare(folder)`, no second argument), so its line, its hash and its
 * link are main's Sessions draft (the parent's byte for byte until Phase 380
 * made that draft an every-agent one in main). Choosing Orchestrator asks main for an
 * Orchestrator draft (`proposeShare(folder, 'orchestrator')`): main's ONE line
 * then also says the joined Mac uses the project's shared folder, which is the
 * fact his press records, and the steps card gains `Shared folder`. A segment
 * pressed asks main again and draws nothing of the old draft meanwhile, and
 * Make link is pressed only over a draft of the mode drawn, so a press can
 * never record one mode's line under the other's face. After the press the
 * segments are off: the mode is the invite's, and a joined Mac is never
 * switched between modes (Q10).
 *
 * THE SHARED FOLDER ROW (D13). Main makes the hub, the folder and the hub row
 * AFTER the record and the store write, and when it cannot, it takes the link
 * back the way Cancel does. So the row is `next` before the press (or main's
 * sentence for why this folder could not be made last time), and after it the
 * row follows main's status: `made` once main says the folder is made, main's
 * sentence (or `not made`) once the link was taken back, and the link field
 * goes with it, because a link main took back no longer works. Read by ONE
 * pure function, {@link shareFolderFace}.
 *
 * PHASE 378.2, THE CONNECTION TURNED ON WHERE YOU ARE (build/p3782/SPEC.md D5
 * to D8, D16). With the door off, the sheet no longer sends him to Settings,
 * Phone: under its title it draws the connection
 * (`../settings/phone/Connection.tsx`), the Phone page's own steps 1 and 2
 * with their confirm block and Allow, the one sentence that the iPhone uses
 * the same connection, Cancel and Turn on, and nothing else. Until a link is
 * made, the sheet follows main's sharing status: a push that keeps the door off
 * asks nothing, and the push that turns it on asks main for the draft once
 * more, exactly as the opening asked it, and draws the door-on face above, so
 * a press lands on the face the parent drew. A sheet opened with the door on
 * follows nothing and draws as before. The connection sits behind a door of
 * its own, so none of it is in the main window's modals chunk, which the ⌘T
 * sheet's first open loads. The title names the project when main's draft
 * names none (D8: a refused draft carries an empty name). The door-off face is
 * the one part of `ShareSheetView` not drawn from its props alone: the
 * connection reads main's door status itself, as it does on the Settings page,
 * and a static drawing holds its chunk first (`preloadConnection`).
 *
 * PHASE 382, FILES AND HISTORY (build/p382/SPEC.md D30, his ruling 1). Under
 * Mode, in Sessions mode alone, ONE checkbox, `Files and history`, ticked when
 * the sheet opens. Each value has its own draft from main: ticked asks
 * `proposeShare(folder, undefined, true)`, unticked asks exactly what the
 * parent asked (`proposeShare(folder)`), and main's one line says
 * `…, files and history of …` for the first (the hashed fact his press
 * records; `filesWordsOf` in src/main/pocket/pairing.ts). A change of the box
 * asks main again and draws nothing of the old draft meanwhile, and Make link
 * is pressed only over a draft whose files match the box, so a line is never
 * recorded under the other value's face. After the press the box is off, as
 * the Mode segments are: it is the invite's. An Orchestrator share has its own
 * copy of the code and draws no box.
 */

import React, { useEffect, useRef, useState } from 'react';
import type { SharedOwnerStatus, SharedShareDraft } from '@shared/ipc';
import type { SharedFlavor } from '@shared/shared-projects';
import { gmuxBridge } from '../bridge';
import { AgentIcon, Codicon } from '../icons';
import { trapTabKey } from '../app/focus-trap';
import { lazyDoor } from '../lazy/door';
import {
  BTN_ALLOW,
  BTN_CANCEL,
  BTN_CANCEL_INVITE,
  BTN_COPY,
  BTN_DONE,
  BTN_MAKE_LINK,
  DISCLOSE_DETAILS,
  FILES_AND_HISTORY,
  FLAVOR_LABEL,
  FOLDER_MADE,
  FOLDER_NOT_MADE,
  LABEL_INVITE_LINK,
  ROW_MODE,
  SHARE_REACHABLE,
  STEP_SHARED_FOLDER,
  shareTitle
} from './sharing-copy';
import '../settings/phone-section.css';
import './sharing.css';

/**
 * THE CONNECTION, behind a door of its own (Phase 378.2, D16). It brings the
 * Phone page's step pieces with it, which the main window otherwise never
 * loads; behind this door they are fetched only when a sheet with the door off
 * opens. In the Settings window, which holds the Phone page, the module is
 * already loaded and nothing is fetched.
 */
const connectionDoor = lazyDoor(() => import('../settings/phone/Connection'));

/** Fetch the connection now: a drawing of the door-off face held to static markup asks it first. */
export const preloadConnection = connectionDoor.preload;

/** Focus a button through a ref the sheet holds, if it holds one. */
function focusRef(ref: React.Ref<HTMLButtonElement> | undefined): void {
  if (ref !== undefined && ref !== null && typeof ref !== 'function') ref.current?.focus();
}

/**
 * The connection in the sheet, once its chunk is held; while it is in flight
 * the sheet draws its title alone. It replaces the face the sheet drew before
 * main's first answer, whose Cancel had the focus, so the connection's Cancel
 * takes the focus once it is drawn, and the keyboard is the sheet's as it was.
 */
function SheetConnection({
  onCancel,
  cancelRef
}: {
  onCancel(): void;
  cancelRef?: React.Ref<HTMLButtonElement>;
}): React.JSX.Element | null {
  const mod = connectionDoor.use(true);
  const focused = useRef(false);
  useEffect(() => {
    if (mod === null || focused.current) return;
    focused.current = true;
    requestAnimationFrame(() => focusRef(cancelRef));
  }, [mod, cancelRef]);
  if (mod === null) return null;
  return <mod.Connection frame="sheet" onCancel={onCancel} cancelRef={cancelRef} />;
}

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

/**
 * Main's one line, after Claude Code's mark when the line says Claude Code (his
 * ask that an icon say so). Since Phase 380 (D18) the mark stands only before
 * an Orchestrator draft's line: a Sessions draft made now reaches every agent's
 * sessions and its line says agent sessions, so it is drawn with no mark. Since
 * Phase 380.1 (build/p3801/SPEC.md D14) that line says agent and shell
 * sessions, and is still drawn with no mark: the shell mark is Settings' alone.
 */
function GlyphLine({ text, mark }: { text: string; mark: boolean }): React.JSX.Element {
  return (
    <p className="sharing-glyph-line">
      {mark ? <AgentIcon agent="claude" size={14} className="sharing-glyph" /> : null}
      <span>{text}</span>
    </p>
  );
}

/** The one step row, done: this Mac can be reached at its public name. */
function ReachableRow({ name }: { name: string }): React.JSX.Element {
  return (
    <div className="phone-step" data-done="true">
      <div className="phone-step-head">
        <Codicon name="check" className="phone-step-mark phone-step-done" />
        <span className="phone-step-title">{SHARE_REACHABLE}</span>
        <span className="phone-step-state" title={name}>
          {name}
        </span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Phase 379: the shared folder row and the Mode control
// ---------------------------------------------------------------------------

/**
 * Where the Shared folder row stands (D13): not made yet, being made, made,
 * made with main's sentence beside it (`warn`: the rules file that did not
 * read and why, D6, or why this folder could not be made the last time), or
 * not made, the link taken back, with main's sentence or
 * {@link FOLDER_NOT_MADE} when main named none (`failed`).
 */
export type ShareFolderFace =
  | { readonly face: 'next' }
  | { readonly face: 'running' }
  | { readonly face: 'done' }
  | { readonly face: 'warn'; readonly line: string }
  | { readonly face: 'failed'; readonly line: string };

/**
 * One folder main says it shares as an Orchestrator, as an owner status may
 * carry it: `line` null once its hub and folder are made, else main's one
 * sentence. NOT YET IN THE CONTRACT: `SharedOwnerStatus` names no such field
 * at this phase's spec (§7.1), so it is read here as optional and only when
 * main sends it; the surfaces builder's report names the field for the
 * integrator. Until main sends it, the press's own answer and the invite's
 * life are what the row reads.
 */
export interface ShareFolderState {
  readonly folder: string;
  readonly line: string | null;
  /** THE FIX ROUND (lens C): main is still making this folder's hub after his press. */
  readonly making?: true;
}

/** The folders an owner status carries (see {@link ShareFolderState}), or null when it carries none. */
export function foldersOfStatus(status: SharedOwnerStatus | null): readonly ShareFolderState[] | null {
  const raw = (status as (SharedOwnerStatus & { folders?: unknown }) | null)?.folders;
  if (!Array.isArray(raw)) return null;
  const out: ShareFolderState[] = [];
  for (const one of raw as unknown[]) {
    if (one === null || typeof one !== 'object') continue;
    const { folder, line, making } = one as { folder?: unknown; line?: unknown; making?: unknown };
    if (typeof folder !== 'string') continue;
    if (line !== null && typeof line !== 'string') continue;
    out.push({ folder, line: line === null || line === '' ? null : line, ...(making === true ? { making: true as const } : {}) });
  }
  return out;
}

/** The flavor a draft was composed for: absent means the parent's Sessions share (§7.1). */
export function draftFlavor(draft: Pick<SharedShareDraft, 'flavor'> | null): SharedFlavor {
  return draft?.flavor === 'orchestrator' ? 'orchestrator' : 'sessions';
}

/**
 * PHASE 382 (D30). Whether a draft includes the files and history: main's
 * `files: true` alone, so a draft from a main before this phase reads as
 * sessions alone, narrower and never wider.
 */
export function draftFiles(draft: SharedShareDraft | null): boolean {
  return (draft as (SharedShareDraft & { files?: unknown }) | null)?.files === true;
}

/**
 * PHASE 382 (D30). Whether a draft is the one the sheet's face asks for: of
 * the mode drawn and, in Sessions mode, with the box's value. Absent `files`
 * reads unticked, which is the parent's face.
 */
export function draftMatchesFace(
  draft: SharedShareDraft | null,
  mode: SharedFlavor,
  files: boolean | undefined
): boolean {
  if (draft === null || draftFlavor(draft) !== mode) return false;
  // A refusal is about the folder, whichever value asked: it is drawn as the
  // parent drew it, and Make link is off over it whatever the box says.
  if (draft.refusal !== null) return true;
  return mode === 'orchestrator' || draftFiles(draft) === (files ?? false);
}

/**
 * THE SHARED FOLDER ROW, read once (D13). Null for a Sessions draft, a
 * refused draft or none: the row is an Orchestrator draft's alone.
 *
 * Before the press: `next`, or main's sentence for this folder (`warn`).
 *
 * After it, over `status`, which the caller hands only once main has answered
 * the press (a status read before it does not hold the invite the press
 * opened): main takes the link back when the folder cannot be made, so an
 * invite gone with no Mac of this folder joined since is `failed`, and one gone
 * because a Mac joined is a share that went through. While the link lives, what
 * main's status says of the folder decides. A status that names no folders at
 * all comes from a main with no word for the folder: its row reads `made` while
 * the link lives, and `failed` once main takes the link back. THE FIX ROUND
 * (lens C): main's status names the folder `making` from his press until its
 * hub is made or refused, so the row is `running` until then and `made` only
 * once it is (it said `made` before main had made the folder, and when making
 * failed with the sheet closed he heard nothing; main's `sharing:takenBack`
 * now says that in the main window).
 */
export function shareFolderFace(input: {
  draft: SharedShareDraft | null;
  made: { link: string; invite: string | null } | null;
  /** Main's status since the press answered, or null until one arrives. */
  status: SharedOwnerStatus | null;
  /** This folder's Mac device ids when the press was answered, to tell a join from a link taken back. */
  macsAtPress: readonly string[] | null;
}): ShareFolderFace | null {
  const { draft, made, status } = input;
  if (draft === null || draft.refusal !== null || draftFlavor(draft) !== 'orchestrator') return null;
  if (made === null) {
    const line = draft.folderLine ?? null;
    return line === null || line === '' ? { face: 'next' } : { face: 'warn', line };
  }
  if (status === null) return { face: 'running' };
  const folders = foldersOfStatus(status);
  const known = folders?.find((f) => f.folder === draft.folder);
  const alive = made.invite !== null && status.invites.some((i) => i.id === made.invite);
  if (!alive) {
    const before = new Set(input.macsAtPress ?? []);
    const joined = status.macs.some((m) => m.folder === draft.folder && !before.has(m.device));
    if (!joined) return { face: 'failed', line: known?.line ?? FOLDER_NOT_MADE };
  }
  // THE FIX ROUND (lens C): while main is still making the folder it is running, never `made` before it is.
  if (known !== undefined && known.making === true) return { face: 'running' };
  if (known !== undefined) return known.line === null ? { face: 'done' } : { face: 'warn', line: known.line };
  return folders === null || !alive ? { face: 'done' } : { face: 'running' };
}

/** The Shared folder row, in the steps card's style (D13). */
function FolderRow({ face }: { face: ShareFolderFace }): React.JSX.Element {
  const state = face.face === 'done' ? FOLDER_MADE : face.face === 'failed' || face.face === 'warn' ? face.line : null;
  return (
    <div
      className="phone-step"
      data-sharing-step="folder"
      data-done={face.face === 'done' ? 'true' : undefined}
      data-current={face.face === 'running' ? 'true' : undefined}
      data-failed={face.face === 'failed' ? 'true' : undefined}
    >
      <div className="phone-step-head">
        {face.face === 'done' ? (
          <Codicon name="check" className="phone-step-mark phone-step-done" />
        ) : face.face === 'running' ? (
          <span className="phone-step-mark sharing-spin" aria-hidden="true" />
        ) : face.face === 'failed' ? (
          <Codicon name="error" className="phone-step-mark phone-step-done sharing-step-failed" />
        ) : face.face === 'warn' ? (
          <Codicon name="warning" className="phone-step-mark phone-step-done sharing-step-warn" />
        ) : (
          <span className="phone-step-mark phone-step-num" aria-hidden="true">
            2
          </span>
        )}
        <span className="phone-step-title">{STEP_SHARED_FOLDER}</span>
        {state !== null ? (
          <span className="phone-step-state" title={state}>
            {state}
          </span>
        ) : null}
      </div>
    </div>
  );
}

/**
 * PHASE 382 (D30, his ruling 1). `Files and history`, one checkbox under Mode,
 * in Sessions mode alone. Off while a press is under way and after the press,
 * when the value is the invite's.
 */
function FilesRow({
  files,
  disabled,
  onFiles
}: {
  files: boolean;
  disabled: boolean;
  onFiles: (files: boolean) => void;
}): React.JSX.Element {
  return (
    <div className="field sharing-files">
      <label className="preset-row">
        <input
          type="checkbox"
          className="preset-check"
          data-sharing-files=""
          checked={files}
          disabled={disabled}
          onChange={(e) => onFiles(e.target.checked)}
        />
        <span className="preset-label">{FILES_AND_HISTORY}</span>
      </label>
    </div>
  );
}

/** The two modes, in the segments' order: the narrower share first. */
const MODES: readonly SharedFlavor[] = ['sessions', 'orchestrator'];

/**
 * `Mode` and its two segments (D13, Q10): the chosen mode filled. Off while a
 * press is under way and after the press, when the mode is the invite's.
 */
function ModeRow({
  mode,
  disabled,
  onMode
}: {
  mode: SharedFlavor;
  disabled: boolean;
  onMode: (mode: SharedFlavor) => void;
}): React.JSX.Element {
  return (
    <div className="sharing-mode">
      <span className="sharing-mode-label" id="sharing-mode-label">
        {ROW_MODE}
      </span>
      <div className="sharing-segments" role="radiogroup" aria-labelledby="sharing-mode-label">
        {MODES.map((one) => {
          const on = one === mode;
          return (
            <button
              key={one}
              type="button"
              role="radio"
              aria-checked={on}
              className={on ? 'sharing-segment on' : 'sharing-segment'}
              disabled={disabled}
              data-sharing-mode={one}
              onClick={() => {
                if (!on) onMode(one);
              }}
            >
              {FLAVOR_LABEL[one]}
            </button>
          );
        })}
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
  onMakeLink(): void;
  onCopy(): void;
  onCancelInvite(): void;
  cancelRef?: React.Ref<HTMLButtonElement>;
  copyRef?: React.Ref<HTMLButtonElement>;
  /** Phase 379: the mode the segments show. Absent reads as Sessions, where the sheet opens. */
  mode?: SharedFlavor;
  /** Phase 379: a segment pressed. */
  onMode?(mode: SharedFlavor): void;
  /** Phase 379: the Shared folder row, from {@link shareFolderFace}; absent or null draws none. */
  folder?: ShareFolderFace | null;
  /**
   * PHASE 382 (D30): the box's value. Absent draws no box and reads unticked,
   * which is the parent's face; the sheet as mounted always passes it.
   */
  files?: boolean;
  /** PHASE 382: the box pressed. */
  onFiles?(files: boolean): void;
}

/**
 * Whether Make link may be pressed: a draft main did not refuse, OF THE MODE
 * DRAWN (Phase 379), the door on, no press under way.
 */
export function shareMayPress(
  view: Pick<ShareSheetViewProps, 'status' | 'draft' | 'made' | 'busy'> & { mode?: SharedFlavor; files?: boolean }
): boolean {
  const doorOff = view.status !== null && !view.status.doorOn;
  // PHASE 382 (D30): of the mode drawn and, in Sessions mode, the box's value.
  const sameMode = draftMatchesFace(view.draft, view.mode ?? 'sessions', view.files);
  return (
    !view.busy && view.draft !== null && view.draft.refusal === null && sameMode && !doorOff && view.made === null
  );
}

/** The share sheet as drawn, from props alone (the tests render this). */
export function ShareSheetView(props: ShareSheetViewProps): React.JSX.Element {
  const { status, draft, made, error, busy, copied } = props;
  const mode = props.mode ?? 'sessions';
  // THE DOOR-OFF FACE (Phase 378.2, D5 to D7): the title and the connection,
  // turned on here, and nothing else. A link is only ever made with the door
  // on, so a made link never meets this face.
  const doorOff = status !== null && !status.doorOn && made === null;
  // D8: a refused draft carries an empty name, so the title names the project
  // whenever main's draft names none.
  const title = shareTitle(draft !== null && draft.name.length > 0 ? draft.name : props.name);
  // A draft of the other mode is one main has not answered over yet: nothing
  // of it is drawn, so no line is read under the wrong mode.
  // PHASE 382 (D30): nor one of the box's other value.
  const current = draftMatchesFace(draft, mode, props.files) ? draft : null;
  const refusal = current?.refusal ?? null;
  const showLine = refusal === null && current !== null;
  const folder = showLine ? (props.folder ?? null) : null;
  // A link main took back (its folder could not be made) no longer works: it
  // is not drawn, and there is nothing left for Cancel invite to cancel.
  const linkLive = made !== null && folder?.face !== 'failed';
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
          <SheetConnection onCancel={props.onClose} cancelRef={props.cancelRef} />
        ) : (
          <>
            <ModeRow
              mode={mode}
              disabled={busy || made !== null}
              onMode={(next) => props.onMode?.(next)}
            />

            {mode === 'sessions' && props.files !== undefined ? (
              <FilesRow
                files={props.files}
                disabled={busy || made !== null}
                onFiles={(next) => props.onFiles?.(next)}
              />
            ) : null}

            {refusal !== null ? (
              <p className="sharing-sentence" data-sharing-refusal="draft">
                {refusal}
              </p>
            ) : showLine ? (
              <>
                <GlyphLine text={current.line} mark={draftFlavor(current) === 'orchestrator'} />
                {(status !== null && status.reachable !== null) || folder !== null ? (
                  <div className="sharing-steps">
                    {status !== null && status.reachable !== null ? <ReachableRow name={status.reachable} /> : null}
                    {folder !== null ? <FolderRow face={folder} /> : null}
                  </div>
                ) : null}
              </>
            ) : null}

            {made !== null && linkLive ? (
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

            {showLine && current.details.length > 0 ? (
              <details className="sharing-details">
                <summary>{DISCLOSE_DETAILS}</summary>
                <ul className="sharing-lines">
                  {current.details.map((line, i) => (
                    <li key={`${String(i)}:${line}`}>{line}</li>
                  ))}
                </ul>
              </details>
            ) : null}

            {error !== null ? <div className="modal-error">{error}</div> : null}

            <div className="modal-actions">
              {made === null ? (
                <>
                  <button ref={props.cancelRef} type="button" className="btn btn-secondary" onClick={props.onClose}>
                    {BTN_CANCEL}
                  </button>
                  {refusal !== null ? null : (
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
                  {linkLive ? (
                    <button
                      type="button"
                      className="btn btn-secondary modal-action-alt"
                      disabled={busy}
                      onClick={props.onCancelInvite}
                    >
                      {BTN_CANCEL_INVITE}
                    </button>
                  ) : null}
                  <button type="button" className="btn btn-primary" onClick={props.onClose}>
                    {BTN_DONE}
                  </button>
                </>
              )}
            </div>
          </>
        )}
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
}

/**
 * Ask main for a draft of one mode. A Sessions draft without the box is asked
 * exactly as the parent asked it, with no second argument, so the bytes main
 * sees for such a share do not move (row P3). PHASE 382 (D30): a Sessions
 * draft with the box ticked is asked `(folder, undefined, true)`, and an
 * Orchestrator draft never carries the box.
 */
export function proposeFor(
  api: { proposeShare(folder: string, flavor?: SharedFlavor, files?: boolean): Promise<SharedShareDraft> },
  folder: string,
  mode: SharedFlavor,
  files = false
): Promise<SharedShareDraft> {
  if (mode === 'orchestrator') return api.proposeShare(folder, 'orchestrator');
  return files ? api.proposeShare(folder, undefined, true) : api.proposeShare(folder);
}

/** The share sheet as either window mounts it: it asks main and holds the press. */
export function ShareSheet({ folder, name, onClose }: ShareSheetProps): React.JSX.Element {
  const [status, setStatus] = useState<SharedOwnerStatus | null>(null);
  const [draft, setDraft] = useState<SharedShareDraft | null>(null);
  const [made, setMade] = useState<{ link: string; invite: string | null } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mode, setMode] = useState<SharedFlavor>('sessions');
  // PHASE 382 (D30, his ruling 1): Files and history, ticked when the sheet opens.
  const [files, setFiles] = useState(true);
  // Phase 379: main's status SINCE the press answered (the Shared folder row
  // reads it), and this folder's Macs at that moment, to tell a join from a
  // link main took back.
  const [after, setAfter] = useState<SharedOwnerStatus | null>(null);
  const [macsAtPress, setMacsAtPress] = useState<readonly string[] | null>(null);
  const cancelRef = useRef<HTMLButtonElement | null>(null);
  const copyRef = useRef<HTMLButtonElement | null>(null);
  // Which proposal is the latest: an answer to an older one is never drawn.
  const asked = useRef(0);
  // Phase 378.2 (D7): whether the door was seen turning on, and the mode a
  // re-ask asks for.
  const turnedOn = useRef(false);
  const modeRef = useRef<SharedFlavor>(mode);
  modeRef.current = mode;
  const filesRef = useRef(files);
  filesRef.current = files;

  // Ask main for the line once, when the sheet opens: a draft in main's memory
  // and nothing written (D5). Its secret never comes here. The focus goes to
  // Cancel, so a stray Return cancels and never shares. The sheet opens on
  // Sessions, asked exactly as the parent asked it.
  useEffect(() => {
    const api = sharingApi();
    if (api === null) return;
    let alive = true;
    const ask = ++asked.current;
    // PHASE 382 (D30): the box opens ticked, so the first draft includes the files.
    void Promise.all([api.status(), proposeFor(api, folder, 'sessions', true)]).then(
      ([s, d]) => {
        if (!alive) return;
        setStatus(s);
        if (ask === asked.current) setDraft(d);
      },
      () => undefined
    );
    requestAnimationFrame(() => cancelRef.current?.focus());
    return () => {
      alive = false;
    };
  }, [folder]);

  // PHASE 378.2 (D7): THE DOOR TURNED ON WHILE THE SHEET IS OPEN. Once the
  // opening's read said the door is off, and until a link is made, the sheet
  // follows main's sharing status: a push that keeps the door off asks
  // nothing, and the first that turns it on (pressed in this sheet's
  // connection, or anywhere) asks main for the draft once more, exactly as the
  // opening asked it; the sheet then draws the door-on face and follows
  // nothing more, as the parent's never did. Main's status is read once as the
  // follow starts, for a turn-on in the moment before it. A sheet opened with
  // the door on never follows, and asks main what the parent asked.
  const following = made === null && status !== null && !status.doorOn;
  useEffect(() => {
    const api = sharingApi();
    if (api === null || !following) return;
    let alive = true;
    const heard = (s: SharedOwnerStatus): void => {
      if (!alive || !s.doorOn || turnedOn.current) return;
      turnedOn.current = true;
      setStatus(s);
      // The opening's draft was refused because the door was off: it is not
      // drawn while main composes the new one, as a mode switch drops the old.
      setDraft(null);
      const ask = ++asked.current;
      void proposeFor(api, folder, modeRef.current, filesRef.current).then(
        (d) => {
          if (ask === asked.current) setDraft(d);
        },
        () => undefined
      );
      // The connection's Cancel went with it: the sheet's own takes the focus.
      requestAnimationFrame(() => cancelRef.current?.focus());
    };
    const off = api.onChanged(heard);
    void api.status().then(heard, () => undefined);
    return () => {
      alive = false;
      off();
    };
  }, [following, folder]);

  useEffect(() => {
    if (made !== null) requestAnimationFrame(() => copyRef.current?.focus());
  }, [made]);

  // Phase 379: once an Orchestrator press is answered, follow main's status,
  // which says when the link was taken back (D13). Only for that press: after
  // a Sessions press the sheet follows nothing, as the parent's did not.
  const orchestratorMade = made !== null && draftFlavor(draft) === 'orchestrator';
  useEffect(() => {
    const api = sharingApi();
    if (api === null || !orchestratorMade) return;
    let alive = true;
    void api.status().then(
      (s) => {
        if (alive) setAfter(s);
      },
      () => undefined
    );
    const off = api.onChanged((s) => {
      if (alive) setAfter(s);
    });
    return () => {
      alive = false;
      off();
    };
  }, [orchestratorMade]);

  const folderFace = shareFolderFace({ draft, made, status: after, macsAtPress });

  return (
    <ShareSheetView
      name={name}
      status={status}
      draft={draft}
      made={made}
      error={error}
      busy={busy}
      copied={copied}
      mode={mode}
      files={files}
      folder={folderFace}
      cancelRef={cancelRef}
      copyRef={copyRef}
      onClose={onClose}
      onMode={(next) => {
        const api = sharingApi();
        if (api === null || busy || made !== null || next === mode) return;
        // The old draft is not drawn while main composes the new one, and Make
        // link waits for a draft of the mode drawn (`shareMayPress`).
        setMode(next);
        setDraft(null);
        setError(null);
        const ask = ++asked.current;
        void proposeFor(api, folder, next, files).then(
          (d) => {
            if (ask === asked.current) setDraft(d);
          },
          () => undefined
        );
      }}
      onFiles={(next) => {
        // PHASE 382 (D30). The same shape as a mode pressed: each value its
        // own draft from main, nothing of the old one drawn meanwhile.
        const api = sharingApi();
        if (api === null || busy || made !== null || next === files || mode !== 'sessions') return;
        setFiles(next);
        setDraft(null);
        setError(null);
        const ask = ++asked.current;
        void proposeFor(api, folder, 'sessions', next).then(
          (d) => {
            if (ask === asked.current) setDraft(d);
          },
          () => undefined
        );
      }}
      onMakeLink={() => {
        const api = sharingApi();
        if (api === null || draft === null || !shareMayPress({ status, draft, made, busy, mode, files })) return;
        setBusy(true);
        setError(null);
        void api.confirmShare({ draft: draft.draft, linesRead: shareLinesRead(draft), hashRead: draft.hash }).then(
          (result) => {
            setBusy(false);
            if (result.ok && result.link !== null) {
              setMacsAtPress(
                (status?.macs ?? []).filter((m) => m.folder === draft.folder).map((m) => m.device)
              );
              setMade({ link: result.link, invite: result.invite });
            } else setError(result.refusal);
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
