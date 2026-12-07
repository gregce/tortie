// Phase 380's scope recorder (build/p380/SPEC.md D20): the config that runs ONE test file, scope-at.test.ts, over
// the shipping modules of the tree P380_TREE names (this checkout or a parent's), with that tree's own aliases.
// It is in no battery: `npm test` reads src/ alone. Run it as build/p380/scope-at/README says.
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = resolve(process.env['P380_TREE'] ?? '');
if ((process.env['P380_TREE'] ?? '') === '' || !existsSync(resolve(TREE, 'src', 'main', 'pocket', 'device-scope.ts'))) {
  throw new Error('P380_TREE must name a checkout holding src/main/pocket/device-scope.ts');
}

export default {
  root: HERE,
  // The cache goes under the system temporary folder, never beside this file: a run used to leave
  // node_modules/.vite inside the worktree (the Phase 380 matrix lens).
  cacheDir: join(tmpdir(), 'p380-scope-at-vite'),
  resolve: {
    alias: {
      '@shared': resolve(TREE, 'src/shared'),
      electron: resolve(TREE, 'src/test/electron-stub.cjs')
    }
  },
  define: { __TORTIE_DIAGNOSTIC__: 'false' },
  test: {
    include: ['scope-at.test.ts'],
    environment: 'node',
    testTimeout: 60_000,
    env: { P380_TREE: TREE }
  }
};
