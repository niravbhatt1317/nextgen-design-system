#!/usr/bin/env node
/* `npm run build-storybook` - Storybook's build with 4 GB of heap.
 *
 * 2026-12-09: main's build already peaked at about 2 GB, the CI runner's default heap, and the Side Drawer
 * stories took it over - "Build Storybook" died with "JavaScript heap out of memory" (exit 134). Reproduced
 * locally with a 2048 cap; at 4096 the same build completes. The heap is set here rather than in ci.yml so
 * every build - CI, the deploy, a laptop - gets the same room. NODE_OPTIONS (not a node flag) so any process
 * the build starts gets it too; an earlier NODE_OPTIONS is kept, the heap size last so it wins.
 *
 * Storybook's own command is run with this Node, found through its package.json `bin` - no shell, so every
 * argument (a path with a space in it) arrives whole. */
const path = require('path');
const { spawnSync } = require('child_process');

const pkgPath = require.resolve('storybook/package.json');
const { bin } = require(pkgPath);
const entry = path.join(path.dirname(pkgPath), typeof bin === 'string' ? bin : bin.storybook);

const options = [process.env.NODE_OPTIONS, '--max-old-space-size=4096'].filter(Boolean).join(' ');
const run = spawnSync(process.execPath, [entry, 'build', ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: { ...process.env, NODE_OPTIONS: options },
});
if (run.error) console.error(run.error);
process.exit(run.status ?? 1);
