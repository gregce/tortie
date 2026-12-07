/**
 * A Sessions share that reaches every agent's sessions, on his Mac (Phase 380,
 * build/p380/SPEC.md D1 to D11; §8.5 rows E1 to E10).
 *
 * A scope's and an invite's `agent` is one of two literals since this phase:
 * `'claude'` (every scope and invite written before it, and every Orchestrator
 * one) and `'*'` (`POCKET_EVERY_AGENT`, a Sessions link made by his press since
 * it). These rows hold the readers, the reach, the hash and the lines, the
 * join, the level presses, the store, the door's reads and writes, the reply
 * gate and the held device's rows. E11, the sharing status, needs the host's
 * stand-ins and lives beside them in `./p378-door.test.ts`.
 *
 * E3's hashes were RECORDED AT BOTH TREES by the builder (2026-12-06): the same
 * deterministic door, `build/p377/fixtures/parent-hash.json`'s fields with one
 * held Mac and one open invite, hashed by the parent `0f6df6bc` (0.121.0) and by
 * this tree, under `America/New_York`. Every hash was equal at both trees, the
 * every-agent twins included (the tuple did not change shape); only the
 * every-agent LINES differ, which the parent draws with Claude Code's words.
 *
 * PHASE 380.1 (build/p3801/SPEC.md §8.5; moved on purpose): E4's Sessions
 * draft is `'*+shell'` since that phase, and its join copies it. Every `'*'`
 * row here holds as it was: `'*'` keeps 0.122.0's meaning. The new literal's
 * rows are `./p3801-shells.test.ts`'s.
 *
 * THE MOCKS ARE `./p377-scope-store.test.ts`'s: `electron` with a reversible
 * seal, and `../../log` as a recorder. Everything else is the shipping code.
 */

import { generateKeyPairSync } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { PocketRouteId } from '@shared/ipc/pocket';
import type { Session } from '@shared/types';
import type { PocketExecutionFields, PocketPhoneFields, PocketStore } from '../pairing';
import type { PocketFacts, PocketWrites } from '../routes';

let userData = '';
const MARKER = '--tortie-p380-test--';
/** Every warning the log wrote. */
const warns: string[] = [];

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(`${MARKER}${text}`, 'utf8'),
    decryptString: (buf: Buffer) => {
      const text = buf.toString('utf8');
      if (!text.startsWith(MARKER)) throw new Error('not ours');
      return text.slice(MARKER.length);
    }
  }
}));

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const record =
    (level: string) =>
    (...args: unknown[]): void => {
      if (level === 'warn') warns.push(args.map((a) => String(a)).join(' '));
    };
  return {
    ...real,
    getLog: () => ({ error: record('error'), warn: record('warn'), info: record('info'), debug: record('debug') })
  };
});

const pairing = await import('../pairing');
const scopeMod = await import('../device-scope');
const { createDeviceRoutes } = await import('../device-routes');
const { scopedPocketWrites, POCKET_NO_SESSION } = await import('../device-writes');
const { PocketInvites } = await import('../invites');
const { inviteIdOf } = await import('../door-crypto');
const { replyGate } = await import('../../reply/gate');
const { LAUNCHABLE_AGENT_IDS } = await import('../../agents/registry');
const { POCKET_ROUTE_IDS } = await import('@shared/ipc/pocket');

const { POCKET_DEVICE_AGENT, POCKET_EVERY_AGENT, scopeRoutesFor } = scopeMod;
type PocketDeviceScope = import('../device-scope').PocketDeviceScope;

const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const INVITE = 'c'.repeat(32);
const NOW = 1_800_000_000_000;

const fixture = JSON.parse(readFileSync(join(__dirname, '../../../../build/p377/fixtures/parent-hash.json'), 'utf8')) as {
  fields: PocketExecutionFields;
};

beforeEach(() => {
  userData = mkdtempSync(join(tmpdir(), 'p380-every-'));
  warns.length = 0;
});

afterEach(() => {
  rmSync(userData, { recursive: true, force: true });
});

/** A scope of five keys, raw, as a store holds one. */
function rawScope(agent: unknown, over: Record<string, unknown> = {}): Record<string, unknown> {
  return { agent, invite: INVITE, level: 'read', project: P1, routes: [...scopeRoutesFor('read')], ...over };
}

/** A read scope, parsed. */
function scopeOf(agent: '*' | 'claude', level: 'read' | 'read-write' = 'read', over: Record<string, unknown> = {}): PocketDeviceScope {
  const read = scopeMod.pocketDeviceScopeOf(rawScope(agent, { level, routes: [...scopeRoutesFor(level)], ...over }));
  if (read === null) throw new Error('the scope did not parse');
  return read;
}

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

/** A row whose client key the store's reader accepts. */
function keyedRow(label: string, scope?: Record<string, unknown>): PocketPhoneFields {
  const spki = (k: { export(o: { type: 'spki'; format: 'der' }): Buffer }): string => k.export({ type: 'spki', format: 'der' }).toString('base64url');
  const signingKey = spki(generateKeyPairSync('ed25519').publicKey);
  const row = {
    id: pairing.phoneIdOf(signingKey),
    label,
    signingKey,
    exchangeKey: spki(generateKeyPairSync('x25519').publicKey),
    clientKey: spki(generateKeyPairSync('ec', { namedCurve: 'prime256v1' }).publicKey),
    pushToken: '',
    pushEnvironment: '' as const
  };
  return (scope === undefined ? row : { ...row, scope }) as PocketPhoneFields;
}

/** A stored invite the reader accepts: its id derived from its secret, the record its press replaced. */
function storedInvite(agent: unknown, over: Record<string, unknown> = {}): Record<string, unknown> {
  const secret = Buffer.alloc(16, 7);
  return {
    agent,
    beforeShare: { id: 'pocket:door', hash: 'f'.repeat(64), algorithm: 'sha256-pocket-exec-v3', at: NOW, lines: ['x'] },
    end: Math.floor((NOW + 24 * 3_600_000) / 60_000) * 60_000,
    id: inviteIdOf(secret),
    level: 'read',
    name: 'p1',
    project: P1,
    routes: [...scopeRoutesFor('read')],
    secret: secret.toString('base64url'),
    ...over
  };
}

// ---------------------------------------------------------------------------
// E1 — the literal, and every other spelling refused
// ---------------------------------------------------------------------------

describe('E1: the literal', () => {
  it('E1: a five-key scope with `*` is read with its literal; the key absent and every other spelling are refused', () => {
    expect(POCKET_EVERY_AGENT).toBe('*');
    expect(POCKET_DEVICE_AGENT).toBe('claude');
    expect(scopeMod.pocketDeviceScopeOf(rawScope('*'))).toEqual({ project: P1, level: 'read', agent: '*', routes: scopeRoutesFor('read'), invite: INVITE });
    expect(scopeMod.pocketDeviceScopeOf(rawScope('claude'))?.agent).toBe('claude');
    const { agent: _gone, ...fourKeys } = rawScope('*');
    expect(scopeMod.pocketDeviceScopeOf(fourKeys)).toBeNull();
    for (const agent of ['any', 'all', '**', ' *', '* ', '*claude', 'claude*', ['*'], ['claude'], '', null, undefined, 0, { '*': true }, 'codex', 'shell', 'pi', 'Claude']) {
      expect(scopeMod.pocketDeviceScopeOf(rawScope(agent)), JSON.stringify(agent)).toBeNull();
    }
    // A sixth key beside `*` is refused, as beside `claude`.
    expect(scopeMod.pocketDeviceScopeOf({ ...rawScope('*'), every: true })).toBeNull();
    // Every registry id is lowercase letters, so none can equal the literal.
    for (const id of LAUNCHABLE_AGENT_IDS) expect(id).toMatch(/^[a-z]+$/);
  });
});

// ---------------------------------------------------------------------------
// E2 — no Orchestrator claims every agent
// ---------------------------------------------------------------------------

describe('E2: Orchestrator stays Claude Code', () => {
  it('E2: `*` beside the four peer routes, or beside one, is refused; a Claude Code Orchestrator scope is read', () => {
    const orch = [...scopeRoutesFor('read', 'orchestrator')];
    expect(scopeMod.pocketDeviceScopeOf(rawScope('*', { routes: orch }))).toBeNull();
    expect(scopeMod.pocketDeviceScopeOf(rawScope('*', { level: 'read-write', routes: [...scopeRoutesFor('read-write', 'orchestrator')] }))).toBeNull();
    for (const peer of ['answer', 'hold', 'propose', 'pull']) {
      expect(scopeMod.pocketDeviceScopeOf(rawScope('*', { routes: [...scopeRoutesFor('read'), peer].sort() })), peer).toBeNull();
    }
    expect(scopeMod.pocketDeviceScopeOf(rawScope('claude', { routes: orch }))?.agent).toBe('claude');
    expect(scopeMod.holdsAnyOrchestratorRoute(['blocked', 'pull'])).toBe(true);
    expect(scopeMod.holdsAnyOrchestratorRoute(scopeRoutesFor('read-write'))).toBe(false);
  });

  it('E2b: the invite reader reads `*` and `claude`, refuses `*` beside a peer route, and answers the literal it read', () => {
    expect(pairing.pocketInviteOf(storedInvite('*'))?.agent).toBe('*');
    expect(pairing.pocketInviteOf(storedInvite('claude'))?.agent).toBe('claude');
    expect(pairing.pocketInviteOf(storedInvite('*', { routes: [...scopeRoutesFor('read', 'orchestrator')] }))).toBeNull();
    expect(pairing.pocketInviteOf(storedInvite('*', { routes: [...scopeRoutesFor('read'), 'hold'].sort() }))).toBeNull();
    expect(pairing.pocketInviteOf(storedInvite('claude', { routes: [...scopeRoutesFor('read', 'orchestrator')] }))?.agent).toBe('claude');
    for (const agent of ['codex', ' *', '**', ['*'], null, 'Claude']) {
      expect(pairing.pocketInviteOf(storedInvite(agent)), JSON.stringify(agent)).toBeNull();
    }
  });
});

// ---------------------------------------------------------------------------
// E3 — the hash and the lines
// ---------------------------------------------------------------------------

/** Recorded by the builder at 0f6df6bc AND at this tree (see the header): equal at both. */
const RECORDED = {
  claude: '15a729e57a8d404605e531e5ed1dc0317fde2e1baac84021f5844135ddcaf673',
  claudeRw: '03f066539d221c9619bc3ba273f4e450e376c72bc1b847d666c96d5bb20a4b47',
  every: 'a618daed758190fb3d3ffac132720a2940c87b82154b05d6a3da63dc1043b132',
  everyRw: '04de87702610eef86cb5165a4607f2dfb1007e35bbc67b26c31968ad2a5dc122',
  none: 'ad177978dc497e48032b185957788339f2cf6be9dab6bbd82633adb83c0ed6ca'
};

/** The recorder's door: the fixture's fields, one held Mac and one open invite, each with `agent`. */
function recordedDoor(agent: '*' | 'claude', level: 'read' | 'read-write' = 'read'): PocketExecutionFields {
  return {
    ...fixture.fields,
    phones: [
      ...fixture.fields.phones,
      {
        id: 'p380held1000000000000000000000000'.slice(0, 32),
        label: 'Mac A',
        signingKey: 'signA',
        exchangeKey: 'xchgA',
        clientKey: 'clientA',
        pushToken: '',
        pushEnvironment: '',
        scope: { project: P1, level, agent, routes: scopeRoutesFor(level), invite: INVITE }
      }
    ],
    invites: [{ id: 'd'.repeat(32), project: P1, name: 'p1', level: 'read', routes: scopeRoutesFor('read'), agent, end: Date.UTC(2027, 0, 14, 21, 2) }]
  };
}

describe('E3: the hash and the lines', () => {
  it('E3: a Claude Code Mac and link hash and draw as at 0.121.0; every agent hashes apart and says agent sessions', () => {
    const tz = process.env['TZ'];
    try {
      process.env['TZ'] = 'America/New_York';
      expect(pairing.pocketExecutionHash({ ...fixture.fields, invites: [] })).toBe(RECORDED.none);
      expect(pairing.pocketExecutionHash(recordedDoor('claude'))).toBe(RECORDED.claude);
      expect(pairing.pocketExecutionHash(recordedDoor('claude', 'read-write'))).toBe(RECORDED.claudeRw);
      expect(pairing.pocketExecutionHash(recordedDoor('*'))).toBe(RECORDED.every);
      expect(pairing.pocketExecutionHash(recordedDoor('*', 'read-write'))).toBe(RECORDED.everyRw);
      expect(new Set(Object.values(RECORDED)).size).toBe(5);
      expect(pairing.POCKET_EXECUTION_HASH_ALGORITHM).toBe('sha256-pocket-exec-v3');
      const claudeLines = pairing.describePocketDoor(recordedDoor('claude')).lines.slice(-2);
      expect(claudeLines).toEqual([
        'Allows "Mac A", key 6482 762d f935 f7a7 be20 0f39, to read the Claude Code sessions in /Users/someone/p1',
        'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1).'
      ]);
      expect(pairing.describePocketDoor(recordedDoor('*')).lines.slice(-2)).toEqual([
        'Allows "Mac A", key 6482 762d f935 f7a7 be20 0f39, to read the agent sessions in /Users/someone/p1',
        'Lets the first Mac that opens your link before Thu 16:02 read your agent sessions of p1 (/Users/someone/p1).'
      ]);
      expect(pairing.describePocketDoor(recordedDoor('*', 'read-write')).lines.at(-2)).toBe(
        'Allows "Mac A", key 6482 762d f935 f7a7 be20 0f39, to read and write to the agent sessions in /Users/someone/p1'
      );
      // The one helper.
      expect(pairing.agentWordsOf('claude')).toBe('Claude Code');
      expect(pairing.agentWordsOf('*')).toBe('agent');
      // The canonical text holds the literal in the agent's place, and nowhere a sixth element.
      const text = pairing.canonicalPocketText(recordedDoor('*'));
      expect(text).toContain(`["${P1}","read","*",`);
      expect(text).toContain('"read",["blocked","screen","scrollback","session","sessions","turns"],"*",');
    } finally {
      if (tz === undefined) delete process.env['TZ'];
      else process.env['TZ'] = tz;
    }
  });
});

// ---------------------------------------------------------------------------
// E4 — the draft and the join
// ---------------------------------------------------------------------------

describe('E4: the draft and the join', () => {
  it('E4: a Sessions draft is every agent’s, an Orchestrator draft Claude Code’s; a stored Claude Code invite joins as Claude Code', () => {
    const identity = pairing.newIdentity();
    const fields = (): PocketExecutionFields => ({ ...pairing.EMPTY_POCKET_FIELDS, publicName: 'mac.tail00000.ts.net', publicPort: 10000, routes: [...POCKET_ROUTE_IDS] });
    const summary = pairing.describePocketDoor(fields());
    expect(
      pairing.confirmPocketDoor(fields(), { acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: summary.lines, hashRead: summary.hash })
    ).not.toBeNull();
    const store = { identity: identity.sealed, phones: [], publicPort: 10000 } as unknown as PocketStore;
    const invites = new PocketInvites({
      fields,
      identity: () => identity.identity,
      store: () => store,
      writeStore: () => true,
      publicKeyPin: () => 'A'.repeat(43),
      issueCertificate: () => null,
      now: () => NOW
    });
    const sessions = invites.draft(P1, 'p1');
    if (!('draft' in sessions)) throw new Error(sessions.refusal);
    // PHASE 380.1 (D4; moved on purpose): a Sessions draft reaches the folder's shells too.
    expect(sessions.invite.agent).toBe('*+shell');
    expect(sessions.invite.routes).toEqual(scopeRoutesFor('read'));
    const orch = invites.draft(P1, 'p1', 'orchestrator');
    if (!('draft' in orch)) throw new Error(orch.refusal);
    expect(orch.invite.agent).toBe('claude');
    invites.dropDraft();
    // The join copies the invite's agent, whichever it is.
    const presented = keyedRow('Studio');
    const claudeInvite = { ...sessions.invite, agent: 'claude' as const };
    expect(pairing.joinedDeviceOf(presented, claudeInvite).scope?.agent).toBe('claude');
    expect(pairing.joinedDeviceOf(presented, sessions.invite).scope?.agent).toBe('*+shell');
    // A stored `'*'` invite, made at 0.122.0, still joins as `'*'` (380.1 D6).
    expect(pairing.joinedDeviceOf(presented, { ...sessions.invite, agent: '*' as const }).scope?.agent).toBe('*');
    expect(pairing.joinedDeviceOf(presented, orch.invite).scope?.agent).toBe('claude');
  });
});

// ---------------------------------------------------------------------------
// E5 — the reach
// ---------------------------------------------------------------------------

describe('E5: the reach', () => {
  it('E5: every launchable agent in the folder on this Mac is inside an every-agent scope; nothing else is', () => {
    const every = scopeOf('*');
    const claude = scopeOf('claude');
    expect(LAUNCHABLE_AGENT_IDS.length).toBe(13);
    for (const id of LAUNCHABLE_AGENT_IDS) {
      expect(scopeMod.sessionInScope(S(`s-${id}`, id, P1), every), id).toBe(true);
      expect(scopeMod.sessionInScope(S(`s-${id}`, id, P1), claude), id).toBe(id === 'claude');
    }
    const outside: [string, Session][] = [
      ['a shell', S('s-shell', 'shell', P1)],
      ['a session whose agent is the literal', S('s-star', '*', P1)],
      ['an overlay-only id', S('s-overlay', 'myagent', P1)],
      ['Cursor IDE', S('s-cide', 'cursoride', P1)],
      ['Copilot IDE', S('s-pide', 'copilotide', P1)],
      ['SHELL', S('s-SHELL', 'SHELL', P1)],
      ['Claude cased', S('s-Claude', 'Claude', P1)],
      ['a decomposed folder', S('s-nfd', 'codex', '/Users/someone/p1́')],
      ['a trailing slash', S('s-slash', 'codex', `${P1}/`)],
      ['another folder', S('s-p2', 'codex', P2)],
      ['another machine', S('s-far', 'codex', P1, { machine: { id: 'm1', label: 'far' } })],
      ['a gone machine', S('s-gone', 'codex', P1, { machineGone: true })]
    ];
    for (const [what, s] of outside) {
      expect(scopeMod.sessionInScope(s, every), what).toBe(false);
      expect(scopeMod.sessionInScope(s, claude), what).toBe(false);
    }
  });
});

// ---------------------------------------------------------------------------
// E6 — no level press moves the agent
// ---------------------------------------------------------------------------

describe('E6: no silent widening', () => {
  it('E6: a raise and a lowering keep the agent; the lowering of an every-agent Mac is a subtraction, an agent change never is', () => {
    for (const agent of ['claude', '*'] as const) {
      expect(scopeMod.raisedScopeOf(scopeOf(agent)).agent).toBe(agent);
      expect(scopeMod.loweredScopeOf(scopeOf(agent, 'read-write')).agent).toBe(agent);
    }
    const row = (scope: PocketDeviceScope): PocketPhoneFields =>
      ({ id: 'e'.repeat(32), label: 'Mac', signingKey: 's', exchangeKey: 'x', clientKey: 'c', pushToken: '', pushEnvironment: '', scope }) as PocketPhoneFields;
    const base = { ...pairing.EMPTY_POCKET_FIELDS, routes: [...POCKET_ROUTE_IDS] };
    const door = (scope: PocketDeviceScope): PocketExecutionFields => ({ ...base, phones: [row(scope)] });
    expect(pairing.isPocketSubtraction(door(scopeOf('*', 'read-write')), door(scopeMod.loweredScopeOf(scopeOf('*', 'read-write'))))).toBe(true);
    expect(pairing.isPocketSubtraction(door(scopeOf('claude', 'read-write')), door(scopeMod.loweredScopeOf(scopeOf('claude', 'read-write'))))).toBe(true);
    // An agent change, at the same level, either way, is never one.
    expect(pairing.isPocketSubtraction(door(scopeOf('*')), door(scopeOf('claude')))).toBe(false);
    expect(pairing.isPocketSubtraction(door(scopeOf('claude')), door(scopeOf('*')))).toBe(false);
    // A lowering that also narrowed the agent is not the lowering.
    expect(pairing.isPocketSubtraction(door(scopeOf('*', 'read-write')), door(scopeOf('claude')))).toBe(false);
    // devicesWithScope through each press keeps the agent.
    const kept = pairing.devicesWithScope([row(scopeOf('*'))], 'e'.repeat(32), scopeMod.raisedScopeOf);
    expect(kept?.[0]?.scope?.agent).toBe('*');
  });
});

// ---------------------------------------------------------------------------
// E7 — the store, at this tree (the parent's reading is build/p380/scope-at's)
// ---------------------------------------------------------------------------

describe('E7: the store', () => {
  it('E7: every-agent rows and invites are written and read back whole; an Orchestrator `*` row is dropped whole', () => {
    const identity = pairing.newIdentity();
    const phone = keyedRow('phone');
    const claudeMac = keyedRow('mac-claude', rawScope('claude'));
    const everyMac = keyedRow('mac-every', rawScope('*', { invite: 'b'.repeat(32) }));
    const orchEvery = keyedRow('mac-orch-every', rawScope('*', { invite: 'e'.repeat(32), routes: [...scopeRoutesFor('read', 'orchestrator')] }));
    const store = {
      identity: identity.sealed,
      phones: [phone, claudeMac, everyMac, orchEvery],
      publicPort: 8443,
      tailnetFacts: null,
      bindAtLaunch: false,
      enabled: false,
      pushAlerts: false,
      deadPushTokens: [],
      nameConfirmed: null,
      allowedRoutes: null,
      invites: [storedInvite('*')]
    } as unknown as PocketStore;
    expect(pairing.writePocketStore(store)).toBe(true);
    warns.length = 0;
    const read = pairing.readPocketStore().store;
    expect((read?.phones ?? []).map((p) => `${p.label}${p.scope === undefined ? '' : `:${p.scope.agent}`}`)).toEqual([
      'phone',
      'mac-claude:claude',
      'mac-every:*'
    ]);
    expect(warns).toEqual(['a held device row was dropped: scope']);
    expect((read?.invites ?? []).map((i) => i.agent)).toEqual(['*']);
  });
});

// ---------------------------------------------------------------------------
// E8, E9, E10 — the door's reads and writes over an every-agent device
// ---------------------------------------------------------------------------

const WORLD: Session[] = [
  S('s-claude-p1', 'claude', P1),
  S('s-codex-p1', 'codex', P1),
  S('s-pi-p1', 'pi', P1),
  S('s-gemini-p1', 'gemini', P1, { status: 'needs_input' }),
  S('s-opencode-p1', 'opencode', P1),
  S('s-shell-p1', 'shell', P1),
  S('s-codex-p2', 'codex', P2),
  S('s-codex-far', 'codex', P1, { machine: { id: 'm1', label: 'far' } })
];

const FACTS = {
  sessions: () => WORLD,
  projects: () => [
    { id: 'proj-1', path: P1, name: 'p1' },
    { id: 'proj-2', path: P2, name: 'p2' }
  ],
  blockedSince: () => new Map(),
  wakes: () => [],
  activity: () => ({}),
  statusWord: (s: { status: string }) => ({ dot: 'idle', label: s.status }),
  agentLabel: (a: string) => `Agent ${a}`,
  machineLabel: (s: { machine?: { label: string } }) => s.machine?.label ?? null,
  emptyLine: 'Nothing needs you.',
  catchUp: async () => null,
  lastTurn: async () => ({ answerText: null, turnCount: 0 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  now: () => NOW
} as unknown as PocketFacts;

const ALL = [...POCKET_ROUTE_IDS] as PocketRouteId[];

function routesFor(scope: PocketDeviceScope) {
  return createDeviceRoutes({
    facts: FACTS,
    device: (id: string) => (id === 'held' ? { scope } : id === 'phone' ? { scope: undefined } : null),
    served: (id: string) => (id === 'held' ? scopeMod.servedForDevice(ALL, scope) : ALL)
  });
}

const QUERY = new URLSearchParams('show=all&group=project&sort=recent');
const INSIDE = ['s-claude-p1', 's-codex-p1', 's-pi-p1', 's-gemini-p1', 's-opencode-p1'];
const OUTSIDE = ['s-shell-p1', 's-codex-p2', 's-codex-far'];

describe('E8: one reach, read and write', () => {
  it('E8: a held every-agent device reads every agent of its folder and is the id nobody has for the rest', async () => {
    const routes = routesFor(scopeOf('*', 'read-write'));
    const held = routes.sessions(QUERY, 'held');
    expect(held?.rows.map((r) => r.sessionId).sort()).toEqual([...INSIDE].sort());
    for (const id of INSIDE) expect((await routes.session(id, 'held'))?.session.sessionId, id).toBe(id);
    for (const id of OUTSIDE) expect(await routes.session(id, 'held'), id).toBeNull();
    // A query naming the shell, or the literal, adds nothing.
    for (const agent of ['shell', '*']) {
      const asked = routes.sessions(new URLSearchParams(`show=all&group=project&sort=recent&agent=${encodeURIComponent(agent)}`), 'held');
      expect(asked?.rows ?? [], agent).toEqual([]);
    }
    // The writes: the device's own `sees`, over the same predicate.
    const handed: string[] = [];
    const record = (verb: string) => async (i: { sessionId: string }) => (handed.push(`${verb} ${i.sessionId}`), { outcome: 'done' });
    const writes = { end: record('end'), choose: record('choose'), say: record('say'), keys: record('keys'), start: record('start'), remove: record('remove'), paste: record('paste'), rename: record('rename') } as unknown as PocketWrites;
    const scope = scopeOf('*', 'read-write');
    const sees = (sessionId: string): boolean => WORLD.some((s) => s.id === sessionId && scopeMod.sessionInScope(s, scope));
    const scoped = scopedPocketWrites(writes, sees);
    for (const id of ['s-codex-p1', 's-pi-p1', 's-gemini-p1', 's-shell-p1', 's-codex-p2']) {
      await scoped.keys({ sessionId: id, keys: [], turn: 't', dialog: null }, () => true);
      await scoped.paste({ sessionId: id, text: 'x', turn: 't', dialog: null }, () => true);
    }
    expect(handed).toEqual([
      'keys s-codex-p1',
      'paste s-codex-p1',
      'keys s-pi-p1',
      'paste s-pi-p1',
      'keys s-gemini-p1',
      'paste s-gemini-p1',
      `keys ${POCKET_NO_SESSION}`,
      `paste ${POCKET_NO_SESSION}`,
      `keys ${POCKET_NO_SESSION}`,
      `paste ${POCKET_NO_SESSION}`
    ]);
  });

  it('E8b: a held Claude Code device over the same world reaches Claude Code alone, as at 0.121.0', async () => {
    const routes = routesFor(scopeOf('claude'));
    expect(routes.sessions(QUERY, 'held')?.rows.map((r) => r.sessionId)).toEqual(['s-claude-p1']);
    for (const id of [...INSIDE.slice(1), ...OUTSIDE]) expect(await routes.session(id, 'held'), id).toBeNull();
  });
});

describe('E9: the press and the message stay Claude Code’s and Codex’s', () => {
  it('E9: the reply gate refuses a Gemini, pi or OpenCode session by its own words and admits Codex and Claude Code', () => {
    const gemini = WORLD.find((s) => s.id === 's-gemini-p1');
    expect(replyGate(gemini, 'press', '$1')).toBe('unpressable');
    expect(replyGate({ ...gemini, status: 'idle' } as Session, 'say', '$1')).toBe('unsayable');
    for (const id of ['s-pi-p1', 's-opencode-p1']) {
      const s = WORLD.find((one) => one.id === id);
      expect(replyGate({ ...s, status: 'needs_input' } as Session, 'press', '$1'), id).toBe('unpressable');
      expect(replyGate(s, 'say', '$1'), id).toBe('unsayable');
    }
    for (const id of ['s-codex-p1', 's-claude-p1']) {
      const s = WORLD.find((one) => one.id === id);
      expect(replyGate({ ...s, status: 'needs_input' } as Session, 'press', '$1'), id).toBeNull();
      expect(replyGate(s, 'say', '$1'), id).toBeNull();
    }
  });
});

describe('E10: the agent on the held path only', () => {
  it('E10: a held device’s rows each carry their agent last; a phone’s answer carries none', () => {
    const every = routesFor(scopeOf('*'));
    const held = every.sessions(QUERY, 'held');
    expect(Object.keys(held ?? {}).at(-1)).toBe('level');
    for (const row of held?.rows ?? []) {
      expect(Object.keys(row).at(-1), row.sessionId).toBe('agent');
      expect(row.agent).toBe(WORLD.find((s) => s.id === row.sessionId)?.agent);
    }
    const claude = routesFor(scopeOf('claude')).sessions(QUERY, 'held');
    expect(claude?.rows.map((r) => r.agent)).toEqual(['claude']);
    const phone = every.sessions(QUERY, 'phone');
    expect(phone?.rows.length).toBe(WORLD.length);
    expect((phone?.rows ?? []).some((r) => 'agent' in r)).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(phone ?? {}, 'level')).toBe(false);
    // No id, or a row no longer stored: null, never the phone's routes.
    expect(every.sessions(QUERY, 'gone')).toBeNull();
    expect(every.sessions(QUERY)).toBeNull();
  });
});
