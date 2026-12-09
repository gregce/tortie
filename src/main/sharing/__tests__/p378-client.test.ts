/**
 * THE SECOND MAC'S CLIENT, driven against the SHIPPING door on loopback
 * (Phase 378, build/p378/SPEC.md §8.1 rows C1 to C9).
 *
 * THE WORLD IS build/p378/SPEC.md §2.2's. The owner's door is the shipping
 * listener (`bind.startPocketDoor` over `inProcessDoor`: real TLS 1.3, real
 * mutual certificates, real refusals), a PROXY v2 forwarder written here in
 * Funnel's place, the shipping `createPocketHandler`, `PocketRequestVerifier`,
 * `createPocketWriteHandler`, `createDeviceRoutes` over Phase 377's scope, and
 * the shipping `PocketInvites` for Share and the join. Its sessions are three
 * fixed rows in invented folders: a Claude Code and a shell in
 * `/Users/someone/p1`, a Claude Code in `/Users/someone/p2`. The joining Mac is
 * THIS FILE's `../client.ts` and `../sessions.ts`, with a link the shipping
 * `PocketInvites.confirm` composed, read through the shipping slot
 * (`../arrival.ts`), dialling the forwarder by the harness dial (D33).
 *
 * `electron` is mocked with a reversible seal that also records every
 * plaintext the shared store was sealed from, and `../../log` is a recorder, so
 * C7 reads both. C8 and C9 borrow the core's own methods off
 * `GmuxCore.prototype`, as `src/main/sessions/__tests__/p368-attach-size.test.ts`
 * does. Nothing here starts a process, opens a window or reaches past loopback.
 */

import { X509Certificate, createHash, randomBytes } from 'node:crypto';
import { chmodSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { connect, createServer, type Server, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer as createTlsServer } from 'node:tls';
import type { WebContents } from 'electron';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import type { Session } from '@shared/types';

let userData = '';
const MARKER = '--tortie-p378-client--';
/** Every plaintext the shared store was sealed from, in order. */
const sharedPlaintexts: string[] = [];
/** Every log call, by level, with its arguments. */
const logCalls: { level: string; args: unknown[] }[] = [];

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => {
      if (text.startsWith('gmux-shared-v1:')) sharedPlaintexts.push(text.slice('gmux-shared-v1:'.length));
      return Buffer.from(`${MARKER}${text}`, 'utf8');
    },
    decryptString: (buf: Buffer) => {
      const text = buf.toString('utf8');
      if (!text.startsWith(MARKER)) throw new Error('not ours');
      return text.slice(MARKER.length);
    }
  },
  BrowserWindow: { getAllWindows: () => [] }
}));

/** The registrar's handlers by channel, and every broadcast (C2c, C5c, C8d). */
const ipcHandlers = new Map<string, (...args: unknown[]) => unknown>();
const broadcasts: { channel: string; payload: unknown[] }[] = [];

vi.mock('../../typed-ipc', () => ({
  handle: (_ipc: unknown, channel: string, fn: (...args: unknown[]) => unknown) => {
    ipcHandlers.set(channel, fn);
  }
}));

vi.mock('../../typed-events', () => ({
  broadcastEvent: (channel: string, ...payload: unknown[]) => {
    broadcasts.push({ channel, payload });
  },
  sendEvent: () => undefined
}));

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const record =
    (level: string) =>
    (...args: unknown[]): void => {
      logCalls.push({ level, args });
    };
  return {
    ...real,
    getLog: () => ({ error: record('error'), warn: record('warn'), info: record('info'), debug: record('debug') })
  };
});

userData = mkdtempSync(join(tmpdir(), 'p378-client-'));

const tls = await import('../../pocket/tls');
const bind = await import('../../pocket/bind');
const { inProcessDoor } = await import('../../pocket/door/in-process');
const { createPocketHandler } = await import('../../pocket/server');
const writesMod = await import('../../pocket/writes');
const { createDeviceRoutes } = await import('../../pocket/device-routes');
const { scopedPocketWrites } = await import('../../pocket/device-writes');
const scopeMod = await import('../../pocket/device-scope');
const pairing = await import('../../pocket/pairing');
const { PocketInvites } = await import('../../pocket/invites');
const { statusVisual } = await import('@shared/status-words');
const { targetKey, targetOfProject, targetOfSession } = await import('@shared/workspace-target');
const { pasteJoinLink, resetJoinLinkSlotForTests } = await import('../arrival');
const { JOIN_LINK_OWN, JOIN_LINK_SPENT, JOIN_LINK_WRONG_KEY } = await import('../link');
const client = await import('../client');
const sessions = await import('../sessions');
const store = await import('../store');

type PocketStore = import('../../pocket/pairing').PocketStore;
type PocketExecutionFields = import('../../pocket/pairing').PocketExecutionFields;
type PocketPhoneFields = import('../../pocket/pairing').PocketPhoneFields;

const NAME = 'mac.tail00000.ts.net';
const PORT = 10000;
const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'] as const;
type RouteId = (typeof ALL)[number];

const S = (id: string, agent: string, project: string): Session =>
  ({
    id,
    name: `name-${id}`,
    tmuxName: `t-${id}`,
    projectPath: project,
    cwd: project,
    agent,
    status: 'idle',
    createdAt: Date.now() - 3_600_000
  }) as Session;
const OWNER_SESSIONS = [S('s-claude-p1', 'claude', P1), S('s-shell-p1', 'shell', P1), S('s-claude-p2', 'claude', P2)];
const SCREEN = {
  cols: 20,
  rows: 2,
  cursor: { x: 2, y: 1, visible: true },
  alternate: false,
  ground: '#131417',
  ink: '#d8dbe2',
  caret: '#e8eaed',
  styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
  lines: [[{ text: 'hello 漢字', style: 0, cells: 10 }], [{ text: '> ', style: 0, cells: 2 }]],
  turn: '0378037803780378-0',
  asking: false,
  dialog: null,
  typable: true,
  depth: 0,
  space: '000000000378'
};

// ---------------------------------------------------------------------------
// The owner's door
// ---------------------------------------------------------------------------

/** The screen fact's hold: while set, every read waits on it (C4). */
let screenGate: Promise<void> | null = null;
let screensHeld = 0;
let screensHeldPeak = 0;
/** C5b: cut every line the next time the door composes a screen. */
let cutNextScreen = false;
let screensCut = 0;
/** What reached the owner's writes, and a hook run inside `keys` (C5). */
const keysSeen: string[] = [];
let onKeys: (() => void) | null = null;

const facts = {
  sessions: () => OWNER_SESSIONS,
  projects: () => [
    { id: 'proj-1', path: P1, name: 'p1' },
    { id: 'proj-2', path: P2, name: 'p2' }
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
    screensHeld += 1;
    screensHeldPeak = Math.max(screensHeldPeak, screensHeld);
    if (cutNextScreen) {
      // C5b: the line breaks while the door composes the answer.
      cutNextScreen = false;
      screensCut += 1;
      for (const c of forwarded) c.destroy();
    }
    try {
      if (screenGate !== null) await screenGate;
      return { sessionId: s.id, revision: '0000000003a8', at: Date.now(), unchanged: false, screen: SCREEN, why: null, sentence: null };
    } finally {
      screensHeld -= 1;
    }
  }
};

const writes = {
  end: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  choose: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  say: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  keys: async (input: { sessionId: string; keys: unknown }) => {
    keysSeen.push(`${input.sessionId} ${JSON.stringify(input.keys)}`);
    onKeys?.();
    return { outcome: 'done' };
  },
  start: async () => ({ outcome: 'failed', sentence: 'never' }),
  remove: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  paste: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  rename: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never', name: null })
} as unknown as import('../../pocket/routes').PocketWrites;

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
  return d === null ? [] : scopeMod.servedForDevice([...ALL], d.scope);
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
const routes = createDeviceRoutes({
  facts: facts as unknown as import('../../pocket/routes').PocketFacts,
  device: (id: string) => {
    const d = deviceOf(id);
    return d === null ? null : { scope: d.scope };
  },
  served: (id: string) => servedTo(id) as never
});
const writeHandler = writesMod.createPocketWriteHandler({
  shuttingDown: () => false,
  stillPaired: (id: string) => deviceOf(id) !== null,
  routeServed: () => true,
  device: (id: string) => {
    const d = deviceOf(id);
    if (d === null) return writesMod.NO_WRITE_DEVICE;
    if (d.scope === undefined) return writesMod.phoneWriteDevice(writes);
    const scope = d.scope;
    const sees = (sessionId: string): boolean => OWNER_SESSIONS.some((s) => s.id === sessionId && scopeMod.sessionInScope(s, scope));
    return { writes: scopedPocketWrites(writes, sees), sees, serves: (r: string) => servedTo(id).includes(r) };
  }
} as never);
const handle = createPocketHandler({
  shuttingDown: () => false,
  routeServed: (id: string) => (ALL as readonly string[]).includes(id) || id === 'pair',
  deviceServes: (id: string, r: string) => servedTo(id).includes(r),
  pairingWindowOpen: () => invites.alive().length > 0 || invites.reservesAlive(),
  present: (p: never) => invites.present(p),
  verify: (input: never) => {
    const v = verifier.verify(input);
    return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
  },
  stillPaired: (id: string) => deviceOf(id) !== null,
  write: writeHandler,
  answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId: string) => {
    switch (route.id as RouteId) {
      case 'sessions':
        return routes.sessions(query, phoneId);
      case 'screen':
        return routes.screen(query, closing, phoneId);
      case 'session': {
        const id = query.get('id');
        return id === null ? null : await routes.session(id, phoneId);
      }
      default:
        return null;
    }
  }
} as never);

/** Funnel's place: a PROXY v2 TCP4 header from a fixed source, then the bytes both ways. Counts its lines. */
let forwarder: Server | null = null;
let forwarderPort = 0;
const lines = { open: 0, peak: 0, made: 0 };
const forwarded = new Set<Socket>();

/** Make one Share of P1 through the shipping invites and answer its link. */
function shareP1(): string {
  const d = invites.draft(P1, 'p1');
  if (!('draft' in d)) throw new Error(`draft refused: ${d.refusal}`);
  const next = pairing.fieldsWithInvite(fields(), d.invite);
  const drawn = pairing.describePocketDoor(next);
  const made = invites.confirm({ draft: d.draft, linesRead: drawn.lines, hashRead: drawn.hash });
  if (!('link' in made)) throw new Error(`share refused: ${made.refusal}`);
  bind.updatePocketDoor({ windowOpen: true, windowUntil: invites.deadline() ?? Date.now() + 60_000 });
  return made.link;
}

const HARNESS_ENV = (): NodeJS.ProcessEnv => ({ GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(forwarderPort)}` });

beforeAll(async () => {
  // The door's fields, confirmed by his press, as the host would have them.
  const drawn = pairing.describePocketDoor(fields());
  const record = pairing.confirmPocketDoor(fields(), {
    acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT,
    linesRead: drawn.lines,
    hashRead: drawn.hash
  });
  if (record === null) throw new Error('the door could not be confirmed');
  const seal = { available: () => true, seal: (t: string) => t, open: (b: unknown) => (typeof b === 'string' ? b : null) };
  const started = await bind.startPocketDoor({
    handle,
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
    lines.open += 1;
    lines.made += 1;
    lines.peak = Math.max(lines.peak, lines.open);
    forwarded.add(c);
    c.on('close', () => {
      lines.open -= 1;
      forwarded.delete(c);
    });
    const d = connect(started.localPort, '127.0.0.1', () => {
      d.write(header);
      c.pipe(d).pipe(c);
    });
    c.on('error', () => d.destroy());
    d.on('error', () => c.destroy());
    c.on('close', () => d.destroy());
  });
  await new Promise<void>((r) => forwarder!.listen(0, '127.0.0.1', () => r()));
  forwarderPort = (forwarder.address() as { port: number }).port;
}, 30_000);

afterAll(async () => {
  sessions.resetSharedProjectsForTests();
  for (const c of forwarded) c.destroy();
  await new Promise<void>((r) => (forwarder === null ? r() : forwarder.close(() => r())));
  await bind.stopPocketDoor();
  rmSync(userData, { recursive: true, force: true });
});

beforeEach(() => {
  resetJoinLinkSlotForTests();
});

/** Join through the shipping slot and this file's client, with the harness dial. */
async function joinWith(link: string, deps: Partial<import('../sessions').SharedProjectsDeps> = {}) {
  sessions.resetSharedProjectsForTests();
  sessions.startSharedProjects({ env: HARNESS_ENV, label: () => 'Test Mac', ...deps });
  const arrival = pasteJoinLink(link);
  expect(arrival.refusal).toBeNull();
  return sessions.joinShared(arrival.handle);
}

let joinedId = '';

describe('p378 — the client of another Mac\'s door', () => {
  it('C6 its own door\'s link is refused before anything is dialled', async () => {
    const link = shareP1();
    const before = lines.made;
    const end = await joinWith(link, { ownPublicName: () => NAME });
    expect(end.step).toBe('refused');
    expect(end.refusal).toBe(JOIN_LINK_OWN);
    expect(lines.made).toBe(before);
    expect(sessions.sharedJoins()).toEqual([]);
    expect(invites.alive().length).toBeGreaterThan(0);
  });

  it('C1 joins the shipping door in-process and lists exactly the Claude Code sessions of the shared folder', async () => {
    const link = shareP1();
    const end = await joinWith(link);
    expect(end.step).toBe('done');
    // The owner's door holds one device, held to P1 at Read for Claude Code.
    const held = ownerStore.phones.filter((p) => p.scope !== undefined);
    expect(held).toHaveLength(1);
    expect(held[0]?.scope?.project).toBe(P1);
    expect(held[0]?.scope?.level).toBe('read');
    expect(held[0]?.label).toBe('Test Mac');
    const joins = sessions.sharedJoins();
    expect(joins).toHaveLength(1);
    joinedId = joins[0]?.id ?? '';
    expect(joinedId.startsWith('share:')).toBe(true);
    expect(joins[0]?.answering).toBe(true);
    expect(joins[0]?.level).toBe('read');
    const listed = sessions.sharedSessions();
    // PHASE 380.1 (build/p3801/SPEC.md D8, D11; moved on purpose): a link made
    // since that phase reaches the folder's shell too, drawn as a shell.
    expect(listed.map((s) => s.id)).toEqual([`${joinedId}:s-claude-p1`, `${joinedId}:s-shell-p1`]);
    expect(listed.map((s) => s.agent)).toEqual(['claude', 'shell']);
    // A screen read through the client: the shared sessions answer, another
    // folder's Claude Code session is answered as an id nobody has.
    const target = sessions.sharedTargetOf(`${joinedId}:s-claude-p1`);
    expect(target).not.toBeNull();
    const screen = await target!.client.screen('s-claude-p1', null);
    expect(screen?.screen?.lines[0]?.[0]?.text).toBe('hello 漢字');
    expect(await target!.client.screen('s-claude-p2', null)).toBeNull();
    expect((await target!.client.screen('s-shell-p1', null))?.screen?.lines[0]?.[0]?.text).toBe('hello 漢字');
    // At Read, a write is refused by the owner's door and reaches no verb.
    const answer = await target!.client.keys('s-claude-p1', { keys: [{ t: 'x' }], turn: SCREEN.turn, dialog: null });
    expect(answer.outcome).toBe('refused');
    expect(keysSeen).toEqual([]);
  }, 30_000);

  it('C8 the merged sessions carry the share: machine and land under the shared project\'s target', async () => {
    const projects = sessions.sharedProjects();
    expect(projects).toHaveLength(1);
    const project = projects[0]!;
    expect(project.machineId).toBe(joinedId);
    expect(project.name).toBe('p1');
    // The tab's folder is a token, never a path a file read could take.
    expect(project.path.startsWith('/')).toBe(false);
    const listed = sessions.sharedSessions();
    for (const s of listed) {
      expect(s.machine?.id).toBe(joinedId);
      expect(s.machine?.shared?.level).toBe('read');
      expect(s.machine?.canRestore).toBe(false);
      expect(targetKey(targetOfSession(s)!)).toBe(targetKey(targetOfProject(project)!));
    }
    // Through the core's own merges, borrowed off its prototype.
    const { GmuxCore } = await import('../../sessions/core');
    const host = Object.create(GmuxCore.prototype) as {
      listSessions(): Session[];
      listProjects(): { id: string; machineId?: string }[];
      removeProject(id: string): void;
    };
    let broadcasts = 0;
    Object.assign(host, {
      manifest: {
        listSessions: () => [],
        listProjects: () => [{ id: 'local-1', path: '/Users/someone/local', name: 'local' }],
        closedRemoteFolder: () => undefined
      },
      lastCleanList: null,
      lastCleanProjects: null,
      broadcastSessions: () => {
        broadcasts += 1;
      }
    });
    expect(host.listSessions().map((s) => s.id)).toEqual(listed.map((s) => s.id));
    expect(host.listProjects().map((p) => p.id)).toEqual(['local-1', joinedId]);
    // Closing the shared tab keeps the join and takes its sessions out.
    host.removeProject(joinedId);
    expect(broadcasts).toBe(1);
    expect(host.listProjects().map((p) => p.id)).toEqual(['local-1']);
    expect(host.listSessions()).toEqual([]);
    expect(sessions.sharedJoins()[0]?.open).toBe(false);
    sessions.openSharedProject(joinedId);
    // PHASE 380.1 (D8; moved on purpose): Claude Code and the folder's shell.
    await vi.waitFor(() => expect(sessions.sharedSessions()).toHaveLength(2), { timeout: 10_000 });
  }, 30_000);

  it('C9 an attach of a shared session is refused before any spawn or list', async () => {
    const { GmuxCore } = await import('../../sessions/core');
    const host = Object.create(GmuxCore.prototype) as {
      attachSession(id: string, sender: WebContents, size?: unknown): Promise<void>;
    };
    const touched: string[] = [];
    Object.assign(host, {
      attachHost: {
        attach: () => touched.push('attach'),
        detach: () => undefined,
        resize: () => undefined
      },
      mustGetSession: () => {
        touched.push('mustGetSession');
        throw new Error('the manifest was asked');
      },
      scheduleRefresh: () => touched.push('scheduleRefresh')
    });
    const sender = { isDestroyed: () => false } as unknown as WebContents;
    await expect(host.attachSession(`${joinedId}:s-claude-p1`, sender)).rejects.toMatchObject({ payload: { code: 'SESSION_NOT_FOUND' } });
    expect(touched).toEqual([]);
  }, 30_000);

  it('C3 a clock two minutes off is refused by the door and answers nothing', async () => {
    const saved = store.readSharedStore().store.joins[0]!;
    const off = new client.ShareClient(
      { door: { host: saved.host, port: saved.port, fp: saved.fp, dk: saved.dk, dx: saved.dx }, device: saved.device, from: saved.from },
      { env: HARNESS_ENV(), now: () => Date.now() + 120_000 }
    );
    const right = new client.ShareClient(
      { door: { host: saved.host, port: saved.port, fp: saved.fp, dk: saved.dk, dx: saved.dx }, device: saved.device, from: saved.from },
      { env: HARNESS_ENV() }
    );
    try {
      expect(await off.sessions()).toBeNull();
      expect(await right.sessions()).not.toBeNull();
      expect(logCalls.some((c) => String(c.args[0]).includes('refused a request at the door: stale'))).toBe(true);
    } finally {
      off.close();
      right.close();
    }
  }, 30_000);

  it('C4 never more than three lines to the door, never more than two held polls, and the list still answers', async () => {
    const target = sessions.sharedTargetOf(`${joinedId}:s-claude-p1`)!;
    let release: () => void = () => undefined;
    // Start from a door that holds no line this client no longer counts.
    await vi.waitFor(() => expect(lines.open).toBeLessThanOrEqual((target.client as InstanceType<typeof client.ShareClient>).counts().lines), { timeout: 5_000 });
    screenGate = new Promise<void>((r) => {
      release = r;
    });
    lines.peak = lines.open;
    screensHeldPeak = 0;
    try {
      // THE FIX ROUND (lens 3): one line fewer than the door's four, so a
      // phone behind the same public address always finds one.
      expect(client.SHARE_LINES_MAX).toBe(3);
      expect(client.SHARE_POLLS_MAX).toBe(2);
      const polls = Array.from({ length: 6 }, (_, i) => target.client.screen('s-claude-p1', `00000000000${String(i)}`));
      await vi.waitFor(() => expect(screensHeld).toBe(2), { timeout: 10_000 });
      // The third line is the list's: it answers while two polls are held.
      expect(await target.client.sessions()).not.toBeNull();
      expect(screensHeld).toBe(2);
      release();
      screenGate = null;
      const answers = await Promise.all(polls);
      expect(answers.every((a) => a !== null)).toBe(true);
      // Phase 379: sharedTargetOf answers D31's eight members; a Phase 378 join's client is still a ShareClient.
      const counts = (target.client as InstanceType<typeof client.ShareClient>).counts();
      expect(counts.pollsPeak).toBeLessThanOrEqual(client.SHARE_POLLS_MAX);
      expect(counts.linesPeak).toBeLessThanOrEqual(3);
      expect(screensHeldPeak).toBeLessThanOrEqual(2);
      expect(lines.peak).toBeLessThanOrEqual(3);
    } finally {
      release();
      screenGate = null;
    }
    // A second client to the same door (a second join, behind the same public
    // address) shares the same three lines: the door never sees a fourth.
    const saved = store.readSharedStore().store.joins[0]!;
    const second = new client.ShareClient(
      { door: { host: saved.host, port: saved.port, fp: saved.fp, dk: saved.dk, dx: saved.dx }, device: saved.device, from: saved.from },
      { env: HARNESS_ENV() }
    );
    screenGate = new Promise<void>((r) => {
      release = r;
    });
    lines.peak = lines.open;
    try {
      const first = Array.from({ length: 2 }, (_, i) => target.client.screen('s-claude-p1', `00000000001${String(i)}`));
      await vi.waitFor(() => expect(screensHeld).toBe(2), { timeout: 10_000 });
      const more = Array.from({ length: 2 }, (_, i) => second.screen('s-claude-p1', `00000000002${String(i)}`));
      await vi.waitFor(() => expect(screensHeld).toBe(3), { timeout: 10_000 });
      await new Promise((r) => setTimeout(r, 200));
      expect(screensHeld).toBe(3);
      expect(lines.peak).toBeLessThanOrEqual(3);
      const released = Date.now();
      release();
      screenGate = null;
      const answers = await Promise.all([...first, ...more]);
      expect(answers.every((a) => a !== null)).toBe(true);
      // The waiting poll took a line one answer after the release, not an idle timeout later.
      expect(Date.now() - released).toBeLessThan(client.SHARE_IDLE_LINE_MS - 1_000);
      expect(lines.peak).toBeLessThanOrEqual(3);
    } finally {
      release();
      screenGate = null;
      second.close();
    }
  }, 30_000);

  it('C5 a write whose answer is lost is answered failed and never sent again', async () => {
    // His raise, as the host's confirmRaise writes it: the record over the
    // raised fields, then the store.
    const raised = {
      ...ownerStore,
      phones: ownerStore.phones.map((p) => (p.scope === undefined ? p : { ...p, scope: scopeMod.raisedScopeOf(p.scope) }))
    };
    const after = { ...fields(), phones: raised.phones } as PocketExecutionFields;
    const drawn = pairing.describePocketDoor(after);
    expect(
      pairing.confirmPocketDoor(after, { acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: drawn.lines, hashRead: drawn.hash })
    ).not.toBeNull();
    ownerStore = raised;
    const target = sessions.sharedTargetOf(`${joinedId}:s-claude-p1`)!;
    keysSeen.length = 0;
    // The line is cut inside the act, after the door took the write: the answer never comes back.
    onKeys = () => {
      for (const c of forwarded) c.destroy();
    };
    try {
      const answer = await target.client.keys('s-claude-p1', { keys: [{ t: 'x' }], turn: SCREEN.turn, dialog: null });
      expect(answer.outcome).toBe('failed');
      expect(answer.reason).toBeNull();
      await new Promise((r) => setTimeout(r, 500));
      expect(keysSeen).toHaveLength(1);
    } finally {
      onKeys = null;
    }
    // And a write that is answered is answered as the door composed it.
    const landed = await target.client.keys('s-claude-p1', { keys: [{ t: 'y' }], turn: SCREEN.turn, dialog: null });
    expect(landed.outcome).toBe('done');
    expect(keysSeen).toHaveLength(2);
  }, 30_000);

  it('C5b a read whose line broke is asked once more, on a new line, and answers', async () => {
    const target = sessions.sharedTargetOf(`${joinedId}:s-claude-p1`)!;
    screensCut = 0;
    cutNextScreen = true;
    const answer = await target.client.screen('s-claude-p1', null);
    expect(screensCut).toBe(1);
    expect(answer?.screen?.lines[0]?.[0]?.text).toBe('hello 漢字');
  }, 30_000);

  it('C2 a door with another key is refused before any HTTP byte', async () => {
    const material = tls.pocketTlsMaterial()!;
    const realPin = createHash('sha256')
      .update(new X509Certificate(material.cert).publicKey.export({ type: 'spki', format: 'der' }))
      .digest('base64url');
    let bytes = 0;
    const open = new Set<import('node:tls').TLSSocket>();
    const server = createTlsServer({ key: material.key, cert: material.cert, minVersion: 'TLSv1.3' }, (s) => {
      open.add(s);
      s.on('close', () => open.delete(s));
      s.on('data', (d: Buffer) => {
        bytes += d.length;
      });
      s.on('error', () => undefined);
    });
    await new Promise<void>((r) => server.listen(0, '127.0.0.1', () => r()));
    const port = (server.address() as { port: number }).port;
    const dial = { host: '127.0.0.1', port, servername: NAME, hostHeader: `${NAME}:${String(PORT)}` };
    const keys = client.newShareKeys();
    const ps = randomBytes(16).toString('base64url');
    try {
      const wrong = await client.presentToDoor({
        door: { host: NAME, port: PORT, fp: randomBytes(32).toString('base64url'), dk: '', dx: '' },
        dial,
        ps,
        label: 'Test Mac',
        keys,
        stopped: () => false
      });
      expect(wrong).toEqual({ state: 'fault', fault: 'pin' });
      await new Promise((r) => setTimeout(r, 300));
      expect(bytes).toBe(0);
      // The control: the same server, asked with its own pin, is written to.
      const right = client.presentToDoor({ door: { host: NAME, port: PORT, fp: realPin, dk: '', dx: '' }, dial, ps, label: 'Test Mac', keys, stopped: () => false });
      await vi.waitFor(() => expect(bytes).toBeGreaterThan(0), { timeout: 5_000 });
      for (const s of open) s.destroy();
      expect(await right).toEqual({ state: 'fault', fault: 'lost' });
    } finally {
      for (const s of open) s.destroy();
      await new Promise<void>((r) => server.close(() => r()));
    }
    // And a join whose link names another key ends with D28's sentence.
    const link = shareP1().replace(/&fp=[A-Za-z0-9_-]{43}/, `&fp=${randomBytes(32).toString('base64url')}`);
    const end = await joinWith(link);
    expect(end.step).toBe('refused');
    expect(end.refusal).toBe(JOIN_LINK_WRONG_KEY);
  }, 30_000);

  it('C7 the joins file is sealed, 0600 in a 0700 folder, and no key of it reaches a log line', () => {
    const path = store.sharedStorePath();
    expect(statSync(path).mode & 0o777).toBe(0o600);
    expect(statSync(join(path, '..')).mode & 0o777).toBe(0o700);
    const raw = readFileSync(path, 'utf8');
    expect(Object.keys(JSON.parse(raw) as object).sort()).toEqual(['sealed', 'version']);
    // The plaintext the seal was handed holds the keys; the file and every log line do not.
    const plain = sharedPlaintexts[sharedPlaintexts.length - 1] ?? '';
    const saved = store.readSharedStore().store.joins;
    expect(saved.length).toBeGreaterThan(0);
    const secrets = saved.flatMap((j) => [j.device.signPrivate, j.device.exchangePrivate, j.device.clientPrivate]);
    const logged = JSON.stringify(logCalls);
    for (const secret of secrets) {
      expect(plain.includes(secret)).toBe(true);
      expect(raw.includes(secret)).toBe(false);
      expect(logged.includes(secret)).toBe(false);
    }
    // A folder another program left wider is narrowed again by the next write,
    // and a file left wider is replaced at 0600.
    chmodSync(join(path, '..'), 0o755);
    chmodSync(path, 0o644);
    expect(store.writeSharedStore(store.readSharedStore().store)).toBe(true);
    expect(statSync(join(path, '..')).mode & 0o777).toBe(0o700);
    expect(statSync(path).mode & 0o777).toBe(0o600);
  });

  it('C1e a door that closes every presentation with no answer reads as spent, never as a Mac still being found', async () => {
    const link = shareP1();
    // The door's window closed under the link (used, cancelled or expired):
    // it completes the handshake on the pin, then cuts the socket with no certificate.
    bind.updatePocketDoor({ windowOpen: false });
    try {
      const end = await joinWith(link);
      expect(end.step).toBe('refused');
      expect(end.refusal).toBe(JOIN_LINK_SPENT);
    } finally {
      bind.updatePocketDoor({ windowOpen: true, windowUntil: invites.deadline() ?? Date.now() + 60_000 });
    }
  }, 30_000);
});

// ---------------------------------------------------------------------------
// The rules that need no door
// ---------------------------------------------------------------------------

/** A join's facts, held in memory instead of the sealed file. */
function memoryStore(): { deps: Partial<import('../sessions').SharedProjectsDeps>; writes: () => number } {
  let held: import('../store').SharedStore = { joins: [] };
  let writes = 0;
  return {
    deps: {
      readStore: () => ({ store: held, sealKnown: true }),
      writeStore: (next) => {
        writes += 1;
        held = next;
        return true;
      },
      clientOf: () => ({ sessions: async () => null, close: () => undefined }) as unknown as import('../client').ShareClient
    },
    writes: () => writes
  };
}

describe('p378 — the client\'s own rules', () => {
  it('C1b a Mac not found yet is asked again with the SAME keys, and its certificate is kept', async () => {
    const link = shareP1();
    const presented: string[] = [];
    let tries = 0;
    const memory = memoryStore();
    sessions.resetSharedProjectsForTests();
    sessions.startSharedProjects({
      env: HARNESS_ENV,
      label: () => 'Test Mac',
      ...memory.deps,
      present: async (input) => {
        tries += 1;
        presented.push(input.keys.signingKey);
        if (tries === 1) return { state: 'fault', fault: 'dial' };
        const cert = tls.issueClientCertificate(tls.pocketTlsMaterial()!.key, input.keys.clientKey, Date.now()).toString('base64url');
        return { state: 'allowed', cert };
      }
    });
    const arrival = pasteJoinLink(link);
    const end = await sessions.joinShared(arrival.handle);
    expect(end.step).toBe('done');
    expect(tries).toBe(2);
    expect(new Set(presented).size).toBe(1);
    const joins = sessions.sharedJoins();
    expect(joins).toHaveLength(1);
    expect(joins[0]?.name).toBe('p1');
    expect(memory.writes()).toBe(1);
    // A second call for the handle answers the end again; it starts nothing.
    expect((await sessions.joinShared(arrival.handle)).step).toBe('done');
    expect(tries).toBe(2);
  }, 20_000);

  it('C1c Stop ends a running Join and writes nothing', async () => {
    const link = shareP1();
    const memory = memoryStore();
    sessions.resetSharedProjectsForTests();
    sessions.startSharedProjects({
      env: HARNESS_ENV,
      label: () => 'Test Mac',
      ...memory.deps,
      present: async (input) => {
        while (!input.stopped()) await new Promise((r) => setTimeout(r, 10));
        return { state: 'fault', fault: 'closed' };
      }
    });
    const arrival = pasteJoinLink(link);
    const running = sessions.joinShared(arrival.handle);
    expect((await sessions.joinShared(arrival.handle)).step).toBe('finding');
    sessions.stopJoinShared(arrival.handle);
    const end = await running;
    expect(end.step).toBe('stopped');
    expect(memory.writes()).toBe(0);
    expect(sessions.sharedJoins()).toEqual([]);
  }, 20_000);

  it('C2b an answer that does not hold is no answer: a run holding an escape, a shape the phone refuses', () => {
    const honest = { sessionId: 's1', revision: '0000000003a8', at: 1, unchanged: false, screen: SCREEN, why: null, sentence: null };
    expect(client.screenAnswerHolds(honest)).toBe(true);
    const run = (text: string) => ({ ...honest, screen: { ...SCREEN, lines: [[{ text, style: 0, cells: 10 }], SCREEN.lines[1]] } });
    expect(client.screenAnswerHolds(run('\u001b]52;c;aGk=\u0007'))).toBe(false);
    expect(client.screenAnswerHolds(run('a\u009bb'))).toBe(false);
    expect(client.screenAnswerHolds(run('a\tb'))).toBe(true);
    expect(client.screenAnswerHolds({ ...honest, revision: 'nothex' })).toBe(false);
    expect(client.screenAnswerHolds({ ...honest, screen: { ...SCREEN, cols: 513 } })).toBe(false);
    expect(client.screenAnswerHolds({ ...honest, screen: { ...SCREEN, lines: [SCREEN.lines[0]] } })).toBe(false);
    const page = { sessionId: 's1', at: 1, why: null, sentence: null, from: 0, depth: 2, wrap: 20, space: '000000000378', rows: SCREEN.lines, styles: SCREEN.styles };
    expect(client.scrollbackAnswerHolds(page)).toBe(true);
    expect(client.scrollbackAnswerHolds({ ...page, rows: [[{ text: '\u001b[2J', style: 0, cells: 4 }]] })).toBe(false);
    expect(client.scrollbackAnswerHolds({ ...page, depth: 1 })).toBe(false);
    const row = { sessionId: 's1', name: 'n', group: 0, machine: null, statusDot: 'idle', statusTitle: 'Idle', ageText: null, waiting: false, question: null, end: { state: 'none' } };
    const list = { rows: [row], groups: [{ label: 'p1' }], level: 'read' };
    expect(client.sessionsAnswerHolds(list)).toBe(true);
    expect(client.sessionsAnswerHolds({ ...list, level: 'admin' })).toBe(false);
    expect(client.sessionsAnswerHolds({ ...list, rows: [{ ...row, sessionId: 'a b' }] })).toBe(false);
    expect(client.sessionsAnswerHolds({ ...list, rows: [{ ...row, group: 1 }] })).toBe(false);
    const page1 = { session: { sessionId: 's1', name: 'n', question: null, reply: { question: null, mark: null, pressable: [], command: null, canSay: true } }, at: 1 };
    expect(client.sessionAnswerHolds(page1)).toBe(true);
    expect(client.sessionAnswerHolds({ ...page1, session: { ...page1.session, reply: { ...page1.session.reply, pressable: 'all' } } })).toBe(false);
  });

  it('C4b the harness dial is read only under a harness launch, and only as 127.0.0.1', () => {
    const door = { host: NAME, port: PORT };
    expect(client.shareDialFor(door, { GMUX_HARNESS_SHARE_DIAL: '127.0.0.1:4000' })).toEqual({ host: NAME, port: PORT, servername: NAME, hostHeader: `${NAME}:${String(PORT)}` });
    expect(client.shareDialFor(door, { GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: '127.0.0.1:4000' })).toEqual({ host: '127.0.0.1', port: 4000, servername: NAME, hostHeader: `${NAME}:${String(PORT)}` });
    expect(client.shareDialFor(door, { GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: '10.0.0.1:4000' })).toBeNull();
    expect(client.shareDialFor(door, { GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: 'localhost:4000' })).toBeNull();
    expect(client.shareDialFor(door, { GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: '127.0.0.1:0' })).toBeNull();
  });

  it('C7b a row that does not read whole is dropped whole, with one word and no value; an unready keystore is asked again', () => {
    const saved = store.readSharedStore().store.joins[0]!;
    const before = logCalls.length;
    const writeRaw = (rows: unknown[]): void => {
      expect(store.writeSharedStore({ joins: rows as never })).toBe(true);
    };
    writeRaw([saved, { ...saved, id: 'f'.repeat(16), port: 443 }, { ...saved, id: 'e'.repeat(16), device: { ...saved.device, cert: '!' } }]);
    const read = store.readSharedStore();
    expect(read.store.joins.map((j) => j.id)).toEqual([saved.id]);
    const added = logCalls.slice(before);
    expect(added).toHaveLength(1);
    expect(JSON.stringify(added).includes(saved.device.signPrivate)).toBe(false);
    expect(JSON.stringify(added).includes(saved.host)).toBe(false);
    writeRaw([saved]);
    // A keystore that cannot answer yet is "nothing known", and the next call asks again.
    let ready = false;
    sessions.resetSharedProjectsForTests();
    sessions.startSharedProjects({
      readStore: () => (ready ? store.readSharedStore() : { store: { joins: [] }, sealKnown: false }),
      clientOf: () => ({ sessions: async () => null, close: () => undefined }) as unknown as import('../client').ShareClient
    });
    expect(sessions.sharedJoins()).toEqual([]);
    ready = true;
    expect(sessions.sharedJoins().map((j) => j.id)).toEqual([`share:${saved.id}`]);
    sessions.resetSharedProjectsForTests();
  });

  it('C8b this Mac\'s own door, start and logins never hold a joined session or project', () => {
    const mine = S('local-1', 'claude', P1);
    const joined = { ...S('share:0123456789abcdef:s-claude-p1', 'claude', 'p1 on mac'), machine: { id: 'share:0123456789abcdef' } } as Session;
    const projects = [
      { id: 'local-1', path: P1, name: 'p1' },
      { id: 'share:0123456789abcdef', path: 'p1 on mac', name: 'p1', machineId: 'share:0123456789abcdef' }
    ];
    expect(sessions.ownSessionsOf([mine, joined]).map((s) => s.id)).toEqual(['local-1']);
    const facts2 = sessions.withoutSharedFacts({ sessions: () => [mine, joined], projects: () => projects, other: 7 });
    expect(facts2.sessions().map((s) => s.id)).toEqual(['local-1']);
    expect(facts2.projects().map((p) => p.id)).toEqual(['local-1']);
    expect(facts2.other).toBe(7);
    const created: unknown[] = [];
    const core = sessions.withoutSharedCore({
      listSessions: () => [mine, joined],
      listProjects: () => projects,
      createSession: async (input) => {
        created.push(input);
        return mine;
      }
    });
    expect(core?.listSessions().map((s) => s.id)).toEqual(['local-1']);
    expect(core?.listProjects().map((p) => p.id)).toEqual(['local-1']);
    expect(sessions.withoutSharedCore(null)).toBeNull();
  });

  it('C8c the owner\'s own word is mapped back, and this Mac\'s label is held to the session name rule', () => {
    const row = (statusDot: string, statusTitle: string, waiting = false) => ({ statusDot, statusTitle, waiting });
    expect(sessions.sharedStatusOf(row('working', 'Working'))).toEqual({ status: 'running' });
    expect(sessions.sharedStatusOf(row('idle', 'Idle', true))).toEqual({ status: 'needs_input' });
    expect(sessions.sharedStatusOf(row('attention', 'Needs input'))).toEqual({ status: 'needs_input' });
    expect(sessions.sharedStatusOf(row('idle', 'Idle'))).toEqual({ status: 'idle' });
    expect(sessions.sharedStatusOf(row('idle', 'Not running'))).toEqual({ status: 'restorable' });
    expect(sessions.sharedStatusOf(row('ended', 'Ended'))).toEqual({ status: 'exited' });
    expect(sessions.sharedStatusOf(row('ended', 'Unreachable'))).toEqual({ status: 'unknown' });
    expect(sessions.sharedStatusOf(row('failed', 'Failed (exit 3)'))).toEqual({ status: 'exited', exitCode: 3 });
    expect(sessions.sharedStatusOf(row('failed', 'Killed (SIGTERM)'))).toEqual({ status: 'exited', exitSignal: 'term' });
    expect(sessions.sharedStatusOf(row('sparkle', 'Sparkle'))).toEqual({ status: 'unknown' });
    expect(client.labelOfThisMac('Someones-MacBook.local')).toBe('Someones-MacBook');
    expect(client.labelOfThisMac('bad‮name.local')).toBe(client.SHARE_LABEL_FALLBACK);
    expect(client.labelOfThisMac('.local')).toBe(client.SHARE_LABEL_FALLBACK);
    expect(client.labelOfThisMac('x'.repeat(100)).length).toBe(64);
  });
});

// ---------------------------------------------------------------------------
// The registrar
// ---------------------------------------------------------------------------

describe('p378 — the sharing registrar', () => {
  /** A fake door host: every owner press it is handed, recorded. */
  function fakeOwner() {
    const calls: string[] = [];
    const status = { doorOn: true, reachable: NAME, macs: [], invites: [] };
    const listeners: { joined: ((j: unknown) => void)[]; wrote: ((w: unknown) => void)[]; changed: (() => void)[] } = {
      joined: [],
      wrote: [],
      changed: []
    };
    const port = {
      sharingStatus: () => {
        calls.push('sharingStatus');
        return status;
      },
      proposeShare: (folder: string) => {
        calls.push(`proposeShare ${folder}`);
        return { draft: 'd', line: 'l', details: [], hash: 'h', name: 'p1', folder, refusal: null };
      },
      confirmShare: () => {
        calls.push('confirmShare');
        return { ok: true, link: 'tortie://join?x', invite: 'i', refusal: null };
      },
      cancelInvite: (id: string) => {
        calls.push(`cancelInvite ${id}`);
        return status;
      },
      copyInviteLink: (id: string) => {
        calls.push(`copyInviteLink ${id}`);
        return true;
      },
      setDeviceLevel: (device: string, level: string) => {
        calls.push(`setDeviceLevel ${device} ${level}`);
        return status;
      },
      proposeRaise: (device: string) => {
        calls.push(`proposeRaise ${device}`);
        return { lines: ['a'], hash: 'h' };
      },
      confirmRaise: (input: { device: string }) => {
        calls.push(`confirmRaise ${input.device}`);
        return status;
      },
      removePhone: async (device: string) => {
        calls.push(`removePhone ${device}`);
      },
      onJoined: (cb: (j: unknown) => void) => {
        listeners.joined.push(cb);
        return () => undefined;
      },
      onWrote: (cb: (w: unknown) => void) => {
        listeners.wrote.push(cb);
        return () => undefined;
      },
      onSharingChanged: (cb: () => void) => {
        listeners.changed.push(cb);
        return () => undefined;
      },
      ownPublicName: () => NAME
    };
    return { port, calls, listeners, status };
  }

  const call = async (channel: string, ...args: unknown[]): Promise<unknown> => {
    const fn = ipcHandlers.get(channel);
    if (fn === undefined) throw new Error(`no handler for ${channel}`);
    return await fn({}, ...args);
  };

  it('C8d his presses are handed to the door\'s host and nothing else, and its events are broadcast', async () => {
    const { registerSharingIpc, broadcastSharing } = await import('../ipc');
    const owner = fakeOwner();
    ipcHandlers.clear();
    registerSharingIpc({} as never, { owner: () => owner.port as never });
    // Phase 379 registers its 13 channels beside Phase 378's 23 (build/p379/SPEC.md §7.1), and Phase 383 its 2
    // (`sharing:copies`, `sharing:chooseCopy`; build/p383/SPEC.md D9).
    expect([...ipcHandlers.keys()].filter((c) => c.startsWith('sharing:')).length).toBe(38);
    expect(await call('sharing:status')).toBe(owner.status);
    await call('sharing:proposeShare', P1);
    await call('sharing:removeMac', 'dev-1');
    // A raise is never a setLevel: only `read` is handed to the host.
    await call('sharing:setLevel', { device: 'dev-1', level: 'read-write' });
    await call('sharing:setLevel', { device: 'dev-1', level: 'read' });
    expect(owner.calls).toEqual([
      'sharingStatus',
      `proposeShare ${P1}`,
      'removePhone dev-1',
      'sharingStatus',
      'sharingStatus',
      'setDeviceLevel dev-1 read'
    ]);
    // With no host, nothing is asked and the door reads as off.
    ipcHandlers.clear();
    registerSharingIpc({} as never, { owner: () => null });
    expect(await call('sharing:status')).toEqual({ doorOn: false, reachable: null, macs: [], invites: [] });
    expect(await call('sharing:copyInviteLink', 'i')).toBe(false);
    // The three owner events and this Mac's own joins reach every window.
    broadcasts.length = 0;
    const stop = broadcastSharing({ owner: () => owner.port as never });
    owner.listeners.joined[0]?.({ device: 'dev-1', label: 'Test Mac', name: 'p1' });
    owner.listeners.wrote[0]?.({ sessionId: 's1', label: 'Test Mac', at: 1 });
    owner.listeners.changed[0]?.();
    expect(broadcasts.map((b) => b.channel)).toEqual(['sharing:joined', 'sharing:wrote', 'sharing:changed']);
    expect(broadcasts[2]?.payload[0]).toBe(owner.status);
    stop();
  });

  it('C5c the writes reach the client with the owner\'s own id, every answer comes back under the window\'s id, and a write to no open join sends nothing', async () => {
    const { registerSharingIpc } = await import('../ipc');
    ipcHandlers.clear();
    registerSharingIpc({} as never, { owner: () => null });
    const saved = store.readSharedStore().store.joins[0]!;
    const memory = memoryStore();
    const seen: string[] = [];
    const fake = {
      sessions: async () => null,
      close: () => undefined,
      screen: async (ownerId: string, since: string | null) => {
        seen.push(`screen ${ownerId} ${String(since)}`);
        return { sessionId: ownerId, revision: '0000000003a8', at: 1, unchanged: true, screen: null, why: null, sentence: null };
      },
      keys: async (ownerId: string, input: { keys: unknown[] }) => {
        seen.push(`keys ${ownerId} ${JSON.stringify(input.keys)}`);
        return { verb: 'keys', write: 'w', outcome: 'done', reason: null, sentence: null };
      },
      say: async (ownerId: string, text: string) => {
        seen.push(`say ${ownerId} ${text}`);
        return { verb: 'say', write: 'w', outcome: 'done', reason: null, sentence: null };
      }
    };
    sessions.resetSharedProjectsForTests();
    memory.deps.writeStore?.({ joins: [{ ...saved, open: true }] });
    sessions.startSharedProjects({ ...memory.deps, clientOf: () => fake as never });
    const id = `share:${saved.id}:s-claude-p1`;
    const screen = (await call('sharing:screen', { sessionId: id, since: '0000000003a8' })) as { sessionId: string };
    expect(screen.sessionId).toBe(id);
    const keysAnswer = (await call('sharing:keys', { sessionId: id, keys: [{ t: 'x' }, { k: 'Enter' }], turn: SCREEN.turn, dialog: null })) as { outcome: string };
    expect(keysAnswer.outcome).toBe('done');
    await call('sharing:say', { sessionId: id, text: 'hello' });
    expect(seen).toEqual(['screen s-claude-p1 0000000003a8', 'keys s-claude-p1 [{"t":"x"},{"k":"Enter"}]', 'say s-claude-p1 hello']);
    // A session of no open join, and a session of no join at all, send nothing.
    const gone = (await call('sharing:keys', { sessionId: 'share:ffffffffffffffff:s', keys: [{ t: 'x' }], turn: SCREEN.turn, dialog: null })) as { outcome: string; reason: string };
    expect(gone).toMatchObject({ outcome: 'refused', reason: 'gone' });
    expect(await call('sharing:screen', { sessionId: 'local-1', since: null })).toBeNull();
    expect(seen).toHaveLength(3);
    sessions.resetSharedProjectsForTests();
  });

  it('C2c a write outside the phone\'s bounds is refused before anything is sent', async () => {
    const { keyItemsOf, SHARE_KEYS_MAX_ITEMS } = await import('../ipc');
    expect(keyItemsOf([{ t: 'x' }, { k: 'Enter' }])).toEqual([{ t: 'x' }, { k: 'Enter' }]);
    expect(keyItemsOf(Array.from({ length: SHARE_KEYS_MAX_ITEMS + 1 }, () => ({ t: 'x' })))).toBeNull();
    expect(keyItemsOf([{ t: 'x'.repeat(1_025) }])).toBeNull();
    expect(keyItemsOf([{ t: 'x', k: 'Enter' }])).toBeNull();
    expect(keyItemsOf([{ t: '' }])).toBeNull();
    expect(keyItemsOf([])).toBeNull();
    expect(keyItemsOf('x')).toBeNull();
  });
});

describe('p378 — a door that answers wrong', () => {
  it('C1d a certificate over another key is refused with D28\'s sentence, and nothing is kept', async () => {
    const link = shareP1();
    const memory = memoryStore();
    sessions.resetSharedProjectsForTests();
    sessions.startSharedProjects({
      env: HARNESS_ENV,
      label: () => 'Test Mac',
      ...memory.deps,
      present: async () => {
        const other = client.newShareKeys();
        const cert = tls.issueClientCertificate(tls.pocketTlsMaterial()!.key, other.clientKey, Date.now()).toString('base64url');
        return { state: 'allowed', cert };
      }
    });
    const end = await sessions.joinShared(pasteJoinLink(link).handle);
    expect(end.step).toBe('refused');
    expect(end.refusal).toBe(JOIN_LINK_WRONG_KEY);
    expect(memory.writes()).toBe(0);
    sessions.resetSharedProjectsForTests();
  });
});
