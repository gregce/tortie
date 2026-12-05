/**
 * Phase 379, the integrator's seams (build/p379/SPEC.md D18, D6; §As built).
 *
 * The builders built both ends of seams that no builder's file list joined,
 * and the integrator joined them. Two are driven here:
 *
 *   I5  the link grammar (./link.ts, Phase 378's, in no builder's list) reads
 *       D18's ONE optional key, `m`, exactly `o`, after `n` and before `e`; a
 *       link without it reads exactly as at the parent, with no `flavor` key;
 *   I6  the arrival (./arrival.ts) carries the flavor and the Into folder for
 *       an `m=o` link only, the folder asked of a reader handed in (so a
 *       Sessions link reaches no file, as row K5 of p378-link.test.ts holds);
 *       since Phase 379.2 (build/p3792/SPEC.md row IN3) it carries
 *       `intoExisting` too, only when that reader names an existing folder.
 *
 *   I7  the three direction marks Phase 378.1 stated (U+200E, U+200F,
 *       U+061C) are refused in a name from a door on THIS Mac, in 378.1's one
 *       holder (`sharedNameOf`, ./held-text.ts), and the way back's names go
 *       through that holder before `visibleTextRefusal` (§13.4's one line);
 *       the shared rule (src/shared/session-names.ts), which the phone's
 *       vectors hold, still passes each.
 *
 * The third, the Shared folder line (D6) the host now draws into the owner
 * status from the coordinator's folder refusal or rules problem, has no row
 * here: it is read in the app run and by the verifiers (§As built).
 *
 * Each row is red under its own one-clause ablation, run by the integrator in
 * a scratch copy and named in the SPEC's §As built.
 */

import { createHash, createPrivateKey, createPublicKey } from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../../log', () => ({
  getLog: () => ({ error: () => undefined, warn: () => undefined, info: () => undefined, debug: () => undefined })
}));
vi.mock('../../typed-events', () => ({ broadcastEvent: (): void => undefined, sendEvent: (): void => undefined }));
vi.mock('electron', () => ({
  app: { getPath: () => '/nonexistent-p379-integration', isReady: () => true, isPackaged: false },
  safeStorage: { isEncryptionAvailable: () => false, encryptString: () => Buffer.alloc(0), decryptString: () => '' },
  BrowserWindow: { getAllWindows: () => [] }
}));

const link = await import('../link');
const arrival = await import('../arrival');

const b64u = (b: Buffer | string): string => Buffer.from(b).toString('base64url');

function spkiFromSeed(kind: 'ed25519' | 'x25519', seed: number): string {
  const prefix = kind === 'ed25519' ? '302e020100300506032b657004220420' : '302e020100300506032b656e04220420';
  const pkcs8 = Buffer.concat([Buffer.from(prefix, 'hex'), Buffer.alloc(32, seed)]);
  const key = createPrivateKey({ key: pkcs8, format: 'der', type: 'pkcs8' });
  return b64u(createPublicKey(key).export({ format: 'der', type: 'spki' }));
}

const HOST = 'mac.tail00000.ts.net';
const ENDS = 1_800_000_000_000;
const NOW = ENDS - 12 * 60 * 60_000;

type Key = 'v' | 'h' | 'p' | 'fp' | 'dk' | 'dx' | 'ps' | 'n' | 'm' | 'e';
const ORDER: readonly Key[] = ['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'n', 'm', 'e'];

function linkOf(over: Partial<Record<Key, string | null>> = {}, order: readonly Key[] = ORDER): string {
  const fields: Record<Key, string | null> = {
    v: '3',
    h: b64u(HOST),
    p: '10000',
    fp: b64u(createHash('sha256').update('a made-up door key').digest()),
    dk: spkiFromSeed('ed25519', 7),
    dx: spkiFromSeed('x25519', 9),
    ps: b64u(Buffer.alloc(16, 0x5a)),
    n: b64u('p1'),
    m: null,
    e: String(ENDS),
    ...over
  };
  return 'tortie://join?' + order.filter((k) => fields[k] !== null).map((k) => `${k}=${String(fields[k])}`).join('&');
}

describe('I5: the link grammar reads D18 m=o and nothing wider', () => {
  it('I5 an m=o link reads, flavor orchestrator; a link with no m has no flavor key at all (row P3)', () => {
    const orchestrator = link.parseJoinLink(linkOf({ m: 'o' }));
    expect(orchestrator.ok).toBe(true);
    if (orchestrator.ok) expect(orchestrator.link.flavor).toBe('orchestrator');
    const sessions = link.parseJoinLink(linkOf());
    expect(sessions.ok).toBe(true);
    if (sessions.ok) expect(Object.keys(sessions.link)).toEqual(['host', 'port', 'fp', 'dk', 'dx', 'ps', 'name', 'from', 'ends']);
    // m with no n: still after ps and before e.
    const nameless = link.parseJoinLink(linkOf({ n: null, m: 'o' }));
    expect(nameless.ok && nameless.link.flavor).toBe('orchestrator');
  });

  it('I5 every other m is refused whole: another value, empty, twice, out of order', () => {
    const reason = (t: string): string => {
      const r = link.parseJoinLink(t);
      return r.ok ? 'ok' : r.reason;
    };
    expect(reason(linkOf({ m: 'x' }))).toBe('m');
    expect(reason(linkOf({ m: 'O' }))).toBe('m');
    expect(reason(linkOf({ m: '' }))).toBe('m');
    expect(reason(linkOf({ m: 'oo' }))).toBe('m');
    expect(reason(`${linkOf({ m: 'o' })}&m=o`)).not.toBe('ok');
    expect(reason(linkOf({ m: 'o' }, ['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'm', 'n', 'e']))).toBe('order');
    expect(reason(linkOf({ m: 'o' }, ['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'n', 'e', 'm']))).not.toBe('ok');
  });
});

describe('I6: the arrival says the flavor and the Into folder of an m=o link alone', () => {
  it('I6 an m=o arrival carries flavor and the reader\'s folder; a Sessions arrival carries the parent\'s five keys and asks no folder', () => {
    arrival.resetJoinLinkSlotForTests();
    const asked: string[] = [];
    // Phase 379.2 (D6): the reader answers the one folder rule's reading, the folder and any existing one.
    arrival.setJoinLinkReaders({ now: () => NOW, ownPublicName: () => null, intoFor: (name) => (asked.push(name), { folder: `~/${name}`, existing: null }) });
    const sessions = arrival.pasteJoinLink(linkOf());
    expect(Object.keys(sessions).sort()).toEqual(['ends', 'from', 'handle', 'project', 'refusal']);
    expect(asked).toEqual([]);
    const orchestrator = arrival.pasteJoinLink(linkOf({ m: 'o' }));
    expect(orchestrator.flavor).toBe('orchestrator');
    expect(orchestrator.into).toBe('~/p1');
    expect(asked).toEqual(['p1']);
    arrival.resetJoinLinkSlotForTests();
  });

  it('I6 a refused m=o link (expired here) asks no folder', () => {
    arrival.resetJoinLinkSlotForTests();
    const asked: string[] = [];
    arrival.setJoinLinkReaders({ now: () => ENDS + 10 * 60_000, ownPublicName: () => null, intoFor: (name) => (asked.push(name), { folder: '~/x', existing: '~/y' }) });
    const late = arrival.pasteJoinLink(linkOf({ m: 'o' }));
    expect(late.refusal).not.toBeNull();
    expect(late.into ?? null).toBeNull();
    expect(Object.keys(late)).not.toContain('intoExisting');
    expect(asked).toEqual([]);
    arrival.resetJoinLinkSlotForTests();
  });

  it('IN3 (I6 moved, Phase 379.2 D7): intoExisting rides beside into only when the reader names an existing folder; otherwise the parent\'s arrival, key for key', () => {
    arrival.resetJoinLinkSlotForTests();
    const ORCHESTRATOR_KEYS = ['ends', 'flavor', 'from', 'handle', 'into', 'project', 'refusal'];
    arrival.setJoinLinkReaders({ now: () => NOW, ownPublicName: () => null, intoFor: () => ({ folder: '~/p1-2', existing: '~/p1' }) });
    const either = arrival.pasteJoinLink(linkOf({ m: 'o' }));
    expect(either.into).toBe('~/p1-2');
    expect(either.intoExisting).toBe('~/p1');
    expect(Object.keys(either).sort()).toEqual([...ORCHESTRATOR_KEYS, 'intoExisting'].sort());
    // A Sessions link never asks, so it never carries the key either.
    expect(Object.keys(arrival.pasteJoinLink(linkOf())).sort()).toEqual(['ends', 'from', 'handle', 'project', 'refusal']);
    // No existing folder named: no key at all, never an `intoExisting: null`.
    arrival.setJoinLinkReaders({ intoFor: () => ({ folder: '~/p1', existing: null }) });
    const free = arrival.pasteJoinLink(linkOf({ m: 'o' }));
    expect(free.into).toBe('~/p1');
    expect(Object.keys(free).sort()).toEqual(ORCHESTRATOR_KEYS);
    // No folder named at all (a name the home refuses, none free): into null, and no key.
    arrival.setJoinLinkReaders({ intoFor: () => null });
    const none = arrival.pasteJoinLink(linkOf({ m: 'o' }));
    expect(none.into).toBeNull();
    expect(Object.keys(none).sort()).toEqual(ORCHESTRATOR_KEYS);
    arrival.resetJoinLinkSlotForTests();
  });
});

describe('I7: the three direction marks are refused in a name from a door, on this Mac alone', () => {
  // Written as escapes, never as the marks themselves (as p3781-held-names.test.ts writes its plants).
  const MARKS = ['\u200E', '\u200F', '\u061C'];

  it('I7 sharedNameOf refuses each mark wherever it stands inside the cut; the shared rule still passes each', async () => {
    const held = await import('../held-text');
    const { sessionNameRefusal } = await import('@shared/session-names');
    for (const mark of MARKS) {
      for (const name of [`prod${mark}-21`, `${mark}prod`, `prod${mark}`, `x-1${mark}2${mark}3`]) {
        expect(held.sharedNameOf(name), JSON.stringify(name)).toBeNull();
        // The shared rule, the phone's rename and its vectors, does not move.
        expect(sessionNameRefusal(name), JSON.stringify(name)).toBeNull();
      }
    }
    // A control: the same name with no mark is held as itself.
    expect(held.sharedNameOf('prod-21')).toBe('prod-21');
    // A mark past the 120-unit cut is cut away with the rest, as an override is (378.1's N2).
    expect(held.sharedNameOf(`${'w'.repeat(120)}${MARKS[1] ?? ''}`)).toBe('w'.repeat(120));
  });

  it("I7 the way back's names go through the same holder, then visibleTextRefusal", async () => {
    const wayback = await import('../wayback-client');
    for (const mark of MARKS) expect(wayback.heldNameOf(`prod${mark}-21`)).toBeNull();
    // 378.1's cut and trim: 130 units are held as 120, and a leading tab is trimmed away.
    expect(wayback.heldNameOf('y'.repeat(130))).toBe('y'.repeat(120));
    expect(wayback.heldNameOf('\tclaude-8')).toBe('claude-8');
    expect(wayback.heldNameOf('claude-1')).toBe('claude-1');
    expect(wayback.heldNameOf(42)).toBeNull();
    // A zero-width joiner passes the shared rule and is refused by visibleTextRefusal (D34).
    expect(wayback.heldNameOf('a\u200Db')).toBeNull();
  });
});
