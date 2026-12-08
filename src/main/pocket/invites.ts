/**
 * THE OWNER'S INVITE (Phase 378, build/p378/SPEC.md D1 to D17; research 148
 * §3): a link that lets ONE Mac join, at Read, for the sessions the invite
 * names (see "Every agent" below) of one folder, agreed to by his press
 * on Make link before that Mac is seen.
 *
 * ## His press is the confirmation, given ahead of time (D3 to D5)
 *
 * {@link PocketInvites.draft} mints a 16-byte secret and the end minute into a
 * DRAFT held in memory, and answers the invite's hashed facts; the sheet draws
 * ONE line from them (`./pairing.ts`'s `shareLineOf`). {@link
 * PocketInvites.confirm}, the press, records the door over that line with the
 * invite as a SLOT in the hash (`confirmPocketDoor`, the one writer over lines
 * a person read), then makes ONE store write that adds the invite, its secret
 * and the record the press replaced. Record first, store second, `allow()`'s
 * order; a store write that fails puts the prior record back, so it closes
 * rather than widens. Nothing is minted while the door is not confirmed and
 * published, at {@link POCKET_INVITES_MAX} open invites, or when the door's
 * pins would pass `DOOR_PINS_MAX` (D6).
 *
 * ## The first Mac to present it joins, with no press (D9 to D11)
 *
 * {@link PocketInvites.present} is asked only after the phone window refused
 * (the host's `present`, D10). It tries each live invite in id order, at most
 * {@link POCKET_INVITES_MAX} proof checks, under the SHARE infos alone
 * (`./door-crypto.ts`), then each live re-serve. The first presentation whose
 * proof holds over an invite is joined SYNCHRONOUSLY, nothing awaited from
 * `/pair` to the store write, so main's one thread orders two presenters in
 * one second and the second is refused (case J1): FIRST PRESENTER WINS, never
 * the phone window's "last wins". The join's order is `allow()`'s: the
 * certificate, the record (`fulfilPocketDoor`, the join's one writer with no
 * press, which records only `isPocketFulfilment`'s one shape over the record on
 * file), then ONE store write that adds the device, removes the invite and its
 * secret, and adds the join's observations: its time, its challenge (never the
 * secret), its certificate, and the end of its re-serve. A presentation that
 * carries an alert address is refused whole: a joined Mac is never a push
 * destination. The same Mac, by its own key, gets the same certificate again
 * for {@link POCKET_RESERVE_MS} (a lost answer), across a relaunch, and
 * nothing else does.
 *
 * ## Cancel and expiry put the door back (D8, D13)
 *
 * An invite lives while `end − 24 h − 2 min <= now < end`, the end a whole
 * minute, the minute its line names (case E1). {@link PocketInvites.sweep}
 * removes every dead one in ONE store write and then walks the record back one
 * invite at a time, the latest shared first: where the record an invite's press
 * replaced names the door as it then stands, that record is written back AS IT
 * WAS (`restorePocketRecord`), so a Share then a Cancel leaves the record file
 * byte for byte what it was (row A9); otherwise the walk narrows
 * (`narrowPocketDoor`, a subtraction). A Cancel takes the same path. The host
 * sweeps at the top of its fields, at `/pair`, at its status, on wake and on its
 * timer; a recursive ask while a sweep runs is answered at once with nothing
 * swept, so the host's fields may sweep.
 *
 * ## The secret (D7)
 *
 * 16 random bytes, in memory as a DRAFT until the press, then sealed in the
 * store until the join, a Cancel or the end. It is read here only to derive the
 * challenge and open the seal ({@link PocketInvites.present}), to compose the
 * link ({@link joinLinkOf}), to write the store, and to zero a draft. It is in
 * no log, no record, no line and no hash; its Buffers are zeroed after use. The
 * link reaches the renderer only in the press's own answer, and Copy link later
 * is the host's own write to the clipboard ({@link PocketInvites.copyLink}).
 *
 * ## An Orchestrator invite (Phase 379, build/p379/SPEC.md D13)
 *
 * His press on Share with Mode set to Orchestrator is the consent for ONE more
 * thing: the joined Mac also keeps a copy of the folder's shared folder and may
 * take in it. {@link PocketInvites.draft} takes the flavor; an Orchestrator
 * invite's stored `routes` are the Read list and the four peer routes
 * (`./device-scope.ts`'s `scopeRoutesFor('read', 'orchestrator')`), so the
 * flavor IS a hashed fact, carried by the routes and by no new key: the
 * invite's tuple and its record read as before, and 0.119.0 reads the invite
 * whole. Its share line says so (`./pairing.ts`'s `shareLineOf`), and so does
 * the joined device's line; {@link joinLinkOf} adds the link's one optional key,
 * `m=o`, after `n`. The join (`fulfil()`) is unchanged: it compares the routes
 * whole, so the device it writes carries exactly the invite's. A Sessions
 * invite, its line, its link and its device read and hash byte for byte as
 * before. Making the hub and the folder is the host's, after the record and the
 * store write; nothing here makes either.
 *
 * ## Every agent (Phase 380, build/p380/SPEC.md D1 to D7)
 *
 * An invite's `agent` is one of `./device-scope.ts`'s two literals. Since
 * Phase 380 EVERY Sessions draft is an every-agent invite, and only his press
 * on Make link makes one; an Orchestrator draft is Claude Code's always, and
 * the readers refuse `'*'` beside a peer route. An invite stored before this
 * phase keeps `'claude'` byte for byte, joins as Claude Code alone, and its
 * hash does not move. The join copies the invite's agent into the device's
 * scope, and nothing else writes one.
 *
 * ## Shells too (Phase 380.1, build/p3801/SPEC.md D1 to D4)
 *
 * The literals are three since Phase 380.1. From this phase on EVERY Sessions
 * draft is a `'*+shell'` invite (`POCKET_EVERY_AGENT_AND_SHELL`, every agent
 * AND the folder's shell sessions on this Mac), and only his press on Make link
 * makes one, over a line that says `agent and shell sessions`. No path here
 * writes `'*'` any more; an open `'*'` link made at 0.122.0 still joins as
 * `'*'` (agents alone) and an open `'claude'` one as `'claude'`, because the
 * join copies the stored invite's agent: nothing widens a share made before
 * this phase. An Orchestrator draft stays Claude Code's.
 *
 * ## What this module does not do
 *
 * It spawns nothing, opens no socket and starts no process: a join starts
 * nothing (refusal 8). It reads no credential and logs no value. It awaits
 * nothing. It never sets a level above Read: a raise is the host's, over a
 * person's press, and a lowering a subtraction.
 */

import { randomBytes } from 'node:crypto';

import type { PocketRouteId } from '@shared/ipc/pocket';
import { sessionNameRefusal, trimmedSessionName } from '@shared/session-names';
import type { SharedFlavor } from '@shared/shared-projects';
import type { ConfirmRecord } from '../config/confirm-record';
import { gmuxError } from '../errors';
import { getLog } from '../log';
import {
  POCKET_DEVICE_AGENT,
  POCKET_EVERY_AGENT_AND_SHELL,
  holdsOrchestratorRoutes,
  isPocketScopeProject,
  scopeRoutesFor,
  type PocketDeviceAgent
} from './device-scope';
import {
  SHARE_PAIRING_INFOS,
  inviteIdOf,
  isPublicKeyOfType,
  openPresentationWith,
  pairingChallengeOf,
  presentationProofHolds,
  type PocketSealedPresentation
} from './door-crypto';
import { DOOR_PINS_MAX } from './door/wire';
import {
  POCKET_CONFIRM_ACKNOWLEDGEMENT,
  POCKET_INVITE_NAME_MAX,
  POCKET_QR_VERSION,
  confirmPocketDoor,
  describePocketDoor,
  fieldsWithInvite,
  fulfilPocketDoor,
  inviteFieldsOf,
  isClientKeySpki,
  isInviteName,
  isPublicPort,
  joinedDeviceOf,
  narrowPocketDoor,
  pocketConfirmStatus,
  pocketExecutionHash,
  pocketRecordOnFile,
  restorePocketRecord,
  type PocketExecutionFields,
  type PocketIdentity,
  type PocketPairAnswer,
  type PocketPhoneFields,
  type PocketPresentation,
  type PocketStore
} from './pairing';

const pocketLog = getLog('pocket');

// ---------------------------------------------------------------------------
// The shapes (build/p378/SPEC.md §6.2)
// ---------------------------------------------------------------------------

/**
 * An open invite (D1): its id, derived from its secret; the secret, 16 bytes,
 * base64url; the folder as `Session.projectPath` records it; the project's name
 * at the press; Read; a sorted copy of the Read routes; the agent (Claude
 * Code's, since Phase 380 every agent's, D1, or since Phase 380.1 every agent's
 * and the folder's shells, 380.1 D1); and the end, a whole epoch
 * minute. Since Phase 379 (D13) an Orchestrator invite's routes are the Read
 * routes and the four peer routes, sorted ({@link isOrchestratorInvite}); no
 * other key moved.
 */
export interface PocketInvite {
  readonly id: string;
  readonly secret: string;
  readonly project: string;
  readonly name: string;
  readonly level: 'read';
  readonly routes: readonly PocketRouteId[];
  readonly agent: PocketDeviceAgent;
  readonly end: number;
}

/** What the door's hash covers of an invite (D4): every fact but its secret. */
export type PocketInviteFields = Omit<PocketInvite, 'secret'>;

/** An invite as the store keeps it (D7, D8): with the record its press replaced, written back by a Cancel. */
export interface PocketStoredInvite extends PocketInvite {
  readonly beforeShare: ConfirmRecord;
}

/**
 * What a join observed (D11), one row per joined Mac: the device's id, when it
 * joined, the challenge it proved over (never the secret), the certificate it
 * was handed, and until when that certificate is served again to its own key.
 */
export interface PocketJoinRow {
  readonly device: string;
  readonly at: number;
  readonly challenge: string;
  readonly cert: string;
  readonly until: number;
}

/** How long an invite lasts (D13; his "say 24 hrs or until canceled"). */
export const POCKET_INVITE_MS = 24 * 60 * 60_000;
/** How far before its start an invite still reads alive, for a clock that stepped (D13). */
export const POCKET_INVITE_SKEW_MS = 2 * 60_000;
/** How long a joined Mac's certificate is served again to its own key (D11). */
export const POCKET_RESERVE_MS = 10 * 60_000;
/** The most invites open at once (D6). */
export const POCKET_INVITES_MAX = 8;
/** How long a draft lives unused before it is zeroed (D5). */
export const POCKET_DRAFT_MS = 10 * 60_000;

/** The label a joining Mac is drawn with when its own fails the session-name rule (D14). */
export const POCKET_JOIN_LABEL_FALLBACK = 'A Mac';
/** The longest label a joining Mac keeps, in UTF-16 units, as a phone's (D14). */
export const POCKET_JOIN_LABEL_MAX = 64;

// ---------------------------------------------------------------------------
// The sentences a refusal says. Short, and each says nothing was made.
// ---------------------------------------------------------------------------

/**
 * D6, D45: the door is not on, not confirmed, or not answering. Since Phase
 * 378.2 (build/p3782/SPEC.md D9) it names no page: the share surfaces turn the
 * connection on where they are, so the sentence says what to do and nothing of
 * where. Equal to the sharing registrar's own (`conformance:pocket` RA3).
 */
export const SHARE_NEEDS_DOOR = 'Turn on the connection first.';
/** D6: {@link POCKET_INVITES_MAX} invites open. */
export const SHARE_TOO_MANY_OPEN = 'Eight invites are open. Cancel one first.';
/** D6: the pins the door process holds would pass DOOR_PINS_MAX. */
export const SHARE_DOOR_FULL = 'The door holds no more devices. Remove one first.';
/** A folder or a name an invite cannot carry. */
export const SHARE_CANNOT = 'Tortie cannot share this folder.';
/** D5: the draft is gone, stale, or the door moved under the press. */
export const SHARE_MOVED = 'What this would share changed. Share it again.';
/** D5: the record could not be written. */
export const SHARE_NOT_RECORDED = 'Tortie could not record what you agreed to, so it shared nothing.';
/** D5: the store could not be written; the prior record is back. */
export const SHARE_NOT_SAVED = 'Tortie could not save this, so it shared nothing.';
/** D8: a Cancel whose store write failed: nothing moved, and the invite is still open. */
export const SHARE_NOT_CANCELLED = 'Tortie could not save that, so the invite is still open. Try again.';

// ---------------------------------------------------------------------------
// Pure helpers
// ---------------------------------------------------------------------------

/** The refusal `/pair` answers: one word, byte for byte the answer to a forged, cancelled or expired link. */
const REFUSED: PocketPairAnswer = Object.freeze({ state: 'refused' });

/** Is an invite alive at `now` (D13): from its end less 24 hours and 2 minutes, up to but not at its end. */
function inviteAlive(invite: PocketInviteFields, now: number): boolean {
  return invite.end - POCKET_INVITE_MS - POCKET_INVITE_SKEW_MS <= now && now < invite.end;
}

/** The end a re-serve keeps (D11): its stored end, never past ten minutes after the join. */
function reserveEnd(join: PocketJoinRow): number {
  return Math.min(join.until, join.at + POCKET_RESERVE_MS);
}

/** Is a join's re-serve alive at `now`: on or after the join and before its end. */
function reserveAlive(join: PocketJoinRow, now: number): boolean {
  return join.at <= now && now < reserveEnd(join);
}

/** An invite's end: the minute 24 hours from now, rounded down to a whole minute (D5). */
function endMinuteOf(now: number): number {
  return Math.floor((now + POCKET_INVITE_MS) / 60_000) * 60_000;
}

/** `text` cut to `max` UTF-16 units, never inside a surrogate pair, then trimmed. */
function cutUnits(text: string, max: number): string {
  if (text.length <= max) return text;
  let cut = text.slice(0, max);
  const last = cut.charCodeAt(cut.length - 1);
  if (last >= 0xd800 && last <= 0xdbff) cut = cut.slice(0, -1);
  return trimmedSessionName(cut);
}

/**
 * D14: the label a joining Mac is stored and drawn with. Its own choice, held
 * to the session-name rule (`@shared/session-names`, a refused label is
 * {@link POCKET_JOIN_LABEL_FALLBACK}) and cut to {@link POCKET_JOIN_LABEL_MAX}
 * units, as a phone's is cut.
 */
export function joinLabelOf(raw: unknown): string {
  const label = trimmedSessionName(String(raw ?? ''));
  if (sessionNameRefusal(label) !== null) return POCKET_JOIN_LABEL_FALLBACK;
  return cutUnits(label, POCKET_JOIN_LABEL_MAX);
}

/**
 * The name an invite carries (D1, D3, D18): the project's name, or the
 * folder's own last name when that does not pass ({@link isInviteName}), cut to
 * {@link POCKET_INVITE_NAME_MAX} units; null when neither passes.
 */
function inviteNameOf(name: string, folder: string): string | null {
  for (const candidate of [name, folder.slice(folder.lastIndexOf('/') + 1)]) {
    const cut = cutUnits(trimmedSessionName(candidate), POCKET_INVITE_NAME_MAX);
    if (isInviteName(cut)) return cut;
  }
  return null;
}

/**
 * PHASE 379 (build/p379/SPEC.md D13): is this an Orchestrator invite, every
 * one of the four peer routes in its stored routes? The flavor is read from
 * the hashed routes and nowhere else, so it can never disagree with what his
 * press agreed to.
 */
export function isOrchestratorInvite(invite: Pick<PocketInviteFields, 'routes'>): boolean {
  return holdsOrchestratorRoutes(invite.routes);
}

/**
 * THE LINK (D18; research 148 §4.3): `tortie://join?` and exactly these keys,
 * in this order: `v` (the code's version), `h` (the public name, base64url, so
 * no link preview reads a host in clear), `p` (the public port), `fp` (the
 * door's key pin), `dk` and `dx` (the door's two public keys), `ps` (the
 * invite's one-use secret, base64url), `n` (the project's name, base64url) and
 * `e` (the end minute, 13 digits). Every value is base64url or digits, so
 * nothing is percent-encoded. The one composer: Make link's answer and Copy
 * link both compose here.
 *
 * PHASE 379 (build/p379/SPEC.md D18): an Orchestrator invite's link carries
 * ONE more key, `m=o`, after `n` and before `e`; a Sessions link's keys and
 * their order do not move. A Mac on 0.119.0 refuses an `m` link as not a
 * Tortie link, its parser refusing any key it does not know (stated, Q3).
 */
export function joinLinkOf(
  invite: PocketInvite,
  fields: PocketExecutionFields,
  identity: PocketIdentity,
  pin: string
): string {
  const b64u = (text: string): string => Buffer.from(text, 'utf8').toString('base64url');
  return (
    `tortie://join?v=${String(POCKET_QR_VERSION)}` +
    `&h=${b64u(fields.publicName)}` +
    `&p=${String(fields.publicPort)}` +
    `&fp=${pin}` +
    `&dk=${identity.signPublic}` +
    `&dx=${identity.exchangePublic}` +
    `&ps=${invite.secret}` +
    `&n=${b64u(invite.name)}` +
    (isOrchestratorInvite(invite) ? '&m=o' : '') +
    `&e=${String(invite.end)}`
  );
}

/**
 * What a joining Mac sealed (D10), or null to refuse it WHOLE: an alert
 * address of either key (a joined Mac is never a push destination); a signing
 * key that is not the one the proof was checked under; or keys that are not of
 * the kinds this door signs, derives and admits handshakes with.
 */
function macPresentationOf(inner: Record<string, unknown>, ek: string): PocketPresentation | null {
  if (Object.prototype.hasOwnProperty.call(inner, 'apt') || Object.prototype.hasOwnProperty.call(inner, 'ape')) return null;
  const signingKey = String(inner['ek'] ?? '');
  const exchangeKey = String(inner['xk'] ?? '');
  const clientKey = inner['ck'];
  if (signingKey !== ek) return null;
  if (!isPublicKeyOfType(signingKey, 'ed25519') || !isPublicKeyOfType(exchangeKey, 'x25519')) return null;
  if (!isClientKeySpki(clientKey)) return null;
  return { label: joinLabelOf(inner['label']), signingKey, exchangeKey, clientKey, pushToken: '', pushEnvironment: '' };
}

// ---------------------------------------------------------------------------
// The owner
// ---------------------------------------------------------------------------

/** What the invites ask of the door's owner (`./ipc.ts`'s `PocketHost`). */
export interface PocketInvitesDeps {
  /**
   * The door's fields as the store holds them now, invites included. The
   * host's own fields may sweep first: a sweep asked while one runs answers at
   * once, so the two never loop.
   */
  fields(): PocketExecutionFields;
  identity(): PocketIdentity;
  /** The store as held, or null when it cannot be read. */
  store(): PocketStore | null;
  /** Write the whole store and hold it; false, with what was held kept, when the seal refused. */
  writeStore(next: PocketStore): boolean;
  /**
   * The listening door's public-key pin, base64url, or null while the door is
   * not listening and published: no link is made or copied for a door nothing
   * can reach.
   */
  publicKeyPin(): string | null;
  /** The joining Mac's client certificate over its client key, base64url DER, or null. */
  issueCertificate(clientKey: string): string | null;
  now(): number;
}

/** A Make link not yet pressed (D5): in memory only. */
interface Draft {
  readonly id: string;
  /** The one-use secret, zeroed at the press, a newer draft, ten minutes unused, or a drop. */
  readonly secret: Buffer;
  readonly invite: PocketInviteFields;
  readonly at: number;
}

/** Zero a draft's secret. */
function shred(draft: Draft): void {
  draft.secret.fill(0);
}

export class PocketInvites {
  private pending: Draft | null = null;
  /**
   * True while a sweep runs or a press, a presentation or a Cancel holds the
   * store it read: a sweep the host's fields ask meanwhile answers at once, so
   * the two never loop and nothing writes under a reader's feet.
   */
  private sweeping = false;
  private joined: ((device: PocketPhoneFields) => void)[] = [];

  constructor(private readonly deps: PocketInvitesDeps) {}

  /** Run `work` with sweeps held off, as one step on main's one thread. Never yields. */
  private quiet<T>(work: () => T): T {
    const was = this.sweeping;
    this.sweeping = true;
    try {
      return work();
    } finally {
      this.sweeping = was;
    }
  }

  /**
   * D5, D6: mint a draft for a Share of `folder`, named `name`, and answer its
   * hashed facts, or a refusal sentence with nothing minted. A newer draft
   * replaces and zeroes the one before.
   *
   * PHASE 379 (D13): `flavor` is the share sheet's Mode. An `orchestrator`
   * draft's routes are the Read list and the four peer routes; a `sessions`
   * draft, the default, is the draft this always made.
   *
   * PHASE 380 (build/p380/SPEC.md D4): a `sessions` draft's agent is every
   * agent's, an `orchestrator` draft's Claude Code's.
   *
   * PHASE 380.1 (build/p3801/SPEC.md D4): a `sessions` draft's agent is every
   * agent's and the folder's shells (`'*+shell'`); an `orchestrator` draft's
   * stays Claude Code's.
   *
   * PHASE 382 (build/p382/SPEC.md D3): `files` exactly `true` on a `sessions`
   * draft adds the five files routes to its stored routes (11 at Read), which
   * the join copies into its scope; anything else, and every Orchestrator
   * draft, is the draft before this phase byte for byte. Nothing else ever
   * writes the five.
   */
  draft(
    folder: string,
    name: string,
    flavor: SharedFlavor = 'sessions',
    files = false
  ): { draft: string; invite: PocketInviteFields } | { refusal: string } {
    this.sweep();
    return this.quiet(() => this.draftNow(folder, name, flavor, files === true && flavor === 'sessions'));
  }

  private draftNow(
    folder: string,
    name: string,
    flavor: SharedFlavor,
    files: boolean
  ): { draft: string; invite: PocketInviteFields } | { refusal: string } {
    const refusal = this.mayShare();
    if (refusal !== null) return { refusal };
    if (!isPocketScopeProject(folder)) return { refusal: SHARE_CANNOT };
    const shown = inviteNameOf(name, folder);
    if (shown === null) return { refusal: SHARE_CANNOT };
    this.dropDraft();
    const now = this.deps.now();
    const secret = randomBytes(16);
    const invite: PocketInviteFields = Object.freeze({
      id: inviteIdOf(secret),
      project: folder,
      name: shown,
      level: 'read',
      routes: scopeRoutesFor('read', flavor, files),
      // PHASE 380.1 (D4): a Sessions link reaches every agent and the folder's
      // shells; Orchestrator stays Claude Code's.
      agent: flavor === 'orchestrator' ? POCKET_DEVICE_AGENT : POCKET_EVERY_AGENT_AND_SHELL,
      end: endMinuteOf(now)
    });
    const draft: Draft = { id: randomBytes(16).toString('hex'), secret, invite, at: now };
    this.pending = draft;
    return { draft: draft.id, invite };
  }

  /** Zero and forget the draft, if any (the sheet's Cancel before Make link). */
  dropDraft(): void {
    if (this.pending === null) return;
    shred(this.pending);
    this.pending = null;
  }

  /**
   * D5: the press. Refused unless the draft is the one shown and not ten
   * minutes old, the door is confirmed and published, and the lines read hash
   * to the door with this invite in it. Then the record over those lines, then
   * ONE store write adding the invite, its secret and the record the press
   * replaced; a store write that fails writes that record back. Answers the
   * link, the one answer that ever carries it, and the invite's id.
   */
  confirm(input: {
    draft: string;
    linesRead: readonly string[];
    hashRead: string;
  }): { link: string; invite: string } | { refusal: string } {
    this.sweep();
    return this.quiet(() => this.confirmNow(input));
  }

  private confirmNow(input: {
    draft: string;
    linesRead: readonly string[];
    hashRead: string;
  }): { link: string; invite: string } | { refusal: string } {
    const pending = this.pending;
    const now = this.deps.now();
    if (pending === null || pending.id !== input.draft || now < pending.at || now - pending.at >= POCKET_DRAFT_MS) {
      return { refusal: SHARE_MOVED };
    }
    const refusal = this.mayShare();
    if (refusal !== null) return { refusal };
    const fields = this.deps.fields();
    const next = fieldsWithInvite(fields, pending.invite);
    if (input.hashRead !== describePocketDoor(next).hash) return { refusal: SHARE_MOVED };
    const onFile = pocketRecordOnFile();
    const beforeShare = onFile.record;
    if (!onFile.sealKnown || beforeShare === null || beforeShare.hash !== pocketExecutionHash(fields)) {
      return { refusal: SHARE_NEEDS_DOOR };
    }
    const pin = this.deps.publicKeyPin();
    if (pin === null) return { refusal: SHARE_NEEDS_DOOR };
    const record = confirmPocketDoor(next, {
      acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT,
      linesRead: input.linesRead,
      hashRead: input.hashRead
    });
    if (record === null) return { refusal: SHARE_NOT_RECORDED };
    const store = this.deps.store();
    const stored: PocketStoredInvite = {
      ...pending.invite,
      secret: pending.secret.toString('base64url'),
      beforeShare
    };
    if (store === null || !this.deps.writeStore({ ...store, invites: [...(store.invites ?? []), stored] })) {
      // Closes rather than widens: the record the press replaced goes back.
      restorePocketRecord(fields, beforeShare, record.hash);
      this.dropDraft();
      return { refusal: SHARE_NOT_SAVED };
    }
    const link = joinLinkOf(stored, fields, this.deps.identity(), pin);
    this.dropDraft();
    return { link, invite: stored.id };
  }

  /**
   * D9 to D11: a presentation the phone window refused. Each live invite in id
   * order, then each live re-serve; `refused` for anything else, the same
   * bytes a forged link gets. SYNCHRONOUS from here to the store write.
   */
  present(p: PocketSealedPresentation): PocketPairAnswer {
    this.sweep();
    return this.quiet(() => this.presentNow(p));
  }

  private presentNow(p: PocketSealedPresentation): PocketPairAnswer {
    if (!isPublicKeyOfType(p.ek, 'ed25519')) return REFUSED;
    const store = this.deps.store();
    if (store === null) return REFUSED;
    const now = this.deps.now();
    const open = [...(store.invites ?? [])].filter((i) => inviteAlive(i, now)).sort((a, b) => (a.id < b.id ? -1 : 1));
    for (const invite of open.slice(0, POCKET_INVITES_MAX)) {
      const answer = this.presentTo(invite, p);
      if (answer !== null) return answer;
    }
    return this.reserve(store, p, now);
  }

  /**
   * One invite's try: null when the proof does not hold over its challenge (it
   * is not this invite's presenter), `refused` when it does and the
   * presentation is not one to join, and the join's answer otherwise.
   */
  private presentTo(invite: PocketStoredInvite, p: PocketSealedPresentation): PocketPairAnswer | null {
    const secret = Buffer.from(invite.secret, 'base64url');
    try {
      const challenge = pairingChallengeOf(secret, SHARE_PAIRING_INFOS);
      if (!presentationProofHolds(challenge, p)) return null;
      const inner = openPresentationWith(secret, SHARE_PAIRING_INFOS, p);
      const presented = inner === null ? null : macPresentationOf(inner, p.ek);
      if (presented === null) return REFUSED;
      return this.join(invite, presented, challenge);
    } finally {
      secret.fill(0);
    }
  }

  /**
   * THE JOIN (D9, D11): the certificate, then the record, then ONE store write.
   * Nothing is awaited. A store write that fails writes back the record that
   * was on file and leaves the invite open (row A13).
   */
  private join(invite: PocketStoredInvite, presented: PocketPresentation, challenge: string): PocketPairAnswer {
    const store = this.deps.store();
    if (store === null) return REFUSED;
    const hashed = inviteFieldsOf(invite);
    const device = joinedDeviceOf(presented, hashed);
    if (store.phones.some((d) => d.id === device.id || d.clientKey === device.clientKey)) return REFUSED;
    const before = this.fieldsAsStored(store);
    const after: PocketExecutionFields = {
      ...before,
      invites: (before.invites ?? []).filter((i) => i.id !== invite.id),
      phones: [...before.phones, device]
    };
    // The record on file now, kept to be written back if the store refuses.
    const kept = pocketRecordOnFile().record;
    if (kept === null) return REFUSED;
    const cert = this.deps.issueCertificate(device.clientKey);
    if (cert === null) return REFUSED;
    const now = this.deps.now();
    const record = fulfilPocketDoor(before, after, hashed, device, now);
    if (record === null) return REFUSED;
    const join: PocketJoinRow = { device: device.id, at: now, challenge, cert, until: now + POCKET_RESERVE_MS };
    const next: PocketStore = {
      ...store,
      phones: [...store.phones, device],
      invites: (store.invites ?? []).filter((i) => i.id !== invite.id),
      joins: [...(store.joins ?? []).filter((j) => j.device !== device.id), join]
    };
    if (!this.deps.writeStore(next)) {
      restorePocketRecord(before, kept, record.hash);
      pocketLog.warn('a join could not be saved, so it was undone');
      return REFUSED;
    }
    for (const cb of [...this.joined]) {
      try {
        cb(device);
      } catch (err) {
        pocketLog.warn(`a joined listener threw: ${err instanceof Error ? err.name : typeof err}`);
      }
    }
    return { state: 'allowed', cert };
  }

  /**
   * D11: a joined Mac asking again within its re-serve, by its own signing key,
   * over the challenge it joined with, is answered `allowed` with the same
   * certificate. Anything else is refused.
   */
  private reserve(store: PocketStore, p: PocketSealedPresentation, now: number): PocketPairAnswer {
    for (const join of store.joins ?? []) {
      if (!reserveAlive(join, now)) continue;
      const device = store.phones.find((d) => d.id === join.device && d.scope !== undefined);
      if (device === undefined || p.ek !== device.signingKey) continue;
      if (!presentationProofHolds(join.challenge, p)) continue;
      return { state: 'allowed', cert: join.cert };
    }
    return REFUSED;
  }

  /**
   * D8: Cancel. An open invite (alive or not yet swept) is retracted, the record
   * put back or narrowed; an invite a Mac already spent answers `joined`, so the
   * sheet offers Remove; anything else `unknown`. A store write that fails
   * throws its sentence and moves nothing.
   */
  cancel(id: string): 'cancelled' | 'joined' | 'unknown' {
    return this.quiet(() => {
      const store = this.deps.store();
      if (store === null) return 'unknown';
      if ((store.invites ?? []).some((i) => i.id === id)) {
        if (!this.retract(new Set([id]))) throw gmuxError('INVALID_INPUT', SHARE_NOT_CANCELLED);
        return 'cancelled';
      }
      if (store.phones.some((d) => d.scope?.invite === id)) return 'joined';
      return 'unknown';
    });
  }

  /**
   * D13: remove every dead invite, in ONE store write, by D8's path, and zero a
   * draft ten minutes old. True when an invite was removed. A sweep asked while
   * one runs, or while a press, a presentation or a Cancel holds the store,
   * answers false at once.
   */
  sweep(): boolean {
    if (this.sweeping) return false;
    return this.quiet(() => {
      const now = this.deps.now();
      if (this.pending !== null && (now < this.pending.at || now - this.pending.at >= POCKET_DRAFT_MS)) this.dropDraft();
      const dead = (this.deps.store()?.invites ?? []).filter((i) => !inviteAlive(i, now));
      if (dead.length === 0) return false;
      return this.retract(new Set(dead.map((i) => i.id)));
    });
  }

  /**
   * D8, D13: ONE store write without the invites `ids` names, then the record
   * walked back one invite at a time, the latest shared first: the record that
   * invite's press replaced is written back AS IT WAS where it names the door
   * that step leaves (`restorePocketRecord`), and the step is narrowed
   * otherwise (one invite gone, D15 a). A record that cannot be written leaves
   * the door reading `changed`, closed until he confirms: never wider. Asked
   * with sweeps held off, so the store it reads is the store it writes.
   */
  private retract(ids: ReadonlySet<string>): boolean {
    const store = this.deps.store();
    if (store === null) return false;
    const before = this.fieldsAsStored(store);
    const all = store.invites ?? [];
    if (!this.deps.writeStore({ ...store, invites: all.filter((i) => !ids.has(i.id)) })) return false;
    let step = before;
    for (const invite of all.filter((i) => ids.has(i.id)).reverse()) {
      const next: PocketExecutionFields = { ...step, invites: (step.invites ?? []).filter((i) => i.id !== invite.id) };
      if (!restorePocketRecord(next, invite.beforeShare, pocketExecutionHash(step))) narrowPocketDoor(step, next);
      step = next;
    }
    return true;
  }

  /**
   * The door's fields with the invites the store holds NOW, alive or not yet
   * swept, as hashed facts: what the record on file was written over, whatever
   * the host's own fields leave out of a dead invite before its sweep.
   */
  private fieldsAsStored(store: PocketStore): PocketExecutionFields {
    return { ...this.deps.fields(), invites: (store.invites ?? []).map((i) => inviteFieldsOf(i)) };
  }

  /** D13: the invites alive now, in id order. */
  alive(): readonly PocketInvite[] {
    const now = this.deps.now();
    return [...(this.deps.store()?.invites ?? [])]
      .filter((i) => inviteAlive(i, now))
      .sort((a, b) => (a.id < b.id ? -1 : 1));
  }

  /** D11, D12: is any joined Mac's re-serve alive, for a device still held? */
  reservesAlive(): boolean {
    const store = this.deps.store();
    if (store === null) return false;
    const now = this.deps.now();
    return (store.joins ?? []).some(
      (j) => reserveAlive(j, now) && store.phones.some((d) => d.id === j.device && d.scope !== undefined)
    );
  }

  /**
   * D12, D13: when the last alive invite or re-serve ends, epoch ms, or null:
   * the door process's own `windowUntil` for what the invites hold open, and
   * the host's timer's next deadline.
   */
  deadline(): number | null {
    const store = this.deps.store();
    if (store === null) return null;
    const now = this.deps.now();
    let last: number | null = null;
    for (const invite of store.invites ?? []) if (inviteAlive(invite, now)) last = Math.max(last ?? 0, invite.end);
    for (const join of store.joins ?? []) {
      if (!reserveAlive(join, now) || !store.phones.some((d) => d.id === join.device && d.scope !== undefined)) continue;
      last = Math.max(last ?? 0, reserveEnd(join));
    }
    return last;
  }

  /** D46: Copy link later. The link of an alive invite, composed again, or null; never answered to the renderer. */
  copyLink(id: string): string | null {
    this.sweep();
    const invite = this.alive().find((i) => i.id === id);
    if (invite === undefined) return null;
    const pin = this.deps.publicKeyPin();
    const fields = this.deps.fields();
    if (pin === null || fields.publicName.length === 0 || !isPublicPort(fields.publicPort)) return null;
    return joinLinkOf(invite, fields, this.deps.identity(), pin);
  }

  /** D14: hear each join once, the device it added. Answers the unsubscribe. */
  onJoined(cb: (device: PocketPhoneFields) => void): () => void {
    this.joined.push(cb);
    return () => {
      this.joined = this.joined.filter((one) => one !== cb);
    };
  }

  /**
   * D6: why a Share may not be made now, or null. The door confirmed and
   * published (its key pinned, its public name and port set); fewer than
   * {@link POCKET_INVITES_MAX} invites alive; and room for one more pin.
   */
  private mayShare(): string | null {
    const store = this.deps.store();
    if (store === null) return SHARE_NEEDS_DOOR;
    const fields = this.deps.fields();
    if (pocketConfirmStatus(fields).state !== 'confirmed') return SHARE_NEEDS_DOOR;
    if (this.deps.publicKeyPin() === null) return SHARE_NEEDS_DOOR;
    if (fields.publicName.length === 0 || !isPublicPort(fields.publicPort)) return SHARE_NEEDS_DOOR;
    const open = this.alive().length;
    if (open >= POCKET_INVITES_MAX) return SHARE_TOO_MANY_OPEN;
    if (fields.phones.length + open + 1 > DOOR_PINS_MAX) return SHARE_DOOR_FULL;
    return null;
  }
}
