/**
 * The shared folder's contract (Phase 379, build/p379/SPEC.md D4, D5, D6): what
 * a file of the folder may say, the one grammar an op is read by, the holder
 * rule a take is decided by, and the rules half's version. Read by the hub
 * (`./hub.ts`), the materializer and the spool (`./folder.ts`), the command's
 * answers (`./command.ts`) and the team reader (`./orchestrator.ts`); written
 * down here for the command, which reads the same files with `sed`.
 *
 * ## The tree
 *
 * Every path below is a path in the HUB'S TREE, never on disk. The tree has two
 * halves and nothing else:
 *
 *   state/claims/<key>.json                      {"key","member","since","stage"}
 *   state/notes/<to>/<since>-<from>-<4 hex>.json {"member","since","text","to"}
 *   state/members/<member>.json                  {"member","setup":{"percent","step"}|null,"since"}
 *   state/project.json                           {"branch","member","name","remote"} (his Mac's alone)
 *   rules/<his rules folder, as he keeps it>
 *
 * `key` is `^[a-z0-9][a-z0-9._-]{0,63}$`, lowercase and flat, so no two keys
 * clash by case on a Mac whose disk folds it; the release lock is the claim
 * `release`. `stage` is `^[a-z][a-z0-9-]{0,31}$`. A member id is 12 lowercase
 * hex, the first 12 of sha256(`tortie-share-member-v1\n` + the signing key the
 * door verified), so a member is a device and never a name it chose. `step` is
 * one of `folder`, `code`, `keys`, `ready`; `percent` 0 to 100 or null. A
 * note's `text` is at most 4,096 UTF-16 units held to `visibleTextRefusal` with
 * lines allowed. `remote` is an https URL `normalizeCloneUrl` answers as itself,
 * so it carries no credential. Every `since` is the hub's clock at the op that
 * made the file: a claim's is when it was TAKEN, and a `stage` keeps it, so
 * "held since" stays true.
 *
 * ## Canonical bytes, read strictly
 *
 * The hub writes every state file itself, keys sorted, compact, one trailing
 * newline (`canonicalStateText`), and reads every one back the same way: a file
 * that does not parse, holds a key it should not, holds a value outside its
 * grammar, disagrees with its own path, or is not byte for byte its canonical
 * form, is DROPPED WHOLE and named with ONE reason word, never partly read:
 *
 *   json   it does not parse
 *   shape  a key is missing or extra, or a value is not its type or grammar
 *   form   it parses but is not the canonical bytes (a duplicate key, spaces)
 *   path   its fields disagree with its own path
 *   text   a string holds a character `visibleTextRefusal` refuses
 *   place  no file may stand at that path
 *   size   it is over 16,384 bytes
 *   limit  past the first 1,024 state files, or past 4 MiB of them
 *   same   a second file at a path already read
 *
 * Nothing here scans a file's raw text for a pattern: every string is parsed
 * and then held to its grammar (attack-hub: JSON escapes, C1, U+2028 and
 * zero-width characters walked past a raw-text rule).
 *
 * ## The holder rule (D4)
 *
 * `decideHubOp` is the whole rule, pure, so the hub decides an op against its
 * tip in one place: a file is created only when absent, and changed or deleted
 * only by its member; his Mac's member (the owner) may also `free` any claim and
 * `done` any note, so the take of a Mac he removed can be cleared. The member is
 * an argument the CALLER verified (the door's device, or his Mac's own identity)
 * and never a field of the op. A member's first op that lands also writes its
 * member file, so a note can be addressed to any Mac that has acted.
 *
 * ## The rules half (D6)
 *
 * A version is ALL OR NOTHING: at most 256 files, each at most 262,144 bytes, at
 * most 4 MiB, every component `[A-Za-z0-9._-]{1,128}` and none starting `.` (so
 * never `.git`), no two paths equal when case-folded at any depth, every file
 * UTF-8 text with no character `visibleTextRefusal` refuses (tab, LF and CR
 * allowed). Phase 379 adds one bound the decision did not write: a path inside
 * the rules folder is at most 512 bytes, so `<clone>/.tortie-shared/.v/<64
 * hex>/rules/<path>` fits under macOS's 1,024-byte path limit on a Mac whose
 * clone path is long (reason `long`). A version's id is
 * sha256(`sha256-shared-rules-v1\n` + one line per file `<path>\0<size>\0<sha256>\n`,
 * sorted by path), the path RELATIVE TO THE RULES FOLDER, so the id names the
 * folder's content wherever the folder sits. `rulesLinesOf` answers those lines,
 * which the setup's confirm record holds.
 *
 * Pure: no platform, no state, no clock of its own.
 */

import { createHash } from 'node:crypto';
import { normalizeCloneUrl } from '@shared/clone-url';
import { VISIBLE_TEXT_BLANK, visibleTextRefusal } from '@shared/visible-text';

// ---------------------------------------------------------------------------
// The grammars and the numbers
// ---------------------------------------------------------------------------

/** A member id: 12 lowercase hex. */
export const MEMBER_ID = /^[0-9a-f]{12}$/;
/** A claim's key: lowercase and flat. */
export const STATE_KEY = /^[a-z0-9][a-z0-9._-]{0,63}$/;
/** A claim's stage. */
export const STATE_STAGE = /^[a-z][a-z0-9-]{0,31}$/;
/** A note's id, `<since>-<from>-<4 hex>`: its file's name without `.json`. */
export const NOTE_ID = /^(0|[1-9][0-9]{0,15})-([0-9a-f]{12})-([0-9a-f]{4})$/;
/** A commit of the hub: 40 lowercase hex (the hub is made `--object-format=sha1`). */
export const COMMIT_ID = /^[0-9a-f]{40}$/;
/** A rules version: 64 lowercase hex. */
export const RULES_VERSION_ID = /^[0-9a-f]{64}$/;
/** A write id: 32 lowercase hex. */
export const WRITE_ID = /^[0-9a-f]{32}$/;

/** The four steps the second Mac's setup reports (D5, D19). */
export const SETUP_STEPS = ['folder', 'code', 'keys', 'ready'] as const;
export type SetupStep = (typeof SETUP_STEPS)[number];

/** The claim the release lock is. */
export const RELEASE_KEY = 'release';
/** The stage a take gets when the command names none. */
export const TAKE_STAGE_DEFAULT = 'taken';

/** A note's text, in UTF-16 units. */
export const NOTE_TEXT_MAX = 4_096;
/** An op, as its canonical JSON, in bytes: the propose route's cap and the spool request's. */
export const HUB_OP_MAX_BYTES = 4_096;
/** At most this many state files. */
export const STATE_FILES_MAX = 1_024;
/** Each state file at most this many bytes. */
export const STATE_FILE_MAX_BYTES = 16_384;
/** Every state file together at most this many bytes. */
export const STATE_TOTAL_MAX_BYTES = 4 * 1024 * 1024;
/** A project's name, in UTF-16 units (the label's own cap in Phase 378). */
export const PROJECT_NAME_MAX = 256;

/** At most this many rules files in one version. */
export const RULES_FILES_MAX = 256;
/** Each rules file at most this many bytes. */
export const RULES_FILE_MAX_BYTES = 262_144;
/** Every rules file together at most this many bytes. */
export const RULES_TOTAL_MAX_BYTES = 4 * 1024 * 1024;
/** A path inside the rules folder at most this many bytes (Phase 379's own bound, the header says why). */
export const RULES_PATH_MAX_BYTES = 512;
/** One component of a rules path. */
export const RULES_COMPONENT = /^[A-Za-z0-9._-]{1,128}$/;
/** The algorithm a rules version is hashed under, and its confirm record's. */
export const RULES_VERSION_ALGORITHM = 'sha256-shared-rules-v1';

/** The two halves' prefixes in the hub's tree. */
export const STATE_PREFIX = 'state/';
export const RULES_PREFIX = 'rules/';
/** The project's file, his Mac's alone. */
export const PROJECT_PATH = 'state/project.json';

/** A branch name as `state/project.json` may carry it: plain, with no `..`, `//`, `@{` or a trailing `/`, `.` or `.lock`. */
const BRANCH = /^[A-Za-z0-9][A-Za-z0-9._/-]{0,254}$/;

// ---------------------------------------------------------------------------
// The op
// ---------------------------------------------------------------------------

/** The closed set of ops (D4). A device's arrives by `propose`; his Mac's own by its spool. */
export type HubOp =
  | { op: 'take'; key: string; stage: string }
  | { op: 'stage'; key: string; stage: string }
  | { op: 'free'; key: string }
  | { op: 'note'; to: string; text: string }
  | { op: 'done'; note: string }
  | { op: 'setup'; step: SetupStep; percent: number | null };

/** A file of the hub's tree: its path in the tree and its text. */
export interface TreeFile {
  path: string;
  text: string;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function keysAre(value: Record<string, unknown>, keys: readonly string[]): boolean {
  const own = Object.keys(value).sort();
  if (own.length !== keys.length) return false;
  const want = [...keys].sort();
  return own.every((key, i) => key === want[i]);
}

function isPercent(value: unknown): value is number | null {
  return value === null || (typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 100);
}

function isSince(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

/** Why a note's text may not be kept, or null. */
export function noteTextRefusal(text: unknown): string | null {
  if (typeof text !== 'string') return VISIBLE_TEXT_BLANK;
  return visibleTextRefusal(text, { lines: true, max: NOTE_TEXT_MAX });
}

/**
 * An op, read strictly: exactly its keys, every field to its grammar. Anything
 * else is null, never a partial op.
 */
export function hubOpOf(raw: unknown): HubOp | null {
  if (!isPlainObject(raw)) return null;
  switch (raw['op']) {
    case 'take':
    case 'stage': {
      if (!keysAre(raw, ['op', 'key', 'stage'])) return null;
      const key = raw['key'];
      const stage = raw['stage'];
      if (typeof key !== 'string' || !STATE_KEY.test(key)) return null;
      if (typeof stage !== 'string' || !STATE_STAGE.test(stage)) return null;
      return { op: raw['op'], key, stage };
    }
    case 'free': {
      if (!keysAre(raw, ['op', 'key'])) return null;
      const key = raw['key'];
      if (typeof key !== 'string' || !STATE_KEY.test(key)) return null;
      return { op: 'free', key };
    }
    case 'note': {
      if (!keysAre(raw, ['op', 'to', 'text'])) return null;
      const to = raw['to'];
      const text = raw['text'];
      if (typeof to !== 'string' || !MEMBER_ID.test(to)) return null;
      if (typeof text !== 'string' || noteTextRefusal(text) !== null) return null;
      return { op: 'note', to, text };
    }
    case 'done': {
      if (!keysAre(raw, ['op', 'note'])) return null;
      const note = raw['note'];
      if (typeof note !== 'string' || !NOTE_ID.test(note)) return null;
      return { op: 'done', note };
    }
    case 'setup': {
      if (!keysAre(raw, ['op', 'step', 'percent'])) return null;
      const step = raw['step'];
      const percent = raw['percent'];
      if (typeof step !== 'string' || !(SETUP_STEPS as readonly string[]).includes(step)) return null;
      if (!isPercent(percent)) return null;
      return { op: 'setup', step: step as SetupStep, percent };
    }
    default:
      return null;
  }
}

/** An op's size as the routes and the spool count it: its canonical JSON, in bytes. */
export function hubOpBytes(op: HubOp): number {
  return Buffer.byteLength(JSON.stringify(sortKeys(op)), 'utf8');
}

/** A member id: the first 12 hex of sha256(`tortie-share-member-v1\n` + the signing key). */
export function memberIdOf(signingKey: string): string {
  return createHash('sha256').update(`tortie-share-member-v1\n${signingKey}`, 'utf8').digest('hex').slice(0, 12);
}

// ---------------------------------------------------------------------------
// Canonical bytes
// ---------------------------------------------------------------------------

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value).sort()) out[key] = sortKeys((value as Record<string, unknown>)[key]);
    return out;
  }
  return value;
}

/** A state file's bytes: keys sorted at every depth, compact, one trailing newline. */
export function canonicalStateText(value: Record<string, unknown>): string {
  return `${JSON.stringify(sortKeys(value))}\n`;
}

// ---------------------------------------------------------------------------
// Paths
// ---------------------------------------------------------------------------

export function claimPathOf(key: string): string {
  return `state/claims/${key}.json`;
}
export function notePathOf(to: string, id: string): string {
  return `state/notes/${to}/${id}.json`;
}
export function memberPathOf(member: string): string {
  return `state/members/${member}.json`;
}
/** A note's id from its parts. */
export function noteIdOf(since: number, from: string, suffix: string): string {
  return `${String(since)}-${from}-${suffix}`;
}

const CLAIM_PATH = /^state\/claims\/([a-z0-9][a-z0-9._-]{0,63})\.json$/;
const NOTE_PATH = /^state\/notes\/([0-9a-f]{12})\/((0|[1-9][0-9]{0,15})-([0-9a-f]{12})-([0-9a-f]{4}))\.json$/;
const MEMBER_PATH = /^state\/members\/([0-9a-f]{12})\.json$/;

/** What a state path names, or null when no file may stand there. */
export type StatePlace =
  | { kind: 'claim'; key: string }
  | { kind: 'note'; to: string; id: string; since: number; from: string }
  | { kind: 'member'; member: string }
  | { kind: 'project' };

export function statePlaceOf(path: string): StatePlace | null {
  if (path === PROJECT_PATH) return { kind: 'project' };
  const claim = CLAIM_PATH.exec(path);
  if (claim !== null && STATE_KEY.test(claim[1] ?? '')) return { kind: 'claim', key: claim[1] ?? '' };
  const member = MEMBER_PATH.exec(path);
  if (member !== null) return { kind: 'member', member: member[1] ?? '' };
  const note = NOTE_PATH.exec(path);
  if (note !== null) {
    const since = Number(note[3]);
    if (!Number.isSafeInteger(since)) return null;
    return { kind: 'note', to: note[1] ?? '', id: note[2] ?? '', since, from: note[4] ?? '' };
  }
  return null;
}

/** The path inside the rules folder, or null when `path` is not a rules path D6 accepts. */
export function rulesRelativeOf(path: string): string | null {
  if (!path.startsWith(RULES_PREFIX)) return null;
  const rel = path.slice(RULES_PREFIX.length);
  if (rel.length === 0 || Buffer.byteLength(rel, 'utf8') > RULES_PATH_MAX_BYTES) return null;
  const parts = rel.split('/');
  for (const part of parts) {
    if (!RULES_COMPONENT.test(part) || part.startsWith('.')) return null;
  }
  return rel;
}

/** A path D5 or D6 accepts in the hub's tree: the only kind a pull may resume after. */
export function isTreePath(path: unknown): path is string {
  if (typeof path !== 'string') return false;
  return statePlaceOf(path) !== null || rulesRelativeOf(path) !== null;
}

// ---------------------------------------------------------------------------
// The state half, read strictly
// ---------------------------------------------------------------------------

export interface StateClaim {
  readonly key: string;
  readonly member: string;
  readonly since: number;
  readonly stage: string;
}
export interface StateNote {
  readonly id: string;
  readonly member: string;
  readonly since: number;
  readonly text: string;
  readonly to: string;
}
export interface StateMember {
  readonly member: string;
  readonly setup: { readonly step: SetupStep; readonly percent: number | null } | null;
  readonly since: number;
}
export interface StateProject {
  readonly branch: string | null;
  readonly member: string;
  readonly name: string;
  readonly remote: string | null;
}
export interface StateDrop {
  readonly path: string;
  readonly reason: string;
}
export interface StateReading {
  readonly claims: StateClaim[];
  readonly members: StateMember[];
  readonly notes: StateNote[];
  readonly project: StateProject | null;
  readonly dropped: StateDrop[];
}

/** A branch name `state/project.json` may carry. */
export function isBranchName(value: unknown): value is string {
  if (typeof value !== 'string' || !BRANCH.test(value)) return false;
  return !(value.includes('..') || value.includes('//') || value.includes('@{') || value.endsWith('/') || value.endsWith('.') || value.endsWith('.lock'));
}

/** An https remote with no credential, as `normalizeCloneUrl` answers it, or null. */
export function projectRemoteOf(raw: string): string | null {
  const normal = normalizeCloneUrl(raw);
  if (normal === null || normal.strippedCredential === true || !normal.url.startsWith('https://')) return null;
  return normal.url;
}

type Parsed<T> = { ok: true; value: T } | { ok: false; reason: string };

function claimOf(value: Record<string, unknown>): Parsed<StateClaim> {
  if (!keysAre(value, ['key', 'member', 'since', 'stage'])) return { ok: false, reason: 'shape' };
  const { key, member, since, stage } = value;
  if (typeof key !== 'string' || !STATE_KEY.test(key)) return { ok: false, reason: 'shape' };
  if (typeof member !== 'string' || !MEMBER_ID.test(member)) return { ok: false, reason: 'shape' };
  if (!isSince(since)) return { ok: false, reason: 'shape' };
  if (typeof stage !== 'string' || !STATE_STAGE.test(stage)) return { ok: false, reason: 'shape' };
  return { ok: true, value: { key, member, since, stage } };
}

function noteOf(value: Record<string, unknown>): Parsed<Omit<StateNote, 'id'>> {
  if (!keysAre(value, ['member', 'since', 'text', 'to'])) return { ok: false, reason: 'shape' };
  const { member, since, text, to } = value;
  if (typeof member !== 'string' || !MEMBER_ID.test(member)) return { ok: false, reason: 'shape' };
  if (!isSince(since)) return { ok: false, reason: 'shape' };
  if (typeof to !== 'string' || !MEMBER_ID.test(to)) return { ok: false, reason: 'shape' };
  if (typeof text !== 'string') return { ok: false, reason: 'shape' };
  if (noteTextRefusal(text) !== null) return { ok: false, reason: 'text' };
  return { ok: true, value: { member, since, text, to } };
}

function memberOf(value: Record<string, unknown>): Parsed<StateMember> {
  if (!keysAre(value, ['member', 'setup', 'since'])) return { ok: false, reason: 'shape' };
  const { member, setup, since } = value;
  if (typeof member !== 'string' || !MEMBER_ID.test(member)) return { ok: false, reason: 'shape' };
  if (!isSince(since)) return { ok: false, reason: 'shape' };
  if (setup === null) return { ok: true, value: { member, setup: null, since } };
  if (!isPlainObject(setup) || !keysAre(setup, ['percent', 'step'])) return { ok: false, reason: 'shape' };
  const { percent, step } = setup;
  if (typeof step !== 'string' || !(SETUP_STEPS as readonly string[]).includes(step)) return { ok: false, reason: 'shape' };
  if (!isPercent(percent)) return { ok: false, reason: 'shape' };
  return { ok: true, value: { member, setup: { step: step as SetupStep, percent }, since } };
}

function projectOf(value: Record<string, unknown>): Parsed<StateProject> {
  if (!keysAre(value, ['branch', 'member', 'name', 'remote'])) return { ok: false, reason: 'shape' };
  const { branch, member, name, remote } = value;
  if (branch !== null && !isBranchName(branch)) return { ok: false, reason: 'shape' };
  if (typeof member !== 'string' || !MEMBER_ID.test(member)) return { ok: false, reason: 'shape' };
  if (typeof name !== 'string') return { ok: false, reason: 'shape' };
  if (visibleTextRefusal(name, { max: PROJECT_NAME_MAX }) !== null) return { ok: false, reason: 'text' };
  if (remote !== null && (typeof remote !== 'string' || projectRemoteOf(remote) !== remote)) return { ok: false, reason: 'shape' };
  return { ok: true, value: { branch, member, name, remote } };
}

function byteOrder(a: string, b: string): number {
  return Buffer.compare(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
}

/**
 * The state half of a tree, read strictly (the header's reason words). Files
 * outside `state/` are not state and are neither read nor dropped here.
 */
export function readState(files: readonly TreeFile[]): StateReading {
  const claims: StateClaim[] = [];
  const members: StateMember[] = [];
  const notes: StateNote[] = [];
  const dropped: StateDrop[] = [];
  let project: StateProject | null = null;
  const seen = new Set<string>();
  let count = 0;
  let total = 0;
  const state = files.filter((f) => typeof f.path === 'string' && f.path.startsWith(STATE_PREFIX));
  state.sort((a, b) => byteOrder(a.path, b.path));
  for (const file of state) {
    const drop = (reason: string): void => {
      dropped.push({ path: file.path, reason });
    };
    if (seen.has(file.path)) {
      drop('same');
      continue;
    }
    seen.add(file.path);
    if (typeof file.text !== 'string') {
      drop('json');
      continue;
    }
    const bytes = Buffer.byteLength(file.text, 'utf8');
    if (bytes > STATE_FILE_MAX_BYTES) {
      drop('size');
      continue;
    }
    if (count >= STATE_FILES_MAX || total + bytes > STATE_TOTAL_MAX_BYTES) {
      drop('limit');
      continue;
    }
    count += 1;
    total += bytes;
    const place = statePlaceOf(file.path);
    if (place === null) {
      drop('place');
      continue;
    }
    let parsed: unknown;
    try {
      parsed = JSON.parse(file.text);
    } catch {
      drop('json');
      continue;
    }
    if (!isPlainObject(parsed)) {
      drop('shape');
      continue;
    }
    switch (place.kind) {
      case 'claim': {
        const read = claimOf(parsed);
        if (!read.ok) drop(read.reason);
        else if (read.value.key !== place.key) drop('path');
        else if (canonicalStateText(parsed) !== file.text) drop('form');
        else claims.push(read.value);
        break;
      }
      case 'note': {
        const read = noteOf(parsed);
        if (!read.ok) drop(read.reason);
        else if (read.value.to !== place.to || read.value.member !== place.from || read.value.since !== place.since) drop('path');
        else if (canonicalStateText(parsed) !== file.text) drop('form');
        else notes.push({ id: place.id, ...read.value });
        break;
      }
      case 'member': {
        const read = memberOf(parsed);
        if (!read.ok) drop(read.reason);
        else if (read.value.member !== place.member) drop('path');
        else if (canonicalStateText(parsed) !== file.text) drop('form');
        else members.push(read.value);
        break;
      }
      case 'project': {
        const read = projectOf(parsed);
        if (!read.ok) drop(read.reason);
        else if (canonicalStateText(parsed) !== file.text) drop('form');
        else project = read.value;
        break;
      }
    }
  }
  claims.sort((a, b) => byteOrder(a.key, b.key));
  notes.sort((a, b) => byteOrder(a.id, b.id));
  members.sort((a, b) => byteOrder(a.member, b.member));
  return { claims, members, notes, project, dropped };
}

// ---------------------------------------------------------------------------
// Composing the state files (the hub's only writer of them)
// ---------------------------------------------------------------------------

export function claimText(claim: StateClaim): string {
  return canonicalStateText({ key: claim.key, member: claim.member, since: claim.since, stage: claim.stage });
}
export function noteText(note: Omit<StateNote, 'id'>): string {
  return canonicalStateText({ member: note.member, since: note.since, text: note.text, to: note.to });
}
export function memberText(member: StateMember): string {
  return canonicalStateText({
    member: member.member,
    setup: member.setup === null ? null : { percent: member.setup.percent, step: member.setup.step },
    since: member.since
  });
}
export function projectText(project: StateProject): string {
  return canonicalStateText({ branch: project.branch, member: project.member, name: project.name, remote: project.remote });
}

/** One state file's text read back strictly, or null (the decision reads only what the hub could have written). */
function readOne<T>(text: string | undefined, of: (value: Record<string, unknown>) => Parsed<T>): T | null {
  if (text === undefined) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isPlainObject(parsed) || canonicalStateText(parsed) !== text) return null;
  const read = of(parsed);
  return read.ok ? read.value : null;
}

// ---------------------------------------------------------------------------
// The holder rule
// ---------------------------------------------------------------------------

/** A refusal's word (D4); `busy` is the hub's own, for a guard it lost twice. */
export type HubRefusal = 'held' | 'notyours' | 'unknown' | 'limit' | 'busy';

/** What the rule decided: the files that change (a path to its new text, or null to delete), or a refusal. */
export interface HubDecision {
  readonly outcome: 'done' | 'refused';
  readonly reason: HubRefusal | null;
  readonly holder: string | null;
  readonly since: number | null;
  readonly changes: ReadonlyMap<string, string | null>;
}

const NO_CHANGES: ReadonlyMap<string, string | null> = new Map();

function refused(reason: HubRefusal, holder: string | null = null, since: number | null = null): HubDecision {
  return { outcome: 'refused', reason, holder, since, changes: NO_CHANGES };
}

/**
 * Decide one op against the tip's files (`path → text`), as `member`, with
 * `owner` the member of his Mac and `now` the hub's clock. `suffix` gives a new
 * note's 4 hex; it is asked again while the id it makes is taken.
 */
export function decideHubOp(
  files: ReadonlyMap<string, string>,
  op: HubOp,
  member: string,
  owner: string,
  now: number,
  suffix: () => string
): HubDecision {
  const changes = new Map<string, string | null>();
  const done = (holder: string | null, since: number | null): HubDecision => {
    const own = memberPathOf(member);
    if (!files.has(own) && !changes.has(own)) changes.set(own, memberText({ member, setup: null, since: now }));
    return { outcome: 'done', reason: null, holder, since, changes };
  };
  switch (op.op) {
    case 'take': {
      const path = claimPathOf(op.key);
      if (files.has(path)) {
        const held = readOne(files.get(path), claimOf);
        return refused('held', held?.member ?? null, held?.since ?? null);
      }
      changes.set(path, claimText({ key: op.key, member, since: now, stage: op.stage }));
      return done(member, now);
    }
    case 'stage': {
      const path = claimPathOf(op.key);
      if (!files.has(path)) return refused('unknown');
      const held = readOne(files.get(path), claimOf);
      if (held === null || held.member !== member) return refused('notyours', held?.member ?? null, held?.since ?? null);
      if (held.stage !== op.stage) changes.set(path, claimText({ ...held, stage: op.stage }));
      return done(held.member, held.since);
    }
    case 'free': {
      const path = claimPathOf(op.key);
      if (!files.has(path)) return refused('unknown');
      const held = readOne(files.get(path), claimOf);
      if (held?.member !== member && member !== owner) return refused('notyours', held?.member ?? null, held?.since ?? null);
      changes.set(path, null);
      return done(held?.member ?? null, held?.since ?? null);
    }
    case 'note': {
      if (!files.has(memberPathOf(op.to))) return refused('unknown');
      let id = noteIdOf(now, member, suffix());
      for (let tries = 0; files.has(notePathOf(op.to, id)) && tries < 16; tries += 1) id = noteIdOf(now, member, suffix());
      const path = notePathOf(op.to, id);
      if (files.has(path) || !NOTE_ID.test(id)) return refused('busy');
      changes.set(path, noteText({ member, since: now, text: op.text, to: op.to }));
      return done(member, now);
    }
    case 'done': {
      let path: string | null = null;
      for (const candidate of files.keys()) {
        const place = statePlaceOf(candidate);
        if (place?.kind === 'note' && place.id === op.note) {
          path = candidate;
          break;
        }
      }
      if (path === null) return refused('unknown');
      const note = readOne(files.get(path), noteOf);
      if (note === null || (note.member !== member && note.to !== member && member !== owner)) {
        return refused('notyours', note?.member ?? null, note?.since ?? null);
      }
      changes.set(path, null);
      return done(note.member, note.since);
    }
    case 'setup': {
      changes.set(memberPathOf(member), memberText({ member, setup: { step: op.step, percent: op.percent }, since: now }));
      return done(member, now);
    }
  }
}

/**
 * Whether the state half stays inside its limits once `changes` land: the
 * 1,025th state file, a file over 16,384 bytes, or more than 4 MiB of them is
 * `limit` (D5). Only an op that GROWS the count or the total past its bound is
 * refused, so a `free` or a `done` always lands. Rules files are not counted
 * here (D6 has its own).
 */
export function stateLimitAfter(files: ReadonlyMap<string, string>, changes: ReadonlyMap<string, string | null>): 'count' | 'size' | 'total' | null {
  let before = 0;
  let beforeBytes = 0;
  let after = 0;
  let afterBytes = 0;
  for (const [path, text] of files) {
    if (!path.startsWith(STATE_PREFIX)) continue;
    const bytes = Buffer.byteLength(text, 'utf8');
    before += 1;
    beforeBytes += bytes;
    if (changes.has(path)) continue;
    after += 1;
    afterBytes += bytes;
  }
  for (const [path, text] of changes) {
    if (text === null || !path.startsWith(STATE_PREFIX)) continue;
    const bytes = Buffer.byteLength(text, 'utf8');
    if (bytes > STATE_FILE_MAX_BYTES) return 'size';
    after += 1;
    afterBytes += bytes;
  }
  if (after > STATE_FILES_MAX && after > before) return 'count';
  if (afterBytes > STATE_TOTAL_MAX_BYTES && afterBytes > beforeBytes) return 'total';
  return null;
}

// ---------------------------------------------------------------------------
// The rules half
// ---------------------------------------------------------------------------

/** The first thing wrong with a rules version, naming its file, or null. */
export interface RulesProblem {
  readonly path: string;
  readonly reason: string;
}

function sha256Hex(text: string): string {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

/** One line per file, `<path>\0<size>\0<sha256>`, sorted by path: what a version is hashed over and its record holds. */
export function rulesLinesOf(files: readonly TreeFile[]): string[] {
  const lines = files.map((file) => {
    const rel = file.path.startsWith(RULES_PREFIX) ? file.path.slice(RULES_PREFIX.length) : file.path;
    return { rel, line: `${rel}\0${String(Buffer.byteLength(file.text, 'utf8'))}\0${sha256Hex(file.text)}` };
  });
  lines.sort((a, b) => byteOrder(a.rel, b.rel));
  return lines.map((l) => l.line);
}

/** A rules version's id (D6): 64 lowercase hex. */
export function rulesVersionOf(files: readonly TreeFile[]): string {
  const body = rulesLinesOf(files)
    .map((line) => `${line}\n`)
    .join('');
  return sha256Hex(`${RULES_VERSION_ALGORITHM}\n${body}`);
}

/**
 * The first file that keeps `files` from being a version, with its reason
 * word, or null when it is one (D6). Every path is a path in the hub's tree,
 * `rules/…`. Reasons: `place` (not under `rules/`), `name` (a component outside
 * the grammar or led by `.`), `long` (over 512 bytes), `same` (a path twice),
 * `size` (over 262,144 bytes), `text` (a character `visibleTextRefusal`
 * refuses), `count` (the 257th file), `total` (past 4 MiB), `case` (equal to
 * another path case-folded at some depth), `clash` (a file where a folder is).
 */
export function rulesProblem(files: readonly TreeFile[]): RulesProblem | null {
  const sorted = [...files].sort((a, b) => byteOrder(String(a.path), String(b.path)));
  const seen = new Set<string>();
  let total = 0;
  for (let i = 0; i < sorted.length; i += 1) {
    const file = sorted[i];
    if (file === undefined) continue;
    const path = String(file.path);
    if (!path.startsWith(RULES_PREFIX)) return { path, reason: 'place' };
    const rel = path.slice(RULES_PREFIX.length);
    if (rel.length === 0) return { path, reason: 'name' };
    for (const part of rel.split('/')) {
      if (!RULES_COMPONENT.test(part) || part.startsWith('.')) return { path, reason: 'name' };
    }
    if (Buffer.byteLength(rel, 'utf8') > RULES_PATH_MAX_BYTES) return { path, reason: 'long' };
    if (seen.has(path)) return { path, reason: 'same' };
    seen.add(path);
    if (typeof file.text !== 'string') return { path, reason: 'text' };
    const bytes = Buffer.byteLength(file.text, 'utf8');
    if (bytes > RULES_FILE_MAX_BYTES) return { path, reason: 'size' };
    // Per character: an empty file is a file, so only a character refusal counts here.
    const refusal = visibleTextRefusal(file.text, { lines: true });
    if (refusal !== null && refusal !== VISIBLE_TEXT_BLANK) return { path, reason: 'text' };
    if (i >= RULES_FILES_MAX) return { path, reason: 'count' };
    total += bytes;
    if (total > RULES_TOTAL_MAX_BYTES) return { path, reason: 'total' };
  }
  // Case and folder clashes, at every depth.
  const folders = new Map<string, string>();
  const names = new Map<string, string>();
  for (const file of sorted) {
    const parts = file.path.split('/');
    for (let depth = 2; depth < parts.length; depth += 1) {
      const folder = parts.slice(0, depth).join('/');
      const folded = folder.toLowerCase();
      const had = folders.get(folded);
      if (had !== undefined && had !== folder) return { path: file.path, reason: 'case' };
      folders.set(folded, folder);
    }
    const folded = file.path.toLowerCase();
    const had = names.get(folded);
    if (had !== undefined && had !== file.path) return { path: file.path, reason: 'case' };
    names.set(folded, file.path);
  }
  for (const [folded, path] of names) {
    if (folders.has(folded)) return { path, reason: 'clash' };
  }
  return null;
}
