/**
 * HIS MAC'S PEER PORT (Phase 379, build/p379/SPEC.md D9 to D11, D25, D32;
 * §9.1 rows Y8 to Y11).
 *
 * `../peer-door.ts` is driven with every seam a fake but the hub of row Y11,
 * which is the SHIPPING `Hub` over a scratch bare repository: the hold's four
 * reasons to answer at once and its 12 s bound on a fake clock (Y8), the 20 ms
 * gather (Y9), a release only to the device it was sealed for (Y10), and every
 * pull page inside the door's bound over a tree larger than five pages (Y11).
 * Beside them, the bodies' one grammar, a superseded hold taking no ask, and
 * Remove ending a device's holds with nothing.
 *
 * `electron` is mocked with a scratch `userData`; the hub's git runs with
 * `GIT_CONFIG_NOSYSTEM=1` and `GIT_CONFIG_GLOBAL` pointed at an empty scratch
 * file, so no git configuration of the person's is read. Nothing here listens,
 * dials or starts anything but `git` in a scratch folder.
 */

import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

let userData = '';

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(`--p379-peer--${text}`, 'utf8'),
    decryptString: (buf: Buffer) => buf.toString('utf8').replace(/^--p379-peer--/, '')
  },
  BrowserWindow: { getAllWindows: () => [] }
}));

userData = mkdtempSync(join(tmpdir(), 'p379-peer-door-'));

const { createPeerDoor, holdQueryOf, pullQueryOf, proposeBodyOf, answerBodyOf, pageWithinBound, PEER_HOLD_GATHER_MS } = await import('../peer-door');
const { scopeRoutesFor } = await import('../../pocket/device-scope');
const { PEER_HOLD_ASKS_MAX_BYTES, PEER_HOLD_MS, PEER_PULL_PAGE_BYTES } = await import('../../pocket/door/limits');
const { DOOR_ANSWER_MAX_BYTES } = await import('../../pocket/door/wire');
const { Hub } = await import('../hub');
const { memberIdOf } = await import('../state-files');

type PocketPhoneFields = import('../../pocket/pairing').PocketPhoneFields;
type PeerAsk = import('../../pocket/peer-server').PeerAsk;
type PeerDoorDeps = import('../peer-door').PeerDoorDeps;
type HubOp = import('../state-files').HubOp;

const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const TIP_A = 'a'.repeat(40);
const TIP_B = 'b'.repeat(40);
const REV_A = '0123456789ab';
const REV_B = 'ba9876543210';

function deviceOf(n: number, project = P1, orchestrator = true): PocketPhoneFields {
  const signingKey = `signing-key-of-mac-${String(n)}`;
  return {
    id: `${String(n).repeat(32)}`.slice(0, 32),
    label: `Mac ${String(n)}`,
    signingKey,
    exchangeKey: `exchange-key-of-mac-${String(n)}`,
    clientKey: `client-key-of-mac-${String(n)}`,
    pushToken: '',
    pushEnvironment: '',
    scope: {
      project,
      level: 'read',
      agent: 'claude',
      routes: scopeRoutesFor('read', orchestrator ? 'orchestrator' : 'sessions'),
      invite: 'c'.repeat(32)
    }
  } as PocketPhoneFields;
}

/** A hub that answers a tip and tells its movers; nothing else of it is asked by a hold. */
function fakeHub(tip: string) {
  let at = tip;
  const movers = new Set<(tip: string) => void>();
  return {
    tip: () => at,
    move(next: string) {
      at = next;
      for (const cb of [...movers]) cb(next);
    },
    onMoved(cb: (tip: string) => void) {
      movers.add(cb);
      return () => movers.delete(cb);
    },
    page: async () => ({ tip: at, base: null, files: [], next: null }),
    proposed: [] as { op: HubOp; member: string; write: string }[],
    async propose(op: HubOp, member: string, write: string) {
      this.proposed.push({ op, member, write });
      return { op: op.op, write, outcome: 'done' as const, reason: null, holder: member, since: 1, tip: at };
    }
  };
}

/** One world of fakes: the hub, the asks, the releases and the list revisions. */
function world(tip = TIP_A) {
  const hub = fakeHub(tip);
  const asks = new Map<string, PeerAsk[]>();
  const releases = new Map<string, { gen: number; sealed: unknown }>();
  const revisions = new Map<string, string | null>();
  const askListeners = new Set<(id: string) => void>();
  const releaseAsked: string[] = [];
  const takes: { device: string; budget: number }[] = [];
  const holds: { device: string; holding: boolean }[] = [];
  const dropped: string[] = [];
  const delivered: { device: string; body: unknown }[] = [];
  const deps: Partial<PeerDoorDeps> = {
    hubFor: (folder) => (folder === P1 ? hub : null),
    releaseFor: (device, since) => {
      releaseAsked.push(device);
      const r = releases.get(device);
      return r !== undefined && r.gen > since ? r : null;
    },
    dropRelease: (device) => {
      dropped.push(device);
      releases.delete(device);
    },
    takeAsks: (device, budget) => {
      takes.push({ device, budget });
      const list = asks.get(device) ?? [];
      asks.set(device, []);
      return list;
    },
    deliver: (device, body) => {
      delivered.push({ device, body });
      return true;
    },
    onAsk: (cb) => {
      askListeners.add(cb);
      return () => askListeners.delete(cb);
    },
    listRevision: (device) => revisions.get(device) ?? REV_A,
    noteHold: (device, holding) => {
      holds.push({ device, holding });
    }
  };
  return {
    hub,
    deps,
    releases,
    revisions,
    releaseAsked,
    takes,
    holds,
    dropped,
    delivered,
    queueAsk(device: string, ask: PeerAsk) {
      asks.set(device, [...(asks.get(device) ?? []), ask]);
      for (const cb of [...askListeners]) cb(device);
    },
    /** The queue's word that an ask was queued, for one it then dropped on its own clock before any take. */
    announce(device: string) {
      for (const cb of [...askListeners]) cb(device);
    }
  };
}

const ASK = (n: number): PeerAsk => ({
  ask: `${String(n).padStart(32, '0')}`,
  route: 'screen',
  method: 'GET',
  target: `/v1/screen?id=s${String(n)}`,
  body: '',
  headers: {}
});

const query = (q: Record<string, string>): URLSearchParams => new URLSearchParams(q);
const QUIET = { hub: TIP_A, keys: '0', list: REV_A };

/** Resolve-tracking around a hold's promise. */
function track<T>(p: Promise<T>): { done: () => boolean; value: () => T | undefined } {
  let settled = false;
  let value: T | undefined;
  void p.then((v) => {
    settled = true;
    value = v;
  });
  return { done: () => settled, value: () => value };
}

afterEach(() => {
  vi.useRealTimers();
});

afterAll(() => {
  rmSync(userData, { recursive: true, force: true });
});

describe('p379 — his Mac\'s peer port', () => {
  it('Y8 a hold with nothing new is answered at 12 s, with the tip, no keys, the revision and no asks', async () => {
    vi.useFakeTimers();
    const w = world();
    const door = createPeerDoor({ host: () => null, ...w.deps });
    const held = track(door.hold(deviceOf(1), query(QUIET), () => false));
    await vi.advanceTimersByTimeAsync(PEER_HOLD_MS - 50);
    expect(held.done()).toBe(false);
    await vi.advanceTimersByTimeAsync(100);
    expect(held.done()).toBe(true);
    expect(held.value()).toEqual({ hub: TIP_A, keys: null, list: REV_A, asks: [] });
    // Its one take of asks at the answer, and the team told it began and ended.
    expect(w.holds).toEqual([
      { device: deviceOf(1).id, holding: true },
      { device: deviceOf(1).id, holding: false }
    ]);
    door.close();
  });

  it('Y8 a hold answers at once for an ask, a tip, a release and a list revision, each after the gather', async () => {
    vi.useFakeTimers();
    const d = deviceOf(1);
    for (const reason of ['ask', 'tip', 'release', 'list'] as const) {
      const w = world();
      const door = createPeerDoor({ host: () => null, ...w.deps });
      const held = track(door.hold(d, query(QUIET), () => false));
      await vi.advanceTimersByTimeAsync(2_000);
      expect(held.done(), reason).toBe(false);
      if (reason === 'ask') w.queueAsk(d.id, ASK(1));
      if (reason === 'tip') w.hub.move(TIP_B);
      if (reason === 'release') {
        w.releases.set(d.id, { gen: 1, sealed: { blob: 'x' } });
        door.poke(d.id);
      }
      if (reason === 'list') {
        w.revisions.set(d.id, REV_B);
        door.poke(d.id);
      }
      await vi.advanceTimersByTimeAsync(PEER_HOLD_GATHER_MS - 5);
      expect(held.done(), `${reason}: not before the gather`).toBe(false);
      await vi.advanceTimersByTimeAsync(10);
      expect(held.done(), `${reason}: at the gather`).toBe(true);
      const a = held.value() as { hub: string; keys: unknown; list: string; asks: PeerAsk[] };
      if (reason === 'ask') expect(a.asks).toEqual([ASK(1)]);
      if (reason === 'tip') expect(a.hub).toBe(TIP_B);
      if (reason === 'release') expect(a.keys).toEqual({ gen: 1, sealed: { blob: 'x' } });
      if (reason === 'list') expect(a.list).toBe(REV_B);
      door.close();
    }
  });

  it('Y8 an ask a take left for want of room is carried by the next hold at once; an announced ask the queue dropped costs one empty answer, never a loop', async () => {
    vi.useFakeTimers();
    const d = deviceOf(1);
    const w = world();
    // The queue's own budget rule (`../wayback-client.ts`'s `takeAsks`): in order, while the JSON fits.
    const queue: PeerAsk[] = [];
    const door = createPeerDoor({
      host: () => null,
      ...w.deps,
      takeAsks: (_device, budget) => {
        const out: PeerAsk[] = [];
        let used = 2;
        for (let next = queue[0]; next !== undefined; next = queue[0]) {
          const size = Buffer.byteLength(JSON.stringify(next), 'utf8') + 1;
          if (used + size > budget) break;
          out.push(next);
          queue.shift();
          used += size;
        }
        return out;
      }
    });
    const paste = (n: number, bytes: number): PeerAsk => ({ ...ASK(n), route: 'paste', method: 'POST', target: '/v1/paste', body: 'x'.repeat(bytes) });
    // Under half the budget, then one that no longer fits beside it.
    queue.push(paste(1, 600_000), paste(2, 1_000_000));
    expect(600_000 * 2).toBeLessThan(PEER_HOLD_ASKS_MAX_BYTES);
    expect(1_600_000).toBeGreaterThan(PEER_HOLD_ASKS_MAX_BYTES);
    w.announce(d.id);
    w.announce(d.id);
    const first = track(door.hold(d, query(QUIET), () => false));
    await vi.advanceTimersByTimeAsync(PEER_HOLD_GATHER_MS + 5);
    expect((first.value() as { asks: PeerAsk[] }).asks.map((a) => a.ask)).toEqual([paste(1, 0).ask]);
    const second = track(door.hold(d, query(QUIET), () => false));
    await vi.advanceTimersByTimeAsync(PEER_HOLD_GATHER_MS + 5);
    expect(second.done()).toBe(true);
    expect((second.value() as { asks: PeerAsk[] }).asks.map((a) => a.ask)).toEqual([paste(2, 0).ask]);
    // Nothing left: the next hold waits, until an ask the queue dropped before any take is announced.
    const third = track(door.hold(d, query(QUIET), () => false));
    await vi.advanceTimersByTimeAsync(PEER_HOLD_MS - 50);
    expect(third.done()).toBe(false);
    w.announce(d.id);
    await vi.advanceTimersByTimeAsync(PEER_HOLD_GATHER_MS + 5);
    expect((third.value() as { asks: PeerAsk[] }).asks).toEqual([]);
    // That empty take proved the queue empty: the hold after it waits out its bound.
    const fourth = track(door.hold(d, query(QUIET), () => false));
    await vi.advanceTimersByTimeAsync(PEER_HOLD_MS - 50);
    expect(fourth.done()).toBe(false);
    await vi.advanceTimersByTimeAsync(100);
    expect((fourth.value() as { asks: PeerAsk[] }).asks).toEqual([]);
    door.close();
  });

  it('Y8 an ask queued while no hold was held is carried by the next hold, after the gather, and only once', async () => {
    vi.useFakeTimers();
    const d = deviceOf(1);
    const w = world();
    const door = createPeerDoor({ host: () => null, ...w.deps });
    w.queueAsk(d.id, ASK(7));
    const held = track(door.hold(d, query(QUIET), () => false));
    await vi.advanceTimersByTimeAsync(PEER_HOLD_GATHER_MS - 5);
    expect(held.done()).toBe(false);
    await vi.advanceTimersByTimeAsync(10);
    expect((held.value() as { asks: PeerAsk[] }).asks).toEqual([ASK(7)]);
    // Taken: the next hold has nothing waiting and waits out its bound.
    const next = track(door.hold(d, query(QUIET), () => false));
    await vi.advanceTimersByTimeAsync(PEER_HOLD_MS - 50);
    expect(next.done()).toBe(false);
    await vi.advanceTimersByTimeAsync(100);
    expect((next.value() as { asks: PeerAsk[] }).asks).toEqual([]);
    door.close();
  });

  it('Y8 a release or a revision nobody poked is still seen within a second, and a query behind answers at its arrival', async () => {
    vi.useFakeTimers();
    const d = deviceOf(1);
    const w = world();
    const door = createPeerDoor({ host: () => null, ...w.deps });
    const unpoked = track(door.hold(d, query(QUIET), () => false));
    await vi.advanceTimersByTimeAsync(500);
    w.revisions.set(d.id, REV_B);
    await vi.advanceTimersByTimeAsync(1_200);
    expect(unpoked.done()).toBe(true);
    expect((unpoked.value() as { list: string }).list).toBe(REV_B);
    // A member whose query is behind (an old tip) is answered after the gather alone.
    const behind = track(door.hold(d, query({ ...QUIET, hub: TIP_B, list: REV_B }), () => false));
    await vi.advanceTimersByTimeAsync(PEER_HOLD_GATHER_MS + 5);
    expect(behind.done()).toBe(true);
    expect((behind.value() as { hub: string }).hub).toBe(TIP_A);
    door.close();
  });

  it('Y8 a hold closing answers within a tick and takes no ask; one that arrives closing answers nothing', async () => {
    vi.useFakeTimers();
    const d = deviceOf(1);
    const w = world();
    const door = createPeerDoor({ host: () => null, ...w.deps });
    let closing = false;
    const held = track(door.hold(d, query(QUIET), () => closing));
    await vi.advanceTimersByTimeAsync(1_000);
    closing = true;
    await vi.advanceTimersByTimeAsync(150);
    expect(held.done()).toBe(true);
    expect((held.value() as { asks: PeerAsk[] }).asks).toEqual([]);
    expect(w.takes).toEqual([]);
    expect(await door.hold(d, query(QUIET), () => true)).toBeNull();
    door.close();
  });

  it('Y9 asks queued inside the 20 ms gather ride ONE answer, taken once', async () => {
    vi.useFakeTimers();
    const d = deviceOf(1);
    const w = world();
    const door = createPeerDoor({ host: () => null, ...w.deps });
    const held = track(door.hold(d, query(QUIET), () => false));
    await vi.advanceTimersByTimeAsync(3_000);
    w.queueAsk(d.id, ASK(1));
    await vi.advanceTimersByTimeAsync(8);
    w.queueAsk(d.id, ASK(2));
    await vi.advanceTimersByTimeAsync(8);
    w.queueAsk(d.id, ASK(3));
    expect(held.done()).toBe(false);
    await vi.advanceTimersByTimeAsync(10);
    expect(held.done()).toBe(true);
    expect((held.value() as { asks: PeerAsk[] }).asks.map((a) => a.ask)).toEqual([ASK(1).ask, ASK(2).ask, ASK(3).ask]);
    expect(w.takes).toHaveLength(1);
    expect(w.takes[0]?.device).toBe(d.id);
    door.close();
  });

  it('Y10 a hold carries only its own device\'s release, whatever the query names', async () => {
    vi.useFakeTimers();
    const a = deviceOf(1);
    const b = deviceOf(2);
    const w = world();
    w.releases.set(a.id, { gen: 3, sealed: { for: 'a' } });
    // A keys module that answers whatever it holds, whatever generation it is
    // asked above: the port's own check is what keeps an old release off a hold.
    const releaseFor = (device: string): { gen: number; sealed: unknown } | null => {
      w.releaseAsked.push(device);
      return w.releases.get(device) ?? null;
    };
    const door = createPeerDoor({ host: () => null, ...w.deps, releaseFor });
    // B asks with keys=0, and with a query naming A's id in every way a query could.
    const bHold = track(door.hold(b, query({ ...QUIET, device: a.id, phone: a.id, keys: '0' }), () => false));
    await vi.advanceTimersByTimeAsync(PEER_HOLD_MS + 10);
    expect((bHold.value() as { keys: unknown }).keys).toBeNull();
    expect(w.releaseAsked.every((id) => id === b.id)).toBe(true);
    // A's own hold below its generation carries it; at its generation, not again.
    const aHold = track(door.hold(a, query({ ...QUIET, keys: '2' }), () => false));
    await vi.advanceTimersByTimeAsync(PEER_HOLD_GATHER_MS + 5);
    expect((aHold.value() as { keys: unknown }).keys).toEqual({ gen: 3, sealed: { for: 'a' } });
    const aAgain = track(door.hold(a, query({ ...QUIET, keys: '3' }), () => false));
    await vi.advanceTimersByTimeAsync(PEER_HOLD_MS + 10);
    expect((aAgain.value() as { keys: unknown }).keys).toBeNull();
    door.close();
  });

  it('Y10 Remove drops the release and ends the device\'s holds with nothing; a second hold supersedes the first and takes no ask', async () => {
    vi.useFakeTimers();
    const d = deviceOf(1);
    const w = world();
    const door = createPeerDoor({ host: () => null, ...w.deps });
    const first = track(door.hold(d, query(QUIET), () => false));
    await vi.advanceTimersByTimeAsync(100);
    const second = track(door.hold(d, query(QUIET), () => false));
    await vi.advanceTimersByTimeAsync(1);
    expect(first.done()).toBe(true);
    expect(w.takes).toEqual([]);
    expect(door.held()).toBe(1);
    door.deviceRemoved(d.id);
    await vi.advanceTimersByTimeAsync(1);
    expect(second.done()).toBe(true);
    expect(second.value()).toBeNull();
    expect(w.dropped).toEqual([d.id]);
    expect(door.held()).toBe(0);
    door.close();
  });

  it('Y10 a phone, a Sessions device and a device of another folder reach nothing here', async () => {
    const w = world();
    const door = createPeerDoor({ host: () => null, ...w.deps });
    const d1 = deviceOf(1);
    const phone: PocketPhoneFields = {
      id: d1.id,
      label: d1.label,
      signingKey: d1.signingKey,
      exchangeKey: d1.exchangeKey,
      clientKey: d1.clientKey,
      pushToken: '',
      pushEnvironment: ''
    };
    expect(await door.hold(phone, query(QUIET), () => false)).toBeNull();
    expect(await door.hold(deviceOf(2, P1, false), query(QUIET), () => false)).toBeNull();
    expect(await door.pull(deviceOf(3, P2), query({}))).toBeNull();
    expect(await door.propose(deviceOf(2, P1, false), Buffer.from('{}'))).toBeNull();
    expect(await door.answer(phone, Buffer.from('{"answers":[]}'))).toBeNull();
    door.close();
  });

  it('propose reads one grammar and decides as the verified device, never a member the body names', async () => {
    const w = world();
    const door = createPeerDoor({ host: () => null, ...w.deps });
    const d = deviceOf(1);
    const write = 'f'.repeat(32);
    const honest = Buffer.from(JSON.stringify({ op: { key: 'k1', op: 'take', stage: 'taken' }, write }));
    const answer = (await door.propose(d, honest)) as { outcome: string; holder: string };
    expect(answer.outcome).toBe('done');
    expect(w.hub.proposed).toEqual([{ op: { op: 'take', key: 'k1', stage: 'taken' }, member: memberIdOf(d.signingKey), write }]);
    const hostile = [
      { op: { key: 'k1', op: 'take', stage: 'taken' }, write, member: '000000000000' },
      { op: { key: 'k1', op: 'take', stage: 'taken', member: '000000000000' }, write },
      { op: { key: 'K1', op: 'take', stage: 'taken' }, write },
      { op: { key: 'k1', op: 'take', stage: 'taken' }, write: 'nope' },
      { op: { key: 'k1', op: 'push', stage: 'taken' }, write }
    ];
    for (const body of hostile) expect(proposeBodyOf(Buffer.from(JSON.stringify(body)))).toBeNull();
    expect(proposeBodyOf(Buffer.from('PACK\0\0\0\x02'))).toBeNull();
    expect(proposeBodyOf(Buffer.alloc(4_097, 0x20))).toBeNull();
    expect(w.hub.proposed).toHaveLength(1);
    door.close();
  });

  it('answer hands the way back the verified device\'s answers, and nothing that is not their shape', async () => {
    const w = world();
    const door = createPeerDoor({ host: () => null, ...w.deps });
    const d = deviceOf(1);
    expect(await door.answer(d, Buffer.from(JSON.stringify({ answers: [{ ask: 'x' }], list: { rows: [] } })))).toEqual({ ok: true });
    expect(w.delivered).toEqual([{ device: d.id, body: { answers: [{ ask: 'x' }], list: { rows: [] } } }]);
    expect(answerBodyOf(Buffer.from('{"answers":{},"list":1}'))).toBeNull();
    expect(answerBodyOf(Buffer.from('{"answers":[],"device":"x"}'))).toBeNull();
    expect(answerBodyOf(Buffer.alloc(1_048_577, 0x20))).toBeNull();
    door.close();
  });

  it('Y11 a hostile since or after never reaches the hub: it is asked the whole tree from its first page', async () => {
    const w = world();
    const asked: { since: string | null; after: string | null }[] = [];
    const hub = {
      ...w.hub,
      page: async (since: string | null, after: string | null) => {
        asked.push({ since, after });
        return { tip: TIP_A, base: null, files: [], next: null };
      }
    };
    const door = createPeerDoor({ host: () => null, ...w.deps, hubFor: (folder) => (folder === P1 ? hub : null) });
    const d = deviceOf(1);
    await door.pull(d, query({ since: TIP_B, after: 'rules/notes.md' }));
    await door.pull(d, query({ since: '--upload-pack=touch /tmp/x', after: 'rules/notes.md' }));
    await door.pull(d, query({ since: TIP_B, after: '../../../etc' }));
    await door.pull(d, query({ since: `${TIP_B}~1`, after: '' }));
    expect(asked).toEqual([
      { since: TIP_B, after: 'rules/notes.md' },
      { since: null, after: null },
      { since: null, after: null },
      { since: null, after: null }
    ]);
    door.close();
  });

  it('the hold and pull queries are read strictly: nonsense reads as holding nothing, a bad since or after asks the whole tree', () => {
    expect(holdQueryOf(query({ hub: TIP_A, keys: '7', list: REV_A }))).toEqual({ hub: TIP_A, keys: 7, list: REV_A });
    expect(holdQueryOf(query({ hub: 'HEAD', keys: '-1', list: 'x' }))).toEqual({ hub: null, keys: 0, list: null });
    expect(holdQueryOf(query({ keys: '007' }))).toEqual({ hub: null, keys: 0, list: null });
    expect(pullQueryOf(query({ since: TIP_A, after: 'state/claims/k1.json' }))).toEqual({ since: TIP_A, after: 'state/claims/k1.json' });
    for (const bad of [
      { since: '--upload-pack=x', after: 'state/claims/k1.json' },
      { since: TIP_A, after: '../../etc/passwd' },
      { since: TIP_A, after: 'rules/.git/config' },
      { since: `${TIP_A}^`, after: '' },
      { since: TIP_A, after: '-c core.pager=x' }
    ]) {
      expect(pullQueryOf(query(bad))).toEqual({ since: null, after: null });
    }
  });
});

describe('p379 — the pull pages, over the shipping hub', () => {
  const hubsDir = join(userData, 'hubs');
  const gitConfig = join(userData, 'gitconfig-empty');
  const envBefore = { nosystem: process.env['GIT_CONFIG_NOSYSTEM'], global: process.env['GIT_CONFIG_GLOBAL'] };

  beforeAll(() => {
    writeFileSync(gitConfig, '');
    process.env['GIT_CONFIG_NOSYSTEM'] = '1';
    process.env['GIT_CONFIG_GLOBAL'] = gitConfig;
  });

  afterAll(() => {
    if (envBefore.nosystem === undefined) delete process.env['GIT_CONFIG_NOSYSTEM'];
    else process.env['GIT_CONFIG_NOSYSTEM'] = envBefore.nosystem;
    if (envBefore.global === undefined) delete process.env['GIT_CONFIG_GLOBAL'];
    else process.env['GIT_CONFIG_GLOBAL'] = envBefore.global;
  });

  it('Y11 every page is within the bound, and the pages together are the tree', async () => {
    const owner = memberIdOf('the-owners-signing-key');
    const hub = await Hub.open('d'.repeat(32), hubsDir, owner);
    // Rules near D6's whole 4 MiB: 18 files of 220 KiB, each line a quote and
    // a backslash so JSON doubles them (the escapes a page must still hold).
    const line = `${'"\\'.repeat(60)} plain words\n`;
    const body = line.repeat(Math.floor((220 * 1024) / Buffer.byteLength(line)));
    const files = Array.from({ length: 18 }, (_, i) => ({ path: `rules/part-${String(i).padStart(2, '0')}.md`, text: body }));
    const made = await hub.setRules(files);
    expect('tip' in made).toBe(true);
    const tree = await hub.tree();
    const w = world();
    const door = createPeerDoor({ host: () => null, ...w.deps, hubFor: (folder) => (folder === P1 ? hub : null) });
    const d = deviceOf(1);
    const seen = new Map<string, string | null>();
    let after: string | null = null;
    let pages = 0;
    for (;;) {
      const q: Record<string, string> = after === null ? {} : { after };
      const page = (await door.pull(d, query(q))) as { tip: string; base: string | null; files: { path: string; text: string | null }[]; next: string | null } | null;
      expect(page).not.toBeNull();
      if (page === null) break;
      pages += 1;
      expect(pageWithinBound(page)).toBe(true);
      expect(Buffer.byteLength(JSON.stringify(page), 'utf8')).toBeLessThanOrEqual(DOOR_ANSWER_MAX_BYTES);
      const text = page.files.reduce((n, f) => n + (f.text === null ? 0 : Buffer.byteLength(f.text, 'utf8')), 0);
      expect(text).toBeLessThanOrEqual(PEER_PULL_PAGE_BYTES);
      expect(page.base).toBeNull();
      for (const f of page.files) seen.set(f.path, f.text);
      if (page.next === null) break;
      after = page.next;
      if (pages > 64) throw new Error('the pages never ended');
    }
    expect(pages).toBeGreaterThanOrEqual(5);
    expect([...seen.keys()].sort()).toEqual(tree.map((f) => f.path).sort());
    for (const f of tree) expect(seen.get(f.path)).toBe(f.text);
    // A hostile `since` and `after` ask the whole tree from its first page, never git.
    const hostile = (await door.pull(d, query({ since: '--output=/tmp/x', after: '../x' }))) as { base: string | null; files: { path: string }[] };
    expect(hostile.base).toBeNull();
    expect(hostile.files[0]?.path).toBe(tree[0]?.path);
    hub.close();
    door.close();
  }, 120_000);
});
