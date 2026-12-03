/**
 * A HELD DEVICE'S WRITES THROUGH THE ONE WRITE PATH (Phase 377,
 * build/p377/SPEC.md §7.1 rows C1 to C6; D8, D10, D11, D12, D15), driven
 * against the SHIPPING write path (`../writes.ts`), the shipping wrapper
 * (`../device-writes.ts`), the shipping level lists and scope predicate
 * (`../device-scope.ts`), and, for C3, the SHIPPING verbs (the Mac's End,
 * Remove and rename, the reply's press and message, the Screen's keys and
 * paste) over a fake core with no tmux, the world `build/p377/answers-at.mts`
 * records the parent in.
 *
 *  - C1: a device at Read is refused every one of the eight writes `404`, and
 *    nothing is asked of any verb.
 *  - C2: a device at Read and write reaches the four writes its level serves
 *    on a session inside its scope, ONCE each, with the real id, through the
 *    scoped set (its `still` is the wrapped one); the other four are `404`.
 *  - C3: the four writes on every session outside the scope, and on a Claude
 *    Code session in the project the manifest holds and the list no longer
 *    shows, are answered byte for byte as the parent answers an id nobody has
 *    for the same body (`build/p377/fixtures/parent-answers.json`, the write
 *    id substituted), body rules first, and never with the words that say a
 *    session changed.
 *  - C4: a phone's write in flight on a session outside the scope is never
 *    told to the held device as `busy`; the phone's own claims stand.
 *  - C5: the device's level is asked at the last check and in `still`.
 *  - C6: the wrapper alone: `start` reaches nothing, an unseen id is handed
 *    as `''`, `sees` is asked once at entry, and the wrapped `still` turns
 *    false with it.
 *
 * Every title begins with its row id. Each row's own ablation is in the
 * builder's report and in `ablation:p313`'s DS8 arms.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const quiet = (): void => undefined;
  return { ...real, getLog: () => ({ error: quiet, warn: quiet, info: quiet, debug: quiet }) };
});

const { createPocketWriteHandler, phoneWriteDevice, NO_WRITE_DEVICE } = await import('../writes');
const { scopedPocketWrites, POCKET_NO_SESSION } = await import('../device-writes');
const { scopeRoutesFor, servedForDevice, sessionInScope } = await import('../device-scope');
const { POCKET_ROUTES } = await import('../door/table');
const { POCKET_WRITE_ROUTE_IDS } = await import('@shared/ipc/pocket');
const { START_FAILED } = await import('@shared/start-copy');
const { LIFECYCLE_SESSION_CHANGED } = await import('@shared/lifecycle-words');
const { createPocketWrites } = await import('../../sessions/pocket-writes');
const { createReplyVerbs } = await import('../../reply/writer');
const { createScreenKeys, createScreenLastActs } = await import('../../screen/keys');
const { createScreenPaste } = await import('../../screen/paste');
const { createQuestionIds } = await import('../../reply/question-id');

type PocketRoute = import('../door/table').PocketRoute;
type PocketRouteId = import('@shared/ipc/pocket').PocketRouteId;
type PocketWriteRouteId = import('@shared/ipc/pocket').PocketWriteRouteId;
type PocketWrites = import('../routes').PocketWrites;
type PocketStillAllowed = import('../routes').PocketStillAllowed;
type PocketReplyOutcome = import('../routes').PocketReplyOutcome;
type PocketChooseInput = import('../routes').PocketChooseInput;
type PocketSayInput = import('../routes').PocketSayInput;
type PocketKeysInput = import('../routes').PocketKeysInput;
type PocketPasteInput = import('../routes').PocketPasteInput;
type PocketWriteDevice = import('../writes').PocketWriteDevice;
type PocketDeviceScope = import('../device-scope').PocketDeviceScope;
type PocketDeviceLevel = import('../device-scope').PocketDeviceLevel;
type DoorAdmission = import('../bind').DoorAdmission;
type Session = import('@shared/types').Session;

const OPEN: DoorAdmission = { stopping: () => false } as DoorAdmission;
const route = (id: PocketRouteId): PocketRoute => POCKET_ROUTES.find((r) => r.id === id) as PocketRoute;

// ---------------------------------------------------------------------------
// The world: answers-at.mts's five sessions, and a sixth only the manifest holds
// ---------------------------------------------------------------------------

const NOW = 1_800_000_000_000;
const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const S = (id: string, agent: string, projectPath: string, extra: Record<string, unknown> = {}): Session =>
  ({
    id,
    name: `name-${id}`,
    tmuxName: `t-${id}`,
    projectPath,
    cwd: projectPath,
    agent,
    status: 'idle',
    createdAt: NOW - 3_600_000,
    ...extra
  }) as unknown as Session;
const LISTED: Session[] = [
  S('s-claude-p1', 'claude', P1),
  S('s-shell-p1', 'shell', P1),
  S('s-codex-p1', 'codex', P1),
  S('s-claude-p2', 'claude', P2, { status: 'needs_input' }),
  S('s-claude-far', 'claude', P1, { machine: { id: 'm1', label: 'far' } })
];
/** A Claude Code session in the project the manifest still holds and the list no longer shows. */
const UNLISTED = S('s-claude-p1-gone', 'claude', P1);
const OUTSIDE = ['s-shell-p1', 's-codex-p1', 's-claude-p2', 's-claude-far', UNLISTED.id] as const;

/** The door's served set: every route but `pair`, as a Mac whose person allowed them all. */
const DOOR_SERVED: readonly PocketRouteId[] = POCKET_ROUTES.map((r) => r.id).filter((id) => id !== 'pair');
/**
 * Since Phase 378 a scope holds five keys (build/p378/SPEC.md D2): its stored
 * routes, the level's own list sorted, and the invite it joined through. Only
 * the scope's shape moved here; no expectation did (the integrator's edit).
 */
const INVITE = '0377037703770377037703770377abcd';
const scopeAt = (level: PocketDeviceLevel): PocketDeviceScope => ({
  project: P1,
  level,
  agent: 'claude',
  routes: scopeRoutesFor(level),
  invite: INVITE
});

/**
 * A held device, composed exactly as build/p377/SPEC.md D11 says the host
 * composes one: `sees` the listed sessions inside the scope, read fresh;
 * `serves` the door's set narrowed by the level, read fresh; the writes the
 * shipping wrapper over the writes it is handed.
 */
function heldDevice(
  writes: PocketWrites | undefined,
  level: () => PocketDeviceLevel,
  listed: () => readonly Session[] = () => LISTED
): PocketWriteDevice & { seesAsked: string[] } {
  const seesAsked: string[] = [];
  const sees = (id: string): boolean => {
    seesAsked.push(id);
    return listed().some((s) => s.id === id && sessionInScope(s, scopeAt(level())));
  };
  return {
    seesAsked,
    writes: writes === undefined ? undefined : scopedPocketWrites(writes, sees),
    sees,
    serves: (id: PocketWriteRouteId) => servedForDevice(DOOR_SERVED, scopeAt(level())).includes(id)
  };
}

// ---------------------------------------------------------------------------
// Bodies
// ---------------------------------------------------------------------------

const W = '0123456789abcdef0123456789abcdef';
const Q = '0377037703770377-1';
const wid = (n: number): string => n.toString(16).padStart(32, '0');
const j = (o: unknown): Buffer => Buffer.from(JSON.stringify(o));
const BODY: Record<PocketWriteRouteId, (session: string, write: string) => Buffer> = {
  end: (session, write) => j({ batch: false, session, write }),
  choose: (session, write) => j({ mark: 'abcdefabcdef', marker: '1', question: Q, session, write }),
  say: (session, write) => j({ session, text: 'hello', write }),
  keys: (session, write) => j({ dialog: null, keys: [{ t: 'x' }], session, turn: Q, write }),
  start: (_session, write) => j({ agent: 'claude', project: 'proj-1', write }),
  remove: (session, write) => j({ session, write }),
  paste: (session, write) => j({ dialog: null, session, text: 'x', turn: Q, write }),
  rename: (session, write) => j({ name: 'n', session, write })
};
const FOUR = ['choose', 'say', 'keys', 'paste'] as const;
const OTHER_FOUR = ['end', 'start', 'remove', 'rename'] as const;

// ---------------------------------------------------------------------------
// A recording set of writes, every verb answering done unless told otherwise
// ---------------------------------------------------------------------------

interface Recorded {
  verb: PocketWriteRouteId;
  input: Record<string, unknown>;
  still: PocketStillAllowed | null;
}
function recorder(hold?: Partial<Record<PocketWriteRouteId, (input: Record<string, unknown>, still: PocketStillAllowed | null) => Promise<unknown>>>): {
  writes: PocketWrites;
  calls: Recorded[];
} {
  const calls: Recorded[] = [];
  const act =
    (verb: PocketWriteRouteId, done: unknown) =>
    (input: unknown, still?: PocketStillAllowed): Promise<never> => {
      const record = input as Record<string, unknown>;
      calls.push({ verb, input: record, still: still ?? null });
      const held = hold?.[verb];
      return (held === undefined ? Promise.resolve(done) : held(record, still ?? null)) as Promise<never>;
    };
  const writes: PocketWrites = {
    end: act('end', { outcome: 'done' }),
    choose: act('choose', { outcome: 'done' }),
    say: act('say', { outcome: 'done' }),
    keys: act('keys', { outcome: 'done' }),
    start: act('start', { outcome: 'done', session: { id: 's-new', name: 'new' } }),
    remove: act('remove', { outcome: 'done' }),
    paste: act('paste', { outcome: 'done' }),
    rename: act('rename', { outcome: 'done', name: 'n' })
  };
  return { writes, calls };
}

function handlerFor(device: (phoneId: string) => PocketWriteDevice, over: { stillPaired?: () => boolean } = {}) {
  return createPocketWriteHandler({
    shuttingDown: () => false,
    stillPaired: over.stillPaired ?? (() => true),
    routeServed: (id) => DOOR_SERVED.includes(id),
    device,
    now: () => NOW
  });
}

// ---------------------------------------------------------------------------
// The shipping verbs over a fake core, as build/p377/answers-at.mts runs them
// ---------------------------------------------------------------------------

function shippingWrites(): PocketWrites {
  const manifest = [...LISTED, UNLISTED];
  const core = {
    listSessions: () => LISTED,
    tmuxIdOf: () => null,
    manifest: { getSession: (id: string) => manifest.find((s) => s.id === id) },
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
  return createPocketWrites({
    core: () => core,
    machineKnown: () => true,
    reply: {
      choose: (i: PocketChooseInput, s: PocketStillAllowed) => reply.choose(i, s),
      say: (i: PocketSayInput, s: PocketStillAllowed) => reply.say(i, s)
    },
    keys: { keys: (i: PocketKeysInput, s: PocketStillAllowed) => keys.keys(i, s) },
    start: { start: async () => ({ outcome: 'failed', sentence: 'never' }) },
    paste: { paste: (i: PocketPasteInput, s: PocketStillAllowed) => paste.paste(i, s) }
  } as never);
}

/** The parent's answers (§2.2): the JSON after the recorder's log lines. */
function parentAnswers(): Record<string, { status: number; body: string | null }> {
  const text = readFileSync(join(__dirname, '..', '..', '..', '..', 'build', 'p377', 'fixtures', 'parent-answers.json'), 'utf8');
  const at = text.indexOf('\n{\n');
  return JSON.parse(at === -1 ? text : text.slice(at + 1)) as Record<string, { status: number; body: string | null }>;
}

// ---------------------------------------------------------------------------
// C1
// ---------------------------------------------------------------------------

describe('a device at Read (C1)', () => {
  it('C1: each of the eight writes is 404 and no verb is asked', async () => {
    const rec = recorder();
    const device = heldDevice(rec.writes, () => 'read');
    const handle = handlerFor(() => device);
    expect([...POCKET_WRITE_ROUTE_IDS].sort()).toEqual([...FOUR, ...OTHER_FOUR].sort());
    let n = 0;
    for (const verb of POCKET_WRITE_ROUTE_IDS) {
      for (const session of ['s-claude-p1', ...OUTSIDE]) {
        n += 1;
        expect(await handle(route(verb), BODY[verb](session, wid(n)), 'device-b', OPEN), `${verb} on ${session}`).toEqual({
          status: 404,
          body: null
        });
      }
    }
    expect(rec.calls).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// C2
// ---------------------------------------------------------------------------

describe('a device at Read and write, inside its scope (C2)', () => {
  it('C2: the four writes reach the scoped set once each with the real id; the other four are 404', async () => {
    const rec = recorder();
    let listed: readonly Session[] = LISTED;
    const device = heldDevice(rec.writes, () => 'read-write', () => listed);
    const handle = handlerFor(() => device);
    let n = 0;
    for (const verb of FOUR) {
      n += 1;
      const answer = await handle(route(verb), BODY[verb]('s-claude-p1', wid(n)), 'device-b', OPEN);
      expect(answer.status, verb).toBe(200);
      expect(JSON.parse(answer.body as string), verb).toMatchObject({ verb, outcome: 'done' });
    }
    expect(rec.calls.map((c) => [c.verb, c.input['sessionId']])).toEqual(FOUR.map((verb) => [verb, 's-claude-p1']));
    // Through the scoped set: the `still` each verb was handed is the wrapped
    // one, which turns false once the session is no longer the device's.
    for (const c of rec.calls) expect(c.still?.(), c.verb).toBe(true);
    listed = LISTED.filter((s) => s.id !== 's-claude-p1');
    for (const c of rec.calls) expect(c.still?.(), c.verb).toBe(false);
    rec.calls.length = 0;
    listed = LISTED;
    for (const verb of OTHER_FOUR) {
      n += 1;
      expect(await handle(route(verb), BODY[verb]('s-claude-p1', wid(n)), 'device-b', OPEN), verb).toEqual({ status: 404, body: null });
    }
    expect(rec.calls).toEqual([]);
  });

  it('C2: a phone over the same writes is handed every session, as before (its device serves and sees everything)', async () => {
    const rec = recorder();
    const handle = handlerFor(() => phoneWriteDevice(rec.writes));
    let n = 0;
    for (const verb of POCKET_WRITE_ROUTE_IDS) {
      n += 1;
      const answer = await handle(route(verb), BODY[verb]('s-shell-p1', wid(n)), 'phone-a', OPEN);
      expect(answer.status, verb).toBe(200);
    }
    expect(rec.calls.map((c) => c.verb)).toEqual([...POCKET_WRITE_ROUTE_IDS]);
    expect(rec.calls.filter((c) => c.verb !== 'start').every((c) => c.input['sessionId'] === 's-shell-p1')).toBe(true);
  });

  it('C2: an id no longer stored has no writes, so every write is 404 before anything', async () => {
    const handle = handlerFor(() => NO_WRITE_DEVICE);
    for (const verb of POCKET_WRITE_ROUTE_IDS) {
      expect(await handle(route(verb), Buffer.from('not json'), 'gone', OPEN), verb).toEqual({ status: 404, body: null });
    }
    expect(NO_WRITE_DEVICE.sees('s-claude-p1')).toBe(false);
    expect(POCKET_WRITE_ROUTE_IDS.some((id) => NO_WRITE_DEVICE.serves(id))).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// C3
// ---------------------------------------------------------------------------

describe('outside the scope, the parent answers an id nobody has (C3)', () => {
  const parent = parentAnswers();
  /** The fixture's write answers, by body, with the write id the fixture used. */
  const cases: { label: string; verb: PocketWriteRouteId; body: (session: string, write: string) => Buffer; key: string; fixtureWrite: string }[] = [
    { label: 'choose', verb: 'choose', body: BODY.choose, key: 'POST /v1/choose unknown', fixtureWrite: W },
    { label: 'say hello', verb: 'say', body: BODY.say, key: 'POST /v1/say unknown', fixtureWrite: W },
    {
      label: "say ''",
      verb: 'say',
      body: (session, write) => j({ session, text: '', write }),
      key: 'POST /v1/say unknown empty text',
      fixtureWrite: 'f'.repeat(32)
    },
    { label: 'keys x', verb: 'keys', body: BODY.keys, key: 'POST /v1/keys unknown', fixtureWrite: W },
    {
      label: "keys ''",
      verb: 'keys',
      body: (session, write) => j({ dialog: null, keys: [{ t: '' }], session, turn: Q, write }),
      key: 'POST /v1/keys unknown bad name',
      fixtureWrite: 'e'.repeat(32)
    },
    { label: 'paste', verb: 'paste', body: BODY.paste, key: 'POST /v1/paste unknown', fixtureWrite: W }
  ];

  it('C3: the fixture is the parent recorder’s, and every write it holds is the unknown-id answer', () => {
    for (const c of cases) {
      const recorded = parent[c.key];
      expect(recorded, c.key).toBeDefined();
      expect(recorded?.status, c.key).toBe(200);
      expect(recorded?.body, c.key).not.toContain(LIFECYCLE_SESSION_CHANGED);
    }
  });

  it('C3: choose, say, keys and paste on each session outside the scope answer the parent’s unknown-id bytes, never that a session changed', async () => {
    const writes = shippingWrites();
    const device = heldDevice(writes, () => 'read-write');
    const handle = handlerFor(() => device);
    let n = 0;
    for (const session of OUTSIDE) {
      for (const c of cases) {
        n += 1;
        const write = wid(0x3770 + n);
        const answer = await handle(route(c.verb), c.body(session, write), 'device-b', OPEN);
        const want = parent[c.key] as { status: number; body: string };
        expect(answer.status, `${c.label} on ${session}`).toBe(want.status);
        expect(answer.body, `${c.label} on ${session}`).toBe(want.body.split(c.fixtureWrite).join(write));
        expect(answer.body ?? '', `${c.label} on ${session}`).not.toContain(LIFECYCLE_SESSION_CHANGED);
      }
    }
  });

  it('C3: the same writes from a phone are NOT all the unknown-id answer, which is what the wrapper hides', async () => {
    const writes = shippingWrites();
    const handle = handlerFor(() => phoneWriteDevice(writes));
    const gone = (parent['POST /v1/keys unknown'] as { body: string }).body;
    const told: string[] = [];
    let n = 0;
    for (const session of OUTSIDE) {
      n += 1;
      const write = wid(0x9000 + n);
      const answer = await handle(route('keys'), BODY.keys(session, write), 'phone-a', OPEN);
      if (answer.body !== gone.split(W).join(write)) told.push(session);
    }
    // The manifest-only session says it changed, and the listed ones answer
    // their own refusals: a phone may know them; a held device may not.
    expect(told).toContain(UNLISTED.id);
    expect(told.length).toBeGreaterThan(1);
  });
});

// ---------------------------------------------------------------------------
// C4
// ---------------------------------------------------------------------------

describe('the session claim only for a session the device sees (C4)', () => {
  it('C4: a phone’s write in flight outside the scope is never told to the held device as busy; the claims that stand, stand', async () => {
    let release: () => void = () => undefined;
    const phoneKeys = recorder({
      keys: () =>
        new Promise((resolve) => {
          release = () => resolve({ outcome: 'done' } satisfies PocketReplyOutcome);
        })
    });
    const scoped = heldDevice(shippingWrites(), () => 'read-write');
    const handle = handlerFor((phoneId) => (phoneId === 'device-b' ? scoped : phoneWriteDevice(phoneKeys.writes)));

    // The phone holds a write on s-claude-p2, outside the device's scope.
    const held = handle(route('keys'), BODY.keys('s-claude-p2', wid(1)), 'phone-a', OPEN);
    await Promise.resolve();
    expect(phoneKeys.calls.map((c) => c.input['sessionId'])).toEqual(['s-claude-p2']);

    const parent = parentAnswers();
    const gone = (parent['POST /v1/keys unknown'] as { body: string }).body;
    const answer = await handle(route('keys'), BODY.keys('s-claude-p2', wid(2)), 'device-b', OPEN);
    expect(answer.body).toBe(gone.split(W).join(wid(2)));
    expect(JSON.parse(answer.body as string).outcome).not.toBe('busy');

    // A second phone on that session is still refused by the session's claim.
    const second = await handle(route('keys'), BODY.keys('s-claude-p2', wid(3)), 'phone-c', OPEN);
    expect(JSON.parse(second.body as string)).toMatchObject({ outcome: 'busy' });
    release();
    await held;

    // A held write on the device's own session, while the phone holds it, is busy.
    const own = handle(route('keys'), BODY.keys('s-claude-p1', wid(4)), 'phone-a', OPEN);
    await Promise.resolve();
    const mine = await handle(route('keys'), BODY.keys('s-claude-p1', wid(5)), 'device-b', OPEN);
    expect(JSON.parse(mine.body as string)).toMatchObject({ outcome: 'busy' });
    release();
    await own;
  });
});

// ---------------------------------------------------------------------------
// C5
// ---------------------------------------------------------------------------

describe('the level asked at the last check and in still (C5)', () => {
  it('C5: a level lowered after the claim and before the act is 404, nothing asked of the verb', async () => {
    const rec = recorder();
    let level: PocketDeviceLevel = 'read-write';
    const device = heldDevice(rec.writes, () => level);
    // stillPaired is asked in the last check, right before the route and the level.
    const handle = handlerFor(() => device, {
      stillPaired: () => {
        level = 'read';
        return true;
      }
    });
    for (const [n, verb] of FOUR.entries()) {
      level = 'read-write';
      expect(await handle(route(verb), BODY[verb]('s-claude-p1', wid(n + 1)), 'device-b', OPEN), verb).toEqual({
        status: 404,
        body: null
      });
    }
    expect(rec.calls).toEqual([]);
  });

  it('C5: a level lowered while the verb reads is seen by still: refused stopped, nothing typed', async () => {
    let level: PocketDeviceLevel = 'read-write';
    const typed: string[] = [];
    const reads =
      (verb: PocketWriteRouteId) =>
      async (input: Record<string, unknown>, still: PocketStillAllowed | null): Promise<unknown> => {
        level = 'read';
        await Promise.resolve();
        if (still === null || !still()) return { outcome: 'refused', reason: 'stopped', sentence: 'stopped' };
        typed.push(`${verb}:${String(input['sessionId'])}`);
        return { outcome: 'done' };
      };
    const rec = recorder({ choose: reads('choose'), say: reads('say'), keys: reads('keys'), paste: reads('paste') });
    const device = heldDevice(rec.writes, () => level);
    const handle = handlerFor(() => device);
    for (const [n, verb] of FOUR.entries()) {
      level = 'read-write';
      const answer = await handle(route(verb), BODY[verb]('s-claude-p1', wid(n + 1)), 'device-b', OPEN);
      expect(JSON.parse(answer.body as string), verb).toMatchObject({ verb, outcome: 'refused', reason: 'stopped' });
    }
    expect(typed).toEqual([]);
    expect(rec.calls.map((c) => c.verb)).toEqual([...FOUR]);
  });

  it('C5: a phone’s still asks nothing new: it is true exactly while the four asks it made before are true', async () => {
    const rec = recorder();
    let served = true;
    const handle = createPocketWriteHandler({
      shuttingDown: () => false,
      stillPaired: () => true,
      routeServed: () => served,
      device: () => phoneWriteDevice(rec.writes),
      now: () => NOW
    });
    await handle(route('keys'), BODY.keys('s-shell-p1', wid(1)), 'phone-a', OPEN);
    const still = rec.calls[0]?.still as PocketStillAllowed;
    expect(still()).toBe(true);
    served = false;
    expect(still()).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// C6
// ---------------------------------------------------------------------------

describe('the wrapper (C6)', () => {
  it('C6: start reaches nothing and answers failed with the start’s own words', async () => {
    const rec = recorder();
    const scoped = scopedPocketWrites(rec.writes, () => true);
    expect(await scoped.start({ project: 'proj-1', agent: 'claude' }, () => true)).toEqual({ outcome: 'failed', sentence: START_FAILED });
    expect(rec.calls).toEqual([]);
  });

  it('C6: every member hands the id nobody has for an unseen session, the real one for a seen one, and asks sees once at entry', async () => {
    expect(POCKET_NO_SESSION).toBe('');
    for (const seen of [false, true]) {
      const rec = recorder();
      const asked: string[] = [];
      const scoped = scopedPocketWrites(rec.writes, (id) => {
        asked.push(id);
        return seen;
      });
      const still: PocketStillAllowed = () => true;
      const extra = { extra: 'never handed on' };
      await scoped.end({ sessionId: 's-x', batch: true, ...extra } as never);
      await scoped.choose({ sessionId: 's-x', question: Q, mark: 'abcdefabcdef', marker: '2', ...extra } as never, still);
      await scoped.say({ sessionId: 's-x', text: 't', ...extra } as never, still);
      await scoped.keys({ sessionId: 's-x', keys: [{ t: 'k' }], turn: Q, dialog: null, ...extra } as never, still);
      await scoped.remove({ sessionId: 's-x', ...extra } as never);
      await scoped.paste({ sessionId: 's-x', text: 'p', turn: Q, dialog: 'abcdefabcdef', ...extra } as never, still);
      await scoped.rename({ sessionId: 's-x', name: 'n', ...extra } as never);
      // Once per call, at entry, before any still is asked.
      expect(asked).toEqual(Array(7).fill('s-x'));
      const id = seen ? 's-x' : '';
      expect(rec.calls.map((c) => [c.verb, c.input])).toEqual([
        ['end', { sessionId: id, batch: true }],
        ['choose', { sessionId: id, question: Q, mark: 'abcdefabcdef', marker: '2' }],
        ['say', { sessionId: id, text: 't' }],
        ['keys', { sessionId: id, keys: [{ t: 'k' }], turn: Q, dialog: null }],
        ['remove', { sessionId: id }],
        ['paste', { sessionId: id, text: 'p', turn: Q, dialog: 'abcdefabcdef' }],
        ['rename', { sessionId: id, name: 'n' }]
      ]);
    }
  });

  it('C6: the wrapped still is the handed still AND the device still seeing the id asked about', async () => {
    const rec = recorder();
    let sees = true;
    let outer = true;
    const scoped = scopedPocketWrites(rec.writes, () => sees);
    const still: PocketStillAllowed = () => outer;
    await scoped.choose({ sessionId: 's-x', question: Q, mark: 'abcdefabcdef', marker: '1' }, still);
    await scoped.say({ sessionId: 's-x', text: 't' }, still);
    await scoped.keys({ sessionId: 's-x', keys: [{ t: 'k' }], turn: Q, dialog: null }, still);
    await scoped.paste({ sessionId: 's-x', text: 'p', turn: Q, dialog: null }, still);
    expect(rec.calls).toHaveLength(4);
    for (const c of rec.calls) {
      sees = true;
      outer = true;
      expect(c.still?.(), c.verb).toBe(true);
      sees = false;
      expect(c.still?.(), c.verb).toBe(false);
      sees = true;
      outer = false;
      expect(c.still?.(), c.verb).toBe(false);
    }
  });
});
