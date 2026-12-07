import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// `lift:true` (PACK_FORMAT §22): a site may open before its parent and is then shown under its nearest open ancestor.
const ctx: { window: Record<string, any> } = { window: {} };
vm.runInNewContext(readFileSync(new URL('../public/atlas/gate.js', import.meta.url), 'utf8'), ctx);
const G = ctx.window.AtlasGate;

const worlds = [
  {
    id: 'w',
    first: 1,
    sites: [
      { id: 'region', first: 2 },
      { id: 'town', first: 1, parent: 'region', lift: true },
      { id: 'house', first: 1, parent: 'town', lift: true },
      { id: 'inn', first: 1, parent: 'region' },
    ],
  },
];

test('lift: a lifted site keeps its own gate; an ordinary child still waits for its parent', () => {
  const idx = G.placeIndex(worlds);
  assert.equal(idx.by['w/town'].gate, 1);
  assert.equal(idx.by['w/house'].gate, 1);
  assert.equal(idx.by['w/inn'].gate, 2);
  assert.equal(idx.by['w/town'].parentKey, 'w/region');
});

test('lift: shownParent skips closed ancestors and returns the real parent once it opens', () => {
  const idx = G.placeIndex(worlds);
  const at = (k: number) => (e: any) => G.open(e.gate, k);
  assert.equal(G.shownParent(idx, 'w/town', at(1)), 'w');
  assert.equal(G.shownParent(idx, 'w/house', at(1)), 'w/town');
  assert.equal(G.shownParent(idx, 'w/town', at(2)), 'w/region');
  assert.equal(G.shownParent(idx, 'w', at(1)), null);
});
