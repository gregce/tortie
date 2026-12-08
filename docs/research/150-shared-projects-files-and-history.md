# 150. Shared Projects, Sessions: the shared project's files and git history on the joining Mac

Research 150, for Phase 382. Written 7 December 2026 against the worktree `wt-p382` at `feec9c0e` (origin/main: 0.123.0
plus Phase 381, unreleased), with git 2.50.1 (Apple Git-155), Electron 45.3.4 and node 22.23.1. The parent is the same
commit, built in `wt-p382-parent`. This is the research lane's write step: two investigators (the owner's door and the
joining Mac's face), one adversary each, then this document, which binds what stood and refuses what fell.
`build/p382/SPEC.md` is built on it. `CLAUDE.md`, `docs/BACKLOG.md` "## Phase 382" (his two rulings among it) and
`docs/method/` win over it; research 148 (the invite and the link), research 149 (a joining Mac and its phone) and
Phases 377 to 381 (the device scope, the joins, Orchestrator, every agent, shells, the phone's joins) bound what a
joining Mac may do at all.

**Who worked on it.** An OWNER investigator, who drove the parent's shipping door with a copy of the hostile client,
measured what git shows and what git runs on scratch repositories, raced a link swap against a read, and prototyped
five read routes in a scratch copy of `src/` behind the shipping door process, verifier and peer handler; its
adversary, who attacked that prototype with marker programs, a folder swap, a renamed secret and a large index. A
JOINING investigator, who read the project-on-another-machine face this phase reuses and ran its planner, the link
parser and the markdown resolver over shared-tab inputs; its adversary, who ran the 0.123.0 link parser and joins-store
reader, the door's line gate, git's object names and hooks, and the store's scope reader against the design. Then the
spec step, which recorded the parent's door answering a joined Mac, a phone and every frozen request (section 6).

**The evidence boundary.** No role opened his keychain, `~/.ssh`, `~/.claude`, `~/.codex`, `~/.gemini`, a credential,
a conversation store, his live Tortie profile or a crash report. No role touched his Tortie, his tmux server or his
Tailscale; nothing named `-L gmux`. No role launched Electron. Every door was a shipping door in a test process on
127.0.0.1 behind a PROXY v2 forwarder of the role's own; every repository was a scratch repository the role made (one a
`--no-local` clone of the parent's tree with `node_modules` cloned in, for size). His histories read `743164
1796668116` and `23166 1790702242` before and after every run of every role.

**How a claim is marked.**

- **RAN**: measured on 7 December 2026, with the run's numbers and the load beside them.
- **SOURCE**: read in the tree at `feec9c0e`.
- **INFERRED**: reasoned from the above, not run.

Each claim says whether its attack left it **STANDING** or made it **FALL**. What fell is refused here and in the spec.

## 1. What he asked

On 7 December 2026: "if a project is shared (not orchestrator mode), would it be possible to virtualize and show the
file system and git history for it (which is currently blank and empty as the joiner?)". Asked two questions, he ruled:
(1) the owner opts in on the share sheet with a **Files and history** choice, **on by default**, named in the link's
line, and a link or Mac shared before this phase keeps sessions alone until shared again; (2) the joining Mac sees
**what git shows**: tracked files and untracked files git does not ignore; an ignored file and `.git` itself are never
served.

## 2. The answer first

The owner's door gains five read routes in its PEER table (`tree`, `file`, `changes`, `log`, `commit`), reached only by
a device whose stored scope holds all five, which only a Sessions link made with the box writes; a phone, an
Orchestrator Mac, a link without the box and every Mac joined before this phase reach none of them, and the parent's
own reader of such a scope reads it whole and serves it its sessions alone, never wider. Every read is held to the
shared folder by its real path opened through no link, proved by device and inode before git runs and again after the
bytes are read, and to what git shows by git's own literal listing compared byte for byte; git runs with every program
the repository can name switched off and with no lazy fetch, and nothing is ever answered from `git diff` of the
working tree. The joining Mac reuses the project-on-another-machine face through ONE seam in main (the seven `machines:*`
reads ask the shared id first and go to the owner's door), on a line that yields to the window, refreshed while the
tab is open by one `changes` read on the list's 3 s tick, and writes nothing of the owner's to its own disk. The phone
is answered byte for byte as before.

## 3. The owner's door

### 3.1 What the parent does

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| O1 | At `feec9c0e` the owner's door answers a joined Sessions Mac, a phone and an Orchestrator Mac `404` with no body for every file or git ask (`/v1/tree`, `/v1/file?path=README.md`, `/v1/file?path=.env`, `/v1/files`, `/v1/log`, `/v1/graph`, `/v1/commit`, `/v1/changes`, `/v1/diff`, `/v1/fs/readDir`, `/v1/git/log`, a trailing slash, an upper-case path, a dot-dot path, and `POST /v1/file`); the door process refuses each itself, word `route`, before main is told: forwarded 0, main asked 0. | RAN (owner investigator, 54 asks, 30.9 s at load 5.5; the spec step's recorder, 56 asks by a joined Mac through the shipping client, three runs, exit 0, load 3.4 to 6) | STANDING |
| O2 | At the parent a Sessions Mac and a phone that ask the existing peer routes (`pull`, `hold`, `propose`) reach main and are refused `404` by the peer handler, because their stored scope holds no peer route; an Orchestrator Mac's `pull` answers the hub's tree (330 B), never a project file. No route serves project files to anybody today. | RAN | STANDING (not re-run by the adversary; nothing it ran contradicts it) |

### 3.2 What git shows, and how a read is held to it

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| O3 | Git's own listing is a safe gate when its answer must name the asked spelling byte for byte: `git ls-files -z --cached --others --exclude-standard -- ':(literal)P'` answers `README.MD`, `.ENV`, NFD names and `./README.md` absent or respelled, even with `core.ignorecase=true`; `.env`, `build/`, `sub/x.log`, `key.secret`, `nested/n.txt`, `vendor/sub/s.txt`, a FIFO, `.git/*` and a glob absent; `../` exits 128. An EMPTY pathspec lists everything, so it is refused before git runs. About 10 ms an ask. | RAN (39 asks, 8.7 to 10.8 ms each) | STANDING |
| O4 | A check of git followed by a read BY PATH races: a worker swapping `src/` (or `src/a.txt`) for a link out of the project while the main thread read gave the outside canary 3,846 of 20,000 reads (folder) and 4,062 of 20,000 (file). An open of the folder's REAL path with `O_RDONLY\|O_NONBLOCK\|O_NOFOLLOW_ANY` (0x20000000, as `src/main/sharing/disk.ts` already opens) gave it 0 of 20,000 both times (ELOOP 2,024 and 3,361). | RAN (4,290 and 4,444 swaps, 3.9 s at load 8.9) | **FALLS as a whole design**: the flag closes link swaps only. The shared FOLDER itself renamed with another (no link anywhere) after a `(dev, ino)` pin and before the open served the other folder's README 2 of 400 reads (attack `a4-folder-swap.mts`, 3.6 s at load 5.4). Bound instead: the folder is HELD by a descriptor for the read's whole life and proved by device and inode before git runs and again after the bytes are read (section 5, item 2). |
| O5 | A joining investigator's design held reads to the folder with `src/main/fs/paths.ts`'s containment. | SOURCE | **FALLS**: `paths.ts` never resolves the leaf (its own symlink rule), git lists links that point out (`--others` listed `link-out`, `link-gitconfig`, `linkdir-out`), and a plain open follows them: it served the outside secret and `.git/config` (attack `git-shapes.sh`). Refused: no read in this phase goes through `paths.ts`; every open is `disk.ts`'s, through no link at any component. |
| O6 | A full-path `O_NOFOLLOW_ANY` open refuses a normal file reached by its `/var/...` spelling, because `/var` is itself a link. | RAN (attack `open-attack.mjs`) | STANDING, and binding: the folder is opened by the real path `disk.ts`'s `placeOf` resolved once, as every shared-folder window already is, so a project opened through a link (issue 25) still reads. |
| O7 | A hard link inside the project to an outside file, if git shows it, would be served; `O_NOFOLLOW_ANY` refuses symbolic links only. A process that can make that link can copy the file's bytes into the project, so it adds no privilege. | INFERRED | STANDING (stated, not fixed) |

### 3.3 What git runs

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| O8 | Reads start programs the repository's own configuration names: `ls-files` and `status` run `core.fsmonitor`, `diff-tree` too; `log` and `show` run `gpg.program` under `log.showSignature=true` for a signed commit, and `%G?` always; `show -p` runs textconv and smudge; a worktree `git diff` runs the clean filter even with `--no-ext-diff --no-textconv`; `cat-file blob` and `show rev:path` run nothing. Setting `core.fsmonitor=false` and `log.showSignature=false` stops fsmonitor and gpg. The shipping `src/main/git/` and `remote-scripts.ts` hold none of these flags. | RAN (marker scripts, `git-runs.zsh`, `gpg-run.zsh`; a grep of the two trees) | STANDING, and widened by the attack (O9, O10). |
| O9 | `git status` runs the repository's clean filter and a long-running `filter.<name>.process` (git-lfs's shape) on a stat-dirty tracked file; `GIT_ATTR_SOURCE` set to the empty tree with `core.attributesFile=/dev/null` stops in-tree attributes but `.git/info/attributes` still ran the filter (1 run); emptying `filter.<name>.clean`, `.smudge` and `.process` by name stopped it (0 runs). | RAN (attack `a1-programs.zsh`, `a3-proto.mts`: one `changes` read ran `clean.sh` once; load 4.4 to 5.1) | STANDING, binding: every filter driver the configuration names is emptied by name on every git call. |
| O10 | In a blobless partial clone a history read lazily FETCHES from the remote (`upload-pack`, with his credentials on a real remote) and writes packs into the owner's `.git` (8 to 12 pack files); `GIT_NO_LAZY_FETCH=1` refused it (exit 128). | RAN (attack `a3-proto.mts`, one `commit`+`path` read) | STANDING, binding: every git call carries `GIT_NO_LAZY_FETCH=1`; `runGit` gains the one option that hands it. |
| O11 | `git show --output=<path> HEAD` wrote a 412-byte file on the owner's disk, exit 0; `--end-of-options` refuses it. | RAN (attack `objname.sh`) | STANDING, binding: `--end-of-options` before every revision. |
| O12 | A FIFO at `sub/.gitignore`, `.gitattributes` or `.git/info/exclude` hangs `git status` until killed (4,002 ms at a 4 s bound); at `.git/info/exclude` the membership `ls-files` hangs too. A tracked file swapped for a FIFO stays listed, and `fs.promises.open(path, 'r')` on it hangs: four such opens filled the uv pool and an unrelated `readFile` stayed hung over 3,000 ms. | RAN (attack `a2-fifo-and-orig.mjs`, `open-attack.mjs` with `UV_THREADPOOL_SIZE=4`) | STANDING, binding: every git call has a timeout and every rejection is caught into a status word; every read is a synchronous `O_NONBLOCK` open with `fstat` for a regular file, never an async open. |
| O13 | `runGit` already sets `GIT_OPTIONAL_LOCKS=0`: `status` did not rewrite `.git/index` (size 289 B, same mtime). A plain `status` without it did. | RAN (attack `index-write.sh`) | STANDING |

### 3.4 What history may show

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| O14 | A shared folder that is a subfolder of a repository leaks history from outside it: `git log` in `proj/src` lists `old.secret`, `.gitmodules` and `vendor/sub`; a folder in no repository of its own climbs to a parent one (a scratch home repository's `.netrc` commit showed). | RAN (`git -C fx/proj/src log --name-only`; attack `git-shapes.sh`) | STANDING, binding for now: the files face answers `notrepo` unless `git rev-parse --show-toplevel` is the folder's real path. A ruling may widen it (§8 Q2). |
| O15 | `git show <rev>:<path>` reads from the repository's root, not the folder: from a subfolder, `HEAD:rootsecret.txt` printed the root's file. | RAN (attack `rev-path.sh`) | STANDING; moot while O14 holds (folder = top level), and stated for any later widening. |
| O16 | A hex-only commit rule admits a tree's and a blob's name: `git show <tree sha>` listed a root file, `git show <blob sha>` printed one. `<sha>^{commit}` refused the blob. The stash commit is not under `--branches --tags --remotes`. | RAN (attack `objname.sh`) | STANDING, binding: a commit is a commit by `cat-file -t` and an ancestor of HEAD by `merge-base --is-ancestor`. |
| O17 | The prototype hid a commit's paths that current ignore rules match, checking only a rename's NEW side: `deploy.secret` committed, renamed to `notes.txt`, then `*.secret` ignored, and `commit`+`path=notes.txt` answered the old side's bytes and name. | RAN (attack `a3-proto.mts` over `a2/orig`) | The half rule **FALLS**. Bound: one history rule asked of BOTH sides of every rename and copy (section 5, item 6), with the ruling on whether history hides ignored paths at all carried to him (§8 Q3). |

### 3.5 The five routes, prototyped

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| O18 | Five signed GETs in the peer table, through the shipping door process, verifier and peer handler, serve a fixture and refuse every hostile row tried (`.env`, `.ENV`, `build/`, `sub/x.log`, `key.secret`, a once-committed then ignored `old.secret`, `.git/config`, `nested/.git/config`, `link-out`, `linkdir-out/*`, `../`, `src/../.env`, a FIFO, a 50 MB file named `tooLarge` with its size, 1,000,001 bytes, `README.MD`, NFD, `sha=HEAD`, `sha=HEAD:.env`, a subfolder share); no canary in any answer. | RAN (`proto/result.json`, 72 rows, load 6 to 15) | Partly **FALLS**: O4's folder swap, O9's filter, O10's lazy fetch, O17's renamed side and O20's index size were outside its rows. What stood binds; each fall has its own bound. |
| O19 | Nobody without the box reaches the routes: a phone and an Orchestrator Mac are refused `404` by the peer handler with the port never asked, before and after the set is posted and after the Sessions Mac is granted; the same Sessions Mac before its stored scope held the five gets the same `404`, port not asked. | RAN (proto rows `no-box`, `phone`, `orchestrator-mac`, port asked 0) | STANDING |
| O20 | The whole shown set fits one answer: a 5,650-path clone's is 238,669 B. | RAN (`big.mts`, load 7 to 54) | **FALLS** at size: 120,000 index entries make `ls-files -s` 13,098,890 B, and the root tree THREW past an 8 MiB cap after 44 ms; 60,000 answered in 48 ms (attack `a5-big-index.mts`, load 26). Bound: one folder to a depth of at most three a read, its listing capped, and a folder past the cap answered `toolarge` by name (section 5, item 5). |
| O21 | Owner timings on loopback, kept line, median: tree 24 ms, file 23 ms, a 1 MB file 35 ms, log 22 ms, commit 43 ms, commit+path 43 ms, changes 28 ms, changes+path 64 ms (the sessions list 0.4 ms). Through a relay holding 150 ms each way: kept 325 to 363 ms, fresh 607 to 684 ms. Event-loop delay max 9.9 ms (p99 7.4). On the 5,650-path clone: root tree 37 ms, file 28 ms, log page 38 ms, commit 47 ms, commit+path 89 ms, changes 285 ms median (max 831); 8 `changes` at once 680 ms wall. A 6,140,615-byte file answers too large under a 1 MB cap. The relay models no bandwidth. | RAN (5 runs each, load 6 to 54) | STANDING (not re-run by the adversary) |
| O22 | Adding the five ids to `POCKET_PEER_ROUTE_IDS` turns the hostile client's OR0 red, because `ipc.ts` posts that list whenever an Orchestrator share exists; the five need a list of their own and the posted set is the union. | RAN (proto `out.txt`; `src/main/pocket/ipc.ts:1571-1577`) | STANDING; the adversary added that `holdsAnyOrchestratorRoute` must keep reading the four alone or a `'*+shell'` scope holding the five is dropped whole. |
| O23 | A query key given twice is read by its first value (`path=README.md&path=.env` answered `README.md`). Harmless there, refused here: each route's keys exactly its set, none twice. | RAN | STANDING (a design choice) |

### 3.6 Where the grant is stored

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| O24 | Storing the choice as the five route ids inside the scope's existing `routes` (Read 6 + 5 = 11, Read and write 10 + 5 = 15, the cap 16) is safe for older readers: at 0.123.0 such a scope and such an invite read WHOLE and are served exactly what they would be without the ids, reach no peer route, and the line names nothing new; a raise or a lowering there drops the ids, narrower. A sixth scope key would instead drop the row and the invite whole at every older reader, which unpairs the Mac. | RAN (`compat.mts` at `wt-p382-parent`); SOURCE (`device-scope.ts`'s five-key reader, `pairing.ts`'s invite reader) | STANDING. The joining adversary's counter-design (a scope key of its own, "never route ids") rested on SEVEN route ids, 10 + 7 = 17 past the cap, dropped whole (`scope-attack.mts`); with FIVE the count is 15. Its other finding binds: the parent's `raisedScopeOf` keeps 0 of the ids, so HEAD's raise and lowering must keep them (Phase 379's peer routes are kept the same way, D12). |

## 4. The joining Mac's face

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| J1 | A Sessions join's tab has no folder: its project path is a TOKEN `'<name> on <From>'`, never absolute, and every surface that would read a folder asks `isSharedMachineId` first and draws nothing (the Explorer body null; Source Control, Search, Context and Architecture an empty view). | SOURCE (`src/main/sharing/sessions.ts` `folderTokenOf`; `src/renderer/tree/FilesSection.tsx`; `tree/store.ts` `readsNothing`; `app/Sidebar.tsx`) | STANDING |
| J2 | The machine face's renderer logic works over the token as a root: the shipping remote tree planner groups and merges entries under `proj on A Mac` and `web/app on A Mac`, and `targetKey` round-trips a `share:` target. | RAN (`plan-probe.mts`, exit 0, load 6.7) | STANDING (not re-run) |
| J3 | Any new link key or a new `m` value makes a 0.123.0 joiner refuse the WHOLE link as `This is not a Tortie link.`; so a files mark in the link would break every default (box on) link for a 0.123.0 joiner. | RAN (investigator over HEAD's `link.ts`; adversary over 11 spellings at `ada77a9a`, whose `link.ts` equals `feec9c0e`'s, load 16) | STANDING, binding: no link key. |
| J4 | The remote face reads through seven `machines:*` channels: `listTree`, `reviewFiles`, `reviewFile`, `readHistory`, `readCommitFiles`, `readCommitFile`, `readBranch`. | SOURCE (`src/main/machines/ipc.ts`; renderer callers `tree/store.ts`, `scm/remote-changes.ts`, `remote-history.ts`, `remote-branch.ts`, `editor/tab-io.ts`) | STANDING for the Explorer, editor and Source Control; the face also calls an EIGHTH, `readRuns`, which for a share would use the owner's `gh`: refused for a share. |
| J5 | The write channels refuse a `share:` id today only by absence (no machine row, no context). | SOURCE (`write-folder.ts`, `ready-context.ts`) | STANDING and FRAGILE: bound as an explicit refusal, first, with a test. |
| J6 | Lifting the guards as they stand would draw wrong words and write to the joiner's disk: `machineLabelFor` answers the raw `share:<hex>`, `remoteWriteFolderIn` answers `unconfirmed` (a sentence about confirming a machine), `machineAnswering` is always false so the reread hook never fires, Explorer expansion persists folder names under `gmux.treeOpen.<key>`, an open file lands in `gmux.quickopen.recents`. | SOURCE | STANDING |
| J7 | The face's Architecture view mirrors every tracked source file to this Mac's disk (`src/main/machines/remote-arch.ts` `writeMirrored`). Reused whole it would write the owner's files on the joining Mac. | SOURCE (adversary) | STANDING, binding: Architecture, Search and Context stay empty for a shared tab. |
| J8 | A hostile markdown file in a non-local tab resolves an image to the JOINING Mac's own files (`gmux-asset://local/Users/...`) and a link to a local editable tab; even an honest `docs/shot.png` resolves to a path on this disk. The machine face does the same today (not a regression there). | RAN (`asset-probe.mts`, `asset-attack.mts`, exit 0) | STANDING, binding for a shared tab: no image loaded, a link only inside the share. |
| J9 | An SVG is drawn as `data:image/svg+xml` inside `<img>` (no script, no load); markdown is sanitized before Shiki; terminal path links never appear in a shared pane. | SOURCE | STANDING |
| J10 | The joining Mac holds at most 3 lines per door and 2 held screen polls; Phase 381's phone reads yield (`roomForPhone`: in flight ≤ 1). | SOURCE (`src/main/sharing/client.ts`) | Its DESIGN **FELL**: on the phone's yielding rule, two held polls leave no room and the Explorer never loads; on the window's path a files read takes the last line and a key waits behind it, 4 in flight against 3 (`lines-attack.mts`). Bound: a rule of its own, one line free for it, cut by any window request (section 5, item 9). |
| J11 | At Join, write `files` into the sealed join record. | (investigator's design) | **FALLS**: the 0.123.0 joins reader keeps the join and drops the field, so its next write erases it; a downgrade and upgrade or a transient failure at Join loses files for good (`store-attack.mts`). Refused: the door alone holds the grant; the joining Mac asks it while the tab is open and latches nothing. |
| J12 | Names: `-z` lists `name\nwith-newline` and an `ESC[2J` name, and a nested repository as `nested/`; this tree's tracked list is 5,650 names, 227 KB, past `REMOTE_TREE_MAX_ENTRIES` 4,000 if sent whole. JSON of 1 MiB of 0x01 is 6.0 times larger, invalid UTF-8 3.0 times and silently U+FFFD. | RAN (adversary) | STANDING, binding: names held to the held-text rule (bidi included), the bytes sent as base64 within the face's own cap, one folder a read. |
| J13 | The remote face's unit suites and the shared-guard suites are green at `feec9c0e`: 5 files, 47 tests. | RAN (805 ms, load 20.9) | STANDING |

## 5. What the attacks changed, bound

1. **Five ids, a list apart.** `tree`, `file`, `changes`, `log`, `commit`, in the peer table, in a list apart from the
   Orchestrator's four; the posted set the union; `holdsAnyOrchestratorRoute` reads the four alone (O22).
2. **The folder held, not pinned.** Its real path opened `O_RDONLY|O_DIRECTORY|O_NOFOLLOW_ANY` and held for the read's
   life (an inode held open cannot be reused), proved by device and inode before git and again after the read, and
   nothing answered when the two differ (O4's fall). Every file opened by that real path with `O_NOFOLLOW_ANY` (O5's
   fall, O6).
3. **Git with nothing to run.** `core.fsmonitor=false`, `log.showSignature=false`, every named filter driver's
   `clean`, `smudge` and `process` emptied, `--no-ext-diff --no-textconv`, `--end-of-options`, `GIT_NO_LAZY_FETCH=1`, a
   timeout, every rejection a status word; never a worktree `git diff`, never `%G`, never `show -p` (O8 to O13).
4. **The membership by git, byte for byte**, asked on every read, never cached; an empty pathspec, any `.git` segment
   and the shared folder's own name refused before git (O3).
5. **One folder a read**, to a depth of at most three, its listing capped, `toolarge` past the cap (O20's fall).
6. **One history rule, both sides.** A commit is a commit and an ancestor of HEAD; every rename and copy has its old
   and new side asked the same rule (O16, O17's fall).
7. **The folder is the repository's top**, or the face answers `notrepo` (O14).
8. **No link key and no stored field**: the grant is the owner's stored scope, and the joining Mac asks (J3, J11's
   fall).
9. **A line of its own rule**: a files read begins only with a line free for it, is cut by any window request that
   would wait, and is asked again; at most one in flight per join (J10's fall).
10. **Nothing on the joining Mac's disk**: no tree-open key, no recent file, no mirror, no log line naming a path (J6,
    J7).
11. **A share's writes refused first**, explicitly, and `readRuns` among them (J4, J5).
12. **Hostile markdown inert** in a shared tab (J8).

## 6. The parent, recorded by the spec step

`scratch/p382/spec/files-at.mts` (sha256 `12f35346…3d6f`), run under the history block from each tree as `node
node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json <script> <tree> <out>`: the shipping owner door in process
(real TLS 1.3, mutual certificates, PROXY v2), composed behind the ONE dispatch as `ipc.ts` composes it, the shipping
`sessions.ts` and `client.ts` joined twice through the shipping slot (a share of a folder with no repository, and a
share of a deterministic scratch repository made with the box at a tree whose draft takes it), every joined-Mac ask
through the joined Mac's own client over the forwarder, and the phone's requests handed to the handler with the
signature taken as verified. Exit 0 three times at `wt-p382-parent` and once at `wt-p382` (the same commit), under 1.3
s each, load 3.4 to 6:

- **SAME, 263 answers**, sha256 `e16a7d09a2454a328cf9e28b0acc824df30e79d63063db903ea9eb01edccf3fd` every run: the 194
  frozen requests and nine reads of a phone, both joined Macs' sessions lists, and 56 file and git asks of the Mac joined
  WITHOUT the box, every one `404` with no body.
- **MOVES, 56 answers**, sha256 `647892d1…a97a`: the same 56 asks of the Mac joined with the box (at the parent, a plain
  share), every one `404` with no body; Phase 382 answers them on purpose.
- The stable form (72,584 bytes, sha256 `3c09dcf8…a899`) at `scratch/p382/spec/parent-files.json`.
- The phone's recorders of earlier phases, at both: `build/p378/phone-at.mts` equal to
  `build/p378/fixtures/parent-phone.json` (cmp); `build/p381/joiner-phone-at.mts` `same` deep-equal to its fixture, sha256
  `7f242f3e…6054`; `build/p377/answers-at.mts` sha256 `5ac53723…d445` equal to its fixture. `gate:onlyadd` PASS, five
  frozen sets, 886 requests replayed.

## 7. What is not known

- Funnel's real bandwidth for a 120,000-character answer, and how long it holds one of the joining Mac's lines. The
  relay delayed chunks and modelled no bandwidth.
- The owner's main event-loop cost of parsing a listing near the 8 MiB cap (the attack timed git, 44 ms, not the parse).
- Whether a status every 3 s on a very large repository (O21: 285 ms median, 831 ms max on 5,650 paths) is felt on the
  owner's Mac while he works; the spec bounds it to one status per folder per tick, shared across Macs, and the probe
  prints it.
- The machine face's Electron run over a share (the investigators ran its unit suites and planner, not the app).
- The shipping LOCAL Source Control runs `status`, `log` and `show` without this hardening; pre-existing, measured, out
  of this phase.

## 8. Questions for him, with defaults (carried into the spec's §15)

1. **Q1.** Files and history are read only on the joining Mac at either level: Read and write lets that Mac type into
   sessions, never edit files. Default: yes.
2. **Q2.** A shared folder that is not the top of its git repository shows no files and no history (git would show
   history from outside it). Default: yes.
3. **Q3.** History hides a file today's ignore rules match, on both sides of a rename, unless git tracks it today; a
   count says how many were hidden. Default: yes.
4. **Q4.** History is the checked-out branch's alone, and names no other branch or tag. Default: yes.
5. **Q5.** A file is shown up to 90,000 bytes, the size another machine's files are shown at; past that the first
   90,000 bytes and its real size. Default: yes.
6. **Q6.** The joining Mac learns a link includes files when it opens the joined tab (its join sheet still says
   `Sessions, to read`), because a mark in the link would make 0.123.0 refuse the link. Default: yes.
7. **Q7.** Search, ⌘P across the shared files, Context and Architecture stay empty for a joined tab. Default: yes.

## 9. Evidence

- The owner investigator: `scratch/p382/research-owner/` (`make-fixture.zsh`, `git-shows.mjs`, `git-runs.zsh`,
  `gpg-run.zsh`, `harness/{block-parent,block-proto,files-port,direct,big,burst,compat,race}.mts`, `proto/`, `big/`),
  every run under the history block but the final process count, load 5.5 to 54.
- Its adversary: `scratch/p382/attack-owner/` (`a1-programs.zsh`, `a2-fifo-and-orig.mjs`, `a3-proto.mts`,
  `a4-folder-swap.mts`, `a5-big-index.mts`), load 4.4 to 26, 8.5 MB.
- The joining investigator: `scratch/p382/research-joiner/` (`asset-probe.mts`, `link-probe.mts`, `plan-probe.mts`,
  `callers.sh`), load 6.7 to 20.9.
- Its adversary: `scratch/p382/attack-joiner/` (eleven scripts: `git-shapes.sh`, `rev-path.sh`, `objname.sh`,
  `hooks-exec.sh`, `index-write.sh`, `open-attack.mjs`, `lines-attack.mts`, `link-attack.mts`, `scope-attack.mts`,
  `store-attack.mts`, `asset-attack.mts`), load 6 to 23.
- The spec step: `scratch/p382/spec/files-at.mts` and its records, section 6.
