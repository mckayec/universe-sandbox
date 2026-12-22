/* Atlas reading gate and world-only helpers (PACK_FORMAT sections 6.1 and 22).
   Pure functions shared by engine.js (galactic packs) and cards.js (layout:"cards" packs):
   - EC-1: a pack-declared starting gate (`spoilers.start`), an optional "All" (`spoilers.all`), the stored per-pack
     choice and guarded deep links;
   - EC-2/EC-3: nonspatial places (worlds with nested sites, no coordinates) and journeys between named places;
   - EC-4: publication or chronological book order without changing any gate.
   No DOM, no THREE. Loaded by atlas/index.html before engine.js; tests load it in a vm context. */
(function (root) {
  'use strict';

  const ARR = v => (Array.isArray(v) ? v : v == null ? [] : [v]);
  const RANK = b => (b === 0 ? Infinity : b);

  /* ---------- EC-1: the reading gate ---------- */

  /* spoilers → {start: "choose" | 0 | book, all: bool, guard: bool}
     start "choose": the visitor must pick before anything is listed; a number: that book; default: "All" (0) when
     All is allowed, else the first book. guard: deep links may never raise the gate above the stored choice. */
  function normSpoilers(sp, bookIds) {
    sp = sp || {};
    const ids = ARR(bookIds).map(Number);
    const all = sp.all !== false;
    let start;
    if (sp.start === 'choose') start = 'choose';
    else if (ids.includes(Number(sp.start))) start = Number(sp.start);
    else if (sp.start === 0 && all) start = 0;
    else start = all ? 0 : ids.length ? Math.min(...ids) : 1;
    const guard = sp.guardLinks != null ? !!sp.guardLinks : start === 'choose';
    return { start, all, guard };
  }

  /* ---------- chapter-level progress (optional; books[b].chapters) ----------
     A reading position is one number, so every cumulative comparison (gate <= position) keeps working:
     "completed book b" = b; "reading book b, finished through chapter c" = (b - 1) + c / 1000 (c < 1000).
     A record gated to chapter c of book b carries `first: b, ch: c` (events and journeys: `book: b, ch: c`) and
     opens at that same number, so it is hidden before the chapter and shown from it on. Records without `ch` keep
     the book gate: they need the whole book. Packs that declare no chapters see no change. */
  const CH_SCALE = 1000;
  function chapters(books, b) {
    const n = books && books[b] ? books[b].chapters : null;
    return Number.isInteger(n) && n > 0 && n < CH_SCALE ? n : 0;
  }
  function gatePos(books, b, ch) {
    const n = chapters(books, b);
    if (n && Number.isInteger(ch) && ch >= 1 && ch <= n) return b - 1 + ch / CH_SCALE;
    return b;
  }
  /* the gate of a record with `first`/`books` and an optional `ch` */
  function itemGate(books, x, def) {
    return gatePos(books, firstOf(x, def), x && x.ch);
  }
  /* position → {book, ch} (ch null = book completed) */
  function splitPos(pos) {
    if (Number.isInteger(pos)) return { book: pos, ch: null };
    const b = Math.floor(pos) + 1;
    return { book: b, ch: Math.round((pos - (b - 1)) * CH_SCALE) };
  }
  /* address/storage token: "3" = completed book 3, "1ch8" = reading book 1, finished through chapter 8 */
  function progressToken(pos) {
    const p = splitPos(pos);
    return p.ch == null ? String(p.book) : p.book + 'ch' + p.ch;
  }
  /* token → position, or null when it names no book (or chapter) the pack offers */
  function parseProgress(tok, books, bookIds, N) {
    const m = /^(\d+)(?:ch(\d+))?$/.exec(String(tok == null ? '' : tok).trim());
    if (!m) return null;
    const b = parseInt(m[1], 10);
    if (m[2] == null) return validBook(b, N, bookIds) ? b : null;
    const c = parseInt(m[2], 10);
    if (!ARR(bookIds).map(Number).includes(b)) return null;
    const n = chapters(books, b);
    return n && c >= 1 && c <= n ? gatePos(books, b, c) : null;
  }
  /* is a book visible at all (started) at this position? Books with chapters count from chapter 1. */
  function bookStarted(books, b, pos) {
    return open(chapters(books, b) ? gatePos(books, b, 1) : b, pos);
  }

  /* is b a book the chooser offers? (0 = "All", only when allowed) */
  function validBook(b, N, bookIds) {
    if (b === 0) return N.all;
    return ARR(bookIds).map(Number).includes(b);
  }

  /* Decide the starting gate.
     url: book number from the address (or null), stored: value from localStorage (or null).
     → {book: number | null, choose: bool, capped: bool}. book null + choose true = show the chooser first. */
  function resolveBook(opts) {
    const N = opts.N;
    const ids = opts.bookIds;
    /* opts.valid: optional check for chapter positions (already parsed by parseProgress) */
    const ok = b => (opts.valid ? opts.valid(b) : validBook(b, N, ids));
    const stored = opts.stored != null && ok(opts.stored) ? opts.stored : null;
    const url = opts.url != null && ok(opts.url) ? opts.url : null;
    const base = stored != null ? stored : N.start === 'choose' ? null : N.start;
    if (url == null) return { book: base, choose: base == null, capped: false };
    if (!N.guard) return { book: url, choose: false, capped: false };
    if (base == null) return { book: null, choose: true, capped: true, suggest: url };
    if (RANK(url) <= RANK(base)) return { book: url, choose: false, capped: false };
    return { book: base, choose: false, capped: true };
  }

  /* ---------- EC-4: book order ---------- */

  /* book ids in publication order (the keys) or by books[k].chron (ties keep publication order) */
  function bookOrder(books, bookIds, order) {
    const ids = ARR(bookIds).map(Number);
    if (order !== 'chronological') return ids.slice();
    const ch = b => (books[b] && typeof books[b].chron === 'number' ? books[b].chron : Infinity);
    return ids.slice().sort((a, b) => ch(a) - ch(b) || a - b);
  }
  function hasChron(books, bookIds) {
    return ARR(bookIds).some(b => books[b] && typeof books[b].chron === 'number');
  }

  /* ---------- EC-2/EC-3: nonspatial places ---------- */

  const firstOf = (x, def) => {
    if (x && typeof x.first === 'number') return x.first;
    const b = ARR(x && x.books).filter(n => typeof n === 'number');
    return b.length ? Math.min(...b) : def == null ? 1 : def;
  };

  /* Flatten worlds and their sites into one place index: key "world" or "world/site".
     Each entry: {key, kind:"world"|"site", world, site, item, parentKey, gate, depth}.
     A site's parent is another site (`parent`) or its world. The effective gate is the largest gate on the chain, so
     a child never shows before its parent, unless the site sets `lift:true`: then its own gate applies (never earlier
     than its world) and, until the parent opens, views list it under its nearest open ancestor (see shownParent).
     With `books`, a record's `ch` (chapter) refines its gate (itemGate). */
  function placeIndex(worlds, books) {
    const gateOf = (x, def) => (books ? itemGate(books, x, def) : firstOf(x, def));
    const by = {};
    const list = [];
    ARR(worlds).forEach(w => {
      if (!w || w.id == null) return;
      const wk = String(w.id);
      const we = { key: wk, kind: 'world', world: w, site: null, item: w, parentKey: null, gate: gateOf(w), depth: 0 };
      by[wk] = we;
      list.push(we);
      const sites = ARR(w.sites).filter(s => s && s.id != null);
      const sb = {};
      sites.forEach(s => (sb[String(s.id)] = s));
      const resolve = (s, seen) => {
        const k = wk + '/' + s.id;
        if (by[k]) return by[k];
        const pid = s.parent != null && sb[String(s.parent)] && !seen.has(String(s.parent)) ? String(s.parent) : null;
        seen.add(String(s.id));
        const pe = pid ? resolve(sb[pid], seen) : we;
        const e = {
          key: k,
          kind: 'site',
          world: w,
          site: s,
          item: s,
          parentKey: pe.key,
          gate:
            s.first == null && !ARR(s.books).length && s.ch == null
              ? pe.gate
              : Math.max(s.lift ? we.gate : pe.gate, gateOf(s, Math.ceil(pe.gate))),
          depth: pe.depth + 1,
        };
        by[k] = e;
        list.push(e);
        return e;
      };
      sites.forEach(s => resolve(s, new Set()));
    });
    return { by, list };
  }

  /* is a gate open at book k (cumulative; 0 = All)? */
  function open(gate, k) {
    return k === 0 || gate <= k;
  }

  /* ancestors of a place, outermost first (for breadcrumbs) */
  function chain(idx, key) {
    const out = [];
    let e = idx.by[key];
    const seen = new Set();
    while (e && !seen.has(e.key)) {
      seen.add(e.key);
      out.unshift(e);
      e = e.parentKey ? idx.by[e.parentKey] : null;
    }
    return out;
  }

  /* the nearest ancestor of a place that is open (isOpen(entry)); null for a world. Only `lift` sites can be open
     while an ancestor is still closed, so for every other place this is simply its parent. */
  function shownParent(idx, key, isOpen) {
    const e = idx.by[key];
    let p = e && e.parentKey ? idx.by[e.parentKey] : null;
    while (p && !isOpen(p)) p = p.parentKey ? idx.by[p.parentKey] : null;
    return p ? p.key : null;
  }

  /* direct children of a place (or the worlds, for null), in pack order */
  function children(idx, key) {
    return idx.list.filter(e => (key == null ? e.kind === 'world' : e.parentKey === key));
  }

  /* "world" | "world/site" | {world, site} → key */
  function placeKey(p) {
    if (p == null) return null;
    if (typeof p === 'string') return p;
    return p.site != null ? p.world + '/' + p.site : String(p.world);
  }

  /* the places an event names: `world` + optional `site`, plus optional `places:[...]` */
  function eventPlaces(e) {
    const out = [];
    if (e && e.world != null) out.push(placeKey({ world: e.world, site: e.site }));
    ARR(e && e.places).forEach(p => {
      const k = placeKey(p);
      if (k && !out.includes(k)) out.push(k);
    });
    return out;
  }

  /* a journey is shown at book k when its book (and chapter, with `books`) is reached and every stop is open */
  function journeyOpen(idx, j, k, books) {
    if (!open(books ? gatePos(books, j.book || 1, j.ch) : j.book || 1, k)) return false;
    return ARR(j.path).every(p => {
      const e = idx.by[placeKey(p)];
      return !!e && open(e.gate, k);
    });
  }

  /* ---------- EC-5: opt-in reference layers (`extras`, card packs) ---------- */

  /* pack.extras → [{id, name, from, tip}]: switches that are off until the reader turns them on and are offered only
     once book `from` is reached (e.g. a volume's appendices). Unknown or duplicate ids are dropped. */
  function normExtras(list, bookIds) {
    const ids = ARR(bookIds).map(Number);
    const seen = new Set();
    return ARR(list)
      .filter(x => x && /^[a-z0-9_-]+$/.test(String(x.id)) && !seen.has(String(x.id)) && seen.add(String(x.id)))
      .map(x => ({
        id: String(x.id),
        name: x.name || String(x.id),
        from: ids.includes(Number(x.from)) ? Number(x.from) : ids.length ? Math.min(...ids) : 1,
        tip: x.tip || '',
        hidden: x.hidden || '',
      }));
  }

  /* may an item with `layer` (and optional `layerFree`) show? on: Set of switched-on extra ids whose `from` is open;
     isOpen(gate): the reading gate. `layerFree:b` = from book b the item no longer needs its layer (a later book
     discloses it too). Items without `layer` always pass. */
  function extraOk(x, on, isOpen) {
    if (!x || x.layer == null) return true;
    if (x.layerFree != null && isOpen(x.layerFree)) return true;
    return !!on && on.has(String(x.layer));
  }

  /* a `more` line [book, text, layer?, layerFree?]: like `layerFree` on an item, the fourth element is the book
     from which the line no longer needs its layer */
  function moreOk(m, on, isOpen) {
    if (!m || !isOpen(m[0])) return false;
    if (m[2] == null) return true;
    if (m[3] != null && isOpen(m[3])) return true;
    return !!on && on.has(String(m[2]));
  }

  /* the display name at a gate: `names:[[book, name], ...]` replaces `name` once that book is open */
  function nameAt(x, isOpen) {
    let n = x && x.name;
    ARR(x && x.names).forEach(r => {
      if (r && isOpen(r[0])) n = r[1];
    });
    return n;
  }

  /* the display kind at a gate: `types:[[book, type], ...]` replaces `type` (or `status`) once that book is open */
  function typeAt(x, isOpen) {
    let t = x && (x.type || x.status);
    ARR(x && x.types).forEach(r => {
      if (r && isOpen(r[0])) t = r[1];
    });
    return t;
  }

  const api = {
    normExtras,
    extraOk,
    moreOk,
    nameAt,
    typeAt,
    normSpoilers,
    validBook,
    resolveBook,
    bookOrder,
    hasChron,
    firstOf,
    placeIndex,
    open,
    chain,
    shownParent,
    children,
    placeKey,
    eventPlaces,
    journeyOpen,
    chapters,
    gatePos,
    itemGate,
    splitPos,
    progressToken,
    parseProgress,
    bookStarted,
  };
  root.AtlasGate = api;
})(typeof window !== 'undefined' ? window : globalThis);
