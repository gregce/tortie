# 147. Several orchestrators on one codebase, on different machines

Research 147, for a phase that is not queued. Written 30 November 2026 against Tortie at `c97649d9` (origin/main, 0.118.0),
and against runstory at `5f51f403` (the local checkout) and `860998ef` (origin/main, 0.71.36). This is a design proposal
only. No product file changed in either repository. It decides nothing and queues nothing. The build waits for his answers
(section 13).

**Who worked on it.** The main session of 30 November 2026 wrote this document. Five research agents read for it, and
none of them wrote a file in either repository.

| Agent | What it read |
| --- | --- |
| 1 | Tortie's source under `src/` and `ios/` |
| 2 | Tortie's documents and its backlog |
| 3 | runstory's scripts and its `scratch/` folder |
| 4 | The live orchestrator transcript he named, by a script that streamed it |
| 5 | Claude Code's public documentation, read on 30 November 2026 |

**The evidence boundary.**

- The transcript was read on his word, because he named the file. The script printed counts and cut excerpts. Nothing was
  written under `~/.claude`.
- Nothing was pushed to any remote. The race test in section 7.2 ran against a bare repository in a scratch folder.
- GitHub was only read, with `git ls-remote` and `gh`. It was never written.
- Line numbers for runstory come from the local checkout, which is 4 trains behind origin.

**One correction to the request.** The request and `docs/method/HOW-WE-BUILT-THIS.md:19` both describe the orchestrator as
a `/loop`. The transcript shows 0 calls of the wake timer in 56 days. Section 4.3 says what wakes the session instead, and
the design for messages depends on it.

**One caution.** Tortie's repository is public, and runstory's is not. This document describes runstory's method. It
leaves out runstory's private details, e.g. its account names. It names no person but the operator.

---

## 1. What he asked

On 30 November 2026, in the runstory session, he wrote:

> one of the capabilities we'd like to add is the ability for two users of tortie to run the orchestrator I am currently
> running across disparate machines to build runstory.

He listed 4 needs:

1. Two or more orchestrators run at the same time.
2. They understand shared state across machines, e.g. the release lock.
3. They communicate with one another.
4. The backlog is shared.

He added 3 wishes:

- He keeps the orchestrator session he has, and another person connects a session to it, or the other way round.
- He can see what is going on in each session.
- "We should keep it as simple as possible and no simpler."

The goal in his words is "the benefits of machine and usage parallelization".

---

## 2. The answer first

It can be built, and it needs no server.

Today every fact that two orchestrators would have to agree on is a file under `scratch/` on one Mac's disk. Git ignores
that folder, so a second machine sees none of it. The design moves those facts, and only those, to a place that both
machines already reach. That place is the repository's own git remote. The facts live on one ref there, named
`refs/tortie/shared`. A ref is git's name for a pointer to a commit, and a branch is one kind of ref. This ref is not a
branch, so it shows in no branch list.

A git remote refuses a push when the ref moved after the pusher last read it. That refusal is the whole locking mechanism.
When two machines try to take the same phase at the same moment, both push and the remote accepts exactly 1. In a local
test of 200 such races, 1 side won every time and both sides never won.

The store is a choice. Section 9.1 counts the traffic that the git remote would carry, and it weighs a small database in
its place. The other 2 parts of the design are the same with either store.

The design has 3 parts.

| Part | What it is | Where the work is |
| --- | --- | --- |
| 1. The shared record | A small tree of files on `refs/tortie/shared`. It says who holds what and what the members wrote to each other. Section 7.1 lists every file. | A file layout, and an estimated 200 lines of script that read and write it |
| 2. The same commands | runstory's `make` commands read and write the shared record where they read and write `scratch/` today, e.g. `make claim`. | runstory |
| 3. Tortie shows it | Tortie fetches the ref and shows one row for each other member of the project. It marks what needs the person. A person can write a note or free a stuck hold from Tortie. | Tortie |

A **member** is one person's orchestrator on one machine.

Each of his 4 needs gets one answer.

| His need | The answer |
| --- | --- |
| 1. Several orchestrators at once | Each member runs its own orchestrator and its own Workflows, in its own worktrees, on its own Claude login. A running session does not change. |
| 2. Shared state | The locks and the claims live in the shared record, and so do the next free numbers. A push decides who wins. |
| 3. Communication | A note is a file in the shared record. A background command on each machine ends when a note arrives. That wakes the orchestrator, as a finished Workflow wakes it today. |
| 4. A shared backlog | The backlog is already shared, because it is `docs/BACKLOG.md` on main. The claim and the next phase number are what is missing, and both move to the shared record. |

The design does not do these things:

- It does not let an agent write to another person's session. Section 9.10 lets a person do it by hand, when the
  session's owner allows it.
- It does not move or copy a transcript. His live session stays where it is and is never restarted.
- It does not make Tortie start or stop anything on the word of a note.
- It does not run a server or a relay, and Tortie holds no account.
- It does not share keys or sign-ins. Each machine holds its own.

It asks him to accept 1 new principle, which is that a project can have more than 1 person. Section 6 names the written
refusals this touches.

---

## 3. One example, start to finish

His Mac runs his orchestrator. A second person joins with their own Mac and their own Claude login. Phase 553 is the next
free row in the run order.

| Step | The second Mac | The shared record | His Mac |
| --- | --- | --- | --- |
| 1 | The second person clones the repository and runs `make join MEMBER=second`. | `members/second.json` appears. | Tortie shows a new row for the second member. |
| 2 | Their orchestrator runs `make preflight`. It prints his 3 claims and shows that 553 is free. | Nothing changes. | Nothing changes. |
| 3 | It runs `make claim PHASE=553`. | `claims/553.json` names the second member. | His orchestrator finishes 541 and tries to claim 553. The claim is refused and names the holder. It takes 554. |
| 4 | It builds 553 with its own Workflow, in its own worktree, on its own usage. | The claim's step moves from build to verify. | Tortie's row for the second member reads "553 verify". |
| 5 | Its verifier needs a paid check on a shared test account. It takes `held/account-cli`. | `held/account-cli.json` names the second member. | His verifier for 554 wants the same account. It sees the hold and uses another account. |
| 6 | Its committer commits. CI passes the candidate. The committer pushes the commit to `refs/tortie/ready/553` and writes the note "553 is ready". | The claim carries the candidate. `passed.jsonl` gains 1 line. `notes/` gains 1 file. | The note ends his background watch. His orchestrator wakes and puts 553 on train 236 beside 554. |
| 7 | Its committer for 555 sees that the release is held and waits. | `held/release.json` names his member and train 236. Its stage moves as the train moves. | `make release` runs its 20 checkpoints. |
| 8 | It fetches main, which now holds 553. | The release is free. `trains/236.json` is written. The claims for 553 and 554 are removed. | He reads 1 report for the train. |

Neither person relayed a message by hand at any step. The two Macs never talked to each other directly. Each one talked
only to the git remote.

---

## 4. How runstory is built today

### 4.1 The session in numbers

A script counted these in the transcript on 30 November 2026.

| Measure | Value |
| --- | --- |
| Age of the session | 56 days, from 5 October 2026 |
| Size of the transcript | 644 MB in 306,137 lines |
| Turns completed | 1,839 |
| Messages he typed | 1,928, with a median of 33.5 a day |
| Workflows launched | 926, and they ran 4,929 agents |
| Workflows running at once | 11 at most. Since 16 November the median of each day's highest count is 6. |
| Length of a Workflow | 94 minutes at the median |
| `make release` runs | 306, and trains went from about 36 to 235 |
| Context compactions | 72 |
| Logins the session ran under | 4, with 17 changes of login |
| Messages that say a usage limit was hit | 38 in the main session, and 56 more inside Workflow results |

Two of these numbers explain the request.

- **Usage is the limit that stops work.** A weekly limit message appears 22 times. A second login on a second machine
  has its own weekly allowance.
- **One Mac carries all of it.** The session watched free disk 461 times and kept the Mac awake with 32 background
  commands. The operations guide says "The waves need this machine to run" (`docs/agents/issue-waves-operations.md:1231`).

### 4.2 The shape

```
          he types in chat
                 |
                 v
   +---------------------------+
   |  the main session         |          one Mac, one disk
   |  one Claude Code session  |
   +---------------------------+
      |                    |
      | launches           | reads and writes
      v                    v
   a Workflow for       scratch/   (git ignores it, so it is on this disk only)
   each phase             release-lock.json    who may push main and deploy
      |                   claims/<n>.json      who builds which phase
      | spec              issue-waves/         his approvals, the spending, the account holds
      | builders          release/<train>/     the 20 checkpoints of each train
      | integrator        phases/queue.md      the session's own dated log
      | verifier
      | fix round              |
      | commit                 |  make release, the only command that pushes main
      v                        v
   scratch/phase<n>/tree    the git remote
   (a git worktree)           main, with docs/BACKLOG.md and docs/phases/<n>.md
                              candidate/ branches and their CI runs
```

### 4.3 What wakes the session

The session does not run on a timer. Each turn starts because something arrived.

| What arrived | Turns it started |
| --- | --- |
| A message he typed | 1,501 |
| A Workflow finished | 786 |
| A background command finished | 579 |
| A message from another local session | 177 |
| Other notices | 275 |

A median turn takes about 50 seconds and makes 2 to 4 tool calls. Then the session waits. A design that sends a message
to this session has to end one of the things it already waits for. Section 7.4 uses a background command for that.

### 4.4 The life of one phase

| Step | Who | What it reads or writes outside git |
| --- | --- | --- |
| 1. The goal is written and a number is chosen | The main session | It infers the number by reading the backlog and the candidate branches. No counter exists. |
| 2. The phase is queued | The main session | A docs commit adds a run order row and `docs/phases/<n>.md`. |
| 3. Base and claim | The Workflow's first agent | It writes `scratch/claims/<n>.json`. |
| 4. Build | The Workflow's agents, from the spec to the integrator | They keep evidence under `scratch/phase<n>/build/`. |
| 5. Verify | The verifier | It waits while the release lock is held. It takes a shared test account by editing a file by hand. It records each purchase in its own folder. |
| 6. Commit | The committer | It waits for the lock to be free. It rebases and commits. Then it writes the candidate into the claim. |
| 7. Candidate CI | The main session | It pushes a `candidate/` branch and adds 1 line to a local file when CI passes. |
| 8. Release | `make release` | 20 checkpoints. It reads the claims to pick phases. It takes the dev lock and the release lock. It pushes main. It writes the backlog row. |

The 20 checkpoints fall into 5 groups.

| Group | Checkpoints | What happens |
| --- | --- | --- |
| Compose | 1 to 4 | A release worktree is made and the version is set. CI runs on the release branch. |
| Prove on dev | 5 to 7 | The images are built, and dev is deployed under the dev lock. Then 1 paid acceptance check runs. |
| Take the lock | 8 | The release lock is taken if origin/main still equals the base. |
| Production | 9 to 16 | Migrations run and production is deployed. The result is read back. |
| Record | 17 to 20 | Main is pushed and the backlog is written. Then the lock is freed. |

---

## 5. Where each fact lives today

The facts sit in 3 places.

| Place | What is there | Can a second machine see it |
| --- | --- | --- |
| Git on the remote | The code, `docs/BACKLOG.md`, `docs/phases/<n>.md`, candidate branches, release branches, CI runs | Yes |
| Outside services | The deployments, the database's migration ledger, the sandbox account, the shared test accounts | Yes, with its own sign-ins |
| One Mac's disk, under `scratch/` | Everything in the next table | No |

These are the facts on one disk. Each row says what goes wrong when 2 machines each keep their own copy.

| Fact | File today | With 2 copies |
| --- | --- | --- |
| The release lock | `scratch/release-lock.json`, 1.2 MB because it carries its own history | Two trains push main and deploy production at once. |
| The dev lock | `scratch/dev-lock.json` | Two trains deploy the dev environment at once. |
| Phase claims | `scratch/claims/<n>.json`, 15 files today | Both machines build the same phase. |
| Holds on the shared test accounts | `scratch/issue-waves/drive-lock.json`, edited by hand | Two paid checks run on one account and mix its daily limit. |
| His approvals | `scratch/issue-waves/approvals.json`, 557 decisions | Each machine acts on different decisions. |
| The spending against the day's authority | Inside each train's `state.json` | Each machine counts only its own spending. |
| The next phase number | No file. The main session infers it. | Both machines pick the same number. |
| The next train number and version | Inside the release lock | Two trains share a number, and their image names collide. |
| Reserved migration numbers | `scratch/issue-waves/status.json` | Two phases write the same migration number. |
| Which candidates CI passed | `scratch/release/ci-passed.jsonl` | The other machine refuses a green phase, or pays for the run again. |
| Notes between sessions, and the STOP file | `scratch/issue-waves/coordination/` | They never arrive. |
| The session's dated log | `scratch/phases/queue.md`, 892 lines | The other person cannot read what happened. |

Two details in the code matter for the design.

- **The first claim of a phase is the only atomic step.** `scripts/claim.mjs:130` creates the file with the flag `wx`,
  which fails when the file exists. Every later write is a read followed by a write.
- **The release lock is taken by reading and then writing.** `scripts/release.mjs:1207` reads `held`, and
  `scripts/release.mjs:1281` compares the file with the first read before it writes. That is safe on one disk with one
  train at a time. It is not a test that 2 machines can share.

A second person already works in this process. On 30 November 2026 a commit by a second author queued Phase 552 on
origin/main. Its message says the number is 552 because 551 was visible as a candidate branch on the remote. Nothing
reserved that number. The first orchestrator then claimed 552 in a local file that the second author cannot read.

---

## 6. The principles this touches

Tortie has written refusals, and several of them bear on this design. The table says which ones the design keeps.

| The written rule | Where | Kept or changed | How |
| --- | --- | --- | --- |
| "no cloud component" | `PRODUCT.md:48` | Kept | The shared record is on the git remote the project already uses. Tortie runs no server and holds no account. Research 127 reasoned the same way about Tailscale, "a network he owns" (`docs/research/127-the-phone.md:136-137`). |
| "No broker, no relay, no daemon, no fleet." | `docs/research/51-remote-machines.md:23` | Kept | The two Macs talk only to the git remote. Section 7.9's look at a session uses the door Tortie already has. |
| "no shared wall, no collaborators on other machines" and "The single-operator, single-machine case is the whole scope." | `docs/research/49-arch-pane.md:53-55` | **Changed** | This is the principle he would have to accept. A project could have more than 1 person. |
| "Share a live session with another person", refused for "No cloud component" | `docs/research/48-what-people-want.md:323` | **Changed** | The reason given no longer holds, because section 7.9 needs no cloud component. It is still a new capability. |
| "**Not a dashboard.** No counters, no activity feeds, no progress theatre." | `docs/ZEN-OF-TORTIE.md:150` | Kept | Tortie shows 1 row for each member and marks what needs the person. It draws no chart and no feed. |
| "**Not a supervisor's console.** Tortie never asks the human to watch an agent" | `docs/ZEN-OF-TORTIE.md:164` | Kept | The rows answer the Zen's own question, "What needs me now?" (`docs/ZEN-OF-TORTIE.md:41`). |
| "No agent-issued request may start a process. An agent may only PROPOSE, and a person confirms" | `docs/research/84-transfer-and-delegation.md:121` | Kept | Tortie writes to the shared record only on a person's gesture. An orchestrator reaches the record through the repository's own scripts, never through Tortie. |
| "No agent-issued request may ever cause Tortie to send anything into any session" | `docs/research/84-transfer-and-delegation.md:1523` | Kept | A note never passes through Tortie into a session. Section 7.4 says how it arrives. |
| "each Tortie shows only what it started" | `docs/research/141-several-macs-and-starting-sessions-from-the-phone.md:605` | Kept | Tortie never adopts another person's session. It can only read one through the door, as the phone does. |
| A folder that arrives with a `git pull` "may carry identity and presentation and may never name anything Tortie runs" | `src/shared/arch.ts:25-29` | Kept | Tortie reads a closed set of display fields from the shared record and draws them as plain text. No field names anything that Tortie runs, e.g. a command. |

The backlog has a form for a proposal like this one. Phase 50 was "RECORDED 2026-08-15, NOT QUEUED, AND BLOCKED ON A ZEN
DECISION" (`docs/BACKLOG.md:5181`). The Tortie half of this design is in the same position until he answers question 1.

---

## 7. The design

### 7.1 The shared record

The record is a tree of small files on one ref of the repository's own remote.

```
refs/tortie/shared              one line of history, and every write is 1 commit
  members/<member>.json         who is in, with the person, the machine's name and a state
  claims/<phase>.json           who builds which phase, and which step it is at
  held/release.json             the release lock
  held/dev.json                 the dev lock
  held/account-<name>.json      1 file for each shared test account
  next.json                     the next free phase, train and migration numbers
  notes/<to>/<time>-<from>.md   what members wrote to each other
  log/<member>.md               each orchestrator's dated lines, newest last
  spend/<day>.jsonl             every purchase by any member
  approvals/<id>.json           a person's decision, in that person's words
  passed.jsonl                  which candidate trees CI passed
  trains/<n>.json               what each released train put into production

refs/tortie/ready/<phase>       the candidate commit of a phase that waits for a train
```

There are 3 kinds of write. Each one is a commit on top of the tip the writer read, pushed with the tip named as the
expected old value.

| Kind | Used for | What the script does when the remote refuses the push |
| --- | --- | --- |
| Take | `claims/`, `held/`, `next.json` | It reads again. If another member holds the thing now, it stops and names the holder. |
| Add | `notes/`, `log/`, `spend/`, `approvals/`, `passed.jsonl`, `trains/` | It reads again and adds the same line on the new tip. Then it pushes again. |
| Change your own | Your own member file, and the step of a claim you hold | It reads again and applies the change again. |

These things stay on each machine and are never shared:

- the worktrees and the build evidence;
- the Workflow journals and the transcripts;
- the keys and the sign-ins;
- the checkpoint records of a train, which only the machine that started the train can resume;
- a local copy of the record under `scratch/`, which the scripts refresh after each fetch.

The history of the ref replaces the history that the lock file carries today. That is why `held/release.json` is a few
hundred bytes where `release-lock.json` is 1.2 MB.

A member's name is chosen by its person. A login cannot be the name, because the live session has changed login 17
times.

### 7.2 How a take works

```
   member A                          the remote                          member B

   reads the tip, T   <------------  shared = T  ------------>   reads the tip, T
   writes T+a                                                    writes T+b
   "553 is A's"                                                  "553 is B's"

   pushes "T becomes T+a"  ------->  the tip is T, so accept
                                     shared = T+a
                                     the tip is not T, so refuse  <-------  pushes "T becomes T+b"

                                                                 reads again, sees 553 is A's,
                                                                 stops and names A
```

A 40 line script did this with plain git commands and no working tree. It ran 2 clones against 1 bare repository and
raced them for the same key 200 times.

| Result of 200 races | Count |
| --- | --- |
| Exactly 1 side won | 200 |
| Both sides won | 0 |
| Neither side won | 0 |
| Commits on the ref afterwards | 200 |

A read of the runstory remote took 0.5 s, measured 3 times. A take is 1 fetch and 1 push. Its time against GitHub is not
measured (section 12).

### 7.3 The same commands, mapped

The five commands in runstory's `AGENTS.md` keep their names. What they read and write moves. The design adds 7 short
commands beside them, and the table names each one where it is used.

| Today | With the shared record |
| --- | --- |
| A person starts a second orchestrator, and nothing records it. | `make join MEMBER=<name>` writes the member's file. |
| `make preflight` prints the lock and the claims from local files. | It fetches once and prints the same lines from the record. Each claim names its member. One new line counts the notes that wait. |
| `make claim` creates `scratch/claims/<n>.json`. | It takes `claims/<n>.json`. It refuses a phase that another member holds. The claim gains `member` and `step`. |
| The main session infers the next phase number. | `make next KIND=phase` takes the number from `next.json`. Train and migration numbers come the same way. |
| A verifier edits `drive-lock.json` by hand to take a test account. | `make hold KEY=account-cli` takes it, and `make free` gives it back. |
| Each train records its own purchases. Phase purchases are not counted. | Every purchase by every member is added to `spend/<day>.jsonl`. The day's authority is counted once across members. |
| `make candidate-ci` adds a line to a local file when CI passes. | It adds the line to `passed.jsonl`. The committer pushes the candidate commit to `refs/tortie/ready/<n>`, so another machine can fetch it. |
| `make release` picks the local claims that have a candidate. It takes the lock by reading and then writing. | It picks the ready claims of every member and fetches their commits. It takes `held/release.json` with a push. Each stage is 1 more commit. |
| `make release-status` reads the train's local state. | It also reads `held/release.json`, so any member sees the checkpoint. |
| The session adds a dated line to `scratch/phases/queue.md`. | `make log` adds the line to `log/<member>.md`. The other person reads what happened in the words the orchestrator already writes. |
| Notes go into `scratch/issue-waves/coordination/`, and he relays them. | `make note TO=<member>` adds a file under `notes/`. `make wait-note` ends when one arrives. Nobody relays it. |

The live session moves over without a restart.

1. A train ships the new scripts.
2. A one time import writes today's local state into the record. That is 15 claims and the lock's state. The next
   numbers are written too.
3. From then on the same commands write to the record. They also refresh the local files as copies, so a Workflow that
   is already running and still reads `scratch/` sees current values.
4. The session is never restarted and its transcript is never touched.

### 7.4 Notes between orchestrators

A note has 1 of 3 kinds.

| Kind | Meaning | What the receiving orchestrator does |
| --- | --- | --- |
| tell | A fact, e.g. "553 is ready". | It reads the note when it next wakes. It owes no answer. |
| ask | A question for the other orchestrator or for its person. | It answers with a note. If the question is the person's to decide, it shows the question to the person. |
| stop | "Start no new work on this." This is today's STOP file. | It starts nothing new there and says so in a note. |

**How a note arrives.** Each orchestrator keeps 1 background command running, `make wait-note`. The command fetches the
ref every 60 seconds and ends when a new note names this member. A background command that ends starts a turn. 579 of
the session's turns began that way, so this adds no new mechanism. The orchestrator reads the note and acts on it. Then it
starts the command again.

**What a note can never do.**

- A note gives no authority. Spending and a release come only from a person, recorded under `approvals/` in that
  person's name. The same holds for a change of rules.
- An orchestrator never follows a note as if its own person had typed it. A note from another member is information.
- A note never passes through Tortie into a session. The orchestrator's own command reads it.

Claude Code's own messaging does not serve here. Its documentation limits cross session messages and Remote Control to
the sessions of 1 account. Two people have 2 accounts.

### 7.5 The backlog

The backlog needs the least change, because it is already in git on main.

| Part of the backlog | Today | With the shared record |
| --- | --- | --- |
| The run order table and the running log | `docs/BACKLOG.md` on main. `make release` writes them under the lock. | Unchanged. |
| A phase's own section | `docs/phases/<n>.md`, a new file for each phase. | Unchanged. Two people who queue phases write 2 different files. |
| The number of a new phase | Inferred. | Taken from `next.json` before the file is written. |
| Who is building a row | A local claim that only one Mac can read. | `claims/<n>.json`, which every member and every Tortie can read. |
| A commit that queues a phase | Pushed to main outside the lock. | The same push. The writer takes `held/backlog` for the few seconds of the commit, so 2 queue commits never rebase over each other in a file whose lines run to thousands of characters. |

Each member reads the backlog from `origin/main`, never from a checkout that may be behind.

### 7.6 Who releases

At first only 1 member releases, and it is his.

A release needs things that a build does not. It needs the production keys and a sign-in to each of the 3 command line
tools the release script calls. It also needs the train's checkpoint records on the local disk. Keeping all of that on 1 machine is the smaller change and the
safer one. The
second member builds each phase to the point where CI has passed its candidate. It then hands the phase over by pushing
`refs/tortie/ready/<n>`. His next train carries it.

Most of the usage is in building. The 926 Workflows ran 4,929 agents, and 1 Workflow result in the sample reports 4.7
million tokens. A member that only builds takes that load onto a second login and a second machine.

Later either member can release. The lock is already shared by then, so the remaining work is the sign-ins on the second
machine (question 3).

### 7.7 What a member needs on its machine

| Need | To build | To release |
| --- | --- | --- |
| A clone with the toolchains | Yes | Yes |
| Its own Claude login | Yes | Yes |
| Push rights to `candidate/` branches and to `refs/tortie/` | Yes | Yes |
| A sign-in for preview deployments | Yes | Yes |
| Its own sign-ins to the shared test accounts | Yes | Yes |
| The sandbox key | Yes | Yes |
| The production keys and the release sign-ins | No | Yes |
| Push rights to main | No | Yes |

A build on the second machine spends from the same day's authority. `spend/<day>.jsonl` is what keeps the count in one
place.

### 7.8 What Tortie adds

Tortie does 3 things with the shared record.

**It reads.** When a project's remote carries `refs/tortie/shared`, Tortie fetches that ref every 60 seconds while the
project's tab is open. `GitService` already runs fetches (`src/main/git/service.ts`). Tortie parses a closed set of
fields and nothing else.

| Field Tortie reads | From |
| --- | --- |
| `member`, `person`, `state` | `members/` |
| `phase`, `step`, `updated_at` | `claims/` |
| `member`, `stage`, `since` | `held/` |
| `from`, `to`, `kind`, the note's text | `notes/` |
| The last 5 lines | `log/` |

**It shows rows.** The rows sit where sessions already sit, under the project.

```
 runstory
   Sessions
     orchestrator                         running
     shell                                idle
   Others on this project
     second                               553 verify, 555 build              4 min
       asks you  "May 555 edit plane/lib/billing? Your 554 edits it too."           <- needs you
   Release 236 is held by second, at "production", for 6 min
```

| What is shown | Where | When |
| --- | --- | --- |
| 1 row for each other member | The session list (`SessionDock.tsx`) and the session manager (`SessionManagerSheet.tsx`) | Always, while the project is shared |
| A note that asks the person something | The attention overlay (`AttentionOverlay.tsx`) | Until it is answered |
| A hold that looks stuck | The attention overlay | When a held lock's stage has not moved for 30 minutes |
| The release line | The source control view | Only while the release is held |
| A member's last 5 log lines and the notes with it | A sheet that opens from the member's row | When the person opens it |

No row is a chart and none is a count of activity. A member with nothing for the person is 1 quiet line.

**It writes only on a person's gesture.** There are 4 gestures.

| Gesture | What Tortie writes |
| --- | --- |
| Join this project | `members/<member>.json` |
| Leave | It removes that file. |
| Write a note to a member | 1 file under `notes/` |
| Free a stuck hold, after a confirmation that names the holder | The hold's file, with who freed it |

Tortie never frees a hold by itself. The backlog already says that "Tortie never automatically ends, suspends or kills a
session" (`docs/BACKLOG.md:32434`), and a hold gets the same treatment.

Tortie also knows 2 numbers that an orchestrator cannot see, which are the five hour and seven day usage of a login
(`src/shared/usage.ts:164-178`). Publishing them in the member's file would let each orchestrator see who has usage
left. That is question 9.

### 7.9 Looking at another person's session

The rows say what each member is doing. They do not show the screen. Tortie already has a way for a second device to
read a session, which is the door the iPhone uses.

| What the door has today | Where |
| --- | --- |
| Pairing by a code. Each device has its own keys, and a person presses Allow on the Mac. | `src/main/pocket/pairing.ts` |
| Mutual TLS and a signature on every request | `src/main/pocket/door/listener.ts`, `src/main/pocket/door/wire.ts` |
| A closed table of 6 read routes and 8 write routes, allowed by the person | `src/main/pocket/door/table.ts:133-147` |
| A read of the live screen and of the scrollback | The routes `/v1/screen` and `/v1/scrollback` |

A second person's Tortie could pair with his Mac as a phone does. He would then open the second member's row and see
that member's session. Two things are missing for that.

- **A client on the Mac.** Only the iPhone and a test script speak to the door today (`build/p316/node-phone.mjs`).
- **Routes for each device.** The allowed routes are one set for the whole door (`src/main/pocket/pairing.ts:268`). A
  second person's device would get every route his phone has, and that includes typing into any session. A device that
  may only read needs its own set.

The watched Mac needs Tailscale's Funnel on, as it does for the phone.

This is the last step in the order, because the shared record already answers "what is going on" without it. Section 9.2
looks at the door as more than a way to look, which is as the way both people drive one Mac.

Section 9.10 gives the latest answer. A paired Mac reads a Claude Code session of the shared project. It writes to one
only when the session's owner switches that on.

---

## 8. What can go wrong

| Case | What happens | Who acts |
| --- | --- | --- |
| Both members claim a phase at the same moment | The remote accepts 1 push. The other script reads again. It stops and names the holder. | Nobody |
| A Mac sleeps while its member holds the release | The hold stays. After 30 minutes without a stage change, Tortie marks it for both people. | A person frees it after asking the holder, as he frees a dropped train by hand today |
| A member has no network | Its takes fail, so it cannot claim or release. Builds on claims it already holds continue. | Nobody |
| The remote is down | No member can take anything. No release could push either. | Nobody |
| A member hits its usage limit | Its orchestrator writes the limit and the reset time into its member file. The other orchestrator can ask to take over a claim. | The limited member's person, or its orchestrator when it returns |
| Two phases on two machines edit the same file | The second one to reach a train meets a conflict when the train is composed, and it rebases. This happens on one Mac today. | The orchestrator that owns the later phase |
| The two machines' clocks differ | The order of events is the order of commits on the ref. A clock only affects the times that are shown. | Nobody |
| A note carries an instruction | The receiving orchestrator treats it as information. It asks its own person when the matter is the person's. | The person |
| Someone overwrites the ref by force | The record's history is replaced. The scripts never push without naming the expected old value, so this takes a person's deliberate command. | A person restores the ref from any clone |

---

## 9. Options

| Option | Verdict | The deciding reason |
| --- | --- | --- |
| **A ref on the repository's own remote** | **Recommended** | Both people already reach it. A push is an atomic test. It needs no server. |
| One shared machine that both people reach over ssh | Rejected as the design. It can be tried today. | The files stay on 1 disk, so nothing needs to change. It gives a second login. It gives no second machine, and the live session would have to move to it. |
| Sync the `scratch/` folder between the Macs | Rejected | A file sync cannot refuse the second of 2 writers. The folder holds 62 GB and absolute paths. |
| Commit the facts to main | Rejected | Every claim would move main. The release checks that origin/main still equals its base, so a claim would stop a train. Each push to main also starts CI. |
| A normal branch in the same repository | Possible | It shows in the web view and can be protected from a forced push. It can start CI in a repository whose workflows run on every branch. |
| A second small repository for the record | Possible | The same as a branch, with no CI at all. It is 1 more repository to give rights to. |
| A server that Tortie runs | Rejected | It is a server to run and to secure. It breaks "no cloud component". |
| A small database that the team runs | Possible, and section 9.1 weighs it | Nothing is polled and a take is 1 insert. It is 1 more project and 1 more key on each Mac. Tortie cannot reach it. |
| GitHub issues as the record | Rejected | A label or an assignee is written by the last writer. Nothing refuses the second one. |
| Claude Code's Remote Control and its cross session messages | Rejected | The documentation limits both to the sessions of 1 account. |
| Claude Code's agent teams | Rejected | The documentation says teams are stored on 1 machine. |

Claude Code's agent teams have the same shape as this design, which is a shared task list and a mailbox. They keep both
under `~/.claude/` on one disk. This design keeps the same 2 things on a git ref.

### 9.1 The traffic on the git remote, and a database in its place

After he read the design, he asked whether something other than GitHub could hold the record, "since this would require
a lot of constant pushes and pulls".

This is the traffic of the design as written, for each member.

| Kind | How often | Size |
| --- | --- | --- |
| A write to the record | About 180 a day by estimate, which is 1 every 8 minutes | 1 small commit |
| A read by `make wait-note` | 1 every 60 seconds, which is 1,440 a day | 1 request of 0.5 s, measured |
| A read by Tortie | 1 every 60 seconds while the project's tab is open | The same |

That load is light for a git host. A person would notice 2 other costs. A note can wait up to 60 seconds. The scripts
also carry git code of a kind that few people have written.

Two changes cut the traffic without leaving git.

- The watch asks only whether the ref's tip moved, with `git ls-remote`. It fetches only when the tip did move.
- The log lines stay on each machine, and a release writes the record only when it takes the lock and when it frees it.
  That leaves about 50 writes a day.

Five stores were compared. An agent read the documentation of each on 30 November 2026 and ran none of them.

| Store | Reads and writes | What is new to run | What it costs |
| --- | --- | --- | --- |
| A ref on the git remote, as designed | Polled every 60 seconds | Nothing | The wait and the git code. GitHub has no way to push a change to a script. |
| A small database with live updates | Nothing is polled. Each Mac keeps 1 open connection and is told of each change. A take is 1 insert that fails when the key exists. | 1 database project, and 1 key on each Mac | Tortie cannot reach it under "no cloud component". Another Tortie user would need a database of their own. |
| A small message server with a key store, which is NATS JetStream | Nothing is polled. Its command line tool can take a key and add to a log. It can also wait for a message, so no script of ours is needed. | 1 account on its hosted service, or 1 server on a Mac that stays on | A new vendor. Its free plan allows 10 connections. |
| The record stays on his Mac, and the second Mac reaches it over ssh | Nothing is polled on GitHub | Nothing. Tortie's remote machines already use ssh. | The second member can take nothing while his Mac sleeps. |
| A file sync between the Macs | Nothing is polled | A sync tool | It cannot refuse the second of 2 writers, so it is rejected. |

The database fits runstory better than it fits Tortie.

- runstory already runs on a hosted Postgres database, so its vendor and its client library are in use.
- One clock stamps every row, which removes the question of 2 machines' clocks.
- Each person could sign in to it, so a row could carry who wrote it. That takes more setup than a shared key.

The database would be a project of its own. Every train migrates the product's dev database, and the production database
holds customers' data.

Two cautions came out of the reading.

- The database's live updates carry no promise of delivery. A script that waits must also read the list from the row
  where it last stopped.
- A store that merges 2 writers cannot refuse the second one. That rules out every sync engine built on merging, for
  the same reason as the file sync.

With a database, 2 parts of the design change.

| Part | The change |
| --- | --- |
| Sections 7.1 and 7.2, the store | 2 tables take the place of the ref. One holds what is taken. The other is a list of events that is added to and never rewritten. |
| Section 7.8, Tortie | Tortie reaches no database. The repository's script keeps a copy of the record in a local file, and Tortie reads that file. Tortie then writes nothing, and a person sends a note by asking their own orchestrator. |
| Sections 7.3 to 7.7 | Nothing changes. The commands reach the store through the same few calls. |

Reading a local file is also open to the git design. It would spare Tortie its fetch timer and its pushes, and question 8
would fall away. The price is the same, which is that Tortie shows the record and cannot write to it.

None of the database design is built or measured.

### 9.2 One Mac that both people drive through the door

He then asked whether the way the iPhone app pairs with a Mac and drives it is the closest thing to one Mac that stays
on. It is. The door already lets a device outside the Mac start a session there and drive it.

```
   the second person's device                    one Mac, awake, with Tortie open
 +------------------------------+             +-------------------------------------+
 |  the iPhone app, today       |   paired,   |  Tortie                             |
 |  or Tortie for Mac, with a   |   signed    |    the door: see, start, type       |
 |  client for the door, which  | ----------> |                                     |
 |  does not exist yet          |   through   |    his orchestrator                 |
 +------------------------------+   Funnel    |      on his Claude login            |
                                              |    the second orchestrator          |
                                              |      on the second Claude login     |
                                              |                                     |
                                              |    scratch/ on one disk, so the     |
                                              |    lock and the claims work as      |
                                              |    they do today                    |
                                              +-------------------------------------+
```

This is what a paired device can do today.

| Action | What the door does | Limit |
| --- | --- | --- |
| See | It lists every session in every project on that Mac. It reads each session's screen and scrollback. | The screen arrives as styled pictures of the text, about 4 a second. It is not a live stream. |
| Start | It starts an agent in a project that is open in the Mac's Tortie. | Only the project's root folder, and only the Mac's chosen login. 6 starts a minute. |
| Type | It sends a prompt or a paste. It also sends single keys, e.g. Escape. | A prompt is at most 4,096 bytes and a paste is at most 16,384. |
| Answer | It picks an answer to an agent's question. | The question must still be the one on the screen. |
| End | It ends a session or removes an ended one. | None found. |

A session started this way is an ordinary session of that Mac's Tortie (`src/main/sessions/pocket-start.ts:24-31`). It
shows in the Mac's window and survives a restart.

Three facts make the door fit his goal.

- Up to 64 devices can pair with one Mac (`src/main/pocket/pairing.ts:1693-1701`), and nothing in the pairing needs an
  iPhone.
- One Mac can hold 2 Claude logins at once. A session keeps the login it started with for its whole life
  (`src/shared/types.ts:383-386`).
- The Mac's own Tortie starts every session there. So "each Tortie shows only what it started" still holds, and both
  people see both orchestrators.

With these, one Mac can run his orchestrator on his login and a second person's orchestrator on theirs. Every file under
`scratch/` stays on one disk, so runstory changes nothing. That meets needs 2 to 4 of section 1 with no shared record.

**It can be tried today with no new code.**

1. The second person signs in to their Claude account on that Mac as a second login. The sign in opens a website on that
   Mac.
2. The second person pairs the iPhone app with that Mac, and he presses Allow.
3. He chooses the second login in Tortie. The second person starts a session in the project from the phone. He then
   chooses his own login again.
4. The second person drives that session from the phone.

The trial shows whether 2 orchestrators on 2 logins behave on one disk. It is not a way to work, because the phone is
the only client. Tortie's ssh machines are a second trial with a full terminal. They need a shell account on that Mac,
and whether a session there can be given the second login was not checked.

**What the door assumes today.** Each row is right for his own phone and wrong for a second person.

| The door today | Where | For a second person |
| --- | --- | --- |
| The allowed routes are one set for every device. | `src/main/pocket/pairing.ts:268` | Their device can do all that his phone can. |
| A device sees every session in every project. | `src/main/pocket/routes.ts:24-25` | They see his other projects. |
| Keys and a paste reach any session, a plain shell too. | `src/main/screen/keys.ts`, `src/main/screen/paste.ts` | They can run commands as him. |
| A start uses the Mac's chosen login. | `src/main/sessions/pocket-start.ts:35`, `src/main/sessions/create-local.ts:598` | Their session spends his usage unless he switches the login by hand. |
| Nothing records which device started a session. | Not found in the manifest | No session can be marked as theirs. |
| The only client that runs on a Mac is a test script, and it dials only 127.0.0.1. | `build/p316/node-phone.mjs:747` | They would drive from a phone. |
| Every session runs as the Mac's one user. | `CLAUDE.md:30` | Their agents can read his home folder. No setting in Tortie changes this. |

The last row is the largest. On his own laptop it means full trust in the second person's agents. On a Mac kept only for
this project it means much less.

**The 5 smallest changes** would let a second person's Tortie pair with that Mac and drive only their own sessions.

| Change | What it does | Where |
| --- | --- | --- |
| 1. Routes for each device | A device gets its own allowed set. | `src/main/pocket/pairing.ts`, `src/main/pocket/door/` |
| 2. An owner on each session | The manifest records which device started a session, and the door filters on it. | `src/main/manifest/schema.ts`, `src/main/pocket/routes.ts` |
| 3. A login for each device | A start from that device uses that device's login. | `src/main/sessions/pocket-start.ts` |
| 4. A client for the door in Tortie for Mac | A Mac pairs with another Mac as the phone does. | A new part of `src/main/`, from `build/p316/node-phone.mjs` |
| 5. Words for a guest | The warnings name a second person, and alerts stay with the owner. | `src/shared/ipc/pocket.ts`, `src/main/pocket/ipc.ts` |

A sixth piece of work would make hours of driving comfortable. Research 139 says of today's screen, "At a few hundred
milliseconds the Screen updates like a picture and typed words echo late"
(`docs/research/139-a-live-session-on-the-phone.md:451-452`). Its answer was a live byte stream, Phase 338, which is not
built.

This is how the door compares with the shared record.

| | The shared record | One Mac through the door |
| --- | --- | --- |
| Change to runstory | The `make` commands | None |
| Change to Tortie | Small, or none with a local file | The 5 changes above |
| Machines that do the work | 2 or more | 1 |
| Claude logins | 2 or more | 2 or more |
| Seeing the other session | 1 row and its log | The screen itself |
| It stops when | The store cannot be reached | That Mac sleeps or Tortie quits (`docs/research/137-paseo-and-the-phone.md:164`) |

The two can follow each other. One Mac through the door comes first, because it changes nothing in runstory. The shared
record comes when 1 Mac is no longer enough, and its peak today is 11 Workflows at once.

The door needs the same new principle as question 1. It also asks for a second one, which is that a device may belong to
a person who is not the Mac's owner. Tortie's own words assume the owner today, e.g. "type into any session as you would
at this Mac" (`src/main/pocket/pairing.ts:438`).

### 9.3 The second Mac asks the first

He asked for a lighter and more intuitive way, like the way Tailscale's Funnel served the phone.

The phone holds no records. It asks the Mac. A second Mac can do the same for the few things that must be decided in one
place. Nothing is synced, because the records never leave the first Mac's disk.

```
   the second Mac                                     the first Mac, which decides
 +-----------------------+   asks, over Tailscale,  +------------------------------+
 |  its orchestrator     |   with an ssh key that   |  his orchestrator            |
 |  its Workflows        |   can run only 1 script  |  his Workflows               |
 |  its worktrees        | -----------------------> |  scratch/, the files of today|
 |  its Claude login     |   "may I take 553?"      |    claims, locks, numbers,   |
 +-----------------------+   "yes", or "no, his"    |    approvals, notes          |
            |                                       |  make release                |
            | pushes its candidate                  +------------------------------+
            v                                                      |
         the git remote  <-----------------------------------------+ pushes main
```

| What the second Mac asks | What runs on the first Mac |
| --- | --- |
| "May I take phase 553?" | Today's claim script, which creates the file or fails (`scripts/claim.mjs:130`) |
| "Is the release held?" | A read of today's lock file |
| "Give me the next phase number." | A take of a counter file |
| "Here is a note for you." | A line added to a notes file |
| "Wait until a note for me arrives." | A command that ends when the line appears |

The carrier is ssh over Tailscale, which both Macs already have. The second person's key is limited to 1 script on the
first Mac, by the `command=` option of ssh's file of allowed keys. That key can run nothing else. The script checks every
argument against a closed set, e.g. a phase number must be digits.

| | The second Mac asks the first | One Mac through the door | A shared store |
| --- | --- | --- | --- |
| Machines that do the work | 2 | 1 | 2 or more |
| Claude logins | 2 | 2 | 2 or more |
| New service | None | None | A database, or none with the git ref |
| Change to Tortie | None | 5 changes | Small or none |
| Change to runstory | Each command asks the first Mac when it runs on another Mac | None | Each command uses the store |
| It stops when | The first Mac sleeps. Builds that hold a claim go on. | That Mac sleeps | The store cannot be reached |

He can see the second Mac's sessions with no new code. His iPhone app pairs with up to 4 Macs, so it can pair with the
second person's Mac today. A client for the door in Tortie for Mac, which is change 4 of section 9.2, would put the same
view on his Mac.

The same 5 requests could later be routes of the door. Pairing 2 Torties would then set all of it up, with no ssh key.
That waits on questions 1 and 14.

Two things are not tried. One is the sharing of 1 machine between 2 people's Tailscale networks. The other is the ssh
key that is limited to 1 script.

### 9.4 What already exists on GitHub

He asked whether a package on GitHub already does this kind of coordination between agents. An agent read about 40
projects on 30 November 2026, each through `gh api` and its README. It ran none of them.

No package covers all 5 needs for 2 or 3 people on their own machines and logins. Most of them coordinate one person's
agents on one machine. These 3 come closest.

| Project | What it gives across machines | What it lacks | What must be run |
| --- | --- | --- | --- |
| beads (`gastownhall/beads`, 29,258 stars, MIT), pointed at one shared Dolt server | A claim that expires, a backlog with dependencies and a slot that can serve as a release lock | Pushed messages and a view of agents. Its claim is safe only on one server. Its sync between copies let 2 claimers both succeed (open issue 8282). | A command line tool, and a database server that every member reaches |
| Agent Relay (`AgentWorkforce/relay`, 1,166 stars, Apache-2.0) | Messages between agents on different machines, and a shared view of sessions | Any claim, lock or backlog. Whole transcripts go to its server. | A command line tool and its hosted service |
| Wasteland (`gastownhall/wasteland`, 97 stars, MIT) | A board of wanted work that several people's orchestrators share | A lock. Its README says "the claim is a signal of intent, not a distributed lock". Its last release was in March 2026. | A command line tool with Dolt, and a DoltHub account for each person |

Agent mail (`Dicklesworthstone/mcp_agent_mail_rust`) is the closest match for messages and file leases. Its own README
rules it out here with the words "Single-machine coordination... Not a distributed system."

Several projects carry messages from one agent session to another. None of them has a claim or a lock.

| Project | Across machines | Across people | How a message travels | The catch |
| --- | --- | --- | --- | --- |
| Agent Relay (`AgentWorkforce/relay`, 1,166 stars) | Yes | Yes. One person shares a key. | Its hosted server, with channels and direct messages | Whole transcripts go to that server. Shared sessions need its paid desktop app. |
| AI Maestro (`23blocks-OS/ai-maestro`, 861 stars) | Yes | Partly. The hosts trust each other on one private network. | Each host runs a service, and the hosts sync over Tailscale | No sign in beyond the network, in the page that was read |
| ruflo's federation plugin (`ruvnet/ruflo`, 82,698 stars) | Yes, by its README | Yes, by its README | Signed events on a relay that its author hosts | Only 30 lines of it were read. |
| Claude Code channels | Yes | Partly. A person's messages arrive only after that person is put on a list. | A chat app or a custom server pushes into the open session | A research preview. It does not work on Bedrock. |
| Claude Code's cross session messages | Yes | No. Only the sessions of 1 account. | Anthropic's servers, through Remote Control | 2 people have 2 accounts. |
| claude-peers-mcp (`louislva/claude-peers-mcp`, 2,209 stars) | No | No | A local server. Its README says "Everything is localhost-only." | One machine |
| The A2A protocol (`a2aproject/A2A`, 26,756 stars) | Yes | Yes | One agent service calls another over the web | It is a protocol for services. Neither side is a session a person types into. |

Happy (`slopus/happy`, 24,911 stars) is a different kind of thing. Its README says "Invite a colleague or a friend into
the session", so 2 people share 1 live session through its relay.

The products are moving the same way. Cursor shipped a shared task board for several people on 10 November 2026, in
beta. Claude Code's own Projects belong to one user, by its documentation.

One finding holds across every project read. An atomic claim always comes from one place that decides, e.g. one database
server. Every design that syncs copies settles 2 claimers afterwards. Each option in this document has one such place,
which is the git remote in section 7 and the database in section 9.1. In sections 9.2 and 9.3 it is one Mac's disk.

These ideas are worth copying.

| Idea | From | Where it would go here |
| --- | --- | --- |
| A claim expires unless its holder renews it. | beads | Phase claims, 8 of which are more than 2 weeks old today. A release lock would still be freed only by a person. |
| One query lists the work that nothing blocks, and takes the first item in the same step. | beads | `make claim` with no phase named |
| Each agent has a mailbox, and a message is acknowledged. The thread carries the task's number. | Agent mail | `notes/` |
| Each machine is the only source for its own agents, and the others hold a copy they only read. | AI Maestro (`23blocks-OS/ai-maestro`) | `log/<member>.md` and the member files |
| A message from another session "can't approve anything". | Claude Code's documentation | Section 7.4 |

### 9.5 The queue and the claim in the backlog itself

He asked whether the release lock and the queue could live in the backlog. Three of the 4 things fit there. The lock
does not fit on main today.

| Thing | In the backlog today | How it would work | The catch |
| --- | --- | --- | --- |
| The queue | Yes. It is the run order table and the phase files. | No change. | None. |
| Who is building a phase | No. It is a local claim file. | The phase file's Status line says who builds it. The claim is 1 commit that changes that line, pushed to main. The remote accepts the first push and refuses the second. | Every such push moves main. |
| The next phase number | No. It is inferred. | Creating `docs/phases/553.md` is the take. A second person who creates the same file is refused and takes 554. | The same. |
| The release lock | No. It is a local file. | 1 line in a file on main. | A train cannot take it without moving the main it was composed on. |

The catch is one rule in the release. A train is void when main moves under it. Checkpoint 8 says "origin/main moved
from … to …, so the staging is void. Run make release again to compose on the new main" (runstory's
`scripts/release.mjs:1249-1253` on origin/main). A void marks checkpoints 1 to 7 stale, so the dev deployment and the
paid acceptance check run again. Every claim pushed while a train runs would cost a round.

That hazard exists today. A second person's commit that queues a phase lands on main, and it voids a train in the same
way.

There are 2 ways out.

- **The release learns to accept a main that moved only in backlog files.** It rebases its branch and goes on. It
  already tells product files from documents, because it records a hash of the product tree for CI. This also removes
  today's hazard.
- **The claims and the lock go on a branch beside main**, as 2 small tables in markdown. No train reads that branch.
  GitHub shows it in its web view, and a branch can be protected from a forced push. This is section 7's record with a
  plainer face.

While only 1 Mac releases, the lock needs no sharing at all. The second Mac only needs to know that a train is running,
and a running train already has an open draft pull request on the remote.

Tortie's own repository works this way. Its history holds commits such as "docs(backlog): 372 starts" and
"docs(backlog): 372 landed".

This splits the design in a plain way. What must last and be decided once goes in git, which is the queue and the claims.
What is said in passing goes between the Torties, which is the notes and the view of a session.

### 9.6 A relay built into Tortie, after Agent Relay

He asked what parts a build of Agent Relay's approach inside Tortie would need. An agent read Agent Relay at v18.17.0
on 30 November 2026, and ran nothing.

Agent Relay has 3 parts. A program runs on each machine for each user. A server named Relaycast sits in the middle and
queues messages. A paid desktop app uploads whole transcripts. It no longer wraps the terminal. For Claude Code it
writes each message into Claude Code's own inbox socket for that session, so an idle session starts a turn. That socket
is named in Claude Code's session registry as `messagingSocketPath`, and Tortie already reads that registry
(`src/main/activity/claude-registry.ts:4`).

Tortie has most of these parts.

| Part of Agent Relay | What Tortie has today | What would be built |
| --- | --- | --- |
| A program on each Mac that knows the sessions | Tortie itself | Nothing |
| A server in the middle that queues messages | None, and "no cloud component" refuses one | Each Tortie's door takes messages for its own sessions. The sender keeps a message and tries again while the other Mac sleeps. |
| Identity and trust | Pairing, with keys for each device and a signature on every request | A client for the door in Tortie for Mac, and the guest scope of section 9.2 |
| A way for a session to send | None. The `tortie` command only opens a folder. | 3 commands that a session can run, e.g. `tortie send`. Tortie knows the caller by the token each session already has. |
| A way to put a message into a session | `say`, which types a person's words into a session | A write to Claude Code's inbox socket, for a message from a paired member. Research 84 refuses this today. |
| A record that a message arrived | None | A small table of what was received and what was shown to the session |
| Guards | None | An attribution line on each message, and a cap of 20 messages in 10 minutes between 2 sessions, as Agent Relay has |
| A list of who is there | The status of each session, and the door's `/v1/sessions` | Rows for the paired Mac's sessions |
| Shared sessions | The door's screen and turns, read live | The view in the client. Nothing is uploaded. |
| Starting an agent on another machine | The door's `/v1/start` | The login for each device, from section 9.2 |

Agent Relay lacks 2 things that several orchestrators on one codebase need.

- **A place that decides.** It has no claim and no lock. Section 9.5 puts the queue and the claims in git.
- **The same way of working on every Mac.** His orchestrator acts as it does because of 3 things on his disk. These
  are 141 memory notes, the Workflow launchers under `scratch/phases` and the records under `scratch/`. A second
  orchestrator has none of them. The launchers and the lasting notes would have to move into the repository.

A relay of this kind crosses 3 of Tortie's written refusals. The first is the single operator of research 49. The
second is research 84's rule that no agent's request makes Tortie send anything into a session. The third is that no
agent can call Tortie today. Each needs his word.

Two risks are specific to this build.

- Claude Code documents messages between sessions as a feature. It does not document the inbox socket as an interface
  for other programs, so a new version could change it. Agent Relay ships on it today.
- Both Macs must be awake with Tortie open for a message to arrive. Agent Relay's server removes that limit, and Tortie
  refuses such a server.

He asked whether this could be an add-on that both people install. It cannot be an add-on in the usual sense. Tortie's
permanent refusals say "No third-party JavaScript, TypeScript, WebAssembly or native code executes in any Tortie
process" and "No marketplace, no store UI, no in-app browse-and-install" (`CLAUDE.md:21-23`). It can be a feature that
ships inside Tortie and that each person turns on for one project.

In that form the sessions would deal only with Tortie, and Tortie would use 2 carriers underneath.

| What a session asks Tortie | What Tortie does underneath |
| --- | --- |
| "Take phase 553 for me." | 1 commit to main that changes the phase file's Status line. The remote refuses the second taker. |
| "Tell the other orchestrator this." | A signed request to the other Tortie's door, which delivers it into that session. |
| "What changed since my last turn?" | It reads its own copy of main and the other Tortie's status, and answers in a few lines. |
| "Who else is here?" | It lists the paired Macs and the status of their sessions. |

The claim still lives in git, so the release reads main and never depends on Tortie. A claim also holds while a Mac
sleeps. Only the live things need both Macs awake.

### 9.7 One description of how a phase runs, kept in the repository

He asked whether a configuration could hold the repository's own rules for running phases, so that phases take the same
shape on every Mac.

Most of it exists. The shape of a build phase is 1 script on his disk, `scratch/phases/build-phase-v2.js`. Its steps
are Spec, Build, Integrate, Preview, Verify, Fix round, Recheck and Commit. A launcher of 76 lines calls that script for
each phase, with the phase's own arguments. The script is not in git, and the launcher names it by a path under his home
folder.

The configuration would be a folder in the repository with 3 things.

| Thing | What it holds | Today |
| --- | --- | --- |
| The shapes | The Workflow scripts for a build phase, a light phase and a commit. Claude Code can call a script saved under `.claude/workflows/` by its name. | On his disk, under `scratch/phases` |
| A short list of the shapes | For each shape, when it applies and what its steps are. Also its limit of 1 fix round, and the rule text that every agent's brief carries | Spread over the launchers and his session's habits |
| The lasting rules | `AGENTS.md`, and the memory notes that are rules | The first is in git. The notes are on his Mac. |

Each phase file would name its shape, e.g. "Shape: build".

Three things make a phase take its shape, from the weakest to the strongest.

| Level | What it does |
| --- | --- |
| 1. The script fixes the order | A Workflow runs its steps as code, so no agent can skip the verifier. |
| 2. The commit carries a record | The committer writes the shape's name, a hash of the folder and each verdict into the phase file. |
| 3. The release checks the record | A train refuses a phase with no record, or with a hash that is not on main. |

Level 3 does not depend on which agent tool ran the phase. That matters, because the tools differ. Claude Code's
Workflow tool runs a script. Antigravity's workflows are files of steps in markdown that a person starts with a slash
command, by its documentation as a search summarised it on 30 November 2026. Such a file asks an agent to follow the
steps, and nothing forces the order.

Tortie would not run this folder. A file that arrives with a `git pull` never starts anything in Tortie, by refusal 8.
The session reads the folder and runs the shapes, as it reads `AGENTS.md` today.

He then asked whether Tortie could keep this as a store for a shared project, so that a person who attaches gets
sessions that know how to behave and what is active elsewhere. It could, as 2 halves.

| Half | What it is | Where it lives | What Tortie does with it |
| --- | --- | --- | --- |
| How to behave | The folder above, which changes rarely | The repository, so both Macs get the same bytes with a history | It shows the folder. It asks each person to accept a new version before that person's sessions use it. It warns when the 2 Macs differ. |
| What is active | Who builds what and what each orchestrator is doing. Also the notes. These change all day. | Main for the claims, and the 2 Torties for the rest | It gives each session a few lines at its start, and the changes at the start of each turn. |

The acceptance already has a form in Tortie. A person confirms a changed configuration by its hash today, out of any
agent's turn (`src/main/config/confirm-record.ts`, and refusal 8 in `CLAUDE.md:28`). The folder needs the same step,
because it is a set of instructions to a person's agents that someone else can push.

Attaching would take 4 steps.

1. He turns on sharing for the project in Tortie.
2. The second person clones the repository, opens it in Tortie and pairs with his Mac.
3. Their Tortie shows the folder and its version, and they accept it once.
4. They start a session. It reads the rule book as Claude Code always does. Tortie adds who else is there and what is
   claimed.

Tortie's Context view already lists each agent's skills, hooks and instructions (`src/shared/context-snapshot.ts:66`).
The folder would show there with a mark that says it comes from the shared project.

Two limits apply. The text that Tortie adds costs context on every turn, so it must hold only what changed. The shapes
are scripts for Claude Code, so a session of another agent tool would get the rules and the state but not the shapes.

### 9.8 Which repository, exactly

He asked whether "the repository" means the project's own repository or a second one that Tortie manages beside it. He
also said that he wants the plainest design. Earlier sections used the word for 3 different places, so this section
names them and then picks one.

```
 runstory on GitHub, the project
   main                   the code, the queue, the product's rule book     people and trains write it
   candidate/ branches    finished phases that wait for a train            committers write them

 a companion repository beside it, which Tortie manages
   main                   who builds what, the next numbers, the phase     each Mac writes it, with a
                          shapes, the lasting notes, the logs, the notes   commit and a push
```

**The pick is the companion repository.** It is the plainest of the 3 places that were weighed for the shared files.

| Place for the shared files | Plain files in a folder | Leaves the product's main alone | Seen and protected on GitHub | Rights apart from the product | New to create |
| --- | --- | --- | --- | --- | --- |
| The project's main (section 9.5) | Yes | No. Each claim moves main under a running train. | Yes | No | Nothing |
| A ref beside main in the project (section 7) | No. It needs git commands that few people use. | Yes | No | No | Nothing |
| **A companion repository** | Yes | Yes | Yes | Yes | 1 small repository |

The whole design is 5 lines.

1. A shared project gets a small companion repository. Tortie creates it and clones it beside the project on each Mac.
   That clone is the shared folder.
2. Everything the orchestrators must agree on is a plain file in the shared folder.
3. Taking something is a commit and a push. The remote accepts the first push and refuses the second. That is the only
   lock.
4. Tortie pulls the folder and tells each session what changed.
5. The project's own repository is not touched. Only his release pushes its main.

One test says what goes where. A thing that changes when the product changes lives in the project, e.g. `AGENTS.md`. A
thing that changes when the way of working changes lives in the companion repository, e.g. a phase's launcher. That line
exists today. The first kind is in git. The second kind sits under `scratch/` and in memory on his Mac. The companion
repository is that second half, shared.

This removes 4 things from earlier sections.

- Section 7's ref and its unusual git commands. The mechanism is the same refused push, made with ordinary commits.
- Section 9.5's claims on main, and with them the change to the release.
- Section 9.6's need for a session to call Tortie, and for Tortie to put a note into a session. A note is a file. A
  session reads the folder, and a wait on the folder ends when a note arrives.
- The split of the test accounts and of the spending. A hold becomes a file, and a purchase becomes a line.

| Who | What they do with the folder |
| --- | --- |
| Tortie | It creates the companion repository on his word and clones it into a folder that the project's git ignores. It pulls on a timer, and at once when the paired Tortie says it pushed. It shows the folder and gives each session what changed. |
| A session | It reads plain files. For the few writes that must be refused, it runs 1 small command that lives in the folder itself. That command works from a plain terminal with no Tortie. |
| The release | It reads who is ready from the folder and writes 1 line there at each stage. It still runs only on his Mac. |

The door between the Torties is then small. It carries the word "pull now" and the view of a session. A Mac that was
asleep loses nothing, because it pulls when it wakes.

**Where the companion repository's hub lives is only an address.** He asked whether the 2 Torties could connect to it
directly, with no host such as GitHub. They can. Git needs one copy that every member pushes to, and that copy can sit
on any machine. The race test of section 7.2 used a bare repository on a disk, with no GitHub in it.

| Where the hub copy sits | How the second Mac reaches it | What is gained | What is lost |
| --- | --- | --- | --- |
| On GitHub | Ordinary git | It is always on. Tortie needs no new way to carry git. | 1 more repository to create, and rights to give |
| On his Mac, reached by ssh over Tailscale | Ordinary git over ssh, with a key that can only run git on that 1 repository | No outside host. No new Tortie code. | The second Mac can take nothing while his Mac sleeps. It needs a shared Tailscale machine and Remote Login. |
| On his Mac, reached through Tortie's door | 2 new routes on the door, one to pull and one to push | No outside host and no ssh. Pairing is the access, so attaching is 1 step. | The same sleep limit. The routes are new work, and the door's size limits were set for a phone. |

The files and the lock are the same in all 3 rows. Moving the hub later is 1 git command and a push. A hub on a Mac
that stays on has no sleep limit.

There must be 1 hub. Two Torties that each kept a copy and synced both ways could each accept a claim while apart, and
nothing would refuse the second.

**Pairing 2 Macs on 2 networks.** He asked how a Mac on another network would pair. It would pair as the iPhone does
today, and the phone already does it from any network.

The hub Mac publishes its door to the internet through Tailscale's Funnel, at a public name of the form
`<mac>.<tailnet>.ts.net` on port 8443 or 10000 (`src/shared/ipc/pocket.ts:238`). The other device "never joins the
tailnet" (`src/main/pocket/pairing.ts:66`). It needs only an internet connection.

1. He presses Pair a Mac. His Tortie opens a window of 3 minutes and shows a code as text. The code holds 5 things,
   e.g. the door's public name and a secret for this one window (`src/main/pocket/pairing.ts:59-68`).
2. He sends the text to the second person by any means. They paste it into their Tortie. The iPhone app scans the same
   code as a picture, and it takes a paste too.
3. Their Tortie makes its own keys and calls his Mac's public name.
4. Both screens show the same 6 groups of 4 characters, and the 2 people compare them.
5. He presses Allow on his Mac.

The code can travel over a chat because it holds no lasting credential. A person who caught it would still have to
pass the comparison and his Allow inside the 3 minutes.

Section 9.10 replaces the 3 minutes with an invite that lasts 24 hours, and it changes how the 2 people compare.

| Who | What they need |
| --- | --- |
| He, on the hub Mac | Tailscale, signed in as an admin of his own tailnet. Funnel is approved once and incoming connections are allowed. He has all of it if his phone pairs today. |
| The second person | An internet connection |

One direction is enough for the shared folder. Their Mac always calls his, to push and to pull. To hear "pull now" it
holds a request open, as the phone does for the screen today.

Seeing their screen from his Mac is the other direction. Their Mac would publish its own door and he would pair with
it, which needs Tailscale on their side too. Sending their screen up the connection they already hold is a second way,
and it is not designed.

Tailscale's servers carry the bytes between the 2 Macs. They cannot read them, because the door's own encryption runs
from one Mac to the other. No outside host holds the state, and one outside service relays it.

Two things are not known. The round trip through Funnel was never measured. Funnel's limits on traffic were not checked
against the size of a first clone.

He said the third row is the ideal, which is shared state that Tortie manages with git and no outside host. The build
for that row has 20 parts. 9 are new, 7 extend something that exists and 4 do not change.

| Part | Kind | What it stands on |
| --- | --- | --- |
| Shared projects, which knows the members and the hub | New | 1 more table in the manifest |
| Hub copy, which accepts a push only on top of its tip | New | The git service |
| Door routes for git | Extends | `src/main/pocket/door/table.ts`. Its largest body today is 131,072 bytes. |
| Door client, so a Mac pairs with a Mac | New | The test client `build/p316/node-phone.mjs` |
| Guest scope, so a device has its own limits | Extends | `src/main/pocket/pairing.ts` |
| Sync, which pulls and pushes the folder | New | The git service and the file watcher |
| Acceptance of a changed rule by its hash | Extends | `src/main/config/confirm-record.ts` |
| The Sharing settings, the rows, the accept sheet and the other screen | New and extends | The Phone section, `SessionDock.tsx` and `AttentionOverlay.tsx` |
| The shared folder and its 1 command | New | Plain git |

The folder has 2 halves. The state half holds the claims and the notes, and it moves freely. The rules half holds the
phase scripts and the lasting notes. It moves on a Mac only when that Mac's person accepts the change, because a script
from another person would be run by the orchestrator there.

Tortie never puts another person's words into a session in this design. It writes a file into the folder and names the
files that changed. The session reads them. That keeps research 84's rule whole.

Section 9.10 adds 1 case, which is a person who types into the other person's session by hand. No agent's request
causes it, so research 84's rule still holds.

The order has 5 steps. Step 1 is the folder and its command in plain git, with the hub at any git address, and it needs
no change to Tortie. Step 2 lets Tortie know a shared project and keep the folder pulled. Step 3 adds the pairing
between 2 Macs and moves the hub inside Tortie. Step 4 adds the acceptance. Step 5 adds the other person's screen.

It has 3 costs.

- With the hub on GitHub it is 1 more repository for each shared project, and each person needs rights to it.
- The rules sit in 2 places, and the test above decides which.
- Several agents on one Mac write to one clone, so the command must take a local turn before it commits. That part is
  not designed.

### 9.9 A setup that copies itself

He asked for the full design, and for the setup to happen by itself when he lets a person pair for one project. He
asked that it be "super dead simple". He also asked whether Tortie could handle all of it.

Each person does 3 things once, and Tortie does the rest.

| He, once | The second person, once | Tortie |
| --- | --- | --- |
| Shares the project | Pastes the invite | Clones the project and brings the shared folder |
| Sends the invite | Signs in where Tortie asks | Hands over the keys he chose and lists what is missing |
| Presses Allow | Accepts the rules | Starts their orchestrator as his starts, and keeps the 2 Macs in step |

The invite is 1 text. It holds the pairing code of section 9.8 and the project's git address.

Tortie cannot handle all of it. A second Mac needs 8 things, and Tortie can carry 5 of them.

| What the second Mac needs | How it gets there | Who acts |
| --- | --- | --- |
| The project's code | Tortie clones it. Tortie clones a project today (`src/main/projects/clone.ts`). | Tortie |
| The shared folder | Through the pairing | Tortie |
| The rules, the phase scripts and the lasting notes | They are in the shared folder. The project's rule book gets 1 line that points there. | The person accepts once, and again at each change |
| How to start the orchestrator | A short profile in the rules names the model and the permission mode | The person confirms it once |
| The keys a builder needs | Through the pairing, into the other Tortie's sealed store. Sessions get them as environment. | He chooses which keys, once |
| Sign-ins, e.g. Claude and GitHub | In a browser on that Mac | Only that person |
| Tools, e.g. Go 1.26 and Node 22 | The rules hold a setup list. The person's first session checks the Mac against it and installs what is missing. | That person's agent, with their yes |
| Access to the project on GitHub | He adds their account | He |

Three limits shape this.

- **Tortie runs nothing from the folder.** Refusal 8 says a person confirms what runs. So the check against the setup
  list is run by the person's own session, and Tortie only shows the result.
- **The profile turns a safeguard off.** His orchestrator ran with permission prompts off on all 10,320 records of its
  transcript. Tortie already keeps such a launch setting sealed and confirmed by the person, and the profile uses that.
- **The key hand-over is new ground.** Tortie's sealed store holds only sign-ins today
  (`src/main/credentials/vault.ts`). runstory keeps 36 key names in 1 file, and nothing says which of them a builder
  needs. Until this is built, he gives keys by hand.

The 2 Macs stay in step because each difference has one place where it is noticed.

| What can drift | How it is noticed | What happens |
| --- | --- | --- |
| A rule or a phase script | The rules half has a new version | The other person gets an accept prompt. Their sessions keep the old copy until then. |
| A tool version | The setup list changed, or a session's check failed | Their row names the tool |
| A key he replaced | He changed it in Tortie | Tortie asks him whether to send the new one |
| Claude Code's own version | Each Tortie writes its version into its member file | Both rows show the 2 versions when they differ |
| The project's code | Git | Nothing. Each phase starts from main. |

This adds 5 parts to the build of section 9.8, e.g. the invite and the setup sheet. The build then has 25 parts. 12 are new, 9 extend something that exists and 4 do not change. The
setup is step 5 of 6 in the order. Until then a second person sets up their Mac by hand from the setup list.

### 9.10 Shared Projects, after his asks of 1 December

He asked or decided 11 things on 1 December 2026, after he saw mock screens of section 9.9.

- He asked for an invite that lasts 24 hours or until he cancels it, because joining depends on another person.
- He asked to see the other person's sessions of the shared project, and to interact with them as a phone does. He
  named the 2 levels Read, and Read and write.
- He asked for the whole journey to be 10 times simpler, with as little text as it needs.
- He asked for more detail on the setup sheets about what is happening.
- He asked that it work only for Claude Code sessions, and that an icon say so.
- He named the feature Shared Projects.
- He decided that the link opens Tortie directly, and never through a website.
- He decided that the link is enough to join. He compares no code and presses no Allow after he sends it.
- He decided to build 2 flavors. The first connects to another Mac and uses its sessions. The second is the
  orchestrator mode of sections 9.8 and 9.9.
- He decided that no key goes with the link. The builder keys go when he presses Send keys on the notice that names
  the Mac that joined.
- He decided that a paired Mac gets 4 of the phone's 8 writes. It never starts, ends, removes or renames a session on
  the other Mac.

**The 2 flavors.** The project stays the unit in both, because he named the feature Shared Projects.

| | Sessions | Orchestrator |
| --- | --- | --- |
| What the other Mac gets | His Claude Code sessions of 1 project, to read. Write is his switch. | The same, and the shared folder of section 9.8. It also gets the code. It gets the builder keys when he presses Send keys. |
| What the other Mac runs | Nothing | Its own orchestrator |
| Who reads whom | The other Mac reads his | Each Mac reads the other's |
| What the other Mac holds of the project | Nothing. The tab has no folder. | A clone, and a clone of the shared folder |
| What Tortie must build | The link, a client for the door on the Mac, and routes for each device | All of Sessions, and the parts of sections 9.8 and 9.9 |

Sessions needs no shared record, no hub copy and no setup. The second Mac calls his door as the phone does, so the
direction that exists today is the only one it uses. For the second person to share back, they share a project the same
way, and their Mac then needs Tailscale.

Orchestrator stands on Sessions. It adds the shared folder and the setup. It also adds the way back, so that his Mac
can show the second Mac's sessions.

So the order of section 10 changes for Tortie. Sessions is step 4 there, with a write level, and it can ship first.
Step 1 for runstory does not change, because it needs no Tortie.

**The invite.** The phone's pairing window lasts 3 minutes and takes 1 device
(`src/main/pocket/pairing.ts:1263`). Its own comment says that a longer window is owed, because a public name took
about 8 minutes to resolve the first time (`src/main/pocket/pairing.ts:1257-1261`). A window of 3 minutes fits 1 person
who holds both devices. It does not fit 2 people in 2 places.

An invite is a second kind of window, for a Mac only. The phone's window does not change.

| | The phone's window | An invite for a Mac |
| --- | --- | --- |
| How long it lasts | 3 minutes | 24 hours, or until he cancels it |
| How many devices it takes | 1 | 1. The first Mac that opens the link joins, and the link is then dead. |
| Who lets the device in | He compares 6 groups by eye and presses Allow | The link does. His share is the Allow, given ahead of time for 1 Mac. |
| What he sees | The Allow sheet | A notice that names the Mac that joined, with a Remove button |

This changes a rule that Tortie holds today. The pairing code is written so that "there is no bearer token", and a
device that presents and is never allowed "has reached nothing" (`src/main/pocket/pairing.ts:33-37`). An invite is a
bearer for 1 use.

The change stays narrow in 4 ways.

- The secret in the link is spent at the first join. After that the Mac signs each request with its own keys, as a
  phone does, so no lasting secret is ever in a link.
- A link never gives Read and write. Each Mac starts on Read.
- The link is a `tortie://` link, so no browser and no website sees it.
- He can cancel the invite, and he can remove the Mac.

**No key goes with the link.** A key cannot be taken back, and Remove does not change that. So he decided on 1
December 2026 that the builder keys go only when he presses Send keys. The button is on the notice that names the Mac
that joined, so he has seen which Mac it is. A Mac that joined by mistake holds no key.

This has 1 cost. The second Mac's setup waits at its Keys row until he presses the button. So he must be at his Mac
once after the join, and a Mac that is only switched on is not enough.

The notice then has 2 buttons on Orchestrator, Send keys and Remove. Tortie's notice carries 1 button today
(`src/renderer/app/Toasts.tsx:142-151`), so the second button is new. Settings holds the same 2 buttons for a notice
that he closed.

It has 2 costs.

- The first Mac that opens the link joins. That can be a Mac he did not mean, e.g. when the link sits in a group chat.
  On Sessions that Mac reads his Claude Code sessions of the project, with what they print.
- While an invite is open, the door answers 1 unsigned route to a device it has not allowed. That route is
  `POST /pair`, and it reads 4,096 bytes at most (`src/main/pocket/route-ledger.ts:64`). An invite keeps it open for 24
  hours and not for 3 minutes.

**Opening the invite.** He asked where and how the second person opens the link. The Mac app opens no links of its
own kind today. Its packaging settings name no link scheme (`electron-builder.yml`), and nothing under `src/main`
listens for one.

He decided it on 1 December 2026. The link opens Tortie directly, or the second person opens it inside Tortie. It
never goes through Tortie's website. He named VS Code's own links as the model, so its source was read at commit
`e3d4468e` of `microsoft/vscode`.

| What VS Code does with a `vscode://` link | Where |
| --- | --- |
| The Mac build names the link scheme in the app's own description, so the Mac knows which app opens such a link | `build/lib/electron.ts:246-249` |
| The Mac hands the link to the app as an `open-url` event. Links that come before the app is ready are kept. | `src/mainImpl.ts:627-642` |
| The app passes each link to 1 service. A link that comes before a window is ready waits, and it is tried again every 500 ms, 10 times at most. | `src/vs/platform/url/electron-main/electronUrlListener.ts:61-130` |
| The service asks each handler in turn, and the first that takes the link wins | `src/vs/platform/url/common/urlService.ts:20-22` |
| It asks the person before it acts on a link from outside, e.g. "An external application wants to open" a folder | `src/vs/code/electron-main/app.ts:972-983` |
| A person can also open a link from inside the app, with the command "Open URL" | `src/vs/workbench/contrib/url/browser/url.contribution.ts:26-53` |

Tortie takes the same 4 parts.

- **The scheme.** The packaging settings name `tortie` as a link scheme. That is 1 key beside the folder types that
  `electron-builder.yml` already declares under `extendInfo`.
- **The event.** The main process listens for `open-url` from its first moment, and it keeps a link until a window is
  ready.
- **The ask.** A `tortie://join` link only opens the join sheet. The sheet shows the project, the Mac the invite
  points at and the folder. Nothing is sent to that Mac until the person presses Join, because any web page can fire
  such a link.
- **The second way.** Join a Shared Project in the plus menu opens the same sheet with an empty field, and the person
  pastes the link.

It has 2 limits. Some chat apps do not make a link of this kind clickable, and which ones was not tested. A click does
nothing on a Mac with no Tortie, so the second person installs Tortie first.

**The other person's sessions.** The door has 6 reads and 8 writes today (`src/main/pocket/route-ledger.ts:65-78`). A
paired Mac gets them in 2 levels, and only for the sessions of the shared project. A phone reaches every project.

| Level | Routes | Who sets it |
| --- | --- | --- |
| Read | The 6 reads, e.g. `/v1/screen` | It comes with the link |
| Read and write | The 6 reads, and 4 of the writes: `choose`, `say`, `keys`, `paste` | The session's owner, on their own Mac, after the other Mac joined. A link never gives it. |
| Not offered | The other 4 writes: `start`, `end`, `remove`, `rename` | Nobody |

A session of the other Mac opens in the work area as a local session does. Its header carries the badge that Tortie
draws for a machine today (`src/renderer/app/TerminalRegion.tsx:134`).

Research 84's rule says that no agent's request makes Tortie send anything into a session. A person who types by hand
is not an agent's request, and a phone already does it. Notes between orchestrators stay files.

**Only Claude Code sessions.** He asked whether this should work only for Claude Code sessions. It should, for 2
reasons.

- The phase scripts of section 9.7 are Claude Code Workflows. An orchestrator of another agent could not run the shared
  rules.
- Read and write on a shell session would be a shell on the other person's Mac.

Nothing in the door needs Claude Code, because the door reads any session today. So this is a rule that Tortie
applies, from the agent it already records for each session. A shell session, or another agent's session, stays on its
own Mac. The folder's 1 command still works from any terminal.

The Claude Code glyph says so in 4 places, e.g. on the share sheet and on the Settings page. In the session list, each
of a person's own shared sessions carries a small shared mark, and a shell session carries none.

It has 3 limits.

- **A session cannot tell who wrote to it.** A person who may write to an orchestrator can do what it can do, e.g.
  start a release. Tortie shows the name and the time in the session's header, on the owner's Mac.
- **The direction.** The second Mac calls his, and his never calls theirs. Sessions uses only that direction. On
  Orchestrator his Mac can show their session only if their Mac sends its screen up the connection it already holds,
  and takes his keys down it. That path is new work. The other way is a door on their Mac, which needs Tailscale there
  too.
- **The delay.** The round trip through Funnel was never measured, and a live screen makes it matter.

**Fewer steps.** The mock screens were drawn 3 times from the renderer at `c97649d9`, and the words on them were
counted by a script. They are not in this repository.

| | First drawing | Third drawing, Sessions | Third drawing, Orchestrator |
| --- | --- | --- | --- |
| Sheets to set up 2 Macs | 8 | 3 | 4 |
| Words on those sheets | 843 | 86 | 146 |
| What he does | 3 things | He shares and sends the link | He chooses Orchestrator, then shares and sends the link |
| What the second person does | 3 things | Opens the link and presses Join | Opens the link, presses Join, then presses Start |

**Status on the setup sheets.** The sheets carry status rows, drawn with the steps card of the Phone page
(`src/renderer/settings/phone-section.css`). A row is done, running or next. The running row says how far it is, e.g.
"cloning, 62%". The first Mac's session list says what the second Mac is doing while it sets up.

| Before | Now |
| --- | --- |
| A sheet that lists what is shared, and then a sheet with the invite | 1 sheet with the flavor, 1 or 2 status rows and the link |
| A menu item and a box where the second person pastes the invite | The second person opens the link, and Tortie shows the join sheet |
| A code to compare, an Allow sheet and a key picker | Nothing. A notice names the Mac that joined, with a Remove button. On Orchestrator it also has a Send keys button. |
| A setup sheet, a rules sheet and a start sheet | Sessions has none. Orchestrator has 1 sheet with 6 status rows and 1 Start. |
| 3 new sections in the session list | Sessions has 1, which names each Mac that joined. Orchestrator has 2. |
| A page in Settings with 5 cards | A page with 2 cards |

On Orchestrator 2 steps stay.

- The line that says the orchestrator starts without permission prompts stays on the setup sheet. It is the 1 choice
  on the second Mac that can do damage.
- The accept of a changed rule stays, because a rule is code that the second person's sessions run. Start accepts the
  first version by its hash, as section 9.8 says. The sheet shows the version's number and a Review button.

This adds 3 parts to the build of section 9.9.

- The invite, which extends the pairing window.
- The link scheme and its listener, which are new.
- The path for the second Mac's screen and for his keys, which is new.

The build then has 28 parts. 14 are new, 10 extend something that exists and 4 do not change. Sessions needs only some
of them, e.g. the door client and the guest scope. Which parts Sessions needs was not counted one by one.

---

## 10. Order

Each step is useful by itself. Step 1 alone gives both kinds of parallel work.

Section 9.10 changes this order for Tortie. He decided on 1 December 2026 to build 2 flavors. Sessions is step 4 below
with a write level, and it can ship first, because it needs no shared record. Orchestrator is the other Tortie steps.

| Step | Repository | What it adds | What he can do after it |
| --- | --- | --- | --- |
| 0 | A scratch repository on GitHub | A trial of the ref. It measures the time of a take and confirms that no CI run starts. | He knows whether a ref or a branch is the place. |
| 1 | runstory | The shared record's script. Every file in section 7.1 except the 2 locks moves into the record. The release lock is copied there at each stage. | A second member builds phases on its own machine and login. His trains release them. |
| 2 | Tortie | Tortie reads the record and shows the rows. It writes the 4 gestures. | He sees each member and is shown what needs him. |
| 3 | runstory | The release lock and the dev lock are taken in the record. Approvals are signed. | Either member releases. |
| 4 | Tortie | A client for the door on the Mac, and a set of routes for each device, so that this device can only read. | He looks at the second member's session. |
| 5 | Tortie and runstory | The 2 usage numbers in each member's file. | Each orchestrator sees who has usage left. |

Step 2 would be Tortie's Phase 376, which is the next free number. Steps 4 and 5 would follow as their own phases.

---

## 11. What was refuted

| Assumption | What the evidence shows |
| --- | --- |
| The orchestrator runs on `/loop`. | It made 0 calls of the wake timer. Task notices and his messages start its turns. |
| The backlog is not shared. | It is on main. The claim and the next number are what is not shared. |
| Tortie has to carry messages between orchestrators. | Research 84 refuses that, and a background command does it with what the session already has. |
| Two orchestrators can talk through Claude Code. | Only inside 1 account, by its documentation. |
| The release lock is an atomic lock today. | It is a read followed by a write. That is safe only with 1 train on 1 disk. |
| A login can name a member. | The live session ran under 4 logins. |
| Sharing a session needs a cloud component. | The door reads a session between 2 paired devices with no server of Tortie's. |

---

## 12. What is not settled

1. **This design's ref was not pushed to GitHub.** The test used a local bare repository. Reading settled 2 of the 3
   facts that were open. GitHub accepts a ref outside branches and tags, and `git ls-remote` on 30 November 2026 showed
   such refs on 3 public repositories, e.g. `refs/notes/amlog` on `git/git`. A push to the record starts no CI run,
   because GitHub reads workflow files from the pushed commit and the record's commits hold none. The time of a take is
   still not measured.
2. **A ref that is not a branch cannot be protected.** GitHub's documentation gives a ruleset's target as a branch, a tag
   or a push rule. Anyone with push rights could overwrite the record by force. A branch or a second repository removes
   this.
3. **The record's growth is an estimate.** The session's counts suggest about 180 writes a day for each member, so 2
   members would add about 130,000 small commits a year. No pruning is designed.
4. **The move of the live session is not tested.** Five Workflows are running now, and their prompts name local files.
   Section 7.3 keeps local copies for them.
5. **The wait for a note is not measured.** It is at most 60 seconds plus the turn that is running.
6. **The second machine's needs are not tested.** Section 7.7 lists them from reading the scripts.
7. **A train cannot change machines.** Its checkpoint records stay on the disk of the member that started it. Only that
   member can resume it. `trains/<n>.json` lets another member read what it put into production.
8. **The door has no client on the Mac, and its routes are not set for each device.** Step 4 would build both. The
   watched Mac needs Tailscale's Funnel. The round trip through Funnel was never measured
   (`docs/research/139-a-live-session-on-the-phone.md:451`).
9. **Signing is not designed in detail.** Git can sign a commit with the ssh key a person already uses. The check of that
   signature against the member's file is step 3's work.
10. **The database store is a sketch.** Section 9.1 names its 2 tables and what changes. Nothing was built, and how fast
    a live update reaches a script is not measured.
11. **The path for the second Mac's screen is not designed.** Section 9.10 says their Mac sends its screen up the
    connection it holds. Nothing was built, and the delay is not measured.
12. **A session cannot tell who wrote to it.** Section 9.10 shows the name in the header. Nothing tells the agent in the
    session, so its rules cannot treat 2 people's words differently.
13. **An invite keeps 1 route open to strangers for 24 hours.** Section 9.10 names the route. Its limits were set for a
    window of 3 minutes, and they were not checked against 24 hours.
14. **A link that lets a Mac in by itself is new for Tortie.** Section 9.10 names the rule it changes and the 4 ways it
    stays narrow. How a Mac that joined by mistake is found fast enough is not tested. The notice is the only check.
15. **Which chat apps make a `tortie://` link clickable is not tested.** Paste into Tortie is the way that always
    works.

---

## 13. Questions for him

1. Can a Tortie project have more than 1 person? Every Tortie step waits on this. Recommended: yes, for a project he
   marks as shared, and off for every other project.
2. Where does the shared record live? Section 9.8 gives the latest answer, which is a companion repository. Section
   9.1 compares the other stores. Recommended: a small database of its own, if he
   accepts 1 new project and 1 new key on each Mac, because nothing is polled and a take is a plain insert. If nothing
   new may be added, a ref on the same remote after step 0 passes.
3. Who releases at first? Recommended: only his member, until step 3.
4. Whose words can approve spending and a release? Recommended: his alone, until he names another person in
   `approvals/`.
5. Is the day's spending authority 1 amount across members, or 1 for each person? Recommended: 1 amount across members.
6. Do the members share the test accounts through holds, or does the second member get its own set? Recommended: share
   them first, and add accounts if the holds make verifiers wait.
7. Who may free a stuck hold? Recommended: either person, by a confirmed gesture, after asking the holder. Never a
   timer.
8. May Tortie push to the project's remote on a person's gesture? This is a new kind of write for Tortie. Recommended:
   yes, for the 4 gestures in section 7.8 and nothing else.
9. May Tortie publish the 2 usage numbers of a login into the member's file? Recommended: yes at step 5, and only for a
   project he marks.
10. Does he want to look at the second member's session through the door? He answered on 1 December 2026. He wants to
    read it and to write to it, as a phone does. Section 9.10 has the design, and questions 15 and 16 follow from it.
11. Does runstory's step 1 go first? Recommended: yes, because it gives a second builder with no change to Tortie.
12. May this document be committed to Tortie's public repository as written? Default: it stays uncommitted until he
    says.
13. Where does the work start? Recommended: with the companion repository of section 9.8, because it is ordinary git
    with ordinary files and it leaves the product's main alone. The trial of section 9.2 costs nothing and can run
    beside it.
14. May a paired device belong to a person who is not the Mac's owner? Section 9.2 waits on this. Recommended: yes, for
    a device he marks as a guest, with its own routes and its own login. It sees only the sessions it started.
15. Who may write to whose sessions at first? Recommended: nobody. A link never gives Read and write. Each person
    switches it on for a Mac after it joined, and can switch it off at any time.
16. May a paired Mac start or end a session on the other Mac? He answered on 1 December 2026. It may not. The 4 routes
    that start, end, remove and rename stay out, because they change the other person's list and spend their plan.
17. May an invite work with no code? He answered on 1 December 2026. The link is enough to join, and he presses no
    Allow. Section 9.10 has the design and its costs.
18. Do the builder keys go with the link on Orchestrator? He answered on 1 December 2026. No key goes with the link.
    He presses Send keys on the join notice, after he sees which Mac joined. Section 9.10 has it.
19. Is the unit of Sessions a project or a whole Mac? Recommended: a project, because he named the feature Shared
    Projects and it is the smaller grant.
---

## 14. Evidence

**Tortie, at `c97649d9`.**

| Claim | Where |
| --- | --- |
| Sessions live in a private tmux server that outlives the app | `src/main/tmux/supervisor.ts`, `src/main/sessions/core.ts` |
| Tortie reads Claude transcripts for Catch Me Up and leaves out subagent turns | `src/main/overview/keep-map.json:50`, `src/main/activity/hooks.ts:117` |
| Tortie reads no Workflow state | Not found in `src/` |
| Tortie makes 1 kind of outbound request of its own | `src/main/usage/transport.ts:2` |
| The usage meter holds a five hour and a seven day window | `src/shared/usage.ts:164-178` |
| The door's route table | `src/main/pocket/door/table.ts:133-147` |
| The door is published through Tailscale's Funnel | `src/main/pocket/funnel.ts:9` |
| Remote machines are reached by plain ssh | `src/main/machines/`, `docs/research/51-remote-machines.md:23` |
| The same repository on another machine is matched by its git remote, once | `src/main/machines/project-counterpart.ts:1-25` |
| The `tortie` command only opens a folder | `src/main/shell/shim.ts` |
| A folder that arrives by `git pull` never names what Tortie runs | `src/shared/arch.ts:22-35` |
| Design documents go in `docs/research/` | `CLAUDE.md:81` |

**runstory, at `5f51f403`.**

| Claim | Where |
| --- | --- |
| `scratch/` is ignored by git | `.gitignore:17` |
| The first claim is created with `wx` | `scripts/claim.mjs:130` |
| The lock is taken by a read and then a write | `scripts/release.mjs:1207`, `scripts/release.mjs:1281` |
| The release script calls 3 signed in command line tools | A search of `scripts/release.mjs` and `scripts/release/` for the commands they start |
| "Tortie never automatically ends, suspends or kills a session" | Tortie's `docs/BACKLOG.md:32434` |
| The 20 checkpoints | `scripts/release/checkpoints.mjs:11-32` |
| The day's authority sums release purchases | `scripts/release/money.mjs:24` |
| "One Claude background session is the coordinator." | `docs/agents/issue-waves-operations.md:5` |
| "One session writes `docs/BACKLOG.md` at a time." | `docs/agents/issue-waves-operations.md:1019` |
| "The waves need this machine to run." | `docs/agents/issue-waves-operations.md:1231` |
| A second author queued Phase 552 | Commit `28e79a9ad` on origin/main, 30 November 2026 |
| The product already uses a hosted Postgres client | `plane/package.json` on origin/main |

**The transcript.** Session `a7ca059e`, read on 30 November 2026 between 16:40Z and 17:00Z while it was live. Every count
in section 4 comes from one script's passes over it. The counts of executed commands include a few lookalikes, e.g. a
`ps` that searched for "make release".

**The race test.** 2 clones and 1 bare repository in the session's scratch folder, 200 races, on 30 November 2026.

**Pages read on 30 November 2026**, all under `code.claude.com/docs/en/`:

- `remote-control.md`
- `cross-session-messaging.md`
- `agent-teams.md`
- `share-sessions.md`
- `hooks.md`
- `sessions.md`
- `workflows.md`

GitHub's pages on rulesets, on git refs in its REST API and on the events that start a workflow were also read. No page
says in so many words whether a push to a ref outside branches and tags starts a run. The pages do say that GitHub reads
workflow files from the commit of the event.

**The two surveys of 30 November 2026.** One agent read about 40 projects for section 9.4. A second read the
documentation of 9 kinds of store for section 9.1. Neither ran or installed anything, so every claim about those
projects is from their own pages on that day.
