/**
 * build/p379/share-at.mts — ROW P3 of Phase 379 (build/p379/SPEC.md §0.1 item 3,
 * §2.3, §12 lens A, §13.3 step 6): a PHASE 378 SHARE, a Sessions share and not
 * an Orchestrator one, through the SHIPPING door on loopback, at a tree. The
 * spec step wrote it in its scratch on 2026-12-02 and ran it at the parent and
 * at the unchanged worktree, three more times at the parent, and again in its
 * second run on 2026-12-03; the probe builder committed it here unchanged but
 * for this header, and its stable output as build/p379/fixtures/parent-share.json
 * (sha256 55bbe2a9a81852b36e219217fbda48af9ecbb8092dfef23b6c10d1124512b35c,
 * 4,565 bytes). HEAD must reproduce that recording byte for byte: Phase 379
 * adds a flavor to a share, and a share that is not an Orchestrator must read,
 * hash and answer exactly as the parent's did.
 *
 * The owner's door is the shipping listener (`bind.startPocketDoor` over
 * `inProcessDoor`: real TLS 1.3, real mutual certificates), a PROXY v2
 * forwarder written here in Funnel's place, the shipping `createPocketHandler`,
 * `PocketRequestVerifier`, `createDeviceRoutes`, `createPocketWriteHandler`
 * over `scopedPocketWrites`, and the shipping `PocketInvites` for Share and the
 * join. The joining Mac is the shipping `src/main/sharing/link.ts` parser and
 * `src/main/sharing/client.ts` (`presentToDoor`, `ShareClient`), dialling the
 * forwarder by the harness dial (378 D33). Recorded: the join's answer, the
 * owner's stored scope, the sessions list, one session page, one screen, the
 * four writes at Read (each refused) and again after a raise (each landing),
 * and what reached the owner's writes. The per-run values (certificate, keys,
 * ids the joiner made, write ids, the invite's id and end) are recorded as
 * their SHAPES, so HEAD must reproduce the stable form byte for byte.
 *
 * Usage, under the history block, from the tree being driven:
 *   node <wt>/node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json <this file> <tree> [<stable.json>]
 * Nothing here spawns a process or reaches past loopback; it writes only under
 * a mkdtemp it removes.
 */
import { createHash } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { connect, createServer, type Server, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const tree = process.argv[2];
if (typeof tree !== 'string') process.exit(2);
const stableOut = process.argv[3];
const scratch = mkdtempSync(join(tmpdir(), 'p379-share-at-'));
const SEAL = '--p379-seal--';
{
  const req = createRequire(join(tree, 'package.json'));
  const electronPath = req.resolve('electron');
  req.cache[electronPath] = {
    id: electronPath,
    filename: electronPath,
    loaded: true,
    exports: {
      app: { getPath: () => scratch, isReady: () => true, isPackaged: false },
      safeStorage: {
        isEncryptionAvailable: () => true,
        encryptString: (t: string) => Buffer.from(`${SEAL}${t}`),
        decryptString: (b: Buffer) => b.toString().slice(SEAL.length)
      },
      BrowserWindow: { getAllWindows: () => [] }
    }
  } as unknown as NodeJS.Module;
}
const NOW = 1_800_000_000_000;
const tls = await import(join(tree, 'src/main/pocket/tls.ts'));
const bind = await import(join(tree, 'src/main/pocket/bind.ts'));
const { inProcessDoor } = await import(join(tree, 'src/main/pocket/door/in-process.ts'));
const { createPocketHandler } = await import(join(tree, 'src/main/pocket/server.ts'));
const writesMod = await import(join(tree, 'src/main/pocket/writes.ts'));
const { createDeviceRoutes } = await import(join(tree, 'src/main/pocket/device-routes.ts'));
const { scopedPocketWrites } = await import(join(tree, 'src/main/pocket/device-writes.ts'));
const scopeMod = await import(join(tree, 'src/main/pocket/device-scope.ts'));
const pairing = await import(join(tree, 'src/main/pocket/pairing.ts'));
const { PocketInvites } = await import(join(tree, 'src/main/pocket/invites.ts'));
const { parseJoinLink } = await import(join(tree, 'src/main/sharing/link.ts'));
const clientMod = await import(join(tree, 'src/main/sharing/client.ts'));

const NAME = 'mac.tail00000.ts.net';
const PORT = 10000;
const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];
const S = (id: string, agent: string, project: string, extra: Record<string, unknown> = {}) => ({
  id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath: project, cwd: project, agent, status: 'idle', createdAt: NOW - 3_600_000, ...extra
});
const OWNER_SESSIONS = [S('s-claude-p1', 'claude', P1), S('s-shell-p1', 'shell', P1), S('s-claude-p2', 'claude', P2), S('s-codex-p1', 'codex', P1)];
const SCREEN = {
  cols: 20, rows: 2, cursor: { x: 2, y: 1, visible: true }, alternate: false, ground: '#131417', ink: '#d8dbe2', caret: '#e8eaed',
  styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
  lines: [[{ text: 'hello 漢字', style: 0, cells: 10 }], [{ text: '> ', style: 0, cells: 2 }]],
  turn: '0379037903790379-0', asking: false, dialog: null, typable: true, depth: 0, space: '000000000379'
};
const facts = {
  sessions: () => OWNER_SESSIONS,
  projects: () => [{ id: 'proj-1', path: P1, name: 'p1' }, { id: 'proj-2', path: P2, name: 'p2' }],
  blockedSince: () => new Map(),
  wakes: () => [],
  activity: () => undefined,
  statusWord: (s: { status: string }) => ({ dot: 'idle', label: s.status }),
  agentLabel: (a: string) => `Agent ${a}`,
  machineLabel: () => null,
  emptyLine: 'Nothing needs you.',
  catchUp: async () => null,
  lastTurn: async () => ({ answerText: null, turnCount: 0 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  screen: async (s: { id: string }) => ({ sessionId: s.id, revision: '0000000003a9', at: NOW, unchanged: false, screen: SCREEN, why: null, sentence: null }),
  now: () => NOW
};
const writeLog: string[] = [];
/** A session this world holds: the verbs' own unknown-id answer for any other (377 D10). */
const known = (id: string): boolean => OWNER_SESSIONS.some((s) => s.id === id);
const gone = { outcome: 'refused', reason: 'gone', sentence: 'Session not found.' };
const writes = {
  end: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  choose: async (i: { sessionId: string; marker: string }) => (known(i.sessionId) ? (writeLog.push(`choose ${i.sessionId} ${i.marker}`), { outcome: 'done' }) : gone),
  say: async (i: { sessionId: string; text: string }) => (known(i.sessionId) ? (writeLog.push(`say ${i.sessionId} ${i.text}`), { outcome: 'done' }) : gone),
  keys: async (i: { sessionId: string; keys: unknown }) => (known(i.sessionId) ? (writeLog.push(`keys ${i.sessionId} ${JSON.stringify(i.keys)}`), { outcome: 'done' }) : gone),
  start: async () => ({ outcome: 'failed', sentence: 'never' }),
  remove: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  paste: async (i: { sessionId: string; text: string }) => (known(i.sessionId) ? (writeLog.push(`paste ${i.sessionId} ${i.text}`), { outcome: 'done' }) : gone),
  rename: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never', name: null })
};

const made = pairing.newIdentity();
let ownerStore: Record<string, unknown> & { phones: Array<Record<string, unknown> & { id: string; clientKey: string; scope?: unknown }>; invites?: unknown[] } = {
  identity: made.sealed, phones: [], publicPort: PORT, tailnetFacts: null, bindAtLaunch: true, enabled: true,
  pushAlerts: false, deadPushTokens: [], nameConfirmed: null, allowedRoutes: null
};
let doorPin: string | null = null;
const fields = () => ({
  funnelProgram: '/x/tailscale', tailnet: 'example.ts.net', publicName: NAME, publicPort: PORT, bindAtLaunch: true,
  routes: [...ALL], phones: ownerStore.phones, pushAlerts: false,
  invites: ((ownerStore.invites ?? []) as unknown[]).map((i) => pairing.inviteFieldsOf(i))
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
const routes = createDeviceRoutes({
  facts,
  device: (id: string) => {
    const d = deviceOf(id);
    return d === null ? null : { scope: d.scope };
  },
  served: (id: string) => servedTo(id)
});
const write = writesMod.createPocketWriteHandler({
  shuttingDown: () => false,
  stillPaired: (id: string) => deviceOf(id) !== null,
  routeServed: () => true,
  now: () => NOW,
  device: (id: string) => {
    const d = deviceOf(id);
    if (d === null) return writesMod.NO_WRITE_DEVICE;
    if (d.scope === undefined) return writesMod.phoneWriteDevice(writes);
    const scope = d.scope;
    const sees = (sessionId: string): boolean => OWNER_SESSIONS.some((s) => s.id === sessionId && scopeMod.sessionInScope(s, scope));
    return { writes: scopedPocketWrites(writes, sees), sees, serves: (r: string) => servedTo(id).includes(r) };
  }
});
const handle = createPocketHandler({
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
  write,
  answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId: string) => {
    switch (route.id) {
      case 'sessions': return routes.sessions(query, phoneId);
      case 'screen': return routes.screen(query, closing, phoneId);
      case 'session': { const id = query.get('id'); return id === null ? null : await routes.session(id, phoneId); }
      default: return null;
    }
  }
});

const out: Record<string, unknown> = {};
const spawn = inProcessDoor();
let forwarder: Server | null = null;
const forwardedSockets = new Set<Socket>();
const lines = { open: 0, peak: 0, made: 0 };
let shareClient: { close(): void } | null = null;
const placeholderWrite = (a: unknown) => {
  if (a === null || typeof a !== 'object') return a;
  const copy = { ...(a as Record<string, unknown>) };
  if (typeof copy['write'] === 'string') copy['write'] = `<write ${String((copy['write'] as string).length)} hex>`;
  return copy;
};
try {
  const drawn0 = pairing.describePocketDoor(fields());
  const record = pairing.confirmPocketDoor(fields(), { acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: drawn0.lines, hashRead: drawn0.hash });
  if (record === null) throw new Error('the door could not be confirmed');
  out['door hash before share'] = drawn0.hash;
  const seal = { available: () => true, seal: (t: string) => t, open: (b: unknown) => (typeof b === 'string' ? b : null) };
  const started = await bind.startPocketDoor({
    handle, publicHost: { name: NAME, port: PORT }, pins: [], windowOpen: false, routes: [...ALL, 'pair'],
    identity: (o: Record<string, unknown>) => tls.ensureDoorIdentity({ ...o, seal }), identityPath: join(scratch, 'identity.json'), spawn
  });
  if (!started.ok) throw new Error(`door: ${started.reason}`);
  doorPin = pairing.spkiPinOf(started.publicKeyFingerprint);
  const header = Buffer.concat([Buffer.from('0d0a0d0a000d0a515549540a', 'hex'), Buffer.from([0x21, 0x11, 0, 12, 203, 0, 113, 7, 127, 0, 0, 1, 0x30, 0x39, 0x20, 0xfb])]);
  forwarder = createServer((c) => {
    lines.open += 1;
    lines.made += 1;
    lines.peak = Math.max(lines.peak, lines.open);
    forwardedSockets.add(c);
    c.on('close', () => { lines.open -= 1; forwardedSockets.delete(c); });
    const d = connect(started.localPort, '127.0.0.1', () => { d.write(header); c.pipe(d).pipe(c); });
    c.on('error', () => d.destroy());
    d.on('error', () => c.destroy());
    c.on('close', () => d.destroy());
  });
  await new Promise<void>((r) => forwarder!.listen(0, '127.0.0.1', () => r()));
  const fport = (forwarder.address() as { port: number }).port;

  // SHARE, his press, through the shipping invites.
  const d = invites.draft(P1, 'p1');
  if (!('draft' in d)) throw new Error(`draft refused: ${d.refusal}`);
  const next = pairing.fieldsWithInvite(fields(), d.invite);
  const drawn = pairing.describePocketDoor(next);
  out['share lines (minute and folder masked)'] = drawn.lines.map((l: string) => l.replace(/before [A-Z][a-z]{2} [0-9]{2}:[0-9]{2}/, 'before <Ddd HH:MM>'));
  const shared = invites.confirm({ draft: d.draft, linesRead: drawn.lines, hashRead: drawn.hash });
  if (!('link' in shared)) throw new Error(`share refused: ${shared.refusal}`);
  bind.updatePocketDoor({ windowOpen: true, windowUntil: invites.deadline() ?? Date.now() + 60_000 });
  const reading = parseJoinLink(shared.link);
  if (!reading.ok) throw new Error(`link: ${reading.reason}`);
  const link = reading.link;
  out['link fields'] = Object.keys(link).sort();
  out['link keys in order'] = [...new URL(shared.link.replace('tortie://join', 'http://join/')).searchParams.keys()];

  // JOIN, the second Mac's press.
  const env = { GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(fport)}` };
  const door = { host: link.host, port: link.port, fp: link.fp, dk: link.dk, dx: link.dx };
  const dial = clientMod.shareDialFor(door, env);
  const keys = clientMod.newShareKeys();
  const present = await clientMod.presentToDoor({ door, dial, ps: link.ps, label: 'Second Mac', keys, stopped: () => false });
  out['join'] = { state: present.state, cert: present.state === 'allowed' ? '<certificate>' : null };
  if (present.state !== 'allowed') throw new Error('join refused');
  const joined = ownerStore.phones.find((p) => p.scope !== undefined);
  const scope = joined?.scope as Record<string, unknown> | undefined;
  out['owner stored scope'] = scope === undefined ? null : { keys: Object.keys(scope).sort(), project: scope['project'], level: scope['level'], agent: scope['agent'], routes: scope['routes'], invite: `<${String((scope['invite'] as string).length)} hex>` };
  out['owner device label'] = joined?.['label'] ?? null;
  out['owner invites left'] = (ownerStore.invites ?? []).length;
  out['door hash after join moved'] = pairing.describePocketDoor(fields()).hash !== drawn0.hash;

  const client = new clientMod.ShareClient({ door, device: { ...keys, cert: present.cert }, from: 'mac' }, { env });
  shareClient = client;
  out['sessions'] = await client.sessions();
  out['session s-claude-p1'] = await client.session('s-claude-p1');
  out['session s-shell-p1'] = await client.session('s-shell-p1');
  out['screen s-claude-p1'] = await client.screen('s-claude-p1', null);
  out['screen s-claude-p2'] = await client.screen('s-claude-p2', null);
  const atRead: Record<string, unknown> = {};
  atRead['keys'] = placeholderWrite(await client.keys('s-claude-p1', { keys: [{ t: 'x' }], turn: SCREEN.turn, dialog: null }));
  atRead['paste'] = placeholderWrite(await client.paste('s-claude-p1', { text: 'pasted', turn: SCREEN.turn, dialog: null }));
  atRead['say'] = placeholderWrite(await client.say('s-claude-p1', 'hello'));
  atRead['choose'] = placeholderWrite(await client.choose('s-claude-p1', { question: '0'.repeat(16), mark: '0'.repeat(12), marker: '1' }));
  out['writes at Read'] = atRead;
  out['writes reached at Read'] = [...writeLog];

  // HIS RAISE, as confirmRaise leaves the store: the device's scope raised.
  if (joined !== undefined) {
    ownerStore = { ...ownerStore, phones: ownerStore.phones.map((p) => (p.id === joined.id ? { ...p, scope: scopeMod.raisedScopeOf(p.scope) } : p)) };
  }
  const atRw: Record<string, unknown> = {};
  atRw['sessions level'] = (await client.sessions() as { level?: unknown } | null)?.level ?? null;
  atRw['keys'] = placeholderWrite(await client.keys('s-claude-p1', { keys: [{ t: 'x' }], turn: SCREEN.turn, dialog: null }));
  atRw['keys outside'] = placeholderWrite(await client.keys('s-shell-p1', { keys: [{ t: 'y' }], turn: SCREEN.turn, dialog: null }));
  atRw['paste'] = placeholderWrite(await client.paste('s-claude-p1', { text: 'pasted', turn: SCREEN.turn, dialog: null }));
  atRw['say'] = placeholderWrite(await client.say('s-claude-p1', 'hello'));
  out['writes at Read and write'] = atRw;
  out['writes reached after raise'] = writeLog.slice((out['writes reached at Read'] as string[]).length);
  out['counts'] = { linesPeak: client.counts().linesPeak, pollsPeak: client.counts().pollsPeak, forwarderPeak: lines.peak };
  const stats = spawn.doors[spawn.doors.length - 1].stats();
  out['door counters'] = { forwarded: stats.forwarded, refused: Object.fromEntries(Object.entries(stats.refused).filter(([, n]) => (n as number) > 0)) };
} finally {
  shareClient?.close();
  for (const c of forwardedSockets) c.destroy();
  await new Promise<void>((r) => (forwarder === null ? r() : forwarder.close(() => r())));
  await bind.stopPocketDoor?.();
  rmSync(scratch, { recursive: true, force: true });
}
const stable = JSON.stringify(out).replace(/[\u0080-￿]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
console.log(`P379SHARE${stable}`);
console.error(`stable sha256 ${createHash('sha256').update(stable).digest('hex')} (${String(Buffer.byteLength(stable))} bytes)`);
if (typeof stableOut === 'string' && stableOut !== '') writeFileSync(stableOut, stable, 'utf8');
process.exit(0);
