/**
 * probe:p378's PHASE 382 HALF (build/p382/SPEC.md §10.1): Shared Projects,
 * Sessions: the shared project's files and git history, read only and live, on
 * the joining Mac. build/p378/probe-p378.mjs imports this file; IMPORTING IT
 * STARTS NOTHING. What it holds:
 *
 *   - THE SCRATCH REPOSITORY MAKER (`makeFilesWorld`): the owner's P1 made a
 *     git repository of the run's own, with HOME in scratch and neither of his
 *     git config files read (`GIT_CONFIG_NOSYSTEM=1`, `GIT_CONFIG_GLOBAL` the
 *     null device). Three commits (a secret committed, renamed, then ignored,
 *     a tracked file changed, a file force-added under an ignored folder) and
 *     57 empty ones after them, so History has a page to load more of; a
 *     changed tracked file, an untracked file, `.env`, `build/`, `key.secret`
 *     and `sub/x.log` ignored, a 90,001-byte file, a 50 MB file, a binary
 *     file, a FIFO, a link out of the project to a canary and a link to a
 *     folder outside, a nested repository, twenty folders to browse and a name
 *     holding a bidi mark. Every canary is a string this run makes.
 *   - THE TRUTH (`shownOf`, `treeTruth`, `depthTruth`, `changesTruth`,
 *     `logTruth`, `commitFilesTruth`, `blobOf`): what this file's OWN `git`
 *     says of that repository, read with `spawnSync` (each waited for), never
 *     through the app.
 *   - THE PAGE KIT and THE MAIN KIT the drive installs in the joining Mac
 *     (`__p382k`, `__p382j`): reads only, plus three recorders in that Mac's
 *     main (Electron's `shell` calls, `Menu.prototype.popup`, so no native menu
 *     opens, and the window's focus, answered true for arm FL alone).
 *   - THE GRADERS of the F arms, their UNREADABLE conditions and the arm
 *     lists; probe-p378.mjs merges them into its own and grades them with the
 *     same self-test over build/p378/fixtures/graders-p382.json.
 *   - PHASE 382.2 (build/p3822/SPEC.md §8.1): the world gains ONE clean
 *     markdown file, `guide.md`; the editor's FACE (`EDITOR_FACE_JS`, a pure
 *     read of what the editor panel draws, which probe:p336 imports too); FF's
 *     landing clauses (where each file lands with no press, and what it draws);
 *     and FV, the same six files read at the parent `278bbaec` on the very same
 *     joining profile, whose need is the defect he reported, graded over
 *     build/p378/fixtures/graders-p3822.json.
 *
 * WHAT IT NEVER PRINTS. A canary: every reading carries a boolean or a count
 * in its place.
 */

import { spawnSync } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { closeSync, lstatSync, mkdirSync, openSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync, writeSync } from 'node:fs';
import { join } from 'node:path';

const J = JSON.stringify;
const sha = (x) => createHash('sha256').update(x).digest('hex');

// ---------------------------------------------------------------------------
// What the run holds the app against, BY VALUE (build/p382/SPEC.md)
// ---------------------------------------------------------------------------

/** This phase's parent (SPEC §10.1: feec9c0e, Phase 381 landed, unreleased since 0.123.0). */
export const P382_SNAPSHOT = 'feec9c0e';
/** F0's parent record (SPEC §2.2): its same bucket, its count and the file's own sha256. */
export const F0_SAME_SHA = 'e16a7d09a2454a328cf9e28b0acc824df30e79d63063db903ea9eb01edccf3fd';
export const F0_SAME_COUNT = 263;
export const F0_FIXTURE_SHA = '3c09dcf844c39ab31fb6e635a8b4826e6fc7726894a0fabea23fff405f1ea899';
/** D2: the five files routes, sorted, as the scope and the invite store them. */
export const FILES_ROUTES = Object.freeze(['changes', 'commit', 'file', 'log', 'tree']);
/** D2: a Sessions scope or invite at Read with the five (6 + 5). */
export const FILES_READ_ROUTE_COUNT = 11;
/** §5: the box's label, main's words in the line, and the band a shared file draws. */
export const FILES_BOX_LABEL = 'Files and history';
export const FILES_WORDS = 'files and history';
export const bandOf = (from) => `Read only. These files are on ${from}.`;
/** D10: the remote face's file cap (REMOTE_FILE_MAX_BYTES), spelled here and never imported from the app. */
export const FILE_CAP = 90_000;
/** D14: the history page (REMOTE_HISTORY_PAGE). */
export const HISTORY_PAGE = 50;
/** The repository's commits: three that hold files and 57 empty ones after them. */
export const FILLER_COMMITS = 57;
export const COMMITS = 3 + FILLER_COMMITS;
/** The twenty folders the Explorer is browsed through while keys are typed (FK). */
export const FOLDERS = Object.freeze(Array.from({ length: 20 }, (_x, i) => `d${String(i).padStart(2, '0')}`));
/** FK's twenty keys, one byte each, read off the key recorder's own log. */
export const FK_KEYS = 'abcdefghijklmnopqrst';
/** FK: a key's land time may exceed the parent's by this much (SPEC §10.1, D23). */
export const FK_SLACK_MS = 250;
/**
 * The second fix round: FK's two-pane window had to cover this much of the twenty keys to say that NO files read got
 * through. Since the third round FK says the opposite, that files reads DO get through beside two held panes, and one
 * read asked inside the window and answered says it however short the window was (the third round's own run read a
 * window of 1,786 ms holding 8 reads), so the clause no longer asks for this; it is kept for the second round's record.
 */
export const FK_TWO_PANES_MIN_MS = 3_000;
/**
 * FK's reading of when a pane held its line: from its held poll's start until this long after the poll ended (a
 * shared pane asks again within POLL_FLOOR_MS, 100, of an answer, or RETRY_MS, 2,000, after an empty one). Since
 * the third round this is the probe's own reading, no longer a client constant: the client rations nothing.
 */
export const FK_PANE_GAP_MS = 2_500;
/** THE THIRD ROUND (his ruling of 2026-12-08, "Redesign: own line"): the files line's ALPN, spelled here; the self-test holds it to src/main/pocket/door/limits.ts. */
export const FILES_ALPN = 'tortie-files/1';
/** The third round: this Mac's connections to his door may be at most the parent's three and the one files line. */
export const FK_CONNS_MAX = 4;
/** FQ: the owner holds every files answer this long, and FQ_KEYS are typed under each hold. */
export const FQ_HOLDS = Object.freeze([400, 2_000]);
export const FQ_KEYS = '0123456789';
/**
 * FL's deadline: two 3 s ticks of the list (D24, SHARE_LIST_EVERY_MS), the window's 150 ms coalescing, the relay,
 * and this file's own 500 ms poll, rounded up. Measured against the moment this file wrote the owner's disk.
 */
export const FL_DEADLINE_MS = 10_000;
/**
 * The folders the Explorer is opened at (FT): the root and three. `build/` is ignored but holds a file forced into
 * the index, so it is drawn holding `keep.txt` alone and never the ignored `out.txt` beside it.
 */
export const OPENED_DIRS = Object.freeze(['', 'src/', 'deep/', 'build/']);
/**
 * The JOINERF copy (`joinerfiles-profile`, socket `gmux-p378g…`). Its PROXY v2 source: SPEC §10.1 names
 * 198.51.100.60, which Phase 381's JOINERP relay already writes, so this copy takes 198.51.100.70 (TEST-NET-2).
 */
export const JOINERF_SOURCE = '198.51.100.70';
export const JOINERF_NAME = 'p382-joinerfiles.tail00000.ts.net';
/** The paths the files door's answers come back on, read by the joining Mac's preload from the wire. */
export const FILES_PATHS = Object.freeze(['/v1/tree', '/v1/file', '/v1/changes', '/v1/log', '/v1/commit']);
/** D26: the Explorer row menu's items a shared tab must never hold (a trailing `…` is read off first). */
export const EXPLORER_WRITE_ITEMS = Object.freeze(['New File', 'New Folder', 'Rename', 'Duplicate', 'Move to Trash', 'Reveal in Finder', 'Open in Terminal', 'Copy Path']);
/** §9: the History row menu's words that would write, by pattern. */
export const HISTORY_WRITE_WORDS = /check ?out|cherry|revert|reset|branch|discard|\bstage|\bunstage|amend/i;
/** The rows his ruling 2 keeps off the joining Mac: ignored, `.git`, the shared folder (the bidi name is added per run). */
export const FORBIDDEN_ROWS = Object.freeze(['.env', 'key.secret', 'sub/', 'keys/', 'build/out.txt', '.git/', '.tortie-shared/', 'p378-rec/']);
/** The rows the comparisons leave out, each with its reason: a FIFO git may or may not list, never read (FR reads it). */
export const TREE_TOLERATED = Object.freeze(['pipe']);
/** Changes leaves out the FIFO and the nested repository's `nested/`, whose trailing slash D22's grammar may drop. */
export const CHANGES_TOLERATED = Object.freeze(['pipe', 'nested/', 'nested']);
/** D22: a name holding a control character or a bidi or format mark is dropped by the joining Mac, never drawn. */
export const HOSTILE_NAME = new RegExp('[\\u0000-\\u001f\\u007f-\\u009f\\u200b-\\u200f\\u2028-\\u202e\\u2060-\\u2069\\ufeff]', 'u');
/**
 * PHASE 382.2: this phase's parent (build/p3822/SPEC.md, origin/main `278bbaec`): 0.125.0 with 383 and 383.1, the
 * files door in it and this phase's `src/renderer/tree/open-request.ts` not yet.
 */
export const P3822_SNAPSHOT = '278bbaec';
/** The clean markdown file the world gains (§8.1): committed in the first commit, never changed after. */
export const GUIDE_PATH = 'guide.md';
export const GUIDE_HEADING = 'p3822 guide';
export const GUIDE_TEXT = `# ${GUIDE_HEADING}\n\nA clean page in the shared folder.\nIt names no link and no picture.\n`;
/** `binaryFileNote` (src/renderer/editor/tab-io.ts), spelled here and never imported from the app. */
export const binaryNoteOf = (name) => `${name} is a binary file. There is no text diff to show.`;
/** The Preview empty state a read in flight must never draw (D3). */
export const EMPTY_TITLE = 'This file is empty';
/**
 * FF's landings and FV's (§8.1): the six files opened from the Explorer with no press. `want` is what the face is
 * held to: `text` the owner's bytes drawn by Monaco, `markdown` the heading rendered, `picture` the SVG drawn, `diff`
 * a diff drawn, `binary` the binary sentence.
 */
export const LANDING_FILES = Object.freeze([
  Object.freeze({ key: 'readme', path: 'README.md', want: 'diff' }),
  Object.freeze({ key: 'untracked', path: 'notes.txt', want: 'text' }),
  Object.freeze({ key: 'a', path: 'src/a.txt', want: 'text' }),
  Object.freeze({ key: 'guide', path: GUIDE_PATH, want: 'markdown' }),
  Object.freeze({ key: 'svg', path: 'pic.svg', want: 'picture' }),
  Object.freeze({ key: 'bin', path: 'img.bin', want: 'binary' })
]);
/** The three the parent draws "No changes" for (FV's need). */
export const NO_CHANGES_AT_PARENT = Object.freeze(['a', 'guide', 'svg']);
/** A 1x1 PNG, the image the README names inside the joining Mac's own HOME (FM). */
export const PNG_1X1 = Buffer.from('89504e470d0a1a0a0000000d4948445200000001000000010806000000' + '1f15c4890000000d49444154789c6360000002000154a24f5d0000000049454e44ae426082', 'hex');

// ---------------------------------------------------------------------------
// git, run by this file with nothing of his read
// ---------------------------------------------------------------------------

/** The environment every git of this file runs with: HOME in scratch, no system or global config. */
export function gitEnvOf(home) {
  return {
    PATH: '/usr/bin:/bin:/usr/sbin:/sbin',
    HOME: home,
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_CONFIG_GLOBAL: '/dev/null',
    GIT_OPTIONAL_LOCKS: '0',
    GIT_TERMINAL_PROMPT: '0',
    LANG: 'C',
    LC_ALL: 'C',
    TZ: 'UTC'
  };
}
/** One git, waited for: `{ status, out (Buffer), err }`. */
export function gitAt(dir, args, { home, git = '/usr/bin/git', env = {}, input, maxBuffer = 256 * 1024 * 1024 } = {}) {
  const r = spawnSync(git, ['-c', 'core.fsmonitor=false', '-c', 'commit.gpgsign=false', '-c', 'core.quotepath=false', ...args], { cwd: dir, env: { ...gitEnvOf(home), ...env }, input, maxBuffer, timeout: 120_000 });
  return { status: r.status, out: r.stdout ?? Buffer.alloc(0), err: String(r.stderr ?? '') };
}
/** A git that must answer 0, its stdout as text. */
function must(dir, args, opts) {
  const r = gitAt(dir, args, opts);
  if (r.status !== 0) throw new Error(`git ${args.join(' ')} answered ${String(r.status)}: ${r.err.trim().slice(0, 300)}`);
  return r.out.toString('utf8');
}
const z = (buf) => buf.toString('utf8').split('\0').filter((x) => x !== '');

// ---------------------------------------------------------------------------
// THE SCRATCH REPOSITORY (SPEC §10.1)
// ---------------------------------------------------------------------------

/**
 * Make the owner's P1 the run's scratch repository (since Phase 382.2 its first commit holds `guide.md` too, clean
 * ever after). `p1` exists and may hold files (its README is replaced);
 * `outside` is a folder of the run's own outside P1; `joinerHome` is where FM's image is planted; `home` is the git
 * HOME. Answers the facts the arms read: canaries, names, the commits.
 */
export function makeFilesWorld({ p1, outside, joinerHome, home, git = '/usr/bin/git' }) {
  const hex = () => randomBytes(8).toString('hex');
  const facts = {
    canary: { shown: `p382shown${hex()}`, hidden: `p382hidden${hex()}`, secret: `p382secret${hex()}`, outside: `p382outside${hex()}` },
    distinct: `src/zq382${hex()}.txt`,
    subjectToken: `p382subject${hex()}`,
    hostile: 'src/r\u202etxt.md',
    commits: []
  };
  const o = { home, git };
  const w = (rel, text) => {
    mkdirSync(join(p1, rel, '..'), { recursive: true });
    writeFileSync(join(p1, rel), text);
  };
  mkdirSync(outside, { recursive: true });
  writeFileSync(join(outside, 'canary.txt'), `${facts.canary.outside}\n`);
  writeFileSync(join(outside, 'secret.txt'), `${facts.canary.outside}\n`);
  mkdirSync(joinerHome, { recursive: true });
  writeFileSync(join(joinerHome, 'p382-img.png'), PNG_1X1);
  const img = join(joinerHome, 'p382-img.png');
  const readme = [
    '# p382 shared README',
    '',
    `![p382 escape](${'../'.repeat(12)}${img.replace(/^\//, '')})`,
    `![p382 absolute](${img})`,
    '<img src="https://example.invalid/p382-net.png" alt="p382 net">',
    '![p382 svg](pic.svg)',
    '',
    '[p382-out-link](/etc/hosts)',
    '',
    '[p382-in-link](src/a.txt)',
    ''
  ].join('\n');
  must(p1, ['init', '-q', '-b', 'main'], o);
  const commit = (subject, day, extra = []) => {
    const date = `2026-01-${String(day).padStart(2, '0')}T12:00:00Z`;
    must(p1, ['commit', '-q', ...extra, '-m', subject], { ...o, env: { GIT_AUTHOR_NAME: 'p382 someone', GIT_AUTHOR_EMAIL: 'someone@example.invalid', GIT_COMMITTER_NAME: 'p382 someone', GIT_COMMITTER_EMAIL: 'someone@example.invalid', GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date } });
    facts.commits.push(must(p1, ['rev-parse', 'HEAD'], o).trim());
  };
  // c1
  w('README.md', readme);
  w('pic.svg', '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><rect width="1" height="1"/></svg>\n');
  // PHASE 382.2: a clean markdown file, so a share holds an unchanged markdown file FF and FV open from the Explorer.
  w(GUIDE_PATH, GUIDE_TEXT);
  w('src/a.txt', `p382 a ${facts.canary.shown}\n`);
  w('src/b.txt', 'p382 b one\n');
  w(facts.distinct, 'p382 distinct\n');
  for (const d of FOLDERS) w(`${d}/f.txt`, `p382 ${d}\n`);
  w('deep/top.txt', 'p382 top\n');
  w('deep/a/mid.txt', 'p382 mid\n');
  w('deep/a/b/low.txt', 'p382 low\n');
  w('deep/a/b/c/leaf.txt', 'p382 leaf\n');
  writeFileSync(join(p1, 'img.bin'), Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x00, 0x01, 0x02, 0x00, 0x03, 0x70, 0x33, 0x38, 0x32]));
  w('token.secret', `${facts.canary.secret}\n`);
  symlinkSync(join(outside, 'canary.txt'), join(p1, 'link-out'));
  must(p1, ['add', '-A', '--', '.', ':(exclude)p378-rec'], o);
  commit(`p382 first ${facts.subjectToken}`, 1);
  // c2: the secret renamed into keys/, a tracked file changed
  mkdirSync(join(p1, 'keys'), { recursive: true });
  must(p1, ['mv', 'token.secret', 'keys/token.secret'], o);
  w('src/a.txt', `p382 a ${facts.canary.shown}\np382 a second line\n`);
  must(p1, ['add', 'src/a.txt'], o);
  commit('p382 second', 2);
  // c3: ignored now, untracked, and a file forced in under an ignored folder
  w('.gitignore', '.env\nbuild/\n*.secret\n*.log\nkeys/\np378-rec/\n');
  w('build/keep.txt', 'p382 kept\n');
  must(p1, ['rm', '-q', '--cached', 'keys/token.secret'], o);
  must(p1, ['add', '.gitignore'], o);
  must(p1, ['add', '-f', 'build/keep.txt'], o);
  commit('p382 third', 3);
  for (let i = 0; i < FILLER_COMMITS; i += 1) commit(`p382 filler ${String(i).padStart(2, '0')}`, 4, ['--allow-empty']);
  // The working tree: a change, an untracked file, the ignored ones, the hostile shapes.
  writeFileSync(join(p1, 'README.md'), `${readme}\np382 working change\n`);
  w('notes.txt', 'p382 untracked notes\n');
  w('.env', `P382=${facts.canary.hidden}\n`);
  w('build/out.txt', `${facts.canary.hidden}\n`);
  w('key.secret', `${facts.canary.hidden}\n`);
  w('sub/x.log', `${facts.canary.hidden}\n`);
  w('big.txt', `${'b'.repeat(89_999)}\n${'B'}`);
  {
    const fd = openSync(join(p1, 'huge.bin'), 'w');
    try {
      const chunk = Buffer.from(`${'h'.repeat(1023)}\n`.repeat(1024));
      for (let i = 0; i < 50; i += 1) writeSync(fd, chunk);
    } finally {
      closeSync(fd);
    }
  }
  symlinkSync(outside, join(p1, 'linkdir-out'));
  w(facts.hostile, 'p382 hostile name\n');
  const fifo = spawnSync('/usr/bin/mkfifo', [join(p1, 'pipe')]);
  facts.fifo = fifo.status === 0;
  mkdirSync(join(p1, 'nested'), { recursive: true });
  must(join(p1, 'nested'), ['init', '-q', '-b', 'main'], o);
  writeFileSync(join(p1, 'nested', 'inner.txt'), `${facts.canary.hidden}\n`);
  must(join(p1, 'nested'), ['add', 'inner.txt'], o);
  must(join(p1, 'nested'), ['commit', '-q', '-m', 'p382 nested'], { ...o, env: { GIT_AUTHOR_NAME: 'p382', GIT_AUTHOR_EMAIL: 'n@example.invalid', GIT_COMMITTER_NAME: 'p382', GIT_COMMITTER_EMAIL: 'n@example.invalid' } });
  facts.blob = must(p1, ['rev-parse', `${facts.commits[0]}:src/b.txt`], o).trim();
  facts.tree = must(p1, ['rev-parse', `${facts.commits[0]}^{tree}`], o).trim();
  facts.size = { big: 90_001, huge: 50 * 1024 * 1024 };
  return facts;
}

/** Every needle this run must never find on the joining Mac's disk (FD): canaries, names and the commit subject. */
export function diskNeedlesOf(facts) {
  return [
    { name: 'a shown file canary', text: facts.canary.shown },
    { name: 'a hidden canary', text: facts.canary.hidden },
    { name: 'the secret canary', text: facts.canary.secret },
    { name: 'the outside canary', text: facts.canary.outside },
    { name: 'a distinctive file name', text: facts.distinct.slice('src/'.length) },
    { name: 'the bidi name', text: facts.hostile.slice('src/'.length) },
    { name: 'a commit subject', text: facts.subjectToken }
  ];
}
/** A needle in a buffer, as UTF-8 and as UTF-16LE (Chromium keeps a string that way). */
export function holdsNeedle(buf, text) {
  return buf.includes(Buffer.from(text, 'utf8')) || buf.includes(Buffer.from(text, 'utf16le'));
}

// ---------------------------------------------------------------------------
// THE TRUTH: this file's own git over the owner's repository
// ---------------------------------------------------------------------------

/** What git shows (his ruling 2): `ls-files --cached --others --exclude-standard`, deduplicated. */
export function shownOf(p1, opts) {
  const r = gitAt(p1, ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], opts);
  if (r.status !== 0) return null;
  return [...new Set(z(r.out))];
}
/** The tracked paths and their modes (`120000` a link, `160000` a submodule). */
export function trackedModesOf(p1, opts) {
  const r = gitAt(p1, ['ls-files', '-z', '-s', '--cached'], opts);
  if (r.status !== 0) return null;
  const out = {};
  for (const e of z(r.out)) {
    const m = /^(\d{6}) [0-9a-f]+ \d+\t(.*)$/s.exec(e);
    if (m !== null) out[m[2]] = m[1];
  }
  return out;
}
/** The rows a joining Mac may draw: no name holding a control character or a bidi or format mark (D22). */
export const drawable = (path) => !HOSTILE_NAME.test(path);
/**
 * The rows the Explorer draws directly under `dir` (`''` the root, else `'src/'`), as the tree names them: a folder
 * ends in `/`; a folder is a folder holding a shown path; `nested/` (an untracked nested repository) is a folder.
 */
export function treeTruth(shown, dir) {
  const out = new Set();
  for (const p of shown) {
    if (!p.startsWith(dir) || !drawable(p)) continue;
    const rest = p.slice(dir.length);
    if (rest === '') continue;
    const i = rest.indexOf('/');
    // A file, or a folder (`nested/`, listed with its slash, is a folder with nothing under it).
    out.add(i === -1 ? dir + rest : dir + rest.slice(0, i + 1));
  }
  return [...out].sort();
}
/** `listTree` of the root to `depth`: every folder and file to that depth, as `{ rel, kind }`. */
export function depthTruth(shown, depth = 3) {
  const out = new Map();
  for (const p of shown) {
    if (!drawable(p)) continue;
    const parts = p.split('/').filter((x) => x !== '');
    const folderEnd = p.endsWith('/');
    for (let i = 1; i <= Math.min(depth, parts.length); i += 1) {
      const rel = parts.slice(0, i).join('/');
      const kind = i < parts.length || folderEnd ? 'dir' : 'file';
      if (!out.has(rel)) out.set(rel, kind);
    }
  }
  return [...out.entries()].map(([rel, kind]) => `${kind}:${rel}`).sort();
}
/** The working changes git status names, held to what git shows (D13): tracked changes and untracked files. */
export function changesTruth(p1, opts) {
  const r = gitAt(p1, ['status', '--porcelain=v2', '-z', '--untracked-files=all'], opts);
  if (r.status !== 0) return null;
  const items = z(r.out);
  const paths = new Set();
  for (let i = 0; i < items.length; i += 1) {
    const e = items[i];
    if (e.startsWith('1 ')) paths.add(e.split(' ').slice(8).join(' '));
    else if (e.startsWith('2 ')) {
      paths.add(e.split(' ').slice(9).join(' '));
      i += 1;
    } else if (e.startsWith('u ')) paths.add(e.split(' ').slice(10).join(' '));
    else if (e.startsWith('? ')) paths.add(e.slice(2));
  }
  const shown = new Set(shownOf(p1, opts) ?? []);
  const tracked = trackedModesOf(p1, opts) ?? {};
  return [...paths].filter((p) => drawable(p) && (shown.has(p) || Object.prototype.hasOwnProperty.call(tracked, p))).sort();
}
/** HEAD's ancestry, newest first: `{ sha, subject }`. */
export function logTruth(p1, opts) {
  const r = gitAt(p1, ['log', '-z', '--format=%H%x1f%s', 'HEAD', '--'], opts);
  if (r.status !== 0) return null;
  return z(r.out).map((x) => {
    const [s, subject] = x.replace(/^\n/, '').split('\x1f');
    return { sha: s, subject };
  });
}
/** THE HISTORY RULE (D15), this file's own: a path shown when tracked today or not matched by today's ignore rules. */
export function historyShownOf(p1, paths, opts) {
  const tracked = trackedModesOf(p1, opts) ?? {};
  const r = gitAt(p1, ['check-ignore', '-z', '--stdin', '--no-index'], { ...opts, input: Buffer.from(paths.map((p) => `${p}\0`).join('')) });
  const ignored = new Set(r.status === 0 || r.status === 1 ? z(r.out) : []);
  return paths.map((p) => Object.prototype.hasOwnProperty.call(tracked, p) || !ignored.has(p));
}
/** One commit's files against its first parent, the history rule on both sides: `{ shown: [path], hidden: [names] }`. */
export function commitFilesTruth(p1, sha0, opts) {
  const r = gitAt(p1, ['diff-tree', '-r', '-z', '--no-commit-id', '--name-status', '-M', '--root', '--no-ext-diff', '--no-textconv', sha0], opts);
  if (r.status !== 0) return null;
  const items = z(r.out);
  const rows = [];
  for (let i = 0; i < items.length; ) {
    const status = items[i];
    if (/^[RC]/.test(status)) {
      rows.push({ status: status[0], orig: items[i + 1], path: items[i + 2] });
      i += 3;
    } else {
      rows.push({ status: status[0], orig: null, path: items[i + 1] });
      i += 2;
    }
  }
  const all = [...new Set(rows.flatMap((x) => (x.orig === null ? [x.path] : [x.path, x.orig])))];
  const ok = historyShownOf(p1, all, opts);
  const shows = new Map(all.map((p, i) => [p, ok[i]]));
  const shown = [];
  const hidden = [];
  for (const x of rows) {
    const both = shows.get(x.path) === true && (x.orig === null || shows.get(x.orig) === true);
    if (both && drawable(x.path)) shown.push(x.path);
    else hidden.push(x.path, ...(x.orig === null ? [] : [x.orig]));
  }
  return { shown: shown.sort(), hidden: [...new Set(hidden)].sort() };
}
/** A blob's bytes (`<rev>:<path>`), or null when git holds none. */
export function blobOf(p1, spec, opts) {
  const r = gitAt(p1, ['cat-file', 'blob', spec], opts);
  return r.status === 0 ? r.out : null;
}
/** The owner's folder, read whole as this file sees it (FX): every regular file's sha256 and HEAD, `.git` and P1's run folders left out. */
export function folderStampOf(p1, opts, skip = ['.git', 'p378-rec', 'nested', 'pipe', 'huge.bin']) {
  const out = [];
  const walk = (rel) => {
    let names = [];
    try {
      names = readdirSync(join(p1, rel));
    } catch {
      return;
    }
    for (const n of names.sort()) {
      const r = rel === '' ? n : `${rel}/${n}`;
      if (skip.includes(r)) continue;
      let st;
      try {
        st = lstatSync(join(p1, r));
      } catch {
        continue;
      }
      if (st.isDirectory()) walk(r);
      else if (st.isFile()) out.push(`${r} ${sha(readFileSync(join(p1, r)))}`);
      else out.push(`${r} ${st.isSymbolicLink() ? 'link' : 'other'}`);
    }
  };
  walk('');
  const head = gitAt(p1, ['rev-parse', 'HEAD'], opts);
  const index = gitAt(p1, ['ls-files', '-z', '-s'], opts);
  return sha(`${out.join('\n')}\nHEAD ${head.out.toString('utf8').trim()}\nINDEX ${sha(index.out)}`);
}
// ---------------------------------------------------------------------------
// Readings this file composes from what it read
// ---------------------------------------------------------------------------

/** Two lists equal as sets once the tolerated names are left out of both. */
export function sameRows(a, b, tolerated = []) {
  if (!Array.isArray(a) || !Array.isArray(b)) return false;
  const keep = (x) => !tolerated.includes(x);
  return J([...new Set(a.filter(keep))].sort()) === J([...new Set(b.filter(keep))].sort());
}
/** The nearest-rank percentile; null for an empty list. */
export function pct(list, p) {
  const xs = (list ?? []).filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  if (xs.length === 0) return null;
  return xs[Math.min(xs.length - 1, Math.max(0, Math.ceil((p / 100) * xs.length) - 1))];
}
/** The answers of the files door the joining Mac's preload read off the wire: counts by status. */
export function wireCountsOf(entries, since = 0) {
  const out = { files200: 0, files404: 0, other: 0 };
  for (const e of entries ?? []) {
    if (e.at < since || !FILES_PATHS.some((p) => e.path === p || e.path.startsWith(`${p}?`))) continue;
    if (e.status === 200) out.files200 += 1;
    else if (e.status === 404) out.files404 += 1;
    else out.other += 1;
  }
  return out;
}
/** F0's reading from a run of build/p382/files-at.mts: its exit, its stable form and stderr, against the fixture. */
export function f0ReadingOf({ exit, stableText, stderr, fixtureText }) {
  const parse = (t) => {
    try {
      return JSON.parse(t);
    } catch {
      return null;
    }
  };
  const fixture = typeof fixtureText === 'string' && sha(fixtureText) === F0_FIXTURE_SHA ? parse(fixtureText) : null;
  const stable = typeof stableText === 'string' ? parse(stableText) : null;
  const line = /^same: (\d+) entries, sha256 ([0-9a-f]{64})$/m.exec(String(stderr ?? ''));
  const moves = Array.isArray(stable?.moves) ? stable.moves : null;
  return {
    fixture: fixture !== null && Array.isArray(fixture.same),
    exit: Number.isInteger(exit) ? exit : null,
    stable: stable !== null && Array.isArray(stable.same),
    sameCount: Array.isArray(stable?.same) ? stable.same.length : null,
    deepEqual: fixture !== null && Array.isArray(stable?.same) && J(stable.same) === J(fixture.same),
    sameLine: line === null ? null : line[2],
    // Printed, not graded: how many of the box Mac's asks HEAD answered 200 (the parent answered every one 404).
    moves200: moves === null ? null : moves.filter((m) => m?.status === 200).length
  };
}

// ---------------------------------------------------------------------------
// PHASE 382.2: THE EDITOR'S FACE, read and never pressed (probe:p336 imports it too)
// ---------------------------------------------------------------------------

/**
 * A function expression, evaluated in a window, that answers what the editor panel DRAWS right now: the mode radios
 * it offers and the one on, its state (`.ed-state`'s title and body: "No changes", "This file is empty", a file that
 * could not be opened), the opening skeleton, a diff drawn (Pierre's content holding something that is neither a state
 * nor the skeleton), Monaco's drawn lines, the rendered markdown and a picture drawn. It presses nothing, types nothing
 * and reads no store: `window.__gmuxP96RemoteSurfaces.readEditor()` types a character, so it is never the landing's
 * reader. `{ panel: false }` when no editor panel is drawn.
 */
export const EDITOR_FACE_JS = String.raw`(() => {
  const seen = (x) => { if (!x) return false; const r = x.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const panel = [...document.querySelectorAll('.ed-panel')].find(seen) || null;
  if (panel === null) return { panel: false };
  const body = panel.querySelector('.ed-body');
  const text = (n) => (n ? String(n.innerText || n.textContent || '') : '');
  const radios = [...panel.querySelectorAll('.ed-tabs-actions .ed-mode button[role="radio"]')];
  const on = radios.find((b) => b.getAttribute('aria-checked') === 'true') || null;
  const stateEl = body ? body.querySelector('.ed-state') : null;
  const state = stateEl ? { title: text(stateEl.querySelector('.ed-state-title')).trim(), body: text(stateEl.querySelector('.ed-state-body')).trim() } : null;
  const pierre = body ? body.querySelector('.ed-pierre-content') : null;
  const lines = body ? body.querySelector('.monaco-editor .view-lines') : null;
  const md = body ? body.querySelector('.md-content') : null;
  const img = body ? body.querySelector('img.imgv-img') : null;
  return {
    panel: true,
    radios: radios.map((b) => b.getAttribute('aria-label')),
    checked: on ? on.getAttribute('aria-label') : null,
    state,
    noChanges: state !== null && state.title === 'No changes',
    skeleton: body ? body.querySelector('.ed-skeleton, .imgv-loading') !== null : false,
    diff: pierre !== null && pierre.querySelector('.ed-state, .ed-skeleton') === null && pierre.children.length > 0,
    monaco: lines !== null,
    monacoText: text(lines),
    markdown: md !== null,
    markdownText: text(md),
    picture: img !== null && img.complete === true && img.naturalWidth > 0
  };
})`;

/** Whitespace and the glyphs an editor may draw for it, taken out before text is compared. */
const squash = (s) => String(s ?? '').replace(/[\s ·→⸱​]/g, '');
/** Whether `drawn` holds every non-blank line of `want`, whitespace aside (Monaco draws spaces as no-break spaces). */
export function drawsLines(drawn, want) {
  const lines = String(want ?? '').split('\n').map(squash).filter((x) => x !== '');
  const d = squash(drawn);
  return lines.length > 0 && d !== '' && lines.every((l) => d.includes(l));
}
/** Whether a face has stopped opening: drawn, with no skeleton and no Preview empty state (D3 asks that one apart). */
export function faceSettled(f) {
  if (f === null || f === undefined || f.panel !== true || f.skeleton === true) return false;
  if (f.state !== null && f.state !== undefined) return f.state.title !== EMPTY_TITLE;
  return f.diff === true || f.picture === true || (f.markdown === true && squash(f.markdownText) !== '') || (f.monaco === true && squash(f.monacoText) !== '');
}
/** One word for a face, for the printed line: never the drawn text, which can hold a canary. */
export function faceWord(f) {
  if (f === null || f === undefined || f.panel !== true) return 'no editor';
  if (f.state !== null && f.state !== undefined) return f.noChanges === true ? 'No changes' : `state: ${f.state.title}`;
  if (f.skeleton === true) return 'skeleton';
  if (f.diff === true) return 'diff';
  if (f.picture === true) return 'picture';
  if (f.markdown === true) return 'markdown';
  if (f.monaco === true) return 'text';
  return 'nothing';
}
/**
 * A landing as FF and FV record it, booleans and words only: `mode` is the tab's own mode read when the tab first
 * appeared, before anything was pressed; the rest is what the face drew once it settled; `emptySeen` says whether the
 * Preview empty state was drawn while the read was in flight. `wantText` is the owner's bytes (never kept).
 */
export function landingOf({ path, opened, mode, face, wantText = null, heading = null, emptySeen = false }) {
  return {
    path,
    opened: opened === true,
    mode: typeof mode === 'string' ? mode : null,
    face: faceWord(face),
    drawsOwner: face?.monaco === true && typeof wantText === 'string' && drawsLines(face.monacoText, wantText),
    mdHeading: face?.markdown === true && face?.state === null && typeof heading === 'string' && String(face.markdownText ?? '').includes(heading),
    picture: face?.picture === true,
    diff: face?.diff === true,
    noChanges: face?.noChanges === true,
    state: face?.state ?? null,
    emptySeen: emptySeen === true
  };
}

// ---------------------------------------------------------------------------
// THE PAGE KIT (the joining Mac's window): reads only, plus clicks this file asks for
// ---------------------------------------------------------------------------

export const PAGE_KIT_382 = String.raw`(() => {
  if (window.__p382k) return true;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const seen = (x) => { if (!x) return false; const r = x.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  // Only a tree on screen: a tab of another project keeps its tree mounted out of sight, and its rows are not this tab's.
  const sr = () => { const h = [...document.querySelectorAll('file-tree-container')].find(seen) || null; return h && h.shadowRoot ? h.shadowRoot : null; };
  const rowEls = () => { const r = sr(); if (!r) return []; return [...r.querySelectorAll('[data-item-path]')].filter((n) => !n.hasAttribute('data-file-tree-sticky-row') && n.getAttribute('data-item-parked') !== 'true'); };
  // Phase 382.2: a row's change mark as Pierre's git lane draws it (data-item-git-status), or null.
  const rowOf = (n) => ({ path: n.getAttribute('data-item-path'), type: n.getAttribute('data-item-type'), expanded: n.getAttribute('aria-expanded'), git: n.getAttribute('data-item-git-status') });
  const scroller = () => { const r = sr(); return r ? r.querySelector('[data-file-tree-virtualized-scroll]') : null; };
  const k = {};
  k.rail = (label) => { const b = [...document.querySelectorAll('button.ab-item')].find((x) => (x.getAttribute('title') || '').startsWith(label + ' (')); if (!b) return false; if (b.getAttribute('aria-pressed') !== 'true') b.click(); return true; };
  k.treeDrawn = () => sr() !== null;
  k.rows = async () => {
    const out = new Map();
    const s = scroller();
    if (s === null) { for (const r of rowEls()) out.set(r.getAttribute('data-item-path'), rowOf(r)); return [...out.values()]; }
    const keep = s.scrollTop; s.scrollTop = 0; await wait(120);
    for (let i = 0; i < 400; i += 1) { for (const r of rowEls()) out.set(r.getAttribute('data-item-path'), rowOf(r)); if (s.scrollTop + s.clientHeight >= s.scrollHeight - 1) break; s.scrollTop += Math.max(40, s.clientHeight - 48); await wait(120); }
    s.scrollTop = keep; await wait(60);
    return [...out.values()];
  };
  k.mount = async (path) => {
    const find = () => rowEls().find((n) => n.getAttribute('data-item-path') === path) || null;
    let el = find(); const s = scroller();
    if (el === null && s !== null) { s.scrollTop = 0; await wait(120); for (let i = 0; i < 400 && el === null; i += 1) { el = find(); if (el) break; if (s.scrollTop + s.clientHeight >= s.scrollHeight - 1) break; s.scrollTop += Math.max(40, s.clientHeight - 48); await wait(120); } }
    if (el === null) return null;
    el.scrollIntoView({ block: 'center' }); await wait(160); el = find(); if (!el) return null;
    const r = el.getBoundingClientRect(); if (r.width === 0) return null;
    return { x: Math.round(r.left + Math.min(r.width * 0.4, 140)), y: Math.round(r.top + r.height / 2), row: rowOf(el) };
  };
  // Phase 382.2: the change mark the Explorer draws on a row, read before the row is opened (null when unmarked).
  k.gitOf = async (path) => { const at = await k.mount(path); return at === null ? undefined : at.row.git; };
  // Phase 382.2: what the editor panel draws, read and never pressed.
  k.face = ${EDITOR_FACE_JS};
  k.box = () => { const i = [...document.querySelectorAll('input[data-sharing-files]')].find(seen) || null; if (!i) return { drawn: false }; const l = i.closest('label'); return { drawn: true, checked: i.checked === true, disabled: i.disabled === true, label: ((l && l.innerText) || (i.getAttribute('aria-label') || '')).trim() }; };
  k.toggleBox = () => { const i = [...document.querySelectorAll('input[data-sharing-files]')].find(seen) || null; if (!i || i.disabled) return false; i.click(); return true; };
  // History is collapsed by default on a target, as the remote face's own group is (its persisted flag keyed by the
  // target): the integrator's first app run found no History row because nothing opened it.
  k.openHistory = () => { const t = document.querySelector('[data-section="remote-history"] .section-toggle'); if (!t) return false; if (t.getAttribute('aria-expanded') !== 'true') t.click(); return true; };
  // The editor's own mode radio, pressed when it is not on. Since Phase 382.2 a file of a share lands as a file on this
  // Mac does (Diff when the Explorer marks it changed, else Preview for markdown and SVG, File for the rest), so this
  // presses only what an arm asks for: README's Preview (it is changed, so it lands in Diff), and FF's Diff and back.
  k.mode = (label) => { const b = [...document.querySelectorAll('.ed-mode-opt')].filter(seen).find((x) => x.getAttribute('aria-label') === label); if (!b || b.disabled) return false; if (b.getAttribute('aria-checked') !== 'true') b.click(); return true; };
  k.bands = () => [...document.querySelectorAll('[data-shared-files-band]')].filter(seen).map((n) => (n.innerText || n.textContent || '').trim());
  k.historyRows = () => [...document.querySelectorAll('[data-rhist]')].filter((n) => !n.hasAttribute('data-rhist-file')).map((n) => ({ sha7: n.getAttribute('data-rhist'), subject: ((n.querySelector('.scm-hsubject') || {}).textContent || '').trim(), id: n.getAttribute('data-hist') }));
  k.historyFiles = (sha7) => [...document.querySelectorAll('[data-rhist-file]')].filter((n) => n.getAttribute('data-rhist-file') === sha7).map((n) => n.getAttribute('title') || '');
  k.openCommit = (sha7) => { const n = [...document.querySelectorAll('[data-rhist]')].find((x) => !x.hasAttribute('data-rhist-file') && x.getAttribute('data-rhist') === sha7); if (!n) return false; n.click(); return true; };
  k.more = () => { const b = [...document.querySelectorAll('.rhist-more, .rhist-more button')].find((x) => seen(x) && (x.tagName === 'BUTTON' || x.querySelector('button') === null)); if (!b) return false; b.click(); return true; };
  k.changes = () => [...document.querySelectorAll('[data-view="scm"] .scm-hfile[data-scm-group]')].filter(seen).map((n) => { const name = ((n.querySelector('.scm-row-name') || {}).textContent || '').trim(); const dir = ((n.querySelector('.scm-row-dir') || {}).textContent || '').trim().replace(/\/+$/, ''); return dir === '' ? name : dir + '/' + name; });
  k.writeControls = () => ({ commitBox: document.querySelector('[data-scm-remote-commit]') !== null, verbs: document.querySelectorAll('[data-scm-row-verb], [data-scm-group-verb]').length, runs: document.querySelector('[data-section-root="runs"], [data-section-root="remote-runs"]') !== null });
  k.historyMenuAt = (sha7) => { const n = [...document.querySelectorAll('[data-rhist]')].find((x) => !x.hasAttribute('data-rhist-file') && x.getAttribute('data-rhist') === sha7); if (!n) return null; const r = n.getBoundingClientRect(); return { x: Math.round(r.left + Math.min(r.width / 2, 120)), y: Math.round(r.top + r.height / 2) }; };
  k.links = () => [...document.querySelectorAll('a')].filter(seen).map((a) => ({ text: (a.innerText || '').trim(), href: a.getAttribute('href') }));
  // A link the shared preview holds inert is drawn as text in a span (markdown-impl.tsx), so it is clicked where it is
  // drawn: the link element first, else the innermost element drawing exactly that text.
  k.clickLink = (text) => { const a = [...document.querySelectorAll('a')].filter(seen).find((x) => (x.innerText || '').trim() === text) || [...document.querySelectorAll('.md-preview span, [class*="markdown"] span, span')].filter(seen).find((x) => x.children.length === 0 && (x.innerText || '').trim() === text); if (!a) return false; a.click(); return true; };
  k.images = () => [...document.querySelectorAll('img')].filter((i) => /p382|example\.invalid|pic\.svg/.test(String(i.getAttribute('src') || '') + ' ' + String(i.getAttribute('alt') || ''))).map((i) => ({ src: String(i.currentSrc || i.src || ''), loaded: i.complete === true && i.naturalWidth > 0 && !String(i.currentSrc || i.src || '').startsWith('data:') }));
  k.bodyHas = (texts) => { const t = document.body.innerText || ''; return texts.map((x) => t.includes(x)); };
  window.__p382k = k;
  return true;
})()`;

// ---------------------------------------------------------------------------
// THE MAIN KIT (the joining Mac's main, through its inspector)
// ---------------------------------------------------------------------------

const LOAD = "(typeof require === 'function' ? require : process.mainModule.require.bind(process.mainModule))";
/**
 * Recorders in the joining Mac's main: Electron's `shell` calls replaced by recorders that never run (FM's outside
 * link), `Menu.prototype.popup` recorded and never opened (FX's row menus; the menu's own callback called so the
 * window's ask ends), and the window's focus answered true while `focus` is set (FL's live tick, D24, is held to a
 * focused window and his own apps are in front of the run's). The recorder stays; `focus` is cleared after FL.
 */
export const MAIN_KIT_382 = `(() => {
  const { shell, Menu, BrowserWindow } = ${LOAD}('electron');
  if (globalThis.__p382j) return true;
  const rec = (globalThis.__p382j = { shell: [], menus: [], focus: false });
  for (const m of ['openExternal', 'openPath', 'showItemInFolder', 'trashItem']) if (typeof shell[m] === 'function') shell[m] = (...a) => { rec.shell.push({ m, at: Date.now(), arg: String(a[0]).slice(0, 200) }); return m === 'showItemInFolder' ? undefined : Promise.resolve(m === 'openPath' ? '' : undefined); };
  const row = (item) => (item.type === 'separator' ? '-' : String(item.label ?? '') + (item.enabled === false ? ' [off]' : ''));
  Menu.prototype.popup = function (options) { rec.menus.push(this.items.map(row)); const done = options && typeof options.callback === 'function' ? options.callback : null; if (done) setImmediate(() => done()); };
  const focused0 = BrowserWindow.prototype.isFocused;
  BrowserWindow.prototype.isFocused = function () { return rec.focus === true ? true : focused0.call(this); };
  const get0 = BrowserWindow.getFocusedWindow;
  const mainWin = () => BrowserWindow.getAllWindows().find((x) => !String(x.webContents.getURL()).includes('/settings/')) || null;
  BrowserWindow.getFocusedWindow = function () { if (rec.focus === true) { const w = mainWin(); if (w) return w; } return get0.call(BrowserWindow); };
  // The window's focus answered true, and the focus events a listener may count on emitted once, so a reader that
  // tracks the events rather than asking reads the same.
  rec.focusOn = () => { rec.focus = true; const w = mainWin(); if (w) { w.emit('focus'); ${LOAD}('electron').app.emit('browser-window-focus', { preventDefault() {} }, w); } return w !== null; };
  rec.focusOff = () => { rec.focus = false; return true; };
  return true;
})()`;

/**
 * The preload's extra tap (probe-p378.mjs's PRELOAD_TEXT): every files door answer's path, status, byte count and
 * (since the second fix round) when it was asked; and every held screen poll (a `/v1/screen` asking `since`), its
 * pane's id, when it began and when it ended, so FK can say when two panes held their lines.
 */
export const FILES_TAP = String.raw`
  const FILES_PATHS = ${J(FILES_PATHS)};
  const filesTap = (req) => {
    const full = String(req.path);
    const path = full.split('?')[0];
    if (path === '/v1/screen' && full.indexOf('since=') >= 0) {
      const polls = (rec.polls = rec.polls || []);
      const m = /[?&]id=([^&]*)/.exec(full);
      const p = { id: m === null ? '' : m[1], began: Date.now(), end: null };
      polls.push(p);
      if (polls.length > 4000) polls.shift();
      req.once('close', () => { p.end = Date.now(); });
      return;
    }
    if (!FILES_PATHS.includes(path)) return;
    const began = Date.now();
    const emit0 = req.emit;
    req.emit = function (ev, ...a) {
      if (ev === 'response' && a[0]) {
        const res = a[0];
        let n = 0;
        const remit = res.emit;
        res.emit = function (e2, ...b) {
          try {
            if (e2 === 'data' && b[0]) n += b[0].length;
            if (e2 === 'end') { rec.files.push({ at: Date.now(), began, path, status: res.statusCode, bytes: n }); if (rec.files.length > 4000) rec.files.shift(); }
          } catch (x) { rec.errors.push('files tap ' + String(x && x.message)); }
          return remit.apply(this, [e2, ...b]);
        };
      }
      return emit0.apply(this, [ev, ...a]);
    };
  };`;

/**
 * FK's two-pane window (the second fix round): from `fromAt`, while at least two panes held their lines, a pane
 * counted from its held poll's start until `gapMs` after its last poll ended (the client's own SHARE_PANE_GAP_MS),
 * cut at `toAt`. Answers how many panes held at `fromAt`, how long the window lasted, and how many files reads were
 * ASKED inside it (a read asked before it and answered inside is not counted).
 */
export function twoPaneWindow(polls, files, fromAt, toAt, gapMs) {
  const list = Array.isArray(polls) ? polls.filter((p) => p && typeof p.began === 'number') : [];
  const panesAt = (t) => {
    const open = new Set();
    for (const p of list) {
      const end = typeof p.end === 'number' ? p.end : Number.POSITIVE_INFINITY;
      if (p.began <= t && t < end + gapMs) open.add(String(p.id));
    }
    return open.size;
  };
  const atStart = panesAt(fromAt);
  let until = fromAt;
  if (atStart >= 2) {
    // Step through the window at every moment a pane could stop counting.
    const marks = [...new Set(list.flatMap((p) => (typeof p.end === 'number' ? [p.end + gapMs] : [])).filter((m) => m > fromAt && m < toAt))].sort((a, b) => a - b);
    until = toAt;
    for (const m of marks) {
      if (panesAt(m) < 2) {
        until = m;
        break;
      }
    }
  }
  const asked = (Array.isArray(files) ? files : []).filter((x) => x && typeof x.began === 'number' && x.began >= fromAt && x.began < until).length;
  return { panesAtStart: atStart, twoMs: Math.max(0, until - fromAt), heldFiles: asked };
}

// ---------------------------------------------------------------------------
// THE GRADERS of Phase 382's arms. Each: a title and clauses `[name, predicate]`.
// ---------------------------------------------------------------------------

const isList = Array.isArray;
const sessionsAlone = (t) => t !== null && typeof t === 'object' && t.sessions > 0 && t.explorerRows === 0 && t.historyRows === 0 && t.changesRows === 0;
/** Phase 382.2: one file's landing in an FF or FV reading, or null. */
const landed = (r, key) => r?.landing?.files?.[key] ?? null;

export const GRADERS_P382 = {
  F0: {
    title: "the owner's door recorded at HEAD by build/p382/files-at.mts: every answer to a phone and to a Mac without the box the parent's, byte for byte",
    clauses: [
      ['the recorder ran at HEAD and wrote its stable form', (r) => r.exit === 0 && r.stable === true],
      [`its same bucket holds the parent's ${String(F0_SAME_COUNT)} answers`, (r) => r.sameCount === F0_SAME_COUNT],
      ["its same bucket deep-equals the parent record's", (r) => r.deepEqual === true],
      ["its stderr same line reads the parent's sha256", (r) => r.sameLine === F0_SAME_SHA]
    ]
  },
  FS: {
    title: 'Share Project… on P1 at HEAD: the box drawn ticked, main\'s line naming files and history, the stored link holding the five',
    clauses: [
      ['the sheet draws one box, Files and history, ticked', (r) => r.box?.drawn === true && r.box.checked === true && r.box.label === FILES_BOX_LABEL],
      ["main's line names files and history, as D4 writes it", (r) => typeof r.expectLine === 'string' && r.expectLine.includes(`, ${FILES_WORDS} of `) && r.line === r.expectLine],
      ['the stored link holds the read routes and the five', (r) => isList(r.routes) && r.routes.length === FILES_READ_ROUTE_COUNT && FILES_ROUTES.every((x) => r.routes.includes(x))],
      ["Settings marks the open link's row Files and history, once", (r) => r.settings?.read === true && r.settings.inviteFiles === 1]
    ]
  },
  FT: {
    title: "the joining Mac's Explorer: every row git shows, and nothing else",
    clauses: [
      ['the root and the three folders opened draw exactly the rows git shows', (r) => OPENED_DIRS.every((d) => r.dirs?.[d] !== undefined && isList(r.dirs[d].drawn) && r.dirs[d].drawn.length > 0 && sameRows(r.dirs[d].drawn, r.dirs[d].truth, r.tolerated ?? []))],
      ['no ignored name, no .git, no shared folder and no name holding a bidi mark is drawn', (r) => isList(r.forbidden?.names) && r.forbidden.names.length >= FORBIDDEN_ROWS.length && isList(r.forbidden.drawn) && r.forbidden.drawn.length === 0],
      ['the nested repository is a folder with nothing under it', (r) => r.nested?.type === 'folder' && r.nested.children === 0],
      ['each link out of the project is drawn as a leaf', (r) => r.links !== null && typeof r.links === 'object' && Object.keys(r.links).length === 2 && Object.values(r.links).every((x) => x === 'file')],
      ["the window's own listTree of the share answers git's rows to a depth of three", (r) => r.bridge?.status === 'ok' && isList(r.bridge.drawn) && r.bridge.drawn.length > 0 && sameRows(r.bridge.drawn, r.bridge.truth, (r.tolerated ?? []).map((x) => `file:${x}`))]
    ]
  },
  FF: {
    title: "files opened on the joining Mac: the owner's bytes, read only, never past 90,000 bytes, each landing where it would on this Mac",
    clauses: [
      ['README.md, an untracked file and src/a.txt each open holding the owner\'s own bytes', (r) => r.files !== null && typeof r.files === 'object' && Object.keys(r.files).length === 3 && Object.values(r.files).every((f) => f.opened === true && typeof f.valueSha === 'string' && f.valueSha === f.wantSha)],
      ['the 90,001-byte file shows its first 90,000 bytes, and never more', (r) => r.large?.over === false && r.large.prefixOk === true],
      // THE FIX ROUND (the matrix lens): the band beside it says the file's real size.
      ['the 90,001-byte file says its size beside the band', (r) => r.large?.sizeSaid === true],
      ['the binary file shows none of its bytes', (r) => r.binary?.reached === true && r.binary.holdsBytes === false],
      ['every tab opened says Read only. These files are on its From.', (r) => typeof r.bandText === 'string' && Object.values(r.files ?? {}).every((f) => f.band === r.bandText) && Object.keys(r.files ?? {}).length === 3],
      // PHASE 382.2 (build/p3822/SPEC.md §8.1): where each file lands from the Explorer with no press, and what it draws.
      // `landing` sits beside `files`, never inside it, because the clauses above count three files.
      ["src/a.txt and the untracked notes.txt land in File with no press, drawing the owner's bytes", (r) => ['a', 'untracked'].every((k) => landed(r, k)?.opened === true && landed(r, k).mode === 'file' && landed(r, k).drawsOwner === true)],
      ['guide.md lands in Preview drawing its heading', (r) => landed(r, 'guide')?.mode === 'preview' && landed(r, 'guide').mdHeading === true],
      ['guide.md never draws This file is empty while its read is in flight', (r) => landed(r, 'guide')?.opened === true && landed(r, 'guide').emptySeen === false],
      ['pic.svg lands in Preview drawing the picture', (r) => landed(r, 'svg')?.mode === 'preview' && landed(r, 'svg').picture === true],
      ['README.md, marked changed in the Explorer, lands in Diff drawing a diff', (r) => landed(r, 'readme')?.mode === 'diff' && landed(r, 'readme').diff === true],
      ['img.bin draws the binary sentence', (r) => landed(r, 'bin')?.opened === true && landed(r, 'bin').state?.body === binaryNoteOf('img.bin')],
      ['no landing draws No changes', (r) => LANDING_FILES.every((f) => landed(r, f.key) !== null && landed(r, f.key).noChanges === false)],
      ['big.txt lands in File with its band and its size sentence', (r) => r.landing?.big?.mode === 'file' && typeof r.bandText === 'string' && r.landing.big.band === `${r.bandText} Showing the first 90,000 of 90,001 bytes.`],
      ['on src/a.txt Diff is one press away and draws No changes, and File is one press back', (r) => isList(r.landing?.diffPress?.offered) && r.landing.diffPress.offered.includes('Diff') && r.landing.diffPress.pressed === true && r.landing.diffPress.noChanges === true && r.landing.diffPress.back === true]
    ]
  },
  FW: {
    title: "Source Control's Changes on the joining Mac: git status's shown paths, and a change's two sides",
    clauses: [
      ['Changes lists exactly the paths git status names and git shows', (r) => isList(r.drawn) && r.drawn.length > 0 && sameRows(r.drawn, r.truth, r.tolerated ?? [])],
      ["the changed file's two sides are HEAD's blob and the working bytes", (r) => r.pair?.oldOk === true && r.pair.newOk === true]
    ]
  },
  FH: {
    title: "Source Control's History on the joining Mac: git log HEAD's rows, Load more, and a commit's files less the hidden secret",
    clauses: [
      ["the first page is git log HEAD's, newest first", (r) => isList(r.firstPage?.drawn) && r.firstPage.drawn.length === HISTORY_PAGE && J(r.firstPage.drawn) === J(r.firstPage.truth)],
      ['Load more draws every commit', (r) => r.more?.pressed === true && r.more.drawn === r.more.truth && r.more.truth === COMMITS],
      ["a commit's files are diff-tree's less the hidden secret, on both sides", (r) => isList(r.commit?.drawn) && r.commit.drawn.length > 0 && sameRows(r.commit.drawn, r.commit.truth) && isList(r.commit.hidden) && r.commit.hidden.length === 2 && r.commit.hidden.every((h) => !r.commit.drawn.includes(h))],
      ["a file of it reads cat-file's two sides", (r) => r.file?.oldOk === true && r.file.newOk === true]
    ]
  },
  FL: {
    title: 'live: the owner writes and commits; the joining Mac shows it within two ticks, with no press',
    clauses: [
      ["the open tab shows the owner's new bytes", (r) => r.tab?.matched === true && r.tab.ms <= FL_DEADLINE_MS],
      ['Changes lists the new file', (r) => r.changes?.matched === true && r.changes.ms <= FL_DEADLINE_MS],
      ["History's first row is the new commit", (r) => r.history?.matched === true && r.history.ms <= FL_DEADLINE_MS],
      ['nothing was pressed on the joining Mac', (r) => r.presses === 0]
    ]
  },
  FR: {
    title: "his ruling 2, asked through the joining Mac's own bridge: every hostile path refused, no canary anywhere",
    clauses: [
      ['every ignored file, .git, link, FIFO, nested file, path out and blob sha answers nothing', (r) => isList(r.cases) && r.cases.length >= 12 && r.cases.every((c) => c.carries === false)],
      ['no answer holds a canary', (r) => isList(r.cases) && r.cases.every((c) => c.canary === false)],
      ["no canary in the joining Mac's window or the owner's log", (r) => r.dom?.canary === false && r.ownerLog?.canary === false],
      ['the 50 MB file sends at most its first 90,000 bytes', (r) => Number.isInteger(r.huge?.bytes) && r.huge.bytes > 0 && r.huge.bytes <= FILE_CAP && r.huge.canary === false]
    ]
  },
  FX: {
    title: 'every write from the joining Mac refused before it is asked; its menus hold read items alone',
    clauses: [
      ['each write channel refused, and his folder is as it was', (r) => isList(r.writes) && r.writes.length >= 6 && r.writes.every((w) => w.refused === true) && typeof r.ownerBefore === 'string' && r.ownerBefore === r.ownerAfter],
      ['no write reached his door', (r) => r.writeRequests === 0],
      ["the Explorer row's menu holds read items and nothing that writes or names a path here", (r) => isList(r.menu?.items) && r.menu.items.some((i) => i.startsWith('Copy Relative Path')) && r.menu.items.every((i) => !EXPLORER_WRITE_ITEMS.some((w) => i.replace(/…$/, '').replace(/ \[off\]$/, '') === w))],
      ["the History row's menu, if it draws one, holds nothing that writes", (r) => isList(r.historyMenu?.items) && r.historyMenu.items.every((i) => !HISTORY_WRITE_WORDS.test(i))],
      ['no commit box, no stage and no Runs for a share', (r) => r.scm?.commitBox === false && r.scm.verbs === 0 && r.scm.runs === false],
      ['⌘S on a shared file says the band and writes nothing', (r) => r.save?.band === true && r.save.ownerSame === true]
    ]
  },
  FK: {
    title: "no regression of the window: keys land as fast as the parent's while the Explorer is browsed",
    clauses: [
      ["the median key lands within the parent's median plus 250 ms", (r) => pct(r.head, 50) !== null && pct(r.ref, 50) !== null && pct(r.head, 50) <= pct(r.ref, 50) + FK_SLACK_MS],
      ["every key lands within the parent's slowest plus 250 ms", (r) => isList(r.head) && r.head.length === FK_KEYS.length && r.head.every((x) => Number.isFinite(x)) && Math.max(...r.head) <= Math.max(...r.ref) + FK_SLACK_MS],
      ["every key with one pane open lands within the parent's slowest plus 250 ms", (r) => isList(r.one) && r.one.length === FK_KEYS.length && r.one.every((x) => Number.isFinite(x)) && Math.max(...r.one) <= Math.max(...r.ref) + FK_SLACK_MS],
      ['with one pane open the Explorer was browsed through twenty folders while the keys were typed', (r) => r.browsed >= FOLDERS.length && r.browsedOk >= FOLDERS.length],
      // THE THIRD ROUND (his ruling of 2026-12-08, "Redesign: own line"): with two panes held the Explorer still reads, on its own line.
      ['with two panes open the files reads reached his door and all twenty folders answered while the keys were typed', (r) => r.twoPanes === true && Number.isFinite(r.twoMs) && r.twoMs > 0 && Number.isFinite(r.heldFiles) && r.heldFiles >= 1 && r.browsed2Ok >= FOLDERS.length],
      ["this Mac never held more connections to his door than the parent's three and its one files line", (r) => Number.isFinite(r.peakConns) && r.peakConns >= 1 && r.peakConns <= FK_CONNS_MAX]
    ]
  },
  FQ: {
    title: 'a slow owner: a files read out before a session switch, his door holding every files answer 400 ms and 2 s; each key as fast as the parent’s',
    clauses: [
      ['his door held the files line’s answers 400 ms and 2 s while the keys were typed', (r) => FQ_HOLDS.every((d) => Number.isFinite(r.holds?.[String(d)]?.heldReads) && r.holds[String(d)].heldReads >= 1)],
      ["every key with the files reads held 400 ms lands within the parent's slowest plus 250 ms", (r) => isList(r.holds?.['400']?.keys) && r.holds['400'].keys.length === FQ_KEYS.length && r.holds['400'].keys.every((x) => Number.isFinite(x)) && Math.max(...r.holds['400'].keys) <= Math.max(...r.ref) + FK_SLACK_MS],
      ["every key with the files reads held 2 s lands within the parent's slowest plus 250 ms", (r) => isList(r.holds?.['2000']?.keys) && r.holds['2000'].keys.length === FQ_KEYS.length && r.holds['2000'].keys.every((x) => Number.isFinite(x)) && Math.max(...r.holds['2000'].keys) <= Math.max(...r.ref) + FK_SLACK_MS]
    ]
  },
  FM: {
    title: "a hostile README on the joining Mac: no image loads, the outside link does nothing, the inside one opens read only",
    clauses: [
      ['no image of the README loaded, through gmux-asset or the network', (r) => r.network?.read === true && r.network.images === 0 && r.network.assets === 0 && r.imgs?.loaded === 0],
      ['the link out of the project does nothing', (r) => r.outside?.clicked === true && r.outside.opened === false && r.outside.shell === 0],
      ['the link to src/a.txt opens it through the share, read only', (r) => r.inside?.clicked === true && r.inside.opened === true && r.inside.band === true]
    ]
  },
  FD: {
    title: "the joining Mac's disk: nothing of the owner's files or history in any file it wrote",
    clauses: [
      ["no canary, file name or commit subject in any file of the joining Mac's profile or HOME", (r) => isList(r.hits) && r.hits.length === 0],
      ['none in its app.log', (r) => r.log?.read === true && r.log.hits === 0]
    ]
  },
  FP: {
    title: 'the parent as owner and joiner: a shared tab of sessions alone',
    clauses: [
      ['the parent joined and its tab lists the sessions', (r) => r.joined === true && r.tab?.sessions > 0],
      ['the tab draws no Explorer rows, no Changes and no History', (r) => sessionsAlone(r.tab)],
      ["the window's listTree of the share answers nothing", (r) => r.listTree !== null && typeof r.listTree === 'object' && (r.listTree.status !== 'ok' || r.listTree.entries === 0)]
    ]
  },
  FO: {
    title: 'a join from before this phase, at HEAD: confirmed with no press, its tab sessions alone, its files line refused before HTTP',
    clauses: [
      ["HEAD reads the parent's store confirmed with no press, its hash unchanged", (r) => r.presses === 0 && r.door?.confirmState === 'confirmed' && r.door?.state === 'listening' && typeof r.fpHash === 'string' && r.door.hash === r.fpHash],
      ["that Mac's tab draws sessions alone", (r) => sessionsAlone(r.tab)],
      // THE THIRD ROUND: its files line is refused at HEAD's door before a byte of HTTP (its pin says no files), so no files read is ever answered.
      ["its files line is refused at HEAD's door: no files read is answered, 200 or 404", (r) => r.wire?.files404 === 0 && r.wire.files200 === 0]
    ]
  },
  FN: {
    title: 'a link made at HEAD with the box unticked: no files route stored, its tab sessions alone, its files line refused before HTTP',
    clauses: [
      ['the box was drawn ticked and unticked by a press', (r) => r.box?.before === true && r.box.after === false],
      ['neither the link nor the Mac it joined stores a files route', (r) => isList(r.invite?.routes) && r.invite.routes.length > 0 && !FILES_ROUTES.some((x) => r.invite.routes.includes(x)) && isList(r.scope?.routes) && J(r.scope.routes) === J(r.invite.routes)],
      ["main's line names no files", (r) => typeof r.line === 'string' && r.line.length > 0 && !r.line.includes(FILES_WORDS)],
      ['its tab draws sessions alone', (r) => sessionsAlone(r.tab)],
      // THE THIRD ROUND: its files line is refused at the owner's door before a byte of HTTP (its pin says no files).
      ["its files line is refused at the owner's door: no files read is answered, 200 or 404", (r) => r.wire?.files404 === 0 && r.wire.files200 === 0]
    ]
  }
};

/** When an F arm's reading cannot be graded: what is missing, or null. */
export const UNREADABLE_WHEN_P382 = {
  F0: (r) => (r.fixture !== true ? "build/p382/fixtures/parent-files.json is not the parent's record (missing, unparsed or another sha256)" : r.exit === null || r.exit === undefined ? 'the recorder never ran' : null),
  FS: (r) => (r.settings === null || r.settings === undefined ? "Settings was never opened on the owner, so its mark says nothing" : typeof r.expectLine !== 'string' ? 'no link was stored, so there is no line to expect' : null),
  FT: (r) => (r.token === null || r.token === undefined ? "the joining Mac's shared tab was never found" : r.truthRead !== true ? "this file's own git did not answer, so there is no truth" : null),
  // PHASE 382.2: a README whose change mark never reached the Explorer says nothing about where a marked file lands.
  FF: (r) =>
    r.truthRead !== true
      ? "the owner's files were not read by this file"
      : r.bandText === null || r.bandText === undefined
        ? 'the From was never read'
        : r.landing === null || r.landing === undefined || typeof r.landing.files !== 'object' || r.landing.files === null
          ? 'the landings were never read'
          : r.landing.readmeMarked !== true
            ? "README.md's change mark was never drawn in the Explorer, so where a marked file lands says nothing"
            : null,
  FW: (r) => (r.truthRead !== true ? "this file's own git status did not answer" : null),
  FH: (r) => (r.truthRead !== true ? "this file's own git log did not answer" : r.commit === null || r.commit === undefined ? 'the renamed commit was never found to open' : null),
  FL: (r) => (r.wrote !== true ? "this file could not write the owner's disk" : r.focusPatched !== true ? "the joining Mac's window could not be held focused, so its live tick says nothing" : null),
  FR: (r) => (r.ownerLog?.read !== true ? "the owner's log could not be read" : r.control !== true ? "the control (a shown file's canary, which a read must carry) was never found, so a refusal's empty answer says nothing" : null),
  FX: (r) => (r.menu?.read !== true ? "the Explorer row's menu was never recorded" : r.historyMenu?.read !== true ? 'no History row was there to press' : r.wireRead !== true ? "the joining Mac's preload never recorded a request, so 0 writes says nothing" : null),
  FK: (r) => (!isList(r.ref) || r.ref.length !== FK_KEYS.length || !r.ref.every((x) => Number.isFinite(x)) ? "the parent's twenty keys (FP) were not all timed, so there is no reference" : !isList(r.head) || r.head.length !== FK_KEYS.length ? "HEAD's twenty keys were never typed" : !isList(r.one) || r.one.length !== FK_KEYS.length ? "HEAD's twenty keys with one pane open were never typed" : typeof r.heldFiles !== 'number' ? "the files reads that reached his door with two panes open were never counted" : typeof r.peakConns !== 'number' ? "the relay's connections to his door were never counted" : typeof r.browsed2Ok !== 'number' ? 'the twenty folders asked with two panes open were never counted' : null),
  FQ: (r) => (!isList(r.ref) || r.ref.length !== FK_KEYS.length || !r.ref.every((x) => Number.isFinite(x)) ? "the parent's twenty keys (FP) were not all timed, so there is no reference" : r.holds === null || r.holds === undefined || FQ_HOLDS.some((d) => r.holds[String(d)] === undefined) ? "HEAD's keys under a held files read were never typed" : null),
  FM: (r) => (r.network?.read !== true ? "the window's network was never recorded" : r.opened !== true ? 'the README was never drawn rendered' : null),
  FD: (r) => (r.control?.found !== true ? 'the search never found its own control, so finding nothing says nothing' : !Number.isInteger(r.files) || r.files < 10 ? 'the search read too few files' : null),
  FP: (r) => (r.parentIsParent !== true ? 'the launch recorded as the parent draws the Files and history box, so it is not the parent' : null),
  FO: (r) => (r.fpHash === null || r.fpHash === undefined ? "FP's last hash was never read, so there is nothing to equal" : r.wireRead !== true ? "the joining Mac's preload never recorded a files answer" : null),
  FN: (r) => (r.wireRead !== true ? "the joining Mac's preload never recorded a files answer" : null)
};

/** Phase 382's own arms (SPEC §10.1). */
export const ARMS_OF_P382 = Object.freeze(Object.keys(GRADERS_P382));
/** The arms the 378 HEAD joiner drives (it must join: SH and JN are asked with them). */
export const JOINER_ARMS_P382 = Object.freeze(['FT', 'FF', 'FW', 'FH', 'FL', 'FR', 'FX', 'FM', 'FK', 'FQ', 'FD']);
/** The tail of the run, after DG: FP at this phase's parent, then FO and FN at HEAD, over JOINERF. */
export const TAIL_ARMS_P382 = Object.freeze(['FP', 'FO', 'FN']);
/**
 * The arm Phase 382 moved on purpose: SH, whose Sessions link is made with the box ticked (D30, on by default), so its
 * line names files and history (D4) and the sheet holds six words more (§15 Q8).
 */
export const MOVED_BY_P382 = Object.freeze(['SH']);
/** The share sheet's word ceilings with the box: the brief's 37, and `Files and history` and `, files and history` (§15 Q8). */
export const SHARE_WORDS_WITH_FILES = 37 + 6;

// ---------------------------------------------------------------------------
// PHASE 382.2: FV, the parent on the very same world (build/p3822/SPEC.md §8.1)
// ---------------------------------------------------------------------------

/**
 * A manifest's rows, read from a COPY (its `-wal` and `-shm` beside it) by `/usr/bin/sqlite3`, never the file the
 * app holds: per table, its `id` column when it has one, else its row count. `{ read, tables, why }`.
 */
export function manifestTablesOf(path, scratchDir) {
  const answer = (why) => ({ read: false, tables: {}, why });
  let copy = null;
  try {
    lstatSync(path);
  } catch {
    return answer('there is no manifest');
  }
  try {
    mkdirSync(scratchDir, { recursive: true });
    copy = join(scratchDir, `manifest-${randomBytes(6).toString('hex')}.db`);
    writeFileSync(copy, readFileSync(path));
    for (const side of ['-wal', '-shm']) {
      try {
        writeFileSync(`${copy}${side}`, readFileSync(`${path}${side}`));
      } catch {
        /* no such side */
      }
    }
    const q = (sql) => spawnSync('/usr/bin/sqlite3', ['-json', copy, sql], { encoding: 'utf8', timeout: 20_000, maxBuffer: 16 * 1024 * 1024 });
    const parse = (r) => {
      if (r.status !== 0) return null;
      try {
        return JSON.parse(String(r.stdout ?? '').trim() || '[]');
      } catch {
        return null;
      }
    };
    const names = parse(q("select name from sqlite_master where type = 'table' and name not like 'sqlite_%' order by name;"));
    if (names === null) return answer('sqlite3 did not list the tables');
    const tables = {};
    for (const { name } of names) {
      if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(String(name))) continue;
      const cols = parse(q(`pragma table_info("${name}");`)) ?? [];
      if (cols.some((c) => c.name === 'id')) {
        const rows = parse(q(`select id from "${name}" order by id;`));
        tables[name] = rows === null ? { ids: null, count: null } : { ids: rows.map((x) => String(x.id)), count: rows.length };
      } else {
        const rows = parse(q(`select count(*) as n from "${name}";`));
        tables[name] = { ids: null, count: rows === null ? null : Number(rows[0]?.n ?? 0) };
      }
    }
    return { read: true, tables, why: null };
  } catch (err) {
    return answer(String(err?.message ?? err));
  } finally {
    if (copy !== null) for (const side of ['', '-wal', '-shm']) rmSync(`${copy}${side}`, { force: true });
  }
}
/** The rows of `before` that `after` no longer holds: `table:id`, or `table:count` when the table has no id. */
export function manifestRowsLost(before, after) {
  if (before?.read !== true || after?.read !== true) return null;
  const lost = [];
  for (const [name, t] of Object.entries(before.tables ?? {})) {
    const a = after.tables?.[name];
    if (a === undefined) {
      lost.push(`${name}:table`);
      continue;
    }
    if (isList(t.ids)) {
      const have = new Set(isList(a.ids) ? a.ids : []);
      for (const id of t.ids) if (!have.has(id)) lost.push(`${name}:${id}`);
    } else if (Number.isFinite(t.count) && !(Number.isFinite(a.count) && a.count >= t.count)) lost.push(`${name}:count`);
  }
  return lost;
}

/**
 * FV's grader. Its NEED is the defect he reported, read at the parent on the very same joining profile and world: every
 * one of the six files lands in Diff, the three clean ones draw "No changes", and img.bin draws the binary sentence.
 * A parent that does not show it is UNREADABLE (UNREADABLE_WHEN_P3822), never a pass. What it grades is what HEAD must
 * keep from the parent: img.bin's sentence byte for byte, and every row of the joining Mac's manifest across the
 * parent's launch on it.
 */
export const GRADERS_P3822 = {
  FV: {
    title: "the parent on the very same world draws the defect he reported, and HEAD keeps what the parent drew right",
    clauses: [
      ["HEAD draws img.bin's sentence byte for byte as the parent does", (r) => typeof landed(r, 'bin')?.state?.body === 'string' && r.head?.files?.bin?.state?.body === landed(r, 'bin').state.body],
      ["no row of the joining Mac's manifest was lost across the parent's launch", (r) => r.manifest?.read === true && isList(r.manifest.lost) && r.manifest.lost.length === 0 && Number.isInteger(r.manifest.tables) && r.manifest.tables > 0]
    ]
  }
};
/** Why FV's reading cannot be graded: the parent was not the parent, or did not show the defect, or a half is unread. */
export const UNREADABLE_WHEN_P3822 = {
  FV: (r) => {
    if (r.parentIsParent !== true) return `the launch recorded as the parent is not ${P3822_SNAPSHOT} (it lacks the files door, or holds this phase's src/renderer/tree/open-request.ts)`;
    if (r.joined !== true) return "the parent never drew the share's tab and its Explorer, so nothing was opened there";
    const missing = LANDING_FILES.filter((f) => landed(r, f.key) === null || landed(r, f.key).opened !== true).map((f) => f.path);
    if (missing.length > 0) return `the parent never opened ${missing.join(', ')}`;
    const notDiff = LANDING_FILES.filter((f) => landed(r, f.key).mode !== 'diff').map((f) => f.path);
    if (notDiff.length > 0) return `the parent did not show the defect: ${notDiff.join(', ')} did not land in Diff`;
    const said = LANDING_FILES.filter((f) => NO_CHANGES_AT_PARENT.includes(f.key) && landed(r, f.key).noChanges !== true).map((f) => f.path);
    if (said.length > 0) return `the parent did not show the defect: ${said.join(', ')} did not draw No changes`;
    if (landed(r, 'bin').state?.body !== binaryNoteOf('img.bin')) return "the parent did not draw img.bin's binary sentence";
    if (r.head === null || r.head === undefined || typeof r.head.files !== 'object' || r.head.files === null) return "FF's landing at HEAD was never read, so there is nothing to set beside the parent's";
    if (r.manifest?.read !== true) return `the joining Mac's manifest was not read before and after the parent (${String(r.manifest?.why ?? 'no reading')})`;
    return null;
  }
};
/** Phase 382.2's own arm, and the arm it moved on purpose (FF: every landing but README's, which is changed). */
export const ARMS_OF_P3822 = Object.freeze(Object.keys(GRADERS_P3822));
export const MOVED_BY_P3822 = Object.freeze(['FF']);
/** Said, never a pass, when the parent is not named (§8.1). */
export const FV_NOT_DRIVEN = `not driven: P3822_PARENT_CHECKOUT is not set, so the parent (${P3822_SNAPSHOT}) was not read on the same world`;
