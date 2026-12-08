#!/usr/bin/env node
/**
 * `npm run conformance:pocket:hostile`. The attack on the door (Phase 313;
 * rebuilt for the door on the internet by Phase 330), and it runs in the
 * ordinary battery.
 *
 * WHY IT IS A CHECK AND NOT A PROBE. It has to cost seconds rather than minutes
 * and need nothing of the host. It does: one plain node through the pinned
 * tsx, the door process's listener run IN THAT PROCESS on `127.0.0.1` on a port
 * the listener chose itself, a throwaway identity and a throwaway sealed
 * record under a `mkdtemp`, all ended in a `finally`. No Electron, no tmux, no
 * ssh, no agent, no token, no Tailscale, no real interface, and nothing under
 * the person's home is read.
 *
 * WHAT IT ASSERTS. Not that the door refuses, but that it refuses FOR THE RIGHT
 * REASON, before the HTTP parser where §9 condition 1 says so, and lets the
 * honest phone through: pair, allowed, handed its certificate, and read over
 * mutual TLS. An attack whose every arm comes back refused proves a door that
 * is off, so the honest arms are in the same table as the attacks and a run
 * where they fail is a FAILED run.
 *
 * PHASE 330 took the harness loopback override away: the door binds loopback
 * by construction now, so this runner sets nothing in the environment.
 *
 * PHASE 382 LETS ITS VERDICT FINISH WRITING (build/p382/SPEC.md §8.4). Its
 * report had grown to 49,123 bytes, 29 under the 49,152 gate:checks clause 9
 * lets a measured row hold, and ablation:p313 reads it through a pipe. Both
 * exits now go through exitWhenWritten, copied byte for byte from
 * conformance-pocket.mjs, so the clause reads it as finishing its writes and
 * its row is gone.
 *
 *   node build/p313/hostile-client.mjs
 */

import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tsxCli } from '../ts-runner.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const TAG = '[conformance:pocket:hostile]';
const t0 = Date.now();

/**
 * Ends the run with `code` once stdout and stderr have handed on every byte
 * written to them (Phase 361.1). The callbacks of an empty write run only
 * after every earlier write to that stream. The promise never settles, so
 * nothing after the caller's await runs, as after process.exit. gate:checks
 * clause 9 pins this function's text byte for byte, so change both together.
 */
function exitWhenWritten(code) {
  process.exitCode = code;
  let open = 2;
  const done = () => {
    open -= 1;
    if (open === 0) process.exit(code);
  };
  process.stdout.write('', done);
  process.stderr.write('', done);
  return new Promise(() => {});
}

const probe = spawnSync(
  process.execPath,
  [tsxCli(), '--tsconfig', 'tsconfig.node.json', join('build', 'p313', 'hostile-client.mts')],
  {
    cwd: ROOT,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    timeout: 90_000
  }
);

const text = `${probe.stdout ?? ''}${probe.stderr ?? ''}`;
const line = (probe.stdout ?? '').split('\n').find((l) => l.startsWith('P313_HOSTILE:'));
if (line === undefined) {
  process.stdout.write(`${TAG} FAIL: the client printed no answer (exit ${String(probe.status)}).\n`);
  for (const l of text.trim().split('\n').slice(-20)) process.stdout.write(`  ${l}\n`);
  await exitWhenWritten(1);
}

const { arms, problems } = JSON.parse(line.slice('P313_HOSTILE:'.length));
// PHASE 337.1: the page reader's measured lines (counts and milliseconds, never
// a row's text), printed as they were written.
for (const measured of (probe.stdout ?? '').split('\n').filter((l) => l.startsWith('[p3371 hostile]'))) {
  process.stdout.write(`${measured}\n`);
}
for (const arm of arms) {
  process.stdout.write(
    `${arm.ok ? 'ok  ' : 'FAIL'} ${String(arm.n).padEnd(14)} ${String(arm.got).padEnd(14)} ${arm.name}\n`
  );
}
const seconds = ((Date.now() - t0) / 1000).toFixed(2);
if (problems.length > 0) {
  process.stdout.write(`\n${TAG} FAIL, ${String(problems.length)} in ${seconds} s:\n`);
  for (const p of problems) process.stdout.write(`  - [p313 hostile] ${p}\n`);
  await exitWhenWritten(1);
}
process.stdout.write(
  `\n${TAG} PASS in ${seconds} s. ${String(arms.length)} arms: the honest phone paired by proof, was allowed and ` +
    'handed its certificate, and read the four reads over mutual TLS through the shipping route composer, pinning ' +
    'the QR’s public key; every attack was refused with its own reason, and every refusal before HTTP left the ' +
    'parser counter where it was. The sessions query (Phase 316.7) answered its defaults, today’s list id for id ' +
    'and an escaped word as that word, and refused every malformed one whole with no body, two long targets before ' +
    'main was asked, and a removed phone’s composed answer; the log held the word and no value. ' +
    'The one write (Phase 317) went through the shipping write path over a ' +
    'recording fake: an honest End acted once, every refused write acted never, an answer after the act was ' +
    'never replaced by a 404, a late write was cut rather than refused, the unpair its fix round took out was ' +
    'no route, and a removed phone’s read was cut with no byte. The reply’s two writes (Phase 318) took the same ' +
    'path: an honest press and message each reached the fake once with their exact fields and words, a replay ' +
    'and a re-signed write id typed nothing again, the same id under another verb was its own write, a message ' +
    'on a session End was ending was busy, every malformed body was refused whole with its id echoed, a message ' +
    'over 32,768 bytes was dropped at the door, a phone removed or a door stopping while the verb read was ' +
    'answered refused stopped and never 404, and a late press was cut. The Screen (Phase 337) read through the shipping ' +
    'route over a fake watcher: an honest read and long poll answered field by field, every malformed query refused ' +
    'before the watcher was asked, a poll held while its phone was Removed cut with no byte, one held while the door ' +
    'stopped ended by closing inside the join, and one main held past the bound answered 404 on a kept line that then ' +
    'answered the next request with no stray byte. Its keys took the one write path: an honest write once, a replay and ' +
    'a re-signed id typed nothing again, every malformed body and every named key not alone refused whole with its id ' +
    'echoed, a body over 16,384 dropped at the door and the worst legal one reaching main, a query, a GET signature and ' +
    'another phone’s connection refused, keys on a session End was ending busy, a removed phone refused before and ' +
    'during the act, and twenty writes on one session logged once with the refusal among them on its own line. ' +
    'A page of its history (Phase 337.1) read through the shipping route: an honest page copied field by field, every ' +
    'malformed query and another route’s signature refused before the reader was asked, a page held while its phone ' +
    'was Removed cut with no byte, one held while the door stopped ended inside the join, and every page of the wrong ' +
    'shape the reader could answer refused by the composer; and through the SHIPPING page reader over a scripted ' +
    'core, fifty pages from one phone each answered or refused at the source cap with one statement in flight and ' +
    'starts the floor apart, a fifth waiting page busy at once, and a page inside its read with four waiting answered ' +
    'unreachable within a tick of the door stopping, before its join. ' +
    'A shared project’s files and history (Phase 382) read through the shipping peer handler and files port: a Mac ' +
    'joined with the box read the five routes equal to this client’s own git and bytes; every path git does not show, ' +
    'every sha that is no commit of HEAD and every malformed query was refused with no canary; a Mac without the box, ' +
    'a phone, an Orchestrator Mac and a scope holding four of the five never reached the port. ' +
    'Each read rode the box Mac’s own files line, counted apart from its address’s four only for a key whose pin says files, ' +
    'and every other key naming that line, a fifth ordinary line and a window route on it were refused before the parser or main. ' +
    'One loopback listener in-process at a time and one scratch ' +
    'directory, both gone. ' +
    'No Swift, no Apple, no phone, no Electron, no Tailscale, no real interface.\n'
);
await exitWhenWritten(0);
