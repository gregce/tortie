/**
 * Phase 382 (build/p382/SPEC.md D19, D24, D26, D28, D29, §6.2): where a joined
 * project's files are, as the window's remote face asks it.
 *
 *   PL1  a join is a place: its label the From its link named, answering the
 *        join's, files ONLY for `files: true` on a Sessions join (never an
 *        Orchestrator one, never a truthy value that is not `true`), its
 *        revision a finite number or 0
 *   PL2  the sharing slice hands every move of its joins to the places, so a
 *        reader sees main's joins with no read of its own
 *   PL3  the three machine questions answer a `share:` id from its place: the
 *        label is the From, answering is the join's, and the write folder is
 *        `never` whatever the lists say; a machine's id is answered as before
 *   PL4  one predicate says which shared tabs read nothing (no files), and the
 *        Explorer's remote for a share with files is read only, labelled with
 *        the From and ends with the share's one sentence
 *   PL5  the sidebar: a share draws the Explorer, and Source Control only with
 *        files; Search, Context and Architecture stay empty; a tab that is no
 *        share is never blank
 *
 * Every path and name is invented.
 */

import { describe, expect, it, vi } from 'vitest';
import type { MachineStateView, SharedJoin } from '@shared/ipc';

vi.stubGlobal('window', { addEventListener() {}, removeEventListener() {}, setTimeout, clearTimeout, gmux: {} });
vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
vi.stubGlobal('document', {
  body: { classList: { add() {}, remove() {}, contains: () => false } },
  querySelector: () => null,
  addEventListener() {},
  removeEventListener() {}
});

const place = await import('../place');
const { useSharing } = await import('../../state/sharing-slice');
const machines = await import('../../state/machines-slice');
const { sharedTreeRemote } = await import('../../tree/store');
const copy = await import('../sharing-copy');

const SHARED = 'share:0123456789abcdef';
const OTHER = 'share:fedcba9876543210';

function join(over: Partial<SharedJoin> & { files?: unknown; filesRevision?: unknown }): SharedJoin {
  return {
    id: SHARED,
    name: 'p1',
    folder: '/Users/someone/p1',
    from: 'studio',
    open: true,
    answering: true,
    level: 'read',
    ...over
  } as SharedJoin;
}

describe('PL1: a join is a place', () => {
  it('PL1: files only for true on a Sessions join; the revision a finite number', () => {
    expect(place.placeOfJoin(join({ files: true, filesRevision: 3 }))).toEqual({ label: 'studio', answering: true, files: true, revision: 3 });
    expect(place.placeOfJoin(join({}))).toEqual({ label: 'studio', answering: true, files: false, revision: 0 });
    expect(place.placeOfJoin(join({ files: 'yes' as unknown as true })).files).toBe(false);
    expect(place.placeOfJoin(join({ files: 1 as unknown as true })).files).toBe(false);
    expect(place.placeOfJoin(join({ files: true, flavor: 'orchestrator' })).files).toBe(false);
    expect(place.placeOfJoin(join({ files: true, filesRevision: Number.NaN })).revision).toBe(0);
    expect(place.placeOfJoin(join({ answering: false })).answering).toBe(false);
  });
});

describe('PL2: the sharing slice hands its joins to the places', () => {
  it('PL2: a join main lists is a place; one it stops listing is gone', () => {
    useSharing.setState({ joins: [join({ files: true }), join({ id: OTHER, from: 'laptop' })] });
    expect(place.sharedPlaceOf(SHARED)).toMatchObject({ label: 'studio', files: true });
    expect(place.sharedPlaceOf(OTHER)).toMatchObject({ label: 'laptop', files: false });
    useSharing.setState({ joins: [join({ id: OTHER, from: 'laptop' })] });
    expect(place.sharedPlaceOf(SHARED)).toBeNull();
    useSharing.setState({ joins: [] });
    expect(place.sharedPlaceOf(OTHER)).toBeNull();
  });

  it('PL2: a list that moves no place writes nothing, so no reader is woken', () => {
    useSharing.setState({ joins: [join({ files: true, filesRevision: 1 })] });
    const before = place.useSharedPlaces.getState().byId;
    useSharing.setState({ joins: [join({ files: true, filesRevision: 1 })] });
    expect(place.useSharedPlaces.getState().byId).toBe(before);
    useSharing.setState({ joins: [join({ files: true, filesRevision: 2 })] });
    expect(place.useSharedPlaces.getState().byId).not.toBe(before);
    expect(place.sharedPlaceOf(SHARED)?.revision).toBe(2);
    useSharing.setState({ joins: [] });
  });
});

describe('PL3: the three machine questions, for a share', () => {
  const states: MachineStateView[] = [{ id: 'studio', label: 'Studio', link: 'connected', savesInProjects: true } as unknown as MachineStateView];
  const projects = [{ id: 'p', path: 'p1 on studio', name: 'p1', machineId: SHARED }];

  it('PL3: label, answering and write folder answered from the place', () => {
    useSharing.setState({ joins: [join({ files: true, answering: false })] });
    expect(machines.machineLabelFor(states, SHARED)).toBe('studio');
    expect(machines.machineAnswering(states, SHARED)).toBe(false);
    useSharing.setState({ joins: [join({ files: true, answering: true })] });
    expect(machines.machineAnswering(states, SHARED)).toBe(true);
    expect(machines.remoteWriteFolderIn(states, projects as never, SHARED, 'p1 on studio/a.txt', 'file')).toEqual({
      refused: 'never',
      folder: 'p1 on studio/a.txt'
    });
    // Even a machine row that claims the share's id cannot make it a folder Tortie writes under.
    const spoof = [{ id: SHARED, label: 'spoof', link: 'connected', savesInProjects: true }] as unknown as MachineStateView[];
    expect(machines.remoteWriteFolderIn(spoof, projects as never, SHARED, 'p1 on studio', 'folder')).toMatchObject({ refused: 'never' });
    expect(machines.machineLabelFor(spoof, SHARED)).toBe('studio');
    useSharing.setState({ joins: [] });
  });

  it('PL3, the control: a machine’s id is answered from its row', () => {
    expect(machines.machineLabelFor(states, 'studio')).toBe('Studio');
    expect(machines.machineAnswering(states, 'studio')).toBe(true);
    expect(machines.remoteWriteFolderIn(states, [{ id: 'q', path: '/home/someone/api', name: 'api', machineId: 'studio' }] as never, 'studio', '/home/someone/api/a.txt', 'file')).toEqual({
      folder: '/home/someone/api',
      kind: 'project'
    });
  });
});

describe('PL4: which shared tabs read, and the Explorer’s remote for one', () => {
  it('PL4: a share without files reads nothing; with files it reads; a machine is never a share', () => {
    useSharing.setState({ joins: [join({})] });
    expect(place.sharedReadsNothing(SHARED)).toBe(true);
    expect(sharedTreeRemote(SHARED)).toBeNull();
    useSharing.setState({ joins: [join({ files: true })] });
    expect(place.sharedReadsNothing(SHARED)).toBe(false);
    expect(sharedTreeRemote(SHARED)).toEqual({
      machineId: SHARED,
      label: 'studio',
      writeFolder: null,
      readOnlyNote: copy.sharedFilesReadOnly('studio'),
      shared: true
    });
    expect(place.sharedReadsNothing(OTHER)).toBe(true);
    expect(place.sharedReadsNothing('studio')).toBe(false);
    useSharing.setState({ joins: [] });
  });
});

describe('PL5: which sidebar views a shared tab draws', () => {
  it('PL5: Explorer always, Source Control with files, nothing else', () => {
    for (const view of ['search', 'context', 'arch']) {
      expect(place.sharedViewIsBlank(true, true, view), view).toBe(true);
      expect(place.sharedViewIsBlank(true, false, view), view).toBe(true);
    }
    expect(place.sharedViewIsBlank(true, false, 'scm')).toBe(true);
    expect(place.sharedViewIsBlank(true, true, 'scm')).toBe(false);
    expect(place.sharedViewIsBlank(true, false, 'explorer')).toBe(false);
    for (const view of ['explorer', 'scm', 'search', 'context', 'arch']) {
      expect(place.sharedViewIsBlank(false, false, view), view).toBe(false);
    }
  });
});
