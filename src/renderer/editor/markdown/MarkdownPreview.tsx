/**
 * MarkdownPreview — the rendered-markdown surface (BACKLOG item 6).
 *
 * The light half: owns the scroll region, the heading ruler, the loading and
 * empty states, and the live-buffer subscription. The renderer itself lives
 * in the lazily-imported markdown-impl chunk, so opening a .ts file never
 * pays for react-markdown.
 *
 * MONACO INDEPENDENCE (the BACKLOG note about deleting Monaco later): Preview
 * mode reads `tab.savedContents` and imports nothing from the Monaco stack.
 * Only SPLIT mode wants the unsaved buffer, and it takes it through the one
 * `useLiveTabText()` hook the diff surface also uses — so the dependency runs
 * one way and dies with Monaco rather than with this file.
 *
 * PHASE 382 (build/p382/SPEC.md D27). The one caller that hands the resolvers
 * a tab's place. A tab of a project another Mac shared has the joined tab's
 * token for its root, so `./asset-url.ts` loads no image for it and answers a
 * link only inside the share; such a link opens THROUGH THE SHARE (the tab's
 * own `remote`), read only, never as a path on this Mac.
 *
 * PHASE 382.1 (build/p3821/SPEC.md D3). The tab is told to be a share's by its
 * own `remote` ({@link sharedRemoteOf}), and that fact is handed to the
 * document as `shared`, never left to how its root is spelled.
 *
 * PHASE 382.2 (build/p3822/SPEC.md D3). The body is chosen by one pure
 * function, {@link previewFaceOf}, which draws the opening skeleton while the
 * tab's read is in flight, so a file not yet read is never called empty. Its
 * fix round (D10): a document on another machine opens its links on that
 * machine, through the tab's own `remote`, never as a path on this Mac.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { isSharedMachineId } from '@shared/shared-projects';
import { requestOpenFile, type OpenFileRemoteRef, type OpenFileRequest } from '../../state/open-file';
import { useLiveTabText } from '../live-text';
import { OpeningSkeleton } from '../MonacoHost';
import type { EditorTab } from '../store';
import { HeadingRuler } from './HeadingRuler';
import { getLoadedMarkdown, loadMarkdown } from './markdown-loader';
import type { MarkdownModule } from './markdown-loader';
import type { MarkdownHighlighter, RenderProgress } from './markdown-impl';
import './markdown.css';

export interface MarkdownPreviewProps {
  tab: EditorTab;
  /**
   * Track the unsaved buffer (Split mode). Preview mode alone renders the
   * file as saved — the whole point is reading it.
   */
  live: boolean;
  /** Show the heading ruler (the minimap toggle drives both surfaces). */
  ruler: boolean;
}

/**
 * PHASE 382 (D27). The open a shared document's link asks for: a path inside
 * the share (`<token>/<relative>`, as ./asset-url.ts answers it) opens THROUGH
 * the share, read only, and anything else opens nothing. Pure, for its test.
 * Since Phase 382.2's fix round (build/p3822/SPEC.md D10) a document on
 * another machine asks it too, with that machine's `remote`: a path inside
 * the folder opens there, and one outside it opens nothing.
 */
export function sharedLinkRequest(
  absPath: string,
  repoPath: string,
  share: OpenFileRemoteRef
): OpenFileRequest | null {
  if (!absPath.startsWith(`${repoPath}/`)) return null;
  return {
    repoPath,
    relPath: absPath.slice(repoPath.length + 1),
    path: absPath,
    mode: 'file',
    source: 'tree',
    preview: false,
    remote: { machineId: share.machineId, machineLabel: share.machineLabel, repoPath: share.repoPath }
  };
}

/**
 * PHASE 382.1 (D3). The share a tab's document belongs to, read from the tab's
 * OWN `remote` (a `share:` machine id), or null. Never from the list of joins
 * main still holds, which would answer null for a join it dropped and read
 * that share's document as this Mac's.
 */
export function sharedRemoteOf(tab: Pick<EditorTab, 'remote'>): OpenFileRemoteRef | null {
  const remote = tab.remote;
  return remote !== undefined && isSharedMachineId(remote.machineId) ? remote : null;
}

/** What the preview's body draws (Phase 382.2, D3). */
export type PreviewFace = 'error' | 'skeleton' | 'empty' | 'document';

/**
 * PHASE 382.2 (build/p3822/SPEC.md D3). The preview's face, asked in this
 * order: a load error first, then the skeleton while the renderer is not ready
 * OR the tab's read is still in flight, then the empty state, then the
 * document. A tab that has not been read yet holds `''`, and before this the
 * preview said "This file is empty" for as long as the read took, which over
 * a read from another computer is long enough to be believed. Pure, for its
 * test; the render reads nothing else to choose its body.
 */
export function previewFaceOf(input: {
  loadError: string | null;
  ready: boolean;
  loading: boolean;
  source: string;
}): PreviewFace {
  if (input.loadError !== null) return 'error';
  if (!input.ready || input.loading) return 'skeleton';
  if (input.source.trim() === '') return 'empty';
  return 'document';
}

export function MarkdownPreview({
  tab,
  live,
  ruler
}: MarkdownPreviewProps): React.JSX.Element {
  const [impl, setImpl] = useState<MarkdownModule | null>(getLoadedMarkdown);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (impl !== null) return;
    let cancelled = false;
    loadMarkdown().then(
      (m) => {
        if (!cancelled) {
          setImpl(m);
          setLoadError(null);
        }
      },
      (err: unknown) => {
        if (!cancelled) setLoadError((err as Error).message);
      }
    );
    return () => {
      cancelled = true;
    };
  }, [impl]);

  // -- source ----------------------------------------------------------------
  // Only Split tracks the unsaved buffer; a standalone Preview renders what
  // is on disk and has no reason to hold a subscription open.
  const source = useLiveTabText(tab.id, tab.savedContents, live);

  // -- highlighter -----------------------------------------------------------
  // Re-attach languages only when the SET of fences changes, not on every
  // keystroke in Split mode.
  const langKey = useMemo(
    () => (impl === null ? '' : impl.fenceLanguages(source).sort().join(',')),
    [impl, source]
  );
  const [highlighter, setHighlighter] = useState<MarkdownHighlighter | null>(
    null
  );
  const [highlightReady, setHighlightReady] = useState(false);
  useEffect(() => {
    if (impl === null) return;
    let cancelled = false;
    setHighlightReady(false);
    void impl.prepareHighlighter(source).then((h) => {
      if (cancelled) return;
      setHighlighter(h);
      setHighlightReady(true);
    });
    return () => {
      cancelled = true;
    };
    // `source` is intentionally absent: the highlighter only cares which
    // languages appear, and re-running it per keystroke would blank the pane.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [impl, langKey]);

  // -- streaming -------------------------------------------------------------
  // PHASE 255. The preview draws a first window and streams the rest, and it
  // reports how far it has got. Every read below compares the report's
  // SOURCE with the source being rendered, at render time and never in an
  // effect, so a report that lands after the source changed reads as nothing
  // drawn rather than as the previous document's completion (research 117 §8).
  const [progress, setProgress] = useState<RenderProgress | null>(null);
  const onRenderProgress = useCallback((next: RenderProgress): void => {
    setProgress((prev) =>
      prev !== null &&
      prev.source === next.source &&
      prev.drawn === next.drawn &&
      prev.total === next.total
        ? prev
        : next
    );
  }, []);
  const current = progress !== null && progress.source === source ? progress : null;
  const drawn = current?.drawn ?? 0;
  const streamDone = current !== null && current.drawn >= current.total;

  // Stable across renders ON PURPOSE: the components map is memoized on this
  // callback, and every drawn chunk is memoized on the renderer built from
  // that map, so a new function here each render would re-render the whole
  // drawn page on every streamed batch.
  const repoPath = tab.repoPath;
  // PHASE 382 (D27). The share a shared tab's links open through, or null.
  const shared = sharedRemoteOf(tab);
  // PHASE 382.2's FIX ROUND (D10). The machine a machine's tab's links open on.
  const machine = shared === null ? (tab.remote ?? null) : null;
  const onOpenFile = useCallback(
    (absPath: string): void => {
      // PHASE 382 (D27). A shared document's link is answered only inside the
      // share (./asset-url.ts), and opens through it, read only.
      if (shared !== null) {
        const req = sharedLinkRequest(absPath, repoPath, shared);
        if (req !== null) requestOpenFile(req);
        return;
      }
      // PHASE 382.2's FIX ROUND (build/p3822/SPEC.md D10). A document on
      // another machine opens its link ON THAT MACHINE, through the tab's own
      // `remote`, and only inside its folder, by the share's own rule. It
      // used to open the same path on THIS Mac, as a tab of this Mac that
      // could be typed into, which is the wrong computer's file.
      if (machine !== null) {
        const req = sharedLinkRequest(absPath, repoPath, machine);
        if (req !== null) requestOpenFile(req);
        return;
      }
      // A relative link inside a document is a deliberate navigation, so it
      // opens for keeps rather than recycling the preview tab the reader
      // arrived in.
      requestOpenFile({
        repoPath,
        relPath: absPath.startsWith(`${repoPath}/`)
          ? absPath.slice(repoPath.length + 1)
          : absPath,
        path: absPath,
        mode: 'file',
        source: 'tree',
        preview: false
      });
    },
    [repoPath, shared, machine]
  );

  // -- scroll region ---------------------------------------------------------
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const regionId = `md-scroll-${tab.id.replace(/[^\w-]/g, '_')}`;

  // Opening a document is an attention switch — arrows/PageDown should work
  // without a click first (Esc hands focus back to the terminal).
  useEffect(() => {
    if (!live) scrollerRef.current?.focus({ preventScroll: true });
  }, [tab.id, live]);

  const ready = impl !== null && highlightReady;
  const face = previewFaceOf({ loadError, ready, loading: tab.loading, source });
  // `drawn` is in the revision so the heading ruler re-reads its ticks and
  // re-arms its image decodes as chunks land, not only at first paint.
  const revision = ready ? source.length + langKey.length + drawn : 0;

  return (
    <div className="md-preview">
      <div
        id={regionId}
        ref={scrollerRef}
        className="md-scroll"
        tabIndex={0}
        role="region"
        aria-label={`${tab.name} — preview`}
      >
        <div
          ref={contentRef}
          className="md-content"
          data-md-stream={
            face !== 'document'
              ? undefined
              : streamDone
                ? 'done'
                : 'streaming'
          }
        >
          {face === 'error' ? (
            <div className="ed-state">
              <div className="ed-state-title">
                The markdown preview failed to load
              </div>
              <div className="ed-state-body">{loadError}</div>
            </div>
          ) : face === 'skeleton' || impl === null ? (
            <OpeningSkeleton />
          ) : face === 'empty' ? (
            <div className="ed-state">
              <div className="ed-state-title">This file is empty</div>
              <div className="ed-state-body">
                Switch to Source to start writing.
              </div>
            </div>
          ) : (
            <impl.MarkdownDocument
              source={source}
              filePath={tab.path}
              rootPath={tab.repoPath}
              shared={shared !== null}
              highlighter={highlighter}
              onOpenFile={onOpenFile}
              onRenderProgress={onRenderProgress}
            />
          )}
        </div>
      </div>
      {ruler && ready ? (
        <HeadingRuler
          scrollerRef={scrollerRef}
          contentRef={contentRef}
          revision={revision}
          controls={regionId}
        />
      ) : null}
    </div>
  );
}
