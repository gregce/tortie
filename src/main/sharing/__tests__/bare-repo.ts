/**
 * A bare repository with one commit, what a fake clone engine clones "from the
 * remote": the one fixture of `./p379-setup.test.ts` (Phase 379, D18) and
 * `./p3792-into.test.ts` (Phase 379.2, IN1), each handing in its own git
 * runner, which reads no config of his or of the system. Phase 379.2's
 * integrator took it out of both (CLAUDE.md: scan for duplicated 10+ line
 * blocks and extract).
 *
 * Since Phase 379.6 (build/p3796/SPEC.md §6) it also holds the fake clone
 * engine, the recording session core, the world maker and the wait
 * `./p3792-into.test.ts` and `./p3796-rejoin.test.ts` both drive the setup
 * with, for the same reason.
 *
 * Not a test file: nothing here runs on its own, and every gate that reads
 * production files skips `__tests__`.
 */

import { mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

import type { CloneStartInput } from '@shared/ipc/projects';
import type { CreateSessionInput, Project, Session } from '@shared/types';
import type { SetupCloneSink } from '../setup';

/** Make `<root>/p1.git`, a bare clone of `<root>/seed` holding one commit of a README; answer its path. */
export function makeBare(root: string, git: (cwd: string, args: string[]) => string): string {
  const work = join(root, 'seed');
  mkdirSync(work, { recursive: true });
  git(work, ['init', '--quiet', '-b', 'main']);
  writeFileSync(join(work, 'README.md'), 'p1\n');
  git(work, ['-c', 'user.name=t', '-c', 'user.email=t@invalid', 'add', 'README.md']);
  // Phase 383 (build/p383/SPEC.md §0): every fixture commit with automatic gc and maintenance off, so no detached
  // `git gc --auto` outlives the commit and runs a program the repository later names.
  git(work, ['-c', 'gc.auto=0', '-c', 'maintenance.auto=false', '-c', 'user.name=t', '-c', 'user.email=t@invalid', 'commit', '--quiet', '-m', 'one']);
  const bare = join(root, 'p1.git');
  git(root, ['clone', '--quiet', '--bare', work, bare]);
  return bare;
}

/** One fresh home and bare repository per case, numbered under `scratch`: `<scratch>/w<n>/{home,p1.git}`. */
export function worldMaker(
  scratch: string,
  git: (cwd: string, args: string[]) => string
): () => { root: string; home: string; bare: string } {
  let worlds = 0;
  return () => {
    worlds += 1;
    const root = join(scratch, `w${String(worlds)}`);
    const home = join(root, 'home');
    mkdirSync(home, { recursive: true });
    return { root, home, bare: makeBare(root, git) };
  };
}

/** Wait until `test` holds, asking every 5 ms, or throw after `ms`. */
export async function waitUntil(test: () => boolean, ms: number): Promise<void> {
  const end = Date.now() + ms;
  while (!test()) {
    if (Date.now() > end) throw new Error('timed out waiting');
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

/** The clone engine's contract, faked: a dotted temporary sibling, frames, one rename. It clones `bare`. */
export class FakeCloner {
  readonly starts: CloneStartInput[] = [];
  constructor(
    private readonly bare: string,
    private readonly git: (cwd: string, args: string[]) => string
  ) {}
  async start(input: CloneStartInput, sink: SetupCloneSink): Promise<string> {
    this.starts.push(input);
    void this.run(input, sink);
    return input.cloneId;
  }
  private async run(input: CloneStartInput, sink: SetupCloneSink): Promise<void> {
    const temp = mkdtempSync(join(input.parentDir, '.tortie-clone-'));
    rmSync(temp, { recursive: true, force: true });
    this.git(input.parentDir, ['clone', '--quiet', this.bare, temp]);
    this.git(temp, ['remote', 'set-url', 'origin', input.url]);
    const final = join(input.parentDir, input.name);
    renameSync(temp, final);
    if (sink.alive()) sink.send(input.cloneId, { cloneId: input.cloneId, done: true, path: final, project: { id: `p-${input.name}`, path: final, name: input.name } });
  }
  cancel(): void {}
  async dispose(): Promise<void> {}
  async preflight(input: { raw: string }): Promise<{ url: string; host: string }> {
    return { url: input.raw, host: 'example.invalid' };
  }
}

/** The session core, recording the projects the setup adds and the sessions Start creates. */
export class FakeCore {
  readonly added: string[] = [];
  readonly created: CreateSessionInput[] = [];
  listProjects(): Project[] {
    return [];
  }
  listSessions(): Session[] {
    return [];
  }
  async addProject(path: string): Promise<Project> {
    this.added.push(path);
    return { id: `p-${String(this.added.length)}`, path, name: basename(path) };
  }
  async createSession(input: CreateSessionInput): Promise<Session> {
    this.created.push(input);
    return { id: 'local-1', name: input.name, projectPath: input.projectPath } as unknown as Session;
  }
}
