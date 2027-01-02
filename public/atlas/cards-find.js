/* Cards layout helpers (EC-7): codex <-> event cross-links and a lookup over the records a reader has unlocked.
   Pure functions over pack data; cards.js supplies the gate checks, so nothing here decides what is visible. */
(function (root) {
  'use strict';
  const ARR = v => (Array.isArray(v) ? v : v == null ? [] : [v]);
  const low = s => String(s == null ? '' : s).toLowerCase();

  /* every codex entry with its tab, in pack order */
  function entries(codex) {
    return ARR(codex).flatMap(t => ARR(t.list).map(x => ({ tab: t, x })));
  }

  /* codex entries that name this event in their `events` list */
  function entriesForEvent(codex, evId) {
    return entries(codex).filter(r => r.x.id && ARR(r.x.events).includes(evId));
  }

  /* related codex entries in both directions: those this entry names, then those that name it */
  function related(codex, x) {
    const all = entries(codex);
    const out = ARR(x.related)
      .map(id => all.find(r => r.x.id === id))
      .filter(Boolean);
    all.forEach(r => {
      if (r.x !== x && ARR(r.x.related).includes(x.id) && !out.includes(r)) out.push(r);
    });
    return out;
  }

  function entryById(codex, id) {
    return entries(codex).find(r => r.x.id === id) || null;
  }

  /* records: [{ kind, id, name, label, text }]; every word of the query must appear in name, label or text */
  function find(records, q, limit) {
    const words = low(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const hits = ARR(records).filter(r => {
      const hay = low([r.name, r.label, r.text].join(' '));
      return words.every(w => hay.includes(w));
    });
    /* name matches first, otherwise pack order */
    const named = r => words.every(w => low(r.name).includes(w));
    return hits
      .map((r, i) => ({ r, i, s: named(r) ? 0 : 1 }))
      .sort((a, b) => a.s - b.s || a.i - b.i)
      .slice(0, limit || 30)
      .map(h => h.r);
  }

  /* a short excerpt of the record's own text around the first query word */
  function snippet(text, q, n) {
    const t = String(text || '');
    const max = n || 110;
    if (t.length <= max) return t;
    const w = low(q).split(/\s+/).filter(Boolean)[0] || '';
    const at = w ? low(t).indexOf(w) : -1;
    const from = at > max / 2 ? Math.max(0, at - Math.floor(max / 3)) : 0;
    const cut = t.slice(from, from + max);
    return (from > 0 ? '…' : '') + cut + (from + max < t.length ? '…' : '');
  }

  root.AtlasFind = { entriesForEvent, related, entryById, find, snippet };
})(typeof window !== 'undefined' ? window : globalThis);
