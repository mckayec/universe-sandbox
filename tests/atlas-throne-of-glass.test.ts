import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// The Throne of Glass pack follows its build authority (docs/universes/packs/throne-of-glass/research-review.md):
// every research place and event, the adopted addendum items, book gates in the author's reading order, and no
// cross-series identification.
const ctx: { window: Record<string, any> } = { window: {} };
vm.runInNewContext(readFileSync(new URL('../public/atlas/packs/throne-of-glass.js', import.meta.url), 'utf8'), ctx);
const pack = JSON.parse(JSON.stringify(ctx.window.ATLAS_PACKS['throne-of-glass']));

const gates = new Map<string, number>();
const items: { id: string; first: number; text: string }[] = [];
for (const w of pack.worlds) {
  gates.set(w.id, w.first);
  items.push({ id: w.id, first: w.first, text: `${w.name} ${w.blurb}` });
  const sites = new Map((w.sites || []).map((s: any) => [s.id, s]));
  for (const s of w.sites || []) {
    let gate = Math.max(w.first, s.first);
    for (let p: any = s; p.parent;) ((p = sites.get(p.parent)), (gate = Math.max(gate, p.first)));
    gates.set(s.id, gate);
    items.push({ id: s.id, first: gate, text: `${s.name} ${s.desc} ${s.note || ''}` });
  }
}
const codex = pack.codex.flatMap((t: any) => t.list);

test('throne-of-glass: counts match the reviewed inventory', () => {
  assert.equal(gates.size, 125);
  assert.equal(pack.events.length, 228);
  assert.equal(pack.journeys.length, 36);
  assert.equal(codex.length, 42);
});

test('throne-of-glass: addendum gates are applied', () => {
  const expect: Record<string, number> = {
    'royal-theater': 2,
    mistward: 4,
    doranelle: 2,
    'theralis-plain': 6,
    'avery-river': 1,
    'lanis-river': 1,
    'florine-river': 1,
    'orynth-great-library': 1,
    'western-wastes': 1,
    'perranth-mountains': 8,
  };
  for (const [id, g] of Object.entries(expect)) assert.equal(gates.get(id), g, id);
  const cx = (id: string) => codex.find((c: any) => c.id === id).first;
  assert.deepEqual(['maeve', 'crochans', 'elide-lochan', 'erawan', 'brannon-galathynius'].map(cx), [2, 2, 4, 1, 1]);
  const ev = (id: string) => pack.events.find((e: any) => e.id === id);
  assert.equal(ev('marriage-recalled').book, 6);
  // F02/F03 wording.
  assert.match(JSON.stringify(ev('case-remains-open')), /Eye Eater/);
  assert.match(JSON.stringify(ev('marriage-recalled')), /before dawn, nearly two days earlier/);
  assert.equal(ev('wolf-riders-arrive').book, 8);
  assert.ok(ev('lanis-retreat').places.includes('erilea/lanis-river'));
  assert.ok(ev('florine-tunnel-sortie').places.includes('erilea/florine-river'));
  assert.equal(ev('tahome-feast').title, "Tehome's feast");
  const grave = pack.journeys.find((j: any) => j.id === 'grave-in-rifthold');
  assert.deepEqual(grave.path.slice(0, 3), ['erilea/stone-suite', 'erilea/castle-passage', 'erilea/royal-tomb']);
});

test('throne-of-glass: base text never reveals the later identity or cross-series names', () => {
  for (const it of items) if (it.first < 2) assert.doesNotMatch(it.text, /Aelin/, it.id);
  for (const e of pack.events) if (e.book < 2) assert.doesNotMatch(`${e.title} ${e.text}`, /Aelin/, e.id);
  for (const c of codex) if (c.first < 2) assert.doesNotMatch(`${c.name} ${c.desc}`, /Aelin/, c.id);
  const all = JSON.stringify(pack);
  assert.doesNotMatch(all, /Crescent City|Lunathion|Istros|Rhys|Feyre|Bryce|Velaris|Prythian/);
});

test('throne-of-glass: reading order puts the prequel collection third', () => {
  assert.equal(pack.books[3].title, "The Assassin's Blade");
  assert.equal(pack.books[3].chron, 1);
  assert.deepEqual(pack.spoilers, { mode: 'cumulative', start: 'choose', all: false });
});

test('throne-of-glass: build-audit fixes B01–B08 hold', () => {
  const w = pack.worlds.find((x: any) => x.id === 'wendlyn');
  const site = (id: string) => w.sites.find((s: any) => s.id === id);
  // B01: the eastern heading is not the kingdom; Doranelle and the camp are not inside Wendlyn or the city.
  assert.notEqual(w.name, 'Wendlyn');
  assert.equal(site('wendlyn-kingdom').first, 1);
  assert.equal(site('doranelle').parent, undefined);
  assert.equal(site('doranelle-east-camp').parent, undefined);
  assert.equal(site('varese').parent, 'wendlyn-kingdom');
  // F01: the western cove is not nested in the kingdom; the party walks into Wendlyn's lands afterward.
  assert.equal(site('wendlyn-west-cove').parent, undefined);
  assert.match(site('wendlyn-west-cove').desc, /walks north/);
  const cx = (id: string) => codex.find((c: any) => c.id === id);
  assert.match(cx('maeve').more.find((m: any) => m[0] === 4)[1], /Ruler of Doranelle/);
  // B02: the Meah assignment waits for book 2.
  const meah = pack.worlds[0].sites.find((s: any) => s.id === 'meah');
  assert.doesNotMatch(meah.desc, /Carlin/);
  // B03, B04: names held back at gate 1.
  assert.equal(cx('mort').first, 2);
  assert.equal(cx('sam-cortland').name, 'Sam');
  for (const it of items) if (it.first < 2) assert.doesNotMatch(it.text, /Mort\b|Cortland/, it.id);
  for (const c of codex) if (c.first < 2) assert.doesNotMatch(`${c.name} ${c.desc}`, /Mort\b|Cortland|Carlin/, c.id);
  // B05, B07: the stops that only some travellers make are labelled.
  const jr = (id: string) => pack.journeys.find((j: any) => j.id === id);
  assert.match(jr('aedion-rescue').legs[0], /^Aedion only/);
  const march = jr('last-march');
  assert.match(march.legs[march.path.indexOf('erilea/endovier')], /Aelin and Dorian only/);
  // B06, B08
  assert.doesNotMatch(pack.events.find((e: any) => e.id === 'eyllwe-news').text, /receives/);
  assert.match(jr('rescue-to-anielle').text, /on foot north/);
});
