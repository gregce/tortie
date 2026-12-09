/**
 * THE SHARING REGISTRAR AND THE ORCHESTRATOR'S WIRING (Phase 379,
 * build/p379/SPEC.md §5.11, §7.1; §9.1 rows I1 to I4).
 *
 * I1 drives the SHIPPING registrar, `../ipc.ts`, with its handlers captured:
 * the typed wrapper and the broadcaster are recorders, the joins' and the
 * link slot's modules are fakes, and the Orchestrator port is a recorder of
 * its own. Every channel of the sharing contract is registered exactly once,
 * and each of the thirteen Phase 379 channels hands the port only values
 * within its bound, a value that is not one answering the channel's nothing.
 *
 * I2 and I3 read `src/main/capabilities.ts` with the TypeScript parser, so a
 * comment never satisfies them, and each rule is asked again over in-memory
 * copies of the file with it broken: every broken copy must read red, beside a
 * copy with a comment added that must read green.
 *
 * I4 drives `sharing:writeMarks`, then reads the bridge's member and the
 * window's boot read beside `sharing:status`.
 *
 * Every folder, id and name here is made up. Nothing starts a process, opens a
 * socket or reads a profile.
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type {
  SharedJoin,
  SharedKeysState,
  SharedReviewPending,
  SharedRulesReview,
  SharedSendKeysResult,
  SharedSetup,
  SharedStartResult,
  SharedTeam,
  SharedWroteMark
} from '@shared/ipc/sharing';
import type { SharingOrchestratorPort } from '../ipc';

const rec = vi.hoisted(() => ({
  handlers: new Map<string, (...args: unknown[]) => unknown>(),
  registrations: [] as string[],
  broadcasts: [] as { channel: string; payload: unknown[] }[],
  joins: [] as unknown[]
}));

vi.mock('../../typed-ipc', () => ({
  handle: (_ipc: unknown, channel: string, fn: (...args: unknown[]) => unknown) => {
    rec.registrations.push(channel);
    rec.handlers.set(channel, fn);
  }
}));

vi.mock('../../typed-events', () => ({
  broadcastEvent: (channel: string, ...payload: unknown[]) => {
    rec.broadcasts.push({ channel, payload });
  },
  sendEvent: () => undefined
}));

vi.mock('../arrival', () => ({
  pasteJoinLink: () => ({ handle: '', project: '', from: '', ends: 0, refusal: 'not a link' }),
  takeJoinArrival: () => null
}));

vi.mock('../sessions', () => ({
  SHARE_SESSION_GONE: 'This session is no longer shared with this Mac.',
  joinIdOfMachine: (machineId: unknown): string | null =>
    typeof machineId === 'string' && /^share:[0-9a-f]{16}$/.test(machineId) ? machineId.slice('share:'.length) : null,
  joinShared: async () => ({ handle: '', step: 'refused', since: 0, refusal: null }),
  leaveSharedProject: () => rec.joins,
  onSharedJoinsChanged: () => () => undefined,
  openSharedProject: () => undefined,
  sharedJoins: () => rec.joins,
  // Phase 378.1's page reader, which the registrar names once that phase is on main.
  sharedPageOf: () => null,
  sharedTargetOf: () => null,
  stopJoinShared: () => undefined
}));

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, '..', '..', '..');
const CAPABILITIES = join(SRC, 'main', 'capabilities.ts');

const P1 = '/Users/someone/p1';
const J = '0123456789abcdef';
const JS = `share:${J}`;
const V64 = '9f'.repeat(32);
// Phase 379.1 (build/p3791/SPEC.md D8): D29's line says what the grant reaches, prompts on or off.
const LINE = 'Lets Studio type into your Claude Code sessions of p1, and do anything they can.';
/** The ready line a sealed person's Start sheet draws and names back (Phase 379.1, D6). */
const READY_LINE = 'Starts without permission prompts.';
// Phase 378.2 (build/p3782/SPEC.md D9): the door's sentence names no page.
const NO_DOOR = 'Turn on the connection first.';

/** The thirteen channels Phase 379 adds (build/p379/SPEC.md §7.1), in the spec's order. */
const NEW_CHANNELS = [
  'sharing:team',
  'sharing:keyNames',
  'sharing:setKeyNames',
  'sharing:sendKeys',
  'sharing:writeMarks',
  'sharing:setup',
  'sharing:start',
  'sharing:review',
  'sharing:acceptRules',
  'sharing:acceptKeys',
  'sharing:proposeGive',
  'sharing:confirmGive',
  'sharing:lowerGive'
] as const;

const TEAM: SharedTeam = {
  folder: P1,
  other: { member: 'a1b2c3d4e5f6', label: 'Laptop', answering: true },
  claims: [],
  release: null,
  setup: null,
  asOf: 1,
  dropped: []
};
const KEYS: SharedKeysState = { chosen: ['GITHUB_TOKEN'], offered: 3, sentTo: 1 };
const SENT: SharedSendKeysResult = { sent: 1, failed: 0, sentence: 'Sent 1 keys to Laptop. Remove cannot take them back.' };
const SETUP: SharedSetup = { joinId: J, name: 'p1', from: 'Studio', folder: '/Users/someone/p1-2', rows: [], ready: false, started: false, line: null };
const STARTED: SharedStartResult = { ok: true, sessionId: 's-orchestrator', sentence: null };
const NOT_STARTED: SharedStartResult = { ok: false, sessionId: null, sentence: null };
const REVIEW: SharedRulesReview = { joinId: J, from: 'Studio', version: V64, files: [], keyNames: null };
const NO_KEYS: SharedKeysState = { chosen: [], offered: 0, sentTo: 0 };
const JOINS: SharedJoin[] = [
  { id: JS, name: 'p1', folder: P1, from: 'Studio', open: false, answering: true, level: 'read', flavor: 'orchestrator', give: 'read' }
];
const OWNER_MARKS: SharedWroteMark[] = [
  { sessionId: 's-1', label: 'Laptop', at: 10 },
  { sessionId: 's-2', label: 'Laptop', at: 20 }
];
const WAYBACK_MARKS: SharedWroteMark[] = [
  { sessionId: 's-2', label: 'Studio', at: 30 },
  { sessionId: 's-3', label: 'Studio', at: 5 }
];

interface PortListeners {
  team: Array<(team: SharedTeam) => void>;
  setup: Array<(setup: SharedSetup) => void>;
  review: Array<(pending: SharedReviewPending) => void>;
  wrote: Array<(mark: SharedWroteMark) => void>;
}

/** A recording Orchestrator port: every call goes into `log`, in order, with what it was handed. */
function fakePort(log: string[], marks: SharedWroteMark[] = WAYBACK_MARKS): { port: SharingOrchestratorPort; listeners: PortListeners } {
  const listeners: PortListeners = { team: [], setup: [], review: [], wrote: [] };
  const off =
    <T>(list: T[], cb: T): (() => void) =>
    () => {
      const at = list.indexOf(cb);
      if (at !== -1) list.splice(at, 1);
    };
  const port: SharingOrchestratorPort = {
    warmRemote: async (folder) => {
      log.push(`warmRemote ${folder}`);
    },
    team: (folder) => {
      log.push(`team ${folder}`);
      return TEAM;
    },
    keyNames: async (folder) => {
      log.push(`keyNames ${folder}`);
      return KEYS;
    },
    setKeyNames: async (folder, names) => {
      log.push(`setKeyNames ${folder} ${JSON.stringify(names)}`);
      return KEYS;
    },
    sendKeys: async (device) => {
      log.push(`sendKeys ${JSON.stringify(device)}`);
      return SENT;
    },
    setup: (joinId) => {
      log.push(`setup ${joinId}`);
      return SETUP;
    },
    start: async (input) => {
      log.push(`start ${JSON.stringify(input)}`);
      return STARTED;
    },
    review: (joinId) => {
      log.push(`review ${joinId}`);
      return REVIEW;
    },
    acceptRules: (joinId, versionRead) => {
      log.push(`acceptRules ${joinId} ${versionRead}`);
      return true;
    },
    acceptKeys: (joinId, namesRead) => {
      log.push(`acceptKeys ${joinId} ${JSON.stringify(namesRead)}`);
      return true;
    },
    proposeGive: (joinId) => {
      log.push(`proposeGive ${joinId}`);
      return { line: LINE };
    },
    confirmGive: (input) => {
      log.push(`confirmGive ${JSON.stringify(input)}`);
      return true;
    },
    lowerGive: (joinId) => {
      log.push(`lowerGive ${joinId}`);
      return true;
    },
    writeMarks: () => marks,
    onTeam: (cb) => {
      listeners.team.push(cb);
      return off(listeners.team, cb);
    },
    onSetup: (cb) => {
      listeners.setup.push(cb);
      return off(listeners.setup, cb);
    },
    onReview: (cb) => {
      listeners.review.push(cb);
      return off(listeners.review, cb);
    },
    onWrote: (cb) => {
      listeners.wrote.push(cb);
      return off(listeners.wrote, cb);
    }
  };
  return { port, listeners };
}

/** The door's host as the registrar reads it, recording the two members these rows ask. */
function fakeOwner(log: string[], marks: SharedWroteMark[] = OWNER_MARKS): unknown {
  return {
    sharingStatus: () => ({ doorOn: true, reachable: 'mac.tail00000.ts.net', macs: [], invites: [] }),
    proposeShare: (...args: unknown[]) => {
      log.push(`proposeShare ${String(args[0])} ${args.length > 1 ? String(args[1]) : '-'} (${args.length} args)`);
      return { draft: 'd', line: 'l', details: [], hash: 'h', name: 'p1', folder: String(args[0]), refusal: null };
    },
    writeMarks: () => marks,
    onSharingChanged: () => () => undefined,
    onJoined: () => () => undefined,
    onWrote: () => () => undefined
  };
}

async function register(deps: { owner?: unknown; orchestrator?: SharingOrchestratorPort }): Promise<void> {
  const { registerSharingIpc } = await import('../ipc');
  rec.handlers.clear();
  rec.registrations.length = 0;
  registerSharingIpc({} as never, {
    owner: () => (deps.owner ?? null) as never,
    ...(deps.orchestrator !== undefined ? { orchestrator: deps.orchestrator } : {})
  });
}

async function call(channel: string, ...args: unknown[]): Promise<unknown> {
  const fn = rec.handlers.get(channel);
  if (fn === undefined) throw new Error(`no handler for ${channel}`);
  return await fn({}, ...args);
}

/** Every key of the contract's `SharingInvokeChannelMap`, read with the parser. */
function declaredSharingChannels(): string[] {
  const file = join(SRC, 'shared', 'ipc', 'sharing.ts');
  const sf = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const out: string[] = [];
  sf.forEachChild((n) => {
    if (ts.isInterfaceDeclaration(n) && n.name.text === 'SharingInvokeChannelMap') {
      for (const m of n.members) if (ts.isPropertySignature(m) && ts.isStringLiteral(m.name)) out.push(m.name.text);
    }
  });
  return out;
}

/** The specifiers a module imports at run time: every import but an `import type` or one whose names are all types. */
function runtimeImportsOf(file: string): string[] {
  const sf = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const out = new Set<string>();
  sf.forEachChild((n) => {
    if (!ts.isImportDeclaration(n) || !ts.isStringLiteral(n.moduleSpecifier)) return;
    const clause = n.importClause;
    if (clause === undefined) {
      out.add(n.moduleSpecifier.text);
      return;
    }
    if (clause.isTypeOnly) return;
    const named = clause.namedBindings;
    const allTypes =
      clause.name === undefined && named !== undefined && ts.isNamedImports(named) && named.elements.every((e) => e.isTypeOnly);
    if (!allTypes) out.add(n.moduleSpecifier.text);
  });
  return [...out].sort();
}

beforeEach(() => {
  rec.broadcasts.length = 0;
  rec.joins = JOINS;
});

// ---------------------------------------------------------------------------
// I1: every channel once, every input bounded
// ---------------------------------------------------------------------------

interface Case {
  channel: (typeof NEW_CHANNELS)[number];
  args: unknown[];
  /** Exactly what the port is handed, in order. */
  calls: string[];
  answer: unknown;
}

/** An honest press or read of each channel: handed on exactly, the 16 hex spelling of a join whichever the window sent. */
const HONEST: Case[] = [
  { channel: 'sharing:team', args: [P1], calls: [`team ${P1}`], answer: TEAM },
  { channel: 'sharing:keyNames', args: [P1], calls: [`keyNames ${P1}`], answer: KEYS },
  {
    channel: 'sharing:setKeyNames',
    args: [{ folder: P1, names: ['GITHUB_TOKEN', 'STRIPE_SECRET_KEY'] }],
    calls: [`setKeyNames ${P1} ["GITHUB_TOKEN","STRIPE_SECRET_KEY"]`],
    answer: KEYS
  },
  { channel: 'sharing:setKeyNames', args: [{ folder: P1, names: [] }], calls: [`setKeyNames ${P1} []`], answer: KEYS },
  { channel: 'sharing:sendKeys', args: ['0123456789abcdef0123456789abcdef'], calls: ['sendKeys "0123456789abcdef0123456789abcdef"'], answer: SENT },
  { channel: 'sharing:setup', args: [J], calls: [`setup ${J}`], answer: SETUP },
  { channel: 'sharing:setup', args: [JS], calls: [`setup ${J}`], answer: SETUP },
  // Phase 379.1 (D6): the press names the ready line its sheet drew, or null, and the port gets exactly the four.
  {
    channel: 'sharing:start',
    args: [{ joinId: JS, versionRead: V64, namesRead: ['GITHUB_TOKEN'], lineRead: READY_LINE }],
    calls: [`start ${JSON.stringify({ joinId: J, versionRead: V64, namesRead: ['GITHUB_TOKEN'], lineRead: READY_LINE })}`],
    answer: STARTED
  },
  {
    channel: 'sharing:start',
    args: [{ joinId: J, versionRead: V64, namesRead: [], lineRead: null }],
    calls: [`start ${JSON.stringify({ joinId: J, versionRead: V64, namesRead: [], lineRead: null })}`],
    answer: STARTED
  },
  {
    channel: 'sharing:start',
    args: [{ joinId: J, versionRead: V64, namesRead: [], lineRead: 'L'.repeat(256), extra: 'dropped' }],
    calls: [`start ${JSON.stringify({ joinId: J, versionRead: V64, namesRead: [], lineRead: 'L'.repeat(256) })}`],
    answer: STARTED
  },
  { channel: 'sharing:review', args: [JS], calls: [`review ${J}`], answer: REVIEW },
  { channel: 'sharing:acceptRules', args: [{ joinId: JS, versionRead: V64 }], calls: [`acceptRules ${J} ${V64}`, `setup ${J}`], answer: SETUP },
  {
    channel: 'sharing:acceptKeys',
    args: [{ joinId: J, namesRead: ['GITHUB_TOKEN'] }],
    calls: [`acceptKeys ${J} ["GITHUB_TOKEN"]`, `setup ${J}`],
    answer: SETUP
  },
  { channel: 'sharing:proposeGive', args: [JS], calls: [`proposeGive ${J}`], answer: { line: LINE } },
  {
    channel: 'sharing:confirmGive',
    args: [{ joinId: JS, lineRead: LINE }],
    calls: [`confirmGive ${JSON.stringify({ joinId: J, lineRead: LINE })}`],
    answer: JOINS
  },
  { channel: 'sharing:lowerGive', args: [J], calls: [`lowerGive ${J}`], answer: JOINS }
];

const LONG_FOLDER = `/${'x'.repeat(4_096)}`;
const NOT_A_FOLDER: unknown[] = [undefined, null, 42, true, {}, [P1], '', LONG_FOLDER];
const NOT_A_JOIN: unknown[] = [
  undefined,
  null,
  42,
  {},
  [J],
  '',
  '0123',
  'share:0123',
  '0123456789ABCDEF',
  'SHARE:0123456789abcdef',
  '0123456789abcdef0',
  ' 0123456789abcdef',
  'share:0123456789abcdef:s-1',
  'machine:share:0123456789abcdef'
];
const SEVENTEEN = Array.from({ length: 17 }, (_, i) => `K${String(i)}_KEY`);
const NOT_NAMES: unknown[] = ['GITHUB_TOKEN', null, 42, {}, SEVENTEEN, ['A'.repeat(65)], [''], [42], [null], [['GITHUB_TOKEN']]];

/** Values the window may not hand: none reaches the port, or only as the empty value its module refuses. */
const HOSTILE: Case[] = [
  ...NOT_A_FOLDER.map((folder): Case => ({ channel: 'sharing:team', args: [folder], calls: [], answer: null })),
  ...NOT_A_FOLDER.map((folder): Case => ({ channel: 'sharing:keyNames', args: [folder], calls: [], answer: NO_KEYS })),
  ...[null, 42, P1, [P1], {}, ...NOT_A_FOLDER.map((folder) => ({ folder, names: ['GITHUB_TOKEN'] }))].map(
    (input): Case => ({ channel: 'sharing:setKeyNames', args: [input], calls: [], answer: NO_KEYS })
  ),
  // A folder within bounds with names the window may not hand: the state as it stands, nothing set.
  ...[...NOT_NAMES, undefined].map(
    (names): Case => ({ channel: 'sharing:setKeyNames', args: [{ folder: P1, names }], calls: [`keyNames ${P1}`], answer: KEYS })
  ),
  ...[undefined, null, 42, {}, '', 'd'.repeat(257)].map(
    (device): Case => ({ channel: 'sharing:sendKeys', args: [device], calls: ['sendKeys ""'], answer: SENT })
  ),
  ...NOT_A_JOIN.map((joinId): Case => ({ channel: 'sharing:setup', args: [joinId], calls: [], answer: null })),
  ...NOT_A_JOIN.map((joinId): Case => ({ channel: 'sharing:review', args: [joinId], calls: [], answer: null })),
  ...NOT_A_JOIN.map((joinId): Case => ({ channel: 'sharing:proposeGive', args: [joinId], calls: [], answer: null })),
  // Each with an honest `lineRead`, so it is refused for its own field; then the line's own refusals (Phase 379.1, D6).
  ...[
    null,
    42,
    JS,
    ...NOT_A_JOIN.map((joinId) => ({ joinId, versionRead: V64, namesRead: [], lineRead: null })),
    { joinId: JS, versionRead: 42, namesRead: [], lineRead: null },
    { joinId: JS, versionRead: null, namesRead: [], lineRead: null },
    { joinId: JS, versionRead: `${V64}0`, namesRead: [], lineRead: null },
    { joinId: JS, namesRead: [], lineRead: null },
    ...[...NOT_NAMES, undefined].map((namesRead) => ({ joinId: JS, versionRead: V64, namesRead, lineRead: null })),
    { joinId: JS, versionRead: V64, namesRead: [] },
    { joinId: JS, versionRead: V64, namesRead: [], lineRead: undefined },
    { joinId: JS, versionRead: V64, namesRead: [], lineRead: 42 },
    { joinId: JS, versionRead: V64, namesRead: [], lineRead: {} },
    { joinId: JS, versionRead: V64, namesRead: [], lineRead: [READY_LINE] },
    { joinId: JS, versionRead: V64, namesRead: [], lineRead: true },
    { joinId: JS, versionRead: V64, namesRead: [], lineRead: 'L'.repeat(257) }
  ].map((input): Case => ({ channel: 'sharing:start', args: [input], calls: [], answer: NOT_STARTED })),
  ...[null, 42, JS, ...NOT_A_JOIN.map((joinId) => ({ joinId, versionRead: V64 }))].map(
    (input): Case => ({ channel: 'sharing:acceptRules', args: [input], calls: [], answer: null })
  ),
  // A join within bounds with a version the window may not hand: the setup as it stands, nothing accepted.
  ...[42, null, undefined, `${V64}0`, {}].map(
    (versionRead): Case => ({ channel: 'sharing:acceptRules', args: [{ joinId: JS, versionRead }], calls: [`setup ${J}`], answer: SETUP })
  ),
  ...[null, 42, JS, ...NOT_A_JOIN.map((joinId) => ({ joinId, namesRead: ['GITHUB_TOKEN'] }))].map(
    (input): Case => ({ channel: 'sharing:acceptKeys', args: [input], calls: [], answer: null })
  ),
  ...[...NOT_NAMES, undefined].map(
    (namesRead): Case => ({ channel: 'sharing:acceptKeys', args: [{ joinId: J, namesRead }], calls: [`setup ${J}`], answer: SETUP })
  ),
  ...[
    null,
    42,
    JS,
    ...NOT_A_JOIN.map((joinId) => ({ joinId, lineRead: LINE })),
    { joinId: JS, lineRead: 42 },
    { joinId: JS, lineRead: null },
    { joinId: JS, lineRead: 'L'.repeat(4_097) },
    { joinId: JS }
  ].map((input): Case => ({ channel: 'sharing:confirmGive', args: [input], calls: [], answer: JOINS })),
  ...NOT_A_JOIN.map((joinId): Case => ({ channel: 'sharing:lowerGive', args: [joinId], calls: [], answer: JOINS }))
];

describe('I1: the sharing registrar registers every channel once and hands the port only bounded values', () => {
  it('I1 every channel of the sharing contract is registered exactly once, the thirteen Phase 379 channels among them, port or none', async () => {
    const declared = declaredSharingChannels();
    // Moved by Phase 383 (build/p383/SPEC.md D9): its two channels appended.
    expect(declared, 'Phase 378’s 23, the 13 of build/p379/SPEC.md §7.1 and the 2 of build/p383/SPEC.md D9').toHaveLength(38);
    for (const channel of NEW_CHANNELS) expect(declared).toContain(channel);
    for (const channel of ['sharing:copies', 'sharing:chooseCopy']) expect(declared).toContain(channel);
    for (const deps of [{ orchestrator: fakePort([]).port }, {}]) {
      await register(deps);
      expect([...rec.registrations].sort()).toEqual([...declared].sort());
      expect(new Set(rec.registrations).size).toBe(rec.registrations.length);
    }
  });

  it('I1 the registrar names none of the Orchestrator modules at run time: only the joins, the slot and its own wrappers', () => {
    expect(runtimeImportsOf(join(SRC, 'main', 'sharing', 'ipc.ts'))).toEqual([
      '../typed-events',
      '../typed-ipc',
      './arrival',
      './sessions',
      '@shared/ipc/sharing',
      '@shared/shared-projects'
    ]);
  });

  it('I1 an honest read or press of each new channel is handed to the port exactly, a join in its one spelling', async () => {
    for (const c of HONEST) {
      const log: string[] = [];
      await register({ owner: fakeOwner(log), orchestrator: fakePort(log).port });
      const answer = await call(c.channel, ...c.args);
      expect(log, `${c.channel} ${JSON.stringify(c.args)}`).toEqual(c.calls);
      expect(answer, `${c.channel} ${JSON.stringify(c.args)}`).toEqual(c.answer);
    }
  });

  it(`I1 a value the window may not hand reaches nothing, and the channel answers its nothing (${String(HOSTILE.length)} cases)`, async () => {
    for (const c of HOSTILE) {
      const log: string[] = [];
      await register({ owner: fakeOwner(log), orchestrator: fakePort(log).port });
      const shown = JSON.stringify(c.args)?.slice(0, 120) ?? 'undefined';
      const answer = await call(c.channel, ...c.args);
      expect(log, `${c.channel} ${shown}`).toEqual(c.calls);
      expect(answer, `${c.channel} ${shown}`).toEqual(c.answer);
    }
  });

  it('I1 with no Orchestrator port every new channel answers its nothing and throws nothing', async () => {
    const log: string[] = [];
    await register({ owner: fakeOwner(log) });
    const nothing: Record<(typeof NEW_CHANNELS)[number], unknown> = {
      'sharing:team': null,
      'sharing:keyNames': NO_KEYS,
      'sharing:setKeyNames': NO_KEYS,
      'sharing:sendKeys': { sent: 0, failed: 0, sentence: NO_DOOR },
      'sharing:writeMarks': OWNER_MARKS,
      'sharing:setup': null,
      'sharing:start': NOT_STARTED,
      'sharing:review': null,
      'sharing:acceptRules': null,
      'sharing:acceptKeys': null,
      'sharing:proposeGive': null,
      'sharing:confirmGive': JOINS,
      'sharing:lowerGive': JOINS
    };
    for (const c of HONEST) expect(await call(c.channel, ...c.args), c.channel).toEqual(nothing[c.channel]);
    expect(await call('sharing:writeMarks')).toEqual(OWNER_MARKS);
    expect(log).toEqual([]);
  });

  it('I1 an Orchestrator draft reads the project’s origin first; a Sessions draft is handed on as it was, with no flavor', async () => {
    const log: string[] = [];
    await register({ owner: fakeOwner(log), orchestrator: fakePort(log).port });
    await call('sharing:proposeShare', P1, 'orchestrator');
    expect(log).toEqual([`warmRemote ${P1}`, `proposeShare ${P1} orchestrator (2 args)`]);
    for (const flavor of [undefined, 'sessions', 'Orchestrator', 'orchestrator ', 1, null, {}]) {
      log.length = 0;
      await (flavor === undefined ? call('sharing:proposeShare', P1) : call('sharing:proposeShare', P1, flavor));
      expect(log, String(flavor)).toEqual([`proposeShare ${P1} - (1 args)`]);
    }
    // A folder past its bound reaches neither, whatever the flavor.
    log.length = 0;
    expect(await call('sharing:proposeShare', LONG_FOLDER, 'orchestrator')).toMatchObject({ refusal: NO_DOOR });
    expect(log).toEqual([]);
    // With no port, an Orchestrator draft still goes to the host, which refuses a folder it has not read.
    log.length = 0;
    await register({ owner: fakeOwner(log) });
    await call('sharing:proposeShare', P1, 'orchestrator');
    expect(log).toEqual([`proposeShare ${P1} orchestrator (2 args)`]);
  });

  it('I1 the team, the setup, what waits for Review and the way back’s marks reach every window, and the stop takes each off', async () => {
    const { broadcastSharing } = await import('../ipc');
    const { port, listeners } = fakePort([]);
    const stop = broadcastSharing({ owner: () => null, orchestrator: port });
    const pending: SharedReviewPending = { joinId: J, rules: true, keys: 0 };
    const mark: SharedWroteMark = { sessionId: 's-3', label: 'Studio', at: 7 };
    listeners.team[0]?.(TEAM);
    listeners.setup[0]?.(SETUP);
    listeners.review[0]?.(pending);
    listeners.wrote[0]?.(mark);
    expect(rec.broadcasts.map((b) => b.channel)).toEqual(['sharing:team', 'sharing:setup', 'sharing:review', 'sharing:wrote']);
    expect(rec.broadcasts.map((b) => b.payload[0])).toEqual([TEAM, SETUP, pending, mark]);
    stop();
    expect([listeners.team, listeners.setup, listeners.review, listeners.wrote].map((l) => l.length)).toEqual([0, 0, 0, 0]);
    // No port: none of the four is subscribed, and nothing throws.
    rec.broadcasts.length = 0;
    broadcastSharing({ owner: () => null })();
    expect(rec.broadcasts).toEqual([]);
  });

  it('I5 (the fix round, lens C) Start’s session and a link taken back reach every window, and the stop takes each off', async () => {
    const { broadcastSharing } = await import('../ipc');
    const { port } = fakePort([]);
    const started: ((s: { joinId: string; sessionId: string }) => void)[] = [];
    const takenBack: ((t: { name: string; folder: string }) => void)[] = [];
    const orchestrator = {
      ...port,
      onStarted: (cb: (s: { joinId: string; sessionId: string }) => void) => {
        started.push(cb);
        return () => started.splice(started.indexOf(cb), 1);
      }
    };
    const owner = {
      ...(fakeOwner([]) as object),
      onTakenBack: (cb: (t: { name: string; folder: string }) => void) => {
        takenBack.push(cb);
        return () => takenBack.splice(takenBack.indexOf(cb), 1);
      }
    };
    rec.broadcasts.length = 0;
    const stop = broadcastSharing({ owner: () => owner as never, orchestrator: orchestrator as never });
    started[0]?.({ joinId: J, sessionId: 's-orchestrator' });
    takenBack[0]?.({ name: 'p1', folder: '/Users/someone/p1' });
    const seen = rec.broadcasts.filter((b) => b.channel === 'sharing:started' || b.channel === 'sharing:takenBack');
    expect(seen.map((b) => b.channel)).toEqual(['sharing:started', 'sharing:takenBack']);
    expect(seen.map((b) => b.payload[0])).toEqual([{ joinId: J, sessionId: 's-orchestrator' }, { name: 'p1', folder: '/Users/someone/p1' }]);
    stop();
    expect([started.length, takenBack.length]).toEqual([0, 0]);
  });
});

// ---------------------------------------------------------------------------
// The source readers I2 and I3 share
// ---------------------------------------------------------------------------

function parse(text: string): ts.SourceFile {
  return ts.createSourceFile('capabilities.ts', text, ts.ScriptTarget.Latest, true);
}

function all<T extends ts.Node>(root: ts.Node, test: (n: ts.Node) => n is T): T[] {
  const out: T[] = [];
  const visit = (n: ts.Node): void => {
    if (test(n)) out.push(n);
    ts.forEachChild(n, visit);
  };
  visit(root);
  return out;
}

/** Calls whose callee is the plain identifier `name`. */
function callsTo(root: ts.Node, name: string): ts.CallExpression[] {
  return all(root, ts.isCallExpression).filter((c) => ts.isIdentifier(c.expression) && c.expression.text === name);
}

/** Every call under a root. */
function callsOnAny(root: ts.Node): ts.CallExpression[] {
  return all(root, ts.isCallExpression);
}

/** The identifier an object literal's `key` is given (`{ key }` or `{ key: name }`), or null for anything else. */
function propertyIdentifier(obj: ts.ObjectLiteralExpression, key: string): string | null {
  for (const p of obj.properties) {
    if (ts.isShorthandPropertyAssignment(p) && p.name.text === key) return p.name.text;
    if (ts.isPropertyAssignment(p) && ts.isIdentifier(p.name) && p.name.text === key) {
      return ts.isIdentifier(p.initializer) ? p.initializer.text : null;
    }
  }
  return null;
}

/** A copy of `text` with `from` replaced by `to`; throws when `from` is not there, so a stale copy can never pass as broken. */
function edit(text: string, from: string, to: string): string {
  const at = text.indexOf(from);
  if (at === -1) throw new Error(`the edit's anchor is not in capabilities.ts: ${from.slice(0, 80)}`);
  return text.slice(0, at) + to + text.slice(at + from.length);
}

// ---------------------------------------------------------------------------
// I2: the way back's doors are handed the door's own facts and writes
// ---------------------------------------------------------------------------

/**
 * I2's rule, as problems: `startWaybackDoors(` is called once, with an object
 * whose `facts` and `writes` name the very identifiers `new PocketHost(` is
 * handed, each one `const`, declared once and never assigned again.
 */
function waybackHandedDoorsOwn(text: string): string[] {
  const sf = parse(text);
  const hosts = all(sf, ts.isNewExpression).filter((n) => ts.isIdentifier(n.expression) && n.expression.text === 'PocketHost');
  if (hosts.length !== 1) return [`new PocketHost( appears ${String(hosts.length)} times, not once`];
  const hostArg = hosts[0]?.arguments?.[0];
  if (hostArg === undefined || !ts.isObjectLiteralExpression(hostArg)) return ['PocketHost is not handed an object literal'];
  const doors = callsTo(sf, 'startWaybackDoors');
  if (doors.length !== 1) return [`startWaybackDoors( is called ${String(doors.length)} times, not once`];
  const doorArg = doors[0]?.arguments[0];
  if (doorArg === undefined || !ts.isObjectLiteralExpression(doorArg)) return ['startWaybackDoors is not handed an object literal'];
  const problems: string[] = [];
  for (const key of ['facts', 'writes']) {
    const hostId = propertyIdentifier(hostArg, key);
    const doorId = propertyIdentifier(doorArg, key);
    if (hostId === null) {
      problems.push(`PocketHost's ${key} is not one identifier`);
      continue;
    }
    if (doorId !== hostId) {
      problems.push(`startWaybackDoors's ${key} is ${doorId ?? 'not one identifier'}, not the door's ${hostId}`);
      continue;
    }
    const decls = all(sf, ts.isVariableDeclaration).filter((d) => ts.isIdentifier(d.name) && d.name.text === hostId);
    const list = decls[0]?.parent;
    if (decls.length !== 1 || list === undefined || !ts.isVariableDeclarationList(list) || (list.flags & ts.NodeFlags.Const) === 0) {
      problems.push(`${hostId} is not declared once, as a const`);
    }
    const assigned = all(sf, ts.isBinaryExpression).filter(
      (b) => b.operatorToken.kind === ts.SyntaxKind.EqualsToken && ts.isIdentifier(b.left) && b.left.text === hostId
    );
    if (assigned.length > 0) problems.push(`${hostId} is assigned again`);
  }
  return problems;
}

describe('I6 (the third fix round, the second reverify’s nit): a Send keys press that sealed a generation pushes the sharing status from any surface (read from capabilities.ts, and through the broadcast)', () => {
  const text = readFileSync(CAPABILITIES, 'utf8');
  /** The `sendKeys:` member of the Orchestrator port, and whether it pushes the status inside `if (sent.sent > 0)`. */
  const reading = (source: string): { pushes: boolean; elsewhere: number } => {
    const sf = parse(source);
    let pushes = false;
    let calls = 0;
    const visit = (n: ts.Node): void => {
      if (ts.isCallExpression(n) && n.expression.getText(sf).replace(/\s/g, '') === 'pocketHost?.sharingMoved') calls += 1;
      if (ts.isPropertyAssignment(n) && n.name.getText(sf) === 'sendKeys') {
        const inner = (m: ts.Node): void => {
          if (ts.isIfStatement(m) && m.expression.getText(sf).replace(/\s/g, '') === 'sent.sent>0') {
            const within = (k: ts.Node): void => {
              if (ts.isCallExpression(k) && k.expression.getText(sf).replace(/\s/g, '') === 'pocketHost?.sharingMoved') pushes = true;
              ts.forEachChild(k, within);
            };
            within(m.thenStatement);
          }
          ts.forEachChild(m, inner);
        };
        inner(n.initializer);
      }
      ts.forEachChild(n, visit);
    };
    visit(sf);
    return { pushes, elsewhere: calls - (pushes ? 1 : 0) };
  };

  it('I6 the shipping port: the push inside the sealed send, once, and nowhere else', () => {
    expect(reading(text)).toEqual({ pushes: true, elsewhere: 0 });
  });

  it('I6 the push dropped, or moved out of the sealed send, reads red; a comment beside it reads green', () => {
    const call = '        pocketHost?.sharingMoved();\n';
    expect(text.split(call)).toHaveLength(2);
    expect(reading(text.replace(call, '')).pushes).toBe(false);
    const moved = text.replace(call, '').replace('      return sent;\n    },', '      pocketHost?.sharingMoved();\n      return sent;\n    },');
    expect(reading(moved)).toEqual({ pushes: false, elsewhere: 1 });
    expect(reading(text.replace(call, `        // a control: pocketHost?.sharingMoved();\n${call}`))).toEqual({ pushes: true, elsewhere: 0 });
  });

  it('I6 the push reaches every window as sharing:changed with the status, which names the Mac’s keys', async () => {
    const { broadcastSharing } = await import('../ipc');
    const listeners: (() => void)[] = [];
    let keys: number | null = null;
    const owner = {
      ...(fakeOwner([]) as object),
      sharingStatus: () => ({ doorOn: true, reachable: 'mac.tail00000.ts.net', macs: [{ device: 'a'.repeat(32), label: 'mac', folder: '/Users/someone/p1', name: 'p1', level: 'read', joinedAt: 1, flavor: 'orchestrator', keysSent: keys }], invites: [] }),
      onSharingChanged: (cb: () => void) => {
        listeners.push(cb);
        return () => listeners.splice(listeners.indexOf(cb), 1);
      }
    };
    rec.broadcasts.length = 0;
    const stop = broadcastSharing({ owner: () => owner as never });
    keys = 6;
    for (const cb of [...listeners]) cb();
    const changed = rec.broadcasts.filter((b) => b.channel === 'sharing:changed');
    expect(changed).toHaveLength(1);
    expect((changed[0]?.payload[0] as { macs: { keysSent: number | null }[] }).macs[0]?.keysSent).toBe(6);
    stop();
    expect(listeners).toHaveLength(0);
  });
});

describe('I2: the way back’s doors are handed THE VERY facts and writes the door is handed (read from capabilities.ts)', () => {
  const text = readFileSync(CAPABILITIES, 'utf8');
  const WAYBACK = 'startWaybackDoors({ facts, writes: pocketWrites });';

  it('I2 the shipping composition: one call, the door’s own two objects', () => {
    expect(waybackHandedDoorsOwn(text)).toEqual([]);
  });

  it('I2 each way of handing the way back something else reads red, and a comment beside the call reads green', () => {
    const broken: Array<[string, string]> = [
      ['fresh facts', edit(text, WAYBACK, 'startWaybackDoors({ facts: withoutSharedFacts(facts), writes: pocketWrites });')],
      ['a copy of the writes', edit(text, WAYBACK, 'startWaybackDoors({ facts, writes: { ...pocketWrites } });')],
      ['an alias of the facts', edit(text, WAYBACK, `const doorFacts = facts;\n  startWaybackDoors({ facts: doorFacts, writes: pocketWrites });`)],
      ['called twice', edit(text, WAYBACK, `${WAYBACK}\n  ${WAYBACK}`)],
      ['not called', edit(text, WAYBACK, '')],
      ['the writes a let', edit(text, 'const pocketWrites = createPocketWrites(', 'let pocketWrites = createPocketWrites(')]
    ];
    for (const [what, copy] of broken) expect(waybackHandedDoorsOwn(copy), what).not.toEqual([]);
    expect(waybackHandedDoorsOwn(edit(text, WAYBACK, `// a control comment\n  ${WAYBACK}`))).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// I3: the quit stops the Orchestrator in its order
// ---------------------------------------------------------------------------

/** The nearest function-like node above `n`. */
function enclosingFunction(n: ts.Node): ts.Node | undefined {
  let p = n.parent;
  while (p !== undefined && !ts.isFunctionLike(p)) p = p.parent;
  return p;
}

/**
 * I3's rule, as problems, read inside `disposeMainCapabilities`: the peer
 * door closed and the way back's two halves stopped before its first await;
 * `stopOrchestrators()` awaited as a statement of its own body, after the
 * door's join and before `shutdownGmuxCore()`; `stopKeys()` between that and
 * the core's dispose; `disposeSetup()` awaited before the core's dispose.
 */
function quitOrderProblems(text: string): string[] {
  const sf = parse(text);
  const disposer = all(sf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'disposeMainCapabilities');
  const body = disposer?.body;
  if (disposer === undefined || body === undefined) return ['disposeMainCapabilities is missing'];
  const problems: string[] = [];
  const at = (n: ts.Node): number => n.getStart(sf);
  const one = (name: string): ts.CallExpression | null => {
    const found = callsTo(body, name);
    if (found.length !== 1) {
      problems.push(`${name}() is called ${String(found.length)} times in the disposer, not once`);
      return null;
    }
    return found[0] ?? null;
  };
  const core = one('shutdownGmuxCore');
  const door = one('joinPocketDoor');
  const stop = one('stopOrchestrators');
  const keys = one('stopKeys');
  const setup = one('disposeSetup');
  for (const [name, c] of [
    ['stopOrchestrators', stop],
    ['disposeSetup', setup]
  ] as const) {
    if (c === null) continue;
    if (!ts.isAwaitExpression(c.parent)) problems.push(`${name}() is not awaited`);
    if (enclosingFunction(c) !== disposer) problems.push(`${name}() sits in a function of its own, not a statement of the disposer`);
    if (core !== null && at(c) > at(core)) problems.push(`${name}() comes after shutdownGmuxCore(), when the core is gone`);
  }
  if (stop !== null && door !== null && at(stop) < at(door)) problems.push('stopOrchestrators() comes before the door is joined');
  if (keys !== null && stop !== null && at(keys) < at(stop)) problems.push('stopKeys() comes before the coordinator stopped');
  if (keys !== null && core !== null && at(keys) > at(core)) problems.push('stopKeys() comes after the core is gone');
  const firstAwait = all(body, ts.isAwaitExpression)[0];
  const firstAwaitAt = firstAwait === undefined ? Number.POSITIVE_INFINITY : at(firstAwait);
  for (const name of ['stopWaybackDoors', 'stopWaybackClients']) {
    const c = one(name);
    if (c !== null && at(c) > firstAwaitAt) problems.push(`${name}() comes after the disposer's first await`);
  }
  const closes = all(body, ts.isCallExpression).filter(
    (c) => ts.isPropertyAccessExpression(c.expression) && c.expression.name.text === 'close' && c.expression.expression.getText(sf) === 'pocketPeerDoor'
  );
  const close = closes[0];
  if (closes.length !== 1 || close === undefined) problems.push(`the peer door is closed ${String(closes.length)} times in the disposer, not once`);
  else if (at(close) > firstAwaitAt) problems.push("the peer door is closed after the disposer's first await");
  return problems;
}

describe('I3: the quit stops the Orchestrator in its order, the coordinator before the core’s dispose (read from capabilities.ts)', () => {
  const text = readFileSync(CAPABILITIES, 'utf8');
  const STOP = '    await stopOrchestrators();\n';
  const SETUP_STOP = '    await disposeSetup();\n';
  const CORE = '    await shutdownGmuxCore(); // snapshots first, then dispose\n';

  it('I3 the shipping disposer: the peer holds and the way back stopped first, the coordinator after the door and before the core', () => {
    expect(quitOrderProblems(text)).toEqual([]);
  });

  it('I3 each way of moving, dropping, nesting or not awaiting a stop reads red, and a comment beside it reads green', () => {
    const broken: Array<[string, string]> = [
      ['the coordinator not stopped', edit(text, STOP, '')],
      ['the coordinator not awaited', edit(text, STOP, '    void stopOrchestrators();\n')],
      ['the coordinator in a function of its own', edit(text, STOP, '    await (async () => { await stopOrchestrators(); })();\n')],
      ['the coordinator after the core', edit(edit(text, STOP, ''), CORE, `${CORE}    await stopOrchestrators();\n`)],
      ['the coordinator before the door’s join', edit(edit(text, STOP, ''), '  const funnel = await joinFunnel();\n', `  await stopOrchestrators();\n  const funnel = await joinFunnel();\n`)],
      ['the keys before the coordinator', edit(edit(text, '  stopKeys();\n', ''), STOP, `    stopKeys();\n${STOP}`)],
      ['the setup clone after the core', edit(edit(text, SETUP_STOP, ''), CORE, `${CORE}    await disposeSetup();\n`)],
      ['the setup clone not awaited', edit(text, SETUP_STOP, '    void disposeSetup();\n')],
      ['the way back’s doors after the first await', edit(edit(text, '  quitStep(() => stopWaybackDoors());\n', ''), '  await joinPhoneAlerts();\n', '  await joinPhoneAlerts();\n  stopWaybackDoors();\n')],
      ['the way back’s client not stopped', edit(text, '  quitStep(() => stopWaybackClients());\n', '')],
      ['the peer holds not answered', edit(text, '  quitStep(() => pocketPeerDoor?.close());\n', '')]
    ];
    for (const [what, copy] of broken) expect(quitOrderProblems(copy), what).not.toEqual([]);
    expect(quitOrderProblems(edit(text, STOP, `    // a control comment\n${STOP}`))).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// I4: the write marks hydrate
// ---------------------------------------------------------------------------

describe('I4: sharing:writeMarks hydrates, so a window that reloads draws every mark this run holds', () => {
  it('I4 it answers the marks the door holds and the ones the way back left here, one per session, the later kept, read after read', async () => {
    await register({ owner: fakeOwner([]), orchestrator: fakePort([]).port });
    const want = [
      { sessionId: 's-1', label: 'Laptop', at: 10 },
      { sessionId: 's-2', label: 'Studio', at: 30 },
      { sessionId: 's-3', label: 'Studio', at: 5 }
    ];
    const first = (await call('sharing:writeMarks')) as SharedWroteMark[];
    expect([...first].sort((a, b) => a.sessionId.localeCompare(b.sessionId))).toEqual(want);
    // A second window, or the same one reloaded, reads the same: memory, never a one-time answer.
    const again = (await call('sharing:writeMarks')) as SharedWroteMark[];
    expect([...again].sort((a, b) => a.sessionId.localeCompare(b.sessionId))).toEqual(want);
    // His Mac alone, the second Mac alone, and neither.
    await register({ owner: fakeOwner([]) });
    expect(await call('sharing:writeMarks')).toEqual(OWNER_MARKS);
    await register({ orchestrator: fakePort([]).port });
    expect(await call('sharing:writeMarks')).toEqual(WAYBACK_MARKS);
    await register({});
    expect(await call('sharing:writeMarks')).toEqual([]);
  });

  it('I4 the bridge carries it, and the window reads it at its boot beside sharing:status', () => {
    const preload = readFileSync(join(SRC, 'preload', 'sharing.ts'), 'utf8');
    expect(preload).toMatch(/\bwriteMarks: \(\) => invoke\('sharing:writeMarks'\)/);
    const file = join(SRC, 'renderer', 'state', 'subscriptions.ts');
    const sf = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
    const callsOn = (root: ts.Node, member: string): ts.CallExpression[] =>
      all(root, ts.isCallExpression).filter(
        (c) =>
          ts.isPropertyAccessExpression(c.expression) &&
          c.expression.name.text === member &&
          ts.isIdentifier(c.expression.expression) &&
          c.expression.expression.text === 'sharing'
      );
    // The boot read: what `hydrateAppState` calls, itself among it, that reads sharing:status.
    const functions = all(sf, ts.isFunctionDeclaration);
    const hydrate = functions.find((f) => f.name?.text === 'hydrateAppState');
    expect(hydrate?.body, 'hydrateAppState is in subscriptions.ts').toBeDefined();
    const called = new Set(
      hydrate?.body === undefined ? [] : callsOnAny(hydrate.body).map((c) => (ts.isIdentifier(c.expression) ? c.expression.text : ''))
    );
    called.add('hydrateAppState');
    const bootReaders = functions.filter((f) => f.body !== undefined && called.has(f.name?.text ?? '') && callsOn(f.body, 'status').length > 0);
    expect(bootReaders.map((f) => f.name?.text), 'one boot read of sharing:status').toHaveLength(1);
    const reader = bootReaders[0];
    expect(reader?.body === undefined ? 0 : callsOn(reader.body, 'writeMarks').length, 'sharing:writeMarks read beside it').toBe(1);
  });
});
