/**
 * Settings → Shared Projects (Phase 378, build/p378/SPEC.md D11, D16, D45,
 * D46; his brief's page, less what is the Orchestrator's).
 *
 * Top to bottom, and nothing else:
 *
 *   1. The title and, with Claude Code's mark, `Claude Code sessions only`.
 *   2. When the phone door is not on: `Turn on the door in Phone first.` and
 *      `Open Phone`, because Share needs a door he already confirmed (Q6).
 *   3. ON HIS MAC, a group per shared folder, named for the project: a row per
 *      Mac that joined it (its label, `Joined today at 16:02` from the join
 *      time main keeps on disk, a two-word segmented `Read` / `Read and
 *      write`, and `Remove`), a row per open invite (`Link open until Thu
 *      16:02`, `Copy link`, `Cancel invite`), and `Invite a Mac`.
 *   4. ON THE SECOND MAC, `Joined`: `<name> on <From>` with `Open` and `Leave`.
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
 *
 * WHY THERE ARE TWO EXPORTS, on PhoneSection's precedent. `SharedProjectsView`
 * draws and takes everything it draws as a prop, so the tests render it on a
 * server with no bridge. `SharedProjectsSection` reads the bridge.
 */

import React, { useCallback, useEffect, useState } from 'react';
import type { SharedJoin, SharedJoinedMac, SharedOpenInvite, SharedOwnerStatus } from '@shared/ipc';
import type { SharedLevel } from '@shared/shared-projects';
import { gmuxBridge } from '../bridge';
import { AgentIcon, Codicon } from '../icons';
import { RaiseConfirm, ShareSheet } from '../sharing/ShareSheet';
import {
  BTN_CANCEL_INVITE,
  BTN_COPY_LINK,
  BTN_INVITE_MAC,
  BTN_LEAVE,
  BTN_OPEN,
  BTN_OPEN_PHONE,
  BTN_REMOVE,
  CLAUDE_ONLY,
  JOINED_GROUP,
  LEVEL_LABEL,
  NEEDS_DOOR,
  SHARED_PROJECTS_TITLE,
  joinedAtLine,
  joinedRow,
  linkOpenUntil
} from '../sharing/sharing-copy';
import '../sharing/sharing.css';

/** One shared folder: its name, the Macs that joined it and its open invites. */
export interface SharedFolderGroup {
  folder: string;
  name: string;
  macs: SharedJoinedMac[];
  invites: SharedOpenInvite[];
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
  onOpenPhone(): void;
  onOpenJoin(id: string): void;
  onLeave(id: string): void;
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
  return (
    <section data-settings-section="shared-projects">
      <h1 className="set-title">{SHARED_PROJECTS_TITLE}</h1>
      <p className="sharing-glyph-line set-shared-glyph">
        <AgentIcon agent="claude" size={14} className="sharing-glyph" />
        <span>{CLAUDE_ONLY}</span>
      </p>

      {doorOff ? (
        <div className="set-card">
          <div className="set-row">
            <div className="set-row-text">
              <span className="set-row-label">{NEEDS_DOOR}</span>
            </div>
            <button type="button" className="btn btn-secondary" onClick={props.onOpenPhone}>
              {BTN_OPEN_PHONE}
            </button>
          </div>
        </div>
      ) : null}

      {groups.map((group) => (
        <div key={group.folder} data-shared-folder={group.folder}>
          <div className="set-group-label" title={group.folder}>
            {group.name}
          </div>
          <div className="set-card">
            {group.macs.map((mac) => (
              <div key={mac.device} className="set-row tall" data-shared-device={mac.device}>
                <div className="set-row-text">
                  <span className="set-row-label">{mac.label}</span>
                  <span className="set-row-caption">{joinedAtLine(mac.joinedAt, now)}</span>
                </div>
                <div className="set-shared-actions">
                  <LevelSegments mac={mac} busy={busy} onLevel={props.onLevel} />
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
                  <span className="set-row-label">{linkOpenUntil(invite.end)}</span>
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
        </div>
      ))}

      {joins.length > 0 ? (
        <>
          <div className="set-group-label">{JOINED_GROUP}</div>
          <div className="set-card">
            {joins.map((join) => (
              <div key={join.id} className="set-row" data-shared-join={join.id}>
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
                    onClick={() => props.onOpenJoin(join.id)}
                  >
                    {BTN_OPEN}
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
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}

/**
 * The section as Settings mounts it: main's sharing status and this Mac's
 * joins, read when the page opens and followed through main's pushes; every
 * change a press. `onOpenPhone` moves the rail to Phone.
 */
export function SharedProjectsSection({ onOpenPhone }: { onOpenPhone: () => void }): React.JSX.Element {
  const api = gmuxBridge()?.sharing ?? null;
  const [status, setStatus] = useState<SharedOwnerStatus | null>(null);
  const [joins, setJoins] = useState<readonly SharedJoin[]>([]);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [raising, setRaising] = useState<string | null>(null);
  const [inviting, setInviting] = useState<{ folder: string; name: string } | null>(null);
  const [now, setNow] = useState(() => Date.now());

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
        if (alive) setJoins(j);
      },
      () => undefined
    );
    const offStatus = api.onChanged((s) => {
      if (!alive) return;
      setStatus(s);
      setNow(Date.now());
    });
    const offJoins = api.onJoins((j) => {
      if (alive) setJoins(j);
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

  return (
    <>
      <SharedProjectsView
        status={status}
        joins={joins}
        now={now}
        busy={busy || api === null}
        copied={copied}
        onLevel={(device, level) => {
          if (api === null) return;
          if (level === 'read') press(() => api.setLevel({ device, level: 'read' }));
          else setRaising(device);
        }}
        onRemove={(device) => {
          if (api !== null) press(() => api.removeMac(device));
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
        onOpenPhone={onOpenPhone}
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
          onOpenPhone={() => {
            setInviting(null);
            onOpenPhone();
          }}
        />
      ) : null}
    </>
  );
}
