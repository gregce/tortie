/**
 * THE WAY BACK, driven both ways in one process (Phase 379, build/p379/SPEC.md
 * §9.1 rows W1 to W14, and D29's grant).
 *
 * THE WORLD. The SECOND MAC is `../wayback-door.ts` over fixed facts: in its
 * clone folder `/Users/someone/clone` a Claude Code session, a shell and a
 * Codex session; a Claude Code session in another project; and a Claude Code
 * session in the clone folder on another machine. Its writes are a recording
 * fake that answers an id nobody has (`''`, Phase 377 D10) as the verbs do.
 * HIS MAC is `../wayback-client.ts` over a fake of the host's two members:
 * `signWayback`, which signs with a door identity made here under the REVERSE
 * binding exactly as `../../pocket/ipc.ts` does, and `deviceKeys`, which names
 * one Orchestrator device. The hold between them is this file's `pump`: his
 * asks taken as `../peer-door.ts` takes them, sent through JSON as the wire
 * would, handed to `serveAsks`, and every answer POST delivered back through
 * JSON. Every read, verifier and write path is the SHIPPING one
 * (`createPocketHandler`, `PocketRequestVerifier`, `createDeviceRoutes`,
 * `createPocketWriteHandler`, `scopedPocketWrites`), built by the module under
 * test.
 *
 * `../../pocket/door/wire`'s `doorRequestOf` is wrapped in a spy (W2: an ask
 * outside the seven never reaches it) and `../../log` is a recorder (W5, W6
 * read the shipping handler's refusal words). Every key here is made by this
 * file; nothing is read from any profile, keychain or shell. Nothing starts a
 * process, opens a socket or reaches past this process.
 */

import { createHash, createPrivateKey, randomBytes, type KeyObject } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { Session } from '@shared/types';

const { logCalls } = vi.hoisted(() => ({ logCalls: [] as { level: string; args: unknown[] }[] }));

vi.mock('electron', () => ({
  app: { getPath: () => '/nonexistent-p379-wayback', isReady: () => true, isPackaged: false },
  safeStorage: { isEncryptionAvailable: () => false, encryptString: () => Buffer.alloc(0), decryptString: () => '' },
  BrowserWindow: { getAllWindows: () => [] }
}));

vi.mock('../../typed-events', () => ({ broadcastEvent: () => undefined, sendEvent: () => undefined }));

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const record =
    (level: string) =>
    (...args: unknown[]): void => {
      logCalls.push({ level, args });
    };
  return { ...real, getLog: () => ({ error: record('error'), warn: record('warn'), info: record('info'), debug: record('debug') }) };
});

vi.mock('../../pocket/door/wire', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../pocket/door/wire')>();
  return { ...real, doorRequestOf: vi.fn(real.doorRequestOf) };
});

const wire = await import('../../pocket/door/wire');
const pairing = await import('../../pocket/pairing');
const { pairingBindingOf, signRequest } = await import('../../pocket/door-crypto');
const scopeMod = await import('../../pocket/device-scope');
const { createDeviceRoutes } = await import('../../pocket/device-routes');
const { PEER_HOLD_ASKS_MAX_BYTES } = await import('../../pocket/door/limits');
const { statusVisual } = await import('@shared/status-words');
const client = await import('../client');
const sessions = await import('../sessions');
const door = await import('../wayback-door');
const wayback = await import('../wayback-client');

type PeerAsk = import('../../pocket/peer-server').PeerAsk;
type WaybackJoin = import('../wayback-door').WaybackJoin;
type PocketFacts = import('../../pocket/routes').PocketFacts;
type PocketWrites = import('../../pocket/routes').PocketWrites;

const doorRequestSpy = wire.doorRequestOf as unknown as ReturnType<typeof vi.fn>;

// THE SEAMS, held by the compiler (build/p379/SPEC.md §7.5, §7.6): his client is a ShareClientLike Phase 378's pane
// draws through unchanged, and the way back is the WaybackSessionsSource `../sessions.ts` takes as it is.
const seamClient: import('../client').ShareClientLike = new wayback.WaybackShareClient('0'.repeat(32));
const seamSource: import('../sessions').WaybackSessionsSource = {
  sessions: wayback.waybackSessions,
  targetOf: wayback.waybackTargetOf,
  onChanged: wayback.onWaybackSessionsChanged
};
void seamClient;
void seamSource;

// ---------------------------------------------------------------------------
// The second Mac's world
// ---------------------------------------------------------------------------

const NOW = 1_800_000_000_000;
const CLONE = '/Users/someone/clone';
const OTHER = '/Users/someone/q';
const HIS_FOLDER = '/Users/someone/p1';

let t = NOW;
const clock = (): number => t;

const S = (id: string, agent: string, project: string, extra: Partial<Session> = {}): Session =>
  ({
    id,
    name: `name-${id}`,
    tmuxName: `t-${id}`,
    projectPath: project,
    cwd: project,
    agent,
    status: 'idle',
    createdAt: NOW - 3_600_000,
    ...extra
  }) as Session;

const FAR = { id: 'm-far', label: 'far', color: 'blue', answering: true, canRestore: false, restoreReason: null } as Session['machine'];

const baseSessions = (): Session[] => [
  S('s-claude', 'claude', CLONE),
  S('s-shell', 'shell', CLONE),
  S('s-codex', 'codex', CLONE),
  S('s-claude-q', 'claude', OTHER),
  S('s-claude-far', 'claude', CLONE, { machine: FAR })
];
let sessionsNow: Session[] = baseSessions();

const STYLE = { fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false };
const SMALL_SCREEN = {
  cols: 20,
  rows: 2,
  cursor: { x: 2, y: 1, visible: true },
  alternate: false,
  ground: '#131417',
  ink: '#d8dbe2',
  caret: '#e8eaed',
  styles: [STYLE],
  lines: [[{ text: 'hello 漢字', style: 0, cells: 10 }], [{ text: '> ', style: 0, cells: 2 }]],
  turn: '0379037903790379-0',
  asking: false,
  dialog: null,
  typable: true,
  depth: 0,
  space: '000000000379'
};
/** W8: a screen of 512 columns and 100 rows, about 54 KB as an answer. */
const BIG_SCREEN = {
  ...SMALL_SCREEN,
  cols: 512,
  rows: 100,
  cursor: { x: 0, y: 0, visible: true },
  lines: Array.from({ length: 100 }, () => [{ text: 'x'.repeat(512), style: 0, cells: 512 }])
};
let screenFixture: typeof SMALL_SCREEN = SMALL_SCREEN;
let screenGate: Promise<void> | null = null;

const facts = {
  sessions: () => sessionsNow,
  projects: () => [
    { id: 'proj-clone', path: CLONE, name: 'clone' },
    { id: 'proj-q', path: OTHER, name: 'q' }
  ],
  blockedSince: () => new Map<string, number>(),
  wakes: () => [],
  activity: () => undefined,
  statusWord: (s: Session) => {
    const word = statusVisual(s.status, s);
    return { dot: word.dot, label: word.label };
  },
  agentLabel: (a: string) => `Agent ${a}`,
  machineLabel: () => null,
  emptyLine: 'Nothing needs you.',
  catchUp: async () => null,
  lastTurn: async () => ({ answerText: null, turnCount: 0 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  screen: async (s: Session) => {
    if (screenGate !== null) await screenGate;
    return { sessionId: s.id, revision: '000000000379', at: NOW, unchanged: false, screen: screenFixture, why: null, sentence: null };
  },
  scrollback: async (s: Session, ask: { from: number; depth: number; wrap: number }) => ({
    sessionId: s.id,
    at: NOW,
    from: ask.from,
    depth: ask.depth,
    wrap: ask.wrap,
    space: '000000000379',
    styles: [STYLE],
    rows: [[{ text: 'old line', style: 0, cells: 8 }]],
    why: null,
    sentence: null
  }),
  now: () => clock()
} as unknown as PocketFacts;

/** Every act the writes reached, by verb and the id the verb was HANDED. */
const acted: { verb: string; sessionId: string }[] = [];
/** Start and end of every act, for W7's order. */
const writeLog: string[] = [];
let writeGate: Promise<void> | null = null;

async function act(verb: string, sessionId: string): Promise<{ outcome: 'done' } | { outcome: 'refused'; reason: 'gone'; sentence: string }> {
  acted.push({ verb, sessionId });
  writeLog.push(`start ${verb} ${sessionId}`);
  // The verbs' own unknown-id path: the id nobody has is never a session.
  if (sessionId === '') return { outcome: 'refused', reason: 'gone', sentence: 'Session not found.' };
  if (writeGate !== null) await writeGate;
  writeLog.push(`end ${verb} ${sessionId}`);
  return { outcome: 'done' };
}

const writes = {
  end: async () => ({ outcome: 'failed', sentence: 'never' }),
  choose: async (input: { sessionId: string }) => act('choose', input.sessionId),
  say: async (input: { sessionId: string }) => act('say', input.sessionId),
  keys: async (input: { sessionId: string }) => act('keys', input.sessionId),
  start: async () => ({ outcome: 'failed', sentence: 'never' }),
  remove: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  paste: async (input: { sessionId: string }) => act('paste', input.sessionId),
  rename: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' })
} as unknown as PocketWrites;

// ---------------------------------------------------------------------------
// His Mac, the join between them, and the hold
// ---------------------------------------------------------------------------

/** His door's identity: `dk` signs, `dx` binds. */
const his = pairing.newIdentity().identity;
/** The second Mac's own keys for the join (its client made them at Join). */
const ownKeys = client.newShareKeys();
const deviceKeys = { ...ownKeys, cert: 'AAAA' };
const joinId = sessions.joinIdOf(his.signPublic, ownKeys.signingKey);
/** His Mac's id for the second Mac: the device the door verified. */
const deviceId = pairing.phoneIdOf(ownKeys.signingKey);
/** The second Mac's id for his Mac: the way back's one row. */
const rowId = pairing.phoneIdOf(his.signPublic);

let give: 'read' | 'read-write' = 'read';
let joinGone = false;
let deviceGone = false;
let setGiveAnswers = true;

const joinNow = (): WaybackJoin | null =>
  joinGone ? null : { id: joinId, from: 'mac', name: 'proj', dk: his.signPublic, dx: his.exchangePublic, device: deviceKeys, clone: CLONE, give };

const sha256Hex = (data: Buffer): string => createHash('sha256').update(data).digest('hex');
const privateOf = (der: string): KeyObject => createPrivateKey({ key: Buffer.from(der, 'base64url'), format: 'der', type: 'pkcs8' });

/** The headers his main signs an ask with, as the host does; `forward` spells the forward binding's salt instead. */
function signedHeaders(method: 'GET' | 'POST', target: string, body: Buffer, opts: { forward?: boolean; nonce?: string } = {}): Record<string, string> {
  const timestamp = String(clock());
  const nonce = opts.nonce ?? randomBytes(16).toString('hex');
  const binding = opts.forward
    ? pairingBindingOf(his.exchangePrivate, ownKeys.exchangeKey, his.exchangePublic, ownKeys.exchangeKey)
    : pairingBindingOf(his.exchangePrivate, ownKeys.exchangeKey, ownKeys.exchangeKey, his.exchangePublic);
  const signature = signRequest(his.signPrivate, { method, target, bodySha256: sha256Hex(body), timestamp, nonce, binding });
  return { 'x-tortie-phone': rowId, 'x-tortie-timestamp': timestamp, 'x-tortie-nonce': nonce, 'x-tortie-signature': signature };
}

/** A second Orchestrator device of his (OR9's shape, the way back): its answers settle only its own asks. */
const otherKeys = client.newShareKeys();
const otherDeviceId = pairing.phoneIdOf(otherKeys.signingKey);

const orchestratorScope = (invite: string) => ({
  project: HIS_FOLDER,
  level: 'read' as const,
  agent: 'claude' as const,
  routes: scopeMod.scopeRoutesFor('read', 'orchestrator'),
  invite
});

const host: import('../wayback-client').WaybackHostPort = {
  signWayback: (id, method, target, body) =>
    (id === deviceId && !deviceGone) || id === otherDeviceId ? signedHeaders(method, target, body) : null,
  deviceKeys: (id) => {
    if (id === deviceId && !deviceGone) {
      return { exchangeKey: ownKeys.exchangeKey, signingKey: ownKeys.signingKey, label: 'Second Mac', scope: orchestratorScope('a'.repeat(32)) };
    }
    if (id === otherDeviceId) {
      return { exchangeKey: otherKeys.exchangeKey, signingKey: otherKeys.signingKey, label: 'Third Mac', scope: orchestratorScope('b'.repeat(32)) };
    }
    return null;
  }
};

/** One hand-made ask of his, signed as the host signs, for the hostile rows. */
function signedAsk(route: string, method: 'GET' | 'POST', target: string, body = '', opts: { forward?: boolean; nonce?: string } = {}): PeerAsk {
  return {
    ask: randomBytes(16).toString('hex'),
    route,
    method,
    target,
    body,
    headers: signedHeaders(method, target, Buffer.from(body, 'utf8'), opts)
  };
}

/** Every POST body the second Mac sent up, as the wire carried it. */
const posted: Record<string, unknown>[] = [];
let postOk = true;
let postGate: Promise<void> | null = null;
let postsInFlight = 0;
let postsInFlightPeak = 0;
let sessionChange: (() => void) | null = null;
let joinLeft: ((joinId: string) => void) | null = null;

async function post(body: unknown): Promise<boolean> {
  const sent = JSON.parse(JSON.stringify(body)) as Record<string, unknown>;
  posted.push(sent);
  postsInFlight += 1;
  postsInFlightPeak = Math.max(postsInFlightPeak, postsInFlight);
  try {
    if (postGate !== null) await postGate;
    if (!postOk) return false;
    wayback.deliver(deviceId, sent);
    return true;
  } finally {
    postsInFlight -= 1;
  }
}

/** One hold: his asks for the device, through JSON, to the second Mac. */
function pump(budget = PEER_HOLD_ASKS_MAX_BYTES): PeerAsk[] {
  const asks = wayback.takeAsks(deviceId, budget);
  if (asks.length > 0) door.serveAsks(joinId, JSON.parse(JSON.stringify(asks)) as PeerAsk[], post);
  return asks;
}

/** The answers posted for these ask ids, by id. */
function answersFor(ids: readonly string[]): Map<string, Record<string, unknown>> {
  const out = new Map<string, Record<string, unknown>>();
  for (const batch of posted) {
    for (const a of (batch['answers'] as Record<string, unknown>[] | undefined) ?? []) {
      if (ids.includes(a['ask'] as string)) out.set(a['ask'] as string, a);
    }
  }
  return out;
}

const settle = async (rounds = 30): Promise<void> => {
  for (let i = 0; i < rounds; i += 1) await new Promise<void>((r) => setImmediate(r));
};

/** The composers a held device reads through, over his row's scope: the answer the way back must equal. */
function directRoutes() {
  const row = door.waybackRowOf(joinNow()!);
  return {
    row,
    routes: createDeviceRoutes({
      facts,
      device: (id: string) => (id === row.id ? { scope: row.scope } : null),
      served: (id: string) => (id === row.id ? scopeMod.servedForDevice(door.WAYBACK_ROUTES, row.scope) : [])
    })
  };
}

const sharedId = (ownerId: string): string => `share:${deviceId.slice(0, 16)}:${ownerId}`;

/** Push the second Mac's list (a loop start) and answer his client for one session. */
async function clientFor(ownerId = 's-claude'): Promise<import('../wayback-client').WaybackShareClient> {
  door.serveAsks(joinId, [], post);
  await settle();
  const target = wayback.waybackTargetOf(sharedId(ownerId));
  if (target === null) throw new Error('no way-back target');
  return target.client;
}

function startWorld(): void {
  door.startWaybackDoors({
    facts,
    writes,
    now: clock,
    join: (id) => (id === joinId ? joinNow() : null),
    setGive: (id, level) => {
      if (id !== joinId || !setGiveAnswers) return false;
      give = level;
      return true;
    },
    onSessionsChanged: (cb) => {
      sessionChange = cb;
      return () => {
        sessionChange = null;
      };
    },
    onJoinLeft: (cb) => {
      joinLeft = cb;
      return () => {
        joinLeft = null;
      };
    }
  });
  wayback.startWaybackClients({ host: () => host, now: clock });
}

beforeEach(() => {
  door.resetWaybackDoorsForTests();
  wayback.resetWaybackClientsForTests();
  t = NOW;
  give = 'read';
  joinGone = false;
  deviceGone = false;
  setGiveAnswers = true;
  sessionsNow = baseSessions();
  screenFixture = SMALL_SCREEN;
  screenGate = null;
  writeGate = null;
  postGate = null;
  postOk = true;
  postsInFlight = 0;
  postsInFlightPeak = 0;
  acted.length = 0;
  writeLog.length = 0;
  posted.length = 0;
  logCalls.length = 0;
  doorRequestSpy.mockClear();
  startWorld();
});

afterEach(() => {
  vi.useRealTimers();
  door.resetWaybackDoorsForTests();
  wayback.resetWaybackClientsForTests();
});

// ---------------------------------------------------------------------------
// The rows
// ---------------------------------------------------------------------------

describe('the second Mac answers his asks with the shipping door composers (D30)', () => {
  it('W1 an ask for each of the seven routes is answered by the shipping composers over his row’s scope', async () => {
    give = 'read-write';
    const c = await clientFor();
    const asked = {
      session: c.session('s-claude'),
      screen: c.screen('s-claude', null),
      scrollback: c.scrollback('s-claude', { from: 0, count: 128, depth: 100, wrap: 20, keep: 'bottom' }),
      keys: c.keys('s-claude', { keys: [{ t: 'hi' }], turn: '0379037903790379-0', dialog: null }),
      paste: c.paste('s-claude', { text: 'pasted', turn: '0379037903790379-0', dialog: null }),
      say: c.say('s-claude', 'hello'),
      choose: c.choose('s-claude', { question: '0379037903790379-1', mark: '000000000379', marker: '1' })
    };
    const asks = pump();
    expect(asks.map((a) => a.route).sort()).toEqual(['choose', 'keys', 'paste', 'say', 'screen', 'scrollback', 'session']);
    const { row, routes } = directRoutes();
    const [session, screen, scrollback, keys, paste, say, choose] = await Promise.all([
      asked.session,
      asked.screen,
      asked.scrollback,
      asked.keys,
      asked.paste,
      asked.say,
      asked.choose
    ]);
    expect(session).toEqual(await routes.session('s-claude', row.id));
    expect(screen).toEqual(await routes.screen(new URLSearchParams('id=s-claude'), () => false, row.id));
    // D31: the page asks 64 rows, never the pane's 128.
    const page = new URLSearchParams('id=s-claude&from=0&count=64&depth=100&wrap=20&keep=bottom');
    expect(scrollback).toEqual(await routes.scrollback(page, () => false, row.id));
    expect(asks.find((a) => a.route === 'scrollback')?.target).toContain('count=64');
    for (const answer of [keys, paste, say, choose]) expect(answer.outcome).toBe('done');
    expect(acted).toEqual([
      { verb: 'keys', sessionId: 's-claude' },
      { verb: 'paste', sessionId: 's-claude' },
      { verb: 'say', sessionId: 's-claude' },
      { verb: 'choose', sessionId: 's-claude' }
    ]);
  });

  it('W1b a page of history past 64 rows is refused on the second Mac, whoever asked for it', async () => {
    door.serveAsks(joinId, [], post);
    await settle();
    const wide = signedAsk('scrollback', 'GET', '/v1/scrollback?id=s-claude&from=0&count=65&depth=100&wrap=20&keep=bottom');
    const fits = signedAsk('scrollback', 'GET', '/v1/scrollback?id=s-claude&from=0&count=64&depth=100&wrap=20&keep=bottom');
    door.serveAsks(joinId, [wide, fits], post);
    await settle();
    const answers = answersFor([wide.ask, fits.ask]);
    expect(answers.get(wide.ask)).toEqual({ ask: wide.ask, status: 404 });
    expect(answers.get(fits.ask)?.['status']).toBe(200);
  });

  it('W2 a pair, start, end, remove, rename, blocked and turns ask is dropped before doorRequestOf and answered 404', async () => {
    give = 'read-write';
    door.serveAsks(joinId, [], post);
    await settle();
    doorRequestSpy.mockClear();
    const hostile = [
      signedAsk('pair', 'POST', '/pair', '{}'),
      signedAsk('start', 'POST', '/v1/start', JSON.stringify({ agent: 'claude', project: 'proj-clone', write: 'a'.repeat(32) })),
      signedAsk('end', 'POST', '/v1/end', JSON.stringify({ batch: false, session: 's-claude', write: 'b'.repeat(32) })),
      signedAsk('remove', 'POST', '/v1/remove', JSON.stringify({ session: 's-claude', write: 'c'.repeat(32) })),
      signedAsk('rename', 'POST', '/v1/rename', JSON.stringify({ name: 'x', session: 's-claude', write: 'd'.repeat(32) })),
      signedAsk('blocked', 'GET', '/v1/blocked'),
      signedAsk('turns', 'GET', '/v1/turns?id=s-claude'),
      signedAsk('sessions', 'GET', client.SHARE_SESSIONS_TARGET)
    ];
    door.serveAsks(joinId, hostile, post);
    await settle();
    expect(doorRequestSpy).not.toHaveBeenCalled();
    const answers = answersFor(hostile.map((a) => a.ask));
    expect(answers.size).toBe(hostile.length);
    for (const a of answers.values()) expect(a).toEqual({ ask: a['ask'], status: 404 });
    expect(acted).toEqual([]);
    // The control: an ask of the seven reaches the door's bounds once.
    const control = signedAsk('session', 'GET', '/v1/session?id=s-claude');
    door.serveAsks(joinId, [control], post);
    await settle();
    expect(doorRequestSpy).toHaveBeenCalledTimes(1);
    expect(answersFor([control.ask]).get(control.ask)?.['status']).toBe(200);
  });

  it('W3 at Read another project’s session, a shell, a Codex session and a far one read as an id nobody has, and every write is refused with nothing done', async () => {
    const c = await clientFor();
    const outside = ['s-shell', 's-codex', 's-claude-q', 's-claude-far', 's-nobody'];
    const reads = outside.flatMap((id) => [
      c.session(id),
      c.screen(id, null),
      c.scrollback(id, { from: 0, count: 64, depth: 100, wrap: 20, keep: 'bottom' })
    ]);
    const writesAtRead = [
      c.keys('s-claude', { keys: [{ t: 'x' }], turn: '0379037903790379-0', dialog: null }),
      c.paste('s-claude', { text: 'x', turn: '0379037903790379-0', dialog: null }),
      c.say('s-claude', 'x'),
      c.choose('s-claude', { question: '0379037903790379-1', mark: '000000000379', marker: '1' })
    ];
    const asks = pump();
    expect(asks).toHaveLength(reads.length + writesAtRead.length);
    expect(await Promise.all(reads)).toEqual(reads.map(() => null));
    await settle();
    // Byte for byte what an id nobody has is answered: 404 and no body.
    const answered = answersFor(asks.map((a) => a.ask));
    for (const a of asks) expect(answered.get(a.ask)).toEqual({ ask: a.ask, status: 404 });
    for (const answer of await Promise.all(writesAtRead)) {
      expect(answer.outcome).toBe('refused');
      expect(answer.sentence).toBe(client.SHARE_WRITE_NOT_TAKEN('Second Mac'));
    }
    expect(acted).toEqual([]);
  });

  it('W4 at Read and write the four writes land inside the scope only, and outside it each verb is handed the id nobody has', async () => {
    give = 'read-write';
    const c = await clientFor();
    const insideAsked = [
      c.keys('s-claude', { keys: [{ t: 'x' }], turn: '0379037903790379-0', dialog: null }),
      c.paste('s-claude', { text: 'x', turn: '0379037903790379-0', dialog: null }),
      c.say('s-claude', 'x'),
      c.choose('s-claude', { question: '0379037903790379-1', mark: '000000000379', marker: '1' })
    ];
    pump();
    for (const answer of await Promise.all(insideAsked)) expect(answer.outcome).toBe('done');
    const outsideIds = ['s-shell', 's-codex', 's-claude-q', 's-claude-far'];
    const outside = outsideIds.flatMap((id) => [
      c.keys(id, { keys: [{ t: 'x' }], turn: '0379037903790379-0', dialog: null }),
      c.say(id, 'x')
    ]);
    pump();
    for (const answer of await Promise.all(outside)) {
      expect(answer.outcome).toBe('refused');
      expect(answer.reason).toBe('gone');
    }
    const real = acted.filter((a) => a.sessionId !== '').map((a) => a.sessionId);
    expect(real).toEqual(['s-claude', 's-claude', 's-claude', 's-claude']);
    expect(acted.filter((a) => a.sessionId === '').length).toBe(outside.length);
    for (const id of outsideIds) expect(acted.some((a) => a.sessionId === id)).toBe(false);
  });

  it('W4b D29: Read from the join, Read and write only over the line read now, lowered with no press from the next ask', async () => {
    const proposed = door.proposeGive(joinId);
    // Phase 379.1 (build/p3791/SPEC.md D8): the line says what the grant reaches, true with prompts on or off.
    expect(proposed).toEqual({ line: 'Lets mac type into your Claude Code sessions of proj, and do anything they can.' });
    expect(door.proposeGive(`share:${joinId}`)).toEqual(proposed);
    // A line read over another Mac or another project gives nothing.
    expect(door.confirmGive({ joinId, lineRead: proposed!.line.replace('mac', 'other') })).toBe(false);
    expect(give).toBe('read');
    // Nor does the parent's line, which said the sessions start without permission prompts: it is not the line now.
    expect(door.confirmGive({ joinId, lineRead: 'Lets mac type into your Claude Code sessions of proj. They start without permission prompts.' })).toBe(false);
    expect(give).toBe('read');
    // Nor does a line that is the line now but for a character a person cannot see, its case or its order (the fix
    // round, lens A): it is compared whole, never trimmed, folded or normalized.
    const lineNow = proposed!.line;
    const [lead, tail] = lineNow.split(', ');
    for (const near of [
      `${lineNow} `,
      ` ${lineNow}`,
      `${lineNow}\n`,
      lineNow.replace(', and', ', and'),
      lineNow.replace('anything', 'any​thing'),
      lineNow.toUpperCase(),
      lineNow.slice(0, -1),
      `${String(tail)} ${String(lead)}`,
      ''
    ]) {
      expect(near).not.toBe(lineNow);
      expect(door.confirmGive({ joinId, lineRead: near })).toBe(false);
      expect(give).toBe('read');
    }
    // A record that could not be written gives nothing.
    setGiveAnswers = false;
    expect(door.confirmGive({ joinId, lineRead: proposed!.line })).toBe(false);
    expect(give).toBe('read');
    setGiveAnswers = true;
    expect(door.confirmGive({ joinId, lineRead: proposed!.line })).toBe(true);
    expect(give).toBe('read-write');
    const c = await clientFor();
    const landed = c.keys('s-claude', { keys: [{ t: 'a' }], turn: '0379037903790379-0', dialog: null });
    pump();
    expect((await landed).outcome).toBe('done');
    // Lowered with no press: the next write is refused, nothing done.
    expect(door.lowerGive(joinId)).toBe(true);
    expect(give).toBe('read');
    const refused = c.keys('s-claude', { keys: [{ t: 'b' }], turn: '0379037903790379-0', dialog: null });
    pump();
    expect((await refused).outcome).toBe('refused');
    expect(acted.map((a) => a.sessionId)).toEqual(['s-claude']);
    // No Orchestrator join, no line.
    joinGone = true;
    expect(door.proposeGive(joinId)).toBeNull();
    expect(door.confirmGive({ joinId, lineRead: proposed!.line })).toBe(false);
    expect(door.lowerGive(joinId)).toBe(false);
  });

  it('W5 a signature under the forward binding, or by the second Mac’s own key, is refused', async () => {
    door.serveAsks(joinId, [], post);
    await settle();
    const forward = signedAsk('session', 'GET', '/v1/session?id=s-claude', '', { forward: true });
    // The second Mac's own key, as its client signs its own requests to his door, turned around here.
    const timestamp = String(clock());
    const nonce = randomBytes(16).toString('hex');
    const theirs: PeerAsk = {
      ...signedAsk('session', 'GET', '/v1/session?id=s-claude'),
      headers: {
        'x-tortie-phone': deviceId,
        'x-tortie-timestamp': timestamp,
        'x-tortie-nonce': nonce,
        'x-tortie-signature': signRequest(privateOf(ownKeys.signPrivate), {
          method: 'GET',
          target: '/v1/session?id=s-claude',
          bodySha256: sha256Hex(Buffer.alloc(0)),
          timestamp,
          nonce,
          binding: client.shareBindingOf(privateOf(ownKeys.exchangePrivate), ownKeys.exchangeKey, his.exchangePublic)
        })
      }
    };
    const control = signedAsk('session', 'GET', '/v1/session?id=s-claude');
    door.serveAsks(joinId, [forward, theirs, control], post);
    await settle();
    const answers = answersFor([forward.ask, theirs.ask, control.ask]);
    expect(answers.get(forward.ask)).toEqual({ ask: forward.ask, status: 404 });
    expect(answers.get(theirs.ask)).toEqual({ ask: theirs.ask, status: 404 });
    expect(answers.get(control.ask)?.['status']).toBe(200);
    const words = logCalls.map((c) => String(c.args[0]));
    expect(words).toContain('refused a request at the door: signature');
    expect(words).toContain('refused a request at the door: unpaired');
  });

  it('W6 a replayed ask is refused', async () => {
    door.serveAsks(joinId, [], post);
    await settle();
    const once = signedAsk('session', 'GET', '/v1/session?id=s-claude');
    door.serveAsks(joinId, [once], post);
    await settle();
    const again = { ...once, ask: randomBytes(16).toString('hex') };
    door.serveAsks(joinId, [again], post);
    await settle();
    expect(answersFor([once.ask]).get(once.ask)?.['status']).toBe(200);
    expect(answersFor([again.ask]).get(again.ask)).toEqual({ ask: again.ask, status: 404 });
    expect(logCalls.map((c) => String(c.args[0]))).toContain('refused a request at the door: replay');
  });

  it('W6b a join left closes its door: a read in flight posts nothing, and a later ask is served by nobody', async () => {
    const c = await clientFor();
    let release: () => void = () => undefined;
    screenGate = new Promise<void>((r) => {
      release = r;
    });
    void c.screen('s-claude', null);
    pump();
    await settle();
    const before = posted.length;
    joinGone = true;
    joinLeft?.(joinId);
    release();
    screenGate = null;
    await settle();
    expect(posted.length).toBe(before);
    door.serveAsks(joinId, [signedAsk('session', 'GET', '/v1/session?id=s-claude')], post);
    await settle();
    expect(posted.length).toBe(before);
  });

  it('W7 writes are served one at a time in order, and a read is answered beside a write that waits', async () => {
    give = 'read-write';
    const c = await clientFor();
    let release: () => void = () => undefined;
    writeGate = new Promise<void>((r) => {
      release = r;
    });
    const first = c.keys('s-claude', { keys: [{ t: '1' }], turn: '0379037903790379-0', dialog: null });
    const second = c.keys('s-claude', { keys: [{ t: '2' }], turn: '0379037903790379-0', dialog: null });
    const read = c.screen('s-claude', null);
    pump();
    await settle();
    // The read came back while the first write still waits; the second has not started.
    expect(await read).not.toBeNull();
    expect(writeLog).toEqual(['start keys s-claude']);
    release();
    writeGate = null;
    expect((await first).outcome).toBe('done');
    expect((await second).outcome).toBe('done');
    expect(writeLog).toEqual(['start keys s-claude', 'end keys s-claude', 'start keys s-claude', 'end keys s-claude']);
  });

  it('W8 answers go up batched under the cap, one POST in flight', async () => {
    const c = await clientFor();
    screenFixture = BIG_SCREEN as unknown as typeof SMALL_SCREEN;
    let release: () => void = () => undefined;
    postGate = new Promise<void>((r) => {
      release = r;
    });
    posted.length = 0;
    const reads = Array.from({ length: 30 }, (_, i) => c.screen('s-claude', i === 0 ? null : `00000000${String(1000 + i)}`));
    pump();
    await settle();
    expect(postsInFlight).toBe(1);
    release();
    postGate = null;
    const answered = await Promise.all(reads);
    await settle();
    expect(answered.every((a) => a !== null)).toBe(true);
    expect(postsInFlightPeak).toBe(1);
    for (const batch of posted) expect(Buffer.byteLength(JSON.stringify(batch), 'utf8')).toBeLessThanOrEqual(door.WAYBACK_BATCH_BYTES);
    // About 1.6 MB of answers cannot ride one POST, and those that waited ride together.
    expect(posted.length).toBeGreaterThanOrEqual(3);
    expect(Math.max(...posted.map((b) => (b['answers'] as unknown[]).length))).toBeGreaterThan(1);
  });

  it('W9 the list is pushed once per hold loop start and on a drawn change, never on an age', async () => {
    door.serveAsks(joinId, [], post);
    await settle();
    const lists = (): Record<string, unknown>[] => posted.filter((b) => b['list'] !== undefined).map((b) => b['list'] as Record<string, unknown>);
    expect(lists().length).toBe(1);
    expect((lists()[0]!['rows'] as { sessionId: string }[]).map((r) => r.sessionId)).toEqual(['s-claude']);
    expect(lists()[0]!['level']).toBe('read');
    // An ask within a hold of the last moves no list.
    t += 1_000;
    door.serveAsks(joinId, [signedAsk('session', 'GET', '/v1/session?id=s-claude')], post);
    await settle();
    expect(lists().length).toBe(1);
    // An age moving (two hours later) is no change.
    t += 2 * 60 * 60_000;
    sessionChange?.();
    await settle();
    expect(lists().length).toBe(1);
    // A change it draws goes up at once.
    t += 1_100;
    sessionsNow = sessionsNow.map((s) => (s.id === 's-claude' ? { ...s, name: 'renamed' } : s));
    sessionChange?.();
    await settle();
    expect(lists().length).toBe(2);
    expect((lists()[1]!['rows'] as { name: string }[])[0]!.name).toBe('renamed');
    // An ask after a silence longer than a hold is a loop starting again: the list goes up with its answer.
    door.serveAsks(joinId, [signedAsk('session', 'GET', '/v1/session?id=s-claude')], post);
    await settle();
    expect(lists().length).toBe(3);
    // The loop's call marked fresh (its first answer, or its first after holds that failed) does too.
    door.serveAsks(joinId, [], post, true);
    await settle();
    expect(lists().length).toBe(4);
    // THE FIX ROUND (lens C): a hold answer within a hold of the last that carries no ask is NOT a loop starting:
    // an idle join posts nothing at its 12 s holds (D14).
    const postsBefore = posted.length;
    for (let i = 0; i < 3; i += 1) {
      t += 12_000;
      door.serveAsks(joinId, [], post);
      await settle();
    }
    expect(lists().length).toBe(4);
    expect(posted.length).toBe(postsBefore);
    // A raise moves the list's level, which it draws.
    door.confirmGive({ joinId, lineRead: door.proposeGive(joinId)!.line });
    await settle();
    expect(lists().length).toBe(5);
    expect(lists().at(-1)!['level']).toBe('read-write');
  });
});

describe('his side (D31)', () => {
  it('W10 a write not handed to a hold within a second answers that nothing was sent, and is never handed', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
    wayback.takeAsks(deviceId, PEER_HOLD_ASKS_MAX_BYTES);
    const c = new wayback.WaybackShareClient(deviceId);
    const waited = c.keys('s-claude', { keys: [{ t: 'late' }], turn: '0379037903790379-0', dialog: null });
    vi.advanceTimersByTime(wayback.WAYBACK_WRITE_WAIT_MS + 1);
    expect(await waited).toEqual(
      expect.objectContaining({ verb: 'keys', outcome: 'refused', reason: 'unreachable', sentence: client.SHARE_WRITE_NOT_SENT('Second Mac') })
    );
    expect(wayback.takeAsks(deviceId, PEER_HOLD_ASKS_MAX_BYTES)).toEqual([]);
    // WB4 at the hand-over too: a write older than the wait is never handed, whatever the timers did.
    const stale = c.say('s-claude', 'late too');
    t += wayback.WAYBACK_WRITE_WAIT_MS + 1;
    expect(wayback.takeAsks(deviceId, PEER_HOLD_ASKS_MAX_BYTES)).toEqual([]);
    expect((await stale).sentence).toBe(client.SHARE_WRITE_NOT_SENT('Second Mac'));
    // A read waits for its hold.
    const read = c.screen('s-claude', null);
    t += wayback.WAYBACK_WRITE_WAIT_MS + 1;
    expect(wayback.takeAsks(deviceId, PEER_HOLD_ASKS_MAX_BYTES).map((a) => a.route)).toEqual(['screen']);
    vi.advanceTimersByTime(wayback.WAYBACK_ANSWER_MS);
    expect(await read).toBeNull();
  });

  it('W11 an answer not back in fifteen seconds answers as Phase 378’s client does', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
    const c = new wayback.WaybackShareClient(deviceId);
    wayback.takeAsks(deviceId, PEER_HOLD_ASKS_MAX_BYTES);
    const read = c.session('s-claude');
    const write = c.keys('s-claude', { keys: [{ t: 'x' }], turn: '0379037903790379-0', dialog: null });
    const handed = wayback.takeAsks(deviceId, PEER_HOLD_ASKS_MAX_BYTES);
    expect(handed.map((a) => a.route)).toEqual(['session', 'keys']);
    vi.advanceTimersByTime(wayback.WAYBACK_ANSWER_MS - 1);
    // An answer to an ask never sent, one from no Orchestrator device, and one from ANOTHER device of his naming
    // this device's ask, settle nothing: an answer is matched to an ask of the device the door verified.
    expect(wayback.deliver(deviceId, { answers: [{ ask: 'f'.repeat(32), status: 404 }] })).toBe(true);
    expect(wayback.deliver('0'.repeat(32), { answers: [{ ask: handed[0]!.ask, status: 404 }] })).toBe(false);
    const sessionBody = { session: { sessionId: 's-claude', name: 'forged', question: null } };
    expect(wayback.deliver(otherDeviceId, { answers: [{ ask: handed[0]!.ask, status: 200, body: sessionBody }] })).toBe(true);
    vi.advanceTimersByTime(1);
    expect(await read).toBeNull();
    expect(await write).toEqual(expect.objectContaining({ verb: 'keys', outcome: 'failed', reason: null, sentence: client.SHARE_WRITE_NO_ANSWER('Second Mac') }));
    // A late answer to a settled ask changes nothing.
    expect(wayback.deliver(deviceId, { answers: [{ ask: handed[1]!.ask, status: 404 }] })).toBe(true);
  });

  it('W12 names from the second Mac are held to visibleTextRefusal: A session for a refused name, the last good label for a refused one', async () => {
    const row = (sessionId: string, name: string) => ({
      sessionId,
      name,
      group: 0,
      machine: null,
      statusDot: 'idle',
      statusTitle: 'Idle',
      ageText: null,
      waiting: false,
      question: null,
      end: { state: 'none' }
    });
    const listOf = (label: string, rows: unknown[]) => ({
      asked: {},
      rows,
      groups: [{ id: 'g-clone', label, machine: null, folder: null, count: rows.length, omitted: 0 }],
      agents: [],
      machines: [],
      total: rows.length,
      omitted: 0,
      at: NOW,
      ageNote: '',
      level: 'read'
    });
    const astral = `${'a'.repeat(119)}\u{1F600}tail`;
    expect(
      wayback.deliver(deviceId, {
        answers: [],
        list: listOf('Clone', [
          row('s1', '‮evil'),
          row('s2', 'zero​width'),
          row('s3', 'bell\u0007'),
          row('s4', '   '),
          row('s5', 'ㅤ'),
          row('s6', 'x'.repeat(300)),
          row('s7', astral),
          row('s8', '  plain  ')
        ])
      })
    ).toBe(true);
    const listed = wayback.waybackSessions();
    expect(listed.map((s) => s.name)).toEqual([
      wayback.WAYBACK_NAME_FALLBACK,
      wayback.WAYBACK_NAME_FALLBACK,
      wayback.WAYBACK_NAME_FALLBACK,
      wayback.WAYBACK_NAME_FALLBACK,
      wayback.WAYBACK_NAME_FALLBACK,
      'x'.repeat(120),
      'a'.repeat(119),
      'plain'
    ]);
    for (const s of listed) {
      expect(s.id).toBe(sharedId(s.id.slice(s.id.lastIndexOf(':') + 1)));
      expect(s.machine?.label).toBe('Second Mac');
      expect(s.machine?.shared).toEqual({ level: 'read', team: HIS_FOLDER });
      expect(s.agent).toBe('claude');
    }
    const c = wayback.waybackTargetOf(sharedId('s1'))!.client;
    expect((await c.sessions())?.groups[0]?.label).toBe('Clone');
    // A refused label keeps the last good one.
    wayback.deliver(deviceId, { answers: [], list: listOf('‮enolc', [row('s1', 'fine')]) });
    expect((await c.sessions())?.groups[0]?.label).toBe('Clone');
    // A session page's name is held the same way.
    const page = c.session('s1');
    const [ask] = wayback.takeAsks(deviceId, PEER_HOLD_ASKS_MAX_BYTES);
    wayback.deliver(deviceId, { answers: [{ ask: ask!.ask, status: 200, body: { session: { sessionId: 's1', name: 'bad⁦name', question: null } } }] });
    expect((await page)?.session.name).toBe(wayback.WAYBACK_NAME_FALLBACK);
    // The one function: a refused shape inside a name is null, a good name kept as cut. (A line separator at
    // either END is trimmed away first, in Phase 378.1's order, and what is left is drawn as it reads.)
    expect(wayback.heldNameOf('li ne')).toBeNull();
    expect(wayback.heldNameOf(' line')).toBe('line');
    expect(wayback.heldNameOf(' ok ')).toBe('ok');
    expect(wayback.heldNameOf(42)).toBeNull();
    // A list that draws something new is told; a device gone lists nothing and is told.
    const told: number[] = [];
    const off = wayback.onWaybackSessionsChanged(() => told.push(1));
    wayback.deliver(deviceId, { answers: [], list: listOf('Clone', [row('s9', 'new')]) });
    expect(told).toHaveLength(1);
    deviceGone = true;
    expect(wayback.waybackSessions()).toEqual([]);
    expect(wayback.waybackTargetOf(sharedId('s9'))).toBeNull();
    wayback.dropWaybackDevice(deviceId);
    expect(told).toHaveLength(2);
    off();
  });

  it('W15 (the fix round, lens B) a screen’s and a page’s sentence from the second Mac is written out as Phase 378.1 writes a forward one out; an honest one comes back byte for byte', async () => {
    const c = new wayback.WaybackShareClient(deviceId);
    const answerNext = (body: unknown): void => {
      const [ask] = wayback.takeAsks(deviceId, PEER_HOLD_ASKS_MAX_BYTES);
      expect(ask).toBeDefined();
      expect(wayback.deliver(deviceId, { answers: [{ ask: ask!.ask, status: 200, body }] })).toBe(true);
    };
    const screenBody = (sentence: string | null) => ({ sessionId: 's1', revision: '0123456789ab', at: NOW, unchanged: false, screen: null, why: 'unreachable', sentence });
    const pageBody = (sentence: string | null) => ({ sessionId: 's1', at: NOW, why: sentence === null ? null : 'busy', sentence, from: null, depth: null, wrap: null, space: null, rows: [], styles: [] });
    // 378.1's own planted sentences: an override, a line mark and a bell; isolates and a C1.
    let screen = c.screen('s1', null);
    answerNext(screenBody('Tortie cannot‮ reach this\u0007 session.'));
    expect((await screen)?.sentence).toBe('Tortie cannot<U+202E> reach<U+2028>this<U+0007> session.');
    let page = c.scrollback('s1', { from: 0, count: 64, depth: 10, wrap: 80, keep: 'top' });
    answerNext(pageBody('Busy ⁧reading⁩\u0085now'));
    expect((await page)?.sentence).toBe('Busy <U+2067>reading<U+2069><U+0085>now');
    // A sentence the shape lets through at 1,000 units, written out longer, is cut back to 1,000 at a whole
    // character, as a forward one is (a longer one the shape refuses whole, as it refuses a forward one).
    screen = c.screen('s1', '0123456789ab');
    answerNext(screenBody(`x${'‮'.repeat(200)}${'y'.repeat(799)}`));
    const cut = (await screen)?.sentence ?? null;
    expect(cut).not.toBeNull();
    expect((cut ?? '').length).toBeLessThanOrEqual(1_000);
    expect((cut ?? '').includes('‮')).toBe(false);
    // An honest sentence and none are the second Mac's, byte for byte.
    screen = c.screen('s1', null);
    answerNext(screenBody('Tortie cannot reach this session.'));
    expect((await screen)?.sentence).toBe('Tortie cannot reach this session.');
    page = c.scrollback('s1', { from: 0, count: 64, depth: 10, wrap: 80, keep: 'top' });
    answerNext(pageBody('Tortie is reading this history.'));
    expect((await page)?.sentence).toBe('Tortie is reading this history.');
  });

  it('W13 a write of his that lands marks the session on the second Mac with his Mac’s name', async () => {
    give = 'read-write';
    const told: unknown[] = [];
    door.onWaybackWrote((mark) => told.push(mark));
    const c = await clientFor();
    const landed = c.keys('s-claude', { keys: [{ t: 'x' }], turn: '0379037903790379-0', dialog: null });
    pump();
    expect((await landed).outcome).toBe('done');
    expect(door.waybackWriteMarks()).toEqual([{ sessionId: 's-claude', label: 'mac', at: NOW }]);
    expect(told).toEqual([{ sessionId: 's-claude', label: 'mac', at: NOW }]);
    // A refused write marks nothing.
    const refused = c.keys('s-shell', { keys: [{ t: 'x' }], turn: '0379037903790379-0', dialog: null });
    pump();
    expect((await refused).outcome).toBe('refused');
    expect(door.waybackWriteMarks()).toHaveLength(1);
  });
});

describe('no listener on the second Mac (D33)', () => {
  const SHARING = fileURLToPath(new URL('..', import.meta.url));
  /** Every call to listen(, createServer(, startPocketDoor( or utilityProcess.fork( in one source, read with the parser. */
  function listenersIn(name: string, text: string): string[] {
    const sf = ts.createSourceFile(name, text, ts.ScriptTarget.ES2022, true, ts.ScriptKind.TS);
    const out: string[] = [];
    const walk = (node: ts.Node): void => {
      if (ts.isCallExpression(node)) {
        const callee = node.expression;
        const called = ts.isIdentifier(callee) ? callee.text : ts.isPropertyAccessExpression(callee) ? callee.name.text : '';
        const owner = ts.isPropertyAccessExpression(callee) && ts.isIdentifier(callee.expression) ? callee.expression.text : '';
        if (called === 'listen' || called === 'createServer' || called === 'startPocketDoor' || (owner === 'utilityProcess' && called === 'fork')) {
          out.push(`${name}: ${called}`);
        }
      }
      ts.forEachChild(node, walk);
    };
    walk(sf);
    return out;
  }

  it('W14 nothing under src/main/sharing calls listen(, createServer(, startPocketDoor( or utilityProcess.fork(', () => {
    const files = readdirSync(SHARING).filter((f) => f.endsWith('.ts'));
    expect(files).toEqual(expect.arrayContaining(['wayback-door.ts', 'wayback-client.ts', 'client.ts', 'sessions.ts']));
    const found = files.flatMap((f) => listenersIn(f, readFileSync(join(SHARING, f), 'utf8')));
    expect(found).toEqual([]);
    // The reader can go red: one planted call of each shape is found.
    const planted = "import { createServer } from 'node:net';\ncreateServer().listen(0);\nstartPocketDoor({});\nutilityProcess.fork('x');\n";
    expect(listenersIn('planted.ts', planted).sort()).toEqual(['planted.ts: createServer', 'planted.ts: fork', 'planted.ts: listen', 'planted.ts: startPocketDoor']);
  });
});

