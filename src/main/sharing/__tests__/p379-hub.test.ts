/**
 * Phase 379 rows H1 to H14 (build/p379/SPEC.md §9.1): the hub of a shared
 * folder, driven over real bare repositories in a scratch folder, with every
 * git call it makes recorded.
 *
 * The hub's own git reads no config of the person's: GIT_CONFIG_GLOBAL points at
 * an empty scratch file and GIT_CONFIG_NOSYSTEM is set, here in the TEST's own
 * process (the hub never writes `process.env`, which H14 holds). H8 swaps the
 * global file for a hostile one and proves, beside the hub's calls, that the
 * planted hooks DO run for a git call made without the hub's head.
 */

import { execFileSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { RunGitOptions } from '../../git/exec';

const recorded = vi.hoisted(() => ({ calls: [] as string[][] }));

vi.mock('../../git/exec', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../git/exec')>();
  return {
    ...actual,
    runGit: (repo: string, args: string[], options?: RunGitOptions) => {
      recorded.calls.push([...args]);
      return actual.runGit(repo, args, options);
    }
  };
});

import { PEER_PULL_PAGE_BYTES } from '../../pocket/door/limits';
import { HUB_GIT_ARGS, HUB_GIT_VERBS, Hub, hubPathOf, type HubAnswer } from '../hub';
import { readRulesFolder } from '../folder';
import {
  claimText,
  memberIdOf,
  memberText,
  noteText,
  projectText,
  readState,
  rulesVersionOf,
  stateLimitAfter,
  STATE_FILE_MAX_BYTES,
  type HubOp,
  type TreeFile
} from '../state-files';

const OWNER = memberIdOf('owner-signing-key');
const DEVICE = memberIdOf('device-signing-key');
const OTHER = memberIdOf('other-signing-key');

let scratch = '';
let hubs = '';
let emptyConfig = '';
const savedEnv = { GIT_CONFIG_GLOBAL: process.env['GIT_CONFIG_GLOBAL'], GIT_CONFIG_NOSYSTEM: process.env['GIT_CONFIG_NOSYSTEM'] };
let shareSeq = 0;
let writeSeq = 0;

function shareId(): string {
  shareSeq += 1;
  return shareSeq.toString(16).padStart(32, '0');
}
function writeId(): string {
  writeSeq += 1;
  return writeSeq.toString(16).padStart(32, 'a');
}

/** The test's OWN git, with the empty config (the hub is never called through this). */
function git(args: string[], options: { input?: string | Buffer; config?: string } = {}): string {
  return execFileSync('git', args, {
    cwd: scratch,
    input: options.input,
    env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: options.config ?? emptyConfig },
    encoding: 'utf8',
    stdio: ['pipe', 'pipe', 'pipe'],
    maxBuffer: 64 * 1024 * 1024
  });
}

function gitDir(hub: Hub): string[] {
  return ['--git-dir', hub.path];
}

let clock = 1_800_000_000_000;
function now(): number {
  clock += 1_000;
  return clock;
}

async function openHub(id = shareId(), owner = OWNER): Promise<Hub> {
  return Hub.open(id, hubs, owner, { now });
}

beforeAll(() => {
  scratch = mkdtempSync(join(tmpdir(), 'p379-hub-'));
  hubs = join(scratch, 'gmux', 'sharing', 'hubs');
  emptyConfig = join(scratch, 'empty.gitconfig');
  writeFileSync(emptyConfig, '');
  process.env['GIT_CONFIG_GLOBAL'] = emptyConfig;
  process.env['GIT_CONFIG_NOSYSTEM'] = '1';
});

afterAll(() => {
  for (const [key, value] of Object.entries(savedEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  rmSync(scratch, { recursive: true, force: true });
});

describe('Phase 379 hub', () => {
  it('H1 a take on an absent key is done, and again refused held with the holder and since', async () => {
    const hub = await openHub();
    const first = await hub.propose({ op: 'take', key: '555', stage: 'build' }, DEVICE, writeId());
    expect(first).toMatchObject({ op: 'take', outcome: 'done', reason: null, holder: DEVICE });
    expect(first.since).toBeTypeOf('number');
    expect(first.tip).toBe(hub.tip());
    const again = await hub.propose({ op: 'take', key: '555', stage: 'verify' }, OWNER, writeId());
    expect(again).toMatchObject({ outcome: 'refused', reason: 'held', holder: DEVICE, since: first.since, tip: first.tip });
    // The claim the hub holds is the first take's, byte for byte.
    const files = await hub.tree();
    expect(files.find((f) => f.path === 'state/claims/555.json')?.text).toBe(
      claimText({ key: '555', member: DEVICE, since: first.since ?? 0, stage: 'build' })
    );
    hub.close();
  });

  it('H2 200 rounds of two proposers racing one key: exactly one done each round, the history linear', async () => {
    const hub = await openHub();
    for (let round = 0; round < 200; round += 1) {
      const op: HubOp = { op: 'take', key: `r${String(round)}`, stage: 'build' };
      const answers = await Promise.all([hub.propose(op, OWNER, writeId()), hub.propose(op, DEVICE, writeId())]);
      expect(answers.filter((a) => a.outcome === 'done')).toHaveLength(1);
      expect(answers.filter((a) => a.reason === 'held')).toHaveLength(1);
    }
    const tip = hub.tip() ?? '';
    expect(git([...gitDir(hub), 'rev-list', '--count', tip]).trim()).toBe('201');
    expect(git([...gitDir(hub), 'rev-list', '--merges', '--count', tip]).trim()).toBe('0');
    expect(readState(await hub.tree()).claims).toHaveLength(200);
    hub.close();
  }, 240_000);

  it('H3 a stage or free by a non-holder is refused notyours; the owner frees any', async () => {
    const hub = await openHub();
    await hub.propose({ op: 'take', key: 'k1', stage: 'build' }, DEVICE, writeId());
    const tip = hub.tip();
    expect(await hub.propose({ op: 'stage', key: 'k1', stage: 'verify' }, OTHER, writeId())).toMatchObject({
      outcome: 'refused',
      reason: 'notyours',
      holder: DEVICE
    });
    expect(await hub.propose({ op: 'free', key: 'k1' }, OTHER, writeId())).toMatchObject({ outcome: 'refused', reason: 'notyours', holder: DEVICE });
    // The owner may free but not stage another's claim.
    expect(await hub.propose({ op: 'stage', key: 'k1', stage: 'verify' }, OWNER, writeId())).toMatchObject({ reason: 'notyours' });
    expect(hub.tip()).toBe(tip);
    expect(await hub.propose({ op: 'stage', key: 'k1', stage: 'verify' }, DEVICE, writeId())).toMatchObject({ outcome: 'done' });
    expect(await hub.propose({ op: 'free', key: 'k1' }, OWNER, writeId())).toMatchObject({ outcome: 'done', holder: DEVICE });
    expect(readState(await hub.tree()).claims).toHaveLength(0);
    expect(await hub.propose({ op: 'free', key: 'k1' }, OWNER, writeId())).toMatchObject({ outcome: 'refused', reason: 'unknown' });
    hub.close();
  });

  it('H4 the same write id twice is one commit and the same answer, and after a reopen too', async () => {
    const id = shareId();
    const hub = await openHub(id);
    const write = writeId();
    const op: HubOp = { op: 'note', to: OWNER, text: 'May I take 556?' };
    const first = await hub.propose(op, DEVICE, write);
    const count = git([...gitDir(hub), 'rev-list', '--count', first.tip]).trim();
    const second = await hub.propose(op, DEVICE, write);
    expect(second).toStrictEqual(first);
    // A different op under the same write id still answers the first answer: the id names the attempt.
    expect(await hub.propose({ op: 'take', key: 'x', stage: 'build' }, DEVICE, write)).toStrictEqual(first);
    expect(git([...gitDir(hub), 'rev-list', '--count', hub.tip() ?? '']).trim()).toBe(count);
    expect(readState(await hub.tree()).notes).toHaveLength(1);
    // The same write from ANOTHER member is its own write.
    expect((await hub.propose(op, OWNER, write)).outcome).toBe('done');
    // Two copies of one write in flight at once: one commit, one answer (the queue, not only the guard).
    const twin = writeId();
    const tipTwin = hub.tip() ?? '';
    const [x, y] = await Promise.all([hub.propose(op, DEVICE, twin), hub.propose(op, DEVICE, twin)]);
    expect(y).toStrictEqual(x);
    expect(git([...gitDir(hub), 'rev-list', '--count', `${tipTwin}..${hub.tip() ?? ''}`]).trim()).toBe('1');
    const tipBefore = hub.tip();
    hub.close();
    // After a restart the ledger is read back from the commits of the last 120 s.
    const reopened = await openHub(id);
    expect(reopened).not.toBe(hub);
    const third = await reopened.propose(op, DEVICE, write);
    expect(third).toStrictEqual(first);
    expect(reopened.tip()).toBe(tipBefore);
    reopened.close();
  });

  it('H5 a note to an unknown member is refused unknown; done by the sender or the recipient only', async () => {
    const hub = await openHub();
    expect(await hub.propose({ op: 'note', to: DEVICE, text: 'hello' }, OWNER, writeId())).toMatchObject({ outcome: 'refused', reason: 'unknown' });
    // The device becomes a member by its first op that lands.
    await hub.propose({ op: 'setup', step: 'folder', percent: 10 }, DEVICE, writeId());
    expect((await hub.propose({ op: 'note', to: DEVICE, text: 'hello' }, OWNER, writeId())).outcome).toBe('done');
    await hub.propose({ op: 'setup', step: 'folder', percent: null }, OTHER, writeId());
    const notes = readState(await hub.tree()).notes;
    expect(notes).toHaveLength(1);
    const id = notes[0]?.id ?? '';
    expect(await hub.propose({ op: 'done', note: id }, OTHER, writeId())).toMatchObject({ outcome: 'refused', reason: 'notyours', holder: OWNER });
    expect(await hub.propose({ op: 'done', note: id }, DEVICE, writeId())).toMatchObject({ outcome: 'done' });
    expect(await hub.propose({ op: 'done', note: id }, DEVICE, writeId())).toMatchObject({ outcome: 'refused', reason: 'unknown' });
    // The sender may also close its own note, and the owner any note.
    await hub.propose({ op: 'note', to: OTHER, text: 'from the device' }, DEVICE, writeId());
    await hub.propose({ op: 'note', to: DEVICE, text: 'from the other' }, OTHER, writeId());
    const [a, b] = readState(await hub.tree()).notes;
    expect((await hub.propose({ op: 'done', note: a?.member === DEVICE ? (a?.id ?? '') : (b?.id ?? '') }, DEVICE, writeId())).outcome).toBe('done');
    const left = readState(await hub.tree()).notes;
    expect(left).toHaveLength(1);
    expect((await hub.propose({ op: 'done', note: left[0]?.id ?? '' }, OWNER, writeId())).outcome).toBe('done');
    hub.close();
  });

  it('H6 the limits: the 1,025th state file, a file over 16,384 bytes and an op over 4,096 bytes are refused limit', async () => {
    const hub = await openHub();
    // An op over 4,096 bytes of canonical JSON (2,100 two-byte characters: under 4,096 units, over 4,096 bytes).
    const big = await hub.propose({ op: 'note', to: OWNER, text: 'é'.repeat(2_100) }, OWNER, writeId());
    expect(big).toMatchObject({ outcome: 'refused', reason: 'limit' });

    // 1,023 claims planted UNDER the open hub by the test's own git, so the hub
    // decides against the tip it held, loses the compare-and-swap, reads the
    // ref again and refuses: the 1,025th file (the owner's member file is the 1,024th).
    const tip = hub.tip() ?? '';
    const plant = join(scratch, `plant-${hub.shareId}`);
    mkdirSync(plant);
    const paths: string[] = [];
    for (let i = 0; i < 1_023; i += 1) {
      const path = join(plant, `c${String(i)}`);
      writeFileSync(path, claimText({ key: `c${String(i)}`, member: DEVICE, since: 1, stage: 'build' }));
      paths.push(path);
    }
    const blobs = git([...gitDir(hub), 'hash-object', '-w', '--no-filters', '--stdin-paths'], { input: `${paths.join('\n')}\n` }).trim().split('\n');
    const claims = git([...gitDir(hub), 'mktree'], { input: blobs.map((b, i) => `100644 blob ${b ?? ''}\tc${String(i)}.json\n`).join('') }).trim();
    const members = git([...gitDir(hub), 'rev-parse', `${tip}:state/members`]).trim();
    const state = git([...gitDir(hub), 'mktree'], { input: `040000 tree ${claims}\tclaims\n040000 tree ${members}\tmembers\n` }).trim();
    const root = git([...gitDir(hub), 'mktree'], { input: `040000 tree ${state}\tstate\n` }).trim();
    const planted = git([...gitDir(hub), '-c', 'user.name=Test', '-c', 'user.email=t@invalid', 'commit-tree', root, '-p', tip, '-m', 'planted']).trim();
    git([...gitDir(hub), 'update-ref', 'refs/heads/main', planted, tip]);
    const moved: string[] = [];
    hub.onMoved((t) => moved.push(t));
    const over = await hub.propose({ op: 'take', key: 'one-more', stage: 'build' }, OWNER, writeId());
    expect(over).toMatchObject({ outcome: 'refused', reason: 'limit', tip: planted });
    expect(hub.tip()).toBe(planted);
    expect(moved).toEqual([planted]);
    // A free still lands at the bound.
    expect((await hub.propose({ op: 'free', key: 'c0' }, DEVICE, writeId())).outcome).toBe('done');

    // A file over 16,384 bytes, as the rule reads it (no op can compose one: a note is at most 4,096 units).
    const files = new Map<string, string>([['state/members/aaaaaaaaaaaa.json', 'x']]);
    expect(stateLimitAfter(files, new Map([['state/claims/a.json', 'x'.repeat(STATE_FILE_MAX_BYTES + 1)]]))).toBe('size');
    expect(stateLimitAfter(files, new Map([['state/claims/a.json', 'x'.repeat(STATE_FILE_MAX_BYTES)]]))).toBeNull();
    const full = new Map<string, string>();
    for (let i = 0; i < 1_024; i += 1) full.set(`state/claims/k${String(i)}.json`, 'x');
    expect(stateLimitAfter(full, new Map([['state/claims/new.json', 'x']]))).toBe('count');
    expect(stateLimitAfter(full, new Map([['state/claims/k1.json', null]]))).toBeNull();
    const heavy = new Map<string, string>();
    for (let i = 0; i < 300; i += 1) heavy.set(`state/notes/aaaaaaaaaaaa/${String(i)}-aaaaaaaaaaaa-0000.json`, 'x'.repeat(14_000));
    expect(stateLimitAfter(heavy, new Map([['state/claims/new.json', 'x'.repeat(10)]]))).toBe('total');
    hub.close();
  }, 60_000);

  it('H7 every git call carries HUB_GIT_ARGS and --git-dir, and no verb outside D3’s list', async () => {
    recorded.calls.length = 0;
    const hub = await openHub();
    await hub.setProject({ name: 'Project One', remote: 'https://example.invalid/team/p1.git', branch: 'main' });
    await hub.setRules([{ path: 'rules/phase.md', text: '# Phases\n' }]);
    const take = await hub.propose({ op: 'take', key: 'k', stage: 'build' }, DEVICE, writeId());
    await hub.propose({ op: 'note', to: DEVICE, text: 'hi' }, OWNER, writeId());
    await hub.page(take.tip, null);
    await hub.page(null, null);
    await hub.tree(take.tip);
    const forbidden = ['fetch', 'clone', 'push', 'bundle', 'index-pack', 'unpack-objects', 'receive-pack', 'upload-pack', 'checkout', 'add', 'commit', 'gc', 'config'];
    expect(recorded.calls.length).toBeGreaterThan(10);
    const verbs = new Set<string>();
    for (const args of recorded.calls) {
      expect(args.slice(0, HUB_GIT_ARGS.length)).toEqual([...HUB_GIT_ARGS]);
      expect(args[HUB_GIT_ARGS.length]).toBe(`--git-dir=${hub.path}`);
      const verb = args[HUB_GIT_ARGS.length + 1] ?? '';
      expect(HUB_GIT_VERBS as readonly string[]).toContain(verb);
      verbs.add(verb);
      for (const word of forbidden) expect(args).not.toContain(word);
    }
    for (const verb of ['init', 'hash-object', 'mktree', 'commit-tree', 'update-ref', 'rev-parse', 'ls-tree', 'cat-file', 'diff-tree', 'merge-base']) {
      expect(verbs).toContain(verb);
    }
    hub.close();
  });

  it('H8 a planted global hooksPath hook, core.fsmonitor and a reference-transaction hook in the hub run 0 times', async () => {
    const h8 = join(scratch, 'h8');
    const markers = join(h8, 'markers');
    const hooks = join(h8, 'global-hooks');
    const template = join(h8, 'template');
    mkdirSync(markers, { recursive: true });
    mkdirSync(hooks, { recursive: true });
    mkdirSync(join(template, 'hooks'), { recursive: true });
    const marker = (name: string): string => `#!/bin/sh\necho "$0" >> "${join(markers, name)}"\nexit 0\n`;
    for (const name of ['reference-transaction', 'post-commit', 'pre-commit', 'post-update', 'pre-auto-gc', 'post-index-change', 'pre-push']) {
      writeFileSync(join(hooks, name), marker('global'));
      chmodSync(join(hooks, name), 0o755);
      writeFileSync(join(template, 'hooks', name), marker('template'));
      chmodSync(join(template, 'hooks', name), 0o755);
    }
    for (const name of ['fsmonitor', 'pager', 'gpg']) {
      writeFileSync(join(h8, `${name}.sh`), marker(name));
      chmodSync(join(h8, `${name}.sh`), 0o755);
    }
    const hostile = join(h8, 'hostile.gitconfig');
    writeFileSync(
      hostile,
      [
        '[core]',
        `\thooksPath = ${hooks}`,
        `\tfsmonitor = ${join(h8, 'fsmonitor.sh')}`,
        `\tpager = ${join(h8, 'pager.sh')}`,
        '[init]',
        `\ttemplateDir = ${template}`,
        '[gc]',
        '\tauto = 1',
        '[maintenance]',
        '\tauto = true',
        '[commit]',
        '\tgpgSign = true',
        '[gpg]',
        `\tprogram = ${join(h8, 'gpg.sh')}`,
        ''
      ].join('\n')
    );
    process.env['GIT_CONFIG_GLOBAL'] = hostile;
    try {
      const hub = await openHub();
      // The template's hooks were not copied: the hub was made from an empty folder.
      expect(existsSync(join(hub.path, 'hooks'))).toBe(false);
      mkdirSync(join(hub.path, 'hooks'));
      writeFileSync(join(hub.path, 'hooks', 'reference-transaction'), marker('repo'));
      chmodSync(join(hub.path, 'hooks', 'reference-transaction'), 0o755);
      const take = await hub.propose({ op: 'take', key: 'k', stage: 'build' }, OWNER, writeId());
      expect(take.outcome).toBe('done');
      await hub.propose({ op: 'stage', key: 'k', stage: 'verify' }, OWNER, writeId());
      await hub.propose({ op: 'free', key: 'k' }, OWNER, writeId());
      await hub.setRules([{ path: 'rules/a.md', text: 'a\n' }]);
      await hub.setProject({ name: 'P', remote: null, branch: null });
      await hub.page(take.tip, null);
      await hub.tree();
      expect(readdirSync(markers)).toEqual([]);

      // The control: the same planted hooks DO run for a git call made without the hub's head.
      git(['--git-dir', hub.path, 'update-ref', 'refs/heads/control', hub.tip() ?? ''], { config: hostile });
      expect(readdirSync(markers)).toContain('global');
      git(['--git-dir', hub.path, '-c', `core.hooksPath=${join(hub.path, 'hooks')}`, 'update-ref', 'refs/heads/control2', hub.tip() ?? ''], { config: hostile });
      expect(readdirSync(markers)).toContain('repo');
      // (No control for signing: git 2.50's commit-tree reads no commit.gpgSign at all, so the
      // head's `-c commit.gpgSign=false` is belt and braces, and the marker above stayed empty.)
      expect(readdirSync(markers)).not.toContain('gpg');
      hub.close();
    } finally {
      process.env['GIT_CONFIG_GLOBAL'] = emptyConfig;
    }
  });

  it('H9 a page since an ancestor answers only what changed; an unknown tip the whole tree; pages stay under the bound', async () => {
    const hub = await openHub();
    const rules: TreeFile[] = [];
    for (let i = 0; i < 10; i += 1) rules.push({ path: `rules/big${String(i)}.md`, text: `${'line "quoted" text\n'.repeat(10_000)}` });
    const set = await hub.setRules(rules);
    expect('tip' in set).toBe(true);
    const t0 = hub.tip() ?? '';
    await hub.propose({ op: 'take', key: 'k1', stage: 'build' }, DEVICE, writeId());
    await hub.propose({ op: 'note', to: OWNER, text: 'hello' }, DEVICE, writeId());
    const t1 = hub.tip() ?? '';

    const diff = await hub.page(t0, null);
    expect(diff.base).toBe(t0);
    expect(diff.tip).toBe(t1);
    expect(diff.next).toBeNull();
    const noteId = readState(await hub.tree()).notes[0]?.id ?? 'missing';
    expect(diff.files.map((f) => f.path).sort()).toEqual(
      ['state/claims/k1.json', `state/members/${DEVICE}.json`, `state/notes/${OWNER}/${noteId}.json`].sort()
    );
    await hub.propose({ op: 'free', key: 'k1' }, DEVICE, writeId());
    const deleted = await hub.page(t1, null);
    expect(deleted.files).toEqual([{ path: 'state/claims/k1.json', text: null }]);
    expect((await hub.page(hub.tip(), null)).files).toEqual([]);

    // An unknown commit, a malformed since and a blob id each answer the whole tree.
    const whole = new Map<string, string>();
    for (const since of ['0'.repeat(40), 'not-a-commit', null]) {
      let after: string | null = null;
      whole.clear();
      for (let pages = 0; pages < 20; pages += 1) {
        const page = await hub.page(since, after);
        expect(page.base).toBeNull();
        expect(Buffer.byteLength(JSON.stringify(page.files), 'utf8')).toBeLessThanOrEqual(PEER_PULL_PAGE_BYTES + 2);
        for (const f of page.files) whole.set(f.path, f.text ?? '');
        after = page.next;
        if (after === null) break;
      }
      expect(after).toBeNull();
      const tree = await hub.tree();
      expect([...whole.keys()].sort()).toEqual(tree.map((f) => f.path).sort());
      for (const f of tree) expect(whole.get(f.path)).toBe(f.text);
    }
    const blob = git([...gitDir(hub), 'rev-parse', `${hub.tip() ?? ''}:rules/big0.md`]).trim();
    expect((await hub.page(blob, null)).base).toBeNull();
    // No peer string reaches a git argument unchecked: an option, a revision expression and a path.
    recorded.calls.length = 0;
    for (const since of ['--upload-pack=touch-x', 'main~1', `${t0}^`, 'HEAD']) await hub.page(since, null);
    await hub.page(null, '--output=x');
    expect(recorded.calls.flat().filter((a) => /upload-pack|main~1|\^$|^HEAD|--output/.test(a))).toEqual([]);
    // More than one page was needed, and an `after` outside D5 and D6 starts again at the first file.
    const first = await hub.page(null, null);
    expect(first.next).not.toBeNull();
    for (const bad of ['rules/big5.md/../x', 'rules/.hidden', 'state/claims/../../x']) {
      const reset = await hub.page(null, bad);
      expect(reset.files[0]?.path).toBe(first.files[0]?.path);
    }
    hub.close();
  }, 60_000);

  it('H9 a since further back than 1,000 commits answers the whole tree; at 1,000 it answers the changes', async () => {
    const id = shareId();
    const hub = await openHub(id);
    const tip = hub.tip() ?? '';
    // 1,001 commits made by the test's own fast-import, each moving one claim.
    let stream = '';
    for (let i = 0; i < 1_001; i += 1) {
      const text = claimText({ key: 'c', member: DEVICE, since: i, stage: 'build' });
      stream += `commit refs/heads/main\ncommitter Test <t@invalid> ${String(1_800_000_000 + i)} +0000\ndata 4\nstep\n`;
      if (i === 0) stream += `from ${tip}\n`;
      stream += `M 100644 inline state/claims/c.json\ndata ${String(Buffer.byteLength(text))}\n${text}\n`;
    }
    git([...gitDir(hub), 'fast-import', '--quiet', '--force'], { input: stream });
    hub.close();
    const reopened = await openHub(id);
    const top = reopened.tip() ?? '';
    const deep = git([...gitDir(reopened), 'rev-parse', `${top}~1001`]).trim();
    const edge = git([...gitDir(reopened), 'rev-parse', `${top}~1000`]).trim();
    expect(deep).toBe(tip);
    expect((await reopened.page(deep, null)).base).toBeNull();
    const atEdge = await reopened.page(edge, null);
    expect(atEdge.base).toBe(edge);
    expect(atEdge.files.map((f) => f.path)).toEqual(['state/claims/c.json']);
    reopened.close();
  }, 60_000);

  it('H10 a member 50 commits behind catches up in one pull, every file byte-equal', async () => {
    const hub = await openHub();
    await hub.setRules([{ path: 'rules/a.md', text: 'one\n' }]);
    const cacheTip = hub.tip() ?? '';
    const cache = new Map((await hub.tree()).map((f) => [f.path, f.text]));
    for (let i = 0; i < 25; i += 1) {
      await hub.propose({ op: 'take', key: `k${String(i)}`, stage: 'build' }, DEVICE, writeId());
      await hub.propose({ op: 'note', to: OWNER, text: `note ${String(i)}` }, DEVICE, writeId());
    }
    expect(git([...gitDir(hub), 'rev-list', '--count', `${cacheTip}..${hub.tip() ?? ''}`]).trim()).toBe('50');
    let after: string | null = null;
    let pulls = 0;
    do {
      const page = await hub.page(cacheTip, after);
      pulls += 1;
      expect(page.base).toBe(cacheTip);
      for (const f of page.files) {
        if (f.text === null) cache.delete(f.path);
        else cache.set(f.path, f.text);
      }
      after = page.next;
    } while (after !== null);
    expect(pulls).toBe(1);
    const tree = await hub.tree();
    expect([...cache.keys()].sort()).toEqual(tree.map((f) => f.path).sort());
    for (const f of tree) expect(cache.get(f.path)).toBe(f.text);
    hub.close();
  }, 120_000);

  it('H11 a rules version with one bad file makes no commit and names the file', async () => {
    const hub = await openHub();
    await hub.setRules([{ path: 'rules/good.md', text: 'good\n' }]);
    const tip = hub.tip();
    const cases: { files: TreeFile[]; path: string; reason: string }[] = [
      { files: [{ path: 'rules/good.md', text: 'good\n' }, { path: 'rules/.git/config', text: '[core]\n' }], path: 'rules/.git/config', reason: 'name' },
      {
        files: [
          { path: 'rules/A/x.md', text: 'x\n' },
          { path: 'rules/a/y.md', text: 'y\n' }
        ],
        path: 'rules/a/y.md',
        reason: 'case'
      },
      { files: [{ path: 'rules/bidi.md', text: 'ok line\nlet x = "\u202Esafe"\n' }], path: 'rules/bidi.md', reason: 'text' },
      { files: [{ path: 'rules/x.md', text: 'x\n' }, { path: 'rules/x.md/y.md', text: 'y\n' }], path: 'rules/x.md', reason: 'clash' }
    ];
    for (const c of cases) {
      expect(await hub.setRules(c.files)).toEqual({ refusal: `${c.path}: ${c.reason}` });
      expect(hub.tip()).toBe(tip);
    }
    // A link in his rules folder, found by the walker before any version is made.
    const folder = join(scratch, `rules-${hub.shareId}`);
    mkdirSync(join(folder, 'rules'), { recursive: true });
    writeFileSync(join(folder, 'rules', 'ok.md'), 'ok\n');
    execFileSync('ln', ['-s', '/etc/hosts', join(folder, 'rules', 'hosts.md')]);
    expect(readRulesFolder(folder)).toEqual({ problem: { path: 'rules/hosts.md', reason: 'link' } });
    // An empty file is a file (no drawn character is not a character refusal).
    expect('tip' in (await hub.setRules([{ path: 'rules/empty.md', text: '' }]))).toBe(true);
    hub.close();
  });

  it('H12 the canonical bytes: keys sorted, compact, one trailing newline', async () => {
    expect(claimText({ key: '555', member: DEVICE, since: 1_800_000_000_000, stage: 'build' })).toBe(
      `{"key":"555","member":"${DEVICE}","since":1800000000000,"stage":"build"}\n`
    );
    expect(noteText({ member: DEVICE, since: 7, text: 'a "quoted"\nline', to: OWNER })).toBe(
      `{"member":"${DEVICE}","since":7,"text":"a \\"quoted\\"\\nline","to":"${OWNER}"}\n`
    );
    expect(memberText({ member: DEVICE, setup: { step: 'code', percent: 62 }, since: 9 })).toBe(
      `{"member":"${DEVICE}","setup":{"percent":62,"step":"code"},"since":9}\n`
    );
    expect(memberText({ member: OWNER, setup: null, since: 9 })).toBe(`{"member":"${OWNER}","setup":null,"since":9}\n`);
    expect(projectText({ branch: 'main', member: OWNER, name: 'P1', remote: 'https://example.invalid/t/p1.git' })).toBe(
      `{"branch":"main","member":"${OWNER}","name":"P1","remote":"https://example.invalid/t/p1.git"}\n`
    );
    // And what the hub writes is exactly those bytes.
    const hub = await openHub();
    const answer = await hub.propose({ op: 'take', key: '555', stage: 'build' }, DEVICE, writeId());
    const tree = await hub.tree();
    expect(tree.find((f) => f.path === 'state/claims/555.json')?.text).toBe(claimText({ key: '555', member: DEVICE, since: answer.since ?? 0, stage: 'build' }));
    expect(tree.find((f) => f.path === `state/members/${OWNER}.json`)?.text).toMatch(/^\{"member":"[0-9a-f]{12}","setup":null,"since":[0-9]+\}\n$/);
    hub.close();
  });

  it('H13 readState drops a bad file whole with its reason', () => {
    const good = claimText({ key: 'k', member: DEVICE, since: 1, stage: 'build' });
    const files: TreeFile[] = [
      { path: 'state/claims/k.json', text: good },
      { path: 'state/claims/json.json', text: '{"key":' },
      { path: 'state/claims/shape.json', text: `{"key":"shape","member":"${DEVICE}","since":1,"stage":"build","extra":1}\n` },
      { path: 'state/claims/form.json', text: `{ "key":"form","member":"${DEVICE}","since":1,"stage":"build"}\n` },
      { path: 'state/claims/dup.json', text: `{"key":"x","key":"dup","member":"${DEVICE}","since":1,"stage":"build"}\n` },
      { path: 'state/claims/order.json', text: `{"member":"${DEVICE}","key":"order","since":1,"stage":"build"}\n` },
      { path: 'state/claims/path.json', text: claimText({ key: 'other', member: DEVICE, since: 1, stage: 'build' }) },
      { path: `state/notes/${OWNER}/1-${DEVICE}-0000.json`, text: noteText({ member: DEVICE, since: 1, text: 'zero\u200Bwidth', to: OWNER }) },
      { path: 'state/elsewhere.json', text: '{}\n' },
      { path: 'state/claims/size.json', text: 'x'.repeat(STATE_FILE_MAX_BYTES + 1) },
      { path: 'rules/not-state.md', text: 'not read here' },
      { path: `state/members/${DEVICE}.json`, text: memberText({ member: DEVICE, setup: { step: 'keys', percent: null }, since: 3 }) }
    ];
    const reading = readState(files);
    expect(reading.claims).toEqual([{ key: 'k', member: DEVICE, since: 1, stage: 'build' }]);
    expect(reading.members).toEqual([{ member: DEVICE, setup: { step: 'keys', percent: null }, since: 3 }]);
    expect(reading.notes).toEqual([]);
    const reasons = Object.fromEntries(reading.dropped.map((d) => [d.path, d.reason]));
    expect(reasons).toEqual({
      'state/claims/json.json': 'json',
      'state/claims/shape.json': 'shape',
      'state/claims/form.json': 'form',
      'state/claims/dup.json': 'form',
      'state/claims/order.json': 'form',
      'state/claims/path.json': 'path',
      [`state/notes/${OWNER}/1-${DEVICE}-0000.json`]: 'text',
      'state/elsewhere.json': 'place',
      'state/claims/size.json': 'size'
    });
    // Past 1,024 files the rest are dropped `limit`.
    const many: TreeFile[] = [];
    for (let i = 0; i < 1_030; i += 1) {
      const key = `k${String(i).padStart(4, '0')}`;
      many.push({ path: `state/claims/${key}.json`, text: claimText({ key, member: DEVICE, since: 1, stage: 'build' }) });
    }
    const capped = readState(many);
    expect(capped.claims).toHaveLength(1_024);
    expect(capped.dropped.filter((d) => d.reason === 'limit')).toHaveLength(6);
    // The same path twice: the second is dropped.
    expect(readState([files[0] as TreeFile, files[0] as TreeFile]).dropped).toEqual([{ path: 'state/claims/k.json', reason: 'same' }]);
  });

  it('H15 (the fix round, lens B) a member past its bucket of landed ops answers busy and lands nothing; a refused op costs nothing; the bucket fills by one a second; each member has its own', async () => {
    let fixed = 1_900_000_000_000;
    const hub = await Hub.open(shareId(), hubs, OWNER, { now: () => fixed, opsBurst: 5 });
    const count = (): string => git([...gitDir(hub), 'rev-list', '--count', hub.tip() ?? '']).trim();
    // OWNER holds a key, so OTHER's take of it is refused held: three refusals that land nothing and cost nothing.
    expect(await hub.propose({ op: 'take', key: 'held', stage: 'build' }, OWNER, writeId())).toMatchObject({ outcome: 'done' });
    for (let i = 0; i < 3; i += 1) expect(await hub.propose({ op: 'take', key: 'held', stage: 'build' }, OTHER, writeId())).toMatchObject({ outcome: 'refused', reason: 'held' });
    for (let i = 0; i < 5; i += 1) expect(await hub.propose({ op: 'take', key: `o${String(i)}`, stage: 'build' }, OTHER, writeId())).toMatchObject({ outcome: 'done' });
    // The sixth landing op: busy, and no commit.
    const before = count();
    const tipBefore = hub.tip();
    const write = writeId();
    expect(await hub.propose({ op: 'take', key: 'o5', stage: 'build' }, OTHER, write)).toMatchObject({ outcome: 'refused', reason: 'busy' });
    expect(count()).toBe(before);
    expect(hub.tip()).toBe(tipBefore);
    // Another member's bucket is its own.
    for (let i = 0; i < 4; i += 1) expect(await hub.propose({ op: 'take', key: `d${String(i)}`, stage: 'build' }, DEVICE, writeId())).toMatchObject({ outcome: 'done' });
    // A second later one more lands, and the same write id, refused busy before, is never kept as busy.
    fixed += 1_000;
    expect(await hub.propose({ op: 'take', key: 'o5', stage: 'build' }, OTHER, write)).toMatchObject({ outcome: 'done' });
    expect(await hub.propose({ op: 'take', key: 'o6', stage: 'build' }, OTHER, writeId())).toMatchObject({ outcome: 'refused', reason: 'busy' });
    // An hour later the bucket is full again and no fuller.
    fixed += 3_600_000;
    for (let i = 7; i < 12; i += 1) expect(await hub.propose({ op: 'take', key: `o${String(i)}`, stage: 'build' }, OTHER, writeId())).toMatchObject({ outcome: 'done' });
    expect(await hub.propose({ op: 'take', key: 'o12', stage: 'build' }, OTHER, writeId())).toMatchObject({ outcome: 'refused', reason: 'busy' });
    hub.close();
  }, 120_000);

  it('H14 the hub writes no process.env: the environment before and after 100 ops is equal', async () => {
    // The module's code, its comments blanked, names process.env nowhere (it says why in its header).
    const source = readFileSync(join(__dirname, '..', 'hub.ts'), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/(^|[^:])\/\/.*$/gm, '$1');
    expect(source).not.toMatch(/process\s*\.\s*env|process\s*\[/);
    const before = JSON.stringify(Object.entries(process.env).sort(([a], [b]) => (a < b ? -1 : 1)));
    const hub = await openHub();
    const answers: HubAnswer[] = [];
    for (let i = 0; i < 50; i += 1) {
      answers.push(await hub.propose({ op: 'take', key: `e${String(i)}`, stage: 'build' }, DEVICE, writeId()));
      answers.push(await hub.propose({ op: 'free', key: `e${String(i)}` }, DEVICE, writeId()));
    }
    expect(answers.every((a) => a.outcome === 'done')).toBe(true);
    const after = JSON.stringify(Object.entries(process.env).sort(([a], [b]) => (a < b ? -1 : 1)));
    expect(after).toBe(before);
    expect(hubPathOf(hubs, hub.shareId)).toBe(hub.path);
    hub.close();
  }, 120_000);

  it('H2 one hub object per path, so one queue; the hubs folder narrowed to 0700 on every open; a version is the files’ own', async () => {
    const id = shareId();
    const [a, b] = await Promise.all([openHub(id), openHub(id)]);
    expect(a).toBe(b);
    chmodSync(hubs, 0o755);
    a.close();
    const c = await openHub(id);
    expect(readFileSync(join(c.path, 'HEAD'), 'utf8')).toBe('ref: refs/heads/main\n');
    expect(statSync(hubs).mode & 0o777).toBe(0o700);
    const rules: TreeFile[] = [
      { path: 'rules/b.md', text: 'b\n' },
      { path: 'rules/a.md', text: 'a\n' }
    ];
    await c.setRules(rules);
    const held = (await c.tree()).filter((f) => f.path.startsWith('rules/'));
    expect(rulesVersionOf(held)).toBe(rulesVersionOf(rules));
    // The same version again makes no commit.
    const tip = c.tip();
    await c.setRules([...rules].reverse());
    expect(c.tip()).toBe(tip);
    c.close();
  });
});
