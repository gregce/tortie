// Phase 380.1's shell recorder (build/p3801/SPEC.md D16): the config that runs ONE test file, shell-at.test.ts,
// over the shipping modules of the tree P3801_TREE names (this checkout or a parent's), with that tree's own
// aliases. It is in no battery: `npm test` reads src/ alone. Run it as build/p3801/shell-at/README says.
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const TREE = resolve(process.env['P3801_TREE'] ?? '');
if ((process.env['P3801_TREE'] ?? '') === '' || !existsSync(resolve(TREE, 'src', 'main', 'pocket', 'device-scope.ts'))) {
  throw new Error('P3801_TREE must name a checkout holding src/main/pocket/device-scope.ts');
}

export default {
  root: HERE,
  // The cache goes under the system temporary folder, never beside this file and never in a parent's tree
  // (Phase 380's fixer once wrote node_modules/.vite into a parent).
  cacheDir: join(tmpdir(), 'p3801-shell-at-vite'),
  resolve: {
    alias: {
      '@shared': resolve(TREE, 'src/shared'),
      electron: resolve(TREE, 'src/test/electron-stub.cjs')
    }
  },
  define: { __TORTIE_DIAGNOSTIC__: 'false' },
  test: {
    include: ['shell-at.test.ts'],
    environment: 'node',
    testTimeout: 60_000,
    env: { P3801_TREE: TREE }
  }
};
