#!/usr/bin/env node
/**
 * Phase 42 stage 7: the forbidden-import check.
 * Phase 124: the platform rule, and the fixtures that prove it.
 * Phase 125: the facade rule, and the seven fixtures that prove it.
 * Phase 127: the directory wall, and the ten fixtures that prove it.
 * Phase 316.5: the alerts' wall, a directory named bare is its index, and
 * seven fixtures that prove both.
 * Phase 172: the two arch facade doors, and the fourteen fixtures that
 * prove them.
 * Phase 379: the sharing domain's wall (src/main/sharing/ may not name the
 * logins, the push sender, the alerts, the reply writer or the Screen), and
 * the thirteen fixtures that prove it.
 *
 * The five TypeScript projects (tsconfig.shared.json, tsconfig.main.json,
 * tsconfig.preload.json, tsconfig.web.json for production, and
 * tsconfig.tests.json for every file under a __tests__ directory) draw the
 * process boundaries, and tsc -b enforces them for the shared leaf:
 * composite projects must list every file in their program, so a shared file
 * importing main is a compile error. The tests project is the one program
 * allowed to cross a boundary, which is what lets the other four state what
 * production actually does. tsc alone does NOT forbid every direction, and a
 * future non-composite config would silently stop forbidding all of them.
 * This script is the boundary rule stated once, in one place, checked at
 * every `npm run typecheck`.
 *
 * The rules, for PRODUCTION sources only (files under __tests__/ and
 * src/test/ are exempt; e.g. the renderer agents test deliberately imports
 * the main-process registry to prove the seed list agrees with it):
 *
 *   src/shared    may import only src/shared
 *   src/preload   may import only src/preload and src/shared
 *   src/main      may import only src/main and src/shared
 *   src/renderer  may import only src/renderer and src/shared
 *
 * Two layers may not name the platform at all (Phase 124):
 *
 *   src/shared    no node builtin, no 'electron'. Shared is compiled into
 *                 both processes, so it may use only what both provide.
 *   src/renderer  no node builtin, no 'electron'. The renderer runs with no
 *                 Node integration and reaches the system over the bridge.
 *   src/main      allowed. Main is the Node process.
 *   src/preload   allowed. The preload must reach contextBridge.
 *
 * One directory has ONE door (Phase 125). src/shared/ipc/machines/ holds eight
 * domain files and src/shared/ipc/machines.ts is the barrel that composes
 * them. Only a file already inside src/shared/ipc/ may name one of the eight.
 * Phase 42 set that shape when it split src/shared/ipc.ts into domain files
 * behind index.ts, and a second door is how the declared surface and the
 * installed one drift apart. Tests are exempt, as they are from every rule
 * here, and src/main/actions/index.ts already states the same house
 * convention, that a directory's private files are imported directly by its
 * tests.
 *
 * One directory may not name two others (Phase 127). src/renderer/state may
 * not name src/renderer/app or src/renderer/editor. The store is COMPOSED BY
 * the app shell and the editor, so it may not name either of them. Facts and
 * sentences about the data the store holds belong at or below the store, which
 * is why Phase 127 moved the machine vocabulary, resume readiness, the format
 * helpers, the clone words and the menu types down. An operation on the shell
 * is injected instead, through src/renderer/state/shell-ops.ts, which the
 * composition root fills once in src/renderer/main.tsx.
 *
 * A TYPE ONLY import is rejected by that rule too. This gate reads text and
 * does not distinguish, and here that is correct rather than a limitation.
 * A type-only import of an app file is still the state layer naming its
 * composition owner, and the whole point of the rule is that
 * the store's declared surface names nothing above it. That makes this rule
 * stricter than build/assert-no-runtime-cycles.mjs, which counts runtime edges
 * only, and the two are meant to differ.
 *
 * The Mac never names the phone (Phase 316.2). No production file under src/
 * may import anything under ios/, the iPhone app's tree: not a source file,
 * not a fixture, not a plist. The two meet at ONE contract,
 * src/shared/ipc/pocket.ts, which the phone mirrors by hand in
 * ios/Tortie/Door/Contract.swift and which build/p316/vectors.mjs holds the
 * Swift to; a Mac module that imported a phone file would make the phone part
 * of the Mac's build and give the contract a second spelling.
 * build/p316/SPEC.md §2 row 14 is why this is not a DIRECTORY_WALLS row: that
 * table's resolver answers null for anything outside src/, so a row naming
 * ios/ could never match. This rule resolves against the repository root
 * instead, and its fixtures prove it catches the shape.
 *
 * One directory may name ONLY what it is allowed to (Phase 330). The four
 * rules above forbid; this one ALLOWS, and everything it does not list is
 * refused. src/main/pocket/door/ and src/main/pocket/door-process.ts are the
 * door process, the one thing in Tortie a stranger on the internet reaches
 * (Tailscale Funnel publishes it), and research 132 section 7.1 is why it is a
 * separate process at all: a flaw in the TLS stack, the HTTP parser or
 * JSON.parse must be code execution in a process that holds no credential. A
 * forbid-list names what somebody thought of; an allow-list refuses what
 * nobody has written yet. So the door may import node:net, node:tls,
 * node:http and node:crypto, src/shared/, and its own directory, and nothing
 * else: no electron, no logger, no other main module, no other builtin, and no
 * bare spelling of a builtin. conformance:pocket W2 reads the same rule, and
 * U5 reads the BUILT bundle for it.
 *
 * Phase 365 adds the second allow-only wall, and a `packages` list beside the
 * builtins so a wall can admit one package by its exact name. The watcher
 * process (src/main/watcher/watcher-process.ts and src/main/watcher/process/)
 * runs @parcel/watcher, which moved out of main because its overlapping calls
 * damaged main's heap (build/p365/SPEC.md D1, D13). It may import node:fs,
 * node:path, @parcel/watcher and its own directory, and nothing else: no
 * electron, no logger, no other main module, not even src/shared. Which of its
 * files may load the package, and how, is conformance:watcher W365-1's.
 *
 * Other package imports are out of scope, with ONE exception (Phase 35,
 * research 42 §8 and §12): only src/main/log/ may import electron-log. The
 * logging framework choice is safe precisely because one module owns it, so
 * if the framework disappoints, one file changes. A second importer anywhere
 * in src/ fails typecheck here.
 *
 * No dependencies, no TypeScript parse: a line scan for the four import
 * shapes (from '...', side-effect import '...', import('...'),
 * require('...')). Exits 1 listing every violation as file:line.
 *
 * The fixture table at the bottom runs on every invocation, before any real
 * file is read, so the rules above are proved rather than asserted. It reads
 * nothing from disk and writes nothing.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { builtinModules } from 'node:module';
import { join, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const SRC = join(ROOT, 'src');

const LAYERS = ['shared', 'main', 'preload', 'renderer'];
const ALLOWED = {
  shared: new Set(['shared']),
  main: new Set(['main', 'shared']),
  preload: new Set(['preload', 'shared']),
  renderer: new Set(['renderer', 'shared'])
};

/**
 * Phase 124. The layers that may not name a node builtin or 'electron', and
 * the sentence each failure prints so the reader learns the rule from the
 * failure instead of from this file.
 */
const NO_PLATFORM_ACCESS = {
  shared:
    'Shared code is compiled into both processes, so it may use only what ' +
    'both provide. Disk, processes and Electron belong to src/main.',
  renderer:
    'The renderer runs with no Node integration. Everything it needs from ' +
    'the system crosses the window.gmux bridge.'
};

const BUILTINS = new Set(builtinModules);

/** Collect every production .ts/.tsx file under src/<layer>. */
function walk(dir, out) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '__tests__' || entry.name === 'node_modules') continue;
      walk(path, out);
    } else if (/\.tsx?$/.test(entry.name)) {
      out.push(path);
    }
  }
  return out;
}

/** Which layer a repo-absolute path belongs to, or null. */
function layerOf(path) {
  const rel = relative(SRC, path);
  if (rel.startsWith('..')) return null;
  const first = rel.split(sep)[0];
  return LAYERS.includes(first) ? first : null;
}

/** True when the file is a test, which is exempt from every rule here. */
function isTestFile(path) {
  const parts = relative(SRC, path).split(sep);
  return parts.includes('__tests__') || parts[0] === 'test';
}

/** Resolve an import specifier from a file to a layer, or null. */
function targetLayer(fromFile, spec) {
  if (spec.startsWith('@shared/')) return 'shared';
  if (spec.startsWith('@renderer/')) return 'renderer';
  if (spec.startsWith('.')) {
    return layerOf(resolve(fromFile, '..', spec));
  }
  return null; // package or builtin: out of scope
}

const SPECIFIER_PATTERNS = [
  /\bfrom\s+['"]([^'"]+)['"]/g, // import/export ... from '...'
  /^\s*import\s+['"]([^'"]+)['"]/gm, // side-effect import '...'
  /\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g, // dynamic import('...')
  /\brequire\s*\(\s*['"]([^'"]+)['"]\s*\)/g // require('...')
];

/**
 * Phase 35: the packages exactly one directory may import. The key is the
 * package name (bare, or any subpath of it); the value is the one directory
 * prefix, relative to src/, allowed to name it.
 */
const SOLE_OWNER_PACKAGES = {
  'electron-log': {
    dir: 'main/log/',
    why:
      'the logging framework is safe because ONE module owns it. A second ' +
      'importer means a framework swap is no longer one file (research 42 §8)'
  }
};

/**
 * Phase 125. The directories that have ONE door, and the sentence each failure
 * prints. `dir` is the private directory, `onlyFrom` is the one prefix allowed
 * to name it, and `door` is what the importer should have used instead.
 *
 * Phase 172 added `doors`: when the door file lives INSIDE the private
 * directory, this lists the src-relative specifiers (extensionless, as the
 * resolver answers them) an outer caller may still name. The machines rule
 * needs none, because its barrel sits beside the directory rather than in it.
 */
const FACADE_ONLY = [
  {
    dir: 'shared/ipc/machines/',
    onlyFrom: 'shared/ipc/',
    door: 'src/shared/ipc/machines.ts',
    why:
      'the machines contract has ONE door. Phase 42 split src/shared/ipc.ts ' +
      'into domain files behind index.ts and Phase 125 split machines.ts the ' +
      'same way. A second door is how the declared surface and the installed ' +
      'one drift apart.'
  },
  {
    dir: 'main/arch/',
    onlyFrom: 'main/arch/',
    doors: ['main/arch/ipc'],
    door: 'src/main/arch/ipc.ts',
    why:
      'the arch domain has ONE door for the rest of main, being the ' +
      'registrar that boot already calls. Phase 172 moved the check and ' +
      'enrichment workflows into coordinator modules behind it, and a second ' +
      'importer of any internal module is how those seams stop being ' +
      'internal.'
  },
  {
    // Phase 257. The fact base is one directory with one door, being its
    // index, and only the arch domain may open it: tree-facts.ts reads bytes
    // and asks the worker pool, db.ts stores what comes back, and nothing
    // else in main names a rule, a predicate or the wrapper pass. A second
    // importer is how a rule table stops being closed.
    dir: 'main/arch/facts/',
    onlyFrom: 'main/arch/facts/',
    doors: ['main/arch/facts/index'],
    door: 'src/main/arch/facts/index.ts',
    why:
      'the fact base has ONE door for the arch domain, being ' +
      'src/main/arch/facts/index.ts, and the rest of main never names it at ' +
      'all. Phase 257 built the closed rule table behind it, and a second ' +
      'importer is how a closed table stops being closed.'
  },
  {
    dir: 'renderer/arch/state/',
    onlyFrom: 'renderer/arch/',
    door: 'src/renderer/arch/store.ts',
    why:
      'the Architecture store has ONE renderer facade, being useArch in ' +
      'store.ts. Phase 172 built it from the document, map and pass action ' +
      'modules over the one state type, and a second importer of any of ' +
      'them is how a competing store starts.'
  }
];

/**
 * Phase 127. The directories one directory may not name, and the sentence each
 * failure prints. `dir` is the walled directory, and `forbidden` is the list of
 * prefixes it may not reach.
 */
const DIRECTORY_WALLS = [
  {
    dir: 'main/arch/',
    forbidden: ['main/manifest/', 'main/restore/', 'main/context/'],
    why:
      'the standing contract is DERIVED and disposable, and the manifest and ' +
      'the restore path are the durability record. Arch reads a repository ' +
      'and answers about files, so it has no business naming the thing that ' +
      'decides whether a session comes back. Context is walled for the other ' +
      'reason: a repository local directory that arrives with a git pull must ' +
      'never be able to reach what an agent launched with. Research 49 ' +
      'section 4.5 states the wall and CLAUDE.md refusal 4 is why it is not ' +
      'negotiable. Everything arch needs from git is in src/main/arch/' +
      'argv-guard.ts, which composes five fixed argv and no others.'
  },
  {
    dir: 'main/pocket/',
    forbidden: ['main/credentials/', 'main/logins/', 'main/push/', 'main/alerts/', 'main/reply/', 'main/screen/'],
    why:
      'the tailnet door is the first surface Tortie offers to anything outside ' +
      'this Mac. A door that cannot NAME the ' +
      'two domains that hold a person’s credentials cannot be made to read one ' +
      'by a later round, whatever a handler is asked to compose. Phase 313 ' +
      'mechanism 4 is the wall and CLAUDE.md refusal 5 is beside it: the same ' +
      'narrowness is what keeps the phone from setting a status, because ' +
      'PocketFacts in src/main/pocket/routes.ts is hand written and every ' +
      'member of it is a read. Anything the door legitimately needs from those ' +
      'domains would arrive INJECTED through that type, so a direct import is ' +
      'always the wrong answer rather than a convenience. Phase 314 adds ' +
      'main/push/ to the list: the door speaks to a phone and nothing else, ' +
      'and a door that can name the sender can be made to send. Phase 316.5 ' +
      'adds main/alerts/, the composition that holds the sender and the ' +
      'Apple push key: the door reaches it only through the PocketAlertsPort ' +
      'it is handed (conformance:pocket K3). Phase 318 adds main/reply/, ' +
      'the one module outside the door that types into a session: the door ' +
      'reaches the press and the message only through the PocketWrites and ' +
      'PocketFacts members src/main/capabilities.ts hands it, so it cannot ' +
      'name the writer, its tmux argv or its reader (conformance:pocket R3 ' +
      'and Y11). Phase 337 adds main/screen/, the module that reads a ' +
      'session’s screen and TYPES its keys: the door reaches the read and ' +
      'the keys only through PocketFacts.screen and PocketWrites.keys, which ' +
      'src/main/capabilities.ts hands it (conformance:pocket R3).'
  },
  {
    // PHASE 379 (build/p379/SPEC.md §9.6). Shared Projects, on both Macs. The
    // way back answers his asks of the second Mac's own sessions with the
    // door's own composers, so this domain reaches the phone's verbs; it
    // reaches them ONLY through the PocketWrites src/main/capabilities.ts
    // hands it (conformance:pocket WB6), never by naming the modules that
    // type, read a screen, send to Apple or hold a sign-in.
    dir: 'main/sharing/',
    forbidden: ['main/logins/', 'main/push/', 'main/alerts/', 'main/reply/', 'main/screen/'],
    why:
      'Shared Projects joins this Mac to another person’s Mac: it holds a ' +
      'joined Mac’s keys, the builder keys a Mac was sent, and since Phase 379 ' +
      'a way for his Mac to type into the second Mac’s sessions. It may not ' +
      'name the logins domain (a sign-in is only that person’s, and the setup ' +
      'path reads no keychain, build/p379/SPEC.md D20), the push sender or the ' +
      'alerts’ composition (nothing of a share goes to Apple), the reply ' +
      'writer or the Screen (the way back reaches the press, the message, the ' +
      'keys and the paste only through the PocketWrites ' +
      'src/main/capabilities.ts hands it, the very object the door is handed, ' +
      'so Phase 377’s limits hold there by the same code; conformance:pocket ' +
      'WB1 and WB6).'
  },
  {
    dir: 'main/push/',
    forbidden: ['main/logins/'],
    why:
      'the push sender holds the APNs provider key, with which anything can ' +
      'alert any phone the app is on, and it sends the person’s words to a ' +
      'vendor. It reads the credentials and pocket domains by import type ' +
      'only, and what it needs from them arrives INJECTED through ' +
      'PushEngineDeps in src/main/push/engine.ts; it names no module of the ' +
      'logins domain at all, so a later round cannot make it read a login. ' +
      'The type-only half of the rule is conformance:push rule W1, because ' +
      'this table is by path (Phase 314, build/p314/SPEC.md §6.4).'
  },
  {
    dir: 'main/alerts/',
    forbidden: ['main/logins/'],
    why:
      'the phone alerts compose the push sender with the APNs provider key ' +
      'and send the person’s words to a vendor (Phase 316.5, build/p3165/' +
      'SPEC.md §6.6). They read the key through its own sealed store and ' +
      'name no module of the logins domain, so a later round cannot make the ' +
      'one production sender read a login. conformance:push W1 reads the ' +
      'same wall.'
  },
  {
    dir: 'renderer/state/',
    forbidden: ['renderer/app/', 'renderer/editor/'],
    why:
      'the store is composed BY the app shell and the editor, so it may not ' +
      'name either of them. Facts and sentences about the data the store ' +
      'holds belong at or below the store. An operation on the shell is ' +
      'INJECTED through src/renderer/state/shell-ops.ts, which the ' +
      'composition root fills once in src/renderer/main.tsx.'
  }
];

/**
 * Phase 316.2. Top-level directories of the repository that no production file
 * under src/ may name, and why. Resolved against the repository root, because
 * targetPath() below answers null for anything outside src/.
 */
const OUTSIDE_SRC_WALLS = [
  {
    dir: 'ios/',
    why:
      'the iPhone app is its own product and the Mac never names its files. ' +
      'The two meet at one contract, src/shared/ipc/pocket.ts, which the phone ' +
      'mirrors in ios/Tortie/Door/Contract.swift and build/p316/vectors.mjs ' +
      'holds it to; an import from ios/ would make the phone part of the Mac ' +
      'build and give that contract a second spelling (build/p316/SPEC.md §4 S2).'
  }
];

/**
 * Phase 330. The files and directories that may import ONLY what is listed,
 * and why. `files` are exact src-relative paths, `dirs` are prefixes;
 * `builtins` are exact specifiers (the `node:` spelling alone), and `paths`
 * are src-relative prefixes a relative or alias specifier must resolve under.
 */
const ALLOW_ONLY_WALLS = [
  {
    name: 'the door process',
    files: ['main/pocket/door-process.ts'],
    dirs: ['main/pocket/door/'],
    builtins: ['node:net', 'node:tls', 'node:http', 'node:crypto'],
    packages: [],
    paths: ['shared/', 'main/pocket/door/'],
    why:
      'the door process is what Tailscale Funnel publishes to the internet, and ' +
      'it is a separate process so that a flaw in what parses a stranger’s bytes ' +
      'is code execution somewhere that holds no credential (research 132 §7.1, ' +
      '§9 condition 2). It may import node:net, node:tls, node:http and ' +
      'node:crypto, src/shared/ and src/main/pocket/door/, and nothing else. ' +
      'What it needs from main arrives as a message (src/main/pocket/door/wire.ts).'
  },
  {
    // PHASE 365 (build/p365/SPEC.md D13). The watcher process. `@parcel/watcher`
    // 2.6.0 races itself, and the spec step measured the damage landing in
    // main's own heap (research 143 §2.5, §7), so the native module runs in a
    // utilityProcess main forks and in nothing else. That process holds no
    // credential, no manifest and no session, and it stays that way only if it
    // can name nothing that does.
    name: 'the watcher process',
    files: ['main/watcher/watcher-process.ts'],
    dirs: ['main/watcher/process/'],
    builtins: ['node:fs', 'node:path'],
    // The one package. WHICH files may load it, and how (the entry statically,
    // the in-process path by a dynamic import alone), is conformance:watcher
    // W365-1's to hold; this wall holds that nothing else gets in.
    packages: ['@parcel/watcher'],
    paths: ['main/watcher/process/'],
    why:
      'the watcher process runs @parcel/watcher, whose overlapping calls damaged ' +
      'main’s heap in Phase 365’s measurements, so it is a process of its own that ' +
      'holds no credential, manifest or session (build/p365/SPEC.md D1, D13). It may ' +
      'import node:fs and node:path, @parcel/watcher, and src/main/watcher/process/, ' +
      'and nothing else: no electron, no logger, no other main module. What it ' +
      'needs from main arrives as a message (src/main/watcher/process/wire.ts).'
  }
];

/** The allow-only wall a src-relative file sits behind, or undefined. */
function allowOnlyWallFor(relFromSrc) {
  return ALLOW_ONLY_WALLS.find(
    (wall) => wall.files.includes(relFromSrc) || wall.dirs.some((d) => relFromSrc.startsWith(d))
  );
}

/** The repository-relative path a relative specifier names, or null. */
function repoPath(fromFile, spec) {
  if (!spec.startsWith('.')) return null;
  const rel = relative(ROOT, resolve(fromFile, '..', spec));
  if (rel.startsWith('..')) return null;
  return rel.split(sep).join('/');
}

/**
 * The src-relative path a specifier names, forward-slashed, or null when it
 * names a bare package or resolves outside src/. It handles the same three
 * shapes targetLayer() handles, and it is the only other resolver here.
 */
function targetPath(fromFile, spec) {
  if (spec.startsWith('@shared/')) return `shared/${spec.slice('@shared/'.length)}`;
  if (spec.startsWith('@renderer/')) return `renderer/${spec.slice('@renderer/'.length)}`;
  if (!spec.startsWith('.')) return null;
  const rel = relative(SRC, resolve(fromFile, '..', spec));
  if (rel.startsWith('..')) return null;
  return rel.split(sep).join('/');
}

/** The package a bare specifier names, or null for a relative or alias one. */
function packageOf(spec) {
  if (spec.startsWith('.') || spec.startsWith('@shared/') || spec.startsWith('@renderer/')) {
    return null;
  }
  const parts = spec.split('/');
  return spec.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0];
}

/**
 * Phase 124. True when the specifier names the platform directly: the
 * `node:` scheme, a name node ships as a builtin, or Electron itself.
 * packageOf() already reduces electron/renderer to electron.
 */
function isPlatformSpecifier(spec) {
  if (spec.startsWith('node:')) return true;
  const pkg = packageOf(spec);
  if (pkg === null) return false;
  return BUILTINS.has(pkg) || pkg === 'electron';
}

/**
 * Every rule in this file, applied to one file's text. It returns the
 * violations and the number of specifiers it looked at. The tree walk and the
 * fixture table are the only callers, so what the fixtures prove is what the
 * repository is checked against.
 */
function violationsFor(absFile, text) {
  const out = [];
  const layer = layerOf(absFile);
  if (layer === null || isTestFile(absFile)) return { violations: out, imports: 0 };
  const relFromSrc = relative(SRC, absFile).split(sep).join('/');
  const relFromRoot = relative(ROOT, absFile);
  const seen = new Set(); // dedupe a specifier matched by two patterns
  let checked = 0;
  for (const pattern of SPECIFIER_PATTERNS) {
    pattern.lastIndex = 0;
    for (const match of text.matchAll(pattern)) {
      const spec = match[1];
      const key = `${match.index}:${spec}`;
      if (seen.has(key)) continue;
      seen.add(key);
      checked += 1;
      const line = () => text.slice(0, match.index).split('\n').length;

      // PHASE 330: an allow-only wall refuses everything it does not list,
      // before any forbid-list is asked.
      const allowOnly = allowOnlyWallFor(relFromSrc);
      if (allowOnly !== undefined) {
        const named = targetPath(absFile, spec);
        const allowed =
          allowOnly.builtins.includes(spec) ||
          // A package is allowed by its exact name: not a subpath of it, and not
          // a package whose name merely starts the same way.
          allowOnly.packages.includes(spec) ||
          (named !== null && allowOnly.paths.some((prefix) => named.startsWith(prefix)));
        if (!allowed) {
          const packages = allowOnly.packages.length > 0 ? `, the package ${allowOnly.packages.join(', ')}` : '';
          out.push(
            `${relFromRoot}:${line()} imports '${spec}', and ${allowOnly.name} may import only ` +
              `${allowOnly.builtins.join(', ')}${packages}, src/${allowOnly.paths.join(' and src/')}: ${allowOnly.why}`
          );
          continue;
        }
      }

      const pkg = packageOf(spec);
      const owned = pkg === null ? undefined : SOLE_OWNER_PACKAGES[pkg];
      if (owned !== undefined && !relFromSrc.startsWith(owned.dir)) {
        out.push(
          `${relFromRoot}:${line()} imports '${spec}', and only ` +
            `src/${owned.dir} may: ${owned.why}`
        );
        continue;
      }

      const outside = repoPath(absFile, spec);
      const walledOut =
        outside === null ? undefined : OUTSIDE_SRC_WALLS.find((rule) => outside.startsWith(rule.dir));
      if (walledOut !== undefined) {
        out.push(`${relFromRoot}:${line()} imports '${spec}', and src/ may not name ${walledOut.dir}: ${walledOut.why}`);
        continue;
      }

      const named = targetPath(absFile, spec);
      const facade =
        named === null
          ? undefined
          : FACADE_ONLY.find(
              (rule) =>
                named.startsWith(rule.dir) &&
                !relFromSrc.startsWith(rule.onlyFrom) &&
                !(rule.doors ?? []).includes(named)
            );
      if (facade !== undefined) {
        out.push(
          `${relFromRoot}:${line()} imports '${spec}', and only src/` +
            `${facade.onlyFrom} may. Import ${facade.door} instead: ${facade.why}`
        );
        continue;
      }

      const wall =
        named === null
          ? undefined
          : DIRECTORY_WALLS.find(
              (rule) =>
                relFromSrc.startsWith(rule.dir) &&
                // A directory named BARE is its index (Phase 316.5): `'../alerts'`
                // resolves to `main/alerts`, which no `main/alerts/` prefix
                // matched, so a wall held every file in a directory but the one
                // its importers name first.
                rule.forbidden.some((bad) => named.startsWith(bad) || `${named}/` === bad)
            );
      if (wall !== undefined) {
        out.push(
          `${relFromRoot}:${line()} imports '${spec}', and src/${wall.dir} ` +
            `may not name src/${wall.forbidden.join(' or src/')}: ${wall.why}`
        );
        continue;
      }

      const why = NO_PLATFORM_ACCESS[layer];
      if (why !== undefined && isPlatformSpecifier(spec)) {
        out.push(
          `${relFromRoot}:${line()} imports '${spec}', and src/${layer} may not. ${why}`
        );
        continue;
      }

      const target = targetLayer(absFile, spec);
      if (target === null || ALLOWED[layer].has(target)) continue;
      out.push(`${relFromRoot}:${line()} src/${layer} imports src/${target} ('${spec}')`);
    }
  }
  return { violations: out, imports: checked };
}

// ---------------------------------------------------------------------------
// The fixtures. Synthetic files, each one line of source, run before
// any real file is read. Nothing is written to disk and nothing is read from
// it. A row that does not behave fails the gate with a non-zero exit.
// ---------------------------------------------------------------------------

const FIXTURES = [
  ['shared/p124-fixture.ts', "import { readFileSync } from 'node:fs';", 'node:fs'],
  ['shared/p124-fixture.ts', "import { join } from 'path';", 'path'],
  ['shared/p124-fixture.ts', "import { app } from 'electron';", 'electron'],
  ['renderer/p124-fixture.ts', "import { readFileSync } from 'node:fs';", 'node:fs'],
  ['renderer/p124-fixture.tsx', "const fs = await import('node:fs');", 'node:fs'],
  ['renderer/p124-fixture.ts', "import { ipcRenderer } from 'electron';", 'electron'],
  ['renderer/p124-fixture.ts', "import { create } from 'zustand';", null],
  ['shared/p124-fixture.ts', "import type { Foo } from './foo';", null],
  ['main/p124-fixture.ts', "import { readFileSync } from 'node:fs';", null],
  ['preload/p124-fixture.ts', "import { contextBridge } from 'electron';", null],
  ['renderer/x/__tests__/p124-fixture.ts', "import { readFileSync } from 'node:fs';", null],
  // Phase 125, the facade rule. Three rejections, one per layer that could
  // reach around the barrel, and four acceptances that pin what the rule must
  // NOT catch.
  [
    'main/p125-fixture.ts',
    "import type { MachineRowView } from '@shared/ipc/machines/rows';",
    '@shared/ipc/machines/rows'
  ],
  [
    'renderer/p125-fixture.tsx',
    "import { EVT_MACHINE_STATE } from '@shared/ipc/machines/presence';",
    '@shared/ipc/machines/presence'
  ],
  [
    'shared/p125-fixture.ts',
    "import type { X } from './ipc/machines/scm';",
    './ipc/machines/scm'
  ],
  ['main/p125-fixture.ts', "import type { MachineRowView } from '@shared/ipc';", null],
  ['shared/ipc/index.ts', "export * from './machines';", null],
  [
    'shared/ipc/machines/filesystem.ts',
    "import type { MachineRowView } from './rows';",
    null
  ],
  // A test may name a private file, and every rule in this gate already
  // exempts one. Making the facade rule stricter than that exemption would
  // change the meaning of the gate rather than add to it.
  [
    'main/__tests__/p125-fixture.ts',
    "import type { MachineRowView } from '@shared/ipc/machines/rows';",
    null
  ],
  // Phase 172, the arch facade. Three rejections, one per shape that can
  // reach around the registrar, and four acceptances that pin the one door,
  // the inside, and the test exemption.
  [
    'main/p172-fixture.ts',
    "import { createArchCheckCoordinator } from './arch/check-coordinator';",
    './arch/check-coordinator'
  ],
  [
    'main/p172-fixture.ts',
    "import { createArchEnrichCoordinator } from './arch/enrich-coordinator';",
    './arch/enrich-coordinator'
  ],
  [
    'main/machines/p172-fixture.ts',
    "const db = await import('../arch/db');",
    '../arch/db'
  ],
  ['main/p172-fixture.ts', "import { registerArchIpc } from './arch/ipc';", null],
  // Phase 257, the fact base's door. Two rejections, one per shape that can
  // reach around the index, and four acceptances that pin the door in both
  // spellings, the inside, and the test exemption. The reach from OUTSIDE the
  // arch domain is refused by the arch facade rule above, so the fifth row is
  // caught there and named there.
  [
    'main/arch/p257-fixture.ts',
    "import { applyCallRules } from './facts/rules';",
    './facts/rules'
  ],
  [
    'main/arch/p257-fixture.ts',
    "const { blobOid } = await import('./facts/oid');",
    './facts/oid'
  ],
  ['main/arch/p257-fixture.ts', "import { readFacts } from './facts/index';", null],
  ['main/arch/p257-fixture.ts', "import { readFacts } from './facts';", null],
  ['main/arch/facts/p257-fixture.ts', "import { factKey } from './rules';", null],
  [
    'main/arch/__tests__/p257-fixture.ts',
    "import { pathFacts } from '../facts/path-rules';",
    null
  ],
  [
    'main/machines/p257-fixture.ts',
    "import { readFacts } from '../arch/facts/index';",
    '../arch/facts/index'
  ],
  [
    'main/arch/p172-fixture.ts',
    "import { createArchCheckCoordinator } from './check-coordinator';",
    null
  ],
  [
    'main/arch/enrich/p172-fixture.ts',
    "import { firstPartyPairs } from '../repair-trigger';",
    null
  ],
  [
    'main/__tests__/p172-fixture.ts',
    "import { createArchCheckCoordinator } from '../arch/check-coordinator';",
    null
  ],
  // Phase 172, the renderer store facade. Three rejections, one per shape
  // that can reach around useArch, and four acceptances that pin the door,
  // the inside and the test exemption.
  [
    'renderer/editor/p172-fixture.ts',
    "import { createMapActions } from '../arch/state/map-actions';",
    '../arch/state/map-actions'
  ],
  [
    'renderer/p172-fixture.tsx',
    "import { errorText } from '@renderer/arch/state/view-state';",
    '@renderer/arch/state/view-state'
  ],
  [
    'renderer/scm/p172-fixture.ts',
    "const acts = await import('../arch/state/pass-actions');",
    '../arch/state/pass-actions'
  ],
  ['renderer/p172-fixture.ts', "import { useArch } from './arch/store';", null],
  [
    'renderer/arch/p172-fixture.ts',
    "import { createDocumentActions } from './state/document-actions';",
    null
  ],
  [
    'renderer/arch/state/p172-fixture.ts',
    "import { NONE } from './view-state';",
    null
  ],
  [
    'renderer/editor/__tests__/p172-fixture.ts',
    "import { drillPatch } from '../../arch/state/view-state';",
    null
  ],
  // Phase 127, the directory wall. Four rejections, one per shape that can
  // break the wall, and six acceptances that pin what the rule must NOT catch.
  [
    'renderer/state/p127-fixture.ts',
    "import { focusFleetPrimary } from '../app/focus-trap';",
    '../app/focus-trap'
  ],
  [
    'renderer/state/p127-fixture.ts',
    "import type { MenuSpec } from '@renderer/app/ContextMenu';",
    '@renderer/app/ContextMenu'
  ],
  [
    'renderer/state/p127-fixture.ts',
    "const m = await import('../editor/store');",
    '../editor/store'
  ],
  [
    'renderer/state/nested/p127-fixture.ts',
    "export { showNativeMenu } from '../../app/ContextMenu';",
    '../../app/ContextMenu'
  ],
  ['renderer/state/p127-fixture.ts', "import { shellOps } from './shell-ops';", null],
  [
    'renderer/state/p127-fixture.ts',
    "import { remoteTabOpened } from '../machines/project-tab';",
    null
  ],
  ['renderer/state/p127-fixture.ts', "import type { MenuSpec } from '../menus/spec';", null],
  // The wall is one-directional. The app shell and the editor compose the
  // store, so both may name it and neither is caught here.
  ['renderer/app/p127-fixture.tsx', "import { useApp } from '../state/store';", null],
  ['renderer/editor/p127-fixture.ts', "import { requestOpenFile } from '../state/open-file';", null],
  // A test may name what its production neighbour may not, and every rule in
  // this gate already exempts one. Making this rule stricter than that
  // exemption would change the meaning of the gate rather than add to it.
  [
    'renderer/state/__tests__/p127-fixture.ts',
    "import { focusFleetPrimary } from '../../app/focus-trap';",
    null
  ],
  // Phase 314, the two walls it adds. The door may not name the sender, the
  // sender may not name the logins, and the sender's own test is exempt as
  // every test is.
  [
    'main/pocket/p314-fixture.ts',
    "import { createPushEngine } from '../push/engine';",
    '../push/engine'
  ],
  [
    'main/push/p314-fixture.ts',
    "import { loginsRoot } from '../logins/paths';",
    '../logins/paths'
  ],
  ['main/push/p314-fixture.ts', "import type { ApnsProviderKey } from '../credentials/apns-key';", null],
  ['main/push/__tests__/p314-fixture.ts', "import { loginsRoot } from '../../logins/paths';", null],
  // The directory's index, named bare (Phase 316.5): `src/main/push/index.ts`
  // exists, so this spelling reached the sender past the wall until then.
  ['main/pocket/p3165-fixture.ts', "import { createPushEngine } from '../push';", '../push'],
  // Phase 316.5, the alerts' walls. The composition may not name the logins,
  // the door may not name the composition, and the composition's own test is
  // exempt as every test is; the key's store through the credentials facade is
  // the composition's to name.
  ['main/alerts/p3165-fixture.ts', "import { loginsRoot } from '../logins/paths';", '../logins/paths'],
  ['main/alerts/p3165-fixture.ts', "const l = await import('../logins/store');", '../logins/store'],
  ['main/pocket/p3165-fixture.ts', "import { createPhoneAlerts } from '../alerts';", '../alerts'],
  ['main/pocket/p3165-fixture.ts', "import type { PhoneAlerts } from '../alerts/index';", '../alerts/index'],
  // Phase 337, the screen's wall. The door may not name the module that reads
  // a screen and types keys, by its directory, by a file in it, or by a
  // dynamic import; the screen's own test is exempt as every test is.
  ['main/pocket/p337-fixture.ts', "import { createScreenKeys } from '../screen/keys';", '../screen/keys'],
  ['main/pocket/p337-fixture.ts', "import { createScreenWatch } from '../screen';", '../screen'],
  ['main/pocket/p337-fixture.ts', "const w = await import('../screen/watch');", '../screen/watch'],
  ['main/pocket/__tests__/p337-fixture.ts', "import { createScreenKeys } from '../../screen/keys';", null],
  ['main/screen/p337-fixture.ts', "import type { PocketKeysInput } from '../pocket/routes';", null],
  ['main/alerts/p3165-fixture.ts', "import { apnsKeyStoreForApp } from '../credentials';", null],
  ['main/alerts/__tests__/p3165-fixture.ts', "import { loginsRoot } from '../../logins/paths';", null],
  // Phase 316.2, the phone's tree. Three shapes that reach into ios/ from
  // three layers, a directory whose name only STARTS with ios, and the test
  // exemption every rule here keeps.
  [
    'main/pocket/p316-fixture.ts',
    "import vectors from '../../../ios/TortieTests/Fixtures/vectors.json';",
    '../../../ios/TortieTests/Fixtures/vectors.json'
  ],
  ['shared/p316-fixture.ts', "export { COPY } from '../../ios/Tortie/Style/copy';", '../../ios/Tortie/Style/copy'],
  ['renderer/p316-fixture.tsx', "const plist = await import('../../ios/Tortie/Info.plist');", '../../ios/Tortie/Info.plist'],
  ['shared/p316-fixture.ts', "import notes from '../../ios-notes/readme';", null],
  ['main/__tests__/p316-fixture.ts', "import vectors from '../../../ios/TortieTests/Fixtures/vectors.json';", null],
  // Phase 330, the door process's allow-only wall. Ten refusals, one per shape
  // a later round could reach for (Electron, the logger, another main module,
  // a credential, a builtin it does not need, a builtin's bare spelling, a
  // dynamic import, a re-export, the entry itself naming main), and seven
  // acceptances that pin what the wall must NOT catch: its four builtins, the
  // contract, its own directory, a sibling outside the wall, a directory whose
  // name only starts with door, and the test exemption every rule keeps.
  ['main/pocket/door/p330-fixture.ts', "import { app } from 'electron';", 'electron'],
  ['main/pocket/door/p330-fixture.ts', "import { getLog } from '../../log';", '../../log'],
  ['main/pocket/door/p330-fixture.ts', "import { createPocketRoutes } from '../routes';", '../routes'],
  ['main/pocket/door/p330-fixture.ts', "import { openSealedText } from '../../config/seal';", '../../config/seal'],
  ['main/pocket/door/p330-fixture.ts', "import { readFileSync } from 'node:fs';", 'node:fs'],
  ['main/pocket/door/p330-fixture.ts', "import { spawn } from 'node:child_process';", 'node:child_process'],
  ['main/pocket/door/p330-fixture.ts', "import { createServer } from 'net';", 'net'],
  ['main/pocket/door/nested/p330-fixture.ts', "const v = await import('../../../credentials/vault');", '../../../credentials/vault'],
  ['main/pocket/door/p330-fixture.ts', "export { holdDoorIdentity } from '../tls';", '../tls'],
  ['main/pocket/door-process.ts', "import { startPocketDoor } from './bind';", './bind'],
  ['main/pocket/door/p330-fixture.ts', "import { createServer } from 'node:tls';", null],
  ['main/pocket/door/p330-fixture.ts', "import { createHash } from 'node:crypto';", null],
  ['main/pocket/door/p330-fixture.ts', "import type { PocketRouteId } from '@shared/ipc/pocket';", null],
  ['main/pocket/door-process.ts', "import { createDoorListener } from './door/listener';", null],
  ['main/pocket/p330-fixture.ts', "import { readFileSync } from 'node:fs';", null],
  ['main/pocket/doorway/p330-fixture.ts', "import { app } from 'electron';", null],
  ['main/pocket/door/__tests__/p330-fixture.ts', "import { app } from 'electron';", null],
  // Phase 365, the watcher process's allow-only wall (build/p365/SPEC.md D13).
  // Eleven refusals, one per shape a later round could reach for: Electron,
  // the logger, a builtin it does not need, a second package, a subpath of its
  // one package, another main module beside the entry, the host even for a
  // type, the contract it does not need, a builtin's bare spelling, a dynamic
  // import from a nested directory, and a re-export. Nine acceptances pin what
  // the wall must NOT catch: its two builtins, its one package (statically in
  // the entry, dynamically in the in-process path), its own directory from
  // the entry and from inside, the host beside it (main's side, outside the
  // wall), a directory whose name only starts with process, and the test
  // exemption every rule keeps.
  ['main/watcher/watcher-process.ts', "import { app } from 'electron';", 'electron'],
  ['main/watcher/process/p365-fixture.ts', "import { getLog } from '../../log';", '../../log'],
  ['main/watcher/process/p365-fixture.ts', "import { spawn } from 'node:child_process';", 'node:child_process'],
  ['main/watcher/process/p365-fixture.ts', "import chokidar from 'chokidar';", 'chokidar'],
  ['main/watcher/process/p365-fixture.ts', "import { normalizeOptions } from '@parcel/watcher/wrapper';", '@parcel/watcher/wrapper'],
  ['main/watcher/watcher-process.ts', "import { trackWatcherClose } from './teardown';", './teardown'],
  ['main/watcher/process/p365-fixture.ts', "import type { FolderWatch } from '../host';", '../host'],
  ['main/watcher/process/p365-fixture.ts', "import type { LaunchableAgentId } from '@shared/types';", '@shared/types'],
  ['main/watcher/process/p365-fixture.ts', "import { statSync } from 'fs';", 'fs'],
  ['main/watcher/process/nested/p365-fixture.ts', "const e = await import('electron');", 'electron'],
  ['main/watcher/process/p365-fixture.ts', "export { RepoWatcher } from '../repo-watcher';", '../repo-watcher'],
  ['main/watcher/watcher-process.ts', "import * as parcelWatcher from '@parcel/watcher';", null],
  ['main/watcher/watcher-process.ts', "import { statSync } from 'node:fs';", null],
  ['main/watcher/process/p365-fixture.ts', "import { join } from 'node:path';", null],
  ['main/watcher/process/in-process.ts', "const native = await import('@parcel/watcher');", null],
  ['main/watcher/watcher-process.ts', "import { serveWatchQueue } from './process/queue';", null],
  ['main/watcher/process/p365-fixture.ts', "import type { ToWatcher } from './wire';", null],
  ['main/watcher/host.ts', "import { utilityProcess } from 'electron';", null],
  ['main/watcher/processes/p365-fixture.ts', "import { app } from 'electron';", null],
  ['main/watcher/process/__tests__/p365-fixture.ts', "import { app } from 'electron';", null],
  // Phase 379, the sharing domain's wall (build/p379/SPEC.md §9.6). Seven
  // refusals, one per walled domain and the spellings a later round could
  // reach for (a file in it, its directory named bare, a dynamic import, a
  // re-export, from a nested file), and six acceptances that pin what the wall
  // must NOT catch: the door's own composers the way back is built from, the
  // vault's facade for the builder keys, the git runner the hub uses, the
  // manifest's repository, a directory whose name only STARTS with screen, and
  // the test exemption every rule keeps.
  ['main/sharing/p379-fixture.ts', "import { loginsRoot } from '../logins/paths';", '../logins/paths'],
  ['main/sharing/p379-fixture.ts', "import { createPushEngine } from '../push';", '../push'],
  ['main/sharing/p379-fixture.ts', "import { createPhoneAlerts } from '../alerts';", '../alerts'],
  ['main/sharing/p379-fixture.ts', "import { createReplyWriter } from '../reply/writer';", '../reply/writer'],
  ['main/sharing/p379-fixture.ts', "const k = await import('../screen/keys');", '../screen/keys'],
  ['main/sharing/p379-fixture.ts', "export { createScreenPaste } from '../screen/paste';", '../screen/paste'],
  ['main/sharing/nested/p379-fixture.ts', "import { readStore } from '../../logins/store';", '../../logins/store'],
  ['main/sharing/p379-fixture.ts', "import { createPocketHandler } from '../pocket/server';", null],
  ['main/sharing/p379-fixture.ts', "import { builderKeyStoreForApp } from '../credentials';", null],
  ['main/sharing/p379-fixture.ts', "import { runGit } from '../git/exec';", null],
  ['main/sharing/p379-fixture.ts', "import { listSharedProjects } from '../manifest/shared-projects-repository';", null],
  ['main/sharing/p379-fixture.ts', "import { x } from '../screenshots/shot';", null],
  ['main/sharing/__tests__/p379-fixture.ts', "import { createReplyWriter } from '../../reply/writer';", null]
];

function runFixtures() {
  const failures = [];
  for (const [file, line, rejectFor] of FIXTURES) {
    const found = violationsFor(join(SRC, file), `${line}\n`).violations;
    const hit = found.some((v) => rejectFor !== null && v.includes(`'${rejectFor}'`));
    if (rejectFor !== null && !hit) {
      failures.push(
        `${file} with\n  "${line}" should have been rejected for ${rejectFor}, ` +
          `and it was not.`
      );
    }
    if (rejectFor === null && found.length > 0) {
      failures.push(`${file} with\n  "${line}" should have been accepted, and it was not.`);
    }
  }
  if (failures.length > 0) {
    console.error('FIXTURE FAILED (see build/assert-import-boundaries.mjs):');
    for (const f of failures) console.error(`  ${f}`);
    console.error(
      '  The rule and the fixtures disagree, so the gate is not proving anything.'
    );
    process.exit(1);
  }
  return FIXTURES.length;
}

const fixturesChecked = runFixtures();

const violations = [];
let filesScanned = 0;
let importsChecked = 0;

for (const layer of LAYERS) {
  for (const file of walk(join(SRC, layer), [])) {
    filesScanned += 1;
    const found = violationsFor(file, readFileSync(file, 'utf8'));
    importsChecked += found.imports;
    violations.push(...found.violations);
  }
}

if (violations.length > 0) {
  console.error('FORBIDDEN IMPORTS (see build/assert-import-boundaries.mjs):');
  for (const v of violations) console.error(`  ${v}`);
  process.exit(1);
}
console.log(
  `import boundaries OK: ${fixturesChecked} fixtures behaved, ${filesScanned} ` +
    `production files, ${importsChecked} imports, 0 violations ` +
    `(${Object.keys(SOLE_OWNER_PACKAGES).length} sole-owner package rule, ` +
    `${Object.keys(NO_PLATFORM_ACCESS).length} layers with no platform ` +
    `access, ${FACADE_ONLY.length} facade directory, ` +
    `${DIRECTORY_WALLS.length} directory wall, ${OUTSIDE_SRC_WALLS.length} wall around a tree outside src/, ` +
    `${ALLOW_ONLY_WALLS.length} allow-only wall)`
);
