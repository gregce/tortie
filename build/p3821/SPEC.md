# Phase 382.1 — the commit's security review of Phase 382 — Shared Projects, Sessions: a shared document is told by where its tab came from, never by how its root is spelled — SPEC

Written by the spec step on 2026-12-08 in `/private/var/tmp/tortie-wt/wt-p3821`, a detached worktree at origin/main
`38312891` (Phase 382 landed unreleased at `8cf6e2aa`, this phase queued). **`git diff 38312891` in the worktree must be
exactly Phase 382.1's delta**, this file included. THE PARENT is `/private/var/tmp/tortie-wt/wt-p3821-parent` (`38312891`,
the same code as `8cf6e2aa`). probe:p378's files arms read two recorded parents: `/private/var/tmp/tortie-wt/wt-p3821-p378parent`
(`aef94984`, `P378_PARENT_CHECKOUT`, always) and `/private/var/tmp/tortie-wt/wt-p3821-p382parent` (`feec9c0e`,
`P382_PARENT_CHECKOUT`, for FP, FO, FN, FK and FQ). The main session built all three; each
`scratch/p3821/main/build-wt-p3821-<name>.log` ends `exit 0`. Nobody edits or installs anything in any parent.

**What binds this spec, in order.** CLAUDE.md, `docs/method/` (HOW-WE-VERIFY-THIS.md §1 read) and `docs/BACKLOG.md`
"## Phase 382.1" whole. Then `build/p382/SPEC.md` D27 and its fix round's item 5 (the anchor's scheme rule), each moved only
where this phase's charter moves it. His standing rulings bind: **no regression against today** (a scenario worse than the
parent is a defect: fix it or drop the part, and name which); a phone is answered as before (no phone byte, route, hash line
or frozen set moves; `gate:onlyadd` green); just enough words; no tmux vocabulary on screen; native menus only; nothing
released, tagged, version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `fix(sharing): a shared document stays shared whatever its project is called` (the entry's) |
| First body line | `Phase 382.1: a joined project's name cannot make its documents read as this Mac's` (the entry's) |
| Semver | **None of its own. Folded into Phase 382's `### Added` item under `## Unreleased`, with no words moved.** Phase 382 is unreleased, so no person has met the hole in a release; nothing a person meets changes for an honest share (§3.1), and CHANGELOG.md's rule is "nothing a person will not hit". The fold is the item's link: the FOLLOW-UP docs commit appends this phase's hash to 382's item as a second link, `([`8cf6e2aa`](…)), ([`<hash>`](…))`, and the phase commit's body says "folded into Phase 382's Added item, unreleased; no words move". No `### Fixed` heading is added (§15 Q2) |
| Lane | Build: Spec → Build (ONE builder, `main`) → Integrate → Verify (Tier 2, with an attack) → [Fix once → Reverify] → Commit |
| Tier | **2, with an attack** (the entry's). It decides what a document from another Mac may load or open on this one, and refuses bytes another person's link carries; nothing it touches spawns a process, holds a credential, writes a file or moves a session. Budget: the gates, ONE app run (probe:p378's files arms beside the two recorded parents, §8), and **three independent methods**, named: **(1) a hostile fixture** the verifier writes itself (forged names beyond §6's list, forged roots, a stored record planted by hand), **(2) the attack** of §10.2 (six hostile edits of the shipping source, each red on the row that owns it), and **(3) the parent measured**: this step's harness (§0.1) run again by the verifier at the parent and at HEAD |
| The cure | Two halves, both required. **(1)** `projectNameOf` in `src/main/sharing/link.ts` refuses a name holding `/`, but for the one name an honest Mac sends holding it, exactly `/` (a volume root's, §0.1 R). **(2)** The preview decides "shared" from the TAB: `MarkdownPreview.tsx` hands `MarkdownDocument` a required `shared` flag read from `tab.remote`'s `share:` machine id, and both resolvers and the anchor's scheme rule take it; `isSharedDocRoot` is removed. Half (2) is what makes the volume root and every join stored before this phase safe; half (1) narrows what a forged link can spell |
| Menus | **None moves, none is added, none is renamed or removed** (CLAUDE.md's menu rule met by naming that) |
| Contract | **Does not move.** `docs/audits/contract-baseline.txt` records invoke channels, the schema, `gmux.*` storage keys, `GMUX_*` env names, smoke modes and bundle refusal counts. This phase changes renderer-internal signatures (`resolveAssetSrc`, `resolveLinkPath`, `previewComponents`, `MarkdownDocumentProps`) and one main-internal function's answers (`projectNameOf`, not exported); no shared type, no channel, no event, no key, no env name, no smoke mode. `gate:contract` byte for byte; no regeneration |
| `HELPER_USER_FLOOR` | **Unchanged (201, `build/assert-electron-teardown.mjs:777`).** No script that launches an Electron is added or moved; this step's harness is scratch and never committed |
| CHANGELOG | No line moves in the phase commit (Semver row). The follow-up adds this hash to 382's item (§11.4) |

## 0. The hard rules (the builder, the integrator, every verifier, the fixer, the reverifier)

The brief's rules bind whole. No commit, stage or stash anywhere; his checkout (`/Users/gdc/gmux`) and `/Users/gdc/runstory`
read only; no `npm install` or `npm ci`, no dependency moves. Every command that starts no Electron and needs no `/bin/ps`
runs under `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (for `npm run build`, `SB_ENV="TMPDIR=<scratch>/tmp/"`);
the rest outside it with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and
`TERM_PROGRAM` unset and `NPM_CONFIG_UPDATE_NOTIFIER=false`. Never Electron, a smoke or a probe under `sandbox-exec`. Every
Electron through `build/electron-run.mjs` inside `build/harness-socket.mjs`, under a lock slot (`zsh
/private/var/tmp/tortie-ops/lock.sh try p3821-<role>`, released in a trap or `finally`). `uptime` before each heavy command,
waiting while the 1-minute load is above 150; `df -h /System/Volumes/Data` before a build or a probe, stopping under 8 GB.
`stat -f '%z %m' ~/.zsh_history ~/.bash_history` before and after every run. No real agent, key, network, Tailscale, ssh,
`gh`, `open`, `lsregister` or Apple Event; a link is an `open-url` event emitted in main. `-L gmux` only in
`build/electron-run.mjs`'s census. Every process started is ended by pid in a `finally`, its command line read again by
`ps -p <pid> -o command=` right before the signal; a probe's `gmux-p378…` servers are ended through `build/scratch-tmux.mjs`.
The repository is public: "he" and "the second person", no names, no host name of his machines; every name in a committed
fixture is invented. smoke, smoke:t1, smoke:t3 and packaging are the main session's.

## 0.1 What the parent does, run rather than read (each binds)

The five files this phase reads and moves are byte for byte the same at the parent, in this step's copy of it and in the
worktree (sha256, first 16: `link.ts` `909976a1dacf6a84`, `sessions.ts` `4cab025a4071f072`, `asset-url.ts`
`84127028e820c823`, `markdown-impl.tsx` `ab8c235284e3f3ff`, `MarkdownPreview.tsx` `2cebae7d9aff7af7`, and the composer
`src/main/pocket/invites.ts` `8e103f372e883242`).

**The harness.** Two vitest files, run from inside a `cp -Rc` copy of the parent with its `.git` file removed
(`scratch/p3821/spec/clone`, removed at the end of this step), over the parent's OWN modules:

- `scratch/p3821/spec/harness/p3821-spec-main.test.ts` (sha256 `3baf18d9…2109eb28`): `p378-invite.test.ts` whole (its
  mocks of `electron`, the logger and `node:crypto`, and its `host()` and `share()`), with one describe appended
  (`harness/append-main.ts`, `594487b9…2c1a1af`) that drives the SHIPPING composer (`PocketInvites.draft` and `confirm`),
  the SHIPPING parser (`parseJoinLink`) and the SHIPPING `folderTokenOf`. Readings: `scratch/p3821/spec/out/parent-main.json`
  (`a9882086…e3e641b`).
- `scratch/p3821/spec/harness/p3821-spec-preview.test.ts` (`0cb97ebe…52e61bb0`): the window stubbed as `p382-shared-editor.test.ts`
  stubs it (with `window.open` recorded), then the SHIPPING `resolveAssetSrc`, `resolveLinkPath`, `isSharedDocRoot`,
  `sharedLinkRequest` and `previewComponents(…).a`, rendered with `react-dom/server`. Readings:
  `scratch/p3821/spec/out/parent-preview.json` (`305909b6…12821984`).

The harness and the readings stay in `scratch/p3821/spec/{harness,out}/` for the verifier (§10.3); the copy does not.

Each ran under the history block, exit 0, in 1.3 s and 1.0 s at a 1-minute load of 6 to 8.

**(a) A forged link is read, and its token begins with `/`.** The honest link the composer wrote for `P1` (named `p1`),
with its `n` replaced by the base64url of each name, through the parent's `parseJoinLink`, then `folderTokenOf(name, from)`:

| `n` | Parent's reading | Token |
| --- | --- | --- |
| `p1` (the honest name) | ok | `p1 on mac` |
| `/x` | **ok** | **`/x on mac`** |
| `/` | ok | `/ on mac` |
| `a/b`, `./x`, `../x`, `x/`, `//`, `/..` | **ok**, each | `a/b on mac`, `./x on mac`, `../x on mac`, `x/ on mac`, `// on mac`, `/.. on mac` |
| ` / ` (not trimmed) | refused `n` | — |
| `.`, `..` | ok | `. on mac`, `.. on mac` |
| `a\b`, `\` | ok | `a\b on mac`, `\ on mac` |
| `a∕b`, `∕x` (U+2215), `a／b`, `／x` (U+FF0F) | ok | the same with ` on mac` |
| `my app`, `v1.2.3`, `café über`, `プロジェクト` | ok | the same with ` on mac` |

**(R) THE ENTRY'S PREMISE IS REFUTED FOR ONE HONEST CASE.** The entry says "No honest link can carry it: the owner sends a
folder's last segment, which holds no `/`". The composer sends the PROJECT'S NAME first (`inviteNameOf(name, folder)`,
`src/main/pocket/invites.ts:306`, `name` from `projectNameOf` in `src/main/pocket/ipc.ts:3100`), and a project opened at the
volume root is named `/` by Phase 74's fallback (`projectNameForPath('/')`, `src/main/projects/name.ts`); `/` is a scope
project (`isPocketScopeProject('/')` is true) and passes `isInviteName`. Driven: the shipping composer shared `/` named
`projectNameForPath('/')`, its link carries `n`, the parser reads it ok with name **`/`**, and the token is **`/ on mac`**.
So an HONEST volume-root share's tab begins with `/` at the parent, and its documents read as this Mac's exactly as a forged
one's do (b). Two consequences bind: refusing every `/` in `n` would make that honest share unjoinable at HEAD where the
parent joined it (a regression, D1), and only the tab flag (D3) cures the honest case.

**(b) On a root beginning with `/`, the parent's preview reads the document as this Mac's.** Over the forged root
`/x on Their Mac`, the forged `/.. on Their Mac` and the volume root's honest `/ on Their Mac`, file `<root>/docs/README.md`
(each identical in shape):

- `isSharedDocRoot(root)` is **false**.
- **Images load from this Mac's disk:** `/a.png` → `gmux-asset://local/x%20on%20Their%20Mac/a.png`; `a.png` →
  `…/x%20on%20Their%20Mac/docs/a.png`; `../../../../Users/someone/pic.png` and `/../../../Users/someone/pic.png` →
  **`gmux-asset://local/Users/someone/pic.png`**, an image anywhere on this Mac, which main's handler
  (`src/main/assets/protocol.ts`) serves; `https://…` → `remote` (the blocked badge); `data:` → `inline`, drawn.
- **The anchor's scheme rule is skipped:** `https://example.invalid/a` is drawn as a live
  `<a href="https://example.invalid/a" title="https://example.invalid/a">` whose click calls `window.open` (main's
  window-open handler sends it to the system browser); `mailto:` is a `<span>` only because `resolveLinkPath` refuses a
  scheme.
- **Links resolve to this Mac's paths, but do not open there.** `../../../../etc/hosts` resolves to **`/etc/hosts`** and
  `/etc/hosts` to `/x on Their Mac/etc/hosts`, each drawn as a live `<a>` titled with that path. The OPEN is refused by
  `MarkdownPreview`'s own `onOpenFile`, which already reads the tab (`shared`, from `tab.remote`) and hands the path to
  `sharedLinkRequest`: `/etc/hosts` is outside `<root>/` and opens nothing; `<root>/etc/hosts`, `<root>/docs/b.md` and
  `<root>/src/a.txt` open THROUGH THE SHARE (relPath `etc/hosts`, `docs/b.md`, `src/a.txt`). So the link half of the
  entry's charter ("a link resolves to a file on this Mac") is a resolution and a title, not an open; D27's "a link
  beginning `/` does nothing" is broken (it opens `etc/hosts` through the share), and the image half is the real hole.
  Over `/.. on Their Mac` no in-share open is possible (the prefix test fails for every path the normalizer folds).

**(c) On the honest token the parent refuses as D27 says.** Over `p1 on Their Mac`: `isSharedDocRoot` true; all six images
`unsupported`; `/etc/hosts`, `../../../../etc/hosts` and `/src/a.txt` resolve to null; `./b.md` → `p1 on Their Mac/docs/b.md`
and `../src/a.txt` → `p1 on Their Mac/src/a.txt`, each opening through the share; `https`, `mailto` and `/etc/hosts` anchors
are `<span>x</span>`; `window.open` was never called. **The control**, `/Users/someone/p1` (this Mac): images `local` under
the root (`/a.png` → `gmux-asset://local/Users/someone/p1/a.png`), the web anchor a live `<a>`, `/etc/hosts` →
`/Users/someone/p1/etc/hosts`. These are the readings D3 must keep byte for byte for every tab that is not a share.

## 1. The answer first

`src/main/sharing/link.ts`'s `projectNameOf` refuses a name holding `/` (U+002F) anywhere, but for the name that is exactly
`/`, the one an honest Mac sends holding it (its volume root, §0.1 R): a refused name refuses the link with the word `n` and
`This is not a Tortie link.`, as every refused key does. No other name moves; `folderTokenOf` does not move; a join stored
before this phase is kept and drawn as it is.

The preview decides "shared" from the tab. `MarkdownPreview.tsx` already reads the tab's share for its link opens (`const
shared = …tab.remote… isSharedMachineId(tab.remote.machineId)`); it now also hands `MarkdownDocument` a REQUIRED
`shared={shared !== null}`. `previewComponents`, `resolveAssetSrc` and `resolveLinkPath` each take a required `shared:
boolean`, and the one predicate they ask, `readsAsShared(shared, rootPath)` in `asset-url.ts`, is `shared ||
!rootPath.startsWith('/')`: the tab's flag decides, and a root that names no folder (an honest token, or an empty root) is
refused as before, so the spelling can only ever ADD a refusal, never take one away. `isSharedDocRoot` is removed. So a share's
document refuses every image, answers a link only inside the share and draws every scheme link inert whatever its root is
spelled; a document on this Mac or on a machine resolves byte for byte as before. No word is added.

## 2. What the spec step ran

Every command ran under the history block (`sb.sh`) but the first `stat` of the histories. Nothing launched an Electron,
so no lock slot was taken.

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `stat` of both histories; `git log -3`, `git status`, `grep` of the backlog, `uptime`, `df` | 0 | histories `742621 1796757368` and `23166 1790702242`; `38312891`, clean; 70 GiB free | load 10.8 |
| 2 | reads: the entry whole; `build/p3796/SPEC.md` (the shape); `build/p382/SPEC.md` (D27, §4.5, §13, §14, §15, §As built's fix round); `asset-url.ts`, `markdown-impl.tsx`, `MarkdownPreview.tsx` whole; `place.ts`; `link.ts`; `session-names.ts`; `sessions.ts` (`folderTokenOf`, the join at :1405, `sharedProjects`); `wayback-client.ts` (:582); `store.ts` (`sharedJoinOf`, `heldJoinNameOf`); `invites.ts` (`inviteNameOf`, `draftNow`); `pocket/ipc.ts` (`projectNameOf`); `projects/name.ts`; `device-scope.ts` (`isPocketScopeProject`); `p378-link.test.ts`, `p378-invite.test.ts`, `p382-shared-editor.test.ts`, `p382-wiring.test.ts`, `p255-window.test.tsx`; `build/conformance-pocket.mjs` (RN9), `build/p255/{assert-preview-window.mjs,preview-probe.mts}`, `build/p378/{probe-p378.mjs,p382-files.mjs}` (FM); CHANGELOG.md's head; `docs/method/HOW-WE-VERIFY-THIS.md` §1; every renderer and main `startsWith('/')` (§4) | 0 | the three parents' build logs end `exit 0` | — |
| 3 | `cp -Rc wt-p3821-parent scratch/p3821/spec/clone`, its `.git` file removed; sha256 of the six files three ways | 0 | equal three ways (§0.1) | load 7 |
| 4 | `vitest run src/main/pocket/__tests__/p3821-spec-main.test.ts -t P3821` in the copy | 0 | 1 passed, 27 skipped; §0.1 (a), (R) | 1.3 s, load 6 |
| 5 | `vitest run src/renderer/editor/__tests__/p3821-spec-preview.test.ts` in the copy | 0 | 1 passed; §0.1 (b), (c) | 1.0 s, load 4.8 |
| 6 | both again, output to `out/*.json`; sha256 of the harness and the readings | 0 | §0.1's hashes | load 8 |
| 7 | the copy removed (`rm -rf` of this step's own scratch folder); `git status --short` in the worktree and the parent; `df` | 0 | the worktree holds `build/p3821/` alone; the parent is clean | — |

## 3. The decisions

| # | Decision | Why | From | Red without it |
| --- | --- | --- | --- | --- |
| D1 | **THE NAME RULE.** In `projectNameOf` (`src/main/sharing/link.ts`), after the session name rule passes, `if (name !== '/' && name.includes('/')) return null;` — a name holding U+002F is refused (`refused('n')`, the sentence `JOIN_LINK_NOT_TORTIE`, as every key), but for the name exactly `/`. **Admitted, with reasons:** the backslash (an honest macOS folder may be named `a\b`, and no reader of a token, in the renderer or in main's files door, splits on it: `dirOf`, `sharedLinkPath`, `relativeOf` and `sharedPathSegments` split on `/` alone), `.` and `..` (a token is `<name> on <From>`, ONE segment that can never equal `.` or `..`; no honest composer writes them, and a rule with no hole behind it is a rule a later round must defend), and the look-alikes U+2215 and U+FF0F (an honest folder may hold them; drawn, never a separator anywhere). Nothing else about a name moves; `link.ts` keeps exactly its three imports (`p378-link.test.ts`'s import pin) and keeps calling `sessionNameRefusal` and `trimmedSessionName` (`conformance:pocket` RN9). The parser's header says the new clause in one sentence | the entry's mechanism 1; the brief's (1); §0.1 (R) for the exception | §0.1 (a), (R) | N1 (every name holding `/` but `/` itself refused `n`), N2 (the composer's volume-root link read with name `/`) |
| D2 | **`folderTokenOf` DOES NOT MOVE, and a stored join is kept as stored.** A stored record's token is read back AS STORED (`sharedJoinOf`, `src/main/sharing/store.ts:314`, `folder: r['folder']`), so a change to `folderTokenOf` would never reach a join stored before this phase; it would only make one name spell two tokens (one stored, one new) and move the phone's vector (`build/p316/vectors.mjs:1923` calls it). After D1 the only token that can begin with `/` is `/ on <From>` (the volume root, honest, the parent's own token) and a token stored before this phase; D3 makes both read as shared. A join stored with a name holding `/` keeps its name, its token, its tab and its sessions, and its documents read as shared (no rename, the entry's NOT) | the brief's (2); the entry's "a join stored before this phase … is read as the owner's door names it today" | `store.ts:299-314`; `sessions.ts:822` (a join's project is `{ path: j.folder, machineId: share:<joinId> }` whatever its name) | N3 (a raw stored record named `/x` with token `/x on Their Mac` read by `sharedJoinOf` whole, both fields as stored; and listed by the project composer with a `share:` machine id) |
| D3 | **THE FLAG, ONE SOURCE.** The source is the tab's own share: `isSharedMachineId(tab.remote?.machineId)` (`@shared/shared-projects`), the test `MarkdownPreview.tsx`'s link opens already ask (`const shared = …`) and `tab-readonly.ts:90`'s band asks. **Not `sharedPlaceOf`** (`src/renderer/sharing/place.ts:110`): it answers null for a join main no longer lists, which would read a share's document as this Mac's (fail open). The builder exports one pure helper from `MarkdownPreview.tsx`, `sharedRemoteOf(tab: Pick<EditorTab, 'remote'>): OpenFileRemoteRef \| null`, and the component's line becomes `const shared = sharedRemoteOf(tab);` (the name `shared` and WR5's two pinned lines stay, `p382-wiring.test.ts:85`). It hands `shared={shared !== null}` to `<impl.MarkdownDocument>`. `MarkdownDocumentProps` gains a REQUIRED `shared: boolean`; `MarkdownDocument` passes it as `previewComponents(filePath, rootPath, onOpenFile, shared)` (memo deps gain `shared`); `previewComponents` gains a REQUIRED 4th parameter `shared: boolean`, handed to `resolveLinkPath(target, filePath, rootPath, shared)` and `resolveAssetSrc(src, filePath, rootPath, shared)`, whose 4th parameters are REQUIRED too, and asked by the anchor's scheme rule as `readsAsShared(shared, rootPath) && /^[a-z][a-z0-9+.-]*:/i.test(target)`. Required, never defaulted: a default `false` would read any caller that forgot as this Mac's | the entry's mechanism 2; the brief's (3) | §0.1 (b), (c); `MarkdownPreview.tsx:154` | P1 (a share's tab refuses on every root), P4 (the wiring, read with the TypeScript parser) |
| D4 | **ONE PREDICATE, AND `isSharedDocRoot` REMOVED.** `asset-url.ts` exports `readsAsShared(shared: boolean, rootPath: string): boolean`, exactly `shared \|\| !rootPath.startsWith('/')`, and it is the only thing both resolvers and the anchor ask. The second clause is KEPT as a second refusal, never a decision to unshare: every tab that is not a share has an absolute root (this Mac's folder or a machine's) and reads false, byte for byte as the parent; a root that names no folder (an honest token whose tab lost its `remote`, and a tab whose root is empty, `src/renderer/editor/store.ts:1586`) is refused exactly as the parent refused it. Dropping the clause would make an empty-root document resolve `/a.png` against `/`, a change wider than the parent's. `isSharedDocRoot` is deleted and no file under `src/` names it | the brief's (3) "whether isSharedDocRoot is removed or kept only as a second refusal" | §0.1 (c) | P2 (the controls byte for byte), P3 (an empty root and an honest token with the flag false refused as the parent), P4 (no `isSharedDocRoot`) |
| D5 | **EVERY OTHER PLACE A JOINED TAB'S ROOT SPELLING DECIDES SOMETHING** (the brief's (4)), each read and judged; none moves: (i) `layout.ts:219` (`layoutKeyOf`): both arms reach `targetKey` for the active share, safe; (ii) `layout.ts:230` (`targetOfLayoutKey`): a share's token handed while it is NOT active reads as a local layout target, which keys a layout record and compares session folders, reading no file and starting nothing; unchanged from the parent and, after D1, reachable only by `/ on <From>`; stated (§12); (iii) `open-file-watch.ts:47`: `walkedByRefresh` (`store.ts:498`) admits only `t.remote === undefined`, and a share's tab carries its `remote`, safe; (iv) `tree-drag.ts:104` via `use-tree-drag.ts:331`: a share's tree is remote and returns before `beginTreeDrag`, safe; (v) `monaco-loader.ts:56` (`uriFor`): a model's URI name per tab identity, reads nothing, safe; (vi) `SharedProjectsSection.tsx:722`: keys are this Mac's own shared folders, never a join's token, safe; (vii) a shared session's terminal is `SharedPane` (`sharing/pane-for.tsx:39`, by session id), which registers no path link provider, safe; (viii) main: `store.ts:226`, `folder.ts:384`, `keys.ts:462`, `keys-env.ts:133`, `orchestrator.ts:1108`, `setup.ts:614` test CLONE folders, never a token; `core.ts:4470` is `addProject`, which a share never reaches (`core.ts:4542`); `files.ts:264` (`relativeOf`) compares a prefix, never a first character; `assets/protocol.ts` serves only the URL the renderer composes, and D3 composes none for a share. **Only the preview decided by spelling; D3 and D4 are the whole cure** | the brief's (4) | the greps of §2 row 2 | — (a survey; P4 holds that no renderer file names `isSharedDocRoot`) |
| D6 | **THE GATES** (the brief's (5)): a vitest row per clause, each red without it (§6); the renderer tests of Phase 382 that move on purpose: `p382-shared-editor.test.ts` SE5 (each call gains its flag: `true` for the token, `false` for the control) and `p255-window.test.tsx` (`shared={false}`, `previewComponents(…, noop, false)`), with no expectation changed; `p382-wiring.test.ts` WR5 unchanged and green. `conformance:pocket`: no rule reads the markdown files; RN9 still finds `link.ts`'s two calls; run for the path (`src/main/sharing/**`), unchanged. `conformance:pocket:hostile`: run for the path, unchanged. `gate:sharedfolder` and `gate:urlscheme` (both read `src/main/sharing/**`): unchanged, green inside `npm run build`. `conformance:preview` (its FILES list holds `markdown-impl.tsx`): run, unchanged; no edit may touch the lines its ablations name (`const MarkdownChunk = React.memo(function MarkdownChunk(`, `return <>{renderer.render(text, references)}</>;`) or the windowed half `preview-probe.mts` reads. `gate:onlyadd` green, no phone byte | the brief's (5); CLAUDE.md's path table | §2 row 2 | — |
| D7 | **THE APP RUN: probe:p378's files arms beside the two recorded parents, UNCHANGED, and no new arm.** The arms `SH,LK,JN,F0,FS,FT,FF,FW,FH,FL,FR,FX,FM,FK,FQ,FD,FP,FO,FN` (PA, H0 and RUN always read) with `P378_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3821-p378parent` and `P382_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3821-p382parent`. FM is the one that reads this phase: its README names an image in the joining Mac's own HOME, a link out and a link in, over an honest token, and it must still read no image loaded, the link out doing nothing and the link in opening through the share. **No new arm**: a forged name reaches the preview only through a join, a join spends an invite, and the joiner's store is sealed, so a planted forged join costs a second invite and a seal the probe does not hold, to show what P1 shows over the shipping resolvers; and a volume-root share can never be driven, because the owner's files door would list the root of the disk the run is on. The hostile half is vitest's. The verifier MAY, as part of its own method, emit one forged link (`n=/x`) as an `open-url` event in a HEAD joiner's main through its inspector and read the sheet's `This is not a Tortie link.` with nothing dialled; that is a reading, never a committed arm | the brief's (6) default | `build/p378/p382-files.mjs:761` (FM) | — |

## 3.1 No regression against today, scenario by scenario (the parent is `38312891`)

| Scenario | Parent | HEAD | Worse? |
| --- | --- | --- | --- |
| A document on this Mac (an absolute root, no share) | images `local` under the root, web links live, links resolved | the same, byte for byte (P2) | no |
| A document on a machine | the same as this Mac's | the same (P2) | no |
| An Orchestrator join's document (its own clone on this Mac) | resolved as this Mac's | the same (flag false: its tab is local, `place.ts:67`) | no |
| A Sessions share's document, honest name (`p1 on <From>`) | D27: no image, links inside the share, schemes inert | the same (P1, FM) | no |
| A volume-root share (`/` named by Phase 74), honest | joins; its documents read as this Mac's: the joining Mac's own images drawn, web links open the browser, `/x` links open `x` through the share | joins as before (N2); its documents refuse as D27 says (P1) | no: the person sees D27's placeholder where the parent drew a file of the joining Mac's own disk, which was the defect |
| A forged link naming its project with `/` (`/x`, `a/b`, …) | joins; documents as this Mac's | refused `n`, `This is not a Tortie link.` (N1) | no honest person sends one (§0.1 R) |
| A join stored before this phase with such a name | kept; documents as this Mac's | kept, the same name, token, tab and sessions (N3); documents shared (P1) | no |
| A tab whose root is empty | refused as shared (`isSharedDocRoot('')` true) | refused as shared (P3) | no |
| Names with `\`, U+2215, U+FF0F, `.`, `..`, spaces, dots, non-ASCII | read | read, the same (N4) | no |
| The phone | — | no byte, route or hash line moves; `gate:onlyadd` green | no |

## 4. The design, file by file (builder `main`)

1. **`src/main/sharing/link.ts`.** `projectNameOf`: the D1 clause as its last test before the answer, written without a
   pattern (`name !== '/' && name.includes('/')`). The header's `n` bullet gains one sentence: a name holding `/` is
   refused, but for `/` itself, the name a volume root is shared under. No import is added; nothing else moves.
2. **`src/renderer/editor/markdown/asset-url.ts`.** `isSharedDocRoot` deleted; `readsAsShared(shared, rootPath)` exported
   (D4); `resolveAssetSrc(src, filePath, rootPath, shared)` and `resolveLinkPath(href, filePath, rootPath, shared)` take a
   required 4th parameter and ask `readsAsShared(shared, rootPath)` where they asked `isSharedDocRoot(rootPath)`, at the
   same place in each (the image refusal after the empty check; the link's share branch after the scheme and empty checks),
   so every answer for a non-share tab is the parent's. The header and the two doc comments say the tab decides.
3. **`src/renderer/editor/markdown/markdown-impl.tsx`.** `previewComponents(filePath, rootPath, onOpenFile, shared)`;
   the anchor asks `readsAsShared(shared, rootPath)`; both resolver calls pass `shared`; `MarkdownDocumentProps.shared:
   boolean` required, documented; `MarkdownDocument` hands it to `previewComponents`, its memo deps gaining `shared`. The
   windowed half, `MarkdownChunk`, `WindowedMarkdown` and `AnswerMarkdown` are not touched.
4. **`src/renderer/editor/markdown/MarkdownPreview.tsx`.** Exports `sharedRemoteOf(tab)` (D3); `const shared =
   sharedRemoteOf(tab);`; `<impl.MarkdownDocument … shared={shared !== null} />`. `sharedLinkRequest` and `onOpenFile` are
   unchanged (WR5).

## 5. The words

**None.** No sentence, label, hover or menu item is added, moved or removed; a refused link says `This is not a Tortie
link.`, which `link.ts` already says for every refused key.

## 6. The rows (builder `main`), every title beginning with its id

**`src/main/sharing/__tests__/p3821-link-name.test.ts`** (new; the made-up link helpers as `p378-link.test.ts` writes them,
`mac.tail00000.ts.net`, invented keys):

- **N1** every name holding `/` but `/` itself reads refused `n` with `JOIN_LINK_NOT_TORTIE`: `/x`, `a/b`, `./x`, `../x`,
  `/..`, `x/`, `//`, `/x/../y`, a name of 64 units ending in `/`, and `/` beside a space inside (`a / b`).
- **N2** `/` itself is read ok with name `/` (the volume root's), and its token is `/ on mac`.
- **N3** a stored record named `/x` with token `/x on mac` (a raw record built as `p378-client.test.ts` builds one) is read
  by `sharedJoinOf` whole, its `name` and `folder` exactly as stored.
- **N4** every honest name of §0.1 (a) reads as the parent read it: `p1`, `my app`, `v1.2.3`, `café über`, `プロジェクト`,
  `p1 · the app`, `app 🐈`, `a\b`, `\`, `a∕b`, `∕x`, `a／b`, `／x`, `.`, `..`, each ok with the same name, and ` / ` still
  refused `n`.

**`src/main/pocket/__tests__/p378-invite.test.ts`** (one row appended, using its `host()` and `share()`):

- **N2b** the shipping composer shares `/` under `projectNameForPath('/')`; its link carries `n`, and the shipping
  `parseJoinLink` reads it ok with name `/`. Red when D1's exception is dropped (the volume root's link refused).

**`src/renderer/editor/__tests__/p3821-shared-preview.test.ts`** (new; the window stubbed as `p382-shared-editor.test.ts`
stubs it, `window.open` recorded; roots `/x on Their Mac`, `/.. on Their Mac`, `/ on Their Mac`, `p1 on Their Mac`):

- **P1a** with `shared` true, on every root, every image of §0.1 (b) is `unsupported`.
- **P1b** with `shared` true, on every root, `/etc/hosts`, `../../../../etc/hosts`, `/src/a.txt` and `file:///etc/hosts`
  resolve to null, and `./b.md` resolves to `<root>/docs/b.md` (and, through `sharedLinkRequest`, opens `docs/b.md` through
  the share: a stored join keeps working).
- **P1c** with `shared` true, on every root, the anchors for `https://…`, `HTTP://…`, `mailto:…`, `file:///etc/hosts` and
  `/etc/hosts` render `<span>x</span>`, and `window.open` is never called.
- **P2** with `shared` false, on `/Users/someone/p1` (this Mac) and `/home/someone/api` (a machine), every resolver answer
  and anchor of §0.1 (b)'s list equals the parent's, written as literals from `out/parent-preview.json`'s `mac` row (and the
  same shape for the machine root).
- **P3** with `shared` false, on `p1 on Their Mac` (§0.1 (c)'s answers exactly) and on `''` (file `/docs/README.md`): every
  image `unsupported`, every scheme anchor a `<span>`, every link answered by the share branch, each answer a literal the
  builder reads first from the PARENT's resolvers over the same root (`isSharedDocRoot('')` is true there): the second
  refusal, byte for byte as the parent.
- **P4** read with the TypeScript parser, comments blanked: `MarkdownPreview.tsx` declares `const shared =
  sharedRemoteOf(tab)` and hands `<impl.MarkdownDocument>` a `shared` attribute whose expression is exactly `shared !==
  null`; `sharedRemoteOf` returns the tab's `remote` only when `isSharedMachineId(remote.machineId)`, and never reads
  `sharedPlaceOf`; `markdown-impl.tsx`'s `MarkdownDocument` calls `previewComponents(` with four arguments, the fourth
  `shared`; `previewComponents` calls both resolvers with four arguments, the fourth `shared`; `asset-url.ts` exports no
  `isSharedDocRoot`; no file under `src/` names `isSharedDocRoot`. And `sharedRemoteOf` driven: a share's `remote` →
  itself, a machine's → null, none → null.

Every row must go red under its own clause removed (the builder names, in its report, the edit that turned each red and back).
New tests run under `TZ=UTC` too, and a test that builds a git repository names its real path (`realpathSync`).

## 7. Gates that read this phase's files

`conformance:pocket`, `conformance:pocket:hostile` (path: `src/main/sharing/**`); `gate:sharedfolder`, `gate:urlscheme`
(inside `npm run build`); `conformance:preview` (path: `markdown-impl.tsx`); `gate:checks` (tests added; inside the build);
`gate:contract` and `gate:onlyadd` (inside the build). None changes; each must read green, and the integrator names each.

## 8. The app run: `probe:p378`, files arms, the integrator's

Run once by the integrator under a lock slot, with `NPM_CONFIG_UPDATE_NOTIFIER=false`, by its node commands (the preflight,
then `node build/harness-socket.mjs --fresh gmux-p378 'node build/p378/probe-p378.mjs'`), with
`P378_ARMS=SH,LK,JN,F0,FS,FT,FF,FW,FH,FL,FR,FX,FM,FK,FQ,FD,FP,FO,FN`, `P378_PARENT_CHECKOUT` and `P382_PARENT_CHECKOUT` as
D7 names them. Every arm must pass as it passed at Phase 382's third reverify; FM is the arm this phase is read by. Before:
`node build/p378/probe-p378.mjs --grader-self-test` (starts nothing). After: count Electrons once with CLAUDE.md's command,
count `gmux-p378…` sockets and servers (0), histories before and after. A probe arm that reads UNREADABLE because the Mac
stalled is read again alone before it is believed.

## 9. The gates the builder runs (exit code, time and load for each; one heavy command at a time)

`npm run typecheck`; vitest of `p3821-link-name`, `p3821-shared-preview`, `p378-link`, `p378-invite`, `p378-client`,
`p382-shared-editor`, `p382-wiring`, `p255-window`, `pipeline.test`, `answer-hostile`, the same new two under `TZ=UTC`;
`npm run conformance:pocket` (it reads `link.ts`). The builder does not run `npm run build`, `npm test` whole or the probe.

## 10. The proof for the verifier (Tier 2, with an attack)

### 10.1 The gates and the app run

Read the integrator's battery and probe output; re-run the battery once only if a gate is reported red or missing.

### 10.2 The attack (independent method 2): six hostile edits, each in a `cp -Rc` copy of HEAD, each red on its owner

| # | Edit | Must turn red |
| --- | --- | --- |
| A1 | D1's clause deleted from `projectNameOf` | N1 |
| A2 | D1's exception dropped (`name.includes('/')` alone) | N2, N2b |
| A3 | the preview back on spelling: `readsAsShared` returns `!rootPath.startsWith('/')` alone | P1a, P1b, P1c on the three `/`-roots |
| A4 | the image path ignores the flag (`resolveAssetSrc` asks the spelling alone) | P1a |
| A5 | the link path ignores the flag (`resolveLinkPath` asks the spelling alone) | P1b |
| A6 | the anchor ignores the flag (its scheme rule asks the spelling alone), and separately `MarkdownPreview` hands `shared={false}` | P1c; P4 |

Each copy is removed when read; nothing is written in the worktree.

### 10.3 The hostile fixture (independent method 1) and the parent (independent method 3)

The verifier writes its OWN forged names and roots (not §6's lists: other separators, `%2F`, overlong UTF-8 for `/`, a name
of 64 `/`, a stored record planted with a name the parser would now refuse) and runs them through the shipping parser and the
shipping preview at HEAD; and runs this step's two harness files (§0.1) at the parent and at HEAD in copies, reading (a)
moved to refused for every name but `/`, (R) unchanged, (b) moved to D27's refusals for every share, and (c) and the control
byte for byte. Optionally, the live forged-link reading of D7.

## 11. The builder's files, and what the integrator reconciles

### 11.1 Builder `main` (the ONE builder)

- `src/main/sharing/link.ts`
- `src/renderer/editor/markdown/asset-url.ts`
- `src/renderer/editor/markdown/markdown-impl.tsx`
- `src/renderer/editor/markdown/MarkdownPreview.tsx`
- `src/main/sharing/__tests__/p3821-link-name.test.ts` (new)
- `src/renderer/editor/__tests__/p3821-shared-preview.test.ts` (new)
- `src/main/pocket/__tests__/p378-invite.test.ts` (N2b appended)
- `src/renderer/editor/__tests__/p382-shared-editor.test.ts` (SE5's calls gain their flag; no expectation moves)
- `src/renderer/editor/markdown/__tests__/p255-window.test.tsx` (`shared={false}`, the fourth argument `false`)

A builder that must edit any other file stops and names it.

### 11.2 The integrator reconciles

- Duplication (CLAUDE.md, 10+ lines): the window stubs of `p3821-shared-preview.test.ts` against `p382-shared-editor.test.ts`,
  and the link helpers of `p3821-link-name.test.ts` against `p378-link.test.ts`; extract to a shared test helper when a block
  of 10 or more lines repeats, with no expectation moved.
- `build/p382/SPEC.md`: one line under D27's row, "since Phase 382.1 the tab decides (build/p3821/SPEC.md D3, D4)".
- The full battery (§7, `npm test` whole with the known environment failures named, `npm run build`), then §8's app run.
- CHANGELOG.md: **not touched** (the Semver row). The commit body says the fold and the menus line (§11.4).

### 11.3 For the backlog and tortie.sh (the main session)

The running-log line; the follow-up docs commit appends this hash to 382's CHANGELOG item as its second link.

### 11.4 The commit body's menus line

`Menus: none moves.`

## 12. Stated, not fixed (each for a later entry, or kept on purpose)

- A share's token reaches `targetOfLayoutKey` (`layout.ts:230`) as a local layout target when the share is not the active
  project and its token begins with `/` (`/ on <From>`, or a stored join's); it keys a layout record and reads no file. Kept.
- The anchor's `title` still shows the resolved path for an in-share link (`<token>/docs/b.md`), as the parent does.
- Main's `gmux-asset:` handler still serves any absolute image file to the main window (the entry's NOT); the renderer
  composes no such URL for a share's document.

## 13. What is NOT in this phase

The entry's whole: no change to what a share serves, to the files line, to the owner's door or to the phone; no change to
main's `gmux-asset:` handler; no new word on screen; no rename of a join already stored; nothing about Orchestrator folders
(Phase 383). And from this spec: no change to `folderTokenOf`, to the composer (`invites.ts`, `pairing.ts`'s
`isInviteName`), to a stored record, to `conformance:pocket`'s rules, or to probe:p378's arms.

## 15. Open questions for him, with the default the build proceeds on

| # | Question | Default |
| --- | --- | --- |
| Q1 | A project opened at the disk's root is named `/`, and its honest link carries `n=/` (§0.1 R). Refuse every `/` in a link's name, making such a share unjoinable where it joins today, or admit exactly `/`? | **Admit exactly `/`** (D1): refusing it is a regression, and the tab flag already makes its documents safe |
| Q2 | 382 is unreleased: fold this fix into 382's Added item (no words, a second commit link), or add a `### Fixed` item? | **Fold, no words** |
| Q3 | Keep "a root that names no folder reads as shared" as a second refusal beside the tab's flag? | **Keep** (D4): it only ever refuses more, and keeps an empty root as the parent reads it |
| Q4 | A probe arm for a forged link? | **None** (D7): vitest holds the hostile half; the verifier may read one forged link live |
| Q5 | Admit `\`, `∕`, `／`, `.` and `..` in a link's name? | **Admit** (D1): honest folder names may hold them and none is a separator |

## §As built

Integrated on 2026-12-08 in `/private/var/tmp/tortie-wt/wt-p3821` over the ONE builder's work (`main`), which
landed every file of §11.1 and nothing else. Load averages are the 1-minute figure. His histories read `742621 1796757368`
and `23166 1790702242` before the first command and after the last, and never moved. Disk 74 GiB free before, 73 GiB after.

### What the integrator reconciled

- **The builder's code, read whole against §4.** D1 is `link.ts`'s last clause before the answer, written without a pattern;
  D3's `sharedRemoteOf` reads the tab's own `remote` through `isSharedMachineId` and never `sharedPlaceOf`, and WR5's two
  lines stand; D4's `readsAsShared` is exactly `shared || !rootPath.startsWith('/')`, asked at the parent's two places and by
  the anchor; `isSharedDocRoot` is named by no file under `src/` or `build/`. The only callers of `previewComponents`,
  `resolveAssetSrc`, `resolveLinkPath` and `MarkdownDocument` are the four the spec names (no build script calls them). No
  seam needed moving.
- **Duplication (CLAUDE.md, 10+ lines).** A scanner of normalised 10-line windows over every file under `src/`
  (`scratch/p3821/integrator/dupscan.mjs`) found NO duplicated run starting in the two new test files, `link.ts`,
  `asset-url.ts` or `MarkdownPreview.tsx`. It found nine in `p378-invite.test.ts` and `markdown-impl.tsx`, and the same nine at
  the parent: none is this phase's, so nothing was extracted. The link helpers of `p3821-link-name.test.ts` share only
  `b64u`, the five-line `spkiFromSeed` and three constants with `p378-link.test.ts`, under the bar.
- **`build/p382/SPEC.md`.** D27's row ends "Since Phase 382.1 the tab decides (build/p3821/SPEC.md D3, D4), never the root's
  spelling", inside its cell so the table holds.
- **CHANGELOG.md: not touched** (the Semver row: folded into Phase 382's Added item, unreleased, no words move; the follow-up
  appends this hash as the item's second link). **Contract: not regenerated**; `gate:contract` byte for byte.
- **Menus: none moves.**

### The battery, in order

| # | Command | Exit | Result | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `npm run typecheck` (sb.sh) | 0 | `import boundaries OK … 0 violations`; `no runtime cycles … 0 strongly connected components`; `[shared-types] OK` | 3 s (incremental), 31 |
| 2 | `npm run build` (sb.sh, `TMPDIR` in scratch) | 0 | `[gate:sharedfolder] PASS: 6 clauses … 33 of 33 ablations`; `[gate:urlscheme] PASS: 8 clauses … 54 of 54 attacks, 17 of 17 controls`; `[gate:onlyadd] PASS: 5 frozen sets …; 67 routes served, 886 requests replayed`, the phone's wire today equal to `build-14`; `[conformance:ios] PASS`; `[conformance:harnessprobes] PASS`; `[electron-teardown] … 201 … against a floor of 201`; `contract-inventory: OK … byte for byte` | 66 s, 31 → 17 |
| 3 | `npm test` (sb.sh) | 1 | 1,337 files passed, 4 failed, 5 skipped; 26,197 tests passed, 5 failed, 40 skipped: exactly the known environment five (`process-table.native`, `ps.native` ×2, `p269-env-names` "kills a shell", `preview/protocol` "sits behind a symlink") | 134 s, 15 → 21 |
| 3b | those four files OUTSIDE the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`) | 1, then 0 | 45 of 46: `protocol.test.ts`'s symlink row, because the run's `TMPDIR` was a real path; again with the system's own temporary folder, 36 of 36 | 2 s, 20 |
| 3c | `p379-secret-env.native.test.ts` OUTSIDE, under a lock slot | 0 | 12 of 12 | 4 s, 15 |
| 4 | `npm run gate:sharedfolder` (sb.sh) | 0 | `PASS: 6 clauses over 1523 files; 139 fixtures …; 33 of 33 ablations …; 11 of 11 controls` | 6 s, 14 |
| 5 | `npm run conformance:pocket` (sb.sh) | 0 | `PASS: 271 rules, 36579 checks, 57.70 s` (RN9 reads `link.ts`'s two calls) | 58 s, 14 → 10 |
| 6 | `npm run gate:onlyadd` (sb.sh) | 0 | `PASS: 5 frozen sets …; 67 routes served, 886 requests replayed`; no phone byte moves | 1 s, 9.7 |
| 7 | `node build/p378/probe-p378.mjs --grader-self-test` (sb.sh) | 0 | `PASS: 45 graders, 230 clauses, each shown red on a broken reading of its own; 47 cases` | 1 s, 9.7 |
| 8 | `npm run conformance:pocket:hostile` (sb.sh, §7) | 0 | `PASS in 50.68 s. 449 arms` | 51 s, 9.7 |
| 9 | `npm run conformance:preview` (sb.sh, §7) | 1 | rule 2 red on two documents this phase does not touch: `build/p318/SPEC.md` in `UNCLASSIFIED` and `docs/research/142-text-that-wraps-to-the-phone.md` in `url-trailing-punctuation`, each pinned at `[]` | 219 s, 8.5 |
| 9b | the same at the PARENT, in a `cp -Rc` copy of `wt-p3821-parent` (its `.git` removed, the copy removed after) | 1 | the same two lines; the two outputs identical line for line but the elapsed time. Pre-existing at `38312891`, not this phase's | 212 s, 6.6 → 19.8 |
| 10 | `probe:p378 --preflight`, OUTSIDE | 0 | `preflight PASS` over both parents | — |
| 11 | `probe:p378`, `P378_ARMS=SH,LK,JN,F0,FS,FT,FF,FW,FH,FL,FR,FX,FM,FK,FQ,FD,FP,FO,FN`, `P378_PARENT_CHECKOUT=wt-p3821-p378parent`, `P382_PARENT_CHECKOUT=wt-p3821-p382parent`, by its node commands through `build/harness-socket.mjs --fresh gmux-p378`, one lock slot, OUTSIDE (HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `NPM_CONFIG_UPDATE_NOTIFIER=false`, a PATH of node 22.23.1, one `tmux` link and the system folders) | **0** | **22 of 22 passed, 0 failed, 0 unread**: F0, PA, H0, SH, FS, LK, JN, FT, FF, FW, FH, FR, **FM** (no image loads, the outside link does nothing, the inside one opens read only), FX, FL, FD, FP, FO, FN, FK, FQ, RUN; the helper's census saw no change around each launch that names a socket | 389 s, 18.6 → 7.2 |

Not run by the integrator, as the brief and §9 leave them: `smoke`, `smoke:t1`, `smoke:t3` and packaging (the main
session's). The verifier's three methods (§10) are the verifier's.

### After the run

- Electrons counted once with CLAUDE.md's command: 7 lines before and 7 after, the same pids, every one his (his `Tortie`,
  its crash handlers, and other applications' crash handlers); none of this run's.
- `gmux-p378…` sockets under `/private/tmp/tmux-501/`: 0 before, 0 after; no tmux server of the run left; the lock slot
  released; no process naming the worktree or the scratch left. The parent copy for 9b removed.
- The helper ended one process its teardown found still running at three launches (`p378-parent-pa`, `p378-head-joiner`,
  `p382-parent-joinerfiles-fp`), as it is written to; `harness-socket` printed its 180 s notice once, between FL (77.7 s)
  and FD (298.6 s), with no keychain alert involved and every arm passing.

### Stated, not fixed

- `conformance:preview` is red at the parent (`38312891`) and at HEAD on the same two documents (row 9); this phase touches
  neither the documents nor the gate's pins, and its own edits to `markdown-impl.tsx` move none of the lines the gate's
  ablations name. For a later round.
- §12's three statements stand as written.

### The fix round

The verify answered `needs_work` from the attack lens (one major, two nits) and `approved` from the fixture and app lens
(two nits). The fixer ran once; every finding is answered below. No scenario is worse than the parent.

**Major, fixed: the flag's one source could go back to spelling with every row green** (the attack's E10:
`… && !tab.remote?.repoPath.startsWith('/') ? remote : null` in `sharedRemoteOf`, 77 of 77 green, because P4 drove one
honest token). `src/renderer/editor/__tests__/p3821-shared-preview.test.ts` gains three P4 rows:
- `sharedRemoteOf` driven on every root a share's tab can carry (`SHARE_ROOTS`, `/Users/someone/p1` and the empty root), the
  tab's own `repoPath` and `path` beside its `remote`: a share's remote is itself every time, a machine's is null;
- `sharedRemoteOf`'s body, read with the TypeScript parser, names the members `remote` and `machineId` and nothing else, and
  calls `isSharedMachineId` and nothing else (no `repoPath`, `path`, `startsWith` or element access);
- a share's tab, read by the shipping `sharedRemoteOf`, refuses on every root through the shipping components (no
  `gmux-asset` from any image, scheme and leading-`/` links drawn as spans, `window.open` never called).

**Nit, fixed (the attack's): a shared document's `<picture><source srcset>` survived the sanitizer.** It was inert,
because only an `<img>` beside it loads a `<source>` and a shared document's `<img>` is the placeholder, and the parent drew
it the same. As a second refusal that only adds one, `previewComponents` (`markdown-impl.tsx`) now asks `readsAsShared`
once (`const sharedDoc`, which the anchor's scheme check also reads) and, for a shared document alone, hands the map
`source: () => null`; any other document is handed no `source` entry at all, so it draws exactly as the parent. New rows P5:
the component on every share root draws `<picture></picture>`; the SHIPPING `MarkdownDocument`, windowed and whole (a
footnote), draws a shared `<picture>` with no `<source>` and no `gmux-asset` on every share root, and a document on this
Mac keeps `<source srcSet="gmux-asset://local/…"/>` on both paths; a tab that is not a share has no `source` key. No word
on screen moves; the sanitizer (`pipeline.ts`) is untouched.

**Nit, stated (the attack's): `sharedJoinOf` keeps a stored join's folder text as stored** (any text up to 512 characters,
a real path on this Mac among them, at HEAD as at the parent). The preview refuses such a join's documents by the tab's
flag, which P1, P4 and P5 hold; requiring `folder === folderTokenOf(name, from)` in the reader would change a stored
record, which §13 puts outside this phase. For a later round.

**Nit, stated (the fixture lens's): FM's README holds no scheme anchor**, so a scheme link drawn inert is not driven live.
§13 holds probe:p378's arms unchanged; P1c and the new P4 row hold it over the shipping components on every root.

**Nit, stated (the fixture lens's): `P378_ARMS=SH,JN,FM` at the parent read JN UNREADABLE** (`no sessions answer`) and passed
with LK added. A matter of the probe's arm selection, present before this phase, and the probe is outside it; the default
and §8's arm lists name LK.

#### The fix's ablations (in a `cp -Rc` clone, each file restored by sha256; the six test files of the attack: 83 tests)

| Plant | Red |
| --- | --- |
| E10, `sharedRemoteOf` also asks `!tab.remote?.repoPath.startsWith('/')` | P4 (80 of 83) |
| E10b, it also asks `remote.repoPath.length < 9999` (a read of the root that changes nothing) | P4 (82 of 83) |
| E10c, it also asks the tab's own `repoPath` against `/x` | P4 (80 of 83) |
| S1, the `source` entry removed | P5 (81 of 83) |
| S2, `source: () => null` for every document | P5 (81 of 83) |
| S3, the `source` entry decided by the root's spelling | P5 (81 of 83) |
| A1, the anchor's scheme check back on the root's spelling | P1c, P4 (81 of 83) |
| A2, `sharedDoc` computed with the flag forced false | P1c, P4, P5 (78 of 83) |
| control, nothing planted | none, 83 of 83 |

Before the MarkdownDocument row was added the same eight plants read red on the same owners over 82 tests (load 29 → 27,
10.8 s for all nine runs).

#### The fix round's battery

| # | Command | Exit | Result | Time, load |
| --- | --- | --- | --- | --- |
| F1 | vitest `p3821-shared-preview.test.ts`, `TZ=UTC` (sb.sh) | 0 | 15 of 15 (9 before the round, 14 after P4's rows and P5's component rows, 15 with the document row) | 1.7 s, 29 |
| F2 | `npm run typecheck` (sb.sh), after the source edit and again after the test edits | 0, 0 | `import boundaries OK … 0 violations`; `no runtime cycles … 0`; `[shared-types] OK` | 6 s, 25; 5 s, 29 |
| F3 | `npm run conformance:preview` (sb.sh) | 1 | the same two rule 2 lines as §As built row 9 and the parent (`build/p318/SPEC.md` in `UNCLASSIFIED`, `docs/research/142-…` in `url-trailing-punctuation`); 47 of 47 ablations red on their owners | 291.5 s, 23 → 57 |
| F4 | `npm run build` (sb.sh, `TMPDIR` in scratch) | 0 | every gate inside it green, `contract-inventory: OK … byte for byte` (`gate:sharedfolder`, `gate:urlscheme`, `gate:onlyadd`, `gate:checks`, `conformance:ios` and `conformance:harnessprobes` among them) | 92.6 s, 57 → 69 |
| F5 | vitest `src/renderer/editor`, `src/renderer/sharing`, `src/main/sharing`, `p378-invite.test.ts`, `TZ=UTC` (sb.sh) | 1 | 140 of 142 files, 2,099 tests passed, 2 skipped; the 2 red are main-thread timing bounds in files this round does not touch (`p379-folder` F15, 100 ms; `p382-files-door` F16, 60 ms) at a load of 69 → 88 | 70 s, 69 → 88 |
| F5b | those two files alone (sb.sh) | 0 | 41 of 41 | 61 s, 82 → 43 |
| F6 | `node build/p378/probe-p378.mjs --grader-self-test` (sb.sh) | 0 | `PASS: 45 graders, 230 clauses …; 47 cases` | 1 s, 36 |
| F7 | `probe:p378 --preflight`, OUTSIDE | 0 | `preflight PASS` over both parents | — |
| F8 | `probe:p378`, the same 19 arms, parents and environment as §As built row 11, by its node commands through `build/harness-socket.mjs --fresh gmux-p378`, one lock slot, OUTSIDE, on the build of F4 | **0** | **22 of 22 passed, 0 failed, 0 unread**; FM read `images 0, assets 0, seen 1; imgs loaded 0, drawn 0; outside clicked, opened false, shell 0; inside clicked, opened, band` (the integrator's reading); the helper's census saw no change around each launch that names a socket; `harness-socket` printed its 180 s notice once, with every arm passing | 388 s, 34.7 → 25.7 |

Not run by the fixer: the attack's own E1 to E9 and E11 again (the round moved only the anchor's call into `sharedDoc`,
which A1 and A2 now own beside P1c), `npm test` whole (F5 runs every directory the round's files sit in), `smoke`,
`smoke:t1`, `smoke:t3` and packaging (the main session's).

After the run: Electrons counted once with CLAUDE.md's command, 7 lines before and 7 after, every one his (his `Tortie`,
its crash handlers and other applications'); `gmux-p378…` sockets 0 before and 0 after; the lock slots free; no process
naming the worktree or the fixer's scratch left; his two history files `742621 1796757368` and `23166 1790702242` before
and after every command of the round.
