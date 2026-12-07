/**
 * A Sessions share that reaches the folder's shell sessions too, on his Mac
 * (Phase 380.1, build/p3801/SPEC.md D1 to D10; §8.5 rows S1 to S9).
 *
 * A scope's and an invite's `agent` is one of THREE literals since this phase:
 * `'claude'` (Claude Code alone, every Orchestrator scope), `'*'` (every
 * compiled launchable agent and NO shell, exactly as 0.122.0 shipped it) and
 * `'*+shell'` (`POCKET_EVERY_AGENT_AND_SHELL`: those agents and a shell
 * session in the folder on this Mac, written only by a join through a Sessions
 * link made since this phase). These rows hold the readers, Orchestrator's one
 * rule, the hash and the lines, the draft and the join, the one subtraction and
 * its direction, the upgrade (the parent's own values, read from the committed
 * recording), the store a downgrade reads, the reach, and the door's reads and
 * writes over a held device that reaches shells.
 *
 * S10, the sharing status's `shells`, needs the host's stand-ins and lives
 * beside them in `./p378-door.test.ts`'s E11, as Phase 380's status row did.
 *
 * S4 READS THE PARENT'S VALUES FROM `build/p3801/fixtures/parent-shell.jsonl`,
 * the committed recorder's output at 0.122.0 (D16), and recomputes them here
 * over the recorder's own fixed fields (the same seeds, the same order), so a
 * value typed into this file could never stand in for the measurement.
 *
 * THE MOCKS ARE `./p377-scope-store.test.ts`'s: `electron` with a reversible
 * seal, and `../../log` as a recorder. Everything else is the shipping code.
 */

import { createECDH, createPrivateKey, createPublicKey } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { PocketRouteId } from '@shared/ipc/pocket';
import type { Session } from '@shared/types';
import type { PocketExecutionFields, PocketPhoneFields, PocketStore } from '../pairing';
import type { PocketFacts, PocketWrites } from '../routes';

let userData = '';
const MARKER = '--tortie-p3801-test--';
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
const { replyOffer } = await import('../../reply/reader');
const { LAUNCHABLE_AGENT_IDS } = await import('../../agents/registry');
const { POCKET_ROUTE_IDS } = await import('@shared/ipc/pocket');

const { POCKET_DEVICE_AGENT, POCKET_EVERY_AGENT, POCKET_EVERY_AGENT_AND_SHELL, scopeRoutesFor } = scopeMod;
type PocketDeviceScope = import('../device-scope').PocketDeviceScope;
type PocketDeviceAgent = import('../device-scope').PocketDeviceAgent;

const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const INVITE = 'a'.repeat(32);
const NOW = 1_800_000_000_000;
const ALL = [...POCKET_ROUTE_IDS] as PocketRouteId[];
const PEERS = ['answer', 'hold', 'propose', 'pull'] as const;

/** The committed recording of 0.122.0 (D16), one step per line. */
const PARENT = new Map(
  readFileSync(join(__dirname, '../../../../build/p3801/fixtures/parent-shell.jsonl'), 'utf8')
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((line) => {
      const step = JSON.parse(line) as Record<string, unknown> & { step: string };
      return [step.step, step] as const;
    })
);

function parentStep(name: string): Record<string, unknown> {
  const step = PARENT.get(name);
  if (step === undefined) throw new Error(`the recording has no step ${name}`);
  return step;
}

beforeEach(() => {
  userData = mkdtempSync(join(tmpdir(), 'p3801-shells-'));
  warns.length = 0;
});

afterEach(() => {
  rmSync(userData, { recursive: true, force: true });
});

/** A scope of five keys, raw, as a store holds one: the recorder's shape. */
function rawScope(agent: unknown, over: Record<string, unknown> = {}): Record<string, unknown> {
  return { agent, invite: INVITE, level: 'read', project: P1, routes: [...scopeRoutesFor('read')], ...over };
}

/** A parsed scope at a level. */
function scopeOf(agent: PocketDeviceAgent, level: 'read' | 'read-write' = 'read', over: Record<string, unknown> = {}): PocketDeviceScope {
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

/** The recorder's fixed keys (build/p3801/shell-at), so the hashes are the recording's. */
function keyOf(type: 'ed25519' | 'x25519' | 'p256', seedByte: number): string {
  const seed = Buffer.alloc(32, seedByte);
  if (type === 'p256') {
    const ecdh = createECDH('prime256v1');
    ecdh.setPrivateKey(Buffer.concat([Buffer.from([1]), seed.subarray(1)]));
    const der = Buffer.concat([Buffer.from('3059301306072a8648ce3d020106082a8648ce3d030107034200', 'hex'), ecdh.getPublicKey()]);
    return createPublicKey({ key: der, format: 'der', type: 'spki' }).export({ type: 'spki', format: 'der' }).toString('base64url');
  }
  const prefix = type === 'ed25519' ? '302e020100300506032b657004220420' : '302e020100300506032b656e04220420';
  const priv = createPrivateKey({ key: Buffer.concat([Buffer.from(prefix, 'hex'), seed]), format: 'der', type: 'pkcs8' });
  return createPublicKey(priv).export({ type: 'spki', format: 'der' }).toString('base64url');
}

/** The recorder's rows, in its order: phone (seed 1), mac-claude (4), mac-every (7), mac-shell (10), joiner (13). */
function recordedRows(): Record<'phone' | 'claude' | 'every' | 'shell' | 'joiner', PocketPhoneFields> {
  let seed = 1;
  const row = (label: string, scope?: Record<string, unknown>): PocketPhoneFields => {
    const s = seed;
    seed += 3;
    const signingKey = keyOf('ed25519', s);
    const fields = {
      id: pairing.phoneIdOf(signingKey),
      label,
      signingKey,
      exchangeKey: keyOf('x25519', s + 1),
      clientKey: keyOf('p256', s + 2),
      pushToken: '',
      pushEnvironment: '' as const
    };
    return (scope === undefined ? fields : { ...fields, scope }) as PocketPhoneFields;
  };
  return {
    phone: row('phone'),
    claude: row('mac-claude', rawScope('claude')),
    every: row('mac-every', rawScope('*', { invite: 'b'.repeat(32) })),
    shell: row('mac-shell', rawScope('*+shell', { invite: 'c'.repeat(32) })),
    joiner: row('joiner')
  };
}

/** The recorder's open invite (its secret 16 bytes of 7, its end a day after NOW, floored to the minute). */
function recordedInvite(agent: PocketDeviceAgent): import('../invites').PocketInviteFields {
  return {
    id: inviteIdOf(Buffer.alloc(16, 7)),
    project: P1,
    name: 'p1',
    level: 'read',
    routes: scopeRoutesFor('read'),
    agent,
    end: Math.floor((NOW + 24 * 3_600_000) / 60_000) * 60_000
  };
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

/** Run with the process's time zone set, and put back. */
function inZone<T>(zone: string, run: () => T): T {
  const tz = process.env['TZ'];
  try {
    process.env['TZ'] = zone;
    return run();
  } finally {
    if (tz === undefined) delete process.env['TZ'];
    else process.env['TZ'] = tz;
  }
}

// ---------------------------------------------------------------------------
// S1 — the literal, and every other spelling refused
// ---------------------------------------------------------------------------

describe('S1: the third literal', () => {
  it('S1: a five-key scope with each of the three literals is read with its literal; every other spelling and the key absent are refused', () => {
    expect(POCKET_EVERY_AGENT_AND_SHELL).toBe('*+shell');
    expect(POCKET_EVERY_AGENT).toBe('*');
    expect(POCKET_DEVICE_AGENT).toBe('claude');
    for (const agent of ['claude', '*', '*+shell'] as const) {
      expect(scopeMod.isPocketDeviceAgent(agent), agent).toBe(true);
      expect(scopeMod.pocketDeviceScopeOf(rawScope(agent)), agent).toEqual({
        project: P1,
        level: 'read',
        agent,
        routes: scopeRoutesFor('read'),
        invite: INVITE
      });
    }
    const { agent: _gone, ...fourKeys } = rawScope('*+shell');
    expect(scopeMod.pocketDeviceScopeOf(fourKeys)).toBeNull();
    const refused: unknown[] = [
      '*+SHELL',
      '* +shell',
      '*+shell ',
      ' *+shell',
      'shell+*',
      '*shell',
      '+shell',
      'shell',
      '*+shell\u0000',
      '*+shell​',
      '*+shells',
      '**+shell',
      ['*+shell'],
      { '*+shell': true },
      'x'.repeat(65_536),
      '',
      null,
      undefined,
      0
    ];
    for (const agent of refused) {
      const label = typeof agent === 'string' ? JSON.stringify(agent.slice(0, 20)) : JSON.stringify(agent);
      expect(scopeMod.isPocketDeviceAgent(agent), label).toBe(false);
      expect(scopeMod.pocketDeviceScopeOf(rawScope(agent)), label).toBeNull();
      expect(pairing.pocketInviteOf(storedInvite(agent)), label).toBeNull();
    }
    // A sixth key beside the new literal is refused, as beside the other two.
    expect(scopeMod.pocketDeviceScopeOf({ ...rawScope('*+shell'), shells: true })).toBeNull();
    // No registry id and not the shell's own agent can equal the literal.
    for (const id of [...LAUNCHABLE_AGENT_IDS, 'shell']) expect(id).toMatch(/^[a-z]+$/);
  });
});

// ---------------------------------------------------------------------------
// S2 — Orchestrator stays Claude Code's, by one rule
// ---------------------------------------------------------------------------

describe('S2: Orchestrator stays Claude Code', () => {
  it('S2: either wide literal beside the four peer routes, or one of them, is refused by the scope reader, the invite reader and the join check', () => {
    const orchRead = [...scopeRoutesFor('read', 'orchestrator')];
    const orchRw = [...scopeRoutesFor('read-write', 'orchestrator')];
    for (const agent of ['*', '*+shell'] as const) {
      expect(scopeMod.pocketDeviceScopeOf(rawScope(agent, { routes: orchRead })), agent).toBeNull();
      expect(scopeMod.pocketDeviceScopeOf(rawScope(agent, { level: 'read-write', routes: orchRw })), agent).toBeNull();
      expect(pairing.pocketInviteOf(storedInvite(agent, { routes: orchRead })), agent).toBeNull();
      for (const peer of PEERS) {
        const routes = [...scopeRoutesFor('read'), peer].sort();
        expect(scopeMod.pocketDeviceScopeOf(rawScope(agent, { routes })), `${agent} ${peer}`).toBeNull();
        expect(pairing.pocketInviteOf(storedInvite(agent, { routes })), `${agent} ${peer}`).toBeNull();
      }
      // The join check: an invite of that agent beside the peer routes, its device honest for it.
      const rows = recordedRows();
      const invite = { ...recordedInvite(agent), routes: scopeRoutesFor('read', 'orchestrator') };
      const base: PocketExecutionFields = { ...pairing.EMPTY_POCKET_FIELDS, routes: ALL, phones: [rows.phone] };
      const device = pairing.joinedDeviceOf(rows.joiner, invite);
      expect(
        pairing.isPocketFulfilment({ ...base, invites: [invite] }, { ...base, invites: [], phones: [rows.phone, device] }, invite, device),
        agent
      ).toBe(false);
    }
    // A Claude Code Orchestrator scope and invite are read.
    expect(scopeMod.pocketDeviceScopeOf(rawScope('claude', { routes: orchRead }))?.agent).toBe('claude');
    expect(pairing.pocketInviteOf(storedInvite('claude', { routes: orchRead }))?.agent).toBe('claude');
  });
});

// ---------------------------------------------------------------------------
// S3 — the hash and the lines
// ---------------------------------------------------------------------------

describe('S3: the hash and the lines', () => {
  it('S3: a `*+shell` twin hashes apart from its `*` and `claude` twins and its other level; its lines say agent and shell sessions', () => {
    inZone('UTC', () => {
      const rows = recordedRows();
      const base: PocketExecutionFields = { ...pairing.EMPTY_POCKET_FIELDS, routes: ALL, phones: [rows.phone] };
      const twin = (agent: PocketDeviceAgent, level: 'read' | 'read-write' = 'read'): PocketExecutionFields => ({
        ...base,
        phones: [rows.phone, { ...rows.shell, scope: scopeOf(agent, level, { invite: 'c'.repeat(32) }) }]
      });
      const hashes = [
        pairing.pocketExecutionHash(twin('claude')),
        pairing.pocketExecutionHash(twin('*')),
        pairing.pocketExecutionHash(twin('*+shell')),
        pairing.pocketExecutionHash(twin('*+shell', 'read-write')),
        pairing.pocketExecutionHash({ ...base, invites: [recordedInvite('*+shell')] }),
        pairing.pocketExecutionHash({ ...base, invites: [recordedInvite('*')] }),
        pairing.pocketExecutionHash({ ...base, invites: [recordedInvite('claude')] })
      ];
      expect(new Set(hashes).size).toBe(hashes.length);
      expect(pairing.POCKET_EXECUTION_HASH_ALGORITHM).toBe('sha256-pocket-exec-v3');
      const fp = pairing.pairFingerprint(rows.shell.signingKey, rows.shell.exchangeKey, rows.shell.clientKey);
      expect(pairing.describePocketDoor(twin('*+shell')).lines).toContain(
        `Allows "mac-shell", key ${fp}, to read the agent and shell sessions in /Users/someone/p1`
      );
      expect(pairing.describePocketDoor(twin('*+shell', 'read-write')).lines).toContain(
        `Allows "mac-shell", key ${fp}, to read and write to the agent and shell sessions in /Users/someone/p1`
      );
      expect(pairing.shareLineOf(recordedInvite('*+shell'))).toBe(
        'Lets the first Mac that opens your link before Sat 08:00 read agent and shell sessions of p1 (/Users/someone/p1).'
      );
      expect(pairing.agentWordsOf('*+shell')).toBe('agent and shell');
      expect(pairing.agentWordsOf('*')).toBe('agent');
      expect(pairing.agentWordsOf('claude')).toBe('Claude Code');
      // The literal sits in the agent's slot of both tuples, and the tuples keep their shape.
      const text = pairing.canonicalPocketText({ ...twin('*+shell'), invites: [recordedInvite('*+shell')] });
      expect(text).toContain(`["${P1}","read","*+shell",["blocked","screen","scrollback","session","sessions","turns"],"${'c'.repeat(32)}"]`);
      expect(text).toContain(`"read",["blocked","screen","scrollback","session","sessions","turns"],"*+shell",${recordedInvite('*+shell').end}]`);
    });
  });
});

// ---------------------------------------------------------------------------
// S4 — no silent widening: the parent's own values, recomputed here
// ---------------------------------------------------------------------------

describe('S4: the upgrade holds', () => {
  it('S4: the four hashes and the `claude` and `*` lines 0.122.0 recorded are reproduced exactly; a `*` scope reaches no shell', () => {
    inZone('UTC', () => {
      const rows = recordedRows();
      const five = parentStep('5 hash');
      const six = parentStep('6 invites and joins');
      const base: PocketExecutionFields = { ...pairing.EMPTY_POCKET_FIELDS, routes: ALL, phones: [rows.phone, rows.claude] };
      const withEvery: PocketExecutionFields = { ...base, phones: [rows.phone, rows.claude, rows.every] };
      expect(pairing.pocketExecutionHash(base)).toBe(five['claudeOnly']);
      expect(pairing.pocketExecutionHash(withEvery)).toBe(five['withEvery']);
      expect(pairing.pocketExecutionHash({ ...base, invites: [recordedInvite('*')] })).toBe(six['hashWithOpenEveryInvite']);
      expect(pairing.pocketExecutionHash({ ...base, invites: [recordedInvite('claude')] })).toBe(six['hashWithOpenClaudeInvite']);
      // The four values the spec named (D6), as the recording holds them.
      expect([five['claudeOnly'], five['withEvery'], six['hashWithOpenEveryInvite'], six['hashWithOpenClaudeInvite']].map((h) => String(h).slice(0, 8))).toEqual([
        '35efaf20',
        '4c04fa2b',
        'f962a7af',
        'ef445133'
      ]);
      const lines = pairing.describePocketDoor(withEvery).lines;
      expect(lines.find((l) => l.includes('mac-every'))).toBe(five['everyLine']);
      expect(lines.find((l) => l.includes('mac-claude'))).toBe(five['claudeLine']);
      expect(lines.length).toBe(five['lineCount']);
      const share = six['shareLine'] as Record<string, string>;
      expect(pairing.shareLineOf(recordedInvite('claude'))).toBe(share['claude']);
      expect(pairing.shareLineOf(recordedInvite('*'))).toBe(share['*']);
      // Nothing rewrites a stored `*` or `claude` row: the store reads them back as written.
      const two = parentStep('2 sessionInScope');
      const sessions = Object.keys(two['every'] as Record<string, boolean>);
      expect(sessions.length).toBe(11);
      for (const [name, agent] of [
        ['every', '*'],
        ['claude', 'claude']
      ] as const) {
        const recorded = two[name] as Record<string, boolean>;
        const scope = scopeOf(agent);
        for (const id of sessions) {
          expect(scopeMod.sessionInScope(RECORDER_SESSIONS[id] as Session, scope), `${name} ${id}`).toBe(recorded[id]);
        }
      }
    });
  });
});

/** Step 2's eleven sessions of the recorder, by id. */
const RECORDER_SESSIONS: Record<string, Session> = Object.fromEntries(
  [
    S('s-claude-p1', 'claude', P1),
    S('s-codex-p1', 'codex', P1),
    S('s-gemini-p1', 'gemini', P1),
    S('s-shell-p1', 'shell', P1),
    S('s-shell2-p1', 'shell', P1),
    S('s-shell-p2', 'shell', P2),
    S('s-shell-far', 'shell', P1, { machine: { id: 'm1', label: 'far' } }),
    S('s-shell-gone', 'shell', P1, { machineGone: true }),
    S('s-overlay-p1', 'p3801-overlay-only', P1),
    S('s-ide-p1', 'cursoride', P1),
    S('s-newlit-p1', '*+shell', P1)
  ].map((s) => [s.id, s])
);

// ---------------------------------------------------------------------------
// S5 — the draft and the join
// ---------------------------------------------------------------------------

describe('S5: the draft and the join', () => {
  it('S5: a Sessions draft reaches shells, an Orchestrator draft is Claude Code’s; a stored `*` or `claude` invite joins as itself', () => {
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
    expect(sessions.invite.agent).toBe('*+shell');
    expect(sessions.invite.routes).toEqual(scopeRoutesFor('read'));
    const orch = invites.draft(P1, 'p1', 'orchestrator');
    if (!('draft' in orch)) throw new Error(orch.refusal);
    expect(orch.invite.agent).toBe('claude');
    invites.dropDraft();
    const presented = recordedRows().joiner;
    expect(pairing.joinedDeviceOf(presented, sessions.invite).scope?.agent).toBe('*+shell');
    expect(pairing.joinedDeviceOf(presented, { ...sessions.invite, agent: '*' }).scope?.agent).toBe('*');
    expect(pairing.joinedDeviceOf(presented, { ...sessions.invite, agent: 'claude' }).scope?.agent).toBe('claude');
    expect(pairing.joinedDeviceOf(presented, orch.invite).scope?.agent).toBe('claude');
    // The join check holds each literal's honest join, and the stored invite's reader reads it back.
    for (const agent of ['claude', '*', '*+shell'] as const) {
      const rows = recordedRows();
      const invite = recordedInvite(agent);
      const base: PocketExecutionFields = { ...pairing.EMPTY_POCKET_FIELDS, routes: ALL, phones: [rows.phone] };
      const device = pairing.joinedDeviceOf(rows.joiner, invite);
      expect(pairing.isPocketFulfilment({ ...base, invites: [invite] }, { ...base, invites: [], phones: [rows.phone, device] }, invite, device), agent).toBe(true);
      expect(pairing.pocketInviteOf(storedInvite(agent))?.agent, agent).toBe(agent);
    }
  });
});

// ---------------------------------------------------------------------------
// S6 — the one subtraction, and its direction
// ---------------------------------------------------------------------------

describe('S6: shells taken away is a subtraction; nothing else about the agent is', () => {
  it('S6: `*+shell` to `*` of one Mac is one; the reverse, to Claude Code, two Macs at once and any other field moved are not', () => {
    const row = (id: string, scope: PocketDeviceScope): PocketPhoneFields =>
      ({ id, label: `Mac ${id[0] ?? ''}`, signingKey: `s${id}`, exchangeKey: `x${id}`, clientKey: `c${id}`, pushToken: '', pushEnvironment: '', scope }) as PocketPhoneFields;
    const A = 'e'.repeat(32);
    const B = 'f'.repeat(32);
    const base = { ...pairing.EMPTY_POCKET_FIELDS, routes: [...POCKET_ROUTE_IDS] };
    const door = (...phones: PocketPhoneFields[]): PocketExecutionFields => ({ ...base, phones });
    const shells = scopeOf('*+shell');
    // The one composer: the scope with its shells taken, every other key the same; any other scope as it is.
    expect(scopeMod.shellsTakenFrom(shells)).toEqual({ ...shells, agent: '*' });
    expect(scopeMod.shellsTakenFrom(scopeOf('*'))).toEqual(scopeOf('*'));
    expect(scopeMod.shellsTakenFrom(scopeOf('claude'))).toEqual(scopeOf('claude'));
    expect(scopeMod.shellsTakenFrom(scopeOf('*+shell', 'read-write'))).toEqual({ ...scopeOf('*+shell', 'read-write'), agent: '*' });
    // (c): one.
    expect(pairing.isPocketSubtraction(door(row(A, shells)), door(row(A, scopeOf('*'))))).toBe(true);
    expect(pairing.isPocketSubtraction(door(row(A, scopeOf('*+shell', 'read-write'))), door(row(A, scopeOf('*', 'read-write'))))).toBe(true);
    // Never the reverse, never to or from Claude Code.
    expect(pairing.isPocketSubtraction(door(row(A, scopeOf('*'))), door(row(A, shells)))).toBe(false);
    expect(pairing.isPocketSubtraction(door(row(A, shells)), door(row(A, scopeOf('claude'))))).toBe(false);
    expect(pairing.isPocketSubtraction(door(row(A, scopeOf('claude'))), door(row(A, shells)))).toBe(false);
    // Phase 380's `*` to `claude` stays not one.
    expect(pairing.isPocketSubtraction(door(row(A, scopeOf('*'))), door(row(A, scopeOf('claude'))))).toBe(false);
    // Two Macs at once is not one.
    expect(pairing.isPocketSubtraction(door(row(A, shells), row(B, shells)), door(row(A, scopeOf('*')), row(B, scopeOf('*'))))).toBe(false);
    // Another field moved beside it is not one: the folder, the level, the label, the alerts.
    expect(pairing.isPocketSubtraction(door(row(A, shells)), door(row(A, scopeOf('*', 'read', { project: P2 }))))).toBe(false);
    expect(pairing.isPocketSubtraction(door(row(A, shells)), door(row(A, scopeOf('*', 'read-write'))))).toBe(false);
    expect(pairing.isPocketSubtraction(door(row(A, shells)), door({ ...row(A, scopeOf('*')), label: 'renamed' }))).toBe(false);
    expect(pairing.isPocketSubtraction(door(row(A, shells)), { ...door(row(A, scopeOf('*'))), routes: [...base.routes, 'probe'] })).toBe(false);
    // A lowering of a `*+shell` Mac keeps its shells, and is still a subtraction.
    const rw = scopeOf('*+shell', 'read-write');
    expect(scopeMod.loweredScopeOf(rw).agent).toBe('*+shell');
    expect(scopeMod.raisedScopeOf(shells).agent).toBe('*+shell');
    expect(pairing.isPocketSubtraction(door(row(A, rw)), door(row(A, scopeMod.loweredScopeOf(rw))))).toBe(true);
    // A lowering that also took the shells is neither shape.
    expect(pairing.isPocketSubtraction(door(row(A, rw)), door(row(A, scopeOf('*'))))).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// S7 — the store a downgrade reads
// ---------------------------------------------------------------------------

describe('S7: the store, at this tree', () => {
  it('S7: a `*+shell` Mac and invite are written and read back whole; 0.122.0’s reading of that store hashes apart from it', () => {
    const identity = pairing.newIdentity();
    const rows = recordedRows();
    const orchShell = { ...rows.joiner, label: 'mac-orch-shell', scope: rawScope('*+shell', { invite: 'e'.repeat(32), routes: [...scopeRoutesFor('read', 'orchestrator')] }) };
    const store = {
      identity: identity.sealed,
      phones: [rows.phone, rows.claude, rows.every, rows.shell, orchShell],
      publicPort: 8443,
      tailnetFacts: null,
      bindAtLaunch: false,
      enabled: false,
      pushAlerts: false,
      deadPushTokens: [],
      nameConfirmed: null,
      allowedRoutes: null,
      invites: [storedInvite('*+shell')]
    } as unknown as PocketStore;
    expect(pairing.writePocketStore(store)).toBe(true);
    warns.length = 0;
    const read = pairing.readPocketStore().store;
    expect((read?.phones ?? []).map((p) => `${p.label}${p.scope === undefined ? '' : `:${p.scope.agent}`}`)).toEqual([
      'phone',
      'mac-claude:claude',
      'mac-every:*',
      'mac-shell:*+shell'
    ]);
    // An Orchestrator row claiming shells is dropped whole, as 380's `*` one is.
    expect(warns).toEqual(['a held device row was dropped: scope']);
    expect((read?.invites ?? []).map((i) => i.agent)).toEqual(['*+shell']);
    // The hash this tree records over the store with the new row is the one 0.122.0 hashed for the same
    // fields (the tuple did not change shape), and what 0.122.0 READS BACK from it is the store WITHOUT that
    // row: a different hash, so a downgrade reads `changed` and asks one Allow (D7).
    const five = parentStep('5 hash');
    const base: PocketExecutionFields = { ...pairing.EMPTY_POCKET_FIELDS, routes: ALL, phones: [rows.phone, rows.claude] };
    const withShell: PocketExecutionFields = { ...base, phones: [rows.phone, rows.claude, rows.every, rows.shell] };
    expect(pairing.pocketExecutionHash(withShell)).toBe(five['withShellRow']);
    expect(five['readsBack']).toBe(five['withEvery']);
    expect(pairing.pocketExecutionHash(withShell)).not.toBe(five['readsBack']);
    // And the parent's reader refused the new literal, for a scope and an invite.
    expect((parentStep('1 scope reader')['reader'] as Record<string, string>)['*+shell']).toBe('null');
    expect((parentStep('6 invites and joins')['inviteReader'] as Record<string, string>)['*+shell']).toBe('null');
  });
});

// ---------------------------------------------------------------------------
// S8 — the reach
// ---------------------------------------------------------------------------

describe('S8: the reach', () => {
  it('S8: under `*+shell` the 13 launchable agents and the folder’s shells on this Mac are inside, and nothing else; `*` and `claude` answer as 0.122.0', () => {
    const shells = scopeOf('*+shell');
    const every = scopeOf('*');
    const claude = scopeOf('claude');
    expect(LAUNCHABLE_AGENT_IDS.length).toBe(13);
    for (const id of LAUNCHABLE_AGENT_IDS) {
      expect(scopeMod.sessionInScope(S(`s-${id}`, id, P1), shells), id).toBe(true);
      expect(scopeMod.sessionInScope(S(`s-${id}`, id, P1), every), id).toBe(true);
      expect(scopeMod.sessionInScope(S(`s-${id}`, id, P1), claude), id).toBe(id === 'claude');
    }
    for (const id of ['s-shell-p1', 's-shell2-p1']) {
      const s = RECORDER_SESSIONS[id] as Session;
      expect(scopeMod.sessionInScope(s, shells), id).toBe(true);
      expect(scopeMod.sessionInScope(s, every), id).toBe(false);
      expect(scopeMod.sessionInScope(s, claude), id).toBe(false);
    }
    const outside: [string, Session][] = [
      ['a shell in another folder', S('s-shell-p2', 'shell', P2)],
      ['a shell on another machine, in the folder’s path', S('s-shell-far', 'shell', P1, { machine: { id: 'm1', label: 'far' } })],
      ['a shell on a gone machine', S('s-shell-gone', 'shell', P1, { machineGone: true })],
      ['a shell in a folder with a trailing slash', S('s-shell-slash', 'shell', `${P1}/`)],
      ['a shell in a decomposed folder', S('s-shell-nfd', 'shell', '/Users/someone/p1́')],
      ['SHELL', S('s-SHELL', 'SHELL', P1)],
      ['Shell', S('s-Shell', 'Shell', P1)],
      ['a session whose agent is the new literal', S('s-newlit', '*+shell', P1)],
      ['a session whose agent is `*`', S('s-star', '*', P1)],
      ['an overlay-only id', S('s-overlay', 'p3801-overlay-only', P1)],
      ['Cursor IDE', S('s-cide', 'cursoride', P1)],
      ['Copilot IDE', S('s-pide', 'copilotide', P1)],
      ['an agent in another folder', S('s-codex-p2', 'codex', P2)],
      ['an agent on another machine', S('s-codex-far', 'codex', P1, { machine: { id: 'm1', label: 'far' } })]
    ];
    for (const [what, s] of outside) {
      expect(scopeMod.sessionInScope(s, shells), what).toBe(false);
      expect(scopeMod.sessionInScope(s, every), what).toBe(false);
      expect(scopeMod.sessionInScope(s, claude), what).toBe(false);
    }
  });
});

// ---------------------------------------------------------------------------
// S9 — the door's reads and writes over a held device that reaches shells
// ---------------------------------------------------------------------------

const WORLD: Session[] = [
  S('s-claude-p1', 'claude', P1),
  S('s-codex-p1', 'codex', P1),
  S('s-gemini-p1', 'gemini', P1, { status: 'needs_input' }),
  S('s-shell-p1', 'shell', P1),
  S('s-shell2-p1', 'shell', P1),
  S('s-shell-p2', 'shell', P2),
  S('s-shell-far', 'shell', P1, { machine: { id: 'm1', label: 'far' } }),
  S('s-shell-gone', 'shell', P1, { machineGone: true }),
  S('s-codex-p2', 'codex', P2)
];

/** Reading the screen for a reply is a failure here: a shell's offer must be decided before any read. */
const noRead = (): never => {
  throw new Error('a reply read was asked');
};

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
  // The SHIPPING reply reader, whose capture and turn reads throw here: a shell gets the empty offer first.
  replyOffer: (session: Session, drawn: Parameters<typeof replyOffer>[1]) =>
    replyOffer(session, drawn, {
      tmuxIdOf: () => '$1',
      turns: { current: noRead },
      capture: noRead,
      exec: noRead
    } as unknown as Parameters<typeof replyOffer>[2]),
  now: () => NOW
} as unknown as PocketFacts;

function routesFor(scope: PocketDeviceScope) {
  return createDeviceRoutes({
    facts: FACTS,
    device: (id: string) => (id === 'held' ? { scope } : id === 'phone' ? { scope: undefined } : null),
    served: (id: string) => (id === 'held' ? scopeMod.servedForDevice(ALL, scope) : ALL)
  });
}

const QUERY = new URLSearchParams('show=all&group=project&sort=recent');
const INSIDE = ['s-claude-p1', 's-codex-p1', 's-gemini-p1', 's-shell-p1', 's-shell2-p1'];
const OUTSIDE = ['s-shell-p2', 's-shell-far', 's-shell-gone', 's-codex-p2'];

describe('S9: one reach, read and write', () => {
  it('S9: a held `*+shell` device lists and reads its folder’s shells, each row’s agent last, and is the id nobody has for every other shell', async () => {
    const routes = routesFor(scopeOf('*+shell', 'read-write'));
    const held = routes.sessions(QUERY, 'held');
    expect(held?.rows.map((r) => r.sessionId).sort()).toEqual([...INSIDE].sort());
    for (const row of held?.rows ?? []) {
      expect(Object.keys(row).at(-1), row.sessionId).toBe('agent');
      expect(row.agent, row.sessionId).toBe(WORLD.find((s) => s.id === row.sessionId)?.agent);
    }
    for (const id of INSIDE) expect((await routes.session(id, 'held'))?.session.sessionId, id).toBe(id);
    for (const id of ['s-shell-p1', 's-shell2-p1']) {
      const page = await routes.session(id, 'held');
      expect(page?.session.agent, id).toBe('shell');
      // A shell's page offers no press and no message.
      const reply = page?.session.reply;
      expect(reply === undefined || (reply.pressable.length === 0 && reply.question === null && reply.canSay === false), id).toBe(true);
    }
    for (const id of OUTSIDE) expect(await routes.session(id, 'held'), id).toBeNull();
    // An `agent=shell` query lists the folder's shells alone.
    const asked = routes.sessions(new URLSearchParams('show=all&group=project&sort=recent&agent=shell'), 'held');
    expect(asked?.rows.map((r) => r.sessionId).sort()).toEqual(['s-shell-p1', 's-shell2-p1']);
    // A `*` device over the same world lists no shell, as at 0.122.0, and `agent=shell` adds nothing.
    const star = routesFor(scopeOf('*'));
    expect(star.sessions(QUERY, 'held')?.rows.map((r) => r.sessionId).sort()).toEqual(['s-claude-p1', 's-codex-p1', 's-gemini-p1']);
    expect(star.sessions(new URLSearchParams('show=all&group=project&sort=recent&agent=shell'), 'held')?.rows ?? []).toEqual([]);
    for (const id of ['s-shell-p1', 's-shell2-p1']) expect(await star.session(id, 'held'), id).toBeNull();
    // A phone over the same world reaches every session, shells included, with no agent on a row.
    const phone = routes.sessions(QUERY, 'phone');
    expect(phone?.rows.length).toBe(WORLD.length);
    expect((phone?.rows ?? []).some((r) => 'agent' in r)).toBe(false);
  });

  it('S9b: keys and paste act once each on a folder shell’s real id; the three shells outside are handed `""`; the press and the message on a shell are the gate’s own refusal', async () => {
    const handed: string[] = [];
    const record = (verb: string) => async (i: { sessionId: string }) => (handed.push(`${verb} ${i.sessionId}`), { outcome: 'done' });
    const writes = {
      end: record('end'),
      choose: record('choose'),
      say: record('say'),
      keys: record('keys'),
      start: record('start'),
      remove: record('remove'),
      paste: record('paste'),
      rename: record('rename')
    } as unknown as PocketWrites;
    const scope = scopeOf('*+shell', 'read-write');
    const sees = (sessionId: string): boolean => WORLD.some((s) => s.id === sessionId && scopeMod.sessionInScope(s, scope));
    const scoped = scopedPocketWrites(writes, sees);
    for (const id of ['s-shell-p1', ...OUTSIDE.filter((id) => id !== 's-codex-p2')]) {
      await scoped.keys({ sessionId: id, keys: [], turn: 't', dialog: null }, () => true);
      await scoped.paste({ sessionId: id, text: 'x', turn: 't', dialog: null }, () => true);
    }
    expect(handed).toEqual([
      'keys s-shell-p1',
      'paste s-shell-p1',
      `keys ${POCKET_NO_SESSION}`,
      `paste ${POCKET_NO_SESSION}`,
      `keys ${POCKET_NO_SESSION}`,
      `paste ${POCKET_NO_SESSION}`,
      `keys ${POCKET_NO_SESSION}`,
      `paste ${POCKET_NO_SESSION}`
    ]);
    // The press and the message: the verb is reached with the shell's real id, and the verb's gate refuses it.
    const shell = WORLD.find((s) => s.id === 's-shell-p1');
    expect(replyGate({ ...shell, status: 'needs_input' } as Session, 'press', '$1')).toBe('unpressable');
    expect(replyGate(shell, 'say', '$1')).toBe('unsayable');
  });
});
