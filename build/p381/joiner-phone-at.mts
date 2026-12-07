/**
 * Phase 381 (build/p381/SPEC.md §2.2, row J0): THE JOINING MAC'S DOOR, ANSWERING
 * ITS OWN PHONE, with a join present, at a tree. Written by the spec step of
 * Phase 381 (Shared Projects on the phone) on 2026-12-07 and run at the parent
 * (0.123.0, `ada77a9a`); committed by the probe builder as this file, beside
 * its parent record build/p381/fixtures/parent-joiner-phone.json (a byte copy,
 * sha256 293601e6…91e3), and run at both trees by the integrator and by
 * `probe:p378`'s arm J0, which hold its `same` bucket deep-equal to the
 * fixture's and its stderr `same:` line at 7f242f3e…6054.
 *
 * WHAT IS REAL. The OWNER's door is the shipping listener in this process
 * (`bind.startPocketDoor` over `inProcessDoor`: real TLS 1.3, mutual
 * certificates, PROXY v2 through a forwarder written here), the shipping
 * `PocketInvites`, verifier, write handler and device routes. The JOINING Mac
 * is the shipping `src/main/sharing/sessions.ts` and `client.ts`, joined by
 * the shipping slot over that door. Its OWN door, the one its phone reads, is
 * composed as `src/main/capabilities.ts` and `src/main/pocket/ipc.ts` compose
 * it at that tree: `withoutSharedFacts` over facts whose sessions are the
 * core's merge (its own and `sharedSessions()`), `createDeviceRoutes`,
 * `createPocketWriteHandler` with `phoneWriteDevice`, and the shipping
 * `createPocketHandler`; at a tree that has Phase 381's
 * `src/main/sharing/phone-shares.ts`, the phone's facts and writes are
 * `createPhoneShares`'s, as the spec's §6.1 seam says. The phone's requests are
 * handed to that handler with the signature taken as verified (the subject is
 * main's answer, not the signature, which `conformance:pocket:hostile` holds).
 *
 * WHAT IT REPLAYS. (1) Every request of every frozen set under
 * `ios/TortieTests/Fixtures/frozen/` (launch, build-11, build-12, build-13),
 * method, target and body, in file order. (2) A build-13 phone's reads with a
 * join present: every Show x Group x Sort of `/v1/sessions`, its agent and
 * machine filters, `/v1/blocked`, and the reads and writes on the joiner's own
 * ids. Those two are the SAME bucket: HEAD must answer each byte for byte.
 * (3) The requests Phase 381 moves ON PURPOSE (the word on `/v1/sessions` and
 * `/v1/blocked`, a shared id's reads and writes, a way-back id's, a made-up
 * share id's): the MOVES bucket, recorded at the parent for the diff and never
 * compared.
 *
 * THE STABLE FORM: `{ same: [...], moves: [...], world: {...} }`, each entry
 * `{ name, method, target, status, body }`, every `at`, `createdAt` and
 * `blockedSince` number written 0, the run's join id written `J`x16, compact,
 * every character past U+007F as a lower-case `\uXXXX`, no newline at the end.
 *
 * WHAT IT STARTS. One door listener and one forwarder in this process on
 * 127.0.0.1, closed in the `finally`; no Electron, no tmux, no agent, no
 * Tailscale, no ssh; every runner is a recorder. It writes only under a
 * `mkdtemp` it removes.
 *
 *   cd <tree> && node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json <this file> <tree> [<stable.json>]
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { connect, createServer, type Server, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const tree = process.argv[2];
if (typeof tree !== 'string') process.exit(2);
const stableOut = process.argv[3];
const scratch = mkdtempSync(join(tmpdir(), 'p381-joiner-at-'));
const SEAL = '--p381-seal--';
{
  const req = createRequire(join(tree, 'package.json'));
  const electronPath = req.resolve('electron');
  req.cache[electronPath] = {
    id: electronPath,
    filename: electronPath,
    loaded: true,
    exports: {
      app: { getPath: () => scratch, isReady: () => true, isPackaged: false, getName: () => 'Tortie', getVersion: () => '0.0.0' },
      safeStorage: {
        isEncryptionAvailable: () => true,
        encryptString: (t: string) => Buffer.from(`${SEAL}${t}`),
        decryptString: (b: Buffer) => {
          const t = b.toString();
          if (!t.startsWith(SEAL)) throw new Error('not ours');
          return t.slice(SEAL.length);
        }
      },
      BrowserWindow: { getAllWindows: () => [] },
      ipcMain: { handle: () => undefined, on: () => undefined, removeHandler: () => undefined }
    }
  } as unknown as NodeJS.Module;
}
const NOW = 1_800_000_000_000;
const imp = (p: string) => import(join(tree, p));
const tls = await imp('src/main/pocket/tls.ts');
const bind = await imp('src/main/pocket/bind.ts');
const { inProcessDoor } = await imp('src/main/pocket/door/in-process.ts');
const { createPocketHandler } = await imp('src/main/pocket/server.ts');
const writesMod = await imp('src/main/pocket/writes.ts');
const { createDeviceRoutes } = await imp('src/main/pocket/device-routes.ts');
const { scopedPocketWrites, POCKET_NO_SESSION } = await imp('src/main/pocket/device-writes.ts');
const scopeMod = await imp('src/main/pocket/device-scope.ts');
const pairing = await imp('src/main/pocket/pairing.ts');
const { POCKET_ROUTES } = await imp('src/main/pocket/door/table.ts');
const { PocketInvites } = await imp('src/main/pocket/invites.ts');
const { statusVisual } = await imp('src/shared/status-words.ts');
const { pasteJoinLink, resetJoinLinkSlotForTests } = await imp('src/main/sharing/arrival.ts');
const sessions = await imp('src/main/sharing/sessions.ts');
const sharesPath = join(tree, 'src/main/sharing/phone-shares.ts');
const sharesMod = existsSync(sharesPath) ? await import(sharesPath) : null;

const NAME = 'mac.tail00000.ts.net';
const PORT = 10000;
const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];
type Row = Record<string, unknown> & { id: string; status: string; createdAt: number };
const S = (id: string, agent: string, project: string, status = 'idle'): Row =>
  ({ id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath: project, cwd: project, agent, status, createdAt: NOW - 3_600_000 });
const OWNER_SESSIONS = [S('s-claude-p1', 'claude', P1, 'needs_input'), S('s-shell-p1', 'shell', P1), S('s-codex-p1', 'codex', P1), S('s-claude-p2', 'claude', P2)];
const SCREEN = {
  cols: 20, rows: 2, cursor: { x: 2, y: 1, visible: true }, alternate: false, ground: '#131417', ink: '#d8dbe2', caret: '#e8eaed',
  styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
  lines: [[{ text: 'hello 漢字', style: 0, cells: 10 }], [{ text: '> ', style: 0, cells: 2 }]],
  turn: '0381038103810381-0', asking: false, dialog: null, typable: true, depth: 3, space: '000000000381'
};
const word = (s: Row) => {
  const w = statusVisual(s.status, s);
  return { dot: w.dot, label: w.label };
};

// ---------------------------------------------------------------------------
// The OWNER's door (shipping, in this process)
// ---------------------------------------------------------------------------
const ownerFacts = {
  sessions: () => OWNER_SESSIONS,
  projects: () => [{ id: 'proj-1', path: P1, name: 'p1' }, { id: 'proj-2', path: P2, name: 'p2' }],
  blockedSince: () => new Map<string, number>([['s-claude-p1', NOW - 60_000]]),
  wakes: () => [],
  activity: (id: string) => (id === 's-claude-p1' ? { question: 'Allow this edit?', choice: { atChoice: true, options: [{ marker: '1', text: 'Yes' }, { marker: '2', text: 'No' }] } } : undefined),
  statusWord: word,
  agentLabel: (a: string) => (a === 'claude' ? 'Claude Code' : a),
  machineLabel: () => null,
  emptyLine: 'Nothing needs you.',
  catchUp: async () => ({ line: 'the owner conversation line', at: NOW }),
  lastTurn: async () => ({ answerText: 'the owner last answer', turnCount: 7 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  replyOffer: async () => ({ question: '0381038103810381-0', mark: 'aaaaaaaaaaaa', pressable: ['1', '2'], command: null, canSay: true }),
  screen: async (s: Row) => ({ sessionId: s.id, revision: '0000000003a8', at: NOW, unchanged: false, screen: SCREEN, why: null, sentence: null }),
  pasteAllowed: () => true,
  now: () => NOW
};
const ownerWriteLog: string[] = [];
const ownerVerb = (verb: string) => async (input: { sessionId: string }) => {
  ownerWriteLog.push(`${verb} ${input.sessionId}`);
  return input.sessionId === POCKET_NO_SESSION ? { outcome: 'refused', reason: 'gone', sentence: 'That session is not on this Mac.' } : { outcome: 'done' };
};
const ownerWrites = {
  end: ownerVerb('end'), choose: ownerVerb('choose'), say: ownerVerb('say'), keys: ownerVerb('keys'),
  start: async () => ({ outcome: 'failed', sentence: 'never' }), remove: ownerVerb('remove'), paste: ownerVerb('paste'),
  rename: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never', name: null })
};
const made = pairing.newIdentity();
let ownerStore: Record<string, unknown> & { phones: { id: string; clientKey: string; scope?: unknown }[]; invites?: unknown[] } = {
  identity: made.sealed, phones: [], publicPort: PORT, tailnetFacts: null, bindAtLaunch: true, enabled: true,
  pushAlerts: false, deadPushTokens: [], nameConfirmed: null, allowedRoutes: null
};
let doorPin: string | null = null;
const fields = () => ({
  funnelProgram: '/x/tailscale', tailnet: 'example.ts.net', publicName: NAME, publicPort: PORT, bindAtLaunch: true,
  routes: [...ALL], phones: ownerStore.phones, pushAlerts: false,
  invites: (ownerStore.invites ?? []).map((i: unknown) => pairing.inviteFieldsOf(i))
});
const deviceOf = (id: string) => ownerStore.phones.find((p) => p.id === id) ?? null;
const servedTo = (id: string): readonly string[] => {
  const d = deviceOf(id);
  return d === null ? [] : scopeMod.servedForDevice([...ALL], d.scope);
};
const pinsOf = () => ownerStore.phones.map((p) => ({ phoneId: p.id, spkiSha256: pairing.clientKeyPinOf(p.clientKey) }));
const invites = new PocketInvites({
  fields,
  identity: () => made.identity,
  store: () => ownerStore,
  writeStore: (next: typeof ownerStore) => {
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
  served: (id: string) => servedTo(id)
});
const ownerWriteHandler = writesMod.createPocketWriteHandler({
  shuttingDown: () => false,
  stillPaired: (id: string) => deviceOf(id) !== null,
  routeServed: () => true,
  device: (id: string) => {
    const d = deviceOf(id);
    if (d === null) return writesMod.NO_WRITE_DEVICE;
    if (d.scope === undefined) return writesMod.phoneWriteDevice(ownerWrites);
    const scope = d.scope;
    const sees = (sid: string): boolean => OWNER_SESSIONS.some((s) => s.id === sid && scopeMod.sessionInScope(s, scope));
    return { writes: scopedPocketWrites(ownerWrites, sees), sees, serves: (r: string) => servedTo(id).includes(r) };
  }
});
const ownerHandle = createPocketHandler({
  shuttingDown: () => false,
  routeServed: (id: string) => ALL.includes(id) || id === 'pair',
  deviceServes: (id: string, r: string) => servedTo(id).includes(r),
  pairingWindowOpen: () => invites.alive().length > 0 || invites.reservesAlive(),
  present: (p: unknown) => invites.present(p),
  verify: (input: unknown) => {
    const v = verifier.verify(input);
    return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
  },
  stillPaired: (id: string) => deviceOf(id) !== null,
  write: ownerWriteHandler,
  answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId: string) => {
    switch (route.id) {
      case 'sessions': return ownerRoutes.sessions(query, phoneId);
      case 'blocked': return ownerRoutes.blocked(phoneId);
      case 'screen': return ownerRoutes.screen(query, closing, phoneId);
      case 'scrollback': return ownerRoutes.scrollback(query, closing, phoneId);
      case 'session': { const id = query.get('id'); return id === null ? null : await ownerRoutes.session(id, phoneId); }
      default: return null;
    }
  }
});

// ---------------------------------------------------------------------------
// The JOINING Mac: its own sessions, the core's merge, its own door
// ---------------------------------------------------------------------------
const FROZEN_IDS = ['4d8f2c1a-9b7e-4c3d-8a21-5e6f7a8b9c02', 'a b/c?d&e=f%g#h~i.j_k-l’'];
const OWN = '/Users/joiner/own';
const JOINER_OWN: Row[] = [
  S(FROZEN_IDS[0]!, 'claude', OWN, 'needs_input'),
  S(FROZEN_IDS[1]!, 'claude', OWN),
  S('j-own-shell', 'shell', OWN),
  S('j-own-codex', 'codex', OWN, 'exited')
];
// A WAY-BACK row (Phase 379 D31), as his Mac's merge would carry one: `share:<16 hex>:<id>`.
const WAYBACK_ID = 'share:0123456789abcdef:wb-1';
const waybackLog: string[] = [];
const waybackClient = {
  sessions: async () => null,
  session: async () => null,
  screen: async () => null,
  scrollback: async () => null,
  keys: async () => (waybackLog.push('keys'), { verb: 'keys', write: 'x', outcome: 'done', reason: null, sentence: null }),
  paste: async () => (waybackLog.push('paste'), { verb: 'paste', write: 'x', outcome: 'done', reason: null, sentence: null }),
  say: async () => (waybackLog.push('say'), { verb: 'say', write: 'x', outcome: 'done', reason: null, sentence: null }),
  choose: async () => (waybackLog.push('choose'), { verb: 'choose', write: 'x', outcome: 'done', reason: null, sentence: null })
};
const coreList = (): Row[] => [...JOINER_OWN, ...sessions.sharedSessions()];
const coreProjects = () => [{ id: 'j-proj', path: OWN, name: 'own' }, ...sessions.sharedProjects()];
const joinerWriteLog: string[] = [];
const joinerVerb = (verb: string) => async (input: { sessionId: string }) => {
  joinerWriteLog.push(`${verb} ${input.sessionId}`);
  if (input.sessionId === POCKET_NO_SESSION) return { outcome: 'refused', reason: 'gone', sentence: 'Session not found.' };
  return { outcome: 'done' };
};
const joinerWrites = {
  end: joinerVerb('end'), choose: joinerVerb('choose'), say: joinerVerb('say'), keys: joinerVerb('keys'),
  start: async () => ({ outcome: 'failed', sentence: 'never' }), remove: joinerVerb('remove'), paste: joinerVerb('paste'),
  rename: async (input: { sessionId: string }) => (joinerWriteLog.push(`rename ${input.sessionId}`), { outcome: 'refused', reason: 'gone', sentence: 'never', name: null })
};
const joinerRawFacts = {
  sessions: () => coreList(),
  projects: () => coreProjects(),
  blockedSince: () => new Map<string, number>([[FROZEN_IDS[0]!, NOW - 120_000]]),
  wakes: () => [],
  activity: () => undefined,
  statusWord: word,
  agentLabel: (a: string) => (a === 'claude' ? 'Claude Code' : a === 'codex' ? 'Codex' : a),
  machineLabel: (s: { machine?: { label?: string } }) => s.machine?.label ?? null,
  emptyLine: 'Nothing needs you.',
  catchUp: async () => null,
  lastTurn: async () => ({ answerText: null, turnCount: 0 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  endOffer: () => ({ state: 'none' }),
  replyOffer: async () => ({ question: null, mark: null, pressable: [], command: null, canSay: false }),
  screen: async (s: Row) => ({ sessionId: s.id, revision: '0000000003a9', at: NOW, unchanged: false, screen: SCREEN, why: null, sentence: null }),
  scrollback: async (s: Row) => ({ sessionId: s.id, at: NOW, from: 0, depth: 3, wrap: 20, space: '000000000381', styles: SCREEN.styles, rows: [[{ text: 'line one', style: 0, cells: 8 }]], why: null, sentence: null }),
  removeConfirmOf: () => null,
  pasteAllowed: () => true,
  renameOffer: () => false,
  renames: () => false,
  now: () => NOW
};
// The door as the tree composes it (capabilities.ts, ipc.ts).
const baseFacts = sessions.withoutSharedFacts(joinerRawFacts);
// Phase 381's seam (build/p381/SPEC.md §6.1): the phone's facts and writes with the joins, over the door's own.
const shares = sharesMod === null ? null : sharesMod.createPhoneShares({ facts: baseFacts, writes: joinerWrites });
const PHONE = 'phone-of-the-joiner';
const joinerRoutes = createDeviceRoutes({
  facts: baseFacts,
  ...(shares !== null ? { phoneShared: shares } : {}),
  device: (id: string) => (id === PHONE ? { scope: undefined } : null),
  served: (id: string) => (id === PHONE ? ALL : [])
});
const phoneWrites = shares !== null ? shares.writes : joinerWrites;
const joinerHandle = createPocketHandler({
  shuttingDown: () => false,
  routeServed: (id: string) => ALL.includes(id) || id === 'pair',
  deviceServes: (id: string, r: string) => id === PHONE && ALL.includes(r),
  pairingWindowOpen: () => false,
  present: () => null,
  verify: () => ({ ok: true, phoneId: PHONE }),
  stillPaired: (id: string) => id === PHONE,
  write: writesMod.createPocketWriteHandler({
    shuttingDown: () => false,
    stillPaired: (id: string) => id === PHONE,
    routeServed: () => true,
    device: (id: string) => (id === PHONE ? writesMod.phoneWriteDevice(phoneWrites) : writesMod.NO_WRITE_DEVICE),
    now: () => NOW
  }),
  answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId: string) => {
    // ipc.ts's switch at that tree: since Phase 381 `blocked` is handed the query (spec §6.1).
    switch (route.id) {
      case 'blocked': return shares !== null ? joinerRoutes.blocked(query, phoneId) : joinerRoutes.blocked(phoneId);
      case 'session': { const id = query.get('id'); return id === null ? null : await joinerRoutes.session(id, phoneId); }
      case 'turns': {
        const id = query.get('id');
        return id === null ? null : await joinerRoutes.turns(id, { limit: query.get('limit'), from: query.get('from'), to: query.get('to') }, phoneId);
      }
      case 'sessions': return joinerRoutes.sessions(query, phoneId);
      case 'screen': return joinerRoutes.screen(query, closing, phoneId);
      case 'scrollback': return joinerRoutes.scrollback(query, closing, phoneId);
      default: return null;
    }
  }
});
const routeOfPath = (path: string): string | null => {
  for (const r of POCKET_ROUTES as { id: string; path?: string }[]) if ((r.path ?? `/v1/${r.id}`) === path) return r.id;
  return path === '/pair' ? 'pair' : null;
};
const DOOR = { stopping: () => false };
async function ask(name: string, method: string, target: string, body = ''): Promise<{ name: string; method: string; target: string; status: number; body: unknown }> {
  const path = target.split('?')[0]!;
  const route = routeOfPath(path);
  if (route === null) return { name, method, target, status: -1, body: 'no route' };
  const request =
    route === 'pair'
      ? { route, presentation: {} }
      : { route, method: method.toUpperCase(), target, headers: { timestamp: '0', nonce: '0', signature: '0', bodySha256: '0' }, body: Buffer.from(body, 'utf8'), channel: PHONE };
  const answer = await joinerHandle(request, DOOR);
  return { name, method, target, status: answer.status, body: answer.body === null ? null : JSON.parse(String(answer.body)) };
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------
const seal = { available: () => true, seal: (t: string) => t, open: (b: unknown) => (typeof b === 'string' ? b : null) };
let forwarder: Server | null = null;
const forwarded = new Set<Socket>();
const same: unknown[] = [];
const moves: unknown[] = [];
const world: Record<string, unknown> = {};
let joinId = '';
try {
  const drawn0 = pairing.describePocketDoor(fields());
  if (pairing.confirmPocketDoor(fields(), { acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: drawn0.lines, hashRead: drawn0.hash }) === null) throw new Error('confirm');
  const started = await bind.startPocketDoor({
    handle: ownerHandle, publicHost: { name: NAME, port: PORT }, pins: [], windowOpen: false, routes: [...ALL, 'pair'],
    identity: (o: Record<string, unknown>) => tls.ensureDoorIdentity({ ...o, seal }), identityPath: join(scratch, 'identity.json'), spawn: inProcessDoor()
  });
  if (!started.ok) throw new Error(`door: ${started.reason}`);
  doorPin = pairing.spkiPinOf(started.publicKeyFingerprint);
  const header = Buffer.concat([Buffer.from('0d0a0d0a000d0a515549540a', 'hex'), Buffer.from([0x21, 0x11, 0, 12, 203, 0, 113, 7, 127, 0, 0, 1, 0x30, 0x39, 0x20, 0xfb])]);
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
  // Share P1 at the default (a Sessions share at Read), as the share sheet's press does.
  const d = invites.draft(P1, 'p1');
  if (!('draft' in d)) throw new Error(`draft: ${d.refusal}`);
  const next = pairing.fieldsWithInvite(fields(), d.invite);
  const drawn = pairing.describePocketDoor(next);
  const done = invites.confirm({ draft: d.draft, linesRead: drawn.lines, hashRead: drawn.hash });
  if (!('link' in done)) throw new Error(`share: ${done.refusal}`);
  bind.updatePocketDoor({ windowOpen: true, windowUntil: invites.deadline() ?? Date.now() + 60_000 });
  // The joining Mac joins through the shipping slot, dialling the forwarder (D33's harness dial).
  sessions.resetSharedProjectsForTests();
  sessions.startSharedProjects({ env: () => ({ GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(fport)}` }), label: () => 'Joiner Mac' });
  resetJoinLinkSlotForTests();
  const arrival = pasteJoinLink(done.link);
  if (arrival.refusal !== null) throw new Error(`arrival: ${arrival.refusal}`);
  const end = await sessions.joinShared(arrival.handle);
  if (end.step !== 'done') throw new Error(`join: ${end.step}`);
  joinId = String(sessions.sharedJoins()[0]!.id).replace('share:', '');
  for (let i = 0; i < 100 && sessions.sharedSessions().length === 0; i += 1) await new Promise((r) => setTimeout(r, 100));
  sessions.setWaybackSessions({
    sessions: () => [{ ...S(WAYBACK_ID, 'claude', '/Users/someone/wb'), machine: { id: 'share:0123456789abcdef', label: 'Second Mac', color: 'blue', answering: true, canRestore: false, restoreReason: null, shared: { level: 'read-write' } }, recordAbsence: 'remote' }],
    targetOf: (id: string) => (id === WAYBACK_ID ? { client: waybackClient, ownerId: 'wb-1' } : null)
  });
  world['joins'] = sessions.sharedJoins().map((j: Record<string, unknown>) => ({ flavor: j.flavor, level: j.level, open: j.open, answering: j.answering, name: j.name, from: j.from }));
  world['shared rows'] = sessions.sharedSessions().map((s: Row & { machine?: { label?: string } }) => ({ id: s.id.replace(joinId, 'J'.repeat(16)), agent: s.agent, status: s.status, from: s.machine?.label }));
  const sharedIds = (sessions.sharedSessions() as Row[]).map((s) => s.id).filter((id) => id !== WAYBACK_ID);
  if (sharedIds.length === 0) throw new Error('no shared rows listed');

  // (1) Every frozen request, in file order.
  for (const label of ['launch', 'build-11', 'build-12', 'build-13']) {
    const v = JSON.parse(readFileSync(join(tree, 'ios/TortieTests/Fixtures/frozen', `${label}.vectors.json`), 'utf8'));
    for (const r of v.requests) same.push(await ask(`frozen ${label} ${String(r.name)}`, String(r.method), String(r.target), String(r.body ?? '')));
  }
  // (2) A build-13 phone's reads with a join present.
  for (const show of ['active', 'ended', 'all']) for (const group of ['project', 'none']) for (const sort of ['recent', 'name', 'oldest']) {
    same.push(await ask(`sessions ${show} ${group} ${sort}`, 'GET', `/v1/sessions?show=${show}&group=${group}&sort=${sort}`));
  }
  for (const agent of ['claude', 'codex', 'shell']) same.push(await ask(`sessions agent=${agent}`, 'GET', `/v1/sessions?show=all&group=project&sort=recent&agent=${agent}`));
  same.push(await ask('sessions machine=local', 'GET', '/v1/sessions?show=all&group=project&sort=recent&machine=local'));
  same.push(await ask('blocked', 'GET', '/v1/blocked'));
  same.push(await ask('blocked with a parameter the parent ignores', 'GET', '/v1/blocked?with=shared&with=shared'));
  same.push(await ask('blocked with another value', 'GET', '/v1/blocked?with=all'));
  same.push(await ask('sessions with an empty word', 'GET', '/v1/sessions?show=all&group=project&sort=recent&with='));
  same.push(await ask('sessions with another value', 'GET', '/v1/sessions?show=all&group=project&sort=recent&with=all'));
  for (const id of ['j-own-shell', 'j-own-codex']) {
    same.push(await ask(`session ${id}`, 'GET', `/v1/session?id=${id}`));
    same.push(await ask(`screen ${id}`, 'GET', `/v1/screen?id=${id}`));
    same.push(await ask(`scrollback ${id}`, 'GET', `/v1/scrollback?id=${id}&from=0&count=1&depth=3&wrap=20&keep=bottom`));
  }
  same.push(await ask('keys own shell', 'POST', '/v1/keys', JSON.stringify({ dialog: null, keys: [{ t: 'x' }], session: 'j-own-shell', turn: SCREEN.turn, write: 'a'.repeat(32) })));
  same.push(await ask('a made-up session screen', 'GET', '/v1/screen?id=nobody'));
  same.push(await ask('keys on a made-up session', 'POST', '/v1/keys', JSON.stringify({ dialog: null, keys: [{ t: 'x' }], session: 'nobody', turn: SCREEN.turn, write: 'b'.repeat(32) })));

  // (3) What Phase 381 moves on purpose.
  moves.push(await ask('sessions with the word', 'GET', '/v1/sessions?show=all&group=project&sort=recent&with=shared'));
  moves.push(await ask('blocked with the word', 'GET', '/v1/blocked?with=shared'));
  const madeUp = `share:${joinId}:nobody`;
  let w = 0;
  const wid = () => (w += 1).toString(16).padStart(32, 'c');
  for (const id of [...sharedIds, WAYBACK_ID, madeUp, 'share:ffffffffffffffff:x']) {
    const e = encodeURIComponent(id);
    moves.push(await ask(`session ${id}`, 'GET', `/v1/session?id=${e}`));
    moves.push(await ask(`turns ${id}`, 'GET', `/v1/turns?id=${e}&limit=20`));
    moves.push(await ask(`screen ${id}`, 'GET', `/v1/screen?id=${e}`));
    moves.push(await ask(`scrollback ${id}`, 'GET', `/v1/scrollback?id=${e}&from=0&count=1&depth=3&wrap=20&keep=bottom`));
    moves.push(await ask(`keys ${id}`, 'POST', '/v1/keys', JSON.stringify({ dialog: null, keys: [{ t: 'x' }], session: id, turn: SCREEN.turn, write: wid() })));
    moves.push(await ask(`paste ${id}`, 'POST', '/v1/paste', JSON.stringify({ dialog: null, session: id, text: 'pasted', turn: SCREEN.turn, write: wid() })));
    moves.push(await ask(`say ${id}`, 'POST', '/v1/say', JSON.stringify({ session: id, text: 'hello', write: wid() })));
    moves.push(await ask(`choose ${id}`, 'POST', '/v1/choose', JSON.stringify({ mark: 'aaaaaaaaaaaa', marker: '1', question: '0381038103810381-0', session: id, write: wid() })));
    moves.push(await ask(`end ${id}`, 'POST', '/v1/end', JSON.stringify({ batch: false, session: id, write: wid() })));
    moves.push(await ask(`remove ${id}`, 'POST', '/v1/remove', JSON.stringify({ session: id, write: wid() })));
    moves.push(await ask(`rename ${id}`, 'POST', '/v1/rename', JSON.stringify({ name: 'new name', session: id, write: wid() })));
  }
  world['joiner verbs reached'] = joinerWriteLog.map((l) => l.replace(joinId, 'J'.repeat(16)));
  world['owner verbs reached'] = ownerWriteLog;
  world['way back verbs reached'] = waybackLog;
} finally {
  sessions.disposeSharedProjects?.();
  for (const c of forwarded) c.destroy();
  await new Promise<void>((r) => (forwarder === null ? r() : forwarder.close(() => r())));
  await bind.stopPocketDoor?.();
  rmSync(scratch, { recursive: true, force: true });
}

const zeroed = (v: unknown): unknown =>
  JSON.parse(JSON.stringify(v, (k, x) => (k === 'at' || k === 'createdAt' || k === 'blockedSince' ? (typeof x === 'number' ? 0 : x) : x)));
const record = { same: zeroed(same), moves: zeroed(moves), world };
let text = JSON.stringify(record);
if (joinId !== '') text = text.split(joinId).join('J'.repeat(16));
text = text.replace(/[\u0080-￿]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
const sameText = JSON.stringify(zeroed(same)).replace(/[\u0080-￿]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
console.error(`same: ${String(same.length)} entries, sha256 ${createHash('sha256').update(sameText).digest('hex')}`);
console.error(`moves: ${String(moves.length)} entries`);
console.error(`stable sha256 ${createHash('sha256').update(text).digest('hex')} (${String(Buffer.byteLength(text))} bytes)`);
if (typeof stableOut === 'string' && stableOut !== '') writeFileSync(stableOut, text, 'utf8');
process.exit(0);
