/**
 * Phase 377 (build/p377/SPEC.md §7.1, rows B1 to B8): a read learns which
 * device asked, and a scoped device's reads see only its scope.
 *
 * B1 IS THE PARENT, BYTE FOR BYTE. `build/p377/fixtures/parent-answers.json`
 * is what the spec step's recorder printed at `fa76ffd4`: the shipping door's
 * main side (`./server.ts`, `./routes.ts`, `./writes.ts`) and the shipping
 * verbs' own refusals answering a phone over five fixed sessions and a fixed
 * clock, every body and every console line. This file composes the same door
 * at HEAD and requires the same bytes.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { createPocketHandler } = await import('../server');
const { createDeviceRoutes } = await import('../device-routes');
const { scopeRoutesFor, servedForDevice } = await import('../device-scope');
const { createPocketWriteHandler, phoneWriteDevice } = await import('../writes');
const { createPocketWrites } = await import('../../sessions/pocket-writes');
const { createReplyVerbs } = await import('../../reply/writer');
const { createScreenKeys, createScreenLastActs } = await import('../../screen/keys');
const { createScreenPaste } = await import('../../screen/paste');
const { createQuestionIds } = await import('../../reply/question-id');

type Session = import('@shared/types').Session;
type PocketFacts = import('../routes').PocketFacts;
type PocketReader = import('../device-routes').PocketReader;
type PocketDeviceScope = import('../device-scope').PocketDeviceScope;
type PocketRouteId = import('@shared/ipc/pocket').PocketRouteId;
type PocketWriteHandler = import('../writes').PocketWriteHandler;

const FIXTURE = join(__dirname, '../../../../build/p377/fixtures/parent-answers.json');

const NOW = 1_800_000_000_000;
const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';

function S(id: string, agent: string, projectPath: string, extra: Record<string, unknown> = {}): Session {
  return {
    id,
    name: `name-${id}`,
    tmuxName: `t-${id}`,
    projectPath,
    cwd: projectPath,
    agent,
    status: 'idle',
    createdAt: NOW - 3_600_000,
    ...extra
  } as unknown as Session;
}

/** The recorder's world: five sessions, two projects, a fake core with no tmux. */
function world() {
  const sessions: Session[] = [
    S('s-claude-p1', 'claude', P1),
    S('s-shell-p1', 'shell', P1),
    S('s-codex-p1', 'codex', P1),
    S('s-claude-p2', 'claude', P2, { status: 'needs_input' }),
    S('s-claude-far', 'claude', P1, { machine: { id: 'm1', label: 'far' } })
  ];
  const projects = [
    { id: 'proj-1', path: P1, name: 'p1' },
    { id: 'proj-2', path: P2, name: 'p2' }
  ];
  const facts = {
    sessions: () => sessions,
    projects: () => projects,
    blockedSince: () => new Map([['s-claude-p2', NOW - 60_000]]),
    wakes: () => [],
    activity: () => ({}),
    statusWord: (s: { status: string }) => ({ dot: 'dot', label: s.status }),
    agentLabel: (a: string) => `Agent ${a}`,
    machineLabel: (s: { machine?: { label: string } }) => s.machine?.label ?? null,
    emptyLine: 'Nothing needs you.',
    catchUp: async () => null,
    lastTurn: async () => ({ answerText: null, turnCount: 0 }),
    turns: async () => ({ turns: [], more: false }),
    handoff: () => null,
    now: () => NOW
  };
  const core = {
    listSessions: () => sessions,
    tmuxIdOf: () => null,
    manifest: { getSession: (id: string) => sessions.find((s) => s.id === id) },
    control: { connected: false, sendCommand: async () => [] },
    activity: { noteUserInput: () => undefined, nativeReadingOf: () => null },
    killSession: async () => undefined,
    removeSession: () => undefined,
    broadcastSessions: () => undefined,
    renameSession: async () => {
      throw new Error('never');
    }
  };
  const turns = createQuestionIds('0377037703770377');
  const reply = createReplyVerbs({ core: () => core, turns } as never);
  const watch = {
    readFresh: async () => {
      throw new Error('never');
    },
    nudge: () => undefined
  };
  const lastActs = createScreenLastActs();
  const keys = createScreenKeys({ core: () => core, turns, watch, noteUserInput: () => undefined, lastActs } as never);
  const paste = createScreenPaste({ core: () => core, turns, watch, noteUserInput: () => undefined, lastActs } as never);
  const writes = createPocketWrites({
    core: () => core,
    machineKnown: () => true,
    reply: { choose: (i: unknown, s: unknown) => reply.choose(i as never, s as never), say: (i: unknown, s: unknown) => reply.say(i as never, s as never) },
    keys: { keys: (i: unknown, s: unknown) => keys.keys(i as never, s as never) },
    start: { start: async () => ({ outcome: 'failed', sentence: 'never' }) },
    paste: { paste: (i: unknown, s: unknown) => paste.paste(i as never, s as never) }
  } as never);
  return { sessions, projects, facts, core, writes };
}

const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];

/**
 * The devices a door knows: a phone (no scope) and two held to P1's Claude Code
 * sessions. Since Phase 378 a scope holds five keys (build/p378/SPEC.md D2):
 * its stored routes, the level's own list sorted, and the invite it joined
 * through; only the scope's shape moved here, no expectation.
 */
const INVITE = '0377037703770377037703770377abcd';
const READ: PocketDeviceScope = { project: P1, level: 'read', agent: 'claude', routes: scopeRoutesFor('read'), invite: INVITE };
const READ_WRITE: PocketDeviceScope = { project: P1, level: 'read-write', agent: 'claude', routes: scopeRoutesFor('read-write'), invite: INVITE };
function devices(): Map<string, PocketReader> {
  return new Map<string, PocketReader>([
    ['phone-a', {}],
    ['dev-r', { scope: READ }],
    ['dev-rw', { scope: READ_WRITE }]
  ]);
}

interface DoorOptions {
  /** The facts the reads compose over; the recorder's world's by default. */
  readonly facts?: PocketFacts;
  /** The stored rows, by id (a phone's has no scope). */
  readonly devices?: Map<string, PocketReader>;
  /** The routes a held device's level has LOST, to stand for a later lowering (B7). Door-wide service is untouched. */
  readonly lowered?: Set<string>;
  /** The write path; the shipping one over the phone's writes by default. */
  readonly write?: PocketWriteHandler;
}

/**
 * The door composed as `../ipc.ts` composes it at HEAD: the shipping handler,
 * `createDeviceRoutes`, the shipping write path, and the very arrow the host
 * hands the handler (four parameters, every read handed the verified id last).
 */
function headDoor(w: { readonly facts: unknown; readonly writes: import('../routes').PocketWrites }, options: DoorOptions = {}) {
  const rows = options.devices ?? devices();
  const lowered = options.lowered ?? new Set<string>();
  const deviceOf = (phoneId: string): PocketReader | null => rows.get(phoneId) ?? null;
  const deviceRoutes = (phoneId: string): readonly PocketRouteId[] => {
    const row = deviceOf(phoneId);
    if (row === null) return [];
    const served = servedForDevice(ALL as PocketRouteId[], row.scope);
    return row.scope === undefined ? served : served.filter((id) => !lowered.has(id));
  };
  const routes = createDeviceRoutes({ facts: options.facts ?? (w.facts as never), device: deviceOf, served: deviceRoutes });
  const write =
    options.write ??
    createPocketWriteHandler({
      shuttingDown: () => false,
      stillPaired: (phoneId) => rows.has(phoneId),
      routeServed: () => true,
      device: () => phoneWriteDevice(w.writes),
      now: () => NOW
    });
  return createPocketHandler({
    shuttingDown: () => false,
    routeServed: (id: string) => ALL.includes(id),
    deviceServes: (phoneId: string, id: PocketRouteId) => deviceRoutes(phoneId).includes(id),
    pairingWindowOpen: () => false,
    present: () => {
      throw new Error('never');
    },
    verify: (input: { channel: string | null }) =>
      input.channel !== null && rows.has(input.channel) ? { ok: true, phoneId: input.channel } : { ok: false, reason: 'phone' },
    stillPaired: (phoneId: string) => rows.has(phoneId),
    write,
    answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId: string) => {
      switch (route.id) {
        case 'blocked':
          return routes.blocked(phoneId);
        case 'session': {
          const id = query.get('id');
          return id === null ? null : await routes.session(id, phoneId);
        }
        case 'turns': {
          const id = query.get('id');
          return id === null
            ? null
            : await routes.turns(id, { limit: query.get('limit'), from: query.get('from'), to: query.get('to') }, phoneId);
        }
        case 'sessions':
          return routes.sessions(query, phoneId);
        case 'screen':
          return routes.screen(query, closing, phoneId);
        case 'scrollback':
          return routes.scrollback(query, closing, phoneId);
        default:
          return null;
      }
    }
  } as never);
}

type Handle = ReturnType<typeof createPocketHandler>;

/** The recorder's seventeen asks, in its order, printed as it printed them. */
async function record(handle: Handle): Promise<string> {
  const door = { stopping: () => false };
  const ask = async (method: string, path: string, target: string, body = '') => {
    const route = path.slice(path.lastIndexOf('/') + 1);
    const res = await handle({ route, method, target, headers: {}, body: Buffer.from(body), channel: 'phone-a' } as never, door);
    return { status: res.status, body: res.body };
  };
  const UNKNOWN = 'no-such-session-0';
  const W = '0123456789abcdef0123456789abcdef';
  const Q = '0377037703770377-1';
  const j = (o: unknown): string => JSON.stringify(o);
  const out: Record<string, unknown> = {};
  out['GET /v1/blocked'] = await ask('GET', '/v1/blocked', '/v1/blocked');
  out['GET /v1/sessions'] = await ask('GET', '/v1/sessions', '/v1/sessions?show=all&group=project&sort=recent');
  out['GET /v1/sessions agent=codex'] = await ask('GET', '/v1/sessions', '/v1/sessions?show=all&group=project&sort=recent&agent=codex');
  out['GET /v1/sessions machine=m1'] = await ask('GET', '/v1/sessions', '/v1/sessions?show=all&group=project&sort=recent&machine=m1');
  out['GET /v1/session unknown'] = await ask('GET', '/v1/session', `/v1/session?id=${UNKNOWN}`);
  out['GET /v1/turns unknown'] = await ask('GET', '/v1/turns', `/v1/turns?id=${UNKNOWN}`);
  out['GET /v1/screen unknown'] = await ask('GET', '/v1/screen', `/v1/screen?id=${UNKNOWN}`);
  out['GET /v1/scrollback unknown'] = await ask('GET', '/v1/scrollback', `/v1/scrollback?id=${UNKNOWN}&from=0&count=10&depth=0&wrap=0&keep=0`);
  out['POST /v1/end unknown'] = await ask('POST', '/v1/end', '/v1/end', j({ batch: false, session: UNKNOWN, write: W }));
  out['POST /v1/choose unknown'] = await ask('POST', '/v1/choose', '/v1/choose', j({ mark: 'abcdefabcdef', marker: '1', question: Q, session: UNKNOWN, write: W }));
  out['POST /v1/say unknown'] = await ask('POST', '/v1/say', '/v1/say', j({ session: UNKNOWN, text: 'hello', write: W }));
  out['POST /v1/say unknown empty text'] = await ask('POST', '/v1/say', '/v1/say', j({ session: UNKNOWN, text: '', write: 'f'.repeat(32) }));
  out['POST /v1/keys unknown'] = await ask('POST', '/v1/keys', '/v1/keys', j({ dialog: null, keys: [{ t: 'x' }], session: UNKNOWN, turn: Q, write: W }));
  out['POST /v1/paste unknown'] = await ask('POST', '/v1/paste', '/v1/paste', j({ dialog: null, session: UNKNOWN, text: 'x', turn: Q, write: W }));
  out['POST /v1/remove unknown'] = await ask('POST', '/v1/remove', '/v1/remove', j({ session: UNKNOWN, write: W }));
  out['POST /v1/keys unknown bad name'] = await ask('POST', '/v1/keys', '/v1/keys', j({ dialog: null, keys: [{ t: '' }], session: UNKNOWN, turn: Q, write: 'e'.repeat(32) }));
  out['POST /v1/rename unknown'] = await ask('POST', '/v1/rename', '/v1/rename', j({ name: 'n', session: UNKNOWN, write: W }));
  return JSON.stringify(out, null, 1);
}

/** Everything `console.log` was handed while a run recorded, as the recorder's stdout held it. */
let stdout: string[] = [];
beforeEach(() => {
  stdout = [];
  vi.spyOn(console, 'log').mockImplementation((...args: unknown[]) => {
    stdout.push(args.map(String).join(' '));
  });
  vi.spyOn(console, 'warn').mockImplementation(() => undefined);
});
afterEach(() => {
  vi.restoreAllMocks();
});

describe('B1: a phone is answered by the parent’s bytes', () => {
  it('B1: every entry of parent-answers.json, and its console lines, byte for byte', async () => {
    const printed = await record(headDoor(world()));
    stdout.push(printed);
    expect(`${stdout.join('\n')}\n`).toBe(readFileSync(FIXTURE, 'utf8'));
  });
});

// ---------------------------------------------------------------------------
// B2 to B8: a held device, over the same door
// ---------------------------------------------------------------------------

const QID = '0377037703770377-1';
const REV = '0123456789ab';

/** A screen the composer accepts, offering paste. */
function screenAnswer(sessionId: string) {
  return {
    sessionId,
    revision: REV,
    at: NOW,
    unchanged: false,
    why: null,
    sentence: null,
    screen: {
      cols: 4,
      rows: 1,
      cursor: { x: 0, y: 0, visible: true },
      alternate: false,
      ground: '#131417',
      ink: '#d8dbe2',
      caret: '#e8eaed',
      styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
      lines: [[{ text: 'abcd', style: 0, cells: 4 }]],
      turn: QID,
      asking: false,
      dialog: null,
      typable: true,
      depth: null,
      space: null,
      paste: true
    }
  };
}

/** A page the composer accepts: the reader's own `busy`, which carries no rows. */
function pageAnswer(sessionId: string) {
  return { sessionId, at: NOW, from: null, depth: null, wrap: null, space: null, styles: [], rows: [], why: 'busy', sentence: null };
}

/**
 * The recorder's facts with every offer a phone can be made, a screen and a
 * page reader, and a hold the screen and the page wait on when one is set.
 */
function richWorld() {
  const w = world();
  const hold: { wait: Promise<void> | null } = { wait: null };
  const facts: PocketFacts = {
    ...(w.facts as unknown as PocketFacts),
    endOffer: () => ({ state: 'offered', batch: false }),
    replyOffer: async () => ({ question: null, mark: null, pressable: [], command: null, canSay: true }),
    removeConfirmOf: () => ({ title: 'Remove?', body: 'It goes.', confirmLabel: 'Remove' }),
    pasteAllowed: () => true,
    renameOffer: () => true,
    renames: () => true,
    start: () => ({ state: 'waiting' }) as never,
    screen: async (session) => {
      if (hold.wait !== null) await hold.wait;
      return screenAnswer(session.id) as never;
    },
    scrollback: async (session) => {
      if (hold.wait !== null) await hold.wait;
      return pageAnswer(session.id) as never;
    }
  };
  return { ...w, facts, hold };
}

/** One signed request over `channel`, the device the door process pinned. */
async function asked(handle: Handle, channel: string, target: string, method = 'GET', body = '') {
  const path = target.split('?')[0] ?? target;
  const route = path.slice(path.lastIndexOf('/') + 1);
  return await handle({ route, method, target, headers: {}, body: Buffer.from(body), channel } as never, { stopping: () => false });
}

const bodyOf = (answer: { body: string | null }): Record<string, unknown> => JSON.parse(answer.body ?? 'null') as Record<string, unknown>;

/** The fixture's own unknown-id answer for a read: 404, no body. */
const UNKNOWN_READ = (() => {
  const text = readFileSync(FIXTURE, 'utf8');
  const parsed = JSON.parse(text.slice(text.indexOf('\n{') + 1)) as Record<string, { status: number; body: string | null }>;
  return parsed['GET /v1/session unknown'];
})();

describe('B2: a held device lists only its scope, whatever the query asks', () => {
  it('B2: rows only s-claude-p1; totals, groups, agents and machines from the scope; no start, renames, End or Rename', async () => {
    const w = richWorld();
    const handle = headDoor(w, { facts: w.facts });
    const queries = [
      '/v1/sessions',
      '/v1/sessions?show=all&group=project&sort=recent',
      '/v1/sessions?show=all&agent=codex',
      '/v1/sessions?show=all&agent=shell',
      '/v1/sessions?show=all&machine=m1',
      '/v1/sessions?show=all&machine=local',
      '/v1/sessions?show=ended'
    ];
    for (const target of queries) {
      const answer = await asked(handle, 'dev-r', target);
      expect(answer.status, target).toBe(200);
      const body = bodyOf(answer) as {
        rows: { sessionId: string; end: unknown; rename?: unknown }[];
        groups: { label: string; machine: string | null }[];
        agents: { id: string }[];
        machines: { id: string }[];
        total: number;
        start?: unknown;
        renames?: unknown;
      };
      for (const row of body.rows) {
        expect(row.sessionId, target).toBe('s-claude-p1');
        expect(row.end, target).toEqual({ state: 'none' });
        expect('rename' in row, target).toBe(false);
      }
      expect(body.total, target).toBeLessThanOrEqual(1);
      for (const a of body.agents) expect(a.id, target).toBe('claude');
      expect(body.machines.map((m) => m.id).filter((id) => id === 'm1'), target).toEqual([]);
      for (const g of body.groups) expect([g.label, g.machine], target).toEqual(['p1', null]);
      expect('start' in body, target).toBe(false);
      expect('renames' in body, target).toBe(false);
    }
    // Every query that can name it lists it; the ones that name another agent, machine or show list nothing.
    const ids = async (target: string): Promise<string[]> =>
      ((bodyOf(await asked(handle, 'dev-r', target)) as { rows: { sessionId: string }[] }).rows).map((r) => r.sessionId);
    expect(await ids('/v1/sessions?show=all')).toEqual(['s-claude-p1']);
    expect(await ids('/v1/sessions?show=all&machine=local')).toEqual(['s-claude-p1']);
    expect(await ids('/v1/sessions?show=all&agent=codex')).toEqual([]);
    expect(await ids('/v1/sessions?show=all&machine=m1')).toEqual([]);
    // The phone over the same door sees all five, and is offered what the facts offer.
    const phone = bodyOf(await asked(handle, 'phone-a', '/v1/sessions?show=all')) as { rows: { sessionId: string }[]; renames?: boolean; start?: unknown };
    expect(phone.rows.map((r) => r.sessionId).sort()).toEqual(['s-claude-far', 's-claude-p1', 's-claude-p2', 's-codex-p1', 's-shell-p1']);
    expect(phone.renames).toBe(true);
    expect('start' in phone).toBe(true);
  });
});

describe('B3: a session outside the scope is an id nobody has', () => {
  it('B3: session, turns, screen and scrollback each 404 with no body, as the fixture’s unknown id', async () => {
    const w = richWorld();
    w.sessions.push(
      S('s-claude-gone', 'claude', P1, { machineGone: { label: 'gone', lastStatus: 'idle', lastSeenAt: 0, forgottenAt: 0 } })
    );
    const handle = headDoor(w, { facts: w.facts });
    expect(UNKNOWN_READ).toEqual({ status: 404, body: null });
    const outside = ['s-shell-p1', 's-codex-p1', 's-claude-p2', 's-claude-far', 's-claude-gone', 'no-such-session-0'];
    const targets = (id: string): string[] => [
      `/v1/session?id=${id}`,
      `/v1/turns?id=${id}`,
      `/v1/screen?id=${id}`,
      `/v1/scrollback?id=${id}&from=0&count=10&depth=100&wrap=80&keep=bottom`
    ];
    for (const device of ['dev-r', 'dev-rw']) {
      for (const id of outside) {
        for (const target of targets(id)) {
          const answer = await asked(handle, device, target);
          expect({ status: answer.status, body: answer.body }, `${device} ${target}`).toEqual(UNKNOWN_READ);
        }
      }
      // Its own session answers every one of the four.
      for (const target of targets('s-claude-p1')) {
        expect((await asked(handle, device, target)).status, `${device} ${target}`).toBe(200);
      }
    }
    // The phone reaches every one of them (the far one has no screen route here, and is listed).
    for (const id of ['s-shell-p1', 's-codex-p1', 's-claude-p2']) {
      for (const target of targets(id)) expect((await asked(handle, 'phone-a', target)).status, target).toBe(200);
    }
  });
});

describe('B4: blocked is the scope’s alone', () => {
  it('B4: rows and others within the scope; s-claude-p2 waiting is never in it', async () => {
    const w = richWorld();
    const handle = headDoor(w, { facts: w.facts });
    const ids = (answer: { body: string | null }): string[] => {
      const body = bodyOf(answer) as { rows: { sessionId: string }[]; others: { sessionId: string }[] };
      return [...body.rows, ...body.others].map((r) => r.sessionId);
    };
    for (const device of ['dev-r', 'dev-rw']) {
      const answer = await asked(handle, device, '/v1/blocked');
      expect(answer.status).toBe(200);
      expect((bodyOf(answer) as { rows: unknown[] }).rows).toEqual([]);
      expect(ids(answer)).toEqual(['s-claude-p1']);
    }
    const phone = await asked(handle, 'phone-a', '/v1/blocked');
    expect((bodyOf(phone) as { rows: { sessionId: string }[] }).rows.map((r) => r.sessionId)).toEqual(['s-claude-p2']);
  });
});

describe('B5: a session that leaves the scope while a read is held is answered as gone', () => {
  for (const [what, move] of [
    ['projectPath', (s: Session) => ({ ...s, projectPath: P2, cwd: P2 })],
    ['agent', (s: Session) => ({ ...s, agent: 'codex' })]
  ] as const) {
    for (const [route, target] of [
      ['screen', '/v1/screen?id=s-claude-p1'],
      ['page', '/v1/scrollback?id=s-claude-p1&from=0&count=10&depth=100&wrap=80&keep=bottom']
    ] as const) {
      it(`B5: its ${what} moves while its ${route} is held: 404`, async () => {
        const w = richWorld();
        const handle = headDoor(w, { facts: w.facts });
        let release = (): void => undefined;
        w.hold.wait = new Promise<void>((resolve) => {
          release = resolve;
        });
        const inFlight = asked(handle, 'dev-r', target);
        await new Promise((resolve) => setImmediate(resolve));
        const at = w.sessions.findIndex((s) => s.id === 's-claude-p1');
        w.sessions[at] = move(w.sessions[at] as Session) as Session;
        release();
        expect(await inFlight).toEqual({ status: 404, body: null });
        // The control: held and NOT moved, it is answered.
        const control = richWorld();
        const controlHandle = headDoor(control, { facts: control.facts });
        let free = (): void => undefined;
        control.hold.wait = new Promise<void>((resolve) => {
          free = resolve;
        });
        const answered = asked(controlHandle, 'dev-r', target);
        await new Promise((resolve) => setImmediate(resolve));
        free();
        expect((await answered).status).toBe(200);
      });
    }
  }
});

describe('B6: the offers follow the device’s served list', () => {
  it('B6: Read offers no reply, End, Remove or paste; Read and write offers the reply and paste; the phone everything', async () => {
    const w = richWorld();
    const handle = headDoor(w, { facts: w.facts });
    const detail = async (device: string) =>
      (bodyOf(await asked(handle, device, '/v1/session?id=s-claude-p1')) as { session: Record<string, unknown> }).session;
    const screen = async (device: string) =>
      (bodyOf(await asked(handle, device, '/v1/screen?id=s-claude-p1')) as { screen: Record<string, unknown> }).screen;

    const read = await detail('dev-r');
    expect(read['reply']).toEqual({ question: null, mark: null, pressable: [], command: null, canSay: false });
    expect(read['endConfirm']).toBeNull();
    expect(read['end']).toEqual({ state: 'none' });
    expect('removeConfirm' in read).toBe(false);
    expect('rename' in read).toBe(false);
    expect('paste' in (await screen('dev-r'))).toBe(false);

    const readWrite = await detail('dev-rw');
    expect(readWrite['reply']).toEqual({ question: null, mark: null, pressable: [], command: null, canSay: true });
    expect(readWrite['endConfirm']).toBeNull();
    expect('removeConfirm' in readWrite).toBe(false);
    expect('rename' in readWrite).toBe(false);
    expect((await screen('dev-rw'))['paste']).toBe(true);

    const phone = await detail('phone-a');
    expect((phone['reply'] as { canSay: boolean }).canSay).toBe(true);
    expect(phone['endConfirm']).not.toBeNull();
    expect('removeConfirm' in phone).toBe(true);
    expect(phone['rename']).toBe(true);
    expect((await screen('phone-a'))['paste']).toBe(true);
  });

  it('B6: a door that does not serve paste offers it to nobody', async () => {
    const w = richWorld();
    const rows = devices();
    // The eleven launch routes: no paste, remove, rename or start.
    const eleven = ['blocked', 'choose', 'end', 'keys', 'say', 'screen', 'scrollback', 'session', 'sessions', 'turns'];
    const routes = createDeviceRoutes({
      facts: w.facts,
      device: (id) => rows.get(id) ?? null,
      served: (id) => servedForDevice(eleven as PocketRouteId[], rows.get(id)?.scope)
    });
    expect('paste' in ((await routes.screen(new URLSearchParams('id=s-claude-p1'), () => false, 'dev-rw'))?.screen ?? {})).toBe(false);
  });
});

describe('B7: the handler asks the device, after the signature and in refusal 7', () => {
  it('B7: a Read device’s keys is 404 and the write path is never called; its screen is served', async () => {
    const w = richWorld();
    const calls: string[] = [];
    const handle = headDoor(w, {
      facts: w.facts,
      write: async (route, _bytes, phone) => {
        calls.push(`${route.id} ${phone}`);
        return { status: 200, body: '"acted"', acted: true };
      }
    });
    const keys = JSON.stringify({ dialog: null, keys: [{ t: 'x' }], session: 's-claude-p1', turn: QID, write: 'a'.repeat(32) });
    expect(await asked(handle, 'dev-r', '/v1/keys', 'POST', keys)).toEqual({ status: 404, body: null });
    expect(calls).toEqual([]);
    for (const verb of ['end', 'choose', 'say', 'start', 'remove', 'paste', 'rename']) {
      expect(await asked(handle, 'dev-r', `/v1/${verb}`, 'POST', '{}'), verb).toEqual({ status: 404, body: null });
    }
    expect(calls).toEqual([]);
    // The same write from Read and write reaches the path; and from the phone.
    expect((await asked(handle, 'dev-rw', '/v1/keys', 'POST', keys)).status).toBe(200);
    expect((await asked(handle, 'phone-a', '/v1/keys', 'POST', keys)).status).toBe(200);
    expect(calls).toEqual(['keys dev-rw', 'keys phone-a']);
    expect((await asked(handle, 'dev-r', '/v1/screen?id=s-claude-p1')).status).toBe(200);
  });

  it('B7: refusal 7 refuses a read whose device lost the route while its answer was composed', async () => {
    const w = richWorld();
    const lowered = new Set<string>();
    const handle = headDoor(w, { facts: w.facts, lowered });
    let release = (): void => undefined;
    w.hold.wait = new Promise<void>((resolve) => {
      release = resolve;
    });
    const inFlight = asked(handle, 'dev-r', '/v1/screen?id=s-claude-p1');
    await new Promise((resolve) => setImmediate(resolve));
    lowered.add('screen');
    release();
    expect(await inFlight).toEqual({ status: 404, body: null });
    // The phone's screen, held the same way over the same lowering, is answered: a level is the device's.
    w.hold.wait = new Promise<void>((resolve) => {
      release = resolve;
    });
    const phone = asked(handle, 'phone-a', '/v1/screen?id=s-claude-p1');
    await new Promise((resolve) => setImmediate(resolve));
    release();
    expect((await phone).status).toBe(200);
  });

  it('B7: a row removed is refused before anything (unpaired at the verifier, nothing at the routes)', async () => {
    const w = richWorld();
    const rows = devices();
    const handle = headDoor(w, { facts: w.facts, devices: rows });
    rows.delete('dev-r');
    expect(await asked(handle, 'dev-r', '/v1/blocked')).toEqual({ status: 404, body: null });
  });
});

describe('B8: fail closed', () => {
  it('B8: no id, or an id no longer stored, answers null on all six', async () => {
    const w = richWorld();
    const rows = devices();
    const routes = createDeviceRoutes({
      facts: w.facts,
      device: (id) => rows.get(id) ?? null,
      served: (id) => servedForDevice(ALL as PocketRouteId[], rows.get(id)?.scope)
    });
    const q = (text: string): URLSearchParams => new URLSearchParams(text);
    for (const id of [undefined, 'nobody', '']) {
      expect(routes.blocked(id), String(id)).toBeNull();
      expect(await routes.session('s-claude-p1', id), String(id)).toBeNull();
      expect(await routes.turns('s-claude-p1', {}, id), String(id)).toBeNull();
      expect(routes.sessions(q('show=all'), id), String(id)).toBeNull();
      expect(await routes.screen(q('id=s-claude-p1'), () => false, id), String(id)).toBeNull();
      expect(await routes.scrollback(q('id=s-claude-p1&from=0&count=10&depth=100&wrap=80&keep=bottom'), () => false, id), String(id)).toBeNull();
    }
    // The control: the phone and a held device are each answered.
    expect(routes.blocked('phone-a')).not.toBeNull();
    expect(routes.blocked('dev-r')).not.toBeNull();
    expect(await routes.session('s-claude-p1', 'dev-r')).not.toBeNull();
  });
});
