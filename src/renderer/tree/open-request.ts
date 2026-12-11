/**
 * The request an Explorer row sends when it is opened (Phase 382.2,
 * build/p3822/SPEC.md D2).
 *
 * ONE RULE FOR EVERY ROOT. A row the tree marks changed (modified, added,
 * renamed or conflicted, `openModeFor` in ./decorations.ts) asks for Diff,
 * and every other row (untracked, ignored or unmarked) asks for File, which
 * the editor turns into Preview for markdown and SVG. That is the rule a
 * folder on this Mac has used since Phase 11, and it now holds for a folder
 * on another machine and for a project another Mac shared too.
 *
 * WHY IT CAN. Both remote trees carry change marks: a machine's tree is fed
 * that machine's own porcelain (Phase 230), and a shared project's tree the
 * owner's working changes through its door (Phase 382). The editor reads both
 * sides of a remote file from that computer in one read, so a File landing
 * still has Diff one press away. Until Phase 382.2 a remote row always asked
 * for File, and the editor answered every remote request with Diff whatever
 * it asked, so an unchanged file drew "No changes" and never its text.
 *
 * WHAT THE TREE DOES NOT KNOW, stated: before the first read of a remote
 * folder's changes answers, and in a folder that is not a repository, no row
 * carries a mark, so a changed file opened then lands in File with Diff one
 * press away, as a local tree does before its git status arrives.
 *
 * Pure, so the rule is tested without mounting the tree.
 */

import type { GitFileStatus } from '@shared/types';
import type { OpenFileRequest } from '../state/open-file';
import { openModeFor } from './decorations';
import type { TreeRemote } from './use-tree-model';

export interface ExplorerOpenInput {
  /** The tree's root: a folder on this Mac, on a machine, or a share's token. */
  rootPath: string;
  /** The row's path relative to the root. */
  rel: string;
  /** Opened for keeps (double click, ↩) rather than into the preview slot. */
  keep: boolean;
  /** PHASE 343. The row is under a link to a folder, so the tab is read only. */
  throughLink: boolean;
  /** The row's change mark as the tree's git lane holds it, or none. */
  status: GitFileStatus | undefined;
  /** The machine or share the tree's rows are on, or null for this Mac. */
  remote: TreeRemote | null;
}

export function explorerOpenRequest(input: ExplorerOpenInput): OpenFileRequest {
  const { rootPath, rel, keep, throughLink, status, remote } = input;
  return {
    repoPath: rootPath,
    relPath: rel,
    path: rootPath + '/' + rel,
    // Canonical bus mode: 'file' is the plain-open gesture, and a row the
    // tree marks changed asks for the diff, on every computer.
    mode: openModeFor(status) === 'diff' ? 'diff' : 'file',
    source: 'tree',
    preview: !keep,
    ...(throughLink ? { throughLink: true as const } : {}),
    // PHASE 90.3. Its presence is what makes the editor read both sides from
    // that machine, and what `tabIsReadOnly` asks whether the tab may be
    // written (Phase 336; a shared project's never, Phase 382).
    ...(remote === null
      ? {}
      : {
          remote: {
            machineId: remote.machineId,
            machineLabel: remote.label,
            repoPath: rootPath
          }
        })
  };
}
