/**
 * D39 (Phase 378, build/p378/SPEC.md D37 to D39): the strip over a shared
 * session's pane says exactly one of three things, read from the session row
 * main built from the door's own answer and from the pane's own facts, and
 * nothing for a session that is not shared, so the region draws the bar it
 * always drew. Every word is ./sharing-copy.ts's.
 */

import { describe, expect, it, vi } from 'vitest';
import type { Session } from '@shared/types';

// The app store the strip reads its selection from listens to the window at import.
vi.stubGlobal('window', {
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent: () => true,
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} }
});
vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });

const { stripSession, stripWordsFor, viewOf, useSharedPaneViews } = await import('../SharedStrip');
const { STRIP_READ_WRITE, stripNotAnswering, stripReadOnly, clockOf } = await import('../sharing-copy');

function shared(level: 'read' | 'read-write' | null, answering = true): Session {
  return {
    id: 'share:0123456789abcdef:s1',
    name: 'claude-1',
    tmuxName: 'claude-1',
    projectPath: '/Users/someone/p1',
    cwd: '/Users/someone/p1',
    agent: 'claude',
    status: 'running',
    createdAt: 1_800_000_000_000,
    machine: {
      id: 'share:0123456789abcdef',
      label: 'his-mac',
      color: 'blue',
      answering,
      canRestore: false,
      restoreReason: null,
      shared: { level }
    }
  } as Session;
}

const QUIET = viewOf({}, null);

describe('D39 the strip\'s three sentences', () => {
  it('D39 Read only at Read, and while no level has answered', () => {
    expect(stripWordsFor(shared('read'), QUIET)).toEqual({ text: stripReadOnly('his-mac'), title: null });
    expect(stripWordsFor(shared(null), QUIET)).toEqual({ text: stripReadOnly('his-mac'), title: null });
  });

  it('D39 Read and write once he raised it, and the refused write\'s own sentence in its place', () => {
    expect(stripWordsFor(shared('read-write'), QUIET)).toEqual({ text: STRIP_READ_WRITE, title: null });
    const refused = { ...QUIET, line: 'The question on this session changed since your terminal was drawn. Nothing was typed.' };
    expect(stripWordsFor(shared('read-write'), refused)?.text).toBe(refused.line);
  });

  it('D39 not answering, from the client or from the pane\'s own read, with the kept picture\'s time on hover', () => {
    const at = 1_800_000_123_000;
    expect(stripWordsFor(shared('read-write', false), { ...QUIET, lastAt: at })).toEqual({
      text: stripNotAnswering('his-mac'),
      title: clockOf(at)
    });
    expect(stripWordsFor(shared('read'), { ...QUIET, failedSince: at, lastAt: null })).toEqual({
      text: stripNotAnswering('his-mac'),
      title: null
    });
  });

  it('D39 nothing for a session on this Mac or a machine, so the region draws its own bar', () => {
    const local = { ...shared('read'), id: 'local-1', machine: undefined } as Session;
    expect(stripWordsFor(local, QUIET)).toBeNull();
    const machine = { ...shared('read'), id: 'm-1', machine: { ...shared('read').machine!, id: 'studio', shared: undefined } } as Session;
    expect(stripWordsFor(machine, QUIET)).toBeNull();
    expect(stripWordsFor(null, QUIET)).toBeNull();
  });

  it('D39 the strip speaks for the session the tab remembers, else the tab\'s last', () => {
    const a = { ...shared('read'), id: 'share:0123456789abcdef:a' } as Session;
    const b = { ...shared('read'), id: 'share:0123456789abcdef:b' } as Session;
    expect(stripSession([a, b], a.id)).toBe(a);
    expect(stripSession([a, b], 'gone')).toBe(b);
    expect(stripSession([a, b], undefined)).toBe(b);
    expect(stripSession([], undefined)).toBeNull();
  });

  it('D39 a pane\'s facts are its own, merged, and go with it', () => {
    const views = useSharedPaneViews.getState();
    views.patch('s1', { lastAt: 5 });
    views.patch('s1', { line: 'x' });
    expect(viewOf(useSharedPaneViews.getState().views, 's1')).toEqual({ failedSince: null, lastAt: 5, line: 'x' });
    views.drop('s1');
    expect(viewOf(useSharedPaneViews.getState().views, 's1')).toEqual(QUIET);
  });
});
