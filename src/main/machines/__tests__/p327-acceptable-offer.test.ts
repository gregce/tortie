/**
 * Phase 327. Prepare offers an acceptance only for a version the accept door
 * will take.
 *
 * ## The defect this file exists for
 *
 * A far tmux built from its own git source reports `next-3.9` (it reported
 * `next-3.8` before 2026-09-09). Prepare said Tortie had not measured it, added
 * "You can accept this version yourself", drew a sheet and the button Accept
 * this version and prepare it. Pressing it answered "Tortie did not accept that
 * value for <machine>, because it is not a version Tortie can read", and the
 * button stayed, to be refused again. A version of 33 characters or more that
 * starts with a digit met the same dead end, and a machine with a different
 * acceptance stored met it under "Accept the version it runs now". The spec
 * step drove the parent's own `prepareMachine` and `machines:acceptVersion`
 * handler over all six (build/p327/SPEC.md §2).
 *
 * The cause: `parseTmuxVersion` returns any token after `tmux `, and its bare
 * arm any length, while an acceptance can hold only
 * `MACHINE_VERSION_PATTERN`. The offer asked the first, the door the second.
 *
 * ## How it is driven
 *
 * `prepareMachine` itself, in ./p324-stale-acceptance.test.ts's shape, over
 * stand-ins for what it reaches past the version decision: the context, the
 * exec plane, the server boot, the feed, the agent scan and the log. The exec
 * plane answers the server's `display-message` and the program's `-V`
 * SEPARATELY, so a bare `next-3.9` from a server falls through to
 * `tmux next-3.9` from the program, as a git build's does. The gate,
 * `describeMachine`, `acceptSheetFor`, `machineVersionAcceptable`, the copy and
 * the measured list are the shipping ones. Nothing here runs a command.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { MachineExecutionFields } from '../confirm';

const state = vi.hoisted(() => ({
  /** What the server answers for `display-message -p '#{version}'`, or an Error. */
  server: '' as string | Error,
  /** What the program answers for `-V`. */
  program: '',
  booted: 0,
  feeds: 0,
  log: [] as string[]
}));

vi.mock('../../log', () => ({
  getLog: () => ({
    info: (line: string) => state.log.push(`info ${line}`),
    warn: (line: string) => state.log.push(`warn ${line}`),
    error: (line: string) => state.log.push(`error ${line}`),
    debug: () => undefined
  })
}));

vi.mock('../context', () => ({
  buildRemoteMachineContext: (input: { machineId: string; fields: MachineExecutionFields }) => ({
    kind: 'remote',
    machineId: input.machineId,
    sshBin: '/usr/bin/ssh',
    host: input.fields.host,
    user: input.fields.user,
    port: input.fields.port,
    remoteTmuxPath: input.fields.remoteTmuxPath,
    socket: 'gmux-p327-unit',
    controlPath: '/tmp/tortie-501/m-p327',
    hostKeys: { tortie: '/t/known-machines', user: '/u/known_hosts' },
    acceptedTmuxVersion: input.fields.acceptedTmuxVersion ?? null
  }),
  registerRemoteMachineContext: <T>(ctx: T): T => ctx,
  machineGeneration: () => ({ generation: 1, remotePath: '/usr/bin:/bin' }),
  machineRouteEpoch: () => 0
}));

vi.mock('../exec-plane', () => ({
  execOn: () =>
    state.server instanceof Error ? Promise.reject(state.server) : Promise.resolve(state.server),
  execRemoteShell: () => Promise.resolve(state.program)
}));

vi.mock('../remote-server', () => ({
  ensureRemoteServer: () => {
    state.booted += 1;
    return Promise.resolve({
      born: false,
      remotePath: '/usr/bin:/bin',
      options: [],
      disagreed: [],
      refused: []
    });
  },
  RemoteServerSetUpStopped: class extends Error {},
  RemoteTmuxRefused: class extends Error {}
}));

vi.mock('../remote-sessions', () => ({
  startMachineFeed: () => {
    state.feeds += 1;
    return Promise.resolve();
  }
}));

vi.mock('../machine-agents', () => ({
  scanMachineAgents: () => Promise.resolve()
}));

const { prepareMachine } = await import('../prepare');
const { acceptSheetFor, describeMachine } = await import('../confirm');
const { MACHINE_VERSION_PATTERN, machineVersionAcceptable } = await import('@shared/machines');
const {
  MACHINE_VERSION_ACCEPT_MISMATCH,
  MACHINE_VERSION_ACCEPT_OFFER,
  composeOutcomeCopy
} = await import('../errors');
const { TESTED_REMOTE_TMUX_VERSIONS, joinVersionList, parseTmuxVersion } = await import(
  '../../tmux/version'
);

const MEASURED = TESTED_REMOTE_TMUX_VERSIONS.filter((row) => row.measured.exec).map(
  (row) => row.version
);

/** A version that starts with a digit and is exactly `n` characters long. */
const digitLed = (n: number): string => `3${'a'.repeat(n - 1)}`;
const V32 = digitLed(32);
const V33 = digitLed(33);
const MADE_UP = '0.0-p327-made-up';

const FIELDS: MachineExecutionFields = {
  host: 'studio.example',
  user: 'gdc',
  port: null,
  remoteTmuxPath: '/usr/bin/tmux',
  acceptedTmuxVersion: null,
  writeRoot: null
};

const NO_SERVER = new Error('no server running on /private/tmp/tmux-501/gmux-p327-unit');

/** Prepare a machine whose stored acceptance is `accepted`, its two reads answering as given. */
async function prepare(accepted: string | null, server: string | Error, program: string) {
  state.server = server;
  state.program = program;
  return prepareMachine({
    machineId: 'studio',
    fields: { ...FIELDS, acceptedTmuxVersion: accepted },
    tortieHostKeys: '/t/known-machines',
    packaged: false,
    env: {},
    home: '/Users/nobody',
    uid: 501
  });
}

/** The plain refusal with no offer, as the shipping copy composes it. */
function refusalAlone(version: string): string {
  return composeOutcomeCopy('version-unmeasured', {
    resolvedPath: FIELDS.remoteTmuxPath,
    version,
    supportedPhrase: joinVersionList(MEASURED),
    acceptOffered: false
  }).detail;
}

beforeEach(() => {
  state.server = '';
  state.program = '';
  state.booted = 0;
  state.feeds = 0;
  state.log.length = 0;
});

/**
 * Every raw answer the two reads can give that this file asks about, in the
 * program's `-V` shape and the server's bare shape where it has one.
 */
const VERSIONS = [
  ...MEASURED,
  '3.6',
  '3.7',
  '3.8-rc',
  '3.1c',
  'next-3.7',
  'next-3.8',
  'next-3.9',
  MADE_UP,
  digitLed(31),
  V32,
  V33,
  digitLed(64),
  '-3.7c',
  '3.7c;',
  '3.7c$',
  'v3.7c'
];
const RAWS = [
  ...VERSIONS.map((v) => `tmux ${v}`),
  ...VERSIONS,
  'TMUX 3.7c',
  'tmux 3.7c\r',
  'tmux 3.7c; rm -rf /',
  'tmux $(id)',
  'tmux 3.7c\ttab'
];

describe('one question, asked by the offer and the door (Phase 327)', () => {
  it('P327-1 machineVersionAcceptable is the whole-string test of the pattern over every parse', () => {
    const parsed = RAWS.map((raw) => parseTmuxVersion(raw)).filter(
      (v): v is string => v !== null
    );
    expect(parsed.length).toBeGreaterThan(30);
    const pattern = new RegExp(MACHINE_VERSION_PATTERN);
    for (const v of parsed) expect([v, machineVersionAcceptable(v)]).toEqual([v, pattern.test(v)]);
    // Both kinds of the dead end are refused.
    for (const v of ['next-3.8', 'next-3.9', V33]) expect([v, machineVersionAcceptable(v)]).toEqual([v, false]);
    // And what an acceptance always took is still taken.
    for (const v of ['3.8-rc', '3.6', V32, MADE_UP, ...MEASURED]) {
      expect([v, machineVersionAcceptable(v)]).toEqual([v, true]);
    }
  });

  it('P327-2 acceptSheetFor offers nothing the door refuses, and today\'s sheet for what it takes', () => {
    for (const v of [null, '', 'next-3.8', 'next-3.9', V33]) {
      expect([v, acceptSheetFor('studio', FIELDS, v)]).toEqual([v, null]);
    }
    for (const v of ['3.8-rc', '3.6', V32, MADE_UP]) {
      const summary = describeMachine('studio', { ...FIELDS, acceptedTmuxVersion: v });
      expect(acceptSheetFor('studio', FIELDS, v)).toEqual({
        hash: summary.hash,
        lines: [...summary.lines],
        warning: summary.warning,
        writeHonesty: summary.writeHonesty
      });
    }
    // Over every parse, a sheet exactly when the predicate holds.
    for (const raw of RAWS) {
      const v = parseTmuxVersion(raw);
      if (v === null) continue;
      expect([raw, acceptSheetFor('studio', FIELDS, v) !== null]).toEqual([
        raw,
        machineVersionAcceptable(v)
      ]);
    }
  });
});

describe('Prepare over a version an acceptance cannot hold (Phase 327)', () => {
  it('P327-3 a git build with nothing accepted: the refusal alone, no offer, no sheet', async () => {
    // A git build's server answers the bare `next-3.9`, which the bare arm
    // refuses, so the program's own -V is read.
    const result = await prepare(null, 'next-3.9\n', 'tmux next-3.9\n');
    expect(result.class).toBe('version-unmeasured');
    expect(result.version).toBe('next-3.9');
    expect(result.headline).toBe('Tortie has not measured the program this machine runs.');
    expect(result.acceptSheet).toBeNull();
    expect(result.detail).toBe(refusalAlone('next-3.9'));
    expect(result.detail).not.toContain(MACHINE_VERSION_ACCEPT_OFFER);
    expect(state.booted).toBe(0);
    expect(state.feeds).toBe(0);
    expect(state.log).toContain(
      'warn studio reports tmux next-3.9, which an acceptance cannot hold, so no acceptance was offered'
    );
  });

  it('P327-3 next-3.8 with no server, the same', async () => {
    const result = await prepare(null, NO_SERVER, 'tmux next-3.8\n');
    expect(result.acceptSheet).toBeNull();
    expect(result.detail).toBe(refusalAlone('next-3.8'));
    expect(state.booted).toBe(0);
  });

  it('P327-4 a git build with another version accepted: the plain refusal, never the mismatch', async () => {
    const result = await prepare(MADE_UP, 'next-3.9\n', 'tmux next-3.9\n');
    expect(result.class).toBe('version-unmeasured');
    expect(result.acceptSheet).toBeNull();
    expect(result.detail).toBe(refusalAlone('next-3.9'));
    expect(result.detail).not.toContain(MACHINE_VERSION_ACCEPT_MISMATCH);
    expect(result.detail).not.toContain(MACHINE_VERSION_ACCEPT_OFFER);
    expect(state.booted).toBe(0);
    expect(state.log).toContain(
      `warn studio reports tmux next-3.9, which an acceptance cannot hold (the version accepted for it is ${MADE_UP}), so no acceptance was offered`
    );
  });

  for (const accepted of [null, MADE_UP]) {
    it(`P327-5 a 33-character version from the server, ${accepted === null ? 'nothing' : 'another'} accepted`, async () => {
      const result = await prepare(accepted, `${V33}\n`, `tmux ${V33}\n`);
      expect(result.class).toBe('version-unmeasured');
      expect(result.version).toBe(V33);
      expect(result.acceptSheet).toBeNull();
      expect(result.detail).toBe(refusalAlone(V33));
      expect(result.detail).not.toContain(MACHINE_VERSION_ACCEPT_MISMATCH);
      expect(state.booted).toBe(0);
    });

    it(`P327-5 a 33-character version from the program, ${accepted === null ? 'nothing' : 'another'} accepted`, async () => {
      const result = await prepare(accepted, NO_SERVER, `tmux ${V33}\n`);
      expect(result.acceptSheet).toBeNull();
      expect(result.detail).toBe(refusalAlone(V33));
      expect(state.booted).toBe(0);
    });
  }
});

describe('the versions an acceptance can hold are offered as before (Phase 327)', () => {
  it('P327-6 3.8-rc with nothing accepted: the refusal and the offer, and today\'s sheet', async () => {
    const result = await prepare(null, NO_SERVER, 'tmux 3.8-rc\n');
    expect(result.class).toBe('version-unmeasured');
    expect(result.detail).toBe(
      composeOutcomeCopy('version-unmeasured', {
        resolvedPath: FIELDS.remoteTmuxPath,
        version: '3.8-rc',
        supportedPhrase: joinVersionList(MEASURED),
        acceptOffered: true
      }).detail
    );
    expect(result.detail).toContain(MACHINE_VERSION_ACCEPT_OFFER);
    expect(result.acceptSheet?.hash).toBe(
      describeMachine('studio', { ...FIELDS, acceptedTmuxVersion: '3.8-rc' }).hash
    );
    expect(state.booted).toBe(0);
    expect(state.log.some((line) => line.includes('which an acceptance cannot hold'))).toBe(false);
  });

  it('P327-6 3.8-rc with another version accepted: the mismatch and the offer, and today\'s sheet', async () => {
    const result = await prepare(MADE_UP, NO_SERVER, 'tmux 3.8-rc\n');
    expect(result.detail).toBe(`${MACHINE_VERSION_ACCEPT_MISMATCH} ${MACHINE_VERSION_ACCEPT_OFFER}`);
    expect(result.acceptSheet?.hash).toBe(
      describeMachine('studio', { ...FIELDS, acceptedTmuxVersion: '3.8-rc' }).hash
    );
    expect(state.booted).toBe(0);
  });

  it('P327-6 a 32-character version is still offered', async () => {
    const result = await prepare(null, `${V32}\n`, `tmux ${V32}\n`);
    expect(result.acceptSheet).not.toBeNull();
    expect(result.detail).toContain(MACHINE_VERSION_ACCEPT_OFFER);
    expect(state.booted).toBe(0);
  });
});
