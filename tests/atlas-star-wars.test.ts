import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// The Star Wars pack must follow its build authority (docs/universes/packs/star-wars/research-review.md):
// the film rows of research §§3–6 only, release-order gates, map points only for systems with an official grid
// cell, and reference cards (never pins) for cities, bases, ships and worlds without a cell.
const ctx: { window: Record<string, any> } = { window: {} };
const load = (p: string) => vm.runInNewContext(readFileSync(new URL(p, import.meta.url), 'utf8'), ctx);
load('../public/atlas/packs/star-wars/data.js');
load('../public/atlas/packs/star-wars.js');
const pack = JSON.parse(JSON.stringify(ctx.window.ATLAS_PACKS['star-wars']));
const tabs = new Map<string, any>(pack.codex.map((t: any) => [t.id, t]));
const allCards = pack.codex.flatMap((t: any) => t.list);

test('star-wars: thirteen films in release order, no "All", starts at A New Hope', () => {
  const years = Object.values(pack.books).map((b: any) => b.y);
  assert.equal(years.length, 13);
  assert.deepEqual(
    years,
    [...years].sort((a, b) => a - b),
  );
  assert.equal(pack.books[1].title, 'A New Hope');
  assert.equal(pack.books[13].title, 'The Mandalorian and Grogu');
  assert.deepEqual(pack.spoilers, { mode: 'cumulative', start: 1, all: false });
});

test('star-wars: every research film row is present once (130 + 1 addendum places, 171 events, 56 journeys, 72 codex)', () => {
  const places = pack.worlds.filter((w: any) => !['transit', 'unplotted'].includes(w.id)).length;
  const cards = tabs.get('sites').list.length + tabs.get('ships').list.length;
  assert.equal(places + cards, 131);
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
    'nal-hutta',
    'nevarro',
    'adelphi-base',
    'death-star-1',
    'supremacy',
    'mos-eisley-cantina',
  ])
    assert.ok(!pack.worlds.find((w: any) => w.id === id), `${id} must be a reference card, not a pin`);
});

test('star-wars: no event, link or card appears before its film', () => {
  const W = new Map<string, any>(pack.worlds.map((w: any) => [w.id, w]));
  for (const e of pack.events) {
    assert.ok(W.has(e.world), e.id);
    assert.ok(W.get(e.world).first <= e.book, `${e.id} on hidden world`);
    if (e.ref) {
      const c = allCards.find((x: any) => x.id === e.ref);
      assert.ok(c, `${e.id} ref`);
      assert.ok(c.first <= e.book, `${e.id} ref card later than event`);
    }
  }
  for (const l of pack.galaxy.links) for (const id of l.path) assert.ok(W.get(id).first <= l.book, `${l.id} -> ${id}`);
});

test('star-wars: addendum corrections (droids aboard, Nevarro parent, secondary pickup)', () => {
  const J = new Map<string, any>(tabs.get('journeys').list.map((j: any) => [j.key, j]));
  assert.match(J.get('luke-to-bespin').role, /R2-D2/);
  assert.match(J.get('rey-finds-luke').role, /R2-D2/);
  assert.match(J.get('canto-mission').role, /BB-8/);
  assert.match(J.get('clone-wars-rescue').role, /Rotta and R2-D2/);
  assert.match(J.get('zeb-palace-pickup').desc, /scene recap/);
  const nev = tabs.get('sites').list.find((c: any) => c.key === 'nevarro');
  assert.equal(nev.first, 13);
  assert.equal(allCards.find((c: any) => c.key === 'lord-janu-coin').first, 13);
});

test('star-wars: fan-work notice and back link', () => {
  assert.match(pack.meta.notice, /Unofficial fan project/);
  assert.match(pack.meta.notice, /Lucasfilm/);
  assert.equal(pack.ui.backHref, undefined); // engine default "../" back to the Gravity Lab
});
