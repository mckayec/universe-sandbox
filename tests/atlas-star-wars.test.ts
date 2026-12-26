import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// The Star Wars pack must follow its build authority (docs/universes/packs/star-wars/research-review.md and the
// addendum answers to the PR #60 review): the film rows of research §§3–6 only, a cumulative "watched through" gate
// for the nine numbered films plus four independent standalone films, map points only for systems with an official
// grid cell, and reference cards (never pins) for cities, bases, ships and worlds without a cell.
const ctx: { window: Record<string, any> } = { window: {} };
const load = (p: string) => vm.runInNewContext(readFileSync(new URL(p, import.meta.url), 'utf8'), ctx);
load('../public/atlas/packs/star-wars/data.js');
load('../public/atlas/packs/star-wars.js');
const pack = JSON.parse(JSON.stringify(ctx.window.ATLAS_PACKS['star-wars']));
const data = ctx.window.ATLAS_PACK_PARTS['star-wars'].data();
const tabs = new Map<string, any>(pack.codex.map((t: any) => [t.id, t]));
const allCards = pack.codex.flatMap((t: any) => t.list);
const W = new Map<string, any>(pack.worlds.map((w: any) => [w.id, w]));
const EV = new Map<string, any>(pack.events.map((e: any) => [e.id, e]));
const CARD = new Map<string, any>(allCards.filter((c: any) => c.id).map((c: any) => [c.id, c]));
const STANDALONE = [7, 9, 11, 13];

/* The engine's gate (engine.js upTo/firstUp/cxUp/eraOn with spoilers.independent, PACK_FORMAT 6.2), restated so
   the content can be read as a viewer with a given selection would see it. */
function viewer(book: number, also: number[] = []) {
  const up = (b: number) => (STANDALONE.includes(b) ? also.includes(b) : b <= book);
  const firstOf = (x: any) => x.first || Math.min(...(x.books || [1]));
  const reach = (x: any) => up(firstOf(x)) || (x.books || []).some(up);
  const era = (x: any, key: string, base: string) => {
    let v = base;
    Object.keys(x.eras || {})
      .map(Number)
      .sort((a, b) => a - b)
      .forEach(k => {
        if (up(k) && x.eras[k][key] != null) v = x.eras[k][key];
      });
    return v;
  };
  const cardText = (x: any) =>
    [era(x, 'desc', x.desc), ...(x.more || []).filter((m: any) => up(m[0])).map((m: any) => m[1])].join(' ');
  const worldText = (w: any) => era(w, 'blurb', w.blurb);
  return { up, reach, cardText, worldText };
}

test('star-wars: numbered films are cumulative from A New Hope; the four standalones are independent', () => {
  const years = Object.values(pack.books).map((b: any) => b.y);
  assert.equal(years.length, 13);
  assert.deepEqual(
    years,
    [...years].sort((a, b) => a - b),
  );
  assert.equal(pack.books[1].title, 'A New Hope');
  assert.equal(pack.books[13].title, 'The Mandalorian and Grogu');
  assert.deepEqual(pack.spoilers, { mode: 'cumulative', start: 1, all: false, independent: STANDALONE });
  assert.match(pack.intro.text, /Also watched/);
});

test('star-wars: every research film row is present once (130 places + Nevarro and Adelphi, 171 events, 56 journeys, 72 codex)', () => {
  const places = pack.worlds.filter((w: any) => !['transit', 'unplotted'].includes(w.id)).length;
  const cards = tabs.get('sites').list.length + tabs.get('ships').list.length;
  assert.equal(places + cards, 132);
  assert.equal(pack.events.length, 171);
  assert.equal(tabs.get('journeys').list.length, 56);
  assert.equal(tabs.get('people').list.length, 72);
  const ids = allCards.map((c: any) => c.id).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length);
});

test('star-wars: only gridded systems (or a moon beside its parent) have a map point', () => {
  for (const w of pack.worlds) {
    if (w.pos3) {
      assert.ok(w.noSurface && /shelf, not a location/.test(w.distText), w.id);
      continue;
    }
    assert.ok(w.map || w.at, `${w.id} has a placement`);
    assert.ok(w.est, `${w.id} is marked schematic`);
    if (w.map) assert.match(w.facts[0][1], /^[A-U]-\d+ \(official systems appendix\)$/, w.id);
  }
  for (const id of [
    'shakari',
    'shakari-pits',
    'barro-base',
    'adelphi-base',
    'death-star-1',
    'supremacy',
    'mos-eisley-cantina',
  ])
    assert.ok(!W.has(id), `${id} must be a reference card, not a pin`);
});

test('SW-B04: Adelphi P-17, Nal Hutta S-12 and Nevarro K-20 are gridded at the 2026 film; their sites stay cards', () => {
  for (const [id, cell] of [
    ['adelphi', 'P-17'],
    ['nal-hutta', 'S-12'],
    ['nevarro', 'K-20'],
  ]) {
    const w = W.get(id);
    assert.ok(w && w.map, id);
    assert.equal(w.facts[0][1], cell + ' (official systems appendix)');
    assert.equal(w.first, 13);
    assert.equal(w.refPlaces, 'sites');
  }
  for (const [id, parent] of [
    ['p-adelphi-base', 'Adelphi'],
    ['p-nal-hutta-palace', 'Nal Hutta'],
    ['p-nevarro-homestead', 'Nevarro'],
  ])
    assert.match(CARD.get(id).role, new RegExp(parent + '$'), id);
  assert.match(CARD.get('p-shakari').desc, /orbital parent is unverified/);
  const shelf = W.get('unplotted');
  assert.doesNotMatch(shelf.blurb, /2026 film’s worlds have no row/);
  assert.match(shelf.blurb, /Shakari/);
  assert.equal(EV.get('ward-briefing').world, 'adelphi');
  assert.equal(EV.get('palace-rescue').world, 'nal-hutta');
  assert.equal(EV.get('embo-capture').world, 'nevarro');
  assert.equal(EV.get('pits-escape').world, 'unplotted');
});

test('star-wars: no event, link or card appears before its film, and every reach is declared in books', () => {
  for (const e of pack.events) {
    assert.ok(W.has(e.world), e.id);
    const w = W.get(e.world);
    assert.ok(w.first <= e.book || w.books.includes(e.book), `${e.id} on hidden world`);
    if (e.ref) {
      const c = CARD.get(e.ref);
      assert.ok(c, `${e.id} ref`);
      assert.ok(c.first === e.book || c.books.includes(e.book), `${e.id} ref card not reached by its film`);
    }
  }
  for (const l of pack.galaxy.links)
    for (const id of l.path)
      assert.ok(W.get(id).books.includes(l.book) || W.get(id).first <= l.book, `${l.id} -> ${id}`);
});

test('SW-B01: first-film cards hold only what that film shows; later facts open with their own film', () => {
  const later =
    /father|paternity|sister|sibling|Anakin|Endor|crash|Dagobah|cave|Crait|project|dyad|Palpatine|Skywalker/;
  const iv = viewer(1);
  for (const id of ['c-vader', 'c-luke-skywalker', 'c-leia-organa', 'c-the-force'])
    assert.doesNotMatch(iv.cardText(CARD.get(id)), later, id + ' at IV');
  const v = viewer(2);
  assert.doesNotMatch(v.cardText(CARD.get('p-executor')), /Endor|crash/, 'Executor at V');
  assert.match(v.cardText(CARD.get('c-vader')), /claims to be Luke’s father/);
  assert.match(viewer(3).cardText(CARD.get('p-executor')), /second Death Star/);
  assert.doesNotMatch(v.cardText(CARD.get('c-the-force')), /Crait/);
  assert.match(viewer(10).cardText(CARD.get('c-the-force')), /Crait/);
  assert.doesNotMatch(viewer(8).cardText(CARD.get('c-rey')), /Palpatine/);
  // Kylo's card names its own film instead of the old research gate number
  assert.match(CARD.get('c-kylo-ren').desc, /The Force Awakens/);
  // no emitted label, role, parent or text refers to a gate number
  const strings = JSON.stringify(pack.worlds) + JSON.stringify(pack.events) + JSON.stringify(pack.codex);
  assert.doesNotMatch(strings, /\bgate \d/i);
});

test('SW-B01: at every numbered-film selection no card, world or event names a later film’s outcome', () => {
  // outcomes that belong to one film each, checked against everything a viewer of an earlier selection sees
  const outcomes: [number, RegExp][] = [
    [2, /claims to be (Luke’s|his) father/],
    [3, /siblings|crashes into the second Death Star/],
    [6, /becoming Darth Vader|becomes Darth Vader/],
    [10, /projects an image/],
    [12, /connection to Palpatine/],
  ];
  for (const book of [1, 2, 3, 4, 5, 6, 8, 10, 12]) {
    const vw = viewer(book);
    const shown = [
      ...allCards.filter(vw.reach).map((c: any) => c.name + ' ' + (c.role || '') + ' ' + vw.cardText(c)),
      ...pack.worlds
        .filter(vw.reach)
        .map((w: any) => w.name + ' ' + w.status + ' ' + vw.worldText(w) + JSON.stringify(w.facts || [])),
      ...pack.events.filter((e: any) => vw.up(e.book)).map((e: any) => e.title + ' ' + e.text),
    ].join('\n');
    for (const [b, re] of outcomes) if (b > book) assert.doesNotMatch(shown, re, `selection ${book} shows ${re}`);
  }
});

test('SW-B02: A New Hope + Rogue One hides VII and the other standalone films everywhere', () => {
  const vw = viewer(1, [9]);
  const evs = pack.events.filter((e: any) => vw.up(e.book));
  assert.ok(evs.some((e: any) => e.book === 9));
  assert.ok(!evs.some((e: any) => [2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13].includes(e.book)));
  assert.ok(vw.reach(W.get('jedha')) && vw.reach(W.get('scarif')));
  for (const id of ['jakku', 'starkiller', 'hoth', 'naboo', 'christophsis', 'corellia', 'nevarro'])
    assert.ok(!vw.reach(W.get(id)), id);
  // Mustafar is reached through Rogue One only, with a neutral text instead of the Episode III account
  const must = W.get('mustafar');
  assert.ok(vw.reach(must));
  assert.doesNotMatch(vw.worldText(must), /Anakin|Padmé|Obi-Wan/);
  assert.match(viewer(6).worldText(must), /Anakin goes there/);
  assert.ok(!pack.galaxy.links.some((l: any) => vw.up(l.book) && l.book === 8));
  const cards = allCards.filter(vw.reach);
  assert.ok(cards.some((c: any) => c.key === 'jyn-erso'));
  assert.ok(!cards.some((c: any) => ['rey', 'kylo-ren', 'yoda', 'ahsoka-tano', 'qira'].includes(c.key)));
  // the 2008 film alone never unlocks the prequels' Coruscant account or Jabba's palace's Episode VI scene
  const tcw = viewer(1, [7]);
  assert.doesNotMatch(tcw.worldText(W.get('coruscant')), /queen|Qui-Gon/);
  assert.doesNotMatch(tcw.cardText(CARD.get('p-jabba-palace')), /rancor/);
  assert.match(viewer(3, [7]).cardText(CARD.get('p-jabba-palace')), /rancor/);
});

test('SW-B03: events sit at their scene, not at a place only named or a ship’s earlier position', () => {
  assert.equal(EV.get('base-interrogation').world, 'alderaan');
  assert.equal(EV.get('base-interrogation').ref, 'p-death-star-1');
  assert.equal(EV.get('executor-loss').world, 'endor-moon');
  assert.equal(EV.get('executor-loss').ref, 'p-executor');
  assert.equal(EV.get('starkiller-strike').world, 'starkiller');
  assert.equal(EV.get('crait-projection').world, 'crait');
  assert.equal(EV.get('exegol-path').world, 'exegol');
  assert.equal(EV.get('shmi-search').ref, 'p-tusken-camp-shmi');
  assert.ok(!pack.events.some((e: any) => e.world === 'dantooine'));
  // every multi-anchor event has a scene drawn from its own anchors (a world, a card on a world, or the ship shelf)
  const multi = data.events.filter((e: any) => e.at.length > 1);
  assert.equal(multi.length, 45);
  for (const r of multi) {
    const e = EV.get(r.id);
    if (e.ref) assert.ok(r.at.includes(e.ref.slice(2)), `${r.id} ref is one of its anchors`);
    else
      assert.ok(
        r.at.includes(e.world) || r.at.some((a: string) => CARD.get('p-' + a)?.role.endsWith(W.get(e.world).name)),
        `${r.id} world is one of its anchors or holds them`,
      );
  }
});

test('SW-B05: map lines never run across a stop without a map point; local journeys say so', () => {
  const J = new Map<string, any>(tabs.get('journeys').list.map((j: any) => [j.key, j]));
  const linkOf = (k: string) =>
    pack.galaxy.links.filter((l: any) => l.id === 'j-' + k || l.id.startsWith('j-' + k + '-'));
  for (const k of ['rey-to-snoke', 'canto-mission', 'jakku-to-maz', 'fleet-evacuation']) {
    assert.equal(linkOf(k).length, 0, k);
    assert.match(J.get(k).desc, /No map line: .* no map point\.$/, k);
  }
  assert.match(J.get('rey-to-snoke').desc, /Supremacy has no map point/);
  assert.match(J.get('luke-meets-kenobi').desc, /No intersystem line\. These stops share the Tatooine map point\.$/);
  assert.match(J.get('anakin-search-for-shmi').desc, /These stops share the Tatooine map point\.$/);
  assert.deepEqual(linkOf('din-rotta-search')[0].path, ['adelphi', 'nal-hutta']);
  assert.match(J.get('din-rotta-search').desc, /drawn only between stops with a map point; The Pits has none\.$/);
  assert.deepEqual(linkOf('grogu-anzellan-rescue-flight')[0].path, ['nevarro', 'nal-hutta']);
  // every journey either has a line, or says why not
  for (const j of tabs.get('journeys').list) {
    const ls = linkOf(j.key);
    if (!ls.length) assert.match(j.desc, /No map line: |No intersystem line\. /, j.key);
    for (const l of ls) for (let i = 1; i < l.path.length; i++) assert.notEqual(l.path[i], l.path[i - 1]);
  }
  assert.equal(pack.galaxy.links.length, 36);
});

test('SW-B05-R1: same-map-point journeys describe the map scale, not a surface claim', () => {
  const J = new Map<string, any>(tabs.get('journeys').list.map((j: any) => [j.key, j]));
  const SHARED = / No intersystem line\. These stops share the ([^.]+) map point\.$/;
  const shared = [...J.values()].filter((j: any) => SHARED.test(j.desc));
  assert.deepEqual(shared.map((j: any) => j.key).sort(), [
    'anakin-search-for-shmi',
    'crait-survivors',
    'droids-to-farm',
    'ground-team-to-shield',
    'invisible-hand-rescue',
    'jar-jar-to-nass',
    'luke-before-emperor',
    'luke-meets-kenobi',
    'naboo-fighter-sortie',
    'nass-to-theed',
    'poe-and-finn-escape',
    'prisoners-to-pit',
  ]);
  for (const j of J.values()) {
    assert.doesNotMatch(j.desc, /every stop is on/, j.key);
    assert.equal(
      pack.galaxy.links.filter((l: any) => l.id === 'j-' + j.key || l.id.startsWith('j-' + j.key + '-')).length > 0 &&
        SHARED.test(j.desc),
      false,
      j.key,
    );
  }
  // ground-only example: all stops are on Tatooine's surface
  const ground = J.get('luke-meets-kenobi').desc;
  assert.ok(ground.startsWith('Lars moisture farm → Jundland Wastes → Ben Kenobi’s home. '));
  assert.equal(ground.match(SHARED)[1], 'Tatooine');
  // orbital/ship examples: the note covers orbit and ships too, and the stops keep their own ship and space qualifiers
  const droids = J.get('droids-to-farm').desc;
  assert.ok(droids.startsWith('Tantive IV → Tatooine → Lars moisture farm. '));
  assert.equal(droids.match(SHARED)[1], 'Tatooine');
  const poe = J.get('poe-and-finn-escape').desc;
  assert.ok(poe.startsWith('Tuanul → Finalizer → Jakku. '));
  assert.equal(poe.match(SHARED)[1], 'Jakku');
  const rescue = J.get('invisible-hand-rescue').desc;
  assert.ok(rescue.startsWith('Coruscant (space) → Invisible Hand → Coruscant (surface). '));
  assert.equal(rescue.match(SHARED)[1], 'Coruscant');
  assert.match(
    J.get('luke-before-emperor').desc,
    /^Endor → Second Death Star\. .* These stops share the Endor map point\.$/,
  );
  assert.match(
    J.get('naboo-fighter-sortie').desc,
    /^Naboo → Droid Control Ship\. .* These stops share the Naboo map point\.$/,
  );
});

test('SW-B06: reader-facing text has no extraction remnants or builder instructions', () => {
  const texts: [string, string][] = [];
  const add = (id: string, s: unknown) => typeof s === 'string' && s && texts.push([id, s]);
  pack.worlds.forEach((w: any) => {
    add(w.id, w.blurb);
    add(w.id, w.status);
    Object.values(w.eras || {}).forEach((e: any) => add(w.id, e.blurb));
    (w.facts || []).forEach((f: any) => add(w.id, f[1]));
  });
  pack.events.forEach((e: any) => add(e.id, e.text));
  allCards.forEach((c: any) => {
    add(c.id || c.key, c.desc);
    add(c.id || c.key, c.role);
    (c.more || []).forEach((m: any) => add(c.id, m[1]));
    Object.values(c.eras || {}).forEach((e: any) => add(c.id, e.desc));
  });
  const remnant = /[.,]\s*,|,\s*\.|\s,\s*$|\b(belongs to|during|in|for|at|of|the)\s*$/;
  const builder =
    /\b(Keep|Reserve|Defer|Withhold|Restrict|Tag|Track|Trace|Treat|Preserve|Record|Hold|Give the|Link to|Map the|Use (the|its|Base)|Unveil|End the line)\b|\bgate \d|reference label|§/;
  for (const [id, s] of texts) {
    assert.doesNotMatch(s, remnant, `${id}: ${s}`);
    assert.doesNotMatch(s, builder, `${id}: ${s}`);
  }
  for (const c of [...allCards, ...pack.events]) {
    const s = c.desc || c.text;
    if (s) assert.match(s, /[.!?)”]$/, `${c.id || c.key}: ends as a sentence`);
  }
});

test('star-wars: addendum corrections (droids aboard, Nevarro parent, secondary pickup)', () => {
  const J = new Map<string, any>(tabs.get('journeys').list.map((j: any) => [j.key, j]));
  assert.match(J.get('luke-to-bespin').role, /R2-D2/);
  assert.match(J.get('rey-finds-luke').role, /R2-D2/);
  assert.match(J.get('canto-mission').role, /BB-8/);
  assert.match(J.get('clone-wars-rescue').role, /Rotta and R2-D2/);
  assert.match(J.get('zeb-palace-pickup').desc, /scene recap/);
  assert.equal(W.get('nevarro').first, 13);
  assert.equal(allCards.find((c: any) => c.key === 'lord-janu-coin').first, 13);
});

test('star-wars: fan-work notice and back link', () => {
  assert.match(pack.meta.notice, /Unofficial fan project/);
  assert.match(pack.meta.notice, /Lucasfilm/);
  assert.equal(pack.ui.backHref, undefined); // engine default "../" back to the Gravity Lab
});
