// Atlas pack validator: loads every pack in public/atlas/packs/ in a Node vm sandbox and cross-checks it against
// docs/atlas/PACK_FORMAT.md (ids, references, books, spoiler ordering, gfx, sites). Adapted from the 2026 audit's validate.js.
// validatePacks() returns {file: {stats, issues, warn}}; tests/atlas-packs.test.ts fails on any issue.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

export const PACK_DIR = new URL('../public/atlas/packs/', import.meta.url).pathname;
const FEAT_MAX = 18;
// gate.js (EC-1..EC-4 helpers) run in a sandbox, so the validator gates world-only places exactly as cards.js does
const GATE = (() => {
  const g = { window: {} };
  vm.createContext(g);
  vm.runInContext(fs.readFileSync(new URL('../public/atlas/gate.js', import.meta.url), 'utf8'), g);
  return g.window.AtlasGate;
})(); // matches FEAT_MAX in public/atlas/engine.js
// relation families for tree links and parent links; matches FAMILIES in public/atlas/tree-rel.js
export const TREE_FAMILIES = ['branch', 'within', 'division', 'merger', 'overlap', 'contact', 'history', 'context'];
// the years a tree node spans for ordering checks: when, or the emergence window; none when undated
function treeYears(n) {
  if (!n || n.undated) return [];
  if (n.emerge != null) return [].concat(n.emerge);
  return n.when == null ? [] : [].concat(n.when);
}

export function loadRegistry(dir = PACK_DIR) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(dir, 'registry.js'), 'utf8'), ctx);
  return ctx.window.ATLAS_REGISTRY || [];
}

export function validatePacks(dir = PACK_DIR) {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'registry.js');
  const REG = loadRegistry(dir);
  const DIR = dir;
  const out = {};
  const TYPES = 'terran ocean archipelago desert forest ice gas city barren lava hive toxic dyson'.split(' ');
  const FK = 'continent range biome basin peak river'.split(' ');
  const SCENE_KINDS =
    'city capital town village palace fortress castle port spaceport station habitat underground sietch desert ruins battlefield wilds forest mountain ice sea temple monastery library arena camp crater tombs farm dome wreck industrial'.split(
      ' ',
    );
  const ARCHS =
    'classical gothic imperial modern brutal organic crystal rustic desert alien industrial eastern ancient'.split(' ');
  const LM_KINDS =
    'tower spire skyscraper palace citadel castle keep wall gate arch bridge dome temple cathedral pyramid ziggurat obelisk statue monolith arena library hall house market plaza garden tree grove cave mine well crater lake dock pad ship wreck station ring tomb ruin camp tent farm lighthouse mast reactor factory beacon portal stones peak cliff throne shrine'.split(
      ' ',
    );
  const FX = 'battle fire bombard blast fleet storm quake crowd duel flood launch arrival eruption worm'.split(' ');
  const TOP =
    'id meta theme books spoilers ui intro groups worlds events codex galaxy legend hooks realms layers timeline start tree places layout journeys'.split(
      ' ',
    );
  const finite = v => typeof v === 'number' && isFinite(v);
  // PACK_FORMAT 22: enterable places
  function checkSceneInto(s, st, issues, warn, okBook) {
    const sc = s.scene;
    if (sc == null) return;
    if (typeof sc !== 'object') return issues.push(`${st}: scene must be an object`);
    if (sc.kind != null && !SCENE_KINDS.includes(sc.kind)) issues.push(`${st}: unknown scene.kind "${sc.kind}"`);
    if (sc.arch != null && !ARCHS.includes(sc.arch)) issues.push(`${st}: unknown scene.arch "${sc.arch}"`);
    if (sc.size != null && !['small', 'medium', 'large', 'huge'].includes(sc.size))
      issues.push(`${st}: unknown scene.size "${sc.size}"`);
    if (sc.tod != null && !['day', 'dawn', 'dusk', 'night'].includes(sc.tod))
      issues.push(`${st}: unknown scene.tod "${sc.tod}"`);
    if (sc.weather != null && !'clear dust snow rain ash mist spores storm'.split(' ').includes(sc.weather))
      issues.push(`${st}: unknown scene.weather "${sc.weather}"`);
    if (sc.coast != null && !['n', 's', 'e', 'w'].includes(sc.coast)) issues.push(`${st}: scene.coast must be n|s|e|w`);
    const ids = new Set();
    (sc.landmarks || []).forEach((l, j) => {
      const lt = `${st} landmark ${l && l.id != null ? l.id : '#' + j}`;
      if (!l || l.id == null) return issues.push(`${lt}: no id`);
      if (ids.has(l.id)) issues.push(`${lt}: duplicate landmark id`);
      ids.add(l.id);
      if (!l.name) issues.push(`${lt}: missing name`);
      if (!l.desc) issues.push(`${lt}: missing desc`);
      if (l.kind != null && !LM_KINDS.includes(l.kind)) issues.push(`${lt}: unknown kind "${l.kind}"`);
      if (
        l.at != null &&
        !(Array.isArray(l.at) && l.at.length === 2 && l.at.every(v => finite(v) && Math.abs(v) <= 1.2))
      )
        issues.push(`${lt}: at must be [east, north] within -1..1`);
      if (l.h != null && !(finite(l.h) && l.h > 0 && l.h <= 4)) issues.push(`${lt}: h out of range`);
      (l.books || []).forEach(b => {
        if (!okBook(b)) issues.push(`${lt}: unknown book ${b}`);
      });
      if (l.first != null && !okBook(l.first)) issues.push(`${lt}: first=${l.first} unknown book`);
      const sf = s.books && s.books.length ? Math.min(...s.books) : null;
      const lf = l.first || (l.books && l.books.length ? Math.min(...l.books) : null);
      if (sf != null && lf != null && lf < sf) warn.push(`${lt}: first ${lf} earlier than its site's first ${sf}`);
    });
  }
  for (const f of files) {
    const issues = [],
      warn = [],
      stats = {};
    const ctx = { window: {}, console };
    ctx.window.window = ctx.window;
    vm.createContext(ctx);
    const fid = f.replace(/\.js$/, '');
    const parts = (REG.find(r => r.id === fid) || {}).parts || [];
    let partErr = null;
    // optional data parts (PACK_FORMAT 1.1): packs/<id>/<part>.js, run in order before the pack file
    for (const part of [].concat(parts)) {
      if (!/^[a-z0-9-]+$/.test(String(part))) {
        partErr = `registry part "${part}" must be [a-z0-9-]`;
        break;
      }
      const pf = path.join(DIR, fid, part + '.js');
      if (!fs.existsSync(pf)) {
        partErr = `registry part ${fid}/${part}.js is missing`;
        break;
      }
      try {
        vm.runInContext(fs.readFileSync(pf, 'utf8'), ctx, { filename: `${fid}/${part}.js` });
      } catch (e) {
        partErr = `LOAD ERROR in ${fid}/${part}.js: ${e.message}`;
        break;
      }
    }
    if (partErr) {
      out[f] = { error: partErr };
      continue;
    }
    try {
      vm.runInContext(fs.readFileSync(path.join(DIR, f), 'utf8'), ctx, { filename: f });
    } catch (e) {
      out[f] = { error: 'LOAD ERROR: ' + e.message };
      continue;
    }
    const packs = ctx.window.ATLAS_PACKS || {};
    const keys = Object.keys(packs);
    const id = f.replace(/\.js$/, '');
    if (!packs[id]) issues.push(`file ${f} registers ${JSON.stringify(keys)}, not "${id}"`);
    const P = packs[id] || packs[keys[0]];
    if (!P) {
      out[f] = { error: 'no pack registered' };
      continue;
    }
    if (P.id !== id) warn.push(`pack.id=${P.id} != file id ${id}`);
    if (f !== '_template.js' && !REG.find(r => r.id === id)) issues.push('not in registry.js');
    Object.keys(P).forEach(k => {
      if (!TOP.includes(k)) warn.push(`unknown top-level key "${k}" (ignored by engine)`);
    });
    // PACK_FORMAT 22 opt-in: only a plain object turns places on (engine placesOn); anything else silently leaves the
    // feature off, so it is an error here rather than a quiet no-op
    if ('places' in P && !(P.places && typeof P.places === 'object' && !Array.isArray(P.places)))
      issues.push(
        `places must be an object ({} turns enterable places on); got ${Array.isArray(P.places) ? 'array' : P.places === null ? 'null' : typeof P.places}`,
      );
    const books = P.books || {};
    const bookIds = Object.keys(books).map(Number);
    const okBook = b => books[b] != null;
    const checkScene = (site, st) => checkSceneInto(site, st, issues, warn, okBook);
    const worlds = P.worlds || [];
    const CARDS = P.layout === 'cards';
    if (P.layout != null && !CARDS) issues.push(`layout "${P.layout}" unknown (only "cards")`);
    stats.worlds = worlds.length;
    stats.events = (P.events || []).length;
    const wid = new Map();
    worlds.forEach((w, i) => {
      if (w.id == null) {
        issues.push(`world #${i} has no id`);
        return;
      }
      if (wid.has(w.id)) issues.push(`duplicate world id "${w.id}"`);
      wid.set(w.id, w);
      if (!/^[a-z0-9_-]+$/.test(w.id)) warn.push(`world id "${w.id}" not [a-z0-9_-]`);
    });
    const groups = new Set((P.groups || []).map(g => g.id));
    const gdup = (P.groups || []).map(g => g.id).filter((g, i, a) => a.indexOf(g) !== i);
    if (gdup.length) issues.push('duplicate group ids ' + gdup);
    (P.groups || []).forEach(g => {
      if (g.anchor && !wid.has(g.anchor)) issues.push(`group ${g.id}.anchor -> missing world ${g.anchor}`);
    });
    let siteTotal = 0,
      noSites = [],
      polar = [];
    // editorialNote: a per-record tooltip for the "Editorial label" badge (PACK_FORMAT section 22)
    const edNote = (where, x) => {
      if (x.editorialNote == null) return;
      if (typeof x.editorialNote !== 'string' || !x.editorialNote.trim())
        issues.push(`${where}: editorialNote must be a non-empty string`);
      else if (!x.editorial) warn.push(`${where}: editorialNote without editorial:true (never shown)`);
    };
    worlds.forEach(w => {
      const tag = `world ${w.id}`;
      edNote(tag, w);
      (CARDS ? ['name'] : ['name', 'group', 'books', 'blurb', 'gfx']).forEach(k => {
        if (w[k] == null || w[k] === '') issues.push(`${tag}: missing required "${k}"`);
      });
      if (w.group && !groups.has(w.group) && !CARDS)
        warn.push(`${tag}: group "${w.group}" not declared in groups[] (auto-created, appended at end of index)`);
      (w.books || []).forEach(b => {
        if (!okBook(b)) issues.push(`${tag}: books has unknown book ${b}`);
      });
      if (w.first != null && !okBook(w.first)) issues.push(`${tag}: first=${w.first} unknown book`);
      if (w.first != null && w.books && w.books.length && w.first > Math.min(...w.books))
        warn.push(`${tag}: first=${w.first} > min(books)=${Math.min(...w.books)}`);
      if (w.books && !w.books.length) warn.push(`${tag}: empty books[]`);
      // placement
      const pl = ['map', 'gal', 'at', 'pos3', 'dir'].filter(k => w[k] != null);
      if (w.star && w.star.ra != null) pl.push('star.ra');
      if (CARDS && pl.length) issues.push(`${tag}: placement ${pl} in a cards layout (positions are never drawn)`);
      if (CARDS) {
        if (w.gfx) warn.push(`${tag}: gfx ignored in a cards layout`);
      } else if (!pl.length && !(P.galaxy && P.galaxy.sectors && P.galaxy.sectors[w.group]))
        warn.push(`${tag}: no placement (falls back to Sol)`);
      if (pl.length > 1) warn.push(`${tag}: multiple placements ${pl} (engine precedence pos3>map>gal>at>star>dir)`);
      if (w.map && !w.map.slice(0, 2).every(finite)) issues.push(`${tag}: map not numeric ${JSON.stringify(w.map)}`);
      if (w.gal && !(finite(w.gal.l) && finite(w.gal.b))) issues.push(`${tag}: gal l/b not numeric`);
      if (w.star && w.star.ra != null && !(finite(w.star.ra) && finite(w.star.dec || 0)))
        issues.push(`${tag}: star ra/dec not numeric`);
      if (w.at) {
        if (!wid.has(w.at.of)) issues.push(`${tag}: at.of -> missing world "${w.at.of}" (falls back to Sol)`);
        if (w.at.of === w.id) issues.push(`${tag}: at.of self`);
      }
      if (w.realmAnchor && !wid.has(w.realmAnchor)) issues.push(`${tag}: realmAnchor -> missing ${w.realmAnchor}`);
      // gfx
      const checkGfx = (g, where) => {
        if (!g) return;
        if (g.type && !TYPES.includes(g.type))
          issues.push(`${where}: unknown gfx.type "${g.type}" (renders as terran)`);
        (g.feat || []).forEach((ft, i) => {
          if (!FK.includes(ft.k)) issues.push(`${where}: feat[${i}].k "${ft.k}" unknown (dropped)`);
          const pts = [ft.at, ft.from, ft.to].filter(Boolean);
          pts.forEach(p => {
            if (!(finite(p[0]) && finite(p[1])) || Math.abs(p[0]) > 90)
              issues.push(`${where}: feat[${i}] bad lat/lon ${JSON.stringify(p)}`);
          });
        });
        if ((g.feat || []).filter(ft => FK.includes(ft.k) && (ft.at || ft.from)).length > FEAT_MAX)
          issues.push(`${where}: ${g.feat.length} feat > ${FEAT_MAX} cap (extras dropped)`);
        if (g.pal && g.pal.length < 6) warn.push(`${where}: pal has ${g.pal.length} < 6 colours`);
        if (g.map) {
          const M = g.map;
          const chk = (arr, nm) =>
            (arr || []).forEach((q, i) => {
              const pts = q.line || q.poly || q;
              (pts || []).forEach(p => {
                if (!(finite(p[0]) && finite(p[1])) || Math.abs(p[0]) > 90)
                  issues.push(`${where}: map.${nm}[${i}] bad point ${JSON.stringify(p)}`);
              });
            });
          chk(M.land, 'land');
          chk(M.water, 'water');
          chk(M.ranges, 'ranges');
          chk(M.rivers, 'rivers');
          chk(M.regions, 'regions');
        }
      };
      checkGfx(w.gfx, tag);
      Object.keys(w.eras || {}).forEach(k => {
        if (!okBook(+k)) issues.push(`${tag}: eras key ${k} not a book`);
        checkGfx(w.eras[k].gfx, `${tag} eras[${k}]`);
      });
      (w.moons || []).forEach((m, i) => {
        checkGfx(m.gfx, `${tag} moon[${i}]`);
        const r = m.size || 0.18,
          d = m.dist || 2.4 + i * 1.1;
        if (d - r < 1.08)
          issues.push(`${tag}: moon[${i}] ${m.name} dist ${d} - size ${r} intersects planet/atmosphere`);
      });
      if (w.ring && w.ring.inner != null && w.ring.inner < 1.1)
        warn.push(`${tag}: ring.inner ${w.ring.inner} inside atmosphere`);
      if (w.hero && !(w.sites || []).find(s => s.id === w.hero)) issues.push(`${tag}: hero "${w.hero}" not a site`);
      const sids = new Set();
      (w.sites || []).forEach((s, i) => {
        const st = `${tag} site ${s.id}`;
        if (s.id == null) {
          issues.push(`${tag}: site #${i} no id`);
          return;
        }
        if (sids.has(s.id)) issues.push(`${tag}: duplicate site id ${s.id}`);
        sids.add(s.id);
        edNote(st, s);
        ['name', 'desc'].forEach(k => {
          if (!s[k]) issues.push(`${st}: missing ${k}`);
        });
        if (CARDS) {
          if (s.lat != null || s.lon != null || s.rel)
            issues.push(`${st}: coordinates in a cards layout (positions are never drawn)`);
          if (s.parent != null && !(w.sites || []).find(x => x.id === s.parent))
            issues.push(`${st}: parent -> missing site "${s.parent}" on ${w.id}`);
          if (s.parent === s.id) issues.push(`${st}: parent is itself`);
          if (s.first != null && !okBook(s.first)) issues.push(`${st}: first=${s.first} unknown book`);
        } else if (s.rel) {
          if (!(w.sites || []).find(x => x.id === s.rel.to))
            issues.push(`${st}: rel.to -> missing site "${s.rel.to}" (placed at 0,0)`);
        } else if (!(finite(s.lat) && finite(s.lon)))
          issues.push(`${st}: lat/lon not numeric (${s.lat},${s.lon}) -> placed at 0,0`);
        else {
          if (Math.abs(s.lat) > 90 || Math.abs(s.lon) > 180)
            issues.push(`${st}: lat/lon out of range ${s.lat},${s.lon}`);
          if (Math.abs(s.lat) >= 70) polar.push(`${w.id}/${s.id}@${s.lat}`);
        }
        (s.books || []).forEach(b => {
          if (!okBook(b)) issues.push(`${st}: unknown book ${b}`);
        });
        if (s.realm && !['physical', 'cognitive', 'spiritual'].includes(s.realm))
          issues.push(`${st}: bad realm ${s.realm}`);
        checkScene(s, st);
      });
      siteTotal += (w.sites || []).length;
      if (!(w.sites || []).length) noSites.push(w.id);
    });
    stats.sites = siteTotal;
    if (
      P.spoilers &&
      P.spoilers.start != null &&
      P.spoilers.start !== 'choose' &&
      P.spoilers.start !== 0 &&
      !okBook(P.spoilers.start)
    )
      issues.push(`spoilers.start ${P.spoilers.start} is not "choose", 0 or a book`);
    if (P.spoilers && P.spoilers.start === 0 && P.spoilers.all === false)
      issues.push('spoilers.start 0 ("All") with spoilers.all:false');
    Object.keys(books).forEach(b => {
      if (books[b].chron != null && !finite(books[b].chron)) issues.push(`books[${b}].chron not a number`);
    });
    const PIDX = GATE.placeIndex(worlds);
    if (CARDS) {
      worlds.forEach(w =>
        (w.sites || []).forEach(s => {
          const e = PIDX.by[w.id + '/' + s.id];
          const own = GATE.firstOf(s, 0);
          if (e && own && own < e.gate)
            warn.push(`site ${w.id}/${s.id}: own gate ${own} < parent gate ${e.gate} (shown from ${e.gate})`);
        }),
      );
      (P.events || []).forEach(e =>
        GATE.eventPlaces(e).forEach(k => {
          const pe = PIDX.by[k];
          if (!pe) issues.push(`event ${e.id}: place -> missing "${k}"`);
          else if (okBook(e.book) && pe.gate > e.book)
            issues.push(`event ${e.id}: place ${k} gate ${pe.gate} > event book ${e.book} (spoiler line)`);
        }),
      );
      // chapter-level gates (books[b].chapters, records' `ch`): a chapter gate must name a real chapter, and no
      // event or journey may open before a place it names
      const CIDX = GATE.placeIndex(worlds, books);
      const chOk = (b, ch, tag) => {
        if (ch == null) return;
        const n = GATE.chapters(books, b);
        if (!n) issues.push(`${tag}: ch ${ch} but book ${b} declares no chapters`);
        else if (!Number.isInteger(ch) || ch < 1 || ch > n) issues.push(`${tag}: ch ${ch} outside 1..${n}`);
      };
      worlds.forEach(w => {
        chOk(GATE.firstOf(w), w.ch, `world ${w.id}`);
        (w.sites || []).forEach(s => chOk(GATE.firstOf(s, GATE.firstOf(w)), s.ch, `site ${w.id}/${s.id}`));
      });
      (P.codex || []).forEach(t => (t.list || []).forEach(x => chOk(GATE.firstOf(x), x.ch, `codex ${t.id}/${x.id}`)));
      const later = (rec, tag, keys) => {
        chOk(rec.book, rec.ch, tag);
        const g = GATE.gatePos(books, rec.book, rec.ch);
        keys.forEach(k => {
          const pe = CIDX.by[k];
          if (pe && pe.gate > g) issues.push(`${tag}: place ${k} opens after the record (chapter spoiler line)`);
        });
      };
      (P.events || []).forEach(e => later(e, `event ${e.id}`, GATE.eventPlaces(e)));
      (P.journeys || []).forEach(j => later(j, `journey ${j.id}`, (j.path || []).map(GATE.placeKey)));
    } else if (P.journeys) warn.push('journeys are drawn only in a cards layout');
    const jid = new Set();
    (P.journeys || []).forEach((j, i) => {
      const t = `journey ${j.id || '#' + i}`;
      if (j.id == null) issues.push(`${t}: no id`);
      else if (jid.has(j.id)) issues.push(`duplicate journey id ${j.id}`);
      jid.add(j.id);
      if (!okBook(j.book)) issues.push(`${t}: unknown book ${j.book}`);
      if (!(j.path || []).length) issues.push(`${t}: empty path`);
      (j.path || []).forEach(p => {
        const k = GATE.placeKey(p);
        const pe = PIDX.by[k];
        if (!pe) issues.push(`${t}: stop -> missing place "${k}"`);
        else if (okBook(j.book) && pe.gate > j.book)
          issues.push(`${t}: stop ${k} gate ${pe.gate} > journey book ${j.book} (journey never shown)`);
      });
    });
    // EC-6 figures (cards layout): inline SVG only, with a text alternative and no external references
    const figRecs = [];
    worlds.forEach(w => {
      figRecs.push([w, `world ${w.id}`]);
      (w.sites || []).forEach(s => figRecs.push([s, `site ${w.id}/${s.id}`]));
    });
    (P.journeys || []).forEach(j => figRecs.push([j, `journey ${j.id}`]));
    figRecs.forEach(([r, t]) => {
      if (!r.fig) return;
      const f = r.fig;
      if (typeof f.svg !== 'string' || !/^\s*<svg[\s>]/.test(f.svg))
        issues.push(`${t}: fig.svg must be inline <svg> markup`);
      else if (/(?:href|src)\s*=\s*["'](?!#)|url\((?!#)|<script|\son\w+=/i.test(f.svg))
        issues.push(`${t}: fig.svg references an external resource or script`);
      if (!f.alt) issues.push(`${t}: fig has no alt text`);
      if (!f.label) issues.push(`${t}: fig has no label (e.g. "Visual interpretation")`);
    });
    stats.journeys = (P.journeys || []).length;
    stats.worldsWithoutSites = noSites;
    stats.polarSites = polar;
    // positions: compute map coordinates proximity duplicates
    const pos = worlds.filter(w => w.map).map(w => [w.id, w.map]);
    for (let i = 0; i < pos.length; i++)
      for (let j = i + 1; j < pos.length; j++) {
        const a = pos[i][1],
          b = pos[j][1];
        if (a[0] === b[0] && a[1] === b[1] && (a[2] || 0) === (b[2] || 0))
          warn.push(`worlds ${pos[i][0]} and ${pos[j][0]} share identical map position ${JSON.stringify(a)}`);
      }
    // events
    const evid = new Set();
    (P.events || []).forEach((e, i) => {
      const t = `event ${e.id || '#' + i}`;
      if (e.id != null) {
        if (evid.has(e.id)) issues.push(`duplicate event id ${e.id}`);
        evid.add(e.id);
      } else warn.push(`event #${i} has no id`);
      if (!wid.has(e.world)) issues.push(`${t}: world -> missing "${e.world}" (event silently dropped)`);
      if (!okBook(e.book)) issues.push(`${t}: unknown book ${e.book} (silently dropped)`);
      if (e.site && wid.has(e.world) && !(wid.get(e.world).sites || []).find(s => s.id === e.site))
        issues.push(`${t}: site -> missing "${e.site}" on ${e.world}`);
      const w = wid.get(e.world);
      if (w && okBook(e.book)) {
        const fo = w.first || (w.books && w.books.length ? Math.min(...w.books) : 1);
        if (e.book < fo)
          issues.push(
            `${t}: book ${e.book} earlier than world ${w.id} first ${fo} (event on hidden world in cumulative mode)`,
          );
      }
      if (e.fx != null && !FX.includes(e.fx)) issues.push(`${t}: unknown fx "${e.fx}"`);
      if (e.lm != null) {
        const s0 = w && e.site ? (w.sites || []).find(x => x.id === e.site) : null;
        if (!e.site) issues.push(`${t}: lm "${e.lm}" without site`);
        else if (s0 && !((s0.scene && s0.scene.landmarks) || []).find(l => l.id === e.lm))
          issues.push(`${t}: lm -> missing landmark "${e.lm}" in ${e.world}/${e.site}`);
        else if (s0) {
          const l = s0.scene.landmarks.find(x => x.id === e.lm);
          const lf = l.first || (l.books && l.books.length ? Math.min(...l.books) : null);
          if (lf != null && lf > e.book)
            warn.push(`${t}: landmark ${e.lm} first book ${lf} > event book ${e.book} (pin hidden when event shown)`);
        }
      }
      if (w && e.site) {
        const s = (w.sites || []).find(x => x.id === e.site);
        if (s && s.books && s.books.length && Math.min(...s.books) > e.book)
          warn.push(
            `${t}: site ${e.site} first book ${Math.min(...s.books)} > event book ${e.book} (pin hidden when event shown)`,
          );
        if (s && s.since && e.book < s.since) warn.push(`${t}: site ${s.id} since ${s.since} > event book`);
        if (s && s.until && e.book >= s.until) warn.push(`${t}: site ${s.id} until ${s.until} <= event book`);
      }
      if (!e.title) warn.push(`${t}: no title`);
    });
    // ui
    const U = P.ui || {};
    if (U.go && !wid.has(U.go.id)) issues.push(`ui.go.id -> missing world ${U.go.id}`);
    // codex
    const cxIds = new Map();
    const cxTabs = new Set((P.codex || []).map(t => t.id));
    (P.codex || []).forEach(t =>
      (t.list || []).forEach(x => {
        if (!x.name) issues.push(`codex ${t.id}: entry without name`);
        edNote(`codex ${t.id}/${x.name}`, x);
        if (!x.desc) warn.push(`codex ${t.id}/${x.name}: no desc`);
        (x.books || []).forEach(b => {
          if (!okBook(b)) issues.push(`codex ${t.id}/${x.name}: unknown book ${b}`);
        });
        if (x.id != null) {
          if (!/^[a-z0-9_-]+$/i.test(x.id)) issues.push(`codex ${t.id}/${x.name}: bad id "${x.id}"`);
          if (cxIds.has(x.id)) issues.push(`codex: duplicate entry id ${x.id}`);
          cxIds.set(x.id, x);
        }
      }),
    );
    // reference cards (PACK_FORMAT 13.1): events and worlds that point into the codex
    (P.events || []).forEach(e => {
      if (e.ref == null) return;
      const x = cxIds.get(e.ref);
      if (!x) issues.push(`event ${e.id}: ref -> missing codex entry "${e.ref}"`);
      else if (okBook(e.book) && (x.first || 1) > e.book)
        warn.push(`event ${e.id}: ref ${e.ref} first book ${x.first} > event book ${e.book} (spoiler line)`);
    });
    // EC-7 cross-links: codex entries name events and related entries; no link may point at later material
    const evById = new Map((P.events || []).map(e => [e.id, e]));
    (P.codex || []).forEach(t =>
      (t.list || []).forEach(x => {
        (x.events || []).forEach(id => {
          const e = evById.get(id);
          if (!e) issues.push(`codex ${t.id}/${x.name}: events -> missing event "${id}"`);
        });
        (x.related || []).forEach(id => {
          if (!cxIds.has(id)) issues.push(`codex ${t.id}/${x.name}: related -> missing entry "${id}"`);
        });
      }),
    );
    (P.worlds || []).forEach(w => {
      if (w.refPlaces != null && !cxTabs.has(w.refPlaces))
        issues.push(`world ${w.id}: refPlaces -> missing codex tab "${w.refPlaces}"`);
    });
    // galaxy point specs
    const G = P.galaxy || {};
    const checkPoint = (p, where) => {
      if (p == null) return;
      if (typeof p === 'string') {
        if (!wid.has(p)) issues.push(`${where}: point -> missing world "${p}"`);
        return;
      }
      if (p.world != null && !wid.has(p.world)) issues.push(`${where}: point.world -> missing "${p.world}"`);
      if (p.sat && !['lmc', 'smc', 'andromeda', 'core'].includes(p.sat)) issues.push(`${where}: unknown sat ${p.sat}`);
      const known = ['world', 'map', 'xyz', 'sol', 'gal', 'lb', 'sat', 'arm'];
      if (!known.some(k => p[k] != null))
        issues.push(`${where}: point spec has none of ${known} -> ${JSON.stringify(p)}`);
    };
    (G.links || []).forEach((L, i) => {
      const w = `link ${L.id || i}`;
      if (L.id == null) warn.push(`link #${i} no id`);
      (L.path || []).forEach(p => checkPoint(p, w));
      (L.pairs || []).forEach(pr => pr.forEach(p => checkPoint(p, w)));
      if (L.network) {
        if (L.network.hub && !wid.has(L.network.hub)) issues.push(`${w}: network.hub missing ${L.network.hub}`);
        const fl = L.network.flag || 'web';
        const n = worlds.filter(x => x[fl]).length;
        if (n < 2) issues.push(`${w}: network flag "${fl}" matches ${n} worlds`);
      }
      if (!L.path && !L.pairs && !L.network) issues.push(`${w}: no geometry`);
      if (L.book != null && !okBook(L.book)) issues.push(`${w}: unknown book ${L.book}`);
      (L.books || []).forEach(b => {
        if (!okBook(b)) issues.push(`${w}: unknown book ${b}`);
      });
      // path through worlds first-seen later than link book (spoiler)
      if (L.book != null)
        (L.path || []).forEach(p => {
          const id = typeof p === 'string' ? p : p && p.world;
          const x = wid.get(id);
          if (x) {
            const fo = x.first || Math.min(...(x.books || [1]));
            if (fo > L.book)
              warn.push(`${w} (book ${L.book}) passes through ${id} first seen in book ${fo} (spoiler line)`);
          }
        });
    });
    const lids = (G.links || []).map(l => l.id).filter(Boolean);
    const ld = lids.filter((x, i) => lids.indexOf(x) !== i);
    if (ld.length) issues.push('duplicate link ids ' + ld);
    (G.labels || []).forEach((l, i) => checkPoint(l.at, `galaxy.labels[${i}] ${l.text || ''}`));
    (G.glows || []).forEach((l, i) => checkPoint(l.at, `galaxy.glows[${i}]`));
    if (G.home) checkPoint(G.home.at, 'galaxy.home');
    if (G.homeMob) checkPoint(G.homeMob.at, 'galaxy.homeMob');
    if (G.overview) checkPoint(G.overview.at, 'galaxy.overview');
    if (G.localField && G.localField.at) checkPoint(G.localField.at, 'galaxy.localField');
    // realms
    if (P.realms) {
      const R = P.realms;
      checkPoint(R.center, 'realms.center');
      const sh = new Set(((R.spiritual || {}).shards || []).map(s => s.id));
      ((R.cognitive || {}).subastrals || []).forEach(s => {
        if (!wid.has(s.world)) issues.push(`realms.cognitive.subastrals -> missing world ${s.world}`);
      });
      ((R.cognitive || {}).perps || []).forEach(s => {
        if (!wid.has(s.world)) issues.push(`realms.cognitive.perps -> missing world ${s.world}`);
      });
      worlds.forEach(w => {
        const own = (w.realms && w.realms.spiritual && w.realms.spiritual.shards) || w.spirit;
        (own || []).forEach(id => {
          if (!sh.has(id)) issues.push(`world ${w.id} spirit -> missing shard ${id}`);
        });
      });
      (P.groups || []).forEach(g =>
        (g.spirit || []).forEach(id => {
          if (!sh.has(id)) issues.push(`group ${g.id} spirit -> missing shard ${id}`);
        }),
      );
      const nonPhysOnly = worlds.filter(w => w.realm && w.realm !== 'physical');
      stats.realmOnlyWorlds = nonPhysOnly.map(w => w.id + ':' + w.realm);
      // events on realm-only sites
      (P.events || []).forEach(e => {
        const w = wid.get(e.world);
        if (!w) return;
        if (w.realm && w.realm !== 'physical') warn.push(`event ${e.id} on realm-only world ${w.id} (${w.realm})`);
      });
    }
    // layers, timeline and start view (PACK_FORMAT 20)
    {
      const lids = new Set();
      (P.layers || []).forEach((l, i) => {
        if (!l || l.id == null || !/^[a-z0-9_-]+$/.test(String(l.id)))
          issues.push(`layers[${i}] needs an id of [a-z0-9_-]`);
        else if (lids.has(String(l.id))) issues.push(`duplicate layer id "${l.id}"`);
        else lids.add(String(l.id));
      });
      // card packs: opt-in switches (extras, PACK_FORMAT 22 EC-5) are the layer ids their items name
      if (P.layout === 'cards')
        (P.extras || []).forEach((x, i) => {
          if (!x || x.id == null || !/^[a-z0-9_-]+$/.test(String(x.id)))
            issues.push(`extras[${i}] needs an id of [a-z0-9_-]`);
          else if (lids.has(String(x.id))) issues.push(`duplicate layer/extra id "${x.id}"`);
          else {
            lids.add(String(x.id));
            if (x.from != null && !okBook(x.from)) issues.push(`extras[${i}]: unknown book ${x.from}`);
          }
        });
      // a `more` line's optional third element names a switch
      if (P.layout === 'cards') {
        const moreOf = x =>
          (Array.isArray(x && x.more) ? x.more : []).forEach(m => {
            // a numeric third element is a chapter gate (cards.js moreShown), not a switch
            if (Array.isArray(m) && typeof m[2] === 'number') {
              const n = GATE.chapters(P.books || {}, m[0]);
              if (!n || !Number.isInteger(m[2]) || m[2] < 1 || m[2] > n)
                issues.push(`more line "${String(m[1]).slice(0, 40)}": chapter ${m[2]} outside book ${m[0]}`);
            } else if (Array.isArray(m) && m[2] != null && !lids.has(String(m[2])))
              issues.push(`more line "${String(m[1]).slice(0, 40)}": unknown extra "${m[2]}"`);
          });
        worlds.forEach(w => {
          moreOf(w);
          (w.sites || []).forEach(moreOf);
        });
        (P.codex || []).forEach(t => (t.list || []).forEach(moreOf));
      }
      const items = [];
      worlds.forEach(w => {
        items.push([`world ${w.id}`, w]);
        (w.sites || []).forEach(s => items.push([`world ${w.id} site ${s.id}`, s]));
      });
      (P.events || []).forEach(e => items.push([`event ${e.id}`, e]));
      ((P.galaxy && P.galaxy.links) || []).forEach(l => items.push([`link ${l && l.id}`, l]));
      // place notes and codex entries take the same layers / when (PACK_FORMAT 20.5)
      worlds.forEach(w =>
        (w.sites || []).forEach(s => {
          if (!Array.isArray(s.notes)) return;
          s.notes.forEach((n, i) => {
            if (!n || typeof n !== 'object') return;
            items.push([`world ${w.id} site ${s.id} note ${i}`, n]);
            const g = n.first != null ? n.first : n.book;
            if (g != null && !okBook(g)) issues.push(`world ${w.id} site ${s.id} note ${i}: unknown book ${g}`);
          });
        }),
      );
      // surface journeys (PACK_FORMAT 20.6)
      worlds.forEach(w => {
        if (w.routes == null) return;
        if (!Array.isArray(w.routes)) return issues.push(`world ${w.id}: routes must be an array`);
        const sids = new Set((w.sites || []).map(s => s.id));
        const rids = new Set();
        w.routes.forEach((r, i) => {
          const tag = `world ${w.id} route ${(r && r.id) || i}`;
          if (!r || !r.id) return issues.push(`world ${w.id} routes[${i}] needs an id`);
          if (rids.has(r.id)) issues.push(`${tag}: duplicate route id`);
          rids.add(r.id);
          if (!r.name) warn.push(`${tag}: no name`);
          const stops = Array.isArray(r.stops) ? r.stops : [];
          if (stops.length < 2) issues.push(`${tag}: needs at least two stops`);
          let placed = 0;
          stops.forEach((st, j) => {
            const id = typeof st === 'string' ? st : st && st.site;
            if (id != null) {
              if (!sids.has(id)) issues.push(`${tag}: stop ${j} -> missing site "${id}"`);
              else placed++;
            } else if (!st || !st.name) issues.push(`${tag}: stop ${j} needs a site id or a name`);
          });
          if (stops.length >= 2 && placed < 2) warn.push(`${tag}: fewer than two placed stops (nothing is drawn)`);
          (r.books || []).forEach(b => {
            if (!okBook(b)) issues.push(`${tag}: unknown book ${b}`);
          });
          items.push([tag, r]);
        });
      });
      (P.codex || []).forEach(t =>
        (t.list || []).forEach(x => {
          if (x && (x.layers != null || x.layer != null || x.when != null)) items.push([`codex ${t.id}/${x.name}`, x]);
        }),
      );
      items.forEach(([tag, it]) => {
        if (!it) return;
        const ls = it.layers != null ? it.layers : it.layer;
        if (ls != null) {
          if (!lids.size) issues.push(`${tag}: has layers but the pack declares no layers[]`);
          [].concat(ls).forEach(id => {
            if (lids.size && !lids.has(String(id))) issues.push(`${tag}: unknown layer "${id}"`);
          });
        }
        if (it.when != null) {
          const ys = [].concat(it.when);
          if (!ys.length || ys.length > 2 || !ys.every(finite))
            issues.push(`${tag}: when must be a year or [from, to]`);
          else if (ys.includes(0)) issues.push(`${tag}: when uses year 0 (there is none: 1 BC is -1, AD 1 is 1)`);
          if (!P.timeline) warn.push(`${tag}: has when but the pack has no timeline (no year filter is shown)`);
        }
        if (it.notes != null && !Array.isArray(it.notes)) issues.push(`${tag}: notes must be an array of {k, t, ref}`);
        if (it.whenText != null && (typeof it.whenText !== 'string' || !it.whenText.trim()))
          issues.push(`${tag}: whenText must be a non-empty string`);
      });
      const T = P.timeline;
      if (T) {
        if ((T.min != null && !finite(T.min)) || (T.max != null && !finite(T.max)))
          issues.push('timeline min/max not numeric');
        (T.eras || []).forEach((e, i) => {
          if (!e || !e.name || !finite(e.from) || !finite(e.to))
            issues.push(`timeline.eras[${i}] needs name, from and to`);
        });
      }
      // family tree (PACK_FORMAT 21)
      if (P.tree) {
        const nodes = Array.isArray(P.tree.nodes) ? P.tree.nodes : [];
        if (!nodes.length) issues.push('tree.nodes must be a non-empty array');
        const nid = new Map();
        nodes.forEach((n, i) => {
          if (!n || n.id == null || !/^[a-z0-9_-]+$/.test(String(n.id)))
            issues.push(`tree.nodes[${i}] needs an id of [a-z0-9_-]`);
          else if (nid.has(String(n.id))) issues.push(`duplicate tree node "${n.id}"`);
          else nid.set(String(n.id), n);
        });
        nid.forEach((n, id) => {
          const tag = `tree node ${id}`;
          if (!n.name) issues.push(`${tag}: needs a name`);
          // dates: `when`, an uncertain `emerge:[a, b]` window, or `undated:true` (PACK_FORMAT 21.1)
          const ys = treeYears(n);
          const kinds = [n.when != null, n.emerge != null, !!n.undated].filter(Boolean).length;
          if (kinds > 1) issues.push(`${tag}: use one of when, emerge or undated`);
          if (n.undated) {
            if (n.until != null) issues.push(`${tag}: an undated node cannot have until`);
          } else if (n.emerge != null) {
            const e = Array.isArray(n.emerge) ? n.emerge : [];
            if (e.length !== 2 || !e.every(finite) || e[0] > e[1])
              issues.push(`${tag}: emerge must be [earliest, latest] years`);
            else if (e.includes(0) || n.until === 0) issues.push(`${tag}: emerge uses year 0`);
            if (n.until != null && (!finite(n.until) || (e.length === 2 && n.until < e[1])))
              issues.push(`${tag}: until must be a year after the emergence window`);
            if (!n.whenText) warn.push(`${tag}: emerge without whenText (show the source's own wording)`);
          } else if (!ys.length || ys.length > 2 || !ys.every(finite))
            issues.push(`${tag}: when must be a year or [from, to] (or use emerge / undated)`);
          else if (ys.includes(0)) issues.push(`${tag}: when uses year 0 (there is none: 1 BC is -1, AD 1 is 1)`);
          if (n.parent != null && !nid.has(String(n.parent)))
            issues.push(`${tag}: parent -> missing node "${n.parent}"`);
          if (n.parentType != null && !TREE_FAMILIES.includes(String(n.parentType)))
            issues.push(`${tag}: parentType "${n.parentType}" is not one of ${TREE_FAMILIES.join(', ')}`);
          if (n.parentType != null && n.parent == null) warn.push(`${tag}: parentType without a parent`);
          [].concat(n.merge || []).forEach(m => {
            if (!nid.has(String(m))) issues.push(`${tag}: merge -> missing node "${m}"`);
            else if (String(m) === id) issues.push(`${tag}: merges with itself`);
          });
          if (n.merge != null && [].concat(n.merge).length < 2 && n.parent == null)
            warn.push(`${tag}: merge lists fewer than two predecessors`);
          if (n.notSame != null && !Array.isArray(n.notSame))
            issues.push(`${tag}: notSame must be an array of {id, t}`);
          (Array.isArray(n.notSame) ? n.notSame : []).forEach((x, j) => {
            if (!x || (!x.t && x.id == null)) issues.push(`${tag}: notSame[${j}] needs t (and optionally id)`);
            else if (x.id != null && !nid.has(String(x.id)))
              issues.push(`${tag}: notSame[${j}] -> missing node "${x.id}"`);
          });
          [].concat(n.also || []).forEach(a => {
            if (!nid.has(String(a))) issues.push(`${tag}: also -> missing node "${a}"`);
          });
          const ls = n.layers != null ? n.layers : n.layer;
          [].concat(ls == null ? [] : ls).forEach(l => {
            if (!lids.has(String(l))) issues.push(`${tag}: unknown layer "${l}"`);
          });
          if (n.notes != null && !Array.isArray(n.notes)) issues.push(`${tag}: notes must be an array of {k, t, ref}`);
          const places = [].concat(n.site == null ? [] : n.site, n.sites || []);
          if (places.length && n.world == null) issues.push(`${tag}: site/sites need a world`);
          if (n.world != null) {
            const w = wid.get(n.world);
            if (!w) issues.push(`${tag}: world -> missing world "${n.world}"`);
            else
              places.forEach(sid => {
                if (!(w.sites || []).find(x => x.id === sid))
                  issues.push(`${tag}: site -> missing site "${sid}" on ${w.id}`);
              });
          }
          // a branch should not begin before the tradition it came from
          const p = n.parent != null && nid.get(String(n.parent));
          const py = p ? treeYears(p) : [];
          if (p && ys.length && py.length && ys.every(finite) && py.every(finite) && Math.min(...ys) < Math.min(...py))
            warn.push(`${tag}: begins before its parent ${p.id}`);
        });
        // no loops through parent
        nid.forEach((n, id) => {
          const seen = new Set([id]);
          let p = n.parent != null ? String(n.parent) : null;
          while (p && nid.has(p)) {
            if (seen.has(p)) {
              issues.push(`tree node ${id}: parent chain loops`);
              break;
            }
            seen.add(p);
            p = nid.get(p).parent != null ? String(nid.get(p).parent) : null;
          }
        });
        // merge chains must not loop either
        nid.forEach((n, id) => {
          const seen = new Set();
          const stack = [].concat(n.merge || []).map(String);
          while (stack.length) {
            const m = stack.pop();
            if (m === id) {
              issues.push(`tree node ${id}: merge chain loops`);
              break;
            }
            if (seen.has(m) || !nid.has(m)) continue;
            seen.add(m);
            const q = nid.get(m);
            if (q.parent != null) stack.push(String(q.parent));
            [].concat(q.merge || []).forEach(x => stack.push(String(x)));
          }
        });
        if (P.tree.view != null && !['date', 'relationship'].includes(P.tree.view))
          issues.push(`tree.view must be "date" or "relationship"`);
        (P.tree.links || []).forEach((l, i) => {
          if (!l || !nid.has(String(l.from)) || !nid.has(String(l.to)))
            issues.push(`tree.links[${i}] needs from and to node ids`);
          if (l && l.type != null && !TREE_FAMILIES.includes(String(l.type)))
            issues.push(`tree.links[${i}]: type "${l.type}" is not one of ${TREE_FAMILIES.join(', ')}`);
          if (l && l.when === 0) issues.push(`tree.links[${i}]: when uses year 0`);
        });
      }
      if (P.start) {
        if (!wid.has(P.start.world)) issues.push(`start.world -> missing world "${P.start.world}"`);
        else if (P.start.site && !(wid.get(P.start.world).sites || []).find(x => x.id === P.start.site))
          issues.push(`start.site -> missing site "${P.start.site}"`);
      }
    }
    out[f] = { stats, issues, warn };
  }
  return out;
}
