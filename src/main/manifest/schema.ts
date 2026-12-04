/**
 * The manifest schema: the migrations list and the three compatibility
 * numbers (Phase 42 stage 6 split out of ./store.ts, byte-for-byte semantics).
 *
 * EVERYTHING IN THIS FILE IS IMMOVABLE. The migrations, their names, the
 * application id, the schema version and the minimum compatible version are
 * the contract between every build of Tortie that has ever opened a manifest
 * and every build that ever will. The contract inventory
 * (build/contract-inventory.mjs) byte-compares the schema this file produces
 * on every stage of the cleanup.
 */

import {
  addColumnIfMissing,
  type SqliteMigration
} from '../db/sqlite';
import type { SchemaIdentity } from '../db/schema-version';

// ---------------------------------------------------------------------------
// Migrations
// ---------------------------------------------------------------------------

export const MIGRATIONS: readonly SqliteMigration[] = [
  {
    name: '001-initial',
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS sessions (
          id               TEXT PRIMARY KEY,
          name             TEXT NOT NULL,
          tmux_name        TEXT NOT NULL,
          project_path     TEXT NOT NULL,
          cwd              TEXT NOT NULL,
          agent            TEXT NOT NULL,
          agent_session_id TEXT,
          argv             TEXT NOT NULL,
          resume_argv      TEXT,
          env              TEXT,
          status           TEXT NOT NULL DEFAULT 'running',
          created_at       INTEGER NOT NULL,
          last_seen        INTEGER NOT NULL
        );
        CREATE INDEX IF NOT EXISTS idx_sessions_project
          ON sessions(project_path);
        CREATE INDEX IF NOT EXISTS idx_sessions_tmux_name
          ON sessions(tmux_name);
        CREATE TABLE IF NOT EXISTS projects (
          id   TEXT PRIMARY KEY,
          path TEXT NOT NULL UNIQUE,
          name TEXT NOT NULL
        );
      `);
    }
  },
  {
    // Phase 8 (§6.6 exit-code truth): the exit status of the session's
    // process, read from tmux's dead-pane status before the reap. NULL for
    // live sessions, user-killed sessions, and rows written before this
    // migration.
    name: '002-exit-code',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'exit_code', 'INTEGER');
    }
  },
  {
    // Phase 12.7 (research 21 §7): exit_code is WEXITSTATUS only — a process
    // that dies BY a signal reports an EMPTY #{pane_dead_status} and puts the
    // signal in #{pane_dead_signal}, so every non-self-mapping agent used to
    // vanish with no recorded cause at all. pane_pid rides along: captured at
    // create, it is what lets a post-mortem correlate against `ps` history.
    name: '003-death-forensics',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'exit_signal', 'TEXT');
      addColumnIfMissing(db, 'sessions', 'pane_pid', 'INTEGER');
    }
  },
  {
    // Phase 13.5 (research 22 §4): whether this session's CONVERSATION comes
    // back, not just its directory. Derivable from resumeArgv for the armed
    // case, but not for the other two the user needs to see: a harvest still
    // in flight, and a harvest that gave up. NULL for pre-existing rows.
    name: '004-resume-capture',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'resume_capture', 'TEXT');
    }
  },
  {
    // Phase 15 (research 13 §3.1): SpecStory capture, as JSON, on the sessions
    // that asked for it. NULL — the value every pre-existing row gets — is
    // "not captured", which is exactly what those sessions were.
    //
    // It is one column rather than four because the fields are meaningless
    // apart: a provider without the binary that has it, or a binary without
    // the unwrapped agent argv, cannot compose anything.
    name: '005-specstory-capture',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'specstory', 'TEXT');
    }
  },
  {
    // Phase 19 item 6: what the last restore of this session ACHIEVED. The
    // restore path computed whether the scrollback was replayed and whether
    // the resume was armed, then discarded both and wrote 'running', so a
    // restore whose two stages had failed read as a healthy session.
    //
    // One JSON column rather than three, for the same reason `specstory` is
    // one: the fields are meaningless apart. A failure string without the
    // kind it belongs to cannot be rendered, and a kind without its failure
    // strings cannot tell "this shell had no conversation" from "this
    // session's conversation could not be armed".
    //
    // NULL — what every pre-existing row gets — reads as "never restored",
    // which is what those rows are.
    name: '006-restore-outcome',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'restore', 'TEXT');
    }
  },
  {
    // Phase 19 item 7: the restore journal, in the manifest.
    //
    // WHY IT IS A TABLE IN THIS DATABASE AND NOT A FILE OF ITS OWN. A second
    // durability domain can disagree with the first, and detecting exactly
    // that disagreement is the reason the journal exists. If the journal is a
    // file, "the journal and the manifest disagree" has two possible causes,
    // being a real interrupted restore or a torn journal file, and no way to
    // tell them apart. In the same database the intent row and the row it is
    // about commit under the same transaction machinery, so a disagreement
    // means what it says.
    //
    // WHAT `outcome IS NULL` MEANS AT THE NEXT LAUNCH. Tortie stopped between
    // starting a restore and finishing it. `tmux_id` tells the next launch
    // whether a tmux session was created before it stopped. Neither field is
    // taken as proof on its own: the resolution asks tmux what is actually
    // there and compares. See restore/journal.ts.
    //
    // better-sqlite3 is synchronous, so the intent row is written before the
    // first side effect with no `await` between them and therefore no window.
    // An async journal would put that window back.
    name: '007-restore-attempts',
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS restore_attempts (
          id         INTEGER PRIMARY KEY AUTOINCREMENT,
          session_id TEXT    NOT NULL,
          started_at INTEGER NOT NULL,
          -- Filled the instant tmux new-session returns. NULL means no
          -- session was created, or Tortie stopped before it could be
          -- recorded, and only tmux can say which.
          tmux_id     TEXT,
          -- NULL means the attempt never finished. Otherwise a
          -- RestoreResultKind.
          outcome     TEXT,
          finished_at INTEGER
        );
        CREATE INDEX IF NOT EXISTS idx_restore_attempts_open
          ON restore_attempts(outcome) WHERE outcome IS NULL;
      `);
    }
  },
  {
    // Phase 21: what was TRUE about the agent when the session was created.
    //
    // WHAT IT FIXES. `restore/restore.ts` asked the LIVE REGISTRY whether an
    // agent's resume needs its original directory, and the `catch` under that
    // call answered `false` for any id the registry no longer launches. For a
    // pi shaped agent `false` is the worst possible wrong answer: the restore
    // opens a NEW EMPTY session under the recorded id, the pane looks resumed,
    // and the conversation is gone. The registry describes the software that
    // is installed right now. Restore is asking about the past.
    //
    // WHY THREE COLUMNS AND NOT ONE. They are written at different moments and
    // they answer different questions. `agent_contract` is written once, with
    // the row, before the process exists, and is never rewritten.
    // `resume_provenance` is written whenever the conversation id is, which is
    // at create for a pre-assigned agent and seconds later for a harvested
    // one. `agent_version` is a scalar because it is the field that gets asked
    // about on its own, by the drift check and by a support answer, and it is
    // deliberately not repeated inside the contract JSON.
    //
    // WHY IT CARRIES G6 AS WELL. Research 33 §2.1 requires it. Both halves are
    // "persist what the capture actually knew", both land on this table, and
    // two migrations on a manifest are two chances to be wrong. G7, spatial
    // state, is a third migration on this same table and is NOT here.
    //
    // WHAT AN EXISTING ROW GETS. NULL, in all three, and nothing is
    // backfilled. A row created before Tortie kept a contract has no contract,
    // and filling one in from today's registry would be the same guess this
    // migration exists to remove. Unknown is a real answer.
    //
    // BREAKING, NOT ADDITIVE, and the two words mean different things here.
    // The SQL shape is additive: three nullable columns, no table rebuild, no
    // rename, and research 27 §4.2 measured that an older build's INSERT keeps
    // working against exactly this shape. The COMPATIBILITY STATEMENT is
    // breaking, because research 27 §4.3 sets a stricter rule than SQLite's
    // tolerance: bump the minimum whenever a new column is REQUIRED for
    // correct restore, even where SQLite would let an old build write without
    // it. An older build creating sessions in this manifest would leave
    // `agent_contract` NULL and produce exactly the rows this phase exists to
    // stop producing. So MANIFEST_MIN_COMPATIBLE_VERSION moves with
    // MANIFEST_SCHEMA_VERSION. See ../db/schema-version.ts.
    name: '008-agent-recovery-contract',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'agent_version', 'TEXT');
      addColumnIfMissing(db, 'sessions', 'agent_contract', 'TEXT');
      addColumnIfMissing(db, 'sessions', 'resume_provenance', 'TEXT');
    }
  },
  {
    // Phase 22 (research 29 §8.2): what the agent's CONFIGURATION was when
    // this session launched. The skills, MCP servers, hooks, plugins and
    // instruction files that had resolved for this agent in this directory at
    // that moment, each with a content hash.
    //
    // WHAT IT ANSWERS. No agent records what context it loaded. Research 29
    // §8.1 read 443 `system` records across a 12 MB Claude Code session and
    // not one carries a manifest of it. Tortie owns the launch, so it is the
    // only thing on the machine that can know, and the question it lets a user
    // answer is "why did that agent not use the skill I just wrote".
    //
    // ADDITIVE, NOT BREAKING, and that is a decision rather than a default.
    // Migration 008 was breaking under the rule in research 27 §4.3, which
    // says to bump the minimum whenever a new column is REQUIRED for correct
    // restore. This column is required for nothing. It is advisory by design:
    // a missing snapshot must never fail a launch, block a restore or change a
    // resume argument, and no code on the restore path reads it. An older
    // build inserting a session into this manifest leaves `context_snapshot`
    // NULL, and NULL is not a wrong answer here, it is the true one. That
    // session really did launch without Tortie recording what it loaded, and
    // the readout has a sentence that says exactly that. So
    // MANIFEST_SCHEMA_VERSION moves to 9 and
    // MANIFEST_MIN_COMPATIBLE_VERSION stays at 8.
    //
    // The test of that claim is not the SQL shape, which was additive for 008
    // as well. It is whether an old build writing a NULL here produces a row
    // the new build reads WRONGLY. It does not: it produces a row the new
    // build reads as unrecorded, which is what it is.
    //
    // ONE COLUMN AND NOT A TABLE. Research 29 §12 puts it on the session row,
    // and pruning is the reason to keep it there. Rule 4 of §8.2 is that
    // deleting a snapshot is always safe, and a column is deleted with its
    // session by `deleteSession` with no second delete to write, no foreign
    // key to declare and no orphan to sweep. Its size is capped in
    // ./context-snapshot.ts, because an unbounded advisory blob inside a
    // durability-critical database is a hazard whatever its typical size.
    name: '009-context-snapshot',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'context_snapshot', 'TEXT');
    }
  },
  {
    // Phase 29 (research 39 section 9, first amendment): WHEN this row was
    // removed. `last_seen` means "last confirmed alive in tmux", so it cannot
    // order a removal list honestly: a row that sat ended for 5 days and was
    // then removed by accident would sort below rows removed 3 days earlier.
    // Written only by the tombstone write in markSessionRemoved. NULL on every
    // live row and on every row written before this migration, and NULL is the
    // true answer for both: the session was never removed.
    //
    // ADDITIVE, NOT BREAKING, by the rule in research 27 section 4.3. The test
    // is whether an old build writing NULL here produces a row the new build
    // reads WRONGLY. It cannot. No build older than this one writes
    // status = 'discarded' (the comment at the reconcile guard said "nothing
    // writes it yet" until today), so every discarded row is written by a
    // build that also stamps removed_at in the same statement. A row an old
    // build creates carries NULL, and the new build reads NULL as "never
    // removed", which is what that row is. So MANIFEST_SCHEMA_VERSION moves to
    // 10 and MANIFEST_MIN_COMPATIBLE_VERSION stays at 8.
    name: '010-removed-at',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'removed_at', 'INTEGER');
    }
  },
  {
    // Phase 33 (research 41 section 8): the environment variable NAMES this
    // session's agent row asked Tortie to read from the login shell, as a JSON
    // array. NAMES ONLY. No value ever reaches this column, this table or this
    // file, which is the exact failure of option B in that research and the
    // reason the column holds a list of names instead of a set of pairs.
    //
    // WHY IT IS PERSISTED AT ALL. Restore must not ask the live registry what
    // a session was launched with. That is the Phase 21 lesson and migration
    // 008 exists for it. A restore reads the names off the row, runs the same
    // login shell probe again, and injects whatever the shell says NOW. So a
    // rotated key is picked up by the restore rather than replayed from a
    // stale copy, and a fresh pane and a restored pane see the same
    // environment.
    //
    // ADDITIVE, NOT BREAKING, by the rule in research 27 section 4.3. The test
    // is whether an old build writing NULL here produces a row the new build
    // reads WRONGLY. It cannot. No build older than this one can create a
    // passthrough session, because no build older than this one reads the
    // field that names the variables, so NULL on a row an old build wrote is
    // the true answer for that row. The other direction is a degraded launch
    // rather than a misread: an old build restoring a row this build created
    // spawns the pane without the injection, which is exactly what every pane
    // did before this phase. The agent inside it fails to reach its provider
    // and says so. Nothing is lost and nothing is misreported. So
    // MANIFEST_SCHEMA_VERSION moves to 11 and MANIFEST_MIN_COMPATIBLE_VERSION
    // stays at 8.
    //
    // WRITTEN ONCE, AT CREATE. `ManifestSessionPatch` excludes it for the same
    // reason it excludes `removedAt`: the names are part of what the person
    // confirmed for this launch, and a later patch route would let some other
    // caller widen the set without anybody agreeing to it.
    name: '011-env-passthrough',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'env_passthrough', 'TEXT');
    }
  },
  {
    // Phase 48 (research 47 sections 6 and 7): the last thing the pane
    // printed before it died.
    //
    // WHAT IT FIXES. Three of the seven reproduced failure modes are an agent
    // that starts and then exits, so no static check can predict them. For
    // those the pane already prints the reason and Tortie destroys it about
    // one second later, replacing it with "Session ended unexpectedly
    // (exit 1)". The text is taken from the snapshot the reaper already
    // captures, so nothing new is spawned and nothing new is read.
    //
    // ADDITIVE, NOT BREAKING, by the rule in research 27 section 4.3. The
    // test is whether an old build writing NULL here produces a row the new
    // build reads WRONGLY. It cannot. NULL means "no last words were
    // recorded", which is exactly true of every row written before this
    // migration and of every session that died with an empty pane. Nothing on
    // the restore path reads it and no launch depends on it. So
    // MANIFEST_SCHEMA_VERSION moves to 12 and MANIFEST_MIN_COMPATIBLE_VERSION
    // stays at 8.
    //
    // CAPPED AT 500 BYTES, and never parsed. An unbounded blob of agent
    // output inside a durability critical database is a hazard whatever its
    // typical size, and parsing agent error text is a maintenance burden with
    // no upside.
    name: '012-exit-detail',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'exit_detail', 'TEXT');
    }
  },
  {
    // Phase 71 (research 51 sections 4.3 and 4.4): WHICH MACHINE this session
    // runs on.
    //
    // WHAT IT FIXES. Every reconcile decision this file supports was written
    // for one machine. `unreachableFlips` took a list of rows and a snapshot
    // instant and judged all of them together, because there was only ever one
    // socket for them to be on. With more than one machine that is a defect
    // waiting: a link to a machine that dropped would write 'unknown' on rows
    // running on this Mac, and a person would be told Tortie cannot see
    // sessions it is looking straight at. The column is what lets the judgement
    // be per machine, and the reconcile now takes a machine id and moves only
    // that machine's rows.
    //
    // BACKFILLED TO 'local', NOT LEFT NULL. Every row that exists when this
    // migration runs was created by a build that could only create sessions on
    // this Mac, so 'local' is not a default, it is the measured truth about
    // every one of them. The read side still treats NULL as 'local' as well,
    // because `/usr/bin/sqlite3 .recover` rebuilds from the FINAL schema and
    // can produce a row that has the column and never saw the UPDATE.
    //
    // ADDITIVE, NOT BREAKING, by the rule in research 27 section 4.3. The test
    // is whether an old build writing NULL here produces a row the new build
    // reads WRONGLY. It cannot. The new build reads NULL as 'local', and every
    // row an older build writes IS local, because no build older than this one
    // can create a session anywhere else. So MANIFEST_SCHEMA_VERSION moves to
    // 13 and MANIFEST_MIN_COMPATIBLE_VERSION stays at 8.
    //
    // WHAT A DOWNGRADE DID WHILE THE COLUMN HELD ONE VALUE. A build at schema 12
    // opened this manifest, was allowed to write it because 12 was at or above
    // the minimum of 8, and ignored the column entirely. Every row it read it
    // treated as a session on this Mac, which was correct while every value in
    // the column was 'local'.
    //
    // PHASE 72 ENDED THAT, and the sentence above is kept as the record of why
    // this migration was additive when it shipped. This build writes a real
    // machine id, so an older build would read a session running on another
    // machine as a local one and its restore would recreate that session HERE.
    // That is the duplicate agent the whole machines ladder exists to prevent.
    // So MANIFEST_MIN_COMPATIBLE_VERSION moved from 8 to 13 and the refusal that
    // stood in for it, `manifest.machine-id-nonlocal`, was deleted in the same
    // commit. Phase 71 wrote that instruction here and Phase 72 executed it.
    name: '013-machine-id',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'machine_id', 'TEXT');
      db.exec("UPDATE sessions SET machine_id = 'local' WHERE machine_id IS NULL");
    }
  },
  {
    // Phase 72 (research 51 section 4.3): what Tortie last knew about a session
    // whose machine a person REMOVED.
    //
    // WHAT IT FIXES. Before this, `machines:remove` wrote the file and forgot
    // the confirmation, and every row for that machine left the window with no
    // record at all. The sessions were still running over there. A person who
    // removed a machine by mistake had no way to see what they had been holding,
    // and nothing anywhere said whether Tortie had ended anything. It had not,
    // and silence is the wrong way to say so.
    //
    // WHAT GOES IN IT. One JSON value carrying the machine's label at the moment
    // of removal, the last status a completed list produced for the row, the
    // local instant of the last completed list that held it, and the local
    // instant of the removal. It is one column rather than four for the reason
    // `specstory` and `restore` are one each: the fields are meaningless apart.
    // A "last seen" with no status beside it cannot be rendered as a sentence,
    // and a label with no instant cannot either.
    //
    // WHY THE LABEL IS COPIED IN. `machines.json` no longer holds the row by the
    // time anybody reads the tombstone, so the only place the name can come from
    // is the tombstone itself. A row that said "you removed a machine" without
    // naming it would be a worse record than none.
    //
    // NOTHING IS SENT TO THE MACHINE when this is written. No session is ended,
    // no server is stopped and nothing is read. The rows go to status
    // 'discarded' with `removed_at` set, so they appear in Past Sessions where a
    // removal already belongs.
    //
    // ADDITIVE, NOT BREAKING, by the rule in research 27 section 4.3, and the
    // minimum stays where migration 013 just put it, at 13. The test is whether
    // an old build writing NULL here produces a row the new build reads WRONGLY.
    // It cannot. NULL means "no machine of this row's was ever removed", which
    // is true of every row written before this migration and of every row whose
    // machine is still in the list. Nothing on the restore path reads the column
    // and no launch depends on it.
    name: '014-machine-tombstone',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'machine_tombstone', 'TEXT');
    }
  },
  {
    // Phase 90.3 (research 56 model A): a folder ON ANOTHER MACHINE, opened as
    // a project tab.
    //
    // WHY A SECOND TABLE AND NOT A COLUMN. The `projects` table has
    // `path TEXT NOT NULL UNIQUE`, and that constraint is the whole reason a
    // column cannot work. `/Users/gdc/gmux` on this Mac and `/Users/gdc/gmux` on
    // another machine are two different folders and must be two rows, and the
    // unique index refuses the second one. Widening that index would rewrite the
    // table every existing build reads, which is a breaking change for a feature
    // that does not need one. A separate table with `UNIQUE(machine_id, path)`
    // says exactly what is true: one folder per machine per path.
    //
    // ADDITIVE, NOT BREAKING, by the rule in research 27 section 4.3. The test
    // is whether an older build produces a row this build reads WRONGLY, or
    // reads a row this build wrote and gets it wrong. Neither can happen. An
    // older build has never heard of this table, so it lists local projects only
    // and never writes here. Listing local projects only is TRUE rather than
    // misleading: that build cannot open a folder on another machine, so a tab
    // for one would be a tab it could not draw. Nothing on the restore path
    // reads this table and no launch depends on it.
    //
    // So MANIFEST_SCHEMA_VERSION moves to 15 and
    // MANIFEST_MIN_COMPATIBLE_VERSION STAYS AT 13.
    //
    // WHAT IS IN IT. The machine's row id, the absolute path ON THAT MACHINE,
    // the name a person reads, and when it was added. Nothing about a session
    // and nothing about a connection. A project row has never been durable and
    // this one is not either: losing it costs a tab, and the sessions in that
    // folder carry their own `project_path`.
    name: '015-remote-projects',
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS remote_projects (
          id         TEXT NOT NULL PRIMARY KEY,
          machine_id TEXT NOT NULL,
          path       TEXT NOT NULL,
          name       TEXT NOT NULL,
          added_at   INTEGER NOT NULL,
          UNIQUE(machine_id, path)
        );
      `);
    }
  },
  {
    // Phase 93: `project_tombstone`, what Tortie knew about a project tab at
    // the moment a person closed it.
    //
    // WHAT IT FIXES. Closing a tab was an unrecorded event. `removeProject`
    // deleted the project row and left every session in that folder pointing at
    // a `project_path` no row held, with nothing anywhere saying the tab had
    // ever existed. Tortie could not tell a folder whose tab a person closed
    // from a folder that never had one, so the attention list could not say why
    // a session had no tab and reopening one could not say whether it was
    // giving a tab back or making a new one. The operator's three unreachable
    // rows on 2026-08-19 were the second kind and Tortie said nothing at all.
    //
    // WHAT GOES IN IT. One JSON value carrying the project row's id, the tab's
    // name, the machine the folder is on, the absolute path on that machine and
    // the local instant of the close. It is one column rather than five for the
    // reason `machine_tombstone` is one: the fields are meaningless apart. A
    // name with no path cannot tell two tabs apart, and a path with no instant
    // cannot be rendered as a sentence.
    //
    // IT NEVER CHANGES A STATUS. `machine_tombstone` sets 'discarded' because
    // the sessions on a removed machine cannot be seen any more. A closed tab is
    // not that. Those sessions are still running, still in the attention list
    // and still reachable, so a status written here would end a session nobody
    // asked to end.
    //
    // ADDITIVE, NOT BREAKING, by the rule in research 27 section 4.3, and the
    // minimum stays at 13. The test is whether an old build writing NULL here
    // produces a row the new build reads WRONGLY. It cannot. NULL means "no tab
    // of this row's was ever closed", which is true of every row written before
    // this migration and of every row whose folder still has a tab. Nothing on
    // the restore path reads the column and no launch depends on it.
    //
    // So MANIFEST_SCHEMA_VERSION moves to 16 and
    // MANIFEST_MIN_COMPATIBLE_VERSION STAYS AT 13.
    name: '016-project-tombstone',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'project_tombstone', 'TEXT');
    }
  },
  {
    // Phase 118: `remote_executions`, the record of one long running piece of
    // work on another computer that Tortie may have to end without finishing.
    //
    // WHAT IT FIXES. A copy of a project onto another machine gets 600,000 ms
    // and nothing owned the ssh child underneath it. Quitting Tortie left the
    // copy either running with no owner or cut dead, with nothing recording
    // which, so a person came back to a folder partly copied and no
    // explanation.
    //
    // WHAT GOES IN IT. One row per journaled piece of work: the machine's id,
    // the machine's label as it read at the time, what the work was, what it
    // was about, when it started, and how it ended. The label is stored rather
    // than looked up, for the reason `machine_tombstone` stores it: the machine
    // may be removed before anybody reads the row.
    //
    // ONLY A COPY IS RECORDED HERE. Reading a screen, reading an agent's own
    // store and copying a conversation back are all reads onto this Mac that a
    // later pass redoes, so a cut one leaves nothing a person has to act on. A
    // copy is the one kind that writes on the other computer.
    //
    // ADDITIVE, NOT BREAKING, by the rule in research 27 section 4.3, and the
    // minimum stays at 13. It is a NEW TABLE, so the test is the same one
    // migration 015 answered: a build at schema 13 to 16 has never heard of
    // this table, never writes a row into it and never reads one. There is no
    // row it can write that this build reads wrongly and no row this build
    // writes that it reads wrongly. Nothing on the restore path reads it and no
    // launch depends on it.
    //
    // So MANIFEST_SCHEMA_VERSION moves to 17 and
    // MANIFEST_MIN_COMPATIBLE_VERSION STAYS AT 13.
    name: '017-remote-executions',
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS remote_executions (
          id            INTEGER PRIMARY KEY,
          machine_id    TEXT NOT NULL,
          machine_label TEXT NOT NULL,
          kind          TEXT NOT NULL,
          subject       TEXT NOT NULL,
          started_at    INTEGER NOT NULL,
          outcome       TEXT,
          finished_at   INTEGER
        );
        CREATE INDEX IF NOT EXISTS idx_remote_executions_open
          ON remote_executions(outcome);
      `);
    }
  }
,
  {
    // Phase 202: `login`, the NAME of the vendor sign in this session was
    // launched under.
    //
    // WHAT IT FIXES. A person with two Claude subscriptions, or one personal
    // and one for work, had no way to say which one a session runs under, and
    // no way to see which one the meter was reading. This column is the half
    // of that which has to survive a quit: the choice itself is app wide and
    // lives in `<userData>/gmux/logins/logins.json`, but which login a
    // PARTICULAR session was launched under is a fact about that session and
    // belongs on its row.
    //
    // A NAME AND NEVER A PATH, AND NEVER A TOKEN. The directory is derived
    // from the name at launch and at restore. That is the `env_passthrough`
    // rule applied to a credential location rather than to a variable value,
    // and it is why restore can fall back to the default with one sentence
    // when a person has removed the login since.
    //
    // NULL MEANS THE DEFAULT, being the vendor's own location. That is true of
    // every row written before this migration, of every session of every agent
    // other than claude and codex, and of every session a person starts
    // without having added a second login. So NULL is the honest reading and
    // not a missing value.
    //
    // WRITTEN ONCE, WITH THE ROW. The UPDATE statement in
    // ./sessions-repository.ts does not name the column and
    // `ManifestSessionPatch` excludes it, for the reason `env_passthrough` and
    // `machine_id` are excluded: which credential a pane opened is decided at
    // the launch, and a patch route would let a later caller rewrite it under
    // a session that is already running.
    //
    // ADDITIVE, NOT BREAKING, by the rule in research 27 section 4.3, and the
    // minimum stays at 13. The test is whether an old build writing NULL here
    // produces a row the new build reads WRONGLY. It cannot: NULL is the
    // default login, which is exactly what an old build launches under, since
    // an old build has no logins directory and sets no variable. Nothing an
    // old build can do produces a row this build misreads.
    //
    // So MANIFEST_SCHEMA_VERSION moves to 18 and
    // MANIFEST_MIN_COMPATIBLE_VERSION STAYS AT 13.
    name: '018-login',
    up: (db) => {
      addColumnIfMissing(db, 'sessions', 'login', 'TEXT');
    }
  },
  {
    // Phase 336: `remote_folder_pins`, the identity of one folder on another
    // machine, taken when a person opened it as a project.
    //
    // WHAT IT FIXES. Since Phase 336 a project open on a confirmed machine is a
    // folder Tortie may save under, with nothing asked, the way a project open
    // on this Mac is (research 138 section 9, his ruling). A folder named only
    // by its path is whatever sits at that path when the save arrives: swapped
    // for a link, or deleted and made again, it is a different folder, and
    // research 138 section 2.5 item 1 measured a write followed through such a
    // link. So the far `<device>:<inode>` of the folder is recorded at the open
    // and every write carries it, and that machine compares it to the folder
    // it is about to write under in the same call that writes.
    //
    // WHY A TABLE AND NOT A COLUMN ON `remote_projects`. The pin is not the
    // project row's question, and ./projects-repository.ts, which owns that
    // table, is pinned by digest in `conformance:samefolder` rule 4. The key is
    // the same, `(machine_id, path)`, so one pin per folder per machine. A
    // closed tab deletes its project row and leaves its pin inert, because only
    // open project rows are candidates for a write; opening the folder again
    // by hand overwrites it. ./remote-folder-pins.ts owns every read and write.
    //
    // WHAT IS IN IT. The machine row's id, the project row's stored path on
    // that machine byte for byte, the identity as `<device>:<inode>` in
    // decimal, and the local instant it was taken. Nothing about a session,
    // nothing about a connection, and no file contents.
    //
    // ADDITIVE, NOT BREAKING, by the rule in research 27 section 4.3, and the
    // minimum stays at 13. It is a NEW TABLE, so the test is the one migrations
    // 015 and 017 answered: a build at schema 13 to 18 has never heard of this
    // table, never writes a row into it and never reads one. There is no row it
    // can write that this build reads wrongly, and no row this build writes
    // that it reads wrongly. Such a build cannot save on another machine
    // without a typed folder at all, so a pin it does not keep is a pin it has
    // no use for. Nothing on the restore path reads the table and no launch
    // depends on it.
    //
    // So MANIFEST_SCHEMA_VERSION moves to 19 and
    // MANIFEST_MIN_COMPATIBLE_VERSION STAYS AT 13.
    name: '019-remote-folder-pins',
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS remote_folder_pins (
          machine_id TEXT NOT NULL,
          path       TEXT NOT NULL,
          identity   TEXT NOT NULL,
          pinned_at  INTEGER NOT NULL,
          PRIMARY KEY (machine_id, path)
        );
      `);
    }
  },
  {
    // Phase 344: `closed_remote_folders`, the record that a person closed the
    // tab for one folder on another machine, kept by the folder itself.
    //
    // WHAT IT FIXES. Since Phase 306 the re-home in
    // ../machines/remote-rehome.ts does not open a tab again for a folder a
    // person closed, and it knew the folder was closed only from the Phase 93
    // stamp on that folder's SESSION ROWS. A folder none of whose sessions has
    // a row on this Mac, being one a Tortie on that machine or on another Mac
    // started, carried no stamp, so its tab came back on the next pass and
    // again after every relaunch, and a folder whose one recorded session was
    // removed came back the same way (his report of 9 October 2026, "my mac
    // pro tab ... tends to come back after i close it"). The close is now
    // recorded for the folder itself, in the same durable transaction as the
    // stamps.
    //
    // WHY A TABLE AND NOT A COLUMN. A column on `sessions` is the stamp, and
    // the stamp needs a row. A column on `remote_projects` is deleted with the
    // tab. The key is the one `remote_folder_pins` has, `(machine_id, path)`,
    // so the same path on two machines is two rows and the path is stored
    // byte for byte. ./closed-remote-folders.ts owns every read and write.
    //
    // WHAT IS IN IT. The machine row's id, the folder's stored path on that
    // machine byte for byte, the tab's name when it closed, and the local
    // instant of the close. Only folders on other machines: a tab closed on
    // this Mac is never re-opened by itself, so nothing would read a local row
    // and none is written. Nothing about a session and nothing about a
    // connection.
    //
    // ADDITIVE, NOT BREAKING, by the rule in research 27 section 4.3, and the
    // minimum stays at 13. It is a NEW TABLE, so the test is the one
    // migrations 015, 017 and 019 answered: a build at schema 13 to 19 has
    // never heard of this table, never writes a row into it and never reads
    // one, and it still records a close the old way, as a stamp this build
    // still reads. Nothing on the restore path reads the table and no launch
    // depends on it.
    //
    // So MANIFEST_SCHEMA_VERSION moves to 20 and
    // MANIFEST_MIN_COMPATIBLE_VERSION STAYS AT 13.
    name: '020-closed-remote-folders',
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS closed_remote_folders (
          machine_id   TEXT NOT NULL,
          path         TEXT NOT NULL,
          project_name TEXT NOT NULL,
          closed_at    INTEGER NOT NULL,
          PRIMARY KEY (machine_id, path)
        );
      `);
    }
  },
  {
    // Phase 379: `shared_projects`, one row per project this Mac shares as an
    // orchestrator or joined as one (build/p379/SPEC.md D1).
    //
    // WHAT IT HOLDS. On his Mac, the HUB row: the project's folder, written at
    // Make link beside the hub and the shared folder that press makes, and the
    // NAMES of the builder keys he chose for it. The table also keeps a MEMBER
    // role (the folder a second Mac's code was cloned into and the join it came
    // from), which no caller writes in Phase 379: its second fix round struck
    // D1's member half (nothing reads such a row, and the sealed joins file is
    // the second Mac's one record of a join). Every row's id is derived, never
    // chosen: the first 32 hex of sha256 over `tortie-share-hub-v1\n` and the
    // folder for a hub, over `tortie-share-member-v1\n` and the join id for a
    // member. ./shared-projects-repository.ts owns every read and write.
    //
    // NAMES, NEVER VALUES. `key_names` is a JSON array of shell variable names,
    // each `^[A-Z][A-Z0-9_]{0,63}$`, which no value can hide in because none
    // holds an `=`. No key value reaches this column, this table or this file,
    // the rule `env_passthrough` (migration 011) set for its names. The backup
    // ring copies this file whole, so a value written here would be copied
    // with it into every generation.
    //
    // WHY A TABLE AND NOT A COLUMN. A share belongs to a folder, not to a
    // session or a tab: `sessions` rows end and `projects` rows are deleted
    // with a tab, and a closed tab must not end a share. The key is
    // `UNIQUE(role, folder)`, so one folder has at most one hub row and at
    // most one member row, and the folder is stored byte for byte.
    //
    // ADDITIVE, NOT BREAKING, by the rule in research 27 section 4.3, and the
    // minimum stays at 13. It is a NEW TABLE, so the test is the one migrations
    // 015, 017, 019 and 020 answered: a build at schema 13 to 20 has never
    // heard of this table, never writes a row into it and never reads one.
    // There is no row it can write that this build reads wrongly, and no row
    // this build writes that it reads wrongly. Such a build cannot share a
    // project as an orchestrator at all, so a row it does not read is a share
    // it has no way to serve. Nothing on the restore path reads the table and
    // no launch depends on it.
    //
    // `CREATE TABLE IF NOT EXISTS`, as every table migration here is, because
    // `/usr/bin/sqlite3 .recover` rebuilds from the FINAL schema and can bring
    // the table back with no bookkeeping row beside it (see
    // `verifyManifestOpenable` in ./store.ts).
    //
    // So MANIFEST_SCHEMA_VERSION moves to 21 and
    // MANIFEST_MIN_COMPATIBLE_VERSION STAYS AT 13.
    name: '021-shared-projects',
    up: (db) => {
      db.exec(`
        CREATE TABLE IF NOT EXISTS shared_projects (
          id         TEXT NOT NULL PRIMARY KEY,
          role       TEXT NOT NULL,
          folder     TEXT NOT NULL,
          name       TEXT NOT NULL,
          join_id    TEXT,
          key_names  TEXT,
          created_at INTEGER NOT NULL,
          UNIQUE(role, folder)
        );
      `);
    }
  }
];

/**
 * `PRAGMA application_id` for the manifest: the ASCII bytes of "TRTE".
 *
 * Set once and never changed. It is what lets `file`, a forensic tool, or
 * Tortie itself tell a manifest from some other SQLite database that happens
 * to be at the same path. A wrong file is then refused rather than migrated,
 * and a migration that adds Tortie's columns to somebody else's database is a
 * change nothing can undo.
 */
export const MANIFEST_APPLICATION_ID = 0x54525445;

/**
 * The schema version this build writes into `PRAGMA user_version`.
 *
 * It is the count of migrations, which is the same as the number on the last
 * one. Keep it that way: a number that has to be reasoned about is a number
 * that gets set wrong under time pressure.
 */
export const MANIFEST_SCHEMA_VERSION = 21;

/**
 * The oldest schema version whose code may still write this manifest.
 *
 * IT IS 13 SINCE PHASE 72, and it moved for exactly one reason: this build
 * records a session as living on another machine.
 *
 * WHAT THE MOVE PREVENTS, stated as the failure rather than as the rule. A build
 * at schema 12 has no `machine_id` column in its world. It reads every row in
 * this file as a session on this Mac. Until Phase 72 that was correct, because
 * every value in the column was `local`. This build writes real machine ids, so
 * an older build would read a session running on a different computer as a local
 * one, offer Restore over it, and recreate it HERE while the original keeps
 * running over there. That is two agents on one conversation, which research 28
 * ranks as the one remote failure that destroys work. SQLite would allow the
 * write. This number is what stops it.
 *
 * Phase 71 shipped migration 013 as additive and left this number at 8, under a
 * refusal in `./sessions-repository.ts` that declined to write any machine id
 * other than `local`. It carried the instruction that the build recording a real
 * machine id must move this number to 13 and delete that refusal in the same
 * commit. Phase 72 is that build and did both.
 *
 * WHY 13 AND NOT 14. The minimum names the oldest build that may WRITE, and a
 * build at schema 13 has the column, reads it, and writes `local` into every row
 * it creates. It cannot misread a remote row as local. What it lacks is
 * migration 014's tombstone, and a build with no tombstone column simply shows a
 * discarded row with no explanation of which machine went away. That is a
 * degraded surface rather than a misread, and this number exists to stop
 * misreads.
 *
 * THE HISTORY OF THE NUMBER, kept because each step's reasoning is still the
 * reason the step is safe.
 *
 * It was 8 from Phase 21 to Phase 71. Migration 008 is breaking by the rule in
 * research 27 §4.3. A build at schema 7 can open this file and insert sessions
 * into it, and every session it inserted would carry a NULL `agent_contract`.
 * Those rows restore by asking the live registry, which is the defect Phase 21
 * removes, and for pi the visible result is an empty session that looks resumed.
 *
 * Migrations 009 to 013 were each ADDITIVE by that same rule, so each moved
 * MANIFEST_SCHEMA_VERSION and left the minimum alone at the time. Migration 014
 * is additive too, and it did not move the minimum either: 013 did that, in this
 * same commit. `context_snapshot` is advisory, and a build at schema 8 writing
 * NULL into it produces a session with no record of what it loaded, which is
 * what that session is. `removed_at` (Phase 29) cannot be needed by a row an
 * older build writes, because no older build writes status 'discarded' at all.
 * `env_passthrough` (Phase 33) cannot be needed by one either, because no older
 * build reads the configuration field that names those variables. `exit_detail`
 * (Phase 48) reads NULL as "no last words were recorded", which is true of every
 * row an older build writes. `machine_tombstone` (Phase 72) reads NULL as "no
 * machine of this row's was removed", which is true of every row an older build
 * writes. Reasoning is at each migration.
 *
 * The honest limit of the old value of 8, kept because a manifest that has been
 * in use since Phase 29 still carries rows written under it: a build at schema 8
 * or 9 opened against this manifest showed tombstoned rows in its session list,
 * labeled "removed", and its Remove verb hard deleted such a row. That was a
 * degraded surface in a build the user had moved off, not a misread.
 *
 * The oldest limit still holds too: a build that shipped before the refusal
 * existed has no code to read this number, so it will still open the file. The
 * protection starts with the first build that carries it.
 *
 * PHASE 90.3 LEFT IT AT 13, and this paragraph is the record of that decision.
 * Migration 015 adds the `remote_projects` table. A build at schema 13 or 14 has
 * never heard of that table, so it lists local projects only and writes nothing
 * into it. Listing local projects only is TRUE about that build rather than
 * misleading, because it cannot open a folder on another machine at all. There
 * is no row it can write that this build reads wrongly, and no row this build
 * writes that it reads wrongly, because it does not read the table. So the
 * migration is additive by the same rule as 009 to 012 and 014, and the number
 * does not move.
 *
 * PHASE 93 LEFT IT AT 13 TOO, and this paragraph is the record of that decision.
 * Migration 016 adds the `project_tombstone` column. A build at schema 13, 14 or
 * 15 has never heard of the column, so it writes NULL into it and never reads
 * it. NULL is the true answer for such a row, because that build cannot close a
 * tab it has no record of. There is no row it can write that this build reads
 * wrongly, and no row this build writes that it reads wrongly. Nothing on the
 * restore path reads the column and no launch depends on it, so the migration is
 * additive by the same rule as the ones above and the number does not move.
 *
 * PHASE 118 LEFT IT AT 13 TOO, and this paragraph is the record of that
 * decision. Migration 017 adds the `remote_executions` table. A build at schema
 * 13 to 16 has never heard of that table, so it writes no row into it and reads
 * none. There is no row it can write that this build reads wrongly, and no row
 * this build writes that it reads wrongly, because it does not read the table
 * at all. What such a build lacks is the record that a copy onto another
 * machine was cut off by a quit, and it lacked that record before this
 * migration too. Nothing on the restore path reads the table and no launch
 * depends on it, so the migration is additive by the same rule as 015 and 016
 * and the number does not move.
 *
 * PHASE 202 LEFT IT AT 13 TOO, and this paragraph is the record of that
 * decision. Migration 018 adds the `login` column. A build at schema 13 to 17
 * has never heard of it, so it writes NULL and never reads it. NULL means the
 * vendor's own default location, which is exactly what such a build launches
 * every session under, because it has no logins directory and sets no
 * variable. There is no row it can write that this build reads wrongly, and
 * no row this build writes that it reads wrongly: an old build reading a row
 * whose login is 'Work' simply ignores the column and restores that session
 * under the default, which is the same fallback this build uses when the
 * login has been removed. So the migration is additive by the same rule as
 * the ones above and the number does not move.
 *
 * PHASE 336 LEFT IT AT 13 TOO, and this paragraph is the record of that
 * decision. Migration 019 adds the `remote_folder_pins` table. A build at
 * schema 13 to 18 has never heard of that table, so it writes no row into it
 * and reads none. There is no row it can write that this build reads wrongly,
 * and no row this build writes that it reads wrongly, because it does not read
 * the table at all. What such a build lacks is the pin, and it lacks with it
 * the whole of saving in a project on another machine without a typed folder,
 * so there is nothing the missing pin would have guarded. A file that such a
 * build opens and then this build opens again keeps every pin it held: the
 * older build's stamp moves `user_version` back to its own number, the
 * migration row for 019 stays, the table stays, and nothing is re-run. A pin
 * that has gone stale meanwhile answers that the folder is not the one that
 * was opened, and opening it again by hand pins it again, which fails closed.
 * Nothing on the restore path reads the table and no launch depends on it, so
 * the migration is additive by the same rule as 015 and 017 and the number
 * does not move.
 *
 * PHASE 344 LEFT IT AT 13 TOO, and this paragraph is the record of that
 * decision. Migration 020 adds the `closed_remote_folders` table. A build at
 * schema 13 to 19 has never heard of that table, so it writes no row into it
 * and reads none. There is no row it can write that this build reads wrongly,
 * and no row this build writes that it reads wrongly, because it does not read
 * the table at all. What such a build lacks is the record of a close for a
 * folder on another machine none of whose sessions has a row on this Mac, and
 * it lacked that record before this migration too: it records a close the old
 * way, as a stamp on the session rows, and this build still reads the stamp.
 * A file such a build opens and this build then opens again keeps every row:
 * the older build's stamp moves `user_version` back to its own number, the
 * migration row for 020 stays, the table stays, and nothing is re-run
 * (build/p344/SPEC.md §2.3). A folder the older build opened again in the
 * meantime has its project row back, which the re-home finds before it asks
 * for any record, so a row left beside an open tab holds nothing, and the next
 * close writes it again. Nothing on the restore path reads the table and no
 * launch depends on it, so the migration is additive by the same rule as 015,
 * 017 and 019 and the number does not move.
 *
 * PHASE 379 LEFT IT AT 13 TOO, and this paragraph is the record of that
 * decision. Migration 021 adds the `shared_projects` table. A build at schema
 * 13 to 20 has never heard of that table, so it writes no row into it and reads
 * none. There is no row it can write that this build reads wrongly, and no row
 * this build writes that it reads wrongly, because it does not read the table
 * at all. What such a build lacks is the record of a project shared as an
 * orchestrator, and it lacks with it the whole of serving one: it holds no hub
 * and serves no peer route, so it serves a Mac that joined as an orchestrator
 * Read alone and never wider, and that Mac's takes wait (build/p379/SPEC.md
 * D12 and §4.9). A file such a build opens and this build then opens again keeps
 * every row: the older build's stamp moves `user_version` back to its own
 * number, the migration row for 021 stays, the table and its rows stay, and
 * nothing is re-run (build/p379/SPEC.md §9.1, rows M1 to M4, which drive the
 * parent's own shipping store over the file). The table holds names and never
 * a key's value, so nothing an older build leaves in it can be secret. Nothing
 * on the restore path reads the table and no launch depends on it, so the
 * migration is additive by the same rule as 015, 017, 019 and 020 and the
 * number does not move.
 */
export const MANIFEST_MIN_COMPATIBLE_VERSION = 13;

/** The three numbers, paired with the file they describe. */
export const MANIFEST_SCHEMA_IDENTITY: SchemaIdentity = {
  label: 'session list',
  applicationId: MANIFEST_APPLICATION_ID,
  version: MANIFEST_SCHEMA_VERSION,
  minCompatible: MANIFEST_MIN_COMPATIBLE_VERSION
};

// The migration count and MANIFEST_SCHEMA_VERSION are the same fact stated
// twice, so a migration added without moving the version has to fail here.
//
// It throws at module load rather than in a test, because the failure it
// prevents is a file that lies about which schema it is at, and a file that
// lies about that is a file the refusal cannot protect. MIGRATIONS is a static
// array in this file, so the only way to reach this line is a mistake made
// while editing it, and then every test and every launch stops at once with
// the sentence that says what to change.
if (MIGRATIONS.length !== MANIFEST_SCHEMA_VERSION) {
  throw new Error(
    `MANIFEST_SCHEMA_VERSION is ${String(MANIFEST_SCHEMA_VERSION)} and there ` +
      `are ${String(MIGRATIONS.length)} migrations. They are the same number. ` +
      'Set the version to the migration count, and decide whether the new ' +
      'migration is additive or breaking: additive leaves ' +
      'MANIFEST_MIN_COMPATIBLE_VERSION alone, breaking moves it too. See ' +
      '../db/schema-version.ts.'
  );
}

/**
 * Every migration name this build will apply, in order.
 *
 * Read by the pre-migration copy (./ring-schedule.ts), which opens the manifest
 * READ ONLY before the store is constructed and asks which of these the file has
 * no bookkeeping row for. It is derived from `MIGRATIONS` rather than written out
 * again, so a migration added above cannot be missed here.
 */
export const MANIFEST_MIGRATION_NAMES: readonly string[] = MIGRATIONS.map(
  (m) => m.name
);
