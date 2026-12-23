/**
 * Giving the keyboard back after a close (Phase 291).
 *
 * Three surfaces hide the work while they are drawn: the Catch Me Up page,
 * the editor while it fills the window, and the focus flight. An element
 * inside a box that is not drawn refuses the keyboard without a word, so a
 * close that asks the terminal to take it in the same task as the store
 * write that draws the work again focuses nothing, and what the person types
 * next arrives in no session. Phase 289 measured that on the page and waited
 * for the page's class to leave the shell (../overview/overview-flight.ts).
 * This leaf is that wait made one helper, so the page and the filled editor
 * ask the same one and nothing writes a second.
 *
 * WHY THE FACT AND NOT A CLOCK. The thing going is what the caller waits for,
 * so that is what is watched. A timer with a number in it guesses at React's
 * clock, and a frame never comes at all for an occluded window. The observer
 * hears every delivery, answers only the one that leaves the thing gone,
 * once, and disconnects itself.
 *
 * It imports nothing, so any eager leaf can ask it without loading a surface.
 */

/**
 * Run `then` once `stillThere()` reads false after a mutation under one of
 * the watched nodes, and hand back the cancel.
 *
 * Null means there is nothing to wait for: the thing is already gone, or the
 * environment has no MutationObserver. The caller acts in its own task, as it
 * always did, and nothing is left armed.
 */
export function whenGone(
  stillThere: () => boolean,
  watch: ReadonlyArray<readonly [Node, MutationObserverInit]>,
  then: () => void
): (() => void) | null {
  if (!stillThere()) return null;
  if (typeof MutationObserver !== 'function') return null;
  let live = true;
  const observer = new MutationObserver(() => {
    if (!live || stillThere()) return;
    live = false;
    observer.disconnect();
    then();
  });
  for (const [node, init] of watch) observer.observe(node, init);
  return () => {
    live = false;
    observer.disconnect();
  };
}

/**
 * Give the keyboard to `origin`, and call `fallback` when `origin` cannot take
 * it: nothing was recorded, it has left the document, or it is not drawn.
 * Whether it took the keyboard is read off the document, because `focus()` on
 * an element that is not drawn is refused without a word. `preventScroll`
 * because a return moves the keyboard and nothing else.
 */
export function giveKeyboardBack(
  origin: HTMLElement | null,
  fallback: () => void
): void {
  if (origin !== null && origin.isConnected) {
    origin.focus({ preventScroll: true });
    if (document.activeElement === origin) return;
  }
  fallback();
}

/**
 * Whether the keyboard is still where a close left it: on nothing, which the
 * document reports as `body`, or (with `inside`) inside the surface that
 * closed. Anywhere else is somewhere the person put it in between, and it is
 * theirs.
 */
export function keyboardIsUnclaimed(inside?: string): boolean {
  const active = document.activeElement;
  if (active === null || active === document.body) return true;
  return inside !== undefined && active.closest(inside) !== null;
}

/**
 * A key still held down after a close (Phase 291's fix round).
 *
 * A close that gives the keyboard back in its own task hands it over while
 * the key that closed the layer is still down, so every repeat of that key
 * acts on what took it: Escape held on the shortcuts sheet sent its repeats
 * into the session behind it, which interrupts an agent's turn, where before
 * the keyboard sat on nothing and they did nothing. One press closes one
 * layer, as the session manager's rung already rules, so after such a close
 * the keyboard ladder swallows repeats until a key is pressed afresh.
 *
 * No listener and no clock: a repeat only comes while a key is held, and the
 * first press that is not a repeat ends the hold and goes through, so a close
 * made with no key down (a click, a menu row) is held over nothing.
 */
let repeatsHeld = false;

/** Called by a close that has just given the keyboard back. */
export function holdKeyRepeats(): void {
  repeatsHeld = true;
}

/**
 * Asked first by the keyboard ladder for every keydown. True means the event
 * is a repeat of a key held across a close and must be swallowed; the first
 * keydown that is not a repeat ends the hold and answers false.
 */
export function heldKeyRepeat(e: { readonly repeat: boolean }): boolean {
  if (!repeatsHeld) return false;
  if (e.repeat) return true;
  repeatsHeld = false;
  return false;
}
