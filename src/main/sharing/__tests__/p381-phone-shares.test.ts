/**
 * HIS PHONE, SHOWN THE PROJECTS HIS MAC JOINED (Phase 381, build/p381/SPEC.md
 * §8.1 rows J1 to J16).
 *
 * THE WORLD. The OWNER's door is the shipping listener in this process
 * (`bind.startPocketDoor` over `inProcessDoor`: real TLS 1.3, real mutual
 * certificates), a PROXY v2 forwarder written here in Funnel's place, the
 * shipping `createPocketHandler`, `PocketRequestVerifier`,
 * `createPocketWriteHandler`, `createDeviceRoutes` and the shipping
 * `PocketInvites`. Its sessions sit in invented folders: a waiting Claude Code,
 * a shell and a Codex in `/Users/someone/p1`, a Claude Code in `p2`. Its screen
 * fact holds a poll until that session's revision moves, as the Mac's watcher
 * does. THE JOINING MAC is the shipping `../sessions.ts` and `../client.ts`,
 * joined through the shipping slot over the forwarder by the harness dial, and
 * its door is composed as `src/main/capabilities.ts` and `../../pocket/ipc.ts`
 * compose it: `withoutSharedFacts`, `createPhoneShares`, `createDeviceRoutes`
 * with `phoneShared`, the shipping write path with a phone's and a held
 * device's writes, and the read switch. Requests are handed to that handler
 * with the signature taken as verified, as `build/p381/joiner-phone-at.mts`
 * does. The relay's bounds (J10 to J12) are driven over a stand-in resolver;
 * an Orchestrator join (J15) over the shipping `../sessions.ts` with a stored
 * record and a client stand-in. Nothing here starts a process or reaches past
 * loopback.
 */

import { mkdtempSync, rmSync } from 'node:fs';
import { connect, createServer, type Server, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import type { Session } from '@shared/types';

let userData = '';
const MARKER = '--tortie-p381-phone-shares--';

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(`${MARKER}${text}`, 'utf8'),
    decryptString: (buf: Buffer) => {
      const text = buf.toString('utf8');
      if (!text.startsWith(MARKER)) throw new Error('not ours');
      return text.slice(MARKER.length);
    }
  },
  BrowserWindow: { getAllWindows: () => [] }
}));

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const quiet = (): void => undefined;
  return { ...real, getLog: () => ({ error: quiet, warn: quiet, info: quiet, debug: quiet }) };
});

userData = mkdtempSync(join(tmpdir(), 'p381-phone-shares-'));

const tls = await import('../../pocket/tls');
const bind = await import('../../pocket/bind');
const { inProcessDoor } = await import('../../pocket/door/in-process');
const { createPocketHandler } = await import('../../pocket/server');
const writesMod = await import('../../pocket/writes');
const { createDeviceRoutes } = await import('../../pocket/device-routes');
const { scopedPocketWrites, POCKET_NO_SESSION } = await import('../../pocket/device-writes');
const scopeMod = await import('../../pocket/device-scope');
const pairing = await import('../../pocket/pairing');
const { PocketInvites } = await import('../../pocket/invites');
const { POCKET_ROUTES } = await import('../../pocket/door/table');
const { createPocketRoutes } = await import('../../pocket/routes');
const { statusVisual } = await import('@shared/status-words');
const { pasteJoinLink, resetJoinLinkSlotForTests } = await import('../arrival');
const sessions = await import('../sessions');
const shares = await import('../phone-shares');
const clientMod = await import('../client');

type PocketFacts = import('../../pocket/routes').PocketFacts;
type PocketWrites = import('../../pocket/routes').PocketWrites;
type PocketStore = import('../../pocket/pairing').PocketStore;
type PocketExecutionFields = import('../../pocket/pairing').PocketExecutionFields;
type PocketPhoneFields = import('../../pocket/pairing').PocketPhoneFields;
type PocketScreenAnswer = import('@shared/ipc/pocket').PocketScreenAnswer;
type PhoneShareTarget = import('../phone-shares').PhoneShareTarget;

const NAME = 'mac.tail00000.ts.net';
const PORT = 10000;
const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const NOW = 1_800_000_000_000;
const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];

const S = (id: string, agent: string, project: string, status = 'idle'): Session =>
  ({ id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath: project, cwd: project, agent, status, createdAt: NOW - 3_600_000 }) as Session;
const OWNER_SESSIONS = [S('s-claude-p1', 'claude', P1, 'needs_input'), S('s-shell-p1', 'shell', P1), S('s-codex-p1', 'codex', P1), S('s-claude-p2', 'claude', P2)];
const SCREEN = {
  cols: 20,
  rows: 2,
  cursor: { x: 2, y: 1, visible: true },
  alternate: false,
  ground: '#131417',
  ink: '#d8dbe2',
  caret: '#e8eaed',
  styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
  lines: [[{ text: 'hello', style: 0, cells: 5 }], [{ text: '> ', style: 0, cells: 2 }]],
  turn: '0381038103810381-0',
  asking: false,
  dialog: null,
  typable: true,
  paste: true,
  pages: true,
  depth: 3,
  space: '000000000381'
};
const word = (s: Session): { dot: string; label: string } => {
  const w = statusVisual(s.status, s);
  return { dot: w.dot, label: w.label };
};

// ---------------------------------------------------------------------------
// The OWNER's door
// ---------------------------------------------------------------------------

/** Each owner session's screen revision; a change wakes the polls held on it (J9). */
const revisions = new Map<string, number>(OWNER_SESSIONS.map((s) => [s.id, 1]));
const wakers = new Set<() => void>();
const revOf = (id: string): string => (revisions.get(id) ?? 0).toString(16).padStart(12, '0');
function changeScreen(id: string): void {
  revisions.set(id, (revisions.get(id) ?? 0) + 1);
  for (const wake of [...wakers]) wake();
}
/** Every request that reached the owner's door, as `<route> <target or session>`. */
const ownerAsks: string[] = [];
/** Every request the owner's door was handed, by target, before any refusal. */
const ownerSeen: string[] = [];
const writesSeen = (): number => ownerSeen.filter((t) => t.startsWith('/v1/keys') || t.startsWith('/v1/paste') || t.startsWith('/v1/say') || t.startsWith('/v1/choose') || t.startsWith('/v1/end') || t.startsWith('/v1/remove') || t.startsWith('/v1/rename')).length;
/** Every verb the owner's writes reached. */
const ownerWrites: string[] = [];

const ownerFacts = {
  sessions: () => OWNER_SESSIONS,
  projects: () => [
    { id: 'proj-1', path: P1, name: 'p1' },
    { id: 'proj-2', path: P2, name: 'p2' }
  ],
  blockedSince: () => new Map<string, number>([['s-claude-p1', NOW - 60_000]]),
  wakes: () => [],
  activity: (id: string) =>
    id === 's-claude-p1'
      ? {
          question: 'Allow this edit?',
          choice: {
            atChoice: true as const,
            options: [
              { marker: '1', text: 'Yes' },
              { marker: '2', text: 'No' }
            ]
          }
        }
      : undefined,
  statusWord: word,
  agentLabel: (a: string) => (a === 'claude' ? 'Claude Code' : a),
  machineLabel: () => null,
  emptyLine: 'Nothing needs you.',
  catchUp: async () => ({ ask: 'the owner ask', outcome: 'the owner outcome' }),
  lastTurn: async () => ({ answerText: 'the owner last answer', turnCount: 7 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  replyOffer: async () => ({ question: '0381038103810381-0', mark: 'aaaaaaaaaaaa', pressable: ['1', '2'], command: '$ secret', canSay: true }),
  // The watcher's shape: answered at once when `since` is not current, else held until it moves.
  screen: async (s: Session, since: string | null, closing: () => boolean): Promise<PocketScreenAnswer> => {
    const until = Date.now() + 10_000;
    while (since !== null && since === revOf(s.id) && !closing() && Date.now() < until) {
      await new Promise<void>((resolve) => {
        const wake = (): void => {
          clearTimeout(timer);
          wakers.delete(wake);
          resolve();
        };
        const timer = setTimeout(wake, 200);
        wakers.add(wake);
      });
    }
    if (since !== null && since === revOf(s.id)) {
      return { sessionId: s.id, revision: since, at: NOW, unchanged: true, screen: null, why: null, sentence: null };
    }
    return { sessionId: s.id, revision: revOf(s.id), at: NOW, unchanged: false, screen: SCREEN as never, why: null, sentence: null };
  },
  pasteAllowed: () => true,
  now: () => NOW
} as unknown as PocketFacts;

const ownerVerb =
  (verb: string) =>
  async (input: { sessionId: string }): Promise<never> => {
    ownerWrites.push(`${verb} ${input.sessionId}`);
    return (input.sessionId === POCKET_NO_SESSION ? { outcome: 'refused', reason: 'gone', sentence: 'Session not found.' } : { outcome: 'done' }) as never;
  };
const ownerWritesImpl = {
  end: ownerVerb('end'),
  choose: ownerVerb('choose'),
  say: ownerVerb('say'),
  keys: ownerVerb('keys'),
  start: async () => ({ outcome: 'failed', sentence: 'never' }),
  remove: ownerVerb('remove'),
  paste: ownerVerb('paste'),
  rename: ownerVerb('rename')
} as unknown as PocketWrites;

const made = pairing.newIdentity();
let ownerStore: PocketStore = {
  identity: made.sealed,
  phones: [],
  publicPort: PORT,
  tailnetFacts: null,
  bindAtLaunch: true,
  enabled: true,
  pushAlerts: false,
  deadPushTokens: [],
  nameConfirmed: null,
  allowedRoutes: null
} as unknown as PocketStore;
let doorPin: string | null = null;
const fields = (): PocketExecutionFields =>
  ({
    funnelProgram: '/x/tailscale',
    tailnet: 'example.ts.net',
    publicName: NAME,
    publicPort: PORT,
    bindAtLaunch: true,
    routes: [...ALL],
    phones: ownerStore.phones,
    pushAlerts: false,
    invites: (ownerStore.invites ?? []).map((i) => pairing.inviteFieldsOf(i))
  }) as PocketExecutionFields;
const deviceOf = (id: string): PocketPhoneFields | null => ownerStore.phones.find((p) => p.id === id) ?? null;
const servedTo = (id: string): readonly string[] => {
  const d = deviceOf(id);
  return d === null ? [] : scopeMod.servedForDevice([...ALL] as never, d.scope);
};
const pinsOf = () => ownerStore.phones.map((p) => ({ phoneId: p.id, spkiSha256: pairing.clientKeyPinOf(p.clientKey) }));
const invites = new PocketInvites({
  fields,
  identity: () => made.identity,
  store: () => ownerStore,
  writeStore: (next: PocketStore) => {
    ownerStore = next;
    bind.updatePocketDoor({ pins: pinsOf() });
    return true;
  },
  publicKeyPin: () => doorPin,
  issueCertificate: (ck: string) => tls.issueClientCertificate(tls.pocketTlsMaterial()!.key, ck, Date.now()).toString('base64url'),
  now: () => Date.now()
});
const verifier = new pairing.PocketRequestVerifier({ identity: () => made.identity, phones: () => ownerStore.phones });
const ownerRoutes = createDeviceRoutes({
  facts: ownerFacts,
  device: (id: string) => {
    const d = deviceOf(id);
    return d === null ? null : { scope: d.scope };
  },
  served: (id: string) => servedTo(id) as never
});
const ownerHandle = createPocketHandler({
  shuttingDown: () => false,
  routeServed: (id: string) => ALL.includes(id) || id === 'pair',
  deviceServes: (id: string, r: string) => servedTo(id).includes(r),
  pairingWindowOpen: () => invites.alive().length > 0 || invites.reservesAlive(),
  present: (p: never) => invites.present(p),
  verify: (input: never) => {
    const v = verifier.verify(input);
    return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
  },
  stillPaired: (id: string) => deviceOf(id) !== null,
  write: writesMod.createPocketWriteHandler({
    shuttingDown: () => false,
    stillPaired: (id: string) => deviceOf(id) !== null,
    routeServed: () => true,
    device: (id: string) => {
      const d = deviceOf(id);
      if (d === null) return writesMod.NO_WRITE_DEVICE;
      if (d.scope === undefined) return writesMod.phoneWriteDevice(ownerWritesImpl);
      const scope = d.scope;
      const sees = (sid: string): boolean => OWNER_SESSIONS.some((s) => s.id === sid && scopeMod.sessionInScope(s, scope));
      ownerAsks.push('write');
      return { writes: scopedPocketWrites(ownerWritesImpl, sees), sees, serves: (r: string) => servedTo(id).includes(r as never) };
    }
  } as never),
  answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId: string) => {
    ownerAsks.push(`${route.id} ${query.get('id') ?? ''}`);
    switch (route.id) {
      case 'sessions':
        return ownerRoutes.sessions(query, phoneId);
      case 'screen':
        return await ownerRoutes.screen(query, closing, phoneId);
      case 'session': {
        const id = query.get('id');
        // J17: the owner answers one session's page slowly, as a large transcript would.
        if (id !== null && id === slowPage.id && slowPage.ms > 0) await new Promise((r) => setTimeout(r, slowPage.ms));
        return id === null ? null : await ownerRoutes.session(id, phoneId);
      }
      default:
        return null;
    }
  }
} as never);
/** J17 (the fix round): which owner session's page the owner answers slowly, and how slowly. */
const slowPage = { id: '', ms: 0 };

// ---------------------------------------------------------------------------
// The JOINING Mac's door, composed as capabilities.ts and ipc.ts compose it
// ---------------------------------------------------------------------------

const OWN = '/Users/joiner/own';
const JOINER_OWN = [S('j-own', 'claude', OWN, 'needs_input'), S('j-own-shell', 'shell', OWN)];
const joinerWrites: string[] = [];
const joinerVerb =
  (verb: string) =>
  async (input: { sessionId: string }): Promise<never> => {
    joinerWrites.push(`${verb} ${input.sessionId}`);
    return (joinerRaw.sessions().some((s) => s.id === input.sessionId) ? { outcome: 'done' } : { outcome: 'refused', reason: 'gone', sentence: 'Session not found.' }) as never;
  };
const joinerOwnWrites = {
  end: joinerVerb('end'),
  choose: joinerVerb('choose'),
  say: joinerVerb('say'),
  keys: joinerVerb('keys'),
  start: async () => ({ outcome: 'failed', sentence: 'never' }),
  remove: joinerVerb('remove'),
  paste: joinerVerb('paste'),
  rename: async (input: { sessionId: string }) => {
    joinerWrites.push(`rename ${input.sessionId}`);
    return { outcome: 'refused', reason: 'gone', sentence: 'Session not found.' };
  }
} as unknown as PocketWrites;
const joinerRaw = {
  sessions: (): Session[] => [...JOINER_OWN, ...sessions.sharedSessions()],
  projects: () => [{ id: 'j-proj', path: OWN, name: 'own' }, ...sessions.sharedProjects()],
  blockedSince: () => new Map<string, number>([['j-own', NOW - 120_000]]),
  wakes: () => [],
  activity: () => undefined,
  statusWord: word,
  agentLabel: (a: string) => (a === 'claude' ? 'Claude Code' : a),
  machineLabel: (s: Session) => s.machine?.label ?? null,
  emptyLine: 'Nothing needs you.',
  catchUp: async () => null,
  lastTurn: async () => ({ answerText: null, turnCount: 0 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  endOffer: () => ({ state: 'offered', batch: true }),
  replyOffer: async () => ({ question: null, mark: null, pressable: [], command: null, canSay: false }),
  screen: async (s: Session) => ({ sessionId: s.id, revision: '0000000003a9', at: NOW, unchanged: false, screen: SCREEN as never, why: null, sentence: null }),
  scrollback: async (s: Session) => ({ sessionId: s.id, at: NOW, from: 0, depth: 3, wrap: 20, space: '000000000381', styles: SCREEN.styles, rows: [[{ text: 'line one', style: 0, cells: 8 }]], why: null, sentence: null }),
  removeConfirmOf: () => null,
  pasteAllowed: () => true,
  renameOffer: () => true,
  renames: () => true,
  now: () => NOW
} as unknown as PocketFacts;
const base = sessions.withoutSharedFacts(joinerRaw);
const phoneShares = shares.createPhoneShares({ facts: base, writes: joinerOwnWrites });
const PHONE = 'phone-of-the-joiner';
const HELD = 'device-held-to-own';
const heldScope = { project: OWN, level: 'read-write', agent: 'claude' } as never;
const joinerRoutes = createDeviceRoutes({
  facts: base,
  phoneShared: phoneShares,
  device: (id: string) => (id === PHONE ? { scope: undefined } : id === HELD ? { scope: heldScope } : null),
  served: (id: string) => (id === PHONE || id === HELD ? (ALL as never) : [])
});
const joinerHandle = createPocketHandler({
  shuttingDown: () => false,
  routeServed: (id: string) => ALL.includes(id) || id === 'pair',
  deviceServes: (id: string, r: string) => (id === PHONE || id === HELD) && ALL.includes(r),
  pairingWindowOpen: () => false,
  present: () => null,
  verify: (input: { channel: string | null }) => ({ ok: true, phoneId: input.channel ?? PHONE }),
  stillPaired: (id: string) => id === PHONE || id === HELD,
  write: writesMod.createPocketWriteHandler({
    shuttingDown: () => false,
    stillPaired: (id: string) => id === PHONE || id === HELD,
    routeServed: () => true,
    device: (id: string) => {
      if (id === PHONE) return writesMod.phoneWriteDevice(phoneShares.writes);
      if (id !== HELD) return writesMod.NO_WRITE_DEVICE;
      const sees = (sid: string): boolean => base.sessions().some((s) => s.id === sid && scopeMod.sessionInScope(s, heldScope));
      return { writes: scopedPocketWrites(joinerOwnWrites, sees), sees, serves: () => true };
    },
    now: () => NOW
  } as never),
  answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId: string) => {
    switch (route.id) {
      case 'blocked':
        return joinerRoutes.blocked(query, phoneId);
      case 'session': {
        const id = query.get('id');
        return id === null ? null : await joinerRoutes.session(id, phoneId);
      }
      case 'turns': {
        const id = query.get('id');
        return id === null ? null : await joinerRoutes.turns(id, { limit: query.get('limit'), from: query.get('from'), to: query.get('to') }, phoneId);
      }
      case 'sessions':
        return joinerRoutes.sessions(query, phoneId);
      case 'screen':
        return await joinerRoutes.screen(query, closing, phoneId);
      case 'scrollback':
        return await joinerRoutes.scrollback(query, closing, phoneId);
      default:
        return null;
    }
  }
} as never);

const routeOfPath = (path: string): string | null => {
  for (const r of POCKET_ROUTES as unknown as { id: string; path?: string }[]) if ((r.path ?? `/v1/${r.id}`) === path) return r.id;
  return null;
};
const DOOR = { stopping: () => false };
interface Asked {
  status: number;
  body: Record<string, unknown> | null;
  text: string;
}
async function ask(method: string, target: string, body = '', who = PHONE): Promise<Asked> {
  const route = routeOfPath(target.split('?')[0]!);
  if (route === null) throw new Error(`no route ${target}`);
  const request = {
    route,
    method,
    target,
    headers: { timestamp: '0', nonce: '0', signature: '0', bodySha256: '0' },
    body: Buffer.from(body, 'utf8'),
    channel: who
  };
  const answer = (await (joinerHandle as (r: unknown, d: unknown) => Promise<{ status: number; body: Buffer | null }>)(request, DOOR)) ?? null;
  const text = answer.body === null ? '' : String(answer.body);
  return { status: answer.status, body: text === '' ? null : (JSON.parse(text) as Record<string, unknown>), text };
}
let writeSeq = 0;
const wid = (): string => (++writeSeq).toString(16).padStart(32, 'c');
const keysBody = (session: string, write = wid()): string =>
  JSON.stringify({ dialog: null, keys: [{ t: 'x' }], session, turn: SCREEN.turn, write });
const writeBodies = (session: string): [string, string][] => [
  ['/v1/keys', keysBody(session)],
  ['/v1/paste', JSON.stringify({ dialog: null, session, text: 'pasted', turn: SCREEN.turn, write: wid() })],
  ['/v1/say', JSON.stringify({ session, text: 'hello', write: wid() })],
  ['/v1/choose', JSON.stringify({ mark: 'aaaaaaaaaaaa', marker: '1', question: '0381038103810381-0', session, write: wid() })]
];
/** An answer body with its echoed write id taken out, to compare two answers to two writes. */
const withoutWrite = (a: Asked): string => JSON.stringify({ ...(a.body ?? {}), write: null });

let forwarder: Server | null = null;
const forwarded = new Set<Socket>();
let joinId = '';
let from = '';
const sid = (owner: string): string => `share:${joinId}:${owner}`;

/** The way back's stand-in (J3): one row, a client that records every call. */
const waybackCalls: string[] = [];
const WAYBACK_ID = 'share:0123456789abcdef:wb-1';
const waybackClient = new Proxy(
  {},
  {
    get: (_t, name) => async () => {
      waybackCalls.push(String(name));
      return null;
    }
  }
);

beforeAll(async () => {
  const drawn0 = pairing.describePocketDoor(fields());
  if (pairing.confirmPocketDoor(fields(), { acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: drawn0.lines, hashRead: drawn0.hash }) === null) {
    throw new Error('the door could not be confirmed');
  }
  const seal = { available: () => true, seal: (t: string) => t, open: (b: unknown) => (typeof b === 'string' ? b : null) };
  const started = await bind.startPocketDoor({
    handle: (request: { target?: string; route?: string }, door: unknown) => {
      ownerSeen.push(String(request.target ?? request.route));
      return (ownerHandle as (r: unknown, d: unknown) => unknown)(request, door);
    },
    publicHost: { name: NAME, port: PORT },
    pins: [],
    windowOpen: false,
    routes: [...ALL, 'pair'],
    identity: (o: Record<string, unknown>) => tls.ensureDoorIdentity({ ...o, seal } as never),
    identityPath: join(userData, 'identity.json'),
    spawn: inProcessDoor()
  } as never);
  if (!started.ok) throw new Error(`door: ${started.reason}`);
  doorPin = pairing.spkiPinOf(started.publicKeyFingerprint);
  const header = Buffer.concat([
    Buffer.from('0d0a0d0a000d0a515549540a', 'hex'),
    Buffer.from([0x21, 0x11, 0, 12, 203, 0, 113, 7, 127, 0, 0, 1, 0x30, 0x39, 0x20, 0xfb])
  ]);
  forwarder = createServer((c) => {
    forwarded.add(c);
    c.on('close', () => forwarded.delete(c));
    const d = connect(started.localPort, '127.0.0.1', () => {
      d.write(header);
      c.pipe(d).pipe(c);
    });
    c.on('error', () => d.destroy());
    d.on('error', () => c.destroy());
    c.on('close', () => d.destroy());
    d.on('close', () => c.destroy());
  });
  await new Promise<void>((r) => forwarder!.listen(0, '127.0.0.1', () => r()));
  const fport = (forwarder.address() as { port: number }).port;
  const d = invites.draft(P1, 'p1');
  if (!('draft' in d)) throw new Error(`draft refused: ${d.refusal}`);
  const next = pairing.fieldsWithInvite(fields(), d.invite);
  const drawn = pairing.describePocketDoor(next);
  const done = invites.confirm({ draft: d.draft, linesRead: drawn.lines, hashRead: drawn.hash });
  if (!('link' in done)) throw new Error(`share refused: ${done.refusal}`);
  bind.updatePocketDoor({ windowOpen: true, windowUntil: invites.deadline() ?? Date.now() + 60_000 });
  sessions.resetSharedProjectsForTests();
  sessions.startSharedProjects({ env: () => ({ GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(fport)}` }), label: () => 'Joiner Mac' });
  resetJoinLinkSlotForTests();
  const arrival = pasteJoinLink(done.link);
  if (arrival.refusal !== null) throw new Error(`arrival: ${arrival.refusal}`);
  const end = await sessions.joinShared(arrival.handle);
  if (end.step !== 'done') throw new Error(`join: ${end.step} ${String(end.refusal)}`);
  const joined = sessions.sharedJoins()[0]!;
  joinId = joined.id.slice('share:'.length);
  from = joined.from;
  sessions.setWaybackSessions({
    sessions: () => [{ ...S('wb-1', 'claude', '/Users/joiner/wb'), id: WAYBACK_ID, machine: { id: 'share:0123456789abcdef', label: 'Second Mac', shared: { level: 'read-write' } } } as unknown as Session],
    targetOf: (id: string) => (id === WAYBACK_ID ? { client: waybackClient as never, ownerId: 'wb-1' } : null)
  });
}, 60_000);

afterAll(async () => {
  sessions.resetSharedProjectsForTests();
  for (const c of forwarded) c.destroy();
  await new Promise<void>((r) => (forwarder === null ? r() : forwarder.close(() => r())));
  await bind.stopPocketDoor();
  rmSync(userData, { recursive: true, force: true });
});

const SHOWS = ['active', 'all', 'ended'];
const GROUPS = ['project', 'machine', 'none'];
const SORTS = ['recent', 'oldest', 'name'];

describe('p381 — his phone, shown the projects his Mac joined', () => {
  it('J1 a Sessions join at Read: the word lists its rows under the project and From, marked read, End none, no Rename; blocked holds the waiting one', async () => {
    const answer = await ask('GET', '/v1/sessions?show=all&group=project&sort=recent&with=shared');
    expect(answer.status).toBe(200);
    const body = answer.body as { asked: Record<string, unknown>; rows: Record<string, unknown>[]; groups: Record<string, unknown>[] };
    expect(Object.keys(body.asked)).toEqual(['show', 'group', 'sort', 'agent', 'machine', 'with']);
    expect(body.asked['with']).toBe('shared');
    const joined = body.rows.filter((r) => String(r['sessionId']).startsWith('share:'));
    expect(joined.map((r) => r['sessionId']).sort()).toEqual([sid('s-claude-p1'), sid('s-codex-p1'), sid('s-shell-p1')].sort());
    for (const row of joined) {
      expect(row['machine']).toBe(from);
      expect(row['shared']).toBe('read');
      expect(Object.keys(row).at(-1)).toBe('shared');
      expect(row['end']).toEqual({ state: 'none' });
      expect(row['rename']).toBeUndefined();
      const group = body.groups[row['group'] as number]!;
      expect(group['label']).toBe('p1');
      expect(group['machine']).toBe(from);
      expect(group['shared']).toBe('read');
    }
    for (const row of body.rows.filter((r) => !String(r['sessionId']).startsWith('share:'))) expect(row['shared']).toBeUndefined();
    const blocked = await ask('GET', '/v1/blocked?with=shared');
    const rows = (blocked.body as { rows: Record<string, unknown>[] }).rows;
    const waiting = rows.find((r) => r['sessionId'] === sid('s-claude-p1'));
    expect(waiting?.['shared']).toBe('read');
    expect(waiting?.['question']).toBeNull();
    expect(rows.find((r) => r['sessionId'] === 'j-own')?.['shared']).toBeUndefined();
  }, 30_000);

  it('J2 without the word every answer is the parent composition over the door\'s own facts', async () => {
    const parent = createPocketRoutes(base);
    for (const show of SHOWS) {
      for (const group of GROUPS) {
        for (const sort of SORTS) {
          const target = `/v1/sessions?show=${show}&group=${group}&sort=${sort}`;
          const got = await ask('GET', target);
          expect(got.status === 404 ? 'null' : got.text).toBe(JSON.stringify(parent.sessions(new URLSearchParams(target.split('?')[1]))));
        }
      }
    }
    for (const q of ['', '?with=shared&with=shared', '?with=all', '?WITH=shared', '?with=']) {
      expect((await ask('GET', `/v1/blocked${q}`)).text).toBe(JSON.stringify(parent.blocked()));
    }
    for (const q of ['&with=', '&with=all', '&with=Shared', '&with=shared&with=shared']) {
      expect((await ask('GET', `/v1/sessions?show=all${q}`)).status).toBe(404);
    }
  }, 30_000);

  it('J3 the way back is never listed; its id reads 404 and every write is the unknown id\'s, with no call on its client', async () => {
    const list = await ask('GET', '/v1/sessions?show=all&with=shared');
    expect(JSON.stringify(list.body)).not.toContain('wb-1');
    const blocked = await ask('GET', '/v1/blocked?with=shared');
    expect(JSON.stringify(blocked.body)).not.toContain('wb-1');
    const id = encodeURIComponent(WAYBACK_ID);
    for (const t of [`/v1/session?id=${id}`, `/v1/screen?id=${id}`, `/v1/turns?id=${id}`]) expect((await ask('GET', t)).status).toBe(404);
    const unknown = await ask('POST', '/v1/keys', keysBody('nobody-here'));
    const before = joinerWrites.length;
    for (const [path, body] of writeBodies(WAYBACK_ID)) {
      const a = await ask('POST', path, body);
      expect(a.body?.['outcome']).toBe('refused');
      expect(a.body?.['reason']).toBe('gone');
    }
    expect(withoutWrite(await ask('POST', '/v1/keys', keysBody(WAYBACK_ID)))).toBe(withoutWrite(unknown));
    expect(joinerWrites.slice(before).every((w) => w.endsWith(` ${POCKET_NO_SESSION}`))).toBe(true);
    expect(waybackCalls).toEqual([]);
  }, 30_000);

  it('J4 a made-up owner id under a real join\'s hex: 404 and the unknown id, and nothing asked of the owner', async () => {
    const before = ownerSeen.length;
    const madeUp = sid('nobody');
    for (const t of [`/v1/session?id=${encodeURIComponent(madeUp)}`, `/v1/screen?id=${encodeURIComponent(madeUp)}`]) expect((await ask('GET', t)).status).toBe(404);
    const unknown = await ask('POST', '/v1/keys', keysBody('nobody-here'));
    expect(withoutWrite(await ask('POST', '/v1/keys', keysBody(madeUp)))).toBe(withoutWrite(unknown));
    expect(phoneShares.levelOf(madeUp)).toBeNull();
    expect(ownerSeen.length).toBe(before);
    // The fix round (the attack lens's plant P3): the owner's id is matched EXACTLY, never by a prefix, an
    // extension, its case, another join's hex, a doubled colon, a session outside the share or this Mac's own.
    const nearMisses = [
      sid('s-claude'),
      sid('s-claude-p'),
      sid('s-claude-p1x'),
      sid('s-claude-p1.'),
      sid('S-CLAUDE-P1'),
      `share:${joinId.toUpperCase()}:s-claude-p1`,
      `share:${joinId}::s-claude-p1`,
      `share:0123456789abcdef:s-claude-p1`,
      sid('s-claude-p2'),
      sid('j-own'),
      sid('')
    ];
    for (const id of nearMisses) {
      const q = encodeURIComponent(id);
      for (const t of [`/v1/session?id=${q}`, `/v1/screen?id=${q}`, `/v1/turns?id=${q}`]) expect([id, t, (await ask('GET', t)).status]).toEqual([id, t, 404]);
      expect([id, withoutWrite(await ask('POST', '/v1/keys', keysBody(id)))]).toEqual([id, withoutWrite(unknown)]);
      expect([id, phoneShares.levelOf(id)]).toEqual([id, null]);
    }
    expect(ownerSeen.length).toBe(before);
  }, 30_000);

  it('J5 a held device never reaches the word: sessions 404, blocked its own list, a shared id 404, a write the unknown id, nothing relayed', async () => {
    const before = ownerSeen.length;
    expect((await ask('GET', '/v1/sessions?show=all&with=shared', '', HELD)).status).toBe(404);
    const blocked = await ask('GET', '/v1/blocked?with=shared', '', HELD);
    expect(blocked.status).toBe(200);
    expect(JSON.stringify(blocked.body)).not.toContain('share:');
    expect((await ask('GET', `/v1/session?id=${encodeURIComponent(sid('s-claude-p1'))}`, '', HELD)).status).toBe(404);
    expect((await ask('GET', `/v1/screen?id=${encodeURIComponent(sid('s-claude-p1'))}`, '', HELD)).status).toBe(404);
    const a = await ask('POST', '/v1/keys', keysBody(sid('s-claude-p1')), HELD);
    expect(a.body?.['reason']).toBe('gone');
    expect(ownerSeen.length).toBe(before);
  }, 30_000);

  it('J6 at Read: the screen takes no keys, paste or page; the page offers no reply; writes are refused and send nothing', async () => {
    const id = encodeURIComponent(sid('s-claude-p1'));
    const screen = await ask('GET', `/v1/screen?id=${id}`);
    expect(screen.status).toBe(200);
    const drawn = (screen.body as { screen: Record<string, unknown> }).screen;
    expect(drawn['typable']).toBe(false);
    expect(drawn['paste']).toBeUndefined();
    expect(drawn['pages']).toBeUndefined();
    expect(drawn['lines']).toEqual(SCREEN.lines);
    const page = await ask('GET', `/v1/session?id=${id}`);
    const session = (page.body as { session: Record<string, unknown> }).session;
    expect(session['reply']).toEqual({ question: null, mark: null, pressable: [], command: null, canSay: false });
    expect(session['shared']).toBe('read');
    expect(session['catchUp']).toBeNull();
    expect(session['turnCount']).toBe(0);
    expect(session['question']).toBe('Allow this edit?');
    const turns = await ask('GET', `/v1/turns?id=${id}`);
    expect((turns.body as { note: string }).note).toBe('This session runs on another machine. Its record is there');
    const beforeWrites = ownerWrites.length;
    const beforeAsks = writesSeen();
    for (let i = 0; i < 20; i += 1) {
      const a = await ask('POST', '/v1/keys', keysBody(sid('s-claude-p1')));
      expect(a.body?.['outcome']).toBe('refused');
      expect(a.body?.['reason']).toBe('stopped');
      expect(a.body?.['sentence']).toBe(clientMod.SHARE_WRITE_NOT_TAKEN(from));
    }
    for (const [path, body] of writeBodies(sid('s-claude-p1')).slice(1)) {
      const a = await ask('POST', path, body);
      expect(a.body?.['reason']).toBe('stopped');
    }
    expect(ownerWrites.length).toBe(beforeWrites);
    expect(writesSeen()).toBe(beforeAsks);
  }, 60_000);

  it('J8 End, Remove and Rename on a listed shared id answer the unknown id\'s bytes and reach no owner', async () => {
    const before = ownerWrites.length;
    const beforeAsks = writesSeen();
    const beforeJoiner = joinerWrites.length;
    const id = sid('s-codex-p1');
    for (const [path, extra] of [
      ['/v1/end', { batch: false }],
      ['/v1/remove', {}],
      ['/v1/rename', { name: 'new name' }]
    ] as const) {
      const shared = await ask('POST', path, JSON.stringify({ ...extra, session: id, write: wid() }));
      const nobody = await ask('POST', path, JSON.stringify({ ...extra, session: 'nobody-here', write: wid() }));
      expect(withoutWrite(shared)).toBe(withoutWrite(nobody));
    }
    expect(ownerWrites.length).toBe(before);
    expect(writesSeen()).toBe(beforeAsks);
    // Each reached the joining Mac's own verb as the id nobody has, never as the shared id.
    expect(joinerWrites.slice(beforeJoiner).every((w) => w.endsWith(` ${POCKET_NO_SESSION}`) || w.endsWith(' nobody-here'))).toBe(true);
  }, 30_000);

  it('J7 at Read and write: each write reaches the owner\'s verb once; a replay answers the same bytes with no second send; the page offers the owner\'s choices', async () => {
    const device = ownerStore.phones.find((p) => p.scope !== undefined)!;
    ownerStore = {
      ...ownerStore,
      phones: ownerStore.phones.map((p) => (p.id === device.id ? { ...p, scope: scopeMod.raisedScopeOf(p.scope!) } : p))
    } as PocketStore;
    await sessions.refreshJoinList(`share:${joinId}`);
    expect(phoneShares.levelOf(sid('s-claude-p1'))).toBe('read-write');
    const id = encodeURIComponent(sid('s-claude-p1'));
    const page = await ask('GET', `/v1/session?id=${id}`);
    const session = (page.body as { session: Record<string, unknown> }).session;
    expect(session['reply']).toEqual({ question: '0381038103810381-0', mark: 'aaaaaaaaaaaa', pressable: ['1', '2'], command: null, canSay: true });
    expect(session['shared']).toBe('read-write');
    const screen = await ask('GET', `/v1/screen?id=${id}`);
    const drawn = (screen.body as { screen: Record<string, unknown> }).screen;
    expect(drawn['typable']).toBe(true);
    expect(drawn['paste']).toBe(true);
    const before = ownerWrites.length;
    for (const [path, body] of writeBodies(sid('s-claude-p1'))) {
      const a = await ask('POST', path, body);
      expect(a.body?.['outcome']).toBe('done');
      const again = await ask('POST', path, body);
      expect(again.text).toBe(a.text);
    }
    expect(ownerWrites.slice(before)).toEqual(['keys s-claude-p1', 'paste s-claude-p1', 'say s-claude-p1', 'choose s-claude-p1']);
  }, 60_000);

  it('J9 THE WINDOW: two panes held on A and C take each change no later than with the phone off, plus 250 ms, while the phone reads B', async () => {
    const target = sessions.sharedTargetOf(sid('s-claude-p1'));
    const client = (target as unknown as { client: InstanceType<typeof clientMod.ShareClient> }).client;
    const measure = async (phoneOn: boolean): Promise<number[]> => {
      let stop = false;
      const latencies: number[] = [];
      const changedAt = new Map<string, number>();
      const pane = async (owner: string): Promise<void> => {
        let since: string | null = null;
        while (!stop) {
          const a = await client.screen(owner, since);
          if (a === null) continue;
          if (!a.unchanged && since !== null && a.revision !== since) {
            const at = changedAt.get(`${owner}:${a.revision}`);
            if (at !== undefined) latencies.push(Date.now() - at);
          }
          since = a.revision;
        }
      };
      const phone = async (): Promise<void> => {
        const session = phoneShares.facts.sessions().find((s) => s.id === sid('s-shell-p1'))!;
        let since: string | null = null;
        while (!stop) {
          const a = await phoneShares.facts.screen!(session, since, () => stop);
          since = a.revision;
        }
      };
      const running = [pane('s-claude-p1'), pane('s-codex-p1'), ...(phoneOn ? [phone()] : [])];
      await new Promise((r) => setTimeout(r, 600));
      for (let i = 0; i < 20; i += 1) {
        // Two changes of one pane in a row, then two of the other: a pane that lost its slot waits.
        const owner = Math.floor(i / 2) % 2 === 0 ? 's-claude-p1' : 's-codex-p1';
        changeScreen(owner);
        changedAt.set(`${owner}:${revOf(owner)}`, Date.now());
        await new Promise((r) => setTimeout(r, 300));
      }
      await new Promise((r) => setTimeout(r, 500));
      stop = true;
      for (const id of OWNER_SESSIONS.map((s) => s.id)) changeScreen(id);
      await Promise.all(running);
      return latencies;
    };
    const off = await measure(false);
    const on = await measure(true);
    expect(off.length).toBe(20);
    expect(on.length).toBe(20);
    expect(Math.max(...on)).toBeLessThanOrEqual(Math.max(...off) + 250);
    expect(client.counts().pollsPeak).toBeLessThanOrEqual(2);
  }, 120_000);

  it('J17 THE WINDOW\'S KEYS: never behind a read of his phone the owner answers slowly (the fix round)', async () => {
    // The attack lens's A9: two panes held, his phone reading a third session's page that the owner answers in
    // seconds, and the window's keys waited 7,613 ms for the last line. A read of his phone now begins only while
    // a line stays free for the window, and a window request that would wait cuts it.
    const target = sessions.sharedTargetOf(sid('s-claude-p1'));
    const client = (target as unknown as { client: InstanceType<typeof clientMod.ShareClient> }).client;
    const lines = (client as unknown as { lines: InstanceType<typeof clientMod.DoorLines> }).lines;
    const A = 's-claude-p1';
    const C = 's-codex-p1';
    const B = 's-shell-p1';
    const SLOW_MS = 4_000;
    const pageAsks = (): number => ownerSeen.filter((t) => t === `/v1/session?id=${B}`).length;
    /** The window's two panes, each a held poll that the owner holds while its screen does not move. */
    const holdPanes = (): { stop: () => Promise<void> } => {
      let stop = false;
      const pane = async (owner: string): Promise<void> => {
        let since: string | null = revOf(owner);
        while (!stop) {
          const a = await client.screen(owner, since);
          if (a !== null) since = a.revision;
        }
      };
      const running = [pane(A), pane(C)];
      return {
        stop: async () => {
          stop = true;
          changeScreen(A);
          changeScreen(C);
          await Promise.all(running);
        }
      };
    };
    /** Five of the window's keys into A, each timed. */
    const typeFive = async (): Promise<number[]> => {
      const out: number[] = [];
      for (let i = 0; i < 5; i += 1) {
        const t0 = Date.now();
        const a = await client.keys(A, { keys: [{ t: 'x' }], turn: SCREEN.turn, dialog: null });
        out.push(Date.now() - t0);
        expect(a.outcome).not.toBe('failed');
        await new Promise((r) => setTimeout(r, 60));
      }
      return out;
    };
    const settle = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
    slowPage.id = B;
    slowPage.ms = SLOW_MS;
    try {
      // Today: his phone off.
      const off = holdPanes();
      await settle(400);
      const offFlying = lines.inFlight();
      const offKeys = await typeFive();
      await off.stop();
      await settle(300);

      // His phone asks the page AFTER the window holds its two panes: it waits for room and never reaches the owner.
      const after = holdPanes();
      await settle(400);
      const asksBefore = pageAsks();
      const phoneAfter = phoneShares.facts.refresh!(sid(B));
      await settle(300);
      const afterFlying = lines.inFlight();
      const afterKeys = await typeFive();
      const reachedWhileHeld = pageAsks() - asksBefore;
      expect(lines.inFlight()).toBeLessThanOrEqual(clientMod.SHARE_LINES_MAX);
      slowPage.ms = 0;
      await after.stop();
      await phoneAfter;
      await settle(300);

      // His phone's slow page is IN FLIGHT first; then the window opens its two panes and types: the read is cut.
      slowPage.ms = SLOW_MS;
      const asksFirst = pageAsks();
      const phoneFirst = phoneShares.facts.refresh!(sid(B));
      await settle(300);
      expect(pageAsks() - asksFirst).toBe(1);
      const first = holdPanes();
      await settle(400);
      const firstFlying = lines.inFlight();
      const firstKeys = await typeFive();
      slowPage.ms = 0;
      await first.stop();
      await phoneFirst;

      const worst = (xs: number[]): number => Math.max(...xs);
      // Measured, printed for §As built.
      process.stdout.write(`[J17] in flight before the keys: off ${String(offFlying)} after ${String(afterFlying)} first ${String(firstFlying)}; keys ms off ${JSON.stringify(offKeys)} after ${JSON.stringify(afterKeys)} first ${JSON.stringify(firstKeys)}\n`);
      // The window holds both panes in every phase (the list's own refresh may hold a line beside them); first, his
      // phone's page held the third line until a window request that would wait cut it.
      expect(Math.min(offFlying, afterFlying, firstFlying)).toBeGreaterThanOrEqual(2);
      expect(reachedWhileHeld).toBe(0);
      expect(worst(afterKeys)).toBeLessThanOrEqual(worst(offKeys) + 250);
      // One line's turn, paid once by the first key: the cut line's close the door can see, its grace
      // (SHARE_LINE_GRACE_MS) and a new pinned line (409 ms measured alone at a load of 2.5); never the slow answer.
      expect(worst(firstKeys)).toBeLessThanOrEqual(worst(offKeys) + 1_000);
      expect(firstKeys.slice(1).every((ms) => ms <= worst(offKeys) + 250)).toBe(true);
      expect(worst(firstKeys)).toBeLessThan(SLOW_MS);
    } finally {
      slowPage.id = '';
      slowPage.ms = 0;
    }
  }, 120_000);

  it('J16 the window\'s list is the phone\'s joined rows and the way back, element for element', () => {
    const window = sessions.sharedSessions();
    const phone = sessions.joinSessionsForPhone();
    expect(window.slice(0, phone.length)).toEqual(phone);
    expect(window.slice(phone.length).map((s) => s.id)).toEqual([WAYBACK_ID]);
    expect(sessions.joinProjectsForPhone()).toEqual(sessions.sharedProjects());
  });

  it('J14 a closed tab and a Leave list nothing on the phone and every id answers as nobody\'s', async () => {
    sessions.closeSharedProject(`share:${joinId}`);
    const list = await ask('GET', '/v1/sessions?show=all&with=shared');
    expect(JSON.stringify(list.body)).not.toContain(`share:${joinId}`);
    expect((await ask('GET', `/v1/session?id=${encodeURIComponent(sid('s-claude-p1'))}`)).status).toBe(404);
    const unknown = await ask('POST', '/v1/keys', keysBody('nobody-here'));
    expect(withoutWrite(await ask('POST', '/v1/keys', keysBody(sid('s-claude-p1'))))).toBe(withoutWrite(unknown));
    sessions.leaveSharedProject(`share:${joinId}`);
    expect(sessions.joinSessionsForPhone()).toEqual([]);
    expect(sessions.joinProjectsForPhone()).toEqual([]);
  }, 30_000);
});

// ---------------------------------------------------------------------------
// The relay's bounds, over a stand-in resolver (J10 to J13, J14's door off)
// ---------------------------------------------------------------------------

const STUB_ID = 'share:00000000000000aa:own-1';
const stubSession = { ...S('own-1', 'claude', 'p on mac'), id: STUB_ID, machine: { id: 'share:00000000000000aa', label: 'mac' } } as unknown as Session;
const screenAt = (revision: string): PocketScreenAnswer =>
  ({ sessionId: 'own-1', revision, at: NOW, unchanged: false, screen: SCREEN, why: null, sentence: null }) as unknown as PocketScreenAnswer;

function stubShares(client: Record<string, unknown>, level: 'read' | 'read-write' = 'read-write') {
  const target = (id: string): PhoneShareTarget | null => (id === STUB_ID ? { client: client as never, ownerId: 'own-1', level, from: 'mac' } : null);
  return shares.createPhoneShares({ facts: base, writes: joinerOwnWrites, target });
}

describe('p381 — the relay\'s bounds', () => {
  it('J10 the screen relay holds the phone\'s poll: unchanged at 10 s, a change within a second, reads a second apart, closing at once', async () => {
    vi.useFakeTimers({ now: NOW });
    try {
      const reads: number[] = [];
      let revision = '00000000000a';
      const relay = stubShares({
        screenNow: async () => {
          reads.push(Date.now());
          return screenAt(revision);
        }
      });
      const first = relay.facts.screen!(stubSession, null, () => false);
      await vi.advanceTimersByTimeAsync(10);
      expect((await first).revision).toBe('00000000000a');
      const started = Date.now();
      const held = relay.facts.screen!(stubSession, '00000000000a', () => false);
      await vi.advanceTimersByTimeAsync(11_000);
      const unchanged = await held;
      expect(unchanged.unchanged).toBe(true);
      expect(unchanged.revision).toBe('00000000000a');
      for (let i = 1; i < reads.length; i += 1) expect(reads[i]! - reads[i - 1]!).toBeGreaterThanOrEqual(1_000);
      expect(Date.now() - started).toBeGreaterThanOrEqual(10_000);
      const moving = relay.facts.screen!(stubSession, '00000000000a', () => false);
      await vi.advanceTimersByTimeAsync(300);
      revision = '00000000000b';
      const movedAt = Date.now();
      await vi.advanceTimersByTimeAsync(1_100);
      const moved = await moving;
      expect(moved.revision).toBe('00000000000b');
      expect(reads.at(-1)! - movedAt).toBeLessThanOrEqual(1_000);
      let closing = false;
      const closed = relay.facts.screen!(stubSession, '00000000000b', () => closing);
      await vi.advanceTimersByTimeAsync(1_500);
      closing = true;
      await vi.advanceTimersByTimeAsync(60);
      expect((await closed).unchanged).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  it('J11 an owner that never answers: the screen and the page by 10 s, a write failed by 12 s, all under 15 s, the write sent once', async () => {
    vi.useFakeTimers({ now: NOW });
    try {
      const sent: string[] = [];
      const never = new Promise<never>(() => undefined);
      const relay = stubShares({
        screenNow: () => never,
        session: () => never,
        scrollback: () => never,
        keys: () => {
          sent.push('keys');
          return never;
        }
      });
      const t0 = Date.now();
      const screen = relay.facts.screen!(stubSession, null, () => false);
      const page = relay.facts.refresh!(STUB_ID);
      const write = relay.writes.keys({ sessionId: STUB_ID, keys: [{ t: 'x' }], turn: 't', dialog: null }, () => true);
      let screenAt_ = 0;
      let writeAt = 0;
      void screen.then(() => (screenAt_ = Date.now()));
      void write.then(() => (writeAt = Date.now()));
      await vi.advanceTimersByTimeAsync(15_000);
      expect((await screen).why).toBe('unreachable');
      expect(await page).toBeNull();
      const w = await write;
      expect(w).toEqual({ outcome: 'failed', sentence: clientMod.SHARE_WRITE_NO_ANSWER('mac') });
      expect(screenAt_ - t0).toBeLessThanOrEqual(10_000);
      expect(writeAt - t0).toBeLessThanOrEqual(12_000);
      expect(writeAt - t0).toBeGreaterThanOrEqual(12_000);
      expect(sent).toEqual(['keys']);
      expect(shares.PHONE_SHARE_WRITE_MS).toBeLessThan(15_000);
    } finally {
      vi.useRealTimers();
    }
  });

  it('J12 the cap: fifty reads at once on one join go one at a time, at most four a second', async () => {
    vi.useFakeTimers({ now: NOW });
    try {
      const starts: number[] = [];
      let inFlight = 0;
      let peak = 0;
      const relay = stubShares({
        scrollback: async () => {
          starts.push(Date.now());
          inFlight += 1;
          peak = Math.max(peak, inFlight);
          await new Promise((r) => setTimeout(r, 10));
          inFlight -= 1;
          return null;
        }
      });
      const ask = { from: 0, count: 1, depth: 3, wrap: 20, keep: 'bottom' as const };
      const all = Array.from({ length: 50 }, () => relay.facts.scrollback!(stubSession, ask, () => false));
      await vi.advanceTimersByTimeAsync(11_000);
      await Promise.all(all);
      expect(peak).toBe(1);
      for (let i = 1; i < starts.length; i += 1) expect(starts[i]! - starts[i - 1]!).toBeGreaterThanOrEqual(250);
      expect(starts.length).toBeLessThanOrEqual(41);
    } finally {
      vi.useRealTimers();
    }
  });

  it('J13 a row is listed only when its shared id is one a phone can name', () => {
    expect(shares.isPhoneSessionId(`share:0123456789abcdef:${'4d8f2c1a-9b7e-4c3d-8a21-5e6f7a8b9c02'}`)).toBe(true);
    expect(`share:0123456789abcdef:4d8f2c1a-9b7e-4c3d-8a21-5e6f7a8b9c02`).toHaveLength(59);
    expect(shares.isPhoneSessionId(`share:0123456789abcdef:${'a'.repeat(105)}`)).toBe(true);
    expect(shares.isPhoneSessionId(`share:0123456789abcdef:${'a'.repeat(106)}`)).toBe(false);
    expect(shares.isPhoneSessionId(`share:0123456789abcdef:${'a'.repeat(128)}`)).toBe(false);
    expect(shares.isPhoneSessionId('share:0123456789abcdef:a b')).toBe(false);
  });

  it('J6 (stand-in) at Read the owner\'s offers are narrowed: no keys, paste, page or reply, whatever the owner said', async () => {
    const offered = { question: 'q-1', mark: 'aaaaaaaaaaaa', pressable: ['1'], command: '$ x', canSay: true };
    const page = { session: { sessionId: 'own-1', name: 'n', question: 'Go?', choices: [{ marker: '1', text: 'Yes' }], reply: offered }, at: NOW };
    const read = stubShares({ screenNow: async () => screenAt('00000000000c'), session: async () => page }, 'read');
    const screen = await read.facts.screen!(stubSession, null, () => false);
    expect(screen.screen?.typable).toBe(false);
    expect(screen.screen?.paste).toBeUndefined();
    expect(screen.screen?.pages).toBeUndefined();
    await read.facts.refresh!(STUB_ID);
    expect(read.facts.activity(STUB_ID)?.question).toBe('Go?');
    expect(await read.facts.replyOffer!(stubSession, { question: 'Go?', choices: [{ marker: '1', text: 'Yes' }] })).toEqual({
      question: null,
      mark: null,
      pressable: [],
      command: null,
      canSay: false
    });
    const write = stubShares({ screenNow: async () => screenAt('00000000000c'), session: async () => page }, 'read-write');
    expect((await write.facts.screen!(stubSession, null, () => false)).screen?.typable).toBe(true);
    await write.facts.refresh!(STUB_ID);
    expect(await write.facts.replyOffer!(stubSession, { question: 'Go?', choices: [{ marker: '1', text: 'Yes' }] })).toEqual({ ...offered, command: null });
  });

  it('J14 a door that stops answering: the screen says it cannot be reached, a write that could not be sent says so', async () => {
    const relay = stubShares({
      screenNow: async () => null,
      keys: async () => ({ verb: 'keys', write: 'x', outcome: 'refused', reason: 'unreachable', sentence: clientMod.SHARE_WRITE_NOT_SENT('mac') })
    });
    expect((await relay.facts.screen!(stubSession, null, () => false)).why).toBe('unreachable');
    expect(await relay.writes.keys({ sessionId: STUB_ID, keys: [{ t: 'x' }], turn: 't', dialog: null }, () => true)).toEqual({
      outcome: 'refused',
      reason: 'unreachable',
      sentence: clientMod.SHARE_WRITE_NOT_SENT('mac')
    });
    // An owner reason no reply carries reads `stopped`; `busy` too.
    const odd = stubShares({ say: async () => ({ verb: 'say', write: 'x', outcome: 'refused', reason: 'removed', sentence: 'odd' }) });
    expect(await odd.writes.say({ sessionId: STUB_ID, text: 'x' }, () => true)).toEqual({ outcome: 'refused', reason: 'stopped', sentence: 'odd' });
    // The door's last check failing sends nothing.
    const sent: string[] = [];
    const late = stubShares({ keys: async () => (sent.push('keys'), { verb: 'keys', write: 'x', outcome: 'done', reason: null, sentence: null }) });
    expect((await late.writes.keys({ sessionId: STUB_ID, keys: [{ t: 'x' }], turn: 't', dialog: null }, () => false)).outcome).toBe('refused');
    expect(sent).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// An Orchestrator join (J15), over the shipping sessions.ts with a stored record
// ---------------------------------------------------------------------------

describe('p381 — an Orchestrator join on the phone', () => {
  it('J15 its rows list under the join\'s name with From, marked, and relayed as a Sessions join\'s', async () => {
    sessions.resetSharedProjectsForTests();
    const ORCH = 'abcdefabcdefabcd';
    const LONG_OWNER = 'a'.repeat(128);
    const UUID_OWNER = '4d8f2c1a-9b7e-4c3d-8a21-5e6f7a8b9c02';
    const record = {
      id: ORCH,
      host: NAME,
      port: PORT,
      fp: 'x',
      dk: 'x',
      dx: 'x',
      from: 'Other Mac',
      name: 'team',
      folder: 'team on Other Mac',
      label: 'Joiner Mac',
      open: true,
      joinedAt: NOW,
      device: {},
      orchestrator: { clone: '/Users/joiner/team', give: 'read', setup: null, keysGen: 0 }
    };
    const screenNow = vi.fn(async (owner: string) => screenAt(`0000000000${owner === 'o-1' ? '01' : '02'}`));
    const stub = {
      sessions: async () => ({
        asked: {},
        rows: ['o-1', LONG_OWNER, UUID_OWNER].map((sessionId) => ({ sessionId, name: 'one', group: 0, machine: null, statusDot: 'idle', statusTitle: 'Idle', ageText: null, waiting: false, question: null, end: { state: 'none' } })),
        groups: [{ label: 'team' }],
        level: 'read-write'
      }),
      screenNow,
      close: () => undefined
    };
    sessions.startSharedProjects({
      readStore: () => ({ store: { joins: [record] } as never, sealKnown: true }),
      writeStore: () => true,
      clientOf: () => stub as never
    });
    await sessions.refreshJoinList(ORCH);
    const relay = shares.createPhoneShares({ facts: base, writes: joinerOwnWrites });
    const routes = createDeviceRoutes({
      facts: base,
      phoneShared: relay,
      device: (id: string) => (id === PHONE ? { scope: undefined } : null),
      served: () => ALL as never
    });
    const answer = routes.sessions(new URLSearchParams('show=all&with=shared'), PHONE)!;
    const row = answer.rows.find((r) => r.sessionId === `share:${ORCH}:o-1`)!;
    expect(row).toBeDefined();
    expect(row.machine).toBe('Other Mac');
    expect(row.shared).toBe('read-write');
    expect(answer.groups[row.group]?.label).toBe('team');
    expect(answer.groups[row.group]?.shared).toBe('read-write');
    // J13 (D6): the 151-character shared id is left out; the UUID's 59 is listed.
    expect(sessions.joinSessionsForPhone().map((s) => s.id)).toContain(`share:${ORCH}:${LONG_OWNER}`);
    expect(answer.rows.map((r) => r.sessionId)).not.toContain(`share:${ORCH}:${LONG_OWNER}`);
    expect(answer.rows.map((r) => r.sessionId)).toContain(`share:${ORCH}:${UUID_OWNER}`);
    const screen = await routes.screen(new URLSearchParams(`id=share:${ORCH}:o-1`), () => false, PHONE);
    expect(screen?.revision).toBe('000000000001');
    // The fix round: handed its relay, so it goes by the client's phone read path.
    expect(screenNow).toHaveBeenCalledWith('o-1', expect.objectContaining({ ms: expect.any(Number), stop: expect.any(Function) }));
    sessions.resetSharedProjectsForTests();
  }, 30_000);
});
