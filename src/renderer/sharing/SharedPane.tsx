/**
 * SharedPane: one session the other Mac shared, drawn from its door's grid in
 * Tortie's own terminal component (Phase 378, build/p378/SPEC.md D35 to D41).
 *
 * WHAT IT IS NOT. It attaches nothing: no pty, no tmux client, no process on
 * this Mac or the other one (main refuses a shared id at the attach's first
 * statement, D32), and it never sizes the session over there. Its terminal is
 * the OTHER Mac's screen size, cell for cell, and a screen bigger than the pane
 * scrolls inside it (./shared-pane.css). `TerminalPane.tsx` does not change:
 * ./pane-for.tsx is the one switch that picks this pane for a shared session.
 *
 * WHAT IS THE SAME AS THE LOCAL PANE, ON PURPOSE (D35): the terminal component
 * (xterm 6), Tortie's theme, font, zoom and contrast floor, the selection, ⌘C,
 * ⌘A and the Edit menu's Copy (../terminal/capture, through the one terminal
 * registry), web links, the native right-click menu (../terminal/terminal-menu,
 * which offers a shared session no verb that starts or reads anything there),
 * and the two classes the window reads to know a terminal holds the keyboard.
 *
 * LIVE (D36). The pane asks main for the session's picture (`sharing:screen`),
 * main holds the poll until the picture changes or the door's own bound passes
 * (D29), and each new picture is written WHOLE through ./grid-stream.ts with
 * the terminal's scrollback at 0. A read that comes back with nothing keeps
 * the last picture, says so in the strip (./SharedStrip.tsx) and is asked again
 * {@link RETRY_MS} later; a poll answered at once is followed by the next no
 * sooner than {@link POLL_FLOOR_MS} after it started, the phone's tick, so no
 * answer can turn this loop into a spin.
 *
 * SCROLLED BACK (D36). A wheel up (or ⇧PageUp) freezes the live picture and
 * stops the poll; pages of history come from `sharing:scrollback`, checked and
 * joined by index (./grid-stream.ts `joinPage`), and the pane rewrites [the
 * history held, the frozen live rows] into the same terminal with its own
 * scrollback, at most 3,000 rows, keeping the line at the top of the view
 * where it was, so the place he reads never jumps when an older page lands. A
 * view within a few rows of the top asks the next page. Back at the bottom,
 * the history is dropped and live resumes with a fresh picture; a key he types
 * at Read and write returns to live first, as at the desk.
 *
 * READ SENDS NOTHING (D37). At Read the terminal is made with `disableStdin`
 * and nothing is subscribed to its input; at Read and write the input goes to
 * ./key-map.ts's ONE sender, which asks the level again at every key. The one
 * message line (`say`) is drawn only while the session's reply offer says a
 * message may go, and the offer is asked for (`sharing:session`) only at Read
 * and write: when the level rises, after a write landed, and (Phase 378's fix
 * round) whenever a picture's mark moves, its question id, whether it asks or
 * the window's mark, by the phone's own rule (./offer-follow.ts); a digit
 * pressed inside a question waits for the offer at its own picture.
 *
 * Every word drawn here is ./sharing-copy.ts's or the other Mac's own, carried
 * on an answer; the message line draws none.
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Terminal } from '@xterm/xterm';
import { WebglAddon } from '@xterm/addon-webgl';
import { WebLinksAddon } from '@xterm/addon-web-links';
import '@xterm/xterm/css/xterm.css';
import '../terminal/terminal.css';
import './shared-pane.css';
import {
  POCKET_NO_REPLY,
  type PocketReplyOffer,
  type PocketScreen,
  type PocketScreenAnswer,
  type PocketScrollbackAnswer
} from '@shared/ipc';
import type { Session } from '@shared/types';
import type { SharedLevel } from '@shared/shared-projects';
import { useApp } from '../state/store';
import { gmuxBridge } from '../bridge';
import { zoomedFontSize, useZoom } from '../zoom';
import { copySelection, hasSelection, routePaneCopy, selectAll, snapshotSelection } from '../terminal/capture';
import { registerTerminal } from '../terminal/drop/registry';
import { registerTmuxWidths } from '../terminal/tmux-widths';
import { showTerminalMenu } from '../terminal/terminal-menu';
import { keyboardIsInASessionList } from '../app/session-list-keyboard';
import { loadWorkAreaFace, useCustomWorkFontFamily, useWorkAreaFont } from '../theme/work-fonts';
import {
  resolveTerminalContrastFloor,
  resolveTerminalFontFamily,
  resolveTerminalTheme,
  terminalBaseFontSize,
  TERMINAL_LETTER_SPACING,
  TERMINAL_LINE_HEIGHT,
  TERMINAL_RIGHT_CLICK_SELECTS_WORD
} from '../terminal/theme';
import {
  DOOR_GRID_WIDTHS,
  HISTORY_ROWS_MAX,
  joinPage,
  nextPageAsk,
  rowsToStream,
  screenRows,
  screenToStream,
  startHold,
  type HistoryHold
} from './grid-stream';
import { BRACKETED_PASTE_ON, sayLineShown, SharedInput, stdinDisabled, type SharedPicture } from './key-map';
import { OfferFollow, offerMarkOf } from './offer-follow';
import { useSharedPaneViews, viewOf } from './SharedStrip';

/** A poll answered at once waits this long from its start before the next: the phone's tick (Phase 337). */
export const POLL_FLOOR_MS = 100;
/** A read that came back with nothing, or with no picture, is asked again this long after. */
export const RETRY_MS = 2_000;
/** Within this many rows of the top of the history held, the next page is asked. */
const PAGE_EDGE_ROWS = 4;

/** The level the session's row says, read from main's own list (D31). */
function levelOf(sessions: readonly Session[], sessionId: string): SharedLevel | null {
  return sessions.find((one) => one.id === sessionId)?.machine?.shared?.level ?? null;
}

/** The rows a wheel notch asks to move: its lines, or its pixels over a row's height, at least one. */
function linesOfWheel(event: WheelEvent): number {
  const rows = event.deltaMode === 1 ? Math.abs(event.deltaY) : Math.abs(event.deltaY) / 16;
  return Math.min(Math.max(Math.round(rows), 1), 10);
}

export interface SharedPaneProps {
  sessionId: string;
  /** The active pane in the visible stack takes the keyboard. */
  focused?: boolean;
}

export function SharedPane({ sessionId, focused = false }: SharedPaneProps): React.JSX.Element {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const termRef = useRef<Terminal | null>(null);
  const webglRef = useRef<WebglAddon | null>(null);
  const retryWebglRef = useRef<(() => void) | null>(null);
  const inputRef = useRef<SharedInput | null>(null);
  const sayRef = useRef<HTMLInputElement | null>(null);
  /** Set by the mount effect: ask the session's reply offer again (Read and write only). */
  const askOfferRef = useRef<(() => void) | null>(null);
  /**
   * Set by the mount effect: take back a refused write's sentence. A level
   * that falls to Read clears it, because nothing is written at Read and the
   * strip says Read only there (D39; the integrator's, for the probe's LW).
   */
  const clearWriteLineRef = useRef<(() => void) | null>(null);

  const focusedRef = useRef(focused);
  focusedRef.current = focused;

  const level = useApp((s) => levelOf(s.sessions, sessionId));
  const levelRef = useRef(level);
  levelRef.current = level;
  const sessionName = useApp((s) => s.sessions.find((one) => one.id === sessionId)?.name ?? '');

  const zoomFactor = useZoom((s) => s.levels.terminal);
  const zoomRef = useRef(zoomFactor);
  zoomRef.current = zoomFactor;
  const workAreaFont = useWorkAreaFont((s) => s.preset);
  const customFontFamily = useCustomWorkFontFamily((s) => s.family);

  /** The reply offer the message line and a press read; null at Read. */
  const offerRef = useRef<PocketReplyOffer | null>(null);
  const [offer, setOffer] = useState<PocketReplyOffer | null>(null);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const container = mountRef.current;
    if (container === null) return undefined;
    const sharing = gmuxBridge()?.sharing;
    const views = useSharedPaneViews.getState();
    let disposed = false;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const wait = (ms: number): Promise<void> =>
      new Promise((resolve) => {
        const timer = setTimeout(() => {
          timers.delete(timer);
          resolve();
        }, ms);
        timers.add(timer);
      });

    /** The picture drawn now: the latest live one, kept while scrolled back. */
    let picture: SharedPicture | null = null;
    let mode: 'live' | 'back' = 'live';
    let hold: HistoryHold | null = null;
    let frozen: PocketScreen | null = null;
    let paging = false;
    let pagingStopped = false;
    /** Bumped to stop the poll that is running: entering history, leaving the pane. */
    let liveGen = 0;
    /** Our own scrolls and rewrites, which must not read as his. */
    let programmatic = false;
    /** Whether the line the strip shows came from a read, which a new picture clears. */
    let lineFromRead = false;

    const term = new Terminal({
      scrollback: 0,
      fontFamily: resolveTerminalFontFamily(),
      fontSize: zoomedFontSize(terminalBaseFontSize(), zoomRef.current),
      lineHeight: TERMINAL_LINE_HEIGHT,
      letterSpacing: TERMINAL_LETTER_SPACING,
      theme: resolveTerminalTheme(),
      minimumContrastRatio: resolveTerminalContrastFloor(),
      cursorBlink: false,
      macOptionClickForcesSelection: true,
      rightClickSelectsWord: TERMINAL_RIGHT_CLICK_SELECTS_WORD,
      // D37: at Read the terminal hands its input to nobody.
      disableStdin: stdinDisabled(levelRef.current),
      // D35: the composer's widths ride xterm's own provider, which xterm offers
      // only to a terminal made with this on.
      allowProposedApi: true
    });
    termRef.current = term;
    // D35, rule 3: the widths the door cut every row with, never the row's.
    registerTmuxWidths(term, DOOR_GRID_WIDTHS);
    // D38: anything that pastes into this terminal arrives bracketed, so the
    // sender sends it as one paste and never as keys (./key-map.ts).
    term.write(BRACKETED_PASTE_ON);
    const unroute = routePaneCopy(container, sessionId, term);
    const unregister = registerTerminal(sessionId, term);

    const patchView = views.patch.bind(views);
    const setLine = (line: string | null, fromRead: boolean): void => {
      lineFromRead = line !== null && fromRead;
      patchView(sessionId, { line });
    };
    clearWriteLineRef.current = () => {
      if (!lineFromRead) setLine(null, false);
    };

    // ---- the one sender (D38) --------------------------------------------
    const input = new SharedInput({
      sessionId,
      writer: () => gmuxBridge()?.sharing ?? null,
      canWrite: () => levelRef.current === 'read-write',
      picture: () => picture,
      offer: () => offerRef.current,
      // A write's answer that lands after the level fell to Read is not said:
      // the strip says Read only there (D39; the integrator's).
      onLine: (line) => {
        if (line === null || levelRef.current === 'read-write') setLine(line, false);
      },
      onSend: () => {
        if (mode === 'back') toLive();
      },
      onLanded: () => offers.again(),
      // THE FIX ROUND (lens 3): a digit inside a question waits for the offer
      // read at the picture it was pressed against, and, once a picture, for
      // one more read when that offer listed nothing to press.
      offerAt: (screen) => offers.at(offerMarkOf(screen), (offerRef.current?.pressable.length ?? 0) === 0),
      now: () => Date.now(),
      setTimer: (run, ms) => setTimeout(run, ms),
      clearTimer: (handle) => clearTimeout(handle as ReturnType<typeof setTimeout>)
    });
    inputRef.current = input;

    // ---- the reply offer, at Read and write only (D38) ----------------------
    // THE FIX ROUND (lens 3): asked whenever a picture's mark moves (its
    // question id, whether it asks, the window's mark), by the phone's own
    // rule, never only when the question id moves: Claude Code's hook moves
    // the id before its question is drawn (./offer-follow.ts).
    const offers = new OfferFollow({
      read: async () => {
        if (sharing === undefined) return null;
        const answer = await sharing.session(sessionId);
        return answer?.session.reply ?? POCKET_NO_REPLY;
      },
      mark: () => (picture === null ? null : offerMarkOf(picture.screen)),
      enabled: () => !disposed && levelRef.current === 'read-write' && sharing !== undefined,
      took: (reply) => {
        if (disposed) return;
        const held = levelRef.current === 'read-write' ? (reply ?? POCKET_NO_REPLY) : null;
        offerRef.current = held;
        setOffer(held);
      },
      now: () => Date.now(),
      setTimer: (run, ms) => setTimeout(run, ms),
      clearTimer: (handle) => clearTimeout(handle as ReturnType<typeof setTimeout>)
    });
    const askOffer = (): void => offers.again();
    askOfferRef.current = askOffer;

    // ---- live (D36) ---------------------------------------------------------
    const writeLive = (screen: PocketScreen): void => {
      if (term.cols !== screen.cols || term.rows !== screen.rows) term.resize(screen.cols, screen.rows);
      const data = screenToStream(screen);
      if (data !== null) term.write(data);
    };

    const drew = (answer: PocketScreenAnswer, screen: PocketScreen): void => {
      picture = { screen, revision: answer.revision };
      if (mode === 'live') writeLive(screen);
      patchView(sessionId, { lastAt: Date.now(), failedSince: null });
      if (lineFromRead) setLine(null, true);
      input.pictureChanged();
      offers.picture();
    };

    const live = async (gen: number): Promise<void> => {
      let since: string | null = null;
      while (!disposed && gen === liveGen) {
        const started = Date.now();
        let answer: PocketScreenAnswer | null = null;
        try {
          answer = sharing === undefined ? null : await sharing.screen({ sessionId, since });
        } catch {
          answer = null;
        }
        if (disposed || gen !== liveGen) return;
        if (answer === null) {
          const was = viewOf(useSharedPaneViews.getState().views, sessionId).failedSince;
          patchView(sessionId, { failedSince: was ?? Date.now() });
          since = null;
          await wait(RETRY_MS);
          continue;
        }
        patchView(sessionId, { failedSince: null });
        if (!answer.unchanged && answer.screen !== null) {
          drew(answer, answer.screen);
          since = answer.revision;
        } else if (!answer.unchanged) {
          // ended, unreachable or too large: the last picture stays, the
          // Mac's own sentence is said, and the read is asked again later.
          setLine(answer.sentence, true);
          since = null;
          await wait(RETRY_MS);
          continue;
        }
        const left = POLL_FLOOR_MS - (Date.now() - started);
        if (left > 0) await wait(left);
      }
    };

    const startLive = (): void => {
      liveGen += 1;
      void live(liveGen);
    };

    // ---- scrolled back (D36) -----------------------------------------------
    /**
     * Rewrite [held history, frozen live rows] and put the line `top` (an
     * index) at the view's top. `added` rows went above what was held, so a
     * selection stays on the lines it was drawn over.
     */
    const rewrite = (top: number, added: number): void => {
      if (hold === null || frozen === null) return;
      const data = rowsToStream([...hold.rows, ...screenRows(frozen)], frozen.cols, frozen.rows, frozen.cursor);
      if (data === null) return;
      const lowest = hold.lowest;
      const selection = term.getSelectionPosition();
      programmatic = true;
      term.write(data, () => {
        if (disposed) return;
        term.scrollToLine(Math.max(0, top - lowest));
        if (selection !== undefined && added > 0) {
          const length = (selection.end.y - selection.start.y) * term.cols + (selection.end.x - selection.start.x);
          if (length > 0) term.select(selection.start.x, selection.start.y + added, length);
        }
        programmatic = false;
      });
    };

    const askPage = async (lift: number | null): Promise<void> => {
      if (hold === null || paging || pagingStopped || sharing === undefined) return;
      const asked = hold;
      const ask = nextPageAsk(asked);
      if (ask === null) return;
      paging = true;
      let page: PocketScrollbackAnswer | null = null;
      try {
        page = await sharing.scrollback({
          sessionId,
          from: ask.from,
          count: ask.count,
          depth: ask.depth,
          wrap: ask.wrap,
          keep: ask.keep
        });
      } catch {
        page = null;
      }
      // A page asked for a hold that is gone (he went live, and maybe back)
      // belongs to nobody: it is dropped, and the hold of now is untouched.
      if (disposed || hold !== asked) return;
      paging = false;
      const held = asked;
      if (mode !== 'back' || frozen === null) return;
      const joined = joinPage(held, ask, page);
      if (joined.kind === 'silent') {
        const was = viewOf(useSharedPaneViews.getState().views, sessionId).failedSince;
        patchView(sessionId, { failedSince: was ?? Date.now() });
        // With nothing held there is nothing to read back: live again.
        if (held.rows.length === 0) toLive();
        return;
      }
      patchView(sessionId, { failedSince: null });
      if (joined.kind === 'refused') {
        setLine(joined.sentence, true);
        // A history that moved is read again only from the live terminal; a busy
        // read may be asked again at the next scroll; with nothing held, live again.
        if (joined.why !== 'busy') pagingStopped = true;
        if (held.rows.length === 0) toLive();
        return;
      }
      // The view's top line, as an index, before the rows above it change: on
      // the first page, the frozen picture's top (its depth) lifted by the
      // rows the wheel asked; after it, the line he is reading.
      const top = lift !== null ? (frozen.depth ?? held.lowest) - lift : held.lowest + term.buffer.active.viewportY;
      hold = joined.hold;
      rewrite(top, joined.added);
    };

    const toHistory = (lift: number): void => {
      if (mode !== 'live' || picture === null) return;
      const start = startHold(picture.screen);
      if (start === null) return;
      mode = 'back';
      liveGen += 1; // the poll stops; nothing more is asked of the live picture
      hold = start;
      frozen = picture.screen;
      pagingStopped = false;
      term.options.scrollback = HISTORY_ROWS_MAX;
      void askPage(Math.max(1, lift));
    };

    const toLive = (): void => {
      if (mode === 'live') return;
      mode = 'live';
      hold = null;
      frozen = null;
      paging = false;
      programmatic = true;
      term.options.scrollback = 0;
      term.write('\u001b[3J');
      if (picture !== null) writeLive(picture.screen);
      programmatic = false;
      startLive();
    };

    const scrollSub = term.onScroll(() => {
      if (programmatic || mode !== 'back') return;
      const buffer = term.buffer.active;
      if (buffer.viewportY >= buffer.baseY) {
        toLive();
        return;
      }
      if (buffer.viewportY <= PAGE_EDGE_ROWS) void askPage(null);
    });

    // A wheel up from live freezes it and asks for history; scrolled back,
    // xterm scrolls its own buffer.
    term.attachCustomWheelEventHandler((event) => {
      if (mode === 'back') return true;
      if (event.deltaY < 0) toHistory(linesOfWheel(event));
      return false;
    });

    // ⌘C copies a selection and sends nothing; ⌘A selects; ⌘K and ⇧⌘↩ are
    // never the session's; ⇧PageUp and ⇧PageDown are the keyboard half of the
    // wheel. Everything else is xterm's, and at Read xterm sends nothing.
    term.attachCustomKeyEventHandler((event) => {
      if (event.type !== 'keydown') return true;
      const plainMeta = event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey;
      if (event.key === 'Enter' && event.metaKey && event.shiftKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        return false;
      }
      if (event.key === 'Enter' && event.shiftKey && !event.metaKey && !event.ctrlKey && !event.altKey) {
        // The door has no name for a newline that does not submit, so ⇧↩ sends
        // nothing rather than a Return he did not mean.
        event.preventDefault();
        return false;
      }
      if (event.shiftKey && !event.metaKey && !event.ctrlKey && !event.altKey && (event.key === 'PageUp' || event.key === 'PageDown')) {
        event.preventDefault();
        if (event.key === 'PageUp') {
          if (mode === 'live') toHistory(Math.max(1, term.rows - 1));
          else term.scrollPages(-1);
        } else if (mode === 'back') {
          term.scrollPages(1);
        }
        return false;
      }
      if (!plainMeta) return true;
      if (event.key === 'c') {
        event.preventDefault();
        if (hasSelection(sessionId)) void copySelection(sessionId);
        return false;
      }
      if (event.key === 'a') {
        event.preventDefault();
        selectAll(sessionId);
        return false;
      }
      if (event.key === 'k') {
        event.preventDefault();
        return false;
      }
      return true;
    });

    term.loadAddon(
      new WebLinksAddon((_event, uri) => {
        // Main routes window.open to the browser through its own gate.
        window.open(uri, '_blank', 'noopener,noreferrer');
      })
    );

    let webgl: WebglAddon | null = null;
    let webglLost = false;
    void (async () => {
      try {
        await document.fonts?.ready;
      } catch {
        /* a test environment has no FontFaceSet */
      }
      if (disposed) return;
      term.open(container);
      const attachWebgl = (): boolean => {
        try {
          const addon = new WebglAddon();
          addon.onContextLoss(() => {
            addon.dispose();
            webgl = null;
            webglRef.current = null;
            webglLost = true;
          });
          term.loadAddon(addon);
          webgl = addon;
          webglRef.current = addon;
          return true;
        } catch {
          webgl = null;
          webglRef.current = null;
          return false;
        }
      };
      attachWebgl();
      retryWebglRef.current = () => {
        if (disposed || !webglLost || webglRef.current !== null) return;
        if (attachWebgl()) webglLost = false;
      };
      if (focusedRef.current && !keyboardIsInASessionList()) term.focus();
    })();

    startLive();

    return () => {
      disposed = true;
      liveGen += 1;
      offers.stop();
      input.stop();
      inputRef.current = null;
      askOfferRef.current = null;
      for (const timer of timers) clearTimeout(timer);
      timers.clear();
      scrollSub.dispose();
      unroute();
      unregister();
      try {
        webgl?.dispose();
      } catch {
        /* the context-loss handler may have disposed it already */
      }
      term.blur();
      term.dispose();
      termRef.current = null;
      webglRef.current = null;
      retryWebglRef.current = null;
      useSharedPaneViews.getState().drop(sessionId);
    };
  }, [sessionId]);

  // ---- the level (D37, D38) ------------------------------------------------
  // At Read nothing is subscribed to the terminal's input and the terminal
  // hands it to nobody. At Read and write the input goes to the one sender,
  // and a paste goes as a paste, never as typed keys.
  useEffect(() => {
    const term = termRef.current;
    const container = mountRef.current;
    if (term === null || container === null) return undefined;
    term.options.disableStdin = stdinDisabled(level);
    if (level !== 'read-write') {
      offerRef.current = null;
      setOffer(null);
      // A write refused just before the level fell is not what Read says.
      clearWriteLineRef.current?.();
      return undefined;
    }
    const dataSub = term.onData((data) => inputRef.current?.data(data));
    const onPaste = (event: ClipboardEvent): void => {
      event.preventDefault();
      event.stopPropagation();
      inputRef.current?.paste(event.clipboardData?.getData('text/plain') ?? '');
    };
    container.addEventListener('paste', onPaste, true);
    askOfferRef.current?.();
    return () => {
      dataSub.dispose();
      container.removeEventListener('paste', onPaste, true);
    };
  }, [level, sessionId]);

  const sayShown = sayLineShown(level, offer);

  // The keyboard goes to the message line while it is drawn and the pane has
  // it, and back to the terminal when the line goes.
  useEffect(() => {
    const term = termRef.current;
    const pane = mountRef.current?.parentElement ?? null;
    const active = document.activeElement;
    const paneHasKeys = pane !== null && active !== null && pane.contains(active);
    if (sayShown && paneHasKeys) sayRef.current?.focus();
    if (!sayShown && active !== null && active === sayRef.current) term?.focus();
  }, [sayShown]);

  useEffect(() => {
    if (!focused || keyboardIsInASessionList()) return;
    if (sayShown) sayRef.current?.focus();
    else termRef.current?.focus();
    // sayShown is read for where the keyboard goes, not as a trigger.
  }, [focused]);

  // ---- zoom and the work-area font: the local pane's own two effects --------
  useEffect(() => {
    const term = termRef.current;
    if (term === null) return;
    const size = zoomedFontSize(terminalBaseFontSize(), zoomFactor);
    if (term.options.fontSize === size) return;
    term.options.fontSize = size;
    try {
      webglRef.current?.clearTextureAtlas();
    } catch {
      /* the DOM renderer has no atlas */
    }
  }, [zoomFactor]);

  useEffect(() => {
    const term = termRef.current;
    if (term === null) return undefined;
    let cancelled = false;
    void (async () => {
      await loadWorkAreaFace(workAreaFont, term.options.fontSize ?? terminalBaseFontSize());
      if (cancelled) return;
      term.options.fontFamily = resolveTerminalFontFamily();
      try {
        webglRef.current?.clearTextureAtlas();
      } catch {
        /* the DOM renderer has no atlas */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [workAreaFont, customFontFamily]);

  // A wake: the WebGL atlas does not survive a lost GPU context (Phase 19, 28).
  useEffect(() => {
    const subscribe = gmuxBridge()?.onPowerResume;
    if (typeof subscribe !== 'function') return undefined;
    return subscribe(() => {
      retryWebglRef.current?.();
      try {
        webglRef.current?.clearTextureAtlas();
      } catch {
        /* the DOM renderer has no atlas */
      }
      const term = termRef.current;
      if (term !== null && term.rows > 0) term.refresh(0, term.rows - 1);
    });
  }, []);

  // Right-click: the native menu, with what was selected read first (Phase 40).
  const onContextMenu = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const selection = snapshotSelection(sessionId);
      event.preventDefault();
      termRef.current?.focus();
      const session = useApp.getState().sessions.find((one) => one.id === sessionId);
      if (session === undefined) return;
      showTerminalMenu(session, event.clientX, event.clientY, { splittable: false, selection });
    },
    [sessionId]
  );

  const onSayKey = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter') {
      event.preventDefault();
      const text = draft;
      if (text.length === 0) return;
      void inputRef.current?.say(text).then((landed) => {
        if (landed) setDraft((now) => (now === text ? '' : now));
      });
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      setDraft('');
    }
  };

  return (
    <div className="gmux-terminal-pane shared-pane" data-session-id={sessionId} onContextMenu={onContextMenu}>
      <div ref={mountRef} className="gmux-terminal-mount shared-pane-mount" />
      {sayShown ? (
        <input
          ref={sayRef}
          className="shared-say"
          value={draft}
          aria-label={sessionName}
          spellCheck={false}
          autoComplete="off"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onSayKey}
        />
      ) : null}
    </div>
  );
}
