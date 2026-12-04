/**
 * A JOINING MAC DRAWS NO NAME IT CANNOT TRUST (Phase 378.1, build/p3781/SPEC.md
 * §5 and §6, rows N1 to H1).
 *
 * THE DOOR HERE IS THIS FILE'S OWN, AND IT IS THE HOSTILE MAC THAT SHARED. It
 * is a node https server on 127.0.0.1 (TLS 1.3, a door identity from the
 * tree's own `ensureDoorIdentity`, a client certificate from its own
 * `issueClientCertificate` over the key the presentation names, opened by its
 * own `openPresentationWith` under `SHARE_PAIRING_INFOS`) that verifies
 * nothing and answers what the test says. The joining Mac is the SHIPPING
 * client: `../arrival.ts`, `../sessions.ts`, `../client.ts` and `../store.ts`,
 * unedited, a link pasted into the slot, `joinShared`, then reads forced by
 * `openSharedProject`, the client dialling loopback by the harness dial (D33).
 *
 * `electron` is mocked with a reversible seal that records every plaintext
 * the joins file was sealed from, and `../../typed-ipc`, `../../typed-events`
 * and `../../log` are recorders, as `p378-client.test.ts` mocks them.
 *
 * Every planted string is written as escapes, never as the character it
 * plants, so this file holds no bidi control, line mark or control character
 * of its own. A REFUSED UNIT is asked of the name rule itself, one unit at a
 * time inside a short name, never by a second spelling of its table.
 *
 * Nothing here starts a process, opens a window or reaches past loopback.
 */

import { X509Certificate, createHash, generateKeyPairSync, randomBytes } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import type { ServerResponse } from 'node:http';
import { createServer as createHttpsServer, type Server } from 'node:https';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

let userData = '';
const MARKER = '--tortie-p3781-held--';
/** Every plaintext the joins file was sealed from, in order. */
const sharedPlaintexts: string[] = [];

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

/** The registrar's handlers by channel, and every broadcast. */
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
  const quiet = (): void => undefined;
  return { ...real, getLog: () => ({ error: quiet, warn: quiet, info: quiet, debug: quiet }) };
});

userData = mkdtempSync(join(tmpdir(), 'p3781-held-'));

const tls = await import('../../pocket/tls');
const dc = await import('../../pocket/door-crypto');
const { pasteJoinLink, resetJoinLinkSlotForTests } = await import('../arrival');
const { JOIN_LINK_SENTENCES } = await import('../link');
const client = await import('../client');
const sessions = await import('../sessions');
const store = await import('../store');
const held = await import('../held-text');
const { registerSharingIpc, broadcastSharing } = await import('../ipc');
const { sessionNameRefusal } = await import('@shared/session-names');
const { visibleName } = await import('@shared/visible-name');
const screenCopy = await import('@shared/screen-copy');
const replyCopy = await import('@shared/reply-copy');
const { POCKET_WRITE_SENTENCES } = await import('@shared/ipc/pocket');

const NAME = 'mac.tail00000.ts.net';
const PORT = 10000;
const FROM = 'mac';
const TURN = '0378037803780378-0';

// ---------------------------------------------------------------------------
// The hostile fixture (§5), and what the holder makes of each
// ---------------------------------------------------------------------------

/** §5's planted names, by key. */
const PLANTED: Record<string, string> = {
  rlo: 'deploy-\u202Edorp',
  lro: 'a\u202Db',
  rle: 'a\u202Bb',
  lre: 'a\u202Ab',
  pdf: 'a\u202Cb',
  lri: 'a\u2066b\u2069',
  rli: 'a\u2067b\u2069',
  fsi: 'a\u2068b\u2069',
  pdi: 'a\u2069b',
  nul: 'a\u0000b',
  tab: 'a\tb',
  lf: 'claude-1\nclaude-2',
  cr: 'a\rb',
  esc: 'a\u001b[31mb',
  del: 'a\u007fb',
  nel: 'a\u0085b',
  csi8: 'a\u009bb',
  ls: 'claude-1\u2028claude-2',
  ps: 'a\u2029b',
  high: 'a\ud800b',
  low: 'a\udc00b',
  empty: '',
  blank: '   ',
  'lead-ls': '\u2028claude-9',
  'lead-tab': '\tclaude-8',
  spaces: '  spaced  ',
  long130: 'y'.repeat(130),
  long1000: 'x'.repeat(1000),
  'pair-at-cut': `${'a'.repeat(119)}🐈`,
  honest: 'claude-1',
  cjk: '漢字のセッション',
  emoji: '🐈 cat',
  rlm: 'prod\u200F-21'
};

/** The classes the one name rule refuses whole: each reads as refused (null). */
const REFUSED_KEYS = [
  'rlo',
  'lro',
  'rle',
  'lre',
  'pdf',
  'lri',
  'rli',
  'fsi',
  'pdi',
  'nul',
  'tab',
  'lf',
  'cr',
  'esc',
  'del',
  'nel',
  'csi8',
  'ls',
  'ps',
  'high',
  'low',
  'empty',
  'blank',
  // MOVED ON PURPOSE BY PHASE 379 (build/p379/SPEC.md §As built): 378.1 stated
  // that a right-to-left mark passes, and carried this Mac's own refusal of the
  // three direction marks to Phase 379, which makes it in `sharedNameOf`.
  'rlm'
];

/** What every other planted name is held as (§5's HEAD column). */
const HELD_AS: Record<string, string> = {
  'lead-ls': 'claude-9',
  'lead-tab': 'claude-8',
  spaces: 'spaced',
  long130: 'y'.repeat(120),
  long1000: 'x'.repeat(120),
  'pair-at-cut': 'a'.repeat(119),
  honest: 'claude-1',
  cjk: '漢字のセッション',
  emoji: '🐈 cat'
};

/** A waiting row's planted question, and a row's planted status title: neither is ever drawn (D7). */
const QUESTION = 'Allow \u202Eelif\u2028eteled?';
const STATUS_TITLE = 'Failed (exit 1)\u202E';

/** The three planted sentences (§5). */
const SCREEN_SENTENCE = 'Tortie cannot\u202E reach\u2028this\u0007 session.';
const PAGE_SENTENCE = 'Busy \u2067reading\u2069\u0085now';
const WRITE_SENTENCE = `Typed\u202E\u2028${'z'.repeat(100_000)}`;

/** Every unit the name rule refuses wherever it stands, asked of the rule one unit at a time (a whole pair passes). */
function refusedUnits(s: string): number[] {
  const at: number[] = [];
  for (let i = 0; i < s.length; i += 1) {
    const u = s.charCodeAt(i);
    const isHigh = u >= 0xd800 && u <= 0xdbff;
    const isLow = u >= 0xdc00 && u <= 0xdfff;
    if (isHigh && i + 1 < s.length) {
      const v = s.charCodeAt(i + 1);
      if (v >= 0xdc00 && v <= 0xdfff) {
        i += 1;
        continue;
      }
    }
    if (isHigh || isLow || sessionNameRefusal(`a${String.fromCharCode(u)}b`)?.reason === 'character') at.push(i);
  }
  return at;
}

/** Every string a value holds, its keys included, however deep. */
function stringsOf(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) for (const v of value) stringsOf(v, out);
  else if (value !== null && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      out.push(k);
      stringsOf(v, out);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// The door: this file's own, answering what `world` says
// ---------------------------------------------------------------------------

interface World {
  rows(): unknown[];
  label: unknown;
  page(id: string): unknown;
  screen(id: string): unknown;
  scrollback(id: string): unknown;
  write(write: string): unknown;
}

/** One row of a sessions answer, of the shapes the door composes but its name. */
function row(sessionId: string, name: unknown, extra: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    sessionId,
    name,
    group: 0,
    machine: null,
    statusDot: 'idle',
    statusTitle: 'Idle',
    ageText: null,
    waiting: false,
    question: null,
    end: { state: 'none' },
    ...extra
  };
}

/** Every planted row, and the waiting row and the failed row of §5. */
function hostileRows(): unknown[] {
  return [
    ...Object.entries(PLANTED).map(([key, name]) => row(`s-${key}`, name)),
    row('s-asking', 'asking', { statusDot: 'attention', statusTitle: 'Needs input', ageText: '1m', waiting: true, question: QUESTION }),
    row('s-title', 'title', { statusDot: 'failed', statusTitle: STATUS_TITLE })
  ];
}

const HOSTILE_REPLY = { question: 'q000000000000001', mark: 'm1', pressable: ['1', '2'], command: 'rm -rf \u202E/', canSay: true, unknown: 'x' };

function hostilePage(id: string): unknown {
  return {
    session: {
      sessionId: id,
      name: 'page-\u202Eeman',
      question: 'q\u202Eq\u2028q',
      statusTitle: 'Idle\u202E',
      catchUp: { ask: 'ask \u2066line\u2069', outcome: 'out\u202Eome' },
      lastAnswer: 'answer\u0007bell\u2066x',
      endConfirm: { title: 'End\u202E', body: 'b\u0085', confirmLabel: 'End' },
      reply: HOSTILE_REPLY
    },
    at: Date.now()
  };
}

function hostileWorld(): World {
  return {
    rows: hostileRows,
    label: 'p1-\u202Etceles',
    page: hostilePage,
    screen: (id) => ({ sessionId: id, revision: '0123456789ab', at: Date.now(), unchanged: false, screen: null, why: 'unreachable', sentence: SCREEN_SENTENCE }),
    scrollback: (id) => ({ sessionId: id, at: Date.now(), why: 'busy', sentence: PAGE_SENTENCE, from: null, depth: null, wrap: null, space: null, rows: [], styles: [] }),
    write: (write) => ({ verb: 'keys', write, outcome: 'refused', reason: 'changed', sentence: WRITE_SENTENCE })
  };
}

let world: World = hostileWorld();

function sessionsAnswer(): unknown {
  const rows = world.rows();
  return {
    asked: { show: 'all', group: 'project', sort: 'recent', agent: null, machine: null },
    rows,
    groups: [{ id: 'g0000000000000000', label: world.label, machine: null, folder: null, count: rows.length, omitted: 0, waiting: false, collapsed: false }],
    agents: [],
    machines: [],
    total: rows.length,
    omitted: 0,
    at: Date.now(),
    ageNote: '',
    level: 'read-write'
  };
}

function respond(res: ServerResponse, body: unknown): void {
  const bytes = Buffer.from(JSON.stringify(body), 'utf8');
  res.writeHead(200, { 'content-type': 'application/json', 'content-length': String(bytes.length) });
  res.end(bytes);
}

const secret = randomBytes(16);
const identityMade = tls.ensureDoorIdentity({
  path: join(userData, 'identity.json'),
  seal: { available: () => true, seal: (t: string) => t, open: (b: unknown) => (typeof b === 'string' ? b : null) },
  names: { addresses: [], dnsNames: [NAME] }
} as never);
if (identityMade.kind !== 'ready') throw new Error('the door identity could not be made');
const identity = identityMade.identity;
const FP = createHash('sha256')
  .update(new X509Certificate(identity.certPem).publicKey.export({ type: 'spki', format: 'der' }))
  .digest('base64url');
const DK = generateKeyPairSync('ed25519').publicKey.export({ type: 'spki', format: 'der' }).toString('base64url');
const DX = generateKeyPairSync('x25519').publicKey.export({ type: 'spki', format: 'der' }).toString('base64url');

let server: Server | null = null;
let doorPort = 0;

/** A link to this file's door, with the project's name or none. */
function linkTo(name: string | null): string {
  const ends = Math.floor((Date.now() + 24 * 3_600_000) / 60_000) * 60_000;
  const b64u = (text: string): string => Buffer.from(text, 'utf8').toString('base64url');
  return (
    `tortie://join?v=3&h=${b64u(NAME)}&p=${String(PORT)}&fp=${FP}&dk=${DK}&dx=${DX}&ps=${secret.toString('base64url')}` +
    `${name === null ? '' : `&n=${b64u(name)}`}&e=${String(ends)}`
  );
}

const harnessEnv = (): NodeJS.ProcessEnv => ({ GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(doorPort)}` });

/** How many list reads the client has finished: a forced read waits on it. */
let listsDone = 0;

/** The shipping client, its list read counted when it ends. */
function countingClient(joinFacts: import('../client').ShareClientJoin): import('../client').ShareClient {
  const made = new client.ShareClient(joinFacts, { env: harnessEnv(), now: () => Date.now() });
  const real = made.sessions.bind(made);
  made.sessions = async () => {
    try {
      return await real();
    } finally {
      listsDone += 1;
    }
  };
  return made;
}

/** A fresh process's join through the shipping slot: no joins file, no state, then Join. Answers the project's id. */
async function joinFresh(link: string): Promise<string> {
  sessions.resetSharedProjectsForTests();
  resetJoinLinkSlotForTests();
  rmSync(join(userData, 'gmux', 'sharing'), { recursive: true, force: true });
  sessions.startSharedProjects({ env: harnessEnv, label: () => 'Test Mac', clientOf: countingClient });
  broadcastSharing({ owner: () => null });
  const arrival = pasteJoinLink(link);
  expect(arrival.refusal).toBeNull();
  const end = await sessions.joinShared(arrival.handle);
  expect(end.step).toBe('done');
  const projects = sessions.sharedProjects();
  expect(projects).toHaveLength(1);
  return projects[0]!.id;
}

/** One list read, forced, and waited on until main kept what it said. */
async function readOnce(projectId: string): Promise<void> {
  const before = listsDone;
  sessions.openSharedProject(projectId);
  await vi.waitFor(() => expect(listsDone).toBeGreaterThan(before), { timeout: 10_000, interval: 10 });
  await new Promise((resolve) => setImmediate(resolve));
}

/** The session main merged for one owner's id. */
function mergedOf(ownerId: string): import('@shared/types').Session | undefined {
  return sessions.sharedSessions().find((s) => s.id.endsWith(`:${ownerId}`));
}

/** The name in the last sealed plaintext of the joins file. */
function storedName(): string | undefined {
  const last = sharedPlaintexts[sharedPlaintexts.length - 1];
  return last === undefined ? undefined : (JSON.parse(last) as { joins: { name: string }[] }).joins[0]?.name;
}

const call = async (channel: string, ...args: unknown[]): Promise<unknown> => {
  const fn = ipcHandlers.get(channel);
  if (fn === undefined) throw new Error(`no handler for ${channel}`);
  return await fn({}, ...args);
};

beforeAll(async () => {
  server = createHttpsServer(
    { key: identity.keyPem, cert: identity.certPem, minVersion: 'TLSv1.3', maxVersion: 'TLSv1.3', requestCert: true, rejectUnauthorized: false },
    (req, res) => {
      const chunks: Buffer[] = [];
      req.on('data', (c: Buffer) => chunks.push(c));
      req.on('end', () => {
        const url = new URL(req.url ?? '/', 'https://door');
        const body = Buffer.concat(chunks).toString('utf8');
        const id = url.searchParams.get('id') ?? '';
        if (req.method === 'POST' && url.pathname === '/pair') {
          const inner = dc.openPresentationWith(secret, dc.SHARE_PAIRING_INFOS, JSON.parse(body) as never);
          const cert = tls.issueClientCertificate(identity.keyPem, inner === null ? '' : String(inner['ck']), Date.now());
          respond(res, { state: 'allowed', cert: cert.toString('base64url') });
          return;
        }
        if (req.method === 'GET' && url.pathname === '/v1/sessions') return respond(res, sessionsAnswer());
        if (req.method === 'GET' && url.pathname === '/v1/session') return respond(res, world.page(id));
        if (req.method === 'GET' && url.pathname === '/v1/screen') return respond(res, world.screen(id));
        if (req.method === 'GET' && url.pathname === '/v1/scrollback') return respond(res, world.scrollback(id));
        if (req.method === 'POST' && url.pathname.startsWith('/v1/')) {
          return respond(res, world.write((JSON.parse(body) as { write: string }).write));
        }
        res.writeHead(404, { 'content-length': '0' });
        res.end();
      });
    }
  );
  await new Promise<void>((resolve) => server!.listen(0, '127.0.0.1', () => resolve()));
  doorPort = (server.address() as { port: number }).port;
  registerSharingIpc({} as never, { owner: () => null });
}, 30_000);

afterAll(async () => {
  sessions.resetSharedProjectsForTests();
  server?.closeAllConnections();
  await new Promise<void>((resolve) => (server === null ? resolve() : server.close(() => resolve())));
  rmSync(userData, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// The holder, pure
// ---------------------------------------------------------------------------

describe('p3781 — the holder', () => {
  it('N1 each refused class of §5 is null, each other name is held as §5 says, and a value that is not a string is null', () => {
    for (const key of REFUSED_KEYS) expect(held.sharedNameOf(PLANTED[key]), key).toBeNull();
    for (const [key, want] of Object.entries(HELD_AS)) expect(held.sharedNameOf(PLANTED[key]), key).toBe(want);
    for (const value of [42, null, undefined, {}, ['claude-1'], true]) expect(held.sharedNameOf(value)).toBeNull();
    // Every name it answers passes the rule, unit by unit.
    for (const name of Object.values(PLANTED)) {
      const answered = held.sharedNameOf(name);
      if (answered !== null) expect(refusedUnits(answered)).toEqual([]);
    }
  });

  it('N2 a long honest name is cut to 120 units, never refused, and never inside a pair', () => {
    expect(held.sharedNameOf('n'.repeat(200))).toBe('n'.repeat(120));
    expect(held.sharedNameOf(PLANTED['long1000'])).toBe('x'.repeat(120));
    expect(held.sharedNameOf(PLANTED['pair-at-cut'])).toBe('a'.repeat(119));
    // A refused character past the cut is cut away with the rest.
    expect(held.sharedNameOf(`${'w'.repeat(125)}\u202E`)).toBe('w'.repeat(120));
  });

  it('N3 the name kept is the trimmed cut, never the raw text the rule passed', () => {
    expect(held.sharedNameOf(PLANTED['lead-ls'])).toBe('claude-9');
    expect(held.sharedNameOf(PLANTED['lead-tab'])).toBe('claude-8');
    expect(held.sharedNameOf(PLANTED['spaces'])).toBe('spaced');
    // A cut that leaves a space at its end is trimmed too.
    expect(held.sharedNameOf(`${'v'.repeat(119)} tail`)).toBe('v'.repeat(119));
  });

  it('S1 a sentence is written out, a half of a pair made U+FFFD, and cut to 1,000 units; null stays null', () => {
    expect(held.heldSentence(SCREEN_SENTENCE)).toBe('Tortie cannot<U+202E> reach<U+2028>this<U+0007> session.');
    expect(held.heldSentence(PAGE_SENTENCE)).toBe('Busy <U+2067>reading<U+2069><U+0085>now');
    const write = held.heldSentence(WRITE_SENTENCE);
    expect(write).toBe(`Typed<U+202E><U+2028>${'z'.repeat(979)}`);
    expect(write?.length).toBe(held.SHARE_SENTENCE_MAX_UNITS);
    const replaced = String.fromCharCode(0xfffd);
    expect(held.heldSentence('a\ud800b')).toBe(`a${replaced}b`);
    expect(held.heldSentence('a\udc00b')).toBe(`a${replaced}b`);
    expect(held.heldSentence('a🐈b')).toBe('a🐈b');
    for (const s of [SCREEN_SENTENCE, PAGE_SENTENCE, WRITE_SENTENCE, 'a\ud800b\udc00c']) {
      const out = held.heldSentence(s) ?? '';
      expect(refusedUnits(out)).toEqual([]);
      expect(out.length).toBeLessThanOrEqual(held.SHARE_SENTENCE_MAX_UNITS);
    }
    expect(held.heldSentence(null)).toBeNull();
    expect(held.heldSentence('')).toBe('');
  });

  it('S2 every honest sentence comes back byte for byte', () => {
    const honest: string[] = [];
    for (const mod of [screenCopy, replyCopy]) for (const v of Object.values(mod)) if (typeof v === 'string') honest.push(v);
    honest.push(...Object.values(POCKET_WRITE_SENTENCES));
    honest.push(client.SHARE_WRITE_NOT_SENT(FROM), client.SHARE_WRITE_NO_ANSWER(FROM), client.SHARE_WRITE_NOT_TAKEN(FROM));
    honest.push(...JOIN_LINK_SENTENCES);
    expect(honest.length).toBeGreaterThanOrEqual(29);
    for (const s of honest) expect(held.heldSentence(s)).toBe(s);
  });

  it('S3 reading only the first 1,002 units of a sentence never moves the answer', () => {
    const woman = '👩';
    const laptop = '💻';
    const zwj = String.fromCharCode(0x200d);
    const wellFormed = (s: string): string => (s as unknown as { toWellFormed(): string }).toWellFormed();
    const cut = (s: string): string => {
      if (s.length <= 1_000) return s;
      const c = s.slice(0, 1_000);
      const last = c.charCodeAt(c.length - 1);
      return last >= 0xd800 && last <= 0xdbff ? c.slice(0, -1) : c;
    };
    const reference = (s: string): string => cut(visibleName(wellFormed(s)));
    const cases: string[] = [];
    for (let lead = 990; lead <= 1_003; lead += 1) {
      // A joiner between two pictographs, at every place across the cut.
      cases.push(`${'x'.repeat(lead)}${woman}${zwj}${laptop}${'y'.repeat(20)}`);
      // A pair, and a half that stands alone, at every place across the cut.
      cases.push(`${'x'.repeat(lead)}${laptop}${'y'.repeat(20)}`);
      cases.push(`${'x'.repeat(lead)}\ud800${'y'.repeat(20)}`);
      cases.push(`${'x'.repeat(lead)}\u202E${'y'.repeat(20)}`);
    }
    cases.push(`${'\u2028'.repeat(1_200)}`, `${zwj.repeat(1_500)}`, WRITE_SENTENCE);
    for (const s of cases) expect(held.heldSentence(s)).toBe(reference(s));
  });

  it('K1 a stored name is held again when the joins file is read, and the row is kept', () => {
    const b64u = (text: string): string => Buffer.from(text, 'utf8').toString('base64url');
    const device = {
      signingKey: b64u('signing'),
      exchangeKey: b64u('exchange'),
      clientKey: b64u('client'),
      signPrivate: b64u('sign-private'),
      exchangePrivate: b64u('exchange-private'),
      clientPrivate: b64u('client-private'),
      cert: b64u('cert')
    };
    const base = {
      id: '0123456789abcdef',
      host: NAME,
      port: PORT,
      fp: Buffer.alloc(32, 7).toString('base64url'),
      dk: b64u('dk'),
      dx: b64u('dx'),
      from: FROM,
      name: 'p1',
      folder: 'p1 on mac',
      label: 'Test Mac',
      open: true,
      joinedAt: 1_800_000_000_000,
      device
    };
    expect(store.sharedJoinOf(base)?.name).toBe('p1');
    expect(store.sharedJoinOf({ ...base, name: 'Project Two' })?.name).toBe('Project Two');
    expect(store.sharedJoinOf({ ...base, name: 'p1-\u202Etceles' })?.name).toBe('p1');
    expect(store.sharedJoinOf({ ...base, name: 'p1\nother' })?.name).toBe('p1');
    expect(store.sharedJoinOf({ ...base, name: 42 })?.name).toBe('p1');
    expect(store.sharedJoinOf({ ...base, name: 'p1-\u202Etceles', folder: 'elsewhere' })?.name).toBe(FROM);
    expect(store.sharedJoinOf({ ...base, name: 'p1-\u202Etceles', folder: 'a\u2028b on mac' })?.name).toBe(FROM);
    expect(store.sharedJoinOf({ ...base, name: 'q'.repeat(256) })?.name).toBe('q'.repeat(120));
    expect(store.sharedJoinOf({ ...base, name: 'q'.repeat(300) })?.name).toBe('q'.repeat(120));
    // The row is kept whatever its name, with every other field as it was.
    const kept = store.sharedJoinOf({ ...base, name: '\u2066' });
    expect(kept).not.toBeNull();
    expect({ ...kept, name: 'p1' }).toEqual(base);
  });
});

// ---------------------------------------------------------------------------
// Through a hostile door
// ---------------------------------------------------------------------------

describe('p3781 — through a hostile door', () => {
  let projectId = '';
  let writesAtJoin = 0;
  let broadcastsFrom = 0;

  it('R1 every planted row is listed, each name held or `A session`, each with the status Phase 378 drew', async () => {
    world = hostileWorld();
    broadcastsFrom = broadcasts.length;
    projectId = await joinFresh(linkTo('p1'));
    writesAtJoin = sharedPlaintexts.length;
    // The client no longer refuses the answer for a name: it holds the whole planted list.
    expect(client.sessionsAnswerHolds(sessionsAnswer())).toBe(true);
    const merged = sessions.sharedSessions();
    expect(merged).toHaveLength(hostileRows().length);
    for (const key of REFUSED_KEYS) expect(mergedOf(`s-${key}`)?.name, key).toBe(held.SHARE_SESSION_NAME_FALLBACK);
    for (const [key, want] of Object.entries(HELD_AS)) expect(mergedOf(`s-${key}`)?.name, key).toBe(want);
    for (const key of Object.keys(PLANTED)) expect(mergedOf(`s-${key}`)?.status, key).toBe('idle');
    expect(mergedOf('s-asking')?.status).toBe('needs_input');
    expect(mergedOf('s-title')?.status).toBe('exited');
    expect(mergedOf('s-title')?.exitCode).toBeUndefined();
    for (const s of merged) expect(refusedUnits(s.name), s.id).toEqual([]);
  }, 30_000);

  it('R2 a refused name keeps the last good name this run held, else `A session`, a good one later is drawn, and a last good name goes with its row', async () => {
    world = { ...hostileWorld(), rows: () => [row('s-seven', 'claude-7'), row('s-never', '\u202Enever')] };
    await readOnce(projectId);
    expect(mergedOf('s-seven')?.name).toBe('claude-7');
    expect(mergedOf('s-never')?.name).toBe(held.SHARE_SESSION_NAME_FALLBACK);
    world = { ...hostileWorld(), rows: () => [row('s-seven', 'claude-\u202E7'), row('s-never', 'a\u2028b')] };
    await readOnce(projectId);
    expect(mergedOf('s-seven')?.name).toBe('claude-7');
    expect(mergedOf('s-never')?.name).toBe(held.SHARE_SESSION_NAME_FALLBACK);
    world = { ...hostileWorld(), rows: () => [row('s-seven', 42), row('s-never', 'claude-8')] };
    await readOnce(projectId);
    expect(mergedOf('s-seven')?.name).toBe('claude-7');
    expect(mergedOf('s-never')?.name).toBe('claude-8');
    // A last good name is pruned with its row, as its first-seen time is: a
    // session the door stopped listing that comes back refused reads `A session`.
    world = { ...hostileWorld(), rows: () => [row('s-never', 'claude-8')] };
    await readOnce(projectId);
    expect(mergedOf('s-seven')).toBeUndefined();
    world = { ...hostileWorld(), rows: () => [row('s-seven', `claude-${String.fromCharCode(0x202e)}7`), row('s-never', 'claude-8')] };
    await readOnce(projectId);
    expect(mergedOf('s-seven')?.name).toBe(held.SHARE_SESSION_NAME_FALLBACK);
  }, 30_000);

  it('R3 a name of any size or type refuses no answer: every row is listed, the label is cut and written once, and a page still answers its offer', async () => {
    world = { ...hostileWorld(), label: 'p1', rows: () => [row('s-one', 'claude-1')] };
    await readOnce(projectId);
    expect(sessions.sharedSessions().map((s) => s.name)).toEqual(['claude-1']);
    const writes = sharedPlaintexts.length;
    world = {
      ...hostileWorld(),
      label: 'L'.repeat(5_000),
      rows: () => [row('s-one', 'claude-1'), row('s-huge', 'h'.repeat(5_000)), row('s-number', 42)],
      page: (id) => ({ session: { sessionId: id, name: 'p'.repeat(5_000), question: null, reply: { ...HOSTILE_REPLY } }, at: 7 })
    };
    await readOnce(projectId);
    await readOnce(projectId);
    expect(sessions.sharedSessions().map((s) => s.name)).toEqual(['claude-1', 'h'.repeat(120), held.SHARE_SESSION_NAME_FALLBACK]);
    expect(sessions.sharedProjects()[0]?.name).toBe('L'.repeat(120));
    expect(sharedPlaintexts.length - writes).toBe(1);
    expect(storedName()).toBe('L'.repeat(120));
    const page = (await call('sharing:session', `${projectId}:s-one`)) as { session: { reply?: unknown } } | null;
    expect(page?.session.reply).toEqual({ question: 'q000000000000001', mark: 'm1', pressable: ['1', '2'], command: null, canSay: true });
  }, 30_000);

  it('L1 a refused label keeps the name it had, with nothing written; an honest one is written once', async () => {
    world = hostileWorld();
    const fresh = await joinFresh(linkTo('p1'));
    projectId = fresh;
    const atJoin = sharedPlaintexts.length;
    // The join's own read already met a refused label: the link's name stands.
    expect(sessions.sharedProjects()[0]?.name).toBe('p1');
    for (const label of ['p1-\u202Etceles', 'p\u2066x\u2069', 'p1\nother', 'p\u0000x', 'p\ud800x', '', '   ', 42, null]) {
      world = { ...hostileWorld(), label };
      await readOnce(projectId);
      expect(sessions.sharedProjects()[0]?.name, String(label)).toBe('p1');
      expect(sessions.sharedJoins()[0]?.name).toBe('p1');
    }
    expect(sharedPlaintexts.length - atJoin).toBe(0);
    world = { ...hostileWorld(), label: 'Project Two' };
    await readOnce(projectId);
    expect(sessions.sharedProjects()[0]?.name).toBe('Project Two');
    expect(sharedPlaintexts.length - atJoin).toBe(1);
    expect(storedName()).toBe('Project Two');
    world = { ...hostileWorld(), label: 'p1-\u202Etceles' };
    await readOnce(projectId);
    expect(sessions.sharedProjects()[0]?.name).toBe('Project Two');
    expect(sharedPlaintexts.length - atJoin).toBe(1);
    for (const plain of sharedPlaintexts.slice(writesAtJoin - 1)) {
      for (const s of stringsOf(JSON.parse(plain))) expect(refusedUnits(s)).toEqual([]);
    }
  }, 30_000);

  it('L2 a long or padded label is written once, never on every read', async () => {
    const writes = sharedPlaintexts.length;
    world = { ...hostileWorld(), label: 'q'.repeat(300) };
    await readOnce(projectId);
    await readOnce(projectId);
    await readOnce(projectId);
    expect(sessions.sharedProjects()[0]?.name).toBe('q'.repeat(120));
    expect(sharedPlaintexts.length - writes).toBe(1);
    world = { ...hostileWorld(), label: '  spaced  ' };
    await readOnce(projectId);
    await readOnce(projectId);
    expect(sessions.sharedProjects()[0]?.name).toBe('spaced');
    expect(sharedPlaintexts.length - writes).toBe(2);
    expect(storedName()).toBe('spaced');
  }, 30_000);

  it('L3 a link with no name keeps the From under a refused label', async () => {
    world = hostileWorld();
    projectId = await joinFresh(linkTo(null));
    const atJoin = sharedPlaintexts.length;
    expect(sessions.sharedProjects()[0]?.name).toBe(FROM);
    await readOnce(projectId);
    expect(sessions.sharedProjects()[0]?.name).toBe(FROM);
    expect(sharedPlaintexts.length - atJoin).toBe(0);
  }, 30_000);

  it('P1 the session page reaches the window as its held name and its reply offer, nothing else', async () => {
    world = hostileWorld();
    projectId = await joinFresh(linkTo('p1'));
    const page = (await call('sharing:session', `${projectId}:s-honest`)) as Record<string, unknown> | null;
    expect(page).not.toBeNull();
    expect(Object.keys(page!).sort()).toEqual(['at', 'session']);
    const session = page!['session'] as Record<string, unknown>;
    expect(Object.keys(session).sort()).toEqual(['name', 'reply', 'sessionId']);
    expect(session['sessionId']).toBe(`${projectId}:s-honest`);
    expect(session['name']).toBe('claude-1');
    expect(session['reply']).toEqual({ question: 'q000000000000001', mark: 'm1', pressable: ['1', '2'], command: null, canSay: true });
    expect(typeof page!['at']).toBe('number');
    for (const s of stringsOf(page)) expect(refusedUnits(s)).toEqual([]);
    // A session the list names `A session`, and one it does not list.
    const refusedRow = (await call('sharing:session', `${projectId}:s-rlo`)) as { session: { name: string } };
    expect(refusedRow.session.name).toBe(held.SHARE_SESSION_NAME_FALLBACK);
    const unlisted = (await call('sharing:session', `${projectId}:s-ghost`)) as { session: { name: string } };
    expect(unlisted.session.name).toBe(held.SHARE_SESSION_NAME_FALLBACK);
    // A page with no offer is handed none, and a page whose `at` is not a number reads 0.
    world = { ...hostileWorld(), page: (id) => ({ session: { sessionId: id, name: 'named-page', question: null }, at: 'soon' }) };
    const bare = (await call('sharing:session', `${projectId}:s-honest`)) as Record<string, unknown>;
    expect(bare).toEqual({ session: { sessionId: `${projectId}:s-honest`, name: 'named-page' }, at: 0 });
  }, 30_000);

  it('W1 the screen, a page and a write each answer the door\'s sentence written out, the write\'s outcome and reason as sent', async () => {
    world = hostileWorld();
    const target = sessions.sharedTargetOf(`${projectId}:s-honest`);
    expect(target).not.toBeNull();
    const screen = await target!.client.screen(target!.ownerId, null);
    expect(screen?.sentence).toBe('Tortie cannot<U+202E> reach<U+2028>this<U+0007> session.');
    expect(screen?.why).toBe('unreachable');
    const page = await target!.client.scrollback(target!.ownerId, { from: 0, count: 128, depth: 10, wrap: 80, keep: 'top' });
    expect(page?.sentence).toBe('Busy <U+2067>reading<U+2069><U+0085>now');
    expect(page?.why).toBe('busy');
    const written = await target!.client.keys(target!.ownerId, { keys: [{ t: 'x' }], turn: TURN, dialog: null });
    expect(written.outcome).toBe('refused');
    expect(written.reason).toBe('changed');
    expect(written.sentence).toBe(`Typed<U+202E><U+2028>${'z'.repeat(979)}`);
    for (const answer of [screen, page, written]) {
      expect((answer?.sentence ?? '').length).toBeLessThanOrEqual(held.SHARE_SENTENCE_MAX_UNITS);
      expect(refusedUnits(answer?.sentence ?? '')).toEqual([]);
    }
  }, 30_000);

  it('G1 nothing main hands the window holds a refused unit, the planted question or the planted status title', async () => {
    world = hostileWorld();
    await readOnce(projectId);
    const handed: unknown[] = [sessions.sharedProjects(), sessions.sharedSessions(), sessions.sharedJoins()];
    for (const b of broadcasts.slice(broadcastsFrom)) if (b.channel === 'sharing:joins') handed.push(b.payload);
    const id = `${projectId}:s-honest`;
    handed.push(await call('sharing:session', id));
    handed.push(await call('sharing:screen', { sessionId: id, since: null }));
    handed.push(await call('sharing:scrollback', { sessionId: id, from: 0, count: 128, depth: 10, wrap: 80, keep: 'top' }));
    handed.push(await call('sharing:keys', { sessionId: id, keys: [{ t: 'x' }], turn: TURN, dialog: null }));
    const strings = stringsOf(handed);
    expect(strings.length).toBeGreaterThan(100);
    for (const s of strings) {
      expect(refusedUnits(s), JSON.stringify(s.slice(0, 60))).toEqual([]);
      expect(s.includes('eteled') || s.includes('elif'), s.slice(0, 60)).toBe(false);
      expect(s.includes('Failed (exit'), s.slice(0, 60)).toBe(false);
    }
  }, 30_000);
});

// ---------------------------------------------------------------------------
// Through an honest door
// ---------------------------------------------------------------------------

const HONEST_SCREEN = {
  cols: 20,
  rows: 2,
  cursor: { x: 2, y: 1, visible: true },
  alternate: false,
  ground: '#131417',
  ink: '#d8dbe2',
  caret: '#e8eaed',
  styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
  lines: [[{ text: 'hello 漢字', style: 0, cells: 10 }], [{ text: '> ', style: 0, cells: 2 }]],
  turn: TURN,
  asking: false,
  dialog: null,
  typable: true,
  depth: 0,
  space: '000000000378'
};

describe('p3781 — through an honest door', () => {
  it('H1 every honest name, label, offer and sentence comes back as the door sent it, with one write for the new label', async () => {
    const names = ['name-s-claude-p1', 'Fix-Tests', 'cafe\u0301', '漢字のセッション', '🐈 cat'];
    const reply = { question: 'q000000000000002', mark: 'm2', pressable: ['1'], command: null, canSay: false };
    let screenWhy: string | null = null;
    let writeOutcome = 'done';
    world = {
      rows: () => names.map((name, i) => row(`s-${String(i)}`, name)),
      label: 'p1',
      page: (id) => ({ session: { sessionId: id, name: 'Fix-Tests', question: null, reply }, at: 1_800_000_000_000 }),
      screen: (id) =>
        screenWhy === null
          ? { sessionId: id, revision: '0000000003a8', at: Date.now(), unchanged: false, screen: HONEST_SCREEN, why: null, sentence: null }
          : { sessionId: id, revision: '0000000003a8', at: Date.now(), unchanged: false, screen: null, why: 'unreachable', sentence: screenCopy.SCREEN_UNREACHABLE },
      scrollback: (id) => ({ sessionId: id, at: Date.now(), why: 'moved', sentence: screenCopy.SCROLLBACK_MOVED, from: null, depth: null, wrap: null, space: null, rows: [], styles: [] }),
      write: (write) =>
        writeOutcome === 'done'
          ? { verb: 'keys', write, outcome: 'done', reason: null, sentence: null }
          : { verb: 'keys', write, outcome: 'refused', reason: 'changed', sentence: screenCopy.SCREEN_QUESTION_MOVED }
    };
    const projectId = await joinFresh(linkTo('p1'));
    const atJoin = sharedPlaintexts.length;
    expect(sessions.sharedSessions().map((s) => s.name)).toEqual(names);
    expect(sessions.sharedProjects()[0]?.name).toBe('p1');
    world = { ...world, label: 'Project Two' };
    await readOnce(projectId);
    await readOnce(projectId);
    expect(sessions.sharedProjects()[0]?.name).toBe('Project Two');
    expect(sessions.sharedJoins()[0]?.name).toBe('Project Two');
    expect(sharedPlaintexts.length - atJoin).toBe(1);
    const id = `${projectId}:s-0`;
    const page = (await call('sharing:session', id)) as Record<string, unknown>;
    expect(page).toEqual({ session: { sessionId: id, name: 'Fix-Tests', reply }, at: 1_800_000_000_000 });
    const target = sessions.sharedTargetOf(id)!;
    const screen = await target.client.screen(target.ownerId, null);
    expect(screen?.sentence).toBeNull();
    expect(screen?.screen).toEqual(HONEST_SCREEN);
    screenWhy = 'unreachable';
    expect((await target.client.screen(target.ownerId, null))?.sentence).toBe(screenCopy.SCREEN_UNREACHABLE);
    const back = await target.client.scrollback(target.ownerId, { from: 0, count: 128, depth: 10, wrap: 80, keep: 'top' });
    expect(back?.sentence).toBe(screenCopy.SCROLLBACK_MOVED);
    const done = await target.client.keys(target.ownerId, { keys: [{ t: 'x' }], turn: TURN, dialog: null });
    expect(done).toMatchObject({ outcome: 'done', reason: null, sentence: null });
    writeOutcome = 'refused';
    const refused = await target.client.keys(target.ownerId, { keys: [{ t: 'x' }], turn: TURN, dialog: null });
    expect(refused).toMatchObject({ outcome: 'refused', reason: 'changed', sentence: screenCopy.SCREEN_QUESTION_MOVED });
  }, 30_000);
});
