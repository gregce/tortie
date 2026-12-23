/**
 * What Prepare says about a machine it never reached (Phase 71, M4).
 *
 * ## The defect this file exists for
 *
 * MEASURED 2026-08-17, with the scratch sshd killed and the machine therefore
 * unreachable. Tortie's log read:
 *
 *   partitionmachine reports tmux nothing at all and this release has measured
 *   3.6a, 3.7b, so nothing was started
 *
 * and the sentence composed for the person read:
 *
 *   The program at /opt/homebrew/bin/tmux on this machine would not report its
 *   version. Tortie will not use a program it cannot identify.
 *
 * Nothing had reached that machine. Tortie had learned nothing about any program
 * on it, so both sentences were false, and the second one sends a person to look
 * at a program that is very probably fine. The cause was that both version reads
 * were caught and turned into `null`, and `null` had one meaning where it needed
 * two.
 *
 * NOTHING HERE RUNS A COMMAND. The exec plane is replaced by a function that
 * answers with what a real program printed, which is the same instrument
 * ./pane-env-rescue.test.ts uses and for the same reason.
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { RemoteMachineContext } from '../context';

const CTX: RemoteMachineContext = {
  kind: 'remote',
  machineId: 'popos',
  sshBin: '/usr/bin/ssh',
  host: '127.0.0.1',
  user: 'gdc',
  port: 38_001,
  remoteTmuxPath: '/opt/homebrew/bin/tmux',
  socket: 'gmux-p71-unit',
  controlPath: '/tmp/tortie-501/m-0123456789ab',
  hostKeys: { tortie: '/t/known-machines', user: '/u/known_hosts' },
  acceptedTmuxVersion: null
};

/** What each door answers with. An Error is thrown, a string is returned. */
let verbAnswer: string | Error = '';
let shellAnswer: string | Error = '';

vi.mock('../exec-plane', () => ({
  execOn: () =>
    verbAnswer instanceof Error
      ? Promise.reject(verbAnswer)
      : Promise.resolve(verbAnswer),
  execRemoteShell: () =>
    shellAnswer instanceof Error
      ? Promise.reject(shellAnswer)
      : Promise.resolve(shellAnswer)
}));

const { readRemoteTmuxVersion } = await import('../prepare');
const { MACHINE_FEED_NOT_STARTED } = await import('../errors');

/** The text tmux prints when nothing of Tortie's is running on that machine. */
const NO_SERVER = new Error(
  'no server running on /private/tmp/tmux-501/gmux-p71-unit'
);

/** The text ssh prints when the machine answers and declines the port. */
const REFUSED = new Error(
  'ssh: connect to host 127.0.0.1 port 38001: Connection refused'
);

/** The text ssh prints when the machine is off or off the network. */
const TIMED_OUT = new Error(
  'ssh: connect to host studio.tail1a2b.ts.net port 22: Operation timed out'
);

beforeEach(() => {
  verbAnswer = '';
  shellAnswer = '';
});

describe('readRemoteTmuxVersion', () => {
  it('reads the version the server reports', async () => {
    verbAnswer = 'tmux 3.6a\n';
    expect(await readRemoteTmuxVersion(CTX)).toEqual({
      kind: 'version',
      version: '3.6a',
      // PHASE 342 (D3). Whose version it is: the running server's.
      from: 'server'
    });
  });

  /**
   * The ordinary state of a machine nobody has prepared. The server read fails
   * because there is no server, and the program's own `-V` answers.
   */
  it('falls back to the program itself on a machine with no server', async () => {
    verbAnswer = NO_SERVER;
    shellAnswer = 'tmux 3.7b\n';
    expect(await readRemoteTmuxVersion(CTX)).toEqual({
      kind: 'version',
      version: '3.7b',
      // PHASE 342 (D3). The program's own -V, because no server answered.
      from: 'program'
    });
  });

  /**
   * THE DEFECT, and the reason this file exists. Nothing reached the machine, so
   * the answer names that rather than making a claim about a program.
   */
  it('says the machine was not reached when the port declines', async () => {
    verbAnswer = REFUSED;
    shellAnswer = REFUSED;
    const read = await readRemoteTmuxVersion(CTX);
    expect(read.kind).toBe('unreached');
    if (read.kind === 'unreached') expect(read.cls).toBe('refused');
  });

  // PHASE 340's fix round, from a verifier's measurement. sshd's per source
  // penalty resets a connection before the version exchange after a few
  // refused sign ins, and this read used to call that a program that would
  // not report its version, of a machine nothing had reached.
  it('says the machine was not reached when it resets the connection at key exchange', async () => {
    const reset = new Error('kex_exchange_identification: read: Connection reset by peer');
    verbAnswer = reset;
    shellAnswer = reset;
    const read = await readRemoteTmuxVersion(CTX);
    expect(read.kind).toBe('unreached');
    if (read.kind === 'unreached') expect(read.cls).toBe('refused');
  });

  it('says the machine was not reached when it is off the network', async () => {
    verbAnswer = TIMED_OUT;
    shellAnswer = TIMED_OUT;
    const read = await readRemoteTmuxVersion(CTX);
    expect(read.kind).toBe('unreached');
    if (read.kind === 'unreached') expect(read.cls).toBe('unreachable');
  });

  /**
   * The machine answered and the program said something Tortie cannot read. This
   * one IS a statement about the program, and it keeps the sentence it had.
   */
  it('keeps the unreadable answer for a machine that did answer', async () => {
    verbAnswer = NO_SERVER;
    shellAnswer = 'this is not a version\n';
    expect(await readRemoteTmuxVersion(CTX)).toEqual({ kind: 'unreadable' });
  });

  /**
   * PHASE 327. A build from tmux's own git source. Its server answers the bare
   * `next-3.9`, which the bare arm refuses because it does not start with a
   * digit, so the program's `-V` is read and its prefix arm takes the token.
   * Phase 327's reasoning rests on this reading, so it is pinned as it is.
   */
  it('P327-9 reads a git build as next-3.9, from the program, beside a server that answered', async () => {
    verbAnswer = 'next-3.9\n';
    shellAnswer = 'tmux next-3.9\n';
    expect(await readRemoteTmuxVersion(CTX)).toEqual({
      kind: 'version',
      version: 'next-3.9',
      from: 'program'
    });
  });

  it('keeps the unreadable answer for a failure nothing recognises', async () => {
    verbAnswer = NO_SERVER;
    shellAnswer = new Error('something nobody wrote a phrase for');
    expect(await readRemoteTmuxVersion(CTX)).toEqual({ kind: 'unreadable' });
  });
});

// ---------------------------------------------------------------------------
// The order inside prepareMachine, as source shape
// ---------------------------------------------------------------------------

/**
 * `prepareMachine` needs the confirm gate, the keychain and a registered
 * context, so driving it here would prove the mocks rather than the code. The
 * one property that has to hold is an ordering, and an ordering is readable.
 * This is the instrument ../../sessions/__tests__/unreachable-boundary.test.ts
 * uses for the same kind of claim.
 */
describe('prepareMachine', () => {
  const src = readFileSync(
    join(dirname(fileURLToPath(import.meta.url)), '..', 'prepare.ts'),
    'utf8'
  );

  it('answers for a machine it never reached BEFORE it asks the version gate', () => {
    const unreached = src.indexOf("if (read.kind === 'unreached')");
    const gate = src.indexOf('const gate = decideRemoteVersionGate(');
    expect(unreached).toBeGreaterThan(-1);
    expect(gate).toBeGreaterThan(unreached);
  });

  // -------------------------------------------------------------------------
  // Phase 83. The acceptance arms
  // -------------------------------------------------------------------------

  it('asks about a version that does not match the acceptance BEFORE the plain refusal', () => {
    // The gate answers `unmeasured` for that case, and the plain unmeasured
    // sentence would not say what actually happened, which is that the program
    // on that machine is not the program the person accepted.
    //
    // PHASE 324, the ruled round. It is asked AFTER the gate and only of its
    // `unmeasured` answer, so a version Tortie measured is never refused for an
    // acceptance that names another one (measured beats accepted). Before, it
    // was asked first and called 3.6b unmeasured beside a list naming it.
    // ./p324-stale-acceptance.test.ts drives the function over both cases.
    const gate = src.indexOf('const gate = decideRemoteVersionGate(');
    const mismatch = src.indexOf("gate.kind === 'unmeasured' &&");
    const refusal = src.indexOf(
      "if (gate.kind !== 'measured' && gate.kind !== 'accepted')"
    );
    expect(gate).toBeGreaterThan(-1);
    expect(mismatch).toBeGreaterThan(gate);
    expect(refusal).toBeGreaterThan(mismatch);
  });

  it('hands the acceptance to the gate as its third argument', () => {
    expect(src).toContain('TESTED_REMOTE_TMUX_VERSIONS,\n    accepted\n  );');
  });

  it('lets an accepted version through to the step that starts something', () => {
    // The refusal arm fires for neither `measured` nor `accepted`, so the two
    // are the only ways past it.
    expect(src).toContain(
      "if (gate.kind !== 'measured' && gate.kind !== 'accepted')"
    );
  });

  it('P327-7 offers a sheet only through the one composer, in both arms', () => {
    // PHASE 327. The sheet was composed here (`sheetFor`), for any version
    // named; it is now `acceptSheetFor` in ./confirm.ts, which asks the accept
    // door's own question. Both arms call it and nothing here composes one.
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
    expect(code.split('acceptSheetFor(input.machineId, input.fields, version)').length - 1).toBe(2);
    expect(code).not.toContain('describeMachine(');
    expect(code).not.toContain('const sheetFor');
  });

  it('P327-8 asks the mismatch arm only of a version an acceptance can hold', () => {
    const at = src.indexOf("gate.kind === 'unmeasured' &&");
    const condition = src.slice(at, src.indexOf(') {', at));
    expect(condition).toContain('machineVersionAcceptable(gate.version)');
  });

  it('composes no argv out of the accepted version', () => {
    // It reaches the gate and the sheet, and nothing else. A command composed
    // from it would be a value a person typed reaching a process.
    const uses = src.split('acceptedTmuxVersion').length - 1;
    expect(uses).toBeGreaterThan(0);
    expect(src).not.toContain('shellQuoteArgv([ctx.acceptedTmuxVersion');
  });

  it('reports no version at all for a machine it never reached', () => {
    const arm = src.slice(
      src.indexOf("if (read.kind === 'unreached')"),
      src.indexOf('const version =')
    );
    expect(arm).toContain('version: null');
    expect(arm).toContain('class: read.cls');
    // The refusal about a program is never composed on this path.
    expect(arm).not.toContain('version-unmeasured');
  });

  // -------------------------------------------------------------------------
  // PHASE 84, item 4. Preparing a machine is what makes its sessions appear
  //
  // Until this phase Prepare signed in, read the version, started the program
  // and reported success, and started nothing that reads the machine's list of
  // sessions. A machine asleep at launch stayed unread for the whole run, and
  // the badge sent the person to the button that could not fix it.
  //
  // These read the source rather than driving the function, for the reason the
  // arms above do: `prepareMachine` opens a connection to another computer.
  // `npm run smoke:execplane` drives it and reads the feed back.
  // -------------------------------------------------------------------------

  it('starts the machine’s feed in the success arm', () => {
    const arm = src.slice(
      src.indexOf('const server = await ensureRemoteServer(ctx'),
      src.indexOf("const copy = composeOutcomeCopy('prepared'")
    );
    expect(arm).toContain('await startMachineFeed(input.machineId);');
  });

  it('starts it AFTER the server, because there is nothing to list before it', () => {
    expect(src.indexOf('ensureRemoteServer(ctx')).toBeLessThan(
      src.indexOf('startMachineFeed(input.machineId)')
    );
  });

  it('starts it only on the success arm, and on no refusal', () => {
    expect(src.split('startMachineFeed(').length - 1).toBe(1);
  });

  /**
   * A feed that will not start does NOT fail the prepare. The machine really
   * was signed in to and the program really is running on it, so the honest
   * answer is the success sentence with one more sentence after it.
   */
  it('says what is still not true rather than reporting a failure', () => {
    expect(src).toContain('feedStarted = false;');
    // PHASE 342 (D7). `said` is the success sentence, with sentence (2)
    // appended when the server refused an optional setting its version's
    // measurement did not predict; the feed sentence still follows it.
    expect(src).toContain('${said} ${MACHINE_FEED_NOT_STARTED}');
  });

  it('names the button a person can press again', () => {
    expect(MACHINE_FEED_NOT_STARTED).toContain('Press Prepare again.');
    expect(MACHINE_FEED_NOT_STARTED).not.toMatch(/[—–]/);
    for (const word of ['ssh', 'tmux', 'socket', 'pane']) {
      expect(MACHINE_FEED_NOT_STARTED.toLowerCase()).not.toContain(word);
    }
  });
});

// ---------------------------------------------------------------------------
// PHASE 109. The agent scan Prepare starts
//
// These read the source rather than driving the function, for the reason the
// Phase 84 block above gives: `prepareMachine` opens a connection to another
// computer. The scan itself is driven in ./machine-agents.test.ts, and the
// live evidence for this phase watches it against a real machine.
// ---------------------------------------------------------------------------

describe('the agent scan Prepare starts (Phase 109)', () => {
  const src = readFileSync(
    join(dirname(fileURLToPath(import.meta.url)), '..', 'prepare.ts'),
    'utf8'
  );

  it('starts the scan exactly once', () => {
    expect(src.split('scanMachineAgents(input.machineId)').length - 1).toBe(1);
  });

  it('starts it on the prepared arm, AFTER the feed', () => {
    // The prepared arm begins at the server boot. Every refusal arm returns
    // before that line, so an index after it is an index on the success path.
    const server = src.indexOf('const server = await ensureRemoteServer(ctx');
    const feed = src.indexOf('await startMachineFeed(input.machineId);');
    const scan = src.indexOf('scanMachineAgents(input.machineId)');
    expect(server).toBeGreaterThan(-1);
    expect(feed).toBeGreaterThan(server);
    expect(scan).toBeGreaterThan(feed);
  });

  it('never awaits it, so nothing a person waits on waits for it', () => {
    expect(src).toContain('void scanMachineAgents(input.machineId)');
    expect(src).not.toContain('await scanMachineAgents');
  });

  it('swallows and logs a scan that fails, so it cannot fail the prepare', () => {
    expect(src).toContain('void scanMachineAgents(input.machineId).catch(');
  });
});
