#!/usr/bin/env node
/**
 * `npm run gate:urlscheme`, inside `npm run build`. Only the release and
 * diagnostic lanes ever declare the `tortie` link scheme, and nothing in
 * Tortie ever hands a link to LaunchServices (Phase 378, build/p378/SPEC.md
 * D19, D22, D24, D25 and D26; research 148 §4.7; his fifth answer of
 * 2026-12-02).
 *
 * WHY. A Shared Projects join link is a `tortie://join` URL carrying a
 * one-use bearer secret. macOS hands such a link to an app whose Info.plist
 * declares the scheme, and when several copies declare it, which one gets the
 * link is left undefined (RFC 8252 §8.1, research 148 §4.8). Every packaged
 * Tortie shares the bundle id com.itavero.tortie, his own installed Tortie
 * included, and the probes, the rehearsal and `npm run package:dir` make such
 * copies on this Mac. So the scheme is declared in ONE file,
 * build/url-scheme/release.json, which only the release job and the
 * diagnostic DMG pack with; electron-builder.yml declares none; and nothing in
 * the tree registers a scheme by hand (Electron's setAsDefaultProtocolClient
 * calls LSSetDefaultHandlerForURLScheme with no check of the app's own plist,
 * research 148 §4.7), runs lsregister, or opens a `tortie:` link. A test
 * proves an arrival by emitting `open-url` in main, never by `open`.
 *
 * THE CLAUSES, each asked of the tree and then of in-memory copies with it
 * broken (every copy must read RED on its own clause and every control copy
 * green, or the clause is shown not to ask what it says):
 *
 *   U1  electron-builder.yml declares no CFBundleURLTypes, at any depth.
 *   U2  build/url-scheme/release.json is exactly D24's: it extends
 *       electron-builder.yml and adds one CFBundleURLTypes entry, the scheme
 *       `tortie`, role Editor, named "Tortie join link", and nothing else.
 *   U3  only the release job of .github/workflows/release.yml and
 *       build/diagnostic/package.mjs pack with release.json: no package.json
 *       script names it, `package` and `package:dir` hand electron-builder no
 *       config at all, no other workflow or job names it, under build/ only
 *       its readers (this gate, assert-document-types.mjs,
 *       conformance-diagnostic.mjs) and the one packer name it and no other
 *       script composes an extendInfo CFBundleURLTypes (an override string or
 *       a config object; a reader that looks for the key in a plist is
 *       green), and nothing under src/ names either.
 *   U4  no code under src/ or build/ names setAsDefaultProtocolClient,
 *       removeAsDefaultProtocolClient or isDefaultProtocolClient, as a name
 *       or as a key it is reached by; none hands lsregister to a spawn; and
 *       none hands `open`, a shell or Electron's openExternal a `tortie:`
 *       string. Read with the TypeScript parser, so a comment is never code; a
 *       shell script with its comments stripped. A probe that READS its spawn
 *       log for lsregister, or EMITS open-url through the inspector, is green.
 *   U5  no log call under src/main/sharing/ or in src/main/pocket/invites.ts
 *       names `secret`, `ps`, `link`, `url` or `text` (the parser's input), as
 *       an identifier, a property or a quoted key (D25 (5)).
 *   U6  DRIVEN: electron-builder's OWN reader (its yargs, normalizeOptions and
 *       `new Packager(...).validateConfig()`, no packaging) resolves `npm run
 *       package`, `package:dir`, the release job's exact command line and the
 *       diagnostic DMG and --dir configs build/diagnostic/package.mjs writes:
 *       the first two and the --dir copy declare no scheme, the release and
 *       the DMG exactly D24's, every one the yml's document types, and the
 *       release lane and the DMG resolve to what they do without the release
 *       config in every other key.
 *   U7  the listener's place (D19, D22): src/main/index.ts calls
 *       installJoinLinkListener once, as a statement of the
 *       `will-finish-launching` listener itself, with `reveal:
 *       revealAppWindow`; no file under src/main but
 *       src/main/sharing/arrival.ts listens for `open-url`, and it once;
 *       receiveJoinLink's first statement is `<event>.preventDefault()` and
 *       its second asks hasTortieScheme of the url; and revealAppWindow builds
 *       no window and never touches app.focus or `steal`.
 *   U8  assert-document-types.mjs's plistProblems over build/url-scheme/
 *       fixtures/plists.json: every shape reads as it should, and each of its
 *       seven rules, taken out, lets the shape it owns through (D26).
 *
 * WHAT IT STARTS. Nothing: no process, no network. U6 writes three config
 * files into a scratch folder under the temporary folder and removes it in a
 * `finally`. It reads electron-builder's own modules from node_modules.
 *
 * WHAT IT CANNOT PROVE. It reads text and one resolver. A spawn whose program
 * is held in a variable before the call, or a link composed out of a
 * literal's reach, is beyond U4 (stated); the runtime proofs are the probe's
 * (its own spawn log read for lsregister, the arrival driven through main's
 * inspector). U6 resolves the configs as electron-builder 26.15.3 reads them;
 * an electron-builder that moves its reader turns U6 red rather than green.
 *
 *   node build/assert-url-scheme.mjs            the gate
 *   node build/assert-url-scheme.mjs --verbose  and every attack's first finding
 */

import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load as loadYaml } from 'js-yaml';
import ts from 'typescript';

import { declaredDocumentTypes, plistProblems, PLIST_RULES } from './assert-document-types.mjs';
import { builderArgs, builderConfig } from './diagnostic/package.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const TAG = '[gate:urlscheme]';
const SELF = 'build/assert-url-scheme.mjs';
const FIXTURES = 'build/url-scheme/fixtures';
const VERBOSE = process.argv.includes('--verbose');
const t0 = Date.now();

/** The one file that declares the link scheme. */
export const RELEASE_CONFIG = 'build/url-scheme/release.json';
/** D24, exactly. */
export const RELEASE_CONFIG_WANT = Object.freeze({
  extends: 'electron-builder.yml',
  mac: {
    extendInfo: {
      CFBundleURLTypes: [{ CFBundleURLName: 'Tortie join link', CFBundleURLSchemes: ['tortie'], CFBundleTypeRole: 'Editor' }]
    }
  }
});
const WANT_URL_TYPES = RELEASE_CONFIG_WANT.mac.extendInfo.CFBundleURLTypes;
/** The files under build/ that may name release.json: the one packer and the three readers. */
const NAMERS = Object.freeze(['build/diagnostic/package.mjs', SELF, 'build/assert-document-types.mjs', 'build/conformance-diagnostic.mjs']);
/** Electron's protocol-client API, never named (D25 (4)). */
const PROTOCOL_CLIENT = Object.freeze(['setAsDefaultProtocolClient', 'removeAsDefaultProtocolClient', 'isDefaultProtocolClient']);
/** The names no sharing log call may carry (D25 (5)). */
const LOG_BANNED = Object.freeze(['secret', 'ps', 'link', 'url', 'text']);
const LOG_METHODS = Object.freeze(['error', 'warn', 'info', 'debug', 'log', 'trace']);
const CODE = /\.(ts|tsx|mts|cts|js|mjs|cjs)$/;
const SHELL = /\.(sh|zsh|bash)$/;
/** The attacks written, counted. Taking one out lowers this in the same commit, and the body names it. */
const ATTACK_FLOOR = 54;

// ---------------------------------------------------------------------------
// The tree: every file a clause reads, as text, read once. Attacks change copies.
// ---------------------------------------------------------------------------

function walk(rel, out) {
  let entries;
  try {
    entries = readdirSync(join(ROOT, rel), { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    const child = `${rel}/${e.name}`;
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name.startsWith('.') || child === 'build/vendor' || child === FIXTURES) continue;
      walk(child, out);
    } else if (e.isFile() && (CODE.test(e.name) || SHELL.test(e.name))) {
      out.push(child);
    }
  }
}

function readTree() {
  const text = new Map();
  const rels = [];
  walk('src', rels);
  walk('build', rels);
  for (const rel of [...rels, 'package.json', 'electron-builder.yml', RELEASE_CONFIG]) {
    text.set(rel, readFileSync(join(ROOT, rel), 'utf8'));
  }
  for (const name of readdirSync(join(ROOT, '.github', 'workflows'))) {
    if (/\.ya?ml$/.test(name)) text.set(`.github/workflows/${name}`, readFileSync(join(ROOT, '.github', 'workflows', name), 'utf8'));
  }
  return { text, diag: null, plistProblems: null };
}

/** A copy of the tree with one anchor in one file replaced; null when the anchor is not there exactly once. */
function withEdit(tree, rel, from, to) {
  const was = tree.text.get(rel);
  if (typeof was !== 'string' || was.split(from).length !== 2) return null;
  const text = new Map(tree.text);
  text.set(rel, was.replace(from, () => to));
  return { ...tree, text };
}

/** A copy of the tree with one file added or replaced whole. */
function withFile(tree, rel, body) {
  const text = new Map(tree.text);
  text.set(rel, body);
  return { ...tree, text };
}

// ---------------------------------------------------------------------------
// Reading code
// ---------------------------------------------------------------------------

const sfCache = new Map();
function sfOf(rel, text) {
  const key = `${rel}\u0000${text}`;
  let sf = sfCache.get(key);
  if (sf === undefined) {
    const kind = rel.endsWith('.tsx') ? ts.ScriptKind.TSX : /\.(js|mjs|cjs)$/.test(rel) ? ts.ScriptKind.JS : ts.ScriptKind.TS;
    sf = ts.createSourceFile(rel, text, ts.ScriptTarget.Latest, true, kind);
    sfCache.set(key, sf);
  }
  return sf;
}

function nodesOf(root) {
  const out = [];
  const visit = (n) => {
    out.push(n);
    ts.forEachChild(n, visit);
  };
  visit(root);
  return out;
}

function where(rel, node) {
  return `${rel}:${String(node.getSourceFile().getLineAndCharacterOfPosition(node.getStart()).line + 1)}`;
}

/** A string or template literal's text, a template's substitutions read as `${…}`; or null. */
function literalText(node) {
  if (node === undefined) return null;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isTemplateExpression(node)) return node.head.text + node.templateSpans.map((s) => '${…}' + s.literal.text).join('');
  return null;
}

/** The literal texts a call is handed: each argument, and each element of an array-literal argument. */
function argumentTexts(call) {
  const out = [];
  for (const a of call.arguments) {
    const t = literalText(a);
    if (t !== null) out.push(t);
    if (ts.isArrayLiteralExpression(a)) {
      for (const el of a.elements) {
        const u = literalText(el);
        if (u !== null) out.push(u);
      }
    }
  }
  return out;
}

/** The name a call's callee ends in: `spawn(…)` and `cp.spawn(…)` both read `spawn`. */
function calleeName(call) {
  const e = call.expression;
  if (ts.isIdentifier(e)) return e.text;
  if (ts.isPropertyAccessExpression(e)) return e.name.text;
  if (ts.isElementAccessExpression(e)) return literalText(e.argumentExpression);
  return null;
}

const SPAWNS = new Set(['spawn', 'spawnSync', 'execFile', 'execFileSync', 'exec', 'execSync', 'fork']);
const OPEN_PROGRAM = /^(\/usr\/bin\/)?open$/;
const TORTIE = /tortie:/i;
const SHELL_OPEN = /(^|[\s;&|(`'"])(\/usr\/bin\/)?open\s+(?:-\S+\s+)*["']?tortie:/im;
const LSREGISTER = /(^|[\s/;&|(`'"])lsregister(\s|$|['"])/m;
const OPENERS = new Set(['openExternal', 'openURL', 'openPath']);
/** The calls a method can be reached through by its name as a string. */
const BY_NAME = new Set(['get', 'apply', 'call', 'bind', 'invoke']);

/** A shell script's code: its lines with comments taken out. */
function shellCode(text) {
  return text
    .split('\n')
    .map((line) => (line.startsWith('#!') ? '' : line.replace(/(^|\s)#.*$/, '$1')))
    .join('\n');
}

function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (value !== null && typeof value === 'object') {
    return `{${Object.keys(value)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${canonical(value[k])}`)
      .join(',')}}`;
  }
  return JSON.stringify(value ?? null);
}

/** Every key at any depth of a parsed value. */
function keysDeep(value, out = []) {
  if (Array.isArray(value)) for (const v of value) keysDeep(v, out);
  else if (value !== null && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      out.push(k);
      keysDeep(v, out);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// U1 to U5 and U7: the text clauses
// ---------------------------------------------------------------------------

function ruleU1(tree) {
  let yml;
  try {
    yml = loadYaml(tree.text.get('electron-builder.yml'));
  } catch (err) {
    return [`electron-builder.yml is not YAML this gate can read: ${err instanceof Error ? err.message : String(err)}`];
  }
  return keysDeep(yml).includes('CFBundleURLTypes')
    ? ['electron-builder.yml declares CFBundleURLTypes; the scheme lives in build/url-scheme/release.json alone, so `npm run package`, `package:dir` and every probe copy declare none (D24)']
    : [];
}

function ruleU2(tree) {
  const text = tree.text.get(RELEASE_CONFIG);
  if (typeof text !== 'string') return [`${RELEASE_CONFIG} does not exist`];
  let got;
  try {
    got = JSON.parse(text);
  } catch (err) {
    return [`${RELEASE_CONFIG} is not JSON: ${err instanceof Error ? err.message : String(err)}`];
  }
  return canonical(got) === canonical(RELEASE_CONFIG_WANT)
    ? []
    : [`${RELEASE_CONFIG} reads ${canonical(got)}, not D24's ${canonical(RELEASE_CONFIG_WANT)}: it extends electron-builder.yml and adds the one scheme entry and nothing else`];
}

/** The electron-builder argv a package.json script hands it, or null. */
function scriptBuilderArgv(tree, name) {
  let pkg;
  try {
    pkg = JSON.parse(tree.text.get('package.json'));
  } catch {
    return null;
  }
  const script = pkg?.scripts?.[name];
  if (typeof script !== 'string') return null;
  const seg = script.split('&&').map((s) => s.trim()).find((s) => /^(npx\s+)?electron-builder(\s|$)/.test(s));
  return seg === undefined ? null : seg.replace(/^(npx\s+)?electron-builder\s*/, '').split(/\s+/).filter((s) => s.length > 0);
}

/** The release job's one electron-builder argv, read from its step's run text; or null. */
function releaseLaneArgv(tree) {
  let wf;
  try {
    wf = loadYaml(tree.text.get('.github/workflows/release.yml'));
  } catch {
    return null;
  }
  const lines = [];
  for (const s of Array.isArray(wf?.jobs?.release?.steps) ? wf.jobs.release.steps : []) {
    if (typeof s.run !== 'string') continue;
    for (const line of s.run.replace(/\\\n\s*/g, ' ').split('\n')) {
      if (/^\s*(npx\s+)?electron-builder\s/.test(line)) lines.push(line.trim());
    }
  }
  if (lines.length !== 1 || /["'`$]/.test(lines[0])) return null;
  return lines[0].replace(/^(npx\s+)?electron-builder\s*/, '').split(/\s+/).filter((s) => s.length > 0);
}

function ruleU3(tree) {
  const out = [];
  let pkg = null;
  try {
    pkg = JSON.parse(tree.text.get('package.json'));
  } catch {
    out.push('package.json is not JSON');
  }
  for (const [name, script] of Object.entries(pkg?.scripts ?? {})) {
    if (/url-scheme\/release\.json|CFBundleURLTypes|extendInfo/.test(String(script))) {
      out.push(`package.json's ${name} script names ${RELEASE_CONFIG}, extendInfo or CFBundleURLTypes; only the release job and the diagnostic package declare the scheme`);
    }
  }
  for (const name of ['package', 'package:dir']) {
    const argv = scriptBuilderArgv(tree, name);
    if (argv === null) out.push(`package.json's ${name} script runs no electron-builder this gate can read`);
    else if (argv.some((a) => /^--?c(onfig)?(\.|=|$)/.test(a) || /^--em\./.test(a))) {
      out.push(`package.json's ${name} hands electron-builder ${argv.join(' ')}; it hands no config, so its copy declares no scheme (D24)`);
    }
  }
  for (const [rel, text] of tree.text) {
    if (!rel.startsWith('.github/workflows/')) continue;
    let wf;
    try {
      wf = loadYaml(text);
    } catch {
      out.push(`${rel} is not YAML this gate can read`);
      continue;
    }
    for (const [job, body] of Object.entries(wf?.jobs ?? {})) {
      const named = /url-scheme\/release\.json|CFBundleURLTypes/.test(JSON.stringify(body));
      if (named && !(rel === '.github/workflows/release.yml' && job === 'release')) {
        out.push(`${rel}'s ${job} job names ${RELEASE_CONFIG} or CFBundleURLTypes; only release.yml's release job packs with it`);
      }
    }
  }
  const lane = releaseLaneArgv(tree);
  if (lane === null || lane.filter((a, i) => a === '--config' && lane[i + 1] === RELEASE_CONFIG).length !== 1) {
    out.push(`release.yml's release job does not hand electron-builder \`--config ${RELEASE_CONFIG}\` once, so the release would open no join link`);
  }
  for (const [rel, text] of tree.text) out.push(...perFile('U3', rel, text, u3File));
  return out;
}

/** U3 over one file under src/ or build/. */
function u3File(rel, text) {
  const out = [];
  if (rel.startsWith('src/') && /url-scheme\/release\.json|CFBundleURLTypes/.test(text)) {
    out.push(`${rel} names ${RELEASE_CONFIG} or CFBundleURLTypes; nothing under src/ packages the app`);
  }
  if (!rel.startsWith('build/') || rel === RELEASE_CONFIG || NAMERS.includes(rel)) return out;
  if (/url-scheme\/release\.json/.test(text)) out.push(`${rel} names ${RELEASE_CONFIG}; under build/ only ${NAMERS.join(', ')} may`);
  if (CODE.test(rel) && text.includes('CFBundleURLTypes')) out.push(...schemeComposed(rel, text));
  return out;
}

/**
 * Where a build script COMPOSES a link scheme for electron-builder: an override
 * string naming extendInfo and CFBundleURLTypes (`-c.mac.extendInfo.…`), or a
 * `CFBundleURLTypes` key inside an `extendInfo` object. A reader that only
 * looks for the key in a plist (conformance-ios.mjs's phone rule, a probe's
 * check of a copy) composes neither, and stays green.
 */
function schemeComposed(rel, text) {
  const out = [];
  for (const n of nodesOf(sfOf(rel, text))) {
    const lit = literalText(n);
    if (lit !== null && lit.includes('CFBundleURLTypes') && lit.includes('extendInfo')) {
      out.push(`${where(rel, n)} hands electron-builder an extendInfo CFBundleURLTypes; a probe's or a rehearsal's copy declares no scheme (D24)`);
    }
    if (ts.isPropertyAssignment(n) && n.name.getText().replace(/['"]/g, '') === 'CFBundleURLTypes') {
      for (let p = n.parent; p !== undefined; p = p.parent) {
        if (ts.isPropertyAssignment(p) && p.name.getText().replace(/['"]/g, '') === 'extendInfo') {
          out.push(`${where(rel, n)} composes an extendInfo CFBundleURLTypes; only ${RELEASE_CONFIG} declares the scheme (D24)`);
          break;
        }
      }
    }
  }
  return out;
}

/**
 * One file's findings for one clause, read once per (clause, file, text). An
 * attack changes one or two files, so every other file is answered from here.
 */
const fileMemo = new Map();
function perFile(clause, rel, text, read) {
  const key = `${clause}\u0000${rel}`;
  const seen = fileMemo.get(key) ?? [];
  const hit = seen.find((e) => e.text === text);
  if (hit !== undefined) return hit.findings;
  const findings = read(rel, text);
  seen.push({ text, findings });
  fileMemo.set(key, seen);
  return findings;
}

function ruleU4(tree) {
  const out = [];
  for (const [rel, text] of tree.text) {
    if (!(rel.startsWith('src/') || rel.startsWith('build/')) || rel === SELF) continue;
    out.push(...perFile('U4', rel, text, u4File));
  }
  return out;
}

/** U4 over one file. */
function u4File(rel, text) {
  const out = [];
  if (!/ProtocolClient|lsregister|tortie:/i.test(text)) return out;
  if (SHELL.test(rel)) {
    const code = shellCode(text);
    if (/ProtocolClient/.test(code)) out.push(`${rel} names a protocol-client API`);
    if (LSREGISTER.test(code)) out.push(`${rel} runs lsregister; nothing registers a copy with LaunchServices`);
    if (SHELL_OPEN.test(code)) out.push(`${rel} opens a tortie: link; a test emits open-url in main instead (D25 (4))`);
    return out;
  }
  if (CODE.test(rel)) {
    for (const n of nodesOf(sfOf(rel, text))) {
      if ((ts.isIdentifier(n) || ts.isPrivateIdentifier(n)) && PROTOCOL_CLIENT.includes(n.text)) {
        out.push(`${where(rel, n)} names ${n.text}; Tortie never registers a scheme by hand (D25 (4))`);
      }
      const lit = literalText(n);
      if (lit !== null && PROTOCOL_CLIENT.includes(lit)) {
        const p = n.parent;
        const reached = (ts.isElementAccessExpression(p) && p.argumentExpression === n) || (ts.isCallExpression(p) && BY_NAME.has(calleeName(p) ?? ''));
        if (reached) out.push(`${where(rel, n)} reaches ${lit} by its name; Tortie never registers a scheme by hand (D25 (4))`);
      }
      if (!ts.isCallExpression(n)) continue;
      const name = calleeName(n) ?? '';
      const args = argumentTexts(n);
      if (SPAWNS.has(name) && args.some((a) => LSREGISTER.test(a))) out.push(`${where(rel, n)} hands lsregister to ${name}; nothing registers a copy with LaunchServices`);
      if (SPAWNS.has(name) && args.some((a) => SHELL_OPEN.test(a))) out.push(`${where(rel, n)} hands ${name} a shell command that opens a tortie: link`);
      if (args.some((a) => OPEN_PROGRAM.test(a)) && args.some((a) => TORTIE.test(a))) out.push(`${where(rel, n)} hands open a tortie: link; a test emits open-url in main instead (D25 (4))`);
      if (OPENERS.has(name) && args.some((a) => TORTIE.test(a))) out.push(`${where(rel, n)} hands ${name} a tortie: link, which LaunchServices would deliver to whichever copy claims it`);
    }
  }
  return out;
}

/** Is this call a log call: `<x>.info(…)` and its siblings, `console.*`, or logEvent? */
function isLogCall(call) {
  const e = call.expression;
  if (ts.isIdentifier(e)) return e.text === 'logEvent';
  return ts.isPropertyAccessExpression(e) && LOG_METHODS.includes(e.name.text);
}

function ruleU5(tree) {
  const out = [];
  for (const [rel, text] of tree.text) {
    const inScope = (rel.startsWith('src/main/sharing/') && !rel.includes('/__tests__/')) || rel === 'src/main/pocket/invites.ts';
    if (!inScope || !CODE.test(rel)) continue;
    for (const n of nodesOf(sfOf(rel, text))) {
      if (!ts.isCallExpression(n) || !isLogCall(n)) continue;
      for (const m of n.arguments.flatMap((a) => nodesOf(a))) {
        const name = ts.isIdentifier(m) ? m.text : ts.isPropertyAssignment(m) && ts.isStringLiteral(m.name) ? m.name.text : null;
        if (name !== null && LOG_BANNED.includes(name)) {
          out.push(`${where(rel, m)}: a log call names \`${name}\`; a sharing log line carries a reason word and a length, never the link or its secret (D25 (5))`);
        }
      }
    }
  }
  return out;
}

/** The functions a file declares under a name: declarations, or consts holding a function. */
function functionsNamed(sf, name) {
  return nodesOf(sf).filter(
    (n) =>
      (ts.isFunctionDeclaration(n) && n.name?.text === name) ||
      (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.name.text === name && n.initializer !== undefined && (ts.isArrowFunction(n.initializer) || ts.isFunctionExpression(n.initializer)))
  );
}
const fnOf = (decl) => (ts.isVariableDeclaration(decl) ? decl.initializer : decl);

/** `<x>.on('<event>', …)` and its siblings. */
function isListen(n, event) {
  return (
    ts.isCallExpression(n) &&
    ts.isPropertyAccessExpression(n.expression) &&
    ['on', 'once', 'addListener', 'prependListener', 'prependOnceListener'].includes(n.expression.name.text) &&
    n.arguments.length >= 1 &&
    literalText(n.arguments[0]) === event
  );
}

/** Is this call a statement of the `will-finish-launching` listener's own body (not nested deeper)? */
function directlyInWillFinishLaunching(call) {
  const stmt = call.parent;
  const block = stmt?.parent;
  const fn = block?.parent;
  const listen = fn?.parent;
  return (
    stmt !== undefined &&
    ts.isExpressionStatement(stmt) &&
    block !== undefined &&
    ts.isBlock(block) &&
    fn !== undefined &&
    (ts.isArrowFunction(fn) || ts.isFunctionExpression(fn)) &&
    listen !== undefined &&
    isListen(listen, 'will-finish-launching') &&
    listen.arguments[1] === fn
  );
}

function ruleU7(tree) {
  const out = [];
  const index = 'src/main/index.ts';
  const arrival = 'src/main/sharing/arrival.ts';
  const isf = sfOf(index, tree.text.get(index) ?? '');
  const installs = nodesOf(isf).filter((n) => ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'installJoinLinkListener');
  if (installs.length !== 1) out.push(`${index} calls installJoinLinkListener ${String(installs.length)} times; once, inside will-finish-launching (D19)`);
  for (const call of installs) {
    if (!directlyInWillFinishLaunching(call)) {
      out.push(`${where(index, call)}: installJoinLinkListener is not a statement of the will-finish-launching listener itself, so a link that launches Tortie can be lost (D19)`);
    }
    const deps = call.arguments[1];
    const reveal = deps !== undefined && ts.isObjectLiteralExpression(deps) ? deps.properties.find((q) => q.name !== undefined && q.name.getText() === 'reveal') : undefined;
    const revealOk = reveal !== undefined && ts.isPropertyAssignment(reveal) && ts.isIdentifier(reveal.initializer) && reveal.initializer.text === 'revealAppWindow';
    if (!revealOk) out.push(`${where(index, call)}: the listener's reveal is not revealAppWindow, which never steals the focus (D22)`);
  }
  const reveals = functionsNamed(isf, 'revealAppWindow');
  if (reveals.length !== 1) out.push(`${index} declares revealAppWindow ${String(reveals.length)} times, not once`);
  for (const decl of reveals) {
    for (const n of nodesOf(decl)) {
      if (ts.isIdentifier(n) && n.text === 'steal') out.push(`${where(index, n)}: revealAppWindow names steal; an arrival never takes the focus by force (D22)`);
      if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && n.expression.name.text === 'focus' && n.expression.expression.getText() === 'app') {
        out.push(`${where(index, n)}: revealAppWindow calls app.focus; only the window asks for the focus, and macOS decides (D22)`);
      }
      if ((ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'createWindow') || (ts.isNewExpression(n) && n.expression.getText() === 'BrowserWindow')) {
        out.push(`${where(index, n)}: revealAppWindow builds a window; before the window exists the link waits for the window's own pull (D20)`);
      }
    }
  }
  for (const [rel, text] of tree.text) {
    if (!rel.startsWith('src/main/') || rel.includes('/__tests__/') || !CODE.test(rel)) continue;
    out.push(
      ...perFile('U7', rel, text, () => {
        if (!text.includes('open-url')) return rel === arrival ? [`${arrival} does not listen for open-url (D19)`] : [];
        const listens = nodesOf(sfOf(rel, text)).filter((n) => isListen(n, 'open-url'));
        const allowed = rel === arrival ? 1 : 0;
        return listens.length === allowed ? [] : [`${rel} listens for open-url ${String(listens.length)} times; only ${arrival} does, once (D19)`];
      })
    );
  }
  const asf = sfOf(arrival, tree.text.get(arrival) ?? '');
  const receivers = functionsNamed(asf, 'receiveJoinLink');
  if (receivers.length !== 1) out.push(`${arrival} declares receiveJoinLink ${String(receivers.length)} times, not once`);
  for (const decl of receivers) {
    const fn = fnOf(decl);
    const event = fn.parameters[0]?.name.getText();
    const url = fn.parameters[1]?.name.getText();
    const stmts = fn.body !== undefined && ts.isBlock(fn.body) ? fn.body.statements : [];
    const first = stmts[0];
    if (!(first !== undefined && ts.isExpressionStatement(first) && first.expression.getText().replace(/\s+/g, '') === `${event}.preventDefault()`)) {
      out.push(`${where(arrival, first ?? fn)}: receiveJoinLink's first statement is not \`${event}.preventDefault()\` (D19)`);
    }
    const second = stmts[1];
    const asksScheme =
      second !== undefined &&
      ts.isIfStatement(second) &&
      nodesOf(second.expression).some((n) => ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'hasTortieScheme' && n.arguments[0]?.getText() === url);
    if (!asksScheme) out.push(`${where(arrival, second ?? fn)}: receiveJoinLink's second statement does not ask hasTortieScheme(${url ?? 'url'}); the scheme is checked before anything else (D19)`);
  }
  return out;
}

// ---------------------------------------------------------------------------
// U6: electron-builder's own reader
// ---------------------------------------------------------------------------

const requireRoot = createRequire(join(ROOT, 'package.json'));

/**
 * Resolutions already made, keyed by everything one reads: the command line
 * (a config file's path replaced by its text), package.json, the yml, and the
 * release config when the command line or its config names it. An attack that
 * changes one input resolves only the lanes that read it.
 */
const resolutions = new Map();

/** {@link effectiveConfig}, asked once per distinct input. */
async function resolvedConfig(argv, projectDir, tree) {
  const configAt = argv.indexOf('--config');
  const configText = configAt === -1 ? '' : readFileSync(resolve(projectDir, argv[configAt + 1]), 'utf8');
  const shown = argv.map((a, i) => (i === configAt + 1 && configAt !== -1 ? `<config ${configText}>` : a)).join(' ');
  const readsRelease = shown.includes(RELEASE_CONFIG);
  const key = [shown, tree.text.get('package.json'), tree.text.get('electron-builder.yml'), readsRelease ? tree.text.get(RELEASE_CONFIG) : ''].join('\u0000');
  let got = resolutions.get(key);
  if (got === undefined) {
    got = await effectiveConfig(argv, projectDir);
    resolutions.set(key, got);
  }
  return got;
}

/** Resolve one argv in `projectDir` as electron-builder does, its own log held quiet. */
async function effectiveConfig(argv, projectDir) {
  const { createYargs, configureBuildCommand, normalizeOptions } = requireRoot('electron-builder/out/builder.js');
  const { Packager } = requireRoot('app-builder-lib');
  const { log } = requireRoot('builder-util');
  const stream = log.stream;
  log.stream = { write: () => true };
  try {
    const args = configureBuildCommand(createYargs()).parse(argv);
    const packager = new Packager(normalizeOptions({ ...args, projectDir }));
    await packager.validateConfig();
    return JSON.parse(JSON.stringify(packager.config));
  } finally {
    log.stream = stream;
  }
}

/** A resolved config with the scheme and the consumed `extends` taken out: "nothing else moved". */
function withoutScheme(config) {
  const copy = JSON.parse(JSON.stringify(config));
  delete copy.extends;
  if (copy.mac?.extendInfo !== undefined) delete copy.mac.extendInfo.CFBundleURLTypes;
  return canonical(copy);
}

async function ruleU6(tree) {
  const out = [];
  const lane = releaseLaneArgv(tree);
  const pkgArgv = scriptBuilderArgv(tree, 'package');
  const dirArgv = scriptBuilderArgv(tree, 'package:dir');
  if (lane === null || pkgArgv === null || dirArgv === null) {
    return ['the release job, package or package:dir hands electron-builder no command line this gate can read'];
  }
  let yml;
  try {
    yml = loadYaml(tree.text.get('electron-builder.yml'));
  } catch {
    return ['electron-builder.yml is not YAML'];
  }
  const docTypes = canonical(yml?.mac?.extendInfo?.CFBundleDocumentTypes);
  const diag = tree.diag ?? builderConfig;
  const project = mkdtempSync(join(tmpdir(), 'tortie-gate-urlscheme-'));
  try {
    for (const rel of ['package.json', 'electron-builder.yml', RELEASE_CONFIG]) {
      mkdirSync(dirname(join(project, rel)), { recursive: true });
      writeFileSync(join(project, rel), tree.text.get(rel) ?? '');
    }
    const configFile = (name, config) => {
      const p = join(project, `${name}.json`);
      writeFileSync(p, JSON.stringify(config, null, 2));
      return p;
    };
    const resolve1 = (argv) => resolvedConfig(argv, project, tree);
    const resolved = {
      package: await resolve1(pkgArgv),
      'package:dir': await resolve1(dirArgv),
      'the release lane': await resolve1(lane),
      'the diagnostic DMG': await resolve1(builderArgs({ dir: false, configPath: configFile('diag-dmg', diag({ notarize: true, dir: false })) })),
      'the diagnostic --dir copy': await resolve1(builderArgs({ dir: true, configPath: configFile('diag-dir', diag({ notarize: false, dir: true })) }))
    };
    const none = ['package', 'package:dir', 'the diagnostic --dir copy'];
    const declares = ['the release lane', 'the diagnostic DMG'];
    for (const name of [...none, ...declares]) {
      const ext = resolved[name]?.mac?.extendInfo ?? {};
      if (canonical(ext.CFBundleDocumentTypes) !== docTypes) out.push(`${name} resolves to document types other than electron-builder.yml's own`);
      const has = Object.prototype.hasOwnProperty.call(ext, 'CFBundleURLTypes');
      if (none.includes(name) && has) out.push(`${name} resolves to CFBundleURLTypes ${canonical(ext.CFBundleURLTypes)}; it declares no scheme (D24)`);
      if (declares.includes(name) && canonical(ext.CFBundleURLTypes) !== canonical(WANT_URL_TYPES)) {
        out.push(`${name} resolves to CFBundleURLTypes ${has ? canonical(ext.CFBundleURLTypes) : 'absent'}, not D24's ${canonical(WANT_URL_TYPES)}`);
      }
    }
    // Nothing else moved: each declaring lane against the same lane with the yml in the release config's place.
    const laneWithout = lane.filter((a, i) => a !== '--config' && lane[i - 1] !== '--config');
    if (withoutScheme(resolved['the release lane']) !== withoutScheme(await resolve1(laneWithout))) {
      out.push(`the release lane with --config ${RELEASE_CONFIG} resolves to more than the lane without it plus the scheme`);
    }
    const dmgOverYml = { ...diag({ notarize: true, dir: false }), extends: 'electron-builder.yml' };
    if (withoutScheme(resolved['the diagnostic DMG']) !== withoutScheme(await resolve1(builderArgs({ dir: false, configPath: configFile('diag-dmg-yml', dmgOverYml) })))) {
      out.push('the diagnostic DMG resolves to more than the same config over electron-builder.yml plus the scheme');
    }
  } catch (err) {
    out.push(`electron-builder's reader refused a lane: ${err instanceof Error ? err.message.split('\n')[0] : String(err)}`);
  } finally {
    rmSync(project, { recursive: true, force: true });
  }
  return out;
}

// ---------------------------------------------------------------------------
// U8: the doctypes rule over its fixtures
// ---------------------------------------------------------------------------

function plistCases() {
  const data = JSON.parse(readFileSync(join(ROOT, FIXTURES, 'plists.json'), 'utf8'));
  const yml = declaredDocumentTypes(ROOT);
  const docs = (v) => (v === 'yml' ? yml : v === 'yml-but-last' ? yml.slice(0, -1) : v);
  return data.cases.map((c) => {
    const plist = {};
    for (const [k, v] of Object.entries(c.plist)) plist[k] = k === 'CFBundleDocumentTypes' ? docs(v) : v === 'release' ? WANT_URL_TYPES : v;
    return { name: c.name, owner: c.owner, plist, opts: { declared: docs(c.declared), scheme: c.scheme === 'release' ? WANT_URL_TYPES : c.scheme, release: c.release } };
  });
}

function ruleU8(tree) {
  const out = [];
  const judge = tree.plistProblems ?? plistProblems;
  const owners = new Set();
  for (const c of plistCases()) {
    const problems = judge(c.plist, c.opts);
    if (c.owner === null && problems.length > 0) out.push(`plists.json "${c.name}" is refused: ${problems[0]}`);
    if (c.owner !== null && problems.length === 0) out.push(`plists.json "${c.name}" passes; rule ${c.owner} refuses it`);
    if (c.owner !== null) owners.add(c.owner);
  }
  for (const rule of PLIST_RULES) if (!owners.has(rule)) out.push(`no shape in plists.json is owned by ${rule}, so its ablation cannot be read`);
  return out;
}

/** Each doctypes rule taken out lets the shape it owns through. */
function plistAblations() {
  const findings = [];
  let count = 0;
  for (const c of plistCases()) {
    if (c.owner === null) continue;
    count += 1;
    if (plistProblems(c.plist, c.opts, c.owner).length !== 0) findings.push(`plists.json "${c.name}" is still refused with ${c.owner} taken out, so another rule owns it too`);
  }
  return { findings, count };
}

// ---------------------------------------------------------------------------
// The clauses and their attacks
// ---------------------------------------------------------------------------

const YML_EXTEND_INFO = '  extendInfo:\n    CFBundleDocumentTypes:';
const YML_WITH_SCHEME = '  extendInfo:\n    CFBundleURLTypes:\n      - CFBundleURLName: Tortie join link\n        CFBundleURLSchemes: [tortie]\n        CFBundleTypeRole: Editor\n    CFBundleDocumentTypes:';
const REORDERED = '{"mac":{"extendInfo":{"CFBundleURLTypes":[{"CFBundleTypeRole":"Editor","CFBundleURLSchemes":["tortie"],"CFBundleURLName":"Tortie join link"}]}},"extends":"electron-builder.yml"}';
const LISTENER = "  installJoinLinkListener(app, {\n    ready: () => app.isReady(),\n    quitting: () => appLifecycleState() === 'quitting',\n    reveal: revealAppWindow\n  });\n});";

/** The hostile shapes of fixtures/sources.json for one clause: [name, make, red]. */
function sourceCases(clause) {
  const data = JSON.parse(readFileSync(join(ROOT, FIXTURES, 'sources.json'), 'utf8'));
  return data.cases.filter((c) => c.clause === clause).map((c) => [c.name, (t) => withFile(t, c.file, c.text), c.red]);
}

const CLAUSES = [
  {
    id: 'U1',
    title: 'electron-builder.yml declares no CFBundleURLTypes',
    ask: ruleU1,
    attacks: [
      ['the scheme added to the yml\'s extendInfo', (t) => withEdit(t, 'electron-builder.yml', YML_EXTEND_INFO, YML_WITH_SCHEME)],
      ['the scheme added at the top of the yml', (t) => withEdit(t, 'electron-builder.yml', 'productName: Tortie\n', 'productName: Tortie\nextendInfo:\n  CFBundleURLTypes: []\n')]
    ],
    controls: [['a comment in the yml that names it', (t) => withEdit(t, 'electron-builder.yml', 'productName: Tortie\n', 'productName: Tortie\n# CFBundleURLTypes lives in build/url-scheme/release.json\n')]]
  },
  {
    id: 'U2',
    title: 'build/url-scheme/release.json is exactly D24\'s',
    ask: ruleU2,
    attacks: [
      ['a second scheme', (t) => withFile(t, RELEASE_CONFIG, JSON.stringify({ ...RELEASE_CONFIG_WANT, mac: { extendInfo: { CFBundleURLTypes: [{ ...WANT_URL_TYPES[0], CFBundleURLSchemes: ['tortie', 'gmux'] }] } } }))],
      ['the role Viewer', (t) => withFile(t, RELEASE_CONFIG, JSON.stringify({ ...RELEASE_CONFIG_WANT, mac: { extendInfo: { CFBundleURLTypes: [{ ...WANT_URL_TYPES[0], CFBundleTypeRole: 'Viewer' }] } } }))],
      ['extends removed', (t) => withFile(t, RELEASE_CONFIG, JSON.stringify({ mac: RELEASE_CONFIG_WANT.mac }))],
      ['one more setting', (t) => withFile(t, RELEASE_CONFIG, JSON.stringify({ ...RELEASE_CONFIG_WANT, appId: 'com.example.other' }))]
    ],
    controls: [['the same keys in another order', (t) => withFile(t, RELEASE_CONFIG, REORDERED)]]
  },
  {
    id: 'U3',
    title: 'only the release job and the diagnostic package pack with release.json; package and package:dir hand no config',
    ask: ruleU3,
    attacks: [
      ['package:dir handed the release config', (t) => withEdit(t, 'package.json', 'electron-builder --mac --dir"', 'electron-builder --mac --dir --config build/url-scheme/release.json"')],
      ['package handed a -c override', (t) => withEdit(t, 'package.json', 'electron-builder --mac --publish never"', 'electron-builder --mac --publish never -c.mac.extendInfo.CFBundleTypeRole=Editor"')],
      ['the diagnostic job naming it', (t) => withEdit(t, '.github/workflows/release.yml', '          node build/diagnostic/package.mjs \\\n', '          node build/diagnostic/package.mjs --config build/url-scheme/release.json \\\n')],
      ['the release job no longer naming it', (t) => withEdit(t, '.github/workflows/release.yml', '            --config build/url-scheme/release.json \\\n', '')],
      ['a probe that packs with it', (t) => withFile(t, 'build/zz-p999/pack.mjs', "export const argv = ['--mac', '--dir', '--config', 'build/url-scheme/release.json'];\n")],
      ['a rehearsal that runs electron-builder with its own scheme', (t) => withFile(t, 'build/zz-p999/rehearse.mjs', "export const argv = ['electron-builder', '--mac', '--dir', '-c.mac.extendInfo.CFBundleURLTypes=x'];\n")],
      ['a probe that writes a config declaring a scheme', (t) => withFile(t, 'build/zz-p999/config.mjs', "export const config = { extends: 'electron-builder.yml', mac: { extendInfo: { CFBundleURLTypes: [] } } };\n")],
      ['a src file naming the plist key', (t) => withFile(t, 'src/main/zz-plist.ts', "export const key = 'CFBundleURLTypes';\n")]
    ],
    controls: [
      ['this gate\'s own script beside assert:doctypes', (t) => withEdit(t, 'package.json', '"assert:doctypes": "node build/assert-document-types.mjs"', '"assert:doctypes": "node build/assert-document-types.mjs",\n    "gate:urlscheme:again": "node build/assert-url-scheme.mjs"')],
      ['a probe that reads a copy\'s plist for the key', (t) => withFile(t, 'build/zz-p999/read-plist.mjs', "export const declares = (plist) => 'CFBundleURLTypes' in plist;\n")],
      ['a probe that fakes a plist holding the key', (t) => withFile(t, 'build/zz-p999/fake-plist.mjs', "export const plist = { CFBundleIdentifier: 'com.example.p999', CFBundleURLTypes: [] };\n")]
    ]
  },
  { id: 'U4', title: 'nothing registers a scheme, runs lsregister, or opens a tortie: link', ask: ruleU4, fromFixtures: true },
  { id: 'U5', title: 'no sharing log call names secret, ps, link, url or text', ask: ruleU5, fromFixtures: true },
  {
    id: 'U6',
    title: 'electron-builder\'s own reader: the scheme in the release lane and the diagnostic DMG alone, nothing else moved',
    ask: ruleU6,
    attacks: [
      ['the yml declaring the scheme', (t) => withEdit(t, 'electron-builder.yml', YML_EXTEND_INFO, YML_WITH_SCHEME)],
      ['release.json without the scheme', (t) => withFile(t, RELEASE_CONFIG, JSON.stringify({ extends: 'electron-builder.yml' }))],
      ['release.json not extending the yml', (t) => withFile(t, RELEASE_CONFIG, JSON.stringify({ mac: RELEASE_CONFIG_WANT.mac }))],
      ['release.json carrying document types of its own', (t) => withFile(t, RELEASE_CONFIG, JSON.stringify({ extends: 'electron-builder.yml', mac: { extendInfo: { ...RELEASE_CONFIG_WANT.mac.extendInfo, CFBundleDocumentTypes: [{ CFBundleTypeName: 'Folder', CFBundleTypeRole: 'Viewer', LSHandlerRank: 'Alternate', LSItemContentTypes: ['public.folder'] }] } } }))],
      ['release.json changing the app id', (t) => withFile(t, RELEASE_CONFIG, JSON.stringify({ ...RELEASE_CONFIG_WANT, appId: 'com.example.other' }))],
      ['the diagnostic --dir copy extending the release config', (t) => ({ ...t, diag: (shape) => ({ ...builderConfig(shape), extends: RELEASE_CONFIG }) })],
      ['the diagnostic DMG extending the yml', (t) => ({ ...t, diag: (shape) => ({ ...builderConfig(shape), extends: 'electron-builder.yml' }) })]
    ],
    controls: [['release.json with its keys in another order', (t) => withFile(t, RELEASE_CONFIG, REORDERED)]]
  },
  {
    id: 'U7',
    title: 'the listener is registered once, in will-finish-launching, asks preventDefault then the scheme, and an arrival never steals the focus',
    ask: ruleU7,
    attacks: [
      ['the listener registered at module scope instead', (t) => withEdit(t, 'src/main/index.ts', LISTENER, `});\n${LISTENER.slice(0, -4).replace(/^ {2}/gm, '')}`)],
      ['the listener registered a second later', (t) => withEdit(t, 'src/main/index.ts', LISTENER, LISTENER.replace('  installJoinLinkListener(app, {', '  setTimeout(() => installJoinLinkListener(app, {').replace('  });\n});', '  }), 1_000);\n});'))],
      ['a second listener in index.ts', (t) => withEdit(t, 'src/main/index.ts', '  installJoinLinkListener(app, {', "  app.on('open-url', (e) => e.preventDefault());\n  installJoinLinkListener(app, {")],
      ['the arrival revealed by showAppWindow', (t) => withEdit(t, 'src/main/index.ts', '    reveal: revealAppWindow\n', '    reveal: showAppWindow\n')],
      ['revealAppWindow stealing the focus', (t) => withEdit(t, 'src/main/index.ts', '  if (!win.isVisible()) win.showInactive();\n  win.focus();\n}', '  if (!win.isVisible()) win.showInactive();\n  win.focus();\n  app.focus({ steal: true });\n}')],
      ['revealAppWindow building a window', (t) => withEdit(t, 'src/main/index.ts', '  if (win === null) return;\n  if (win.isMinimized()) win.restore();\n  if (!win.isVisible()) win.showInactive();', '  if (win === null) {\n    mainWindow = createWindow();\n    return;\n  }\n  if (win.isMinimized()) win.restore();\n  if (!win.isVisible()) win.showInactive();')],
      ['preventDefault after the scheme', (t) => withEdit(t, 'src/main/sharing/arrival.ts', "  event.preventDefault();\n  if (!hasTortieScheme(url)) return dropLine('scheme', sizeOf(url));\n", "  if (!hasTortieScheme(url)) return dropLine('scheme', sizeOf(url));\n  event.preventDefault();\n")],
      ['the quit asked before the scheme', (t) => withEdit(t, 'src/main/sharing/arrival.ts', "  if (!hasTortieScheme(url)) return dropLine('scheme', sizeOf(url));\n  if (deps.quitting()) return dropLine('quitting', sizeOf(url));\n", "  if (deps.quitting()) return dropLine('quitting', sizeOf(url));\n  if (!hasTortieScheme(url)) return dropLine('scheme', sizeOf(url));\n")],
      ['a second open-url listener in arrival.ts', (t) => withEdit(t, 'src/main/sharing/arrival.ts', "  target.on('open-url', (event, url) => {", "  target.on('open-url', () => undefined);\n  target.on('open-url', (event, url) => {")],
      ['a listener elsewhere in main', (t) => withFile(t, 'src/main/zz-elsewhere.ts', "import { app } from 'electron';\napp.on('open-url', (e) => e.preventDefault());\n")]
    ],
    controls: [['a comment that names open-url in main', (t) => withFile(t, 'src/main/zz-comment.ts', "// app.on('open-url') lives in src/main/sharing/arrival.ts alone.\nexport const n = 1;\n")]]
  },
  {
    id: 'U8',
    title: 'assert-document-types.mjs reads every plist shape as it should (D26)',
    ask: ruleU8,
    attacks: [
      ['the doctypes rule passing anything', (t) => ({ ...t, plistProblems: () => [] })],
      ['a scheme in a --dir copy let through', (t) => ({ ...t, plistProblems: (p, o) => plistProblems(p, o, 'scheme-none') })],
      ['a release with no scheme let through', (t) => ({ ...t, plistProblems: (p, o) => plistProblems(p, o, 'scheme-release') })]
    ],
    controls: [['the rule asked through a wrapper', (t) => ({ ...t, plistProblems: (p, o) => [...plistProblems(p, o)] })]]
  }
];

/** The attacks a clause is asked: its own, or for U4 and U5 the shapes in fixtures/sources.json. */
function attacksOf(clause) {
  if (!clause.fromFixtures) return { attacks: clause.attacks, controls: clause.controls ?? [] };
  const cases = sourceCases(clause.id);
  return {
    attacks: cases.filter(([, , red]) => red).map(([name, make]) => [name, make]),
    controls: cases.filter(([, , red]) => !red).map(([name, make]) => [name, make])
  };
}

async function main() {
  const tree = readTree();
  const problems = [];
  let written = 0;
  let red = 0;
  let green = 0;
  let controls = 0;
  for (const clause of CLAUSES) {
    const { attacks, controls: ctl } = attacksOf(clause);
    written += attacks.length;
    controls += ctl.length;
    const findings = await clause.ask(tree);
    if (findings.length > 0) {
      problems.push(...findings.map((f) => `${clause.id}: ${f}`));
      console.log(`${TAG} RED   ${clause.id}  ${clause.title}`);
      for (const f of findings.slice(0, 8)) console.log(`${TAG}         ${f}`);
      console.log(`${TAG}         (its ${String(attacks.length)} attacks and ${String(ctl.length)} controls are asked once it is green over the tree)`);
      continue;
    }
    let r = 0;
    let g = 0;
    for (const [name, make] of attacks) {
      const copy = make(tree);
      if (copy === null) {
        problems.push(`${clause.id}: attack "${name}" finds no anchor in the tree, so it asks nothing`);
        continue;
      }
      const got = await clause.ask(copy);
      if (got.length === 0) problems.push(`${clause.id}: attack "${name}" reads green, so the clause does not ask what it says`);
      else r += 1;
      if (VERBOSE) console.log(`${TAG}         attack "${name}": ${got[0] ?? 'GREEN'}`);
    }
    for (const [name, make] of ctl) {
      const copy = make(tree);
      if (copy === null) {
        problems.push(`${clause.id}: control "${name}" finds no anchor in the tree`);
        continue;
      }
      const got = await clause.ask(copy);
      if (got.length > 0) problems.push(`${clause.id}: control "${name}" reads red (${got[0]}), so the clause refuses a change that keeps the promise`);
      else g += 1;
      if (VERBOSE) console.log(`${TAG}         control "${name}": ${got[0] ?? 'green'}`);
    }
    red += r;
    green += g;
    console.log(`${TAG} ok    ${clause.id}  ${clause.title} (${String(r)} attacks red, ${String(g)} controls green)`);
  }
  const plist = plistAblations();
  problems.push(...plist.findings.map((f) => `U8: ${f}`));
  if (written < ATTACK_FLOOR) problems.push(`the gate writes ${String(written)} attacks against a floor of ${String(ATTACK_FLOOR)}; an attack taken out lowers the floor in the same commit`);
  const ms = Date.now() - t0;
  if (problems.length > 0) {
    console.error(`${TAG} FAILED: ${String(problems.length)} problem${problems.length === 1 ? '' : 's'} (${String(ms)} ms):`);
    for (const p of problems) console.error(`${TAG}   ${p}`);
    process.exit(1);
  }
  console.log(
    `${TAG} PASS: ${String(CLAUSES.length)} clauses green over the tree, ${String(red)} of ${String(written)} attacks each red on its own clause, ` +
      `${String(green)} of ${String(controls)} controls green, ${String(plist.count)} doctypes rules each owning its shape (${String(ms)} ms).`
  );
}

const invoked = process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invoked) {
  main().catch((err) => {
    console.error(`${TAG} FAILED: ${err instanceof Error ? (err.stack ?? err.message) : String(err)}`);
    process.exit(1);
  });
}
