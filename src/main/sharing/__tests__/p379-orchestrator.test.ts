/**
 * THE COORDINATOR ON BOTH MACS (Phase 379, build/p379/SPEC.md D2 to D9, D14 to
 * D17, D32; §9.1 rows Y1 to Y7 and Y12).
 *
 * THE WORLD. His Mac's door is the SHIPPING listener (`bind.startPocketDoor`
 * over `inProcessDoor`: real TLS 1.3, real mutual certificates, its posted peer
 * set), a PROXY v2 forwarder written here in Funnel's place that can be CUT
 * (Y5), the shipping `createPeerHandler` and `PocketRequestVerifier`, and this
 * phase's `../peer-door.ts` as its port. The hub is the shipping `Hub` over a
 * scratch bare repository; both shared folders are written and served by the
 * shipping `../folder.ts` (its spool, its materializer). The second Mac is a
 * join whose client is the shipping `ShareClient`, dialling the forwarder by
 * the harness dial (D33), its keys made by `newShareKeys` and its certificate
 * issued by the door's own TLS material, as a join issues it.
 *
 * ONE COORDINATOR PLAYS BOTH MACS. `../orchestrator.ts` keeps his hub site (by
 * his project's folder) and the second Mac's member site (by the join, over its
 * clone's folder) apart, each with its own folder, member id and labels, so one
 * instance carries a take through the real routes from one Mac's spool to the
 * other's: his command and the second Mac's command are request files written
 * in the command's own grammar (`../command.ts`), answered by the shipping spool.
 *
 * `electron` is mocked with a scratch `userData`; the hub's git runs with
 * `GIT_CONFIG_NOSYSTEM=1` and `GIT_CONFIG_GLOBAL` an empty scratch file, so no
 * git configuration of the person's is read, and no git runs in either project
 * (the project's remote and branch are handed in). Nothing here reaches past
 * loopback; every server and client it makes is closed in `afterAll`.
 */

import { createHash, randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, renameSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { connect, createServer, type Server, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

let userData = '';

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(`--p379-orch--${text}`, 'utf8'),
    decryptString: (buf: Buffer) => buf.toString('utf8').replace(/^--p379-orch--/, '')
  },
  BrowserWindow: { getAllWindows: () => [] }
}));

userData = realpathSync(mkdtempSync(join(tmpdir(), 'p379-orch-')));

const tls = await import('../../pocket/tls');
const bind = await import('../../pocket/bind');
const { inProcessDoor } = await import('../../pocket/door/in-process');
const { isDoorPeerRequest } = await import('../../pocket/door/wire');
const { createPeerHandler } = await import('../../pocket/peer-server');
const pairing = await import('../../pocket/pairing');
const { scopeRoutesFor } = await import('../../pocket/device-scope');
const { PEER_HOLD_MS } = await import('../../pocket/door/limits');
const { ShareClient, newShareKeys } = await import('../client');
const orch = await import('../orchestrator');
const { createPeerDoor } = await import('../peer-door');
const { Hub } = await import('../hub');
const { memberIdOf } = await import('../state-files');

type PocketPhoneFields = import('../../pocket/pairing').PocketPhoneFields;
type DoorForwarded = import('../../pocket/door/wire').DoorForwarded;
type DoorAdmission = import('../../pocket/bind').DoorAdmission;
type SharedJoinRecord = import('../store').SharedJoinRecord;
type SharedOrchestratorRecord = import('../store').SharedOrchestratorRecord;
type SharedTeam = import('@shared/ipc/sharing').SharedTeam;
type OrchestratorHub = import('../orchestrator').OrchestratorHub;
type MemberClient = import('../orchestrator').MemberClient;

const NAME = 'mac.tail00000.ts.net';
const PORT = 10000;
const JOIN_ID = 'f00df00df00df00d';
const P1 = join(userData, 'p1');
const P9 = join(userData, 'p9-no-remote');
const C1 = join(userData, 'clone-p1');
const REMOTE = 'https://example.invalid/someone/p1.git';
const gitConfig = join(userData, 'gitconfig-empty');
const envBefore = { nosystem: process.env['GIT_CONFIG_NOSYSTEM'], global: process.env['GIT_CONFIG_GLOBAL'] };

const made = pairing.newIdentity();
const keys = newShareKeys();
const deviceId = pairing.phoneIdOf(keys.signingKey);
const owner = memberIdOf(made.identity.signPublic);
const deviceMember = memberIdOf(keys.signingKey);

let deviceLabel = 'Second Mac';
const scope = { project: P1, level: 'read' as const, agent: 'claude' as const, routes: scopeRoutesFor('read', 'orchestrator'), invite: 'e'.repeat(32) };
const device: PocketPhoneFields = {
  id: deviceId,
  label: 'Second Mac',
  signingKey: keys.signingKey,
  exchangeKey: keys.exchangeKey,
  clientKey: keys.clientKey,
  pushToken: '',
  pushEnvironment: '',
  scope
};
const phones: PocketPhoneFields[] = [device];

// ---------------------------------------------------------------------------
// His Mac's door, with this phase's peer port
// ---------------------------------------------------------------------------

const peerDoor = createPeerDoor({
  host: () => ({ listRevision: () => null }),
  releaseFor: () => null,
  dropRelease: () => undefined,
  takeAsks: () => [],
  deliver: () => true,
  onAsk: () => () => undefined
});
const verifier = new pairing.PocketRequestVerifier({ identity: () => made.identity, phones: () => phones });
const peerHandle = createPeerHandler({
  shuttingDown: () => false,
  peerServed: () => true,
  verify: (input) => {
    const v = verifier.verify(input);
    return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
  },
  device: (id) => phones.find((p) => p.id === id) ?? null,
  stillPaired: (id) => phones.some((p) => p.id === id),
  peer: peerDoor
});

/** Funnel's place: a PROXY v2 header from a fixed source, then the bytes both ways. CUT refuses and drops every line. */
let forwarder: Server | null = null;
let forwarderPort = 0;
let cut = false;
const forwarded = new Set<Socket>();
let client: InstanceType<typeof ShareClient> | null = null;

// ---------------------------------------------------------------------------
// The two Macs' records, as the coordinator is handed them
// ---------------------------------------------------------------------------

const rows: import('../../manifest/store').SharedProjectRecord[] = [];
let upserts = 0;
const manifest = {
  listSharedProjects: () => rows,
  getSharedProject: (id: string) => rows.find((r) => r.id === id),
  upsertSharedProject: (input: { role: 'hub'; folder: string; name: string }, at: number) => {
    upserts += 1;
    const id = createHash('sha256').update(`tortie-share-hub-v1\n${input.folder}`).digest('hex').slice(0, 32);
    const row = { id, role: 'hub' as const, folder: input.folder, name: input.name, joinId: null, keyNames: null, createdAt: at };
    rows.push(row);
    return row;
  }
} as unknown as import('../../manifest/store').ManifestStore;

let sharingChanged: (() => void) | null = null;
const host = {
  sharingStatus: () => ({
    doorOn: true,
    reachable: NAME,
    macs: [{ device: deviceId, label: deviceLabel, folder: P1, name: 'p1', level: 'read' as const, joinedAt: 1, flavor: 'orchestrator' as const }],
    invites: []
  }),
  deviceKeys: (id: string) => (id === deviceId ? { exchangeKey: keys.exchangeKey, signingKey: keys.signingKey, label: deviceLabel, scope } : null),
  onDeviceRemoved: () => () => undefined,
  onSharingChanged: (cb: () => void) => {
    sharingChanged = cb;
    return () => {
      sharingChanged = null;
    };
  },
  doorSigningKey: (): string | null => (doorKeysLoaded ? made.identity.signPublic : null)
};
/** Whether his door's own keys have been read yet (a launch can ask before they are). */
let doorKeysLoaded = true;
let joinLeft: ((joinId: string) => void) | null = null;

let joinRecord: SharedJoinRecord | null = null;
const orchestratorBlock: SharedOrchestratorRecord = { clone: C1, give: 'read', setup: null, keysGen: 0 };
let pulls = 0;
const asksServed: number[] = [];
/** The hold loop's order, as it ran: `h` a hold asked, `s` an answer served (D32). */
const events: ('h' | 's')[] = [];

/** The join's client, counting its pulls (Y5: one pull catches fifty commits up). */
function memberClient(): MemberClient | null {
  const c = client;
  if (c === null) return null;
  return {
    hold: (q) => {
      events.push('h');
      return c.hold(q);
    },
    pull: (q) => {
      pulls += 1;
      return c.pull(q);
    },
    propose: (op, write) => c.propose(op, write),
    answer: (body) => c.answer(body),
    holdAnswering: () => c.holdAnswering(),
    onHoldState: (cb) => c.onHoldState(cb)
  };
}

let opens = 0;
const teams: SharedTeam[] = [];

// ---------------------------------------------------------------------------
// The command, as a request file in its own grammar
// ---------------------------------------------------------------------------

const hisDir = (): string => join(realpathSync(P1), '.tortie-shared');
const memberDir = (): string => join(realpathSync(C1), '.tortie-shared');

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitFor(what: string, cond: () => boolean, ms = 10_000): Promise<number> {
  const t0 = Date.now();
  while (!cond()) {
    if (Date.now() - t0 > ms) throw new Error(`timed out waiting for ${what}`);
    await sleep(5);
  }
  return Date.now() - t0;
}

/** One request, as `bin/shared` writes it (a dot temp renamed to `<stem>.req`), and its `.ans`, as the command reads it. */
async function ask(dir: string, body: string): Promise<{ outcome: string; text: string }> {
  const stem = `${String(Date.now())}-${String(process.pid)}-${randomBytes(4).toString('hex')}`;
  const spool = join(dir, '.spool');
  const tmp = join(spool, `.${stem}.tmp`);
  writeFileSync(tmp, body);
  renameSync(tmp, join(spool, `${stem}.req`));
  const ans = join(spool, `${stem}.ans`);
  await waitFor(`the answer to ${body.split('\n')[0] ?? ''}`, () => existsSync(ans), 15_000);
  const text = readFileSync(ans, 'utf8');
  unlinkSync(ans);
  const [outcome = '', line = ''] = text.split('\n');
  return { outcome, text: line };
}

/** Every file of a folder's materialized state half, `state/…` → text, read through its link. */
function stateFilesIn(dir: string): Map<string, string> {
  const out = new Map<string, string>();
  const walk = (abs: string, rel: string): void => {
    for (const name of readdirSync(abs, { withFileTypes: true })) {
      const childAbs = join(abs, name.name);
      const childRel = `${rel}/${name.name}`;
      if (name.isDirectory()) walk(childAbs, childRel);
      else out.set(childRel, readFileSync(childAbs, 'utf8'));
    }
  };
  if (existsSync(join(dir, 'state'))) walk(realpathSync(join(dir, 'state')), 'state');
  return out;
}

const sha = (text: string): string => createHash('sha256').update(text, 'utf8').digest('hex');
const hub = (): OrchestratorHub => {
  const h = orch.hubFor(P1);
  if (h === null) throw new Error('no hub for P1');
  return h;
};
const freshWrite = (): string => randomBytes(16).toString('hex');

beforeAll(async () => {
  writeFileSync(gitConfig, '');
  process.env['GIT_CONFIG_NOSYSTEM'] = '1';
  process.env['GIT_CONFIG_GLOBAL'] = gitConfig;
  mkdirSync(P1, { recursive: true });
  mkdirSync(P9, { recursive: true });
  mkdirSync(join(C1, '.git'), { recursive: true });

  const seal = { available: () => true, seal: (t: string) => t, open: (b: unknown) => (typeof b === 'string' ? b : null) };
  const started = await bind.startPocketDoor({
    // The host's ONE dispatch, as `../../pocket/ipc.ts` composes it: a peer route
    // to the peer handler, anything else refused (no phone route is asked here).
    handle: (request: DoorForwarded, door: DoorAdmission) =>
      isDoorPeerRequest(request) ? peerHandle(request, door) : Promise.resolve({ status: 404, body: null }),
    publicHost: { name: NAME, port: PORT },
    pins: [{ phoneId: deviceId, spkiSha256: pairing.clientKeyPinOf(keys.clientKey) }],
    windowOpen: false,
    routes: [],
    peer: ['hold', 'pull', 'propose', 'answer'],
    identity: (o: Record<string, unknown>) => tls.ensureDoorIdentity({ ...o, seal } as never),
    identityPath: join(userData, 'identity.json'),
    spawn: inProcessDoor()
  } as never);
  if (!started.ok) throw new Error(`door: ${started.reason}`);
  const doorPin = pairing.spkiPinOf(started.publicKeyFingerprint);
  const material = tls.pocketTlsMaterial();
  if (doorPin === null || material === null) throw new Error('the door has no key');
  const cert = tls.issueClientCertificate(material.key, keys.clientKey, Date.now()).toString('base64url');
  const header = Buffer.concat([
    Buffer.from('0d0a0d0a000d0a515549540a', 'hex'),
    Buffer.from([0x21, 0x11, 0, 12, 203, 0, 113, 9, 127, 0, 0, 1, 0x30, 0x39, 0x20, 0xfb])
  ]);
  forwarder = createServer((c) => {
    if (cut) {
      c.destroy();
      return;
    }
    forwarded.add(c);
    c.on('close', () => forwarded.delete(c));
    const d = connect(started.localPort, '127.0.0.1', () => {
      d.write(header);
      c.pipe(d).pipe(c);
    });
    c.on('error', () => d.destroy());
    d.on('error', () => c.destroy());
    c.on('close', () => d.destroy());
  });
  await new Promise<void>((r) => forwarder?.listen(0, '127.0.0.1', () => r()));
  forwarderPort = (forwarder.address() as { port: number }).port;

  client = new ShareClient(
    { door: { host: NAME, port: PORT, fp: doorPin, dk: made.identity.signPublic, dx: made.identity.exchangePublic }, device: { ...keys, cert }, from: 'Owner Mac' },
    { env: { GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(forwarderPort)}` } }
  );
  joinRecord = {
    id: JOIN_ID,
    host: NAME,
    port: PORT,
    fp: doorPin,
    dk: made.identity.signPublic,
    dx: made.identity.exchangePublic,
    from: 'Owner Mac',
    name: 'p1',
    folder: 'p1 on Owner Mac',
    label: 'Second Mac',
    open: false,
    joinedAt: Date.now(),
    device: { ...keys, cert },
    orchestrator: orchestratorBlock
  };

  orch.onTeam((team) => teams.push(team));
  orch.startOrchestrators({
    manifest: () => manifest,
    host: () => host,
    member: {
      joins: () => (joinRecord === null ? [] : [{ join: joinRecord, orchestrator: orchestratorBlock }]),
      clientFor: (id) => (id === JOIN_ID ? memberClient() : null),
      followList: async () => undefined,
      onJoinsChanged: () => () => undefined,
      receiveRelease: async () => 'old',
      onJoinLeft: (cb) => {
        joinLeft = cb;
        return () => {
          joinLeft = null;
        };
      },
      serveAsks: (_id, asks) => {
        events.push('s');
        asksServed.push(asks.length);
      }
    },
    userData: () => userData,
    openHub: async (shareId, dir, member) => {
      opens += 1;
      return Hub.open(shareId, dir, member);
    },
    ownLabel: () => 'Owner Mac',
    readRemote: async (folder) => (folder === P1 ? REMOTE : null),
    readBranch: async () => 'main',
    rulesPollMs: 40,
    rulesQuietMs: 40,
    spoolPollMs: 3,
    holdWaitAfter: () => 40
  });
}, 30_000);

afterAll(async () => {
  await orch.resetOrchestratorsForTests();
  peerDoor.close();
  client?.close();
  for (const c of forwarded) c.destroy();
  await new Promise<void>((r) => (forwarder === null ? r() : forwarder.close(() => r())));
  await bind.stopPocketDoor();
  if (envBefore.nosystem === undefined) delete process.env['GIT_CONFIG_NOSYSTEM'];
  else process.env['GIT_CONFIG_NOSYSTEM'] = envBefore.nosystem;
  if (envBefore.global === undefined) delete process.env['GIT_CONFIG_GLOBAL'];
  else process.env['GIT_CONFIG_GLOBAL'] = envBefore.global;
  rmSync(userData, { recursive: true, force: true });
}, 30_000);

describe('p379 — the coordinator on both Macs', () => {
  it('Y12 two invites of one folder make the hub row and the hub ONCE; a project with no https remote makes nothing', async () => {
    const [a, b] = await Promise.all([orch.makeHub(P1, 'p1'), orch.makeHub(P1, 'p1')]);
    expect(a).toEqual({ ok: true });
    expect(b).toEqual({ ok: true });
    const tip = hub().tip();
    expect(tip).toMatch(/^[0-9a-f]{40}$/);
    expect(await orch.makeHub(P1, 'p1 again')).toEqual({ ok: true });
    expect(hub().tip()).toBe(tip);
    expect(rows.map((r) => r.folder)).toEqual([P1]);
    expect(upserts).toBe(1);
    expect(opens).toBe(1);
    expect(readFileSync(join(hisDir(), '.tortie'), 'utf8')).toBe(`${rows[0]?.id ?? ''}\n`);
    // The project's facts went in once: state/project.json names the https remote.
    const project = (await hub().tree()).find((f) => f.path === 'state/project.json');
    expect(JSON.parse(project?.text ?? '{}')).toEqual({ branch: 'main', member: owner, name: 'p1', remote: REMOTE });
    // A folder whose project has no https remote: one sentence, no row, no folder, no hub.
    expect(await orch.makeHub(P9, 'p9')).toEqual({ ok: false, sentence: orch.ORCHESTRATOR_NO_REMOTE });
    expect(rows).toHaveLength(1);
    expect(existsSync(join(P9, '.tortie-shared'))).toBe(false);
    expect(opens).toBe(1);
  });

  it('Y1 his spool op lands on the hub, as his member, and in his folder', async () => {
    const before = hub().tip();
    expect(await ask(hisDir(), 'take\nalpha')).toEqual({ outcome: 'done', text: 'alpha is yours' });
    expect(hub().tip()).not.toBe(before);
    const claim = (await hub().tree()).find((f) => f.path === 'state/claims/alpha.json');
    expect(claim).toBeDefined();
    expect(JSON.parse(claim?.text ?? '{}')).toMatchObject({ key: 'alpha', member: owner, stage: 'taken' });
    const onDisk = join(hisDir(), 'state', 'claims', 'alpha.json');
    await waitFor('his folder to hold the claim', () => existsSync(onDisk) && readFileSync(onDisk, 'utf8') === claim?.text);
    // His names for the command, written from his own records.
    expect(readFileSync(join(hisDir(), 'me'), 'utf8')).toBe(`${owner}\n`);
  });

  it('Y2 the second Mac\'s spool op goes to his hub through propose, as the device the door verified', async () => {
    await waitFor('the second Mac\'s folder to be served', () => existsSync(join(memberDir(), '.alive')), 15_000);
    expect(await ask(memberDir(), 'take\nbeta\nbuilding')).toEqual({ outcome: 'done', text: 'beta is yours' });
    const claim = (await hub().tree()).find((f) => f.path === 'state/claims/beta.json');
    expect(JSON.parse(claim?.text ?? '{}')).toMatchObject({ key: 'beta', member: deviceMember, stage: 'building' });
    expect(readFileSync(join(memberDir(), 'me'), 'utf8')).toBe(`${deviceMember}\n`);
  });

  it('Y3 a take on one Mac is refused on the other within one hold', async () => {
    // Line the hold up first: a move the second Mac has caught up with means its
    // hold was answered and re-issued just now, so the take below lands early in
    // a fresh hold, and only a hold that wakes on the tip sees it at once.
    expect((await ask(hisDir(), 'take\nwarm')).outcome).toBe('done');
    await waitFor('the second Mac to catch up', () => orch.memberTreeFor(JOIN_ID)?.tip === hub().tip(), 15_000);
    const t0 = Date.now();
    expect(await ask(hisDir(), 'take\ngamma')).toEqual({ outcome: 'done', text: 'gamma is yours' });
    await waitFor('the second Mac to see gamma', () => orch.teamFor(C1)?.claims.some((c) => c.key === 'gamma') === true);
    const seen = Date.now() - t0;
    // At once, not at the hold's 12 s bound: the hold answers on the hub's move.
    expect(seen).toBeLessThan(1_500);
    expect(seen).toBeLessThan(PEER_HOLD_MS);
    const refused = await ask(memberDir(), 'take\ngamma');
    expect(refused.outcome).toBe('refused');
    expect(refused.text).toMatch(/^refused\. gamma is held by Owner Mac since \d\d:\d\dZ$/);
    // And the other way: the second Mac takes, his take is refused, named by HIS record of that Mac.
    expect(await ask(memberDir(), 'take\ndelta')).toEqual({ outcome: 'done', text: 'delta is yours' });
    const back = await ask(hisDir(), 'take\ndelta');
    expect(back.outcome).toBe('refused');
    expect(back.text).toMatch(/^refused\. delta is held by Second Mac since \d\d:\d\dZ$/);
    console.log(`[Y3] his take seen in the second Mac's team after ${String(seen)} ms`);
  }, 30_000);

  it('Y4 200 rounds of his command and the second Mac\'s command racing one key through the shipping door: exactly one done each', async () => {
    let his = 0;
    let theirs = 0;
    const t0 = Date.now();
    for (let i = 0; i < 200; i += 1) {
      const key = `race-${String(i)}`;
      const jitter = Math.floor(Math.random() * 12);
      const [h, m] = await Promise.all([
        sleep(jitter).then(() => ask(hisDir(), `take\n${key}`)),
        ask(memberDir(), `take\n${key}`)
      ]);
      const done = [h, m].filter((a) => a.outcome === 'done');
      expect(done.length, `${key}: ${JSON.stringify([h, m])}`).toBe(1);
      expect([h, m].filter((a) => a.outcome === 'refused').length, key).toBe(1);
      if (h.outcome === 'done') his += 1;
      else theirs += 1;
    }
    // The hub's own word: 200 claims, each held by exactly the winner, history linear.
    const claims = (await hub().tree()).filter((f) => f.path.startsWith('state/claims/race-'));
    expect(claims).toHaveLength(200);
    const byMember = claims.reduce((n, f) => (JSON.parse(f.text).member === owner ? n + 1 : n), 0);
    expect(byMember).toBe(his);
    console.log(`[Y4] 200 rounds in ${String(Date.now() - t0)} ms: his Mac won ${String(his)}, the second Mac ${String(theirs)}`);
  }, 180_000);

  it('Y5 the second Mac offline while his Mac makes 50 commits, then back: its folder is byte for byte the hub\'s', async () => {
    cut = true;
    for (const c of forwarded) c.destroy();
    await sleep(200);
    for (let i = 0; i < 50; i += 1) {
      const answer = await hub().propose({ op: 'take', key: `away-${String(i)}`, stage: 'taken' }, owner, freshWrite());
      expect(answer.outcome).toBe('done');
    }
    const target = hub().tip();
    expect(orch.memberTreeFor(JOIN_ID)?.tip).not.toBe(target);
    const pullsBefore = pulls;
    cut = false;
    const caught = await waitFor('the second Mac to catch up', () => orch.memberTreeFor(JOIN_ID)?.tip === target, 30_000);
    const tree = await hub().tree(target ?? undefined);
    // The cache is the hub's whole tree, and the folder its state half, file by file.
    const cache = orch.memberTreeFor(JOIN_ID);
    expect(cache?.files.map((f) => [f.path, sha(f.text)])).toEqual(tree.map((f) => [f.path, sha(f.text)]));
    await waitFor('the folder to be written', () => stateFilesIn(memberDir()).size === tree.filter((f) => f.path.startsWith('state/')).length);
    const onDisk = stateFilesIn(memberDir());
    for (const f of tree.filter((x) => x.path.startsWith('state/'))) expect(sha(onDisk.get(f.path) ?? ''), f.path).toBe(sha(f.text));
    // Fifty commits behind, one pull: a single page of the changed paths.
    expect(pulls - pullsBefore).toBe(1);
    console.log(`[Y5] 50 commits caught up ${String(caught)} ms after the line came back, in ${String(pulls - pullsBefore)} pull`);
  }, 60_000);

  it('Y6 his rules edit becomes ONE version once it held still, and a bad file blocks it with the file named', async () => {
    const rules = join(hisDir(), 'rules');
    mkdirSync(rules, { recursive: true });
    const moves: string[] = [];
    const off = hub().onMoved((t) => moves.push(t));
    // He keeps editing for longer than several polls, each edit inside the quiet:
    // nothing is made until he stops, and then ONE version, the last.
    for (let i = 0; i < 14; i += 1) {
      writeFileSync(join(rules, 'a.md'), `Rule a, draft ${String(i)}.\n`);
      if (i === 7) writeFileSync(join(rules, 'b.md'), 'Rule b.\n');
      await sleep(15);
    }
    writeFileSync(join(rules, 'a.md'), 'Rule a.\n');
    await waitFor('the version to land', () => moves.length > 0, 10_000);
    await sleep(400);
    expect(moves).toHaveLength(1);
    const tree = await hub().tree();
    expect(tree.filter((f) => f.path.startsWith('rules/')).map((f) => [f.path, f.text])).toEqual([
      ['rules/a.md', 'Rule a.\n'],
      ['rules/b.md', 'Rule b.\n']
    ]);
    expect(orch.rulesProblemFor(P1)).toBeNull();
    // A bidi override inside a line: no version, the file and its reason named, the last version kept.
    writeFileSync(join(rules, 'c.md'), 'Rule c \u202E reversed.\n');
    await sleep(400);
    expect(moves).toHaveLength(1);
    expect(orch.rulesProblemFor(P1)).toEqual({ path: 'rules/c.md', reason: 'text' });
    // A link: the same.
    unlinkSync(join(rules, 'c.md'));
    symlinkSync('/etc/hosts', join(rules, 'd.md'));
    await sleep(400);
    expect(moves).toHaveLength(1);
    expect(orch.rulesProblemFor(P1)).toEqual({ path: 'rules/d.md', reason: 'link' });
    unlinkSync(join(rules, 'd.md'));
    await sleep(400);
    expect(orch.rulesProblemFor(P1)).toBeNull();
    expect(moves).toHaveLength(1);
    off();
    // The production quiet is the spec's: polled every 2 s, made after 2 s still.
    expect([orch.RULES_POLL_MS, orch.RULES_QUIET_MS]).toEqual([2_000, 2_000]);
  }, 30_000);

  it('Y7 the team\'s members are named from THIS Mac\'s records, never a file', async () => {
    // His Mac: the second Mac by its stored label, his own claims his and quiet.
    let team = orch.teamFor(P1);
    expect(team?.other).toMatchObject({ member: deviceMember, label: 'Second Mac' });
    expect(team?.claims.find((c) => c.key === 'alpha')).toMatchObject({ label: 'Owner Mac', you: true, member: owner });
    expect(team?.claims.find((c) => c.key === 'beta')).toMatchObject({ label: 'Second Mac', you: false, stage: 'building' });
    // A third member's claim that no record of his names: the quiet word, never its id.
    expect((await hub().propose({ op: 'take', key: 'third', stage: 'taken' }, 'abcdefabcdef', freshWrite())).outcome).toBe('done');
    await waitFor('his team to hold the third claim', () => orch.teamFor(P1)?.claims.some((c) => c.key === 'third') === true);
    // A names.json that lies, planted AFTER Tortie's last write of it, then a
    // redraw that writes no file (another device's answering flips): the team
    // keeps his records' words, never the file's.
    writeFileSync(join(hisDir(), 'names.json'), `{\n${JSON.stringify(deviceMember)}:"Not Them",\n"abcdefabcdef":"Planted"\n}\n`);
    const elsewhere = 'f'.repeat(32);
    // Past the start's grace (Y4 alone outlasts it), so its first hold flips it and redraws.
    expect(orch.deviceAnswering(elsewhere)).toBe(false);
    orch.noteDeviceHold(elsewhere, true);
    team = orch.teamFor(P1);
    expect(team?.claims.find((c) => c.key === 'third')?.label).toBe(orch.UNKNOWN_MEMBER_LABEL);
    expect(team?.other.label).toBe('Second Mac');
    expect(team?.claims.find((c) => c.key === 'beta')?.label).toBe('Second Mac');
    orch.noteDeviceHold(elsewhere, false);
    // His record renames the Mac: the team follows the record, at once.
    deviceLabel = 'Renamed Mac';
    sharingChanged?.();
    expect(orch.teamFor(P1)?.other.label).toBe('Renamed Mac');
    expect(teams.some((t) => t.folder === P1 && t.other.label === 'Renamed Mac')).toBe(true);
    // The second Mac: his Mac by the join's From, its own claims its own.
    await waitFor('the second Mac to hold the third claim', () => orch.teamFor(C1)?.claims.some((c) => c.key === 'third') === true);
    const theirs = orch.teamFor(C1);
    expect(theirs?.other).toMatchObject({ member: owner, label: 'Owner Mac' });
    expect(theirs?.claims.find((c) => c.key === 'alpha')).toMatchObject({ label: 'Owner Mac', you: false });
    expect(theirs?.claims.find((c) => c.key === 'beta')).toMatchObject({ label: 'Second Mac', you: true });
    expect(theirs?.claims.find((c) => c.key === 'third')?.label).toBe(orch.UNKNOWN_MEMBER_LABEL);
    expect(theirs?.setup).toBeNull();
    deviceLabel = 'Second Mac';
    sharingChanged?.();
  }, 30_000);

  it('D32 every answer\'s next hold was out before that answer was served, through every row above', () => {
    let held = 0;
    let served = 0;
    for (const e of events) {
      if (e === 'h') held += 1;
      else {
        served += 1;
        // The loop's first hold, then one more hold out before each answer it serves.
        expect(held, `answer ${String(served)}`).toBeGreaterThanOrEqual(served + 1);
      }
    }
    expect(served).toBeGreaterThan(10);
  });

  it('the hold loop handed the way back every answer, and the second Mac answers while its holds do', () => {
    expect(asksServed.length).toBeGreaterThan(10);
    expect(orch.teamFor(C1)?.other.answering).toBe(true);
    expect(orch.deviceAnswering(deviceId)).toBe(true);
  });

  it('Leave stops the second Mac\'s loop and removes its cache; the clone\'s shared folder is the person\'s and stays', async () => {
    const cache = join(userData, 'gmux', 'sharing', 'folders', JOIN_ID);
    expect(existsSync(join(cache, 'tree.json'))).toBe(true);
    joinRecord = null;
    joinLeft?.(JOIN_ID);
    expect(orch.memberTreeFor(JOIN_ID)).toBeNull();
    expect(orch.teamFor(C1)).toBeNull();
    expect(existsSync(cache)).toBe(false);
    expect(existsSync(join(memberDir(), 'state'))).toBe(true);
    // The spool stopped with it: no `.alive` says Tortie serves the folder.
    expect(existsSync(join(memberDir(), '.alive'))).toBe(false);
  });

  it('Y12 a hub row whose door had no keys at the launch opens once the door has them', async () => {
    await orch.stopOrchestrators();
    doorKeysLoaded = false;
    orch.startOrchestrators({
      manifest: () => manifest,
      host: () => host,
      userData: () => userData,
      openHub: async (shareId, dir, member) => {
        opens += 1;
        return Hub.open(shareId, dir, member);
      },
      ownLabel: () => 'Owner Mac',
      readRemote: async (folder) => (folder === P1 ? REMOTE : null),
      readBranch: async () => 'main',
      spoolPollMs: 3
    });
    await sleep(200);
    expect(orch.hubFor(P1)).toBeNull();
    doorKeysLoaded = true;
    sharingChanged?.();
    await waitFor('the hub row to open', () => orch.hubFor(P1) !== null);
    // The same hub, its history kept: the claims the rows above made are its tree.
    expect((await hub().tree()).some((f) => f.path === 'state/claims/alpha.json')).toBe(true);
  });
});
