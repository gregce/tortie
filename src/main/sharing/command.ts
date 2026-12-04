/**
 * The folder's one command and the spool's one grammar (Phase 379,
 * build/p379/SPEC.md D8, §6's Command row).
 *
 * ## The command
 *
 * `bin/shared` is POSIX sh, these bytes and no others ({@link SHARED_COMMAND_TEXT}),
 * written into every shared folder by `./folder.ts` and rewritten when they
 * differ. TORTIE NEVER RUNS IT: a session's agent does, or a person in a plain
 * terminal (refusal 1, D22). It starts no version control, makes no network
 * call and holds no key, and its text holds none of the words
 * `gate:sharedfolder` clause 6 refuses (the tool's name, a downloader, an
 * evaluator, a sourcing builtin):
 *
 *   status              the claims, and the notes to this Mac, read from the
 *                       folder's files; works with no Tortie
 *   wait [<seconds>]    until the folder's state moves (its `state` link is
 *                       swapped), at most 60 s unless told, 3,600 at most;
 *                       works with no Tortie
 *   take <key> [<stage>], stage <key> <stage>, free <key>, note <to> <text>,
 *   done <note>         one request to Tortie, then its answer
 *
 * A request is `.spool/<epoch ms>-<pid>-<8 hex>.req`, written to a dot temp
 * under noclobber and renamed, then the command waits at most 15 s for
 * `<same>.ans` and prints it: exit 0 done, 1 refused, 2 not answered. A
 * `.alive` older than 15 s (Tortie writes its epoch second into it every 5 s
 * while it serves the folder) answers at once that Tortie is not running on this
 * Mac. At the end of the wait the command WITHDRAWS by renaming `.req` to
 * `.gone`; when that rename fails, Tortie has already claimed it, so it waits
 * once more for the answer. One rename wins, so a request is answered at most
 * once. `TORTIE_SHARED_WAIT` (1 to 15) shortens the wait for a test and is read
 * by a `case` on its digits and nothing else.
 *
 * ## The request, in ONE grammar
 *
 * `<verb>\n<field>[\n<rest>]`, at most 4,096 bytes of UTF-8: `take` with its key
 * and an optional stage (`taken` when none), `stage` with its key and stage,
 * `free` with its key, `note` with its recipient (a member id, or a label this
 * Mac's own records give exactly one member) and its text (everything after the
 * second line break, lines allowed), `done` with a note's id. Every field is
 * then held to `hubOpOf`, so the spool and the propose route read an op the same
 * way. The write id is the first 32 hex of sha256 of the request's name
 * (`<epoch ms>-<pid>-<8 hex>`), so a request run again after a restart is the
 * same write and the hub's ledger answers it once.
 *
 * ## The answer
 *
 * `.ans` is `<outcome>\n<text>\n`, the outcome `done`, `refused` or
 * `unanswered`; the command prints the text and exits by the outcome. The words
 * are §6's (`<key> is yours`, `refused. <key> is held by <label> since
 * <HH:MM>Z`, `<key> is at <stage>`, `<key> is free`, `note written`, and the two
 * `not answered:` lines) and the few this file adds for the refusals §6 does not
 * spell, each read by an agent rather than a person. No answer echoes a field
 * the agent typed but a key and a stage, which their grammars keep printable,
 * and a label is held to `visibleTextRefusal` before it is printed.
 *
 * NO `echo` OF AN EXPANSION (the fix round, lens B, row C9). A label is
 * another Mac's own choice and `visibleTextRefusal` passes a backslash, and
 * `/bin/sh` and `/bin/dash` expand backslash escapes in `echo`'s arguments,
 * so `\033[31m` typed into a label printed a real escape into his terminal.
 * Every line that holds a value is `printf` with `%s`, which prints a
 * backslash as a backslash; `echo` prints only Tortie's own fixed words.
 */

import { createHash } from 'node:crypto';
import { visibleTextRefusal } from '@shared/visible-text';
import type { HubAnswer } from './hub';
import { TAKE_STAGE_DEFAULT, hubOpOf, type HubOp } from './state-files';

/** The command waits at most this long for an answer, and once more after a withdraw it lost. */
export const SHARED_COMMAND_WAIT_S = 15;
/** A request file is at most this many bytes. */
export const SPOOL_REQUEST_MAX_BYTES = 4_096;
/** A request's name without its extension: `<epoch ms>-<pid>-<8 hex>`. */
export const SPOOL_STEM = /^(0|[1-9][0-9]{0,15})-([1-9][0-9]{0,9})-([0-9a-f]{8})$/;

/** The command's words (§6), and the ones this phase adds for refusals §6 does not spell. */
export const COMMAND_WORDS = Object.freeze({
  noted: 'note written',
  noteDone: 'note done',
  notRunning: 'not answered: Tortie is not running on this Mac.',
  heldBare: 'held',
  noteNotYours: 'refused. That note is not yours.',
  noNote: 'refused. No such note.',
  noMember: 'refused. No member has that name.',
  full: 'refused. The shared folder is full.',
  busy: 'refused. Tortie is busy. Try again.',
  couldNot: 'refused. Tortie could not do that.',
  unreadable: 'refused. Tortie could not read that request.',
  badKey: 'refused. A key is up to 64 lowercase letters, numbers, dots, dashes and underscores.',
  badStage: 'refused. A stage is up to 32 lowercase letters, numbers and dashes.',
  badText: 'refused. A note is 1 to 4,096 characters of plain text.'
});

/** `<key> is yours` and the other done lines, and the held line, as §6 spells them. */
export function takenLine(key: string): string {
  return `${key} is yours`;
}
export function stageLine(key: string, stage: string): string {
  return `${key} is at ${stage}`;
}
export function freeLine(key: string): string {
  return `${key} is free`;
}
export function heldLine(key: string, label: string, since: number): string {
  return `refused. ${key} is held by ${label} since ${clockOf(since)}`;
}
export function notAnsweringLine(mac: string): string {
  return `not answered: ${mac} is not answering. Takes and notes wait.`;
}

/** `HH:MMZ`, the hub's clock in UTC, as the command prints a `since`. */
export function clockOf(since: number): string {
  return `${new Date(since).toISOString().slice(11, 16)}Z`;
}

/** One request the spool read, as the hub is asked it. */
export interface SpoolRequest {
  /** The request's name without its extension. */
  readonly name: string;
  /** The first 32 hex of sha256 of `name`. */
  readonly write: string;
  readonly op: HubOp;
}

/** The write id of a request (D8). */
export function spoolWriteIdOf(stem: string): string {
  return createHash('sha256').update(stem, 'utf8').digest('hex').slice(0, 32);
}

const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

/**
 * Read one request file in the one grammar. `resolve` answers a note's
 * recipient as a member id (a member id itself, or a label this Mac's records
 * give exactly one member), or null.
 */
export function parseSpoolRequest(stem: string, bytes: Buffer, resolve: (to: string) => string | null): SpoolRequest | { refusal: string } {
  if (!SPOOL_STEM.test(stem) || bytes.length === 0 || bytes.length > SPOOL_REQUEST_MAX_BYTES) return { refusal: COMMAND_WORDS.unreadable };
  let text: string;
  try {
    text = decoder.decode(bytes);
  } catch {
    return { refusal: COMMAND_WORDS.unreadable };
  }
  const first = text.indexOf('\n');
  if (first === -1) return { refusal: COMMAND_WORDS.unreadable };
  const verb = text.slice(0, first);
  const rest = text.slice(first + 1);
  const second = rest.indexOf('\n');
  const field = second === -1 ? rest : rest.slice(0, second);
  const tail = second === -1 ? null : rest.slice(second + 1);
  const oneLine = (value: string | null): boolean => value === null || !value.includes('\n');
  let raw: unknown;
  let refusal: string = COMMAND_WORDS.unreadable;
  switch (verb) {
    case 'take':
      if (!oneLine(tail)) return { refusal: COMMAND_WORDS.badStage };
      raw = { op: 'take', key: field, stage: tail ?? TAKE_STAGE_DEFAULT };
      refusal = hubOpOf({ op: 'free', key: field }) === null ? COMMAND_WORDS.badKey : COMMAND_WORDS.badStage;
      break;
    case 'stage':
      if (tail === null || !oneLine(tail)) return { refusal: COMMAND_WORDS.badStage };
      raw = { op: 'stage', key: field, stage: tail };
      refusal = hubOpOf({ op: 'free', key: field }) === null ? COMMAND_WORDS.badKey : COMMAND_WORDS.badStage;
      break;
    case 'free':
      if (tail !== null) return { refusal: COMMAND_WORDS.unreadable };
      raw = { op: 'free', key: field };
      refusal = COMMAND_WORDS.badKey;
      break;
    case 'note': {
      if (tail === null) return { refusal: COMMAND_WORDS.badText };
      const to = resolve(field);
      if (to === null) return { refusal: COMMAND_WORDS.noMember };
      raw = { op: 'note', to, text: tail };
      refusal = COMMAND_WORDS.badText;
      break;
    }
    case 'done':
      if (tail !== null) return { refusal: COMMAND_WORDS.unreadable };
      raw = { op: 'done', note: field };
      refusal = COMMAND_WORDS.noNote;
      break;
    default:
      return { refusal: COMMAND_WORDS.unreadable };
  }
  const op = hubOpOf(raw);
  if (op === null) return { refusal };
  return { name: stem, write: spoolWriteIdOf(stem), op };
}

/** What a `.ans` says: done, refused or not answered. */
export type SpoolOutcome = 'done' | 'refused' | 'unanswered';

/** A `.ans` file's bytes. */
export function spoolAnswerText(outcome: SpoolOutcome, text: string): string {
  return `${outcome}\n${text}\n`;
}

/** The `.ans` for a request the second Mac could not hand to his Mac. */
export function spoolNotAnswered(mac: string): string {
  return spoolAnswerText('unanswered', notAnsweringLine(printable(mac, 'his Mac')));
}

function printable(label: string, fallback: string): string {
  return typeof label === 'string' && visibleTextRefusal(label, { max: 256 }) === null ? label : fallback;
}

/**
 * The `.ans` for the hub's answer to a request. `labelOf` gives this Mac's own
 * label for a member id; a label that is not visible text prints as the id.
 */
export function spoolAnswerOf(request: SpoolRequest, answer: HubAnswer, labelOf: (member: string) => string): string {
  const op = request.op;
  if (answer.outcome === 'done') {
    switch (op.op) {
      case 'take':
        return spoolAnswerText('done', takenLine(op.key));
      case 'stage':
        return spoolAnswerText('done', stageLine(op.key, op.stage));
      case 'free':
        return spoolAnswerText('done', freeLine(op.key));
      case 'note':
        return spoolAnswerText('done', COMMAND_WORDS.noted);
      case 'done':
        return spoolAnswerText('done', COMMAND_WORDS.noteDone);
      case 'setup':
        return spoolAnswerText('done', op.step);
    }
  }
  const keyed = op.op === 'take' || op.op === 'stage' || op.op === 'free' ? op.key : null;
  switch (answer.reason) {
    case 'held':
    case 'notyours': {
      if (keyed !== null && answer.holder !== null && answer.since !== null) {
        return spoolAnswerText('refused', heldLine(keyed, printable(labelOf(answer.holder), answer.holder), answer.since));
      }
      if (op.op === 'done') return spoolAnswerText('refused', COMMAND_WORDS.noteNotYours);
      return spoolAnswerText('refused', keyed === null ? COMMAND_WORDS.couldNot : `refused. ${keyed} is ${COMMAND_WORDS.heldBare}`);
    }
    case 'unknown':
      if (keyed !== null) return spoolAnswerText('refused', `refused. ${freeLine(keyed)}`);
      if (op.op === 'note') return spoolAnswerText('refused', COMMAND_WORDS.noMember);
      return spoolAnswerText('refused', COMMAND_WORDS.noNote);
    case 'limit':
      return spoolAnswerText('refused', COMMAND_WORDS.full);
    default:
      return spoolAnswerText('refused', COMMAND_WORDS.busy);
  }
}

/**
 * `bin/shared`. POSIX sh, driven under `/bin/sh` and `/bin/dash` by its tests.
 * Written as a template literal: every `\\` below is one backslash of the
 * script and every `\${` one `${`.
 */
export const SHARED_COMMAND_TEXT = `#!/bin/sh
# shared: this project's shared folder, kept by Tortie (Phase 379). It reads
# the folder's files and asks Tortie through a request file. It starts no
# version control, makes no network call and holds no key.
here=$(cd "$(dirname "$0")" 2>/dev/null && pwd -P) || exit 2
dir=$(dirname "$here")
spool=$dir/.spool
off='${COMMAND_WORDS.notRunning}'
wait_s=${String(SHARED_COMMAND_WAIT_S)}
case \${TORTIE_SHARED_WAIT:-} in
  [1-9]|1[0-5]) wait_s=$TORTIE_SHARED_WAIT ;;
esac

usage() {
  echo 'usage: shared status | wait [<seconds>] | take <key> [<stage>] | stage <key> <stage> | free <key> | note <to> <text> | done <note>' >&2
  exit 2
}

alive() {
  t=
  [ -f "$dir/.alive" ] || return 1
  IFS= read -r t < "$dir/.alive" || [ -n "$t" ] || return 1
  case $t in ''|0*|*[!0-9]*) return 1 ;; esac
  [ $(( $(date +%s) - t )) -le 15 ]
}

clock() {
  s=$(( $1 / 1000 ))
  printf '%02d:%02dZ' $(( s / 3600 % 24 )) $(( s / 60 % 60 ))
}

label() {
  l=
  if [ -f "$dir/names.json" ]; then
    l=$(sed -n "s/^\\"$1\\":\\"\\(.*\\)\\",\\{0,1\\}\\$/\\1/p" "$dir/names.json" | sed 's/\\\\"/"/g; s/\\\\\\\\/\\\\/g')
  fi
  [ -n "$l" ] || l=$1
  printf '%s' "$l"
}

mine() {
  m=
  if [ -f "$dir/me" ]; then IFS= read -r m < "$dir/me"; fi
  case $m in
    [0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]) printf '%s' "$m" ;;
  esac
}

status() {
  alive || echo 'Tortie is not running on this Mac.'
  me=$(mine)
  n=0
  for f in "$dir"/state/claims/*.json; do
    [ -f "$f" ] || continue
    line=$(sed -n 's/^{"key":"\\([a-z0-9._-]*\\)","member":"\\([0-9a-f]*\\)","since":\\([0-9]*\\),"stage":"\\([a-z0-9-]*\\)"}$/\\1 \\2 \\3 \\4/p' "$f")
    [ -n "$line" ] || continue
    set -- $line
    who=$(label "$2")
    if [ "$2" = "$me" ]; then who=you; fi
    printf '%s %s %s since %s\\n' "$1" "$4" "$who" "$(clock "$3")"
    n=$((n + 1))
  done
  if [ -n "$me" ]; then
    for f in "$dir"/state/notes/"$me"/*.json; do
      [ -f "$f" ] || continue
      from=$(sed -n 's/^{"member":"\\([0-9a-f]*\\)",.*$/\\1/p' "$f")
      [ -n "$from" ] || continue
      printf 'note %s from %s\\n' "$(basename "$f" .json)" "$(label "$from")"
      n=$((n + 1))
    done
  fi
  if [ "$n" -eq 0 ]; then echo 'nothing held'; fi
  exit 0
}

waitfor() {
  case $1 in
    [0-9]|[0-9][0-9]|[0-9][0-9][0-9]|[0-9][0-9][0-9][0-9]) ;;
    *) usage ;;
  esac
  secs=$1
  if [ "$secs" -gt 3600 ]; then secs=3600; fi
  first=$(cd "$dir/state" 2>/dev/null && pwd -P)
  i=0
  while [ "$i" -lt "$secs" ]; do
    sleep 1
    now=$(cd "$dir/state" 2>/dev/null && pwd -P)
    if [ "$now" != "$first" ]; then echo 'changed'; exit 0; fi
    i=$((i + 1))
  done
  echo 'no change'
  exit 2
}

answer() {
  o=
  IFS= read -r o < "$1"
  sed '1d' "$1"
  rm -f "$1"
  case $o in
    'done') exit 0 ;;
    'refused') exit 1 ;;
  esac
  exit 2
}

ask() {
  alive || { printf '%s\\n' "$off"; exit 2; }
  if [ ! -d "$spool" ] || [ -h "$spool" ]; then printf '%s\\n' "$off"; exit 2; fi
  hex=$(od -An -N4 -tx1 /dev/urandom 2>/dev/null | tr -d ' \\n')
  case $hex in
    [0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]) ;;
    *) hex=$(printf '%08x' "$$") ;;
  esac
  tmp=$spool/.$$-$hex.tmp
  if [ $# -ge 3 ]; then
    ( set -C; printf '%s\\n%s\\n%s' "$1" "$2" "$3" > "$tmp" ) || { printf '%s\\n' "$off"; exit 2; }
  else
    ( set -C; printf '%s\\n%s' "$1" "$2" > "$tmp" ) || { printf '%s\\n' "$off"; exit 2; }
  fi
  ms=$(stat -f %Fm "$tmp" 2>/dev/null)
  case $ms in
    [1-9]*.*) s=\${ms%%.*}; f=\${ms#*.}000; f=\${f%"\${f#???}"}; ms=$s$f ;;
    *) ms= ;;
  esac
  case $ms in ''|*[!0-9]*) ms=$(date +%s)000 ;; esac
  stem=$ms-$$-$hex
  req=$spool/$stem.req
  ans=$spool/$stem.ans
  mv "$tmp" "$req" || { rm -f "$tmp"; printf '%s\\n' "$off"; exit 2; }
  i=0
  while [ "$i" -lt $((wait_s * 5)) ]; do
    if [ -f "$ans" ]; then answer "$ans"; fi
    sleep 0.2
    i=$((i + 1))
  done
  if mv "$req" "$spool/$stem.gone" 2>/dev/null; then printf '%s\\n' "$off"; exit 2; fi
  i=0
  while [ "$i" -lt $((wait_s * 5)) ]; do
    if [ -f "$ans" ]; then answer "$ans"; fi
    sleep 0.2
    i=$((i + 1))
  done
  printf '%s\\n' "$off"
  exit 2
}

case \${1:-} in
  status) [ $# -eq 1 ] || usage; status ;;
  wait) [ $# -le 2 ] || usage; waitfor "\${2:-60}" ;;
  take) if [ $# -eq 2 ]; then ask take "$2"; fi; if [ $# -eq 3 ]; then ask take "$2" "$3"; fi; usage ;;
  stage) [ $# -eq 3 ] || usage; ask stage "$2" "$3" ;;
  free) [ $# -eq 2 ] || usage; ask free "$2" ;;
  note) [ $# -eq 3 ] || usage; ask note "$2" "$3" ;;
  'done') [ $# -eq 2 ] || usage; ask 'done' "$2" ;;
  *) usage ;;
esac
`;
