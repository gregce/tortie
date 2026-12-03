/**
 * Shared Projects' half of the bridge (Phase 378, build/p378/SPEC.md §6.1).
 *
 * One method per `sharing:*` channel, named for what follows `sharing:`, and
 * one subscription per event. Installed in the same commit that calls
 * `registerSharingIpc` from `installMainCapabilities`, so no member here
 * invokes a channel that has no handler.
 *
 * NOTHING HERE CARRIES A SECRET THE RENDERER DID NOT ALREADY SEE. On the Mac
 * that owns the sessions, `confirmShare` answers the link once, the moment he
 * pressed Make link, and `copyInviteLink` answers only whether main wrote the
 * clipboard (D7, D46). On the Mac that joins, an arrival answers the fields the
 * sheet draws and an opaque handle; the link's keys and secret stay in main
 * (D20), and `join` is the one call that sends anything to the Mac a link names
 * (D21).
 */

import type { GmuxSharingExtras } from '../shared/ipc';
import {
  EVT_SHARING_ARRIVAL,
  EVT_SHARING_CHANGED,
  EVT_SHARING_JOINED,
  EVT_SHARING_JOINS,
  EVT_SHARING_WROTE
} from '../shared/ipc';
import { invoke, on } from './bridge';

export const sharing: GmuxSharingExtras['sharing'] = {
  // On the Mac that owns the sessions: main's door host answers each of these.
  status: () => invoke('sharing:status'),
  proposeShare: (folder) => invoke('sharing:proposeShare', folder),
  confirmShare: (input) => invoke('sharing:confirmShare', input),
  cancelInvite: (invite) => invoke('sharing:cancelInvite', invite),
  copyInviteLink: (invite) => invoke('sharing:copyInviteLink', invite),
  setLevel: (input) => invoke('sharing:setLevel', input),
  proposeRaise: (device) => invoke('sharing:proposeRaise', device),
  confirmRaise: (input) => invoke('sharing:confirmRaise', input),
  removeMac: (device) => invoke('sharing:removeMac', device),
  // On the Mac that joins: the link, the join, and the shared sessions.
  takeArrival: () => invoke('sharing:takeArrival'),
  readLink: (text) => invoke('sharing:readLink', text),
  join: (handle) => invoke('sharing:join', handle),
  stopJoin: (handle) => invoke('sharing:stopJoin', handle),
  joins: () => invoke('sharing:joins'),
  openJoin: (id) => invoke('sharing:openJoin', id),
  leave: (id) => invoke('sharing:leave', id),
  session: (sessionId) => invoke('sharing:session', sessionId),
  screen: (input) => invoke('sharing:screen', input),
  scrollback: (input) => invoke('sharing:scrollback', input),
  keys: (input) => invoke('sharing:keys', input),
  paste: (input) => invoke('sharing:paste', input),
  say: (input) => invoke('sharing:say', input),
  choose: (input) => invoke('sharing:choose', input),
  onChanged: (cb) => on(EVT_SHARING_CHANGED, cb),
  onArrival: (cb) => on(EVT_SHARING_ARRIVAL, cb),
  onJoined: (cb) => on(EVT_SHARING_JOINED, cb),
  onWrote: (cb) => on(EVT_SHARING_WROTE, cb),
  onJoins: (cb) => on(EVT_SHARING_JOINS, cb)
};
