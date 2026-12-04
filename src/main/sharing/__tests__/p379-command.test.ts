/**
 * Phase 379 rows C1 to C8 (build/p379/SPEC.md §9.1): the folder's one command,
 * `bin/shared`, driven under `/bin/sh` AND `/bin/dash` with the spool served in
 * this process by the SHIPPING `serveSpool` over a real hub. Every command is
 * started with a plain PATH and a scratch HOME, and every child it starts is
 * waited for; none outlives its row.
 */

import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import {
  COMMAND_WORDS,
  SHARED_COMMAND_TEXT,
  clockOf,
  parseSpoolRequest,
  spoolAnswerOf,
  spoolNotAnswered,
  type SpoolRequest
} from '../command';
import { ensureSharedFolder, materialize, serveSpool, writeIdentityFiles } from '../folder';
import { Hub } from '../hub';
import { memberIdOf, readState } from '../state-files';

const OWNER = memberIdOf('owner-signing-key');
const DEVICE = memberIdOf('device-signing-key');
const LABELS: Record<string, string> = { [OWNER]: 'This Mac', [DEVICE]: 'Studio' };

let scratch = '';
let home = '';
const children = new Set<ChildProcess>();
const savedEnv = { GIT_CONFIG_GLOBAL: process.env['GIT_CONFIG_GLOBAL'], GIT_CONFIG_NOSYSTEM: process.env['GIT_CONFIG_NOSYSTEM'] };

interface Ran {
  code: number;
  stdout: string;
  stderr: string;
  ms: number;
}

function shared(shell: string, dir: string, args: string[], env: Record<string, string> = {}): Promise<Ran> {
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn(shell, [join(dir, 'bin', 'shared'), ...args], {
      env: { PATH: '/usr/bin:/bin:/usr/sbin:/sbin', HOME: home, LANG: 'en_US.UTF-8', ...env },
      stdio: ['ignore', 'pipe', 'pipe']
    });
    children.add(child);
    let stdout = '';
    let stderr = '';
    child.stdout?.on('data', (c: Buffer) => (stdout += c.toString('utf8')));
    child.stderr?.on('data', (c: Buffer) => (stderr += c.toString('utf8')));
    child.on('close', (code) => {
      children.delete(child);
      resolve({ code: code ?? -1, stdout, stderr, ms: Date.now() - started });
    });
  });
}

interface World {
  dir: string;
  hub: Hub;
  stop: () => void;
  runs: SpoolRequest[];
  delayMs: number;
}

let worldSeq = 0;
async function world(): Promise<World> {
  worldSeq += 1;
  const project = join(scratch, `project-${String(worldSeq)}`);
  mkdirSync(project);
  const shareId = worldSeq.toString(16).padStart(32, 'c');
  const made = ensureSharedFolder(project, shareId);
  if (!made.ok) throw new Error(made.sentence);
  const hub = await Hub.open(shareId, join(scratch, 'hubs'), OWNER);
  writeIdentityFiles(made.dir, OWNER, LABELS);
  const place = async (): Promise<void> => {
    const tree = await hub.tree();
    materialize(made.dir, hub.tip() ?? '', tree.filter((f) => f.path.startsWith('state/')), 'state');
  };
  await place();
  const w: World = { dir: made.dir, hub, stop: () => undefined, runs: [], delayMs: 0 };
  w.stop = serveSpool(made.dir, async (request) => {
    w.runs.push(request);
    if (w.delayMs > 0) await new Promise((r) => setTimeout(r, w.delayMs));
    const answer = await hub.propose(request.op, OWNER, request.write);
    await place();
    return spoolAnswerOf(request, answer, (member) => LABELS[member] ?? member);
  });
  return w;
}

beforeAll(() => {
  scratch = realpathSync(mkdtempSync(join(tmpdir(), 'p379-command-')));
  home = join(scratch, 'home');
  mkdirSync(home);
  const empty = join(scratch, 'empty.gitconfig');
  writeFileSync(empty, '');
  process.env['GIT_CONFIG_GLOBAL'] = empty;
  process.env['GIT_CONFIG_NOSYSTEM'] = '1';
});

afterAll(() => {
  for (const child of children) if (child.exitCode === null) child.kill('SIGKILL');
  for (const [key, value] of Object.entries(savedEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  rmSync(scratch, { recursive: true, force: true });
});

describe.each(['/bin/sh', '/bin/dash'])('Phase 379 command under %s', (shell) => {
  it('C1 take answers yours, then held by the holder’s label with its UTC time', async () => {
    const w = await world();
    try {
      const mine = await shared(shell, w.dir, ['take', '555']);
      expect(mine).toMatchObject({ code: 0, stdout: '555 is yours\n', stderr: '' });
      const theirs = await w.hub.propose({ op: 'take', key: '556', stage: 'build' }, DEVICE, 'b'.repeat(32));
      const refused = await shared(shell, w.dir, ['take', '556', 'verify']);
      expect(refused.code).toBe(1);
      expect(refused.stdout).toBe(`refused. 556 is held by Studio since ${clockOf(theirs.since ?? 0)}\n`);
      expect(refused.stdout).toMatch(/since [0-9]{2}:[0-9]{2}Z\n$/);
      // The default stage when none is named.
      expect(readState(await w.hub.tree()).claims.find((c) => c.key === '555')?.stage).toBe('taken');
    } finally {
      w.stop();
      w.hub.close();
    }
  }, 30_000);

  it('C2 stage, free, note and done each print their line and exit 0; their refusals exit 1', async () => {
    const w = await world();
    try {
      expect(await shared(shell, w.dir, ['take', 'k1', 'build'])).toMatchObject({ code: 0, stdout: 'k1 is yours\n' });
      expect(await shared(shell, w.dir, ['stage', 'k1', 'verify'])).toMatchObject({ code: 0, stdout: 'k1 is at verify\n' });
      expect(await shared(shell, w.dir, ['free', 'k1'])).toMatchObject({ code: 0, stdout: 'k1 is free\n' });
      expect(await shared(shell, w.dir, ['stage', 'k1', 'verify'])).toMatchObject({ code: 1, stdout: 'refused. k1 is free\n' });
      await w.hub.propose({ op: 'setup', step: 'folder', percent: 1 }, DEVICE, 'c'.repeat(32));
      expect(await shared(shell, w.dir, ['note', 'Studio', 'May I take 557?'])).toMatchObject({ code: 0, stdout: `${COMMAND_WORDS.noted}\n` });
      const note = readState(await w.hub.tree()).notes[0];
      expect(note).toMatchObject({ member: OWNER, to: DEVICE, text: 'May I take 557?' });
      expect(await shared(shell, w.dir, ['done', note?.id ?? ''])).toMatchObject({ code: 0, stdout: `${COMMAND_WORDS.noteDone}\n` });
      expect(await shared(shell, w.dir, ['done', note?.id ?? ''])).toMatchObject({ code: 1, stdout: `${COMMAND_WORDS.noNote}\n` });
      expect(await shared(shell, w.dir, ['take', 'Bad Key'])).toMatchObject({ code: 1, stdout: `${COMMAND_WORDS.badKey}\n` });
      expect(await shared(shell, w.dir, ['take', 'ok', 'Bad'])).toMatchObject({ code: 1, stdout: `${COMMAND_WORDS.badStage}\n` });
      expect(await shared(shell, w.dir, ['note', 'nobody', 'hi'])).toMatchObject({ code: 1, stdout: `${COMMAND_WORDS.noMember}\n` });
      expect(await shared(shell, w.dir, ['note', DEVICE, 'by id'])).toMatchObject({ code: 0 });
    } finally {
      w.stop();
      w.hub.close();
    }
  }, 60_000);

  it('C3 status and wait read the files with no Tortie', async () => {
    const w = await world();
    try {
      await shared(shell, w.dir, ['take', 'k2', 'build']);
      await w.hub.propose({ op: 'take', key: 'k3', stage: 'verify' }, DEVICE, 'd'.repeat(32));
      await w.hub.propose({ op: 'note', to: OWNER, text: 'hello' }, DEVICE, 'e'.repeat(32));
      materialize(w.dir, w.hub.tip() ?? '', (await w.hub.tree()).filter((f) => f.path.startsWith('state/')), 'state');
    } finally {
      w.stop();
    }
    expect(existsSync(join(w.dir, '.alive'))).toBe(false);
    const reading = readState(await w.hub.tree());
    const status = await shared(shell, w.dir, ['status']);
    expect(status.code).toBe(0);
    const k2 = reading.claims.find((c) => c.key === 'k2');
    const k3 = reading.claims.find((c) => c.key === 'k3');
    const note = reading.notes[0];
    expect(status.stdout).toBe(
      [
        'Tortie is not running on this Mac.',
        `k2 build you since ${clockOf(k2?.since ?? 0)}`,
        `k3 verify Studio since ${clockOf(k3?.since ?? 0)}`,
        `note ${note?.id ?? ''} from Studio`,
        ''
      ].join('\n')
    );
    expect(await shared(shell, w.dir, ['wait', '1'])).toMatchObject({ code: 2, stdout: 'no change\n' });
    const waiting = shared(shell, w.dir, ['wait', '10']);
    await new Promise((r) => setTimeout(r, 1_200));
    await w.hub.propose({ op: 'free', key: 'k3' }, DEVICE, 'f'.repeat(32));
    materialize(w.dir, w.hub.tip() ?? '', (await w.hub.tree()).filter((f) => f.path.startsWith('state/')), 'state');
    const changed = await waiting;
    expect(changed).toMatchObject({ code: 0, stdout: 'changed\n' });
    expect(changed.ms).toBeLessThan(5_000);
    w.hub.close();
  }, 60_000);

  it('C4 a stale .alive answers at once that Tortie is not running, and writes no request', async () => {
    const w = await world();
    w.stop();
    try {
      writeFileSync(join(w.dir, '.alive'), `${String(Math.floor(Date.now() / 1000) - 60)}\n`);
      const ran = await shared(shell, w.dir, ['take', 'k']);
      expect(ran).toMatchObject({ code: 2, stdout: `${COMMAND_WORDS.notRunning}\n` });
      expect(ran.ms).toBeLessThan(2_000);
      rmSync(join(w.dir, '.alive'));
      expect(await shared(shell, w.dir, ['free', 'k'])).toMatchObject({ code: 2, stdout: `${COMMAND_WORDS.notRunning}\n` });
      expect(readdirSync(join(w.dir, '.spool'))).toEqual([]);
    } finally {
      w.hub.close();
    }
  }, 30_000);

  it('C5 a withdraw racing a claim answers exactly once', async () => {
    const w = await world();
    try {
      // (a) Tortie looks alive but does not claim: the command withdraws, and the request never runs.
      w.stop();
      writeFileSync(join(w.dir, '.alive'), `${String(Math.floor(Date.now() / 1000))}\n`);
      const withdrawn = await shared(shell, w.dir, ['take', 'w1'], { TORTIE_SHARED_WAIT: '1' });
      expect(withdrawn).toMatchObject({ code: 2, stdout: `${COMMAND_WORDS.notRunning}\n` });
      expect(readdirSync(join(w.dir, '.spool')).filter((n) => n.endsWith('.gone'))).toHaveLength(1);
      w.stop = serveSpool(w.dir, async (request) => {
        w.runs.push(request);
        if (w.delayMs > 0) await new Promise((r) => setTimeout(r, w.delayMs));
        const answer = await w.hub.propose(request.op, OWNER, request.write);
        return spoolAnswerOf(request, answer, (member) => LABELS[member] ?? member);
      });
      await new Promise((r) => setTimeout(r, 600));
      expect(w.runs).toHaveLength(0);
      // (b) Tortie claims it within a poll and answers after the command's first 1 s wait and inside its
      // second: the withdraw loses, and the answer is printed once.
      w.delayMs = 1_300;
      const late = await shared(shell, w.dir, ['take', 'w2'], { TORTIE_SHARED_WAIT: '1' });
      expect(late).toMatchObject({ code: 0, stdout: 'w2 is yours\n' });
      expect(w.runs.map((r) => r.op)).toEqual([{ op: 'take', key: 'w2', stage: 'taken' }]);
      expect(readdirSync(join(w.dir, '.spool')).filter((n) => n.includes(w.runs[0]?.name ?? '-'))).toEqual([]);
    } finally {
      w.stop();
      w.hub.close();
    }
  }, 60_000);

  it('C6 the command holds no git, no network call, no eval and no sourcing; the folder holds its bytes, 0755', async () => {
    for (const word of [/git/i, /curl/, /wget/, /\bnc\b/, /\/dev\/(tcp|udp)/, /\beval\b/, /\bsource\b/, /^\s*\.\s/m, /;\s*\.\s/, /\bexec\b/, /\bssh\b/, /https?:/]) {
      expect(SHARED_COMMAND_TEXT).not.toMatch(word);
    }
    const w = await world();
    w.stop();
    w.hub.close();
    expect(readFileSync(join(w.dir, 'bin', 'shared'), 'utf8')).toBe(SHARED_COMMAND_TEXT);
    // The shell parses it whole (no syntax error under either shell).
    expect(await shared(shell, w.dir, [])).toMatchObject({ code: 2, stdout: '' });
  });

  it('C7 what an agent types is never run: a key or a note holding shell text', async () => {
    const w = await world();
    try {
      const pwned = join(scratch, `pwned-${String(worldSeq)}`);
      expect(await shared(shell, w.dir, ['take', `$(touch ${pwned})`])).toMatchObject({ code: 1, stdout: `${COMMAND_WORDS.badKey}\n` });
      await w.hub.propose({ op: 'setup', step: 'code', percent: 5 }, DEVICE, 'a1'.repeat(16));
      const text = `$(touch ${pwned}2) \`touch ${pwned}3\` 'single' "double" \\ back %s %n`;
      expect(await shared(shell, w.dir, ['note', 'Studio', text])).toMatchObject({ code: 0 });
      expect(readState(await w.hub.tree()).notes[0]?.text).toBe(text);
      expect(existsSync(pwned)).toBe(false);
      expect(existsSync(`${pwned}2`)).toBe(false);
      expect(existsSync(`${pwned}3`)).toBe(false);
    } finally {
      w.stop();
      w.hub.close();
    }
  }, 30_000);

  it('C9 (the fix round, lens B) a label holding backslash escapes is printed as written, never as the escapes it names; no echo prints an expansion', async () => {
    const w = await world();
    try {
      // The joined Mac's own label, as names.json carries it: backslash escapes visibleTextRefusal lets through.
      const sly = 'Ev\\033[31mil\\a\\c tail';
      writeIdentityFiles(w.dir, OWNER, { [OWNER]: 'This Mac', [DEVICE]: sly });
      await w.hub.propose({ op: 'take', key: 'k9', stage: 'build' }, DEVICE, '9'.repeat(32));
      await w.hub.propose({ op: 'note', to: OWNER, text: 'hello' }, DEVICE, '8'.repeat(32));
      materialize(w.dir, w.hub.tip() ?? '', (await w.hub.tree()).filter((f) => f.path.startsWith('state/')), 'state');
      const status = await shared(shell, w.dir, ['status']);
      expect(status.code).toBe(0);
      expect(status.stdout).toContain(`k9 build ${sly} since `);
      expect(status.stdout).toContain(` from ${sly}\n`);
      // No byte below a space but the line ends, and no ESC or BEL above all.
      expect([...status.stdout].some((ch) => ch !== '\n' && ch.charCodeAt(0) < 0x20)).toBe(false);
    } finally {
      w.stop();
      w.hub.close();
    }
    // The text itself: every echo prints only Tortie's fixed words, never an expansion.
    const echoes = SHARED_COMMAND_TEXT.split('\n').filter((line) => /(^|[\s;{(|&])echo\b/.test(line));
    expect(echoes.length).toBeGreaterThan(0);
    for (const line of echoes) expect(line.slice(line.indexOf('echo')), line).not.toMatch(/\$/);
  }, 30_000);

  it('C8 usage: no verb, an unknown verb or the wrong count answers usage on stderr and exits 2', async () => {
    const w = await world();
    w.stop();
    w.hub.close();
    for (const args of [[], ['push'], ['take'], ['take', 'a', 'b', 'c'], ['stage', 'k'], ['note', 'x'], ['wait', 'soon']]) {
      const ran = await shared(shell, w.dir, args);
      expect(ran.code).toBe(2);
      expect(ran.stdout).toBe('');
      expect(ran.stderr).toMatch(/^usage: shared /);
    }
  });
});

describe('Phase 379 command grammar', () => {
  it('C2 the one grammar: verbs, fields, the default stage and every refusal', () => {
    const stem = '1800000000000-7-0badcafe';
    const resolve = (to: string): string | null => (to === 'Studio' ? DEVICE : /^[0-9a-f]{12}$/.test(to) ? to : null);
    const read = (text: string): ReturnType<typeof parseSpoolRequest> => parseSpoolRequest(stem, Buffer.from(text, 'utf8'), resolve);
    expect(read('take\nk')).toMatchObject({ name: stem, op: { op: 'take', key: 'k', stage: 'taken' } });
    expect(read('take\nk\nverify')).toMatchObject({ op: { op: 'take', key: 'k', stage: 'verify' } });
    expect(read('note\nStudio\ntwo\nlines')).toMatchObject({ op: { op: 'note', to: DEVICE, text: 'two\nlines' } });
    expect(read('free\nk\nextra')).toEqual({ refusal: COMMAND_WORDS.unreadable });
    expect(read('take\nk\na\nb')).toEqual({ refusal: COMMAND_WORDS.badStage });
    expect(read('push\nk')).toEqual({ refusal: COMMAND_WORDS.unreadable });
    expect(read('take')).toEqual({ refusal: COMMAND_WORDS.unreadable });
    expect(read('note\nStudio\nzero​width')).toEqual({ refusal: COMMAND_WORDS.badText });
    expect(parseSpoolRequest('../x', Buffer.from('take\nk'), resolve)).toEqual({ refusal: COMMAND_WORDS.unreadable });
    expect(parseSpoolRequest(stem, Buffer.from([0xff, 0x0a, 0x6b]), resolve)).toEqual({ refusal: COMMAND_WORDS.unreadable });
    expect(spoolNotAnswered('his Mac')).toBe(`unanswered\nnot answered: his Mac is not answering. Takes and notes wait.\n`);
    expect(spoolNotAnswered('bad‮label')).toBe(`unanswered\nnot answered: his Mac is not answering. Takes and notes wait.\n`);
  });
});
