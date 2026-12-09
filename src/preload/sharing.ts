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
 *
 * PHASE 379 (build/p379/SPEC.md §7.1) adds thirteen methods and three
 * subscriptions, installed in the same commit that registers their handlers,
 * and the rule above holds for them: the window chooses builder key NAMES and
 * presses Send keys, and never sends or receives a key's value; a press that
 * records (Start, either Accept, You give's Allow) sends back what the sheet
 * READ, and main compares it with what it would record now (refusal 8).
 *
 * PHASE 383 (build/p383/SPEC.md D9) adds two methods: `copies`, the copies of
 * the code an Orchestrator join may use, and `chooseCopy`, the person's press
 * on one. The window names a copy by main's opaque id, a new copy or the
 * folder panel, and never sends a path.
 */

import type { GmuxSharingExtras } from '../shared/ipc';
import {
  EVT_SHARING_ARRIVAL,
  EVT_SHARING_CHANGED,
  EVT_SHARING_JOINED,
  EVT_SHARING_JOINS,
  EVT_SHARING_REVIEW,
  EVT_SHARING_SETUP,
  EVT_SHARING_STARTED,
  EVT_SHARING_TAKEN_BACK,
  EVT_SHARING_TEAM,
  EVT_SHARING_WROTE
} from '../shared/ipc';
import { invoke, on } from './bridge';

export const sharing: GmuxSharingExtras['sharing'] = {
  // On the Mac that owns the sessions: main's door host answers each of these.
  status: () => invoke('sharing:status'),
  proposeShare: (folder, flavor, files) => invoke('sharing:proposeShare', folder, flavor, files),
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
  onJoins: (cb) => on(EVT_SHARING_JOINS, cb),
  // Phase 379, Orchestrator. On his Mac: the team, the builder key names, Send keys, the marks.
  team: (folder) => invoke('sharing:team', folder),
  keyNames: (folder) => invoke('sharing:keyNames', folder),
  setKeyNames: (input) => invoke('sharing:setKeyNames', input),
  sendKeys: (device) => invoke('sharing:sendKeys', device),
  writeMarks: () => invoke('sharing:writeMarks'),
  // On the second Mac: the setup, Start, Review and its two Accepts, You give.
  setup: (joinId) => invoke('sharing:setup', joinId),
  start: (input) => invoke('sharing:start', input),
  review: (joinId) => invoke('sharing:review', joinId),
  acceptRules: (input) => invoke('sharing:acceptRules', input),
  acceptKeys: (input) => invoke('sharing:acceptKeys', input),
  proposeGive: (joinId) => invoke('sharing:proposeGive', joinId),
  confirmGive: (input) => invoke('sharing:confirmGive', input),
  lowerGive: (joinId) => invoke('sharing:lowerGive', joinId),
  onTeam: (cb) => on(EVT_SHARING_TEAM, cb),
  onSetup: (cb) => on(EVT_SHARING_SETUP, cb),
  onReview: (cb) => on(EVT_SHARING_REVIEW, cb),
  // Phase 379's fix round (lens C): Start made a session, and a link was taken back.
  onStarted: (cb) => on(EVT_SHARING_STARTED, cb),
  onTakenBack: (cb) => on(EVT_SHARING_TAKEN_BACK, cb),
  // Phase 383: the copy of the code an Orchestrator join uses, before Join and until Start.
  copies: (input) => invoke('sharing:copies', input),
  chooseCopy: (input) => invoke('sharing:chooseCopy', input)
};
