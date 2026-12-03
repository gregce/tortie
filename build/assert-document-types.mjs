#!/usr/bin/env node
/**
 * assert-document-types.mjs — link 2 of the Phase 61 drift chain, and since
 * Phase 378 the proof of the `tortie` link scheme on a built app.
 *
 * Finder decides what Tortie can open by reading the packaged Info.plist.
 * The list itself is owned by src/shared/openable.ts, and link 1
 * (src/shared/__tests__/openable-drift.test.ts) holds the declaration in
 * electron-builder.yml equal to that module. This script is the other link.
 * It holds the plist inside the packaged app equal to the yml, so the chain
 * reads openable.ts equals yml equals Info.plist, and each link is cheap.
 *
 * What it asserts, exactly:
 *
 *  - the plist's CFBundleDocumentTypes equals the yml's declaration, not
 *    one type more, not one fewer, in the same order, key for key;
 *  - every entry carries CFBundleTypeRole Viewer;
 *  - every entry carries LSHandlerRank Alternate, so no Owner and no
 *    Default rank exists anywhere. Tortie never seizes anyone's default app;
 *  - (Phase 378, build/p378/SPEC.md D24, D26) the link scheme. A Shared
 *    Projects join link is a `tortie://join` URL, and macOS hands it to an app
 *    whose plist declares the scheme. Every packaged copy shares the bundle id
 *    com.itavero.tortie, and macOS gives a link to whichever declaring copy it
 *    picks (research 148 §4.8, RFC 8252 §8.1), so ONLY the release and
 *    diagnostic DMGs declare it (his fifth answer of 2026-12-02), through
 *    build/url-scheme/release.json. A plist checked with `--release` must hold
 *    exactly that file's CFBundleURLTypes; any other plist (the `--dir` build
 *    `npm run package:dir` makes, a probe's or a rehearsal's copy) must hold
 *    NO CFBundleURLTypes at all.
 *
 *   node build/assert-document-types.mjs                          the --dir build: release/mac-arm64/Tortie.app
 *   node build/assert-document-types.mjs <Info.plist>             another build that is not a release
 *   node build/assert-document-types.mjs --release <Info.plist>   a release or diagnostic DMG's app
 *
 * The release lane runs the third form on the app it signed (.github/
 * workflows/release.yml), and gate:urlscheme (build/assert-url-scheme.mjs)
 * drives {@link plistProblems} over the fixtures in build/url-scheme/fixtures/
 * with each of its clauses taken out. No test builds a copy that declares the
 * scheme on this Mac: the plist is the proof, and no test ever opens a link.
 *
 * It never touches LaunchServices registration, so it is safe on a machine
 * where the installed /Applications/Tortie.app owns the bundle id.
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'js-yaml';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIR_PLIST = join(repoRoot, 'release', 'mac-arm64', 'Tortie.app', 'Contents', 'Info.plist');
/** The one file that declares the link scheme (Phase 378, D24). */
export const RELEASE_CONFIG = 'build/url-scheme/release.json';

/** One object as canonical JSON, keys sorted, so comparison is byte-stable. */
function canonical(value) {
  if (Array.isArray(value)) {
    return `[${value.map(canonical).join(',')}]`;
  }
  if (value !== null && typeof value === 'object') {
    const keys = Object.keys(value).sort();
    return `{${keys
      .map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`)
      .join(',')}}`;
  }
  return JSON.stringify(value);
}

/** The yml's document types, or null when it declares none. */
export function declaredDocumentTypes(root = repoRoot) {
  const config = load(readFileSync(join(root, 'electron-builder.yml'), 'utf8'));
  const declared = config?.mac?.extendInfo?.CFBundleDocumentTypes;
  return Array.isArray(declared) && declared.length > 0 ? declared : null;
}

/** The release config's link scheme entries, or null when it declares none. */
export function declaredUrlTypes(root = repoRoot) {
  const types = JSON.parse(readFileSync(join(root, RELEASE_CONFIG), 'utf8'))?.mac?.extendInfo?.CFBundleURLTypes;
  return Array.isArray(types) && types.length > 0 ? types : null;
}

/**
 * Every rule a plist must hold, by id, in order. `without` names one to take
 * out (gate:urlscheme's ablations).
 */
export const PLIST_RULES = Object.freeze([
  'doctypes-present',
  'doctypes-count',
  'doctypes-equal',
  'doctypes-viewer',
  'doctypes-alternate',
  'scheme-none',
  'scheme-release'
]);

/**
 * What is wrong with one plist (already read as JSON), as sentences; empty
 * when it is right. `release` says the build is a release or diagnostic DMG.
 */
export function plistProblems(plist, { declared, scheme, release }, without = null) {
  const out = [];
  const on = (rule) => rule !== without;
  const shipped = plist?.CFBundleDocumentTypes;
  if (on('doctypes-present') && !Array.isArray(shipped)) {
    out.push('the plist carries no CFBundleDocumentTypes array. The extendInfo block in electron-builder.yml did not reach the packaged app.');
  }
  const list = Array.isArray(shipped) ? shipped : [];
  if (on('doctypes-count') && Array.isArray(shipped) && shipped.length !== declared.length) {
    out.push(
      `the plist declares ${shipped.length} document types and electron-builder.yml declares ${declared.length}. ` +
        'The two must be equal, not one type more, not one fewer.'
    );
  }
  if (on('doctypes-equal')) {
    for (let index = 0; index < Math.min(declared.length, list.length); index += 1) {
      if (canonical(declared[index]) !== canonical(list[index])) {
        out.push(`entry ${index} differs. electron-builder.yml declares ${canonical(declared[index])} and the plist carries ${canonical(list[index])}.`);
      }
    }
  }
  for (const entry of list) {
    const name = entry?.CFBundleTypeName ?? '(unnamed)';
    if (on('doctypes-viewer') && entry?.CFBundleTypeRole !== 'Viewer') {
      out.push(`entry ${JSON.stringify(name)} carries role ${JSON.stringify(entry?.CFBundleTypeRole)}. Every role must be Viewer.`);
    }
    if (on('doctypes-alternate') && entry?.LSHandlerRank !== 'Alternate') {
      out.push(
        `entry ${JSON.stringify(name)} carries rank ${JSON.stringify(entry?.LSHandlerRank)}. ` +
          'Every rank must be Alternate, and Owner and Default may appear nowhere.'
      );
    }
  }
  const has = plist !== null && typeof plist === 'object' && Object.prototype.hasOwnProperty.call(plist, 'CFBundleURLTypes');
  if (!release && on('scheme-none') && has) {
    out.push(
      `the plist declares CFBundleURLTypes ${canonical(plist.CFBundleURLTypes)}. Only a release or diagnostic DMG declares the ` +
        `link scheme (${RELEASE_CONFIG}); a --dir, probe or rehearsal copy shares the bundle id and would compete for a link.`
    );
  }
  if (release && on('scheme-release') && (!has || canonical(plist.CFBundleURLTypes) !== canonical(scheme))) {
    out.push(
      `the plist's CFBundleURLTypes is ${has ? canonical(plist.CFBundleURLTypes) : 'absent'}, not exactly ${RELEASE_CONFIG}'s ` +
        `${canonical(scheme)}, so the release would not open a join link, or would open another scheme.`
    );
  }
  return out;
}

/** The arguments: `--release` and one plist path, both optional. */
export function parseArgs(argv) {
  const release = argv.includes('--release');
  const rest = argv.filter((a) => a !== '--release');
  if (rest.length > 1 || rest.some((a) => a.startsWith('-'))) return { usage: 'usage: assert-document-types.mjs [--release] [<Info.plist>]' };
  if (release && rest.length === 0) return { usage: '--release names the plist of the release or diagnostic app it checks' };
  return { release, plistPath: rest[0] ?? DIR_PLIST };
}

function main(argv) {
  const args = parseArgs(argv);
  if (args.usage !== undefined) {
    console.error(`[doctypes] ${args.usage}`);
    process.exit(2);
  }
  const { release, plistPath } = args;
  if (!existsSync(plistPath)) {
    console.error(`[doctypes] ${plistPath} is not there. Run npm run package:dir first, or pass the Info.plist path as the one argument.`);
    process.exit(1);
  }
  const declared = declaredDocumentTypes();
  if (declared === null) {
    console.error('[doctypes] electron-builder.yml has no mac.extendInfo.CFBundleDocumentTypes array, so there is nothing to hold the plist equal to.');
    process.exit(1);
  }
  const scheme = declaredUrlTypes();
  if (release && scheme === null) {
    console.error(`[doctypes] ${RELEASE_CONFIG} declares no CFBundleURLTypes, so there is nothing to hold the release's plist equal to.`);
    process.exit(1);
  }
  const plist = JSON.parse(
    execFileSync('plutil', ['-convert', 'json', '-o', '-', plistPath], {
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024
    })
  );
  const problems = plistProblems(plist, { declared, scheme, release });
  if (problems.length > 0) {
    for (const p of problems) console.error(`[doctypes] ${plistPath}: ${p}`);
    process.exit(1);
  }
  console.log(
    `[doctypes] ${plistPath} declares ${plist.CFBundleDocumentTypes.length} document types, equal ` +
      'to electron-builder.yml. Every role is Viewer and every rank is Alternate. ' +
      (release
        ? `It declares exactly ${RELEASE_CONFIG}'s link scheme.`
        : 'It declares no link scheme, as a copy that is not a release must not.')
  );
}

const invoked = process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invoked) main(process.argv.slice(2));
