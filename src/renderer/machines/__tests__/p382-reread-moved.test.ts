/**
 * Phase 382 (build/p382/SPEC.md D24, §8.1): the remote reread hook's fifth
 * moment, `moved`. A joined project whose owner shared its files reads a
 * looked-at view again ONCE per move of main's live revision, and never on a
 * clock of its own.
 *
 *   RM1  the rule: the first revision seen is where a view starts; a move reads
 *        once, only for a view that looks and holds an answer; no revision (not
 *        a share with files) reads nothing and forgets what it saw
 *   RM2  the hook asks the rule, in one effect keyed on the target, the revision
 *        and the scheduler, through the same coalescing window, with the
 *        revision read only for a share with files; it adds no timer
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

vi.stubGlobal('window', { addEventListener() {}, removeEventListener() {}, setTimeout, clearTimeout, gmux: {} });
vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  querySelector: () => null,
  addEventListener() {},
  removeEventListener() {}
});

const { movedRead } = await import('../use-remote-reread');

const ROOT = resolve(import.meta.dirname, '../../../..');

describe('RM1: one read per move, for a looked-at view holding an answer', () => {
  it('RM1: the first revision is where a view starts', () => {
    expect(movedRead(null, 0, 'answered', true)).toEqual({ seen: 0, read: false });
    expect(movedRead(null, 7, 'answered', true)).toEqual({ seen: 7, read: false });
  });

  it('RM1: a move reads once; the same revision again reads nothing', () => {
    const first = movedRead(0, 1, 'answered', true);
    expect(first).toEqual({ seen: 1, read: true });
    expect(movedRead(first.seen, 1, 'answered', true)).toEqual({ seen: 1, read: false });
    expect(movedRead(1, 2, 'answered', true)).toEqual({ seen: 2, read: true });
  });

  it('RM1: a view that does not look, or holds no answer, reads nothing but keeps up', () => {
    for (const held of ['none', 'reading', 'refused'] as const) {
      expect(movedRead(0, 1, held, true), held).toEqual({ seen: 1, read: false });
    }
    expect(movedRead(0, 1, 'answered', false)).toEqual({ seen: 1, read: false });
  });

  it('RM1: no revision reads nothing and forgets what it saw', () => {
    expect(movedRead(3, null, 'answered', true)).toEqual({ seen: null, read: false });
    expect(movedRead(null, null, 'answered', true)).toEqual({ seen: null, read: false });
  });
});

describe('RM2: the hook asks the rule and adds no clock', () => {
  const hook = readFileSync(resolve(ROOT, 'src/renderer/machines/use-remote-reread.ts'), 'utf8');

  it('RM2: one effect keyed on the target, the revision and the scheduler asks movedRead and schedules', () => {
    const at = hook.indexOf('const next = movedRead(');
    expect(at).toBeGreaterThan(-1);
    const effect = hook.slice(hook.lastIndexOf('useEffect(', at), hook.indexOf('}, [key, revision, schedule]);', at));
    expect(effect).toContain('if (next.read) schedule();');
    expect(hook.split('movedRead(').length - 1).toBe(2);
  });

  it('RM2: the revision is a share-with-files’ alone', () => {
    expect(hook).toContain('const revision = place !== null && place.files ? place.revision : null;');
  });

  it('RM2: setTimeout once, for the coalescing window, and no interval', () => {
    expect(hook.split('setTimeout(').length - 1).toBe(1);
    expect(hook).not.toContain('setInterval(');
  });
});
