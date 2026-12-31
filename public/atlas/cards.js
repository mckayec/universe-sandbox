/* Atlas card view for world-only packs (PACK_FORMAT section 22, `layout:"cards"`).
   Draws places, the Chronicle, journeys and the codex as linked reference cards, with no galaxy, no surface pins and
   no distances, so a pack never has to invent coordinates. Spoiler gating (cumulative, "completed through book k")
   and the reading-gate chooser come from gate.js. Plain DOM and CSS: crisp at any resolution, light on phones.
   Loaded by atlas/index.html; engine.js hands a pack with layout:"cards" to AtlasCards.start(). */
(function (root) {
  'use strict';

  const ARR = v => (Array.isArray(v) ? v : v == null ? [] : [v]);
  const ESC = s =>
    String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const NUMW = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const DEF_COLS = ['#c9a45a', '#8fb0e0', '#c46a52', '#8cc49a', '#b892e0', '#e0a0b8', '#9ad0d8'];
  const THEME = {
    void: '--ca-void',
    deep: '--ca-deep',
    panel: '--ca-panel',
    accent: '--ca-accent',
    accentHi: '--ca-accent-hi',
    accentLo: '--ca-accent-lo',
    chrome: '--ca-chrome',
    ember: '--ca-ember',
    text: '--ca-text',
    muted: '--ca-muted',
    faint: '--ca-faint',
    line: '--ca-line',
    lineStrong: '--ca-line-strong',
    ink: '--ca-ink',
    chromeGrad: '--ca-chrome-grad',
    fontDisplay: '--ca-f-display',
    fontTitle: '--ca-f-title',
    fontBody: '--ca-f-body',
    fontHud: '--ca-f-hud',
  };

  /* Tooltip for an "Editorial label" badge. The default only says the atlas chose the label or grouping; it
     never claims the source is silent about a name. A record's own `editorialNote` wins over `ui.editorialNote`. */
  const DEF_EDITORIAL_NOTE = 'This atlas supplies this grouping or display label.';
  function editorialNote(x, ui) {
    if (x && typeof x.editorialNote === 'string' && x.editorialNote.trim()) return x.editorialNote;
    return (ui && ui.editorialNote) || DEF_EDITORIAL_NOTE;
  }

  function fanNotice(M) {
    if (M.notice) return M.notice;
    return (
      'Unofficial fan project for personal, non-commercial use. ' +
      (M.series || 'This series') +
      ' and related names are the property of ' +
      (M.author || 'their author') +
      ' and ' +
      (M.publisher || 'the publishers') +
      '. Places are shown as reference cards, not mapped positions.'
    );
  }

  /* pack → normalised model (defaults filled in, nothing mutated) */
  function model(P, Gt) {
    const meta = Object.assign({ series: '', author: '', years: '', tagline: '' }, P.meta || {});
    meta.title = meta.title || P.id || 'Atlas';
    meta.series = meta.series || meta.title;
    const books = {};
    Object.keys(P.books || {})
      .map(Number)
      .filter(b => b >= 1)
      .sort((a, b) => a - b)
      .forEach((b, i) => (books[b] = Object.assign({ n: String(b), title: 'Book ' + b }, P.books[b], {})));
    Object.keys(books).forEach((b, i) => (books[b].c = books[b].c || DEF_COLS[i % DEF_COLS.length]));
    const bookIds = Object.keys(books).map(Number);
    if (!bookIds.length) throw new Error('The pack lists no books.');
    const N = Gt.normSpoilers(P.spoilers, bookIds);
    const ui = Object.assign({}, P.ui || {});
    const nW = NUMW[bookIds.length] || String(bookIds.length);
    ui.bookLabel = ui.bookLabel == null ? 'Completed through' : ui.bookLabel;
    ui.booksAria = ui.booksAria || 'The last book you have completed';
    ui.allTitle = ui.allTitle || 'All ' + nW + ' books, with spoilers';
    ui.backHref = ui.backHref || '../';
    ui.backLabel = ui.backLabel || 'Gravity Lab';
    ui.tabs = Object.assign(
      { places: 'Places', chron: 'Chronicle', journeys: 'Journeys', codex: 'Codex', about: 'About' },
      ui.tabs || {},
    );
    ui.placesTitle = ui.placesTitle || 'Places';
    ui.editorialLabel = ui.editorialLabel || 'Editorial label';
    ui.editorialNote = ui.editorialNote || DEF_EDITORIAL_NOTE;
    ui.lockedLink = ui.lockedLink || 'That link points past the book you chose, so it stays hidden.';
    ui.gateTitle = ui.gateTitle || 'Which book have you finished?';
    ui.gateText =
      ui.gateText ||
      'Nothing is listed until you choose. You will only see places, events and ideas from the books you have completed. You can change this at any time in the header.';
    ui.moreNote = ui.moreNote || 'More appears as you finish later books.';
    ui.chapterWord = ui.chapterWord || 'Chapter';
    ui.finishedWord = ui.finishedWord || 'Finished the book';
    ui.progressBlank = ui.progressBlank || 'Choose…';
    ui.gatePick = ui.gatePick || 'How far have you read?';
    const worlds = ARR(P.worlds).filter(w => w && w.id != null);
    const idx = Gt.placeIndex(worlds, books);
    const events = ARR(P.events)
      .filter(e => e && books[e.book])
      .map((e, i) => Object.assign({}, e, { id: String(e.id == null ? 'ev' + i : e.id) }));
    const journeys = ARR(P.journeys)
      .filter(j => j && j.id != null)
      .map(j => Object.assign({}, j, { id: String(j.id) }));
    const codex = ARR(P.codex)
      .filter(t => t && t.id)
      .map(t => ({
        id: String(t.id),
        title: t.title || t.id,
        optin: t.optin || null,
        note: t.note || null,
        list: ARR(t.list).filter(x => x && x.name),
      }));
    const groups = ARR(P.groups).filter(g => g && g.id);
    const extras = Gt.normExtras ? Gt.normExtras(P.extras, bookIds) : [];
    return { P, meta, books, bookIds, N, ui, worlds, idx, events, journeys, codex, groups, extras, intro: P.intro || {} };
  }

  function start(P) {
    const Gt = root.AtlasGate;
    if (!Gt) throw new Error('gate.js is not loaded.');
    const K = model(P, Gt);
    const { meta: M, books: BOOKS, bookIds: BOOK_IDS, N, ui: UI, idx: IDX } = K;
    const ID = String(P.id || M.title);
    const BOOK_KEY = 'atlas-book:' + ID;
    const ORDER_KEY = 'atlas-order:' + ID;
    const EXTRA_KEY = 'atlas-extras:' + ID;
    const CHRON = Gt.hasChron(BOOKS, BOOK_IDS);
    const S = {
      book: null,
      tab: 'places',
      place: null,
      ev: null,
      j: null,
      cx: null,
      order: 'publication',
      optin: [],
      extras: new Set(),
      q: '',
    };
    /* chapter-level progress (gate.js): offered when any book declares `chapters` */
    const CHAPTERED = BOOK_IDS.some(b => Gt.chapters(BOOKS, b));
    const parseTok = t => Gt.parseProgress(t, BOOKS, BOOK_IDS, N);
    const validPos = b => typeof b === 'number' && parseTok(Gt.progressToken(b)) === b;
    const $ = q => document.querySelector(q);
    const store = (k, v) => {
      try {
        localStorage.setItem(k, String(v));
      } catch (e) {
        /* private mode: the choice lasts for this visit */
      }
    };
    const load = k => {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    };

    /* ---------- gating ---------- */
    const k = () => (S.book == null ? -1 : S.book);
    const openGate = g => S.book != null && Gt.open(g, k());
    /* EC-5: switched-on extras whose starting book is reached */
    const xOn = () => new Set(K.extras.filter(x => S.extras.has(x.id) && openGate(x.from)).map(x => x.id));
    const xOk = x => Gt.extraOk(x, xOn(), openGate);
    const nm = x => Gt.nameAt(x, openGate);
    const ty = x => Gt.typeAt(x, openGate);
    const placeSeen = key => !!IDX.by[key] && openGate(IDX.by[key].gate) && xOk(IDX.by[key].item);
    const evSeen = e => openGate(Gt.gatePos(BOOKS, e.book, e.ch)) && xOk(e) && Gt.eventPlaces(e).every(placeSeen);
    const jrSeen = j =>
      S.book != null &&
      xOk(j) &&
      Gt.journeyOpen(IDX, j, k(), BOOKS) &&
      ARR(j.path).every(p => placeSeen(Gt.placeKey(p)));
    const cxGateOpen = x => openGate(Gt.itemGate(BOOKS, x));
    /* an opt-in codex tab (e.g. a post-book glossary) lists nothing, and counts nothing, until the reader asks */
    const optedIn = t => !t.optin || S.optin.includes(t.id);
    const cxTabOf = x => K.codex.find(t => t.list.includes(x));
    const cxSeen = x => cxGateOpen(x) && xOk(x) && optedIn(cxTabOf(x) || {});
    const cxTabs = () => K.codex.filter(t => t.list.some(cxGateOpen));
    /* EC-7 cross-links and lookup (cards-find.js); every target passes the same gate checks */
    const FIND = root.AtlasFind || null;
    const started = b => S.book != null && Gt.bookStarted(BOOKS, b, k());
    const orderIds = () => Gt.bookOrder(BOOKS, BOOK_IDS, S.order);

    /* ---------- shell ---------- */
    document.title = M.title;
    const rootEl = document.documentElement;
    const T = P.theme || {};
    Object.keys(THEME).forEach(key => {
      if (T[key] != null) rootEl.style.setProperty(THEME[key], String(T[key]));
    });
    let css = '';
    BOOK_IDS.forEach(b => {
      css += '.ca-bk' + b + '{background:' + BOOKS[b].c + (BOOKS[b].ink ? ';color:' + BOOKS[b].ink : '') + '}\n';
    });
    const styleEl = document.createElement('style');
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
    document.body.classList.add('cards-body');
    const app = document.createElement('div');
    app.id = 'app';
    app.className = 'cards-app';
    app.innerHTML =
      '<header class="top ca-top">' +
      '<a class="gl-home" href="' +
      ESC(UI.backHref) +
      '" title="Back to the Gravity Lab sandbox"><span aria-hidden="true">←</span> ' +
      ESC(UI.backLabel) +
      '</a>' +
      '<div class="ca-brand"><h1>' +
      ESC(M.title) +
      '</h1>' +
      (M.tagline ? '<p>' + M.tagline + '</p>' : '') +
      '</div>' +
      '<div class="ca-controls">' +
      (UI.bookLabel ? '<span class="ca-seglbl" id="caBkLbl">' + ESC(UI.bookLabel) + '</span>' : '') +
      '<div class="ca-seg" id="books" role="group" aria-labelledby="caBkLbl" aria-label="' +
      ESC(UI.booksAria) +
      '"></div>' +
      (CHRON ? '<div class="ca-seg ca-order" id="order" role="group" aria-label="Book order"></div>' : '') +
      (K.extras.length ? '<div class="ca-seg ca-extras" id="extras" role="group" aria-label="Optional sections"></div>' : '') +
      '</div></header>' +
      '<nav class="ca-tabs" id="tabs" aria-label="Sections"></nav>' +
      '<main class="ca-main" id="view" tabindex="-1"></main>' +
      '<footer class="ca-foot"><span>' +
      (M.credits || '') +
      ' ' +
      ESC(fanNotice(M)) +
      '</span></footer>' +
      '<div class="ca-toast" id="toast" role="status" aria-live="polite" hidden></div>';
    document.body.appendChild(app);

    /* ---------- small renderers ---------- */
    const badge = b =>
      BOOKS[b]
        ? '<span class="ca-badge ca-bk' + b + '" title="' + ESC(BOOKS[b].title) + '">' + ESC(BOOKS[b].n) + '</span>'
        : '';
    const badges = x => {
      const bs = ARR(x.books).length ? ARR(x.books) : [Gt.firstOf(x)];
      return (
        '<span class="ca-badges">' +
        bs
          .filter(started)
          .map(badge)
          .join('') +
        '</span>'
      );
    };
    /* a line shown only through its free book (switch off) carries that book's badge */
    const moreBook = (m, on) => (m[2] != null && m[3] != null && !on.has(String(m[2])) ? m[3] : m[0]);
    /* a `more` line: [book, text, ch] (numeric chapter gate) or [book, text, layer, layerFree] (EC-5) */
    const moreShown = (m, on) =>
      !!m && (typeof m[2] === 'number' ? openGate(Gt.gatePos(BOOKS, m[0], m[2])) : Gt.moreOk(m, on, openGate));
    const more = x => {
      const on = xOn();
      return ARR(x.more)
        .filter(m => moreShown(m, on))
        .map(m => '<p>' + badge(typeof m[2] === 'number' ? m[0] : moreBook(m, on)) + ' ' + ESC(m[1]) + '</p>')
        .join('');
    };
    const editorial = x =>
      x.editorial
        ? ' <span class="ca-ed" title="' + ESC(editorialNote(x, UI)) + '">' + ESC(UI.editorialLabel) + '</span>'
        : '';
    const placeName = key => {
      const e = IDX.by[key];
      return e ? nm(e.item) : key;
    };
    const placeBtn = key =>
      '<button class="ca-link" data-place="' + ESC(key) + '">' + ESC(placeName(key)) + '</button>';
    const facts = x =>
      ARR(x.facts).length
        ? '<dl class="ca-facts">' +
          ARR(x.facts)
            .map(f => '<dt>' + ESC(f[0]) + '</dt><dd>' + ESC(f[1]) + '</dd>')
            .join('') +
          '</dl>'
        : '';
    const src = x => (x.src ? '<p class="ca-src">Source: ' + ESC(x.src) + '</p>' : '');
    /* EC-6 figure: an original inline SVG (pack data, no external files) with its own text alternative. `label`
       marks it as an interpretation or schematic; it inherits the gate of the record that carries it. */
    const fig = x => {
      const f = x && x.fig;
      if (!f || typeof f.svg !== 'string' || !/^\s*<svg[\s>]/.test(f.svg)) return '';
      return (
        '<figure class="ca-fig"><div class="ca-fig-art" role="img" aria-label="' +
        ESC(f.alt || '') +
        '">' +
        f.svg.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+="[^"]*"/gi, '') +
        '</div><figcaption>' +
        (f.label ? '<span class="ca-fig-label">' + ESC(f.label) + '</span> ' : '') +
        ESC(f.caption || '') +
        '</figcaption></figure>'
      );
    };

    /* ---------- header ---------- */
    /* chapter-level progress picker (books with `chapters`): one select, grouped by book */
    function progressOptions(withBlank) {
      const ids = orderIds();
      let h = withBlank ? '<option value="">' + ESC(UI.progressBlank) + '</option>' : '';
      if (N.all) h += '<option value="0"' + (S.book === 0 ? ' selected' : '') + '>' + ESC(UI.allTitle) + '</option>';
      ids.forEach(b => {
        const n = Gt.chapters(BOOKS, b);
        h += '<optgroup label="' + ESC(BOOKS[b].title) + '">';
        for (let c = 1; c <= n; c++) {
          const pos = Gt.gatePos(BOOKS, b, c);
          h +=
            '<option value="' +
            Gt.progressToken(pos) +
            '"' +
            (S.book === pos ? ' selected' : '') +
            '>' +
            ESC(BOOKS[b].n + ' · ' + UI.chapterWord + ' ' + c) +
            '</option>';
        }
        h +=
          '<option value="' +
          b +
          '"' +
          (S.book === b ? ' selected' : '') +
          '>' +
          ESC(BOOKS[b].n + ' · ' + UI.finishedWord) +
          '</option></optgroup>';
      });
      return h;
    }
    /* EC-5 switches, offered once their starting book is reached */
    function renderExtras() {
      if (!K.extras.length) return;
      const xs = K.extras.filter(x => openGate(x.from));
      $('#extras').hidden = !xs.length;
      $('#extras').innerHTML = xs
        .map(
          x =>
            '<button data-extra="' +
            ESC(x.id) +
            '" aria-pressed="' +
            S.extras.has(x.id) +
            '" title="' +
            ESC(x.tip || x.name) +
            '">' +
            ESC(x.name) +
            '</button>',
        )
        .join('');
    }
    function renderBooks() {
      if (CHAPTERED) {
        $('#books').innerHTML =
          '<select id="progressSel" class="ca-progress" aria-label="' +
          ESC(UI.booksAria) +
          '">' +
          progressOptions(S.book == null) +
          '</select>';
        renderExtras();
        return;
      }
      const ids = orderIds();
      let h = N.all
        ? '<button data-b="0" aria-pressed="' + (S.book === 0) + '" title="' + ESC(UI.allTitle) + '">All</button>'
        : '';
      h += ids
        .map(
          b =>
            '<button data-b="' +
            b +
            '" aria-pressed="' +
            (S.book === b) +
            '" title="' +
            ESC('Completed ' + BOOKS[b].title + (BOOKS[b].y ? ' (' + BOOKS[b].y + ')' : '')) +
            '">' +
            ESC(BOOKS[b].n) +
            '</button>',
        )
        .join('');
      $('#books').innerHTML = h;
      renderExtras();
      if (CHRON)
        $('#order').innerHTML = ['publication', 'chronological']
          .map(
            o =>
              '<button data-order="' +
              o +
              '" aria-pressed="' +
              (S.order === o) +
              '">' +
              (o === 'publication' ? 'Published' : 'Chronological') +
              '</button>',
          )
          .join('');
    }
    function renderTabs() {
      const tabs = ['places', 'chron'];
      if (K.journeys.length) tabs.push('journeys');
      if (K.codex.length) tabs.push('codex');
      tabs.push('about');
      $('#tabs').innerHTML = tabs
        .map(
          t =>
            '<button data-tab="' +
            t +
            '" aria-current="' +
            (S.tab === t ? 'page' : 'false') +
            '"' +
            (S.book == null && t !== 'about' ? ' disabled' : '') +
            '>' +
            ESC(UI.tabs[t]) +
            '</button>',
        )
        .join('');
    }

    /* ---------- the reading gate (EC-1) ---------- */
    function gateHtml() {
      const ids = orderIds();
      if (CHAPTERED)
        return (
          '<section class="ca-gate" aria-labelledby="caGateT"><h2 id="caGateT">' +
          ESC(UI.gateTitle) +
          '</h2><p>' +
          ESC(UI.gateText) +
          '</p><div class="ca-gate-books"><label class="ca-gate-ch"><span>' +
          ESC(UI.gatePick) +
          '</span><select id="gateSel">' +
          progressOptions(true) +
          '</select></label></div></section>'
        );
      return (
        '<section class="ca-gate" aria-labelledby="caGateT"><h2 id="caGateT">' +
        ESC(UI.gateTitle) +
        '</h2><p>' +
        ESC(UI.gateText) +
        '</p><div class="ca-gate-books">' +
        ids
          .map(
            b =>
              '<button class="ca-gate-b" data-b="' +
              b +
              '"><span class="ca-badge ca-bk' +
              b +
              '">' +
              ESC(BOOKS[b].n) +
              '</span><b>' +
              ESC(BOOKS[b].title) +
              '</b><em>' +
              ESC((UI.bookLabel || 'Completed through') + ' ' + BOOKS[b].n) +
              '</em></button>',
          )
          .join('') +
        (N.all
          ? '<button class="ca-gate-b" data-b="0"><span class="ca-badge">All</span><b>' +
            ESC(UI.allTitle) +
            '</b></button>'
          : '') +
        '</div></section>'
      );
    }

    /* ---------- places (EC-2) ---------- */
    /* children as displayed at the current gate: a `lift` site whose parent is still closed hangs under its nearest
       open ancestor (gate.js shownParent) */
    const shownKids = key =>
      key == null
        ? Gt.children(IDX, null).filter(e => placeSeen(e.key))
        : IDX.list.filter(
            e => e.kind === 'site' && placeSeen(e.key) && Gt.shownParent(IDX, e.key, p => placeSeen(p.key)) === key,
          );
    function treeHtml(key, depth) {
      const kids = shownKids(key);
      if (!kids.length) return '';
      return (
        '<ul class="ca-tree' +
        (depth ? '' : ' ca-tree-top') +
        '">' +
        kids
          .map(
            e =>
              '<li><button class="ca-node' +
              (e.kind === 'world' ? ' ca-world' : '') +
              '" data-place="' +
              ESC(e.key) +
              '" aria-current="' +
              (S.place === e.key) +
              '"><span>' +
              ESC(nm(e.item)) +
              '</span>' +
              (ty(e.item) ? '<em>' + ESC(ty(e.item)) + '</em>' : '') +
              '</button>' +
              treeHtml(e.key, depth + 1) +
              '</li>',
          )
          .join('') +
        '</ul>'
      );
    }
    function groupedTree() {
      const tops = Gt.children(IDX, null).filter(e => placeSeen(e.key));
      if (!K.groups.length) return treeHtml(null, 0);
      let h = '';
      const used = new Set();
      K.groups.forEach(g => {
        const ws = tops.filter(e => e.item.group === g.id);
        ws.forEach(e => used.add(e.key));
        if (!ws.length) return;
        h += '<h3 class="ca-grp">' + ESC(g.name || g.id) + '</h3>' + listOf(ws);
      });
      const rest = tops.filter(e => !used.has(e.key));
      if (rest.length) h += listOf(rest);
      return h;
    }
    function listOf(ws) {
      return (
        '<ul class="ca-tree ca-tree-top">' +
        ws
          .map(
            e =>
              '<li><button class="ca-node ca-world" data-place="' +
              ESC(e.key) +
              '" aria-current="' +
              (S.place === e.key) +
              '"><span>' +
              ESC(nm(e.item)) +
              '</span>' +
              (ty(e.item) ? '<em>' + ESC(ty(e.item)) + '</em>' : '') +
              '</button>' +
              treeHtml(e.key, 1) +
              '</li>',
          )
          .join('') +
        '</ul>'
      );
    }
    function placeDetail(key) {
      const e = IDX.by[key];
      const x = e.item;
      const crumbs = Gt.chain(IDX, key).filter(c => placeSeen(c.key));
      let h =
        '<nav class="ca-crumbs" aria-label="Where this is"><button class="ca-link ca-back" data-place="">' +
        ESC(UI.placesTitle) +
        '</button>' +
        crumbs
          .slice(0, -1)
          .map(c => '<i aria-hidden="true">›</i>' + placeBtn(c.key))
          .join('') +
        '</nav>';
      h +=
        '<p class="ca-eyebrow">' +
        ESC(ty(x) || (e.kind === 'world' ? 'World' : 'Place')) +
        editorial(x) +
        '</p><h2 class="ca-h" tabindex="-1" id="caDetailT">' +
        ESC(nm(x)) +
        '</h2>' +
        badges(x);
      h += '<p class="ca-desc">' + ESC(x.desc || x.blurb || '') + '</p>' + fig(x) + more(x) + facts(x) + src(x);
      if (x.note) h += '<p class="ca-note">' + ESC(x.note) + '</p>';
      const kids = shownKids(key);
      if (kids.length)
        h +=
          '<h3 class="ca-sub">Within ' +
          ESC(nm(x)) +
          '</h3><ul class="ca-chips">' +
          kids.map(c => '<li>' + placeBtn(c.key) + '</li>').join('') +
          '</ul>';
      const evs = K.events.filter(ev => evSeen(ev) && Gt.eventPlaces(ev).includes(key));
      if (evs.length)
        h += '<h3 class="ca-sub">Events here</h3>' + evs.map(ev => eventCard(ev, true)).join('');
      const js = K.journeys.filter(j => jrSeen(j) && ARR(j.path).map(Gt.placeKey).includes(key));
      if (js.length)
        h +=
          '<h3 class="ca-sub">Journeys through here</h3><ul class="ca-chips">' +
          js
            .map(j => '<li><button class="ca-link" data-journey="' + ESC(j.id) + '">' + ESC(j.title) + '</button></li>')
            .join('') +
          '</ul>';
      return h;
    }
    function placesView() {
      const sel = S.place && placeSeen(S.place) ? S.place : null;
      return (
        '<div class="ca-places' +
        (sel ? ' has-sel' : '') +
        '"><section class="ca-pane ca-index" aria-label="' +
        ESC(UI.placesTitle) +
        '"><h2 class="ca-eyebrow">' +
        ESC(UI.placesTitle) +
        '</h2>' +
        groupedTree() +
        (S.book !== 0 && IDX.list.some(e => !placeSeen(e.key)) ? '<p class="ca-more">' + ESC(UI.moreNote) + '</p>' : '') +
        '</section><section class="ca-pane ca-detail" aria-live="polite">' +
        (sel ? placeDetail(sel) : introCard()) +
        '</section></div>'
      );
    }
    function introCard() {
      const IN = K.intro;
      return (
        '<p class="ca-eyebrow">' +
        ESC([M.author, M.years].filter(Boolean).join(' · ')) +
        '</p><h2 class="ca-h">' +
        ESC(M.series) +
        '</h2><p class="ca-desc">' +
        ESC(IN.text || '') +
        '</p>' +
        (IN.coverage ? '<p class="ca-note">' + ESC(IN.coverage) + '</p>' : '') +
        '<p class="ca-hint">' +
        ESC(UI.pickHint || 'Pick a place from the list to open its card.') +
        '</p>'
      );
    }

    /* ---------- the Chronicle ---------- */
    function eventCard(e, compact) {
      const pl = Gt.eventPlaces(e);
      return (
        '<article class="ca-card ca-ev' +
        (S.ev === e.id ? ' is-sel' : '') +
        '" id="ev-' +
        ESC(e.id) +
        '" tabindex="-1"><header>' +
        (compact ? badge(e.book) : '') +
        (e.locator ? '<span class="ca-loc">' + ESC(e.locator) + '</span>' : '') +
        '</header><h3>' +
        ESC(e.title) +
        '</h3><p>' +
        ESC(e.text || '') +
        '</p>' +
        (e.note ? '<p class="ca-note">' + ESC(e.note) + '</p>' : '') +
        '<p class="ca-meta">' +
        (compact ? '' : pl.map(placeBtn).join('<span aria-hidden="true"> · </span>')) +
        (ARR(e.who).length ? '<span class="ca-who">' + ESC(ARR(e.who).join(', ')) + '</span>' : '') +
        '</p>' +
        xlinks(UI.evCodexLabel || 'In the codex', FIND ? FIND.entriesForEvent(K.codex, e.id).filter(r => cxSeen(r.x)).map(entryBtn) : []) +
        '</article>'
      );
    }
    /* ---------- cross-links (EC-7) ---------- */
    function xlinks(label, btns) {
      if (!btns.length) return '';
      return (
        '<p class="ca-meta ca-xlinks"><span class="ca-xl">' +
        ESC(label) +
        '</span>' +
        btns.join('<span aria-hidden="true"> · </span>') +
        '</p>'
      );
    }
    function entryBtn(r) {
      return '<button class="ca-link" data-entry="' + ESC(r.x.id) + '">' + ESC(nm(r.x)) + '</button>';
    }
    function evBtn(e) {
      const where = Gt.eventPlaces(e).map(placeName).filter(Boolean).join(', ');
      return (
        '<button class="ca-link" data-ev="' +
        ESC(e.id) +
        '">' +
        ESC(e.title) +
        (where ? ' <span class="ca-xw">· ' + ESC(where) + '</span>' : '') +
        '</button>'
      );
    }
    function entryLinks(x) {
      if (!FIND) return '';
      const evs = ARR(x.events)
        .map(id => K.events.find(e => e.id === id))
        .filter(e => e && evSeen(e));
      const rel = FIND.related(K.codex, x).filter(r => cxSeen(r.x));
      return (
        xlinks(UI.cxEventsLabel || 'Encounters', evs.map(evBtn)) + xlinks(UI.cxRelatedLabel || 'Related', rel.map(entryBtn))
      );
    }
    /* ---------- lookup over unlocked records (EC-7) ---------- */
    function findRecords() {
      const recs = [];
      IDX.list.forEach(e => {
        if (!placeSeen(e.key)) return;
        const x = e.item;
        recs.push({ kind: 'place', id: e.key, name: nm(x), label: UI.placesTitle + ' · ' + (ty(x) || 'Place'), text: x.desc || x.blurb || '' });
      });
      K.events.filter(evSeen).forEach(e =>
        recs.push({ kind: 'ev', id: e.id, name: e.title, label: UI.tabs.chron + ' · ' + Gt.eventPlaces(e).map(placeName).join(', '), text: e.text || '' }),
      );
      cxTabs().forEach(t =>
        t.list
          .filter(x => x.id && cxSeen(x))
          .forEach(x => recs.push({ kind: 'entry', id: x.id, name: nm(x), label: x.role && x.role.indexOf(t.title) === 0 ? x.role : t.title + (x.role ? ' · ' + x.role : ''), text: x.desc || '' })),
      );
      return recs;
    }
    function findResults() {
      if (!FIND || !S.q.trim()) return '';
      const hits = FIND.find(findRecords(), S.q, 30);
      if (!hits.length) return '<p class="ca-more">' + ESC(UI.findNone || 'Nothing unlocked matches that.') + '</p>';
      const attr = { place: 'data-place', ev: 'data-ev', entry: 'data-entry' };
      return (
        '<ul class="ca-hits">' +
        hits
          .map(
            r =>
              '<li><button class="ca-link" ' +
              attr[r.kind] +
              '="' +
              ESC(r.id) +
              '">' +
              ESC(r.name) +
              '</button><span class="ca-loc">' +
              ESC(r.label) +
              '</span><span class="ca-snip">' +
              ESC(FIND.snippet(r.text, S.q)) +
              '</span></li>',
          )
          .join('') +
        '</ul>'
      );
    }
    function findBox() {
      if (!FIND) return '';
      return (
        '<div class="ca-find" role="search"><label for="caQ">' +
        ESC(UI.findLabel || 'Find') +
        '</label><input id="caQ" type="search" autocomplete="off" spellcheck="false" placeholder="' +
        ESC(UI.findHint || 'Search what you have unlocked') +
        '" value="' +
        ESC(S.q) +
        '"><div id="caQres" aria-live="polite">' +
        findResults() +
        '</div></div>'
      );
    }
    function chronView() {
      let h = '<div class="ca-col"><h2 class="ca-eyebrow">' + ESC(UI.tabs.chron) + '</h2>';
      if (UI.chronNote) h += '<p class="ca-note">' + ESC(UI.chronNote) + '</p>';
      orderIds().forEach(b => {
        const evs = K.events.filter(e => e.book === b);
        if (!evs.length) return;
        h +=
          '<section class="ca-book"><h3 class="ca-bookh">' +
          badge(b) +
          ' ' +
          ESC(BOOKS[b].title) +
          (BOOKS[b].y ? ' <em>' + ESC(BOOKS[b].y) + '</em>' : '') +
          '</h3>';
        if (!started(b))
          h +=
            '<p class="ca-locked">' +
            ESC((Gt.chapters(BOOKS, b) ? 'Hidden until you start ' : 'Hidden until you have finished ') + BOOKS[b].title) +
            '.</p>';
        else {
          h += evs.filter(evSeen).map(e => eventCard(e, false)).join('');
          h += extraHidden(evs.filter(e => e.layer != null && !xOk(e) && openGate(Gt.gatePos(BOOKS, e.book, e.ch))));
        }
        h += '</section>';
      });
      return h + '</div>';
    }

    /* a note naming the switched-off extras that hide some of these items */
    function extraHidden(items) {
      if (!items.length) return '';
      const ids = new Set(items.map(x => String(x.layer)));
      return K.extras
        .filter(x => ids.has(x.id) && openGate(x.from))
        .map(
          x =>
            '<p class="ca-more">' +
            ESC(
              x.hidden ||
                items.filter(i => String(i.layer) === x.id).length +
                  ' more ' +
                  (items.length === 1 ? 'entry belongs' : 'entries belong') +
                  ' to ' +
                  x.name +
                  ', which is switched off.',
            ) +
            '</p>',
        )
        .join('');
    }

    /* ---------- journeys (EC-3) ---------- */
    function journeyCard(j) {
      const stops = ARR(j.path).map(Gt.placeKey);
      return (
        '<article class="ca-card ca-jr' +
        (S.j === j.id ? ' is-sel' : '') +
        '" id="jr-' +
        ESC(j.id) +
        '"><header>' +
        badge(j.book || 1) +
        (j.locator ? '<span class="ca-loc">' + ESC(j.locator) + '</span>' : '') +
        '</header><h3>' +
        ESC(j.title || j.id) +
        '</h3>' +
        (ARR(j.who).length ? '<p class="ca-who">' + ESC(ARR(j.who).join(', ')) + '</p>' : '') +
        '<ol class="ca-steps">' +
        stops
          .map((s, i) => {
            const leg = ARR(j.legs)[i];
            return '<li>' + placeBtn(s) + (leg ? '<span class="ca-leg">' + ESC(leg) + '</span>' : '') + '</li>';
          })
          .join('') +
        '</ol>' +
        (j.text ? '<p>' + ESC(j.text) + '</p>' : '') +
        fig(j) +
        (j.note ? '<p class="ca-note">' + ESC(j.note) + '</p>' : '') +
        '</article>'
      );
    }
    function journeysView() {
      const js = K.journeys.filter(jrSeen);
      return (
        '<div class="ca-col"><h2 class="ca-eyebrow">' +
        ESC(UI.tabs.journeys) +
        '</h2>' +
        (UI.journeysNote ? '<p class="ca-note">' + ESC(UI.journeysNote) + '</p>' : '') +
        (js.length ? js.map(journeyCard).join('') : '<p class="ca-more">' + ESC(UI.moreNote) + '</p>') +
        '</div>'
      );
    }

    /* ---------- codex ---------- */
    function codexView() {
      const tabs = cxTabs();
      if (!tabs.length)
        return (
          '<div class="ca-col"><h2 class="ca-eyebrow">' +
          ESC(UI.tabs.codex) +
          '</h2>' +
          findBox() +
          '<p class="ca-more">' +
          ESC(UI.moreNote) +
          '</p></div>'
        );
      const tab = tabs.find(t => t.id === S.cx) || tabs[0];
      const list = tab.list.filter(cxSeen);
      const optBox =
        tab.optin && !optedIn(tab)
          ? '<div class="ca-optin"><p class="ca-note">' +
            ESC(tab.optin.text || '') +
            '</p><button class="ca-link" data-optin="' +
            ESC(tab.id) +
            '">' +
            ESC(tab.optin.label || 'Show these entries') +
            '</button></div>'
          : '';
      return (
        '<div class="ca-col"><h2 class="ca-eyebrow">' +
        ESC(UI.tabs.codex) +
        '</h2>' +
        (tabs.length > 1
          ? '<div class="ca-seg ca-cxtabs">' +
            tabs
              .map(
                t =>
                  '<button data-cx="' + ESC(t.id) + '" aria-pressed="' + (t === tab) + '">' + ESC(t.title) + '</button>',
              )
              .join('') +
            '</div>'
          : '') +
        (UI.codexNote ? '<p class="ca-note">' + ESC(UI.codexNote) + '</p>' : '') +
        findBox() +
        (tab.note ? '<p class="ca-note">' + ESC(tab.note) + '</p>' : '') +
        optBox +
        '<div class="ca-grid">' +
        list
          .map(
            x =>
              '<article class="ca-card"' +
              (x.id ? ' id="cx-' + ESC(x.id) + '" tabindex="-1"' : '') +
              '><header>' +
              badges(x) +
              (x.role ? '<span class="ca-loc">' + ESC(x.role) + '</span>' : '') +
              (x.locator ? '<span class="ca-loc">' + ESC(x.locator) + '</span>' : '') +
              '</header><h3>' +
              ESC(nm(x)) +
              editorial(x) +
              '</h3><p>' +
              ESC(x.desc) +
              '</p>' +
              more(x) +
              (x.note ? '<p class="ca-note">' + ESC(x.note) + '</p>' : '') +
              entryLinks(x) +
              src(x) +
              '</article>',
          )
          .join('') +
        '</div>' +
        (S.book !== 0 && optedIn(tab) && tab.list.length > list.length
          ? '<p class="ca-more">' + ESC(UI.moreNote) + '</p>'
          : '') +
        '</div>'
      );
    }

    /* ---------- about ---------- */
    function aboutView() {
      const IN = K.intro;
      return (
        '<div class="ca-col ca-about">' +
        introCard().replace('<p class="ca-hint">', '<p class="ca-hint" hidden>') +
        (ARR(IN.legend).length
          ? '<dl class="ca-facts">' +
            ARR(IN.legend)
              .map(l => '<dt>' + ESC(l[0]) + '</dt><dd>' + ESC(l[1]) + '</dd>')
              .join('') +
            '</dl>'
          : '') +
        (K.extras.length
          ? '<h3 class="ca-sub">Optional sections</h3><dl class="ca-facts">' +
            K.extras
              .map(x => '<dt>' + ESC(x.name) + '</dt><dd>' + ESC(x.tip || '') + '</dd>')
              .join('') +
            '</dl>'
          : '') +
        '<h3 class="ca-sub">Reading gate</h3><p>' +
        ESC(
          UI.gateAbout ||
            'The buttons in the header say which book you have finished. Everything first met in a later book stays hidden, including in links.',
        ) +
        '</p>' +
        (M.srcnote ? '<p class="ca-src">' + ESC(M.srcnote) + '</p>' : '') +
        '<p class="ca-src">' +
        ESC(fanNotice(M)) +
        '</p></div>'
      );
    }

    /* ---------- render + state ---------- */
    function render(focus) {
      renderBooks();
      renderTabs();
      const v = $('#view');
      if (S.book == null) v.innerHTML = '<div class="ca-col">' + gateHtml() + aboutView() + '</div>';
      else if (S.tab === 'chron') v.innerHTML = chronView();
      else if (S.tab === 'journeys' && K.journeys.length) v.innerHTML = journeysView();
      else if (S.tab === 'codex' && K.codex.length) v.innerHTML = codexView();
      else if (S.tab === 'about') v.innerHTML = aboutView();
      else v.innerHTML = placesView();
      app.dataset.tab = S.book == null ? 'gate' : S.tab;
      syncURL();
      if (focus) {
        const el = document.getElementById(focus);
        if (el) {
          el.scrollIntoView({ block: 'nearest' });
          if (el.focus) el.focus({ preventScroll: true });
        }
      }
    }
    function toast(msg) {
      const t = $('#toast');
      t.textContent = msg;
      t.hidden = false;
      clearTimeout(toast.t);
      toast.t = setTimeout(() => (t.hidden = true), 5200);
    }
    function setBook(b) {
      S.book = b;
      S.optin = [];
      store(BOOK_KEY, Gt.progressToken(b));
      if (S.place && !placeSeen(S.place)) S.place = null;
      /* a progress change must not leave a now-locked journey or codex category in the state or the address */
      if (S.j) {
        const j = K.journeys.find(x => x.id === S.j);
        if (!j || !jrSeen(j)) S.j = null;
      }
      if (S.cx && !cxTabs().some(t => t.id === S.cx)) S.cx = null;
      render();
    }
    function openPlace(key) {
      S.tab = 'places';
      S.place = key && placeSeen(key) ? key : null;
      render(S.place ? 'caDetailT' : null);
      if (S.place) $('#view').scrollTop = 0;
    }

    /* ---------- address bar ---------- */
    function syncURL() {
      const q = new URLSearchParams();
      if (S.book != null && S.book !== 0) q.set('book', Gt.progressToken(S.book));
      if (S.book != null && S.tab !== 'places') q.set('tab', S.tab);
      if (S.place && S.tab === 'places') q.set('place', S.place);
      if (S.j && S.tab === 'journeys') q.set('journey', S.j);
      if (S.cx && S.tab === 'codex') q.set('cx', S.cx);
      const h = q.toString();
      const u = location.pathname + location.search + (h ? '#' + h : '');
      if (u !== location.pathname + location.search + location.hash) {
        try {
          history.replaceState(history.state, '', u);
        } catch (e) {
          /* file:// or sandboxed frame */
        }
      }
    }
    function parseHash() {
      const q = new URLSearchParams((location.hash || '').replace(/^#/, ''));
      const b = q.get('book');
      return {
        book: b == null || b === '' ? null : CHAPTERED ? parseTok(b) : parseInt(b, 10),
        tab: q.get('tab'),
        place: q.get('place'),
        journey: q.get('journey'),
        cx: q.get('cx'),
      };
    }

    /* ---------- events ---------- */
    app.addEventListener('click', ev => {
      const t = ev.target.closest('button');
      if (!t || t.disabled) return;
      if (t.dataset.b != null) {
        setBook(+t.dataset.b);
        if (t.classList.contains('ca-gate-b')) $('#view').focus({ preventScroll: true });
      } else if (t.dataset.extra) {
        const id = t.dataset.extra;
        if (S.extras.has(id)) S.extras.delete(id);
        else S.extras.add(id);
        store(EXTRA_KEY, [...S.extras].join(','));
        if (S.place && !placeSeen(S.place)) S.place = null;
        render();
      } else if (t.dataset.order) {
        S.order = t.dataset.order;
        store(ORDER_KEY, S.order);
        render();
      } else if (t.dataset.tab) {
        S.tab = t.dataset.tab;
        render();
        $('#view').scrollTop = 0;
      } else if (t.dataset.place != null) openPlace(t.dataset.place || null);
      else if (t.dataset.journey) {
        S.tab = 'journeys';
        S.j = t.dataset.journey;
        render('jr-' + S.j);
      } else if (t.dataset.cx) {
        S.cx = t.dataset.cx;
        render();
      } else if (t.dataset.ev) {
        const e = K.events.find(x => x.id === t.dataset.ev);
        if (!e || !evSeen(e)) return toast(UI.lockedLink);
        S.tab = 'chron';
        S.ev = e.id;
        render('ev-' + e.id);
      } else if (t.dataset.entry) {
        const r = FIND && FIND.entryById(K.codex, t.dataset.entry);
        if (!r || !cxSeen(r.x)) return toast(UI.lockedLink);
        S.tab = 'codex';
        S.cx = r.tab.id;
        render('cx-' + r.x.id);
      } else if (t.dataset.optin) {
        if (!S.optin.includes(t.dataset.optin)) S.optin.push(t.dataset.optin);
        render();
      }
    });
    app.addEventListener('input', ev => {
      if (!ev.target || ev.target.id !== 'caQ') return;
      S.q = ev.target.value;
      const out = $('#caQres');
      if (out) out.innerHTML = findResults();
    });
    app.addEventListener('change', ev => {
      const t = ev.target;
      if (!t || (t.id !== 'progressSel' && t.id !== 'gateSel') || t.value === '') return;
      const pos = parseTok(t.value);
      if (pos == null) return;
      const fromGate = t.id === 'gateSel';
      setBook(pos);
      if (fromGate) $('#view').focus({ preventScroll: true });
    });
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && S.place && S.tab === 'places') openPlace(null);
    });

    /* ---------- start ---------- */
    const so = load(ORDER_KEY);
    if (CHRON && (so === 'chronological' || so === 'publication')) S.order = so;
    else if (CHRON && UI.order === 'chronological') S.order = 'chronological';
    const rx = load(EXTRA_KEY);
    if (rx) rx.split(',').forEach(id => K.extras.some(x => x.id === id) && S.extras.add(id));
    const raw = load(BOOK_KEY);
    const stored = raw == null || raw === '' ? null : CHAPTERED ? parseTok(raw) : parseInt(raw, 10);
    const st = parseHash();
    const r = Gt.resolveBook({ N, bookIds: BOOK_IDS, url: st.book, stored, valid: CHAPTERED ? validPos : null });
    S.book = r.book;
    if (S.book != null && r.book !== stored) store(BOOK_KEY, Gt.progressToken(S.book));
    let locked = r.capped && st.book != null;
    if (st.tab && ['places', 'chron', 'journeys', 'codex', 'about'].includes(st.tab)) S.tab = st.tab;
    if (st.place) {
      if (S.book != null && placeSeen(st.place)) S.place = st.place;
      else if (IDX.by[st.place]) locked = true;
    }
    if (st.journey) {
      const j = K.journeys.find(x => x.id === st.journey);
      if (j && jrSeen(j)) S.j = j.id;
      else if (j) locked = true;
    }
    if (st.cx && K.codex.some(t => t.id === st.cx)) {
      if (S.book != null && cxTabs().some(t => t.id === st.cx)) S.cx = st.cx;
      else locked = true;
    }
    render(S.j ? 'jr-' + S.j : null);
    if (locked && S.book != null) toast(UI.lockedLink);
    const api = { pack: P, S, setBook, openPlace, model: K };
    root.__atlas = api;
    return api;
  }

  root.AtlasCards = { version: 1, start, model, fanNotice, editorialNote };
})(typeof window !== 'undefined' ? window : globalThis);
