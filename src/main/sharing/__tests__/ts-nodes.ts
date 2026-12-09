/**
 * Two readers of source text with the TypeScript parser, for the rows that read
 * the sharing domain's code rather than run it (Phase 383's integrator, where
 * the copy that `p3792-into.test.ts` and `p3796-rejoin.test.ts` each declare
 * was about to gain a third in `p383-copies.test.ts`).
 */

import ts from 'typescript';

/** One file's syntax tree, parents set. */
export function parse(name: string, text: string): ts.SourceFile {
  return ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true);
}

/** Every node under `root` that `test` names, in source order. */
export function all<T extends ts.Node>(root: ts.Node, test: (n: ts.Node) => n is T): T[] {
  const out: T[] = [];
  const visit = (n: ts.Node): void => {
    if (test(n)) out.push(n);
    ts.forEachChild(n, visit);
  };
  visit(root);
  return out;
}
