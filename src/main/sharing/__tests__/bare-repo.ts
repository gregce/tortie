/**
 * A bare repository with one commit, what a fake clone engine clones "from the
 * remote": the one fixture of `./p379-setup.test.ts` (Phase 379, D18) and
 * `./p3792-into.test.ts` (Phase 379.2, IN1), each handing in its own git
 * runner, which reads no config of his or of the system. Phase 379.2's
 * integrator took it out of both (CLAUDE.md: scan for duplicated 10+ line
 * blocks and extract).
 *
 * Not a test file: nothing here runs on its own, and every gate that reads
 * production files skips `__tests__`.
 */

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** Make `<root>/p1.git`, a bare clone of `<root>/seed` holding one commit of a README; answer its path. */
export function makeBare(root: string, git: (cwd: string, args: string[]) => string): string {
  const work = join(root, 'seed');
  mkdirSync(work, { recursive: true });
  git(work, ['init', '--quiet', '-b', 'main']);
  writeFileSync(join(work, 'README.md'), 'p1\n');
  git(work, ['-c', 'user.name=t', '-c', 'user.email=t@invalid', 'add', 'README.md']);
  git(work, ['-c', 'user.name=t', '-c', 'user.email=t@invalid', 'commit', '--quiet', '-m', 'one']);
  const bare = join(root, 'p1.git');
  git(root, ['clone', '--quiet', '--bare', work, bare]);
  return bare;
}
