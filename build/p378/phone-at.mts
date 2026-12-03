/**
 * Phase 378 (build/p378/SPEC.md §2.2, row P1): a PHONE through the SHIPPING
 * door, on loopback, at a tree. The spec step wrote this recorder on
 * 2026-12-02 and recorded the parent with it; the phase commits it unchanged
 * but for this header and the stable writer at its end, so the integrator and
 * lens A run the one recorder at both trees.
 *
 * The real door listener (`bind.startPocketDoor` over `inProcessDoor`, real
 * TLS 1.3 with mutual certificates, real PROXY v2 through a forwarder written
 * here), the shipping `PocketPairing`, `PocketRequestVerifier`,
 * `createPocketHandler`, `createPocketWriteHandler` and `createPocketRoutes`
 * (or HEAD's `createDeviceRoutes` when the tree has it), and the phone is
 * build/p316/node-phone.mjs, unedited: it pairs (window, present, Allow,
 * present again, the certificate adopted), lists, reads a screen, writes keys
 * and says one message. Every answer body is recorded byte for byte with the
 * clock fixed, so HEAD must reproduce the file exactly. The certificate and the
 * keys differ per run, so only their SHAPES are recorded.
 *
 * THE STABLE FORM (what build/p378/fixtures/parent-phone.json holds, sha256
 * 8fbea9fd…5888, 3,168 bytes). Two things in a run's record are the run's own:
 * the certificate's bytes, which the record already carries only as their
 * shape, and the Allow face's line naming the phone's fresh key. The stable
 * form leaves out EXACTLY that one line (`Allows the phone "Phone A", key ` and
 * the fingerprint of the phone this run made, compared whole, so a line HEAD
 * words differently stays in and the comparison goes red), writes every
 * character past U+007F as `\uXXXX` in lower case, compact, with no newline at
 * the end. The spec step derived the fixture that way from both trees' raw
 * records (equal key for key).
 *
 * WHAT IT STARTS. One door listener in this process on 127.0.0.1 and one
 * forwarder beside it, both closed in the `finally`; no Electron, no tmux, no
 * agent, no Tailscale, no ssh. It writes only under a `mkdtemp` it removes.
 *
 * Run it under the history block (sb.sh), from the tree being driven:
 *
 *   node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json <this file> <tree> [<stable.json>]
 *
 * `<tree>` is the checkout whose modules are driven (read by absolute path, so
 * the parent is driven with HEAD's copy of this file); `<stable.json>`, when
 * named, receives the stable form, and `cmp <stable.json>
 * build/p378/fixtures/parent-phone.json` is row P1's comparison. Stdout keeps
 * the spec step's `P378JSON{…}` line (the raw record, the key line in it), and
 * stderr the raw record's sha256 and the stable form's.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { connect, createServer, type Server } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const tree = process.argv[2];
if (typeof tree !== 'string') process.exit(2);
const stableOut = process.argv[3];
const scratch = mkdtempSync(join(tmpdir(), 'p378-phone-at-'));
const SEAL = '--p378-seal--';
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
      }
    }
  } as unknown as NodeJS.Module;
}
const NOW = 1_800_000_000_000;
const tls = await import(join(tree, 'src/main/pocket/tls.ts'));
const bind = await import(join(tree, 'src/main/pocket/bind.ts'));
const { inProcessDoor } = await import(join(tree, 'src/main/pocket/door/in-process.ts'));
const { createPocketHandler } = await import(join(tree, 'src/main/pocket/server.ts'));
const writesMod = await import(join(tree, 'src/main/pocket/writes.ts'));
const { createPocketRoutes } = await import(join(tree, 'src/main/pocket/routes.ts'));
const pairing = await import(join(tree, 'src/main/pocket/pairing.ts'));
const phoneLib = await import(join(tree, 'build/p316/node-phone.mjs'));
const deviceRoutesPath = join(tree, 'src/main/pocket/device-routes.ts');
const deviceRoutesMod = existsSync(deviceRoutesPath) ? await import(deviceRoutesPath) : null;

const NAME = 'mac.tail00000.ts.net';
const PORT = 8443;
const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];
const P1 = '/Users/someone/p1';
const S = (id: string, agent: string, extra: Record<string, unknown> = {}) => ({
  id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath: P1, cwd: P1, agent, status: 'idle', createdAt: NOW - 3_600_000, ...extra
});
const sessions = [S('s-claude-p1', 'claude'), S('s-shell-p1', 'shell')];
const SCREEN = {
  cols: 20, rows: 2, cursor: { x: 2, y: 1, visible: true }, alternate: false, ground: '#131417', ink: '#d8dbe2', caret: '#e8eaed',
  styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
  lines: [[{ text: 'hello 漢字', style: 0, cells: 10 }], [{ text: '> ', style: 0, cells: 2 }]],
  turn: '0378037803780378-0', asking: false, dialog: null, typable: true, depth: 0, space: '000000000378'
};
const facts = {
  sessions: () => sessions,
  projects: () => [{ id: 'proj-1', path: P1, name: 'p1' }],
  blockedSince: () => new Map(),
  wakes: () => [],
  activity: () => ({}),
  statusWord: (s: { status: string }) => ({ dot: 'dot', label: s.status }),
  agentLabel: (a: string) => `Agent ${a}`,
  machineLabel: () => null,
  emptyLine: 'Nothing needs you.',
  catchUp: async () => null,
  lastTurn: async () => ({ answerText: null, turnCount: 0 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  screen: async (s: { id: string }) => ({ sessionId: s.id, revision: '0000000003a8', at: NOW, unchanged: false, screen: SCREEN, why: null, sentence: null }),
  now: () => NOW
};
const writeLog: string[] = [];
const writes = {
  end: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  choose: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  say: async (i: { sessionId: string; text: string }) => (writeLog.push(`say ${i.sessionId} ${i.text}`), { outcome: 'done' }),
  keys: async (i: { sessionId: string; keys: unknown }) => (writeLog.push(`keys ${i.sessionId} ${JSON.stringify(i.keys)}`), { outcome: 'done' }),
  start: async () => ({ outcome: 'failed', sentence: 'never' }),
  remove: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  paste: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  rename: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never', name: null })
};

const identity = pairing.newIdentity().identity;
let phones: unknown[] = [];
let doorPin: string | null = null;
const fields = () => ({ funnelProgram: '/x/tailscale', tailnet: 'example.ts.net', publicName: NAME, publicPort: PORT, bindAtLaunch: true, routes: ALL, phones, pushAlerts: false });
const pinsOf = () => (phones as { id: string; clientKey: string }[]).map((p) => ({ phoneId: p.id, spkiSha256: pairing.clientKeyPinOf(p.clientKey) }));
const owner = new pairing.PocketPairing({
  identity: () => identity,
  fieldsNow: fields,
  savePhones: (next: unknown[]) => {
    phones = [...next];
    bind.updatePocketDoor({ pins: pinsOf() });
    return true;
  },
  publicKeyPin: () => doorPin,
  issueCertificate: (ck: string) => tls.issueClientCertificate(tls.pocketTlsMaterial()!.key, ck, Date.now()).toString('base64url')
});
const verifier = new pairing.PocketRequestVerifier({ identity: () => identity, phones: () => phones });
const isPhone = (id: string) => (phones as { id: string }[]).some((p) => p.id === id);
const routes = deviceRoutesMod !== null
  ? deviceRoutesMod.createDeviceRoutes({ facts, device: (id: string) => (isPhone(id) ? { scope: undefined } : null), served: (id: string) => (isPhone(id) ? ALL : []) })
  : createPocketRoutes(facts);
const write = writesMod.createPocketWriteHandler({
  shuttingDown: () => false,
  stillPaired: isPhone,
  routeServed: () => true,
  writes,
  device: (id: string) => (isPhone(id) ? (writesMod.phoneWriteDevice?.(writes) ?? { writes, sees: () => true, serves: () => true }) : writesMod.NO_WRITE_DEVICE),
  now: () => NOW
});
const handle = createPocketHandler({
  shuttingDown: () => false,
  routeServed: (id: string) => ALL.includes(id) || id === 'pair',
  deviceServes: (id: string, r: string) => isPhone(id) && ALL.includes(r),
  pairingWindowOpen: () => owner.windowOpen(),
  present: (p: unknown) => owner.present(p),
  verify: (input: unknown) => {
    const v = verifier.verify(input);
    return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
  },
  stillPaired: isPhone,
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
const seal = { available: () => true, seal: (t: string) => t, open: (b: unknown) => (typeof b === 'string' ? b : null) };
const spawn = inProcessDoor();
let forwarder: Server | null = null;
const out: Record<string, unknown> = {};
/** The Allow face's line naming THIS run's phone, the one line of the record a run makes its own (see the header). */
let ownKeyLine: string | null = null;
try {
  const started = await bind.startPocketDoor({
    handle, publicHost: { name: NAME, port: PORT }, pins: [], windowOpen: false, routes: [...ALL, 'pair'],
    identity: (o: Record<string, unknown>) => tls.ensureDoorIdentity({ ...o, seal }), identityPath: join(scratch, 'identity.json'), spawn
  });
  if (!started.ok) throw new Error(`door: ${started.reason}`);
  doorPin = pairing.spkiPinOf(started.publicKeyFingerprint);
  // THE FORWARDER: Funnel's place, writing a PROXY v2 TCP4 header from a fixed source, then piping.
  const header = Buffer.concat([Buffer.from('0d0a0d0a000d0a515549540a', 'hex'), Buffer.from([0x21, 0x11, 0, 12, 203, 0, 113, 7, 127, 0, 0, 1, 0x30, 0x39, 0x20, 0xfb])]);
  forwarder = createServer((c) => {
    const d = connect(started.localPort, '127.0.0.1', () => {
      d.write(header);
      c.pipe(d).pipe(c);
    });
    c.on('error', () => d.destroy());
    d.on('error', () => c.destroy());
  });
  await new Promise<void>((r) => forwarder!.listen(0, '127.0.0.1', () => r()));
  const fport = (forwarder.address() as { port: number }).port;
  // THE PAIRING, the phone's way.
  const offer = owner.open();
  bind.updatePocketDoor({ windowOpen: true });
  const qr = phoneLib.readOffer(offer.payload);
  out['qr keys'] = Object.keys(JSON.parse(offer.payload));
  const door = phoneLib.doorFrom(qr.offer ?? qr, fport);
  const phone = phoneLib.makePhone('Phone A', (qr.offer ?? qr).dx);
  ownKeyLine = `Allows the phone "Phone A", key ${String(phone.fingerprint)}`;
  const first = await phoneLib.present(door, phoneLib.sealPresentation((qr.offer ?? qr).ps, phone));
  out['POST /pair first'] = { status: first.status, body: first.body };
  const view = owner.view();
  out['view after present'] = { state: view.state, lines: view.lines };
  out['allow'] = owner.allow({ acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: view.lines, hashRead: view.hash });
  await new Promise((r) => setTimeout(r, 50));
  const second = await phoneLib.present(door, phoneLib.sealPresentation((qr.offer ?? qr).ps, phone));
  const ans = phoneLib.pairAnswerOf(second);
  out['POST /pair allowed shape'] = { status: second.status, keys: ans.keys, state: ans.state };
  const adopted = phoneLib.adoptCertificate(phone, ans.cert);
  out['certificate adopted'] = adopted.ok;
  const stranger = await phoneLib.present(door, phoneLib.sealPresentation((qr.offer ?? qr).ps, phoneLib.makePhone('Other', (qr.offer ?? qr).dx)));
  out['POST /pair second presenter after allow'] = { status: stranger.status, body: stranger.body };
  const list = await phoneLib.signedGet(phone, door, phoneLib.sessionsTarget({ show: 'all' }));
  out['GET /v1/sessions show=all'] = { status: list.status, body: list.body };
  const scr = await phoneLib.screenRead(phone, door, 's-claude-p1');
  out['GET /v1/screen s-claude-p1'] = { status: scr.status, answer: scr.answer, problems: phoneLib.screenAnswerProblems(scr.answer) };
  const k = await phoneLib.sendKeys(phone, door, 's-claude-p1', [{ t: 'x' }], { turn: SCREEN.turn, write: '0'.repeat(32) });
  out['POST /v1/keys'] = { status: k.status, body: k.body };
  const sy = await phoneLib.sayText(phone, door, 's-claude-p1', 'hello', { write: '1'.repeat(32) });
  out['POST /v1/say'] = { status: sy.status, body: sy.body };
  out['writes reached'] = writeLog;
  const stats = spawn.doors[spawn.doors.length - 1].stats();
  out['door counters'] = { forwarded: stats.forwarded, refused: Object.fromEntries(Object.entries(stats.refused).filter(([, n]) => (n as number) > 0)) };
} finally {
  forwarder?.close();
  await bind.stopPocketDoor?.();
  rmSync(scratch, { recursive: true, force: true });
}
const text = `P378JSON${JSON.stringify(out)}`;
console.log(text);
console.error(`sha256 ${createHash('sha256').update(text).digest('hex')}`);

/**
 * THE STABLE FORM (see the header): the record with this run's own key line
 * left out, compared whole, and every character past U+007F written as a
 * lower-case `\uXXXX`, compact, with no newline at the end.
 */
function stableOf(record: Record<string, unknown>, keyLine: string | null): string {
  const copy = JSON.parse(JSON.stringify(record)) as Record<string, unknown>;
  const view = copy['view after present'] as { lines?: unknown } | undefined;
  if (view !== undefined && Array.isArray(view.lines) && keyLine !== null) {
    const at = view.lines.indexOf(keyLine);
    if (at !== -1) view.lines.splice(at, 1);
  }
  return JSON.stringify(copy).replace(/[\u0080-￿]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
}
const stable = stableOf(out, ownKeyLine);
console.error(`stable sha256 ${createHash('sha256').update(stable).digest('hex')} (${String(Buffer.byteLength(stable))} bytes)`);
if (typeof stableOut === 'string' && stableOut !== '') writeFileSync(stableOut, stable, 'utf8');
process.exit(0);
