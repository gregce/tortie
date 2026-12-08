# 151. A mode that sets a repository up to work this way

Research 151. Written 7 December 2026 against `main` at `089ba72a` (0.123.0 plus the Phase 381 landing and its docs).
This is the research lane, written last: four investigators, one adversary each, three designers, three judges, then
this document. No file under `src/` changed and nothing is queued by it. `CLAUDE.md`, `docs/BACKLOG.md` and
`docs/method/` win over it. Research 147 and 148 and Phase 379 (the Orchestrator) bound what a shared project may do;
this document reuses their refusals and asks to widen none of them.

**Who worked on it.** Four investigators on separate questions: the practice as it runs in this repository; the practice
in the operator's second repository; what Tortie already has and what its refusals allow; and prior art, with Claude
Code's own documentation. Four adversaries, one each, told to refute with sources and runs of their own. Three designers,
each told to write a whole design: a small one (a kit written by one press), a Tortie-native one (a mode with its own
pane), and a harness-first one (a portable plugin that Tortie pins). Three judges, each with its own lens: a newcomer,
the refusals, and a builder. The writer read every role's report, read the tree again at the lines it cites below, and
ran one read-only command.

**The evidence boundary.** No role opened his keychain, `~/.ssh`, `~/.codex`, `~/.gemini`, a credential, a conversation
store, his live Tortie profile or a crash report. `~/.claude` was read only at the one memory folder the brief allowed.
No role started Electron, an agent, tmux or a network server. The second repository was read and never written; this
document describes its practice and copies none of its code, file names or text. His shell history read
`743164 1796668116` before and after the writer's work, the same as research 149 recorded.

**How a claim is marked.**

- **RAN**: a command a role ran on 7 December 2026.
- **SOURCE**: read in this tree at `089ba72a`, or in the ops folder outside it.
- **SECOND**: read in the second repository, described and never quoted.
- **VENDOR**: Claude Code's own documentation (code.claude.com), as a role read it on 7 December 2026.
- **THIRD PARTY**: another project's page or a critic's article, with its date.
- **INFERRED**: reasoned from the above, not run.

Each claim says whether its attack left it **STANDING**, made it **FALL**, or **CORRECTED** it. What fell is refused
in the synthesis.

**Slips, disclosed.**

- The practice investigator's first reads ran outside `sb.sh`. One stray `ls ~/.claude` went to `/dev/null` and printed
  nothing. His history's time was earlier than the work began, so nothing was written to it.
- Two adversaries' and one designer's web fetches of the Claude Code memory page were saved by the harness under the
  session folder in `~/.claude`. No role read those saved files. The one fact taken from that page (path-scoped rules,
  AGENTS.md) rests on its headings only and is marked so.

---

## 1. What he asked

On 7 December 2026: "if there is a way that Tortie could be upgraded / modified based on how we've been running
continuous agentic engineering / software factory approach in both this project as well as [the second repository] and
actually have a mode driven by a harness (like claude code) to take a new or existing repo and basically help setup the
exact process for running phases with a consolidated backlog, release locks, an orchestrator session that can do build
and research shaped workflows, etc. ... if you're a tortie user and want to work like I've worked, how could tortie just
get you all up in running in the easiest way possible to work like this? helping you ensure that claude code was setup in
ultracode mode with dynamic workflows, you had a consistent way to spec -> build -> integrate -> verify -> fix ->
reverify and commit and that you could run an orchestrator from a repo in the easiest way possible without having to
know exactly what to put in your agents.md (claude.md), etc etc."

The second repository's name is left out because it is private.

## 2. The answer in five lines

1. Yes, and most of it is files, not Tortie code: a short contract, a queue with its running log, and four saved Claude
   Code workflows (build, light, research, fix and reverify) that Claude Code runs and Tortie never runs.
2. Tortie's part is small: one menu row that writes those files into the open project as uncommitted changes, a read-only
   check that Claude Code is ready, and an orchestrator session that survives a quit and a crash.
3. Ultracode is per person, never committed. It reaches a launch only as a sealed launch default, and only once the
   installed Claude Code is shown to accept `--effort ultracode`; until then the person turns it on themselves.
4. Tortie never advances the queue, never starts anything because a file changed, and never tags. A release stays the
   person's word.
5. Fix this repository's written method first (section 3.3), or every new repository inherits its contradictions.

## 3. The practice as it runs here

### 3.1 The loop

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| H1 | A sentence of his becomes a full `## Phase N` section above THE RUNNING LOG (his words in the heading, Subject, First body line, Semver, Tier with its reason, Charter, mechanism with real paths, the proof to run, What is NOT in this phase, defaults) plus one log line. | SOURCE (`CLAUDE.md` "The backlog is scanned from the bottom"; `docs/BACKLOG.md` Phases 379.4 to 382) | STANDING for the shape. CORRECTED: the queue section is not always its own `docs(backlog): N queued` commit; 379.4's rode inside its phase commit `5a820760`. |
| H2 | To start, the main session checks no run of that phase is in flight, makes a worktree at origin/main outside `/tmp`, clones `node_modules`, builds the parent, and logs a STARTED line with the workflow's id. | SOURCE (running log, 381 and 382 STARTED; memory notes on running workflows and ops outside `/tmp`) | CORRECTED: the parent is the parent commit, not always the last tag (382's parent is `feec9c0e`), and older parents are kept and renamed across phases. |
| H3 | One Workflow script per phase, copied by hand from the last. It opens with a common brief: "THIS IS A BUILD", the phase entry, trees and parents, standing rulings, machine etiquette, hard rules and what to return. | SOURCE (`/private/var/tmp/tortie-ops/keep/scripts/p381.js:26-101`; 18 kept scripts) | CORRECTED: 379.4 and 379.5 landed with no Workflow, no spec file and no STARTED line, run by subagents spawned directly. There is a light path that nothing writes down. |
| H4 | Research inside a Tier 3 build is investigator then adversary per question with typed findings and attacks; a research lane is Investigate, Attack, Judge or Synthesize, Write one doc. | SOURCE (`p381.js:105-204`; `docs/method/HOW-WE-VERIFY-THIS.md:16-19`) | STANDING |
| H5 | The spec records the parent's answers first, then decisions, disjoint builder file lists, the changelog item, the menus line and questions with defaults. | SOURCE (`p381.js:197-226`; `p378.js:154-236`) | STANDING |
| H6 | Verify lenses return a typed verdict naming the independent step, with a no-regression table against the parent; a null verdict counts as needs_work; a fix runs once, then an independent reverify; a second needs_work goes to him. | SOURCE (`p381.js:285-367`, `:344-353`, `:367`; `HOW-WE-VERIFY-THIS.md:37-43`) | STANDING |
| H7 | On a second needs_work he rules in chat, and the main session writes a fix-only script and logs the ruling. | SOURCE (`keep/scripts/p379-fix2.js`; running log 2026-12-03 and 04) | STANDING |
| H8 | Landing is the main session's: the battery, one conventional commit with `Phase N:` on the first body line and no trailers, push, watch CI. | SOURCE (`tortie-ops/battery.sh:1-46`; commit `510ff021`) | CORRECTED: none of the 18 kept scripts commits, so the committer is the main session, which contradicts the seven-role table (`HOW-WE-VERIFY-THIS.md:25-33`). The battery sets no `TZ` (UTC is a separate habit), calls `npx` though `gate:checks` bans it on spawns, and picks phone tests by tag name. |
| H9 | A docs follow-up adds the changelog link and the log line; the phase's scratch is removed; the next phase starts at once. | SOURCE (commit `feec9c0e`; log 2026-12-07) | STANDING |
| H10 | A release happens only on his word: checks before the tag, a signed draft, publish, site sync. | SOURCE (`.github/workflows/release.yml`; log "0.123.0 PUBLISHED") | CORRECTED: three early releases were tagged by an agent under a written one-release grant in the backlog. The rule is a human word, which may be a recorded single-use delegation. |
| H11 | Every rail traces to an incident (committer-only commits, typed verdicts, reverify after fix, "THIS IS A BUILD", never messaging workflow agents, processes ended in `finally`, the history block, ops outside `/tmp`, unsigned packaging, UTC tests). | SOURCE (`CLAUDE.md` machine discipline; memory notes) | CORRECTED: the args guard written for "Phase undefined" has been dropped (0 of 18 kept scripts throw; `p381.js:20-21` reads `args.parent` unguarded), and some rails are preferences rather than incidents (lock slots, `lock.sh:2`). |

### 3.2 What carries and what does not

| Portable to any repository | Specific to this app | Specific to his machine |
| --- | --- | --- |
| One queue with full sections and a bottom running log; his words in each heading; What is NOT. | `GMUX_SMOKE` modes, `electron-run.mjs`, the `-L gmux` census, scratch sockets. | Paths under `/private/var/tmp`, node 22.23.1 under nvm. |
| Two lanes; typed verdicts with null as needs_work; disjoint builders; fix once, reverify, stop. | Signing, notarizing, stapling, the skills pin, unsigned packaging. | `sb.sh`'s sandbox profile with his history's paths (never around Electron). |
| Tier by risk; one independent method; a no-regression table against the parent. | Simulator, TestFlight, stand-in agents. | Load 150 and 8 GB disk thresholds; the second Mac; Tailscale. |
| Commit and changelog shape with a follow-up link commit; release on a human word. | The contents of the path-triggered gate table (its PATTERN is portable). | Lock slots under `/private/tmp`, which macOS cleans. |
| Worktree per phase and cleanup; incident-to-rule notes; workflow etiquette. | | |

Mark: INFERRED from the sources above. Attack: STANDING.

### 3.3 Why it cannot be copied as it stands

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| H12 | The workflow scripts are not in the repository. They live in the session folder and a hand copy under the ops folder. | RAN (`git ls-files`; `ls keep/scripts`, 18 files); SOURCE (`HOW-WE-VERIFY-THIS.md:164`) | STANDING. `phase-runner.js`, which the method doc cites, is not tracked either. |
| H13 | `CLAUDE.md` is 432,765 bytes (longest line 40,714 characters) and `docs/BACKLOG.md` 6,141,512 bytes with 463 phase sections. | RAN (`wc -c`, awk) | STANDING |
| H14 | About 33 working rules live in a per-machine memory folder and in chat, where a newcomer's tools cannot inherit them. | SOURCE (the memory folder) | STANDING |
| H15 | The written method has drifted from practice: per-phase version bumps (practice bumps at release), one parameterised runner (practice writes one script per phase), the committer as a workflow role (practice: the main session), follow-up commits without a `Phase N:` body line, a "tag never moved" grant against a log line saying a tag moved. | RAN (`git show` of `package.json` at three commits; `git log -1 --format=%b`); SOURCE (`HOW-WE-BUILT-THIS.md:46-50`; `HOW-WE-VERIFY-THIS.md:40`) | STANDING |
| H16 | The queue's authority contradicts itself: `CLAUDE.md` says to launch "in the order recorded at the top", the top table still lists August phases as queued, and the newer rule reads the file from the bottom. | SOURCE (`docs/BACKLOG.md:7-50`; `CLAUDE.md`) | Found by the adversary; STANDING. |
| H17 | Ultracode is written in one sentence ("`/effort ultracode` ... set once at the start and left on") and nothing sets or checks it. | SOURCE (`HOW-WE-BUILT-THIS.md:9`; `CLAUDE.md` names no ultracode) | CORRECTED: `/effort ultracode` lasts one session (VENDOR), and a committed fixture records the harness answering "(this session only)" (`docs/research/assets/63-fixtures/claude-session.jsonl:14-15`). The sentence misdescribes persistence. |
| H18 | `.claude/scheduled_tasks.lock`, a runtime file, has been committed since `b310c86c`; `.gitignore` has no `.claude` entry. | RAN (`git ls-files .claude`, 7 December, the writer's own run) | STANDING |

## 4. What the second repository confirms and where it differs

The second repository copied this one by hand, piece by piece, and then went its own way. Its verification contract
says it keeps this repository's shape and cites this repository's method lines one by one. Its lessons record three
separate adoptions from here between 31 August and 1 September 2026. No shared template produced either. Mark: SECOND.
Attack: STANDING.

**What it confirms.** The two lanes, the roles, a typed verdict with null as needs_work, one fix round, a conventional
subject with the phase label first in the body and no trailers, a running log appended newest last, full phase sections
with what is not in them, parallel phases in their own worktrees on disjoint files, and reports in the operator's terms.

**Where it differs, and what that teaches.**

| # | Difference | Mark | Attack |
| --- | --- | --- | --- |
| S1 | The rulebook is AGENTS.md (88 lines, about 12 KB); CLAUDE.md is one line importing it; the reasons live in a separate lessons file. This came after a Codex session, reading no CLAUDE.md, broke a backlog rule it never saw. | SECOND | STANDING. Its own cap is 80 lines and it is at 88: a budget drifts unless a check holds it. |
| S2 | Each phase's section moved into a file of its own when the backlog reached 8,135,341 bytes and five restacks had conflicted in it. It now holds 520 phase files and a 2.7 MB backlog. | SECOND; RAN (sizes) | STANDING. This repository (6.1 MB, one file) is on the same road. |
| S3 | Coordination became small commands: a preflight that prints the state in about ten lines, an exclusive claim per phase with no default owner, a release run of 20 resumable checkpoints under a release lock file, CI on the exact candidate tree, scratch pruning and a backlog drift check. | SECOND | STANDING |
| S4 | Its locks are three kinds: a release lock (one holder moves main or production), a development lock, and per-phase claims. Here there is one machine test lock of three slots and a memory rule instead of claims. | SECOND; SOURCE (`tortie-ops/lock.sh`) | STANDING. "Release locks" means different things in the two repositories. |
| S5 | A formal background coordinator (one tick, a status file, a heartbeat, a stop file). | SECOND | FELL as its current practice: that guide covers six early phases, the coordinator's last heartbeat was 5 October 2026, and both repositories are now driven by one interactive main session. |
| S6 | After the one fix round, a medium or low problem may land as a known limit. Here any second needs_work stops. | SECOND | STANDING. The adversary added that its always-read rulebook leaves the reverify out of the build shape: the reverify is the step both repositories let drift when it lived in prose. |
| S7 | A light phase's builder commits. | SECOND | Found by the adversary: "only the committer commits" is not shared. |
| S8 | A committed Claude Code settings file holds 48 Bash deny rules, added after written rules failed four times. This repository commits none. | SECOND; RAN (count) | STANDING |
| S9 | Its standing authority (spending limits, decision ids, defaults) is a machine-readable ledger the release command reads. | SECOND | STANDING; the ledger's contents were not read. |
| S10 | Its own guides say to call Workflow explicitly and not rely on the word "ultracode" in a scheduled prompt. | SECOND; VENDOR (the keyword counts only in a prompt you type yourself) | STANDING |
| S11 | Its scratch sits in an ignored folder inside the repository; here it sits outside under `/private/var/tmp`. | SECOND; RAN | STANDING |

**Common gaps.** Neither repository tracks its phase scripts in git, and the untracked copies already drift (the second
repository's guide names a light script by a name that no longer exists). Each invented its own claims, locks, deny rules
and cleanup. That is the case for a kit: both arrived at the same core twice, by hand.

## 5. What Tortie already has, and what its refusals allow

### 5.1 What exists

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| T1 | Phase 379's Orchestrator already models phases and a release lock: claims of `<key> <stage>`, a claim named `release`, notes, one hub queue with compare-and-swap, and a POSIX `bin/shared` command agents run while Tortie runs nothing. The dock draws Phases and the train. | SOURCE (`build/p379/SPEC.md` D4, D5, D8; `src/main/sharing/state-files.ts:611-635`; `command.ts:1-60`; `src/renderer/app/TeamSection.tsx:12-22`) | STANDING |
| T2 | The hub is made only by Make link on an invite, needs the door's signing key and an https remote; there is no single-Mac hub. | SOURCE (`src/main/pocket/ipc.ts:3271`; `src/main/sharing/orchestrator.ts:899-903`) | STANDING |
| T3 | A claim's holder is a Mac, never a session, so on one Mac every session is the same member and may stage or free another's claim. | SOURCE (`state-files.ts:620-635`; `orchestrator.ts:642-645`) | Found by the adversary. FELL as a phase lock for one person. |
| T4 | Start makes one Claude Code session named `orchestrator` with sealed launch defaults and no first prompt. It belongs to the joining Mac, behind that Mac's six-row setup. | SOURCE (`src/main/sharing/setup.ts:1758-1790`) | CORRECTED: it cannot be reused as the owner's orchestrator; a solo start is a new path. |
| T5 | Phase 158's writer puts `docs/arch/` files into a person's repository at compiled paths only, as uncommitted changes, and never stages or commits. | SOURCE (`src/main/arch/enrich/write.ts:1-36`) | STANDING. This is the pattern for writing a kit. |
| T6 | Claude Code's per-session `--settings` file is written under Tortie's own data; "NOTHING outside gmux's own userData is ever written — not `~/.claude`". | SOURCE (`src/main/activity/hooks.ts:36-37`) | CORRECTED as a carrier for ultracode: the file may silently fail to be written (`hooks.ts:7-9, 38-49`), and `--settings` outranks the repository's own settings per key, so a method setting there would vanish without a word or override the repository unseen. |
| T7 | A danger launch default reaches an argv only when sealed through the Settings window's confirm-once. Any other cataloged launch default is admitted unsealed. | SOURCE (`src/main/settings/store.ts:15-41`, `:890-902`, read again by the writer) | STANDING. An unsealed ultracode preset could be switched on by any agent writing `settings.json`. |
| T8 | Claude Code's flag catalog was help-verified at 2.1.226 and lists `--effort <low|medium|high|xhigh|max>` with no `ultracode`; the catalog has no per-preset version gate. | SOURCE (`src/main/agents/flags.ts:125-126, 167`, read again by the writer) | STANDING. VENDOR says `claude --effort ultracode` exists from v2.1.203. Which is true of the installed version is not known until `claude --help` is read again. |
| T9 | Tortie's skills install through a bundled CLI that fetches from the network, as a plan then a confirmed execute. | SOURCE (`src/main/skills/index.ts:1-7`; `sources.ts:62-65`) | STANDING. It cannot install a first-party kit from the signed bundle. |
| T10 | The Context panel reads, per agent, where instructions, skills, hooks and settings live and which wins. | SOURCE (`src/main/context/agent-context.ts:1-60`) | STANDING. It is the read surface for "is this repository set up". |
| T11 | The phone can list, read, press, say, start, rename, end and remove, and gets a push when a session blocks. It cannot hold claims or accept rules. | SOURCE (`src/shared/ipc/pocket.ts:124-163`) | STANDING |

### 5.2 What the refusals allow and forbid

| Allowed | Forbidden | Binding source |
| --- | --- | --- |
| A press that writes Tortie's own compiled bytes into the open project as uncommitted changes. | Running, sourcing or loading any file Tortie wrote, in any Tortie process. | Refusal 1; Phase 379 D22; `gate:sharedfolder` |
| One first-party kit shipped in the signed bundle. | A kit interface, a template gallery, browse-and-install, an update badge. | Refusals 2 and 3 |
| An orchestrator started by a person's press, with sealed launch defaults. | A session started because a backlog line, phase file or claim appeared or changed. | Refusal 8; Research 66 (`docs/BACKLOG.md:17343-17354`): a repository file may never name what Tortie runs |
| Ultracode on a launch, behind the Settings confirm with its seal. | Ultracode or any execution field reaching an argv from an agent-writable file. | Refusal 8; `conformance:agents` |
| Reading kit files to draw state. | Any kit file setting a session's status or changing Explorer, SCM, the terminal or the tab spine. | Refusals 4 and 5 |
| An agent session Tortie launched running its own saved workflows. | Agent teams' split panes inside a Tortie session, which would open panes in `-L gmux`. | tmux safety; VENDOR (agent teams) |
| | Writing `~/.claude`. | `hooks.ts:36-37` |

Mark: INFERRED from the refusals and the sources named. Attack: STANDING. One ruling is open: Phase 23 says "Do not
build a configuration editor, a template gallery or an onboarding flow" (`docs/BACKLOG.md:2041-2046`, read again by the
writer). It is worded for Tortie Config, but its reasoning may cover a set-up sheet. He must rule before one is built.

## 6. What the harness can carry in a repository, and what must be per person

All rows are VENDOR (code.claude.com/docs/en/workflows, model-config, settings, memory, agent-teams and agent-view, as
the roles read them on 7 December 2026) unless marked. The documentation's own words are kept where they decide.

### 6.1 Ultracode, as the documentation says it

| # | Fact | Attack |
| --- | --- | --- |
| C1 | Three ways on: `/effort ultracode` (it "lasts for the current session"), `claude --effort ultracode` (starts with ultracode on and xhigh, v2.1.203 or later), and the setting `"ultracode": true` (scope "Any file"; Claude Code reads it and never writes it), which makes every session start with it. | STANDING. The investigators had called this "not known"; it FELL to the adversaries. |
| C2 | The persisted `effortLevel` setting and `CLAUDE_CODE_EFFORT_LEVEL` do not accept `ultracode`. | STANDING |
| C3 | Ultracode is unavailable when workflows are off or the model does not support xhigh. | STANDING |
| C4 | The keyword `ultracode` is an opt-in "only in a prompt you type yourself": not in `-p`, an SDK prompt not marked as human, a scheduled task's prompt, or a relayed webhook or comment. | STANDING. Whether a prompt Tortie types into a pane through tmux counts is not known; whether a `/loop` wake counts is not known. |
| C5 | Ultracode spawns workflows for substantive tasks, lifts the size warning, and draws subscription limits faster. | STANDING |

### 6.2 Dynamic workflows, as the documentation says them

| # | Fact | Attack |
| --- | --- | --- |
| C6 | Paid plans; also the API and the cloud providers. On Pro they are off until turned on "from the Dynamic workflows row in /config". | STANDING |
| C7 | The size guideline defaults to medium (under 10 agents), "or small when you're signed in on a Pro plan" (under 5). This practice fans out 4 to 15 agents a phase. | STANDING |
| C8 | A run can be saved to the project's `.claude/workflows/`, "shared with everyone who clones the repo", or to `~/.claude/workflows/`, or shipped in a plugin's `workflows/` folder as `/<plugin>:<name>`. It runs as `/<name>` with an `args` global. | STANDING |
| C9 | "No mid-run user input ... For sign-off between stages, run each stage as its own workflow." | STANDING. That is why `p379-fix2.js` exists. |
| C10 | Inside a script, `Date.now()`, `Math.random()` and `new Date()` with no argument throw; `import()` fails; the script has no file or shell access; 16 agents run at once by default; 1,000 `agent()` calls a run; `agent()` returns null when stopped or on an API error. | STANDING |
| C11 | A run "doesn't continue on its own" when its session is backgrounded or Claude Code exits; it resumes when Claude relaunches it in the same session from saved results. | STANDING |
| C12 | The pause at a usage limit applies only in an interactive session with `autoContinueAtUsageLimit` (scope user or managed); elsewhere the agents fail. The running log records a weekly limit refusing a verify round on 7 December 2026. | STANDING |
| C13 | In manual or acceptEdits mode a written script asks on every run; "don't ask again" is offered only for saved workflows. Project settings cannot set `auto` or `bypassPermissions` (no effect since v2.1.257). | STANDING |
| C14 | Settings precedence: managed, then command line (`--settings`), then local, then project, then user; lists such as `permissions.allow` merge. | STANDING |

### 6.3 Instructions

| # | Fact | Attack |
| --- | --- | --- |
| C15 | `/init` drafts a CLAUDE.md. With `CLAUDE_CODE_NEW_INIT=1` it asks which artifacts to set up, explores with a subagent, asks follow-up questions and "presents a reviewable proposal before writing any files". `/import` copies another tool's AGENTS.md and more. | STANDING. The prior-art investigator had called this unconfirmed; it FELL. |
| C16 | Keep each CLAUDE.md under 200 lines: "Longer files consume more context and reduce adherence". Auto memory loads the first 200 lines or 25 KB of its index. | STANDING |
| C17 | Path-scoped rules live in `.claude/rules/` with path frontmatter; Claude Code reads AGENTS.md. | VENDOR, headings only (section 0's disclosure). Whether a rule with no paths loads every session: not known. |

### 6.4 So, repository or person

| In the repository (committed, reviewed) | Per person (never committed) |
| --- | --- |
| The contract (AGENTS.md, CLAUDE.md as `@AGENTS.md`), the queue, phase files, the method, the lessons. | Ultracode on (C1: committing it spends every cloner's plan). |
| Saved lane workflows in `.claude/workflows/` (C8). | Workflows turned on (C6), the size guideline (C7). |
| A deny-only `.claude/settings.json`. | The permission mode (C13), `autoContinueAtUsageLimit` (C12). |
| A nested `.claude/.gitignore` for Claude Code's runtime files (H18). | Machine facts: scratch root, test slots, load and disk limits, history guard. |
| The repository's own facts: test, build, package, how to build the parent, what one app run means. | Standing authority beyond the repository's defaults (spend, delegations), in his own words. |

Mark: INFERRED from C1 to C17. Attack: STANDING.

## 7. Prior art, and what none of it does

| # | Family | What it gives | What it lacks against this practice | Mark |
| --- | --- | --- | --- | --- |
| A1 | Spec-first kits: Spec Kit, Kiro, BMAD, Agent OS, Task Master | Templates and commands per feature; Kiro's optional property tests; Spec Kit's converge pass "repeat until it reports converged". | No round cap, no hand-back as a wrong spec, no cross-feature log, no release word. | VENDOR (pages of November 2026) |
| A2 | GSD Core 1.24.0 | A separate verifier ("Do NOT trust SUMMARY.md claims"), a check-revise-escalate loop capped at 3 with a fresh agent each time, a backlog in its roadmap, milestones that tag. | The cap is 3 and the person may "proceed anyway"; the verifier is told "Use grep/file checks, not running the app"; executors commit per task. | VENDOR (package source, read 7 December). The investigator's "the human does the UAT" FELL. |
| A3 | superpowers | Fresh implementer and reviewer subagents, two-stage review, a fix loop of "Five rounds maximum per task", then a ruling ledger. | Five rounds, findings parked rather than stopped, the implementer commits, no backlog or release. | VENDOR. The investigator's "no cap stated" FELL. |
| A4 | Factory Missions | An orchestrator, workers and fresh validators that never fix; black-box user testing with screenshots. | "This loop repeats until milestone validation passes", no cap; no backlog across missions; no release gate. | VENDOR (2026-04-10) |
| A5 | Desktops: Conductor, Vibe Kanban (shutdown post 10 April 2026), Crystal (now Nimbalyst), Sculptor | A worktree or container per task, diff review, a PR. | No process, no queue, no verification. | VENDOR |
| A6 | Claude Code's own: plugins, ralph-loop, agent teams, agent view, Background tasks, `/loop` | Saved workflows, loops until a completion promise, file-locked task claims (advisory file ownership), a supervisor that keeps background sessions alive across sleep. | ralph-loop is the opposite of fix-once; teams have no project config; a background session's workflow does not continue by itself and nothing survives a reboot. | VENDOR |
| A7 | Anthropic's workflow patterns (2026-06-02) | Adversarial verification, fan-out, tournament, loop until done; "most traditional coding tasks do not need a panel of 5 reviewers". | No spec, build, fix-once, reverify sequence. | VENDOR |
| A8 | Critics | Markdown volume (2,577 lines of spec for 689 of code; 3.5 hours of review against 24 minutes), "a sledgehammer to crack a nut", agents ignoring the spec, "19 agents are an org chart", a CLAUDE.md under about 300 lines. | | THIRD PARTY (Scott Logic 2025-11-26; Böckeler 2025-10-15; paddo 2026-01-28; marmelab 2025-11-12) |

**What none of it does.** The investigator claimed no tool combines a capped fix, an independent reverify and a backlog
across phases. That FELL by its own test: GSD Core and superpowers both cap a loop with a fresh checker. What stands is
narrower: a cap of ONE; a second needs_work read as a wrong spec and stopped, never "proceed anyway" or parked; commits by
the main session alone; a verifier that must use a method the builder did not, and usually runs the real app (GSD tells
its verifier not to); tiers set by risk; a refusal list per phase; and machine hygiene. Durability across a quit is the
one thing Tortie adds that Claude Code's own supervisor does not, because Tortie keeps the foreground process alive in
tmux and the run in it keeps going. Neither survives a reboot without a relaunch.

## 8. The three designs, the judges, and the synthesis

### 8.1 The designs

1. **The Phase Kit.** Project → Set Up Phases… writes about 18 first-party files into the open repository, create-only,
   as uncommitted changes. One sealed launch default turns ultracode on. The person makes the orchestrator with the
   existing New Session sheet. Claude Code runs everything; Tortie runs none of it.
2. **Phases, a Tortie-native mode.** A five-row readiness sheet, a writer, a new solo orchestrator start, a Phases pane
   that draws the queue, claims and locks, a release press that writes a word record and types the sentence into the
   orchestrator, and later phone routes.
3. **The portable kit.** A Claude Code plugin with three lanes and seven skills that works in any terminal; Tortie pins
   it from the signed bundle with `--plugin-dir`, rewrites it before every launch, and adds a solo orchestrator start.

### 8.2 The judges' scores

Judge 1 (a newcomer) scored out of 5; judges 2 (the refusals) and 3 (a builder) out of 10.

| Design | Judge | Easiest | Faithful | Safe | Buildable | Portable |
| --- | --- | --- | --- | --- | --- | --- |
| Phase Kit | 1 | 4 | 5 | 4 | 4 | 5 |
| Phase Kit | 2 | 7 | 8 | 8 | 8 | 9 |
| Phase Kit | 3 | 7 | 7 | 8 | 9 | 8 |
| Tortie-native | 1 | 3 | 5 | 3 | 3 | 4 |
| Tortie-native | 2 | 8 | 9 | 5 | 5 | 6 |
| Tortie-native | 3 | 8 | 9 | 6 | 4 | 7 |
| Portable kit | 1 | 4 | 5 | 4 | 3 | 5 |
| Portable kit | 2 | 6 | 8 | 7 | 5 | 9 |
| Portable kit | 3 | 6 | 7 | 8 | 5 | 9 |

All three judges chose the Phase Kit, each with grafts.

### 8.3 What the judges found fatal or blocking

| # | Finding | Applies to | Outcome |
| --- | --- | --- | --- |
| J1 | The release guard "deny `git tag` unless `bin/phase word-ok` passes" cannot be a permission rule (rules are patterns) without a hook, and the design writes none; its word record sits in an agent-writable folder. | Tortie-native | FELL. The release stays the person's word plus the contract; no file is presented as a guard. |
| J2 | The kit's hash record `.claude/tortie-kit.json` sits in the repository, so an agent can delete a lane's reverify and update its hash in the same edit. | Phase Kit | FELL. Accepted hashes live in Tortie's own data. |
| J3 | An unsealed cataloged `--effort ultracode` preset can be written into `settings.json` by any agent and reach the next launch (T7). | All | Bound: the preset is sealed as danger presets are. |
| J4 | `--effort ultracode` is not in the help verified at 2.1.226 (T8). | All | Bound: the preset's phase reads `claude --help` on the installed version first and stops if the value is refused. |
| J5 | `--plugin-dir` is unverified, and a versioned path in a manifest's resume argv breaks restore once an update removes the folder (as `--settings` does when its file is missing). | Portable kit | Deferred to a later phase, unversioned path only, if the flag exists. |
| J6 | The Phase 23 ruling may cover any set-up sheet. | All; the five-row sheet most | Put to him first (section 10, Q1). |
| J7 | A five-row sheet, a pane and phone routes put many surfaces before any value. | Tortie-native | Its pane, word press and phone routes wait for his ask. |

### 8.4 The synthesis: the recommended design

**The Phase Kit, with the judges' grafts.** One menu row writes the method into the repository. Claude Code runs it.
Tortie keeps the orchestrator alive and shows whether Claude Code is ready. Nothing more until he asks.

**The first ten minutes, a new repository.**

1. Minute 0. Home → New…, name it, keep "Initialize git". The project tab opens (today's path).
2. Minute 1. Project → Set Up Phases… (one new row beside Close Project…, `src/main/menu.ts:1072`; also on the project
   tab's menu). A sheet titled "Work in phases" shows five read-only lines and one button:
   - Claude Code version (read from detection), with a floor;
   - Workflows: "Not known, check /config in Claude Code" unless Context reads `disableWorkflows`;
   - Ultracode: on or off for Tortie's launches;
   - Method: not written, written, or N files changed since you accepted them;
   - Orchestrator: none, or live.
   Its button reads "Write 19 files". A shut Details lists each path; a click shows its text. One line: "Nothing is
   committed. Nothing runs."
3. Minute 2. Press it. The files appear in Source Control as new, uncommitted. Tortie stores their hashes in its own
   data, keyed by project.
4. Minute 3. If ultracode is off, the line links to Settings → Launch Defaults → Claude Code, where "Ultracode (uses your
   plan faster)" is ticked through the confirm-once and its sentence. Until Phase 151.3 lands, the line says to type
   `/effort ultracode` or set `"ultracode": true` in your own Claude Code settings; Tortie writes neither.
5. Minute 4. Review the diff and commit it yourself.
6. Minute 5. The sheet's button is now "New Orchestrator Session…". It opens the existing New Session sheet with name
   `orchestrator` and Claude Code filled in, and no prompt. If a live orchestrator is listed for this project, the
   button reads "Show Orchestrator" and focuses that session by its id.
7. Minute 6. In the session, the person types `/phases-setup`. Claude Code asks at most five questions: what this is,
   the test, build and package commands (proposed from `package.json` or a Makefile), how to build the parent and what
   one app run means, the scratch folder (outside `/tmp`), and how many heavy runs at once. It checks the harness (C3,
   C6, C7, the version floor) and prints one line each, "not known" where it cannot tell. It writes the repository's
   facts into `docs/method/REPO.md` and the machine facts into Claude Code's own memory, never the repository. If no
   battery runs, it proposes Phase 1 as "make the battery real", Tier 1.
8. Minute 8. The person types `/queue <a sentence>`. Claude Code writes `docs/phases/1.md` in the house shape and one
   log line, and commits `docs(backlog): 1 queued` once the person says yes.
9. Minute 9. `/start 1` takes the claim, makes the worktree, builds the parent, logs STARTED and calls the light or
   build workflow by the phase's tier. A Tier 1 phase may land inside the hour; that is not measured.

**An existing repository.** The sheet marks every path that exists as "yours, left alone" (CLAUDE.md, AGENTS.md,
`.claude/settings.json`, CHANGELOG.md) and writes only the rest. `/phases-setup` reads the existing rules and CI, lists
rules that contradict the contract and asks which wins, and offers one line, `@docs/method/CONTRACT.md`, at the top of
the existing CLAUDE.md or AGENTS.md, as an edit the person approves in Claude Code's own prompt. It flags a rules file
over 200 lines (C16) in one line. An existing TODO or roadmap is left alone; it offers to turn items into phase files.

**Every file written, and who confirms it.**

| Path | Written by | Confirmed by |
| --- | --- | --- |
| `AGENTS.md`, the contract, at most 120 lines (only if absent) | Tortie, on the press | His review and commit |
| `CLAUDE.md`, one line `@AGENTS.md` (only if absent) | Tortie | Same |
| `docs/method/CONTRACT.md`, the contract for a repository that already has rules | Tortie | Same, plus the one `@` line he approves |
| `docs/method/LANES.md`: roles, the typed verdict, the five independent methods, the light path | Tortie | Same |
| `docs/method/REPO.md`: headings only | Tortie; filled by the agent in `/phases-setup` | His commit |
| `docs/method/LESSONS.md`: about twelve incident-to-rule notes, no names | Tortie | Same |
| `docs/BACKLOG.md`: the rule paragraph and an empty THE RUNNING LOG, no run-order table | Tortie | Same |
| `docs/phases/README.md`: the house shape | Tortie | Same |
| `.claude/workflows/phase-build.js`, `phase-light.js`, `phase-research.js`, `phase-fix.js` | Tortie | Same; Claude Code asks again before running a written script unless he chose otherwise |
| `.claude/commands/phases-setup.md`, `queue.md`, `start.md`, `land.md`, `rule.md`, `release.md` | Tortie | Same |
| `.claude/.gitignore`: `scheduled_tasks.lock`, `settings.local.json`, `worktrees/` (a new nested file; the repository's own `.gitignore` is never edited) | Tortie | Same |
| `.claude/settings.json`, `permissions.deny` only (force push, `git reset --hard`, recursive deletes of a home, `git tag -d`); no hooks, no ultracode, no mode, no env (only if absent) | Tortie | Same |
| `docs/phases/<n>.md`, specs, research docs, log lines, CHANGELOG.md | The agent, later | The main session commits; he reads the commits |
| `<git common dir>/phases/claims/<n>`, `slots/<k>`: `mkdir` claims holding the session id (`GMUX_SESSION_ID`) or a named owner, never a default | The agent, through the commands | Nobody; runtime, never committed, shared by worktrees, never under `/tmp` |
| The accepted hash of each file, per project | Tortie, in its own data | His Accept on the sheet |
| The sealed ultracode preset | Tortie's Settings | His confirm-once |

In a new repository the kit is nineteen files (`docs/method/CONTRACT.md` is written only where the repository already has its own rules, in place of AGENTS.md and CLAUDE.md). The judges dropped the Phase Kit's extra `.claude/rules/phases.md` copy (C17 is unconfirmed)
and its in-repository hash record (J2).

**The lanes.** Each workflow throws at its first statement when `args.phase`, `args.worktree`, `args.parent` or
`args.now` is missing; takes the time through args (C10); uses no `import()`; reads a null `agent()` result as
needs_work; opens every build brief with "THIS IS A BUILD" and every verifier with `git status`; returns a verdict naming
its independent step and a no-regression table; runs the fix once, then an independent reverify, in code; and has no
commit step. The light lane is the default for Tier 1 and 2. `phase-fix.js` runs after his ruling, because a run takes no
mid-run input (C9).

**The orchestrator.**

- **Started** only by his Create in the New Session sheet. No first prompt rides on the argv: a positional prompt would
  be sent again at every restore, and launch defaults admit only cataloged flags (`store.ts:890-902`). He types
  `/phases-setup` or `/start` himself, which also keeps the keyword "a prompt you type yourself" (C4).
- **Kept** in the private tmux server, so it and a workflow it runs outlive a Tortie quit or crash (C11 does not bite,
  because the session never leaves the foreground).
- **Restored** after a reboot by its resume argv, with the sealed ultracode preset passed again, because `--resume` does
  not restore launch flags (`flags.ts:129-130`). A run interrupted by the reboot is not trusted: the contract says reset
  the worktree to its recorded base and restart the stage fresh.
- **May without asking**, by the contract's defaults: queue from his sentence (and ask before starting), run the lanes,
  take and free claims and slots, clean up its own worktrees. Landing asks for the first three phases, then follows his
  written standing ruling.
- **Never without his word**: tag, publish or move a tag; rule on a second needs_work; reset over unpushed commits;
  message a workflow agent; start a phase someone else holds; edit `.claude/workflows/` outside a phase that names it;
  turn on agent teams' split panes; read conversation stores.
- **Queue never idle** is his own `/loop` inside Claude Code, which `/phases-setup` tells him how to type. Tortie never
  advances it.

**The three locks, kept apart.** A phase claim (`mkdir`, one owner, the session's id). A machine test slot (N `mkdir`
slots, a stale holder freed only when its recorded pid and start time no longer match). A release, which is his word in
the conversation, or a written single-use delegation with its checklist (H10). None is a Tortie object.

**How each refusal is kept.**

| Refusal | How |
| --- | --- |
| 1, no third-party code | The writer only copies bytes from the signed bundle; it never requires, spawns or reads back to run anything it wrote. A gate in the `gate:sharedfolder` pattern holds that no file under `src/main/phase-kit/` imports `node:child_process` or node-pty or hands a kit path to a spawn, require, Worker or `openPath`. |
| 2, no SDK | One fixed file set in the bundle; no kit type, provider or registry. |
| 3, no marketplace | One kit, no picker, count or badge. A newer bundled kit only changes the row to "Update Phase Kit…". |
| 4, no interception | The files land as ordinary changes the existing Source Control shows. |
| 5, no status from configuration | No kit file touches a status. Amber comes only from Claude Code waiting. |
| 6, no native code | Markdown, JavaScript Claude Code runs, nothing in the bundle as a binary. |
| 7, CSP | The sheet draws file text as plain text. |
| 8, nothing starts on a change | Writing starts nothing; reading the accepted hashes starts nothing; the orchestrator starts on his Create; ultracode reaches an argv only through the seal, and `conformance:agents` moves to pin it. The queue is never read to start anything. |
| Research 66 | No repository file names anything Tortie runs; the stored hashes are in Tortie's data, not the repository. |
| tmux safety | The contract forbids teams' split panes in a Tortie session; Tortie adopts no pane it did not make. |
| `hooks.ts` | Nothing written to `~/.claude`. |

**What it cannot hold, stated.** A saved workflow is a file an agent can edit, and Claude Code may run an edited one under
"don't ask again" or under ultracode in auto mode. Tortie cannot stop that without running code. The sheet draws "N
files changed since you accepted them · Review" against the hashes in its own data, and the contract forbids "don't ask
again" for lane workflows. That is a drawn check, not a gate.

## 9. The phases, smallest first

| Phase | Name | Tier and why | What it proves |
| --- | --- | --- | --- |
| 151.0 | Say the method as we run it | Tier 1: documents only. | `CLAUDE.md`'s queue sentence, `HOW-WE-VERIFY` §1's committer row, version at release, one script per phase, the light path written down, the follow-up body line, the tag rule, lock slots out of `/private/tmp`, `.claude/` runtime files ignored and the committed lock file removed. |
| 151.1 | The kit as plain files | Tier 2: no Tortie code, but it runs real Claude Code, which needs his word (section 10, Q4). | `resources/phase-kit/v1/` written, attacked before it is committed, and driven by hand in three scratch repositories (empty, an existing app with a long CLAUDE.md, a library with nothing to drive): minutes and agents to a landed Tier 1 phase, the runtime limits hit, a planted edit that deletes a reverify, shown on the drawn check. |
| 151.2 | Set Up Phases… | Tier 2 plus an attack: it writes into a person's repository. Needs his Phase 23 ruling. | `src/main/phase-kit/write.ts` (compiled paths, create-only `wx`, the containment gate), two channels, the sheet and its five read-only lines, the menu rows in the same commit, accepted hashes in Tortie's data, `conformance:phasekit` with ablations, the contract baseline moved on purpose. Driven over a repository holding every "yours" file, a symlinked `.claude` and a read-only folder; every existing file byte-identical after. |
| 151.3 | Ultracode at launch | Tier 3: an execution field that spends his plan, and restore. | First reads `claude --help` on the installed version and stops if `ultracode` is refused. Then one sealed preset with a version floor, passed again on resume; `conformance:agents` moved on purpose; create, quit, restore and resume argv byte-equal to the registry, matrixed against a Claude Code without it. |
| 151.4 | Update Phase Kit… | Tier 2. | A newer kit rewrites only files whose hash still equals what Tortie last wrote, and lists the rest as "yours now, left alone". |

Only on his ask, later: lanes pinned from the bundle through `--plugin-dir` at an unversioned path, if the flag exists
(Tier 3); the dock reading claims and slots, holders resolved to live sessions (Tier 2); the queue and the release word on
the phone behind their own Allows (Tier 3); a single-Mac hub with a local identity and session-scoped holders (Tier 3).

## 10. Questions for him, with defaults

1. Does Phase 23's "no onboarding flow" cover a Set Up Phases… sheet? Default: no, if it stays one sheet of read-only
   lines and one button; if yes, the menu row alone writes the files and the lines go into Context.
2. By "release locks", did you mean the machine test slots, a release train with checkpoints, cross-Mac claims, or the
   word? Default: three things kept apart, the release being your word; a checkpointed train is a later phase on ask.
3. Should landing ask for a stranger? Default: asks for the first three phases, then follows their written ruling;
   release always asks.
4. May 151.1 run a real Claude Code with ultracode in scratch repositories, spending tokens? Default: no run until you say
   so; the kit is then attacked by reading alone and the hour stays not measured.
5. Should the kit's bytes ever be published as a plain repository or plugin for people without Tortie? Default: not now;
   that is your word, and Tortie never links to it as a store.
6. Do the docs fixes of 151.0 match how you want to work (the committer is the main session, the version moves at
   release, the light path)? Default: yes, as practice already does.

## 11. What is not known

- Whether the installed Claude Code accepts `--effort ultracode` (T8 against C1).
- Whether `--plugin-dir` exists, and how it behaves when its folder is missing.
- Whether a rule in `.claude/rules/` with no paths loads every session (C17).
- Whether a prompt typed into a pane through tmux, or a `/loop` wake, counts as typed by the person for the keyword (C4).
- Whether a run interrupted by a reboot re-spends its running agents' tokens on relaunch.
- Time and tokens to a first landed phase for a newcomer: not measured by any role.
- How often his rulings were needed per phase: not counted.

## 12. Evidence

- The practice investigator: reads of this tree, the ops folder and the kept scripts; `wc -c`; `git show` of
  `package.json` at three commits; `git log -1 --format=%b`. Its adversary: `grep -c throw` over the 18 kept scripts
  (0 each); `git show --stat 5a820760`; the official workflows and model-config pages.
- The second-repository investigator and its adversary: reads and byte counts there, a node count of its settings files,
  `git ls-files` in both repositories; nothing written.
- The Tortie investigator and its adversary: reads of `src/` and `build/p379/SPEC.md`; `git ls-files`; greps of
  `src/main` for `makeHub(` and `plugin-dir`.
- The prior-art investigator and its adversary: vendor and third-party pages, each with the date above; the GSD Core
  1.24.0 and superpowers sources read through public package mirrors on 7 December 2026.
- The writer: one read-only command under `sb.sh` at `089ba72a` (load 71.5), reading `flags.ts:120-170`, the Close
  Project… row of `menu.ts`, `docs/BACKLOG.md:2040-2047`, `store.ts:890-902`, `hooks.ts:36-40` and `git ls-files .claude`;
  and his history's size and time, `743164 1796668116`, before and after.
