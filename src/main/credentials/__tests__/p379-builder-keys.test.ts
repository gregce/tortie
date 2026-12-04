/**
 * Phase 379 (build/p379/SPEC.md D26, §9.1 rows KV1 to KV6): the second family
 * of slots in Tortie's own store, where a Mac that joined as an orchestrator
 * keeps the builder keys it was sent.
 *
 * Every test runs the SHIPPING `builderKeyStore` over the domain's test seal
 * (`./test-seal.ts`) on real files in a scratch directory it makes and removes.
 * Every key here is MADE UP in this file: a canary nobody holds, worth nothing
 * after the run, and no real key exists anywhere in this phase. No value is
 * ever printed in an assertion message.
 *
 * WHICH CLAUSE EACH ROW WOULD FAIL WITHOUT, said so a later round can tell a
 * pin from decoration:
 *
 *  - KV1 fails if the seal handed to `sealedVault` is dropped (the file then IS
 *    the record), or if `read` stops going through `backend.get`.
 *  - KV2 fails if the slot gains a provider dot (`claude.<join id>`), because
 *    `isSlotName` and every vendor door would then accept it.
 *  - KV3 fails if `checkBuilderKeysRecord`'s exact-keys check, its sort, its
 *    name rule or its value rule is taken out.
 *  - KV4 fails if the keep removes the old record before the new one is
 *    written, so a write cut short leaves neither.
 *  - KV5 fails if a log call is added to the module.
 *  - KV6 fails if any production file outside `src/main/credentials/` and
 *    `src/main/sharing/` names the module or its app door.
 */

import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  BUILDER_KEYS_NO_JOIN,
  BUILDER_KEYS_REFUSED,
  BUILDER_KEYS_SLOT_PREFIX,
  builderKeyStore,
  builderKeysSlotFor,
  checkBuilderKeysRecord,
  type BuilderKeysRecord
} from '../builder-keys';
import { NO_LEGACY, isSlotName, sealedVault, stagedSlotFor, vaultGet, vaultPut, type VaultSeal } from '../vault';
import { NO_TEST_SEAL, TEST_SEAL_MARK, testSeal } from './test-seal';

const REPO = resolve(__dirname, '../../../..');
const JOIN = '0123456789abcdef';
const OTHER_JOIN = 'fedcba9876543210';
/** Made up here. Printable ASCII with no quote, backslash or leading path mark, so it is a value a release may carry. */
const CANARY = 'p379kvCanaryQ7ZtW4mXx1';

function record(over: Partial<BuilderKeysRecord> = {}): BuilderKeysRecord {
  return {
    gen: 1,
    names: ['P379A_API_KEY', 'P379B_TOKEN'],
    values: { P379A_API_KEY: `${CANARY}A`, P379B_TOKEN: `${CANARY}B` },
    ...over
  };
}

/** A seal that refuses exactly the `nth` wrap it is asked for (1-based), and wraps every other. */
function sealRefusingWrap(nth: number): VaultSeal & { asked: number } {
  const inner = testSeal();
  const seal = {
    asked: 0,
    wrap: (text: string) => {
      seal.asked += 1;
      return seal.asked === nth ? null : inner.wrap(text);
    },
    open: (blob: string) => inner.open(blob)
  };
  return seal;
}

let root = '';
let dir = '';

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'p379-builder-keys-'));
  dir = join(root, 'builder-keys');
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

const slotFile = (joinId = JOIN): string => join(dir, `${BUILDER_KEYS_SLOT_PREFIX}${joinId}.cred`);
const stagedFile = (joinId = JOIN): string => join(dir, `${stagedSlotFor(`${BUILDER_KEYS_SLOT_PREFIX}${joinId}`)}.cred`);

/** Every file under a directory, as utf8 text. */
function filesUnder(at: string): string[] {
  if (!existsSync(at)) return [];
  const out: string[] = [];
  for (const name of readdirSync(at)) {
    const path = join(at, name);
    if (statSync(path).isDirectory()) out.push(...filesUnder(path));
    else out.push(readFileSync(path, 'utf8'));
  }
  return out;
}

describe('Phase 379 builder keys, the second vault family (D26)', () => {
  it('KV1 keeps, reads and forgets a record over the injected seal, the file 0600 in a 0700 folder and never the record', async () => {
    const store = builderKeyStore(dir, testSeal());
    expect(await store.keep(JOIN, record())).toEqual({ ok: true });
    const read = await store.read(JOIN);
    expect(read).toEqual(record());
    // The slot's own file: what the seal answered, never the record.
    expect(existsSync(slotFile())).toBe(true);
    const text = readFileSync(slotFile(), 'utf8');
    expect(text.startsWith(TEST_SEAL_MARK)).toBe(true);
    expect(text.includes(CANARY)).toBe(false);
    expect(text.includes('"gen"')).toBe(false);
    expect(statSync(slotFile()).mode & 0o777).toBe(0o600);
    expect(statSync(dir).mode & 0o777).toBe(0o700);
    // The one write discarded its staged place.
    expect(existsSync(stagedFile())).toBe(false);
    // A second join is a second slot; one never reads the other.
    expect(await store.read(OTHER_JOIN)).toBeNull();
    await store.forget(JOIN);
    expect(await store.read(JOIN)).toBeNull();
    expect(existsSync(slotFile())).toBe(false);
    // A plaintext record planted at the slot is not a record Tortie kept.
    writeFileSync(slotFile(), JSON.stringify({ v: 1, ...record() }), { mode: 0o600 });
    expect(await store.read(JOIN)).toBeNull();
    // A seal that cannot be made keeps nothing, and says the one write's sentence.
    const sealless = builderKeyStore(join(root, 'none'), NO_TEST_SEAL);
    const refused = await sealless.keep(JOIN, record());
    expect(refused.ok).toBe(false);
    expect(filesUnder(join(root, 'none')).join('').includes(CANARY)).toBe(false);
  });

  it('KV2 the slot has no provider dot, so isSlotName and the vendor doors refuse it', async () => {
    const slot = builderKeysSlotFor(JOIN);
    expect(slot).toBe(`keys-${JOIN}`);
    expect(isSlotName(slot)).toBe(false);
    expect(builderKeysSlotFor('NOT-A-JOIN')).toBeNull();
    expect(builderKeysSlotFor('0123456789ABCDEF')).toBeNull();
    // The same backend the family writes through: vaultPut refuses the slot and writes nothing,
    // vaultGet answers nothing even for a slot the family kept.
    const seal = testSeal();
    const backend = sealedVault(dir, seal, NO_LEGACY);
    const put = await vaultPut(backend, slot as string, 'payload');
    expect(put).toEqual({ ok: false, reason: 'That is not a slot Tortie owns.' });
    expect(existsSync(slotFile())).toBe(false);
    expect(await builderKeyStore(dir, seal).keep(JOIN, record())).toEqual({ ok: true });
    expect(await vaultGet(backend, slot as string)).toBeNull();
    // And a join id that is not one keeps nothing.
    expect(await builderKeyStore(dir, seal).keep('x', record())).toEqual({ ok: false, reason: BUILDER_KEYS_NO_JOIN });
  });

  it('KV3 a record that does not hold is refused WHOLE, on the way in and on the way out', async () => {
    const good = { v: 1, ...record() };
    expect(checkBuilderKeysRecord(good)).toEqual(record());
    const bad: Array<[string, unknown]> = [
      ['an extra key', { ...good, extra: 1 }],
      ['no version', { gen: 1, names: good.names, values: good.values }],
      ['another version', { ...good, v: 2 }],
      ['a generation of 0', { ...good, gen: 0 }],
      ['a fractional generation', { ...good, gen: 1.5 }],
      ['names not sorted', { ...good, names: ['P379B_TOKEN', 'P379A_API_KEY'] }],
      ['a name twice', { ...good, names: ['P379A_API_KEY', 'P379A_API_KEY'], values: { P379A_API_KEY: CANARY } }],
      ['a value for a name not listed', { ...good, values: { ...good.values, P379C_KEY: CANARY } }],
      ['a name with no value', { ...good, values: { P379A_API_KEY: CANARY } }],
      ['a name that is not a key', { ...good, names: ['PERL5LIB'], values: { PERL5LIB: CANARY } }],
      ['a sign-in name', { ...good, names: ['ANTHROPIC_API_KEY'], values: { ANTHROPIC_API_KEY: CANARY } }],
      ['a lowercase name', { ...good, names: ['p379_token'], values: { p379_token: CANARY } }],
      ['a value with a space', { ...good, values: { ...good.values, P379A_API_KEY: 'a b' } }],
      ['a value with a quote', { ...good, values: { ...good.values, P379A_API_KEY: 'a"b' } }],
      ['a value that starts like a path', { ...good, values: { ...good.values, P379A_API_KEY: '/etc/x' } }],
      ['an empty value', { ...good, values: { ...good.values, P379A_API_KEY: '' } }],
      ['no names', { ...good, names: [], values: {} }],
      [
        'seventeen keys',
        (() => {
          const names = Array.from({ length: 17 }, (_, i) => `P379K${String(i).padStart(2, '0')}_KEY`);
          return { ...good, names, values: Object.fromEntries(names.map((n) => [n, CANARY])) };
        })()
      ],
      [
        'more than 8,192 bytes in all',
        { ...good, values: { P379A_API_KEY: 'a'.repeat(4096), P379B_TOKEN: 'b'.repeat(4097) } }
      ],
      ['an array', [good]],
      ['null', null]
    ];
    for (const [what, value] of bad) {
      expect(checkBuilderKeysRecord(value), what).toBeNull();
    }
    // On the way in: a refused keep changes nothing that was kept.
    const seal = testSeal();
    const store = builderKeyStore(dir, seal);
    expect(await store.keep(JOIN, record())).toEqual({ ok: true });
    const extra = { ...record({ gen: 2 }), extra: true } as unknown as BuilderKeysRecord;
    expect(await store.keep(JOIN, extra)).toEqual({ ok: false, reason: BUILDER_KEYS_REFUSED });
    expect(await store.keep(JOIN, record({ gen: 2, names: ['P379B_TOKEN', 'P379A_API_KEY'] }))).toEqual({
      ok: false,
      reason: BUILDER_KEYS_REFUSED
    });
    expect(await store.read(JOIN)).toEqual(record());
    // On the way out: a sealed record with an extra key, planted at the slot, reads as none.
    writeFileSync(slotFile(), seal.wrap(JSON.stringify({ ...good, extra: 1 })) as string, { mode: 0o600 });
    expect(await store.read(JOIN)).toBeNull();
  });

  it('KV4 a write cut short at any step leaves the old record or the new one, never neither', async () => {
    // Kept first, under an ordinary seal.
    const first = builderKeyStore(dir, testSeal());
    expect(await first.keep(JOIN, record())).toEqual({ ok: true });
    // The stage cannot be sealed: nothing moved.
    const stageRefused = builderKeyStore(dir, sealRefusingWrap(1));
    expect((await stageRefused.keep(JOIN, record({ gen: 2 }))).ok).toBe(false);
    expect(await first.read(JOIN)).toEqual(record());
    // The stage was written and read back, the commit cannot be sealed: still the old one.
    const commitRefused = builderKeyStore(dir, sealRefusingWrap(2));
    expect((await commitRefused.keep(JOIN, record({ gen: 3 }))).ok).toBe(false);
    expect(await first.read(JOIN)).toEqual(record());
    expect(existsSync(stagedFile())).toBe(false);
    // A kill between a stage and its discard leaves a whole record in the staged place; the slot
    // still reads the old one, and the next keep replaces both.
    const seal = testSeal();
    writeFileSync(stagedFile(), seal.wrap(JSON.stringify({ v: 1, ...record({ gen: 4 }) })) as string, { mode: 0o600 });
    expect(await first.read(JOIN)).toEqual(record());
    expect(await first.keep(JOIN, record({ gen: 5 }))).toEqual({ ok: true });
    expect(await first.read(JOIN)).toEqual(record({ gen: 5 }));
    expect(existsSync(stagedFile())).toBe(false);
  });

  it('KV5 the module writes no log line, and no refusal names a key or a value', () => {
    const text = readFileSync(join(REPO, 'src/main/credentials/builder-keys.ts'), 'utf8');
    const code = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    expect(/\bgetLog\s*\(|\bconsole\s*\.|\bfrom\s+'\.\.\/log'|\blog\s*\.\s*(?:info|warn|error|debug)\s*\(/.test(code)).toBe(false);
    for (const sentence of [BUILDER_KEYS_REFUSED, BUILDER_KEYS_NO_JOIN]) {
      expect(sentence.includes('$')).toBe(false);
      expect(/P379|_KEY|_TOKEN/.test(sentence)).toBe(false);
    }
  });

  it('KV6 is named outside the credentials domain only by src/main/sharing/', () => {
    const offenders: string[] = [];
    const walk = (at: string): void => {
      for (const name of readdirSync(at)) {
        const path = join(at, name);
        if (statSync(path).isDirectory()) {
          if (name === '__tests__' || name === 'node_modules') continue;
          walk(path);
          continue;
        }
        if (!/\.(?:ts|tsx|mts|cts)$/.test(name)) continue;
        const rel = relative(REPO, path);
        if (rel.startsWith('src/main/credentials/') || rel.startsWith('src/main/sharing/')) continue;
        const code = readFileSync(path, 'utf8')
          .replace(/\/\*[\s\S]*?\*\//g, '')
          .replace(/^\s*\/\/.*$/gm, '');
        if (/builder-keys['"]|\bbuilderKeyStoreForApp\b|\bbuilderKeyStore\b/.test(code)) offenders.push(rel);
      }
    };
    walk(join(REPO, 'src'));
    expect(offenders).toEqual([]);
    // And the domain's own door names it once, by value.
    const index = readFileSync(join(REPO, 'src/main/credentials/index.ts'), 'utf8');
    expect((index.match(/export function builderKeyStoreForApp\(/g) ?? []).length).toBe(1);
  });
});
