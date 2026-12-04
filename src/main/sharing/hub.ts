/**
 * The hub of one shared folder (Phase 379, build/p379/SPEC.md D3, D4, D6, D9,
 * D10): a bare repository under his profile that ONLY THIS MODULE touches,
 * through `runGit`, with plumbing alone. It decides every op of the folder
 * against its tip, composes every file, tree and commit itself, and pages its
 * tree to the second Mac. No peer ever sends it a git object.
 *
 * ## Where it lives, and how it is made
 *
 * `<userData>/gmux/sharing/hubs/<share id>.git`, the hubs folder narrowed to
 * 0700 on every open (`mkdirSync`'s mode touches nothing that exists), through
 * `./disk.ts`, the domain's one door to the disk (the third fix round). It is
 * made by `git init --bare` with `--template=` an empty folder this module makes
 * and removes, so no template hook, `info/exclude` or description of the
 * person's `init.templateDir` lands in it, `--object-format=sha1` so a tip is
 * always 40 hex whatever `init.defaultObjectFormat` says, and
 * `--initial-branch=main`. Its first commit holds his Mac's member file, so the
 * hub always has a tip and his Mac is a member a note can reach.
 *
 * ## Every git call, and nothing else (D3)
 *
 * Every call is `runGit(<hubs folder>, [...HUB_GIT_ARGS, --git-dir=<hub>, <verb>,
 * …])`, made in ONE place (`Hub.git`), and `<verb>` is one of
 * {@link HUB_GIT_VERBS}: `init`, `hash-object`, `mktree`, `commit-tree`,
 * `update-ref`, `rev-parse`, `ls-tree`, `cat-file`, `diff-tree`, `merge-base`.
 * NEVER `fetch`, `clone`, `push`, `bundle`, `index-pack`, `unpack-objects`,
 * `receive-pack`, `upload-pack`, `checkout`, `add`, `commit` or `gc`: no pack
 * from a peer means no delta bomb (attack-hub's 903 bytes that made git build a
 * 256 MiB blob before any check). `HUB_GIT_ARGS` turns off what a global or a
 * repository setting could make git run: `core.hooksPath=/dev/null` (so
 * `update-ref`'s `reference-transaction` hook and every other hook find
 * nothing), `core.fsmonitor=false`, no automatic `gc` or maintenance, no CRLF
 * filter, no signing, and an identity so `commit-tree` needs none of the
 * person's. `--git-dir` is Phase 379's own addition beside it: a hub found by
 * its working folder is refused by a global `safe.bareRepository=explicit`, and
 * an inherited `GIT_DIR` would point the call elsewhere. There is NO INDEX
 * (`mktree` builds every tree from what this module holds), and NO
 * ENVIRONMENT VARIABLE IS SET OR CHANGED here: `runGit` has no env option and
 * this module never writes `process.env` (attack-hub: `GIT_INDEX_FILE` set on
 * `process.env` leaked into 51 of 124 project reads).
 *
 * ## One queue, then a compare-and-swap (D4)
 *
 * Every change (an op, the rules snapshot, the project file) runs on ONE queue
 * per hub, one at a time, decided against the tip this module holds by the pure
 * holder rule (`decideHubOp` in `./state-files.ts`): exactly one of two takes of
 * a key is `done`. The commit is `commit-tree -p <tip>`, then
 * `update-ref refs/heads/main <new> <tip>` as the SECOND guard: if the ref moved
 * underneath, the tip is read again and the op decided once more; a second loss
 * answers `refused busy`, which is never kept, so a retry goes on. A refused op
 * makes no commit. One `Hub` object per hub path in this process
 * (`Hub.open` hands back the one already open), so there is one queue.
 *
 * ## The ledger (D4, D8)
 *
 * A re-sent op with the same write id from the same member answers its first
 * answer with no second commit, for 120 s. Every commit's message carries its
 * op, its time, its member, its write id and its answer, and `Hub.open` reads
 * back the commits of the last 120 s, so a spool request run again after his
 * own Mac restarted is answered once too, not only one the second Mac re-sent.
 *
 * ## Pages (D9, D10)
 *
 * `page(since, after)` answers the files that changed since `since` (by
 * `diff-tree`), or the whole tree, in path order, at most
 * `PEER_PULL_PAGE_BYTES` of JSON a page (so at most that much file text, and
 * under 2 MiB whatever the escapes). `since` is used only when it is exactly 40
 * lowercase hex naming a commit the hub holds (`rev-parse --verify
 * <since>^{commit}` after the check) that is an ancestor of the tip within
 * 1,000 commits; otherwise the whole tree is answered. `after` is used only when
 * it is a path D5 or D6 accepts; otherwise the page starts at the first file. So
 * no peer string reaches a git argument unchecked. Every page answers the tip at
 * that moment: a member whose pages answer different tips starts again.
 *
 * Phase 379 builds what nothing before it did; it changes no other module.
 */

import { createHash, randomBytes } from 'node:crypto';
import { isAbsolute, join, resolve } from 'node:path';
import { runGit, type GitResult } from '../git/exec';
import { getLog } from '../log';
import { PEER_PULL_PAGE_BYTES } from '../pocket/door/limits';
import { kindAt, ownFolder, ownRemove, ownTempFolder } from './disk';
import {
  COMMIT_ID,
  HUB_OP_MAX_BYTES,
  MEMBER_ID,
  PROJECT_NAME_MAX,
  PROJECT_PATH,
  RULES_PREFIX,
  WRITE_ID,
  decideHubOp,
  hubOpBytes,
  hubOpOf,
  isBranchName,
  isTreePath,
  memberPathOf,
  memberText,
  projectRemoteOf,
  projectText,
  rulesProblem,
  rulesVersionOf,
  stateLimitAfter,
  type HubOp,
  type HubRefusal,
  type TreeFile
} from './state-files';
import { visibleTextRefusal } from '@shared/visible-text';

const hubLog = getLog('sharing');

// ---------------------------------------------------------------------------
// The git call's fixed head
// ---------------------------------------------------------------------------

/** What every git call of the hub begins with (D3). */
export const HUB_GIT_ARGS: readonly string[] = Object.freeze([
  '--no-pager',
  '-c',
  'core.hooksPath=/dev/null',
  '-c',
  'core.fsmonitor=false',
  '-c',
  'gc.auto=0',
  '-c',
  'maintenance.auto=false',
  '-c',
  'core.autocrlf=false',
  '-c',
  'commit.gpgSign=false',
  '-c',
  'user.name=Tortie',
  '-c',
  'user.email=tortie@invalid'
]);

/** The only git verbs the hub runs (D3). */
export const HUB_GIT_VERBS = Object.freeze([
  'init',
  'hash-object',
  'mktree',
  'commit-tree',
  'update-ref',
  'rev-parse',
  'ls-tree',
  'cat-file',
  'diff-tree',
  'merge-base'
] as const);
export type HubGitVerb = (typeof HUB_GIT_VERBS)[number];

/** The one ref the hub keeps. */
export const HUB_REF = 'refs/heads/main';
/** How long a write id's first answer is kept, per member. */
export const HUB_LEDGER_MS = 120_000;
/** A pull's `since` further back than this answers the whole tree. */
export const HUB_ANCESTOR_DEPTH = 1_000;
/**
 * THE FIX ROUND (lens B): ops that LAND, per member, held to a bucket of this
 * many that fills by one every {@link HUB_MEMBER_OP_EVERY_MS}. Past it an op
 * answers `refused busy` and lands nothing. Every landed op is a commit the hub
 * keeps (no gc, pack or prune runs here, D3): 3 loose files an op, about 12 KB
 * on disk with an empty state and about 24 KB with a full one (1,020 claims;
 * the reverify, allocated bytes), so a Mac, or a looping agent on it, that took
 * and freed at the hub's own pace grew it by about 29 GB a day (the attack
 * lens's measure); held here it grows by at most about 2 GB on disk and about
 * 260,000 files a day per member at a full state (restated by the second fix
 * round from the reverify's measure; the first fix round's "about 1 GB" took an
 * op's cost with a small state), and a refused op (held, not yours, unknown,
 * limit) costs no commit and no token. The burst holds the probe's 200-round
 * race and a person's busy hour of takes.
 */
export const HUB_MEMBER_OPS_BURST = 600;
export const HUB_MEMBER_OP_EVERY_MS = 1_000;

const ZERO_COMMIT = '0'.repeat(40);
const EMPTY_TREE = '4b825dc642cb6eb9a060e54bf8d69288fbee4904';
const SHARE_ID = /^[0-9a-f]{32}$/;
const RECOVER_CHUNK = 64;
const RECOVER_MAX = 512;
const BLOB_WRITES_AT_ONCE = 8;
const OP_KINDS = new Set(['take', 'stage', 'free', 'note', 'done', 'setup']);

// ---------------------------------------------------------------------------
// The answers
// ---------------------------------------------------------------------------

/** What an op is answered (D4, §7.4). */
export interface HubAnswer {
  op: HubOp['op'];
  write: string;
  outcome: 'done' | 'refused';
  reason: null | HubRefusal;
  /** The claim's member (a take, a stage, a free) or the note's sender (a done), when there is one. */
  holder: string | null;
  /** That claim's or note's `since`. */
  since: number | null;
  /** The hub's tip after the op. */
  tip: string;
}

/** One page of the hub's tree (D9). `text` is null for a file deleted since `base`. */
export interface HubPage {
  tip: string;
  /** The `since` the page was answered against, or null when it is the whole tree. */
  base: string | null;
  files: { path: string; text: string | null }[];
  /** The path the next page starts after, or null when this was the last. */
  next: string | null;
}

export interface HubOptions {
  /** The hub's clock (ms). Every `since` and the ledger read it. */
  now?: () => number;
  /** Tests only: a smaller bucket than {@link HUB_MEMBER_OPS_BURST} (the fix round). */
  opsBurst?: number;
}

interface HubFile {
  readonly sha: string;
  readonly text: string;
}

interface Snapshot {
  readonly tip: string;
  readonly files: ReadonlyMap<string, HubFile>;
  readonly texts: ReadonlyMap<string, string>;
  /** Every folder of the tree but the root, path → tree id. */
  readonly trees: ReadonlyMap<string, string>;
}

interface TreeEntry {
  readonly type: 'blob' | 'tree';
  readonly sha: string;
  readonly name: string;
}

interface TreeWrite {
  readonly entries: readonly TreeEntry[];
  readonly sha: string;
}

/** The hub's path for a share. */
export function hubPathOf(dir: string, shareId: string): string {
  return join(resolve(dir), `${shareId}.git`);
}

function byteOrder(a: string, b: string): number {
  return Buffer.compare(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
}

function sha1Hex(...parts: Buffer[]): string {
  const hash = createHash('sha1');
  for (const part of parts) hash.update(part);
  return hash.digest('hex');
}

/** A blob's id as git computes it, so a write is checked rather than trusted. */
function blobIdOf(text: string): string {
  const body = Buffer.from(text, 'utf8');
  return sha1Hex(Buffer.from(`blob ${String(body.length)}\0`), body);
}

/** A tree's id as git computes it, entries in git's order (a folder sorts as its name and `/`). */
function treeIdOf(entries: readonly TreeEntry[]): string {
  const sorted = [...entries].sort((a, b) =>
    byteOrder(a.type === 'tree' ? `${a.name}/` : a.name, b.type === 'tree' ? `${b.name}/` : b.name)
  );
  const body = Buffer.concat(
    sorted.flatMap((e) => [Buffer.from(`${e.type === 'tree' ? '40000' : '100644'} ${e.name}\0`, 'utf8'), Buffer.from(e.sha, 'hex')])
  );
  return sha1Hex(Buffer.from(`tree ${String(body.length)}\0`), body);
}

const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

/** A commit's message: `<kind> <at> <member> <write> <holder> <since> <extra>`, `-` for none. */
function messageOf(kind: string, at: number, member: string, write: string | null, holder: string | null, since: number | null, extra: string | null): string {
  return [kind, String(at), member, write ?? '-', holder ?? '-', since === null ? '-' : String(since), extra ?? '-'].join(' ');
}

interface ReadMessage {
  kind: string;
  at: number;
  member: string;
  write: string | null;
  holder: string | null;
  since: number | null;
}

function readMessage(text: string): ReadMessage | null {
  const parts = text.trim().split(' ');
  if (parts.length !== 7) return null;
  const [kind, at, member, write, holder, since] = parts;
  if (kind === undefined || at === undefined || member === undefined || write === undefined || holder === undefined || since === undefined) return null;
  if (!/^[0-9]{1,16}$/.test(at) || !MEMBER_ID.test(member)) return null;
  if (write !== '-' && !WRITE_ID.test(write)) return null;
  if (holder !== '-' && !MEMBER_ID.test(holder)) return null;
  if (since !== '-' && !/^[0-9]{1,16}$/.test(since)) return null;
  return {
    kind,
    at: Number(at),
    member,
    write: write === '-' ? null : write,
    holder: holder === '-' ? null : holder,
    since: since === '-' ? null : Number(since)
  };
}

/** `cat-file --batch`'s answer, object by object; `null` for a name it reported missing. */
function readBatch(out: Buffer): ({ sha: string; type: string; body: Buffer } | null)[] {
  const objects: ({ sha: string; type: string; body: Buffer } | null)[] = [];
  let at = 0;
  while (at < out.length) {
    const end = out.indexOf(0x0a, at);
    if (end === -1) break;
    const header = out.subarray(at, end).toString('utf8').split(' ');
    at = end + 1;
    if (header.length === 2 && header[1] === 'missing') {
      objects.push(null);
      continue;
    }
    const [sha, type, size] = header;
    const length = Number(size);
    if (sha === undefined || type === undefined || !Number.isSafeInteger(length) || length < 0 || at + length > out.length) {
      throw new Error('hub: cat-file answered something it should not');
    }
    objects.push({ sha, type, body: out.subarray(at, at + length) });
    at += length + 1;
  }
  return objects;
}

// ---------------------------------------------------------------------------
// The hub
// ---------------------------------------------------------------------------

export class Hub {
  private static readonly opened = new Map<string, Promise<Hub>>();

  /**
   * Open the hub of `shareId` in the hubs folder `dir` (`<userData>/gmux/sharing/hubs`),
   * making it when absent. `ownerMember` is his Mac's member id. The same path
   * answers the same `Hub` for as long as this process keeps it open.
   */
  static open(shareId: string, dir: string, ownerMember: string, options: HubOptions = {}): Promise<Hub> {
    if (!SHARE_ID.test(shareId)) return Promise.reject(new TypeError('hub: a share id is 32 lowercase hex'));
    if (!MEMBER_ID.test(ownerMember)) return Promise.reject(new TypeError('hub: a member id is 12 lowercase hex'));
    if (typeof dir !== 'string' || !isAbsolute(dir)) return Promise.reject(new TypeError('hub: the hubs folder is an absolute path'));
    const path = hubPathOf(dir, shareId);
    const open = Hub.opened.get(path);
    if (open !== undefined) return open;
    const opening = Hub.make(path, resolve(dir), shareId, ownerMember, options.now ?? Date.now, options.opsBurst ?? HUB_MEMBER_OPS_BURST).catch((err: unknown) => {
      Hub.opened.delete(path);
      throw err;
    });
    Hub.opened.set(path, opening);
    return opening;
  }

  private static async make(path: string, dir: string, shareId: string, owner: string, now: () => number, burst: number): Promise<Hub> {
    // The hubs folder made 0700 and narrowed every time, through the domain's one door (`./disk.ts`).
    if (ownFolder(dir) === null) throw new Error('hub: its folder could not be made');
    const hub = new Hub(path, dir, shareId, owner, now, burst);
    let made = false;
    const kind = kindAt(path);
    if (kind === 'none') {
      await hub.init();
      made = true;
    } else if (kind !== 'folder') {
      throw new Error('hub: its path is not a folder');
    }
    const loaded = await hub.load();
    hub.snap = loaded ?? (await hub.firstCommit());
    if (!made) await hub.recoverLedger();
    return hub;
  }

  readonly path: string;
  readonly shareId: string;
  readonly ownerMember: string;
  private readonly dir: string;
  private readonly now: () => number;
  /** The bucket's size: {@link HUB_MEMBER_OPS_BURST}, smaller only in a test. */
  private readonly burst: number;
  private snap: Snapshot = { tip: ZERO_COMMIT, files: new Map(), texts: new Map(), trees: new Map() };
  private queue: Promise<unknown> = Promise.resolve();
  private readonly ledger = new Map<string, { at: number; answer: HubAnswer }>();
  /** Each member's ops left to land, and when it was last filled (the fix round; {@link HUB_MEMBER_OPS_BURST}). */
  private readonly buckets = new Map<string, { tokens: number; at: number }>();
  private readonly listeners = new Set<(tip: string) => void>();
  private closed = false;

  /** A member's bucket, filled for the time since it was last asked. */
  private bucketOf(member: string, at: number): { tokens: number; at: number } {
    const kept = this.buckets.get(member);
    if (kept === undefined) {
      const fresh = { tokens: this.burst, at };
      this.buckets.set(member, fresh);
      return fresh;
    }
    const filled = Math.floor(Math.max(0, at - kept.at) / HUB_MEMBER_OP_EVERY_MS);
    if (filled > 0) {
      kept.tokens = Math.min(this.burst, kept.tokens + filled);
      kept.at += filled * HUB_MEMBER_OP_EVERY_MS;
    }
    if (kept.tokens >= this.burst) kept.at = at;
    return kept;
  }

  private constructor(path: string, dir: string, shareId: string, owner: string, now: () => number, burst: number) {
    this.burst = Number.isSafeInteger(burst) && burst >= 1 && burst <= HUB_MEMBER_OPS_BURST ? burst : HUB_MEMBER_OPS_BURST;
    this.path = path;
    this.dir = dir;
    this.shareId = shareId;
    this.ownerMember = owner;
    this.now = now;
  }

  // -------------------------------------------------------------------------
  // The one git call site
  // -------------------------------------------------------------------------

  private git(verb: HubGitVerb, args: readonly string[], options: { stdin?: string } = {}): Promise<GitResult> {
    if (!(HUB_GIT_VERBS as readonly string[]).includes(verb)) {
      return Promise.reject(new Error('hub: a git verb outside its list'));
    }
    return runGit(this.dir, [...HUB_GIT_ARGS, `--git-dir=${this.path}`, verb, ...args], options);
  }

  private async gitOk(verb: HubGitVerb, args: readonly string[], options: { stdin?: string } = {}): Promise<Buffer> {
    const result = await this.git(verb, args, options);
    if (result.code !== 0) throw new Error(`hub: git ${verb} failed`);
    return result.stdout;
  }

  // -------------------------------------------------------------------------
  // Reading
  // -------------------------------------------------------------------------

  private async init(): Promise<void> {
    const template = ownTempFolder(this.dir, '.template-');
    try {
      await this.gitOk('init', ['--bare', '--quiet', `--template=${template}`, '--object-format=sha1', '--initial-branch=main']);
    } finally {
      ownRemove(template);
    }
  }

  /** The tip as the ref holds it, or null when the hub has no commit yet. */
  private async readTip(): Promise<string | null> {
    const result = await this.git('rev-parse', ['--verify', '--quiet', `${HUB_REF}^{commit}`]);
    if (result.code !== 0) return null;
    const tip = result.stdout.toString('utf8').trim();
    if (!COMMIT_ID.test(tip)) throw new Error('hub: its tip did not read');
    return tip;
  }

  /** A commit's files (100644 blobs only, UTF-8 only) and, when asked, its folders' tree ids. */
  private async readTree(commit: string, withTrees: boolean): Promise<{ files: Map<string, HubFile>; trees: Map<string, string> }> {
    const listing = await this.gitOk('ls-tree', ['-r', ...(withTrees ? ['-t'] : []), '-z', '-l', commit]);
    const trees = new Map<string, string>();
    const blobs: { path: string; sha: string }[] = [];
    let foreign = 0;
    for (const record of listing.toString('utf8').split('\0')) {
      if (record.length === 0) continue;
      const tab = record.indexOf('\t');
      if (tab === -1) continue;
      const [mode, type, sha] = record.slice(0, tab).split(/ +/);
      const path = record.slice(tab + 1);
      if (type === 'tree' && sha !== undefined) {
        trees.set(path, sha);
      } else if (type === 'blob' && mode === '100644' && sha !== undefined) {
        blobs.push({ path, sha });
      } else {
        foreign += 1;
      }
    }
    const files = new Map<string, HubFile>();
    if (blobs.length > 0) {
      const out = await this.gitOk('cat-file', ['--batch'], { stdin: `${blobs.map((b) => b.sha).join('\n')}\n` });
      const objects = readBatch(out);
      blobs.forEach((blob, i) => {
        const object = objects[i];
        if (object === null || object === undefined || object.type !== 'blob') {
          foreign += 1;
          return;
        }
        try {
          files.set(blob.path, { sha: blob.sha, text: decoder.decode(object.body) });
        } catch {
          foreign += 1;
        }
      });
    }
    if (foreign > 0) hubLog.warn('the hub holds entries it never writes', { count: foreign });
    return { files, trees };
  }

  private snapshotOf(tip: string, files: Map<string, HubFile>, trees: Map<string, string>): Snapshot {
    const texts = new Map<string, string>();
    for (const [path, file] of files) texts.set(path, file.text);
    return { tip, files, texts, trees };
  }

  private async load(): Promise<Snapshot | null> {
    const tip = await this.readTip();
    if (tip === null) return null;
    const { files, trees } = await this.readTree(tip, true);
    return this.snapshotOf(tip, files, trees);
  }

  /** Read the ref again: the guard lost, so something moved it, and the next decision is against what it holds. */
  private async reload(): Promise<void> {
    const loaded = await this.load();
    if (loaded === null) throw new Error('hub: its ref is gone');
    const moved = loaded.tip !== this.snap.tip;
    this.snap = loaded;
    if (moved) this.emit(loaded.tip);
  }

  /** The commits of the last 120 s, read back into the ledger (the header's reason). */
  private async recoverLedger(): Promise<void> {
    const cutoff = this.now() - HUB_LEDGER_MS;
    const tip = this.snap.tip;
    for (let offset = 0; offset < RECOVER_MAX; offset += RECOVER_CHUNK) {
      const names: string[] = [];
      for (let k = offset; k < offset + RECOVER_CHUNK; k += 1) names.push(`${tip}~${String(k)}`);
      const objects = readBatch(await this.gitOk('cat-file', ['--batch'], { stdin: `${names.join('\n')}\n` }));
      for (const object of objects) {
        if (object === null || object.type !== 'commit') return;
        const text = object.body.toString('utf8');
        const blank = text.indexOf('\n\n');
        if (blank === -1) return;
        const message = readMessage(text.slice(blank + 2));
        if (message === null || message.at < cutoff) return;
        if (OP_KINDS.has(message.kind) && message.write !== null) {
          const key = `${message.member}:${message.write}`;
          if (!this.ledger.has(key)) {
            this.ledger.set(key, {
              at: message.at,
              answer: {
                op: message.kind as HubOp['op'],
                write: message.write,
                outcome: 'done',
                reason: null,
                holder: message.holder,
                since: message.since,
                tip: object.sha
              }
            });
          }
        }
      }
      if (objects.length < RECOVER_CHUNK) return;
    }
  }

  // -------------------------------------------------------------------------
  // Writing
  // -------------------------------------------------------------------------

  private async writeBlobs(texts: readonly string[], known: ReadonlySet<string>): Promise<string[]> {
    const ids = texts.map(blobIdOf);
    const missing = [...new Set(texts.filter((_, i) => !known.has(ids[i] ?? '')))];
    for (let i = 0; i < missing.length; i += BLOB_WRITES_AT_ONCE) {
      await Promise.all(
        missing.slice(i, i + BLOB_WRITES_AT_ONCE).map(async (text) => {
          const written = (await this.gitOk('hash-object', ['-w', '--stdin', '--no-filters'], { stdin: text })).toString('utf8').trim();
          if (written !== blobIdOf(text)) throw new Error('hub: a blob was written as something else');
        })
      );
    }
    return ids;
  }

  private async writeTrees(writes: readonly TreeWrite[]): Promise<void> {
    if (writes.length === 0) return;
    const input = writes.map((w) => w.entries.map((e) => `${e.type === 'tree' ? '040000' : '100644'} ${e.type} ${e.sha}\t${e.name}\0`).join('')).join('\0');
    const out = (await this.gitOk('mktree', ['-z', '--batch'], { stdin: input })).toString('utf8').trim().split('\n');
    if (out.length !== writes.length || writes.some((w, i) => w.sha !== out[i])) throw new Error('hub: a tree was written as something else');
  }

  /**
   * Compose and land one commit over `snap`: its blobs, its folders' trees (one
   * `mktree --batch`), the commit, then the compare-and-swap. Answers the new
   * snapshot, or null when the ref was not at `snap.tip` any more.
   */
  private async commit(snap: Snapshot | null, changes: ReadonlyMap<string, string | null>, message: string): Promise<Snapshot | null> {
    const files = new Map(snap?.files ?? []);
    const written = [...changes].filter((c): c is [string, string] => c[1] !== null);
    const known = new Set([...files.values()].map((f) => f.sha));
    const ids = await this.writeBlobs(
      written.map(([, text]) => text),
      known
    );
    for (const [path, text] of changes) if (text === null) files.delete(path);
    written.forEach(([path, text], i) => files.set(path, { sha: ids[i] ?? '', text }));

    // Every folder above a changed path is written again, deepest first; the rest keep their ids.
    const touched = new Set<string>(['']);
    for (const path of changes.keys()) {
      for (let cut = path.lastIndexOf('/'); cut > 0; cut = path.lastIndexOf('/', cut - 1)) touched.add(path.slice(0, cut));
    }
    const childFiles = new Map<string, TreeEntry[]>();
    const childFolders = new Map<string, Set<string>>();
    for (const [path, file] of files) {
      const parts = path.split('/');
      for (let depth = 0; depth < parts.length; depth += 1) {
        const folder = parts.slice(0, depth).join('/');
        const name = parts[depth] ?? '';
        if (depth === parts.length - 1) {
          const list = childFiles.get(folder) ?? [];
          list.push({ type: 'blob', sha: file.sha, name });
          childFiles.set(folder, list);
        } else {
          const set = childFolders.get(folder) ?? new Set<string>();
          set.add(name);
          childFolders.set(folder, set);
        }
      }
    }
    const trees = new Map(snap?.trees ?? []);
    const writes: TreeWrite[] = [];
    let root = EMPTY_TREE;
    const order = [...touched].sort((a, b) => (b === '' ? 0 : b.split('/').length) - (a === '' ? 0 : a.split('/').length));
    for (const folder of order) {
      const entries: TreeEntry[] = [...(childFiles.get(folder) ?? [])];
      for (const name of childFolders.get(folder) ?? []) {
        const id = trees.get(folder === '' ? name : `${folder}/${name}`);
        if (id === undefined) throw new Error('hub: a folder with no tree');
        entries.push({ type: 'tree', sha: id, name });
      }
      if (entries.length === 0) {
        trees.delete(folder);
        continue;
      }
      const sha = treeIdOf(entries);
      if (folder === '') root = sha;
      else trees.set(folder, sha);
      writes.push({ entries, sha });
    }
    await this.writeTrees(writes);
    if (root === EMPTY_TREE) await this.gitOk('mktree', ['-z'], { stdin: '' });

    const parent = snap === null ? null : snap.tip;
    const commit = (await this.gitOk('commit-tree', [root, ...(parent === null ? [] : ['-p', parent]), '-m', message])).toString('utf8').trim();
    if (!COMMIT_ID.test(commit)) throw new Error('hub: commit-tree answered something it should not');
    const swap = await this.git('update-ref', [HUB_REF, commit, parent ?? ZERO_COMMIT]);
    if (swap.code !== 0) return null;
    return this.snapshotOf(commit, files, trees);
  }

  private async firstCommit(): Promise<Snapshot> {
    const at = this.now();
    const changes = new Map([[memberPathOf(this.ownerMember), memberText({ member: this.ownerMember, setup: null, since: at })]]);
    const landed = await this.commit(null, changes, messageOf('hub', at, this.ownerMember, null, null, null, null));
    if (landed !== null) return landed;
    const loaded = await this.load();
    if (loaded === null) throw new Error('hub: its first commit did not land');
    return loaded;
  }

  private emit(tip: string): void {
    for (const listener of [...this.listeners]) {
      try {
        listener(tip);
      } catch {
        hubLog.warn('a listener of the hub failed');
      }
    }
  }

  /** Land a change composed against the tip; once more against a tip read again if the guard lost. */
  private async land(compose: (snap: Snapshot) => { changes: ReadonlyMap<string, string | null>; message: string } | null): Promise<Snapshot | 'unchanged' | 'lost'> {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const snap = this.snap;
      const change = compose(snap);
      if (change === null || change.changes.size === 0) return 'unchanged';
      const landed = await this.commit(snap, change.changes, change.message);
      if (landed !== null) {
        this.snap = landed;
        this.emit(landed.tip);
        return landed;
      }
      await this.reload();
    }
    return 'lost';
  }

  private enqueue<T>(task: () => Promise<T>): Promise<T> {
    const run = this.queue.then(task, task);
    this.queue = run.then(
      () => undefined,
      () => undefined
    );
    return run;
  }

  // -------------------------------------------------------------------------
  // The surface (§7.4)
  // -------------------------------------------------------------------------

  /** The tip this hub holds. */
  tip(): string | null {
    return this.snap.tip === ZERO_COMMIT ? null : this.snap.tip;
  }

  /**
   * Decide one op as `member` (the device the door verified, or his Mac's own),
   * under the write id `write`, by the holder rule against the tip.
   */
  propose(op: HubOp, member: string, write: string): Promise<HubAnswer> {
    const checked = hubOpOf(op);
    if (checked === null || !MEMBER_ID.test(member) || !WRITE_ID.test(write)) {
      return Promise.reject(new TypeError('hub: a propose outside its grammar'));
    }
    return this.enqueue(async () => {
      const answer = (reason: HubRefusal | null, holder: string | null, since: number | null): HubAnswer => ({
        op: checked.op,
        write,
        outcome: reason === null ? 'done' : 'refused',
        reason,
        holder,
        since,
        tip: this.snap.tip
      });
      if (this.closed) return answer('busy', null, null);
      const at = this.now();
      for (const [key, kept] of this.ledger) if (kept.at < at - HUB_LEDGER_MS) this.ledger.delete(key);
      const key = `${member}:${write}`;
      const kept = this.ledger.get(key);
      if (kept !== undefined) return kept.answer;

      let result: HubAnswer;
      const bucket = this.bucketOf(member, at);
      if (hubOpBytes(checked) > HUB_OP_MAX_BYTES) {
        result = answer('limit', null, null);
      } else if (bucket.tokens < 1) {
        // THE FIX ROUND (lens B): this member landed its burst; busy, never ledgered, so the same write may
        // land once the bucket fills.
        result = answer('busy', null, null);
      } else {
        let decided: { reason: HubRefusal | null; holder: string | null; since: number | null } = { reason: 'busy', holder: null, since: null };
        try {
          const landed = await this.land((snap) => {
            const decision = decideHubOp(snap.texts, checked, member, this.ownerMember, at, () => randomBytes(2).toString('hex'));
            decided = { reason: decision.reason, holder: decision.holder, since: decision.since };
            if (decision.outcome === 'refused') return null;
            if (stateLimitAfter(snap.texts, decision.changes) !== null) {
              decided = { reason: 'limit', holder: null, since: null };
              return null;
            }
            return { changes: decision.changes, message: messageOf(checked.op, at, member, write, decision.holder, decision.since, 'key' in checked ? checked.key : null) };
          });
          if (landed === 'lost') decided = { reason: 'busy', holder: null, since: null };
          // Only a commit is charged: a refused op made none (the fix round).
          else if (landed !== 'unchanged') bucket.tokens -= 1;
        } catch (err) {
          hubLog.warn('the hub could not land an op', { word: err instanceof Error && err.message.startsWith('hub:') ? 'git' : 'error' });
          decided = { reason: 'busy', holder: null, since: null };
        }
        result = answer(decided.reason, decided.holder, decided.since);
      }
      if (result.reason !== 'busy') this.ledger.set(key, { at, answer: result });
      return result;
    });
  }

  /**
   * His rules folder's files as ONE version (D6), all or nothing: a version
   * with one bad file makes no commit and answers that file and its reason.
   * Every path is `rules/<path in his rules folder>`.
   */
  setRules(files: readonly TreeFile[]): Promise<{ tip: string } | { refusal: string }> {
    return this.enqueue(async () => {
      const problem = rulesProblem(files);
      if (problem !== null) return { refusal: `${problem.path}: ${problem.reason}` };
      if (this.closed) return { refusal: 'busy' };
      const version = rulesVersionOf(files);
      const landed = await this.land((snap) => {
        const wanted = new Map(files.map((f) => [f.path, f.text]));
        const changes = new Map<string, string | null>();
        for (const path of snap.texts.keys()) if (path.startsWith(RULES_PREFIX) && !wanted.has(path)) changes.set(path, null);
        for (const [path, text] of wanted) if (snap.texts.get(path) !== text) changes.set(path, text);
        return { changes, message: messageOf('rules', this.now(), this.ownerMember, null, null, null, version) };
      });
      if (landed === 'lost') return { refusal: 'busy' };
      return { tip: this.snap.tip };
    });
  }

  /** His Mac's project file (D5): the name, the https remote with no credential, and the branch. */
  setProject(project: { name: string; remote: string | null; branch: string | null }): Promise<{ tip: string }> {
    const name = project?.name;
    if (typeof name !== 'string' || visibleTextRefusal(name, { max: PROJECT_NAME_MAX }) !== null) {
      return Promise.reject(new TypeError('hub: a project name outside its rule'));
    }
    const remote = project.remote === null ? null : typeof project.remote === 'string' ? projectRemoteOf(project.remote) : null;
    if (project.remote !== null && remote === null) return Promise.reject(new TypeError('hub: a remote that is not https'));
    if (project.branch !== null && !isBranchName(project.branch)) return Promise.reject(new TypeError('hub: a branch outside its rule'));
    const text = projectText({ branch: project.branch, member: this.ownerMember, name, remote });
    return this.enqueue(async () => {
      if (this.closed) throw new Error('hub: closed');
      const landed = await this.land((snap) => {
        if (snap.texts.get(PROJECT_PATH) === text) return null;
        const changes = new Map<string, string | null>([[PROJECT_PATH, text]]);
        const own = memberPathOf(this.ownerMember);
        if (!snap.texts.has(own)) changes.set(own, memberText({ member: this.ownerMember, setup: null, since: this.now() }));
        return { changes, message: messageOf('project', this.now(), this.ownerMember, null, null, null, null) };
      });
      if (landed === 'lost') throw new Error('hub: its guard was lost twice');
      return { tip: this.snap.tip };
    });
  }

  /** Every file of the tree at `at` (default the tip), in path order. */
  async tree(at?: string): Promise<TreeFile[]> {
    const snap = this.snap;
    let files: ReadonlyMap<string, HubFile> = snap.files;
    if (at !== undefined && at !== snap.tip) {
      if (typeof at !== 'string' || !COMMIT_ID.test(at)) throw new TypeError('hub: a commit is 40 lowercase hex');
      const exists = await this.git('rev-parse', ['--verify', '--quiet', `${at}^{commit}`]);
      if (exists.code !== 0) throw new Error('hub: no such commit');
      files = (await this.readTree(at, false)).files;
    }
    return [...files].map(([path, file]) => ({ path, text: file.text })).sort((a, b) => byteOrder(a.path, b.path));
  }

  /** The `since` a page may be answered against, or null for the whole tree (the header's rule). */
  private async baseFor(tip: string, since: string | null): Promise<string | null> {
    if (typeof since !== 'string' || !COMMIT_ID.test(since)) return null;
    if (since === tip) return since;
    const exists = await this.git('rev-parse', ['--verify', '--quiet', `${since}^{commit}`]);
    if (exists.code !== 0) return null;
    const ancestor = await this.git('merge-base', ['--is-ancestor', since, tip]);
    if (ancestor.code !== 0) return null;
    const floor = await this.git('rev-parse', ['--verify', '--quiet', `${tip}~${String(HUB_ANCESTOR_DEPTH)}`]);
    if (floor.code === 0) {
      const floorId = floor.stdout.toString('utf8').trim();
      if (!COMMIT_ID.test(floorId)) return null;
      const within = await this.git('merge-base', ['--is-ancestor', floorId, since]);
      if (within.code !== 0) return null;
    }
    return since;
  }

  /** One page of the tree (D9, D10). */
  async page(since: string | null, after: string | null): Promise<HubPage> {
    const snap = this.snap;
    const base = await this.baseFor(snap.tip, since);
    const from = isTreePath(after) ? after : null;
    let entries: { path: string; text: string | null }[] = [];
    if (base === null) {
      entries = [...snap.files].map(([path, file]) => ({ path, text: file.text }));
    } else if (base !== snap.tip) {
      const diff = (await this.gitOk('diff-tree', ['-r', '-z', '--no-renames', base, snap.tip])).toString('utf8').split('\0');
      for (let i = 0; i + 1 < diff.length; i += 2) {
        const meta = diff[i] ?? '';
        const path = diff[i + 1] ?? '';
        if (!meta.startsWith(':')) break;
        const status = meta.slice(meta.lastIndexOf(' ') + 1);
        if (status === 'D') {
          entries.push({ path, text: null });
        } else {
          const file = snap.files.get(path);
          if (file !== undefined) entries.push({ path, text: file.text });
        }
      }
    }
    entries = entries.filter((e) => isTreePath(e.path)).sort((a, b) => byteOrder(a.path, b.path));
    const files: { path: string; text: string | null }[] = [];
    let bytes = 0;
    let next: string | null = null;
    for (const entry of entries) {
      if (from !== null && byteOrder(entry.path, from) <= 0) continue;
      const size = Buffer.byteLength(JSON.stringify(entry), 'utf8') + 1;
      const last = files[files.length - 1];
      if (last !== undefined && bytes + size > PEER_PULL_PAGE_BYTES) {
        next = last.path;
        break;
      }
      files.push(entry);
      bytes += size;
    }
    return { tip: snap.tip, base, files, next };
  }

  /** Told the new tip after every commit, and after a tip read again moved. */
  onMoved(cb: (tip: string) => void): () => void {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  /** Let go of this hub: no further change lands, and the next `open` of its path makes a new object. */
  close(): void {
    this.closed = true;
    this.listeners.clear();
    Hub.opened.delete(this.path);
  }
}
