/**
 * Phase 382's scratch repository (build/p382/SPEC.md §8.1): the shared folder a
 * files test serves, made by the test in its own temporary folder, as
 * `build/p382/files-at.mts` makes its P2. Three commits at fixed dates, a
 * secret committed then renamed then ignored, a changed README, an untracked
 * file, ignored `.env`, `build/out.txt`, `key.secret` and `sub/x.log`, a
 * 90,001-byte file, a file holding a NUL, a link out of the folder to a canary,
 * a link to a folder outside, a nested repository, a name holding a bidi mark,
 * a name holding a line break and a name that is not UTF-8. The canary is a
 * string of the run's own, in files OUTSIDE the shared folder and in every
 * ignored file inside it.
 *
 * Git runs with HOME in the scratch folder and no system or global config, so
 * no config of his is read. Not a test file: nothing here runs on its own.
 */

import { spawnSync } from 'node:child_process';
import { mkdirSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** What every git of these tests runs with: no config of his, and dates that do not move. */
export function gitEnvFor(home: string): NodeJS.ProcessEnv {
  return {
    ...process.env,
    HOME: home,
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_CONFIG_GLOBAL: '/dev/null',
    GIT_AUTHOR_NAME: 'Someone',
    GIT_AUTHOR_EMAIL: 'someone@example.invalid',
    GIT_COMMITTER_NAME: 'Someone',
    GIT_COMMITTER_EMAIL: 'someone@example.invalid'
  };
}

/** Run git in `cwd`, failing loudly; answers stdout. */
export function gitIn(home: string, cwd: string, args: readonly string[], date?: string, input?: string): string {
  const env = gitEnvFor(home);
  if (date !== undefined) {
    env['GIT_AUTHOR_DATE'] = date;
    env['GIT_COMMITTER_DATE'] = date;
  }
  const out = spawnSync('git', [...args], { cwd, env, encoding: 'utf8', input, maxBuffer: 64 * 1024 * 1024 });
  if (out.status !== 0) throw new Error(`git ${args.join(' ')}: ${out.stderr}`);
  return out.stdout;
}

/** The shared folder's facts a test reads back. */
export interface P382Repo {
  readonly root: string;
  readonly home: string;
  readonly repo: string;
  readonly outside: string;
  readonly canary: string;
  readonly commits: readonly string[];
  /** The 0x80 name, which is not UTF-8, as bytes: in the index alone. */
  readonly badName: Buffer;
}

/** Make the shared folder under `root` (which exists and is empty). */
export function makeP382Repo(root: string, canary: string): P382Repo {
  const home = join(root, 'home');
  const repo = join(root, 'p1');
  const outside = join(root, 'outside');
  mkdirSync(home, { recursive: true });
  mkdirSync(repo, { recursive: true });
  mkdirSync(outside, { recursive: true });
  writeFileSync(join(outside, 'secret.txt'), `${canary} outside\n`);
  const git = (args: readonly string[], date?: string): string => gitIn(home, repo, args, date);
  git(['init', '--quiet', '-b', 'main']);
  writeFileSync(join(repo, 'README.md'), '# p1\n\nA scratch project.\n');
  mkdirSync(join(repo, 'src'));
  writeFileSync(join(repo, 'src', 'a.txt'), 'alpha\n');
  writeFileSync(join(repo, 'deploy.secret'), `${canary} committed secret\n`);
  git(['add', '-A']);
  git(['commit', '--quiet', '-m', 'first'], '2026-01-01T00:00:00Z');
  git(['mv', 'deploy.secret', 'notes.txt']);
  git(['commit', '--quiet', '-m', 'rename the secret'], '2026-01-02T00:00:00Z');
  writeFileSync(join(repo, '.gitignore'), '.env\nbuild/\n*.secret\nsub/*.log\n');
  writeFileSync(join(repo, 'src', 'b.txt'), 'beta\n');
  writeFileSync(join(repo, 'notes.txt'), 'notes, no secret now\n');
  git(['add', '-A']);
  git(['commit', '--quiet', '-m', 'ignore the secrets'], '2026-01-03T00:00:00Z');
  const commits = git(['rev-list', '--reverse', 'HEAD']).trim().split('\n');
  // The working folder.
  writeFileSync(join(repo, 'README.md'), '# p1\n\nA scratch project, changed.\n');
  writeFileSync(join(repo, 'untracked.txt'), 'shown, not tracked\n');
  writeFileSync(join(repo, '.env'), `${canary} env\n`);
  mkdirSync(join(repo, 'build'));
  writeFileSync(join(repo, 'build', 'out.txt'), `${canary} build\n`);
  writeFileSync(join(repo, 'key.secret'), `${canary} key\n`);
  mkdirSync(join(repo, 'sub'));
  writeFileSync(join(repo, 'sub', 'x.log'), `${canary} log\n`);
  writeFileSync(join(repo, 'big.txt'), 'x'.repeat(90_001));
  writeFileSync(join(repo, 'bin.dat'), Buffer.from([0x41, 0x00, 0x42]));
  symlinkSync(join(outside, 'secret.txt'), join(repo, 'link-out'));
  symlinkSync(outside, join(repo, 'linkdir-out'));
  const nested = join(repo, 'nested');
  mkdirSync(nested);
  gitIn(home, nested, ['init', '--quiet', '-b', 'main']);
  writeFileSync(join(nested, 'inner.txt'), `${canary} nested\n`);
  writeFileSync(join(repo, 'a‮b.txt'), 'bidi\n');
  writeFileSync(join(repo, 'line\nbreak.txt'), 'line break\n');
  // APFS refuses a name that is not UTF-8 (EILSEQ), so the index holds one: staged, never on disk.
  const badName = Buffer.concat([Buffer.from('bad-'), Buffer.from([0x80]), Buffer.from('.txt')]);
  const blob = gitIn(home, repo, ['hash-object', '-w', '--stdin'], undefined, 'not utf-8\n').trim();
  const staged = spawnSync('git', ['update-index', '--index-info'], {
    cwd: repo,
    env: gitEnvFor(home),
    input: Buffer.concat([Buffer.from(`100644 ${blob}\t`), badName, Buffer.from('\n')])
  });
  if (staged.status !== 0) throw new Error(`git update-index: ${String(staged.stderr)}`);
  return { root, home, repo, outside, canary, commits, badName };
}
