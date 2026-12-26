/* =====================================================================================================
   THE STAR WARS ATLAS: data pack for the shared galactic atlas engine (schema: docs/atlas/PACK_FORMAT.md).
   Build authority: docs/universes/packs/star-wars/research.md (§§1–6, film sections), research-addendum.md and
   research-review.md. DECISIONS D23 bounds the handoff to the indexed film and television selections; this first
   build ships the thirteen released films only (the TV branches are deferred, see research-review.md).

   Records: places, events, journeys and codex come unchanged from the research tables via the data part
   packs/star-wars/data.js. Every row used is marked (C) or (L) in the research.

   Placement: only systems with an official grid cell get a map point. Cells come from the official systems
   appendices (research §2: S47 2015 atlas, S48 61-page appendix); 1 cell = 5,000 light-years. A world sits
   inside its cell at a fixed offset derived from its id, because the sources give no within-cell positions
   (research §2, "Map precision"). Moons sit beside their parent (Yavin 4, Kef Bir). Geonosis sits beside
   Tatooine (same cell, less than a parsec apart, research §2). Places below planet scale (cities, bases,
   buildings), mobile ships and worlds without a cell are reference cards, never pins. Routes are drawn as
   schematic connections between endpoints, not plotted hyperspace lanes (research §2, §5).
   Gates: the nine numbered films form a "watched through" sequence in release order; the four standalone films
   (The Clone Wars 2008, Rogue One, Solo, The Mandalorian and Grogu) are separate picks that never unlock other films
   (research §1, addendum Q1; engine `spoilers.independent`, PACK_FORMAT 6.2). Ids stay in release order (1–13).
   Historical dates (BBY/ABY) appear only as attributed facts on the book list, never as gates (research §1).
   ===================================================================================================== */
(window.ATLAS_PACKS = window.ATLAS_PACKS || {})['star-wars'] = (function () {
  const PART = ((window.ATLAS_PACK_PARTS || {})['star-wars'] || {}).data;
  const D = PART ? PART() : { places: [], events: [], journeys: [], codex: [] };

  /* ---------- gates: release order (research §1 table + standalone table) ---------- */
  const BOOKS = {
    1: { n: 'IV', title: 'A New Hope', y: 1977, c: '#e8b04a', group: 'Original trilogy' },
    2: { n: 'V', title: 'The Empire Strikes Back', y: 1980, c: '#7fa8e0', group: 'Original trilogy' },
    3: { n: 'VI', title: 'Return of the Jedi', y: 1983, c: '#6fbf73', group: 'Original trilogy' },
    4: { n: 'I', title: 'The Phantom Menace', y: 1999, c: '#d9c36a', group: 'Prequel trilogy' },
    5: { n: 'II', title: 'Attack of the Clones', y: 2002, c: '#c98a5a', group: 'Prequel trilogy' },
    6: { n: 'III', title: 'Revenge of the Sith', y: 2005, c: '#d0553c', ink: '#fff', group: 'Prequel trilogy' },
    7: { n: 'TCW', title: 'The Clone Wars (2008 film)', y: 2008, c: '#9fb4c8', group: 'Standalone films' },
    8: { n: 'VII', title: 'The Force Awakens', y: 2015, c: '#e07a3e', group: 'Sequel trilogy' },
    9: { n: 'RO', title: 'Rogue One', y: 2016, c: '#8fb0a0', group: 'Standalone films' },
    10: { n: 'VIII', title: 'The Last Jedi', y: 2017, c: '#c8404a', ink: '#fff', group: 'Sequel trilogy' },
    11: { n: 'Solo', title: 'Solo', y: 2018, c: '#c9a070', group: 'Standalone films' },
    12: { n: 'IX', title: 'The Rise of Skywalker', y: 2019, c: '#9a7ad8', ink: '#fff', group: 'Sequel trilogy' },
    13: { n: 'M&G', title: 'The Mandalorian and Grogu', y: 2026, c: '#b8c0c8', group: 'Standalone films' },
  };
  /* the four standalone films: picked on their own, never unlocked by (or unlocking) another film */
  const STANDALONE = [7, 9, 11, 13];
  const SOLO = new Set(STANDALONE);
  /* can film `other` be shown while film `first` is hidden? Saga films are cumulative from A New Hope (always shown),
     standalone films independent. */
  const canLack = (first, other) => other !== first && (SOLO.has(first) || (SOLO.has(other) && first !== 1));
  /* historical position of the main action (research §1, addendum §1); attributed, never a gate */
  const STORY_YEAR = {
    1: 'Yavin epoch (0 BBY / 0 ABY)',
    2: 'about 3 ABY',
    3: 'about 4 ABY',
    4: '32 BBY',
    5: '22 BBY',
    6: '19 BBY',
    8: 'about 34 ABY',
    10: 'about 34 ABY, after VII',
    12: 'about 35 ABY',
  };

  /* ---------- official grid cells (research §2 tables; letters run across, numbers down) ---------- */
  const CELL = {
    alderaan: ['M-10', 'Core Worlds'],
    bespin: ['K-18', 'Outer Rim Territories'],
    dagobah: ['M-19', 'Outer Rim Territories'],
    dantooine: ['L-4', 'Outer Rim Territories'],
    'endor-moon': ['H-16', 'Outer Rim Territories (Endor system)'],
    hoth: ['K-18', 'Outer Rim Territories'],
    tatooine: ['R-16', 'Outer Rim Territories'],
    yavin: ['P-6', 'Outer Rim Territories'],
    naboo: ['O-17', 'Mid Rim'],
    coruscant: ['L-9', 'Core Worlds'],
    kamino: ['S-15', 'beyond the Outer Rim (2015 atlas row only)'],
    utapau: ['N-19', 'Outer Rim'],
    kashyyyk: ['P-9', 'Mid Rim'],
    mustafar: ['L-19', 'Outer Rim'],
    'polis-massa-outpost': ['K-20', 'Outer Rim'],
    mygeeto: ['K-5', 'Outer Rim'],
    felucia: ['R-6', 'Outer Rim'],
    'cato-neimoidia': ['N-11', 'Colonies'],
    saleucami: ['S-8', 'Outer Rim'],
    jakku: ['I-13', 'Inner Rim'],
    takodana: ['J-16', 'Mid Rim'],
    dqar: ['O-17', 'Outer Rim'],
    'hosnian-prime': ['M-12', 'Core Worlds'],
    'ahch-to': ['F-13', 'Unknown Regions'],
    starkiller: ['G-7', 'Unknown Regions (indexed as Ilum)'],
    cantonica: ['S-4', 'Corporate Sector, Outer Rim'],
    crait: ['N-17', 'Outer Rim'],
    'ajan-kloss': ['L-5', 'Outer Rim'],
    pasaana: ['O-13', 'Expansion Region'],
    kijimi: ['R-8', 'Mid Rim'],
    exegol: ['F-7', 'Unknown Regions'],
    lahmu: ['L-3', 'Raioballo sector, Outer Rim'],
    'ring-kafrene': ['J-15', 'Thand sector, Expansion Region'],
    wobani: ['R-8', 'Bryx sector, Mid Rim'],
    jedha: ['H-10', 'Terrabe sector, Mid Rim'],
    eadu: ['U-10', 'Bheriz sector, Outer Rim'],
    scarif: ['S-15', 'Abrion sector, Outer Rim'],
    christophsis: ['Q-16', 'Savareen sector, Outer Rim'],
    teth: ['U-12', 'Baxel sector, Outer Rim'],
    corellia: ['M-11', 'Core Worlds'],
    mimban: ['O-12', 'Circarpous system (secondary identification)'],
    vandor: ['P-14', 'Mid Rim'],
    kessel: ['T-10', 'Outer Rim'],
    savareen: ['Q-16', 'Outer Rim'],
    'numidian-prime': ['L-7', 'Mid Rim'],
    /* addendum Q3 (Disney-hosted Star Systems of the Galaxy appendix): three of the four 2026 requests */
    adelphi: ['P-17', 'Kibilini sector, Outer Rim Territories'],
    'nal-hutta': ['S-12', 'Hutt Space'],
    nevarro: ['K-20', 'Dalicron sector, Outer Rim Territories'],
  };
  /* bodies placed beside another gridded body instead of in a cell of their own */
  const BESIDE = {
    'yavin-4': ['yavin', 0.35, 'Moon of the gas giant Yavin'],
    'kef-bir': ['endor-moon', 0.35, 'Moon in the Endor system'],
    geonosis: ['tatooine', 0.12, 'In Tatooine’s grid cell, less than a parsec away'],
  };
  /* stable hash -> offset inside a 5-kly cell (sources give no within-cell position) */
  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return (h >>> 0) / 4294967296;
  }
  function cellMap(id, cell) {
    const col = cell.charCodeAt(0) - 65; // A = 0
    const row = parseInt(cell.slice(2), 10);
    const jx = (hash(id + 'x') - 0.5) * 3.2;
    const jy = (hash(id + 'y') - 0.5) * 3.2;
    return [+((col - 11.5) * 5 + jx).toFixed(2), +((row - 10.5) * 5 + jy).toFixed(2)];
  }

  /* ---------- surface look per world (generated interpretations, research §1 palette note) ---------- */
  const PAL = {
    desert: ['#3a2a18', '#5a4226', '#c9a066', '#dcb87a', '#a8784a', '#f2e0bc'],
    paleDesert: ['#40382c', '#60564a', '#c8beac', '#ddd4c4', '#a89c88', '#f4efe6'],
    redDesert: ['#3a1e14', '#5a2e1e', '#b8643c', '#c87a4c', '#8a4a2c', '#e8b490'],
    ice: ['#1c2c40', '#3a5a78', '#c8d8e8', '#dfe8f2', '#a8bccc', '#ffffff'],
    forest: ['#10283a', '#1e4a5a', '#2e5a2a', '#3e7234', '#4a5a3a', '#c8ccc0'],
    jungle: ['#10302a', '#1e5a4a', '#2a6a2a', '#4a8a2e', '#3a5a2a', '#9ab08a'],
    swamp: ['#1a2a22', '#2a3a2e', '#3a4a2e', '#4a5a36', '#2e3a28', '#7a8a6a'],
    terran: ['#12304a', '#2a5a7a', '#4a7a3a', '#6a9048', '#7a7058', '#eeeeea'],
    ocean: ['#0a2a44', '#1e5a7a', '#4a6a5a', '#6a8a6a', '#7a7a6a', '#e0e8ec'],
    city: ['#141a24', '#242c3a', '#5a5a66', '#6e6e78', '#8a8a92', '#c8c8d0'],
    lava: ['#1a0a06', '#3a120a', '#2a2220', '#3a2c28', '#5a3a30', '#8a5a48'],
    barren: ['#2a2622', '#3a342e', '#7a7064', '#8a8072', '#5e564c', '#c8c0b4'],
    dark: ['#0e0c12', '#1a1820', '#3a3640', '#4a4450', '#2a2630', '#8a8494'],
    crystal: ['#1a2a3a', '#2a4a66', '#8aa8c8', '#a8c4dc', '#6a86a8', '#eef6ff'],
    mud: ['#2a2218', '#3a3020', '#5a4a30', '#6a5a3a', '#4a3e2a', '#9a8a6a'],
  };
  const LOOK = {
    tatooine: { type: 'desert', pal: PAL.desert, sea: 0, clouds: 0.03, atmo: '#f0c890', star: '#ffe8b0' },
    alderaan: { type: 'terran', pal: PAL.terran, sea: 0.5, clouds: 0.4, atmo: '#7ab0ff' },
    dantooine: { type: 'terran', pal: PAL.terran, sea: 0.3, clouds: 0.25, moist: -0.2 },
    yavin: { type: 'gas', pal: ['#3a2a1e', '#8a5a2e', '#c8884a', '#e0b07a', '#a86a3a', '#f2d8b0'], atmo: '#e8a868' },
    'yavin-4': { type: 'forest', pal: PAL.forest, sea: 0.25, clouds: 0.35 },
    hoth: { type: 'ice', pal: PAL.ice, sea: 0.1, clouds: 0.3, atmo: '#bcd8ff', ice: 0 },
    dagobah: { type: 'toxic', pal: PAL.swamp, sea: 0.45, clouds: 0.6, cloudCol: '#a8b0a0', atmo: '#9ab08a' },
    bespin: { type: 'gas', pal: ['#3a2418', '#8a4a2e', '#d08050', '#e8b080', '#c06a4a', '#f8e0c0'], atmo: '#ffb070' },
    'endor-moon': { type: 'forest', pal: PAL.forest, sea: 0.3, clouds: 0.3 },
    naboo: { type: 'terran', pal: PAL.terran, sea: 0.45, clouds: 0.35, moist: 0.2 },
    coruscant: { type: 'city', pal: PAL.city, sea: 0.08, lights: 1, atmo: '#8ab4ff' },
    kamino: { type: 'ocean', pal: PAL.ocean, sea: 0.92, clouds: 0.7, cloudCol: '#c8d0d8' },
    geonosis: { type: 'desert', pal: PAL.redDesert, sea: 0, atmo: '#e89a6a' },
    utapau: { type: 'barren', pal: PAL.barren, sea: 0.05, atmo: '#d8c8a8' },
    kashyyyk: { type: 'forest', pal: PAL.jungle, sea: 0.35, clouds: 0.4 },
    mygeeto: { type: 'ice', pal: PAL.crystal, sea: 0.05, clouds: 0.2, ice: 0 },
    felucia: { type: 'forest', pal: PAL.jungle, sea: 0.2, clouds: 0.3, moist: 0.4 },
    'cato-neimoidia': { type: 'terran', pal: PAL.terran, sea: 0.4, clouds: 0.35 },
    saleucami: { type: 'barren', pal: PAL.barren, sea: 0.1, atmo: '#c8b89a' },
    mustafar: { type: 'lava', pal: PAL.lava, sea: 0.2, atmo: '#ff6a2a', lava: '#ff5a1a' },
    'polis-massa-outpost': { type: 'barren', pal: PAL.barren, sea: 0, atmoK: 0 },
    jakku: { type: 'desert', pal: PAL.desert, sea: 0, clouds: 0.02, atmo: '#f0c890' },
    takodana: { type: 'forest', pal: PAL.forest, sea: 0.4, clouds: 0.35 },
    dqar: { type: 'forest', pal: PAL.forest, sea: 0.3, clouds: 0.3 },
    'hosnian-prime': { type: 'city', pal: PAL.city, sea: 0.3, lights: 0.9 },
    'ahch-to': { type: 'ocean', pal: PAL.ocean, sea: 0.86, clouds: 0.45 },
    starkiller: { type: 'ice', pal: PAL.ice, sea: 0.05, clouds: 0.2, ice: 0, atmo: '#c8a0ff' },
    cantonica: { type: 'desert', pal: PAL.desert, sea: 0.15, lights: 0.3 },
    crait: { type: 'desert', pal: PAL.paleDesert, sea: 0, atmo: '#f0d0d0' },
    'ajan-kloss': { type: 'forest', pal: PAL.jungle, sea: 0.3, clouds: 0.4 },
    pasaana: { type: 'desert', pal: PAL.desert, sea: 0, atmo: '#f0c070' },
    kijimi: { type: 'ice', pal: PAL.ice, sea: 0.1, clouds: 0.4, ice: 30, lights: 0.3 },
    exegol: { type: 'barren', pal: PAL.dark, sea: 0, clouds: 0.5, cloudCol: '#5a5a70', atmo: '#7a8aff', atmoK: 0.6 },
    'kef-bir': { type: 'ocean', pal: PAL.ocean, sea: 0.8, clouds: 0.4 },
    lahmu: { type: 'terran', pal: PAL.terran, sea: 0.25, clouds: 0.3, moist: -0.3 },
    'ring-kafrene': { type: 'barren', pal: PAL.barren, sea: 0, atmoK: 0, lights: 0.4 },
    wobani: { type: 'barren', pal: PAL.mud, sea: 0.1, clouds: 0.4, cloudCol: '#a8a090' },
    jedha: { type: 'desert', pal: PAL.paleDesert, sea: 0, atmo: '#d8d0c0' },
    eadu: { type: 'barren', pal: PAL.barren, sea: 0.15, clouds: 0.8, cloudCol: '#8a909a' },
    scarif: { type: 'archipelago', pal: PAL.ocean, sea: 0.75, clouds: 0.25, atmo: '#7ad0ff' },
    christophsis: { type: 'ice', pal: PAL.crystal, sea: 0.1, clouds: 0.2 },
    teth: { type: 'forest', pal: PAL.jungle, sea: 0.25, clouds: 0.4, rough: 0.9 },
    corellia: { type: 'city', pal: PAL.city, sea: 0.4, lights: 0.8 },
    mimban: { type: 'toxic', pal: PAL.mud, sea: 0.2, clouds: 0.6, cloudCol: '#9a9488' },
    vandor: { type: 'ice', pal: PAL.ice, sea: 0.2, ice: 40, rough: 1 },
    kessel: { type: 'barren', pal: PAL.barren, sea: 0, atmo: '#9ac0ff' },
    savareen: { type: 'desert', pal: PAL.desert, sea: 0.35 },
    'numidian-prime': { type: 'forest', pal: PAL.jungle, sea: 0.4, clouds: 0.4 },
    'nal-hutta': { type: 'toxic', pal: PAL.swamp, sea: 0.4, clouds: 0.5, cloudCol: '#a0a890' },
    nevarro: { type: 'barren', pal: PAL.barren, sea: 0.1, clouds: 0.2 },
    adelphi: { type: 'terran', pal: PAL.terran, sea: 0.35, clouds: 0.3 },
  };
  /* Ships, stations and vehicles: reference cards. Some have one stated scene position (research §3), used only
     to anchor that scene's Chronicle entry; the rest belong to "In transit". The Executor moves between Hoth,
     Bespin and Endor, so its scenes take their place from EVENT_AT below instead. */
  const SCENE_AT = {
    'tantive-iv': 'tatooine',
    khetanna: 'tatooine',
    'death-star-2': 'endor-moon',
    'home-one': 'endor-moon',
    'naboo-parley-ship': 'naboo',
    'naboo-control-ship': 'naboo',
    'invisible-hand': 'coruscant',
    finalizer: 'jakku',
    fulminatrix: 'dqar',
    'kijimi-destroyer': 'kijimi',
    'scarif-gate': 'scarif',
    profundity: 'scarif',
    'hoth-asteroids': 'hoth',
  };
  const CRAFT = new Set(
    'tantive-iv death-star-1 detention-level station-compactor executor medical-frigate khetanna death-star-2 home-one naboo-parley-ship naboo-control-ship invisible-hand finalizer eravana raddus fulminatrix supremacy kijimi-destroyer scarif-gate profundity first-light'.split(
      ' ',
    ),
  );
  /* places on a gridded world (research §3 "parent" column, walked to the nearest gridded body) */
  const ON = {
    'lars-farm': 'tatooine', jundland: 'tatooine', 'ben-home': 'tatooine', 'mos-eisley': 'tatooine',
    'mos-eisley-cantina': 'tatooine', 'docking-bay-94': 'tatooine', 'base-one': 'yavin-4',
    'echo-base': 'hoth', 'hoth-asteroids': 'hoth', 'yoda-hut': 'dagobah', 'dagobah-cave': 'dagobah',
    'cloud-city': 'bespin', 'bespin-carbon-chamber': 'bespin', 'jabba-palace': 'tatooine', carkoon: 'tatooine',
    'bright-tree': 'endor-moon', 'endor-shield': 'endor-moon', theed: 'naboo', 'naboo-reactor': 'naboo',
    'otoh-gunga': 'naboo', 'theed-palace': 'naboo', 'gungan-sacred-place': 'naboo', 'mos-espa': 'tatooine',
    'mos-espa-arena': 'tatooine', 'senate-rotunda': 'coruscant', 'jedi-temple': 'coruscant',
    'outlander-club': 'coruscant', 'dexs-diner': 'coruscant', 'tipoca-city': 'kamino',
    'tusken-camp-shmi': 'tatooine', 'geonosis-factory': 'geonosis', 'geonosis-arena': 'geonosis',
    'dooku-geonosis-hangar': 'geonosis', kachirho: 'kashyyyk', tuanul: 'jakku', niima: 'jakku',
    'maz-castle': 'takodana', 'canto-bight': 'cantonica', 'canto-casino': 'cantonica', 'canto-jail': 'cantonica',
    'crait-base': 'crait', 'corvax-fen': 'mustafar', 'sith-citadel': 'exegol', 'kijimi-city': 'kijimi',
    'throne-room-wreck': 'kef-bir', 'jedha-holy-city': 'jedha', cadera: 'jedha', 'scarif-citadel': 'scarif',
    'vader-fortress': 'mustafar', 'teth-monastery': 'teth', 'ziro-palace': 'coruscant',
    'coronet-spaceport': 'corellia', 'fort-ypso-lodge': 'vandor', 'pnakotic-refinery': 'savareen',
    'adelphi-base': 'adelphi', 'nevarro-homestead': 'nevarro', 'nal-hutta-palace': 'nal-hutta',
  };
  /* 2026 places with no grid cell (addendum Q3: Shakari's cell and orbital parent stay unknown; the mountain base's
     world is unnamed), so reference cards only */
  const UNPLOTTED = new Set(['barro-base', 'shakari', 'shakari-pits']);
  /* addendum §3 and Q3: Nevarro (parent of the homestead) and Adelphi (the world hosting the base), first safe
     display in the 2026 film */
  const ADD_PLACES = [
    {
      id: 'nevarro',
      b: 13,
      name: 'Nevarro',
      kind: 'world',
      parent: '',
      desc: 'World where Din and Grogu keep their homestead. Rotta’s departure and the Anzellan pursuit start from this world; no source makes the homestead the exact launch point of either craft.',
    },
    {
      id: 'adelphi',
      b: 13,
      name: 'Adelphi',
      kind: 'world',
      parent: '',
      desc: 'World that hosts the New Republic’s Adelphi Base, where Din and Grogu meet Ward. The base has its own card.',
    },
  ];

  const places = D.places.concat(ADD_PLACES);
  const PLACE = {};
  places.forEach((p) => (PLACE[p.id] = p));
  const gridded = (id) => !!(CELL[id] || BESIDE[id]);
  function anchorOf(id) {
    if (gridded(id)) return id;
    if (ON[id]) return ON[id];
    if (SCENE_AT[id]) return SCENE_AT[id];
    if (CRAFT.has(id)) return 'transit';
    if (UNPLOTTED.has(id)) return 'unplotted';
    return null;
  }

  /* ---------- explicit scene places for events (audit SW-B03) ----------
     An event's `at` list mixes the scene with places only named or used as endpoints. Every event with more than
     one anchor gets its map world and reference card here, chosen from the role each place plays in the scene;
     places that are only mentioned stay in the text. Single-anchor events take the anchor of their one place. */
  const EVENT_AT = {
    boarding: ['tatooine', 'tantive-iv'], // the capture is above Tatooine
    'port-pursuit': ['tatooine', 'docking-bay-94'],
    'base-interrogation': ['alderaan', 'death-star-1'], // aboard the station at the Alderaan encounter; Dantooine is only named
    'alderaan-destroyed': ['alderaan', 'death-star-1'],
    'plans-delivered': ['yavin-4', 'base-one'],
    'battle-of-yavin': ['yavin-4', 'death-star-1'], // the attack on the station over the moon
    evacuation: ['hoth', 'echo-base'],
    'skiff-escape': ['tatooine', 'carkoon'],
    'fleet-trap': ['endor-moon', 'home-one'],
    'executor-loss': ['endor-moon', 'executor'], // the Endor battle, not Hoth where the ship was first seen
    'core-passage': ['naboo', null], // the planet's flooded core between Otoh Gunga and Theed
    'royal-escape': ['naboo', null], // the blockade run; Tatooine is the forced destination
    'boonta-wager': ['tatooine', 'mos-espa-arena'],
    'council-hearing': ['coruscant', 'jedi-temple'],
    'zam-pursuit': ['coruscant', 'outlander-club'],
    'fett-flight': ['kamino', null], // the escape from Kamino; Geonosis is the pursuit's destination
    'shmi-search': ['tatooine', 'tusken-camp-shmi'], // Shmi dies at the camp; the farm is the lead and the burial
    'relief-at-geonosis': ['geonosis', 'geonosis-arena'],
    'chancellor-rescue': ['coruscant', 'invisible-hand'],
    'twins-separated': ['alderaan', 'lars-farm'], // two destinations: Alderaan on the map, the farm as a card
    'tie-escape': ['jakku', 'finalizer'],
    'falcon-escape': ['jakku', 'niima'],
    'hosnian-destruction': ['starkiller', null], // the weapon fires from Starkiller Base; Hosnian Prime is its target
    'raid-on-takodana': ['takodana', 'maz-castle'],
    'starkiller-strike': ['starkiller', null], // the attack is at the base; D'Qar is where the fighters launch
    'dqar-rearguard': ['dqar', 'fulminatrix'],
    'codebreaker-search': ['cantonica', 'canto-casino'],
    'canto-escape': ['cantonica', 'canto-jail'],
    'transport-evacuation': ['transit', 'raddus'], // boarding and losses in the moving fleet; Crait is the destination
    'holdo-collision': ['transit', 'raddus'],
    'crait-defense': ['crait', 'crait-base'],
    'crait-projection': ['crait', null], // the projection faces Kylo on Crait; Luke stays on Ahch-To
    'falcon-rescue': ['crait', 'crait-base'],
    'exegol-path': ['exegol', null], // Rey's arrival; Ahch-To is the departure
    'jedha-test': ['jedha', 'jedha-holy-city'],
    'krennic-summons': ['mustafar', 'vader-fortress'],
    'scarif-entry': ['scarif', 'scarif-gate'],
    'scarif-uplink': ['scarif', 'scarif-citadel'],
    'scarif-strike': ['scarif', null], // the station fires on the planet where Jyn and Cassian are
    'plans-to-leia': ['scarif', 'profundity'],
    'teth-ascent': ['teth', 'teth-monastery'],
    'teth-escape': ['teth', 'teth-monastery'],
    'padme-investigates': ['coruscant', 'ziro-palace'],
    'vos-proposal': ['vandor', 'first-light'],
    'vos-falls': ['savareen', 'first-light'],
  };

  /* later facts on a first-film card, each behind its own film (audit SW-B01; texts from the event rows) */
  const LATER = {
    'leia-organa': [[3, 'On Endor Luke tells her that they are siblings.']],
    'luke-skywalker': [
      [2, 'On Cloud City Vader claims to be his father.'],
      [3, 'Yoda confirms Vader’s paternity, and Obi-Wan identifies Leia as Luke’s sister.'],
    ],
    vader: [
      [2, 'On Cloud City he claims to be Luke’s father.'],
      [6, 'Revenge of the Sith shows Anakin Skywalker becoming Darth Vader.'],
    ],
    'the-force': [
      [2, 'On Dagobah Luke fights a spectral Vader in a vision inside the dark-side cave.'],
      [10, 'Luke projects an image of himself from Ahch-To to face Kylo on Crait.'],
    ],
    rey: [[12, 'She learns her family’s connection to Palpatine and later gives her name as Skywalker.']],
    executor: [[3, 'In the battle at Endor it loses control and crashes into the second Death Star.']],
  };

  /* ---------- worlds ---------- */
  const GROUP_OF = (p) => (SOLO.has(p.b) ? 'sa' : p.b <= 3 ? 'ot' : p.b <= 6 ? 'pt' : 'st');
  function childList(wid) {
    return places.filter((p) => ON[p.id] === wid).map((p) => p.id);
  }
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  /* a neutral line for a world or card reached through another film than its first one (addendum Q1: a shared
     place name and the selected film's own account, which is its Chronicle) */
  const neutral = (p) => cap(p.kind) + (p.parent ? ', ' + p.parent : '') + '. Its scenes in the films you have picked are in the Chronicle.';
  const worlds = places
    .filter((p) => gridded(p.id))
    .map((p) => {
      const L = LOOK[p.id] || { type: 'barren', pal: PAL.barren };
      const gfx = Object.assign({ freq: 1.6, rough: 0.6, sw: L.pal[3] }, L);
      delete gfx.star;
      const w = {
        id: p.id,
        name: p.name,
        group: GROUP_OF(p),
        books: [p.b],
        first: p.b,
        status: cap(p.kind),
        blurb: p.desc,
        est: true,
        gfx,
      };
      if (L.star) w.star = { col: L.star };
      if (CELL[p.id]) {
        w.map = cellMap(p.id, CELL[p.id][0]);
        w.facts = [
          ['Grid cell', CELL[p.id][0] + ' (official systems appendix)'],
          ['Region', CELL[p.id][1]],
        ];
        w.distText = 'Grid ' + CELL[p.id][0] + ' · position inside the 5,000-light-year cell is schematic';
      } else {
        const [of, spread, note] = BESIDE[p.id];
        w.at = { of, spread };
        w.facts = [['Placement', note]];
        w.distText = note + ' · schematic';
      }
      if (p.parent) w.facts.push(['Parent', p.parent]);
      const kids = childList(p.id);
      if (kids.length) w.refPlaces = 'sites';
      if (['tatooine', 'coruscant', 'naboo', 'yavin-4', 'hoth', 'endor-moon', 'jakku', 'scarif', 'exegol'].includes(p.id)) w.major = true;
      return w;
    });
  const WORLD = {};
  worlds.forEach((w) => (WORLD[w.id] = w));
  /* where each world is used again in later films: badges, and the films through which it can be reached */
  function addBook(wid, b) {
    const w = WORLD[wid];
    if (w && !w.books.includes(b)) w.books.push(b);
  }
  /* two shelves for things without a map point, kept above the disc so they never read as positions */
  worlds.push(
    {
      id: 'transit',
      name: 'Ships and stations in transit',
      group: 'off',
      books: [1],
      first: 1,
      status: 'Mobile · no fixed position',
      blurb:
        'Battle stations, flagships and freighters move between systems. The sources place them only at named encounters, so they have no map point. Their scenes are listed here; each ship has a reference card.',
      pos3: [540, 0, 240],
      noSurface: true,
      craft: true,
      distText: 'Mobile: no fixed position (this marker is a shelf, not a location)',
      refPlaces: 'ships',
      gfx: { type: 'barren', pal: PAL.dark, atmoK: 0 },
    },
    {
      id: 'unplotted',
      name: 'Places without a grid cell',
      group: 'off',
      books: [13],
      first: 13,
      status: 'No sourced map position',
      blurb:
        'Shakari has no row in either official systems appendix, and its orbital parent is unverified. The mountain base stands on an unnamed snowy world. Both stay reference cards until a map source is found; Adelphi, Nal Hutta and Nevarro now have grid cells.',
      pos3: [560, 0, 320],
      noSurface: true,
      distText: 'No sourced position (this marker is a shelf, not a location)',
      refPlaces: 'sites',
      gfx: { type: 'barren', pal: PAL.dark, atmoK: 0 },
    },
  );
  WORLD.transit = worlds[worlds.length - 2];
  WORLD.unplotted = worlds[worlds.length - 1];

  /* ---------- events (research §4) ---------- */
  const SMALL = new Set(['of', 'the', 'and', 'to', 'at', 'on', 'in', 'a', 'from', 'for', 'with']);
  const NAMES = { dqar: 'D’Qar', 'ahch-to': 'Ahch-To', tie: 'TIE', bb8: 'BB-8', r2: 'R2-D2', nass: 'Nass', padme: 'Padmé' };
  function title(id) {
    return id
      .split('-')
      .map((w, i) => NAMES[w] || (i && SMALL.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
      .join(' ');
  }
  /* films through which each reference card is reached (its own film, plus scenes that point at it) */
  const CARD_BOOKS = {};
  const cardBook = (id, b) => {
    const l = (CARD_BOOKS[id] = CARD_BOOKS[id] || [PLACE[id].b]);
    if (!l.includes(b)) l.push(b);
  };
  const events = [];
  D.events.forEach((e) => {
    const ids = e.at.filter((x) => PLACE[x]);
    let world;
    let ref;
    if (EVENT_AT[e.id]) [world, ref] = EVENT_AT[e.id];
    else {
      world = anchorOf(ids[0]) || 'transit';
      ref = gridded(ids[0]) ? null : ids[0];
    }
    const ev = { id: e.id, book: e.b, world, title: title(e.id), text: e.text, scene: ref || world };
    if (ref) {
      ev.ref = 'p-' + ref;
      cardBook(ref, e.b);
    }
    events.push(ev);
    if (world !== 'transit' && world !== 'unplotted') addBook(world, e.b);
  });

  /* ---------- journeys (research §5 + addendum §5 traveller corrections) ---------- */
  const WHO_FIX = {
    'luke-to-bespin': 'Luke, with R2-D2 aboard his X-wing (addendum: R2-D2 rejoins the escaping party after they separate)',
    'rey-finds-luke': 'Rey and Chewbacca, with R2-D2 aboard the Falcon',
    'canto-mission': 'Finn and Rose, with BB-8 (DJ joins en route; no evidenced onward leg with the pair to Crait)',
    'clone-wars-rescue': 'Anakin and Ahsoka; Rotta and R2-D2 join for the escape from Teth aboard the Twilight',
  };
  const NOTE_FIX = {
    'zeb-palace-pickup': ' The named pickup rests on a scene recap; a second account confirms the rescue but not the pilot.',
    'rotta-tanker-departure': ' The destination stays unknown.',
  };
  /* map lines (audit SW-B05): stops keep their order; a stop without a map point breaks the line instead of being
     skipped, and the card names it. Consecutive stops at one map point (a world, its orbit or a ship there) merge into one point. */
  const located = (s) => {
    const a = s && anchorOf(s);
    return a && a !== 'transit' && a !== 'unplotted' ? a : null;
  };
  const slug = (s) => s.toLowerCase().replace(/\s+/g, '-');
  const stopName = (s, raw) => (s ? PLACE[s].name : '“' + raw + '”');
  const joinNames = (l) => (l.length < 2 ? l[0] : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);
  function routeOf(j) {
    const raw = j.route.split('→').map((s) => s.trim());
    const stops = raw.map((s) => s.replace(/\s*\(.*\)$/, '')).map((s) => (PLACE[s] ? s : PLACE[slug(s)] ? slug(s) : null));
    const segs = [];
    const gaps = [];
    const worldsOn = new Set();
    let seg = [];
    stops.forEach((s, i) => {
      const a = located(s);
      if (a) {
        worldsOn.add(a);
        if (seg[seg.length - 1] !== a) seg.push(a);
        return;
      }
      gaps.push(stopName(s, raw[i]));
      if (seg.length) segs.push(seg);
      seg = [];
    });
    if (seg.length) segs.push(seg);
    const lines = segs.filter((x) => x.length >= 2);
    let note;
    if (lines.length && gaps.length)
      note = ' Map line: drawn only between stops with a map point; ' + joinNames(gaps) + (gaps.length > 1 ? ' have' : ' has') + ' none.';
    else if (lines.length) note = '';
    else if (!gaps.length)
      /* one map point covers the whole system: surface, orbit and ships alike (audit SW-B05-R1) */
      note = ' No intersystem line. These stops share the ' + PLACE[[...worldsOn][0]].name + ' map point.';
    else note = ' No map line: ' + joinNames(gaps) + (gaps.length > 1 ? ' have' : ' has') + ' no map point.';
    return { raw, lines, gaps, note, local: !gaps.length && worldsOn.size === 1 };
  }
  const links = [];
  const ROUTES = {};
  const journeyCards = D.journeys.map((j) => {
    const r = (ROUTES[j.id] = routeOf(j));
    r.lines.forEach((path, k) => {
      links.push({ id: 'j-' + j.id + (k ? '-' + (k + 1) : ''), path, book: j.b, label: j.who });
      path.forEach((wid) => addBook(wid, j.b));
    });
    const route = r.raw
      .map((s) => {
        const k = s.replace(/\s*\(.*\)$/, '');
        const q = (s.match(/\((.*)\)/) || [])[1];
        return (PLACE[k] ? PLACE[k].name : s) + (PLACE[k] && q ? ' (' + q + ')' : '');
      })
      .join(' → ');
    return {
      id: 'j-' + j.id,
      key: j.id,
      name: title(j.id),
      role: WHO_FIX[j.id] || j.who,
      first: j.b,
      books: [j.b],
      desc: route + '. ' + j.text + (NOTE_FIX[j.id] || '') + r.note,
    };
  });

  /* worlds reached through a film other than their first get a neutral base text; the first film's text is an era
     (engine: eras apply once their film is shown, PACK_FORMAT 6.2) */
  worlds.forEach((w) => {
    const p = PLACE[w.id];
    if (!p || !w.books.some((b) => canLack(w.first, b))) return;
    w.blurb = neutral(p);
    w.eras = { [w.first]: { blurb: p.desc } };
  });

  /* ---------- codex ---------- */
  const card = (p) => {
    const books = CARD_BOOKS[p.id] || [p.b];
    const c = { id: 'p-' + p.id, key: p.id, name: p.name, role: [p.kind, p.parent].filter(Boolean).join(' · '), first: p.b, books, desc: p.desc };
    if (books.some((b) => canLack(p.b, b))) {
      c.desc = neutral(p);
      c.eras = { [p.b]: { desc: p.desc } };
    }
    if (LATER[p.id]) c.more = LATER[p.id];
    return c;
  };
  const siteCards = places.filter((p) => !gridded(p.id) && !CRAFT.has(p.id)).map(card);
  const shipCards = places.filter((p) => CRAFT.has(p.id)).map(card);
  const NAME_FIX = {
    'rebel-alliance': 'Rebel Alliance', 'leia-organa': 'Leia Organa', 'r2-d2': 'R2-D2', 'millennium-falcon': 'Millennium Falcon',
    tarkin: 'Tarkin', yoda: 'Yoda', 'lando-calrissian': 'Lando Calrissian', 'rebel-transport': 'Rebel transport',
    snowspeeder: 'Snowspeeder', sarlacc: 'Sarlacc', wicket: 'Wicket',
  };
  const people = D.codex.map((c) => {
    const x = { id: 'c-' + c.id, key: c.id, name: c.name || NAME_FIX[c.id] || title(c.id), role: c.role || undefined, first: c.b, books: [c.b], desc: c.text };
    if (LATER[c.id]) x.more = LATER[c.id];
    return x;
  });

  const groupsMeta = [
    { id: 'ot', name: 'Worlds first seen in the original trilogy', chip: { border: 'rgba(232,176,74,.55)', color: '#e8b04a' } },
    { id: 'pt', name: 'Worlds first seen in the prequel trilogy', chip: { border: 'rgba(217,195,106,.5)', color: '#d9c36a' } },
    { id: 'st', name: 'Worlds first seen in the sequel trilogy', chip: { border: 'rgba(224,122,62,.55)', color: '#e07a3e' } },
    { id: 'sa', name: 'Worlds first seen in the standalone films', chip: { border: 'rgba(159,180,200,.55)', color: '#9fb4c8' } },
    { id: 'off', name: 'Without a map point', chip: { border: 'rgba(184,192,200,.5)', color: '#c8d0d8' } },
  ];

  return {
    id: 'star-wars',
    meta: {
      title: 'The Star Wars Atlas',
      series: 'Star Wars',
      author: 'Lucasfilm',
      years: '1977–2026',
      tagline: 'A galaxy far, far away, <b>film by film</b>',
      splash: 'Thirteen films, one galaxy: follow the worlds in the order you watched them.',
      credits: 'Fan-made atlas of the thirteen released Star Wars films.',
      publisher: 'Lucasfilm Ltd.',
      notice:
        'Unofficial fan project for personal, non-commercial use. Star Wars and related names are the property of Lucasfilm Ltd. Map positions are schematic: each world sits somewhere inside its official grid cell, not at a surveyed point, and routes join endpoints rather than plotted lanes.',
      srcnote:
        'Built from a cited research packet (Lucasfilm Databank and film pages, the official systems appendices and licensed reference books). Descriptions are our own paraphrases. Television series, books and games are not included yet.',
      canvasLabel: 'A 3D schematic map of the worlds of the Star Wars films',
    },
    theme: {
      void: '#050506', deep: '#0e0d0c', panel: 'rgba(16,15,13,.88)',
      accent: '#d89a3a', accentHi: '#f2c46a', accentLo: '#6a4a1c',
      chrome: '#ece4d4', ember: '#e0703a', amber: '#f2b04a',
      text: '#e6e0d4', muted: '#a49a88', faint: '#6c6458',
      line: 'rgba(242,196,106,.16)', lineStrong: 'rgba(242,196,106,.46)',
      chromeGrad: 'linear-gradient(180deg,#fff4da 0%,#f2c46a 45%,#9a6a26 70%,#f6dca4 100%)',
      chromeStops: [[0, '#fff4da'], [0.45, '#f2c46a'], [0.68, '#9a6a26'], [1, '#f6dca4']],
      panelRgb: '24,22,19', panelRgb2: '9,8,7', insetRgb: '255,232,190', btnRgb: '16,15,13',
      ink: '#0e0b06', glowRgb: '240,170,70', hiRgb: '216,154,58', swRgb: '242,196,106', pipRgb: '242,190,110',
      shadeRgb: '9,8,7', tip1: '#1e1a14', tip2: '#0a0908', voidRgb: '5,5,6', codexRgb: '3,3,3',
      splashGlow: '#241a0c', selRing: '#f2c46a', hoverRing: '#ece4d4',
      /* original drawing: a ringed planet crossed by a route line (no Lucasfilm marks) */
      sigil:
        '<g fill="none" stroke="url(#cg)" stroke-linecap="round"><circle cx="24" cy="24" r="9" stroke-width="1.6"/><ellipse cx="24" cy="24" rx="18" ry="5.5" stroke-width="1.1" transform="rotate(-18 24 24)"/><path d="M5 38 L43 10" stroke-width=".9" stroke-dasharray="2 3"/></g>',
    },
    books: BOOKS,
    spoilers: { mode: 'cumulative', start: 1, all: false, independent: STANDALONE },
    ui: {
      bookLabel: 'Watched through',
      booksAria: 'The last numbered Star Wars film you have watched, in release order',
      alsoLabel: 'Also watched',
      alsoAria: 'Standalone films you have also watched; each one counts only on its own',
      alsoNote: 'each standalone film counts only when picked under Also watched',
      alsoLocked: 'Hidden unless picked under Also watched',
      bookPicker: true,
      indexTitle: 'Worlds of the films',
      homeButton: 'Home',
      homeAction: 'Fly to the film worlds',
      homeCrumb: 'Film worlds',
      galaxyCrumb: 'The galaxy',
      go: { id: 'tatooine', label: 'Go to Tatooine' },
      chronTitle: 'THE CHRONICLE',
      codexTitle: 'CODEX',
      refPlacesTitle: 'Places without a map point',
      refPlacesNote: 'Cities, bases, buildings and ships have no sourced coordinates, so they are reference cards rather than pins.',
      hints: {
        galaxy: 'Drag to turn · scroll to zoom · click a world',
        galaxyMob: 'Drag to turn · pinch to zoom · tap a world',
        world: 'Drag to turn the globe · scroll to zoom',
        worldMob: 'Drag to turn · pinch to zoom',
      },
    },
    intro: {
      text:
        'A spoiler-gated atlas of the thirteen released Star Wars films, from A New Hope (1977) to The Mandalorian and Grogu (2026). Under Watched through, pick the last numbered film you have seen, in release order. The four standalone films (The Clone Wars, Rogue One, Solo, The Mandalorian and Grogu) are separate: switch each one on under Also watched. Worlds, events and routes from films you have not picked stay hidden. Story years such as 19 BBY appear as notes, not as gates.',
      legend: [
        ['Bright points', 'Worlds with an official grid cell. Each sits somewhere inside its 5,000-light-year cell; the exact spot is schematic'],
        ['Lines', 'Journeys in each film’s colour. They join endpoints and are not plotted hyperspace routes'],
        ['Reference cards', 'Cities, bases, ships and worlds without a grid cell, in the Codex'],
        ['Story years', 'Listed per film in the Codex (Films tab); they never hide or reveal anything'],
      ],
    },
    groups: groupsMeta,
    worlds,
    events,
    codex: [
      { id: 'people', title: 'People and powers', list: people },
      { id: 'sites', title: 'Places', list: siteCards },
      { id: 'ships', title: 'Ships and stations', list: shipCards },
      { id: 'journeys', title: 'Journeys', list: journeyCards },
      {
        id: 'films',
        title: 'Films',
        list: Object.keys(BOOKS).map((k) => ({
          id: 'film-' + k,
          name: BOOKS[k].title + ' (' + BOOKS[k].y + ')',
          role: SOLO.has(+k) ? 'Standalone film · picked under Also watched' : 'Numbered film · picked under Watched through',
          first: +k,
          books: [+k],
          desc:
            (STORY_YEAR[k] ? 'Main action: ' + STORY_YEAR[k] + ' (secondary date lists; I–IV also on licensed DK pages).' : 'Story year not dated in this build.') +
            (SOLO.has(+k)
              ? ' Picking it shows this film only; it never unlocks another film.'
              : ' Picking it shows this film and the numbered films released before it.'),
        })),
      },
    ],
    galaxy: {
      sol: [0, 0],
      seed: 1977,
      coreLabels: false,
      satellites: false /* not the Milky Way: no Magellanic Clouds or Andromeda */,
      localField: false,
      home: { at: { map: [4, 4] }, dist: 620, pitch: 0.9, dur: 2200 },
      homeMob: { dist: 1050 },
      overview: { at: { map: [0, 0] }, dist: 1000, pitch: 1.0, dur: 2200 },
      flyDist: 60,
      labelFar: { major: 2600, minor: 1500 },
      link: { base: 0.3, gain: 1.1, curveMax: 30 },
      links,
      labels: [
        { text: 'Core Worlds', at: { map: [2, -6] }, off: [0, 20, 0], min: 120, max: 2200 },
        { text: 'Unknown Regions', at: { map: [-30, -10] }, off: [0, 20, 0], min: 120, max: 2200 },
        { text: 'Outer Rim', at: { map: [32, 30] }, off: [0, 20, 0], min: 120, max: 2200 },
      ],
    },
    legend: [{ bookColors: true, label: 'Journeys', allLabel: 'Journeys, by film' }],
    hooks: {},
  };
})();
