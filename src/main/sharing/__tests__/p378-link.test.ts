/**
 * The `tortie://join` link: its one parser, its five sentences, its slot and
 * its listener (Phase 378, build/p378/SPEC.md D18 to D23, D27, D28; rows K1 to
 * K5 of §8.1).
 *
 *   K1  every grammar case of D18: research 148 §4.3's forty real-key links and
 *       its context shapes, rebuilt here with keys made in this file, the
 *       trailing runs, case, the empty host, an unknown key, a repeated key,
 *       1,025 characters, a host in clear, a host outside `ts.net`, port 443,
 *       and every value rule; and the host rule held to the phone's own
 *       (`isPublicNameShape`, src/main/pocket/funnel.ts) over every host case.
 *   K2  D28's five sentences, said once each, each at most eight words, each
 *       given in its own case, at the minute boundaries.
 *   K3  the slot keeps the first link while a sheet is open and drops the
 *       second with one log line that names no part of it; a paste replaces;
 *       the renderer is handed five fields and never a key or the secret.
 *   K4  the listener over a fake `app`: its first statement is preventDefault,
 *       and the scheme is asked before anything else, the quit included.
 *   K5  no DNS, no socket, no file write and no project before Join: every case
 *       of K1 to K4 again with `dns`, `net`, `tls`, `http`, `https`, `fs` and
 *       the session core spied on, and the two modules' imports held to a list.
 *
 * Every key, name and folder here is made up (`mac.tail00000.ts.net`).
 */

import { createHash, createPrivateKey, createPublicKey, generateKeyPairSync, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const spies = vi.hoisted(() => ({
  logs: [] as { level: string; msg: string; fields: unknown }[],
  broadcasts: [] as unknown[][],
  core: { calls: 0 },
  io: new Map<string, number>()
}));

vi.mock('../../log', () => {
  const at =
    (level: string) =>
    (msg: string, fields?: unknown): void => {
      spies.logs.push({ level, msg, fields });
    };
  return { getLog: () => ({ error: at('error'), warn: at('warn'), info: at('info'), debug: at('debug') }) };
});
vi.mock('../../typed-events', () => ({
  broadcastEvent: (...args: unknown[]): void => {
    spies.broadcasts.push(args);
  },
  sendEvent: (): void => undefined
}));
// The project store: a link before Join may never reach the session core.
vi.mock('../../sessions', () => ({
  getGmuxCore: (): Promise<never> => {
    spies.core.calls += 1;
    return Promise.reject(new Error('the core was asked before Join'));
  }
}));

/** Wrap every function a module exports in a counter, so K5 can say none was called. */
async function counted(name: string, load: () => Promise<Record<string, unknown>>): Promise<Record<string, unknown>> {
  const real = await load();
  const out: Record<string, unknown> = { ...real };
  for (const [key, value] of Object.entries(real)) {
    if (typeof value !== 'function' || /^[A-Z]/.test(key)) continue;
    out[key] = (...args: unknown[]): unknown => {
      spies.io.set(`${name}.${key}`, (spies.io.get(`${name}.${key}`) ?? 0) + 1);
      return (value as (...a: unknown[]) => unknown)(...args);
    };
  }
  out['default'] = out;
  return out;
}
vi.mock('node:dns', (orig) => counted('dns', orig as () => Promise<Record<string, unknown>>));
vi.mock('node:dns/promises', (orig) => counted('dns/promises', orig as () => Promise<Record<string, unknown>>));
vi.mock('node:net', (orig) => counted('net', orig as () => Promise<Record<string, unknown>>));
vi.mock('node:tls', (orig) => counted('tls', orig as () => Promise<Record<string, unknown>>));
vi.mock('node:http', (orig) => counted('http', orig as () => Promise<Record<string, unknown>>));
vi.mock('node:https', (orig) => counted('https', orig as () => Promise<Record<string, unknown>>));
vi.mock('node:dgram', (orig) => counted('dgram', orig as () => Promise<Record<string, unknown>>));
vi.mock('node:child_process', (orig) => counted('child_process', orig as () => Promise<Record<string, unknown>>));
vi.mock('node:fs', (orig) => counted('fs', orig as () => Promise<Record<string, unknown>>));
vi.mock('node:fs/promises', (orig) => counted('fs/promises', orig as () => Promise<Record<string, unknown>>));

const link = await import('../link');
const arrival = await import('../arrival');
const { isPublicNameShape } = await import('../../pocket/funnel');
const { EVT_SHARING_ARRIVAL } = await import('@shared/ipc/sharing');

const HERE = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------------------
// Made-up links
// ---------------------------------------------------------------------------

const b64u = (b: Buffer | string): string => Buffer.from(b).toString('base64url');

/** A real key of its kind from a fixed seed, so every link below is the same on every run. */
function spkiFromSeed(kind: 'ed25519' | 'x25519', seed: number): string {
  const prefix = kind === 'ed25519' ? '302e020100300506032b657004220420' : '302e020100300506032b656e04220420';
  const pkcs8 = Buffer.concat([Buffer.from(prefix, 'hex'), Buffer.alloc(32, seed)]);
  const key = createPrivateKey({ key: pkcs8, format: 'der', type: 'pkcs8' });
  return b64u(createPublicKey(key).export({ format: 'der', type: 'spki' }));
}

const HOST = 'mac.tail00000.ts.net';
/** 2027-01-15 08:00 UTC, an epoch minute. */
const ENDS = 1_800_000_000_000;
const NOW = ENDS - 12 * 60 * 60_000;
const DK = spkiFromSeed('ed25519', 7);
const DX = spkiFromSeed('x25519', 9);
const FP = b64u(createHash('sha256').update('a made-up door key').digest());
const PS = b64u(Buffer.alloc(16, 0x5a));

type Key = 'v' | 'h' | 'p' | 'fp' | 'dk' | 'dx' | 'ps' | 'n' | 'e';
const ORDER: readonly Key[] = ['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'n', 'e'];

/** A link from fields; a field set to null is left out; `order` writes the keys in another order. */
function linkOf(over: Partial<Record<Key, string | null>> = {}, order: readonly Key[] = ORDER, head = 'tortie://join?'): string {
  const fields: Record<Key, string | null> = {
    v: '3',
    h: b64u(HOST),
    p: '8443',
    fp: FP,
    dk: DK,
    dx: DX,
    ps: PS,
    n: null,
    e: String(ENDS),
    ...over
  };
  return head + order.filter((k) => fields[k] !== null).map((k) => `${k}=${String(fields[k])}`).join('&');
}

const HONEST = linkOf();
const NAMED = linkOf({ n: b64u('shared-app') });

function reasonOf(text: unknown): string {
  const r = link.parseJoinLink(text);
  return r.ok ? 'ok' : r.reason;
}

beforeEach(() => {
  spies.logs.length = 0;
  spies.broadcasts.length = 0;
  arrival.resetJoinLinkSlotForTests();
});
afterEach(() => {
  arrival.resetJoinLinkSlotForTests();
});

// ---------------------------------------------------------------------------
// K1, the grammar
// ---------------------------------------------------------------------------

/** research 148 §4.3's forty real-key links, half naming a project, keys with `-` and `_` in them. */
function fortyRealKeyLinks(): string[] {
  const out: string[] = [];
  for (let i = 0; i < 40; i += 1) {
    const dk = b64u(generateKeyPairSync('ed25519').publicKey.export({ format: 'der', type: 'spki' }));
    const dx = b64u(generateKeyPairSync('x25519').publicKey.export({ format: 'der', type: 'spki' }));
    out.push(
      linkOf({
        dk,
        dx,
        fp: b64u(createHash('sha256').update(randomBytes(32)).digest()),
        ps: b64u(randomBytes(16)),
        n: i % 2 === 1 ? b64u('my-project_x') : null
      })
    );
  }
  return out;
}

/** Every K1 case: a label, the text, and the word it must read ('ok' or a refusal's reason). */
function grammarCases(): (readonly [string, unknown, string])[] {
  const cases: (readonly [string, unknown, string])[] = [
    ['the honest link', HONEST, 'ok'],
    ['the honest link naming its project', NAMED, 'ok'],
    ['port 10000', linkOf({ p: '10000' }), 'ok'],
    // research 148 §11's made-up link for the chat apps: its dk and dx are 47 bytes of zeros, not a key.
    ['research 148 §11 own chat-test link', 'tortie://join?v=3&h=ZXhhbXBsZS1tYWMudGFpbDAwMDAwMC50cy5uZXQ&p=8443&fp=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA&dk=MCowBQYDK2VwAyEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA&dx=MCowBQYDK2VuAyEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA&ps=AAAAAAAAAAAAAAAAAAAAAA&e=1796212800000', 'dk'],
    ['the same with keys of zeros the right size', `tortie://join?v=3&h=ZXhhbXBsZS1tYWMudGFpbDAwMDAwMC50cy5uZXQ&p=8443&fp=${'A'.repeat(43)}&dk=MCowBQYDK2VwAyEA${'A'.repeat(43)}&dx=MCowBQYDK2VuAyEA${'A'.repeat(43)}&ps=${'A'.repeat(22)}&e=1796212800000`, 'ok'],
    // Case: the scheme and the host in any case; the keys exactly.
    ['the scheme and host in capitals', HONEST.replace('tortie://join', 'TORTIE://JOIN'), 'ok'],
    ['the scheme and host mixed', HONEST.replace('tortie://join', 'Tortie://Join'), 'ok'],
    ['a key in capitals', HONEST.replace('?v=3', '?V=3'), 'unknown'],
    // White space a paste carries.
    ['a pasted link with a newline after', `${HONEST}\n`, 'ok'],
    ['a pasted link with spaces around', `  ${HONEST}  `, 'ok'],
    // The host the link names.
    ['tortie:join, no slashes (an empty host)', HONEST.replace('tortie://join', 'tortie:join'), 'host'],
    ['tortie:///join (an empty host)', HONEST.replace('tortie://join', 'tortie:///join'), 'host'],
    ['another host', HONEST.replace('tortie://join', 'tortie://joins'), 'host'],
    ['a user before the host', HONEST.replace('tortie://join', 'tortie://who@join'), 'host'],
    ['a port on the host', HONEST.replace('tortie://join', 'tortie://join:80'), 'host'],
    ['a path before the query', HONEST.replace('tortie://join?', 'tortie://join/?'), 'query'],
    ['the fragment form', HONEST.replace('tortie://join?', 'tortie://join#'), 'query'],
    ['the brief\'s path blob', `tortie://join/${b64u(JSON.stringify({ v: 3, host: HOST, port: 8443, fp: FP, dk: DK, dx: DX, ps: PS, exp: ENDS }))}`, 'query'],
    ['no query at all', 'tortie://join', 'query'],
    ['another scheme', HONEST.replace('tortie:', 'https:'), 'scheme'],
    ['the vscode scheme', 'vscode://file/Users/someone/p1', 'scheme'],
    // The keys.
    ['an unknown key', linkOf().replace('&e=', '&x=1&e='), 'unknown'],
    ['a repeated key', linkOf().replace('&fp=', '&p=8443&fp='), 'repeat'],
    ['a repeated n', linkOf({ n: b64u('a') }).replace('&e=', `&n=${b64u('b')}&e=`), 'repeat'],
    ['e first (research 148 order-e-first)', linkOf({}, ['e', 'v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'n']), 'order'],
    ['n after e', linkOf({ n: b64u('shared-app') }, ['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'e', 'n']), 'order'],
    ['p missing', linkOf({ p: null }), 'order'],
    ['an empty part', HONEST.replace('&p=', '&&p='), 'query'],
    ['a part with no value sign', HONEST.replace('&p=8443', '&p8443'), 'query'],
    ['research 148 ends-dash', 'tortie://join?v=3&e=1796212800000&ps=AAAAAAAAAAAAAAAAAAAA-A&n=YWJj-', 'order'],
    ['research 148 ends-under', 'tortie://join?v=3&e=1796212800000&ps=AAAAAAAAAAAAAAAAAAAA-A&n=YWJj_', 'order'],
    // Length.
    ['1,025 characters', HONEST + '.'.repeat(1_025 - HONEST.length), 'length'],
    ['1,024 characters, a run of full stops after e', HONEST + '.'.repeat(1_024 - HONEST.length), 'ok'],
    ['a megabyte', `${HONEST}${'x'.repeat(1 << 20)}`, 'length'],
    ['nothing', '', 'length'],
    ['not a string', 42, 'length'],
    ['undefined', undefined, 'length'],
    // v.
    ['v=2', linkOf({ v: '2' }), 'v'],
    ['v=03', linkOf({ v: '03' }), 'v'],
    ['v with a value sign in it', linkOf({ v: '=3' }), 'v'],
    // h.
    ['a host in clear', linkOf({ h: HOST }), 'h'],
    ['a host outside ts.net', linkOf({ h: b64u('mac.example.com') }), 'h'],
    ['the zone alone', linkOf({ h: b64u('ts.net') }), 'h'],
    ['a host in capitals', linkOf({ h: b64u('MAC.tail00000.ts.net') }), 'h'],
    ['a host with a trailing dot', linkOf({ h: b64u(`${HOST}.`) }), 'h'],
    ['a label starting with a hyphen', linkOf({ h: b64u('-mac.tail00000.ts.net') }), 'h'],
    ['a label of 64', linkOf({ h: b64u(`${'m'.repeat(64)}.tail00000.ts.net`) }), 'h'],
    ['a name of 254', linkOf({ h: b64u(`${'m.'.repeat(120)}${'a'.repeat(7)}.ts.net`) }), 'h'],
    ['a host percent-encoded', linkOf({ h: `%41${b64u(HOST)}` }), 'h'],
    ['a host not in its one base64url spelling', linkOf({ h: `${b64u(HOST).slice(0, -1)}${String.fromCharCode(b64u(HOST).charCodeAt(b64u(HOST).length - 1) + 1)}` }), 'h'],
    // p.
    ['port 443', linkOf({ p: '443' }), 'p'],
    ['port 08443', linkOf({ p: '08443' }), 'p'],
    ['no port value', linkOf({ p: '' }), 'p'],
    // fp.
    ['fp 31 bytes', linkOf({ fp: b64u(Buffer.alloc(31, 1)) }), 'fp'],
    ['fp with a padding bit set', linkOf({ fp: `${FP.slice(0, -1)}${FP.endsWith('A') ? 'B' : 'A'}` }), 'fp'],
    ['fp with a plus', linkOf({ fp: FP.replace(/.$/, '+') }), 'fp'],
    // dk and dx.
    ['dk an X25519 key', linkOf({ dk: DX }), 'dk'],
    ['dx an Ed25519 key', linkOf({ dx: DK }), 'dx'],
    ['dk 44 bytes of noise', linkOf({ dk: b64u(Buffer.alloc(44, 3)) }), 'dk'],
    ['dk one byte short', linkOf({ dk: b64u(Buffer.from(DK, 'base64url').subarray(0, 43)) }), 'dk'],
    // ps.
    ['ps 15 bytes', linkOf({ ps: b64u(Buffer.alloc(15, 1)) }), 'ps'],
    ['ps 17 bytes', linkOf({ ps: b64u(Buffer.alloc(17, 1)) }), 'ps'],
    // n.
    ['n holding an emoji', linkOf({ n: b64u('app 🐈') }), 'ok'],
    ['n of 64 units', linkOf({ n: b64u('n'.repeat(64)) }), 'ok'],
    ['n of 65 units', linkOf({ n: b64u('n'.repeat(65)) }), 'n'],
    ['n empty', linkOf({ n: '' }), 'n'],
    ['n a bidi override', linkOf({ n: b64u('app‮ppa') }), 'n'],
    ['n a tab', linkOf({ n: b64u('a\tb') }), 'n'],
    ['n not UTF-8', linkOf({ n: b64u(Buffer.from([0x61, 0xff, 0x62])) }), 'n'],
    ['n half a surrogate pair', linkOf({ n: b64u(Buffer.from([0xed, 0xa0, 0x80])) }), 'n'],
    ['n only spaces', linkOf({ n: b64u('   ') }), 'n'],
    ['n with a space before it', linkOf({ n: b64u(' app') }), 'n'],
    // e.
    ['e of 12 digits', linkOf({ e: String(ENDS).slice(1) }), 'e'],
    ['e of 14 digits', linkOf({ e: `${String(ENDS)}0` }), 'e'],
    ['e not a minute', linkOf({ e: String(ENDS + 1_000) }), 'e'],
    ['e with a sign', linkOf({ e: `+${String(ENDS).slice(1)}` }), 'e']
  ];
  // The trailing run chat text absorbs: each of D18's characters, alone and in runs.
  for (const c of link.JOIN_LINK_TRAILING) cases.push([`a trailing ${c}`, `${HONEST}${c}`, 'ok']);
  for (const run of ['?!', '...', '?)', '.)', '"', '>', ')]}', "'?"]) cases.push([`a trailing run ${run}`, `${HONEST}${run}`, 'ok']);
  cases.push(['a trailing ellipsis character', `${HONEST}…`, 'e']);
  cases.push(['a trailing word', `${HONEST}, thanks`, 'e']);
  // research 148's context shapes, as a paste would hand them whole.
  cases.push(['wrapped in brackets', `(${HONEST})`, 'scheme']);
  cases.push(['wrapped in angle brackets', `<${HONEST}>`, 'scheme']);
  cases.push(['quoted', `"${HONEST}"`, 'scheme']);
  cases.push(['after a word', `Join: ${HONEST}`, 'scheme']);
  cases.push(['glued to a word', `here${HONEST}`, 'scheme']);
  return cases;
}

describe('K1: the grammar of D18', () => {
  it('K1 the forty real-key links of research 148 §4.3 read whole, every key and the name what they say', () => {
    const named = HONEST.length + `&n=${b64u('my-project_x')}`.length;
    for (const text of fortyRealKeyLinks()) {
      const r = link.parseJoinLink(text);
      expect(r.ok, 'a real-key link').toBe(true);
      if (!r.ok) continue;
      expect(text).toContain(`dk=${r.link.dk}`);
      expect(text).toContain(`dx=${r.link.dx}`);
      expect(text).toContain(`ps=${r.link.ps}`);
      expect(r.link.host).toBe(HOST);
      expect(r.link.from).toBe('mac');
      expect(text.length).toBe(r.link.name === null ? HONEST.length : named);
      expect(r.link.name === null || r.link.name === 'my-project_x').toBe(true);
    }
  });

  it('K1 every grammar case reads the word it must', () => {
    const wrong: string[] = [];
    for (const [label, text, want] of grammarCases()) {
      const got = reasonOf(text);
      if (got !== want) wrong.push(`${label}: read ${got}, not ${want}`);
    }
    expect(wrong).toEqual([]);
  });

  it('K1 a link that reads whole says exactly what its fields say, and n is the project, From the first label', () => {
    const r = link.parseJoinLink(NAMED);
    expect(r).toEqual({
      ok: true,
      link: { host: HOST, port: 8443, fp: FP, dk: DK, dx: DX, ps: PS, name: 'shared-app', from: 'mac', ends: ENDS }
    });
    const bare = link.parseJoinLink(linkOf({ p: '10000' }));
    expect(bare.ok && bare.link.name === null && bare.link.port === 10000).toBe(true);
  });

  it('K1 every refusal carries the one sentence for a malformed link, and nothing of the text', () => {
    for (const [, text, want] of grammarCases()) {
      if (want === 'ok') continue;
      const r = link.parseJoinLink(text);
      expect(r.ok).toBe(false);
      if (r.ok) continue;
      expect(r.sentence).toBe(link.JOIN_LINK_NOT_TORTIE);
      expect(Object.keys(r).sort()).toEqual(['ok', 'reason', 'sentence']);
    }
  });

  it('K1 the host rule is the phone\'s own: isJoinLinkHost and isPublicNameShape agree on every host case', () => {
    const hosts = [
      HOST,
      'example-mac.tail000000.ts.net',
      'a.b.ts.net',
      'tail00000.ts.net',
      'ts.net',
      'mac.example.com',
      'MAC.tail00000.ts.net',
      `${HOST}.`,
      '-mac.tail00000.ts.net',
      'mac-.tail00000.ts.net',
      `${'m'.repeat(63)}.tail00000.ts.net`,
      `${'m'.repeat(64)}.tail00000.ts.net`,
      `${'m.'.repeat(120)}${'a'.repeat(6)}.ts.net`,
      `${'m.'.repeat(120)}${'a'.repeat(7)}.ts.net`,
      'mac..ts.net',
      'mac.tail_0.ts.net',
      'mac.tail00000.ts.net.evil',
      '',
      'mac tail.ts.net'
    ];
    for (const h of hosts) expect(link.isJoinLinkHost(h), h).toBe(isPublicNameShape(h));
  });

  it('K1 the one composer (joinLinkOf, src/main/pocket/invites.ts) writes a link this parser reads whole, field for field', async () => {
    const { joinLinkOf } = await import('../../pocket/invites');
    const secret = b64u(Buffer.alloc(16, 0x2c));
    const composed = joinLinkOf(
      { id: '0'.repeat(32), secret, project: '/Users/someone/p1', name: 'p1 · the app', level: 'read', routes: [], agent: 'claude', end: ENDS } as never,
      { publicName: HOST, publicPort: 10000 } as never,
      { signPublic: DK, exchangePublic: DX } as never,
      FP
    );
    expect(link.parseJoinLink(composed)).toEqual({
      ok: true,
      link: { host: HOST, port: 10000, fp: FP, dk: DK, dx: DX, ps: secret, name: 'p1 · the app', from: 'mac', ends: ENDS }
    });
    for (const c of link.JOIN_LINK_TRAILING) expect(link.parseJoinLink(`${composed}${c}`).ok).toBe(true);
    // The composer's bound on a name and the parser's are one number.
    const { POCKET_INVITE_NAME_MAX } = await import('../../pocket/pairing');
    expect(link.JOIN_LINK_NAME_MAX_UNITS).toBe(POCKET_INVITE_NAME_MAX);
  });

  it('K1 the honest link is about 300 characters, under the 668 research 148 measured at most', () => {
    expect(NAMED.length).toBeLessThan(400);
    expect(link.JOIN_LINK_MAX_CHARS).toBe(1_024);
  });
});

// ---------------------------------------------------------------------------
// K2, the five sentences
// ---------------------------------------------------------------------------

describe('K2: D28\'s five sentences', () => {
  it('K2 the five are exactly D28\'s words, distinct, and their word counts are 6, 4, 5, 9 and 5', () => {
    expect(link.JOIN_LINK_SENTENCES).toEqual([
      'This is not a Tortie link.',
      'This link has expired.',
      'This link is your own.',
      'This link does not match the Mac it names.',
      'This link no longer works.'
    ]);
    expect(new Set(link.JOIN_LINK_SENTENCES).size).toBe(5);
    // D28 spells the fourth in nine words; §5's "at most 8 each" miscounts it, and D28's words are kept.
    expect(link.JOIN_LINK_SENTENCES.map((s) => s.split(/\s+/).length)).toEqual([6, 4, 5, 9, 5]);
  });

  it('K2 an end more than 24 h + 60 s ahead is not a Tortie link, and at exactly that it is', () => {
    const r = link.parseJoinLink(HONEST);
    if (!r.ok) throw new Error('the honest link');
    expect(link.judgeJoinLink(r.link, ENDS - link.JOIN_LINK_AHEAD_MS, null)).toBeNull();
    expect(link.judgeJoinLink(r.link, ENDS - link.JOIN_LINK_AHEAD_MS - 1, null)).toEqual({ reason: 'ahead', sentence: link.JOIN_LINK_NOT_TORTIE });
  });

  it('K2 expired on this Mac only once its end and a minute have gone', () => {
    const r = link.parseJoinLink(HONEST);
    if (!r.ok) throw new Error('the honest link');
    expect(link.judgeJoinLink(r.link, ENDS + 60_000, null)).toBeNull();
    expect(link.judgeJoinLink(r.link, ENDS + 60_001, null)).toEqual({ reason: 'expired', sentence: link.JOIN_LINK_EXPIRED });
    expect(link.readJoinLink(HONEST, ENDS + 3_600_000, null)).toMatchObject({ ok: false, sentence: 'This link has expired.' });
  });

  it('K2 this Mac\'s own door is refused, in any case, and another Mac\'s is not', () => {
    const r = link.parseJoinLink(HONEST);
    if (!r.ok) throw new Error('the honest link');
    expect(link.judgeJoinLink(r.link, NOW, HOST)).toEqual({ reason: 'own', sentence: link.JOIN_LINK_OWN });
    expect(link.judgeJoinLink(r.link, NOW, HOST.toUpperCase())).toEqual({ reason: 'own', sentence: link.JOIN_LINK_OWN });
    expect(link.judgeJoinLink(r.link, NOW, 'other.tail00000.ts.net')).toBeNull();
    expect(link.judgeJoinLink(r.link, NOW, null)).toBeNull();
  });

  it('K2 the slot hands the renderer the sentence for each case, judged when it is pulled', () => {
    let now = NOW;
    arrival.setJoinLinkReaders({ now: () => now, ownPublicName: () => null });
    expect(arrival.pasteJoinLink('nonsense').refusal).toBe(link.JOIN_LINK_NOT_TORTIE);
    expect(arrival.pasteJoinLink(HONEST).refusal).toBeNull();
    now = ENDS + 120_000;
    expect(arrival.takeJoinArrival()?.refusal).toBe(link.JOIN_LINK_EXPIRED);
    now = NOW;
    arrival.setJoinLinkReaders({ ownPublicName: () => HOST });
    expect(arrival.takeJoinArrival()?.refusal).toBe(link.JOIN_LINK_OWN);
  });
});

// ---------------------------------------------------------------------------
// K3, the slot
// ---------------------------------------------------------------------------

/** Everything the log has been handed, as one string, for a search. */
const logText = (): string => JSON.stringify(spies.logs);

/** The parts of a link no log line may hold. */
function secretParts(text: string): string[] {
  const r = link.parseJoinLink(text);
  const parts = [text, text.slice(0, 60), b64u(HOST), HOST];
  if (r.ok) parts.push(r.link.ps, r.link.dk, r.link.dx, r.link.fp);
  return parts;
}

describe('K3: the slot keeps the first link while a sheet is open', () => {
  it('K3 a second arrival is dropped with one log line that names no part of it, and the first stays', () => {
    arrival.setJoinLinkReaders({ now: () => NOW });
    const second = linkOf({ ps: b64u(Buffer.alloc(16, 0x33)), h: b64u('other.tail00000.ts.net') });
    expect(arrival.arriveJoinLink(HONEST)).toBe('held');
    const first = arrival.takeJoinArrival();
    expect(first).not.toBeNull();
    expect(arrival.arriveJoinLink(second)).toBe('dropped');
    expect(spies.logs).toHaveLength(1);
    expect(spies.logs[0]).toMatchObject({ level: 'info', fields: { reason: 'held', size: second.length } });
    for (const part of secretParts(second)) expect(logText()).not.toContain(part);
    expect(arrival.takeJoinArrival()).toEqual(first);
  });

  it('K3 a pull never empties the slot, a release with its handle does, and then the next link is held', () => {
    expect(arrival.arriveJoinLink(HONEST)).toBe('held');
    const a = arrival.takeJoinArrival();
    expect(arrival.takeJoinArrival()).toEqual(a);
    expect(arrival.releaseJoinArrival('0'.repeat(32))).toBe(false);
    expect(arrival.releaseJoinArrival(a?.handle ?? '')).toBe(true);
    expect(arrival.takeJoinArrival()).toBeNull();
    expect(arrival.arriveJoinLink(NAMED)).toBe('held');
    expect(arrival.takeJoinArrival()?.project).toBe('shared-app');
  });

  it('K3 his paste into the sheet replaces the held link (it is the sheet\'s own content), under a new handle', () => {
    arrival.setJoinLinkReaders({ now: () => NOW });
    arrival.arriveJoinLink(HONEST);
    const before = arrival.takeJoinArrival();
    const pasted = arrival.pasteJoinLink(NAMED);
    expect(pasted.handle).not.toBe(before?.handle);
    expect(pasted.project).toBe('shared-app');
    expect(arrival.takeJoinArrival()).toEqual(pasted);
    expect(spies.logs).toHaveLength(0);
  });

  it('K3 the renderer is handed five fields and never a key or the secret; the handle is 16 random bytes', () => {
    arrival.setJoinLinkReaders({ now: () => NOW });
    const a = arrival.pasteJoinLink(NAMED);
    expect(Object.keys(a).sort()).toEqual(['ends', 'from', 'handle', 'project', 'refusal']);
    expect(a).toMatchObject({ project: 'shared-app', from: 'mac', ends: ENDS, refusal: null });
    expect(a.handle).toMatch(/^[0-9a-f]{32}$/);
    const said = JSON.stringify(a);
    for (const v of [PS, DK, DX, FP, b64u(HOST), HOST]) expect(said).not.toContain(v);
    const b = arrival.pasteJoinLink(NAMED);
    expect(b.handle).not.toBe(a.handle);
  });

  it('K3 Join takes the link out of the slot once; a refused link stays and says why; another handle gets nothing', () => {
    let now = NOW;
    arrival.setJoinLinkReaders({ now: () => now });
    const a = arrival.pasteJoinLink(HONEST);
    expect(arrival.claimJoinLink('f'.repeat(32))).toBeNull();
    now = ENDS + 120_000;
    expect(arrival.claimJoinLink(a.handle)).toEqual({ refusal: link.JOIN_LINK_EXPIRED });
    expect(arrival.takeJoinArrival()?.handle).toBe(a.handle);
    now = NOW;
    const claimed = arrival.claimJoinLink(a.handle);
    expect(claimed !== null && 'link' in claimed && claimed.link.ps === PS).toBe(true);
    expect(arrival.takeJoinArrival()).toBeNull();
    expect(arrival.claimJoinLink(a.handle)).toBeNull();
    const bad = arrival.pasteJoinLink('tortie://join?v=2');
    expect(arrival.claimJoinLink(bad.handle)).toEqual({ refusal: link.JOIN_LINK_NOT_TORTIE });
  });
});

// ---------------------------------------------------------------------------
// K4, the listener over a fake app
// ---------------------------------------------------------------------------

type OpenUrl = (event: { preventDefault(): void }, url: unknown) => void;

function fakeApp(): { app: { on: (e: string, cb: OpenUrl) => unknown; focus: ReturnType<typeof vi.fn> }; listeners: Map<string, OpenUrl[]> } {
  const listeners = new Map<string, OpenUrl[]>();
  const app = {
    on: (e: string, cb: OpenUrl): unknown => {
      listeners.set(e, [...(listeners.get(e) ?? []), cb]);
      return app;
    },
    focus: vi.fn()
  };
  return { app, listeners };
}

function listen(state: { ready: boolean; quitting: boolean }): { fire: (url: unknown) => void; order: string[]; app: ReturnType<typeof fakeApp>['app'] } {
  const { app, listeners } = fakeApp();
  const order: string[] = [];
  arrival.installJoinLinkListener(app as unknown as Parameters<typeof arrival.installJoinLinkListener>[0], {
    ready: () => {
      order.push('ready');
      return state.ready;
    },
    quitting: () => {
      order.push('quitting');
      return state.quitting;
    },
    reveal: () => {
      order.push('reveal');
    }
  });
  expect([...listeners.keys()]).toEqual(['open-url']);
  const [handler] = listeners.get('open-url') ?? [];
  return {
    fire: (url: unknown) => {
      handler?.({ preventDefault: () => order.push('prevent') }, url);
    },
    order,
    app
  };
}

describe('K4: the listener\'s first statements, over a fake app', () => {
  it('K4 preventDefault first, then the scheme: another scheme is dropped before the quit is even asked', () => {
    const l = listen({ ready: true, quitting: true });
    const other = 'https://example.com/a/private/path?x=1';
    l.fire(other);
    expect(l.order).toEqual(['prevent']);
    expect(spies.logs).toEqual([
      { level: 'info', msg: `a link was dropped (scheme, ${String(other.length)} characters)`, fields: { reason: 'scheme', size: other.length } }
    ]);
    expect(logText()).not.toContain('example.com');
    l.fire(undefined);
    expect(l.order).toEqual(['prevent', 'prevent']);
    expect(arrival.takeJoinArrival()).toBeNull();
    expect(spies.broadcasts).toEqual([]);
  });

  it('K4 a link while the app quits is dropped and lost; another tortie host is dropped; neither is read', () => {
    const quitting = listen({ ready: true, quitting: true });
    quitting.fire(HONEST);
    expect(quitting.order).toEqual(['prevent', 'quitting']);
    expect(spies.logs.at(-1)?.fields).toEqual({ reason: 'quitting', size: HONEST.length });
    const running = listen({ ready: true, quitting: false });
    running.fire('tortie://settings?open=phone');
    expect(running.order).toEqual(['prevent', 'quitting']);
    expect(spies.logs.at(-1)?.fields).toEqual({ reason: 'host', size: 'tortie://settings?open=phone'.length });
    expect(arrival.takeJoinArrival()).toBeNull();
    for (const part of secretParts(HONEST)) expect(logText()).not.toContain(part);
  });

  it('K4 a join link before ready waits in the slot for the window\'s own pull: no reveal, no nudge', () => {
    const l = listen({ ready: false, quitting: false });
    l.fire(HONEST);
    expect(l.order).toEqual(['prevent', 'quitting', 'ready']);
    expect(spies.broadcasts).toEqual([]);
    expect(arrival.takeJoinArrival()).not.toBeNull();
  });

  it('K4 a join link once ready is revealed and nudged, and app.focus is never touched', () => {
    const l = listen({ ready: true, quitting: false });
    l.fire(HONEST);
    expect(l.order).toEqual(['prevent', 'quitting', 'ready', 'reveal']);
    expect(spies.broadcasts).toEqual([[EVT_SHARING_ARRIVAL]]);
    expect(l.app.focus).not.toHaveBeenCalled();
    // A second while the sheet holds the first: dropped, nothing revealed or nudged again.
    l.fire(NAMED);
    expect(l.order).toEqual(['prevent', 'quitting', 'ready', 'reveal', 'prevent', 'quitting']);
    expect(spies.broadcasts).toHaveLength(1);
    expect(spies.logs.at(-1)?.fields).toEqual({ reason: 'held', size: NAMED.length });
  });

  it('K4 a malformed join link still fills the sheet, with its one sentence', () => {
    const l = listen({ ready: true, quitting: false });
    l.fire('tortie://join?v=3&h=nope');
    expect(arrival.takeJoinArrival()).toMatchObject({ refusal: link.JOIN_LINK_NOT_TORTIE, project: '', from: '' });
  });
});

// ---------------------------------------------------------------------------
// K5, nothing before Join
// ---------------------------------------------------------------------------

/** The import specifiers a module names, read with the TypeScript parser. */
function importsOf(file: string): string[] {
  const text = readFileSync(join(HERE, '..', file), 'utf8');
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  const out: string[] = [];
  const visit = (n: ts.Node): void => {
    if ((ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) && n.moduleSpecifier !== undefined && ts.isStringLiteral(n.moduleSpecifier)) {
      out.push(n.moduleSpecifier.text);
    }
    if (ts.isCallExpression(n) && (n.expression.kind === ts.SyntaxKind.ImportKeyword || (ts.isIdentifier(n.expression) && n.expression.text === 'require'))) {
      out.push(`dynamic: ${n.getText()}`);
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return out.sort();
}

describe('K5: no DNS, no socket, no file write and no project before Join', () => {
  it('K5 every case of K1 to K4 again reaches no dns, net, tls, http, https, dgram, child_process, fs or fs/promises call, and no session core', async () => {
    spies.io.clear();
    spies.core.calls = 0;
    arrival.setJoinLinkReaders({ now: () => NOW, ownPublicName: () => 'other.tail00000.ts.net' });
    for (const [, text] of grammarCases()) {
      link.parseJoinLink(text);
      link.readJoinLink(text, NOW, HOST);
      const a = arrival.pasteJoinLink(text);
      arrival.takeJoinArrival();
      arrival.claimJoinLink(a.handle);
      arrival.releaseJoinArrival(a.handle);
    }
    for (const text of fortyRealKeyLinks()) {
      const l = listen({ ready: true, quitting: false });
      l.fire(text);
      l.fire(text);
      const held = arrival.takeJoinArrival();
      if (held !== null) arrival.claimJoinLink(held.handle);
    }
    // Anything the cases set off a turn later (a dynamic import, a promise) lands before the count.
    await new Promise((r) => setTimeout(r, 50));
    expect([...spies.io.entries()]).toEqual([]);
    expect(spies.core.calls).toBe(0);
  });

  it('K5 the control: a call through a counted module IS counted, so the zero above is a reading and not a spy that counts nothing', async () => {
    // The probe review's: the row above reads an empty count, which a mock that never wrapped anything also
    // reads. One call through dns (a hostname that is not a string, which throws before any lookup) and one
    // through fs (a file that is not there) must each be counted once.
    spies.io.clear();
    const dns = await import('node:dns');
    const fs = await import('node:fs');
    try {
      (dns.lookup as unknown as (host: unknown, cb: () => void) => void)(378, () => undefined);
    } catch {
      /* thrown on the argument, before any question is asked */
    }
    fs.existsSync('/p378-k5-control-is-never-there');
    expect(spies.io.get('dns.lookup')).toBe(1);
    expect(spies.io.get('fs.existsSync')).toBe(1);
    spies.io.clear();
  });

  it('K5 the parser imports only node:crypto and two pure shared modules; the slot adds the log, the nudge and the parser', () => {
    expect(importsOf('link.ts')).toEqual(['@shared/ipc/pocket', '@shared/session-names', 'node:crypto']);
    expect(importsOf('arrival.ts')).toEqual(['../log', '../typed-events', './link', '@shared/ipc/sharing', 'node:crypto']);
  });
});
