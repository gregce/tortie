/**
 * PHASE 380.1'S SHELL RECORDER (build/p3801/SPEC.md D16, D7): what one tree's SHIPPING modules do with a
 * Sessions scope, store, invite and joiner row when the session is a plain SHELL, and with the agent value
 * `'*+shell'` (`POCKET_EVERY_AGENT_AND_SHELL`) that a link made since Phase 380.1 carries. One JSON object per
 * line, each prefixed `P3801|`. The spec step measured 0.122.0 and 0.121.0 with a scratch copy of this file;
 * this is that harness committed as a recorder, so a verifier can run it again at any tree and name every line
 * that differs. Built on build/p380/scope-at/scope-at.test.ts's mocks and keys.
 *
 * WHICH TREE. `P3801_TREE` names the checkout whose `src/` is imported (this one, the parent at 3fed991f,
 * 0.122.0, or 0f6df6bc, 0.121.0). The test runner and `vitest` are always THIS checkout's; only the modules
 * measured come from the tree named. The candidate literal is the tree's own export where it has one, and
 * `'*+shell'` where it does not, so the same file measures HEAD and a parent.
 *
 * WHAT IT MOCKS. `electron` (a marker seal over a scratch `userData`) and the tree's own log module (a recorder
 * of warnings). Nothing else: every reading is the shipping code's.
 *
 * DETERMINISTIC ON PURPOSE. Every key is made from a fixed seed, the clock is a fixed instant and the invite's
 * secret is fixed, so two runs over one tree print the same bytes. The share line is local time: run it with
 * `TZ=UTC`, as the committed fixtures (`build/p3801/fixtures/parent-shell.jsonl`, 0.122.0, and
 * `parent-shell-0121.jsonl`, 0.121.0) were.
 *
 * WHAT IT READS, in eight steps (the spec's §2.2): (1) the scope reader over the literals and seven spellings
 * of the candidate; (2) `sessionInScope` over eleven sessions; (3) the shipping `createDeviceRoutes` for a held
 * `'*'` device and a phone; (4) `writePocketStore` then `readPocketStore` over a phone and `'claude'`, `'*'` and
 * `'*+shell'` rows; (5) the hashes and lines; (6) the invite reader, two open-invite hashes and the fulfilment;
 * (7) `isPocketSubtraction`; (8) `sharedAgentOf` and `replyGate` over a shell. Steps 2, 3b and 7b ask the new value
 * too (D8, D9, D5), which the spec step's harness did not: at a parent its reader refuses it, so step 2 names it
 * 'refused by the reader' and 3b and 7b are the parent's own answers; the committed parent fixtures were recorded by
 * this file, with those lines, and so differ from the spec step's scratch outputs by exactly them.
 *
 * THE DOWNGRADE (D7, S7), two more steps, each only when its variable is set:
 *   - `P3801_STORE_OUT=<file>`: step 9 seals, with THIS tree's `writePocketStore`, a store holding a phone and
 *     `'claude'`, `'*'` and `'*+shell'` Macs and an open `'*+shell'` invite, copies the sealed `pocket.json` to
 *     `<file>`, and prints the hash of what was written and of the same store without the new row and invite.
 *     Run it at HEAD.
 *   - `P3801_STORE_IN=<file>`: step 10 puts `<file>` where this tree's `readPocketStore` reads, and prints what
 *     it reads back, its warnings and the hash of that. Run it at a parent over the HEAD-written file: the hash
 *     must be step 9's `withoutNew`, never `written`.
 * It starts nothing, opens no socket and writes only inside the scratch `userData` it removes and the one file
 * `P3801_STORE_OUT` names.
 */
import { createECDH, createPrivateKey, createPublicKey } from 'node:crypto';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, it, vi } from 'vitest';

const { TREE } = vi.hoisted(() => ({ TREE: process.env['P3801_TREE'] ?? '' }));
const SCRATCH = mkdtempSync(join(tmpdir(), 'p3801-shell-at-'));
const warns: string[] = [];
const MARKER = '--tortie-p3801-shell-at--';

vi.mock('electron', () => ({
  app: { getPath: () => SCRATCH, isReady: () => true, getName: () => 'Tortie', getVersion: () => '0.0.0' },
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
  process.stdout.write(`P3801|${JSON.stringify(o)}\n`);
};

afterAll(() => rmSync(SCRATCH, { recursive: true, force: true }));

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

/** The candidate's spelling where the tree has no export of it (0.122.0 and before); spelled here only. */
const NEW_WHERE_UNKNOWN = '*+shell';

describe('shells, read at one tree', () => {
  it('reads, reaches, stores, hashes, joins and draws as this tree does', async () => {
    const scopeMod = await import(`${TREE}/src/main/pocket/device-scope.ts`);
    /** The new value: the tree's own export at HEAD, the same literal at a parent. */
    const NEW: string = (scopeMod as { POCKET_EVERY_AGENT_AND_SHELL?: string }).POCKET_EVERY_AGENT_AND_SHELL ?? NEW_WHERE_UNKNOWN;
    const pairing = await import(`${TREE}/src/main/pocket/pairing.ts`);
    const { createDeviceRoutes } = await import(`${TREE}/src/main/pocket/device-routes.ts`);
    const { POCKET_ROUTE_IDS } = await import(`${TREE}/src/shared/ipc/pocket.ts`);
    const doorCrypto = await import(`${TREE}/src/main/pocket/door-crypto.ts`);
    const gate = await import(`${TREE}/src/main/reply/gate.ts`);

    const P1 = '/Users/someone/p1';
    const P2 = '/Users/someone/p2';
    const INVITE = 'a'.repeat(32);
    const readRoutes = [...scopeMod.scopeRoutesFor('read')];
    const rwRoutes = [...scopeMod.scopeRoutesFor('read-write')];
    const orch = [...scopeMod.scopeRoutesFor('read', 'orchestrator')];
    const scopeOf = (agent: unknown, extra: Record<string, unknown> = {}) => ({ agent, invite: INVITE, level: 'read', project: P1, routes: readRoutes, ...extra });

    // 1. The scope's reader over the literals and the candidate.
    const reader: Record<string, string> = {};
    for (const a of ['claude', '*', NEW, 'shell', '*shell', 'shell+*', '* ', '+shell']) {
      const r = scopeMod.pocketDeviceScopeOf(scopeOf(a));
      reader[a] = r === null ? 'null' : `accepted:${String(r.agent)}`;
    }
    reader[`${NEW} with the orchestrator routes`] = scopeMod.pocketDeviceScopeOf(scopeOf(NEW, { routes: orch })) === null ? 'null' : 'accepted';
    say({ step: '1 scope reader', reader, exports: Object.keys(scopeMod).sort() });

    // 2. sessionInScope: shells and agents in P1, P2, another machine and a gone machine.
    const NOW = 1_800_000_000_000;
    const S = (id: string, agent: string, projectPath: string, extra: Record<string, unknown> = {}) => ({
      id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath, cwd: projectPath, agent, status: 'idle', createdAt: NOW - 3_600_000, ...extra
    });
    const sessions = [
      S('s-claude-p1', 'claude', P1),
      S('s-codex-p1', 'codex', P1),
      S('s-gemini-p1', 'gemini', P1),
      S('s-shell-p1', 'shell', P1),
      S('s-shell2-p1', 'shell', P1),
      S('s-shell-p2', 'shell', P2),
      S('s-shell-far', 'shell', P1, { machine: { id: 'm1', label: 'far' } }),
      S('s-shell-gone', 'shell', P1, { machineGone: true }),
      S('s-overlay-p1', 'p3801-overlay-only', P1),
      S('s-ide-p1', 'cursoride', P1),
      S('s-newlit-p1', NEW, P1)
    ];
    const claude = scopeMod.pocketDeviceScopeOf(scopeOf('claude'));
    const every = scopeMod.pocketDeviceScopeOf(scopeOf('*'));
    const inScope = (scope: unknown): Record<string, boolean> | string => {
      if (scope === null) return 'refused by the reader';
      const out: Record<string, boolean> = {};
      for (const s of sessions) out[s.id] = scopeMod.sessionInScope(s, scope);
      return out;
    };
    // The new value's reach (D8): refused by a parent's reader, the folder's agents and shells at HEAD.
    const shells = scopeMod.pocketDeviceScopeOf(scopeOf(NEW));
    say({ step: '2 sessionInScope', claude: inScope(claude), every: inScope(every), shells: inScope(shells) });

    // 3. The shipping reads: an every-agent held device, at Read and at Read and write, and a phone.
    const facts = {
      sessions: () => sessions,
      projects: () => [{ id: 'proj-1', path: P1, name: 'p1' }, { id: 'proj-2', path: P2, name: 'p2' }],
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
    const everyRw = scopeMod.pocketDeviceScopeOf(scopeOf('*', { level: 'read-write', routes: rwRoutes }));
    const routes = createDeviceRoutes({
      facts,
      device: (id: string) => (id === 'every' && every !== null ? { scope: every } : id === 'everyrw' && everyRw !== null ? { scope: everyRw } : id === 'shells' && shells !== null ? { scope: shells } : id === 'phone' ? { scope: undefined } : null),
      served: (id: string) => (id === 'every' && every !== null ? scopeMod.servedForDevice(all, every) : id === 'everyrw' && everyRw !== null ? scopeMod.servedForDevice(all, everyRw) : id === 'shells' && shells !== null ? scopeMod.servedForDevice(all, shells) : all)
    });
    const q = new URLSearchParams('show=all&group=project&sort=recent');
    type Row = Record<string, unknown> & { sessionId: string };
    const answerOf = (device: string) => routes.sessions(q, device) as { rows: Row[]; agents: Array<{ id: string }> } | null;
    const pagesOf = async (device: string): Promise<Record<string, string>> => {
      const pages: Record<string, string> = {};
      for (const s of sessions) {
        const page = await routes.session(s.id, device);
        pages[s.id] = page === null ? '404' : `ok agent=${String(page.session.agent)}`;
      }
      return pages;
    };
    const ea = every === null ? null : answerOf('every');
    const ph = answerOf('phone');
    say({
      step: '3 shipping reads',
      everyRows: ea?.rows.map((r) => `${r.sessionId}:${String(r['agent'] ?? 'none')}`),
      everyAgentChoices: ea?.agents.map((c) => c.id),
      everyPages: every === null ? 'refused by the reader' : await pagesOf('every'),
      everyServed: everyRw === null ? 'refused by the reader' : scopeMod.servedForDevice(all, everyRw),
      phoneRows: ph?.rows.map((r) => r.sessionId),
      phoneAgentChoices: ph?.agents.map((c) => c.id),
      phoneRowCarriesAgent: (ph?.rows ?? []).some((r) => 'agent' in r)
    });
    // The same reads for a held device of the new value (D9): refused by a parent's reader.
    const sa = shells === null ? null : answerOf('shells');
    say({
      step: '3b shipping reads, the new value',
      shellsRows: shells === null ? 'refused by the reader' : sa?.rows.map((r) => `${r.sessionId}:${String(r['agent'] ?? 'none')}`),
      shellsAgentChoices: shells === null ? 'refused by the reader' : sa?.agents.map((c) => c.id),
      shellsPages: shells === null ? 'refused by the reader' : await pagesOf('shells')
    });

    // 4. The store's reader over a phone and held rows 'claude', '*' and the candidate.
    let seed = 1;
    const row = (label: string, scopeRaw?: Record<string, unknown>) => {
      const s = seed;
      seed += 3;
      const signingKey = keyOf('ed25519', s);
      const fields = { id: pairing.phoneIdOf(signingKey), label, signingKey, exchangeKey: keyOf('x25519', s + 1), clientKey: keyOf('p256', s + 2), pushToken: '', pushEnvironment: '' };
      return scopeRaw === undefined ? fields : { ...fields, scope: scopeRaw };
    };
    const ident = pairing.newIdentity();
    const phoneRow = row('phone');
    const claudeRow = row('mac-claude', scopeOf('claude'));
    const everyRow = row('mac-every', scopeOf('*', { invite: 'b'.repeat(32) }));
    const shellRow = row('mac-shell', scopeOf(NEW, { invite: 'c'.repeat(32) }));
    const store = { identity: ident.sealed, phones: [phoneRow, claudeRow, everyRow, shellRow], publicPort: 8443, tailnetFacts: null, bindAtLaunch: false, enabled: false, pushAlerts: false, deadPushTokens: [], nameConfirmed: null, allowedRoutes: null };
    const wrote = pairing.writePocketStore(store);
    warns.length = 0;
    const read = pairing.readPocketStore();
    say({
      step: '4 store reader',
      wrote,
      readLabels: (read.store?.phones ?? []).map((p: { label: string; scope?: { agent: string } }) => `${p.label}${p.scope ? `:${p.scope.agent}` : ''}`),
      warnings: [...warns]
    });

    // 5. The hash: the parent's values a HEAD must reproduce for a 'claude' and a '*' store, and what it reads back.
    const base = { ...pairing.EMPTY_POCKET_FIELDS, routes: all, phones: [phoneRow, claudeRow] };
    const withEvery = { ...base, phones: [phoneRow, claudeRow, everyRow] };
    const withShell = { ...base, phones: [phoneRow, claudeRow, everyRow, shellRow] };
    const readBack = { ...base, phones: read.store?.phones ?? [] };
    const hEvery = pairing.pocketExecutionHash(withEvery);
    say({
      step: '5 hash',
      algorithm: pairing.describePocketDoor(base).algorithm,
      claudeOnly: pairing.pocketExecutionHash(base),
      withEvery: hEvery,
      withShellRow: pairing.pocketExecutionHash(withShell),
      readsBack: pairing.pocketExecutionHash(readBack),
      readsBackEquals: pairing.pocketExecutionHash(readBack) === hEvery ? 'the store without the candidate row' : 'something else',
      everyLine: pairing.describePocketDoor(withEvery).lines.find((l: string) => l.includes('mac-every')) ?? null,
      claudeLine: pairing.describePocketDoor(base).lines.find((l: string) => l.includes('mac-claude')) ?? null,
      lineCount: pairing.describePocketDoor(withEvery).lines.length
    });

    // 6. The invite reader over the candidate, the hash of a door with an open '*' invite, the join.
    const secret = Buffer.alloc(16, 7);
    const inviteId = doorCrypto.inviteIdOf(secret);
    const end = Math.floor((NOW + 24 * 3_600_000) / 60_000) * 60_000;
    const record = { id: 'pocket:door', hash: 'f'.repeat(64), algorithm: 'sha256-pocket-exec-v3', at: NOW, lines: ['x'] };
    const inviteRaw = (agent: unknown, routesOf: string[] = readRoutes) => ({ agent, beforeShare: record, end, id: inviteId, level: 'read', name: 'p1', project: P1, routes: routesOf, secret: secret.toString('base64url') });
    const invites: Record<string, string> = {};
    for (const a of ['claude', '*', NEW, 'shell']) invites[a] = pairing.pocketInviteOf(inviteRaw(a)) === null ? 'null' : 'accepted';
    invites[`${NEW} beside the peer routes`] = pairing.pocketInviteOf(inviteRaw(NEW, orch)) === null ? 'null' : 'accepted';
    const inviteOf = (agent: string) => ({ id: inviteId, project: P1, name: 'p1', level: 'read', routes: readRoutes, agent, end });
    const joiner = row('joiner');
    const presented = { label: 'joiner', signingKey: joiner.signingKey, exchangeKey: joiner.exchangeKey, clientKey: joiner.clientKey, pushToken: '', pushEnvironment: '' };
    const fulfil = (inv: ReturnType<typeof inviteOf>, deviceAgent: string): boolean => {
      const d = pairing.joinedDeviceOf(presented, inv);
      const device = { ...d, scope: { ...d.scope, agent: deviceAgent } };
      return pairing.isPocketFulfilment({ ...base, invites: [inv] }, { ...base, invites: [], phones: [...base.phones, device] }, inv, device);
    };
    say({
      step: '6 invites and joins',
      inviteReader: invites,
      hashWithOpenEveryInvite: pairing.pocketExecutionHash({ ...base, invites: [inviteOf('*')] }),
      hashWithOpenClaudeInvite: pairing.pocketExecutionHash({ ...base, invites: [inviteOf('claude')] }),
      fulfil: {
        '* over *': fulfil(inviteOf('*'), '*'),
        [`${NEW} over *`]: fulfil(inviteOf('*'), NEW),
        [`${NEW} over ${NEW}`]: fulfil(inviteOf(NEW), NEW)
      },
      shareLine: { claude: pairing.shareLineOf(inviteOf('claude')), '*': pairing.shareLineOf(inviteOf('*')) }
    });

    // 7. isPocketSubtraction: a '*' Mac lowered, and the agent moved each way.
    const rwEvery = row('mac-rw', scopeOf('*', { level: 'read-write', routes: rwRoutes, invite: 'd'.repeat(32) }));
    const withScope = (r: typeof rwEvery, s: Record<string, unknown>) => ({ ...r, scope: s });
    const before = { ...base, phones: [phoneRow, rwEvery] };
    const lowered = { ...base, phones: [phoneRow, withScope(rwEvery, scopeOf('*', { invite: 'd'.repeat(32) }))] };
    const toClaude = { ...base, phones: [phoneRow, withScope(everyRow, scopeOf('claude', { invite: 'b'.repeat(32) }))] };
    const fromEvery = { ...base, phones: [phoneRow, everyRow] };
    say({
      step: '7 isPocketSubtraction',
      'lowered * Mac': pairing.isPocketSubtraction(before, lowered),
      '* to claude': pairing.isPocketSubtraction(fromEvery, toClaude),
      'claude to *': pairing.isPocketSubtraction(toClaude, fromEvery)
    });
    // D5: the new value lowered to '*' (one Mac, every other field equal), the reverse, and to 'claude'.
    const fromShells = { ...base, phones: [phoneRow, withScope(everyRow, scopeOf(NEW, { invite: 'b'.repeat(32) }))] };
    say({
      step: '7b isPocketSubtraction, the new value',
      'new to *': pairing.isPocketSubtraction(fromShells, fromEvery),
      '* to new': pairing.isPocketSubtraction(fromEvery, fromShells),
      'new to claude': pairing.isPocketSubtraction(fromShells, toClaude)
    });

    // 8. The joiner's one agent rule and the reply gate, over a shell.
    let joinerRule: Record<string, string> | string;
    try {
      const sessionsMod = await import(`${TREE}/src/main/sharing/sessions.ts`);
      joinerRule = {};
      for (const [label, raw] of [['shell', 'shell'], ['claude', 'claude'], ['codex', 'codex'], ['*', '*'], [NEW, NEW], ['absent', undefined], ['SHELL', 'SHELL']] as const) {
        joinerRule[label] = sessionsMod.sharedAgentOf(raw);
      }
    } catch (err) {
      joinerRule = `could not import: ${String((err as Error)?.message ?? err).slice(0, 200)}`;
    }
    const shell = sessions[3];
    say({
      step: '8 joiner and reply gate',
      sharedAgentOf: joinerRule,
      replyGateShell: { press: gate.replyGate({ ...shell, status: 'needs_input' }, 'press', '$1'), say: gate.replyGate(shell, 'say', '$1') },
      replyAgents: gate.REPLY_AGENTS
    });

    // 9 and 10 (D7, S7): the downgrade, only when asked. A store HEAD wrote, read back by a parent.
    const storeFile = join(SCRATCH, 'gmux', 'pocket.json');
    const storeOut = process.env['P3801_STORE_OUT'] ?? '';
    const storeIn = process.env['P3801_STORE_IN'] ?? '';
    const newInvite = { ...inviteRaw(NEW), id: doorCrypto.inviteIdOf(Buffer.alloc(16, 9)), secret: Buffer.alloc(16, 9).toString('base64url') };
    const inviteFieldsOfRow = (i: Record<string, unknown>) => pairing.inviteFieldsOf(i);
    if (storeOut !== '') {
      const headStore = { ...store, invites: [newInvite] };
      const ok = pairing.writePocketStore(headStore);
      copyFileSync(storeFile, storeOut);
      const writtenFields = { ...base, phones: [phoneRow, claudeRow, everyRow, shellRow], invites: [inviteFieldsOfRow(newInvite)] };
      const withoutNew = { ...base, phones: [phoneRow, claudeRow, everyRow] };
      say({
        step: '9 store written for the downgrade',
        wrote: ok,
        newValue: NEW,
        written: pairing.pocketExecutionHash(writtenFields),
        withoutNew: pairing.pocketExecutionHash(withoutNew)
      });
    }
    if (storeIn !== '') {
      mkdirSync(join(SCRATCH, 'gmux'), { recursive: true });
      copyFileSync(storeIn, storeFile);
      warns.length = 0;
      const back = pairing.readPocketStore();
      const phonesBack = back.store?.phones ?? [];
      const invitesBack = (back.store?.invites ?? []) as Array<Record<string, unknown>>;
      say({
        step: '10 store read back',
        readLabels: phonesBack.map((p: { label: string; scope?: { agent: string } }) => `${p.label}${p.scope ? `:${p.scope.agent}` : ''}`),
        readInvites: invitesBack.map((i) => String(i['agent'])),
        warnings: [...warns],
        readsBack: pairing.pocketExecutionHash({
          ...base,
          phones: phonesBack,
          ...(invitesBack.length === 0 ? {} : { invites: invitesBack.map(inviteFieldsOfRow) })
        })
      });
    }
  });
});
