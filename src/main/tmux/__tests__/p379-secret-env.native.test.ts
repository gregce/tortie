/**
 * THE PROOF that a builder key reaches a session and nothing else (Phase 379,
 * build/p379/SPEC.md D27 and §0.1 item 10, rows TE1 to TE6), through REAL tmux:
 * the vendored 3.7b and Homebrew's 3.6a, each on its own scratch server.
 *
 * Every create goes through the SHIPPING `createSession` (../sessions.ts) and
 * the SHIPPING exec plane (../../machines/exec-plane.ts's `execOn`, which
 * composes `-N` through `tmuxCommand` and hands the keys as the client's
 * environment): only `execTmux`'s CONTEXT is replaced, by a local context aimed
 * at the scratch server. So what this file measures is what a keyed create in
 * the app sends.
 *
 *  - TE1 the pane holds the value: a 64-byte and a 4,096-byte key read back by
 *    the pane's own `printf`, byte count and bytes.
 *  - TE2 no `ps -o command` line holds it: the scratch server is STOPPED
 *    (SIGSTOP) as the keyed create's client is spawned, so that client waits
 *    with its command line in the process table, and the whole table is read
 *    while it waits (the attack's 10 s window, held open on purpose).
 *  - TE3 no line of the server's message log holds it, while the log does hold
 *    the keyed create's own `new-session` line (so the log was read, not
 *    empty), on a server of its own.
 *  - TE4 the person's own `-e` wins over a key of the same name.
 *  - TE5 the session environment is clean after the create: the name is gone
 *    from it, and no line of it holds the value; the name stays listed once in
 *    `update-environment` however many keyed creates ran.
 *  - TE6 `-N` with no server starts none: the shipping exec plane's keyed
 *    `new-session` answers `no server running` and no server comes up, and a
 *    keyed `createSession` with no server fails with one sentence.
 *
 * NEEDS `/bin/ps` AND `lsof`, so it runs OUTSIDE the history sandbox (the
 * integrator names it, build/p379/SPEC.md §13.3 step 4). Where `/bin/ps`
 * cannot be read the whole file is SKIPPED with that reason, before any server
 * is started, because a server this file could not prove gone must never be
 * left. Every key is made up here (a canary nobody holds). SAFETY: its own
 * sockets (`gmux-p379te-…`) under a scratch `TMUX_TMPDIR`, never `-L gmux`;
 * every server is ended by build/scratch-tmux.mjs's `endScratchServer`, which
 * proves it gone, in `afterAll` and before each next server, every server
 * registered BEFORE a row asserts anything about it, and a last net in
 * `afterAll` ends any process naming one of this process's own sockets by pid;
 * nothing under a real home is read.
 */

import { execFile, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { ExecTmuxOptions } from '../../machines/exec-plane';
import type { LocalMachineContext } from '../../machines/context';

const run = promisify(execFile);
const REPO = resolve(__dirname, '../../../..');
const VENDORED = join(REPO, 'build/vendor/tmux/bin/tmux');
const HOMEBREW = '/opt/homebrew/bin/tmux';

/** Can this process read the process table? Not inside the history sandbox. */
const PS_WORKS = spawnSync('/bin/ps', ['-p', String(process.pid), '-o', 'pid='], { encoding: 'utf8' }).status === 0;

/** A short scratch root: a socket path is limited to 104 bytes on macOS. Never /private/tmp. */
function scratchParent(): string {
  try {
    const t = realpathSync(tmpdir());
    if (t.startsWith('/private/var/tmp/') && t.length < 48) return t;
  } catch {
    // fall through
  }
  return '/private/var/tmp';
}

const root = PS_WORKS ? realpathSync(mkdtempSync(join(scratchParent(), 'p379te-'))) : '';
const tt = PS_WORKS ? join(root, 't') : '';
const home = PS_WORKS ? join(root, 'home') : '';
const conf = PS_WORKS ? join(root, 'gmux-tmux.conf') : '';

/** The environment every tmux this file starts runs under: nothing of the runner's. */
function cleanEnv(): NodeJS.ProcessEnv {
  return {
    PATH: '/usr/bin:/bin:/usr/sbin:/sbin',
    HOME: home,
    SHELL: '/bin/sh',
    LANG: 'en_US.UTF-8',
    TMUX_TMPDIR: tt,
    HISTFILE: '/dev/null'
  };
}

/** The made-up keys: a name with a key's shape, values nobody holds. */
const NAME = 'P379TE_API_KEY';
const OTHER = 'P379TE_TOKEN';
/** What every canary begins with: in no socket name, folder or argv this file writes. */
const MARK = 'zq9k';
const canary = (n: number, tag: string): string => `${MARK}${tag}${'Q'.repeat(Math.max(0, n))}`.slice(0, n);

/** The scratch server the shipping door is aimed at, and the hold the next keyed create meets. */
let current: { ctx: LocalMachineContext; serverPid: number } | null = null;
let holdNextKeyed: ((table: string) => void) | null = null;

function psTable(): string {
  return spawnSync('/bin/ps', ['-Ao', 'pid,command'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).stdout ?? '';
}

vi.mock('../supervisor', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../supervisor')>();
  const plane = await import('../../machines/exec-plane');
  return {
    ...actual,
    // The shipping composition's one door, aimed at the scratch server's context.
    execTmux: async (args: string[], options?: ExecTmuxOptions) => {
      if (current === null) throw new Error('no scratch server is current');
      const target = current;
      if (holdNextKeyed !== null && args[0] === 'new-session' && options?.env !== undefined) {
        const see = holdNextKeyed;
        holdNextKeyed = null;
        process.kill(target.serverPid, 'SIGSTOP');
        try {
          const running = plane.execOn(target.ctx, args, options);
          await new Promise((r) => setTimeout(r, 500));
          see(psTable());
          process.kill(target.serverPid, 'SIGCONT');
          return await running;
        } finally {
          try {
            process.kill(target.serverPid, 'SIGCONT');
          } catch {
            // already gone
          }
        }
      }
      return plane.execOn(target.ctx, args, options);
    }
  };
});

const { createSession } = await import('../sessions');
const { execOn } = await import('../../machines/exec-plane');

/** build/scratch-tmux.mjs's one teardown, read by path so no type is asked of an .mjs. */
type EndScratchServer = (socket: string, opts: { candidates: string[]; env: NodeJS.ProcessEnv }) => {
  ok: boolean;
  left: unknown[];
};
let endScratchServer: EndScratchServer | null = null;
const started: Array<{ bin: string; sock: string }> = [];
let serial = 0;

async function tmux(bin: string, sock: string, args: readonly string[]): Promise<{ stdout: string; stderr: string; code: number }> {
  try {
    const { stdout, stderr } = await run(bin, ['-L', sock, '-f', conf, ...args], { env: cleanEnv(), timeout: 20_000 });
    return { stdout, stderr, code: 0 };
  } catch (err) {
    const e = err as { stdout?: string; stderr?: string; code?: number };
    return { stdout: e.stdout ?? '', stderr: e.stderr ?? '', code: typeof e.code === 'number' ? e.code : 1 };
  }
}

/** A fresh scratch server on `bin`, started with NO key in its environment, made current. */
async function freshServer(bin: string): Promise<{ sock: string; ctx: LocalMachineContext }> {
  serial += 1;
  const sock = `gmux-p379te-${String(process.pid)}-${String(serial)}`;
  owe(bin, sock);
  const made = await tmux(bin, sock, ['new-session', '-d', '-s', 'base', '--', '/bin/sleep', '600']);
  expect(made.code).toBe(0);
  const pid = Number((await tmux(bin, sock, ['display-message', '-p', '#{pid}'])).stdout.trim());
  expect(Number.isInteger(pid) && pid > 0).toBe(true);
  const ctx: LocalMachineContext = {
    kind: 'local',
    machineId: 'local',
    bin,
    socket: sock,
    confPath: conf,
    binSource: 'dev-override',
    packaged: false
  };
  current = { ctx, serverPid: pid };
  return { sock, ctx };
}

/** Register a server this file must end, once. */
function owe(bin: string, sock: string): void {
  if (!started.some((s) => s.sock === sock)) started.push({ bin, sock });
}

function endAll(): void {
  if (endScratchServer === null) return;
  for (const s of started.splice(0)) {
    const ended = endScratchServer(s.sock, { candidates: [s.bin], env: cleanEnv() });
    expect(ended.left).toEqual([]);
  }
}

/**
 * The last net, for a server this file started and never registered (a row
 * that failed before it could): every process naming one of THIS process's
 * own sockets, `-L gmux-p379te-<this pid>-`, ended by pid, its command line
 * read again right before each signal. Nothing else is ever signalled.
 */
async function endOwnStragglers(): Promise<void> {
  const own = `-L gmux-p379te-${String(process.pid)}-`;
  const pids = (): number[] =>
    psTable()
      .split('\n')
      .filter((line) => line.includes(own))
      .map((line) => Number(line.trim().split(/\s+/)[0]))
      .filter((pid) => Number.isInteger(pid) && pid > 1 && pid !== process.pid);
  for (const signal of ['SIGTERM', 'SIGKILL'] as const) {
    for (const pid of pids()) {
      const command = spawnSync('/bin/ps', ['-p', String(pid), '-o', 'command='], { encoding: 'utf8' }).stdout ?? '';
      if (!command.includes(own)) continue;
      try {
        process.kill(pid, signal);
      } catch {
        // already gone
      }
    }
    await new Promise((r) => setTimeout(r, 500));
  }
}

/** Wait for a marker file a pane writes, up to 5 s. */
async function marker(path: string): Promise<string | null> {
  for (let i = 0; i < 100; i += 1) {
    if (existsSync(path)) {
      const text = readFileSync(path, 'utf8');
      if (text.endsWith('\n')) return text.slice(0, -1);
    }
    await new Promise((r) => setTimeout(r, 50));
  }
  return null;
}

beforeAll(async () => {
  if (!PS_WORKS) return;
  mkdirSync(tt, { recursive: true, mode: 0o700 });
  mkdirSync(home, { recursive: true });
  copyFileSync(join(REPO, 'resources/gmux-tmux.conf'), conf);
  const helperPath = join(REPO, 'build/scratch-tmux.mjs');
  endScratchServer = ((await import(helperPath)) as { endScratchServer: EndScratchServer }).endScratchServer;
  // Every client the shipping door spawns runs with process.env and the keys
  // over it, so it must find the scratch socket folder there.
  process.env['TMUX_TMPDIR'] = tt;
});

afterAll(async () => {
  if (!PS_WORKS) return;
  current = null;
  try {
    endAll();
  } finally {
    await endOwnStragglers();
    delete process.env['TMUX_TMPDIR'];
    rmSync(root, { recursive: true, force: true });
  }
});

const BUILDS: Array<[string, string]> = [
  ['3.7b', VENDORED],
  ['3.6a', HOMEBREW]
];

describe.skipIf(!PS_WORKS)('Phase 379 a key reaches the pane and nothing else (D27)', () => {
  describe.each(BUILDS)('tmux %s', (_label, bin) => {
    const present = existsSync(bin);

    it.skipIf(!present)('TE1 the pane holds the value, 64 and 4,096 bytes', async () => {
      endAll();
      await freshServer(bin);
      for (const size of [64, 4096]) {
        const value = canary(size, 'one');
        const out = join(root, `te1-${String(size)}-${String(serial)}`);
        const info = await createSession({
          displayName: `te1-${String(size)}`,
          cwd: home,
          argv: ['/bin/sh', '-c', `printf '%s\\n' "$${NAME}" > ${out}; sleep 600`],
          secretEnv: { [NAME]: value }
        });
        expect(info.sessionId.startsWith('$')).toBe(true);
        const seen = await marker(out);
        expect(seen?.length).toBe(size);
        expect(seen === value).toBe(true);
      }
    });

    it.skipIf(!present)('TE2 no process command line holds the value, while the keyed client waits on a stopped server', async () => {
      endAll();
      const { sock } = await freshServer(bin);
      const value = canary(64, 'two');
      let table = '';
      holdNextKeyed = (t) => {
        table = t;
      };
      const out = join(root, `te2-${String(serial)}`);
      await createSession({
        displayName: 'te2',
        cwd: home,
        argv: ['/bin/sh', '-c', `printf '%s\\n' "$${NAME}" > ${out}; sleep 600`],
        secretEnv: { [NAME]: value }
      });
      expect((await marker(out)) === value).toBe(true);
      // The held client WAS in the table, with -N and its new-session, and no line held the value.
      const held = table.split('\n').filter((line) => line.includes(`-L ${sock}`) && line.includes(' -s te2'));
      expect(held.length).toBeGreaterThan(0);
      expect(held.every((line) => line.includes(' -N ') && line.includes('new-session'))).toBe(true);
      expect(table.includes(value)).toBe(false);
      expect(table.includes(MARK)).toBe(false);
    });

    it.skipIf(!present)('TE3 no line of the server message log holds the value, and the log holds the keyed create', async () => {
      endAll();
      const { sock } = await freshServer(bin);
      const value = canary(64, 'three');
      const out = join(root, `te3-${String(serial)}`);
      await createSession({
        displayName: 'te3',
        cwd: home,
        argv: ['/bin/sh', '-c', `printf '%s\\n' "$${NAME}" > ${out}; sleep 600`],
        secretEnv: { [NAME]: value }
      });
      expect((await marker(out)) === value).toBe(true);
      const messages = (await tmux(bin, sock, ['show-messages'])).stdout;
      expect(messages.split('\n').some((line) => line.includes('new-session') && line.includes('te3'))).toBe(true);
      expect(messages.includes(value)).toBe(false);
      expect(messages.includes(MARK)).toBe(false);
    });

    it.skipIf(!present)('TE4 the person’s own -e wins over a key of the same name', async () => {
      endAll();
      await freshServer(bin);
      const out = join(root, `te4-${String(serial)}`);
      await createSession({
        displayName: 'te4',
        cwd: home,
        argv: ['/bin/sh', '-c', `printf '%s\\n' "$${NAME}" > ${out}; sleep 600`],
        env: { [NAME]: 'from-e' },
        secretEnv: { [NAME]: canary(64, 'four') }
      });
      expect(await marker(out)).toBe('from-e');
    });

    it.skipIf(!present)('TE5 the session environment is clean after, and each name is listed once', async () => {
      endAll();
      const { sock } = await freshServer(bin);
      const value = canary(64, 'five');
      const otherValue = canary(32, 'fiveb');
      const out = join(root, `te5-${String(serial)}`);
      const info = await createSession({
        displayName: 'te5',
        cwd: home,
        argv: ['/bin/sh', '-c', `printf '%s %s\\n' "$${NAME}" "$${OTHER}" > ${out}; sleep 600`],
        secretEnv: { [NAME]: value, [OTHER]: otherValue }
      });
      expect(await marker(out)).toBe(`${value} ${otherValue}`);
      const one = await tmux(bin, sock, ['show-environment', '-t', info.sessionId, NAME]);
      expect(one.code).not.toBe(0);
      expect(`${one.stdout}${one.stderr}`.includes(value)).toBe(false);
      const all = await tmux(bin, sock, ['show-environment', '-t', info.sessionId]);
      expect(all.stdout.includes(value)).toBe(false);
      expect(all.stdout.includes(otherValue)).toBe(false);
      const globalEnv = await tmux(bin, sock, ['show-environment', '-g']);
      expect(globalEnv.stdout.includes(MARK)).toBe(false);
      // A second keyed create lists nothing twice.
      const out2 = join(root, `te5b-${String(serial)}`);
      await createSession({
        displayName: 'te5b',
        cwd: home,
        argv: ['/bin/sh', '-c', `printf '%s\\n' "$${NAME}" > ${out2}; sleep 600`],
        secretEnv: { [NAME]: canary(64, 'fivec') }
      });
      expect(await marker(out2)).toBe(canary(64, 'fivec'));
      const listed = (await tmux(bin, sock, ['show-options', '-gv', 'update-environment'])).stdout
        .split('\n')
        .map((l) => l.trim());
      expect(listed.filter((l) => l === NAME)).toHaveLength(1);
      expect(listed.filter((l) => l === OTHER)).toHaveLength(1);
    });

    it.skipIf(!present)('TE6 -N with no server starts none, and a keyed create with no server fails with one sentence', async () => {
      endAll();
      const { sock, ctx } = await freshServer(bin);
      endAll();
      // The shipping exec plane's keyed new-session, the server gone.
      let refused: unknown = null;
      try {
        await execOn(ctx, ['new-session', '-d', '-s', 'te6', '--', '/bin/sleep', '600'], {
          env: { [NAME]: canary(64, 'six') },
          noStart: true
        });
      } catch (err) {
        refused = err;
      }
      // A server that came up anyway is this file's to end, whatever the row
      // reads, so it is registered BEFORE anything is asserted.
      const after = await tmux(bin, sock, ['list-sessions']);
      if (after.code === 0) owe(bin, sock);
      expect(refused).toMatchObject({ payload: { code: 'TMUX_UNREACHABLE' } });
      expect(String((refused as Error).message).includes(MARK)).toBe(false);
      expect(after.code).not.toBe(0);
      expect(after.stderr).toMatch(/no server running|error connecting to/);
      // And through createSession: refused before anything is created.
      let refusedCreate: unknown = null;
      try {
        await createSession({ displayName: 'te6b', cwd: home, argv: ['/bin/sleep', '600'], secretEnv: { [NAME]: canary(64, 'six') } });
      } catch (err) {
        refusedCreate = err;
      }
      const last = await tmux(bin, sock, ['list-sessions']);
      if (last.code === 0) owe(bin, sock);
      expect(refusedCreate).toMatchObject({ payload: { code: 'TMUX_UNREACHABLE' } });
      expect(last.code).not.toBe(0);
      current = null;
    });
  });
});
