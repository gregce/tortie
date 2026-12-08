#!/usr/bin/env node
/**
 * `npm run gate:sharedfolder`. PHASE 379 — NOTHING RUNS FROM THE SHARED FOLDER
 * OR THE HUB, THE HUB'S GIT RUNS NOTHING OF ANYONE'S, AND A BUILDER KEY IS
 * NEVER AN ARGUMENT, AN ENVIRONMENT WRITE OR A LOG LINE (build/p379/SPEC.md
 * §9.6; CLAUDE.md refusals 1 and 8; D2, D3, D7, D8, D22, D24, D27).
 *
 * Inside `npm run build`, about a second. It reads this repository's source
 * with the TypeScript parser (the pinned `typescript` in node_modules) and
 * spawns NOTHING: no tsx, no git, no shell, no Electron. It writes no file and
 * reads nothing under any home.
 *
 * ## Why a gate
 *
 * Phase 379 puts a folder a peer writes into, `<project>/.tortie-shared/`, on
 * the second person's disk, a bare repository his Mac's plumbing commits to,
 * and a way to hand builder keys to a session. Each promise that keeps that
 * safe is ONE clause in one module, and every one of them is a line a later
 * round can delete with every test still green, because a test only proves
 * the paths it names. So the clauses are read here, from the source, and each
 * is shown red on its own break.
 *
 * ## The six clauses
 *
 *   1  NOTHING UNDER src/ RUNS A PATH UNDER THE SHARED FOLDER OR THE HUB.
 *      Read with the parser over every file that names the folder or the hub:
 *      a path built from `SHARED_FOLDER_NAME`, the text `.tortie-shared`, the
 *      hubs' or the member caches' folder (`'sharing', 'hubs'` and `'sharing',
 *      'folders'`), or a function of src/main/sharing/ that answers one, is
 *      followed through the file's own declarations, assignments, fields and
 *      local calls; and it is never the PROGRAM of a child_process start
 *      (`spawn`, `execFile`, `fork`, their sync forms and a promisified one),
 *      of `utilityProcess.fork`, of a node-pty spawn or of `runGuarded`; never
 *      any argument of a shell start (`exec`, `execSync`, a shell with `-c`,
 *      `shell: true`), which is where a `.` or a `source` would ride, nor of a
 *      program that runs the file it is handed (a shell, an interpreter,
 *      `open`, this very Node); never an argument of ANY start when it is a
 *      path under the shared folder (a git pointed into it reads a `.git` a
 *      peer could have written there); never the specifier of `require(` or
 *      `import(`; never a path handed to
 *      `shell.openPath` or `openExternal`; never in the argv of a tmux create
 *      or command (`createSession`'s `argv`, `execTmux`); and git never runs
 *      INSIDE the shared folder (`runGit(` and a start's `cwd`), because a
 *      folder a peer wrote can carry its own `.git` (attack-hub). And no file
 *      under src/main/sharing/ imports `node:child_process` or `node-pty` or
 *      names `utilityProcess`: the domain starts git only through `runGit` and
 *      a clone only through the project's own engine. Since his ruling of
 *      2026-12-04 a module reached by `import(`, `require(` or a re-export is
 *      imported as surely as by an import declaration: held or destructured,
 *      its starters are read as a static import's are, and in such a file a
 *      starter is read by its own name wherever it is called; a starter renamed
 *      by a declaration starts what it names; `new Worker(` handed a path under
 *      the folder or the hub is a start, and the domain imports no
 *      `node:worker_threads`; and an opener is any `openPath(` or
 *      `openExternal(` whose receiver is electron's `shell`, however reached.
 *   2  THE HUB'S GIT (D3). In src/main/sharing/hub.ts, `HUB_GIT_ARGS` is
 *      exactly D3's head in order (no pager, `core.hooksPath=/dev/null`,
 *      `core.fsmonitor=false`, no gc, no maintenance, no line endings, no
 *      signing, Tortie's own name), `HUB_GIT_VERBS` exactly D3's ten
 *      plumbing verbs, every `runGit(` call's argument list begins
 *      `...HUB_GIT_ARGS` and names its verb as one of the ten (a literal, or a
 *      parameter its function refuses unless the list holds it, first), every
 *      call of a wrapper names one of the ten as a literal, no string in the
 *      file is a verb D3 refuses (`fetch`, `clone`, `push`, `bundle`,
 *      `index-pack`, `unpack-objects`, `receive-pack`, `upload-pack`,
 *      `checkout`, `add`, `commit`, `gc`), and the file starts nothing itself.
 *   3  A KEY IS NEVER AN ARGUMENT (D27). In src/main/tmux/sessions.ts, what a
 *      create's `secretEnv` holds never reaches an argv: not `args` (its
 *      initializer, a push, an unshift, a splice), not the first argument of
 *      `execTmux(`, not a template or a string join, not a log call; its
 *      names may (`Object.keys(`), for `update-environment` and the clean-up.
 *      Every call of `builderKeysEnvFor(` outside its module binds ONE name,
 *      used only as the `secretEnv` of a `createSession(` (the create and the
 *      restore, once each), never an argument, a log line or a store.
 *      In src/main/machines/exec-plane.ts the function that composes the tmux
 *      command refuses `options.env` and `options.noStart` for a remote context
 *      with a throw BEFORE its `tmuxCommand(` call, and in
 *      src/main/machines/context.ts `tmuxCommand`'s remote arm refuses
 *      `noStart` with a throw before it composes.
 *   4  NO ENVIRONMENT WRITE AND NO VALUE LOGGED. Under src/main/sharing/, in
 *      src/main/credentials/builder-keys.ts and in src/main/machines/
 *      exec-plane.ts: no assignment, compound assignment, `delete`,
 *      `Object.assign(` or `Reflect.set(` reaches `process.env` (or an alias of
 *      it), and no log call (`<…log…>.info|warn|error|debug|log(`, `console.`)
 *      names `value`, `values`, `secret`, `sealed` or `plain` in its arguments.
 *   5  THE ONE DOOR TO THE DISK (D2 whole, his ruling (a) of 2026-12-03, the
 *      third fix round). (5a) No production file under src/main/sharing/ but
 *      src/main/sharing/disk.ts names `fs` in any spelling (`node:fs`, `fs`,
 *      their `/promises`, `original-fs`, `graceful-fs`, `fs-extra`), by an
 *      import, a re-export, `import x = require(…)`, `require(` or `import(`,
 *      nor reaches another domain's file call (FS_HELPER_NAMES) by an import, a
 *      member, a destructuring or an element access; and since his
 *      ruling of 2026-12-04 none of the ways round a named import: `node:module`
 *      or `createRequire`, `node:vm`, an `import(` or `require(` of a name not
 *      written as a string, a require through a receiver or handed on as a
 *      value, `.binding(`, `._linkedBinding(`, `.dlopen(` or
 *      `.getBuiltinModule(` by any receiver or by element access, `eval(`,
 *      `Function(` or `new Function(`; and every file of the domain, the door
 *      included, takes only `app` and the `IpcMain` type from electron, by a
 *      named import, because electron's own file calls (`shell.trashItem`,
 *      `net.fetch` of a file URL) reach the disk past the door. (5b) Every
 *      `openSync(` in the door carries `O_NOFOLLOW_ANY`, declared as macOS's
 *      0x20000000. (5c) The working directory moves only in the pinned window,
 *      after a link-free open, proved by device and inode before any call and
 *      put back in a `finally`. (5d) Every call by name is a window's, over a
 *      name it checked as one component, or one of the door's own named few.
 *      (5e) The removal off main's thread names `node:fs/promises` only in its
 *      helpers, after its trash check. (5f) A folder taken away leaves the
 *      project only by a rename into the trash. (5g, Phase 382, build/p382/
 *      SPEC.md D7, D10, §8.5) The three calls that read a shared project's
 *      folder for another Mac, `holdFolder`, `sameFolder` and `readShownAt`,
 *      each open by their place's REAL path (`<place>.real`, or a `join(` that
 *      begins with it), never a path a caller built; `sameFolder` and
 *      `readShownAt` close their descriptor in a `finally`, and `holdFolder`
 *      closes it in the catch of a failed `fstat` and in its `release`, which
 *      every caller under src/main/sharing/ asks in a `finally`;
 *      `readShownAt` opens with `O_NONBLOCK` and asks `fstatSync` and
 *      `isFile()` before its first `readSync`, so a FIFO never holds main; and
 *      no file of the domain calls one of the three unless the door declares
 *      it.
 *      WHAT IT CANNOT READ, stated by his ruling of 2026-12-04: it reads the
 *      TypeScript of `.ts` and `.tsx` files under src/ outside `__tests__`, by
 *      the shape of each expression, so code run from a string by a route it
 *      does not name (`(0, eval)(…)`, `globalThis.eval`, a function's
 *      `.constructor`, a `Worker` with `eval: true`, `node:inspector`),
 *      reflection (`module[k]`, `Reflect.get(process, …)`,
 *      `module.constructor._load`), a writer it does not name (`v8`'s heap
 *      snapshot, `process.report`, an SQLite driver, another domain's file
 *      helper beyond the eight named), and a `.mts` or `.cjs` file or one under
 *      `__tests__` that production code imports, all pass. The shipping door
 *      itself is proved by its rows and the chaos attack, never by this gate.
 *   6  THE COMMAND'S TEXT (D8). `SHARED_COMMAND_TEXT` in
 *      src/main/sharing/command.ts, its substitutions resolved from the file's
 *      own constants (any other substitution is a finding, because a value this
 *      gate cannot read could hide anything), lexed as POSIX sh (quotes,
 *      command and arithmetic substitution, `case` patterns, redirections, and
 *      a `sh -c` string lexed again): no word in command position is `git`,
 *      `curl`, `wget`, `eval`, `source` or `.`, also behind `command`,
 *      `exec`, `env`, `builtin`, `nohup` or `xargs`.
 *
 * ## How it is proved
 *
 * FIXTURES FIRST (`build/shared-folder-fixtures/clause-<n>.fixtures`, one file
 * a clause): each fixture is a small set of files laid over the tree, with the
 * clause it is for and whether it must read red or green; the readers are
 * believed only once every fixture behaves (at least thirty, and every
 * clause has both kinds). Then the TREE. Then ONE-CLAUSE ABLATIONS of the
 * live tree, in memory (nothing is written): each breaks one clause in a
 * shipping file and must read red on exactly its clause, beside a CONTROL per
 * file, a comment planted, which must leave every clause green. A missing file
 * a clause needs is a finding by name, never a pass.
 *
 *   node build/assert-shared-folder.mjs                  the gate
 *   node build/assert-shared-folder.mjs --root <dir>     a verifier's copy of the tree
 *   node build/assert-shared-folder.mjs --list           the clauses, and nothing run
 *   node build/assert-shared-folder.mjs --explain        what the readers see on this tree:
 *       the functions of src/main/sharing/ clause 1 found to answer a path of
 *       the folder or the hub, the files whose starts it reads, and the words
 *       clause 6 reads in command position of the command's text
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const TAG = '[gate:sharedfolder]';
const started = Date.now();

function argValue(flag) {
  const at = process.argv.indexOf(flag);
  return at === -1 ? null : (process.argv[at + 1] ?? null);
}
const ROOT = resolve(argValue('--root') ?? join(dirname(fileURLToPath(import.meta.url)), '..'));
const FIXTURES_DIR = join(ROOT, 'build', 'shared-folder-fixtures');

const CLAUSES = [
  ['1', 'nothing under src/ runs a path under the shared folder or the hub, and git never runs inside the folder'],
  ['2', 'every git call of the hub begins HUB_GIT_ARGS and names one of D3’s ten verbs'],
  ['3', 'a builder key never reaches an argv, and the exec plane refuses one for another machine before composing'],
  ['4', 'no process.env write and no log call naming value, values, secret, sealed or plain'],
  ['5', 'every file call of the sharing domain goes through disk.ts, which opens with O_NOFOLLOW_ANY, calls by name only in its pinned window and takes a folder away only into its trash'],
  ['6', 'the command’s text holds no git, curl, wget, eval, source or . in command position']
];

if (process.argv.includes('--list')) {
  for (const [id, title] of CLAUSES) process.stdout.write(`clause ${id}  ${title}\n`);
  process.exit(0);
}

// ---------------------------------------------------------------------------
// The files
// ---------------------------------------------------------------------------

const FILES = Object.freeze({
  sharing: 'src/main/sharing/',
  hub: 'src/main/sharing/hub.ts',
  folder: 'src/main/sharing/folder.ts',
  disk: 'src/main/sharing/disk.ts',
  command: 'src/main/sharing/command.ts',
  sessions: 'src/main/tmux/sessions.ts',
  execPlane: 'src/main/machines/exec-plane.ts',
  context: 'src/main/machines/context.ts',
  builderKeys: 'src/main/credentials/builder-keys.ts',
  // Phase 382 (build/p382/SPEC.md §8.5): the owner's files door and its git.
  filesDoor: 'src/main/sharing/files-door.ts',
  filesGit: 'src/main/sharing/files-git.ts'
});

/** Every production source under src/, as `rel → text`: no test, no dot folder. */
function loadTree(root) {
  const tree = new Map();
  const walk = (dir) => {
    if (!existsSync(dir)) return;
    for (const name of readdirSync(dir)) {
      if (name.startsWith('.')) continue;
      const path = join(dir, name);
      if (statSync(path).isDirectory()) {
        if (name === '__tests__' || name === 'node_modules') continue;
        walk(path);
        continue;
      }
      if (!/\.tsx?$/.test(name) || /\.test\.tsx?$/.test(name)) continue;
      tree.set(relative(root, path).split('\\').join('/'), readFileSync(path, 'utf8'));
    }
  };
  walk(join(root, 'src'));
  return tree;
}

// ---------------------------------------------------------------------------
// The parser
// ---------------------------------------------------------------------------

const parsed = new Map();
/** The parsed file, cached per path and text, so a world that changed one file parses one file. */
function sfOf(rel, text) {
  let versions = parsed.get(rel);
  if (versions === undefined) {
    versions = [];
    parsed.set(rel, versions);
  }
  const hit = versions.find((v) => v.text === text);
  if (hit !== undefined) return hit.sf;
  const sf = ts.createSourceFile(rel, text, ts.ScriptTarget.Latest, true, rel.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  versions.push({ text, sf });
  return sf;
}

const nodesCache = new WeakMap();
/** Every node under `root`, itself first; a whole file's list is kept, since the many worlds below share most files. */
function nodesOf(root) {
  if (ts.isSourceFile(root) && nodesCache.has(root)) return nodesCache.get(root);
  const out = [];
  const visit = (n) => {
    out.push(n);
    ts.forEachChild(n, visit);
  };
  visit(root);
  if (ts.isSourceFile(root)) nodesCache.set(root, out);
  return out;
}

function where(rel, sf, node) {
  const { line } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
  return `${rel}:${String(line + 1)}`;
}

/** Parentheses, `as`, `!`, `satisfies` and type assertions taken off. */
function bare(e) {
  let x = e;
  while (
    x !== undefined &&
    (ts.isParenthesizedExpression(x) ||
      ts.isAsExpression(x) ||
      ts.isNonNullExpression(x) ||
      ts.isTypeAssertionExpression(x) ||
      (ts.isSatisfiesExpression?.(x) ?? false))
  ) {
    x = x.expression;
  }
  return x;
}

/** The name a call is made BY: `foo(` and `a.b.foo(` both answer `foo`. */
function calleeName(call) {
  const e = bare(call.expression);
  if (ts.isIdentifier(e)) return e.text;
  if (ts.isPropertyAccessExpression(e)) return e.name.text;
  return null;
}

/** The text of a call's receiver, `a.b` of `a.b.foo(`, or null for a bare call. */
function receiverText(call) {
  const e = bare(call.expression);
  return ts.isPropertyAccessExpression(e) ? e.expression.getText() : null;
}

const isFunctionLike = (n) =>
  ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n) || ts.isArrowFunction(n) || ts.isMethodDeclaration(n) || ts.isConstructorDeclaration(n) || ts.isGetAccessorDeclaration(n);

/** The innermost function-like node holding `node`, or null. */
function enclosingFunction(node) {
  for (let p = node.parent; p !== undefined; p = p.parent) if (isFunctionLike(p)) return p;
  return null;
}

/** The name a function-like node is known by in its file: a declaration, a method, or the const it initializes. */
function functionNameOf(fn) {
  if ((ts.isFunctionDeclaration(fn) || ts.isMethodDeclaration(fn) || ts.isGetAccessorDeclaration(fn)) && fn.name !== undefined) return fn.name.getText();
  if ((ts.isArrowFunction(fn) || ts.isFunctionExpression(fn)) && fn.parent !== undefined && ts.isVariableDeclaration(fn.parent) && ts.isIdentifier(fn.parent.name)) return fn.parent.name.text;
  return null;
}

/** The string a literal or a template with no substitution holds, or null. */
function stringOf(e) {
  const b = bare(e);
  if (b === undefined) return null;
  if (ts.isStringLiteral(b) || ts.isNoSubstitutionTemplateLiteral(b)) return b.text;
  return null;
}

/** Every binding name a declaration's name introduces (destructuring included). */
function bindingNames(name) {
  if (ts.isIdentifier(name)) return [name.text];
  const out = [];
  for (const el of name.elements ?? []) {
    if (ts.isOmittedExpression(el)) continue;
    out.push(...bindingNames(el.name));
  }
  return out;
}

const LOG_METHODS = new Set(['info', 'warn', 'error', 'debug', 'log', 'trace', 'verbose', 'silly']);
/** A log call: `<x>.info(` on a receiver whose text says log or console, or `getLog(…).info(`. */
function isLogCall(call) {
  const e = bare(call.expression);
  if (!ts.isPropertyAccessExpression(e) || !LOG_METHODS.has(e.name.text)) return false;
  const recv = bare(e.expression);
  if (ts.isCallExpression(recv) && calleeName(recv) === 'getLog') return true;
  const text = recv.getText();
  return /log/i.test(text) || text === 'console';
}

// ---------------------------------------------------------------------------
// Clause 1: nothing runs from the folder or the hub
// ---------------------------------------------------------------------------

const CHILD_PROCESS_SPECS = new Set(['node:child_process', 'child_process']);
const PTY_SPECS = new Set(['node-pty', '@homebridge/node-pty-prebuilt-multiarch']);
/** A Worker runs the file it is handed (his ruling of 2026-12-04: the gate's second independent check). */
const WORKER_SPECS = new Set(['node:worker_threads', 'worker_threads']);
/** child_process's starters, by the argument that names what runs. */
const PROGRAM_STARTERS = new Set(['spawn', 'spawnSync', 'execFile', 'execFileSync', 'fork']);
const SHELL_STARTERS = new Set(['exec', 'execSync']);
const SHELLS = new Set(['sh', 'bash', 'dash', 'zsh', 'ksh', '/bin/sh', '/bin/bash', '/bin/dash', '/bin/zsh', '/bin/ksh', '/usr/bin/env']);

/** A seed of the FOLDER kind or the HUB kind in one expression's own text, or null. */
function seedKindOf(node) {
  if (ts.isIdentifier(node) && node.text === 'SHARED_FOLDER_NAME') return 'folder';
  if ((ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) && node.text.includes('.tortie-shared')) return 'folder';
  if (ts.isCallExpression(node)) {
    const words = node.arguments.map((a) => stringOf(a));
    const at = words.indexOf('sharing');
    if (at !== -1 && words[at + 1] === 'hubs') return 'hub';
    if (at !== -1 && words[at + 1] === 'folders') return 'folder';
  }
  return null;
}

// ---- A small binder: which declaration an identifier names ----------------

/** Every identifier a declaration's name binds (destructuring included). */
function bindingIdentifiers(name) {
  if (ts.isIdentifier(name)) return [name];
  const out = [];
  for (const el of name.elements ?? []) {
    if (ts.isOmittedExpression(el)) continue;
    out.push(...bindingIdentifiers(el.name));
  }
  return out;
}

const scopeCache = new WeakMap();
/** The names a scope node declares directly, as `name → the declaring identifier`, or null for a node that is no scope. */
function declarationsOf(scope) {
  if (scopeCache.has(scope)) return scopeCache.get(scope);
  let m = null;
  const add = (id) => {
    if (!m.has(id.text)) m.set(id.text, id);
  };
  const addStatements = (statements) => {
    for (const st of statements) {
      if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) for (const id of bindingIdentifiers(d.name)) add(id);
      else if ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st)) && st.name !== undefined) add(st.name);
      else if (ts.isImportDeclaration(st) && st.importClause !== undefined) {
        const c = st.importClause;
        if (c.name !== undefined) add(c.name);
        if (c.namedBindings !== undefined && ts.isNamespaceImport(c.namedBindings)) add(c.namedBindings.name);
        if (c.namedBindings !== undefined && ts.isNamedImports(c.namedBindings)) for (const el of c.namedBindings.elements) add(el.name);
      }
    }
  };
  if (ts.isSourceFile(scope) || ts.isBlock(scope) || ts.isModuleBlock(scope)) {
    m = new Map();
    addStatements(scope.statements);
  } else if (ts.isCaseBlock(scope)) {
    m = new Map();
    for (const c of scope.clauses) addStatements(c.statements);
  } else if (isFunctionLike(scope)) {
    m = new Map();
    for (const p of scope.parameters) for (const id of bindingIdentifiers(p.name)) add(id);
    if (ts.isFunctionExpression(scope) && scope.name !== undefined) add(scope.name);
  } else if ((ts.isForStatement(scope) || ts.isForOfStatement(scope) || ts.isForInStatement(scope)) && scope.initializer !== undefined && ts.isVariableDeclarationList(scope.initializer)) {
    m = new Map();
    for (const d of scope.initializer.declarations) for (const id of bindingIdentifiers(d.name)) add(id);
  } else if (ts.isCatchClause(scope) && scope.variableDeclaration !== undefined) {
    m = new Map();
    for (const id of bindingIdentifiers(scope.variableDeclaration.name)) add(id);
  }
  scopeCache.set(scope, m);
  return m;
}

/** The identifier that declares the name this identifier reads, walking out through its scopes, or null (a global). */
function declOf(ident) {
  for (let p = ident.parent; p !== undefined; p = p.parent) {
    const m = declarationsOf(p);
    if (m !== null && m.has(ident.text)) return m.get(ident.text);
  }
  return null;
}

/** Is this identifier a READ of a name (not a member name, a key, or a label)? */
function isReference(id) {
  const p = id.parent;
  if (p === undefined) return false;
  if (ts.isPropertyAccessExpression(p) && p.name === id) return false;
  if ((ts.isPropertyAssignment(p) || ts.isMethodDeclaration(p) || ts.isPropertyDeclaration(p) || ts.isGetAccessorDeclaration(p) || ts.isPropertySignature(p)) && p.name === id) return false;
  if ((ts.isImportSpecifier(p) || ts.isExportSpecifier(p)) && p.propertyName === id) return false;
  if (ts.isLabeledStatement(p) || ts.isBreakOrContinueStatement(p)) return false;
  return true;
}

/** The function node a callee identifier declares, when it is a function of this file, or null. */
function localFunctionOf(decl) {
  const p = decl?.parent;
  if (p === undefined) return null;
  if (ts.isFunctionDeclaration(p) && p.name === decl) return p;
  if (ts.isVariableDeclaration(p) && p.name === decl && p.initializer !== undefined) {
    const init = bare(p.initializer);
    if (ts.isArrowFunction(init) || ts.isFunctionExpression(init)) return init;
  }
  return null;
}

/** The name an import binding brings in from its module, or null for a declaration that is no import. */
function importedNameOf(decl) {
  const p = decl?.parent;
  if (p !== undefined && ts.isImportSpecifier(p)) return (p.propertyName ?? p.name).text;
  return null;
}

const strongest = (a, b) => (a === 'folder' || b === 'folder' ? 'folder' : (a ?? b));

const taintCache = new Map();
/**
 * The taint of one file: which declarations, fields and local functions carry
 * a path of the folder or the hub. A name is followed to the declaration it
 * reads (a parameter of one function is never another's namesake), a field by
 * its name, a local function through what it returns and what it is handed.
 * `folderFns` and `hubFns` are the functions of src/main/sharing/ found to
 * answer such a path, by the name an import brings them in under.
 */
function taintOf(sf, folderFns, hubFns) {
  const key = `${sf.fileName}\u0000${sf.text.length}\u0000${[...folderFns].sort().join(',')}\u0000${[...hubFns].sort().join(',')}`;
  const cached = taintCache.get(key);
  if (cached !== undefined && cached.sf === sf) return cached.result;
  const decls = new Map(); // declaring identifier → kind
  const fields = new Map(); // this.<field> → kind
  const fnKinds = new Map(); // function node → kind of what it returns
  const all = nodesOf(sf);
  const methodsByName = new Map();
  for (const n of all) if (ts.isMethodDeclaration(n) && n.name !== undefined && !methodsByName.has(n.name.getText())) methodsByName.set(n.name.getText(), n);
  const calleeFunction = (call) => {
    const e = bare(call.expression);
    if (ts.isIdentifier(e)) return localFunctionOf(declOf(e));
    if (ts.isPropertyAccessExpression(e) && e.expression.kind === ts.SyntaxKind.ThisKeyword) return methodsByName.get(e.name.text) ?? null;
    return null;
  };
  const kindOfExpr = (expr) => {
    if (expr === undefined || expr === null) return null;
    let kind = null;
    const visit = (n) => {
      if (kind === 'folder') return;
      kind = strongest(kind, seedKindOf(n));
      if (ts.isIdentifier(n) && isReference(n)) {
        const d = declOf(n);
        if (d !== null && decls.has(d)) kind = strongest(kind, decls.get(d));
        if (ts.isShorthandPropertyAssignment(n.parent) && d !== null && decls.has(d)) kind = strongest(kind, decls.get(d));
      }
      if (ts.isPropertyAccessExpression(n) && n.expression.kind === ts.SyntaxKind.ThisKeyword && fields.has(n.name.text)) kind = strongest(kind, fields.get(n.name.text));
      if (ts.isCallExpression(n)) {
        const fn = calleeFunction(n);
        if (fn !== null && fnKinds.has(fn)) kind = strongest(kind, fnKinds.get(fn));
        const e = bare(n.expression);
        const imported = ts.isIdentifier(e) ? importedNameOf(declOf(e)) : ts.isPropertyAccessExpression(e) && e.expression.kind !== ts.SyntaxKind.ThisKeyword ? e.name.text : null;
        if (imported !== null) kind = strongest(kind, folderFns.has(imported) ? 'folder' : hubFns.has(imported) ? 'hub' : null);
      }
      // A function's own body is not its value: a closure is not a path.
      if (n !== expr && isFunctionLike(n)) return;
      ts.forEachChild(n, visit);
    };
    visit(expr);
    return kind;
  };
  const mark = (map, k, kind) => {
    if (kind === null) return false;
    const was = map.get(k);
    if (was === 'folder' || was === kind) return false;
    map.set(k, strongest(was ?? null, kind));
    return true;
  };
  for (let round = 0; round < 12; round += 1) {
    let moved = false;
    for (const n of all) {
      if (ts.isVariableDeclaration(n) && n.initializer !== undefined) {
        const k = kindOfExpr(n.initializer);
        if (k !== null) for (const id of bindingIdentifiers(n.name)) moved = mark(decls, id, k) || moved;
      } else if ((ts.isForOfStatement(n) || ts.isForInStatement(n)) && ts.isVariableDeclarationList(n.initializer)) {
        const k = kindOfExpr(n.expression);
        if (k !== null) for (const d of n.initializer.declarations) for (const id of bindingIdentifiers(d.name)) moved = mark(decls, id, k) || moved;
      } else if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
        const k = kindOfExpr(n.right);
        const left = bare(n.left);
        if (k !== null && ts.isIdentifier(left)) {
          const d = declOf(left);
          if (d !== null) moved = mark(decls, d, k) || moved;
        } else if (k !== null && ts.isPropertyAccessExpression(left) && left.expression.kind === ts.SyntaxKind.ThisKeyword) {
          moved = mark(fields, left.name.text, k) || moved;
        }
      } else if (ts.isPropertyDeclaration(n) && n.initializer !== undefined && n.name !== undefined) {
        moved = mark(fields, n.name.getText(), kindOfExpr(n.initializer)) || moved;
      } else if (ts.isCallExpression(n)) {
        const fn = calleeFunction(n);
        if (fn !== null) {
          n.arguments.forEach((arg, i) => {
            const p = fn.parameters?.[i];
            const k = p === undefined ? null : kindOfExpr(arg);
            if (k !== null) for (const id of bindingIdentifiers(p.name)) moved = mark(decls, id, k) || moved;
          });
        }
      } else if (ts.isReturnStatement(n) && n.expression !== undefined) {
        const fn = enclosingFunction(n);
        if (fn !== null) moved = mark(fnKinds, fn, kindOfExpr(n.expression)) || moved;
      } else if (ts.isArrowFunction(n) && !ts.isBlock(n.body)) {
        moved = mark(fnKinds, n, kindOfExpr(n.body)) || moved;
      }
    }
    if (!moved) break;
  }
  // The names of this file's functions, by what they return, for the exports the tree reads.
  const fns = new Map();
  for (const [fn, kind] of fnKinds) {
    const name = functionNameOf(fn);
    if (name !== null) fns.set(name, kind);
  }
  const result = { kindOfExpr, decls, fields, fns };
  taintCache.set(key, { sf, result });
  return result;
}

const pathFunctionsCache = new Map();
/** The functions src/main/sharing/ exports that answer a path of the folder or the hub, by name, across the tree. */
function sharingPathFunctions(tree) {
  const files = [...tree.entries()].filter(([rel]) => rel.startsWith(FILES.sharing));
  const key = files.map(([rel, text]) => `${rel}:${String(text.length)}:${text.slice(0, 64)}:${text.slice(-64)}`).join('|');
  const cached = pathFunctionsCache.get(key);
  if (cached !== undefined && cached.files.every(([rel, text], i) => files[i][0] === rel && files[i][1] === text)) return cached.result;
  const folderFns = new Set();
  const hubFns = new Set();
  const exportedNames = new Map();
  for (const [rel, text] of files) {
    const sf = sfOf(rel, text);
    const names = new Set();
    for (const n of sf.statements) {
      if (!n.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
      if (ts.isFunctionDeclaration(n) && n.name !== undefined) names.add(n.name.text);
      if (ts.isVariableStatement(n)) for (const d of n.declarationList.declarations) if (ts.isIdentifier(d.name)) names.add(d.name.text);
    }
    exportedNames.set(rel, names);
  }
  for (let round = 0; round < 6; round += 1) {
    let moved = false;
    for (const [rel, text] of files) {
      const sf = sfOf(rel, text);
      const t = taintOf(sf, folderFns, hubFns);
      for (const [name, kind] of t.fns) {
        if (!exportedNames.get(rel).has(name)) continue;
        const set = kind === 'folder' ? folderFns : hubFns;
        if (!set.has(name)) {
          set.add(name);
          moved = true;
        }
      }
    }
    if (!moved) break;
  }
  const result = { folderFns, hubFns };
  pathFunctionsCache.set(key, { files, result });
  return result;
}

const startersCache = new WeakMap();
/** The local names one file binds to the process starters, the shells, require and the openers. */
function startersOf(sf) {
  if (startersCache.has(sf)) return startersCache.get(sf);
  const found = startersOfUncached(sf);
  startersCache.set(sf, found);
  return found;
}
function startersOfUncached(sf) {
  const program = new Set(['runGuarded']);
  const shell = new Set();
  const namespaces = new Set();
  const ptyNamespaces = new Set();
  const openers = new Set();
  let importsChildProcess = false;
  let importsPty = false;
  let namesUtilityProcess = false;
  for (const n of sf.statements) {
    if (!ts.isImportDeclaration(n) || !ts.isStringLiteral(n.moduleSpecifier)) continue;
    const spec = n.moduleSpecifier.text;
    const clause = n.importClause;
    if (clause === undefined) continue;
    if (CHILD_PROCESS_SPECS.has(spec)) {
      importsChildProcess = true;
      if (clause.name !== undefined) namespaces.add(clause.name.text);
      const bindings = clause.namedBindings;
      if (bindings !== undefined && ts.isNamespaceImport(bindings)) namespaces.add(bindings.name.text);
      if (bindings !== undefined && ts.isNamedImports(bindings)) {
        for (const el of bindings.elements) {
          const original = (el.propertyName ?? el.name).text;
          if (PROGRAM_STARTERS.has(original)) program.add(el.name.text);
          if (SHELL_STARTERS.has(original)) shell.add(el.name.text);
        }
      }
    }
    if (PTY_SPECS.has(spec)) {
      importsPty = true;
      if (clause.name !== undefined) ptyNamespaces.add(clause.name.text);
      const bindings = clause.namedBindings;
      if (bindings !== undefined && ts.isNamespaceImport(bindings)) ptyNamespaces.add(bindings.name.text);
      if (bindings !== undefined && ts.isNamedImports(bindings)) for (const el of bindings.elements) if ((el.propertyName ?? el.name).text === 'spawn') program.add(el.name.text);
    }
    if (spec === 'electron' && clause.namedBindings !== undefined && ts.isNamedImports(clause.namedBindings)) {
      for (const el of clause.namedBindings.elements) {
        const original = (el.propertyName ?? el.name).text;
        if (original === 'utilityProcess') namesUtilityProcess = true;
        if (original === 'shell') openers.add(el.name.text);
      }
    }
  }
  // Since his ruling of 2026-12-04 (the independent check of the third reverify's gate fix): child_process and node-pty
  // reached by a `require(`, an `import(` or a re-export count as imported; a module held or destructured from one is
  // read as a static import's bindings are; and in such a file a starter is also read BY ITS NAME wherever it is
  // called, so `(await import('node:child_process')).execFile(…)` is a start.
  let byName = false;
  let importsWorker = false;
  for (const n of nodesOf(sf)) {
    const wspec = specifierOf(n);
    if (wspec !== null && WORKER_SPECS.has(wspec)) importsWorker = true;
    if (ts.isImportDeclaration(n)) continue;
    const spec = wspec;
    if (spec === null) continue;
    if (CHILD_PROCESS_SPECS.has(spec)) {
      importsChildProcess = true;
      byName = true;
    }
    if (PTY_SPECS.has(spec)) {
      importsPty = true;
      byName = true;
    }
  }
  for (const n of nodesOf(sf)) {
    if (!ts.isVariableDeclaration(n) || n.initializer === undefined) continue;
    let init = bare(n.initializer);
    while (init !== undefined && ts.isAwaitExpression(init)) init = bare(init.expression);
    if (init === undefined || !ts.isCallExpression(init)) continue;
    const spec = specifierOf(init);
    const child = spec !== null && CHILD_PROCESS_SPECS.has(spec);
    const pty = spec !== null && PTY_SPECS.has(spec);
    if (!child && !pty) continue;
    if (ts.isIdentifier(n.name)) (child ? namespaces : ptyNamespaces).add(n.name.text);
    else if (ts.isObjectBindingPattern(n.name)) {
      for (const el of n.name.elements) {
        if (!ts.isIdentifier(el.name)) continue;
        const original = el.propertyName !== undefined ? el.propertyName.getText() : el.name.text;
        if (child && PROGRAM_STARTERS.has(original)) program.add(el.name.text);
        if (child && SHELL_STARTERS.has(original)) shell.add(el.name.text);
        if (pty && original === 'spawn') program.add(el.name.text);
      }
    }
  }
  if (byName) {
    for (const w of PROGRAM_STARTERS) program.add(w);
    for (const w of SHELL_STARTERS) shell.add(w);
  }
  // A starter renamed by a declaration (`const run = execFileSync`, `const run = cp.execFile`,
  // `const run = require('node:child_process').execFileSync`) starts what it names; read to a fixpoint.
  for (let pass = 0; pass < 4; pass += 1) {
    let grew = false;
    for (const n of nodesOf(sf)) {
      if (!ts.isVariableDeclaration(n) || !ts.isIdentifier(n.name) || n.initializer === undefined) continue;
      const local = n.name.text;
      if (program.has(local) || shell.has(local)) continue;
      const init = bare(n.initializer);
      let kind = null;
      if (ts.isIdentifier(init)) kind = program.has(init.text) ? 'program' : shell.has(init.text) ? 'shell' : null;
      else if (ts.isPropertyAccessExpression(init)) {
        let recv = bare(init.expression);
        while (recv !== undefined && ts.isAwaitExpression(recv)) recv = bare(recv.expression);
        const recvSpec = recv !== undefined && ts.isCallExpression(recv) ? specifierOf(recv) : null;
        const fromChild = (recv !== undefined && namespaces.has(recv.getText())) || (recvSpec !== null && CHILD_PROCESS_SPECS.has(recvSpec));
        const fromPty = (recv !== undefined && ptyNamespaces.has(recv.getText())) || (recvSpec !== null && PTY_SPECS.has(recvSpec));
        if (fromChild && PROGRAM_STARTERS.has(init.name.text)) kind = 'program';
        else if (fromChild && SHELL_STARTERS.has(init.name.text)) kind = 'shell';
        else if (fromPty && init.name.text === 'spawn') kind = 'program';
      }
      if (kind === 'program') program.add(local);
      if (kind === 'shell') shell.add(local);
      if (kind !== null) grew = true;
    }
    if (!grew) break;
  }
  // `const x = promisify(execFile)` starts what execFile starts.
  for (const n of nodesOf(sf)) {
    if (!ts.isVariableDeclaration(n) || !ts.isIdentifier(n.name) || n.initializer === undefined) continue;
    const init = bare(n.initializer);
    if (ts.isCallExpression(init) && calleeName(init) === 'promisify' && init.arguments.length === 1) {
      const arg = bare(init.arguments[0]);
      const argName = ts.isIdentifier(arg) ? arg.text : ts.isPropertyAccessExpression(arg) ? arg.name.text : null;
      if (argName !== null && (program.has(argName) || PROGRAM_STARTERS.has(argName))) program.add(n.name.text);
      if (argName !== null && (shell.has(argName) || SHELL_STARTERS.has(argName))) shell.add(n.name.text);
    }
  }
  if (/\butilityProcess\b/.test(sf.text) && nodesOf(sf).some((n) => ts.isIdentifier(n) && n.text === 'utilityProcess')) namesUtilityProcess = true;
  return { program, shell, namespaces, ptyNamespaces, openers, importsChildProcess, importsPty, namesUtilityProcess, byName, importsWorker };
}

/** What a start runs, by its call: 'program', 'shell', or null for a call that starts nothing. */
function startKindOf(call, s) {
  const e = bare(call.expression);
  if (ts.isIdentifier(e)) {
    if (s.program.has(e.text)) return 'program';
    if (s.shell.has(e.text)) return 'shell';
    return null;
  }
  if (!ts.isPropertyAccessExpression(e)) return null;
  const recv = bare(e.expression).getText();
  const name = e.name.text;
  if (s.namespaces.has(recv) && PROGRAM_STARTERS.has(name)) return 'program';
  if (s.namespaces.has(recv) && SHELL_STARTERS.has(name)) return 'shell';
  if (s.ptyNamespaces.has(recv) && name === 'spawn') return 'program';
  if (recv === 'utilityProcess' && name === 'fork') return 'program';
  if (s.byName && PROGRAM_STARTERS.has(name)) return 'program';
  if (s.byName && SHELL_STARTERS.has(name)) return 'shell';
  return null;
}

/** Programs that run the file they are handed: a shell, an interpreter, an opener. */
const INTERPRETERS = new Set([
  'sh', 'bash', 'dash', 'zsh', 'ksh', 'csh', 'tcsh', 'fish', 'env', 'node', 'python', 'python3', 'perl', 'ruby', 'osascript', 'open',
  '/bin/sh', '/bin/bash', '/bin/dash', '/bin/zsh', '/bin/ksh', '/bin/csh', '/bin/tcsh', '/usr/bin/env', '/usr/bin/osascript', '/usr/bin/open',
  '/usr/bin/python3', '/usr/bin/perl', '/usr/bin/ruby'
]);
/** Is a start's program one that runs the file it is handed (a literal one, or this very Node)? */
function runsWhatItIsHanded(call) {
  const program = call.arguments[0];
  if (program === undefined) return false;
  const literal = stringOf(program);
  if (literal !== null) return INTERPRETERS.has(literal);
  return bare(program).getText().replace(/\s+/g, '') === 'process.execPath';
}

/** Does this start's options say `shell: true`, or does its program name a shell with `-c`? */
function startsAShell(call) {
  const program = stringOf(call.arguments[0]);
  const list = bare(call.arguments[1]);
  if (program !== null && SHELLS.has(program) && list !== undefined && ts.isArrayLiteralExpression(list) && list.elements.some((el) => stringOf(el) === '-c')) return true;
  for (const arg of call.arguments) {
    const o = bare(arg);
    if (o === undefined || !ts.isObjectLiteralExpression(o)) continue;
    for (const p of o.properties) if (ts.isPropertyAssignment(p) && p.name.getText() === 'shell' && bare(p.initializer).kind !== ts.SyntaxKind.FalseKeyword) return true;
  }
  return false;
}

/** The `cwd` a start's options name, or undefined. */
function cwdOf(call) {
  for (const arg of call.arguments) {
    const o = bare(arg);
    if (o === undefined || !ts.isObjectLiteralExpression(o)) continue;
    for (const p of o.properties) {
      if (ts.isPropertyAssignment(p) && p.name.getText() === 'cwd') return p.initializer;
      if (ts.isShorthandPropertyAssignment(p) && p.name.text === 'cwd') return p.name;
    }
  }
  return undefined;
}

/** Whether a file's text names any of the words, kept per file while its text and the words stay the same. */
const prefilterCache = new Map();
function namesAny(rel, text, words, wordsKey) {
  const was = prefilterCache.get(rel);
  if (was !== undefined && was.text === text && was.wordsKey === wordsKey) return was.hit;
  const hit = words.some((w) => text.includes(w));
  prefilterCache.set(rel, { text, wordsKey, hit });
  return hit;
}

export function clause1(tree) {
  const f = [];
  const { folderFns, hubFns } = sharingPathFunctions(tree);
  const pathFnPattern = [...folderFns, ...hubFns].sort();
  const seedWords = ['SHARED_FOLDER_NAME', '.tortie-shared', "'hubs'", "'folders'", '"hubs"', '"folders"', ...pathFnPattern];
  const wordsKey = seedWords.join('\u0000');
  for (const [rel, text] of tree) {
    // (d) the domain itself starts nothing but through runGit and the clone engine.
    if (rel.startsWith(FILES.sharing)) {
      const sf = sfOf(rel, text);
      const s = startersOf(sf);
      if (s.importsChildProcess) f.push(`${rel} imports node:child_process; src/main/sharing/ starts git only through runGit and a clone only through the project's own engine, so nothing it holds can start a program by a path (build/p379/SPEC.md D3, D8, D22)`);
      if (s.importsPty) f.push(`${rel} imports node-pty; src/main/sharing/ opens no terminal of its own (D22)`);
      if (s.namesUtilityProcess) f.push(`${rel} names utilityProcess; src/main/sharing/ forks nothing (D22, D33)`);
      if (s.importsWorker) f.push(`${rel} imports node:worker_threads; src/main/sharing/ starts no worker, which runs the file it is handed (D22)`);
    }
    if (!namesAny(rel, text, seedWords, wordsKey)) continue;
    const sf = sfOf(rel, text);
    const s = startersOf(sf);
    const t = taintOf(sf, folderFns, hubFns);
    for (const n of nodesOf(sf)) {
      // `new Worker(<path>)` runs the file it is handed (his ruling of 2026-12-04).
      if (ts.isNewExpression(n)) {
        const ctor = bare(n.expression);
        const ctorName = ts.isIdentifier(ctor) ? ctor.text : ts.isPropertyAccessExpression(ctor) ? ctor.name.text : null;
        const arg = n.arguments?.[0];
        if (ctorName === 'Worker' && arg !== undefined) {
          const k = t.kindOfExpr(arg);
          if (k !== null) f.push(`${where(rel, sf, n)}: new Worker( is handed a file under the ${k === 'hub' ? 'hub' : 'shared folder'} (${arg.getText().slice(0, 80)}); Tortie runs nothing from the folder or the hub (refusal 1, D22)`);
        }
        continue;
      }
      if (!ts.isCallExpression(n)) continue;
      const kind = startKindOf(n, s);
      const callee = calleeName(n);
      const at = where(rel, sf, n);
      if (kind === 'program') {
        const k = t.kindOfExpr(n.arguments[0]);
        if (k !== null) f.push(`${at}: ${n.expression.getText()}( is handed a program under the ${k === 'hub' ? 'hub' : 'shared folder'} (${n.arguments[0].getText().slice(0, 80)}); Tortie runs nothing from the folder or the hub (refusal 1, D22)`);
        if (startsAShell(n) && n.arguments.slice(1).some((a) => t.kindOfExpr(a) !== null)) f.push(`${at}: a shell started by ${n.expression.getText()}( is handed a path under the shared folder or the hub, where a \`.\` or a \`source\` would run it (refusal 1, D22)`);
        else if (runsWhatItIsHanded(n) && n.arguments.slice(1).some((a) => t.kindOfExpr(a) !== null)) f.push(`${at}: ${n.arguments[0].getText().slice(0, 40)}, a program that runs the file it is handed, is handed a path under the shared folder or the hub (refusal 1, D22)`);
        else if (n.arguments.slice(1).some((a) => t.kindOfExpr(a) === 'folder')) f.push(`${at}: ${n.expression.getText()}( is handed a path under the shared folder as an argument; no program Tortie starts is pointed into a folder a peer wrote (refusal 1)`);
        const cwd = cwdOf(n);
        if (cwd !== undefined && t.kindOfExpr(cwd) === 'folder') f.push(`${at}: ${n.expression.getText()}( runs inside the shared folder (cwd ${cwd.getText().slice(0, 60)}), where a folder a peer wrote can carry its own .git or config (refusal 1)`);
      } else if (kind === 'shell') {
        const hit = n.arguments.find((a) => t.kindOfExpr(a) !== null);
        if (hit !== undefined) f.push(`${at}: the shell start ${n.expression.getText()}( is handed a path under the shared folder or the hub (${hit.getText().slice(0, 80)}); a \`.\`, a \`source\` or a bare path in it would run what a peer wrote (refusal 1, D22)`);
      }
      // require( and import( of a path under the folder or the hub.
      if ((ts.isIdentifier(n.expression) && n.expression.text === 'require') || n.expression.kind === ts.SyntaxKind.ImportKeyword) {
        const k = t.kindOfExpr(n.arguments[0]);
        if (k !== null) f.push(`${at}: ${n.expression.getText()}( loads a module under the ${k === 'hub' ? 'hub' : 'shared folder'} (${n.arguments[0]?.getText().slice(0, 80)}); no Tortie process loads a file a peer wrote (refusal 1, D22)`);
      }
      // shell.openPath / openExternal of such a path.
      if ((callee === 'openPath' || callee === 'openExternal') && (s.openers.has(receiverText(n) ?? '') || /(^|\.)shell$/.test((receiverText(n) ?? '').replace(/\s+/g, '')))) {
        const k = t.kindOfExpr(n.arguments[0]);
        if (k !== null) f.push(`${at}: ${n.expression.getText()}( opens a path under the ${k === 'hub' ? 'hub' : 'shared folder'}, which LaunchServices may run (refusal 1, D22)`);
      }
      // A tmux create's argv, or a tmux command's arguments.
      if (callee === 'createSession') {
        const o = bare(n.arguments[0]);
        if (o !== undefined && ts.isObjectLiteralExpression(o)) {
          for (const p of o.properties) {
            const name = ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p) ? p.name.getText() : null;
            if (name !== 'argv') continue;
            const value = ts.isPropertyAssignment(p) ? p.initializer : p.name;
            if (t.kindOfExpr(value) !== null) f.push(`${at}: a session is created to run a path under the shared folder or the hub (argv ${value.getText().slice(0, 80)}); Tortie starts a session's agent by its bare name and never from the folder (D20, D22)`);
          }
        }
      }
      if (callee === 'execTmux') {
        const hit = n.arguments.find((a) => t.kindOfExpr(a) !== null);
        if (hit !== undefined) f.push(`${at}: a tmux command is handed a path under the shared folder or the hub (${hit.getText().slice(0, 80)}); tmux would run it as a command (D22)`);
      }
      // git never runs inside the shared folder.
      if (callee === 'runGit' && t.kindOfExpr(n.arguments[0]) === 'folder') {
        f.push(`${at}: runGit( runs inside the shared folder (${n.arguments[0].getText().slice(0, 60)}); a folder a peer wrote can carry its own .git, and its hooks and config would run (refusal 1, attack-hub)`);
      }
    }
  }
  return f;
}

// ---------------------------------------------------------------------------
// Clause 2: the hub's git
// ---------------------------------------------------------------------------

/** D3's head, in order. */
export const D3_HEAD = Object.freeze([
  '--no-pager',
  '-c',
  'core.hooksPath=/dev/null',
  '-c',
  'core.fsmonitor=false',
  '-c',
  'gc.auto=0',
  '-c',
  'maintenance.auto=false',
  '-c',
  'core.autocrlf=false',
  '-c',
  'commit.gpgSign=false',
  '-c',
  'user.name=Tortie',
  '-c',
  'user.email=tortie@invalid'
]);
/** D3's ten plumbing verbs. */
export const D3_VERBS = Object.freeze(['init', 'hash-object', 'mktree', 'commit-tree', 'update-ref', 'rev-parse', 'ls-tree', 'cat-file', 'diff-tree', 'merge-base']);
/** The verbs D3 refuses by name. */
export const D3_NEVER = Object.freeze(['fetch', 'clone', 'push', 'bundle', 'index-pack', 'unpack-objects', 'receive-pack', 'upload-pack', 'checkout', 'add', 'commit', 'gc']);

/** A const's array literal of strings (through `Object.freeze(` and `as const`), or null. */
function constStrings(sf, name) {
  for (const n of nodesOf(sf)) {
    if (!ts.isVariableDeclaration(n) || !ts.isIdentifier(n.name) || n.name.text !== name || n.initializer === undefined) continue;
    let init = bare(n.initializer);
    if (ts.isCallExpression(init) && init.expression.getText() === 'Object.freeze' && init.arguments.length === 1) init = bare(init.arguments[0]);
    if (init === undefined || !ts.isArrayLiteralExpression(init)) return null;
    const out = init.elements.map((el) => stringOf(el));
    return out.every((s) => s !== null) ? out : null;
  }
  return undefined;
}

export function clause2(tree) {
  const f = [];
  const rel = FILES.hub;
  const text = tree.get(rel);
  if (text === undefined) return [`${rel} is missing, so the hub's git cannot be read (build/p379/SPEC.md D3); a gate that passed here would go green on the day the hub lost its head`];
  const sf = sfOf(rel, text);
  const head = constStrings(sf, 'HUB_GIT_ARGS');
  if (head === undefined) f.push(`${rel} declares no HUB_GIT_ARGS (D3)`);
  else if (head === null || JSON.stringify(head) !== JSON.stringify(D3_HEAD)) f.push(`${rel}: HUB_GIT_ARGS is ${JSON.stringify(head)}; it is exactly D3's head ${JSON.stringify(D3_HEAD)}, a frozen array of literals, so no global or repository setting runs a program (the hook path and fsmonitor) and nothing signs, collects or rewrites (D3)`);
  const verbs = constStrings(sf, 'HUB_GIT_VERBS');
  if (verbs === undefined) f.push(`${rel} declares no HUB_GIT_VERBS (D3)`);
  else if (verbs === null || JSON.stringify([...verbs].sort()) !== JSON.stringify([...D3_VERBS].sort())) f.push(`${rel}: HUB_GIT_VERBS is ${JSON.stringify(verbs)}; it is exactly D3's ten plumbing verbs ${JSON.stringify(D3_VERBS)} (D3)`);
  const allowed = new Set(D3_VERBS);
  // The functions that call runGit, and the wrappers around them, by name.
  const calls = nodesOf(sf).filter((n) => ts.isCallExpression(n));
  const runGits = calls.filter((c) => calleeName(c) === 'runGit');
  if (runGits.length === 0) f.push(`${rel} calls runGit( nowhere; the hub's git goes through runGit alone (D3)`);
  const wrappers = new Set();
  for (const c of runGits) {
    const at = where(rel, sf, c);
    const list = bare(c.arguments[1]);
    if (list === undefined || !ts.isArrayLiteralExpression(list)) {
      f.push(`${at}: runGit( is handed ${c.arguments[1]?.getText().slice(0, 60) ?? 'nothing'} rather than an array literal this gate can read; every hub call's arguments begin ...HUB_GIT_ARGS (D3)`);
      continue;
    }
    const first = list.elements[0];
    if (first === undefined || !ts.isSpreadElement(first) || bare(first.expression).getText() !== 'HUB_GIT_ARGS') f.push(`${at}: runGit('s arguments begin ${first?.getText().slice(0, 40) ?? 'nothing'}, not ...HUB_GIT_ARGS, so the hook path, fsmonitor and the rest of D3's head do not hold for it (D3)`);
    // The verb: the first element after the head that is not a --git-dir.
    const rest = list.elements.slice(1).filter((el) => !(ts.isTemplateExpression(bare(el)) && bare(el).head.text.startsWith('--git-dir=')) && !(stringOf(el)?.startsWith('--git-dir=') ?? false));
    const verb = rest[0];
    const literal = verb === undefined ? null : stringOf(verb);
    if (literal !== null) {
      if (!allowed.has(literal)) f.push(`${at}: runGit( runs the verb ${JSON.stringify(literal)}, outside D3's ten (D3)`);
      continue;
    }
    const fn = enclosingFunction(c);
    const v = verb === undefined ? null : bare(verb);
    const name = v !== null && v !== undefined && ts.isIdentifier(v) ? v.text : null;
    const params = fn?.parameters?.map((p) => p.name.getText()) ?? [];
    if (fn === null || name === null || !params.includes(name)) {
      f.push(`${at}: runGit('s verb is ${verb?.getText().slice(0, 40) ?? 'absent'}, neither one of D3's ten as a literal nor a parameter of its function this gate can follow (D3)`);
      continue;
    }
    const body = fn.body !== undefined && ts.isBlock(fn.body) ? fn.body.statements : [];
    const guard = body[0];
    const guardText = guard === undefined ? '' : guard.getText().replace(/\s+/g, '');
    const guarded =
      guard !== undefined &&
      ts.isIfStatement(guard) &&
      new RegExp(`^if\\(!\\(?\\(?HUB_GIT_VERBS(asreadonlystring\\[\\])?\\)?\\.includes\\(${name}\\)\\)?`).test(guardText) &&
      /return|throw/.test(guard.thenStatement.getText());
    if (!guarded) f.push(`${at}: the function around runGit( does not refuse a verb outside HUB_GIT_VERBS as its FIRST statement, so a caller could hand it any verb (D3)`);
    const fnName = functionNameOf(fn);
    if (fnName !== null) wrappers.add(fnName);
  }
  // Wrappers of wrappers: a method that hands its own first parameter on to a wrapper.
  for (let round = 0; round < 4; round += 1) {
    let moved = false;
    for (const n of nodesOf(sf)) {
      if (!isFunctionLike(n)) continue;
      const name = functionNameOf(n);
      const first = n.parameters?.[0]?.name.getText();
      if (name === null || wrappers.has(name) || first === undefined) continue;
      const hands = nodesOf(n).some((c) => ts.isCallExpression(c) && wrappers.has(calleeName(c) ?? '') && c.arguments[0] !== undefined && bare(c.arguments[0]).getText() === first);
      if (hands) {
        wrappers.add(name);
        moved = true;
      }
    }
    if (!moved) break;
  }
  for (const c of calls) {
    const name = calleeName(c);
    if (name === null || !wrappers.has(name) || name === 'runGit') continue;
    const fn = enclosingFunction(c);
    const fnName = fn === null ? null : functionNameOf(fn);
    const first = fn?.parameters?.[0]?.name.getText();
    if (fnName !== null && wrappers.has(fnName) && c.arguments[0] !== undefined && bare(c.arguments[0]).getText() === first) continue;
    const verb = stringOf(c.arguments[0]);
    if (verb === null || !allowed.has(verb)) f.push(`${where(rel, sf, c)}: ${c.expression.getText()}( names the verb ${c.arguments[0]?.getText().slice(0, 40) ?? 'nothing'}, which is not one of D3's ten as a literal (D3)`);
  }
  // No argument of a hub git call is a verb D3 refuses (a string elsewhere may
  // be a word git answers, as an object's type is `commit`), no string in the
  // file names a setting that runs a program, and the file starts nothing itself.
  const gitCalls = calls.filter((c) => calleeName(c) === 'runGit' || wrappers.has(calleeName(c) ?? ''));
  for (const c of gitCalls) {
    for (const n of nodesOf(c)) {
      if ((ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) && D3_NEVER.includes(n.text)) {
        f.push(`${where(rel, sf, n)}: a hub git call is handed ${JSON.stringify(n.text)}, a verb D3 refuses; no pack, fetch, push, checkout or commit from anyone ever runs in the hub (D3, attack-hub's delta bomb)`);
      }
    }
  }
  for (const n of nodesOf(sf)) {
    if (!(ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateHead(n) || ts.isTemplateMiddle(n) || ts.isTemplateTail(n))) continue;
    if (/--(?:upload-pack|receive-pack|exec)\b|core\.sshCommand|core\.pager|core\.editor|uploadpack\.|receive\.|alias\./.test(n.text)) f.push(`${where(rel, sf, n)}: the hub's file names ${JSON.stringify(n.text)}, a git setting or option that runs a program (D3)`);
  }
  const s = startersOf(sf);
  if (s.importsChildProcess || s.importsPty) f.push(`${rel} imports a process starter; the hub runs git through runGit alone (D3)`);
  return f;
}

// ---------------------------------------------------------------------------
// Clause 3: a key is never an argument
// ---------------------------------------------------------------------------

/** Is `node` inside an `Object.keys(…)` call's argument (names, never values)? */
function insideObjectKeys(node, stop) {
  for (let p = node.parent; p !== undefined && p !== stop; p = p.parent) {
    if (ts.isCallExpression(p) && p.expression.getText() === 'Object.keys') return true;
  }
  return false;
}

export function clause3(tree) {
  const f = [];
  const rel = FILES.sessions;
  const text = tree.get(rel);
  if (text === undefined) {
    f.push(`${rel} is missing, so a create's keys cannot be followed (D27)`);
  } else {
    const sf = sfOf(rel, text);
    const all = nodesOf(sf);
    // The functions that read a create's `.secretEnv`, and the names their answers bind.
    const readers = new Set();
    for (const n of all) {
      if (ts.isPropertyAccessExpression(n) && n.name.text === 'secretEnv') {
        const fn = enclosingFunction(n);
        const name = fn === null ? null : functionNameOf(fn);
        if (name !== null) readers.add(name);
      }
    }
    const create = all.find((n) => ts.isFunctionDeclaration(n) && n.name?.text === 'createSession');
    if (create === undefined) {
      f.push(`${rel} declares no createSession (D27)`);
    } else {
      const tainted = new Set();
      const isTainted = (expr) => {
        let hit = null;
        const visit = (n) => {
          if (hit !== null) return;
          if (ts.isPropertyAccessExpression(n) && n.name.text === 'secretEnv' && !insideObjectKeys(n, expr)) hit = n;
          else if (ts.isIdentifier(n) && tainted.has(n.text) && !insideObjectKeys(n, expr) && !(n.parent !== undefined && ts.isPropertyAccessExpression(n.parent) && n.parent.name === n)) hit = n;
          else if (ts.isCallExpression(n) && readers.has(calleeName(n) ?? '') && calleeName(n) !== 'createSession' && !insideObjectKeys(n, expr)) hit = n;
          if (hit === null) ts.forEachChild(n, visit);
        };
        visit(expr);
        return hit;
      };
      // The create's own names bound from a read of the keys: a declaration's,
      // and a `for … of` loop's over a value that holds them (a `for … in` gives
      // names alone).
      for (let round = 0; round < 4; round += 1) {
        let moved = false;
        const bind = (nameNode) => {
          for (const name of bindingNames(nameNode)) if (!tainted.has(name)) {
            tainted.add(name);
            moved = true;
          }
        };
        for (const n of nodesOf(create)) {
          if (ts.isVariableDeclaration(n) && n.initializer !== undefined && isTainted(n.initializer) !== null) bind(n.name);
          if (ts.isForOfStatement(n) && isTainted(n.expression) !== null && ts.isVariableDeclarationList(n.initializer)) {
            for (const d of n.initializer.declarations) bind(d.name);
          }
        }
        if (!moved) break;
      }
      if (tainted.size === 0 && /\bsecretEnv\b/.test(create.getText())) f.push(`${where(rel, sf, create)}: createSession reads secretEnv in a way this gate cannot follow into a name (D27)`);
      for (const n of nodesOf(create)) {
        const at = where(rel, sf, n);
        if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.name.text === 'args' && n.initializer !== undefined) {
          const hit = isTainted(n.initializer);
          if (hit !== null) f.push(`${at}: createSession's args are built from a key (${hit.getText()}); a key is never an element of an argv (D27)`);
        }
        if (ts.isCallExpression(n)) {
          const name = calleeName(n);
          const recv = receiverText(n);
          if (recv === 'args' && ['push', 'unshift', 'splice', 'concat'].includes(name ?? '')) {
            const hit = n.arguments.map((a) => isTainted(a)).find((h) => h !== null);
            if (hit !== undefined) f.push(`${at}: args.${name}( is handed a key (${hit.getText()}); a key is never an element of an argv, where every local account reads it through /bin/ps and tmux's message log keeps it (D27, attack-keys a, b)`);
          }
          if (name === 'execTmux') {
            const hit = n.arguments[0] === undefined ? null : isTainted(n.arguments[0]);
            if (hit !== null) f.push(`${at}: execTmux('s argv carries a key (${hit.getText()}); the keys ride the client's environment under -N and nothing else (D27)`);
            const options = bare(n.arguments[1]);
            if (options !== undefined && ts.isObjectLiteralExpression(options)) {
              for (const p of options.properties) {
                const key = ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p) ? p.name.getText() : null;
                if (key === 'env') continue;
                const value = ts.isPropertyAssignment(p) ? p.initializer : ts.isShorthandPropertyAssignment(p) ? p.name : p;
                const h = isTainted(value);
                if (h !== null) f.push(`${at}: execTmux('s option ${String(key)} carries a key (${h.getText()}); only its env may (D27)`);
              }
            }
          }
          if (isLogCall(n)) {
            const hit = n.arguments.map((a) => isTainted(a)).find((h) => h !== null);
            if (hit !== undefined) f.push(`${at}: a log call names a key (${hit.getText()}) (D27)`);
          }
        }
        if (ts.isTemplateExpression(n)) {
          const hit = n.templateSpans.map((s) => isTainted(s.expression)).find((h) => h !== null);
          if (hit !== undefined) f.push(`${at}: a template in createSession spells a key (${hit.getText()}), which is how a -e pair or an argv is made (D27)`);
        }
        if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusToken) {
          const hit = isTainted(n.left) ?? isTainted(n.right);
          if (hit !== null && (stringOf(n.left) !== null || stringOf(n.right) !== null)) f.push(`${at}: createSession joins a key into a string (${hit.getText()}) (D27)`);
        }
      }
    }
    // A reader of the keys composes no argv and runs no tmux itself.
    for (const n of all) {
      if (!isFunctionLike(n)) continue;
      const name = functionNameOf(n);
      if (name === null || !readers.has(name) || name === 'createSession') continue;
      for (const c of nodesOf(n)) {
        if (ts.isCallExpression(c) && (calleeName(c) === 'execTmux' || (receiverText(c) === 'args' && ['push', 'unshift'].includes(calleeName(c) ?? '')))) {
          f.push(`${where(rel, sf, c)}: ${name}, which reads a create's keys, also runs tmux or builds an argv; it checks the keys and answers them, nothing else (D27)`);
        }
        if (ts.isCallExpression(c) && isLogCall(c)) f.push(`${where(rel, sf, c)}: ${name}, which reads a create's keys, logs (D27)`);
      }
    }
  }
  // The keys reach createSession's secretEnv and nothing else: every call of
  // builderKeysEnvFor( outside its own module binds ONE name, and that name is
  // used only as the secretEnv of a createSession( (D27: the create and the
  // restore, once each, just before the spawn).
  for (const [rel, text] of tree) {
    if (rel === 'src/main/sharing/keys-env.ts' || !text.includes('builderKeysEnvFor')) continue;
    const sf = sfOf(rel, text);
    for (const call of nodesOf(sf).filter((n) => ts.isCallExpression(n) && calleeName(n) === 'builderKeysEnvFor')) {
      let p = call.parent;
      if (p !== undefined && ts.isAwaitExpression(p)) p = p.parent;
      if (p === undefined || !ts.isVariableDeclaration(p) || !ts.isIdentifier(p.name)) {
        f.push(`${where(rel, sf, call)}: builderKeysEnvFor('s answer is not bound to one name, so it cannot be followed to the one place it may go, a create's secretEnv (D27)`);
        continue;
      }
      const name = p.name.text;
      const fn = enclosingFunction(p);
      const uses = (fn === null ? [] : nodesOf(fn)).filter((n) => ts.isIdentifier(n) && n.text === name && n !== p.name && isReference(n) && declOf(n) === p.name);
      if (uses.length === 0) f.push(`${where(rel, sf, p)}: the keys bound to ${name} reach no create (D27)`);
      for (const use of uses) {
        const parent = use.parent;
        const asSecret =
          (ts.isShorthandPropertyAssignment(parent) && parent.name === use && name === 'secretEnv') ||
          (ts.isPropertyAssignment(parent) && parent.initializer === use && parent.name.getText() === 'secretEnv');
        const object = asSecret ? parent.parent : undefined;
        const toCreate = object !== undefined && ts.isObjectLiteralExpression(object) && ts.isCallExpression(object.parent) && calleeName(object.parent) === 'createSession' && object.parent.arguments[0] === object;
        if (!toCreate) f.push(`${where(rel, sf, use)}: the builder keys (${name}) are used as ${parent.getText().slice(0, 60)}; they go to a create's secretEnv and nowhere else, never an argument, a log line or a store (D27)`);
      }
    }
  }
  // The exec plane: env and noStart refused for another machine BEFORE the command is composed.
  const ep = tree.get(FILES.execPlane);
  if (ep === undefined) {
    f.push(`${FILES.execPlane} is missing, so the remote refusal of a client environment cannot be read (D27)`);
  } else {
    const sf = sfOf(FILES.execPlane, ep);
    const composes = nodesOf(sf).filter((n) => ts.isCallExpression(n) && calleeName(n) === 'tmuxCommand');
    if (composes.length === 0) f.push(`${FILES.execPlane} calls tmuxCommand( nowhere this gate can read (D27)`);
    for (const c of composes) {
      const fn = enclosingFunction(c);
      let outer = fn;
      while (outer !== null && !(ts.isFunctionDeclaration(outer) || ts.isMethodDeclaration(outer))) outer = enclosingFunction(outer);
      const statements = outer?.body !== undefined && ts.isBlock(outer.body) ? outer.body.statements : [];
      const refuses = statements.some((st) => {
        if (st.getStart() > c.getStart() || !ts.isIfStatement(st)) return false;
        const cond = st.expression.getText().replace(/\s+/g, '');
        const then = st.thenStatement.getText();
        return /options\.env/.test(cond) && /options\.noStart/.test(cond) && /ctx\.kind(===|==)'remote'|ctx\.kind(!==|!=)'local'/.test(cond) && /\bthrow\b/.test(then);
      });
      if (!refuses) f.push(`${where(FILES.execPlane, sf, c)}: the function around tmuxCommand( does not refuse options.env and options.noStart for a remote context with a throw BEFORE it composes, so a key could be composed toward another machine (D27, row KY12)`);
    }
  }
  const cx = tree.get(FILES.context);
  if (cx === undefined) {
    f.push(`${FILES.context} is missing (D27)`);
  } else {
    const sf = sfOf(FILES.context, cx);
    const fn = nodesOf(sf).find((n) => ts.isFunctionDeclaration(n) && n.name?.text === 'tmuxCommand');
    if (fn === undefined || fn.body === undefined) {
      f.push(`${FILES.context} declares no tmuxCommand (D27)`);
    } else {
      const statements = fn.body.statements;
      const localIf = statements.findIndex((st) => ts.isIfStatement(st) && /ctx\.kind\s*===\s*'local'/.test(st.expression.getText()));
      const noStartIf = statements.findIndex((st, i) => i > localIf && ts.isIfStatement(st) && /^noStart$/.test(st.expression.getText().trim()) && /\bthrow\b/.test(st.thenStatement.getText()));
      if (localIf === -1 || noStartIf === -1) f.push(`${where(FILES.context, sf, fn)}: tmuxCommand's remote arm does not refuse noStart with a throw before it composes, so -N would be dropped for a machine rather than refused (D27)`);
    }
  }
  return f;
}

// ---------------------------------------------------------------------------
// Clause 4: no environment write, no value logged
// ---------------------------------------------------------------------------

const VALUE_WORDS = new Set(['value', 'values', 'secret', 'sealed', 'plain']);
const ASSIGNMENT_KINDS = new Set([
  ts.SyntaxKind.EqualsToken,
  ts.SyntaxKind.PlusEqualsToken,
  ts.SyntaxKind.MinusEqualsToken,
  ts.SyntaxKind.BarBarEqualsToken,
  ts.SyntaxKind.AmpersandAmpersandEqualsToken,
  ts.SyntaxKind.QuestionQuestionEqualsToken
]);

/** Is this expression `process.env`, a member of it, or an alias of it this file declared? */
function reachesEnv(expr, aliases) {
  let e = bare(expr);
  while (e !== undefined && (ts.isPropertyAccessExpression(e) || ts.isElementAccessExpression(e))) {
    if (e.getText().replace(/\s+/g, '') === 'process.env') return true;
    e = bare(e.expression);
  }
  if (e === undefined) return false;
  if (e.getText().replace(/\s+/g, '') === 'process.env') return true;
  return ts.isIdentifier(e) && aliases.has(e.text);
}

export function clause4(tree) {
  const f = [];
  const scope = [...tree.keys()].filter((rel) => rel.startsWith(FILES.sharing) || rel === FILES.builderKeys || rel === FILES.execPlane);
  if (!scope.includes(FILES.builderKeys)) f.push(`${FILES.builderKeys} is missing, so the second family's store cannot be read (D26)`);
  for (const rel of scope) {
    const text = tree.get(rel);
    const sf = sfOf(rel, text);
    const all = nodesOf(sf);
    const aliases = new Set();
    for (const n of all) {
      if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer !== undefined && bare(n.initializer).getText().replace(/\s+/g, '') === 'process.env') aliases.add(n.name.text);
    }
    for (const n of all) {
      const at = () => where(rel, sf, n);
      if (ts.isBinaryExpression(n) && ASSIGNMENT_KINDS.has(n.operatorToken.kind) && reachesEnv(n.left, aliases)) {
        f.push(`${at()}: writes process.env (${n.getText().slice(0, 60)}); a key or a git setting put there reaches every process Tortie starts after it and main's crash dump: D24, and attack-hub's GIT_INDEX_FILE leak`);
      }
      if ((ts.isPrefixUnaryExpression(n) || ts.isPostfixUnaryExpression(n)) && [ts.SyntaxKind.PlusPlusToken, ts.SyntaxKind.MinusMinusToken].includes(n.operator) && reachesEnv(n.operand, aliases)) {
        f.push(`${at()}: writes process.env (${n.getText().slice(0, 60)})`);
      }
      if (ts.isDeleteExpression(n) && reachesEnv(n.expression, aliases)) f.push(`${at()}: deletes from process.env (${n.getText().slice(0, 60)})`);
      if (ts.isCallExpression(n)) {
        const text = n.expression.getText().replace(/\s+/g, '');
        if ((text === 'Object.assign' || text === 'Object.defineProperty' || text === 'Reflect.set' || text === 'Reflect.deleteProperty') && n.arguments[0] !== undefined && reachesEnv(n.arguments[0], aliases)) {
          f.push(`${at()}: ${text}( writes process.env (D24)`);
        }
        if (isLogCall(n)) {
          const named = [];
          for (const a of n.arguments) {
            for (const m of nodesOf(a)) {
              if (ts.isIdentifier(m) && VALUE_WORDS.has(m.text)) named.push(m.text);
              if (ts.isShorthandPropertyAssignment(m) && VALUE_WORDS.has(m.name.text)) named.push(m.name.text);
            }
          }
          if (named.length > 0) f.push(`${at()}: a log call names ${[...new Set(named)].join(', ')}; a log line holds no key, no sealed release and no value (D24, D26)`);
        }
      }
    }
  }
  return f;
}

// ---------------------------------------------------------------------------
// Clause 5: the folder's writer
// ---------------------------------------------------------------------------

/** The node fs modules, by every spelling an import, a `require(` or an `import(` can name. */
export const FS_SPECS = Object.freeze(['node:fs', 'fs', 'node:fs/promises', 'fs/promises', 'original-fs', 'graceful-fs', 'fs-extra']);
/** Another domain's file helpers a sharing file could write through instead of the door (`../credentials`'s own). */
export const FS_HELPER_NAMES = Object.freeze(['readTextNoFollowSync', 'writeNoFollowSync', 'renameNoFollowSync', 'safeSwap', 'vaultTarget', 'removeDatabaseFiles', 'writeKeptFile', 'sealedVault']);
/** What the domain may take from electron, by a named import alone: its file calls (`shell.trashItem`, `net.fetch` of a file URL) are refused. */
export const ELECTRON_MEMBERS = Object.freeze(['app', 'IpcMain']);
/** The modules that load another module, or run code, by a name no reader sees (the third fix round's reverify). */
export const SPEC_DOORS = Object.freeze(['node:module', 'module', 'node:vm', 'vm']);
/** Node's own ways into its native bindings and native code, by any receiver. */
export const BINDING_CALLS = Object.freeze(['binding', '_linkedBinding', 'dlopen', 'getBuiltinModule']);
/** The calls BY NAME (a path the call resolves) the door may make only in its pinned window, or in a function of its own below. */
const BY_NAME = new Set([
  'renameSync', 'unlinkSync', 'rmdirSync', 'mkdirSync', 'symlinkSync', 'readlinkSync', 'lstatSync', 'readdirSync', 'statSync',
  'realpathSync', 'rmSync', 'linkSync', 'chmodSync', 'chownSync', 'utimesSync', 'truncateSync', 'existsSync', 'accessSync',
  'writeFileSync', 'appendFileSync', 'copyFileSync', 'cpSync', 'mkdtempSync', 'readFileSync', 'opendirSync', 'createWriteStream',
  'createReadStream'
]);
/**
 * The door's own functions that may call by name OUTSIDE its window, each over a path no window can be asked of
 * and no project process can reach: the place itself (its real path, resolved once), Tortie's own profile folders
 * (the trash, a folder of Tortie's own) and the window's own check of where it stands. Each lists exactly the
 * calls it may make; `inFolder` its `statSync('.')` alone.
 */
export const DOOR_OUTSIDE = Object.freeze({
  placeOrCode: ['realpathSync', 'statSync'],
  trashFolder: ['mkdirSync', 'realpathSync', 'readdirSync', 'lstatSync'],
  ownFolder: ['mkdirSync'],
  inFolder: ['statSync']
});
/** The removal off main's thread: the helpers that may name `node:fs/promises`, the one function that may call them and name it too (after its trash check), and the one read of names. */
export const REAPER = Object.freeze({ helpers: ['lstatGone', 'unlinkGone', 'namesIn'], checker: 'reapOne', reads: ['realPathOf'] });
/** Phase 382 (build/p382/SPEC.md D7, D10, §8.5): the door's three calls that read a shared project's folder by descriptor. */
export const HELD_READS = Object.freeze(['holdFolder', 'sameFolder', 'readShownAt']);

/** The specifier an import, a `require(` or an `import(` names, when it is a string. */
function specifierOf(node) {
  // An import, a re-export (`export … from`) and `import x = require(…)` name their module as an import does.
  if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier !== undefined && ts.isStringLiteral(node.moduleSpecifier)) return node.moduleSpecifier.text;
  if (ts.isImportEqualsDeclaration(node) && ts.isExternalModuleReference(node.moduleReference) && ts.isStringLiteral(node.moduleReference.expression)) return node.moduleReference.expression.text;
  if (ts.isCallExpression(node) && node.arguments.length >= 1) {
    const callee = bare(node.expression);
    const isRequire = calleeName(node) === 'require';
    const isImport = callee.kind === ts.SyntaxKind.ImportKeyword;
    if (isRequire || isImport) return stringOf(node.arguments[0]);
  }
  return null;
}

/** The class a method belongs to, or null. */
function classOfMethod(fn) {
  return ts.isMethodDeclaration(fn) && fn.parent !== undefined && ts.isClassDeclaration(fn.parent) ? (fn.parent.name?.text ?? null) : null;
}

export function clause5(tree) {
  const f = [];
  // 5a: no file of the domain but the door names the disk.
  for (const [rel, text] of tree) {
    if (!rel.startsWith(FILES.sharing) || rel === FILES.disk) continue;
    const sf = sfOf(rel, text);
    for (const n of nodesOf(sf)) {
      const spec = specifierOf(n);
      if (spec !== null && FS_SPECS.includes(spec)) f.push(`${where(rel, sf, n)}: names '${spec}': every write, create, removal, move or read of a file under src/main/sharing/ goes through ./disk.ts, which reaches no path through a link (D2 whole)`);
      if (ts.isImportDeclaration(n) && n.importClause?.namedBindings !== undefined && ts.isNamedImports(n.importClause.namedBindings)) {
        for (const el of n.importClause.namedBindings.elements) {
          const imported = (el.propertyName ?? el.name).text;
          if (FS_HELPER_NAMES.includes(imported)) f.push(`${where(rel, sf, el)}: imports ${imported}, another domain's file call, where ./disk.ts is the one door (D2 whole)`);
        }
      }
      // The ways round a named import, which the third fix round's reverify planted past this clause (his ruling of
      // 2026-12-04): a require made by node:module, an import( or require( of a name not written as a string, a
      // require reached through a receiver or handed on as a value, a call into Node's own bindings by any receiver,
      // and code run from a string. The domain uses none of them; each is refused by its shape, never by its argument.
      if (ts.isPropertyAccessExpression(n) && FS_HELPER_NAMES.includes(n.name.text)) f.push(`${where(rel, sf, n)}: reaches ${n.name.text}, another domain's file call, through ${n.expression.getText().slice(0, 40)}, where ./disk.ts is the one door (D2 whole)`);
      if (ts.isBindingElement(n) && FS_HELPER_NAMES.includes((n.propertyName ?? n.name).getText())) f.push(`${where(rel, sf, n)}: destructures ${(n.propertyName ?? n.name).getText()}, another domain's file call, where ./disk.ts is the one door (D2 whole)`);
      if (ts.isElementAccessExpression(n) && FS_HELPER_NAMES.includes(stringOf(n.argumentExpression) ?? '')) f.push(`${where(rel, sf, n)}: reaches ['${stringOf(n.argumentExpression)}'], another domain's file call, where ./disk.ts is the one door (D2 whole)`);
      if (spec !== null && SPEC_DOORS.includes(spec)) f.push(`${where(rel, sf, n)}: names '${spec}', which can load the disk by a name no reader sees, past ./disk.ts (D2 whole)`);
      if (ts.isIdentifier(n) && n.text === 'createRequire') f.push(`${where(rel, sf, n)}: names createRequire, a require of any module past ./disk.ts (D2 whole)`);
      const declaredName = n.parent !== undefined && !ts.isPropertyAccessExpression(n.parent) && n.parent.name === n;
      if (ts.isIdentifier(n) && n.text === 'require' && !declaredName && !(ts.isCallExpression(n.parent) && bare(n.parent.expression) === n)) {
        if (!(ts.isPropertyAccessExpression(n.parent) && n.parent.name === n && ts.isCallExpression(n.parent.parent) && bare(n.parent.parent.expression) === n.parent)) f.push(`${where(rel, sf, n)}: hands require on as a value, so the module it loads is read nowhere (D2 whole)`);
      }
      if (ts.isCallExpression(n)) {
        const callee = bare(n.expression);
        const named = calleeName(n);
        const isImport = callee.kind === ts.SyntaxKind.ImportKeyword;
        if ((isImport || named === 'require') && (n.arguments.length === 0 || stringOf(n.arguments[0]) === null)) f.push(`${where(rel, sf, n)}: ${isImport ? 'import(' : 'require('} of a name not written as a string, so no reader can say it is not the disk (D2 whole)`);
        else if (named === 'require' && !ts.isIdentifier(callee)) f.push(`${where(rel, sf, n)}: a require reached through ${receiverText(n) ?? 'a receiver'}, past ./disk.ts (D2 whole)`);
        if (named !== null && BINDING_CALLS.includes(named)) f.push(`${where(rel, sf, n)}: .${named}( reaches Node's own modules or bindings past ./disk.ts (D2 whole)`);
        if (ts.isElementAccessExpression(callee) && BINDING_CALLS.concat(['require']).includes(stringOf(callee.argumentExpression) ?? '')) f.push(`${where(rel, sf, n)}: ['${stringOf(callee.argumentExpression)}']( reaches the disk past ./disk.ts (D2 whole)`);
        if (ts.isIdentifier(callee) && (callee.text === 'eval' || callee.text === 'Function')) f.push(`${where(rel, sf, n)}: ${callee.text}( runs code from a string, which this clause cannot read (D2 whole)`);
      }
      if (ts.isNewExpression(n) && ts.isIdentifier(bare(n.expression)) && bare(n.expression).text === 'Function') f.push(`${where(rel, sf, n)}: new Function( runs code from a string, which this clause cannot read (D2 whole)`);
    }
  }
  // 5a, electron: every file of the domain, the door included, names only ELECTRON_MEMBERS from electron and only by a
  // named import, because electron's own file calls reach the disk past ./disk.ts (his ruling of 2026-12-04).
  for (const [erel, etext] of tree) {
    if (!erel.startsWith(FILES.sharing)) continue;
    const esf = sfOf(erel, etext);
    for (const n of nodesOf(esf)) {
      if (specifierOf(n) !== 'electron') continue;
      const clause = ts.isImportDeclaration(n) ? n.importClause : undefined;
      if (clause === undefined || clause.name !== undefined || clause.namedBindings === undefined || !ts.isNamedImports(clause.namedBindings)) {
        f.push(`${where(erel, esf, n)}: reaches electron other than by a named import of ${ELECTRON_MEMBERS.join(' or ')}, so what it calls there is read nowhere (D2 whole)`);
        continue;
      }
      for (const el of clause.namedBindings.elements) {
        const imported = (el.propertyName ?? el.name).text;
        if (!ELECTRON_MEMBERS.includes(imported)) f.push(`${where(erel, esf, el)}: imports ${imported} from electron, where the domain takes only ${ELECTRON_MEMBERS.join(' and ')}: electron's file calls reach the disk past ./disk.ts (D2 whole)`);
      }
    }
  }
  const rel = FILES.disk;
  const text = tree.get(rel);
  if (text === undefined) return [...f, `${rel} is missing, so the one door to the disk cannot be read (D2 whole)`];
  const sf = sfOf(rel, text);
  const all = nodesOf(sf);
  const consts = new Map();
  for (const n of all) if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer !== undefined) consts.set(n.name.text, n.initializer);
  // 5b: O_NOFOLLOW_ANY is macOS's own value, and every open carries it.
  const any = consts.get('O_NOFOLLOW_ANY');
  if (any === undefined || !ts.isNumericLiteral(bare(any)) || Number(bare(any).text) !== 0x20000000) f.push(`${rel}: O_NOFOLLOW_ANY is not declared as 0x20000000, macOS's <sys/fcntl.h> value (D2 whole)`);
  const namesAny = (expr, depth = 0) => {
    if (expr === undefined || depth > 4) return false;
    if (/\bO_NOFOLLOW_ANY\b/.test(expr.getText())) return true;
    return nodesOf(expr).some((m) => ts.isIdentifier(m) && consts.has(m.text) && namesAny(consts.get(m.text), depth + 1));
  };
  for (const n of all) {
    if (!ts.isCallExpression(n) || calleeName(n) !== 'openSync') continue;
    if (!namesAny(n.arguments[1])) f.push(`${where(rel, sf, n)}: openSync( without O_NOFOLLOW_ANY, so a link at a folder above the name takes the open outside the project (D2 whole)`);
  }
  // 5c: the working directory moves only in the window, after a link-free open, and comes back in a finally.
  const fnNamed = (name) => all.find((n) => isFunctionLike(n) && functionNameOf(n) === name);
  const inFolder = fnNamed('inFolder');
  const restore = fnNamed('restoreCwd');
  for (const n of all) {
    if (!ts.isCallExpression(n) || bare(n.expression).getText().replace(/\s/g, '') !== 'process.chdir') continue;
    const owner = enclosingFunction(n);
    if (owner !== inFolder && owner !== restore) f.push(`${where(rel, sf, n)}: process.chdir( outside the pinned window (inFolder) and its restore (D2 whole)`);
  }
  if (inFolder === undefined) f.push(`${rel} declares no inFolder: the pinned window (D2 whole)`);
  else {
    const calls = nodesOf(inFolder).filter((c) => ts.isCallExpression(c));
    const firstChdir = calls.find((c) => bare(c.expression).getText().replace(/\s/g, '') === 'process.chdir');
    const open = calls.find((c) => calleeName(c) === 'openSync');
    const fstat = calls.find((c) => calleeName(c) === 'fstatSync');
    const statDot = calls.find((c) => calleeName(c) === 'statSync' && stringOf(c.arguments[0]) === '.');
    const bodyCall = calls.find((c) => ts.isIdentifier(bare(c.expression)) && bare(c.expression).text === 'body');
    const compare = nodesOf(inFolder).find((n) => ts.isIfStatement(n) && /\.dev\b/.test(n.expression.getText()) && /\.ino\b/.test(n.expression.getText()));
    if (open === undefined || firstChdir === undefined || open.getStart() > firstChdir.getStart()) f.push(`${where(rel, sf, inFolder)}: inFolder moves the working directory before it opened the folder through no link (D2 whole)`);
    if (fstat === undefined || statDot === undefined || compare === undefined || bodyCall === undefined || compare.getStart() > bodyCall.getStart() || statDot.getStart() > compare.getStart()) {
      f.push(`${where(rel, sf, inFolder)}: inFolder hands the body a window whose working directory it did not prove to be the folder (statSync('.') against the descriptor's fstatSync, by dev and ino, before body()) (D2 whole)`);
    }
    const restoredInFinally = nodesOf(inFolder).some(
      (n) => ts.isTryStatement(n) && n.finallyBlock !== undefined && nodesOf(n.finallyBlock).some((c) => ts.isCallExpression(c) && calleeName(c) === 'restoreCwd')
    );
    if (!restoredInFinally) f.push(`${where(rel, sf, inFolder)}: inFolder does not put the working directory back in a finally (D2 whole)`);
  }
  if (restore === undefined || !nodesOf(restore).some((c) => ts.isCallExpression(c) && bare(c.expression).getText().replace(/\s/g, '') === 'process.chdir')) f.push(`${rel}: restoreCwd does not put the working directory back (D2 whole)`);
  // 5d: every call by name is a window's, over a name it checked, or one of the door's own named few.
  for (const n of all) {
    if (!ts.isCallExpression(n)) continue;
    const name = calleeName(n);
    if (name === null || !BY_NAME.has(name) || receiverText(n) !== null) continue;
    const owner = enclosingFunction(n);
    const ownerName = owner === null ? null : functionNameOf(owner);
    if (owner !== null && classOfMethod(owner) === 'Pinned') {
      // The name a call resolves: symlinkSync's is its second argument (the first is the link's target, a string never resolved).
      const arg = n.arguments[name === 'symlinkSync' ? 1 : 0];
      if (name === 'readdirSync' && arg !== undefined && stringOf(arg) === '.') continue;
      const checked = nodesOf(owner).some(
        (c) => ts.isCallExpression(c) && c.getStart() < n.getStart() && /^this\.(check|lstat)$/.test(bare(c.expression).getText()) && c.arguments[0] !== undefined && arg !== undefined && c.arguments[0].getText() === arg.getText()
      );
      if (!checked) f.push(`${where(rel, sf, n)}: Pinned.${ownerName ?? '?'} calls ${name}( over a name it did not check as one component first (D2 whole)`);
      continue;
    }
    const allowed = ownerName !== null && Object.prototype.hasOwnProperty.call(DOOR_OUTSIDE, ownerName) ? DOOR_OUTSIDE[ownerName] : null;
    if (allowed === null || !allowed.includes(name)) {
      f.push(`${where(rel, sf, n)}: ${name}( by a path outside the pinned window, in ${ownerName ?? 'a function'}, which no rule of the door allows (D2 whole)`);
      continue;
    }
    if (ownerName === 'inFolder' && stringOf(n.arguments[0]) !== '.') f.push(`${where(rel, sf, n)}: inFolder's statSync( asks a path, not '.' (D2 whole)`);
  }
  // 5e: the removal off main's thread names node:fs/promises only in its helpers, which reapOne alone calls, after its trash check.
  const offMain = new Set();
  for (const n of all) {
    if (!ts.isImportDeclaration(n) || !ts.isStringLiteral(n.moduleSpecifier)) continue;
    if (!['node:fs/promises', 'fs/promises'].includes(n.moduleSpecifier.text)) continue;
    const named = n.importClause?.namedBindings;
    if (named !== undefined && ts.isNamedImports(named)) for (const el of named.elements) offMain.add(el.name.text);
  }
  for (const n of all) {
    if (!ts.isCallExpression(n) || !ts.isIdentifier(bare(n.expression)) || !offMain.has(bare(n.expression).text)) continue;
    const ownerName = functionNameOf(enclosingFunction(n) ?? n);
    if (!REAPER.helpers.includes(ownerName) && ownerName !== REAPER.checker && !REAPER.reads.includes(ownerName)) f.push(`${where(rel, sf, n)}: ${bare(n.expression).text}( off main's thread outside the removal under the trash (D2 whole, his ruling (a))`);
  }
  const reap = fnNamed(REAPER.checker);
  if (reap === undefined) f.push(`${rel} declares no ${REAPER.checker} (his ruling (a))`);
  for (const n of all) {
    if (!ts.isCallExpression(n) || !ts.isIdentifier(bare(n.expression)) || !REAPER.helpers.includes(bare(n.expression).text)) continue;
    if (enclosingFunction(n) !== reap) f.push(`${where(rel, sf, n)}: ${bare(n.expression).text}( called outside ${REAPER.checker}, so a removal off main's thread could name a path outside the trash (his ruling (a))`);
  }
  if (reap !== undefined) {
    const firstHelper = nodesOf(reap).find((c) => ts.isCallExpression(c) && ts.isIdentifier(bare(c.expression)) && REAPER.helpers.includes(bare(c.expression).text));
    const check = nodesOf(reap).find((n) => ts.isIfStatement(n) && /startsWith\(/.test(n.expression.getText()) && /\btrashReal\b/.test(n.expression.getText()) && nodesOf(n.thenStatement).some((t) => ts.isThrowStatement(t)));
    if (check === undefined || (firstHelper !== undefined && check.getStart() > firstHelper.getStart())) f.push(`${where(rel, sf, reap)}: ${REAPER.checker} names a path before refusing one outside the trash (his ruling (a))`);
  }
  // 5f: a folder taken away leaves the project only by a rename into the trash.
  const takeAway = all.find((n) => ts.isMethodDeclaration(n) && classOfMethod(n) === 'Pinned' && n.name.getText() === 'takeAway');
  if (takeAway === undefined) f.push(`${rel}: Pinned declares no takeAway (his ruling (a))`);
  else {
    const locals = new Map();
    for (const n of nodesOf(takeAway)) if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer !== undefined) locals.set(n.name.text, n.initializer);
    const isTrash = (e) => e !== undefined && ts.isCallExpression(bare(e)) && calleeName(bare(e)) === 'trashFolder';
    for (const n of nodesOf(takeAway)) {
      if (!ts.isCallExpression(n) || calleeName(n) !== 'renameSync') continue;
      const to = n.arguments[1];
      const init = to !== undefined && ts.isIdentifier(bare(to)) ? locals.get(bare(to).text) : undefined;
      const joined = init !== undefined && ts.isCallExpression(bare(init)) && calleeName(bare(init)) === 'join' ? bare(init) : null;
      const base = joined?.arguments[0];
      const baseInit = base !== undefined && ts.isIdentifier(bare(base)) ? locals.get(bare(base).text) : undefined;
      if (joined === null || !isTrash(baseInit)) f.push(`${where(rel, sf, n)}: takeAway renames to ${to?.getText().slice(0, 40) ?? 'a path'}, not a path joined under trashFolder()'s answer (his ruling (a))`);
    }
  }
  f.push(...clause5g(tree, rel, sf, all, consts, fnNamed));
  return f;
}

/**
 * 5g (Phase 382, build/p382/SPEC.md D7, D10, §8.5): the three calls that read a
 * shared project's folder for another Mac, read in the door, and their callers.
 */
function clause5g(tree, rel, sf, all, consts, fnNamed) {
  const f = [];
  const squashed = (node) => node.getText().replace(/\s/g, '');
  const namesWord = (expr, word, depth = 0) => {
    if (expr === undefined || depth > 4) return false;
    if (new RegExp(`\\b${word}\\b`).test(expr.getText())) return true;
    return nodesOf(expr).some((m) => ts.isIdentifier(m) && consts.has(m.text) && namesWord(consts.get(m.text), word, depth + 1));
  };
  const inFinally = (fn, callee) =>
    nodesOf(fn).some((n) => ts.isTryStatement(n) && n.finallyBlock !== undefined && nodesOf(n.finallyBlock).some((c) => ts.isCallExpression(c) && calleeName(c) === callee));
  for (const name of HELD_READS) {
    const fn = fnNamed(name);
    if (fn === undefined) {
      // A caller of one the door does not declare reads a folder by a path nobody checked.
      for (const [crel, ctext] of tree) {
        if (!crel.startsWith(FILES.sharing) || crel === rel) continue;
        const csf = sfOf(crel, ctext);
        for (const c of nodesOf(csf)) if (ts.isCallExpression(c) && calleeName(c) === name) f.push(`${where(crel, csf, c)}: calls ${name}(, which ${rel} does not declare, so a shared folder is read by a call this clause cannot read (D7, D10)`);
      }
      continue;
    }
    const place = fn.parameters[0]?.name?.getText() ?? null;
    const opens = nodesOf(fn).filter((c) => ts.isCallExpression(c) && calleeName(c) === 'openSync');
    if (opens.length === 0) f.push(`${where(rel, sf, fn)}: ${name} opens nothing by descriptor; it reads the folder through an open it can hold to O_NOFOLLOW_ANY (D7, D10)`);
    for (const o of opens) {
      const a = o.arguments[0] === undefined ? undefined : bare(o.arguments[0]);
      const isReal = (e) => e !== undefined && place !== null && squashed(e) === `${place}.real`;
      const ok = isReal(a) || (a !== undefined && ts.isCallExpression(a) && calleeName(a) === 'join' && isReal(a.arguments[0] === undefined ? undefined : bare(a.arguments[0])));
      if (!ok) f.push(`${where(rel, sf, o)}: ${name} opens ${a === undefined ? 'nothing' : a.getText().slice(0, 40)}, not its place's real path (${place ?? '<place>'}.real); a shared folder is read only by the path resolved once, never one a caller built (D7, D10)`);
    }
    if (name === 'holdFolder') {
      const caught = nodesOf(fn).some((n) => ts.isCatchClause(n) && nodesOf(n.block).some((c) => ts.isCallExpression(c) && calleeName(c) === 'closeSync'));
      const release = nodesOf(fn).find((n) => (ts.isPropertyAssignment(n) || ts.isMethodDeclaration(n)) && n.name?.getText() === 'release');
      const releaseCloses = release !== undefined && nodesOf(release).some((c) => ts.isCallExpression(c) && calleeName(c) === 'closeSync');
      if (!caught || !releaseCloses) f.push(`${where(rel, sf, fn)}: holdFolder ${caught ? '' : 'leaves its descriptor open when its fstat fails'}${!caught && !releaseCloses ? ' and ' : ''}${releaseCloses ? '' : 'hands back no release that closes it'} (D7)`);
    } else if (!inFinally(fn, 'closeSync')) {
      f.push(`${where(rel, sf, fn)}: ${name} does not close its descriptor in a finally, so a read that threw holds the folder or the file open (D7, D10)`);
    }
    if (name === 'readShownAt') {
      for (const o of opens) if (!namesWord(o.arguments[1], 'O_NONBLOCK')) f.push(`${where(rel, sf, o)}: readShownAt opens without O_NONBLOCK, so a FIFO put where a file was shown holds main (D10; research 150 O12)`);
      const firstRead = nodesOf(fn).filter((c) => ts.isCallExpression(c) && calleeName(c) === 'readSync').sort((a, b) => a.getStart() - b.getStart())[0];
      const fstat = nodesOf(fn).find((c) => ts.isCallExpression(c) && calleeName(c) === 'fstatSync');
      const isFile = nodesOf(fn).find((c) => ts.isCallExpression(c) && calleeName(c) === 'isFile');
      if (firstRead === undefined || fstat === undefined || isFile === undefined || fstat.getStart() > firstRead.getStart() || isFile.getStart() > firstRead.getStart()) f.push(`${where(rel, sf, fn)}: readShownAt reads a byte before fstatSync( and isFile() said a regular file, so a socket, a device or a FIFO is read (D10)`);
    }
  }
  // Every caller of holdFolder( under the domain releases it in a finally of the same function.
  for (const [crel, ctext] of tree) {
    if (!crel.startsWith(FILES.sharing) || crel === rel || !ctext.includes('holdFolder')) continue;
    const csf = sfOf(crel, ctext);
    for (const c of nodesOf(csf)) {
      if (!ts.isCallExpression(c) || calleeName(c) !== 'holdFolder') continue;
      const owner = enclosingFunction(c);
      if (owner === null || !inFinally(owner, 'release')) f.push(`${where(crel, csf, c)}: holds a shared folder with no release() in a finally of the same function, so a read that threw keeps the descriptor (D7)`);
    }
  }
  return f;
}

// ---------------------------------------------------------------------------
// Clause 6: the command's text
// ---------------------------------------------------------------------------

/** The words a script must never run. */
export const REFUSED_COMMANDS = Object.freeze(['git', 'curl', 'wget', 'eval', 'source', '.']);
const WRAPPERS = new Set(['command', 'exec', 'env', 'builtin', 'nohup', 'xargs', 'time']);
const KEYWORDS_STAY = new Set(['if', 'then', 'else', 'elif', 'do', 'while', 'until', '!', '{', 'time']);
const KEYWORDS_END = new Set(['fi', 'done', 'esac', '}', 'for', 'select']);

/**
 * Every word in command position of a POSIX sh script, as `{ word, line }`,
 * a `sh -c` string lexed again. Enough of sh for Tortie's own command and a
 * hostile one: quotes, `$(…)`, backticks, `$((…))`, `${…}`, comments, `case`
 * patterns, redirections, here-documents and line continuations.
 */
export function shellCommandWords(script, baseLine = 1) {
  const out = [];
  let i = 0;
  let line = baseLine;
  let word = '';
  let quoted = false;
  let wordLine = line;
  let cmd = true;
  let expectRedirTarget = false;
  let afterWrapper = false;
  let shellC = 0; // 1: saw a shell as the command, 2: saw its -c, the next word is its script
  const caseStack = []; // 'head' | 'pattern' | 'body'
  const heredocs = [];
  const n = script.length;
  const take = (w, ln, q) => {
    if (expectRedirTarget) {
      expectRedirTarget = false;
      return;
    }
    const top = caseStack[caseStack.length - 1];
    if (top === 'head') {
      if (!q && w === 'in') caseStack[caseStack.length - 1] = 'pattern';
      return;
    }
    if (top === 'pattern') {
      if (!q && w === 'esac') {
        caseStack.pop();
        cmd = false;
      }
      return;
    }
    if (shellC === 2) {
      out.push(...shellCommandWords(w, ln));
      shellC = 0;
      return;
    }
    if (shellC === 1 && w === '-c') {
      shellC = 2;
      return;
    }
    if (!cmd) {
      if (afterWrapper && w.startsWith('-')) return;
      if (afterWrapper && /^[A-Za-z_][A-Za-z0-9_]*=/.test(w)) return;
      if (afterWrapper) {
        afterWrapper = false;
        out.push({ word: w, line: ln });
        if (SHELLS.has(w)) shellC = 1;
      }
      return;
    }
    // An assignment, its value quoted or not (`off='…'`), is no command.
    if (/^[A-Za-z_][A-Za-z0-9_]*=/.test(w)) return;
    if (!q && w === 'case') {
      caseStack.push('head');
      cmd = false;
      return;
    }
    if (!q && KEYWORDS_STAY.has(w)) return;
    if (!q && KEYWORDS_END.has(w)) {
      cmd = false;
      return;
    }
    out.push({ word: w, line: ln });
    cmd = false;
    afterWrapper = WRAPPERS.has(w);
    if (SHELLS.has(w)) shellC = 1;
  };
  const flush = () => {
    if (word !== '' || quoted) take(word, wordLine, quoted);
    word = '';
    quoted = false;
  };
  const separate = () => {
    flush();
    expectRedirTarget = false;
    afterWrapper = false;
    shellC = 0;
    const top = caseStack[caseStack.length - 1];
    if (top !== 'head' && top !== 'pattern') cmd = true;
  };
  /** The end of a `$(` … `)`, a backtick span or a `${` … `}`, quotes respected. */
  const spanEnd = (from, open, close) => {
    let depth = 1;
    let j = from;
    while (j < n && depth > 0) {
      const c = script[j];
      if (c === '\\') {
        j += 2;
        continue;
      }
      if (c === "'" && open !== '`') {
        const end = script.indexOf("'", j + 1);
        j = end === -1 ? n : end + 1;
        continue;
      }
      if (c === '"' && open !== '`') {
        j += 1;
        while (j < n && script[j] !== '"') j += script[j] === '\\' ? 2 : 1;
        j += 1;
        continue;
      }
      if (open !== '`' && c === open) depth += 1;
      else if (c === close) depth -= 1;
      j += 1;
    }
    return j;
  };
  const lines = (from, to) => (script.slice(from, to).match(/\n/g) ?? []).length;
  while (i < n) {
    const c = script[i];
    if (word === '' && !quoted) wordLine = line;
    if (c === '\\') {
      if (script[i + 1] === '\n') {
        i += 2;
        line += 1;
        continue;
      }
      word += script[i + 1] ?? '';
      i += 2;
      continue;
    }
    if (c === "'") {
      const end = script.indexOf("'", i + 1);
      const stop = end === -1 ? n : end;
      word += script.slice(i + 1, stop);
      line += lines(i, stop);
      quoted = true;
      i = stop + 1;
      continue;
    }
    if (c === '"') {
      i += 1;
      quoted = true;
      while (i < n && script[i] !== '"') {
        if (script[i] === '\\') {
          word += script[i + 1] ?? '';
          i += 2;
          continue;
        }
        if (script[i] === '$' && script[i + 1] === '(' && script[i + 2] !== '(') {
          const end = spanEnd(i + 2, '(', ')');
          out.push(...shellCommandWords(script.slice(i + 2, end - 1), line));
          line += lines(i, end);
          word += '$SUB';
          i = end;
          continue;
        }
        if (script[i] === '`') {
          const end = spanEnd(i + 1, '`', '`');
          out.push(...shellCommandWords(script.slice(i + 1, end - 1), line));
          line += lines(i, end);
          word += '$SUB';
          i = end;
          continue;
        }
        if (script[i] === '\n') line += 1;
        word += script[i];
        i += 1;
      }
      i += 1;
      continue;
    }
    if (c === '$' && script[i + 1] === '(' && script[i + 2] === '(') {
      const end = spanEnd(i + 3, '(', ')');
      const close = script[end] === ')' ? end + 1 : end;
      line += lines(i, close);
      word += '$ARITH';
      i = close;
      continue;
    }
    if (c === '$' && script[i + 1] === '(') {
      const end = spanEnd(i + 2, '(', ')');
      out.push(...shellCommandWords(script.slice(i + 2, end - 1), line));
      line += lines(i, end);
      word += '$SUB';
      i = end;
      continue;
    }
    if (c === '$' && script[i + 1] === '{') {
      const end = spanEnd(i + 2, '{', '}');
      line += lines(i, end);
      word += '$PARAM';
      i = end;
      continue;
    }
    if (c === '`') {
      const end = spanEnd(i + 1, '`', '`');
      out.push(...shellCommandWords(script.slice(i + 1, end - 1), line));
      line += lines(i, end);
      word += '$SUB';
      i = end;
      continue;
    }
    if (c === '#' && word === '' && !quoted) {
      const end = script.indexOf('\n', i);
      i = end === -1 ? n : end;
      continue;
    }
    if (c === '\n') {
      separate();
      line += 1;
      i += 1;
      // A here-document's body follows its line.
      while (heredocs.length > 0) {
        const delim = heredocs.shift();
        while (i < n) {
          const end = script.indexOf('\n', i);
          const body = script.slice(i, end === -1 ? n : end).replace(/^\t+/, '');
          i = end === -1 ? n : end + 1;
          line += 1;
          if (body === delim) break;
        }
      }
      continue;
    }
    if (c === ' ' || c === '\t') {
      flush();
      i += 1;
      continue;
    }
    if (c === ';') {
      if (script[i + 1] === ';') {
        flush();
        const top = caseStack[caseStack.length - 1];
        if (top === 'body') caseStack[caseStack.length - 1] = 'pattern';
        expectRedirTarget = false;
        afterWrapper = false;
        shellC = 0;
        i += 2;
        continue;
      }
      separate();
      i += 1;
      continue;
    }
    if (c === '&' || c === '|') {
      separate();
      i += script[i + 1] === c ? 2 : 1;
      continue;
    }
    if (c === '(') {
      flush();
      const top = caseStack[caseStack.length - 1];
      if (top !== 'pattern') cmd = true;
      i += 1;
      continue;
    }
    if (c === ')') {
      flush();
      const top = caseStack[caseStack.length - 1];
      if (top === 'pattern') {
        caseStack[caseStack.length - 1] = 'body';
        cmd = true;
      } else {
        cmd = false;
      }
      i += 1;
      continue;
    }
    if (c === '<' || c === '>') {
      // A digit just before it is a descriptor, not a word.
      if (/^[0-9]+$/.test(word) && !quoted) word = '';
      flush();
      let j = i + 1;
      if (c === '<' && script[j] === '<') {
        j += 1;
        if (script[j] === '-') j += 1;
        while (script[j] === ' ') j += 1;
        let k = j;
        while (k < n && !/[\s;&|<>()]/.test(script[k])) k += 1;
        heredocs.push(script.slice(j, k).replace(/['"\\]/g, ''));
        i = k;
        continue;
      }
      if (script[j] === '>' || script[j] === '&' || script[j] === '|') j += 1;
      if (script[j - 1] === '&' && /[0-9-]/.test(script[j] ?? '')) {
        j += 1;
        i = j;
        continue;
      }
      expectRedirTarget = true;
      i = j;
      continue;
    }
    word += c;
    i += 1;
  }
  flush();
  return out;
}

/** The command's text with its substitutions resolved from the file's own constants, or a finding. */
function commandTextOf(sf, rel, f) {
  const decl = nodesOf(sf).find((n) => ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.name.text === 'SHARED_COMMAND_TEXT');
  if (decl === undefined || decl.initializer === undefined) {
    f.push(`${rel} declares no SHARED_COMMAND_TEXT, so the command's text cannot be read (D8)`);
    return null;
  }
  const init = bare(decl.initializer);
  const literal = stringOf(init);
  if (literal !== null) return literal;
  if (!ts.isTemplateExpression(init)) {
    f.push(`${where(rel, sf, decl)}: SHARED_COMMAND_TEXT is not a string or a template this gate can read (D8)`);
    return null;
  }
  const consts = new Map();
  for (const n of nodesOf(sf)) if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer !== undefined) consts.set(n.name.text, n.initializer);
  const resolveValue = (expr) => {
    const b = bare(expr);
    const s = stringOf(b);
    if (s !== null) return s;
    if (ts.isNumericLiteral(b)) return String(Number(b.text.replace(/_/g, '')));
    if (ts.isIdentifier(b) && consts.has(b.text)) return resolveValue(consts.get(b.text));
    if (ts.isCallExpression(b) && b.expression.getText() === 'String' && b.arguments.length === 1) return resolveValue(b.arguments[0]);
    if (ts.isPropertyAccessExpression(b) && ts.isIdentifier(b.expression) && consts.has(b.expression.text)) {
      let obj = bare(consts.get(b.expression.text));
      if (ts.isCallExpression(obj) && obj.expression.getText() === 'Object.freeze') obj = bare(obj.arguments[0]);
      if (obj !== undefined && ts.isObjectLiteralExpression(obj)) {
        const p = obj.properties.find((m) => ts.isPropertyAssignment(m) && m.name.getText().replace(/['"]/g, '') === b.name.text);
        if (p !== undefined) return resolveValue(p.initializer);
      }
    }
    return null;
  };
  let text = init.head.text;
  for (const span of init.templateSpans) {
    const v = resolveValue(span.expression);
    if (v === null) {
      f.push(`${where(rel, sf, span.expression)}: the command's text interpolates ${span.expression.getText().slice(0, 60)}, which this gate cannot read; a value it cannot read could hide a git or an eval (D8)`);
      text += 'TORTIE_UNREAD';
    } else {
      text += v;
    }
    text += span.literal.text;
  }
  return text;
}

export function clause6(tree) {
  const f = [];
  const rel = FILES.command;
  const text = tree.get(rel);
  if (text === undefined) return [`${rel} is missing, so the command's text cannot be read (D8)`];
  const sf = sfOf(rel, text);
  const script = commandTextOf(sf, rel, f);
  if (script === null) return f;
  for (const { word, line } of shellCommandWords(script)) {
    if (REFUSED_COMMANDS.includes(word)) f.push(`${rel}: SHARED_COMMAND_TEXT runs ${JSON.stringify(word)} at its line ${String(line)}; the command starts no version control, makes no network call, evaluates nothing and sources nothing (D8)`);
  }
  return f;
}

// ---------------------------------------------------------------------------
// The fixtures, the tree and the ablations
// ---------------------------------------------------------------------------

const CLAUSE_FNS = Object.freeze({ 1: clause1, 2: clause2, 3: clause3, 4: clause4, 5: clause5, 6: clause6 });

function judge(tree) {
  const verdict = {};
  for (const [id] of CLAUSES) {
    try {
      verdict[id] = CLAUSE_FNS[id](tree);
    } catch (err) {
      verdict[id] = [`the clause threw while reading the tree: ${String(err?.stack ?? err).split('\n').slice(0, 2).join(' / ')}`];
    }
  }
  return verdict;
}

/**
 * The fixtures one file holds. Each begins `// fixture: <name>`, then says
 * `// clause: N` and `// expect: red|green`, then holds one or more
 * `// file: <src path>` sections, each laid over the tree as that file's text.
 */
function readFixtures(path) {
  const text = readFileSync(path, 'utf8');
  const out = [];
  const blocks = text.split(/^\/\/ fixture: (\S+)\n/m);
  for (let b = 1; b + 1 < blocks.length; b += 2) {
    const name = blocks[b];
    const body = blocks[b + 1];
    const clause = /^\/\/ clause: ([1-6])$/m.exec(body)?.[1] ?? null;
    const expect = /^\/\/ expect: (red|green)$/m.exec(body)?.[1] ?? null;
    const files = new Map();
    const parts = body.split(/^\/\/ file: (\S+)\n/m);
    for (let i = 1; i + 1 < parts.length; i += 2) files.set(parts[i], parts[i + 1]);
    out.push({ name, clause, expect, files });
  }
  return out;
}

/** A tree with these files laid over it. */
function overlaid(tree, files) {
  const out = new Map(tree);
  for (const [rel, text] of files) out.set(rel, text);
  return out;
}

/** One exact edit of one live file, or null when its text is not there exactly once. */
function edited(tree, rel, from, to) {
  const text = tree.get(rel);
  if (text === undefined || text.split(from).length !== 2) return null;
  return overlaid(tree, new Map([[rel, text.replace(from, () => to)]]));
}

/**
 * THE ABLATIONS, each one clause broken in a shipping file, in memory, by an
 * exact edit of a line that file holds once; and a CONTROL per file, a comment
 * planted, which must leave every clause green. An edit whose text is not in
 * its file exactly once is a finding: the clause moved, and the ablation moves
 * with it in the same commit.
 */
const ABLATIONS = [
  { clause: '1', name: 'the folder’s writer runs the command it just wrote', file: FILES.folder, from: "import { basename, dirname, join, resolve } from 'node:path';", to: "import { basename, dirname, join, resolve } from 'node:path';\nimport { execFile } from 'node:child_process';\nexport const runCommand = (dir: string): void => void execFile(join(dir, 'bin', 'shared'), ['status']);" },
  { clause: '1', name: 'a rule sourced from the shared folder outside the domain', file: FILES.sessions, from: "import { existsSync } from 'node:fs';", to: "import { existsSync } from 'node:fs';\nimport { execSync } from 'node:child_process';\nimport { SHARED_FOLDER_NAME } from '@shared/shared-projects';\nexport const sourceRules = (root: string): void => void execSync(`. ${root}/${SHARED_FOLDER_NAME}/rules/env.sh`);" },
  { clause: '2', name: 'the hub’s git without its head', file: FILES.hub, from: '[...HUB_GIT_ARGS, `--git-dir=${this.path}`, verb, ...args]', to: '[`--git-dir=${this.path}`, verb, ...args]' },
  { clause: '2', name: 'fetch among the hub’s verbs', file: FILES.hub, from: "  'init',\n  'hash-object',", to: "  'init',\n  'fetch',\n  'hash-object'," },
  { clause: '2', name: 'the hook path left on', file: FILES.hub, from: "  'core.hooksPath=/dev/null',\n", to: '' },
  { clause: '3', name: 'the keys as -e pairs on the argv', file: FILES.sessions, from: 'await execTmux(args, { env: secret, noStart: true })', to: 'await execTmux([...args, ...Object.entries(secret).flatMap(([k, v]) => [\'-e\', `${k}=${v}`])])' },
  { clause: '3', name: 'the exec plane’s remote refusal dropped', file: FILES.execPlane, from: "  if ((options.env !== undefined || options.noStart === true) && ctx.kind === 'remote') {", to: '  if (false) {' },
  { clause: '3', name: 'the create’s keys handed somewhere besides its secretEnv', file: 'src/main/sessions/create-local.ts', from: '    const secretEnv = await builderKeysEnvFor({ cwd, agent: input.agent, paneEnvNames: Object.keys(paneEnv) });', to: '    const secretEnv = await builderKeysEnvFor({ cwd, agent: input.agent, paneEnvNames: Object.keys(paneEnv) });\n    void JSON.stringify(secretEnv);' },
  { clause: '4', name: 'a key put in process.env', file: 'src/main/sharing/keys-env.ts', from: "import { sep } from 'node:path';", to: "import { sep } from 'node:path';\nexport function exportKey(name: string, value: string): void {\n  process.env[name] = value;\n}" },
  { clause: '4', name: 'a log line naming the sealed release', file: 'src/main/sharing/keys.ts', from: "import { isOrchestratorScope, type PocketDeviceScope } from '../pocket/device-scope';", to: "import { isOrchestratorScope, type PocketDeviceScope } from '../pocket/device-scope';\nimport { getLog } from '../log';\nexport const sayRelease = (sealed: unknown): void => getLog('sharing').info('a release', { sealed });" },
  { clause: '5', name: 'the folder’s writer reaches the disk by itself again', file: FILES.folder, from: "import { randomBytes } from 'node:crypto';", to: "import { randomBytes } from 'node:crypto';\nimport { unlinkSync } from 'node:fs';\nexport const dropAt = (p: string): void => unlinkSync(p);" },
  { clause: '5', name: 'the released keys written through the credentials’ own file call', file: 'src/main/sharing/keys.ts', from: "import { builderKeyStoreForApp, type BuilderKeyStore } from '../credentials';", to: "import { builderKeyStoreForApp, writeNoFollowSync, type BuilderKeyStore } from '../credentials';" },
  { clause: '5', name: 'a file read with O_NOFOLLOW_ANY dropped', file: FILES.disk, from: 'const O_READ = constants.O_RDONLY | constants.O_NONBLOCK | O_NOFOLLOW_ANY;', to: 'const O_READ = constants.O_RDONLY | constants.O_NONBLOCK;' },
  { clause: '5', name: 'the window’s identity check dropped', file: FILES.disk, from: "        if (here.dev !== id.dev || here.ino !== id.ino) throw new RefusedPlace('link');\n", to: '' },
  { clause: '5', name: 'the working directory moved outside the window', file: FILES.disk, from: "export function placeOf(path: string): Place | null {", to: "export function hop(p: string): void {\n  process.chdir(p);\n}\n\nexport function placeOf(path: string): Place | null {" },
  { clause: '5', name: 'a window’s unlink of a name it did not check', file: FILES.disk, from: "    this.check(name);\n    try {\n      unlinkSync(name);", to: "    try {\n      unlinkSync(name);" },
  { clause: '5', name: 'a removal by a path outside the window', file: FILES.disk, from: "/** One of Tortie's own paths taken away (a file unlinked, a folder through the trash). Never throws. */", to: "export function dropPath(p: string): void {\n  unlinkSync(p);\n}\n\n/** One of Tortie's own paths taken away (a file unlinked, a folder through the trash). Never throws. */" },
  { clause: '5', name: 'the removal off main’s thread with no trash check', file: FILES.disk, from: "    if (trashReal === null || trashReal === undefined || !job.path.startsWith(`${trashReal}/`)) throw new RefusedPlace('window');\n", to: '' },
  { clause: '5', name: 'a folder taken away renamed somewhere not the trash', file: FILES.disk, from: '    const into = join(trash, hex(8));', to: "    const into = join('/tmp', hex(8));" },
  { clause: '5', name: 'a require made by node:module reaches the disk', file: FILES.folder, from: "import { randomBytes } from 'node:crypto';", to: "import { randomBytes } from 'node:crypto';\nimport { createRequire } from 'node:module';\nexport const fsOf = (): unknown => createRequire(import.meta.url)('node:fs');" },
  { clause: '5', name: 'an import( of a name built at run time', file: FILES.folder, from: "import { randomBytes } from 'node:crypto';", to: "import { randomBytes } from 'node:crypto';\nexport const load = (parts: string[]): Promise<unknown> => import(parts.join(':'));" },
  { clause: '5', name: 'Node’s own bindings reached through globalThis', file: FILES.folder, from: "import { randomBytes } from 'node:crypto';", to: "import { randomBytes } from 'node:crypto';\nexport const raw = (): unknown => (globalThis as unknown as { process: { binding(n: string): unknown } }).process.binding('fs');" },
  { clause: '1', name: 'the folder’s writer runs the command through a dynamic import', file: FILES.folder, from: "import { randomBytes } from 'node:crypto';", to: "import { randomBytes } from 'node:crypto';\nexport const runFolder = async (dir: string): Promise<void> => {\n  const { execFile } = await import('node:child_process');\n  execFile(`${dir}/bin/shared`, ['status']);\n};" },
  { clause: '5', name: 'a folder taken away through electron’s trash', file: FILES.folder, from: "import { randomBytes } from 'node:crypto';", to: "import { randomBytes } from 'node:crypto';\nimport { shell } from 'electron';\nexport const toss = (p: string): Promise<void> => shell.trashItem(p);" },
  { clause: '5', name: 'fs re-exported from the domain', file: FILES.folder, from: "import { randomBytes } from 'node:crypto';", to: "import { randomBytes } from 'node:crypto';\nexport { unlinkSync } from 'node:fs';" },
  { clause: '1', name: 'the folder’s writer starts a worker', file: FILES.folder, from: "import { randomBytes } from 'node:crypto';", to: "import { randomBytes } from 'node:crypto';\nimport { Worker } from 'node:worker_threads';\nexport const work = (file: string): Worker => new Worker(file);" },
  // Phase 382 (build/p382/SPEC.md §8.5): clause 5's (5g) and the files door's git under clause 1.
  { clause: '5', name: 'a shown file read before its kind', file: FILES.disk, from: "    if (!st.isFile()) return 'notfile';\n", to: '' },
  { clause: '5', name: 'a shown file opened without O_NONBLOCK', file: FILES.disk, from: '    fd = openSync(join(place.real, ...segments), O_READ);', to: '    fd = openSync(join(place.real, ...segments), O_FOLDER);' },
  { clause: '5', name: 'the same-folder check closing outside its finally', file: FILES.disk, from: '    const st = fstatSync(fd);\n    return st.dev === held.dev && st.ino === held.ino;\n  } catch {\n    return false;\n  } finally {\n    closeSync(fd);\n  }', to: '    const st = fstatSync(fd);\n    closeSync(fd);\n    return st.dev === held.dev && st.ino === held.ino;\n  } catch {\n    return false;\n  }' },
  { clause: '5', name: 'a hold the files door never releases', file: FILES.filesDoor, from: '      held?.release();', to: '      void held;' },
  { clause: '1', name: 'the files door runs git inside the shared folder', file: FILES.filesGit, from: '    runGit(place.real, [...FILES_GIT_HEAD, ...argv], {', to: '    runGit(join(place.real, SHARED_FOLDER_NAME), [...FILES_GIT_HEAD, ...argv], {' },
  { clause: '6', name: 'the command asks git', file: FILES.command, from: 'here=$(cd "$(dirname "$0")" 2>/dev/null && pwd -P) || exit 2', to: 'here=$(git rev-parse --show-toplevel 2>/dev/null) || exit 2' },
  { clause: '6', name: 'the command sources a rule', file: FILES.command, from: "usage() {\n  echo 'usage:", to: ". \"$dir/rules/env.sh\" 2>/dev/null\nusage() {\n  echo 'usage:" }
];
const CONTROL_FILES = [FILES.folder, FILES.disk, FILES.hub, FILES.command, FILES.sessions, FILES.execPlane, FILES.context, FILES.builderKeys, 'src/main/sharing/keys.ts', FILES.filesDoor, FILES.filesGit];

/** `--explain`: what clause 1 follows on this tree, so a reader can see the reach rather than trust it. */
function explain() {
  const tree = loadTree(ROOT);
  const { folderFns, hubFns } = sharingPathFunctions(tree);
  process.stdout.write(`${TAG} functions of src/main/sharing/ that answer a path of the shared folder: ${[...folderFns].sort().join(', ') || 'none'}\n`);
  process.stdout.write(`${TAG} functions of src/main/sharing/ that answer a path of the hub: ${[...hubFns].sort().join(', ') || 'none'}\n`);
  const words = ['SHARED_FOLDER_NAME', '.tortie-shared', "'hubs'", "'folders'", '"hubs"', '"folders"', ...folderFns, ...hubFns];
  const read = [...tree.entries()].filter(([, text]) => words.some((w) => text.includes(w))).map(([rel]) => rel);
  process.stdout.write(`${TAG} clause 1 followed paths through ${String(read.length)} file(s): ${read.join(', ')}\n`);
  const command = tree.get(FILES.command);
  if (command !== undefined) {
    const f = [];
    const script = commandTextOf(sfOf(FILES.command, command), FILES.command, f);
    const words = script === null ? [] : [...new Set(shellCommandWords(script).map((w) => w.word))].sort();
    process.stdout.write(`${TAG} clause 6 read these words in command position of SHARED_COMMAND_TEXT: ${words.join(' ')}${f.length > 0 ? ` (and ${String(f.length)} finding(s))` : ''}\n`);
  }
}

function main() {
  if (process.argv.includes('--explain')) {
    explain();
    return;
  }
  const problems = [];
  // 1. The fixtures, before anything is believed.
  const fixtureFiles = existsSync(FIXTURES_DIR) ? readdirSync(FIXTURES_DIR).filter((n) => n.endsWith('.fixtures')).sort() : [];
  const fixtures = fixtureFiles.flatMap((file) => readFixtures(join(FIXTURES_DIR, file)).map((fx) => ({ ...fx, name: `${file}: ${fx.name}` })));
  if (fixtures.length < 30) problems.push(`build/shared-folder-fixtures holds ${String(fixtures.length)} fixtures; this gate is proved on at least 30, red and green for every clause`);
  const tree = loadTree(ROOT);
  const base = judge(tree);
  const perClause = new Map(CLAUSES.map(([id]) => [id, { red: 0, green: 0 }]));
  for (const fx of fixtures) {
    const name = fx.name;
    if (fx.clause === null || fx.expect === null || fx.files.size === 0) {
      problems.push(`${name} does not say its clause, its expectation and at least one file`);
      continue;
    }
    const got = CLAUSE_FNS[fx.clause](overlaid(tree, fx.files));
    const red = got.length > 0;
    const stats = perClause.get(fx.clause);
    if (fx.expect === 'red') stats.red += 1;
    else stats.green += 1;
    if (red !== (fx.expect === 'red')) problems.push(`fixture ${name}: clause ${fx.clause} read ${red ? `red (${got[0].slice(0, 160)})` : 'green'}, and it must read ${fx.expect}; the reader and its fixture disagree, so the clause proves nothing`);
  }
  for (const [id, s] of perClause) if (s.red === 0 || s.green === 0) problems.push(`clause ${id} has ${String(s.red)} red and ${String(s.green)} green fixtures; every clause is proved both ways`);
  // 2. The tree.
  for (const [id] of CLAUSES) for (const finding of base[id]) problems.push(`clause ${id}: ${finding}`);
  // 3. The ablations and the controls, in memory.
  let ablationsRed = 0;
  for (const a of ABLATIONS) {
    const t = edited(tree, a.file, a.from, a.to);
    if (t === null) {
      problems.push(`ablation "${a.name}": its text is not in ${a.file} exactly once, so clause ${a.clause} is unproven there; move the ablation with the clause`);
      continue;
    }
    const v = judge(t);
    const newly = CLAUSES.map(([id]) => id).filter((id) => v[id].length > base[id].length);
    if (newly.length === 1 && newly[0] === a.clause) ablationsRed += 1;
    else problems.push(`ablation "${a.name}" must read red on clause ${a.clause} alone; it read red on ${newly.length === 0 ? 'nothing' : newly.join(', ')}`);
  }
  let controlsGreen = 0;
  for (const rel of CONTROL_FILES) {
    const text = tree.get(rel);
    if (text === undefined) {
      problems.push(`the control for ${rel} has no file to plant in`);
      continue;
    }
    const planted = overlaid(tree, new Map([[rel, `// a control comment: execFile(join(dir, 'bin', 'shared')); process.env.X = value; git fetch\n${text}`]]));
    const v = judge(planted);
    const moved = CLAUSES.map(([id]) => id).filter((id) => v[id].length !== base[id].length);
    if (moved.length === 0) controlsGreen += 1;
    else problems.push(`the control planted a comment in ${rel}, which breaks no clause, and clause ${moved.join(', ')} moved; a clause reads code, never the words around it`);
  }
  const seconds = ((Date.now() - started) / 1000).toFixed(2);
  for (const [id, title] of CLAUSES) process.stdout.write(`${base[id].length === 0 ? 'ok  ' : 'FAIL'} clause ${id}  ${title}\n`);
  if (problems.length > 0) {
    process.stdout.write(`\n${TAG} FAILED, ${String(problems.length)} problem(s):\n`);
    for (const p of problems) process.stdout.write(`  - ${p}\n`);
    process.exit(1);
  }
  process.stdout.write(
    `${TAG} PASS: 6 clauses over ${String(tree.size)} files; ${String(fixtures.length)} fixtures in ${String(fixtureFiles.length)} files behaved; ` +
      `${String(ablationsRed)} of ${String(ABLATIONS.length)} ablations red on their own clause alone; ${String(controlsGreen)} of ${String(CONTROL_FILES.length)} controls green; ${seconds} s. Nothing spawned.\n`
  );
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
