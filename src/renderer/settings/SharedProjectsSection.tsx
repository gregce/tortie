/**
 * Settings → Shared Projects (Phase 378, build/p378/SPEC.md D11, D16, D45,
 * D46; his brief's page, less what is the Orchestrator's).
 *
 * Top to bottom, and nothing else:
 *
 *   1. The title. (Until Phase 380 it had, with Claude Code's mark, `Claude
 *      Code sessions only` under it; see PHASE 380 below.)
 *   2. When the door is not on, the connection, turned on here (Phase 378.2,
 *      build/p3782/SPEC.md D5 to D7; it replaced Phase 378's sentence and its
 *      Open Phone): the Phone page's own steps 1 and 2 under a switch row
 *      that says the iPhone uses the same connection, through
 *      `phone/Connection.tsx`. With the door on, nothing is drawn here, so the
 *      page is the parent's.
 *   3. ON HIS MAC, a group per shared folder, named for the project: a row per
 *      Mac that joined it (its label, `Joined today at 16:02` from the join
 *      time main keeps on disk, a two-word segmented `Read` / `Read and
 *      write`, and `Remove`), a row per open invite (`Link open until Thu
 *      16:02`, `Copy link`, `Cancel invite`), and `Invite a Mac`; or, when
 *      nothing is shared or joined, the empty face (Phase 379.3, below).
 *   4. ON THE SECOND MAC, `Joined`: `<name> on <From>` with `Open` and `Leave`.
 *
 * PHASE 379.3, THE EMPTY FACE (build/p3793/SPEC.md D1 to D10). He opened this
 * page with nothing shared and nothing joined and it drew the title and the
 * glyph line alone. In the groups' place, and only when main's status has been
 * read, it holds no shared folder group, this Mac holds no join and this Mac's
 * joins have been read (`joinsRead`, so the second Mac never flashes it before
 * its Joined list), the page draws the face he chose: the lead line, one card
 * of the share sheet's two modes with one line each, `Share a Project…` where
 * Invite a Mac sits, and the foot line, every word from sharing-copy.ts. With a
 * share or a join on the page nothing of it is drawn, so the page is 0.120.0's
 * (less the glyph line and plus the row marks Phase 380 moved).
 * `Share a Project…` is the page's ONLY read of the project list, and it reads
 * at the PRESS (`pressShareProject`, ../sharing/shareable.ts): the projects a
 * tab's own menu would offer Share Project… for, in a native menu, and the one
 * chosen opens the share sheet over this page through `inviting`, as Invite a
 * Mac does. A press that finds none turns the button off with its hover,
 * `Open a project on this Mac first.`, until this window is next brought to
 * the front, which reads nothing.
 *
 * RAISING ASKS, LOWERING DOES NOT (D16). `Read and write` opens the small
 * confirmation that draws the device's line as it would then read, the fact
 * his press records, with Allow and Cancel. `Read` is a narrowing, effective at
 * the joined Mac's next request, and needs no press beyond its own.
 *
 * THE LINK IS NEVER HERE (D7, D46). Copy link asks main to compose the link
 * from its sealed store and write the clipboard itself, and answers only
 * whether it did. Invite a Mac draws the share sheet over this page, whose
 * one press is what makes a link.
 *
 * NO EFFECT STARTS A CHECK OR A READ OF ANOTHER COMPUTER (`conformance:machines`
 * 132 reads this folder). Opening the page reads main's own sharing status and
 * this Mac's own joins, as Phone reads its status; everything else is a press.
 * With the door off, the connection (Phase 378.2) reads main's door status and
 * asks the Phone page's own return, through the Phone page's own calls; it
 * turns nothing on and confirms nothing but on a press.
 *
 * WHY THERE ARE TWO EXPORTS, on PhoneSection's precedent. `SharedProjectsView`
 * draws and takes everything it draws as a prop, so the tests render it on a
 * server with no bridge. `SharedProjectsSection` reads the bridge.
 *
 * PHASE 379, ORCHESTRATOR'S ROWS (build/p379/SPEC.md D23, D28, D29, §6, Q10,
 * Q13). A group with no Orchestrator Mac and no Orchestrator link draws Phase
 * 378's rows and words, with ONE drawing moved on purpose (named by the fix
 * round, lens A): a Mac's `Read` / `Read and write` is drawn as the bordered
 * segmented box Settings draws elsewhere (`.set-shared-actions >
 * .set-segments`, sharing.css), where Phase 378 drew two bare words, so the
 * same words sit in a 24 px box 5 px further left. An Orchestrator group, on
 * his Mac, gains:
 *
 *   - `Mode` `Orchestrator` as the card's first row, a LABEL: the mode is
 *     chosen per invite on the share sheet and a joined Mac is never switched
 *     between modes (Q10).
 *   - on each Orchestrator Mac's row, `Send keys`, which reads the values of
 *     the names he chose from his login shell at the press, seals them to that
 *     Mac and answers main's one sentence, drawn under the group; after the
 *     first send it reads `Send again`, a press that reads the values again
 *     (Tortie does not watch his shell for a replaced key, Q13). A Remove of a
 *     Mac that was sent keys says it keeps them (D28).
 *   - under Invite a Mac, `Builder keys` with `<chosen> of <offered> · sent to
 *     <n> Mac` and `Choose…`, the shell-variable picker in its builder scope
 *     (D23): NAMES only, each held to `envPassthroughRefusal` and
 *     `receivedKeyNameRefusal` here and again in main.
 *   - `Shared folder` with main's sentence, only while main has one for the
 *     folder (D6: a rules file that did not read), so at rest the page draws
 *     §6's words.
 *
 * ON THE SECOND MAC, an Orchestrator join's row draws `Set up` until Start and
 * `Open` after it (D19; since Phase 379.2's fix round main's push turns it
 * while the page is open, `withPushedSetup`), and under it `You give` with
 * `Read` / `Read and write` (D29): RAISING ASKS, as his raise does, over main's
 * line ("Lets <his Mac> type into your Claude Code sessions of <name>, and do
 * anything they can.", Phase 379.1's D8), with Allow and Cancel; lowering is a
 * narrowing and needs no press beyond its own.
 *
 * SET UP OPENS THE SETUP SHEET OVER THIS PAGE, as Invite a Mac opens the share
 * sheet over it. The main window's store (`openSetupSheet`) is that window's
 * own module: called here it would raise a sheet in a store this window never
 * draws, so this page mounts the setup builder's sheet itself, through the
 * bridge alone.
 *
 * NO EFFECT STARTS A CHECK OR A READ OF ANOTHER COMPUTER, still: the reads this
 * phase adds are main's own memory and this Mac's own store (a join's setup),
 * and the builder keys line, which main composes from his own login shell's
 * exported NAMES when an Orchestrator group is on the page.
 *
 * PHASE 380, A MARK PER ROW (build/p380/SPEC.md D16, D17). A Sessions share
 * made since Phase 380 reaches every agent's sessions of its folder, so one
 * line at the top of the page saying `Claude Code sessions only` would be
 * false of it once the page holds both kinds. The line is gone. A joined Mac's
 * row and an open link's row that reach Claude Code's sessions alone (main
 * sends no `everyAgent`: a Mac or link shared before Phase 380, or an
 * Orchestrator one) draw Claude Code's mark after the label, with `Claude Code
 * sessions only` as its hover and accessible name; an every-agent row draws
 * nothing more. The empty face's Sessions line says agent sessions. The page
 * with nothing on it reads 59 words (it read 64).
 *
 * PHASE 380.1, SHELLS TOO (build/p3801/SPEC.md D12, D13). A Sessions share
 * made since Phase 380.1 also reaches the folder's shell sessions on this Mac,
 * which run what is typed into them as him once he raises the Mac to Read and
 * write, so the row it is true of says so: a joined Mac's row and an open
 * link's row for which main sends `shells` (beside `everyAgent`) draw the shell
 * mark after the label, with `Shell sessions too` as its hover and accessible
 * name. ONE ROW, ONE MARK (`reachMarkOf`): Claude Code's on a row main did not
 * call every agent's, the shell's on an every-agent row main also called
 * shells', nothing on an every-agent row without shells (a share made under
 * Phase 380, `'*'`, which keeps its reach). A `shells` main sent on a row it
 * did not call every agent's is read as Claude Code's alone: narrower, never
 * wider. The empty face's Sessions line says agent and shell sessions; the page
 * with nothing on it reads 61 words.
 *
 * PHASE 382, FILES AND HISTORY (build/p382/SPEC.md D31). A joined Mac's row and
 * an open link's row whose share includes the project's files and history (main
 * sends `files`, read from the share's stored routes) draw ONE more mark after
 * the reach mark, `span.set-shared-files`, the Explorer's glyph, with `Files and
 * history` as its hover and accessible name and no word on the resting face. A
 * row main sent no `files` for, a share made before this phase or made with the
 * box unticked, draws exactly what it drew.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  SharedJoin,
  SharedJoinedMac,
  SharedKeysState,
  SharedOpenInvite,
  SharedOwnerStatus,
  SharedSetup
} from '@shared/ipc';
import { SHARED_MACHINE_PREFIX, type SharedFlavor, type SharedLevel } from '@shared/shared-projects';
import { gmuxBridge } from '../bridge';
import { AgentIcon, Codicon } from '../icons';
import { lazyDoor } from '../lazy/door';
import { RaiseConfirm, RaiseConfirmView, ShareSheet, foldersOfStatus } from '../sharing/ShareSheet';
import { pressShareProject } from '../sharing/shareable';
import { EnvPickerSheet } from './EnvPickerSheet';
import { Connection } from './phone/Connection';
import {
  BTN_CANCEL_INVITE,
  BTN_CHOOSE,
  BTN_COPY_LINK,
  BTN_INVITE_MAC,
  BTN_LEAVE,
  BTN_OPEN,
  BTN_REMOVE,
  BTN_SEND_AGAIN,
  BTN_SEND_KEYS,
  BTN_SET_UP,
  BTN_SHARE_A_PROJECT,
  CLAUDE_ONLY,
  FLAVOR_LABEL,
  FLAVOR_LINE,
  JOINED_GROUP,
  LEVEL_LABEL,
  ROW_BUILDER_KEYS,
  ROW_MODE,
  ROW_YOU_GIVE,
  SHARE_OPEN_FIRST,
  SHARED_EMPTY_FOOT,
  SHARED_EMPTY_LEAD,
  SHARED_PROJECTS_TITLE,
  SHELLS_TOO,
  FILES_AND_HISTORY,
  STEP_SHARED_FOLDER,
  builderKeysLine,
  joinedAtLine,
  joinedRow,
  keepsKeysNotice,
  linkOpenUntil
} from '../sharing/sharing-copy';
import '../sharing/sharing.css';

/**
 * The setup sheet, behind a door of its own (Phase 379, D19). It is the setup
 * builder's sheet, which the main window mounts from its own store and which
 * reaches that store to land on the clone's tab after Start; behind this door
 * nothing of it is in the Settings window until `Set up` is pressed. Handed
 * its join and its close as props, it draws over this page through the bridge
 * alone, as the share sheet does for Invite a Mac.
 */
const setupDoor = lazyDoor(() => import('../sharing/SetupSheet'));

/** One shared folder: its name, the Macs that joined it and its open invites. */
export interface SharedFolderGroup {
  folder: string;
  name: string;
  macs: SharedJoinedMac[];
  invites: SharedOpenInvite[];
}

/**
 * The mode an open invite was made in. `SharedOpenInvite` names no flavor in
 * this phase's contract (§7.1), so it is read as an optional field and only
 * when main sends it; absent reads as Sessions, never wider. The surfaces
 * builder's report names the field for the integrator.
 */
export function inviteFlavor(invite: SharedOpenInvite): SharedFlavor {
  return (invite as SharedOpenInvite & { flavor?: unknown }).flavor === 'orchestrator' ? 'orchestrator' : 'sessions';
}

/** Whether a joined Mac joined as an orchestrator (D13): main said so; absent means Sessions. */
export function macIsOrchestrator(mac: Pick<SharedJoinedMac, 'flavor'>): boolean {
  return mac.flavor === 'orchestrator';
}

/** Whether a group is shared as an orchestrator: a Mac or an open link of it is one (Q10). */
export function groupIsOrchestrator(group: SharedFolderGroup): boolean {
  return group.macs.some(macIsOrchestrator) || group.invites.some((i) => inviteFlavor(i) === 'orchestrator');
}

/** Whether a join on this Mac is an Orchestrator join (D18): main said so; absent means Sessions. */
export function joinIsOrchestrator(join: Pick<SharedJoin, 'flavor'>): boolean {
  return join.flavor === 'orchestrator';
}

/**
 * Phase 380 (build/p380/SPEC.md D16, D17): whether a joined Mac or an open link
 * reaches Claude Code's sessions alone. Main says `everyAgent: true` of a
 * Sessions share made since Phase 380 and of nothing else; absent, from a main
 * before it or on a Mac or link shared before it or an Orchestrator one, reads
 * as Claude Code alone: narrower, never wider. Read from main's fact, never
 * guessed from the flavor.
 */
export function reachesClaudeAlone(row: Pick<SharedJoinedMac | SharedOpenInvite, 'everyAgent'>): boolean {
  return row.everyAgent !== true;
}

/**
 * Claude Code's mark after such a row's label (D17, his "an icon say so"): its
 * words are its hover and its accessible name, never words on the resting face.
 */
function ClaudeOnlyMark(): React.JSX.Element {
  return (
    <span className="set-shared-claude" role="img" title={CLAUDE_ONLY} aria-label={CLAUDE_ONLY}>
      <AgentIcon agent="claude" size={14} className="sharing-glyph" />
    </span>
  );
}

/**
 * Phase 380.1 (build/p3801/SPEC.md D12, D13): whether a joined Mac or an open
 * link also reaches the folder's shell sessions. True only when main says both
 * `everyAgent` and `shells` of it, which it says of a Sessions share made since
 * Phase 380.1 and of nothing else; absent, from a main before it, on a share
 * made before it or on an Orchestrator one, reads as no shells: narrower, never
 * wider. A `shells` main sent without `everyAgent` is not believed.
 */
export function reachesShells(row: Pick<SharedJoinedMac | SharedOpenInvite, 'everyAgent' | 'shells'>): boolean {
  return row.everyAgent === true && row.shells === true;
}

/**
 * The one mark a row carries after its label, or none (D13: never two). Claude
 * Code's on a row that reaches Claude Code alone, the shell's on a row that
 * reaches shells too, nothing on an every-agent row that reaches no shell.
 */
export function reachMarkOf(row: Pick<SharedJoinedMac | SharedOpenInvite, 'everyAgent' | 'shells'>): 'claude' | 'shell' | null {
  if (reachesClaudeAlone(row)) return 'claude';
  return reachesShells(row) ? 'shell' : null;
}

/**
 * The shell mark after such a row's label (D13, his "an icon say so"): the
 * terminal glyph AgentIcon draws for a shell, its words its hover and its
 * accessible name, never words on the resting face.
 */
function ShellsTooMark(): React.JSX.Element {
  return (
    <span className="set-shared-shell" role="img" title={SHELLS_TOO} aria-label={SHELLS_TOO}>
      <AgentIcon agent="shell" size={14} className="sharing-glyph" />
    </span>
  );
}

/** The mark `reachMarkOf` chose, drawn; nothing when it chose none. */
function ReachMark({ row }: { row: Pick<SharedJoinedMac | SharedOpenInvite, 'everyAgent' | 'shells'> }): React.JSX.Element | null {
  const mark = reachMarkOf(row);
  if (mark === 'claude') return <ClaudeOnlyMark />;
  if (mark === 'shell') return <ShellsTooMark />;
  return null;
}

/**
 * PHASE 382 (D31). Whether a joined Mac or an open link includes the project's
 * files and history: main's `files: true` alone, so a status from a main
 * before this phase reads as sessions alone, narrower and never wider.
 */
export function reachesFiles(row: SharedJoinedMac | SharedOpenInvite): boolean {
  // An Orchestrator share has its own copy of the code: main never says files
  // of it, and a `files` on such a row is not believed.
  if (row.flavor === 'orchestrator') return false;
  return (row as (SharedJoinedMac | SharedOpenInvite) & { files?: unknown }).files === true;
}

/** PHASE 382 (D31). The files mark after such a row's label: its words its hover and accessible name. */
function FilesMark(): React.JSX.Element {
  return (
    <span className="set-shared-files" role="img" title={FILES_AND_HISTORY} aria-label={FILES_AND_HISTORY}>
      <Codicon name="files" size="sm" />
    </span>
  );
}

/** The send button's word: `Send keys` before the first send, `Send again` after it (D28, Q13). */
export function sendKeysLabel(mac: Pick<SharedJoinedMac, 'keysSent'>): string {
  return mac.keysSent === null || mac.keysSent === undefined ? BTN_SEND_KEYS : BTN_SEND_AGAIN;
}

/** Whether a removed Mac keeps keys it was sent, so its Remove says so (D28). */
export function keepsKeys(mac: Pick<SharedJoinedMac, 'keysSent'>): boolean {
  return typeof mac.keysSent === 'number' && mac.keysSent > 0;
}

/** The join row's open button: `Set up` until Start made the orchestrator, `Open` after it (D19). */
export function joinOpenLabel(join: Pick<SharedJoin, 'flavor'>, setup: Pick<SharedSetup, 'started'> | undefined): string {
  if (!joinIsOrchestrator(join)) return BTN_OPEN;
  return setup?.started === true ? BTN_OPEN : BTN_SET_UP;
}

/**
 * The setups after main pushed one (Phase 379.2's fix round). A row reads its
 * setup by its own id, `share:<join id>`, as the page's read keys it, and main
 * pushes a setup under the join's own id (`setupOf`, src/main/sharing/setup.ts),
 * so a push is kept under the row's id; under main's id no row would see it, and
 * `Set up` would not turn to `Open` while the page is open.
 */
export function withPushedSetup(
  setups: Readonly<Record<string, SharedSetup>>,
  setup: SharedSetup
): Readonly<Record<string, SharedSetup>> {
  const row = setup.joinId.startsWith(SHARED_MACHINE_PREFIX) ? setup.joinId : `${SHARED_MACHINE_PREFIX}${setup.joinId}`;
  return { ...setups, [row]: setup };
}

/**
 * His shared folders, one group each, in the order main lists them (the Macs
 * first, then the invites). A folder with nothing joined and nothing open is
 * not shared, so it has no group.
 */
export function sharedFolderGroups(status: SharedOwnerStatus | null): SharedFolderGroup[] {
  if (status === null) return [];
  const groups = new Map<string, SharedFolderGroup>();
  const groupOf = (folder: string, name: string): SharedFolderGroup => {
    let group = groups.get(folder);
    if (group === undefined) {
      group = { folder, name, macs: [], invites: [] };
      groups.set(folder, group);
    }
    return group;
  };
  for (const mac of status.macs) groupOf(mac.folder, mac.name).macs.push(mac);
  for (const invite of status.invites) groupOf(invite.folder, invite.name).invites.push(invite);
  return [...groups.values()];
}

export interface SharedProjectsViewProps {
  status: SharedOwnerStatus | null;
  joins: readonly SharedJoin[];
  /** The clock `Joined today at …` is read against. */
  now: number;
  /** A press is under way: every button waits. */
  busy: boolean;
  /** The invite whose link was just copied, for the button's tick. */
  copied: string | null;
  onLevel(device: string, level: SharedLevel): void;
  onRemove(device: string): void;
  onCopyLink(invite: string): void;
  onCancelInvite(invite: string): void;
  onInvite(folder: string, name: string): void;
  onOpenJoin(id: string): void;
  onLeave(id: string): void;
  // ---- Phase 379. Each optional: a page with no Orchestrator share draws as Phase 378's. ----
  /** His Mac: the builder keys state of each Orchestrator folder, by folder. */
  keys?: Readonly<Record<string, SharedKeysState>>;
  /** The second Mac: each Orchestrator join's setup, by its row's id (`share:<join id>`). */
  setups?: Readonly<Record<string, SharedSetup>>;
  /** One line a press answered with, by folder (his Mac) or by join id. */
  notes?: Readonly<Record<string, string>>;
  onSendKeys?(device: string): void;
  onChooseKeys?(folder: string, name: string): void;
  onSetUp?(joinId: string): void;
  onGive?(joinId: string, level: SharedLevel): void;
  // ---- Phase 379.3. Each optional: absent, the page draws as 0.120.0 drew it, with the empty face where nothing is. ----
  /** Whether this Mac's joins have been read; `false` holds the empty face back (D1). Absent reads as read. */
  joinsRead?: boolean;
  /** A press of Share a Project… found nothing to offer: the button is off, with its hover (D9). */
  shareNone?: boolean;
  /** Share a Project… pressed, at the button's bottom left corner (D6). */
  onShareProject?(at: { x: number; y: number }): void;
}

/** The two modes, in the share sheet's order. */
const FLAVORS: readonly SharedFlavor[] = ['sessions', 'orchestrator'];

/**
 * Whether the page draws the empty face (D1): main's status was read, it holds
 * no shared folder group, this Mac holds no join, and the joins were read.
 */
export function drawsEmptyFace(
  props: Pick<SharedProjectsViewProps, 'status' | 'joins' | 'joinsRead'>
): boolean {
  return (
    props.status !== null &&
    sharedFolderGroups(props.status).length === 0 &&
    props.joins.length === 0 &&
    props.joinsRead !== false
  );
}

/**
 * The empty face (D3), his words from sharing-copy.ts: the lead line, the two
 * modes in one card, Share a Project… where Invite a Mac sits, the foot line.
 */
function EmptyFace({
  busy,
  shareNone,
  onShareProject
}: {
  busy: boolean;
  shareNone: boolean;
  onShareProject?: (at: { x: number; y: number }) => void;
}): React.JSX.Element {
  const hover = shareNone ? SHARE_OPEN_FIRST : undefined;
  return (
    <div data-shared-empty="true">
      <p className="set-shared-line" data-shared-empty-line="lead">
        {SHARED_EMPTY_LEAD}
      </p>
      <div className="set-card" data-shared-empty-modes="true">
        {FLAVORS.map((flavor) => (
          <div key={flavor} className="set-row tall" data-shared-empty-mode={flavor}>
            <div className="set-row-text">
              <span className="set-row-label">{FLAVOR_LABEL[flavor]}</span>
              <span className="set-row-caption">{FLAVOR_LINE[flavor]}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="set-shared-invite" title={hover}>
        <button
          type="button"
          className="btn btn-primary"
          disabled={busy || shareNone}
          title={hover}
          data-shared-share="project"
          onClick={(e) => {
            const at = e.currentTarget.getBoundingClientRect();
            onShareProject?.({ x: at.left, y: at.bottom });
          }}
        >
          {BTN_SHARE_A_PROJECT}
        </button>
      </div>
      <p className="set-shared-line" data-shared-empty-line="foot">
        {SHARED_EMPTY_FOOT}
      </p>
    </div>
  );
}

/** The two levels, in the segments' order. */
const LEVELS: readonly SharedLevel[] = ['read', 'read-write'];

/**
 * You give's two-word segmented control, on the second Mac (D29): the level
 * his Mac has here, pressed. Read and write opens a confirmation; Read lowers.
 */
function GiveSegments({
  join,
  busy,
  onGive
}: {
  join: SharedJoin;
  busy: boolean;
  onGive: (joinId: string, level: SharedLevel) => void;
}): React.JSX.Element {
  const level: SharedLevel = join.give === 'read-write' ? 'read-write' : 'read';
  return (
    <div className="set-segments" role="radiogroup" aria-label={ROW_YOU_GIVE}>
      {LEVELS.map((one) => {
        const on = level === one;
        return (
          <button
            key={one}
            type="button"
            role="radio"
            aria-checked={on}
            className={on ? 'set-segment on' : 'set-segment'}
            disabled={busy}
            data-shared-give={one}
            onClick={() => {
              if (!on) onGive(join.id, one);
            }}
          >
            {LEVEL_LABEL[one]}
          </button>
        );
      })}
    </div>
  );
}

/** The two-word segmented control: the level the Mac has, pressed. */
function LevelSegments({
  mac,
  busy,
  onLevel
}: {
  mac: SharedJoinedMac;
  busy: boolean;
  onLevel: (device: string, level: SharedLevel) => void;
}): React.JSX.Element {
  const levels: readonly SharedLevel[] = ['read', 'read-write'];
  return (
    <div className="set-segments" role="radiogroup" aria-label={mac.label}>
      {levels.map((level) => {
        const on = mac.level === level;
        return (
          <button
            key={level}
            type="button"
            role="radio"
            aria-checked={on}
            className={on ? 'set-segment on' : 'set-segment'}
            disabled={busy}
            data-shared-level={level}
            onClick={() => {
              if (!on) onLevel(mac.device, level);
            }}
          >
            {LEVEL_LABEL[level]}
          </button>
        );
      })}
    </div>
  );
}

/** The page as drawn, from props alone. */
export function SharedProjectsView(props: SharedProjectsViewProps): React.JSX.Element {
  const { status, joins, now, busy, copied } = props;
  const groups = sharedFolderGroups(status);
  const doorOff = status !== null && !status.doorOn;
  const folders = foldersOfStatus(status);
  return (
    <section data-settings-section="shared-projects">
      <h1 className="set-title">{SHARED_PROJECTS_TITLE}</h1>
      {/* Phase 380 (D17): no page-wide glyph line; each row that reaches
          Claude Code's sessions alone carries the mark instead. */}

      {/* Phase 378.2 (D7): the connection, while main says the door is off, and
          nothing at all once it is on. */}
      {doorOff ? <Connection frame="settings" /> : null}

      {/* Phase 379.3 (D1, D2): in the groups' place, only when there are none,
          no join, and both of main's answers are in. */}
      {drawsEmptyFace(props) ? (
        <EmptyFace busy={busy} shareNone={props.shareNone === true} onShareProject={props.onShareProject} />
      ) : null}

      {groups.map((group) => {
        const orchestrator = groupIsOrchestrator(group);
        const keys = orchestrator ? props.keys?.[group.folder] : undefined;
        const folderLine = orchestrator ? (folders?.find((f) => f.folder === group.folder)?.line ?? null) : null;
        const note = props.notes?.[group.folder];
        return (
        <div key={group.folder} data-shared-folder={group.folder}>
          <div className="set-group-label" title={group.folder}>
            {group.name}
          </div>
          <div className="set-card">
            {orchestrator ? (
              <div className="set-row" data-shared-mode="orchestrator">
                <div className="set-row-text">
                  <span className="set-row-label">{ROW_MODE}</span>
                </div>
                <span className="set-shared-mode">{FLAVOR_LABEL.orchestrator}</span>
              </div>
            ) : null}
            {folderLine !== null ? (
              <div className="set-row" data-shared-folder-line="true">
                <div className="set-row-text">
                  <span className="set-row-label">{STEP_SHARED_FOLDER}</span>
                  <span className="set-row-caption" title={folderLine}>
                    {folderLine}
                  </span>
                </div>
              </div>
            ) : null}
            {group.macs.map((mac) => (
              <div key={mac.device} className="set-row tall" data-shared-device={mac.device}>
                <div className="set-row-text">
                  <span className="set-row-label">
                    {mac.label}
                    <ReachMark row={mac} />
                    {reachesFiles(mac) ? <FilesMark /> : null}
                  </span>
                  <span className="set-row-caption">{joinedAtLine(mac.joinedAt, now)}</span>
                </div>
                <div className="set-shared-actions">
                  <LevelSegments mac={mac} busy={busy} onLevel={props.onLevel} />
                  {macIsOrchestrator(mac) ? (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      disabled={busy}
                      data-shared-send-keys={mac.device}
                      onClick={() => props.onSendKeys?.(mac.device)}
                    >
                      {sendKeysLabel(mac)}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={busy}
                    onClick={() => props.onRemove(mac.device)}
                  >
                    {BTN_REMOVE}
                  </button>
                </div>
              </div>
            ))}
            {group.invites.map((invite) => (
              <div key={invite.id} className="set-row" data-shared-invite={invite.id}>
                <div className="set-row-text">
                  <span className="set-row-label">
                    {linkOpenUntil(invite.end)}
                    <ReachMark row={invite} />
                    {reachesFiles(invite) ? <FilesMark /> : null}
                  </span>
                </div>
                <div className="set-shared-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={busy}
                    onClick={() => props.onCopyLink(invite.id)}
                  >
                    {copied === invite.id ? <Codicon name="check" size="sm" /> : null}
                    {BTN_COPY_LINK}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={busy}
                    onClick={() => props.onCancelInvite(invite.id)}
                  >
                    {BTN_CANCEL_INVITE}
                  </button>
                </div>
              </div>
            ))}
          </div>
          {note !== undefined && note.length > 0 ? (
            <p className="set-shared-note" role="status">
              {note}
            </p>
          ) : null}
          <div className="set-shared-invite">
            <button
              type="button"
              className="btn btn-primary"
              disabled={busy}
              onClick={() => props.onInvite(group.folder, group.name)}
            >
              {BTN_INVITE_MAC}
            </button>
          </div>
          {orchestrator ? (
            <div className="set-card set-shared-keys" data-shared-keys={group.folder}>
              <div className="set-row tall">
                <div className="set-row-text">
                  <span className="set-row-label">{ROW_BUILDER_KEYS}</span>
                  {keys !== undefined ? (
                    <span className="set-row-caption">
                      {builderKeysLine(keys.chosen.length, keys.offered, keys.sentTo)}
                    </span>
                  ) : null}
                </div>
                <div className="set-shared-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={busy}
                    onClick={() => props.onChooseKeys?.(group.folder, group.name)}
                  >
                    {BTN_CHOOSE}
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
        );
      })}

      {/* A line whose group went with the press that said it: removing a
          folder's last Mac takes its group away, and `<label> keeps the keys
          it was sent.` must still be said (D28). */}
      {Object.entries(props.notes ?? {})
        .filter(([key, line]) => line.length > 0 && key.startsWith('/') && !groups.some((g) => g.folder === key))
        .map(([key, line]) => (
          <p key={key} className="set-shared-note set-shared-note-alone" role="status" data-shared-note={key}>
            {line}
          </p>
        ))}

      {joins.length > 0 ? (
        <>
          <div className="set-group-label">{JOINED_GROUP}</div>
          <div className="set-card">
            {joins.map((join) => {
              const orchestrator = joinIsOrchestrator(join);
              const setup = props.setups?.[join.id];
              const openLabel = joinOpenLabel(join, setup);
              return (
                <React.Fragment key={join.id}>
                  <div className="set-row" data-shared-join={join.id}>
                    <div className="set-row-text">
                      <span className="set-row-label" title={join.folder}>
                        {joinedRow(join.name, join.from)}
                      </span>
                    </div>
                    <div className="set-shared-actions">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        disabled={busy}
                        data-shared-join-open={openLabel === BTN_SET_UP ? 'setup' : 'open'}
                        onClick={() => {
                          if (openLabel === BTN_SET_UP) props.onSetUp?.(join.id);
                          else props.onOpenJoin(join.id);
                        }}
                      >
                        {openLabel}
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        disabled={busy}
                        onClick={() => props.onLeave(join.id)}
                      >
                        {BTN_LEAVE}
                      </button>
                    </div>
                  </div>
                  {orchestrator ? (
                    <div className="set-row" data-shared-give-row={join.id}>
                      <div className="set-row-text">
                        <span className="set-row-label">{ROW_YOU_GIVE}</span>
                      </div>
                      <div className="set-shared-actions">
                        <GiveSegments join={join} busy={busy} onGive={(id, level) => props.onGive?.(id, level)} />
                      </div>
                    </div>
                  ) : null}
                  {props.notes?.[join.id] !== undefined && (props.notes[join.id] ?? '').length > 0 ? (
                    <div className="set-row" data-shared-join-note={join.id}>
                      <div className="set-row-text">
                        <span className="set-row-caption" role="status">
                          {props.notes[join.id]}
                        </span>
                      </div>
                    </div>
                  ) : null}
                </React.Fragment>
              );
            })}
          </div>
        </>
      ) : null}
    </section>
  );
}

/**
 * The section as Settings mounts it: main's sharing status and this Mac's
 * joins, read when the page opens and followed through main's pushes; every
 * change a press. Since Phase 378.2 nothing here sends a person to Phone: the
 * connection is turned on on this page.
 */
export function SharedProjectsSection(): React.JSX.Element {
  const api = gmuxBridge()?.sharing ?? null;
  const [status, setStatus] = useState<SharedOwnerStatus | null>(null);
  const [joins, setJoins] = useState<readonly SharedJoin[]>([]);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [raising, setRaising] = useState<string | null>(null);
  const [inviting, setInviting] = useState<{ folder: string; name: string } | null>(null);
  const [now, setNow] = useState(() => Date.now());
  // Phase 379.3 (D1, D9): whether this Mac's joins were read, and whether a
  // press of Share a Project… found nothing to offer.
  const [joinsRead, setJoinsRead] = useState(false);
  const [shareNone, setShareNone] = useState(false);

  // Read once when the page opens, then follow main's pushes. Main's own
  // memory and this Mac's own store: nothing here reaches another computer.
  useEffect(() => {
    if (api === null) return;
    let alive = true;
    void api.status().then(
      (s) => {
        if (alive) setStatus(s);
      },
      () => undefined
    );
    void api.joins().then(
      (j) => {
        if (!alive) return;
        setJoins(j);
        setJoinsRead(true);
      },
      () => undefined
    );
    const offStatus = api.onChanged((s) => {
      if (!alive) return;
      setStatus(s);
      setNow(Date.now());
    });
    const offJoins = api.onJoins((j) => {
      if (!alive) return;
      setJoins(j);
      setJoinsRead(true);
    });
    return () => {
      alive = false;
      offStatus();
      offJoins();
    };
  }, [api]);

  /** Run one press and adopt the status main answers with. */
  const press = useCallback((run: () => Promise<SharedOwnerStatus>): void => {
    setBusy(true);
    void run().then(
      (s) => {
        setStatus(s);
        setBusy(false);
      },
      () => setBusy(false)
    );
  }, []);

  // ---- Phase 379.3 (D6, D9) ----
  // One menu at a time, and none for a page that went away while the list was read.
  const sharePressing = useRef(false);
  const shareMounted = useRef(true);
  // A project is opened in the main window, so coming back to this window is
  // when a press that found none may find one: the button turns on again. It
  // reads nothing; the list is read at the next press.
  useEffect(() => {
    shareMounted.current = true;
    const back = (): void => setShareNone(false);
    window.addEventListener('focus', back);
    return () => {
      shareMounted.current = false;
      window.removeEventListener('focus', back);
    };
  }, []);

  // ---- Phase 379 (D19, D23, D28, D29) ----
  const [keys, setKeys] = useState<Readonly<Record<string, SharedKeysState>>>({});
  const [setups, setSetups] = useState<Readonly<Record<string, SharedSetup>>>({});
  const [notes, setNotes] = useState<Readonly<Record<string, string>>>({});
  const [choosing, setChoosing] = useState<{ folder: string; name: string; chosen: readonly string[] } | null>(null);
  const [giving, setGiving] = useState<string | null>(null);
  const [settingUp, setSettingUp] = useState<string | null>(null);
  const setupMod = setupDoor.use(settingUp !== null);

  /** One line a press answered with, under its group or its join, until the next one there. */
  const sayNote = useCallback((key: string, line: string): void => {
    setNotes((n) => ({ ...n, [key]: line }));
  }, []);

  // The folders shared as an orchestrator, and the Orchestrator joins: what
  // the reads below are keyed by, as one string each so a status that moves
  // nothing else asks nothing again.
  const orchestratorFolders = useMemo(
    () => sharedFolderGroups(status).filter(groupIsOrchestrator).map((g) => g.folder),
    [status]
  );
  const orchestratorFolderKey = orchestratorFolders.join('\n');
  const orchestratorJoins = useMemo(() => joins.filter(joinIsOrchestrator).map((j) => j.id), [joins]);
  const orchestratorJoinKey = orchestratorJoins.join('\n');

  // His Mac: the builder keys line of each Orchestrator folder on the page,
  // asked when the set of folders changes. Main composes it from his login
  // shell's exported NAMES; no value ever comes here.
  useEffect(() => {
    if (api === null || typeof api.keyNames !== 'function' || orchestratorFolders.length === 0) return;
    let alive = true;
    for (const folder of orchestratorFolders) {
      void api.keyNames(folder).then(
        (state) => {
          if (alive) setKeys((k) => ({ ...k, [folder]: state }));
        },
        () => undefined
      );
    }
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api, orchestratorFolderKey]);

  // The second Mac: each Orchestrator join's setup, from this Mac's own store,
  // and every push of it, kept under the row's id, so `Set up` turns to `Open`
  // when Start made the orchestrator.
  useEffect(() => {
    if (api === null || typeof api.setup !== 'function' || orchestratorJoins.length === 0) return;
    let alive = true;
    for (const id of orchestratorJoins) {
      void api.setup(id).then(
        (setup) => {
          if (alive && setup !== null) setSetups((s) => ({ ...s, [id]: setup }));
        },
        () => undefined
      );
    }
    const off =
      typeof api.onSetup === 'function'
        ? api.onSetup((setup) => {
            if (alive) setSetups((s) => withPushedSetup(s, setup));
          })
        : () => undefined;
    return () => {
      alive = false;
      off();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api, orchestratorJoinKey]);

  return (
    <>
      <SharedProjectsView
        status={status}
        joins={joins}
        now={now}
        busy={busy || api === null}
        copied={copied}
        keys={keys}
        setups={setups}
        notes={notes}
        onLevel={(device, level) => {
          if (api === null) return;
          if (level === 'read') press(() => api.setLevel({ device, level: 'read' }));
          else setRaising(device);
        }}
        onRemove={(device) => {
          if (api === null) return;
          // Remove cannot take a sent key back, so the Remove of a Mac that was
          // sent keys says it keeps them once it is gone (D28).
          const before = status?.macs.find((m) => m.device === device);
          setBusy(true);
          void api.removeMac(device).then(
            (s) => {
              setStatus(s);
              setBusy(false);
              if (before !== undefined && keepsKeys(before) && !s.macs.some((m) => m.device === device)) {
                sayNote(before.folder, keepsKeysNotice(before.label));
              }
            },
            () => setBusy(false)
          );
        }}
        onSendKeys={(device) => {
          if (api === null || typeof api.sendKeys !== 'function') return;
          const mac = status?.macs.find((m) => m.device === device);
          setBusy(true);
          void api.sendKeys(device).then(
            (result) => {
              setBusy(false);
              if (mac !== undefined && result.sentence.length > 0) sayNote(mac.folder, result.sentence);
              // What the press moved (the Mac's count, the folder's `sent to`)
              // is main's to say again.
              void api.status().then(setStatus, () => undefined);
              if (mac !== undefined && typeof api.keyNames === 'function') {
                void api.keyNames(mac.folder).then((state) => setKeys((k) => ({ ...k, [mac.folder]: state })), () => undefined);
              }
            },
            () => setBusy(false)
          );
        }}
        onChooseKeys={(folder, name) => {
          setChoosing({ folder, name, chosen: keys[folder]?.chosen ?? [] });
        }}
        onSetUp={(joinId) => setSettingUp(joinId)}
        onGive={(joinId, level) => {
          if (api === null) return;
          if (level === 'read-write') {
            setGiving(joinId);
            return;
          }
          if (typeof api.lowerGive !== 'function') return;
          setBusy(true);
          void api.lowerGive(joinId).then(
            (j) => {
              setJoins(j);
              setBusy(false);
            },
            () => setBusy(false)
          );
        }}
        onCopyLink={(invite) => {
          if (api === null) return;
          void api.copyInviteLink(invite).then(
            (ok) => {
              if (!ok) return;
              setCopied(invite);
              window.setTimeout(() => setCopied((c) => (c === invite ? null : c)), 1500);
            },
            () => undefined
          );
        }}
        onCancelInvite={(invite) => {
          if (api !== null) press(() => api.cancelInvite(invite));
        }}
        onInvite={(folder, name) => setInviting({ folder, name })}
        onOpenJoin={(id) => {
          if (api !== null) void api.openJoin(id).catch(() => undefined);
        }}
        onLeave={(id) => {
          if (api === null) return;
          setBusy(true);
          void api.leave(id).then(
            (j) => {
              setJoins(j);
              setBusy(false);
            },
            () => setBusy(false)
          );
        }}
        joinsRead={joinsRead}
        shareNone={shareNone}
        onShareProject={(at) => {
          // Phase 379.3 (D6, D8 to D10): the project list is read HERE, at the
          // press, and nowhere else; the one picked opens the share sheet over
          // this page as Invite a Mac does.
          if (sharePressing.current) return;
          sharePressing.current = true;
          void pressShareProject(gmuxBridge(), at, () => shareMounted.current).then(
            (outcome) => {
              sharePressing.current = false;
              if (!shareMounted.current) return;
              if (outcome.kind === 'none') setShareNone(true);
              else if (outcome.kind === 'picked') setInviting({ folder: outcome.project.path, name: outcome.project.name });
            },
            () => {
              sharePressing.current = false;
            }
          );
        }}
      />
      {raising !== null ? (
        <RaiseConfirm device={raising} onClose={() => setRaising(null)} onDone={setStatus} />
      ) : null}
      {inviting !== null ? (
        <ShareSheet
          folder={inviting.folder}
          name={inviting.name}
          onClose={() => {
            setInviting(null);
            if (api !== null) void api.status().then(setStatus, () => undefined);
          }}
        />
      ) : null}
      {choosing !== null ? (
        <EnvPickerSheet
          target={{ kind: 'builder', folder: choosing.folder, name: choosing.name }}
          initialTicked={choosing.chosen}
          onCancel={() => setChoosing(null)}
          onCommit={(names) => {
            const folder = choosing.folder;
            setChoosing(null);
            if (api === null || typeof api.setKeyNames !== 'function') return;
            setBusy(true);
            void api.setKeyNames({ folder, names }).then(
              (state) => {
                setKeys((k) => ({ ...k, [folder]: state }));
                setBusy(false);
              },
              () => setBusy(false)
            );
          }}
        />
      ) : null}
      {giving !== null ? (
        <GiveConfirm joinId={giving} onClose={() => setGiving(null)} onDone={setJoins} />
      ) : null}
      {settingUp !== null && setupMod !== null ? (
        <setupMod.SetupSheet key={settingUp} joinId={settingUp} onClose={() => setSettingUp(null)} />
      ) : null}
    </>
  );
}

/**
 * The confirmation You give's raise needs, on the second Mac (D29): main's line
 * as it would then read, the fact the second person's press records, with
 * Cancel and Allow. Drawn by the raise's own view; Cancel takes the focus.
 */
export function GiveConfirm({
  joinId,
  onClose,
  onDone
}: {
  joinId: string;
  onClose(): void;
  /** This Mac's joins after the press, whichever way main answered. */
  onDone(joins: SharedJoin[]): void;
}): React.JSX.Element | null {
  const [proposal, setProposal] = useState<{ line: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const cancelRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const api = gmuxBridge()?.sharing ?? null;
    if (api === null || typeof api.proposeGive !== 'function') {
      onClose();
      return;
    }
    let alive = true;
    void api.proposeGive(joinId).then(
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
  }, [joinId]);

  useEffect(() => {
    if (proposal !== null) requestAnimationFrame(() => cancelRef.current?.focus());
  }, [proposal]);

  if (proposal === null) return null;
  return (
    <RaiseConfirmView
      lines={[proposal.line]}
      busy={busy}
      cancelRef={cancelRef}
      onClose={onClose}
      onAllow={() => {
        const api = gmuxBridge()?.sharing ?? null;
        if (api === null || busy) return;
        setBusy(true);
        void api.confirmGive({ joinId, lineRead: proposal.line }).then(
          (joins) => {
            onDone(joins);
            onClose();
          },
          () => onClose()
        );
      }}
    />
  );
}
