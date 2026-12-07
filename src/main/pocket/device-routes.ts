/**
 * A READ LEARNS WHICH DEVICE ASKED (Phase 377, build/p377/SPEC.md D9, D10,
 * D13, D15): the six reads, answered for one verified device.
 *
 * ## A phone is answered as it was
 *
 * A paired device with no scope is a phone. Its reads go through ONE
 * `createPocketRoutes(facts)`, made once when the host is built, which is the
 * very object the host answered through before this phase, called with exactly
 * the arguments its arm handed it then. So no byte a phone reads can move
 * (`p377-device-reads.test.ts` B1 holds `build/p377/fixtures/parent-answers.json`).
 *
 * ## A held device is answered over its scope's facts
 *
 * A device held to one project and one level (`./device-scope.ts`) reads
 * through the same composers, `./routes.ts` unchanged, over facts that list
 * only its scope: {@link scopedPocketFacts}, made per request. So a session
 * outside the scope is not in the list the composers look an id up in, and
 * every read answers it exactly as it answers an id nobody has (`404`, no
 * body), including the look-up AGAIN that `./routes.ts` already makes after
 * every await (the refresh, the screen's hold, the page read): the scoped
 * `sessions()` reads `facts.sessions()` fresh on every call and is never a
 * snapshot, so a session that leaves the scope while a read waits is gone at
 * that look-up (D15). `sessions` keeps only the scope's sessions whatever
 * `agent` or `machine` the query names, because the query filters a list
 * that already holds nothing else. Nothing the device sends reaches a scope:
 * the scope is read from the Mac's own sealed store by the verified id.
 *
 * ## The offers follow the device's served list (D13)
 *
 * An offer a device cannot use is a lie on the wire. End, a reply, a start,
 * Remove, paste and Rename are each offered only while the device's own served
 * list (the door's set narrowed by its level, `servedForDevice`) holds the
 * route that would act on it; otherwise the member is absent and the composer
 * answers its own default. A later change to a level's list moves its offers
 * with it. `typable` and `pages` on a screen describe the session, not the
 * device, and are left as they are (SPEC §14 Q4).
 *
 * ## A held device is told its level (Phase 378, build/p378/SPEC.md D31)
 *
 * The `sessions` answer to a held device carries one more key, last, `level`:
 * `read` or `read-write`, the level his Mac keeps for it. A Mac that joined by
 * a link draws Read only or Read and write from that word and never guesses
 * it from the offers. It is added here, over the composer's answer, on the
 * held path alone: a phone's answer is the composer's own object, and no
 * phone ever reads the key (`p378-door.test.ts` H7; the phone's bytes,
 * `build/p378/fixtures/parent-phone.json`).
 *
 * ## A held device is told each row's agent (Phase 380, build/p380/SPEC.md D11)
 *
 * Since Phase 380 a held device's `sessions` rows each carry one more key,
 * last, `agent`: the registry id of the session the row names, read from ONE
 * `facts.sessions()` read in the same synchronous turn as the composition (the
 * composer read the same list in that turn, so every row's session is in it).
 * A Mac that joined by a link draws each row as that agent, held to its own
 * registry (`../sharing/sessions.ts`'s `sharedAgentOf`). It is added here, on
 * the held path alone, as `level` is: a phone's answer is the composer's own
 * object, and no phone row ever carries it (`p380-every-agent.test.ts` E10;
 * `build/p378/fixtures/parent-phone.json` and
 * `build/p377/fixtures/parent-answers.json`). A 0.119.0 to 0.121.0 joiner reads
 * named keys alone, so it ignores the key and still lists.
 *
 * ## It fails closed
 *
 * Every member asks which device is asking, synchronously, as it is entered: a
 * read handed no id, or the id of a row no longer stored, answers `null`,
 * which the handler sends as `404`. It never falls back to the phone's routes.
 *
 * ## What this module does not do
 *
 * It reads no store and no key: the host hands it the device and its served
 * list. It composes no answer of its own and writes, starts, sets and logs
 * nothing. Every member of {@link PocketFacts} is named in one literal, so a
 * member added there later without a decision here does not compile.
 */

import type {
  PocketBlockedAnswer,
  PocketRouteId,
  PocketScreenAnswer,
  PocketScrollbackAnswer,
  PocketSessionAnswer,
  PocketSessionsAnswer,
  PocketSessionsRow,
  PocketTurnsAnswer
} from '@shared/ipc/pocket';
import { projectInScope, sessionInScope, type PocketDeviceScope } from './device-scope';
import { createPocketRoutes, type PocketFacts } from './routes';

/** What the routes need to know of the device that asked: its scope, or none (a phone). */
export interface PocketReader {
  readonly scope?: PocketDeviceScope | undefined;
}

export interface DeviceRoutesDeps {
  readonly facts: PocketFacts;
  /** The stored row this verified id names, read fresh; null when removed, unknown or unreadable. */
  device(phoneId: string): PocketReader | null;
  /** That row's served routes now: servedForDevice(door's served set, its scope). */
  served(phoneId: string): readonly PocketRouteId[];
}

/**
 * Every member of {@link PocketFacts}, each required to be NAMED (an optional
 * one may be named as `undefined`, its composer's own default), so none is
 * passed on, or left out, by omission. Mapped over `Required<…>`'s keys so an
 * optional member keeps its `undefined`.
 */
type EveryFact = { readonly [K in keyof Required<PocketFacts>]: PocketFacts[K] };

/**
 * D13, D15: PocketFacts for one scope, member by member (never a spread).
 *
 * `sessions` and `projects` filter a FRESH read of the host's facts on every
 * call. The offers are each behind the device's own served list. Every other
 * member is the host's, bound to it.
 */
export function scopedPocketFacts(
  facts: PocketFacts,
  scope: PocketDeviceScope,
  served: readonly PocketRouteId[]
): PocketFacts {
  const scoped: EveryFact = {
    // D10, D15: only the scope's sessions, read fresh on every call.
    sessions: () => facts.sessions().filter((s) => sessionInScope(s, scope)),
    // The scope's project row alone, for the drawn name of its own sessions.
    projects: () => facts.projects().filter((p) => projectInScope(p, scope)),
    blockedSince: facts.blockedSince.bind(facts),
    wakes: facts.wakes.bind(facts),
    activity: facts.activity.bind(facts),
    statusWord: facts.statusWord.bind(facts),
    agentLabel: facts.agentLabel.bind(facts),
    machineLabel: facts.machineLabel.bind(facts),
    emptyLine: facts.emptyLine,
    listStopped: facts.listStopped?.bind(facts),
    refresh: facts.refresh?.bind(facts),
    catchUp: facts.catchUp.bind(facts),
    lastTurn: facts.lastTurn.bind(facts),
    turns: facts.turns.bind(facts),
    handoff: facts.handoff.bind(facts),
    // D13: each offer only while this device's level serves the route that acts on it.
    endOffer: served.includes('end') ? facts.endOffer?.bind(facts) : undefined,
    replyOffer: served.includes('choose') && served.includes('say') ? facts.replyOffer?.bind(facts) : undefined,
    screen: facts.screen?.bind(facts),
    scrollback: facts.scrollback?.bind(facts),
    start: served.includes('start') ? facts.start?.bind(facts) : undefined,
    removeConfirmOf: served.includes('remove') ? facts.removeConfirmOf?.bind(facts) : undefined,
    pasteAllowed: () => served.includes('paste') && facts.pasteAllowed?.() === true,
    renameOffer: served.includes('rename') ? facts.renameOffer?.bind(facts) : undefined,
    renames: served.includes('rename') ? facts.renames?.bind(facts) : undefined,
    now: facts.now?.bind(facts)
  };
  return scoped;
}

/** The six reads, as `./routes.ts` composes them. */
type PocketRoutes = ReturnType<typeof createPocketRoutes>;

/**
 * PHASE 380 (build/p380/SPEC.md D11): a held device's rows, each with its
 * session's registry id appended last as `agent`, read from ONE fresh
 * `facts.sessions()`. A row whose session that read does not hold keeps the
 * composer's own row with no `agent`, which a joined Mac reads as Claude Code
 * (narrower, never wider). Called on the held path alone.
 */
function rowsWithAgents(facts: PocketFacts, rows: readonly PocketSessionsRow[]): PocketSessionsRow[] {
  const agents = new Map<string, string>();
  for (const s of facts.sessions()) agents.set(s.id, s.agent);
  return rows.map((row) => {
    const agent = agents.get(row.sessionId);
    return agent === undefined ? row : { ...row, agent };
  });
}

/**
 * D9: the six reads, each handed the verified id LAST. A phone's go through the
 * one object made here; a held device's through composers over its scope made
 * per call; no id, or an id no longer stored, answers null (404).
 */
export function createDeviceRoutes(deps: DeviceRoutesDeps): {
  blocked(phoneId?: string): PocketBlockedAnswer | null;
  session(sessionId: string, phoneId?: string): Promise<PocketSessionAnswer | null>;
  turns(
    sessionId: string,
    query: { limit?: string | null; from?: string | null; to?: string | null },
    phoneId?: string
  ): Promise<PocketTurnsAnswer | null>;
  sessions(query: URLSearchParams, phoneId?: string): PocketSessionsAnswer | null;
  screen(query: URLSearchParams, closing: () => boolean, phoneId?: string): Promise<PocketScreenAnswer | null>;
  scrollback(query: URLSearchParams, closing: () => boolean, phoneId?: string): Promise<PocketScrollbackAnswer | null>;
} {
  /** A phone's reads: the one object, made once, as the host made it before this phase. */
  const phone = createPocketRoutes(deps.facts);

  /**
   * The reads this id reaches NOW, asked synchronously as a member is entered:
   * null for no id or a row no longer stored (fail closed), the phone's object
   * for a row with no scope, composers over its scope otherwise.
   */
  const routesOf = (phoneId: string | undefined): PocketRoutes | null => {
    if (phoneId === undefined) return null;
    const device = deps.device(phoneId);
    if (device === null) return null;
    if (device.scope === undefined) return phone;
    return createPocketRoutes(scopedPocketFacts(deps.facts, device.scope, deps.served(phoneId)));
  };

  /**
   * A held device's level, read as `routesOf` reads its device, or null for a
   * phone, no id, or a row no longer stored (Phase 378, D31). Asked by
   * `sessions` alone, in the same synchronous turn as its composition.
   */
  const levelOf = (phoneId: string | undefined): PocketDeviceScope['level'] | null =>
    phoneId === undefined ? null : (deps.device(phoneId)?.scope?.level ?? null);

  return {
    blocked(phoneId) {
      const routes = routesOf(phoneId);
      if (routes === null) return null;
      return routes.blocked();
    },
    async session(sessionId, phoneId) {
      const routes = routesOf(phoneId);
      if (routes === null) return null;
      return await routes.session(sessionId);
    },
    async turns(sessionId, query, phoneId) {
      const routes = routesOf(phoneId);
      if (routes === null) return null;
      return await routes.turns(sessionId, query);
    },
    sessions(query, phoneId) {
      const routes = routesOf(phoneId);
      if (routes === null) return null;
      const answer = routes.sessions(query);
      // PHASE 378 (build/p378/SPEC.md D31): a held device is told its level as
      // the answer's last key, so the Mac that joined draws Read only or Read
      // and write without guessing from the offers. A phone's answer is the
      // composer's own, untouched, and never carries it.
      const level = levelOf(phoneId);
      if (answer === null || level === null) return answer;
      // PHASE 380 (D11): and each row's agent, on this held path alone, in
      // the same synchronous turn as the composition.
      return { ...answer, rows: rowsWithAgents(deps.facts, answer.rows), level };
    },
    async screen(query, closing, phoneId) {
      const routes = routesOf(phoneId);
      if (routes === null) return null;
      return await routes.screen(query, closing);
    },
    async scrollback(query, closing, phoneId) {
      const routes = routesOf(phoneId);
      if (routes === null) return null;
      return await routes.scrollback(query, closing);
    }
  };
}
