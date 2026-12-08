/**
 * Phase 382 (build/p382/SPEC.md D24, D25, D26, D28, D29): the call sites that
 * hand the pure rules to the components that cannot be drawn without a window.
 * Each clause reads the source with comments blanked, so a record of a rule in
 * a comment never passes for the rule.
 *
 *   WR1  the Sidebar draws views through `sharedViewIsBlank` over the place's
 *        files, and its create buttons' hover for a share is the share's band
 *   WR2  the Explorer hands its tree `sharedTreeRemote` for a share and takes
 *        its root again when the share's files turn
 *   WR3  the tree's menu is told the rows are a share's, and its expansion set
 *        is keyed by `storageKeyFor` with the share named
 *   WR4  Source Control: the Branch group draws `sharedBranchEntry` for a
 *        share, and the remote reread hook asks a share's place for answering
 *   WR5  the markdown preview opens a shared document's link through
 *        `sharedLinkRequest`
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = resolve(import.meta.dirname, '../../../..');

/** The file with its comments blanked. */
function code(rel: string): string {
  return readFileSync(resolve(ROOT, rel), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/(^|[^:'"`])\/\/[^\n]*/g, '$1');
}

describe('WR1: the Sidebar', () => {
  const text = code('src/renderer/app/Sidebar.tsx');
  it('WR1: views through sharedViewIsBlank over the place’s files', () => {
    expect(text).toContain("const sharedFiles = useSharedPlace(project?.machineId)?.files === true;");
    expect(text).toContain('const sharedBlank = sharedViewIsBlank(shared, sharedFiles, view);');
    expect(text).toContain('{sharedBlank ? (');
  });
  it('WR1: a share’s create buttons say the band, both of them', () => {
    expect(text).toContain('return machine.shared ? sharedFilesReadOnly(machine.label) : remoteWriteRefusedLabel(machine.refused, machine.label);');
    expect(text.split('createRefusedTitle({ ...machine, refused: machineRefused })').length - 1).toBe(2);
    expect(text).toContain('shared: isSharedMachineId(target.machineId)');
  });
});

describe('WR2: the Explorer', () => {
  const text = code('src/renderer/tree/FilesSection.tsx');
  it('WR2: a share’s remote is sharedTreeRemote’s', () => {
    expect(text).toContain('return sharedTreeRemote(target.machineId, place);');
  });
  it('WR2: the root is taken again when the share’s files turn', () => {
    expect(text).toContain('}, [project, target, localPath, setRoot, setRepo, externalStatus, sharedFiles]);');
  });
});

describe('WR3: the tree', () => {
  it('WR3: the menu is told the rows are a share’s', () => {
    expect(code('src/renderer/tree/use-tree-menu.ts')).toContain('shared: remote?.shared === true,');
  });
  it('WR3: the expansion key names the share', () => {
    expect(code('src/renderer/tree/use-tree-model.ts')).toContain('storageKeyFor(rootPath, remote?.machineId ?? null, remote?.shared === true)');
  });
});

describe('WR4: Source Control and the reread hook', () => {
  it('WR4: the Branch group draws a share’s branch by name alone', () => {
    expect(code('src/renderer/scm/RemoteBranchSection.tsx')).toContain(
      'entry={isSharedMachineId(target.machineId) ? sharedBranchEntry(entry) : entry}'
    );
  });
  it('WR4: Source Control mounts no Runs group for a share', () => {
    expect(code('src/renderer/scm/ScmSection.tsx')).toContain(
      '{shared ? null : <RemoteRunsSection target={target} label={label} />}'
    );
  });
  it('WR4: the reread hook asks a share’s place whether it answers', () => {
    expect(code('src/renderer/machines/use-remote-reread.ts')).toContain(
      '(place !== null ? place.answering : machineAnswering(machineStates, machineId))'
    );
  });
});

describe('WR5: the markdown preview', () => {
  it('WR5: a shared document’s link opens through sharedLinkRequest, and returns', () => {
    const text = code('src/renderer/editor/markdown/MarkdownPreview.tsx');
    const at = text.indexOf('if (shared !== null) {');
    expect(at).toBeGreaterThan(-1);
    const arm = text.slice(at, text.indexOf('return;', at));
    expect(arm).toContain('const req = sharedLinkRequest(absPath, repoPath, shared);');
    expect(arm).toContain('if (req !== null) requestOpenFile(req);');
  });
});
