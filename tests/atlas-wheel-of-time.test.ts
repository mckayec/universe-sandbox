import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// Chapter-level reading gates (gate.js) and the Wheel of Time book 1 preview
// (docs/universes/packs/wheel-of-time/research-review.md): every reveal opens exactly at its chapter, the rider stays
// unidentified before 1/8, the glossary needs the finished book, and nothing carries invented numbers or positions.
const ctx: { window: Record<string, any> } = { window: {} };
vm.runInNewContext(readFileSync(new URL('../public/atlas/gate.js', import.meta.url), 'utf8'), ctx);
vm.runInNewContext(readFileSync(new URL('../public/atlas/packs/wheel-of-time.js', import.meta.url), 'utf8'), ctx);
const G = ctx.window.AtlasGate;
const pack = JSON.parse(JSON.stringify(ctx.window.ATLAS_PACKS['wheel-of-time']));
const J = (x: unknown) => JSON.parse(JSON.stringify(x));
const books = pack.books;
const N = G.normSpoilers(pack.spoilers, [1]);
const pos = (tok: string) => G.parseProgress(tok, books, [1], N);
const codex = pack.codex.flatMap((t: any) => t.list.map((x: any) => ({ ...x, tab: t.id })));
const cx = (id: string) => codex.find((x: any) => x.id === id);

test('gate.js: chapter positions order correctly and round-trip through tokens', () => {
  assert.equal(G.chapters(books, 1), 53);
  assert.equal(G.chapters(books, 2), 0);
  assert.equal(pos('1'), 1);
  assert.ok(pos('1ch1') < pos('1ch8') && pos('1ch8') < pos('1ch53') && pos('1ch53') < pos('1'));
  for (const t of ['1', '1ch1', '1ch8', '1ch12', '1ch23', '1ch52', '1ch53']) assert.equal(G.progressToken(pos(t)), t);
  for (const bad of ['1ch0', '1ch54', '2', '2ch1', '0', 'x', '', '1ch', 'ch8']) assert.equal(pos(bad), null, bad);
  assert.equal(G.gatePos(books, 1, undefined), 1, 'no ch = whole book');
  assert.equal(G.gatePos({ 1: {} }, 1, 5), 1, 'a book without chapters ignores ch');
});

test('gate.js: a deep link may lower chapter progress but never raise it', () => {
  const valid = (b: number) => pos(G.progressToken(b)) === b;
  const r = (url: number | null, stored: number | null) => G.resolveBook({ N, bookIds: [1], url, stored, valid });
  assert.deepEqual(JSON.parse(JSON.stringify(r(pos('1ch8'), pos('1ch7')))), {
    book: pos('1ch7'),
    choose: false,
    capped: true,
  });
  assert.equal(r(pos('1ch6'), pos('1ch8')).book, pos('1ch6'));
  assert.equal(r(pos('1ch6'), null).book, null, 'no stored choice: the link does not choose');
  assert.equal(r(pos('1'), pos('1ch53')).capped, true);
});

test('gate.js: placeIndex without books keeps book-level gates (other packs unchanged)', () => {
  const w = [{ id: 'a', first: 1, ch: 9, sites: [{ id: 'b', first: 1, ch: 3 }, { id: 'c' }] }];
  assert.equal(G.placeIndex(w).by['a/b'].gate, 1);
  assert.equal(G.placeIndex(w, books).by['a/b'].gate, G.gatePos(books, 1, 9), 'child never before its parent');
  assert.equal(G.placeIndex(w, books).by['a/c'].gate, G.gatePos(books, 1, 9), 'ungated child inherits parent');
});

test('wheel-of-time: exactly the researched records, one book, no later books', () => {
  const idx = G.placeIndex(pack.worlds, books);
  assert.deepEqual(J(idx.list.map((e: any) => e.key)).sort(), [
    'mountains-of-mist',
    'sand-hills',
    'two-rivers',
    'two-rivers/emonds-field',
    'two-rivers/quarry-road',
    'two-rivers/waterwood',
    'two-rivers/westwood',
    'two-rivers/winespring-inn',
  ]);
  for (const e of idx.list) assert.equal(e.gate, pos('1ch1'), e.key);
  assert.equal(idx.by['two-rivers/winespring-inn'].parentKey, 'two-rivers/emonds-field');
  assert.deepEqual(Object.keys(books), ['1'], 'Great Hunt preview excluded: no book 2');
  assert.deepEqual(
    pack.events.map((e: any) => [e.id, e.ch]),
    [
      ['rider-sighting', 1],
      ['village-arrival', 1],
      ['rider-passes-with-trollocs', 6],
    ],
  );
  assert.deepEqual(pack.journeys[0].path, ['two-rivers/quarry-road', 'two-rivers/emonds-field']);
  assert.equal(pack.spoilers.all, false);
  assert.equal(pack.spoilers.start, 'choose');
});

test('wheel-of-time: chapter gates match research §6 and the addendum', () => {
  const want: Record<string, number | null> = {
    'rider-seen': 1,
    'rider-with-trollocs': 6,
    'rider-identified': 8,
    'two-halves': 12,
    'egwene-lesson': 12,
    'wolf-bond': 23,
    'burn-anger': 23,
    lenn: 4,
    salya: 4,
    anla: 4,
    mosk: 4,
    alsbet: 4,
    materese: 4,
    'horn-of-valere': 52,
    'dragon-banner': 52,
    'broken-seal': 52,
    'rand-conclusion': 52,
    'five-powers': null,
    angreal: null,
    'calendar-key': null,
    'baalzamon-glossary': null,
    channel: null,
    gentling: null,
  };
  assert.deepEqual(codex.map((x: any) => x.id).sort(), Object.keys(want).sort());
  for (const [id, ch] of Object.entries(want)) {
    assert.equal(cx(id).first, 1, id);
    assert.equal(cx(id).ch ?? null, ch, id);
  }
  // glossary entries are post-book and opt-in, in their own tab
  const gl = pack.codex.find((t: any) => t.id === 'glossary');
  assert.ok(gl.optin && gl.optin.label);
  for (const x of gl.list) assert.equal(G.itemGate(books, x), 1);
  // wolves are not filed under the One Power
  assert.equal(cx('wolf-bond').tab, 'wolves');
  assert.equal(cx('two-halves').tab, 'one-power');
  // Elsbet is only an alias of Alsbet
  assert.deepEqual(cx('alsbet').aka, ['Elsbet']);
  assert.ok(!codex.some((x: any) => /elsbet/i.test(x.name)));
});

test('wheel-of-time: the rider stays unidentified before chapter 8', () => {
  const early = [...pack.events, ...codex].filter((x: any) => (x.ch ?? 99) < 8);
  for (const x of early) assert.doesNotMatch(JSON.stringify(x), /Lan|Fade|Myrddraal|identifies/i, x.id);
  assert.ok(pack.events[0].who.includes('an unidentified rider'));
  // Q1: chapter 8 states Lan’s answer
  assert.match(cx('rider-identified').desc, /Myrddraal/);
});

test('wheel-of-time: no coordinates, numbers for magic, dates or durations', () => {
  const text = readFileSync(new URL('../public/atlas/packs/wheel-of-time.js', import.meta.url), 'utf8');
  const data = JSON.stringify(pack);
  for (const k of ['"map"', '"gal"', '"lat"', '"lon"', '"rel"', '"gfx"', '"routes"', '"timeline"'])
    assert.ok(!data.includes(k), k);
  assert.doesNotMatch(data, /\b\d+\s*(x|×|times|percent|%|miles|leagues|days|weeks|years later)\b/i);
  assert.doesNotMatch(data, /\b\d{3,4}\s*(AB|FY|FF|NE)\b/);
  assert.match(text, /selective book 1 preview/i);
  assert.match(pack.meta.notice, /Unofficial, non-commercial fan atlas/);
  assert.match(pack.meta.notice, /simplified educational model/);
  assert.match(pack.meta.srcnote, /Ravens/);
});
