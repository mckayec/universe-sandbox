/* The Dungeon Crawler Carl Atlas: a chapter-gated BOOK 1 PILOT of the opening route on Floor 1
   (PACK_FORMAT section 22, layout:"cards", with EC-6 inline figures). Simplified, fan-made educational model.

   Built only from (C)-tagged facts in docs/universes/packs/dungeon-crawler-carl/:
     research.md          at 96515974bbf4a531928010675a8886e2ae0080e8 (4 places, 4 events, 1 journey, 2 monster labels,
                          2 visual briefs)
     sources.md           at bcf65571b7edde85cdacec0a1f7b55ac92c225b4 (S1-S3; S2 = authorized UK publisher sample)
     research-addendum.md (§2 surface marker split, §3 distinct sign labels, §4 safe zone at ch. 3, §5 sightline,
                          §6 codex categories), with the builder dispositions in research-review.md.

   Rules kept here:
   * Chapter-level gates for chapters 1-3 only. The pilot declares three chapters because nothing past chapter 3 is
     used; the last picker option reads "Read past chapter 3", not a claim about the book's length.
   * The surface opening (ch. 1) and the underground threshold (ch. 2) are separate records, so a chapter 1 reader
     sees the surface marker alone (addendum §2, DCC-01).
   * "Alley sign" and "Tutorial Guild entrance" are distinct editorial labels; no later alias or workshop is attached
     to the alley (addendum §3, §7, DCC-02).
   * No distances, bearings or floor plan. Carl's estimate of the sign's distance is a sightline in the stop detail
     only (addendum §5, DCC-03); the route figure is labelled "Schematic · not to scale".
   * Both scene images are original vector drawings labelled "Visual interpretation"; no book or game art.
   * Descriptions are short paraphrases; nothing from the book is quoted or published. */
(function () {
  'use strict';
  const S2 = (loc) => 'Dungeon Crawler Carl, ' + loc + ' (S2, authorized UK publisher sample)';

  /* ---------- original figures (inline SVG, no external files) ---------- */
  const r1 = (n) => Math.round(n * 10) / 10;

  /* route schematic: stops in order, open-ended side branches, no scale or compass */
  function routeSvg() {
    const stops = [
      [120, 'Entry threshold'],
      [310, 'Alley sign'],
      [500, 'Chase junction'],
      [690, 'Tutorial Guild'],
    ];
    const y = 200;
    let s =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 330" font-family="ui-monospace, monospace">' +
      '<rect width="800" height="330" fill="#15110f"/>' +
      '<path d="M120 ' + y + ' H690" stroke="#d9822b" stroke-width="6" stroke-linecap="round"/>' +
      /* alley mouth at the sign: open-ended, dashed */
      '<path d="M310 ' + y + ' L310 95" stroke="#8a7a68" stroke-width="3" stroke-dasharray="8 8" fill="none"/>' +
      '<text x="322" y="108" fill="#a89c8c" font-size="20">side alley</text>' +
      /* left branch at the junction: open-ended, dashed */
      '<path d="M500 ' + y + ' L500 95" stroke="#8a7a68" stroke-width="3" stroke-dasharray="8 8" fill="none"/>' +
      '<text x="512" y="108" fill="#a89c8c" font-size="20">left branch</text>';
    stops.forEach(([x, name], i) => {
      s +=
        '<circle cx="' + x + '" cy="' + y + '" r="20" fill="#241c18" stroke="#e8b06a" stroke-width="3"/>' +
        '<text x="' + x + '" y="' + (y + 6) + '" fill="#f3e3c8" font-size="22" text-anchor="middle">' + (i + 1) + '</text>' +
        '<text x="' + x + '" y="' + (y + 52) + '" fill="#f3e3c8" font-size="22" text-anchor="middle">' + name + '</text>';
    });
    s += '<text x="400" y="40" fill="#a89c8c" font-size="20" text-anchor="middle">Order of stops only · no scale, distance or compass</text>';
    return s + '</svg>';
  }

  /* tunnel P3 -> P4: low viewpoint down a brick passage lit by luminous green growth */
  function tunnelSvg() {
    const W = 800,
      H = 450,
      vx = 400,
      vy = 205;
    const frames = [1, 0.72, 0.52, 0.37, 0.26, 0.18, 0.12];
    const at = (k, x, y) => [r1(vx + (x - vx) * k), r1(vy + (y - vy) * k)];
    let s =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '">' +
      '<defs>' +
      '<radialGradient id="dccTunGlow" cx="0.5" cy="0.5" r="0.5">' +
      '<stop offset="0" stop-color="#9dff7a" stop-opacity="0.75"/><stop offset="0.45" stop-color="#4fcf4a" stop-opacity="0.28"/>' +
      '<stop offset="1" stop-color="#2a8f2e" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="dccTunFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1613"/><stop offset="1" stop-color="#3a2a22"/></linearGradient>' +
      '<radialGradient id="dccTunEnd" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#0b0807"/><stop offset="1" stop-color="#1c1411"/></radialGradient>' +
      '</defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="#2a1d18"/>';
    /* floor and ceiling wedges */
    const n = at(0.12, 0, H),
      m = at(0.12, W, H),
      c0 = at(0.12, 0, 0),
      c1 = at(0.12, W, 0);
    s += '<path d="M0 ' + H + ' L' + n[0] + ' ' + n[1] + ' L' + m[0] + ' ' + m[1] + ' L' + W + ' ' + H + 'Z" fill="url(#dccTunFloor)"/>';
    s += '<path d="M0 0 L' + c0[0] + ' ' + c0[1] + ' L' + c1[0] + ' ' + c1[1] + ' L' + W + ' 0Z" fill="#120d0b"/>';
    /* far opening */
    s += '<rect x="' + c0[0] + '" y="' + c0[1] + '" width="' + r1(c1[0] - c0[0]) + '" height="' + r1(n[1] - c0[1]) + '" fill="url(#dccTunEnd)"/>';
    /* brick courses on the two side walls: lines converging on the vanishing point */
    for (let i = 1; i < 12; i++) {
      const y = (H / 12) * i;
      const a = at(0.12, 0, y),
        b = at(0.12, W, y);
      s += '<path d="M0 ' + r1(y) + ' L' + a[0] + ' ' + a[1] + 'M' + W + ' ' + r1(y) + ' L' + b[0] + ' ' + b[1] + '" stroke="#140e0c" stroke-width="2"/>';
    }
    /* vertical joints, staggered per course, at each depth frame */
    frames.slice(0, -1).forEach((k, f) => {
      const k2 = frames[f + 1];
      for (let i = 0; i < 12; i++) {
        if ((i + f) % 2) continue;
        const y0 = (H / 12) * i,
          y1 = (H / 12) * (i + 1);
        const km = (k + k2) / 2;
        [0, W].forEach((x) => {
          const p = at(km, x, y0),
            q = at(km, x, y1);
          s += '<path d="M' + p[0] + ' ' + p[1] + ' L' + q[0] + ' ' + q[1] + '" stroke="#140e0c" stroke-width="' + r1(2 * km + 0.4) + '"/>';
        });
      }
    });
    /* luminous green growth along both walls, soft-edged */
    [
      [0.85, 40, 300, 120],
      [0.6, 760, 250, 95],
      [0.42, 60, 160, 70],
      [0.3, 740, 330, 55],
      [0.2, 30, 260, 38],
    ].forEach(([k, x, y, r]) => {
      const p = at(k, x, y);
      s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + r1(r) + '" ry="' + r1(r * 1.4) + '" fill="url(#dccTunGlow)"/>';
    });
    return s + '</svg>';
  }

  /* landmark P4: a plain wooden door with a brass handle under a sign almost the colour of the wall */
  function doorSvg() {
    const W = 800,
      H = 450;
    let s =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '">' +
      '<defs>' +
      '<linearGradient id="dccDoorWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3b22"/><stop offset="0.5" stop-color="#6e4a2b"/><stop offset="1" stop-color="#4f331d"/></linearGradient>' +
      '<radialGradient id="dccDoorBrass" cx="0.35" cy="0.35" r="0.65"><stop offset="0" stop-color="#f6dc93"/><stop offset="0.6" stop-color="#b8893a"/><stop offset="1" stop-color="#6e4f1c"/></radialGradient>' +
      '<radialGradient id="dccDoorLight" cx="0.5" cy="0.3" r="0.7"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>' +
      '</defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="#4a1d18"/>';
    /* dark red brick */
    const bw = 64,
      bh = 26;
    for (let row = 0; row * bh < H; row++) {
      const off = row % 2 ? bw / 2 : 0;
      for (let x = -bw; x < W + bw; x += bw) {
        const shade = ['#5a231d', '#53201a', '#61271f', '#4e1e19'][(row * 7 + Math.round(x / bw) * 3) & 3];
        s += '<rect x="' + (x + off + 2) + '" y="' + (row * bh + 2) + '" width="' + (bw - 4) + '" height="' + (bh - 4) + '" fill="' + shade + '"/>';
      }
    }
    /* the sign: lettering barely distinguishable from the brick (deliberately illegible) */
    s += '<rect x="250" y="58" width="300" height="56" rx="4" fill="#5b2520" stroke="#642a23" stroke-width="2"/>';
    for (let i = 0; i < 9; i++) s += '<rect x="' + (272 + i * 30) + '" y="76" width="18" height="20" rx="3" fill="#652b24"/>';
    /* door frame, door and panels */
    s += '<rect x="292" y="138" width="216" height="312" fill="#2b1a10"/>';
    s += '<rect x="304" y="150" width="192" height="300" fill="url(#dccDoorWood)"/>';
    for (let i = 0; i < 6; i++) s += '<path d="M' + (320 + i * 32) + ' 150 V450" stroke="#3f2816" stroke-width="2" opacity="0.7"/>';
    s += '<rect x="322" y="176" width="156" height="104" fill="none" stroke="#3f2816" stroke-width="4"/>';
    s += '<rect x="322" y="304" width="156" height="120" fill="none" stroke="#3f2816" stroke-width="4"/>';
    /* brass handle */
    s += '<circle cx="466" cy="300" r="13" fill="url(#dccDoorBrass)"/><rect x="452" y="296" width="28" height="8" rx="4" fill="url(#dccDoorBrass)"/>';
    s += '<rect width="' + W + '" height="' + H + '" fill="url(#dccDoorLight)"/>';
    return s + '</svg>';
  }

  (window.ATLAS_PACKS = window.ATLAS_PACKS || {})['dungeon-crawler-carl'] = {
    id: 'dungeon-crawler-carl',
    layout: 'cards',
    meta: {
      title: 'The Dungeon Crawler Carl Atlas',
      series: 'Dungeon Crawler Carl',
      author: 'Matt Dinniman',
      years: '2020',
      tagline: 'A <b>Floor 1 pilot</b>: four stops on the opening route, gated by chapter',
      credits: 'Fan-made, simplified educational model of Matt Dinniman’s <i>Dungeon Crawler Carl</i> (2020).',
      notice:
        'Unofficial, non-commercial fan atlas. Based on Matt Dinniman’s Dungeon Crawler Carl; text copyright Matt Dinniman. All original rights remain with their respective holders. This is a four-stop pilot and a simplified educational model: places are linked cards, the route figure is a schematic with no scale, and the scene images are original interpretations, not official art.',
      srcnote:
        'Sources: the author’s series listing (S1), the authorized UK publisher sample of Book 1, chapters 1–3 (S2), and the US publisher listing (S3), as recorded in the atlas research. Descriptions are paraphrased; no book text or artwork is reproduced.',
      sources: ['S1 Matt Dinniman, series listing', 'S2 Penguin Michael Joseph, authorized UK sample', 'S3 Ace, US publisher listing'],
    },
    theme: {
      void: '#0d0b0a',
      deep: '#17120f',
      panel: 'rgba(26, 20, 17, 0.86)',
      accent: '#d9822b',
      accentHi: '#f0b878',
      accentLo: '#5e3a1a',
      chrome: '#f1e5d4',
      ember: '#e0662f',
      text: '#e7ded2',
      muted: '#ab9f90',
      faint: '#7c7166',
      line: 'rgba(240, 184, 120, 0.16)',
      lineStrong: 'rgba(240, 184, 120, 0.45)',
      ink: '#140c06',
    },
    books: {
      1: { n: '1', title: 'Dungeon Crawler Carl', y: 2020, chapters: 3, c: '#d9822b' },
    },
    spoilers: { mode: 'cumulative', start: 'choose', all: false },
    ui: {
      bookLabel: 'Read through',
      booksAria: 'How far you have read in Dungeon Crawler Carl',
      gateTitle: 'How far have you read?',
      gateText:
        'Nothing is listed until you choose. This pilot covers only chapters 1 to 3 of Book 1. Pick the last chapter you have finished, or “Read past chapter 3” if you are further on; anything first met later stays hidden, including in links.',
      gatePick: 'Dungeon Crawler Carl: read through',
      gateAbout:
        'The picker in the header says how far you have read, chapter by chapter. Anything first met in a later chapter stays hidden, including in links. This pilot uses nothing beyond chapter 3.',
      finishedWord: 'Read past chapter 3',
      moreNote: 'More appears as you read further.',
      lockedLink: 'That link points past the chapter you chose, so it stays hidden.',
      placesTitle: 'Places',
      tabs: { codex: 'Bestiary & reference' },
      chronNote: 'The four scenes of the opening route, in story order. No times or distances are given.',
      journeysNote:
        'Stops in order only. The schematic shows sequence, not distance or direction; untraveled branches are left open.',
      pickHint: 'Pick a place to open its card. Encounters are listed under each stop and in the Chronicle.',
      codexNote: 'Monsters, equipment and named characters met on the opening route. Levels describe these individuals.',
      findLabel: 'Look up',
      findHint: 'Search what you have unlocked: places, scenes, monsters',
      findNone: 'Nothing you have unlocked matches that.',
      evCodexLabel: 'Monsters here',
      cxEventsLabel: 'Encounters',
      cxRelatedLabel: 'Related',
    },
    intro: {
      text: 'A chapter-gated pilot of Matt Dinniman’s first Dungeon Crawler Carl novel. Carl and Princess Donut enter a dungeon staged for an intergalactic audience; this atlas follows four stops on the opening route of Floor 1.',
      coverage:
        'Book 1 pilot only: four stops on the opening route of Floor 1, using chapters 1 to 3. The rest of Floor 1, later floors, bonus material and adaptations are not included. Layout is schematic.',
      legend: [
        ['Read through', 'Choose the last chapter you have finished; later material stays hidden, including in links'],
        ['Schematic', 'Order of stops only: no distances, compass or floor plan'],
        ['Visual interpretation', 'Original drawings from details in the text, not official art'],
      ],
    },
    groups: [
      { id: 'surface', name: 'Surface' },
      { id: 'floor1', name: 'Floor 1' },
    ],

    /* research.md §3 + addendum §2-§5 */
    worlds: [
      {
        id: 'surface-entrance',
        name: 'Surface entrance',
        type: 'Surface opening',
        group: 'surface',
        first: 1,
        ch: 1,
        editorial: true,
        editorialNote: 'This atlas supplies this display label for the opening at the surface.',
        blurb: 'The way into the dungeon first appears as an opening at the surface.',
        note: 'More opens in chapter 2.',
        src: S2('ch. 1, pp. 9–10'),
      },
      {
        id: 'floor-1',
        name: 'Floor 1 · opening route',
        type: 'Dungeon floor',
        group: 'floor1',
        first: 1,
        ch: 2,
        editorial: true,
        editorialNote: 'This atlas groups the four stops of the opening route under this label.',
        blurb:
          'The part of the first floor that Carl and Donut cross between the entry threshold and the Tutorial Guild. Only this route is shown; the rest of the floor is not mapped.',
        src: S2('ch. 2'),
        sites: [
          {
            id: 'entry-threshold',
            name: 'Entry threshold',
            type: 'Landing',
            first: 1,
            ch: 2,
            editorial: true,
            desc: 'Below the surface opening, a carved double door opens onto a torchlit main passage.',
            src: S2('ch. 2, pp. 13–15'),
          },
          {
            id: 'alley-sign',
            name: 'Alley sign',
            type: 'Wayfinding sign',
            first: 1,
            ch: 2,
            editorial: true,
            editorialNote: 'An atlas label, kept distinct from the Tutorial Guild entrance farther along.',
            desc: 'A neon sign along the main passage. Its arrow points into a dark side alley.',
            note: 'Before he goes over to it, Carl guesses the sign is roughly 100 metres from where he stands. That is his own estimate along one sightline; the atlas has no measured distances between stops.',
            src: S2('ch. 2, pp. 17–18'),
          },
          {
            id: 'chase-junction',
            name: 'Chase junction',
            type: 'Junction',
            first: 1,
            ch: 2,
            editorial: true,
            desc: 'A branching point farther along the main passage. The travellers take the right-hand branch; the dark left branch is not explored here.',
            fig: {
              svg: tunnelSvg(),
              label: 'Visual interpretation',
              caption: 'The right-hand hall toward the guild: brick and luminous green growth. No scale or direction implied.',
              alt: 'Green light picks out the brickwork of a passage.',
            },
            src: S2('ch. 2, pp. 19–20'),
          },
          {
            id: 'tutorial-guild',
            name: 'Tutorial Guild entrance',
            type: 'Landmark',
            first: 1,
            ch: 2,
            editorial: true,
            editorialNote: 'An atlas label for the genuine guild door, kept distinct from the alley sign.',
            desc: 'Before the next intersection: a modest wooden door with a brass handle, under a sign whose lettering is hard to make out against the dark red brick.',
            more: [[1, 'Inside, the guildhall is designated a safe zone.', 3]],
            fig: {
              svg: doorSvg(),
              label: 'Visual interpretation',
              caption: 'The guild door from outside. The sign is drawn illegible on purpose.',
              alt: 'A plain door with a brass handle beneath a sign almost the color of the wall.',
            },
            src: S2('ch. 2, pp. 20–21; ch. 3, p. 25'),
          },
        ],
      },
    ],

    /* research.md §4 */
    events: [
      {
        id: 'e1-threshold',
        book: 1,
        ch: 2,
        world: 'floor-1',
        site: 'entry-threshold',
        locator: 'Book 1, ch. 2',
        who: ['Princess Donut', 'Carl'],
        title: 'Donut crosses first',
        text: 'Donut crosses into the dungeon first. Carl follows.',
        src: S2('ch. 2, pp. 14–15'),
      },
      {
        id: 'e2-sign',
        book: 1,
        ch: 2,
        world: 'floor-1',
        site: 'alley-sign',
        locator: 'Book 1, ch. 2',
        who: ['Carl', 'Princess Donut'],
        title: 'The sign and the ambush',
        text:
          'Carl steps into the side alley the sign points to and triggers a goblin ambush. He flees back along the main passage, and Donut follows him.',
        src: S2('ch. 2, pp. 18–19'),
      },
      {
        id: 'e3-junction',
        book: 1,
        ch: 2,
        world: 'floor-1',
        site: 'chase-junction',
        locator: 'Book 1, ch. 2',
        who: ['Carl', 'Princess Donut'],
        title: 'Right, not left',
        text: 'Carl passes up the dark left branch, and Donut stays with him on the right.',
        src: S2('ch. 2, pp. 19–20'),
      },
      {
        id: 'e4-guild-door',
        book: 1,
        ch: 2,
        world: 'floor-1',
        site: 'tutorial-guild',
        locator: 'Book 1, ch. 2',
        who: ['Princess Donut', 'Carl'],
        title: 'At the guild door',
        text: 'Two pursuers leave their vehicle and come at the guild door. Donut gets inside before Carl.',
        src: S2('ch. 2, pp. 21–24'),
      },
    ],

    /* research.md §5 (J1) */
    journeys: [
      {
        id: 'j1-to-the-guild',
        book: 1,
        ch: 2,
        title: 'Carl and Donut to the guild',
        who: ['Carl', 'Princess Donut'],
        locator: 'Book 1, ch. 2',
        path: [
          { world: 'floor-1', site: 'entry-threshold' },
          { world: 'floor-1', site: 'alley-sign' },
          { world: 'floor-1', site: 'chase-junction' },
          { world: 'floor-1', site: 'tutorial-guild' },
        ],
        legs: [
          'Into the torchlit main passage.',
          'Carl approaches the sign; his detour at the alley mouth is told on this stop’s card.',
          'Along the main passage to the junction, then the right-hand branch.',
          'They reach the guild door before the next junction.',
        ],
        fig: {
          svg: routeSvg(),
          label: 'Schematic · not to scale',
          caption: 'The four stops in order. The side alley is not mapped and the left branch is not taken; both are drawn open-ended.',
          alt: 'A straight line through four numbered stops: Entry threshold, Alley sign, Chase junction and Tutorial Guild. Dashed, open-ended branches leave at the alley sign and the junction.',
        },
        note: 'All three links are stated in the text. Spacing and layout are illustrative only.',
      },
    ],

    /* research.md §6 + addendum §6 */
    codex: [
      {
        id: 'bestiary',
        title: 'Monsters',
        list: [
          {
            id: 'goblin',
            name: 'Goblin',
            first: 1,
            ch: 2,
            role: 'Monster',
            locator: 'Book 1, ch. 2',
            desc: 'Two green goblins labelled level 2 ride with the crew. At the guild door both chase on foot with clubs.',
            note: 'Levels belong to these two individuals, not to goblins in general.',
            events: ['e2-sign', 'e4-guild-door'],
            src: S2('ch. 2, pp. 18–22'),
          },
          {
            id: 'goblin-engineer',
            name: 'Goblin Engineer',
            first: 1,
            ch: 2,
            role: 'Monster · goblin role',
            locator: 'Book 1, ch. 2',
            desc: 'One goblin labelled a level-3 engineer, wearing a pot as headgear, drives the crew’s vehicle.',
            note: 'A labelled goblin role; the level belongs to this individual.',
            events: ['e2-sign', 'e3-junction'],
            related: ['goblin'],
            src: S2('ch. 2, pp. 18–20'),
          },
        ],
      },
      {
        id: 'equipment',
        title: 'Equipment',
        list: [
          {
            id: 'goblin-murder-dozer',
            name: 'Goblin Murder Dozer',
            first: 1,
            ch: 2,
            role: 'Equipment · contraption',
            locator: 'Book 1, ch. 2',
            desc: 'The goblin crew’s vehicle, classified as a contraption. The engineer drives it.',
            src: S2('ch. 2, p. 19'),
          },
        ],
      },
      {
        id: 'people',
        title: 'Named characters',
        list: [
          {
            id: 'mordecai',
            name: 'Mordecai',
            first: 1,
            ch: 2,
            role: 'Character',
            locator: 'Book 1, ch. 2',
            desc: 'Met at the Tutorial Guild door.',
            more: [[1, 'Classified as the guildmaster, a noncombatant NPC.', 3]],
            src: S2('ch. 2, p. 21; ch. 3, p. 25'),
          },
        ],
      },
    ],
  };
})();
