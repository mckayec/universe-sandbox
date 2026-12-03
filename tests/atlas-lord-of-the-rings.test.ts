import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// The Middle-earth pack must follow its build authority (docs/universes/packs/lord-of-the-rings/research-review.md):
// every research place record, publication-order volume gates, later names only behind their own gates, no coordinates.
const ctx: { window: Record<string, any> } = { window: {} };
vm.runInNewContext(readFileSync(new URL('../public/atlas/gate.js', import.meta.url), 'utf8'), ctx);
vm.runInNewContext(readFileSync(new URL('../public/atlas/packs/lord-of-the-rings.js', import.meta.url), 'utf8'), ctx);
const pack = JSON.parse(JSON.stringify(ctx.window.ATLAS_PACKS['lord-of-the-rings']));
const G = ctx.window.AtlasGate;
const idx = G.placeIndex(pack.worlds);
const entries: any[] = idx.list;
const byId = new Map(entries.map((e: any) => [e.item.id, e]));
const codex = pack.codex.flatMap((t: any) => t.list);

/* base text visible at book k: names, descriptions, event and journey text, codex base entries (never `more`) */
function baseText(k: number): string {
  const out: string[] = [];
  for (const e of entries)
    if (G.open(e.gate, k))
      out.push(e.item.name, e.item.desc || e.item.blurb || '', e.item.note || '', JSON.stringify(e.item.facts || []));
  for (const e of pack.events) if (e.book <= k) out.push(e.title, e.text, (e.who || []).join(' '));
  for (const j of pack.journeys)
    if (j.book <= k) out.push(j.title, j.text, (j.legs || []).join(' '), (j.who || []).join(' '));
  for (const c of codex) if (c.first <= k) out.push(c.name, c.desc, c.note || '');
  for (const e of [...entries.map((x: any) => x.item), ...codex])
    for (const [b, t] of e.more || []) if (b <= k) out.push(t);
  return out.join('\n');
}

test('lotr: every research place record is built, plus the addendum places', () => {
  const research = readFileSync(
    new URL('../docs/universes/packs/lord-of-the-rings/research.md', import.meta.url),
    'utf8',
  );
  const sec = research.slice(research.indexOf('### Reader gates for the 134'), research.indexOf('### Selected parent'));
  const ids = new Set([...sec.matchAll(/`([a-z0-9-]+)`/g)].map(m => m[1]));
  assert.equal(ids.size, 134);
  const alias: Record<string, string> = { aman: 'west', 'middle-earth': 'me' };
  for (const id of ids) assert.ok(byId.has(alias[id] || id), id);
  for (const id of ['iron-hills', 'withered-heath', 'ravenhill', 'enchanted-stream', 'ivrin'])
    assert.ok(byId.has(id), id);
  assert.equal(pack.events.length, 132);
  assert.ok(pack.journeys.length >= 30);
  assert.ok(codex.length >= 70);
});

test('lotr: five publication-order gates, choose-first start, no "All"', () => {
  assert.deepEqual(
    Object.keys(pack.books).map(k => pack.books[k].y),
    [1937, 1954, 1954, 1955, 1977],
  );
  assert.equal(pack.layout, 'cards');
  const N = G.normSpoilers(pack.spoilers, [1, 2, 3, 4, 5]);
  assert.equal(N.start, 'choose');
  assert.equal(N.all, false);
  assert.equal(N.guard, true);
});

test('lotr: sample gates follow the reader-gate table', () => {
  const ledger: Record<number, string[]> = {
    1: ['bag-end', 'mountain', 'dale', 'moria', 'rivendell', 'gondolin', 'carrock', 'hobbiton', 'anduin'],
    2: ['shire', 'bree', 'weathertop', 'numenor', 'west', 'valinor', 'argonath', 'parth-galen', 'neldoreth', 'angband'],
    3: ['meduseld', 'hornburg', 'dol-baran', 'henneth-annun', 'cirith-tower', 'dorthonion', 'ossiriand'],
    4: ['pelennor', 'paths-dead', 'erech', 'cormallen', 'lindon', 'meneltarma', 'andunie'],
    5: ['almaren', 'cuivienen', 'menegroth', 'armenelos', 'ost-in-edhil', 'lake-mithrim', 'amon-rudh'],
  };
  for (const [book, ids] of Object.entries(ledger))
    for (const id of ids) assert.equal(byId.get(id)?.gate, Number(book), id);
});

test('lotr: later names stay hidden until their own book', () => {
  const later: [number, RegExp][] = [
    [1, /Erebor|Aragorn|Frodo|Sauron|Thranduil|Legolas|Dol Guldur|Anduin|Khazad/],
    [2, /Morannon|Taniquetil|Aman\b|Treebeard|Éowyn|Dernhelm|Faramir/],
    [3, /Aman\b|Taniquetil|Ered Luin|Eryn Lasgalen|Dernhelm/],
    [4, /Taniquetil|Nenuial|Turambar|Melkor/],
  ];
  for (const [k, re] of later) assert.doesNotMatch(baseText(k), re, `book ${k}`);
});

test('lotr: lifted places only where the research parent opens later; nothing has a coordinate', () => {
  for (const e of entries) {
    if (!e.item.lift) continue;
    const parent = idx.by[e.parentKey];
    assert.ok(parent.gate > e.gate, e.key);
  }
  const banned = ['map', 'gal', 'pos3', 'lat', 'lon', 'rel', 'at', 'star', 'dir', 'ly', 'gfx'];
  for (const e of entries) for (const f of banned) assert.equal(e.item[f], undefined, `${e.key}.${f}`);
});

test('lotr: events and journeys never open before their places', () => {
  for (const e of pack.events) for (const k of G.eventPlaces(e)) assert.ok(idx.by[k].gate <= e.book, `${e.id} ${k}`);
  for (const j of pack.journeys) for (const k of j.path) assert.ok(idx.by[k].gate <= j.book, `${j.id} ${k}`);
});

test('lotr: fan-work notice, credits and the 1937 edition note', () => {
  assert.match(pack.meta.notice, /Unofficial fan project/);
  assert.match(pack.meta.notice, /Tolkien Estate/);
  assert.match(pack.meta.notice, /Middle-earth Enterprises/);
  assert.match(pack.meta.notice, /Christopher Tolkien/);
  assert.match(pack.meta.srcnote, /1937/);
});
