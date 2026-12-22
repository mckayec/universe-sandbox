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

/* base text visible at book k: names, descriptions, event and journey text, codex base entries and `more` lines.
   app: the opt-in Appendices switch (extras, EC-5) is on. */
function baseText(k: number, app = false): string {
  const isOpen = (g: number) => G.open(g, k);
  const on = new Set(app && k >= 4 ? ['app'] : []);
  const ok = (x: any) => G.extraOk(x, on, isOpen);
  const out: string[] = [];
  for (const e of entries)
    if (G.open(e.gate, k) && ok(e.item))
      out.push(
        G.nameAt(e.item, isOpen),
        e.item.desc || e.item.blurb || '',
        e.item.note || '',
        JSON.stringify(e.item.facts || []),
      );
  for (const e of pack.events) if (e.book <= k && ok(e)) out.push(e.title, e.text, (e.who || []).join(' '));
  for (const j of pack.journeys)
    if (j.book <= k && ok(j)) out.push(j.title, j.text, (j.legs || []).join(' '), (j.who || []).join(' '));
  for (const c of codex) if (c.first <= k && ok(c)) out.push(G.nameAt(c, isOpen), c.desc, c.note || '');
  for (const e of [...entries.map((x: any) => x.item), ...codex])
    if (ok(e)) for (const m of e.more || []) if (G.moreOk(m, on, isOpen)) out.push(m[1]);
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
  assert.equal(pack.events.length, 137);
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
    [1, /Erebor|Aragorn|Frodo|Sauron|Thranduil|Legolas|Dol Guldur|Anduin|Khazad|Caradhras|Gondor/],
    [2, /Morannon|Taniquetil|Aman\b|Treebeard|Éowyn|Dernhelm|Faramir|Théoden|Harrowdale|Paths of the Dead/],
    [3, /Aman\b|Taniquetil|Ered Luin|Eryn Lasgalen|Dernhelm|Harrowdale|Paths of the Dead/],
    [4, /Taniquetil|Nenuial|Turambar|Melkor|Appendix|Brand and Dáin|Eryn Lasgalen|Ered Luin|1697|Aman\b/],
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

test('lotr: the appendices are an opt-in switch, never implied by finishing the last chapter (ME-B03)', () => {
  assert.deepEqual(
    pack.extras.map((x: any) => [x.id, x.from]),
    [['app', 4]],
  );
  for (const id of ['northern-dale', 'northern-woods', 'sack-eregion'])
    assert.equal(pack.events.find((e: any) => e.id === id).layer, 'app', id);
  const off = baseText(4);
  const on = baseText(4, true);
  for (const re of [/Brand and Dáin/, /Dol Guldur is thrown down/, /S\.A\. 1697/, /Eryn Lasgalen/, /Ered Luin/])
    assert.ok(!re.test(off) && re.test(on), String(re));
  // narrative facts stay available without the switch
  for (const re of [/Vilya/, /Narya/, /Cormallen/, /Sammath Naur/]) assert.match(off, re);
  // at the Silmarillion, facts it discloses itself open without the switch; appendix-only lines still need it
  const s5 = baseText(5);
  for (const re of [/Lindon/, /Meneltarma/, /Andúnië/, /Tuor/]) assert.match(s5, re);
  assert.doesNotMatch(s5, /Brand and Dáin|Eryn Lasgalen/);
  const isOpen = (g: number) => G.open(g, 4);
  assert.equal(G.extraOk({ layer: 'app' }, new Set(), isOpen), false);
  assert.equal(G.extraOk({ layer: 'app', layerFree: 4 }, new Set(), isOpen), true);
  assert.equal(G.moreOk([4, 'x', 'app'], new Set(), isOpen), false);
  assert.equal(G.moreOk([4, 'x', 'app'], new Set(['app']), isOpen), true);
});

test('lotr: nothing before a book is chosen tells what happens to the company (ME-B01)', () => {
  const pre = [
    pack.intro.text,
    pack.intro.coverage,
    JSON.stringify(pack.intro.legend),
    pack.ui.gateText,
    pack.meta.srcnote,
    pack.meta.notice,
    pack.extras[0].tip,
  ].join(' ');
  assert.doesNotMatch(pre, /divid|breaks|broken|falls|dies|death|fate|crown|destroy/i);
});

test('lotr: each Chronicle volume follows first-disclosure order (ME-B04)', () => {
  const rank = (loc: string) => {
    const m = /Book ([IVX]+), ch\. (\d+)/.exec(loc);
    if (!m) return null;
    const R: Record<string, number> = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6 };
    return R[m[1]] * 100 + Number(m[2]);
  };
  for (const b of [2, 3, 4]) {
    const rs = pack.events
      .filter((e: any) => e.book === b && !e.layer)
      .map((e: any) => rank(e.locator))
      .filter((r: any) => r != null);
    for (let i = 1; i < rs.length; i++) assert.ok(rs[i] >= rs[i - 1], `book ${b} at ${i}`);
  }
});

test('lotr: build-audit corrections ME-B05..B12 hold', () => {
  const ev = (id: string) => pack.events.find((e: any) => e.id === id);
  const jr = (id: string) => pack.journeys.find((j: any) => j.id === id);
  const cx = (id: string) => codex.find((c: any) => c.id === id);
  const pl = (id: string) => byId.get(id).item;
  const road = jr('east-road');
  assert.equal(road.path.at(-1), 'me/rivendell');
  assert.match(road.locator, /Book II, ch\. 1/);
  assert.match(road.legs[0], /Sam takes the key home/);
  assert.match(pl('lake-town').desc, /farther north/);
  assert.equal(ev('birthday').site, 'party-field');
  assert.equal(jr('western-march').path.at(-1), 'me/beleriand-western-shore');
  assert.deepEqual(jr('sea-exile').path, ['west/alqualonde', 'west/araman-coast', 'me/losgar']);
  assert.doesNotMatch(jr('embassy').legs.join(' '), /lands? on Eress/);
  assert.match(cx('three-rings').desc, /Sauron never touched them/);
  assert.equal(cx('three-rings').first, 2);
  assert.match(pl('argonath').desc, /both facing north/);
  assert.ok(jr('escape-route') && jr('teleri-west'));
  assert.deepEqual(jr('escape-route').who, ['Bilbo']);
  assert.equal(ev('crown').site, 'city-gate');
  assert.doesNotMatch(
    pl('minas-tirith')
      .more.map((m: any) => m[1])
      .join(' '),
    /crowned here/,
  );
  assert.equal(ev('sapling').site, 'mindolluin-hallow');
  for (const t of [ev('last-bloom').text, cx('two-trees').more.find((m: any) => m[0] === 5)[1]]) {
    assert.match(t, /Telperion’s last silver flower becomes the Moon/);
    assert.match(t, /Laurelin’s last golden fruit (becomes )?the Sun/);
  }
});

test('lotr: final canon audit corrections ME-F01..F05', () => {
  const ev = (id: string) => pack.events.find((e: any) => e.id === id);
  const jr = (id: string) => pack.journeys.find((j: any) => j.id === id);
  // ME-F01: Bilbo's key and Gandalf open the trolls' cave, not Thorin.
  const outward = jr('outward');
  const caveLeg = outward.legs[outward.path.findIndex((k: string) => k.endsWith('/troll-hoard'))];
  assert.match(caveLeg, /Bilbo/);
  assert.doesNotMatch(caveLeg, /Thorin/);
  // ME-F02: Merry meets the three before the ferry.
  assert.match(jr('east-road').text, /Merry meets them at Ferry Lane/);
  // ME-F03: the whole river is not contained in Lothlórien.
  assert.equal(byId.get('silverlode').item.parent, undefined);
  // ME-F04: the rescue is linked to the region, not the lake.
  const keys = (e: any) => [e.site, ...(e.places || [])].join(' ');
  assert.doesNotMatch(keys(ev('fingon-rescue')), /lake-mithrim/);
  assert.match(keys(ev('under-stars')), /lake-mithrim/);
  // ME-F05: Sam keeps Sting and the phial, and takes the Ring.
  assert.match(ev('sam-choice').text, /takes the Ring and keeps Sting and the phial/);
});

test('lotr: final canon audit corrections ME-F06..F08', () => {
  // ME-F06: the caves lie in the gorge, not inside the fortress.
  const caves = byId.get('glittering-caves').item;
  assert.equal(caves.parent, 'rohan');
  assert.match(caves.desc, /gorge of Helm's Deep, behind the Hornburg/);
  // ME-F07: first landing and the overnight shelf are distinguished.
  const eyrie = byId.get('eyrie').item.desc;
  assert.match(eyrie, /first drops from Dori’s legs/);
  assert.match(eyrie, /great shelf/);
  // ME-F08: the hill is not itself the watchtower.
  assert.match(byId.get('weathertop').item.desc, /ring of fallen stone on its crown marks the old watchtower/);
});

test('lotr: final canon audit correction ME-F09', () => {
  // Almaren lay in the Great Lake in the midst of the lands, not in the West.
  const almaren = pack.worlds.find((w: any) => w.id === 'almaren');
  assert.equal(almaren.first, 5);
  assert.notEqual(almaren.group, 'west');
  assert.ok(pack.groups.some((g: any) => g.id === almaren.group));
  assert.match(almaren.blurb, /Great Lake in the midst of the lands/);
  // The loss of Almaren and the move west stay distinct in the event.
  const lamps = pack.events.find((e: any) => e.id === 'lamps-fall');
  assert.match(lamps.text, /Almaren is lost\. The Valar make their home in the West/);
  assert.equal(lamps.world, 'almaren');
});

test('lotr: final canon audit corrections ME-F10..F11', () => {
  // ME-F10 / ME-SA-45: Nargothrond opens neutrally; the underground stronghold waits for volume 5.
  const narg = byId.get('nargothrond').item;
  const at = (k: number) => (g: number) => G.open(g, k);
  assert.equal(narg.first, 2);
  assert.doesNotMatch(narg.desc, /underground|stronghold|halls/i);
  assert.doesNotMatch(G.typeAt(narg, at(4)), /underground|stronghold/i);
  assert.equal(G.typeAt(narg, at(5)), 'Underground stronghold');
  assert.doesNotMatch(baseText(4, true), /Underground stronghold/);
  // ME-F11: the valley is a valley, not the old wain-road.
  const valley = byId.get('stonewain-valley').item;
  assert.equal(G.typeAt(valley, at(4)), 'Valley');
  assert.match(valley.desc, /old cart road/);
});

test('lotr: final canon audit corrections ME-F12..F13', () => {
  const at = (k: number) => (g: number) => G.open(g, k);
  const on = new Set(['app']);
  const lines = (id: string, k: number, sw: Set<string> | null) =>
    (byId.get(id).item.more || []).filter((m: unknown[]) => G.moreOk(m, sw, at(k))).map((m: string[]) => m[1]);
  // ME-F12 / ME-SA-46: Lake Evendim at volume 2; Nenuial with the appendices at 4, and on its own at 5.
  const ann = byId.get('annuminas').item;
  assert.match(ann.desc, /Lake Evendim/);
  assert.doesNotMatch(ann.desc, /Nenuial/);
  assert.equal(lines('annuminas', 4, null).join(' ').includes('Nenuial'), false);
  assert.equal(lines('annuminas', 4, on).join(' ').includes('Nenuial'), true);
  assert.equal(lines('annuminas', 5, null).join(' ').includes('Nenuial'), true);
  assert.equal(lines('annuminas', 5, on).filter((t: string) => t.includes('Nenuial')).length, 1);
  assert.equal(lines('annuminas', 4, on).join(' ').includes('chief city'), false);
  // ME-F13 / ME-SA-47: Mithlond at volume 3; the label and the sailing keep their gates.
  const gh = byId.get('grey-havens').item;
  assert.equal(G.nameAt(gh, at(3)), 'Grey Havens');
  assert.equal(lines('grey-havens', 2, null).length, 0);
  assert.match(lines('grey-havens', 3, null).join(' '), /Mithlond.*Gulf of Lune/);
  assert.doesNotMatch(lines('grey-havens', 3, null).join(' '), /sail/);
  assert.match(lines('grey-havens', 4, null).join(' '), /sail/);
});

test('lotr: final canon audit corrections ME-F14..F17', () => {
  const at = (k: number) => (g: number) => G.open(g, k);
  const on = new Set(['app']);
  const card = (id: string) => pack.codex.flatMap((t: any) => t.list).find((x: any) => x.id === id);
  const view = (id: string, k: number, sw: Set<string> | null) => {
    const x = card(id);
    if (!G.open(x.first, k)) return '';
    const more = (x.more || []).filter((m: unknown[]) => G.moreOk(m, sw, at(k))).map((m: string[]) => m[1]);
    return [G.nameAt(x, at(k)), x.desc, ...more, x.note || ''].join(' ');
  };
  // ME-F14 / ME-SA-49: the name and Galadriel's message at 3; the ride, members and groups at 4.
  assert.equal(view('grey-company', 2, on), '');
  assert.match(view('grey-company', 3, on), /Galadriel.*Grey Company.*North/);
  assert.doesNotMatch(view('grey-company', 3, on), /Halbarad|Dead|ships/);
  assert.match(view('grey-company', 4, null), /Halbarad.*Elladan.*distinct groups/);
  assert.equal(card('grey-company').note, undefined);
  // ME-F15 / ME-SA-50: three jewels at 2; Telperion at 4; the pair, the light and the embassy with the appendices.
  assert.match(view('silmarils', 2, null), /one of the three jewels/);
  assert.doesNotMatch(view('silmarils', 4, null), /Laurelin|Fëanor/);
  assert.match(view('silmarils', 4, on), /Fëanor.*Telperion and Laurelin/);
  assert.doesNotMatch(view('silmarils', 4, on), /oath|chasm/);
  assert.equal(view('two-trees', 3, on), '');
  assert.match(view('two-trees', 4, null), /^Telperion .*Eldest of Trees/);
  assert.doesNotMatch(view('two-trees', 4, null), /Laurelin|Moon/);
  assert.match(view('two-trees', 4, on), /Laurelin/);
  assert.doesNotMatch(view('two-trees', 4, on), /Moon|Sun/);
  assert.match(view('two-trees', 5, null), /^The Two Trees .*Moon/);
  assert.doesNotMatch(view('earendil', 4, null), /embassy/);
  assert.match(view('earendil', 4, on), /embassy.*Elves and Men/);
  // ME-F16 / ME-SA-51: kingship and sacrifice at 4 with the appendices; free at 5 with the island tower.
  assert.doesNotMatch(view('finrod', 4, null), /Nargothrond/);
  assert.match(view('finrod', 4, on), /King of Nargothrond.*Beren/);
  assert.doesNotMatch(view('finrod', 4, on), /island tower/);
  for (const sw of [null, on]) assert.match(view('finrod', 5, sw), /King of Nargothrond.*island tower/);
  // ME-F17 / ME-SA-52: the Valar at 3 in Damrod's words; Oromë at 4; the gloss with the appendices; the Ainur at 5.
  assert.equal(view('powers', 2, on), '');
  assert.match(view('powers', 3, null), /Damrod invokes the Valar/);
  assert.match(view('powers', 4, null), /Oromë/);
  assert.doesNotMatch(view('powers', 4, null), /guardians|Ainur/);
  assert.match(view('powers', 4, on), /guardians/);
  assert.doesNotMatch(view('powers', 4, on), /Ainur|Ilúvatar/);
  assert.match(view('powers', 5, null), /Ainur/);
});

test('lotr: final canon audit corrections ME-F18..F20', () => {
  const at = (k: number) => (g: number) => G.open(g, k);
  const on = new Set(['app']);
  const card = (id: string) => pack.codex.flatMap((t: any) => t.list).find((x: any) => x.id === id);
  const view = (x: any, k: number, sw: Set<string> | null) => {
    if (!x || !G.open(x.first, k)) return '';
    const more = (x.more || []).filter((m: unknown[]) => G.moreOk(m, sw, at(k))).map((m: string[]) => m[1]);
    return [G.nameAt(x, at(k)), x.desc, ...more, x.note || ''].join(' ');
  };
  // ME-F18 / ME-SA-53: the light was captured before the darkening, not held only until it.
  for (const id of ['two-trees', 'silmarils']) {
    for (const k of [4, 5]) assert.doesNotMatch(view(card(id), k, on), /until the Trees were darkened/);
    assert.match(view(card(id), 4, on), /Before the Trees were darkened.*captured/);
  }
  // ME-F19 / ME-SA-54: Riddermark at 2 and the Mark at 3, independent of the appendices.
  const rohan = byId.get('rohan').item;
  assert.match(view(rohan, 2, null), /Riddermark of Rohan/);
  assert.match(view(rohan, 3, null), /the Mark/);
  assert.doesNotMatch(view(rohan, 3, null), /Cirion/);
  assert.match(view(rohan, 4, on), /Cirion/);
  assert.equal((view(rohan, 4, on).match(/called it the Mark/g) || []).length, 0);
  // ME-F20 / ME-SA-55: Ered Luin with the appendices at 4 and in either setting at 5.
  const blue = byId.get('blue-mountains').item;
  assert.doesNotMatch(view(blue, 4, null), /Ered Luin/);
  assert.match(view(blue, 4, on), /Ered Luin/);
  for (const sw of [null, on]) assert.equal((view(blue, 5, sw).match(/Ered Luin/g) || []).length, 1);
  assert.match(view(blue, 5, null), /Ered Luin.*migrating Elves/);
});
