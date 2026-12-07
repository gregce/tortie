/**
 * PHASE 380'S SCOPE RECORDER (build/p380/SPEC.md D20, D7): what one tree's
 * SHIPPING modules do with a Sessions scope, an invite and a store whose agent
 * is `'claude'`, `'*'` or another word, written as one JSON object per line,
 * each prefixed `P380|`. The spec step measured 0.121.0 with a scratch copy of
 * this file; this is that harness committed as a recorder, so a verifier can
 * run it again at either tree and name every line that differs.
 *
 * WHICH TREE. `P380_TREE` names the checkout whose `src/` is imported (this
 * one, or `/private/var/tmp/tortie-wt/wt-p380-parent` at 0f6df6bc, 0.121.0).
 * The test runner and `vitest` are always THIS checkout's; only the modules
 * measured come from the tree named.
 *
 * WHAT IT MOCKS. `electron` (a marker seal over a scratch `userData`, as
 * `src/main/pocket/__tests__/p377-scope-store.test.ts` mocks it) and the tree's
 * own log module (a recorder of warnings). Nothing else: every reading is the
 * shipping code's.
 *
 * DETERMINISTIC ON PURPOSE. Every key is made from a fixed seed (Ed25519 and
 * X25519 from a PKCS#8 prefix, P-256 through ECDH), the clock is a fixed
 * instant and the invite's secret is fixed, so two runs over one tree print
 * the same bytes. The share line is local time: run it with `TZ=UTC`, as the
 * committed fixture (`build/p380/fixtures/parent-scope.jsonl`) was.
 *
 * WHAT IT READS, in six steps (the spec's §2.2): (1) the scope reader over
 * thirteen agent spellings; (2) `sessionInScope` over ten sessions with a
 * Claude Code scope and, where the tree's reader takes one, an every-agent
 * scope; (3) the shipping `createDeviceRoutes` for a held device at Read, for
 * an every-agent one where the tree takes it, and for a phone, over one set of
 * facts: the rows, their keys, each row's `agent` and each session's page;
 * (4) `writePocketStore` then `readPocketStore` over a phone and three held
 * rows (`claude`, `*`, `codex`); (5) the hash of what this tree reads back and
 * the devices' lines; (6) the invite reader, `isPocketFulfilment` honest and
 * widened, and the share line of each literal. It starts nothing, opens no
 * socket and writes only inside the scratch `userData` it removes.
 */
import { createECDH, createPrivateKey, createPublicKey } from 'node:crypto';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';

// The tree is read before the mocks are hoisted, because the log's mock names a path inside it.
const { TREE } = vi.hoisted(() => ({ TREE: process.env['P380_TREE'] ?? '' }));
// Read lazily by the two factories below, which run when a measured module first imports them.
const SCRATCH = mkdtempSync(join(tmpdir(), 'p380-scope-at-'));
const warns: string[] = [];
const MARKER = '--tortie-p380-scope-at--';

vi.mock('electron', () => ({
  app: { getPath: () => SCRATCH, isReady: () => true },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(`${MARKER}${text}`, 'utf8'),
    decryptString: (buf: Buffer) => {
      const text = buf.toString('utf8');
      if (!text.startsWith(MARKER)) throw new Error('not ours');
      return text.slice(MARKER.length);
    }
  }
}));
vi.mock(`${TREE}/src/main/log`, async (orig) => {
  const real = await orig<Record<string, unknown>>();
  const rec = (level: string) => (...args: unknown[]) => {
    if (level === 'warn') warns.push(args.map((a) => String(a)).join(' '));
  };
  return { ...real, getLog: () => ({ error: rec('error'), warn: rec('warn'), info: rec('info'), debug: rec('debug') }) };
});

const say = (o: Record<string, unknown>): void => {
  process.stdout.write(`P380|${JSON.stringify(o)}\n`);
};

afterAll(() => rmSync(SCRATCH, { recursive: true, force: true }));

/** A fixed-seed public key, SPKI DER as base64url: Ed25519, X25519 or P-256. */
function keyOf(type: 'ed25519' | 'x25519' | 'p256', seedByte: number): string {
  const seed = Buffer.alloc(32, seedByte);
  if (type === 'p256') {
    const ecdh = createECDH('prime256v1');
    ecdh.setPrivateKey(Buffer.concat([Buffer.from([1]), seed.subarray(1)]));
    const der = Buffer.concat([Buffer.from('3059301306072a8648ce3d020106082a8648ce3d030107034200', 'hex'), ecdh.getPublicKey()]);
    return createPublicKey({ key: der, format: 'der', type: 'spki' }).export({ type: 'spki', format: 'der' }).toString('base64url');
  }
  const prefix = type === 'ed25519' ? '302e020100300506032b657004220420' : '302e020100300506032b656e04220420';
  const priv = createPrivateKey({ key: Buffer.concat([Buffer.from(prefix, 'hex'), seed]), format: 'der', type: 'pkcs8' });
  return createPublicKey(priv).export({ type: 'spki', format: 'der' }).toString('base64url');
}

describe('the scope, read at one tree', () => {
  it('reads, reaches, stores, hashes and joins as this tree does', async () => {
    expect(existsSync(join(TREE, 'src', 'main', 'pocket', 'device-scope.ts'))).toBe(true);
    const scopeMod = await import(`${TREE}/src/main/pocket/device-scope.ts`);
    const pairing = await import(`${TREE}/src/main/pocket/pairing.ts`);
    const { createDeviceRoutes } = await import(`${TREE}/src/main/pocket/device-routes.ts`);
    const { POCKET_ROUTE_IDS } = await import(`${TREE}/src/shared/ipc/pocket.ts`);
    const doorCrypto = await import(`${TREE}/src/main/pocket/door-crypto.ts`);

    const P1 = '/Users/someone/p1';
    const P2 = '/Users/someone/p2';
    const INVITE = 'a'.repeat(32);
    const claudeScope = { agent: 'claude', invite: INVITE, level: 'read', project: P1, routes: [...scopeMod.scopeRoutesFor('read')] };
    const everyScopeRaw = { ...claudeScope, agent: '*' };

    // 1. The scope's reader over every agent spelling.
    const spellings: Array<[string, unknown]> = [
      ['claude', 'claude'],
      ['*', '*'],
      ['codex', 'codex'],
      ['pi', 'pi'],
      ['shell', 'shell'],
      ['Claude', 'Claude'],
      ['any', 'any'],
      ['**', '**'],
      [' *', ' *'],
      ['empty', ''],
      ['null', null],
      ['array', ['claude']]
    ];
    const reader: Record<string, string> = {};
    for (const [label, agent] of spellings) {
      const read = scopeMod.pocketDeviceScopeOf({ ...claudeScope, agent });
      reader[label] = read === null ? 'null' : `accepted:${String(read.agent)}`;
    }
    const { agent: _gone, ...fourKeys } = claudeScope;
    void _gone;
    reader['key absent'] = scopeMod.pocketDeviceScopeOf(fourKeys) === null ? 'null' : 'accepted';
    const orch = [...scopeMod.scopeRoutesFor('read', 'orchestrator')];
    reader['orchestrator routes, claude'] = scopeMod.pocketDeviceScopeOf({ ...claudeScope, routes: orch }) === null ? 'null' : 'accepted';
    reader['orchestrator routes, *'] = scopeMod.pocketDeviceScopeOf({ ...claudeScope, agent: '*', routes: orch }) === null ? 'null' : 'accepted';
    say({ step: 'scope reader (pocketDeviceScopeOf)', reader });

    // 2. sessionInScope over a Claude Code scope and, where this tree reads one, an every-agent scope.
    const NOW = 1_800_000_000_000;
    const S = (id: string, agent: string, projectPath: string, extra: Record<string, unknown> = {}) => ({
      id,
      name: `name-${id}`,
      tmuxName: `t-${id}`,
      projectPath,
      cwd: projectPath,
      agent,
      status: 'idle',
      createdAt: NOW - 3_600_000,
      ...extra
    });
    const sessions = [
      S('s-claude-p1', 'claude', P1),
      S('s-codex-p1', 'codex', P1),
      S('s-shell-p1', 'shell', P1),
      S('s-pi-p1', 'pi', P1),
      S('s-gemini-p1', 'gemini', P1),
      S('s-opencode-p1', 'opencode', P1),
      S('s-star-p1', '*', P1),
      S('s-overlay-p1', 'p380-overlay-only', P1),
      S('s-claude-p2', 'claude', P2),
      S('s-claude-far', 'claude', P1, { machine: { id: 'm1', label: 'far' } })
    ];
    const claude = scopeMod.pocketDeviceScopeOf(claudeScope);
    const every = scopeMod.pocketDeviceScopeOf(everyScopeRaw);
    const inScope = (scope: unknown): Record<string, boolean> | string => {
      if (scope === null) return 'refused by the reader';
      const out: Record<string, boolean> = {};
      for (const s of sessions) out[s.id] = scopeMod.sessionInScope(s, scope);
      return out;
    };
    say({ step: 'sessionInScope over P1', claude: inScope(claude), every: inScope(every) });

    // 3. Through the shipping reads: held devices at Read and a phone, over the same facts.
    const facts = {
      sessions: () => sessions,
      projects: () => [
        { id: 'proj-1', path: P1, name: 'p1' },
        { id: 'proj-2', path: P2, name: 'p2' }
      ],
      blockedSince: () => new Map(),
      wakes: () => [],
      activity: () => ({}),
      statusWord: (s: { status: string }) => ({ dot: 'idle', label: s.status }),
      agentLabel: (a: string) => `Agent ${a}`,
      machineLabel: (s: { machine?: { label: string } }) => s.machine?.label ?? null,
      emptyLine: 'Nothing needs you.',
      catchUp: async () => null,
      lastTurn: async () => ({ answerText: null, turnCount: 0 }),
      turns: async () => ({ turns: [], more: false }),
      handoff: () => null,
      now: () => NOW
    };
    const all = [...POCKET_ROUTE_IDS];
    const routes = createDeviceRoutes({
      facts,
      device: (id: string) => (id === 'held' ? { scope: claude } : id === 'every' && every !== null ? { scope: every } : id === 'phone' ? { scope: undefined } : null),
      served: (id: string) => (id === 'held' ? scopeMod.servedForDevice(all, claude) : id === 'every' && every !== null ? scopeMod.servedForDevice(all, every) : all)
    });
    const q = new URLSearchParams('show=all&group=project&sort=recent');
    type Row = Record<string, unknown> & { sessionId: string };
    const answerOf = (device: string) => routes.sessions(q, device) as { rows: Row[]; level?: string; agents: Array<{ id: string }> } | null;
    const pagesOf = async (device: string): Promise<Record<string, string>> => {
      const pages: Record<string, string> = {};
      for (const s of sessions) {
        const page = await routes.session(s.id, device);
        pages[s.id] = page === null ? '404' : `ok agent=${String(page.session.agent)}`;
      }
      return pages;
    };
    const held = answerOf('held');
    const phone = answerOf('phone');
    const everyAnswer = every === null ? null : answerOf('every');
    say({
      step: 'shipping reads (createDeviceRoutes) at Read',
      heldRows: held?.rows.map((r) => r.sessionId),
      heldLevel: held?.level,
      heldRowAgents: held?.rows.map((r) => (Object.prototype.hasOwnProperty.call(r, 'agent') ? String(r['agent']) : 'none')),
      heldRowLastKey: held?.rows.map((r) => Object.keys(r).at(-1)),
      heldAgentChoices: held?.agents,
      heldPages: await pagesOf('held'),
      everyRows: everyAnswer === null ? 'refused by the reader' : everyAnswer?.rows.map((r) => `${r.sessionId}:${Object.prototype.hasOwnProperty.call(r, 'agent') ? String(r['agent']) : 'none'}`),
      everyPages: every === null ? 'refused by the reader' : await pagesOf('every'),
      phoneRows: phone?.rows.map((r) => r.sessionId),
      phoneAgentChoices: phone?.agents.map((c) => c.id),
      phoneRowKeys: Object.keys(phone?.rows[0] ?? {}),
      phoneRowCarriesAgent: (phone?.rows ?? []).some((r) => 'agent' in r)
    });

    // 4. The store's reader over held rows whose agent is 'claude', '*' or 'codex', beside a phone.
    let seed = 1;
    const row = (label: string, scopeOf?: Record<string, unknown>) => {
      const s = seed;
      seed += 3;
      const signingKey = keyOf('ed25519', s);
      const fields = { id: pairing.phoneIdOf(signingKey), label, signingKey, exchangeKey: keyOf('x25519', s + 1), clientKey: keyOf('p256', s + 2), pushToken: '', pushEnvironment: '' };
      return scopeOf === undefined ? fields : { ...fields, scope: scopeOf };
    };
    const ident = pairing.newIdentity();
    const phoneRow = row('phone');
    const claudeRow = row('mac-claude', claudeScope);
    const everyRow = row('mac-every', { ...claudeScope, agent: '*', invite: 'b'.repeat(32) });
    const codexRow = row('mac-codex', { ...claudeScope, agent: 'codex', invite: 'c'.repeat(32) });
    const store = { identity: ident.sealed, phones: [phoneRow, claudeRow, everyRow, codexRow], publicPort: 8443, tailnetFacts: null, bindAtLaunch: false, enabled: false, pushAlerts: false, deadPushTokens: [], nameConfirmed: null, allowedRoutes: null };
    const wrote = pairing.writePocketStore(store);
    warns.length = 0;
    const read = pairing.readPocketStore();
    say({
      step: 'store reader (readPocketStore) over a phone and three held rows',
      wrote,
      readLabels: (read.store?.phones ?? []).map((p: { label: string; scope?: { agent: string } }) => `${p.label}${p.scope ? `:${p.scope.agent}` : ''}`),
      warnings: [...warns]
    });

    // 5. The hash: what this tree reads back, against the store with and without the every-agent row.
    const base = { ...pairing.EMPTY_POCKET_FIELDS, routes: all, phones: [phoneRow, claudeRow] };
    const withEvery = { ...base, phones: [phoneRow, claudeRow, everyRow] };
    const readBack = { ...base, phones: (read.store?.phones ?? []).filter((p: { label: string }) => p.label !== 'mac-codex') };
    say({
      step: 'hash',
      claudeOnly: pairing.pocketExecutionHash(base),
      withEveryRow: pairing.pocketExecutionHash(withEvery),
      readsBack: pairing.pocketExecutionHash(readBack),
      readsBackEquals: pairing.pocketExecutionHash(readBack) === pairing.pocketExecutionHash(withEvery) ? 'the store with the every-agent row' : pairing.pocketExecutionHash(readBack) === pairing.pocketExecutionHash(base) ? 'the store without it' : 'neither',
      everyLine: pairing.describePocketDoor(withEvery).lines.find((l: string) => l.includes('mac-every')) ?? null,
      claudeLine: pairing.describePocketDoor(base).lines.find((l: string) => l.includes('mac-claude')) ?? null
    });

    // 6. The invite reader, the fulfilment honest and widened, and each literal's share line.
    const secret = Buffer.alloc(16, 7);
    const inviteId = doorCrypto.inviteIdOf(secret);
    const end = Math.floor((NOW + 24 * 3_600_000) / 60_000) * 60_000;
    const record = { id: 'pocket:door', hash: 'f'.repeat(64), algorithm: 'sha256-pocket-exec-v3', at: NOW, lines: ['x'] };
    const inviteRaw = (agent: unknown, routesOf: string[] = [...scopeMod.scopeRoutesFor('read')]) => ({ agent, beforeShare: record, end, id: inviteId, level: 'read', name: 'p1', project: P1, routes: routesOf, secret: secret.toString('base64url') });
    const invites: Record<string, string> = {};
    for (const a of ['claude', '*', 'codex']) invites[a] = pairing.pocketInviteOf(inviteRaw(a)) === null ? 'null' : 'accepted';
    invites['* beside the peer routes'] = pairing.pocketInviteOf(inviteRaw('*', orch)) === null ? 'null' : 'accepted';
    const inviteOf = (agent: string) => ({ id: inviteId, project: P1, name: 'p1', level: 'read', routes: [...scopeMod.scopeRoutesFor('read')], agent, end });
    const claudeInvite = inviteOf('claude');
    const everyInvite = inviteOf('*');
    const joiner = row('joiner');
    const presented = { label: 'joiner', signingKey: joiner.signingKey, exchangeKey: joiner.exchangeKey, clientKey: joiner.clientKey, pushToken: '', pushEnvironment: '' };
    const asDevice = (inv: ReturnType<typeof inviteOf>, agent: string) => {
      const d = pairing.joinedDeviceOf(presented, inv);
      return { ...d, scope: { ...d.scope, agent } };
    };
    const fulfil = (inv: ReturnType<typeof inviteOf>, deviceAgent: string): boolean => {
      const device = asDevice(inv, deviceAgent);
      return pairing.isPocketFulfilment({ ...base, invites: [inv] }, { ...base, invites: [], phones: [...base.phones, device] }, inv, device);
    };
    let joinedAgent: string;
    try {
      joinedAgent = String(pairing.joinedDeviceOf(presented, everyInvite).scope.agent);
    } catch (err) {
      joinedAgent = `threw: ${String((err as Error)?.message ?? err)}`;
    }
    say({
      step: 'invite reader and fulfilment',
      inviteReader: invites,
      joinedOfClaudeInvite: String(pairing.joinedDeviceOf(presented, claudeInvite).scope.agent),
      joinedOfEveryInvite: joinedAgent,
      fulfil: {
        'claude over claude': fulfil(claudeInvite, 'claude'),
        '* over claude': fulfil(claudeInvite, '*'),
        '* over *': fulfil(everyInvite, '*'),
        'claude over *': fulfil(everyInvite, 'claude')
      },
      shareLine: { claude: pairing.shareLineOf(claudeInvite), '*': pairing.shareLineOf(everyInvite) }
    });
  });
});
