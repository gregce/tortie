# Phase 382.2 — "I would have expected the explorer to be able to preview any file, but it only seems to show files with git changes" — Explorer: a file on another Mac or in a shared project opens the way it would on this Mac — SPEC

Written by the spec step on 2026-12-10 in `/private/var/tmp/tortie-wt/wt-p3822`, a detached worktree at origin/main
`278bbaec` (0.125.0 published; 383 and 383.1 landed unreleased; this phase queued). **`git diff 278bbaec` in the worktree
must be exactly Phase 382.2's delta**, this file included. THE PARENT is `/private/var/tmp/tortie-wt/wt-p3822-parent`
(`278bbaec`, the same code as the base). probe:p378's two recorded parents stay as they are:
`/private/var/tmp/tortie-wt/wt-p3822-p378parent` (`aef94984`, `P378_PARENT_CHECKOUT`) and
`/private/var/tmp/tortie-wt/wt-p3822-p382parent` (`feec9c0e`, `P382_PARENT_CHECKOUT`). The main session built the three;
each `scratch/p3822/main/build-wt-p3822-<name>.log` ended `exit 0` before this step read anything. Nobody edits or
installs anything in any parent.

**What binds this spec, in order.** CLAUDE.md, `docs/method/` and `docs/BACKLOG.md` "## Phase 382.2" whole (his report
of 2026-12-10, the cause, the four mechanism items, the proof, Menus, "What is NOT in this phase"). Then
`build/p382/SPEC.md` (D20, D24, D26, D27, D29: a share's files are read through `machines:reviewFile`, read only, live)
and `build/p3821/SPEC.md` D3 (a shared document is told by its tab's own `remote`), each unmoved. His standing rulings
bind: **no regression against today** (a scenario worse than the parent is a defect: fix it or drop the part, and name
which); a phone is answered as before (no phone byte, route, hash line or frozen set moves; `gate:onlyadd` green); just
enough words; no tmux vocabulary on screen; native menus only; nothing released, tagged, version-bumped, archived or
uploaded.

**THE ONE THING THE MAIN SESSION MUST READ FIRST (§15 Q1).** The brief named the parent as probe:p336's
`P336_PARENT_CHECKOUT` "unless its header refuses it". **It does**: `build/p336/probe-p336.mjs:9` requires "a built
checkout of `2867bc39`", because its parent arms (L, A, B, H4, H5L) drive `machines:writeSheet` and
`machines:allowWrites`, two channels Phase 336 removed, so `278bbaec` cannot stand in for them. This phase does not need
them: the arm it moves, R, is a HEAD-only arm (`PARENT_ARMS` at `:1010` does not list it) and runs alone with
`P336_ARMS=R`, which the header already allows. The parent measurement of R is therefore a NEW, separate leg, read from
a new variable `P3822_PARENT_CHECKOUT` (a built `278bbaec`) on a profile of its own (§8.2). Nothing in this phase needs a
built `2867bc39`; if the main session wants the whole probe:p336 battery as well, that is the checkout it must build.

| | |
| --- | --- |
| Subject | `fix(editor): a file opened from another Mac's Explorer shows the file, not an empty diff` (the entry's) |
| First body line | `Phase 382.2: an Explorer open on another machine or a shared project lands in File, Preview or Diff by the rule a local open uses` (the entry's) |
| Semver | **Patch. One Fixed item under `## Unreleased`**, under a new `### Fixed` heading placed after the existing `### Added` (0.125.0's entry orders Added, Changed, Fixed). One sentence in his words, what a person can now do (§11.4). No link in the phase commit; the follow-up adds it |
| Lane | Build: Spec → Build (TWO builders, disjoint files: `code` and `probes`) → Integrate → Verify (Tier 2) → [Fix once → Reverify] → Commit |
| Tier | **2**, the parent measured (he reported it). A rendered surface with no new state, no new channel and no new process. Budget: the gates; ONE app run per kind (a shared project through probe:p378's files arms with the new FV leg at the parent, a project on another machine through probe:p336's R arm with the new RP leg at the parent); and **two independent methods**: **(1) the attack** of §10.2 (every opener × every file kind, a dirty tab, a writable machine tab, a share's live update under File, a slow read, a large file, a re-open), driven by the verifier's OWN harness and not the builders' rows; and **(2) the parent measured**: this step's harness (§0.1) re-run by the verifier at the parent and at HEAD, and the FV and RP legs live at `278bbaec` beside HEAD |
| The cure | `openFromRequest` stops forcing Diff on a request because it carries `req.remote`: a remote or shared request lands by the request's own mode and the file's kind, exactly as a local one does, while `canDiff` stays true on every such tab. The Explorer asks for Diff on another machine or a share exactly when its row carries a change mark, which both trees already have (Phase 230, Phase 382 D19). Three seams that a File or Preview landing would otherwise show wrongly are closed in the same commit: a markdown Preview draws the opening skeleton while the read is in flight (not "This file is empty"), a remote markdown too large to render in one piece opens in Source as a local one does, and a share's live re-read moves a clean File view's text as it moved the Diff view's |
| Menus | **None changes, and none is added.** The Explorer's row menu, the editor's mode control and every native menu reach what they reached. No surface is added, renamed or removed (CLAUDE.md's menu rule met by naming that) |
| Contract | **Does not move.** `docs/audits/contract-baseline.txt` records invoke channels, the schema, `gmux.*` storage keys, `GMUX_*` env names, smoke modes and bundle refusal counts. This phase moves renderer code and adds one renderer-internal module (`src/renderer/tree/open-request.ts`); no channel, event, key or env name. The probes' new `P3822_PARENT_CHECKOUT` is read under `build/` alone and is not a `GMUX_*` name. `gate:contract` byte for byte |
| `HELPER_USER_FLOOR` | **Unchanged (201, `build/assert-electron-teardown.mjs:777`).** probe:p378 and probe:p336 gain a leg each (FV, RP); no probe or script is added; this step's harness is scratch and never committed |
| CHANGELOG | One Fixed item (§11.4), written by builder `code` |

## 0. The hard rules (every builder, the integrator, every verifier, the fixer, the reverifier)

The brief's rules bind whole. No commit, stage or stash anywhere; his checkout (`/Users/gdc/gmux`) and `/Users/gdc/runstory`
read only; no `npm install` or `npm ci`, no dependency moves. Every command that starts no Electron and needs no `/bin/ps`
runs under `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (for `npm run build`, `SB_ENV="TMPDIR=<scratch>/tmp/"`);
the rest outside it with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and
`TERM_PROGRAM` unset and `NPM_CONFIG_UPDATE_NOTIFIER=false`. Never Electron, a smoke or a probe under `sandbox-exec`. Every
Electron through `build/electron-run.mjs` inside `build/harness-socket.mjs`, under a lock slot (`zsh
/private/var/tmp/tortie-ops/lock.sh try p3822-<role>`, released in a trap or `finally`). `uptime` before each heavy command,
waiting while the 1-minute load is above 150; `df -h /System/Volumes/Data` before a build or a probe, stopping under 8 GB.
`stat -f '%z %m' ~/.zsh_history ~/.bash_history` before and after every run. No real agent, key, network, Tailscale, ssh
to his machines (`P336_FAR=real` is FORBIDDEN), `gh`, `open`, `lsregister` or Apple Event; a link is an `open-url` event
emitted in main; the folder panel is answered through main's inspector. `-L gmux` only in `build/electron-run.mjs`'s
census. Every process started is ended by pid in a `finally`, its command line read again by `ps -p <pid> -o command=`
right before the signal; scratch tmux servers (`gmux-p378…`, `gmux-p336…`) ended through
`build/scratch-tmux.mjs`'s `endScratchServer` or by pid. The repository is public: "he" and "the second person", no names,
no host name of his machines, every path and name in a committed fixture invented. smoke, smoke:t1, smoke:t3 and
packaging are the main session's.

## 0.1 What the parent does, run rather than read (each binds)

The four files this phase moves are byte for byte the same at the parent and at the base (sha256, first 12:
`store.ts` `20876d819bbd`, `tab-io.ts` `fba57bed1458`, `FileTree.tsx` `b1df7df666e3`, `MarkdownPreview.tsx`
`6c433dd83f53`, read in both trees), so everything below is the base's behaviour too.

**The harness.** `/private/var/tmp/tortie-wt/scratch/p3822/spec/harness/p3822-spec-parent.test.ts` (sha256
`b97ec0e6f6066683…`), run from `src/renderer/editor/__tests__/` of a `cp -Rc` copy of the parent with its `.git` file
removed (`scratch/p3822/spec/parentcopy`), over the parent's OWN `store.ts`, `tab-io.ts`, `place.ts`, `decorations.ts`
and `MarkdownPreview.tsx`'s `sharedLinkRequest` (only `../monaco-loader` mocked, as `p382-shared-editor.test.ts` mocks
it). The bridge answers per path: `fs.readFile`, `fs.readImage` and `git.showHead` for a project on this Mac;
`machines.reviewFile` and `machines.readCommitFile` for a machine (`m-loop`) and for a share
(`share:0123456789abcdef`, files on, noted through `notePlaces`). Seven kinds: a plain file, markdown, SVG, a raster
image, a binary file, a changed file and a changed markdown file. Each open is snapped twice: synchronously after
`openFromRequest` (the read in flight) and after the read landed; "draws" is the panel's own branch order
(`EditorPanel.tsx`'s `mode` fallback and body, `PierreDiff.tsx`'s `unchanged` state, `MarkdownPreview.tsx`'s empty
state). Command, under the history block: `vitest run src/renderer/editor/__tests__/p3822-spec-parent.test.ts`, exit 0,
2 tests, 671 ms (load 7.98). Readings: `scratch/p3822/spec/out/parent.json` (sha256 `4aa130af0b4faed3…`).

1. **An Explorer open on this Mac** (the request `FileTree.openRel` sends: `diff` when `openModeFor` of the row's mark
   says so, `file` otherwise). Plain: File, `canDiff` false, the text. Markdown: Preview (`readMarkdownMode()`). SVG:
   Preview, the picture. Raster: `image`, the picture, read by `fs.readImage`. Binary: File, then `blob.bin is a binary
   file — Tortie edits text files only.` Changed and changed markdown: Diff, a diff (`fs.readFile` and `git.showHead`).
2. **The same seven, on a machine and on a share.** `FileTree.openRel` sends `mode: 'file'` for every remote row
   (`FileTree.tsx:529-532`, its comment "the diff base would be a working tree on THIS Mac" stale since Phase 73 reads both
   sides on that machine). **Every one lands in Diff with `canDiff` true**, whatever was asked (`store.ts:1104-1126`, the
   `req.remote !== undefined` arm), read by ONE `machines.reviewFile` and never by a reader on this Mac. Plain, markdown
   and SVG, unchanged: **`No changes: <name> matches HEAD. Edits made in File mode will show up here.`**, which is his
   report (the brief quoted the commit tab's wording, "identical either side of"; a worktree review tab draws this one,
   `PierreDiff.tsx:286`). Raster and binary: the error state `<name> is a binary file. There is no text diff to show.`
   (`binaryFileNote`, `tab-io.ts:167`), the mode toggle hidden. Changed: a diff. Machine and share answer identically.
3. **The other openers of a remote file**, machine and share alike. A Changes-list row (`ScmSection.tsx:1258`,
   `session-actions.tsx:654`, `mode: 'diff'`): Diff, a diff. A commit's file (`open-commit-file.ts`, `commit` set): Diff,
   read by `machines.readCommitFile`. A quick-open pick with no line (`quickopen/store.ts:543`, `mode: 'file'`): Diff,
   "No changes". A search hit (a `selection`): File, the text (`navigate` wins). New File on a machine (`tree-ops.ts:440`,
   `mode: 'file'`): Diff, "No changes". A link inside a shared preview (`sharedLinkRequest`, `mode: 'file'`): Diff,
   "No changes", for markdown and plain alike.
4. **A re-open.** A tab opened from the Changes list and then from the Explorer stays Diff; a tab opened from the
   Explorer, set to File, then opened again stays File and reads nothing again (`store.ts:1003-1036`, the existing-tab
   arm, which never moves a mode but for a navigation).
5. **The read in flight.** Every remote landing above draws the diff skeleton while `machines.reviewFile` is out, because
   every one is Diff. A local markdown Preview landing, in flight, holds `loading: true` and `savedContents: ''`, and
   `MarkdownPreview.tsx:240-245` draws **"This file is empty. Switch to Source to start writing."** once its chunk and
   highlighter are ready, because it never asks `tab.loading` (read, and graded live by FV and RP at HEAD): over a read
   that crosses a network that window is the length of the read.

**The trial, which binds §5.** In a second copy (`scratch/p3822/spec/trialcopy`) this step made the two-line change
alone (`req.remote !== undefined` out of the mode expression, `remote === null &&` out of `openRel`) and ran
`vitest run src/renderer/{editor,tree,scm,quickopen,search,sharing,machines,arch}` under the history block: **exit 0, 228
files, 3,586 tests, 13 s (load 6.65). No shipping row pins a remote open's mode**: every row that asserts Diff on a
remote tab sends `mode: 'diff'` itself (`p101-remote-open`, `remote-review-tab`, `p233-remote-commit-tab`,
`p336-remote-tab-writable` among them). So nothing caught the defect, nothing moves on purpose, and every clause of §6
must be shown red on its own ablation. The trial's readings (`out/trial.json`, sha256 `5fa73d671b9ab90a…`) show every
unchanged remote kind landing File or Preview with its text and every in-flight remote markdown Preview drawing "This
file is empty", which is D3's reason.

## 1. The answer first

An Explorer open of a file on another machine or in a shared project lands where the same open lands on this Mac: Diff
when the Explorer's row carries a change mark, otherwise Preview for markdown (`readMarkdownMode()`) and SVG and File for
the rest. Opens that mean "what changed" (a Changes-list row, a commit's file, a comparison) stay Diff. Every remote or
shared tab keeps `canDiff`, so Diff is one press away and needs no read. Nothing about who may type moves: a share's tab
is never writable; a machine's is writable only where Phase 336 lets it, and now takes the keystroke at once instead of
after a File press. The first paint of a File or Preview landing is the opening skeleton until the bytes arrive, and a
share's live update reaches the File view as it reached the Diff view.

## 2. What the spec step ran

| Command | Where | Exit | Numbers | Load (1-min) |
| --- | --- | --- | --- | --- |
| `cp -Rc` the parent; `.git` file removed | `scratch/p3822/spec/parentcopy` | 0 | | 13.45 |
| `vitest run …/p3822-spec-parent.test.ts` | parentcopy, history block | 0 | 2 tests, 671 ms; `out/parent.json` | 7.98 |
| the two-line trial, then `vitest run src/renderer/{editor,tree,scm,quickopen,search,sharing,machines,arch}` | trialcopy, history block | 0 | 228 files, 3,586 tests, 13 s | 6.65 |

His history, before the first command and after the last: `743164 1796927096` and `23166 1790702242`, unmoved. No
Electron, no tmux server, no probe was started by this step; nothing is left running.

## 3. The decisions

**D1. The landing rule, one rule for every place (entry mechanism items 1 and 2, his "both be fixed").** In
`openFromRequest`'s new-tab arm, `req.remote` no longer chooses the mode. The mode is chosen exactly as for a local
request: a navigation (`selection` on a text surface) → File; a comparison, `wantsDiff` (`req.mode === 'diff'` and the
path inside the request's repository, lexically) or a commit → Diff; else markdown → `readMarkdownMode()`; SVG →
Preview; a raster image ON THIS MAC → `image`; else File. `canDiff` keeps its `req.remote !== undefined` arm, so it is
true on every remote or shared tab. What each opener now gets, machine and share alike:

| Opener | Sends | Lands (unchanged file) | Lands (changed file) | At the parent |
| --- | --- | --- | --- | --- |
| Explorer row (`openRel`) | D2 | File / Preview by kind | Diff (mark drawn), else File | Diff for everything |
| Changes-list row (`ScmSection`, a session's review) | `diff` | Diff | Diff | Diff |
| A commit's file | `diff` + `commit` | Diff | Diff | Diff |
| A comparison | never remote | | | |
| Link in a shared preview (`sharedLinkRequest`) | `file` | Preview (markdown) / File | Preview / File | Diff |
| Quick open, a pick with no line | `file` | Preview / File | Preview / File | Diff |
| Search hit, Architecture row, quick open `:line` | `file` + `selection` | File at the line | File at the line | File (unchanged) |
| New File on a machine | `file` | File, empty, writable where 336 lets it | | Diff, "No changes" |
| Re-open of an open tab | any | its mode, untouched | its mode, untouched | the same |

A raster image on another machine or a share keeps what it draws today: `image` stays false for it (no reader on this
Mac may draw it, `store.ts:1060-1065`), so it lands in File, and its read answers binary, so the panel draws the same
error state with the same sentence, byte for byte (`<name> is a binary file. There is no text diff to show.`), with the
toggle hidden as before. No better landing for it exists without a new read, which is a later phase (§12). A local
markdown that is too large to render in one piece is demoted to Source by `loadContents`; a remote one is demoted the
same way (D5). From: the entry's items 1 and 2; §0.1 rows 2 and 3; local behaviour §0.1 row 1.

**D2. The Explorer's request, and the change marks it reads (the brief's question 2, stated plainly).** **Both remote
trees carry change marks today.** A machine's tree is fed `remoteStatusFiles` (Phase 230,
`FilesSection.tsx:257-268`, `remote-changes.ts:364`), that machine's own porcelain folded into the lane the local tree
reads; a share with files is drawn as a remote tree (`sharedTreeRemote`) and the same store reads the owner's working
changes through the door (Phase 382 D19, D26; `remote-changes.ts:18-22`). `FileTree`'s `gitState` is built from those
files for a remote root exactly as from `useGit` for a local one. So `openRel` asks `openModeFor(gitState.byPath.get(rel))`
for EVERY root, remote or not: a modified, added, renamed or conflicted row asks Diff, an untracked, ignored or unmarked
row asks File. What the tree does NOT know: before that store's first read of the folder answers (`readAt === 0`), and for
a folder that is not a repository on that machine, no row carries a mark, so a changed file opened in that window lands
in File with Diff one press away. That is what a local tree does before its git status arrives, and it is never "No
changes" for a changed file. §3.1 row 3 argues it is not worse than the parent and §15 Q2 offers the alternative. The
request is composed by ONE pure exported function, `explorerOpenRequest` in a new `src/renderer/tree/open-request.ts`,
which `openRel` calls, so the rule is testable without mounting the tree (`FileTree.tsx` keeps the `inert` early return
and the `isUnderLink` read and hands both facts in). Its comment replaces the stale one at `FileTree.tsx:526-528`. From:
the entry's item 1; the brief's question 2.

**D3. The first paint (entry item 4).** File: `MonacoHost` already draws `OpeningSkeleton` while `!contentReady`
(`MonacoHost.tsx:236`, `:483`), so an in-flight File landing is the skeleton, never an empty editor. SVG Preview:
`imageSourceFor` already answers its loading state. **Markdown Preview: `MarkdownPreview` draws `OpeningSkeleton` while
`tab.loading` is true**, asked before the empty state, so "This file is empty" is said only of a file whose read answered
empty. The face is one pure exported function, `previewFaceOf({ loadError, ready, loading, source })` →
`'error' | 'skeleton' | 'empty' | 'document'`, which the render reads, in that order of asking: a load error first (as
today), then `!ready || loading` → skeleton, then an empty source → empty, else the document. Split mode is unchanged in
substance (its Monaco half is the skeleton too). This moves a local Preview open as well, for the better: §0.1 row 5.
From: the entry's item 4; §0.1 row 5.

**D4. The large file (entry item 4) and the large markdown.** A shared file past 90,000 bytes keeps its read cut, its
`sharedSize`, `truncated` (read only) and the band with its sentence `sharedFileCut(90,000, <size>)`, which
`EditorPanel` draws for every mode (`EditorPanel.tsx:1056-1065`); none of that moves. A machine's file past the save cap
keeps `saveCapped` and its band, every mode. **D5's demotion**: a remote markdown whose source draws in one piece
(`previewDeferred`) lands in Source with Preview deferred on the chip, exactly as `loadContents` demotes a local one;
it is asked on the tab's FIRST read only (the tab was `loading` when the read began), never on a re-read, so a mode the
person picked stays. From: the entry's item 4; `tab-io.ts:398-421`.

**D5. Where D4's demotion and D6's model move live.** Both are clauses of `loadRemoteDiff` in `tab-io.ts`, after the
read and in the patch that lands it: `openedProseMode(current.mode, current.markdown, pair.newContents)` when the tab
was loading before this read, as `loadContents` composes it. `loadRemoteCommitDiff` is a Diff landing and does not move.

**D6. A share's live re-read reaches the File view (no regression, his "live").** The share's open tabs are read again
once per move of the owner's working changes (`store.ts:906-915`, Phase 382 D24) by `loadRemoteDiff`, which patches
`headContents` and `savedContents`. At the parent the landing is Diff, which draws from `savedContents`, so the update
shows (probe:p378 FL measures it within 10 s, reading `getWorkingModel(id)?.getValue() ?? savedContents`). At HEAD the
landing is File, where `MonacoHost` built the model once from the first read (`workingModel` creates once per tab), so a
re-read that moves only `savedContents` would leave the text on screen stale and FL would fail: a regression this phase
would make. **So a re-read of a loaded, clean tab moves its working model too**, under `refreshRepo`'s own clean clause
(`tab-io.ts:1939-1961`): the tab was not loading when the read began, it is not dirty before or after, its
`savedContents` is the one the read began from, the read's text differs, and the working model is the same object as
when the read began; then `resetWorkingModel(id, pair.newContents)`. A dirty tab's buffer is never replaced. Only a
share's tab is re-read live today (a machine's tab is read once, at open), and a share's tab is never dirty, so the
dirty clause is a guard rather than a path. Preview and SVG read `savedContents` and follow with no change. From: §0.1;
probe:p378 FL; `build/p382/SPEC.md` D24.

**D7. Read only and writable, per tab kind, unchanged (entry item 3).** `tabIsReadOnly` and `remoteTabWriteFolder`
(`tab-readonly.ts`) read no mode and do not move. Per kind:

| Tab | Writable at the parent | Writable at HEAD | What moves |
| --- | --- | --- | --- |
| This Mac, worktree | yes | yes | nothing |
| This Mac, commit / comparison / through a link / truncated / deleted | no | no | nothing |
| A share's file (any level, any mode) | no (`isSharedMachineId`) | no | nothing; its band and ⌘S sentence as before |
| A machine's file inside a project open on a confirmed machine (336), under the save cap | yes, after pressing File | yes, at once (lands File) | the landing only |
| A machine's file outside every such project, on an unconfirmed or changed machine, or past the save cap | no, with its band | no, with its band | nothing |
| A machine's commit file | no | no | nothing |

From: the entry's item 3; `build/p336/SPEC.md`.

**D8. Nothing else moves.** No change to `src/main/**`, `src/preload/**`, `src/shared/**`, the files door, its routes,
caps or the phone; to `PierreDiff.tsx`, `EditorPanel.tsx`, `tab-readonly.ts`, `MonacoHost.tsx` or the mode control; to
the Changes list, History, quick open, search or Architecture openers; to the re-open arm. From: the entry's "What is
NOT in this phase".

**D9 (the fix round). A markdown file on another MACHINE lands in File (its source), whatever mode is stored; a shared
project's markdown lands by the stored mode as D1 says.** Both verifiers found that a machine's markdown landing in
Preview put a pre-existing fault on the default face: its rendered view resolves relative images (and, before D10, links)
against THIS Mac's disk at that machine's path, because Phase 382.1 D3 keeps a non-shared document resolving "exactly as
before" (`p3821-shared-preview.test.ts` P2 and P4 pin it). Moving that resolution is a ruling of 382.1's, not this
phase's, so the part is DROPPED rather than the ruling moved: the machine's markdown lands in its source, with Preview one
press away as at the parent. A share's document draws no image of this Mac (382 D27, 382.1 D3), so it keeps Preview.
`store.ts`'s mode expression asks `req.remote !== undefined && !isSharedMachineId(req.remote.machineId)`. From: the
attack's and the app lens's major; §3.1 row 18.

**D10 (the fix round). A link in a machine's markdown opens on that machine.** `MarkdownPreview`'s `onOpenFile` gains an
arm after the share's, for a tab whose `remote` is a machine's (`machine = shared === null ? (tab.remote ?? null) : null`):
`sharedLinkRequest(absPath, repoPath, machine)`, the share's own rule, so a path inside the folder opens through the tab's
`remote` (read there, writable only where Phase 336 lets it) and a path outside it opens nothing. The parent opened the
same path as a tab of THIS Mac, read by `fs.readFile` and writable: the wrong computer's file. Resolution itself
(`resolveLinkPath`) does not move, so 382.1's P2 holds. From: the app lens's live finding.

## 3.1 No regression against today, scenario by scenario (the parent is `278bbaec`)

| # | Scenario (machine or share) | Parent | HEAD | Verdict |
| --- | --- | --- | --- | --- |
| 1 | Explorer, unchanged plain, markdown or SVG | "No changes" | the text, rendered markdown (a share's; a machine's source, D9), the picture | better (his report) |
| 2 | Explorer, changed file, mark drawn | Diff | Diff | same |
| 3 | Explorer, changed file before the marks' first read, or in a folder that is not a repository | Diff | File, Diff one press away | different, not worse: the text is right and the change is one press away, as on this Mac before its status reads; a non-repository folder's Diff was every line "added" (§15 Q2) |
| 4 | Explorer, untracked file | Diff of an all-added file | File | better, as on this Mac |
| 5 | Explorer, raster image or binary | the binary sentence | the same sentence, byte for byte | same |
| 6 | Changes list, commit, comparison | Diff | Diff | same |
| 7 | Quick open pick, link in a shared preview | "No changes" | the file, by kind | better |
| 8 | Search hit, Architecture row, `:line` | File at the line | File at the line | same |
| 9 | New File on a writable machine | Diff, "No changes" | File, empty, takes keys | better |
| 10 | A writable machine file | press File, then type | type at once | better; who may write unchanged (D7) |
| 11 | A share's file, live update, tab open in the landing mode | Diff follows | File follows (D6) | same (and a File view a person chose at the parent was stale, now it follows) |
| 12 | Re-open of an open tab | its mode | its mode | same |
| 13 | Read in flight, File landing | diff skeleton | editor skeleton | same |
| 14 | Read in flight, markdown Preview, any place | "This file is empty" for the read's length | skeleton (D3) | better |
| 15 | Large shared file | Diff of the cut bytes, band | File of the cut bytes (read only), the same band and sentence | same band; the text readable |
| 16 | Large machine markdown | Diff | Source, Preview deferred (D4) | better, as on this Mac |
| 17 | A phone, the door, the frozen sets | | no byte moves | same |
| 18 | (fix round) Machine markdown, its relative link or image | "No changes"; after a Preview press a link opens this Mac's file at that path, writable, and images load from this Mac | lands in its source (D9); after a Preview press a link opens that machine's file (D10), images as at the parent | better: the image fault stays behind the same press it was behind, and the link is right |
| 19 | (fix round) Share live update, two reads out at once (owner slower than the tick) | Diff shows the latest | File shows the latest (D6 as fixed) | same |

No row is worse. If the verifier finds one, the part that makes it is dropped and named, never the rule.

## 4. The design, file by file (builder `code`)

- `src/renderer/editor/store.ts`: the mode expression in `openFromRequest` loses its `req.remote !== undefined` arm;
  `canDiff` keeps it; the header's S5 rules and the "review" kind's paragraph say that a remote tab lands by the
  request's mode and the file's kind and keeps Diff one press away (one comment, no new export).
- `src/renderer/editor/tab-io.ts`: `loadRemoteDiff` gains D4's first-read demotion and D6's clean model move, both in the
  landing patch's neighbourhood, reading the tab once before the await and once after, as `refreshRepo` does. It imports
  `resetWorkingModel` and `getWorkingModel`, already imported at `:94-98`.
- `src/renderer/editor/markdown/MarkdownPreview.tsx`: exports `previewFaceOf`; the render reads it (D3).
- `src/renderer/tree/open-request.ts` (new): `explorerOpenRequest(input)` → `OpenFileRequest`, pure, with input
  `{ rootPath, rel, keep, throughLink, status, remote }` where `remote` is the tree's `TreeRemote | null` and `status` the
  row's `GitFileStatus | undefined`; mode `openModeFor(status) === 'diff' ? 'diff' : 'file'` for every root; the remote
  reference carried exactly as `openRel` carries it today.
- `src/renderer/tree/FileTree.tsx`: `openRel` keeps its `inert` early return and `isUnderLink` read and calls
  `explorerOpenRequest`; the stale comment goes.
- `CHANGELOG.md`: the one Fixed item (§11.4).

## 5. The words

None added, none moved. The skeleton is `OpeningSkeleton`'s existing "Opening editor…" and its shimmer. No sentence of
`binaryFileNote`, `sharedFileCut`, `sharedFilesReadOnly` or a machine band moves.

## 6. The rows (builder `code`), every title beginning with its id

Three new files. Every row is shown red on its named ablation of the SHIPPING source (a copy, restored by sha256), and
the ablation and its red row go in the builder's return. Paths and names invented (no person's name, no home of his).

**`src/renderer/editor/__tests__/p3822-remote-landing.test.ts`** (the store, `tab-io`, `tabIsReadOnly`; `../monaco-loader`
mocked with `getWorkingModel` and `resetWorkingModel` as spies over an in-memory model map; the bridge a per-path
recorder as §0.1's).

- **L1** An Explorer request (`mode: 'file'`) for an unchanged plain file on a machine and on a share lands File,
  `canDiff` true, `savedContents` the file, `headContents` the HEAD copy. *Ablation*: put `req.remote !== undefined`
  back in the mode expression → Diff.
- **L2** Markdown lands `readMarkdownMode()`: Preview with no stored preference, File with `file` stored, Split with
  `split` stored, both places. SVG lands Preview with `image` and `svg` true. *Ablation*: as L1.
- **L3** A raster image and a binary file on both places land with `image` false, read by ONE `machines.reviewFile` and
  never `fs.readImage` or `fs.readFile`, and `error` is the parent's `binaryFileNote(name)` byte for byte. *Ablation*:
  `image` true for a remote raster → `fs.readImage` called.
- **L4** A request with `mode: 'diff'` (a Changes-list row's shape and a session review's shape) lands Diff, both places;
  a remote commit lands Diff read by `machines.readCommitFile`. *Ablation*: drop `wantsDiff` from the mode expression → File.
- **L5** Every remote or shared tab of L1 to L4 has `canDiff` true; `setMode(id, 'diff')` on an L1 tab draws both sides
  already held, with no `git.showHead`, `fs.readFile` or second `reviewFile`. *Ablation*: `canDiff` loses its remote arm → false.
- **L6** Every remote landing reads through `machines.reviewFile` exactly once and never through a reader of this Mac.
  *Ablation*: route a File landing through `loadContents` → `fs.readFile` called.
- **L7** Read only, by kind (D7's table): a share's L1 tab is read only with or without a write folder; a machine's L1
  tab is writable with a folder and read only without; a saveCapped one read only. *Ablation*: the share clause out of
  `tabIsReadOnly` in a copy → writable (proves the row reads the predicate the tab is asked by).
- **L8** A re-open: a Changes-list tab then an Explorer request stays Diff; an Explorer tab set to Diff then re-opened
  stays Diff; nothing is read again. *Ablation*: the existing-tab arm patches `mode` from the request → moves.
- **L9** In flight: a File and a Preview landing are `loading: true` with `savedContents: ''` before the read answers,
  and `previewFaceOf` answers `skeleton` for that tab once ready (row P1 holds the face).
- **L10** A machine markdown whose source `previewDeferred` answers true lands `file` after its first read; the same
  tab, set to Preview by a person and read again, stays Preview. *Ablation*: the demotion out → Preview; or asked on
  every read → re-read moves it.
- **L11** A share's File-landed tab whose model exists: a move of the share's revision re-reads it and the model's text
  is the new file, once. Controls: a dirty tab (forced dirty) keeps its model; a read that answered after `savedContents`
  moved under it moves nothing; a read whose model was replaced moves nothing. *Ablation*: the model move out → the
  model holds the old text (FL's regression); each guard out → its control moves.
- **L12** A shared file past 90,000 bytes lands File, `truncated` true, `sharedSize` its size, `saveCapped` undefined,
  read only; a machine's past the save cap keeps `saveCapped`. *Ablation*: none needed (the parent's rows, re-asked
  under File; red if D4 or D6 touched them).

**`src/renderer/editor/markdown/__tests__/p3822-preview-face.test.ts`**

- **P1** `previewFaceOf`: loading with an empty source and everything ready → `skeleton`; loaded and empty → `empty`;
  loaded with text → `document`; not ready → `skeleton`; a load error → `error` whatever else. *Ablation*: the
  `loading` clause out → `empty` (the parent's face, §0.1 row 5).
- **P2** `MarkdownPreview` reads `previewFaceOf` for its body (read with the TypeScript parser: the face branch calls it,
  and no `source.trim() === ''` test sits outside it). *Ablation*: the render tests `source` itself again → red.

**`src/renderer/tree/__tests__/p3822-explorer-request.test.ts`**

- **T1** `explorerOpenRequest` for a machine root and a share root: a row marked `M`, `A`, `R` or `UU` asks `diff`;
  untracked, ignored or unmarked asks `file`; the `remote` reference is `{ machineId, machineLabel, repoPath }` of the
  tree; `throughLink` carried only when set; `preview` is `!keep`. *Ablation*: `remote === null &&` back → a marked remote
  row asks `file`.
- **T2** For a root on this Mac the request is the parent's byte for byte over the same rows (the parent's composition
  copied into the test as the control). *Ablation*: none (a control).
- **T3** The marks a remote tree is fed (`remoteStatusFilesOf` of a read entry, folded by `treeGitLane`) give
  `explorerOpenRequest` Diff for the modified file and File for the untracked one; an entry not yet read (`readAt` 0)
  gives File for both (D2's window, stated). *Ablation*: none (it pins the stated window).
- **T4** `FileTree.tsx`'s `openRel` calls `explorerOpenRequest` and composes no `mode` of its own (read with the
  TypeScript parser). *Ablation*: a literal `mode: 'file'` back in `openRel` → red.

## 7. Gates that read this phase's files

`npm run typecheck`, `npm run build` (gate:contract, gate:electron, gate:background, gate:checks, gate:onlyadd,
gate:sharedfolder among its inner gates), `npm test`. Path-triggered: **`conformance:save`** (`tab-io.ts`; its rules read
`refreshRepo` and the save path, which do not move; ~0.4 s) and **`conformance:redline`** (cheap insurance for
`tab-io.ts` and `store.ts`, ~33 s). The brief's `conformance:pocket` runs once as a no-change proof. No other row's
paths are touched (`FileTree.tsx` and `open-request.ts` are in no gate's list; `MarkdownPreview.tsx` is not
`conformance:preview`'s windowed half).

## 8. The probes (builder `probes`)

### 8.1 probe:p378 (`build/p378/probe-p378.mjs`, `build/p378/p382-files.mjs`, `build/p378/fixtures/**`)

- **The world.** `p382-files.mjs` adds ONE clean markdown file at the repository root, `guide.md` (invented words, a
  heading and two lines, no link, no image), committed in the first commit, so a share holds an unchanged markdown file.
  No folder is added. FT, FW and FH derive their truth from git and need no edit; F0 builds its own world
  (`build/p382/files-at.mts`) and is untouched. The builder shows the grader self-test green before and after.
- **FF gains `landing`** (beside `files`, never inside it, because its grader counts three keys): for `src/a.txt`
  (clean), `guide.md` (clean markdown), `pic.svg` (clean SVG), `notes.txt` (untracked), `README.md` (modified, its mark
  drawn) and `img.bin` (binary), each opened from the Explorer with no press: the tab's `mode` read from
  `window.__gmuxP268.read()` before anything is pressed, and what the editor body DRAWS (the Monaco text for File, the
  rendered `.md-content` text for Preview, an SVG element for SVG, the `.ed-state` title and body otherwise), and
  whether "No changes" appears anywhere in the editor. New FF clauses, graded at HEAD: `src/a.txt` and `notes.txt` land
  File drawing the owner's bytes; `guide.md` lands Preview drawing its heading; `pic.svg` lands Preview drawing the
  picture; `README.md` lands Diff drawing a diff; `img.bin` draws the binary sentence; no landing draws "No changes";
  `big.txt` lands File with the band and `Showing the first 90,000 of 90,001 bytes.` as today; for `src/a.txt`, Diff is
  offered on the mode control and pressing it draws "No changes" (Diff one press away), then File is pressed back.
- **FM** keeps its Preview press (README is modified, so it lands Diff at both builds); its comment "a markdown tab's
  own default (FF opened it and left it so)" is corrected.
- **FL** is unchanged and must stay green at HEAD over a File landing (D6 is what keeps it so).
- **FV, new: the parent, on the very same world.** When `P3822_PARENT_CHECKOUT` names a built `278bbaec` (refused,
  exit 2, when it names HEAD or another parent, when its `out/` is missing or older than its sources), after FD and
  before the joining copy is removed (RM): the HEAD joiner has quit; the SAME joining profile, HOME and socket are
  launched at `P3822_PARENT_CHECKOUT` through the helper (the owner stays up, still two Electrons at most), the share's
  tab brought forward, and FF's landing reading taken for the same six files. FV's need: the parent draws "No changes"
  for `src/a.txt`, `guide.md` and `pic.svg`, lands every one of the six in Diff, and draws the same `img.bin` sentence;
  a parent that does not show the defect reads UNREADABLE, never a pass. FV prints its reading beside FF's and grades
  only its need. It then quits by the native Quit row and the run continues as before. Without the variable FV is
  "not driven", said, never a pass. No schema moves between `278bbaec` and HEAD, so the profile is safe to open at the
  older build; FV reads a manifest copy after it quits and fails if a row was lost.
- **Arms the integrator and the verifier run**: `P378_PARENT_CHECKOUT`, `P382_PARENT_CHECKOUT`, `P3822_PARENT_CHECKOUT`,
  and `P378_ARMS` naming the arms that reach the files arms with those parents alone (the builder states the exact list
  in its return; the three later parents are not built for this phase).
- **Graders**: `build/p378/fixtures/graders-p382.json` (or a new `graders-p3822.json` beside it, the builder's call) gains
  an honest and a hostile reading per new clause (a hostile HEAD reading landing Diff with "No changes"; a hostile FV
  reading showing no defect, which must read UNREADABLE). `node build/p378/probe-p378.mjs --grader-self-test` green.

### 8.2 probe:p336 (`build/p336/probe-p336.mjs`, `build/p336/fixtures/**`)

- **R reads its landing before any press.** After each Explorer open, `window.__gmuxP96RemoteSurfaces.readEditor()`'s
  `mode` and the active tab's mode from `window.__gmuxP268.read()` are recorded as `landing` before `fileMode()` runs;
  `fileMode()` stays (it presses nothing when File is already on, and says so). New sub-steps on the same tab run:
  `notes.md` (clean markdown in the R fixture, `probe-p336.mjs:813`) opened from the Explorer, its landing and the
  rendered text `notes` in `.md-content`, Diff offered, Diff pressed → "No changes" drawn, Preview pressed back; then,
  after R's save has made `a.txt` modified on the far side, the `a.txt` tab closed, the Explorer row's `M` mark waited
  for (15 s, through the shadow root's row text or Pierre's git attribute), `a.txt` opened again: landing Diff drawing a
  diff. A mark that never appeared makes that one clause UNREADABLE, said, never a pass.
- **New R clauses, graded at HEAD**: `a.txt` landed File with no press; `big.txt` (untracked) landed File with no press,
  its chip as today; `notes.md` landed Preview drawing `notes`; Diff was one press away and drew "No changes"; the
  re-opened modified `a.txt` landed Diff. The existing R clauses are unchanged.
- **RP, new: R at the parent.** When `P3822_PARENT_CHECKOUT` names a built `278bbaec` (refused as FV refuses), R's drive
  runs FIRST at that checkout on a profile, HOME and socket of its own (`gmux-p336…`), through HEAD's own confirm and
  open path (the channels exist at both builds), then HEAD's R as today. RP's need: `a.txt`, `big.txt` and `notes.md`
  each landed Diff, `notes.md` drew "No changes", and a File press was needed before typing; a parent that does not
  show it reads UNREADABLE. Its reading is printed beside R's. `P336_PARENT_CHECKOUT` is NOT set for this phase (§15 Q1)
  and the run is `P336_ARMS=R`.
- **Graders**: `build/p336/fixtures/` gains `landing` fields in `head-record.json` (and the records the self-test grades)
  and a `parent-record-p3822.json` for RP, with hostile copies (a HEAD landing Diff for `a.txt`; an RP reading with no
  defect). `node build/p336/probe-p336.mjs --grader-self-test` green.

### 8.3 CLAUDE.md

One sentence appended to each of the `probe:p378` and `probe:p336` rows: "Since Phase 382.2 …" naming FF's landing
reading, FV and `P3822_PARENT_CHECKOUT` (p378), and R's landing reading, its `notes.md` and re-open sub-steps, RP and
`P3822_PARENT_CHECKOUT` (p336), each with "not yet measured" until the integrator's run, which the integrator replaces
with the measured time and load.

## 9. The gates each builder runs (exit code, time and load for each; one heavy command at a time)

Builder `code`: `npm run typecheck`; `vitest run` of its three new files and of `src/renderer/editor`,
`src/renderer/tree`, `src/renderer/scm`, `src/renderer/sharing`; `npm test`; `npm run conformance:save`; every ablation of
§6 in a scratch copy, each red on its own row, the shipping file restored by sha256. Builder `probes`: `node --check` of
each touched script; both grader self-tests; `npm run gate:electron`, `npm run gate:background`, `npm run gate:checks`.
Neither builder launches an Electron. The integrator: `npm run typecheck && npm run build && npm test`,
`conformance:save`, `conformance:redline`, `conformance:pocket`, then ONE probe:p336 run (`P336_ARMS=R` with
`P3822_PARENT_CHECKOUT`) and ONE probe:p378 run (§8.1's arms with its three parents), one at a time, and counts
Electrons and scratch tmux servers once at the end.

## 10. The proof for the verifier (Tier 2)

### 10.1 The app runs

probe:p336 R with RP and probe:p378's files arms with FV, run by the verifier itself, never read from the integrator's
report. Every new clause green at HEAD; RP's and FV's needs met at the parent (the defect shown live); FL green at HEAD.

### 10.2 Method 1, the attack (the verifier's own harness, not §6's rows)

Over the SHIPPING store at HEAD, by a harness the verifier writes (it may start from §0.1's): every opener of §3's
table × every kind (plain, markdown with each stored preference, SVG, raster, binary, changed, untracked, a rename, a
conflict) × machine and share; a dirty machine tab re-opened from the Explorer (mode and buffer untouched); a writable
machine tab typed into right after an Explorer open (dirty, saves through `putFile`) beside a share's tab that refuses;
a share's live re-read in File, Preview and Diff (each shows the new bytes; a dirty or raced tab does not move); a read
held 2 s (the face is the skeleton throughout, in File and Preview); a 1.5 MiB machine markdown (Source, Preview
deferred) and a 95,000-byte shared file (the band and its sentence); the Explorer request for a row before the marks
read and after. Anything worse than the parent is a finding.

### 10.3 Method 2, the parent measured

§0.1's harness re-run by the verifier at the parent and at HEAD, its readings diffed cell by cell (every changed cell is
one of §3.1's rows), and the live legs RP and FV beside HEAD's R and FF.

## 11. The two builders' files, and what the integrator reconciles

### 11.1 Builder `code`

`src/renderer/editor/store.ts`, `src/renderer/editor/tab-io.ts`, `src/renderer/editor/markdown/MarkdownPreview.tsx`,
`src/renderer/tree/FileTree.tsx`, `src/renderer/tree/open-request.ts` (new),
`src/renderer/editor/__tests__/p3822-remote-landing.test.ts` (new),
`src/renderer/editor/markdown/__tests__/p3822-preview-face.test.ts` (new),
`src/renderer/tree/__tests__/p3822-explorer-request.test.ts` (new), `CHANGELOG.md` (the one Fixed item). It touches no
existing test file; if one turns red it says which and why rather than editing it, and the integrator rules.

### 11.2 Builder `probes`

`build/p378/probe-p378.mjs`, `build/p378/p382-files.mjs`, `build/p378/fixtures/**`, `build/p336/probe-p336.mjs`,
`build/p336/fixtures/**`, and in `CLAUDE.md` the `probe:p378` and `probe:p336` rows only. It touches nothing under
`src/`.

### 11.3 The integrator reconciles

The probes' readers against the shipped surfaces: the FF and R drives read `.md-content`, `.ed-state`, the mode control
(`.ed-mode button[role="radio"]`, `aria-label` `Diff`, `File`, `Preview`) and `window.__gmuxP268.read()`, none of which
the code builder moves; if one moved, the probe follows. It runs §9's battery and the two app runs, fills §As built, and
writes the menus line (§11.5). It adds nothing to `HELPER_USER_FLOOR` and moves no contract line; if `gate:contract` is
not byte for byte, that is a finding, not a regeneration.

### 11.4 The CHANGELOG

Under `## Unreleased`, a new `### Fixed` after `### Added`, one item, the link left to the follow-up:

`- A file opened from the Explorer of a project on another Mac, or of a project shared with you, now shows the file itself (rendered for markdown) instead of an empty "No changes" diff, and opens as a diff only when the Explorer marks it changed`

### 11.5 The menus line for the commit body

`Menus: none moved. No surface was added, renamed or removed.`

### 11.6 For the backlog and the tortie.sh page (the main session)

The running-log line and the follow-up's link are the main session's. tortie.sh is synced only at a release.

## 12. Stated, not fixed (each for a later entry, or kept on purpose)

- A raster image on another machine or a share still draws "<name> is a binary file. There is no text diff to show."
  (§3 D1). Drawing it needs a read of its bytes over there, which no channel offers; a later phase.
- In the window before a remote tree's marks first read, and in a folder that is not a repository there, a changed
  file lands in File (D2, §15 Q2).
- A machine's open tab is read once, at open; only a share's tab follows the owner live (Phase 382 D24). Unchanged.
- Pressing Preview on a remote `.html` tab is as at the parent; this phase lands it in Source exactly as before.
- (fix round) A markdown file on another machine lands in its source, not rendered (D9). Its Preview, one press away as
  at the parent, still resolves relative images against this Mac's disk at that machine's path, because Phase 382.1 D3
  pins a non-shared document's resolution. Drawing them as not loaded, or from that machine, needs his ruling to move
  382.1 D3, and then a machine's markdown may land in Preview by the stored mode.

## 13. What is NOT in this phase

Writing to a shared project's files. Change marks for a tree that has none (both remote trees already carry them). Any
change to the files door, its routes, caps or main. The phone. Any new channel, setting, word or menu row. A raster
image reader for another machine.

## 15. Open questions for him, with the default the build proceeds on

- **Q1 (for the main session first).** probe:p336's `P336_PARENT_CHECKOUT` must be a built `2867bc39` (its own header,
  line 9), which this phase did not build. **Default:** this phase runs `P336_ARMS=R` with the new
  `P3822_PARENT_CHECKOUT` (`278bbaec`) leg RP and does not set `P336_PARENT_CHECKOUT`; the 336 parent arms are not this
  phase's. Build `2867bc39` only if the whole probe:p336 battery is wanted.
- **Q2.** A changed file opened from the Explorer of another Mac before that Mac's change marks have arrived (or in a
  folder there that is not a repository) shows the file with Diff one press away, as on this Mac before its git status
  reads. The alternative is to land Diff until the marks arrive, which keeps "No changes" for every unchanged file in that
  window. **Default:** File (the first).
- **Q3.** A raster image on another Mac keeps today's sentence rather than a picture. **Default:** keep it.

## §As built (the integrator, 2026-12-10)

**What landed, by builder.** Builder `code` built §4 and §6 as written: `openFromRequest`'s mode expression without its
`req.remote` arm, `canDiff` keeping it; `loadRemoteDiff`'s first-read demotion (D4) and clean model move (D6) beside the
landing patch; `previewFaceOf` (D3) read by `MarkdownPreview`'s body and `data-md-stream`; `src/renderer/tree/open-request.ts`'s
`explorerOpenRequest`, which `FileTree.openRel` calls; three new test files (102 tests: L1 to L12 in 43, P1 and P2 in 7, T1 to T4
in 52); the one Fixed item. Its four departures from the wording: L3 goes red on `image` and `mode` (the remote read
branch comes before `fs.readImage`, so no `readImage` call can be the witness); L10's re-read is shown on a share's tab
(only a share's tab is read again); L11 has three dirty controls and two more ("an unchanged re-read resets nothing",
"the first read moves no model"); L4's shapes are `source: 'machine'` and `'history'` (`'scm'` does not type-check). 21
ablations of the shipping source, each red on its own row (`scratch/p3822/code/ablate.out`). No existing test file
moved: §0.1's trial held, no shipping row pinned a remote open's mode. Builder `probes` built §8 with two moves the
integrator accepts: FV runs after FD and the preflight refuses FV with RM (RM runs inside the HEAD joiner's launch, before
FD, and removes the Mac FV reopens), and FV ends through the helper's teardown, as every launch of probe:p378 does,
never the native Quit row. 13 ablations of its graders, each red.

**What the integrator changed (all in `build/p336/probe-p336.mjs` and `CLAUDE.md`; nothing under `src/`).**
1. **Every probe:p336 launch takes probe:p292's three switches against occlusion** (`--disable-backgrounding-occluded-windows`,
   `--disable-renderer-backgrounding`, `--disable-background-timer-throttling`). The first run passed R; the next two read R
   and RP UNREADABLE: the one Monaco in the document had a zero rectangle and laid no line out (`[{"shown":false}]`) while
   the tab was in File, at the parent and at HEAD alike, because the window sat behind his own and Chromium stopped
   drawing it. Not this phase's code; the probe's reader. With the switches, two runs out of two read every arm.
2. **`drawsText` reads the visible editor panel's Monaco**, as `EDITOR_FACE_JS` reads it, never the document's first, and
   an unreadable a.txt now says what the editor drew and what the tab held (words and booleans only).
3. **RP's far tmux server is ended and proven gone** in RP's own `finally`, by `build/scratch-tmux.mjs`'s `endScratchServer`
   under the loopback machine's `TMUX_TMPDIR`. The parent's app starts it on the machine under RP's own socket name
   (`gmux-p336rp-…`), which neither the helper (this Mac's socket) nor `build/with-scratch-machine.mjs` (the harness
   socket's far server alone) reaches: the four runs before the fix left one each (ended by the integrator by pid after
   reading each command line; their socket folders were already gone). RUN's `farLeft` now counts it.
4. **`P336_HIS_COUNT=helper`**, because the brief allows `-L gmux` only in `build/electron-run.mjs`'s census and probe:p336
   reads his server itself (`tmux -L gmux list-sessions -F x`). With it the probe reads nothing of his server, the
   helper's census reads it around every launch (each names its scratch socket), and RUN's count clause is said "not
   graded" rather than graded or UNREADABLE. The default is unchanged, so the self-test's 55 clauses and 192 checks hold.
5. `CLAUDE.md`'s two probe rows: the measured times below in place of "not yet measured", the p378 run's arm list as run,
   and the p336 row's three changes above.

**Seams reconciled.** The probes read `.ed-panel`, `.ed-body`, `.ed-state`, `.ed-pierre-content`, `.md-content`,
`img.imgv-img`, `.ed-skeleton`, `.ed-mode button[role="radio"]` with `aria-label` and `window.__gmuxP268.read()`; the code
builder moved none of them (`MarkdownPreview` still draws `OpeningSkeleton` inside `.md-content`). Duplicated blocks:
a scan of every changed file for a repeated run of 10 (and of 6) meaningful lines touching an added line found none
(`scratch/p3822/integ/dups.mjs`, which finds 3-line repeats, so it reads). The contract baseline was not regenerated and
`gate:contract` is byte for byte. `HELPER_USER_FLOOR` stays 201.

**The battery, in order** (logs under `scratch/p3822/integ/logs/`; load is the 1-minute average).

| Command | Where | Exit | Numbers | Load |
| --- | --- | --- | --- | --- |
| `npm run typecheck` | history block | 0 | 12 s; boundaries 0 violations, no runtime cycles | 62 |
| `npm run build` | history block | 0 | 93 s; gate:contract byte for byte, gate:onlyadd PASS (5 frozen sets, 886 requests), gate:sharedfolder PASS, gate:electron floor 201 | 128 → 86 |
| `npm test` | history block | 1 | 1,351 files; 5 failed, 26,390 passed, 40 skipped; 193 s | 80 → 77 |
| the four sandbox failures again (`process-table.native`, `ps.native`, `p269-env-names`, `protocol.test`) | outside, scratch HOME | 0 | 46 tests over three files, then `protocol.test` 36 with the system `TMPDIR` (its fixture needs the temporary folder behind a link, which a `/private/var/tmp` `TMPDIR` is not) | 72 |
| `p379-secret-env.native.test.ts` | outside, one lock slot | 0 | 12 tests, 9.5 s | 63 |
| `npm run gate:sharedfolder` | history block | 0 | PASS, 6 clauses, 33 ablations, 6.1 s | 56 |
| `npm run conformance:pocket` | history block | 0 | PASS, 271 rules, 36,935 checks, 76.5 s | 49 → 24 |
| `npm run conformance:redline` | history block | 0 | every rule passed, 28 s | 23 → 18 |
| `npm run conformance:save` | history block | 0 | every rule passed, 1 s | 24 |
| `npm run gate:onlyadd` | history block | 0 | PASS, 2 s | 23 |
| `node build/p378/probe-p378.mjs --grader-self-test` | history block | 0 | 46 graders, 241 clauses | 10 |
| `node build/p336/probe-p336.mjs --grader-self-test` | history block | 0 | 55 clauses, 192 checks (again after every edit) | 10 |
| `gate:electron`, `gate:background`, `gate:checks` after the p336 edits | history block | 0 | floor 201; 4 starts each in a `finally` | 10 |
| `npm run build` and `gate:checks` on the final tree | history block | 0 | 159 s; the same gates green | 7.5 → 36 |

**probe:p378** (`P378_ARMS=SH,LK,JN,F0,FS,FT,FF,FW,FH,FL,FR,FX,FM,FK,FQ,FD,FV,FP,FO,FN`, the three parents, one lock slot):
exit 0, **23 arms passed, 0 failed, 0 unreadable, 400 s, load 14.5 falling to 8.1.** FF landed at HEAD: README.md Diff
(a diff), notes.txt File (text), src/a.txt File (text), guide.md Preview (markdown), pic.svg Preview (picture), img.bin
File (its error state), big.txt File. **FV, the parent `278bbaec` on the same world**: README.md Diff, notes.txt Diff,
src/a.txt, guide.md and pic.svg Diff with "No changes", img.bin Diff with the same error state: his report, live. FL
(live, within two ticks) passed at HEAD over a File landing, which is D6.

**probe:p336** (`P336_ARMS=R`, `P3822_PARENT_CHECKOUT`, `P336_HIS_COUNT=helper`, no `P336_PARENT_CHECKOUT`, through its npm
script on the loopback machine, one lock slot): five runs. Run 1 (before the integrator's changes): R PASS, RP
UNREADABLE (occlusion), exit 2, 55 s. Runs 2 and 3: R and RP UNREADABLE, the diagnosis above, exit 2, 94 and 95 s. Runs 4
and 5 (the switches; run 5 also the far-server teardown): **exit 0, R, RP and RUN PASS, 22 s each, load 8.0 to 8.9.**
RP, the parent: a.txt Diff "No changes" and File pressed before typing; big.txt Diff; notes.md Diff "No changes"; a.txt
again Diff (a diff, its mark read). HEAD: a.txt File with no press; big.txt File; notes.md Preview (markdown); a.txt
again Diff (a diff, its mark read). Run 5 left no far server.

**Leftovers.** Electrons of this run at the end: 0 (CLAUDE.md's count lists only his own Tortie, its crashpad handlers
and other applications' handlers, none naming a profile of this run). Scratch tmux servers: 4 ended by the integrator
(the RP far servers of runs 1 to 4), 0 left. Two ssh control masters the app's machine connection leaves to expire
under `ControlPersist` (one per launch; earlier ones expired on their own) ended by pid after reading their command
lines. Every lock slot released.

**His history**, before the integrator's first command and after its last: `743164 1796927096` and
`23166 1790702242`, unmoved across every run.

**Menus.** `Menus: none moved. No surface was added, renamed or removed.`

**Stated, not fixed.** §12's four stand. probe:p336's other arms still read his `-L gmux` count unless
`P336_HIS_COUNT=helper` is set; the default was kept so no recorded verdict moves. Its ssh control masters outlive a
run until `ControlPersist` ends them; that is the app's own connection and predates this phase.

### The fix round (2026-12-10)

**What the two verdicts found, and what was done.** Both answered needs_work.

1. **Major (attack): a share's live re-read with two reads out at once left the File view one version behind.** D6 asked
   `refreshRepo`'s identity clause (the baseline still the one the read began from), so the later of two overlapping reads
   moved nothing while the tab held the latest; the parent's Diff landing showed it. **Fixed** in `loadRemoteDiff`
   (`tab-io.ts`): a re-read moves a clean model when the model's text is bytes a read brought, the tab's
   `savedContents` now or when the read began, and is not these bytes already; the model identity and baseline identity
   clauses are gone. Typing marks the tab dirty in the same turn, so a dirty tab or a model holding other text is never
   moved. L11's "savedContents moved under it" control, which pinned the defect, is replaced by two overlap rows (in order:
   the File view ends on v3; out of order: it ends on the bytes the tab holds, which is what the parent's Diff shows) and a
   control (a model holding text no read brought, the tab still clean, moves nothing); a model replaced by one holding the
   tab's bytes follows, and one holding other text does not.
2. **Major (both): a machine's markdown in Preview, on the default face, opened a link as this Mac's file and loaded
   images from this Mac.** **The link is fixed (D10)** and **the default face is dropped (D9)**: a machine's markdown lands
   in its source. The image half needs 382.1 D3 moved, which is his ruling; stated in §12.
3. **Minor (attack): "a Changes-list open stays Diff" rested on two unpinned literals.** **Fixed** by T5 in
   `p3822-explorer-request.test.ts`: every `requestOpenFile({...})` carrying a `remote` in `ScmSection.tsx` and
   `session-actions.tsx` names `mode: 'diff'`, read with the TypeScript parser, each with an in-file reader shown red.
4. **Nit (attack): `p277-store-close-and-policy.test.ts` fails two tests when the renderer directories run together and
   passes alone, at HEAD and at the parent.** Not this phase's and not touched; it did not fail in this round's `npm test`.

**Files this round changed.** `src/renderer/editor/store.ts` (D9, one import), `src/renderer/editor/tab-io.ts` (D6's
clause), `src/renderer/editor/markdown/MarkdownPreview.tsx` (D10), the three new test files (L2, L9, L10's title, L11;
P3; T5), `build/p336/probe-p336.mjs` (notes.md's link line in the far repository, notes.md read in File with Source
pressed back, the link step and `R_LINK_CLAUSE`, `R_NOTES_CLAUSE`, the printed line), `build/p336/fixtures/` (the three
HEAD records and the two RP records gain `link`; HEAD's notes.md lands `file`; the hostile HEAD record's link opens on
this Mac and its R fail list names `R_LINK_CLAUSE`), `CLAUDE.md` (the probe:p336 row), `CHANGELOG.md` (the item: a
shared project's markdown rendered; a link in a markdown file on another Mac opens that Mac's file), this file.

**Ablations of the shipping source**, in an APFS clone (`scratch/p3822/fixer/abl`), each restored by sha256
(`scratch/p3822/fixer/ablate.out`), every one red on its own rows: A1 the build's baseline-identity clause back (L11's two
overlap rows); A2 the shown-text clause out (the two "other text" controls); A3 `!current.dirty` out (went-dirty control);
A4 machine markdown by the stored mode (L2 machine none and split, L9 machine); A5 the machine link arm out (P3 and its
reader); A6 `machine` taken for every remote (P3); A7 `ScmSection` asking `'file'` (T5); A8 a session review asking
`'file'` (T5). The attack's P4b and P9 plants are A7 and A8.

**The battery** (logs under `scratch/p3822/fixer/`; load is the 1-minute average).

| Command | Where | Exit | Numbers | Load |
| --- | --- | --- | --- | --- |
| `vitest run` the three p3822 files | history block | 0 | 113 tests (46, 11, 56; were 102) | 5.9 |
| the eight ablations | history block, the clone | each red | see above | 8.3 |
| `npm run typecheck` | history block | 0 | 10 s; boundaries 0 violations, no runtime cycles | 8.0 |
| `npm run build` | history block | 0 | 63 s; gate:contract byte for byte, gate:onlyadd PASS (5 sets, 886 requests), gate:sharedfolder PASS, gate:electron floor 201 | 8.0 → 8.2 |
| `npm test` | history block | 1 | 1,351 files; 5 failed (the same four sandbox-bound files as the integrator's), 26,401 passed, 40 skipped; 152 s | 8.5 → 53.8 |
| those four files again | outside, scratch HOME | 0 | 10 tests over three files with a scratch `TMPDIR`, then `protocol.test` 36 with the system one | 49.9 |
| `npm run conformance:save` | history block | 0 | every rule passed, under 1 s | 43 |
| `npm run conformance:redline` | history block | 0 | every rule passed, 26 s | 43 → 32 |
| `node build/p336/probe-p336.mjs --grader-self-test` | history block | 0 | 56 clauses, 193 checks | 8 |
| `node build/p378/probe-p378.mjs --grader-self-test` | history block | 0 | 46 graders, 241 clauses | 7.4 |

**probe:p336** (`P336_ARMS=R`, `P3822_PARENT_CHECKOUT`, `P336_HIS_COUNT=helper`, one lock slot), three runs. Runs 1 and 2
(exit 1; 34 s at 24.6 → 21.0 and 48 s at 17.6 → 12.6) failed one clause, the probe's own: it pressed "File" to go back
from Diff on notes.md, and a markdown tab's File view is labelled "Source" (`EditorPanel.tsx`), so no switch was found.
The press is now the landing's own label. **Run 3: exit 0, R, RP and RUN PASS, 37 s, load 11.5 falling to 10.8.** HEAD:
a.txt File (text) with no press; big.txt File; notes.md File (text), Source pressed back; its link opened
`machine:…:a.txt`; a.txt again Diff (a diff, marked). RP, the parent: a.txt Diff "No changes", File pressed; big.txt
Diff; notes.md Diff "No changes"; its link (behind a Preview press) opened the path as a tab of this Mac; a.txt again Diff.

**probe:p378** (the integrator's `P378_ARMS` and three parents, one lock slot): **exit 0, 23 arms passed, 0 failed, 0
unreadable, 395 s, load 10.7 falling to 8.6.** FF (a share's guide.md lands Preview, the rest as before), FL (live within
two ticks over a File landing, D6 as fixed) and FV (the parent shows his report) pass.

**Not run.** `conformance:pocket` (no pocket path moved); `p379-secret-env.native.test.ts` (the integrator's lock-slot
run; nothing it reads moved); a live drive of two overlapping share re-reads (the store rows L11 drive the shipping store,
the attack's own harness found it there); a machine markdown's image drawn live (D9 keeps it behind the Preview press, as
at the parent). The dup scan (`scratch/p3822/integ/dups.mjs`, windows of 10 over the tracked files this round touched)
found none.

**Leftovers.** Electrons of this round at the end: 0 (the count lists his Tortie, its crashpad handlers and other
applications' handlers, none naming a profile of this round). Processes naming this round's scratch or a `gmux-p336` or
`gmux-p378` socket: 0. Scratch tmux servers left: 0 (RP's far server ended in its `finally`). Every lock slot released.

**His history**, before the first command and after the last: `743164 1796927096` and `23166 1790702242`, unmoved.
