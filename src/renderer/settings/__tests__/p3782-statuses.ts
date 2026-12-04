/**
 * Phase 378.2's door statuses, shared by its two test files (build/p3782/
 * SPEC.md §6 rows U1 and C5). `p3782-unchanged.test.tsx` draws each through
 * `PhoneView` and holds the markup to what the untouched tree drew;
 * `../../sharing/__tests__/p3782-connection.test.tsx` draws the same statuses
 * through the connection and holds its two steps to the Phone page's steps 1
 * and 2. One module, so the two files read the very same statuses and cannot
 * drift (the integrator's extraction: both files had carried a copy).
 *
 * A helper, not a test: the gates that read production files skip `__tests__`.
 * The clock is built from local date parts, every other number is fixed, and
 * every path and name is invented.
 */

import {
  pocketConfirmFace,
  pocketFunnelSentence,
  type PocketFunnelRefusal,
  type PocketFunnelView,
  type PocketRouteId,
  type PocketStatus
} from '@shared/ipc';
import type { PhoneViewProps } from '../PhoneSection';

export const NAME = 'mac.tail00000.ts.net';
/** 3 December 2026, 18:00 local: a Thursday, built from local parts. */
export const NOW = new Date(2026, 11, 3, 18, 0).getTime();
export const PROGRAM = '/Applications/Tailscale.app/Contents/MacOS/Tailscale';
export const LINES = [
  `Answers on the internet at https://${NAME}:8443, through Tailscale Funnel on example.github`,
  `Publishes it with ${PROGRAM}`,
  'Starts answering when Tortie starts',
  'Allows no phone yet'
];
export const ELEVEN: readonly PocketRouteId[] = ['pair', 'blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys'];
export const ALL: readonly PocketRouteId[] = [...ELEVEN, 'start', 'remove', 'paste', 'rename'];
export const PHONE_ROW = { id: 'ph-1', label: 'iPhone of someone', fingerprint: 'ABCD EFGH IJKL MNOP QRST UVWX', addedAt: NOW - 86_400_000, alerts: 'none' as const };

/**
 * A status as main composes one, defaulting to a first setup's door that is on
 * and refused with nothing read: Tailscale installed, no refusal word, nothing
 * listed, nothing to agree to. The face is main's own composer over the same
 * fields, unless a case hands its own.
 */
export function st(over: Partial<PocketStatus> = {}, funnel: Partial<PocketFunnelView> = {}): PocketStatus {
  const answered: Omit<PocketStatus, 'confirmFace'> = {
    state: 'refused',
    publicName: NAME,
    publicPort: 8443,
    bindAtLaunch: true,
    certificateFingerprint: null,
    refusal: null,
    phones: [],
    droppedPhones: 0,
    funnel: { state: 'idle', asksApproval: false, approvalOpens: false, approvalText: null, refused: null, ...funnel },
    confirmState: 'never',
    confirmLines: LINES,
    confirmHash: 'a'.repeat(64),
    confirmable: false,
    nameCheck: 'none',
    pairable: false,
    tailscale: 'installed',
    account: null,
    tailnet: null,
    rechecks: false,
    setupActions: [],
    nameProgress: null,
    routes: ALL,
    routesAllowed: ELEVEN,
    routesWaiting: [],
    routesOffered: ELEVEN,
    pushAlerts: false,
    pushKeyId: null,
    pushSentence: null,
    ...over
  };
  const face = pocketConfirmFace(
    { funnelProgram: PROGRAM, publicName: answered.publicName ?? '', publicPort: answered.publicPort, phones: answered.phones, pushAlerts: answered.pushAlerts },
    answered.routesOffered,
    answered.routesWaiting,
    answered.confirmState
  );
  return { ...answered, confirmFace: over.confirmFace ?? face };
}

/** A refusal main sent, with its own sentence. */
export function refused(word: PocketFunnelRefusal, over: Partial<PocketStatus> = {}, funnel: Partial<PocketFunnelView> = {}): PocketStatus {
  return st({ refusal: pocketFunnelSentence(word, 8443), ...over }, { refused: word, ...funnel });
}

/** Tailscale answered: ready, with an account and a tailnet. */
export const READY = { tailscale: 'ready' as const, account: 'someone@example.com', tailnet: 'example.github' };
/** A door a person agreed to. */
export const AGREED = { confirmState: 'confirmed' as const, confirmable: true };
/** His set-up Mac: ready, agreed, published, a phone paired. */
export const SET_UP = { ...READY, ...AGREED, state: 'listening' as const, phones: [PHONE_ROW] };

/**
 * Every face a status draws, by name. U1 draws each on the Phone page; C5 draws
 * each in the connection and holds its names to U1's fixture.
 */
export const U1_STATUSES: Readonly<Record<string, PocketStatus | null>> = {
  unread: null,
  off: st({ state: 'off' }),
  'off-paired': st({ ...READY, ...AGREED, state: 'off', phones: [PHONE_ROW] }),
  missing: refused('no-tailscale', { tailscale: 'missing', setupActions: ['get-tailscale'] }),
  reading: st({ state: 'opening' }, { state: 'reading' }),
  'stopped-rechecks': refused('not-running', { tailscale: 'stopped', rechecks: true, setupActions: ['open-tailscale'] }),
  'stopped-no-recheck': refused('not-running', { tailscale: 'stopped' }),
  'signed-out': refused('signed-out', { tailscale: 'signed-out', rechecks: true, setupActions: ['open-tailscale'] }),
  'confirm-whole': st({ ...READY, confirmable: true }, { asksApproval: true }),
  changed: st({ ...READY, confirmable: true, confirmState: 'changed', pushAlerts: true }),
  'routes-waiting': st({ ...SET_UP, routesWaiting: ['rename'], routesOffered: [...ELEVEN, 'rename'] }),
  starting: st({ ...READY, ...AGREED, state: 'opening' }, { state: 'starting' }),
  'approval-opens': st({ ...READY, ...AGREED, state: 'opening' }, { state: 'approval', approvalOpens: true }),
  'approval-elsewhere': st({ ...READY, ...AGREED, state: 'opening' }, { state: 'approval', approvalText: 'https://login.tailscale.com/f/funnel?node=nAAAA' }),
  restarting: st({ ...READY, ...AGREED, state: 'opening' }, { state: 'restarting' }),
  'not-approved': refused('not-approved', { ...READY, ...AGREED, setupActions: ['copy-admin-link'] }),
  'shields-up': refused('shields-up', { ...READY, ...AGREED, setupActions: ['open-tailscale'] }),
  'ports-taken': refused('ports-taken'),
  'start-refused': refused('failed', { ...READY, ...AGREED }),
  'published-naming': st({
    ...READY,
    ...AGREED,
    state: 'listening',
    nameCheck: 'checking',
    nameProgress: { answers: ['record', 'negative', 'unreadable', 'record'], asking: false, elapsedMs: 125_000, nextInMs: 40_000 }
  }),
  'ready-unreadable': st({ ...READY, ...AGREED, state: 'listening', pairable: true, nameCheck: 'unreadable' }),
  'ready-first': st({ ...READY, ...AGREED, state: 'listening', pairable: true, nameCheck: 'confirmed' }),
  'set-up': st({ ...SET_UP, pairable: true, nameCheck: 'confirmed', pushKeyId: 'ABCDE12345', pushAlerts: true })
};

const noop = (): void => undefined;

/**
 * `PhoneView`'s props for a drawing: a supported page with nothing read, the
 * fixed clock, every handler a no-op (handlers are not markup), then `over`.
 * Each file draws `<PhoneView {...phoneViewProps(over)} />` through the module
 * it imported once its globals were stubbed.
 */
export function phoneViewProps(over: Partial<PhoneViewProps> = {}): PhoneViewProps {
  return {
    supported: true,
    status: null,
    offer: null,
    view: null,
    now: NOW,
    nameAgeMs: 0,
    nameWatched: false,
    notice: null,
    error: null,
    busy: false,
    wished: false,
    onSetDoor: noop,
    onConfirmDoor: noop,
    onRetryDoor: noop,
    onOpenApproval: noop,
    onSetupAction: noop,
    onPair: noop,
    onCancelPairing: noop,
    onAllowPhone: noop,
    onRemovePhone: noop,
    onSetPushAlerts: noop,
    onChooseKey: noop,
    onForgetKey: noop,
    ...over
  };
}
