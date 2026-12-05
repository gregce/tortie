/**
 * Phase 379.2, D2: the main window is brought forward by main, by ONE helper
 * (build/p3792/SPEC.md §6 row OP4). Every title begins with its row id.
 *
 * `raiseAppWindow` was taken out of `openFolderOnMachine` (Phase 340, D13) so
 * an Orchestrator join's Open in Settings raises the window it opens the
 * project in by the same code. Driven here over the REAL `../menu.ts`, with
 * `electron`'s windows fakes that record what was done to them:
 *
 *   - the APP window (the one a menu action goes to) is restored when it is
 *     minimized, shown and focused; the Settings window, where the press
 *     happens, never is, nor a window that is torn down; with no app window
 *     nothing is touched and false is answered;
 *   - `openFolderOnMachine` still raises the app window and sends exactly
 *     `open-folder-on:<id>`, and with no app window sends nothing.
 *
 * Nothing here opens a window, starts a process or reads a profile.
 */

import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';

// The window fake p340-open-folder's test drives `openFolderOnMachine` over too.
import { fakeWindow, type FakeWindow } from './fake-app-window';

const screen = vi.hoisted(() => ({
  userData: '',
  focused: null as unknown,
  all: [] as unknown[],
  settings: null as unknown,
  warns: [] as unknown[][]
}));

vi.mock('electron', () => ({
  app: {
    name: 'Tortie',
    getPath: () => screen.userData,
    isReady: () => true,
    isPackaged: false,
    getVersion: () => '0.0.1',
    on: () => undefined,
    quit: () => undefined
  },
  BrowserWindow: {
    getFocusedWindow: () => screen.focused,
    getAllWindows: () => screen.all
  },
  Menu: {
    buildFromTemplate: () => ({ getMenuItemById: () => null }),
    setApplicationMenu: () => undefined,
    getApplicationMenu: () => null
  },
  safeStorage: {
    isEncryptionAvailable: () => false,
    encryptString: () => Buffer.alloc(0),
    decryptString: () => ''
  }
}));

// The real menu module reads these at the point of use; the stand-ins keep it
// from reaching the settings file, the icon renderer or the manifest.
vi.mock('../settings/window', () => ({
  isSettingsWindow: (win: unknown) => win !== null && win === screen.settings,
  openSettingsWindow: () => undefined,
  closeSettingsWindowIfFocused: () => false
}));
vi.mock('../settings/store', () => ({ getSettings: () => ({ hotkeys: {} }) }));
vi.mock('../native-menu-icon', () => ({
  nativeMenuGlyph: (name: string) => ({ icon: { name } }),
  menuIcon: () => null
}));
vi.mock('../manifest/reconstruct-operator', () => ({
  runOperatorReconstruction: () => Promise.resolve()
}));
vi.mock('../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../log')>();
  return {
    ...real,
    getLog: () => ({
      error: () => undefined,
      warn: (...args: unknown[]) => {
        screen.warns.push(args);
      },
      info: () => undefined,
      debug: () => undefined
    })
  };
});

screen.userData = mkdtempSync(join(tmpdir(), 'p3792-raise-'));

const menu = await import('../menu');
const { EVT_MENU_ACTION, OPEN_FOLDER_ON_PREFIX } = await import('@shared/ipc');

afterAll(() => {
  rmSync(screen.userData, { recursive: true, force: true });
});

describe('OP4: raiseAppWindow brings the APP window forward and never the Settings window', () => {
  let main: FakeWindow;
  let settings: FakeWindow;

  beforeEach(() => {
    main = fakeWindow('main', { minimized: true });
    settings = fakeWindow('settings');
    // The press happens in Settings, which is the focused window.
    screen.focused = settings;
    screen.all = [settings, main];
    screen.settings = settings;
    screen.warns.length = 0;
  });

  it('OP4 the app window, minimized behind Settings: restored, shown and focused, Settings untouched, true', () => {
    expect(menu.raiseAppWindow()).toBe(true);
    expect(main.calls).toEqual(['restore', 'show', 'focus']);
    expect(settings.calls).toEqual([]);
    // It raises and sends nothing: what the window opens is said by its own event.
    expect(main.sent).toEqual([]);
    expect(settings.sent).toEqual([]);
  });

  it('OP4 a window that is not minimized is shown and focused, never restored', () => {
    main.minimized = false;
    expect(menu.raiseAppWindow()).toBe(true);
    expect(main.calls).toEqual(['show', 'focus']);
  });

  it('OP4 pressed in the app window itself, that window is the one raised', () => {
    main.minimized = false;
    screen.focused = main;
    expect(menu.raiseAppWindow()).toBe(true);
    expect(main.calls).toEqual(['show', 'focus']);
    expect(settings.calls).toEqual([]);
  });

  it('OP4 with no app window, or only one torn down, nothing is touched and false is answered', () => {
    screen.all = [settings];
    expect(menu.raiseAppWindow()).toBe(false);
    expect(settings.calls).toEqual([]);
    screen.all = [];
    screen.focused = null;
    expect(menu.raiseAppWindow()).toBe(false);
    main.destroyed = true;
    screen.all = [settings, main];
    screen.focused = settings;
    expect(menu.raiseAppWindow()).toBe(false);
    expect(main.calls).toEqual([]);
    expect(settings.calls).toEqual([]);
  });

  it('OP4 openFolderOnMachine still raises the app window first and sends exactly open-folder-on:<id> to it', () => {
    expect(menu.openFolderOnMachine('studio')).toBe(true);
    expect(main.calls).toEqual(['restore', 'show', 'focus']);
    expect(main.sent).toEqual([{ channel: EVT_MENU_ACTION, payload: [`${OPEN_FOLDER_ON_PREFIX}studio`] }]);
    expect(settings.sent).toEqual([]);
    expect(settings.calls).toEqual([]);
  });

  it('OP4 openFolderOnMachine with no app window sends nothing, answers false and says so once', () => {
    screen.all = [settings];
    expect(menu.openFolderOnMachine('studio')).toBe(false);
    expect(settings.sent).toEqual([]);
    expect(settings.calls).toEqual([]);
    expect(screen.warns).toHaveLength(1);
    expect(String(screen.warns[0]?.[0])).toBe('Open a folder on a machine had no window to open in, so it was dropped');
  });
});
