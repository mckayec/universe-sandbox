import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// The Wizarding World pack must follow its build authority (docs/universes/packs/harry-potter/research-review.md):
// every research place, event and journey record, publication-order book gates, later names and identities only
// behind their own gates, and no coordinates.
const ctx: { window: Record<string, any> } = { window: {} };
vm.runInNewContext(readFileSync(new URL('../public/atlas/gate.js', import.meta.url), 'utf8'), ctx);
vm.runInNewContext(readFileSync(new URL('../public/atlas/packs/harry-potter.js', import.meta.url), 'utf8'), ctx);
const pack = JSON.parse(JSON.stringify(ctx.window.ATLAS_PACKS['harry-potter']));
const G = ctx.window.AtlasGate;
const idx = G.placeIndex(pack.worlds);
const entries: any[] = idx.list;
const byId = new Map(entries.map((e: any) => [e.item.id, e]));
const codex = pack.codex.flatMap((t: any) => t.list);
const research = readFileSync(new URL('../docs/universes/packs/harry-potter/research.md', import.meta.url), 'utf8');
const section = (a: string, b: string) => research.slice(research.indexOf(a), research.indexOf(b));

/* everything a reader can see at book k: names, descriptions, notes, event and journey text, codex and `more` lines */
function visibleText(k: number): string {
  const isOpen = (g: number) => G.open(g, k);
  const out: string[] = [];
  for (const e of entries)
    if (G.open(e.gate, k)) out.push(G.nameAt(e.item, isOpen), e.item.desc || e.item.blurb || '', e.item.note || '');
  for (const e of pack.events) if (e.book <= k) out.push(e.title, e.text, (e.who || []).join(' '));
  for (const j of pack.journeys)
    if (j.book <= k) out.push(j.title, j.text, (j.legs || []).join(' '), (j.who || []).join(' '));
  for (const c of codex) if (c.first <= k) out.push(G.nameAt(c, isOpen), c.desc, c.note || '');
  for (const e of [...entries.map((x: any) => x.item), ...codex])
    if (G.open(e.first || 1, k)) for (const m of e.more || []) if (G.moreOk(m, new Set(), isOpen)) out.push(m[1]);
  return out.join('\n');
}

test('harry-potter: every research place, event, journey and codex record is built, plus the addendum', () => {
  const placeIds = new Set(
    [...section('## 3. Places', '## 4. Events').matchAll(/^\| `([a-z0-9-]+)` ·/gm)].map(m => m[1]),
  );
  assert.equal(placeIds.size, 153);
  for (const id of placeIds) assert.ok(byId.has(id), id);
  for (const id of [
    'bakery-near-grunnings',
    'hanged-man-pub',
    'great-hangleton-police-station',
    'bryce-gardeners-cottage',
    'world-cup-portkey-arrivals',
  ])
    assert.ok(byId.has(id), id);
  const eventIds = new Set(
    [...section('## 4. Events', '## 5. Journeys').matchAll(/^\| `([a-z0-9-]+)` \|/gm)].map(m => m[1]),
  );
  assert.equal(eventIds.size, 281);
  const built = new Set(pack.events.map((e: any) => e.id));
  for (const id of eventIds) assert.ok(built.has(id), id);
  assert.equal(pack.events.length, 289);
  const journeyIds = new Set(
    [...section('## 5. Journeys', '## 6. Codex').matchAll(/\*\*`([a-z0-9-]+)` ·/g)].map(m => m[1]),
  );
  assert.equal(journeyIds.size, 38);
  const js = new Set(pack.journeys.map((j: any) => j.id));
  for (const id of journeyIds) assert.ok(js.has(id), id);
  assert.ok(js.has('detention-unicorn-trail'));
  assert.equal(codex.length, 71);
});

test('harry-potter: seven publication-order gates, choose-first start, no "All", no coordinates', () => {
  assert.deepEqual(Object.keys(pack.books), ['1', '2', '3', '4', '5', '6', '7']);
  assert.deepEqual(pack.spoilers, { mode: 'cumulative', start: 'choose', all: false });
  assert.equal(pack.layout, 'cards');
  const json = JSON.stringify(pack.worlds);
  for (const k of ['"map"', '"gal"', '"lat"', '"lon"', '"rel"', '"gfx"']) assert.ok(!json.includes(k), k);
  assert.match(pack.meta.notice, /Unofficial fan project/);
});

test('harry-potter: later names and identities stay behind their gates', () => {
  const t1 = visibleText(1);
  for (const w of [
    'Pettigrew',
    'Horcrux',
    'Astronomy Tower',
    'Courtroom Ten',
    'R.A.B',
    'Prince',
    'Grindelwald',
    'Hallows',
  ])
    assert.ok(!t1.includes(w), 'book 1 shows ' + w);
  const t3 = visibleText(3);
  for (const w of ['Horcrux', 'Courtroom Ten', 'Astronomy Tower', 'the false Moody', 'Room of Requirement'])
    assert.ok(!t3.includes(w), 'book 3 shows ' + w);
  const t5 = visibleText(5);
  assert.ok(t5.includes('Courtroom Ten'));
  for (const w of ['Astronomy Tower', 'Horcrux', 'R.A.B', 'diadem']) assert.ok(!t5.includes(w), 'book 5 shows ' + w);
  const t6 = visibleText(6);
  assert.ok(t6.includes('Astronomy Tower') && t6.includes('Horcrux'));
  for (const w of ['Elder Wand', 'Resurrection Stone', 'Nurmengard', 'diadem of Ravenclaw'])
    assert.ok(!t6.includes(w), 'book 6 shows ' + w);
  const hedwig = codex.find((c: any) => c.id === 'hedwig');
  assert.ok(!/dies/.test(hedwig.desc) && hedwig.more.every((m: any) => m[0] === 7));
});

test('harry-potter: the station-like scene has no physical anchor and builder notes are not shipped', () => {
  const ev = pack.events.find((e: any) => e.id === 'station-encounter');
  assert.equal(ev.world, 'station-like-place');
  assert.ok(!ev.site);
  const all = visibleText(7);
  for (const w of ['(C)', '(L)', '[P1', 'Keep ', 'Gate ', 'map pin', 'research'])
    assert.ok(!all.includes(w), 'builder text shipped: ' + w);
});

test('harry-potter: St Mungo’s shows no London type, ancestor or link before book 5 (HP-B01)', () => {
  const at = (k: number) => (g: number) => G.open(g, k);
  const hosp = idx.by['st-mungos'];
  assert.equal(hosp.kind, 'world');
  assert.equal(hosp.gate, 4);
  assert.ok(!G.typeAt(hosp.item, at(4)).includes('London'));
  assert.ok(!hosp.item.blurb.includes('London'));
  assert.ok(G.typeAt(hosp.item, at(5)).includes('London'));
  assert.ok(hosp.item.more.some((m: any) => m[0] === 5 && m[1].includes('London')));
  const group = pack.groups.find((g: any) => g.id === hosp.item.group);
  assert.ok(!/London|capital/i.test(group.name));
  // no London place is linked to the hospital at book 4, and its open children are all book-5 records
  for (const e of entries) if (e.parentKey === 'st-mungos') assert.ok(e.gate >= 5, e.key);
  for (const e of pack.events) {
    const keys = G.eventPlaces(e);
    if (e.book <= 4 && keys.includes('st-mungos'))
      for (const key of keys) {
        assert.ok(!key.startsWith('london'), e.id + ' links ' + key);
        assert.ok(!(e.text + e.title).includes('London'), e.id);
      }
  }
  assert.ok(!visibleText(4).match(/London hospital|Mungo’s, London/));
});

test('harry-potter: split routes keep separate parties (HP-B03, HP-B04)', () => {
  const j = (id: string) => pack.journeys.find((x: any) => x.id === id);
  const m = j('mysteries-pursuit');
  assert.deepEqual(m.path, ['london/time-room', 'london/mysteries-entrance']);
  assert.deepEqual(m.who, ['Harry', 'Neville', 'Hermione']);
  assert.match(m.text, /Luna’s account/);
  const planet = pack.events.find((e: any) => e.id === 'planet-room-pursuit');
  assert.deepEqual(planet.who, ['Luna', 'Ron', 'Ginny']);
  const k = j('kreacher-cave-visits');
  assert.deepEqual(k.path, ['sea-cave', 'london/number-twelve', 'sea-cave', 'london/number-twelve']);
  assert.equal(k.legs.length, 4);
  assert.match(k.legs[0], /First excursion.*Voldemort.*leaves him behind/);
  assert.ok(!k.legs[0].includes('Regulus') && !k.legs[1].includes('Regulus'));
  assert.match(k.legs[2], /Second excursion.*Regulus.*stays in the cave/);
  assert.ok(!k.legs[2].includes('Voldemort') && !k.legs[3].includes('Voldemort'));
});
