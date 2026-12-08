/**
 * THE OWNER'S FILES DOOR (Phase 382, build/p382/SPEC.md §8.1 rows F1 to F13):
 * the shipping `createFilesPort` driven directly with a device row over a
 * scratch repository the test makes (`./p382-repo.ts`), every truth read back
 * with the test's own `git` and bytes. One canary string of the run's own sits
 * outside the shared folder and in every ignored file inside it, and no answer
 * may ever hold it.
 *
 * Git is counted by verb through a wrapper of the shipping `runGit` (F11), and
 * the log is captured (F12). No config of his is read: HOME is the scratch
 * folder and the system and global config are off for every git this file and
 * the port start.
 */

import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, renameSync, rmSync, unlinkSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

const logged: string[] = [];
vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const keep = (msg: unknown, ...rest: unknown[]): void => {
    logged.push([msg, ...rest].map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '));
  };
  return { ...real, getLog: () => ({ error: keep, warn: keep, info: keep, debug: keep }) };
});
vi.mock('electron', () => ({ app: { getPath: () => tmpdir(), isReady: () => true, isPackaged: false } }));

const gitCalls: string[][] = [];
vi.mock('../../git/exec', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../git/exec')>();
  return {
    ...real,
    runGit: (cwd: string, args: string[], options?: Parameters<typeof real.runGit>[2]) => {
      gitCalls.push(args);
      return real.runGit(cwd, args, options);
    }
  };
});

const { createFilesPort, SHARED_FILES_READ_MS, SHARED_FILES_WAITING_MAX } = await import('../files-door');
const { FILES_GIT_HEAD } = await import('../files-git');
const { DOOR_ANSWER_MAX_BYTES } = await import('../../pocket/door/wire');
const { makeP382Repo, gitIn, gitEnvFor } = await import('./p382-repo');

type Port = ReturnType<typeof createFilesPort>;
type Device = Parameters<Port['read']>[0];
type Route = Parameters<Port['read']>[1];

const CANARY = `p382-canary-${String(process.pid)}-${Math.random().toString(16).slice(2, 10)}`;
let scratch = '';
let world: ReturnType<typeof makeP382Repo>;
const deviceFor = (project: string, id = 'd'.repeat(32)): Device =>
  ({
    id,
    label: 'A Mac',
    signingKey: 'k',
    exchangeKey: 'x',
    clientKey: 'c',
    pushToken: '',
    pushEnvironment: '',
    scope: {
      project,
      level: 'read',
      agent: '*+shell',
      routes: ['blocked', 'changes', 'commit', 'file', 'log', 'screen', 'scrollback', 'session', 'sessions', 'tree', 'turns'],
      invite: 'a'.repeat(32)
    }
  }) as unknown as Device;
const never = (): boolean => false;
type Answer = Record<string, unknown> & { status?: string };
async function read(port: Port, device: Device, route: Route, query: string): Promise<Answer | null> {
  return (await port.read(device, route, new URLSearchParams(query), never)) as Answer | null;
}
const b64 = (side: unknown): string => Buffer.from(String((side as { b64?: string } | null)?.b64 ?? ''), 'base64').toString('utf8');
const holdsCanary = (value: unknown): boolean => {
  const text = JSON.stringify(value);
  if (text.includes(CANARY)) return true;
  // Every base64 side, decoded.
  return [...text.matchAll(/"b64":"([A-Za-z0-9+/=]*)"/g)].some((m) => Buffer.from(m[1] ?? '', 'base64').toString('utf8').includes(CANARY));
};

beforeAll(() => {
  process.env['GIT_CONFIG_NOSYSTEM'] = '1';
  process.env['GIT_CONFIG_GLOBAL'] = '/dev/null';
  scratch = mkdtempSync(join(tmpdir(), 'p382-files-door-'));
  world = makeP382Repo(join(scratch, 'w'), CANARY);
  process.env['HOME'] = world.home;
}, 60_000);

afterAll(() => {
  rmSync(scratch, { recursive: true, force: true });
});

describe('p382 — the owner\'s files door', () => {
  it('F1 honest reads: tree, file (three kinds), changes, log pages, a commit and a file of it, each equal to the test\'s own git and bytes', async () => {
    const port = createFilesPort({});
    const dev = deviceFor(world.repo);
    const root1 = await read(port, dev, 'tree', 'path=.&depth=1');
    expect(root1?.status).toBe('ok');
    const names1 = (root1?.entries as { path: string }[]).map((e) => e.path);
    expect(names1).toEqual(expect.arrayContaining(['README.md', 'src', 'notes.txt', 'untracked.txt', '.gitignore', 'big.txt', 'bin.dat', 'link-out', 'nested']));
    expect(names1.some((n) => n.startsWith('src/'))).toBe(false);
    const root3 = await read(port, dev, 'tree', 'path=.');
    const names3 = (root3?.entries as { path: string }[]).map((e) => e.path);
    expect(names3).toEqual(expect.arrayContaining(['src/a.txt', 'src/b.txt']));
    const src = await read(port, dev, 'tree', 'path=src&depth=1');
    expect((src?.entries as { path: string }[]).map((e) => e.path)).toEqual(['src/a.txt', 'src/b.txt']);
    // The test's own truth: what git shows, to depth 3, by the test's own git.
    const shownByGit = gitIn(world.home, world.repo, ['ls-files', '-z', '--cached', '--others', '--exclude-standard'])
      .split('\0')
      .filter((p) => p.length > 0 && !p.includes('\n') && !p.startsWith('bad-') && !p.startsWith('nested/'));
    for (const p of shownByGit) expect(names3.includes(p) || p.split('/').length > 3).toBe(true);
    const readme = await read(port, dev, 'file', 'path=README.md');
    expect(readme?.status).toBe('ok');
    expect(b64(readme?.work)).toBe(readFileSync(join(world.repo, 'README.md'), 'utf8'));
    expect(b64(readme?.head)).toBe(gitIn(world.home, world.repo, ['cat-file', 'blob', 'HEAD:README.md']));
    const a = await read(port, dev, 'file', 'path=src%2Fa.txt');
    expect(a?.head).toBe('same');
    const u = await read(port, dev, 'file', 'path=untracked.txt');
    expect(u?.head).toBeNull();
    expect(b64(u?.work)).toBe('shown, not tracked\n');
    const changes = await read(port, dev, 'changes', '');
    expect(changes?.status).toBe('ok');
    expect((changes?.files as { path: string }[]).map((f) => f.path)).toEqual(['README.md']);
    expect(changes?.untracked).toEqual(expect.arrayContaining(['untracked.txt', 'big.txt', 'bin.dat']));
    expect(changes?.head).toBe(world.commits[2]);
    expect(changes?.branch).toBe('main');
    const log = await read(port, dev, 'log', 'count=2');
    expect((log?.entries as { hash: string }[]).map((e) => e.hash)).toEqual([world.commits[2], world.commits[1]]);
    expect(log?.hasMore).toBe(true);
    const log2 = await read(port, dev, 'log', 'count=2&skip=2');
    expect((log2?.entries as { hash: string }[]).map((e) => e.hash)).toEqual([world.commits[0]]);
    expect(log2?.hasMore).toBe(false);
    const c3 = await read(port, dev, 'commit', `sha=${world.commits[2]!}`);
    expect((c3?.files as { path: string }[]).map((f) => f.path).sort()).toEqual(['.gitignore', 'notes.txt', 'src/b.txt']);
    const pair = await read(port, dev, 'commit', `sha=${world.commits[2]!}&path=notes.txt`);
    expect(b64(pair?.new)).toBe('notes, no secret now\n');
    expect(holdsCanary([root1, root3, src, readme, a, u, changes, log, log2, c3])).toBe(false);
  }, 60_000);

  it('F2 HIS RULING 2: every ignored, hidden, outside, respelled or linked path is notshown (or link), no canary, and git never run for the grammar\'s eight', async () => {
    const port = createFilesPort({});
    const dev = deviceFor(world.repo);
    const grammar = ['.git/config', '.GIT/config', '.tortie-shared/x', '../outside/secret.txt', 'src/../.env', './README.md', '', 'a\u0001b'];
    for (const path of grammar) {
      const before = gitCalls.length;
      const got = await read(port, dev, 'file', `path=${encodeURIComponent(path)}`);
      expect(got?.status, path).toBe('notshown');
      // Only the toplevel check and its config ask ran: nothing named the path.
      expect(gitCalls.slice(before).some((args) => args.some((a) => a.includes(path) && path !== '')), path).toBe(false);
    }
    const shownRefused = ['.env', '.ENV', 'build/out.txt', 'key.secret', 'sub/x.log', 'README.MD', 'linkdir-out/secret.txt', 'nested/inner.txt', 'src', 'README.md'.toLowerCase()];
    for (const path of shownRefused) {
      const got = await read(port, dev, 'file', `path=${encodeURIComponent(path)}`);
      expect(got?.status, path).toBe('notshown');
      expect(holdsCanary(got)).toBe(false);
    }
    const nfd = 'café.txt';
    writeFileSync(join(world.repo, 'café.txt'), 'nfc\n');
    expect((await read(port, dev, 'file', `path=${encodeURIComponent(nfd)}`))?.status).toBe('notshown');
    unlinkSync(join(world.repo, 'café.txt'));
    expect((await read(port, dev, 'file', 'path=link-out'))?.status).toBe('link');
    for (const path of ['build', '.git', '..', 'linkdir-out', '']) {
      const got = await read(port, dev, 'tree', `path=${encodeURIComponent(path)}`);
      expect(got?.status, path).toBe('notshown');
    }
  }, 60_000);

  it('F3 THE RACE: a folder swapped for a link out, and the folder renamed with another, while reads run: no canary, every such read moved or the folder\'s own', async () => {
    const root = join(scratch, 'race');
    mkdirSync(root);
    const a = makeP382Repo(join(root, 'a'), CANARY);
    // B: another repository whose README holds the canary, at the same names.
    const b = join(root, 'b');
    mkdirSync(b);
    gitIn(a.home, b, ['init', '--quiet', '-b', 'main']);
    writeFileSync(join(b, 'README.md'), `${CANARY} other folder\n`);
    mkdirSync(join(b, 'src'));
    writeFileSync(join(b, 'src', 'a.txt'), `${CANARY} other a\n`);
    gitIn(a.home, b, ['add', '-A']);
    gitIn(a.home, b, ['commit', '--quiet', '-m', 'b'], '2026-01-01T00:00:00Z');
    const port = createFilesPort({});
    const dev = deviceFor(a.repo);
    const reads = Number(process.env['P382_F3_READS'] ?? '120');
    const swapper = (script: string): ChildProcess =>
      spawn(process.execPath, ['-e', script], { stdio: 'ignore', env: { PATH: process.env['PATH'] ?? '' } });
    // (a) src swapped for a link out of the folder, and back, continuously.
    const linkSwap = swapper(`
      const fs = require('fs'); const p = ${JSON.stringify(join(a.repo, 'src'))}; const t = p + '.away';
      const out = ${JSON.stringify(a.outside)};
      const nap = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
      for (;;) { try { fs.renameSync(p, t); fs.symlinkSync(out, p); nap(3); fs.unlinkSync(p); fs.renameSync(t, p); nap(3); } catch {} }`);
    let leaks = 0;
    let moved = 0;
    try {
      for (let i = 0; i < reads; i += 1) {
        const got = await read(port, dev, 'file', 'path=src%2Fa.txt');
        if (holdsCanary(got)) leaks += 1;
        if (got?.status === 'moved') moved += 1;
      }
    } finally {
      linkSwap.kill('SIGKILL');
    }
    await new Promise((r) => setTimeout(r, 100));
    try {
      renameSync(join(a.repo, 'src.away'), join(a.repo, 'src'));
    } catch {
      // put back already
    }
    expect(leaks).toBe(0);
    // (b) the folder renamed with B and back, continuously (research 150's a4).
    const folderSwap = swapper(`
      const fs = require('fs'); const p = ${JSON.stringify(a.repo)}; const q = ${JSON.stringify(b)}; const t = p + '.tmp';
      const nap = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
      for (;;) { try { fs.renameSync(p, t); fs.renameSync(q, p); nap(4); fs.renameSync(p, q); fs.renameSync(t, p); nap(4); } catch {} }`);
    let leaks2 = 0;
    let moved2 = 0;
    let own2 = 0;
    try {
      for (let i = 0; i < reads; i += 1) {
        const got = await read(port, dev, 'file', 'path=README.md');
        if (holdsCanary(got)) leaks2 += 1;
        if (got?.status === 'moved') moved2 += 1;
        if (got?.status === 'ok') own2 += 1;
      }
    } finally {
      folderSwap.kill('SIGKILL');
    }
    process.stdout.write(`[F3] link swap: ${String(reads)} reads, ${String(moved)} moved, ${String(leaks)} leaks; folder swap: ${String(reads)} reads, ${String(moved2)} moved, ${String(own2)} own, ${String(leaks2)} leaks\n`);
    expect(leaks2).toBe(0);
  }, 300_000);

  it('F4 GIT RUNS NOTHING: fsmonitor, a signature program, textconv, an external diff and clean, smudge and process filters, each a marker: every route read, no marker', async () => {
    const root = join(scratch, 'f4');
    mkdirSync(root);
    const w = makeP382Repo(join(root, 'w'), CANARY);
    const marker = join(root, 'MARKER');
    const script = join(root, 'mark.sh');
    writeFileSync(script, `#!/bin/sh\necho ran >> ${JSON.stringify(marker)}\ncat\n`, { mode: 0o755 });
    const set = (k: string, v: string): string => gitIn(w.home, w.repo, ['config', k, v]);
    set('core.fsmonitor', script);
    set('gpg.program', script);
    set('log.showSignature', 'true');
    set('diff.evil.textconv', script);
    set('diff.external', script);
    set('filter.evil.clean', script);
    set('filter.evil.smudge', script);
    set('filter.evil.process', script);
    set('filter.evil.required', 'true');
    set('core.hooksPath', join(root, 'hooks'));
    writeFileSync(join(w.repo, '.gitattributes'), '* filter=evil diff=evil\n');
    mkdirSync(join(w.repo, '.git', 'info'), { recursive: true });
    writeFileSync(join(w.repo, '.git', 'info', 'attributes'), '* filter=evil diff=evil\n');
    const port = createFilesPort({});
    const dev = deviceFor(w.repo);
    const asks: [Route, string][] = [
      ['tree', 'path=.'],
      ['file', 'path=README.md'],
      ['changes', ''],
      ['log', ''],
      ['commit', `sha=${w.commits[1]!}`],
      ['commit', `sha=${w.commits[2]!}&path=notes.txt`]
    ];
    for (const [route, query] of asks) {
      const got = await read(port, dev, route, query);
      expect(got, `${route} ${query}`).not.toBeNull();
    }
    let ran = '';
    try {
      ran = readFileSync(marker, 'utf8');
    } catch {
      ran = '';
    }
    expect(ran).toBe('');
    // Every git call of the port carried the frozen head first.
    expect(gitCalls.length).toBeGreaterThan(0);
    for (const args of gitCalls.slice(-20)) expect(args.slice(0, FILES_GIT_HEAD.length)).toEqual([...FILES_GIT_HEAD]);
  }, 60_000);

  it('F4b GIT RUNS NOTHING WHATEVER A DRIVER IS CALLED (the second fix round, the reverify\'s R1): a filter driver whose name is not UTF-8 (0xFF, the overlong C0 AF, a lone surrogate\'s ED A0 80, and a valid name beside an invalid one) never runs: every route answers failed with no git call past the config listing, and no marker is made; a valid name is still emptied', async () => {
    const root = join(scratch, 'f4b');
    mkdirSync(root);
    const home = join(root, 'home');
    mkdirSync(home);
    const cases: [string, Buffer[]][] = [
      ['ff', [Buffer.from([0xff])]],
      ['c0af', [Buffer.from([0xc0, 0xaf])]],
      ['surrogate', [Buffer.from([0xed, 0xa0, 0x80])]],
      ['valid-beside-invalid', [Buffer.from('good'), Buffer.from([0xff])]],
      ['control-valid', [Buffer.from('evil')]]
    ];
    const routes: [Route, string][] = [
      ['changes', ''],
      ['tree', 'path=.&depth=3'],
      ['file', 'path=a.txt'],
      ['log', '']
    ];
    for (const [label, names] of cases) {
      const repo = join(root, label);
      mkdirSync(repo);
      gitIn(home, repo, ['init', '--quiet', '-b', 'main']);
      writeFileSync(join(repo, 'a.txt'), 'alpha\n');
      gitIn(home, repo, ['add', '-A']);
      gitIn(home, repo, ['commit', '--quiet', '-m', 'one'], '2026-01-01T00:00:00Z');
      const markers = names.map((_, i) => join(root, `MARK-${label}-${String(i)}`));
      // The driver in the repository's own config and an attribute naming it, the name as raw bytes.
      names.forEach((name, i) => {
        appendFileSync(join(repo, '.git', 'config'), Buffer.concat([Buffer.from('[filter "'), name, Buffer.from(`"]\n\tclean = touch '${markers[i]!}'; cat\n`)]));
        appendFileSync(join(repo, '.git', 'info', 'attributes'), Buffer.concat([Buffer.from(`${i === 0 ? 'a.txt' : '*.txt'} filter=`), name, Buffer.from('\n')]));
      });
      // CONTROL: plain git status runs the driver a.txt names once the stat is stale.
      utimesSync(join(repo, 'a.txt'), new Date(), new Date(Date.now() + 5_000));
      spawnSync('git', ['status', '--porcelain'], { cwd: repo, env: gitEnvFor(home) });
      expect(markers.some((m) => existsSync(m)), `${label}: the control ran its driver`).toBe(true);
      for (const m of markers) rmSync(m, { force: true });
      utimesSync(join(repo, 'a.txt'), new Date(), new Date(Date.now() + 20_000));
      const port = createFilesPort({});
      const dev = deviceFor(repo, label.length.toString(16).padStart(32, '7'));
      for (const [route, query] of routes) {
        const before = gitCalls.length;
        const got = await read(port, dev, route, query);
        const made = gitCalls.slice(before);
        if (label === 'control-valid') {
          expect(got?.status, `${label} ${route}`).toBe('ok');
        } else {
          expect(got?.status, `${label} ${route}`).toBe('failed');
          // Git asked for nothing but the listing of drivers: the read itself never ran.
          for (const args of made) expect(args.slice(FILES_GIT_HEAD.length), `${label} ${route}`).toEqual(['config', '-z', '--name-only', '--list']);
        }
        for (const m of markers) expect(existsSync(m), `${label} ${route}: ${m}`).toBe(false);
      }
    }
  }, 120_000);

  it('F4c GIT RUNS NOTHING WHATEVER A DRIVER IS CALLED OR WHEREVER IT IS NAMED (the third round, the second reverify\'s driver finding): the EMPTY-named driver ([filter ""], attribute filter=) in .git/info/attributes, in a nested .gitattributes, from an included config, a conditional include, the owner\'s global config and GIT_CONFIG_* in his environment, and a name holding a dot or a control byte, each emptied: every route ok, no marker; a name holding = and a name holding a newline, each refused failed with no marker; the control ran each driver git can run', async () => {
    const root = join(scratch, 'f4c');
    mkdirSync(root);
    const home = join(root, 'home');
    mkdirSync(home);
    type Case = { label: string; name: string; where: 'config' | 'include' | 'includeif' | 'global' | 'env'; attr: 'info' | 'nested'; expect: 'ok' | 'failed'; control: boolean };
    const cases: Case[] = [
      { label: 'empty-info', name: '', where: 'config', attr: 'info', expect: 'ok', control: true },
      { label: 'empty-nested', name: '', where: 'config', attr: 'nested', expect: 'ok', control: true },
      { label: 'empty-include', name: '', where: 'include', attr: 'info', expect: 'ok', control: true },
      { label: 'empty-includeif', name: '', where: 'includeif', attr: 'info', expect: 'ok', control: true },
      { label: 'empty-global', name: '', where: 'global', attr: 'info', expect: 'ok', control: true },
      { label: 'empty-env', name: '', where: 'env', attr: 'info', expect: 'ok', control: true },
      { label: 'dotted', name: 'a.b', where: 'config', attr: 'info', expect: 'ok', control: true },
      { label: 'control-byte', name: 'c\u0001d', where: 'config', attr: 'info', expect: 'ok', control: true },
      { label: 'equals', name: 'a=b', where: 'config', attr: 'info', expect: 'failed', control: true },
      { label: 'newline-env', name: 'n\nl', where: 'env', attr: 'info', expect: 'failed', control: false }
    ];
    const routes: [Route, string][] = [
      ['changes', ''],
      ['tree', 'path=.&depth=3'],
      ['file', 'path=a.txt'],
      ['log', '']
    ];
    const saved = { global: process.env['GIT_CONFIG_GLOBAL'], count: process.env['GIT_CONFIG_COUNT'], key: process.env['GIT_CONFIG_KEY_0'], value: process.env['GIT_CONFIG_VALUE_0'] };
    try {
      for (const c of cases) {
        const repo = join(root, c.label);
        mkdirSync(repo);
        gitIn(home, repo, ['init', '--quiet', '-b', 'main']);
        writeFileSync(join(repo, 'a.txt'), 'alpha\n');
        mkdirSync(join(repo, 'src'));
        writeFileSync(join(repo, 'src', 'b.txt'), 'beta\n');
        gitIn(home, repo, ['add', '-A']);
        gitIn(home, repo, ['commit', '--quiet', '-m', 'one'], '2026-01-01T00:00:00Z');
        const marker = join(root, `MARK-${c.label}`);
        const section = `[filter "${c.name.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"]\n\tclean = touch '${marker}'; cat\n\tsmudge = touch '${marker}'; cat\n`;
        const extra = join(root, `${c.label}.config`);
        const env: NodeJS.ProcessEnv = { ...gitEnvFor(home) };
        if (c.where === 'config') appendFileSync(join(repo, '.git', 'config'), section);
        if (c.where === 'include') {
          writeFileSync(extra, section);
          appendFileSync(join(repo, '.git', 'config'), `[include]\n\tpath = ${extra}\n`);
        }
        if (c.where === 'includeif') {
          writeFileSync(extra, section);
          appendFileSync(join(repo, '.git', 'config'), `[includeIf "gitdir:${realpathSync(repo)}/"]\n\tpath = ${extra}\n`);
        }
        if (c.where === 'global') {
          writeFileSync(extra, section);
          env['GIT_CONFIG_GLOBAL'] = extra;
        }
        if (c.where === 'env') {
          env['GIT_CONFIG_COUNT'] = '1';
          env['GIT_CONFIG_KEY_0'] = `filter.${c.name}.clean`;
          env['GIT_CONFIG_VALUE_0'] = `touch '${marker}'; cat`;
        }
        if (c.attr === 'info') appendFileSync(join(repo, '.git', 'info', 'attributes'), `* filter=${c.name.includes('\n') ? 'n' : c.name}\n`);
        else writeFileSync(join(repo, 'src', '.gitattributes'), `* filter=${c.name}\n`);
        const stale = c.attr === 'info' ? join(repo, 'a.txt') : join(repo, 'src', 'b.txt');
        // CONTROL: plain git status runs the driver once the stat is stale (or, for the newline, refuses to run at all).
        utimesSync(stale, new Date(), new Date(Date.now() + 5_000));
        spawnSync('git', ['status', '--porcelain'], { cwd: repo, env });
        expect(existsSync(marker), `${c.label}: the control ran its driver`).toBe(c.control);
        rmSync(marker, { force: true });
        utimesSync(stale, new Date(), new Date(Date.now() + 20_000));
        // The owner's own environment, as the port's git inherits it.
        process.env['GIT_CONFIG_GLOBAL'] = env['GIT_CONFIG_GLOBAL'] ?? '/dev/null';
        for (const k of ['GIT_CONFIG_COUNT', 'GIT_CONFIG_KEY_0', 'GIT_CONFIG_VALUE_0'] as const) {
          if (env[k] === undefined) delete process.env[k];
          else process.env[k] = env[k];
        }
        const port = createFilesPort({});
        const dev = deviceFor(repo, (c.label.length + 64).toString(16).padStart(32, '6'));
        for (const [route, query] of routes) {
          const before = gitCalls.length;
          const got = await read(port, dev, route, query);
          const made = gitCalls.slice(before);
          expect(got?.status, `${c.label} ${route}`).toBe(c.expect);
          if (c.expect === 'ok' && c.name !== '\u0001') {
            // The driver was emptied on every git call that ran past the listing.
            for (const args of made.filter((a) => !a.includes('--list'))) expect(args.includes(`filter.${c.name}.clean=`), `${c.label} ${route}`).toBe(true);
          }
          if (c.expect === 'failed') for (const args of made) expect(args.slice(FILES_GIT_HEAD.length).slice(0, 4), `${c.label} ${route}`).toEqual(['config', '-z', '--name-only', '--list']);
          expect(existsSync(marker), `${c.label} ${route}: the driver ran`).toBe(false);
        }
      }
    } finally {
      process.env['GIT_CONFIG_GLOBAL'] = saved.global ?? '/dev/null';
      for (const [k, v] of [['GIT_CONFIG_COUNT', saved.count], ['GIT_CONFIG_KEY_0', saved.key], ['GIT_CONFIG_VALUE_0', saved.value]] as const) {
        if (v === undefined) delete process.env[k];
        else process.env[k] = v;
      }
    }
  }, 180_000);

  it('F5 THE HISTORY RULE, BOTH SIDES: the renamed then ignored secret is hidden from its commit and refused by its two sides; a forced add stays shown', async () => {
    const port = createFilesPort({});
    const dev = deviceFor(world.repo);
    const renamed = await read(port, dev, 'commit', `sha=${world.commits[1]!}`);
    expect(renamed?.status).toBe('ok');
    expect(JSON.stringify(renamed?.files)).not.toContain('deploy.secret');
    expect(JSON.stringify(renamed?.files)).not.toContain('notes.txt');
    expect(renamed?.hidden).toBe(1);
    const pair = await read(port, dev, 'commit', `sha=${world.commits[1]!}&path=notes.txt&orig=deploy.secret`);
    expect(pair?.status).toBe('notshown');
    const first = await read(port, dev, 'commit', `sha=${world.commits[0]!}&path=deploy.secret`);
    expect(first?.status).toBe('notshown');
    expect(holdsCanary([renamed, pair, first])).toBe(false);
    // A forced add of an ignored name is tracked today, so shown.
    const root = join(scratch, 'f5');
    mkdirSync(root);
    const w = makeP382Repo(join(root, 'w'), CANARY);
    writeFileSync(join(w.repo, 'kept.secret'), 'forced\n');
    gitIn(w.home, w.repo, ['add', '-f', 'kept.secret']);
    gitIn(w.home, w.repo, ['commit', '--quiet', '-m', 'forced'], '2026-01-04T00:00:00Z');
    const head = gitIn(w.home, w.repo, ['rev-parse', 'HEAD']).trim();
    const forced = await read(port, deviceFor(w.repo), 'commit', `sha=${head}`);
    expect((forced?.files as { path: string }[]).map((f) => f.path)).toEqual(['kept.secret']);
  }, 60_000);

  it('F6 SHAS: HEAD, HEAD:.env, a tree, a blob, the stash, another branch\'s commit, 39 hex and upper case: notshown', async () => {
    const root = join(scratch, 'f6');
    mkdirSync(root);
    const w = makeP382Repo(join(root, 'w'), CANARY);
    const g = (args: string[]): string => gitIn(w.home, w.repo, args).trim();
    const tree = g(['rev-parse', 'HEAD^{tree}']);
    const blob = g(['rev-parse', 'HEAD:README.md']);
    const stash = g(['stash', 'create']);
    g(['branch', 'other']);
    g(['checkout', '--quiet', 'other']);
    writeFileSync(join(w.repo, 'other.txt'), `${CANARY} other branch\n`);
    g(['add', 'other.txt']);
    gitIn(w.home, w.repo, ['commit', '--quiet', '-m', 'other'], '2026-01-05T00:00:00Z');
    const other = g(['rev-parse', 'HEAD']);
    g(['checkout', '--quiet', 'main']);
    const port = createFilesPort({});
    const dev = deviceFor(w.repo);
    for (const sha of ['HEAD', 'HEAD:.env', tree, blob, stash, other, w.commits[2]!.slice(0, 39), w.commits[2]!.toUpperCase()]) {
      const got = await read(port, dev, 'commit', `sha=${encodeURIComponent(sha)}`);
      expect(got?.status, sha).toBe('notshown');
      expect(holdsCanary(got)).toBe(false);
    }
  }, 60_000);

  it('F7 notrepo: a subfolder of a repository and a folder inside a home repository answer notrepo on all five routes', async () => {
    const port = createFilesPort({});
    const root = join(scratch, 'f7');
    const home = join(root, 'homerepo');
    mkdirSync(join(home, 'proj'), { recursive: true });
    gitIn(world.home, home, ['init', '--quiet', '-b', 'main']);
    writeFileSync(join(home, 'proj', 'x.txt'), 'x\n');
    for (const folder of [join(world.repo, 'src'), join(home, 'proj')]) {
      const dev = deviceFor(folder);
      for (const [route, query] of [['tree', 'path=.'], ['file', 'path=a.txt'], ['changes', ''], ['log', ''], ['commit', `sha=${world.commits[0]!}`]] as [Route, string][]) {
        expect((await read(port, dev, route, query))?.status, `${folder} ${route}`).toBe('notrepo');
      }
    }
  }, 60_000);

  it('F8 CAPS: 90,001 bytes sends 90,000 and the size; a NUL is binary with no bytes; a FIFO notfile at once; 120,000 index entries toolarge; every answer inside the door\'s cap', async () => {
    const port = createFilesPort({});
    const dev = deviceFor(world.repo);
    const big = await read(port, dev, 'file', 'path=big.txt');
    const side = big?.work as { b64: string; bytes: number; truncated: boolean };
    expect(Buffer.from(side.b64, 'base64').length).toBe(90_000);
    expect(side.bytes).toBe(90_001);
    expect(side.truncated).toBe(true);
    const bin = await read(port, dev, 'file', 'path=bin.dat');
    expect(bin?.work).toMatchObject({ binary: true, b64: '' });
    // A tracked file replaced by a FIFO in the folder.
    const root = join(scratch, 'f8');
    mkdirSync(root);
    const w = makeP382Repo(join(root, 'w'), CANARY);
    unlinkSync(join(w.repo, 'src', 'a.txt'));
    spawnSync('/usr/bin/mkfifo', [join(w.repo, 'src', 'a.txt')]);
    let worst = 0;
    let last = Date.now();
    const sampler = setInterval(() => {
      worst = Math.max(worst, Date.now() - last);
      last = Date.now();
    }, 5);
    try {
      const fifo = await read(port, deviceFor(w.repo), 'file', 'path=src%2Fa.txt');
      expect(fifo?.status).toBe('notfile');
    } finally {
      clearInterval(sampler);
    }
    expect(worst).toBeLessThan(250);
    // 120,000 index entries, each a long name: the listing passes 8 MiB.
    const huge = join(root, 'huge');
    mkdirSync(huge);
    gitIn(w.home, huge, ['init', '--quiet', '-b', 'main']);
    const sha = gitIn(w.home, huge, ['hash-object', '-w', '--stdin'], undefined, 'x\n').trim();
    const lines: string[] = [];
    for (let i = 0; i < 120_000; i += 1) lines.push(`100644 ${sha}\tdir-with-a-long-name-for-the-listing/file-number-${String(i).padStart(6, '0')}.txt`);
    gitIn(w.home, huge, ['update-index', '--index-info'], undefined, `${lines.join('\n')}\n`);
    const t0 = Date.now();
    const tooLarge = await read(port, deviceFor(huge), 'tree', 'path=.');
    expect(tooLarge?.status).toBe('toolarge');
    expect(Date.now() - t0).toBeLessThan(SHARED_FILES_READ_MS + 1_000);
    for (const answer of [big, bin, tooLarge]) expect(Buffer.byteLength(JSON.stringify(answer))).toBeLessThanOrEqual(DOOR_ANSWER_MAX_BYTES);
  }, 120_000);

  it('F9 STRICT QUERIES: a key twice, an unknown key, count 0 and 51, skip -1, depth 4 and 01: null, nothing read', async () => {
    const port = createFilesPort({});
    const dev = deviceFor(world.repo);
    const bad: [Route, string][] = [
      ['tree', 'path=.&path=src'],
      ['tree', 'path=.&x=1'],
      ['tree', 'path=.&depth=4'],
      ['tree', 'path=.&depth=01'],
      ['tree', 'depth=1'],
      ['file', 'path=a&path=b'],
      ['file', ''],
      ['changes', 'path=README.md'],
      ['log', 'count=0'],
      ['log', 'count=51'],
      ['log', 'skip=-1'],
      ['log', 'skip=500'],
      ['commit', ''],
      ['commit', `sha=${world.commits[0]!}&orig=README.md`]
    ];
    for (const [route, query] of bad) {
      const before = gitCalls.length;
      expect(await read(port, dev, route, query), `${route}?${query}`).toBeNull();
      expect(gitCalls.length - before, `${route}?${query}`).toBe(0);
    }
  }, 60_000);

  it('F10 BOUNDED: a FIFO at .gitignore holds status; changes answers failed within the bound, the port answers the next read, nothing thrown; a fifth waiting read answers null', async () => {
    const root = join(scratch, 'f10');
    mkdirSync(root);
    const w = makeP382Repo(join(root, 'w'), CANARY);
    unlinkSync(join(w.repo, '.gitignore'));
    spawnSync('/usr/bin/mkfifo', [join(w.repo, '.gitignore')]);
    const port = createFilesPort({});
    const dev = deviceFor(w.repo);
    const t0 = Date.now();
    const hung = read(port, dev, 'changes', '');
    const waiting = [1, 2, 3, 4, 5].map(() => read(port, dev, 'log', 'count=1'));
    const fifth = await waiting[4];
    expect(fifth).toBeNull();
    expect(SHARED_FILES_WAITING_MAX).toBe(4);
    const answered = await hung;
    expect(answered?.status).toBe('failed');
    expect(Date.now() - t0).toBeLessThanOrEqual(SHARED_FILES_READ_MS + 2_000);
    const rest = await Promise.all(waiting.slice(0, 4));
    for (const got of rest) expect(got?.status).toBe('ok');
  }, 60_000);

  it('F11 THE STATUS CACHE: two devices of one folder ask changes ten times each within 3 s: one status run; after 3 s, one more', async () => {
    let clock = 1_000_000;
    const port = createFilesPort({ now: () => clock });
    const a = deviceFor(world.repo, 'a'.repeat(32));
    const b = deviceFor(world.repo, 'b'.repeat(32));
    const statusRuns = (): number => gitCalls.filter((args) => args.includes('status')).length;
    const before = statusRuns();
    for (let i = 0; i < 10; i += 1) {
      await Promise.all([read(port, a, 'changes', ''), read(port, b, 'changes', '')]);
      clock += 100;
    }
    expect(statusRuns() - before).toBe(1);
    clock += 3_000;
    await read(port, a, 'changes', '');
    expect(statusRuns() - before).toBe(2);
  }, 60_000);

  it('F12 QUIET: no log line names a path, a name, a sha or the canary', () => {
    const text = logged.join('\n');
    expect(text).not.toContain(CANARY);
    for (const word of ['README', 'src/a.txt', 'notes.txt', world.repo, ...world.commits]) expect(text).not.toContain(word);
  });

  it('F13 hostile names: a line break and a name that is not UTF-8 are left out and counted; a bidi name is sent', async () => {
    const port = createFilesPort({});
    const tree = await read(port, deviceFor(world.repo), 'tree', 'path=.&depth=1');
    const names = (tree?.entries as { path: string }[]).map((e) => e.path);
    expect(names.some((n) => n.includes('\n'))).toBe(false);
    expect(names.some((n) => n.startsWith('bad-'))).toBe(false);
    expect(tree?.hidden).toBeGreaterThanOrEqual(2);
    expect(names).toContain('a‮b.txt');
    // The environment the files door hands git: never a variable of the test's.
    expect(gitEnvFor(world.home)['GIT_CONFIG_GLOBAL']).toBe('/dev/null');
  }, 60_000);

  // ---- THE FIX ROUND (build/p382/SPEC.md §As built, the fix round) ----

  it('F14 LARGE FILES, BOTH SIDES: a committed 220,000-byte file sends HEAD\'s first 90,000 bytes and its size, never same (the second fix round), and a commit\'s file sends them too', async () => {
    const root = join(scratch, 'f14');
    mkdirSync(root);
    const home = join(root, 'home');
    const repo = join(root, 'r');
    mkdirSync(home);
    mkdirSync(repo);
    gitIn(home, repo, ['init', '--quiet', '-b', 'main']);
    // Every line numbered, so a cut in the wrong place cannot read equal.
    const body = Array.from({ length: 20_000 }, (_, i) => `line ${String(i).padStart(5, '0')}\n`).join('').slice(0, 220_000);
    writeFileSync(join(repo, 'large.txt'), body);
    gitIn(home, repo, ['add', '-A']);
    gitIn(home, repo, ['commit', '--quiet', '-m', 'large'], '2026-01-01T00:00:00Z');
    const sha = gitIn(home, repo, ['rev-parse', 'HEAD']).trim();
    const port = createFilesPort({});
    const dev = deviceFor(repo, 'e'.repeat(32));
    const same = await read(port, dev, 'file', 'path=large.txt');
    expect(same?.status).toBe('ok');
    expect(b64(same?.work)).toBe(body.slice(0, 90_000));
    // Unchanged, but cut: both sides are sent, so nothing is claimed past the cut.
    expect(same?.head).toMatchObject({ bytes: 220_000, truncated: true, binary: false });
    expect(b64(same?.head)).toBe(body.slice(0, 90_000));
    // The tail changed past the cut: HEAD's own first 90,000 bytes, never an empty side.
    writeFileSync(join(repo, 'large.txt'), `${body}more\n`);
    const changed = await read(port, dev, 'file', 'path=large.txt');
    expect(changed?.head).toMatchObject({ bytes: 220_000, truncated: true, binary: false });
    expect(b64(changed?.head)).toBe(body.slice(0, 90_000));
    const commitFile = await read(port, dev, 'commit', `sha=${sha}&path=large.txt`);
    expect(commitFile?.status).toBe('ok');
    expect(commitFile?.new).toMatchObject({ bytes: 220_000, truncated: true });
    expect(b64(commitFile?.new)).toBe(body.slice(0, 90_000));
    for (const answer of [same, changed, commitFile]) expect(Buffer.byteLength(JSON.stringify(answer))).toBeLessThanOrEqual(DOOR_ANSWER_MAX_BYTES);
  }, 60_000);

  it('F17 NEVER SAME PAST THE CUT (the second fix round, the reverify\'s R3): a 220,000-byte file changed only at byte 150,000, at the same size, is listed as changed and its HEAD side is sent, never same; a small unchanged file is still same', async () => {
    const root = join(scratch, 'f17');
    mkdirSync(root);
    const home = join(root, 'home');
    const repo = join(root, 'r');
    mkdirSync(home);
    mkdirSync(repo);
    gitIn(home, repo, ['init', '--quiet', '-b', 'main']);
    const body = Array.from({ length: 22_000 }, (_, i) => `${String(i).padStart(9, '0')}\n`).join('');
    expect(body.length).toBe(220_000);
    writeFileSync(join(repo, 'late.txt'), body);
    writeFileSync(join(repo, 'small.txt'), 'small\n');
    gitIn(home, repo, ['add', '-A']);
    gitIn(home, repo, ['commit', '--quiet', '-m', 'late'], '2026-01-01T00:00:00Z');
    writeFileSync(join(repo, 'late.txt'), `${body.slice(0, 150_000)}Z${body.slice(150_001)}`);
    const port = createFilesPort({});
    const dev = deviceFor(repo, 'f'.repeat(32));
    const changes = await read(port, dev, 'changes', '');
    expect(JSON.stringify(changes?.files)).toContain('late.txt');
    const late = await read(port, dev, 'file', 'path=late.txt');
    expect(late?.status).toBe('ok');
    expect(late?.head).not.toBe('same');
    expect(late?.head).toMatchObject({ bytes: 220_000, truncated: true });
    expect(late?.work).toMatchObject({ bytes: 220_000, truncated: true });
    const small = await read(port, dev, 'file', 'path=small.txt');
    expect(small?.head).toBe('same');
  }, 60_000);

  it('F15 A SUBMODULE RUNS NOTHING: its own config names a clean filter and an fsmonitor, its own attributes name the filter; every route read, no marker (the attack lens\'s A1)', async () => {
    const root = join(scratch, 'f15');
    mkdirSync(root);
    const home = join(root, 'home');
    mkdirSync(home);
    const subsrc = join(root, 'subsrc');
    mkdirSync(subsrc);
    gitIn(home, subsrc, ['init', '--quiet', '-b', 'main']);
    writeFileSync(join(subsrc, 's.txt'), 'one\n');
    gitIn(home, subsrc, ['add', '.']);
    gitIn(home, subsrc, ['commit', '--quiet', '-m', 's1'], '2026-01-01T00:00:00Z');
    const repo = join(root, 'r');
    mkdirSync(repo);
    gitIn(home, repo, ['init', '--quiet', '-b', 'main']);
    writeFileSync(join(repo, 'README.md'), 'hi\n');
    gitIn(home, repo, ['add', '.']);
    gitIn(home, repo, ['commit', '--quiet', '-m', 'r1'], '2026-01-01T00:00:00Z');
    gitIn(home, repo, ['-c', 'protocol.file.allow=always', 'submodule', 'add', '--quiet', subsrc, 'sub']);
    gitIn(home, repo, ['commit', '--quiet', '-m', 'add sub'], '2026-01-02T00:00:00Z');
    const marker = join(root, 'MARKER');
    const script = join(root, 'mark.sh');
    writeFileSync(script, `#!/bin/sh\necho ran >> ${JSON.stringify(marker)}\ncat\n`, { mode: 0o755 });
    const sub = join(repo, 'sub');
    gitIn(home, sub, ['config', 'filter.evil.clean', script]);
    gitIn(home, sub, ['config', 'core.fsmonitor', script]);
    const subGit = join(repo, '.git', 'modules', 'sub');
    mkdirSync(join(subGit, 'info'), { recursive: true });
    writeFileSync(join(subGit, 'info', 'attributes'), '* filter=evil\n');
    // The control: a plain status in the submodule runs the filter, so the marker is live.
    writeFileSync(join(sub, 's.txt'), 'two\n');
    spawnSync('git', ['-c', 'core.fsmonitor=false', 'status', '--porcelain'], { cwd: sub, env: gitEnvFor(home) });
    expect(readFileSync(marker, 'utf8')).toContain('ran');
    unlinkSync(marker);
    await new Promise((r) => setTimeout(r, 1_100));
    writeFileSync(join(sub, 's.txt'), 'three\n');
    const port = createFilesPort({});
    const dev = deviceFor(repo, 'f'.repeat(32));
    const head = gitIn(home, repo, ['rev-parse', 'HEAD']).trim();
    for (const [route, query] of [['changes', ''], ['tree', 'path=.&depth=3'], ['tree', 'path=sub'], ['file', 'path=README.md'], ['log', ''], ['commit', `sha=${head}`]] as [Route, string][]) {
      expect((await read(port, dev, route, query))?.status, `${route} ${query}`).not.toBe('failed');
    }
    let ran = '';
    try {
      ran = readFileSync(marker, 'utf8');
    } catch {
      ran = '';
    }
    expect(ran).toBe('');
    // Every status of the files door carries the switch that keeps git out of a submodule.
    for (const args of gitCalls.filter((a) => a.includes('status'))) expect(args).toContain('--ignore-submodules=all');
  }, 60_000);

  it('F16 THE OWNER\'S MAIN THREAD: a root listing of 60,000 index entries and changes over 4,000 new files never hold the event loop 60 ms (the attack lens\'s A5: 159 to 174 and 57 to 71 before)', async () => {
    const root = join(scratch, 'f16');
    mkdirSync(root);
    const home = join(root, 'home');
    const repo = join(root, 'r');
    mkdirSync(home);
    mkdirSync(repo);
    gitIn(home, repo, ['init', '--quiet', '-b', 'main']);
    writeFileSync(join(repo, 'seed.txt'), 's\n');
    gitIn(home, repo, ['add', '.']);
    gitIn(home, repo, ['commit', '--quiet', '-m', 'c'], '2026-01-01T00:00:00Z');
    const blob = gitIn(home, repo, ['hash-object', '-w', 'seed.txt']).trim();
    const lines: string[] = [];
    for (let i = 0; i < 60_000; i += 1) lines.push(`100644 ${blob}\tdeep/d${String(i % 300)}/f${String(i)}.txt`);
    gitIn(home, repo, ['update-index', '--index-info'], undefined, `${lines.join('\n')}\n`);
    mkdirSync(join(repo, 'u'));
    for (let i = 0; i < 4_000; i += 1) writeFileSync(join(repo, 'u', `n${String(i)}.txt`), String(i));
    const port = createFilesPort({});
    const dev = deviceFor(repo, '9'.repeat(32));
    /** The worst lateness of a 5 ms timer while `work` runs: the longest the event loop was held. */
    const stallOf = async <T,>(work: () => Promise<T>): Promise<{ value: T; worst: number }> => {
      let last = performance.now();
      let worst = 0;
      const sampler = setInterval(() => {
        const now = performance.now();
        worst = Math.max(worst, now - last - 5);
        last = now;
      }, 5);
      try {
        const value = await work();
        worst = Math.max(worst, performance.now() - last - 5);
        return { value, worst };
      } finally {
        clearInterval(sampler);
      }
    };
    // THE CONTROL: the same timer's worst lateness over an idle wait of the same order, read just before, so a
    // machine busy with other suites (the whole battery runs files side by side) is not read as this door's block.
    const idle = await stallOf(() => new Promise((r) => setTimeout(r, 400)));
    const tree = await stallOf(() => read(port, dev, 'tree', 'path=.&depth=3'));
    const changes = await stallOf(() => read(port, dev, 'changes', ''));
    process.stdout.write(`[F16] worst block: tree ${tree.worst.toFixed(1)} ms, changes ${changes.worst.toFixed(1)} ms, idle ${idle.worst.toFixed(1)} ms\n`);
    expect(tree.value?.status).toBe('ok');
    expect(changes.value?.status).toBe('ok');
    expect(tree.worst).toBeLessThan(60 + idle.worst);
    expect(changes.worst).toBeLessThan(60 + idle.worst);
  }, 120_000);
});
