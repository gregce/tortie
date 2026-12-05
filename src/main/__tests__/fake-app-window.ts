/**
 * A window the fake `electron` hands out, recording what was done to it: the
 * one fake of the two tests that drive the REAL `src/main/menu.ts` over app
 * windows, `./p3792-raise.test.ts` (Phase 379.2, build/p3792/SPEC.md OP4,
 * `raiseAppWindow`) and `../machines/__tests__/p340-open-folder.test.ts`
 * (Phase 340, D13, `openFolderOnMachine`). Phase 379.2's integrator took it out
 * of both (CLAUDE.md: scan for duplicated 10+ line blocks and extract); each
 * test keeps its own hoisted `electron` mock, which hands these out.
 *
 * Not a test file: nothing here runs on its own, and every gate that reads
 * production files skips `__tests__`.
 */

/** A fake app or Settings window: its state, and every call made on it, in order. */
export interface FakeWindow {
  name: string;
  minimized: boolean;
  visible: boolean;
  destroyed: boolean;
  calls: string[];
  sent: { channel: string; payload: unknown[] }[];
  isDestroyed(): boolean;
  isMinimized(): boolean;
  isVisible(): boolean;
  restore(): void;
  show(): void;
  focus(): void;
  webContents: { isDestroyed(): boolean; send(channel: string, ...payload: unknown[]): void };
}

/** A fake window: `restore`, `show` and `focus` recorded in `calls`, every send in `sent`. */
export function fakeWindow(name: string, opts: { minimized?: boolean; visible?: boolean } = {}): FakeWindow {
  const win: FakeWindow = {
    name,
    minimized: opts.minimized ?? false,
    visible: opts.visible ?? true,
    destroyed: false,
    calls: [],
    sent: [],
    isDestroyed: () => win.destroyed,
    isMinimized: () => win.minimized,
    isVisible: () => win.visible,
    restore: () => {
      win.calls.push('restore');
      win.minimized = false;
    },
    show: () => {
      win.calls.push('show');
    },
    focus: () => {
      win.calls.push('focus');
    },
    webContents: {
      isDestroyed: () => win.destroyed,
      send: (channel: string, ...payload: unknown[]) => {
        win.sent.push({ channel, payload });
      }
    }
  };
  return win;
}
