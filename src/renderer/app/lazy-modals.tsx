/**
 * The modal family's lazy doors (Phase 165).
 *
 * Before Phase 165, `./App.tsx` mounted all eight of these on every launch.
 * Each returned null while its store said it was closed, so a person saw
 * nothing, but every one of them was in the entry chunk a launch loads.
 *
 * Each wrapper below reads the SAME bit its modal reads first, being the
 * store field whose truth makes the modal draw, and renders null with no
 * chunk asked for until that bit is true. The first open of any of them
 * fetches one chunk through `./modals.ts`, and every wrapper resolves from
 * the same promise, so the second modal a person opens finds the chunk
 * already loaded.
 *
 * Nothing about any modal moved. The open flag, the focus trap, the Escape
 * handling and the copy are exactly where they were, and each modal still
 * checks its own flag, so a wrapper that let it mount early would draw
 * nothing rather than a half open sheet.
 *
 * The ⌘T sheet is the one a person is most likely to open in the first
 * seconds of a launch. The phase measured its first open with the chunk cold
 * and wrote the number in its proof; `preloadModals` exists for a later round
 * that measures a reason to warm it after first paint.
 *
 * Phase 293 took one wrapper out. The Past Sessions panel is the second tab
 * of the session manager now, which has its own door and its own chunk in
 * `../session-manager/lazy.tsx`, so this family no longer carries it.
 *
 * The door is `../lazy/door.ts` and not `React.lazy`, for the 300 ms reason
 * written there: with a Suspense boundary the ⌘T sheet would have drawn 300
 * ms after the chord on every launch's first press, however fast the chunk.
 *
 * PHASE 378 added ONE wrapper for the four sharing sheets (build/p378/SPEC.md
 * D34, D42, D43, D16): share, the raise, join and joining. They are one
 * wrapper because at most one of them is up (`useSharing`'s `sheet`), and it
 * reads that bit and nothing else, like the wrappers below. The share sheet and
 * the raise take what they draw as props, because the Settings window draws
 * them too and must not pull the app store in with them, so this wrapper is
 * where the main window hands them the slice's folder or device.
 *
 * PHASE 379 put two more kinds behind the same wrapper and the same bit
 * (build/p379/SPEC.md D19, D21): `setup`, the second Mac's setup sheet of one
 * Orchestrator join, and `rule`, a changed rule or new key names waiting for
 * Accept. Each is handed the join the slice names and the slice's close, as
 * the share sheet is handed its folder; the Settings window mounts the setup
 * sheet over its own page through a door of its own (Set up).
 */

import React from 'react';
import { gmuxBridge } from '../bridge';
import { lazyDoor } from '../lazy/door';
import { useApp } from '../state/store';
import { useClone } from '../state/clone';
import {
  applyOwnerStatus,
  closeSharingSheet,
  useSharing
} from '../state/sharing-slice';

const door = lazyDoor(() => import('./modals'));

/** Fetch the family's chunk ahead of the first open. Nothing calls this at boot. */
export const preloadModals = door.preload;

/** ⌘T and the + menu. Reads `createOpen`, the bit the sheet reads first. */
export function CreateSessionModalLazy(): React.JSX.Element | null {
  const mod = door.use(useApp((s) => s.createOpen));
  if (mod === null) return null;
  return <mod.CreateSessionModal />;
}

/** File > New Project and the home row. Reads `newProjectOpen`. */
export function NewProjectModalLazy(): React.JSX.Element | null {
  const mod = door.use(useApp((s) => s.newProjectOpen));
  if (mod === null) return null;
  return <mod.NewProjectModal />;
}

/** Phase 202. Add login. Reads `addLoginProvider`, which is null until asked. */
export function AddLoginModalLazy(): React.JSX.Element | null {
  const mod = door.use(useApp((s) => s.addLoginProvider !== null));
  if (mod === null) return null;
  return <mod.AddLoginModal />;
}

/** The remote project sheet. Reads `remoteProjectOpen`. */
export function RemoteProjectModalLazy(): React.JSX.Element | null {
  const mod = door.use(useApp((s) => s.remoteProjectOpen));
  if (mod === null) return null;
  return <mod.RemoteProjectModal />;
}

/** Phase 18.6. The clone sheet. Reads the clone store's own `open`. */
export function CloneRepoModalLazy(): React.JSX.Element | null {
  const mod = door.use(useClone((s) => s.open));
  if (mod === null) return null;
  return <mod.CloneRepoModal />;
}

/** Phase 72. The saved output panel. Open while a session id is set. */
export function SavedOutputModalLazy(): React.JSX.Element | null {
  const mod = door.use(useApp((s) => s.savedOutputSessionId !== null));
  if (mod === null) return null;
  return <mod.SavedOutputModal />;
}

/** The ⌘/ shortcuts overlay. Reads `shortcutsOpen`. */
export function ShortcutsOverlayLazy(): React.JSX.Element | null {
  const mod = door.use(useApp((s) => s.shortcutsOpen));
  if (mod === null) return null;
  return <mod.ShortcutsOverlay />;
}

/**
 * Phase 378. The four sharing sheets. Reads the slice's `sheet`, which is
 * null until a press or a link raises one.
 *
 * OPEN PHONE from the main window opens Settings. `settings:openWindow` takes
 * no section, so it lands where Settings last was rather than on Phone; the
 * Settings window's own Open Phone moves its rail.
 */
export function SharingSheetsLazy(): React.JSX.Element | null {
  const sheet = useSharing((s) => s.sheet);
  const mod = door.use(sheet !== null);
  if (mod === null || sheet === null) return null;
  switch (sheet.kind) {
    case 'share':
      return (
        <mod.ShareSheet
          key={sheet.folder}
          folder={sheet.folder}
          name={sheet.name}
          onClose={closeSharingSheet}
          onOpenPhone={() => {
            closeSharingSheet();
            void gmuxBridge()?.openSettings?.();
          }}
        />
      );
    case 'raise':
      return (
        <mod.RaiseConfirm
          key={sheet.device}
          device={sheet.device}
          onClose={closeSharingSheet}
          onDone={applyOwnerStatus}
        />
      );
    case 'join':
      return <mod.JoinSheet />;
    case 'joining':
      return <mod.JoiningSheet />;
    case 'setup':
      // The session Start made is opened by this window from main's `sharing:started` event, whichever window's
      // sheet pressed Start (the fix round, lens C; ../state/subscriptions.ts).
      return <mod.SetupSheet key={sheet.joinId} joinId={sheet.joinId} onClose={closeSharingSheet} />;
    case 'rule':
      return <mod.RuleSheet key={sheet.joinId} joinId={sheet.joinId} onClose={closeSharingSheet} />;
  }
}
