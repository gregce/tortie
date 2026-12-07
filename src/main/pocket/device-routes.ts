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
 * ## A phone that asks for the joins (Phase 381)
 *
 * Since Phase 381 (build/p381/SPEC.md D1 to D3, D8, D17) the host may hand a
 * second set of facts, `phoneShared`: the door's own and the projects this
 * Mac JOINED, made once (`../sharing/phone-shares.ts`). A second object,
 * `shared = createPocketRoutes(phoneShared.facts)`, is made beside `phone`,
 * once, and reached only by a PHONE, never by a held device (whose arm returns
 * before it is named), and only:
 *
 *   - by `sessions` when the query names `with` exactly once with exactly the
 *     contract's word (`POCKET_SESSIONS_WITH`): the word is taken out, the rest
 *     goes to `shared`, and the answer's `asked` gains `with` LAST; a `with`
 *     any other way answers null (404), as the parent answers any name it does
 *     not read;
 *   - by `blocked` when the query is EXACTLY one `with=shared`; anything else is
 *     the phone's plain list, as the parent ignores a blocked query;
 *   - by a by-id read whose id is a shared id (`share:`), which the phone's own
 *     object answers as an id nobody has.
 *
 * On that path, and nowhere else, a row, a group and a session page of a
 * shared session carry `shared: <level>` as their LAST key, the level read
 * from `phoneShared.levelOf` (`read` when it answers none, the narrower). A
 * request without the word reaches `phone` with the very arguments it reached
 * it with before, so every older phone reads the parent's bytes. The
 * one-argument `blocked(phoneId)` the callers before this phase use is kept
 * and reads the phone's plain list.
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
import { POCKET_SESSIONS_WITH, type PocketSessionsGroup } from '@shared/ipc/pocket';
import { isSharedSessionId, type SharedLevel } from '@shared/shared-projects';
import type { PhoneShares } from '../sharing/phone-shares';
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
  /**
   * PHASE 381 (build/p381/SPEC.md D4, D17): a phone's facts WITH the projects
   * this Mac joined, and a shared row's level. Reached by a phone that asked,
   * never by a held device. Absent, no request reaches anything new.
   */
  readonly phoneShared?: Pick<PhoneShares, 'facts' | 'levelOf'>;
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
 * PHASE 381 (D3): what a query says of the word. `absent`: no `with`; `asked`:
 * `with` exactly once, exactly the contract's word, compared by equality;
 * `refused`: `with` any other way.
 */
export function sharedWordOf(query: URLSearchParams): 'absent' | 'asked' | 'refused' {
  const values = query.getAll('with');
  if (values.length === 0) return 'absent';
  return values.length === 1 && POCKET_SESSIONS_WITH.some((word) => word === values[0]) ? 'asked' : 'refused';
}

/** PHASE 381 (D8): one row or page, with `shared` appended LAST when it names a shared session. */
function markedShared<T extends { sessionId: string }>(row: T, levelOf: (sessionId: string) => SharedLevel | null): T {
  return isSharedSessionId(row.sessionId) ? { ...row, shared: levelOf(row.sessionId) ?? 'read' } : row;
}

/** PHASE 381 (D8): the groups, each with `shared` appended LAST when its rows are a join's. */
function markedGroups(
  groups: readonly PocketSessionsGroup[],
  rows: readonly { group: number; sessionId: string }[],
  levelOf: (sessionId: string) => SharedLevel | null
): PocketSessionsGroup[] {
  return groups.map((group, index) => {
    const first = rows.find((row) => row.group === index);
    return first !== undefined && isSharedSessionId(first.sessionId) ? { ...group, shared: levelOf(first.sessionId) ?? 'read' } : group;
  });
}

/** The six reads, per device (Phase 377); `blocked` takes the query since Phase 381 and keeps its one-argument form. */
export interface DeviceRoutes {
  blocked: {
    (query: URLSearchParams, phoneId?: string): PocketBlockedAnswer | null;
    (phoneId?: string): PocketBlockedAnswer | null;
  };
  session(sessionId: string, phoneId?: string): Promise<PocketSessionAnswer | null>;
  turns(
    sessionId: string,
    query: { limit?: string | null; from?: string | null; to?: string | null },
    phoneId?: string
  ): Promise<PocketTurnsAnswer | null>;
  sessions(query: URLSearchParams, phoneId?: string): PocketSessionsAnswer | null;
  screen(query: URLSearchParams, closing: () => boolean, phoneId?: string): Promise<PocketScreenAnswer | null>;
  scrollback(query: URLSearchParams, closing: () => boolean, phoneId?: string): Promise<PocketScrollbackAnswer | null>;
}

/**
 * D9: the six reads, each handed the verified id LAST. A phone's go through the
 * one object made here; a held device's through composers over its scope made
 * per call; no id, or an id no longer stored, answers null (404).
 */
export function createDeviceRoutes(deps: DeviceRoutesDeps): DeviceRoutes {
  /** A phone's reads: the one object, made once, as the host made it before this phase. */
  const phone = createPocketRoutes(deps.facts);
  /** PHASE 381 (D2, D4): a phone's reads WITH the joins, made once, beside `phone`; null when the host handed none. */
  const phoneShared = deps.phoneShared;
  const shared = phoneShared === undefined ? null : createPocketRoutes(phoneShared.facts);
  /** PHASE 381 (D8): a shared row's level, or null when nothing answers it (then marked `read`, the narrower). */
  const levelOf = (sessionId: string): SharedLevel | null => phoneShared?.levelOf(sessionId) ?? null;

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
  const heldLevelOf = (phoneId: string | undefined): PocketDeviceScope['level'] | null =>
    phoneId === undefined ? null : (deps.device(phoneId)?.scope?.level ?? null);

  /**
   * PHASE 381 (D2, D10): the object a by-id read on this id goes through: the
   * joins' for a PHONE asking a shared id, when the host has them; otherwise
   * the very object `routesOf` answered.
   */
  const byIdOf = (routes: PocketRoutes, sessionId: string | null): PocketRoutes =>
    routes === phone && shared !== null && sessionId !== null && isSharedSessionId(sessionId) ? shared : routes;

  /**
   * PHASE 381 (D3): the phone's blocked list, the joins' only when the query
   * is EXACTLY one `with=shared`, each shared row marked; else the plain list.
   */
  const blockedOf = (routes: PocketRoutes, query: URLSearchParams | null): PocketBlockedAnswer => {
    if (routes !== phone || shared === null || query === null) return routes.blocked();
    if ([...query.keys()].length !== 1 || sharedWordOf(query) !== 'asked') return routes.blocked();
    const answer = shared.blocked();
    return {
      ...answer,
      rows: answer.rows.map((row) => markedShared(row, levelOf)),
      others: answer.others.map((row) => markedShared(row, levelOf))
    };
  };

  /** `blocked(query, phoneId)`, and the one-argument `blocked(phoneId)` of the callers before Phase 381. */
  function blocked(query: URLSearchParams, phoneId?: string): PocketBlockedAnswer | null;
  function blocked(phoneId?: string): PocketBlockedAnswer | null;
  function blocked(first?: URLSearchParams | string, second?: string): PocketBlockedAnswer | null {
    const query = first instanceof URLSearchParams ? first : null;
    const phoneId = first instanceof URLSearchParams ? second : first;
    const routes = routesOf(phoneId);
    if (routes === null) return null;
    return blockedOf(routes, query);
  }

  return {
    blocked,
    async session(sessionId, phoneId) {
      const routes = routesOf(phoneId);
      if (routes === null) return null;
      const via = byIdOf(routes, sessionId);
      const answer = await via.session(sessionId);
      // PHASE 381 (D8): a shared session's page says its level, last.
      if (answer === null || via !== shared) return answer;
      return { ...answer, session: markedShared(answer.session, levelOf) };
    },
    async turns(sessionId, query, phoneId) {
      const routes = routesOf(phoneId);
      if (routes === null) return null;
      return await byIdOf(routes, sessionId).turns(sessionId, query);
    },
    sessions(query, phoneId) {
      const routes = routesOf(phoneId);
      if (routes === null) return null;
      // PHASE 381 (D3): a PHONE's word, read once; the rest of the query to the
      // joins' object, the answer's rows and groups marked and its `asked`
      // saying the word, last. A `with` any other way is 404.
      if (routes === phone && shared !== null) {
        const word = sharedWordOf(query);
        if (word === 'refused') return null;
        if (word === 'asked') {
          const rest = new URLSearchParams(query);
          rest.delete('with');
          const joined = shared.sessions(rest);
          if (joined === null) return null;
          return {
            ...joined,
            asked: { ...joined.asked, with: 'shared' },
            rows: joined.rows.map((row) => markedShared(row, levelOf)),
            groups: markedGroups(joined.groups, joined.rows, levelOf)
          };
        }
      }
      const answer = routes.sessions(query);
      // PHASE 378 (build/p378/SPEC.md D31): a held device is told its level as
      // the answer's last key, so the Mac that joined draws Read only or Read
      // and write without guessing from the offers. A phone's answer is the
      // composer's own, untouched, and never carries it.
      const level = heldLevelOf(phoneId);
      if (answer === null || level === null) return answer;
      // PHASE 380 (D11): and each row's agent, on this held path alone, in
      // the same synchronous turn as the composition.
      return { ...answer, rows: rowsWithAgents(deps.facts, answer.rows), level };
    },
    async screen(query, closing, phoneId) {
      const routes = routesOf(phoneId);
      if (routes === null) return null;
      return await byIdOf(routes, query.get('id')).screen(query, closing);
    },
    async scrollback(query, closing, phoneId) {
      const routes = routesOf(phoneId);
      if (routes === null) return null;
      return await byIdOf(routes, query.get('id')).scrollback(query, closing);
    }
  };
}
