// build/p377/answers-at.mts — Phase 377's recorder of a PHONE's answers (build/p377/SPEC.md §2.2, §8, §11 step 5).
//
// The SHIPPING main-side door of one tree (server.ts's handler, routes.ts's composers, writes.ts's write path, and
// the shipping verbs' own refusals) answering ONE phone over fixed facts and a fixed clock, every answer written to
// stdout byte for byte. It is the spec step's recorder made to hand the SUPERSET of the deps the two trees ask for,
// so it runs at both and their outputs can be compared with `cmp`:
//
//   - `createPocketHandler` is handed `deviceServes` (Phase 377 D8; the parent never reads it), and its `answer`
//     takes the verified id as a FOURTH argument (D9; the parent hands three, so it is undefined there);
//   - `createPocketWriteHandler` is handed BOTH `writes` (the parent's dep) and `device` (Phase 377 D11, which HEAD
//     reads in its place): the shipping `phoneWriteDevice` when writes.ts exports it, else the same shape by hand;
//   - the reads go through the shipping `createDeviceRoutes` when device-routes.ts exists (HEAD), with this phone's
//     stored row read as a phone (no scope), and through `createPocketRoutes(facts)` otherwise (the parent).
//
// Its output at the parent is sha256 5ac53723c598581f223747ef617530d22fb70cae393d17b347a6dc55b569d445 (8,218
// bytes), the spec step's recording, byte for byte; the same at HEAD is the claim that no phone answer moved.
//
// Usage, under the history block (build/p377/SPEC.md §11 step 5):
//   node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json build/p377/answers-at.mts <tree>
// Nothing here binds, spawns or reads outside the tree. The fake core holds no tmux: a verb that would reach tmux
// for a known session is never asked here.
import { existsSync } from 'node:fs';

const root = process.argv[2];
if (typeof root !== 'string' || root === '') {
  process.stderr.write('usage: answers-at.mts <tree>\n');
  process.exit(2);
}
const { createPocketHandler } = await import(`${root}/src/main/pocket/server.ts`);
const { createPocketRoutes } = await import(`${root}/src/main/pocket/routes.ts`);
const writesModule = await import(`${root}/src/main/pocket/writes.ts`);
const { createPocketWriteHandler } = writesModule;
const { createPocketWrites } = await import(`${root}/src/main/sessions/pocket-writes.ts`);
const { createReplyVerbs } = await import(`${root}/src/main/reply/writer.ts`);
const { createScreenKeys, createScreenLastActs } = await import(`${root}/src/main/screen/keys.ts`);
const { createScreenPaste } = await import(`${root}/src/main/screen/paste.ts`);
const { createQuestionIds } = await import(`${root}/src/main/reply/question-id.ts`);
/** HEAD's device routes (Phase 377), or null at a tree that has none. */
const deviceRoutesPath = `${root}/src/main/pocket/device-routes.ts`;
const deviceRoutesModule = existsSync(deviceRoutesPath) ? await import(deviceRoutesPath) : null;

const NOW = 1_800_000_000_000;
const S = (id: string, agent: string, projectPath: string, extra: Record<string, unknown> = {}) => ({
  id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath, cwd: projectPath, agent,
  status: 'idle', createdAt: NOW - 3_600_000, ...extra
});
const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const sessions = [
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
const PHONE = 'phone-a';
const all = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];
// The reads: HEAD's shipping device routes over this one phone (a stored row with no scope), or the parent's one set.
const routes =
  deviceRoutesModule !== null
    ? deviceRoutesModule.createDeviceRoutes({
        facts,
        device: (phoneId: string) => (phoneId === PHONE ? { scope: undefined } : null),
        served: (phoneId: string) => (phoneId === PHONE ? all : [])
      })
    : createPocketRoutes(facts);
// The fake core: knows the listed sessions, holds no manifest record for an
// unknown id, and has no tmux (tmuxIdOf null), so every verb below answers an
// unknown id from its own words before any read.
const core = {
  listSessions: () => sessions,
  tmuxIdOf: () => null,
  manifest: { getSession: (id: string) => sessions.find((s) => s.id === id) },
  control: { connected: false, sendCommand: async () => [] },
  activity: { noteUserInput: () => undefined, nativeReadingOf: () => null },
  killSession: async () => undefined,
  removeSession: () => undefined,
  broadcastSessions: () => undefined,
  renameSession: async () => { throw new Error('never'); }
};
const turns = createQuestionIds('0377037703770377');
const reply = createReplyVerbs({ core: () => core, turns });
const watch = { readFresh: async () => { throw new Error('never'); }, nudge: () => undefined };
const lastActs = createScreenLastActs();
const keys = createScreenKeys({ core: () => core, turns, watch, noteUserInput: () => undefined, lastActs });
const paste = createScreenPaste({ core: () => core, turns, watch, noteUserInput: () => undefined, lastActs });
const writes = createPocketWrites({
  core: () => core,
  machineKnown: () => true,
  reply: { choose: (i: unknown, s: unknown) => reply.choose(i, s), say: (i: unknown, s: unknown) => reply.say(i, s) },
  keys: { keys: (i: unknown, s: unknown) => keys.keys(i, s) },
  start: { start: async () => ({ outcome: 'failed', sentence: 'never' }) },
  paste: { paste: (i: unknown, s: unknown) => paste.paste(i, s) }
});
// A phone's write device: the shipping one where the tree has it (HEAD), the same shape by hand otherwise (the
// parent never asks for it).
const phoneDevice =
  typeof writesModule.phoneWriteDevice === 'function'
    ? writesModule.phoneWriteDevice(writes)
    : { writes, sees: () => true, serves: () => true };
const write = createPocketWriteHandler({
  shuttingDown: () => false,
  stillPaired: () => true,
  routeServed: () => true,
  writes,
  device: (phoneId: string) => (phoneId === PHONE ? phoneDevice : (writesModule.NO_WRITE_DEVICE ?? { writes: undefined, sees: () => false, serves: () => false })),
  now: () => NOW
});
const handle = createPocketHandler({
  shuttingDown: () => false,
  routeServed: (id: string) => all.includes(id),
  deviceServes: (phoneId: string, id: string) => phoneId === PHONE && all.includes(id),
  pairingWindowOpen: () => false,
  present: () => { throw new Error('never'); },
  verify: () => ({ ok: true, phoneId: PHONE }),
  stillPaired: () => true,
  write,
  answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId?: string) => {
    switch (route.id) {
      case 'blocked': return routes.blocked(phoneId);
      case 'session': { const id = query.get('id'); return id === null ? null : await routes.session(id, phoneId); }
      case 'turns': { const id = query.get('id'); return id === null ? null : await routes.turns(id, { limit: query.get('limit'), from: query.get('from'), to: query.get('to') }, phoneId); }
      case 'sessions': return routes.sessions(query, phoneId);
      case 'screen': return routes.screen(query, closing, phoneId);
      case 'scrollback': return routes.scrollback(query, closing, phoneId);
      default: return null;
    }
  }
});
const door = { stopping: () => false };
const ask = async (method: string, path: string, target: string, body = '') => {
  const route = path.slice(path.lastIndexOf('/') + 1);
  const res = await handle({ route, method, target, headers: {}, body: Buffer.from(body), channel: PHONE }, door);
  return { status: res.status, body: res.body };
};
const UNKNOWN = 'no-such-session-0';
const W = '0123456789abcdef0123456789abcdef';
const Q = '0377037703770377-1';
const out: Record<string, unknown> = {};
out['GET /v1/blocked'] = await ask('GET', '/v1/blocked', '/v1/blocked');
out['GET /v1/sessions'] = await ask('GET', '/v1/sessions', '/v1/sessions?show=all&group=project&sort=recent');
out['GET /v1/sessions agent=codex'] = await ask('GET', '/v1/sessions', '/v1/sessions?show=all&group=project&sort=recent&agent=codex');
out['GET /v1/sessions machine=m1'] = await ask('GET', '/v1/sessions', '/v1/sessions?show=all&group=project&sort=recent&machine=m1');
out['GET /v1/session unknown'] = await ask('GET', '/v1/session', `/v1/session?id=${UNKNOWN}`);
out['GET /v1/turns unknown'] = await ask('GET', '/v1/turns', `/v1/turns?id=${UNKNOWN}`);
out['GET /v1/screen unknown'] = await ask('GET', '/v1/screen', `/v1/screen?id=${UNKNOWN}`);
out['GET /v1/scrollback unknown'] = await ask('GET', '/v1/scrollback', `/v1/scrollback?id=${UNKNOWN}&from=0&count=10&depth=0&wrap=0&keep=0`);
const j = (o: unknown) => JSON.stringify(o);
out['POST /v1/end unknown'] = await ask('POST', '/v1/end', '/v1/end', j({ batch: false, session: UNKNOWN, write: W }));
out['POST /v1/choose unknown'] = await ask('POST', '/v1/choose', '/v1/choose', j({ mark: 'abcdefabcdef', marker: '1', question: Q, session: UNKNOWN, write: W }));
out['POST /v1/say unknown'] = await ask('POST', '/v1/say', '/v1/say', j({ session: UNKNOWN, text: 'hello', write: W }));
out['POST /v1/say unknown empty text'] = await ask('POST', '/v1/say', '/v1/say', j({ session: UNKNOWN, text: '', write: 'f'.repeat(32) }));
out['POST /v1/keys unknown'] = await ask('POST', '/v1/keys', '/v1/keys', j({ dialog: null, keys: [{ t: 'x' }], session: UNKNOWN, turn: Q, write: W }));
out['POST /v1/paste unknown'] = await ask('POST', '/v1/paste', '/v1/paste', j({ dialog: null, session: UNKNOWN, text: 'x', turn: Q, write: W }));
out['POST /v1/remove unknown'] = await ask('POST', '/v1/remove', '/v1/remove', j({ session: UNKNOWN, write: W }));
out['POST /v1/keys unknown bad name'] = await ask('POST', '/v1/keys', '/v1/keys', j({ dialog: null, keys: [{ t: '' }], session: UNKNOWN, turn: Q, write: 'e'.repeat(32) }));
out['POST /v1/rename unknown'] = await ask('POST', '/v1/rename', '/v1/rename', j({ name: 'n', session: UNKNOWN, write: W }));
console.log(JSON.stringify(out, null, 1));
