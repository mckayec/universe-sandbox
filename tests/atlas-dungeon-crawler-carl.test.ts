import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// The Dungeon Crawler Carl Floor 1 pilot (docs/universes/packs/dungeon-crawler-carl/research-review.md): exactly
// the researched records, the surface marker split from the underground threshold (DCC-01), distinct sign labels
// with no later alias (DCC-02), the sightline kept out of the map (DCC-03), and labelled inline figures (EC-6).
const ctx: { window: Record<string, any> } = { window: {} };
vm.runInNewContext(readFileSync(new URL('../public/atlas/gate.js', import.meta.url), 'utf8'), ctx);
const SRC = readFileSync(new URL('../public/atlas/packs/dungeon-crawler-carl.js', import.meta.url), 'utf8');
vm.runInNewContext(SRC, ctx);
const G = ctx.window.AtlasGate;
const pack = JSON.parse(JSON.stringify(ctx.window.ATLAS_PACKS['dungeon-crawler-carl']));
const books = pack.books;
const N = G.normSpoilers(pack.spoilers, [1]);
const pos = (tok: string) => G.parseProgress(tok, books, [1], N);
const PIDX = G.placeIndex(pack.worlds, books);
const shownPlaces = (tok: string) =>
  Object.keys(PIDX.by)
    .filter(k => PIDX.by[k].gate <= pos(tok))
    .sort();
const codex = pack.codex.flatMap((t: any) => t.list.map((x: any) => ({ ...x, tab: t.id })));

test('dungeon-crawler-carl: exactly the researched pilot records, one book, chapters 1-3', () => {
  assert.deepEqual(Object.keys(books), ['1']);
  assert.equal(G.chapters(books, 1), 3);
  assert.equal(pack.layout, 'cards');
  assert.deepEqual(pack.spoilers, { mode: 'cumulative', start: 'choose', all: false });
  const sites = pack.worlds.flatMap((w: any) => (w.sites || []).map((s: any) => s.id));
  assert.deepEqual(sites, ['entry-threshold', 'alley-sign', 'chase-junction', 'tutorial-guild']);
  assert.equal(pack.events.length, 4);
  assert.equal(pack.journeys.length, 1);
  assert.equal(pack.journeys[0].path.length, 4);
  assert.deepEqual(
    codex.map((x: any) => x.tab + '/' + x.id),
    ['bestiary/goblin', 'bestiary/goblin-engineer', 'equipment/goblin-murder-dozer', 'people/mordecai'],
  );
});

test('dungeon-crawler-carl: chapter 1 shows the surface marker alone (DCC-01)', () => {
  assert.deepEqual(shownPlaces('1ch1'), ['surface-entrance']);
  assert.deepEqual(shownPlaces('1ch2'), [
    'floor-1',
    'floor-1/alley-sign',
    'floor-1/chase-junction',
    'floor-1/entry-threshold',
    'floor-1/tutorial-guild',
    'surface-entrance',
  ]);
  for (const e of pack.events) assert.equal(G.gatePos(books, e.book, e.ch), pos('1ch2'), e.id);
  for (const x of codex) assert.equal(G.gatePos(books, x.first, x.ch), pos('1ch2'), x.id);
});

test('dungeon-crawler-carl: safe zone and guildmaster classification wait for chapter 3', () => {
  const guild = pack.worlds[1].sites.find((s: any) => s.id === 'tutorial-guild');
  assert.deepEqual(
    guild.more.map((m: any) => [m[0], m[2]]),
    [[1, 3]],
  );
  assert.ok(!/safe zone/i.test(guild.desc));
  const mordecai = codex.find((x: any) => x.id === 'mordecai');
  assert.deepEqual(
    mordecai.more.map((m: any) => [m[0], m[2]]),
    [[1, 3]],
  );
  assert.ok(!/guildmaster|NPC/i.test(mordecai.desc));
});

test('dungeon-crawler-carl: distinct sign labels, no workshop alias, no distances on the map (DCC-02, DCC-03)', () => {
  const sites = pack.worlds[1].sites;
  const sign = sites.find((s: any) => s.id === 'alley-sign');
  const guild = sites.find((s: any) => s.id === 'tutorial-guild');
  assert.equal(sign.name, 'Alley sign');
  assert.equal(guild.name, 'Tutorial Guild entrance');
  assert.ok(!/guild/i.test(sign.name) && !sign.aka);
  assert.ok(!/workshop|descent|stairwell|boss/i.test(JSON.stringify(pack)), 'no material past the guild');
  const metres = SRC.match(/\d+\s*met(re|er)s?/gi) || [];
  assert.equal(metres.length, 1, 'only the one sightline');
  assert.ok(/sightline/.test(sign.note));
  assert.ok(!/\bmap\s*:|\bgal\s*:|\blat\s*:|\blon\s*:/.test(SRC), 'no coordinates');
});

test('dungeon-crawler-carl: figures are inline, labelled and carry alt text', () => {
  const figs = [...pack.worlds.flatMap((w: any) => [w, ...(w.sites || [])]), ...pack.journeys].filter(
    (r: any) => r.fig,
  );
  assert.equal(figs.length, 3);
  for (const r of figs) {
    assert.match(r.fig.svg, /^<svg[\s>]/);
    assert.ok(
      !/(?:href|src)\s*=\s*["'](?!#)|<script|<image/i.test(r.fig.svg.replace('xmlns="http://www.w3.org/2000/svg"', '')),
    );
    assert.ok(r.fig.alt && r.fig.label);
  }
  const labels = figs.map((r: any) => r.fig.label).sort();
  assert.deepEqual(labels, ['Schematic · not to scale', 'Visual interpretation', 'Visual interpretation']);
});
