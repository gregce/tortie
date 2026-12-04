/**
 * Phase 379's FIX ROUND, rows Y13 and Y14 (build/p379/SPEC.md §As built, "The
 * fix round"): what lens B found the second Mac took from his door with no
 * row to hold it.
 *
 * Y13: the two checks that keep a door's paths inside the joining Mac's
 * folder are each driven, here for `pullPageOf` (its file paths and its
 * `next`) and in p379-folder.test.ts's F13 for `materialize`: a climb, an
 * absolute path, a NUL, a dotted rules part and a path of neither half.
 *
 * Y14: a pulled tree is held to D5 and D6 BEFORE a byte of it is written
 * (`pulledTreeProblem`): the state half's count, size and total with his
 * hub's own two files' room, and the rules half a version `rulesProblem`
 * passes. Pure: nothing here starts a process or writes a file but the one
 * scratch folder `electron`'s stand-in names, removed at the end.
 */

import { mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';

let userData = '';

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(`--p379-fix--${text}`, 'utf8'),
    decryptString: (buf: Buffer) => buf.toString('utf8').replace(/^--p379-fix--/, '')
  },
  BrowserWindow: { getAllWindows: () => [] }
}));

userData = realpathSync(mkdtempSync(join(tmpdir(), 'p379-fix-')));

const orch = await import('../orchestrator');
const { claimText, memberIdOf, STATE_FILES_MAX, STATE_FILE_MAX_BYTES, RULES_FILES_MAX } = await import('../state-files');

afterAll(() => {
  rmSync(userData, { recursive: true, force: true });
});

const TIP = 'a'.repeat(40);
const DEVICE = memberIdOf('device-signing-key');

function page(files: { path: string; text: string | null }[], next: string | null = null): unknown {
  return { tip: TIP, base: null, files, next };
}

describe('the fix round: a door’s paths stay inside the joining Mac’s folder (lens B)', () => {
  it('Y13 pullPageOf refuses a page whose file path or next climbs, is absolute, holds a NUL, a dotted rules part or neither half', () => {
    const honest = { path: 'state/claims/k1.json', text: claimText({ key: 'k1', member: DEVICE, since: 1, stage: 'build' }) };
    expect(orch.pullPageOf(page([honest]))).not.toBeNull();
    expect(orch.pullPageOf(page([honest], 'rules/a/b.md'))).not.toBeNull();
    const hostile = [
      'state/../../x.json',
      'state/claims/../../../x.json',
      '/etc/x.json',
      '/state/claims/k1.json',
      'state/claims/k\u0000.json',
      'rules/.hidden/x.md',
      'rules/../x.md',
      'rules//x.md',
      'rules/a/../../x.md',
      '.git/config',
      'x.json',
      ''
    ];
    for (const path of hostile) {
      expect(orch.pullPageOf(page([honest, { path, text: 'x' }])), path).toBeNull();
      expect(orch.pullPageOf(page([honest], path)), `next ${path}`).toBeNull();
    }
  });
});

describe('the fix round: a pulled tree is held to D5 and D6 before it is written (lens B)', () => {
  const claim = (i: number, text?: string) => ({ path: `state/claims/k${String(i)}.json`, text: text ?? claimText({ key: `k${String(i)}`, member: DEVICE, since: i, stage: 'build' }) });

  it('Y14 the state half: his hub’s count with its own two files, a file over 16,384 bytes, the total; the rules half a version', () => {
    const files = Array.from({ length: STATE_FILES_MAX + 2 }, (_, i) => claim(i));
    expect(orch.pulledTreeProblem(files)).toBeNull();
    expect(orch.pulledTreeProblem([...files, claim(STATE_FILES_MAX + 2)])).toBe('count');
    expect(orch.pulledTreeProblem([claim(0, 'x'.repeat(STATE_FILE_MAX_BYTES + 1))])).toBe('size');
    expect(orch.pulledTreeProblem([claim(0, 'x'.repeat(STATE_FILE_MAX_BYTES))])).toBeNull();
    // 300 files of 16,000 bytes: 4.8 MB, past 4 MiB and the two files' room.
    expect(orch.pulledTreeProblem(Array.from({ length: 300 }, (_, i) => claim(i, 'y'.repeat(16_000))))).toBe('total');
    // The rules half: a version rulesProblem passes, or none.
    const rules = Array.from({ length: RULES_FILES_MAX }, (_, i) => ({ path: `rules/r${String(i)}.md`, text: 'a rule' }));
    expect(orch.pulledTreeProblem([...files.slice(0, 3), ...rules])).toBeNull();
    expect(orch.pulledTreeProblem([...rules, { path: `rules/r${String(RULES_FILES_MAX)}.md`, text: 'one more' }])).toBe('rules');
    expect(orch.pulledTreeProblem([{ path: 'rules/a.md', text: 'bidi ‮ inside' }])).toBe('rules');
    expect(orch.pulledTreeProblem([{ path: 'rules/A.md', text: 'a' }, { path: 'rules/a.md', text: 'b' }])).toBe('rules');
    expect(orch.pulledTreeProblem([])).toBeNull();
  });
});
