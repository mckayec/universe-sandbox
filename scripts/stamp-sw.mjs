// Post-build step: stamp dist/sw.js with a hash of the built files, so each deploy gets its own service-worker
// cache (old caches are deleted on activate). Run after `vite build`; see package.json "build".
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const swPath = join(dist, 'sw.js');

function walk(dir) {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const hash = createHash('sha256');
for (const file of walk(dist).sort()) {
  if (file === swPath) continue;
  hash.update(relative(dist, file));
  hash.update(readFileSync(file));
}
const id = hash.digest('hex').slice(0, 12);
// Offline precache lists, as paths relative to the service worker. CORE is the simulator page and its bundles;
// EXTRA is every other built file (atlases, packs, fonts, data). Source maps and the worker itself are skipped.
const files = walk(dist)
  .filter(file => file !== swPath && !file.endsWith('.map'))
  .map(file => relative(dist, file).split('\\').join('/'))
  .sort();
const isCore = path =>
  path === 'index.html' || path.startsWith('assets/') || /^(icon[^/]*|manifest\.webmanifest)$/.test(path);
const core = files.filter(isCore).map(path => `./${path}`),
  extra = files.filter(path => !isCore(path)).map(path => `./${path}`);

let sw = readFileSync(swPath, 'utf8');
for (const marker of ['__BUILD_ID__', '/*__PRECACHE_CORE__*/ []', '/*__PRECACHE_EXTRA__*/ []'])
  if (!sw.includes(marker)) throw new Error(`dist/sw.js has no ${marker} placeholder`);
sw = sw
  .replaceAll('__BUILD_ID__', id)
  .replace('/*__PRECACHE_CORE__*/ []', JSON.stringify(core))
  .replace('/*__PRECACHE_EXTRA__*/ []', JSON.stringify(extra));
writeFileSync(swPath, sw);
console.log(`sw.js stamped with build ${id}; precaching ${core.length} core and ${extra.length} extra files`);
