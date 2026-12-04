/**
 * Builder keys a Mac was sent, kept (Phase 379, build/p379/SPEC.md D26).
 *
 * ## WHAT THIS IS
 *
 * The second family of slots in Tortie's own store. When he presses Send keys,
 * his Mac seals the builder keys he chose (a `GITHUB_TOKEN`, a `STRIPE_SECRET_KEY`)
 * to the exchange key the joining Mac made at Join, and that Mac opens them with
 * its own private key and keeps them HERE: one slot per join, so a Mac that left
 * one project keeps nothing of it and two projects never share a record.
 *
 * ## ONE BACKEND, NO LEGACY ARM, AND A SLOT NO VENDOR DOOR CAN NAME
 *
 * `<dir>/keys-<16 hex join id>.cred`, written through Phase 304's
 * {@link sealedVault} with NO legacy arm, exactly as `./apns-key.ts` keeps the
 * Apple push key: a second store over the one backend, so the same staged write,
 * the same read back and the same sealed file hold for both. The slot has no
 * provider dot, so `isSlotName` answers false for it and every door of the
 * logins domain (`vaultPut`, `vaultGet`, `vaultDel`, the sweep) refuses it: a
 * login can never be read out of this family, and nothing here can be written
 * into a login's slot.
 *
 * The write is the domain's one write, `./swap.ts`'s `safeSwap` over
 * `vaultTarget`, so a crash leaves the old record or the new one and never
 * neither, and a seal that cannot be made keeps NOTHING. A key is never on disk
 * in the clear.
 *
 * ## THE RECORD IS CHECKED WHOLE, ON THE WAY IN AND ON THE WAY OUT
 *
 * `{ v: 1, gen, names, values }` and nothing else: a record with an extra key, a
 * generation that is not a whole number above 0, a name that is not sorted and
 * unique, a value for a name the record does not list, a name the received-key
 * rule refuses (`@shared/received-keys`), a value the value rule refuses, or
 * more keys or bytes than a release may carry, is refused WHOLE, never partly
 * kept. `read` answers null for a slot that is absent, that the seal cannot
 * open, that does not parse or whose record fails the check, and never throws,
 * so a session reads null as "no keys" and gets none.
 *
 * ## WHAT THIS MODULE DOES NOT DO
 *
 * It never logs, and no refusal it answers names a key, a value or a length. It
 * spawns nothing and names no program and no store but the sealed file. It is
 * imported by value from `./index.ts` alone; outside this domain only
 * `src/main/sharing/` reaches it, through `builderKeyStoreForApp`
 * (`conformance:credentials` rule 24).
 */

import { SHARED_KEYS_MAX, SHARED_KEYS_TOTAL_MAX } from '@shared/shared-projects';
import { keyValueRefusal, receivedKeyNameRefusal } from '@shared/received-keys';
import { safeSwap } from './swap';
import { NO_LEGACY, sealedVault, stagedSlotFor, vaultTarget, type VaultSeal } from './vault';

/** Every slot of this family begins with this. Never a login slot: there is no provider dot. */
export const BUILDER_KEYS_SLOT_PREFIX = 'keys-';

/** A join's id, as `../sharing/sessions.ts` mints it. */
const JOIN_ID_RE = /^[0-9a-f]{16}$/;

/** The version of the stored record, so a later shape is refused rather than guessed at. */
const RECORD_VERSION = 1;

/** The four keys a record holds, sorted, and no other. */
const RECORD_KEYS = ['gen', 'names', 'v', 'values'] as const;

/** One join's keys, as the second Mac keeps them. */
export interface BuilderKeysRecord {
  /** The generation his Mac sealed, a whole number above 0. A later one replaces it. */
  readonly gen: number;
  /** The names, sorted and unique. */
  readonly names: readonly string[];
  /** One value per name, and no other key. */
  readonly values: Readonly<Record<string, string>>;
}

export interface BuilderKeyStore {
  keep(joinId: string, record: BuilderKeysRecord): Promise<{ ok: true } | { ok: false; reason: string }>;
  read(joinId: string): Promise<BuilderKeysRecord | null>;
  forget(joinId: string): Promise<void>;
}

/** The refusal a record that does not hold answers. Names no key, no value and no length. */
export const BUILDER_KEYS_REFUSED =
  'The keys were not kept, because one of them is not a key Tortie accepts. Nothing was changed.';

/** The refusal a join id that is not one answers. */
export const BUILDER_KEYS_NO_JOIN = 'The keys were not kept, because they belong to no join on this Mac.';

/** The slot one join's keys live in, or null for a join id that is not one. */
export function builderKeysSlotFor(joinId: string): string | null {
  return typeof joinId === 'string' && JOIN_ID_RE.test(joinId) ? `${BUILDER_KEYS_SLOT_PREFIX}${joinId}` : null;
}

/**
 * The record in its canonical form, or null when it does not hold WHOLE.
 *
 * Exported for the tests and the conformance gate. It reads the object it is
 * handed field by field and copies nothing it did not check.
 */
export function checkBuilderKeysRecord(input: unknown): BuilderKeysRecord | null {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) return null;
  const row = input as Record<string, unknown>;
  const keys = Object.keys(row).sort();
  if (keys.length !== RECORD_KEYS.length || keys.some((k, i) => k !== RECORD_KEYS[i])) return null;
  if (row['v'] !== RECORD_VERSION) return null;
  const gen = row['gen'];
  if (typeof gen !== 'number' || !Number.isSafeInteger(gen) || gen <= 0) return null;
  const names = row['names'];
  if (!Array.isArray(names) || names.length === 0 || names.length > SHARED_KEYS_MAX) return null;
  for (const name of names as unknown[]) {
    if (typeof name !== 'string' || receivedKeyNameRefusal(name) !== null) return null;
  }
  const values = row['values'];
  if (values === null || typeof values !== 'object' || Array.isArray(values)) return null;
  // The names are exactly the values' own keys, SORTED: an object's keys are
  // unique, so this one comparison holds the names sorted, unique, and each
  // with a value and no value without a name.
  const valueKeys = Object.keys(values as Record<string, unknown>).sort();
  if (valueKeys.length !== names.length || valueKeys.some((k, i) => k !== names[i])) return null;
  const out: Record<string, string> = {};
  let bytes = 0;
  for (const name of names as string[]) {
    const value = (values as Record<string, unknown>)[name];
    if (typeof value !== 'string' || keyValueRefusal(value) !== null) return null;
    bytes += Buffer.byteLength(value, 'utf8');
    if (bytes > SHARED_KEYS_TOTAL_MAX) return null;
    out[name] = value;
  }
  return { gen, names: [...(names as string[])], values: out };
}

/** The stored text, opened, back into a record. Null for anything that is not one. */
function recordOf(text: string | null): BuilderKeysRecord | null {
  if (text === null || text === '') return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  return checkBuilderKeysRecord(parsed);
}

/**
 * The store over one directory and one seal.
 *
 * `dir` is `<userData>/gmux/sharing/builder-keys/` in the app (`./index.ts`'s
 * `builderKeysDir`), and a scratch directory in every test and gate. `seal` is
 * Electron's `safeStorage` in the app, the harness seal under a harness launch,
 * and an injected one everywhere else.
 */
export function builderKeyStore(dir: string, seal: VaultSeal): BuilderKeyStore {
  const backend = sealedVault(dir, seal, NO_LEGACY);

  async function keep(
    joinId: string,
    record: BuilderKeysRecord
  ): Promise<{ ok: true } | { ok: false; reason: string }> {
    const slot = builderKeysSlotFor(joinId);
    if (slot === null) return { ok: false, reason: BUILDER_KEYS_NO_JOIN };
    // Spread, never picked field by field: a record handed in with one key
    // more than the four is refused whole, as one read back would be.
    const checked = checkBuilderKeysRecord({ v: RECORD_VERSION, ...record });
    if (checked === null) return { ok: false, reason: BUILDER_KEYS_REFUSED };
    // Canonical: the keys sorted, the names sorted, one value per name in that order.
    const payload = JSON.stringify({
      gen: checked.gen,
      names: checked.names,
      v: RECORD_VERSION,
      values: Object.fromEntries(checked.names.map((name) => [name, checked.values[name]]))
    });
    const written = await safeSwap(vaultTarget(backend, slot), payload);
    return written.ok ? { ok: true } : { ok: false, reason: written.reason };
  }

  async function opened(joinId: string): Promise<BuilderKeysRecord | null> {
    const slot = builderKeysSlotFor(joinId);
    if (slot === null) return null;
    const text = await backend.get(slot);
    return recordOf(text);
  }

  return {
    keep,
    read: (joinId) => opened(joinId).catch(() => null),
    forget: async (joinId) => {
      const slot = builderKeysSlotFor(joinId);
      if (slot === null) return;
      try {
        await backend.del(slot);
        await backend.del(stagedSlotFor(slot));
      } catch {
        // A file that will not go leaves a sealed record where it was, and the
        // next keep replaces it. Nothing here is worth a throw.
      }
    }
  };
}
