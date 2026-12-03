/* =====================================================================================================
   THRONE OF GLASS: world-only reference-card pack (schema: docs/atlas/PACK_FORMAT.md §6.1, §22).
   BUILD (build-audit fixes B01–B09 applied; awaiting final audit). Not a complete atlas, canon clearance or release.

   Research: docs/universes/packs/throne-of-glass/ — research.md at c8106fd8b749e440b19f6dbcff6ad3e9fdda4ad8,
   sources.md at 6a4e4c88cc766f8d5e9a4c69ed51b9ecde67df4a, research-audit.md and research-addendum.md (C01–C16,
   A01–A09), and the builder review research-review.md (the build authority).

   Rules followed here:
   * Eight reading gates in the author's reading order (Throne of Glass, Crown of Midnight, The Assassin's Blade,
     Heir of Fire, Queen of Shadows, Empire of Storms, Tower of Dawn, Kingdom of Ash). A gate means "completed
     through book k". The research gates by chapter; facts disclosed within one book unlock together at the end of
     that book, and anything first disclosed in a later book is a `more` addition behind its own gate.
   * layout:"cards": no map, no pins, no coordinates, no route lines. Parents are the research's physical or
     regional containers, shown as breadcrumbs; the top-level groupings marked editorial are the atlas's own.
   * The printed maps are used only for names and gates (an early map label is a gate-1 name). Labels found only on
     the 2023 edition maps carry a note saying so.
   * Not built: the unnamed river city of Kingdom of Ash ch. 99 and every cross-series identification or parallel
     (the engine cannot require a second series' reader gate; research.md §7, Known gaps row 1).
   * Copy is short paraphrase of the research's (C) rows; builder instructions in the research are not shown.
   Source tags in `src` lines follow sources.md: T = Throne of Glass, C = Crown of Midnight, A = The Assassin's
   Blade, H = Heir of Fire, Q = Queen of Shadows, E = Empire of Storms, D = Tower of Dawn, K = Kingdom of Ash,
   M = maps and front matter.
   ===================================================================================================== */
(window.ATLAS_PACKS = window.ATLAS_PACKS || {})['throne-of-glass'] = (function () {
  /* Books: key = the author's reading order = gate. chron = in-story order (the collection is a prequel). */
  const BOOKS = {
    1: { n: '1', title: 'Throne of Glass', y: 2012, chron: 2, c: '#d9dee6' },
    2: { n: '2', title: 'Crown of Midnight', y: 2013, chron: 3, c: '#8fa6c8' },
    3: { n: '3', title: "The Assassin's Blade", y: 2014, chron: 1, c: '#c9a2a2' },
    4: { n: '4', title: 'Heir of Fire', y: 2014, chron: 4, c: '#e0a070' },
    5: { n: '5', title: 'Queen of Shadows', y: 2015, chron: 5, c: '#a89cc8' },
    6: { n: '6', title: 'Empire of Storms', y: 2016, chron: 6, c: '#7fb0c0' },
    7: { n: '7', title: 'Tower of Dawn', y: 2017, chron: 7, c: '#e6c27a' },
    8: { n: '8', title: 'Kingdom of Ash', y: 2018, chron: 8, c: '#b8c4b0' },
  };

  const MAP23 = 'Name from the 2023 edition maps of the first book.';
  const GROUPING = 'Grouping for this atlas; not a claim about borders or rule.';

  /* ---------- places ---------- */
  /* S(id, first, name, type, parent, desc, extra): `parent` is a site id in the same world, or null. */
  const S = (id, first, name, type, parent, desc, extra) =>
    Object.assign({ id, first, name, type, desc }, parent ? { parent } : {}, extra || {});

  const NORTH = [
    /* Adarlan and Rifthold */
    S('adarlan', 1, 'Adarlan', 'Kingdom', null,
      'Kingdom whose capital is Rifthold. Terrasen lies to its north and Fenharrow to its south.', { src: 'T1, T7, M4' }),
    S('rifthold', 1, 'Rifthold', 'Capital city', 'adarlan',
      'Capital of Adarlan, near the mouth of the Avery. Celaena names it while still at Endovier and enters it under escort.',
      { src: 'T1, T3, T4' }),
    S('avery-river', 1, 'River Avery', 'River', 'adarlan',
      'River on which Rifthold stands; it orients many city scenes.', {
        more: [[3, 'Celaena looks over it from the roof of her apartment.']], src: 'M4, A4',
        note: 'Shown as a feature only; its plotted course and length are not measured here.',
      }),
    S('rifthold-castle', 1, 'Rifthold castle', 'Palace complex', 'rifthold',
      'A glass addition rises above an older stone castle. Celaena sees it from outside the city before she is given rooms in the stone wing.', {
        more: [
          [5, 'The glass castle falls. The stone castle remains.'],
          [6, 'Dorian escapes during the attack on Rifthold.'],
        ], src: 'T3–T5, Q7, Q8, E2',
      }),
    S('stone-suite', 1, "Celaena's rooms", 'Rooms, stone castle', 'rifthold-castle',
      "Philippa receives Celaena in her rooms on arrival. A hidden door behind the tapestry opens onto the castle's passages.",
      { src: 'T4, T10' }),
    S('clock-garden', 1, 'Clock tower garden', 'Castle garden', 'rifthold-castle',
      'A black clock tower stands in the castle garden. Celaena notices a mark on a paving stone; Nehemia later names it a Wyrdmark.', {
        more: [[5, 'The tower falls during the effort to free magic.']], src: 'T5, T10, Q7',
      }),
    S('castle-library', 1, 'Castle library', 'Library', 'rifthold-castle',
      'Chaol shows Celaena the library on her first tour and mentions a legend of a library beneath it.', {
        more: [[2, 'Celaena finds the way down to the lower library. Dorian studies his family history in the library above.']],
        src: 'T5, C3, C4',
      }),
    S('lower-library', 1, 'Lower library', 'Library', 'castle-library',
      'At first known only from Chaol’s story of a library below the castle library.', {
        more: [[2, 'Celaena descends and finds shelves and a locked iron door. A route beyond leads toward the clock tower.']],
        src: 'T5, C3, C7',
      }),
    S('training-hall', 1, 'Training hall', 'Training ground', 'rifthold-castle',
      'The candidates train here under the Weapons Master. Celaena and Nox talk about Perranth while practising.', { src: 'T6, V4' }),
    S('palace-barracks', 1, 'Guards’ barracks', 'Barracks', 'rifthold-castle',
      'The way to training passes the guards’ mess hall.', {
        more: [[2, 'A side entrance takes Celaena to the hall outside Chaol’s office.']], src: 'T6, V1',
      }),
    S('chaol-office', 2, 'Chaol’s office', 'Office', 'palace-barracks',
      'Chaol is at his desk when the wounded Celaena reaches him.', { src: 'V1' }),
    S('castle-passage', 1, 'Hidden passages', 'Passage network', 'rifthold-castle',
      'Reached from Celaena’s room. One branch leads to boats and a water gate; another to a grate above the Great Hall.', { src: 'T10' }),
    S('royal-tomb', 1, "Elena's tomb", 'Tomb', 'rifthold-castle',
      'Tomb beneath the castle. Effigies show Elena and Gavin, and the tomb holds Gavin’s sword Damaris. A bronze skull is set on the door.',
      { src: 'T11, T13' }),
    S('summoning-chamber', 1, 'Summoning chamber', 'Underground chamber', 'rifthold-castle',
      'Chamber above the tomb level, linked to it by stairs. Cain is heard here.', { src: 'T13' }),
    S('duel-veranda', 1, 'Duel veranda', 'Open-air venue', 'rifthold-castle',
      'Open-air venue where the finalists fight in a marked ring; separate from the indoor training hall.', { src: 'T14' }),
    S('rifthold-dungeon', 1, 'Castle dungeon', 'Cells', 'rifthold-castle',
      'Cells beneath the castle. Kaltain is held here after the competition.', {
        more: [[2, 'Celaena visits the cells during her investigation.']], src: 'T14, C2',
      }),
    S('rifthold-council', 2, 'Council chamber', 'Council room', 'rifthold-castle',
      'The king hears Celaena’s reports here; the room also serves his council.', { src: 'C1' }),
    S('rifthold-sewer', 2, 'Castle sewer', 'Sewer', 'rifthold-castle',
      'Sewer below the castle, its water flowing toward the Avery.', { src: 'C1, C6, C9' }),
    S('portal-hall', 2, 'Hall above the tomb', 'Passage', 'rifthold-castle',
      'Passage one level above Elena’s tomb, with room for a different kind of working.', { src: 'C7, C8' }),

    S('the-willows', 2, 'The Willows', 'Tea house', 'rifthold', 'Members dine inside; Celaena and Chaol wait outside for Archer.', { src: 'C2' }),
    S('davis-house', 2, "Davis's house", 'City residence', 'rifthold', 'The ball and Davis’s private office share this property.', { src: 'C3' }),
    S('royal-theater', 2, 'Royal Theater', 'Theater', 'rifthold',
      'Celaena uses it to find her bearings in the city and remembers hearing Rena sing there.', {
        more: [[5, 'Aelin plays the piano here for Rowan.']], src: 'C3, Q5',
      }),
    S('archer-townhouse', 2, "Archer's townhouse", 'Townhouse', 'rifthold',
      'Archer’s own home. Celaena follows his itinerary back here; it is not the client’s townhouse she watched earlier.', { src: 'C2, C3' }),
    S('apothecary-roof', 2, 'Apothecary rooftop', 'Rooftop greenhouse', 'rifthold',
      'A rooftop greenhouse above the Avery, arranged by Celaena for one evening.', { src: 'C4' }),
    S('rebel-warehouse', 2, 'Rebel warehouse', 'Warehouse', 'rifthold', 'Chaol is held here; a nearby roof looks into the building.', { src: 'C5' }),
    S('the-vaults', 2, 'The Vaults', 'Underground establishment', 'rifthold',
      'Celaena asks the barkeep here where to find Grave.', { more: [[5, 'Aelin returns here on reaching Rifthold.']], src: 'C6, Q1' }),
    S('mausoleum-graves', 2, 'Mausoleum burial ground', 'Cemetery', 'rifthold',
      'Burial ground behind the royal mausoleum, where Nehemia has a temporary grave. Not Elena’s underground tomb.', { src: 'C6, C9' }),
    S('rifthold-docks', 2, 'Rifthold docks', 'Docks', 'rifthold',
      'A midnight sailing takes away men Celaena has been watching; later a ship carries her to Wendlyn.', { src: 'C4, C9' }),
    S('assassins-keep', 1, "Assassins' Keep", 'Guild headquarters', 'rifthold',
      'Where Arobynn trains his assassins; Celaena recalls it during the contest.', {
        more: [[3, 'Scene of the guild’s council, Celaena’s break with Arobynn and her return after Sam disappears.']],
        src: 'T8, A1, A4, A5',
      }),
    S('bardingale-house', 3, "Bardingale's house", 'Riverfront house', 'rifthold', 'Leighfer hosts the Harvest Moon party here.', { src: 'A4' }),
    S('doneval-house', 3, "Doneval's house", 'Rented residence', 'rifthold',
      'Where Doneval stays during the delegation’s visit; the sewer and cellar give access.', { src: 'A4' }),
    S('rifthold-flat', 3, "Celaena's apartment", 'Private residence', 'rifthold',
      'Celaena’s home outside the Keep, later shared with Sam.', {
        more: [
          [4, 'Aedion and Chaol meet here.'],
          [5, 'Aelin’s base in the city.'],
        ], src: 'A4, A5, H4, Q2',
      }),
    S('jayne-house', 3, "Jayne's house", 'Residence', 'rifthold', 'Celaena comes here seeking retribution and is captured.', { src: 'A5' }),
    S('rifthold-city-sewers', 3, 'City sewers', 'Tunnels', 'rifthold', 'Tunnels running below Rifthold’s streets.', {
      more: [[5, 'Rowan and Aedion pass through old gates from here into the castle catacombs.']], src: 'A4, Q1, Q7',
    }),
    S('shadow-market', 5, 'Shadow Market', 'Underground market', 'rifthold',
      'Underground market whose passages meet the sewers at an unrecorded point.', { src: 'Q3' }),
    S('rifthold-pits', 5, 'The Pits', 'Fighting venue', 'rifthold', 'Underground fighting venue under new owners; a successor to the Vaults.', { src: 'Q4' }),
    S('sam-grave', 5, "Sam's grave", 'Cemetery', 'rifthold', 'Small city cemetery above the Avery with Sam’s headstone.', { src: 'Q4, Q5' }),
    S('sin-eater-temple', 5, "Sin-Eater's temple", 'Former temple', 'rifthold-city-sewers',
      'Bone-lined chambers below the sewers, keeping an account attributed to Gavin.', { src: 'Q6' }),
    S('rifthold-foothills', 2, 'Foothills above Rifthold', 'Wooded hills', 'adarlan',
      'Where Celaena spends the anniversary of her parents’ deaths, away from the city.', { src: 'C4' }),
    S('meah', 1, 'Meah', 'Coastal city', 'adarlan', 'City on the map of Adarlan; Celaena traces it on a map.', {
      more: [[2, 'Sir Carlin’s estate here was an earlier assignment of Celaena’s. Lord Roland is from Meah.']], src: 'T7, T12, C1',
    }),
    S('morath', 1, 'Morath', 'Stronghold', 'adarlan', 'The map marks Morath inland in Adarlan.', {
      more: [
        [2, 'A guard reports that Perrington has taken Kaltain to his keep here.'],
        [4, 'The witch clans are ordered here.'],
        [5, 'The Thirteen are stationed here. The keep is damaged near the end of the book.'],
      ], src: 'T7, C7, H6, Q2, Q8',
    }),
    S('anielle', 1, 'Anielle', 'City', 'adarlan', 'Chaol’s family home, beside the Silver Lake.', {
      more: [[8, 'Westfall Keep overlooks the plain; the lake and its dam decide the siege.']], src: 'M4, T8, K1–K3',
      note: 'The Silver Lake label is from the 2023 edition maps.',
    }),

    /* Forests, mountains and passes */
    S('oakwald', 1, 'Oakwald', 'Forest', null, 'Forest around Endovier. Soldiers talk about the forest and the Fae as the escort rides through.', { src: 'T4' }),
    S('endovier', 1, 'Endovier', 'Salt mine and prison', 'oakwald',
      'Penal mines in Oakwald where prisoners work rock salt. Celaena has been here a year when the book opens.', {
        more: [
          [4, 'News reaches Wendlyn that the prisoners at Endovier have been killed.'],
          [8, 'Aelin and Dorian return to the empty camp.'],
        ], src: 'T1–T3, H5, K4',
      }),
    S('endovier-audience', 1, 'Endovier audience room', 'Audience room', 'endovier', 'Where the crown prince receives Celaena after her shift.', { src: 'T1, T3' }),
    S('temis-temple', 5, 'Temple of Temis', 'Ravine shrine', 'oakwald',
      'Rocky platform in a ravine, joined to each side by a footbridge.', { src: 'Q6' }),
    S('oakwald-crossroads', 6, 'Crossroads tavern', 'Tavern', 'oakwald', 'Tavern at a forest crossroads where the surviving lords receive Aelin.', { src: 'E1' }),
    S('faliq-farm', 5, 'Faliq farm', 'Country house', null, 'Country property of Nesryn’s father; Fleetfoot is here when the party arrives.', { src: 'Q6' }),
    S('black-mountains', 5, 'Black Mountains', 'Mountain range', null,
      'Range associated with Morath, where Gavin’s account places Elena and Gavin facing Erawan’s forces.', { src: 'Q6, E1' }),
    S('obsidian-passes', 6, 'Obsidian passes', 'Highland passes', 'black-mountains',
      'Passes where the mirror shows Elena and Gavin at dawn, in an ancient era.', { src: 'E1, E8' }),
    S('ferian-gap', 1, 'Ferian Gap', 'Mountain pass', null,
      'Pass between the Ruhnn and White Fang ranges, with two named peaks facing each other.', {
        more: [
          [4, 'The witch clans gather, train and compete in the War Games here.'],
          [8, 'Manon returns to seek support.'],
        ], src: 'T7, M4, H2, H6, K2',
      }),
    S('omega', 1, 'Omega', 'Mountain', 'ferian-gap', 'Peak on the Ruhnn side of the Ferian Gap.', {
      more: [[4, 'The clans are quartered inside it; a bridge links it to the Northern Fang.']], src: 'T7, M4, H2',
    }),
    S('northern-fang', 1, 'Northern Fang', 'Mountain', 'ferian-gap', 'Peak facing the Omega across the pass.', {
      more: [[4, 'The wyverns are kept here; Manon chooses her mount.']], src: 'T7, M4, H2, H4',
    }),
    S('white-fangs', 1, 'White Fang Mountains', 'Mountain range', null,
      'Range running south from the Ferian Gap. Chaol and Celaena discuss Anielle’s old role in guarding against the mountain people.', {
        more: [[8, 'Manon searches its western edge for the Crochans.']], src: 'M4, T8, K1',
      }),

    /* Terrasen */
    S('terrasen', 1, 'Terrasen', 'Kingdom', null,
      'Kingdom of the north with the Staghorn Mountains, an inland capital and eastern seaports.', { src: 'T7, M4' }),
    S('orynth', 1, 'Orynth', 'Capital city', 'terrasen', 'Capital of Terrasen and Celaena’s birthplace.', {
      more: [
        [2, 'A royal chronicle places King Orlon’s death here.'],
        [8, 'Besieged by Morath’s armies; Aelin is crowned here after the battle.'],
      ], src: 'T7, T12, C9, K4, K5',
    }),
    S('orynth-great-library', 1, 'Great Library of Orynth', 'Library', 'orynth',
      'Chaol asks about it in Rifthold’s library; Celaena remembers visiting as a small child.', {
        src: 'T5', note: 'Its present collection and the fate of its books are not known here.',
      }),
    S('orynth-river-tunnels', 8, 'River tunnels', 'Passages', 'orynth', 'Passages under Orynth connecting to the Florine.', { src: 'K4' }),
    S('orynth-west-gate', 8, 'West gate', 'City gate', 'orynth', 'Western gate of Orynth.', { src: 'K5' }),
    S('orynth-south-gate', 8, 'South gate', 'City gate', 'orynth', 'Southern gate of Orynth.', { src: 'K5' }),
    S('orynth-high-tower', 8, 'Highest tower', 'Castle tower', 'orynth', 'Highest tower of Orynth’s castle.', { src: 'K5' }),
    S('florine-river', 1, 'River Florine', 'River', 'terrasen', 'River that runs past Orynth.', {
      more: [[8, 'Lysandra’s sortie fights for its entrances below the city.']], src: 'M4, K4', note: MAP23,
    }),
    S('florine-estate', 2, 'Florine estate', 'Country estate', 'terrasen',
      'Estate on the River Florine where the chronicle places Rhoe and Evalin on the night of their deaths.', { src: 'C9' }),
    S('perranth', 1, 'Perranth', 'City', 'terrasen', 'Inland city of Terrasen; Nox comes from here.', {
      more: [
        [5, 'Elide recalls growing up here.'],
        [8, 'Aedion’s forces retreat past it along the frozen Lanis.'],
      ], src: 'M4, T8, Q3, K2',
    }),
    S('lanis-river', 1, 'River Lanis', 'River', 'terrasen', 'River running beside Perranth.', {
      more: [[8, 'Aedion proposes a crossing near Perranth; the river is frozen during his retreat.']], src: 'M4, K2, K3', note: MAP23,
    }),
    S('perranth-mountains', 8, 'Perranth mountains', 'Mountain range', 'terrasen',
      'Mountains the relief army weighs against the lowlands and then crosses; distinct from the city.', { src: 'K4, K5' }),
    S('ilium', 1, 'Ilium', 'Coastal town', 'terrasen', 'Settlement on Terrasen’s eastern shore.', {
      more: [[6, 'Aelin’s party stops here on the way to Skull’s Bay.']], src: 'M4, E3', note: MAP23,
    }),
    S('ilium-temple', 6, 'Temple of Ilium', 'Temple', 'ilium', 'Temple holding the sacred Rock, where Brannon appears to Aelin.', { src: 'E3' }),
    S('eldrys', 1, 'Eldrys', 'Coastal city', 'terrasen', 'City on Terrasen’s east coast, north of Ilium.', {
      more: [[8, 'Morath’s troops land here.']], src: 'M4, K1', note: MAP23,
    }),
    S('allsbrook-castle', 1, 'Allsbrook', 'Castle', 'terrasen', 'Named near the Staghorn Mountains.', {
      more: [[8, 'Oakwald reaches the foot of the castle, where Aedion hears of the landing.']], src: 'M4, K1', note: MAP23,
    }),
    S('theralis-plain', 6, 'Theralis plain', 'Plain', 'terrasen', 'Plain outside Orynth, remembered for Aedion’s fighting there.', {
      more: [[8, 'The Bane camps here; the plain becomes the battlefield of the siege.']], src: 'E2, E3, K1, K4',
    }),
    S('terrasen-border-stone', 5, 'Border stone', 'Boundary marker', 'terrasen',
      'Carved granite boulder marking Terrasen’s boundary, named by Aedion.', { src: 'Q8' }),

    /* The south of the continent */
    S('fenharrow', 1, 'Fenharrow', 'Country', null, 'Country south of Adarlan.', {
      more: [
        [3, 'Yrene recalls leaving it.'],
        [4, 'Manon’s story opens here.'],
      ], src: 'T7, A2, H1',
    }),
    S('melisande', 1, 'Melisande', 'Kingdom', null, 'Kingdom on the southern coast.', { more: [[3, 'Yrene crosses it on her way to the port.']], src: 'M4, A2' }),
    S('innish', 1, 'Innish', 'Port town', 'melisande', 'Port town on the Melisande coast.', { src: 'T7, A2' }),
    S('white-pig', 3, 'The White Pig', 'Inn', 'innish', 'Inn where Yrene works before she gets the means to leave.', { src: 'A2' }),
    S('bellhaven', 1, 'Bellhaven', 'Coastal city', null, 'East-coast city named in the “Lillian” cover story.', { src: 'T5, T7' }),
    S('nirall-manor', 2, 'Nirall manor', 'Estate', 'bellhaven', 'Estate outside Bellhaven.', { src: 'C1' }),
    S('eyllwe', 1, 'Eyllwe', 'Country', null, 'Country in the south; its princess comes to Rifthold.', { src: 'T7, T8' }),
    S('calaculla', 1, 'Calaculla', 'Labour camp', 'eyllwe', 'Labour camp called Endovier’s southern counterpart.', {
      more: [
        [2, 'The council debates expanding it; the news of Nehemia’s death reaches a girl in its mine.'],
        [4, 'Reported destroyed with its prisoners after an uprising.'],
      ], src: 'T6, T7, C3, C6, H5',
    }),
    S('stone-marshes', 1, 'Stone Marshes', 'Wetlands', 'eyllwe', 'Marshes in southern Eyllwe, named when Nehemia reports the rebels’ capture.', {
      more: [[6, 'Two parties converge here; a temple lies in a drowned city.']], src: 'M4, T12, E6, E8',
    }),
    S('sandrian-temple', 6, 'Temple of Sandrian', 'Temple ruins', 'stone-marshes', 'Ruined temple in the marshes where a chest is found.', { src: 'E6–E8' }),
    S('eyllwe-coast', 6, 'Eyllwe coast', 'Coast', 'eyllwe', 'Coast with several settlements; anchor for the travellers’ landings and the offshore fleet.', { src: 'E5–E8' }),
    S('dead-islands', 1, 'Dead Islands', 'Archipelago', null, 'Islands off Eyllwe.', { src: 'T7, A1' }),
    S('skulls-bay', 1, "Skull's Bay", 'Island port', 'dead-islands', 'Port of the Dead Islands; Renault comes from here.', {
      more: [
        [3, 'Celaena and Sam free captives from the harbour.'],
        [6, 'Aelin’s allies meet here and fight a harbour battle.'],
      ], src: 'T7, T14, A1, E4',
    }),
    S('sea-dragon-inn', 3, 'The Sea Dragon', 'Tavern', 'skulls-bay', 'Tavern whose upper floor Rolfe uses; his ship shares the name.', { src: 'A1' }),
  ];

  const WEST = [
    S('western-wastes', 1, 'Western Wastes', 'Region', null, 'Western region where legend places the former Witch Kingdom.', {
      more: [
        [2, 'Dorian knows the legend of the Crochan queens and the clans.'],
        [3, 'Ansel says the Flatlands lie along the coast of the Wastes.'],
        [8, 'A flower from the Wastes shows that the curse has lifted.'],
      ], src: 'T4, T13, C4, A3, K5',
    }),
    S('noll', 1, 'Noll', 'Outpost', null, 'Outpost at the end of the Deserted Peninsula.', {
      more: [[4, 'A veteran in Rifthold tells of a black stone tower here.']], src: 'T7, H5',
    }),
    S('amaroth', 1, 'Amaroth', 'Outpost', null, 'Western outpost north of Noll, near the Frozen Wastes.', {
      more: [[4, 'Linked by testimony and study to Noll and Rifthold.']], src: 'T7, H5, H6',
    }),
    S('yurpa', 1, 'Yurpa', 'Port', null, 'Port on the Gulf of Oro.', { more: [[3, 'Celaena recalls landing here.']], src: 'M4, A3', note: MAP23 }),
    S('singing-sands', 1, 'Singing Sands', 'Desert', null, 'Desert north of the Red Desert.', {
      more: [[3, 'A guide leads Celaena across them from Yurpa.']], src: 'M4, A3',
    }),
    S('silent-fortress', 1, 'Silent Assassins', 'Map location', null,
      'Named on the map in the Red Desert. Celaena remembers training with the Silent Assassins.', {
        more: [[3, 'She reaches their oasis fortress.']], src: 'T6, T7, A3',
      }),
    S('xandria', 1, 'Xandria', 'City', null, 'Desert city.', {
      more: [[3, 'Lord Berick’s city, where Celaena explores the market.']], src: 'T7, A3',
    }),
    S('desert-cleaver', 1, 'The Cleaver', 'Map location', null, 'Named on the map near Xandria.', {
      more: [[3, 'The Desert Cleaver: a rock wall with a passage through it, on the route between Xandria and the fortress.']],
      src: 'T7, M4, A3',
    }),
  ];

  const WENDLYN = [
    S('wendlyn-kingdom', 1, 'Wendlyn', 'Kingdom', null, 'Kingdom across the sea to the east; the opening map points toward it.', {
      more: [[2, 'Its coastal reefs figure in the king’s planned campaign.']], src: 'T7, C9',
    }),
    S('wendlyn-port', 4, 'Wendlyn landing port', 'Port', 'wendlyn-kingdom', 'The kingdom’s largest port, behind a coastal reef. Its name is not given.', { src: 'H1' }),
    S('varese', 4, 'Varese', 'Capital city', 'wendlyn-kingdom', 'Capital of Wendlyn in the foothills.', { src: 'H1' }),
    S('wendlyn-forest', 4, 'Wendlyn forest', 'Woodland', null, 'Woods around the mountain outpost.', { src: 'H2–H4' }),
    S('mistward', 4, 'Mistward', 'Mountain fortress', null,
      'Mountain outpost where Maeve receives Celaena and sets her training.', { src: 'H2, H4, H5' }),
    S('wendlyn-barrows', 4, 'Barrows', 'Burial field', 'mistward', 'Grassy mounds with iron doors beyond the outpost’s wards.', { src: 'H3' }),
    S('frozen-cave', 4, 'Frozen cave', 'Cavern', 'mistward', 'Cavern with a frozen lake on the training route.', { src: 'H4' }),
    S('doranelle', 2, 'Doranelle', 'Fae city', null, 'Maeve’s seat. Elena says Wendlyn will bring Celaena close to it.', {
      more: [
        [4, 'Maeve rules Doranelle, a realm separate from the kingdom of Wendlyn with its own border. Aelin and Rowan go before Maeve here.'],
        [8, 'Aelin is held here.'],
      ], src: 'C9, H1, H6, K1',
    }),
    S('doranelle-east-camp', 8, 'Camp east of Doranelle', 'Army camp', null, 'Army camp east of Doranelle, outside the city; its exact place is unknown.', { src: 'K2' }),
    S('wendlyn-farewell-port', 4, 'Wendlyn farewell port', 'Harbour', null,
      'The nearest port to the outpost route. Its name, and whether it is the landing port, are unknown.', { src: 'H6' }),
    S('wendlyn-cave-route', 8, 'Cave waterways', 'Underground waterways', null, 'Caves through which the Little Folk guide an escaped party toward the sea.', { src: 'K2' }),
    S('wendlyn-west-cove', 8, 'Western cove', 'Cove', null,
      'Sandy cove on the western shore where the caves open. From here the party walks north into Wendlyn’s lands toward an unnamed port.', { src: 'K6' }),
  ];

  const SOUTH = [
    S('antica', 3, 'Antica', 'Capital city', null, 'City on the southern continent, home of the Torre Cesme.', { src: 'A2, D1' }),
    S('antica-palace', 7, "Khagan's palace", 'Palace', 'antica', 'Residence of the khagan, with the audience hall and guest suites.', { src: 'D1' }),
    S('antica-aerie', 7, 'Antica ruk roost', 'Aerie', 'antica', 'Ruk roost in the city, where Nesryn meets Sartaq and Kadara.', { src: 'D2, D3' }),
    S('torre-cesme', 3, 'Torre Cesme', 'Healing institution', 'antica', 'The healers’ tower Yrene hopes to study at.', {
      more: [[7, 'Yrene trains here under Hafiza, the Healer on High.']], src: 'A2, D1',
    }),
    S('torre-library', 7, 'Torre library', 'Library', 'torre-cesme', 'The Torre’s library; Yrene searches it for help with Chaol’s injury.', { src: 'D2' }),
    S('torre-necropolis', 7, 'Tombs under the Torre', 'Tomb and treasury', 'torre-cesme', 'Chamber reached from the library tunnels, below the bathing cavern.', { src: 'D6' }),
    S('aksara-oasis', 7, 'Aksara Oasis', 'Desert retreat', null, 'Royal retreat inland, with an old burial site.', { src: 'D1, D4–D6' }),
    S('eridun-aerie', 7, 'Eridun aerie', 'Mountain hearth', null, 'Ruk riders’ hearth in the Tavan Mountains, led by Houlun; the Eridun are its clan.', {
      src: 'D1, D4', note: 'The 2023 southern map labels it The Aerie; the clan name Eridun comes from the narrative.',
    }),
    S('eidolon-watchtower', 7, 'Watchtower of Eidolon', 'Fae watchtower', null, 'Old tower east of the aerie, with blades hidden below.', { src: 'D1, D4' }),
    S('dagul-fells', 7, 'Dagul Fells', 'Peaks and caves', null, 'Peaks southeast of the watchtower, home of the kharankui.', { src: 'D1, D5' }),
  ];

  const SEAS = [
    S('narrow-sea', 1, 'Narrow Sea', 'Sea', null, 'Sea south of the Dead Islands, toward the southern continent.', {
      more: [[7, 'The southern fleet sails north across it with ruk riders.']], src: 'M4, D6', note: MAP23,
    }),
    S('southbound-ship', 6, "Rolfe's ship to Eyllwe", 'Ship under way', null,
      'Ship lent by Rolfe for the voyage from the Dead Islands toward Eyllwe; its position changes as it sails.', { src: 'V2' }),
    S('iron-coffin', 6, 'Iron enclosure', 'Movable enclosure', null, 'The enclosure that holds Aelin; it gives no fixed position.', { src: 'E7, D6' }),
  ];

  const WORLDS = [
    { id: 'erilea', name: 'Erilea', group: 'lands', type: 'World and continent map', first: 1,
      blurb: 'The front matter names Erilea and maps its northern continent, with arrows toward Wendlyn and the southern continent.',
      src: 'T7, M4', sites: NORTH },
    { id: 'west', name: 'The western lands', group: 'lands', type: 'Region', first: 1, editorial: true,
      editorialNote: 'This atlas groups the lands across the Gulf of Oro under one heading.',
      blurb: 'Lands west across the Gulf of Oro: the Red Desert, the Singing Sands and the far western outposts.', note: GROUPING,
      src: 'T7, M4', sites: WEST },
    { id: 'wendlyn', name: 'Lands across the eastern sea', group: 'lands', type: 'Region', first: 1, editorial: true,
      editorialNote: 'This atlas groups the lands across the eastern sea under one heading.',
      blurb: 'Lands across the sea to the east. The opening map points toward Wendlyn.',
      more: [[4, 'The kingdom of Wendlyn and Maeve’s realm of Doranelle are separate realms that share a border.']],
      note: GROUPING, src: 'T7, H2, K1', sites: WENDLYN },
    { id: 'south', name: 'The southern continent', group: 'lands', type: 'Continent', first: 3, editorial: true,
      editorialNote: 'This atlas supplies the display label for the southern continent.',
      blurb: 'Continent across the sea to the south, ruled from Antica.', src: 'A2, D1', sites: SOUTH },
    { id: 'seas', name: 'At sea and in transit', group: 'lands', type: 'Seas and moving places', first: 1, editorial: true,
      editorialNote: 'This atlas groups seas, ships and moving enclosures under one heading.',
      blurb: 'Seas and places that move.', note: GROUPING, src: 'M4', sites: SEAS },
    { id: 'unnamed-portal-world', name: 'Realm beyond the opening', group: 'beyond', type: 'Another realm', first: 2,
      editorial: true, editorialNote: 'A descriptive display label supplied by this atlas.',
      blurb: 'Realm on the far side of an opening in the castle. How it relates to any other named world is unknown.',
      src: 'C8' },
  ];

  /* Resolve research place IDs to atlas keys ("world" or "world/site"). */
  const KEY = {};
  for (const w of WORLDS) {
    KEY[w.id] = w.id;
    for (const s of w.sites || []) KEY[s.id] = w.id + '/' + s.id;
  }
  const key = (id) => {
    if (!KEY[id]) throw new Error('throne-of-glass: unknown place ' + id);
    return KEY[id];
  };

  /* ---------- events ---------- */
  /* E(id, book, locator, title, placeIds, text): the first place is where the event opens. */
  const E = (id, book, locator, title, ids, text, extra) => {
    const [world, site] = key(ids[0]).split('/');
    const ev = { id, book, locator, title, text, world };
    if (site) ev.site = site;
    if (ids.length > 1) ev.places = ids.slice(1).map(key);
    return Object.assign(ev, extra || {});
  };

  const EVENTS = [
    /* 1 · Throne of Glass */
    E('prison-escort', 1, 'Ch. 1', 'Brought from the mines', ['endovier', 'endovier-audience'],
      'Chaol and the guards bring Celaena from her work shift to the crown prince.'),
    E('wall-account', 1, 'Ch. 2', 'The wall incident', ['endovier'],
      'Chaol describes an attempted escape earlier in Celaena’s imprisonment; she denies escape was her aim.'),
    E('offer', 1, 'Ch. 3', "The prince's offer", ['endovier-audience'],
      'Dorian offers to sponsor Celaena in a competition. Freedom depends on winning and serving a term; they settle on four years.'),
    E('forest-halt', 1, 'Chs. 4–5', 'Halt in Oakwald', ['oakwald'],
      'The escort stops in the forest, and the soldiers’ talk draws Celaena into a dispute about Oakwald and the Fae.'),
    E('arrive-rifthold', 1, 'Chs. 6–7', 'Arrival in Rifthold', ['rifthold', 'rifthold-castle', 'stone-suite'],
      'Celaena sees the glass castle from outside the city, rides through the gates next day and is given rooms.'),
    E('garden-mark', 1, 'Ch. 8', 'A mark in the garden', ['clock-garden'], 'Celaena notices a strange mark on a paving stone.'),
    E('library-visit', 1, 'Ch. 8', 'The castle library', ['castle-library'],
      'Chaol shows Celaena the library and tells of a legendary library beneath it. They talk about the Great Library of Orynth.'),
    E('contest-briefing', 1, 'Chs. 9–10', 'The rules of the contest', ['rifthold-castle'],
      'The king announces weekly Tests and a final contest among four candidates after Yulemas.'),
    E('training-opens', 1, 'Chs. 11–12', 'Training begins', ['training-hall', 'rifthold-castle'],
      'Celaena spars with Chaol; Brullo oversees the candidates and a run follows.'),
    E('eyllwe-greeting', 1, 'Ch. 13', 'The princess of Eyllwe', ['rifthold-castle'],
      'Kaltain introduces Nehemia, and Celaena speaks to her in her own language.'),
    E('first-death-report', 1, 'Ch. 14', 'First death reported', ['training-hall'],
      'Pelor brings news that a competitor has been killed elsewhere in the castle.'),
    E('nox-home-city', 1, 'Ch. 14', 'Talk of Perranth', ['training-hall'], 'Nox and Celaena talk about his home city of Perranth while practising.'),
    E('chaol-home-city', 1, 'Ch. 14', 'Talk of Anielle', ['stone-suite'],
      'On Celaena’s balcony, Chaol recalls his family’s home at Anielle and why he came back to Rifthold.'),
    E('archery-test', 1, 'Ch. 15', 'The archery Test', ['training-hall'], 'Celaena qualifies while holding back her best.'),
    E('sven-falls', 1, 'Ch. 16', 'A run for the door', ['training-hall'], 'A competitor runs for a door during training and the guards shoot him.'),
    E('princess-trains', 1, 'Chs. 17–18', 'The princess trains', ['training-hall'], 'Nehemia practises with Dorian before Chaol steps in.'),
    E('case-remains-open', 1, 'Ch. 19', 'No killer named', ['rifthold-castle'],
      'Dorian asks who killed the Eye Eater; Chaol can describe the evidence but still cannot name the killer.'),
    E('pianoforte', 1, 'Ch. 20', 'The pianoforte', ['stone-suite'], 'Music brings Sam to Celaena’s mind before Dorian visits.'),
    E('wall-test', 1, 'Chs. 21–22', 'The wall Test', ['rifthold-castle'],
      'Celaena gives up her lead on the castle wall to save Nox. Cain wins.'),
    E('name-wyrdmark', 1, 'Ch. 23', 'A Wyrdmark named', ['clock-garden'],
      'On Samhuinn, Nehemia names a cleared inscription in the garden as a Wyrdmark.'),
    E('samhuinn-exploration', 1, 'Ch. 24', 'Behind the tapestry', ['castle-passage', 'stone-suite'],
      'Celaena explores the hidden passages and looks down on the feast in the Great Hall.'),
    E('elena-warning', 1, 'Chs. 25–26', "Elena's charge", ['royal-tomb'],
      'In the tomb, Elena charges Celaena to oppose an evil in the castle. Celaena wakes holding an amulet and later returns to the tomb.'),
    E('xavier-report', 1, 'Ch. 26', 'A Test cancelled', ['rifthold-castle'], 'Another competitor’s death cancels a Test; Celaena sees the body and its markings.'),
    E('gate-theories', 1, 'Ch. 27', 'Theories of the Wyrd', ['castle-library'], 'Celaena weighs competing theories about the Wyrd that she has read.'),
    E('verin-test', 1, 'Ch. 29', 'Celaena beats Verin', ['training-hall'], 'Celaena defeats Verin in a match.'),
    E('verin-inquiry', 1, 'Ch. 30', 'A crime scene', ['rifthold-castle'], 'After Verin’s death, Chaol and Celaena examine the scene.'),
    E('erilea-map-reading', 1, 'Ch. 30', 'Reading the map', ['stone-suite'],
      'Celaena traces Banjali, Rifthold, Meah, Orynth, the Sorian Coast and the North Sea on a map; no one travels this route.'),
    E('pelor-test', 1, 'Ch. 31', 'An identification Test', ['rifthold-castle'], 'Pelor’s knowledge helps Celaena through a Test.'),
    E('eyllwe-news', 1, 'Ch. 33', 'News from Eyllwe', ['stone-suite'],
      'Nehemia comes to Celaena’s rooms already holding her father’s letter and tells her that captured Eyllwe rebels were killed in transport, far from the castle.'),
    E('eye-identified', 1, 'Ch. 35', 'The Eye of Elena', ['rifthold-castle', 'stone-suite'],
      'Dorian names the amulet the Eye of Elena. Later Celaena finds chalk markings under her bed.'),
    E('yulemas-ball', 1, 'Chs. 36–40', 'Yulemas', ['rifthold-castle'], 'Dorian gives Celaena a puppy, Fleetfoot, and she attends the Yulemas ball.'),
    E('ridderak-pursuit', 1, 'Chs. 41–43', 'The ridderak', ['summoning-chamber', 'royal-tomb', 'stone-suite'],
      'Cain summons a creature. Celaena reaches Damaris in the tomb and kills it; Nehemia tends her and names her Elentiya.'),
    E('nox-leaves', 1, 'Ch. 45', 'Nox leaves', ['rifthold-castle'], 'After Celaena’s warning, Nox leaves the castle and the last Test is cancelled.'),
    E('champion-duel', 1, 'Chs. 47–50', 'The final duel', ['duel-veranda'],
      'Celaena wins despite poisoned wine from Kaltain. Chaol kills Cain when he attacks her after the result.'),
    E('nehemia-explains', 1, 'Ch. 51', 'Nehemia explains', ['rifthold-castle'],
      'Nehemia says Elena intervened through a portal and explains the protective marks.'),
    E('champion-contract', 1, 'Ch. 55', "The King's Champion", ['rifthold-castle'],
      'The king sets the four-year term and threatens those close to Celaena if she fails him.'),

    /* 2 · Crown of Midnight */
    E('nirall-mission', 2, 'Ch. 1', 'Outside Bellhaven', ['nirall-manor'], 'The book opens with an assignment at a manor; the outcome is withheld.'),
    E('nirall-report', 2, 'Ch. 2', 'Report to the king', ['rifthold-council', 'stone-suite'],
      'The king accepts tokens as proof of death and names Archer Finn as the next target. Celaena recalls that her targets chose to flee.'),
    E('carlin-recalled', 2, 'Ch. 2', 'Meah remembered', ['rifthold-sewer'], 'Talking with Chaol, Celaena remembers an earlier job at Sir Carlin’s estate in Meah.'),
    E('library-threshold', 2, 'Ch. 5', 'A figure in the library', ['castle-library'], 'Celaena’s amulet glows when she meets an unidentified figure.'),
    E('tomb-knocker-speaks', 2, 'Ch. 6', 'The skull speaks', ['royal-tomb'], 'The bronze skull on the tomb door introduces himself as Mort and passes on Elena’s message.'),
    E('willows-meeting', 2, 'Ch. 7', 'At the Willows', ['the-willows'], 'Celaena arranges to see Archer again.'),
    E('kaltain-visited', 2, 'Chs. 8–9', 'Kaltain in the dungeon', ['rifthold-dungeon'], 'Celaena asks Kaltain what she knows about Roland.'),
    E('archer-warned', 2, 'Ch. 10', 'Archer warned', ['archer-townhouse'], 'Outside his townhouse, Celaena tells Archer about the king’s commission.'),
    E('davis-riddle', 2, 'Chs. 11–13', "Davis's riddle", ['davis-house'],
      'Archer reports a faction interested in Terrasen’s heir. At a ball Celaena finds a riddle in Davis’s office.'),
    E('barracks-return', 2, 'Chs. 12–13', 'Wounded return', ['palace-barracks', 'chaol-office', 'stone-suite'],
      'Celaena reaches Chaol at his desk; he carries her to her rooms where healers attend her.'),
    E('lower-library-descent', 2, 'Ch. 14', 'The iron door', ['castle-library', 'lower-library'],
      'Celaena descends to a locked iron door and sees eyes beyond it.'),
    E('rena-sings', 2, 'Ch. 15', 'Rena Goldsmith sings', ['rifthold-castle'], 'Rena performs before the court; the king later has her killed.'),
    E('tomb-eye', 2, 'Chs. 16, 20', 'The carved face', ['royal-tomb'], 'Celaena tests the Eye of Elena against a carved face in the tomb; the wall stays blank.'),
    E('camp-debate', 2, 'Chs. 17–19', 'Debate on Calaculla', ['rifthold-council', 'rifthold-castle'],
      'Nehemia appeals and Dorian opposes expanding Calaculla. Roland tells him the vote was called off.'),
    E('carnival-witch', 2, 'Chs. 19, 24', 'The carnival witch', ['rifthold-castle'],
      'A carnival camps in the castle courtyard. Dorian questions its witch about the loss of magic.'),
    E('anniversary-memory', 2, 'Chs. 20–21', 'The anniversary', ['rifthold-foothills'],
      'On the anniversary of her parents’ deaths, Celaena remembers Endovier and the day at the wall.'),
    E('dorian-genealogy', 2, 'Ch. 22', 'Family records', ['castle-library'],
      'Dorian studies dynastic records and remembers the lost princess and her cousin, Aedion Ashryver.'),
    E('birthday-dinner', 2, 'Chs. 22–23', 'Dinner on the roof', ['apothecary-roof'],
      'Celaena tells Chaol how she has really handled the king’s assignments.'),
    E('docks-departure', 2, 'Ch. 24', 'A midnight sailing', ['rifthold-docks'], 'Men Celaena has been watching leave by ship. Archer admits warning them.'),
    E('warehouse-rescue', 2, 'Chs. 26–28', 'Chaol taken', ['rebel-warehouse', 'rifthold-castle'],
      'Chaol disappears from the gardens. A note leads Celaena to a warehouse, where Archer gives his own account of the rebels.'),
    E('nehemia-found', 2, 'Ch. 29', 'Nehemia found', ['rifthold-castle'], 'Celaena finds the princess and her guards dead in their rooms.'),
    E('dungeon-aftermath', 2, 'Chs. 30–32', 'Aftermath', ['rifthold-dungeon', 'rifthold-castle', 'stone-suite'],
      'Dorian intervenes when Celaena attacks Chaol. She learns of the funeral in her rooms.'),
    E('calaculla-news', 2, 'Ch. 33', 'News reaches Calaculla', ['calaculla'], 'An enslaved girl working underground hears that the princess is dead.'),
    E('grave-inquiry', 2, 'Chs. 34–36', 'Hunting Grave', ['the-vaults', 'rifthold', 'rifthold-council'],
      'Celaena traces Grave through the Vaults and confronts him in the streets. Minister Mullison is later arrested on an accusation.'),
    E('sword-eye', 2, 'Ch. 37', "Damaris's eye", ['royal-tomb'], 'The eye in the pommel of Damaris lets Celaena read a second riddle.'),
    E('mourning-song', 2, 'Chs. 37–38', 'Song at the grave', ['mausoleum-graves', 'castle-library'],
      'Chaol hears Celaena singing at the grave; a later talk in the library changes what he suspects about her.'),
    E('witch-wagon', 2, 'Chs. 40–41', 'Baba Yellowlegs', ['rifthold-castle'],
      'The witch describes three Wyrdkeys and wagers that the king holds at least one. She dies confronting Celaena.'),
    E('catacombs-to-tower', 2, 'Chs. 43–44', 'Beyond the iron doors', ['lower-library', 'clock-garden'],
      'Celaena traces a way from the lower library to the clock tower; with Dorian she stops a creature at a threshold.'),
    E('morath-report', 2, 'Ch. 45', 'An empty cell', ['rifthold-dungeon'], 'A guard reports that Perrington has taken Kaltain to Morath.'),
    E('missing-key', 2, 'Ch. 46', 'The empty hiding place', ['royal-tomb'], 'Elena’s sarcophagus is empty; Mort says the king found the key as a young man.'),
    E('nehemia-farewell', 2, 'Ch. 47', "Nehemia's farewell", ['portal-hall'], 'Nehemia speaks to Celaena from beyond a portal and stays there.'),
    E('archer-admission', 2, 'Ch. 48', "Archer's admission", ['portal-hall'], 'Archer admits he hired Grave, who killed Nehemia.'),
    E('otherworld-return', 2, 'Chs. 49–50', 'Through the opening', ['portal-hall', 'unnamed-portal-world'],
      'Chaol follows Fleetfoot through an opening and Celaena crosses after them; her Fae form shows beyond it. Dorian stays behind.'),
    E('archer-dies', 2, 'Chs. 51–52', "Archer's end", ['rifthold-sewer'], 'Celaena catches Archer in the sewer; Chaol witnesses his death.'),
    E('wendlyn-orders', 2, 'Chs. 52–53', 'Orders for Wendlyn', ['rifthold-council'],
      'Chaol bargains with his father. The king orders Celaena to Wendlyn.'),
    E('oath-at-grave', 2, 'Ch. 54', 'An oath', ['mausoleum-graves'], 'At Nehemia’s grave, Celaena commits herself to freeing Eyllwe.'),
    E('wendlyn-departure', 2, 'Ch. 55', 'Departure for Wendlyn', ['rifthold-docks'], 'Celaena gives Chaol the Eye of Elena and sails for Wendlyn.'),
    E('terrasen-chronicle', 2, 'Ch. 56', 'The chronicle', ['stone-suite'],
      'In her empty rooms Chaol checks a royal chronicle and genealogy and realises Celaena is Aelin Ashryver Galathynius.'),

    /* 3 · The Assassin's Blade (prequel stories) */
    E('rolfe-commission', 3, 'Pirate Lord 1–3', "Rolfe's commission", ['assassins-keep', 'sea-dragon-inn'],
      'Sent by Arobynn to Rolfe at Skull’s Bay, Celaena and Sam find the deal concerns enslaved people.'),
    E('bay-liberation', 3, 'Pirate Lord 5–10', 'Skull’s Bay freed', ['skulls-bay'],
      'Celaena and Sam help captives escape on two ships. Rolfe signs terms recognising the bay as a haven.'),
    E('white-pig-meeting', 3, 'Healer 1–5', 'At the White Pig', ['white-pig'], 'In Innish, Yrene cares for Celaena.'),
    E('healer-gift', 3, 'Healer 6', "The healer's gift", ['white-pig'], 'Yrene finds money and an unsigned note that let her travel on, and leaves the inn.'),
    E('desert-admission', 3, 'Desert 1–3', 'The Silent Assassins', ['silent-fortress'], 'Celaena seeks training and the Master’s written approval.'),
    E('xandria-market', 3, 'Desert 4–5', 'Market in Xandria', ['xandria'], 'Ansel carries a message to Xandria; a merchant gives Celaena a sample of spidersilk.'),
    E('cleaver-crossing', 3, 'Desert 6', 'The Desert Cleaver', ['desert-cleaver'], 'On the way back, Ansel and Celaena ride through the Cleaver and jump a ravine.'),
    E('fortress-defense', 3, 'Desert 10–12', "Ansel's betrayal", ['silent-fortress'],
      'Celaena finds her letter of dismissal blank, turns back and lets Ansel go. The Master gives her a real letter and gold.'),
    E('harvest-moon-party', 3, 'Underworld 4–5', 'The Harvest Moon party', ['bardingale-house'],
      'As “Dianna Brackyn”, Celaena talks to Doneval to learn his plans.'),
    E('doneval-papers', 3, 'Underworld 6–12', "Doneval's papers", ['doneval-house'],
      'With Sam’s help Celaena obtains papers revealing a network helping enslaved people escape; Arobynn had misrepresented Doneval.'),
    E('guild-debts', 3, 'Underworld 9, 12', 'Debts paid', ['assassins-keep'], 'Celaena pays off her debt; selling her horse pays for Sam’s release.'),
    E('departure-plans', 3, 'Empire 1–6', 'Plans to leave', ['rifthold-flat'], 'Sam and Celaena book passage to the southern continent. They never sail.'),
    E('sam-at-keep', 3, 'Empire 7–8', "Sam's death", ['rifthold-flat', 'assassins-keep'],
      'Arobynn brings the news to the apartment, and Celaena sees Sam’s body at the Keep.'),
    E('jayne-trap', 3, 'Empire 9–10', 'The trap', ['jayne-house'], 'Celaena goes to Jayne’s house and is captured.'),
    E('endovier-sentence', 3, 'Empire 12', 'Sentenced to Endovier', ['rifthold'], 'The king sentences Celaena to labour at Endovier.'),
    E('stag-on-road', 3, 'Empire, ending', 'A white stag', ['oakwald'], 'From the prison wagon, Celaena sees a white stag in Oakwald.'),

    /* 4 · Heir of Fire */
    E('wendlyn-landfall', 4, 'Ch. 1', 'Landfall in Wendlyn', ['wendlyn-port', 'varese'],
      'Celaena recalls landing behind the reef and walking inland for four days to Varese.'),
    E('rowan-summons', 4, 'Ch. 2', 'Rowan', ['varese'], 'Rowan finds Celaena and summons her for Maeve.'),
    E('aedion-at-court', 4, 'Ch. 3', 'Aedion at court', ['rifthold-castle'], 'Aedion appears with Orynth’s sword and a black ring.'),
    E('manon-fenharrow', 4, 'Ch. 4', 'Manon Blackbeak', ['fenharrow'], 'Manon’s story opens near a village in Fenharrow.'),
    E('sorscha-heals', 4, 'Chs. 6, 15, 18', 'Sorscha', ['rifthold-castle'], 'The healer Sorscha tends Dorian and learns of his magic.'),
    E('outpost-audience', 4, 'Chs. 7–8', "Maeve's terms", ['mistward'], 'At the outpost, Maeve sets terms for admission to Doranelle.'),
    E('clans-assemble', 4, 'Chs. 9, 12', 'The clans gather', ['ferian-gap', 'omega', 'northern-fang'],
      'The three Ironteeth clans gather at the Ferian Gap and meet the wyverns.'),
    E('elentiya-kitchen', 4, 'Ch. 11', 'Elentiya', ['mistward'], 'In the kitchen Celaena gives her name as Elentiya; Emrys names Mistward.'),
    E('barrow-encounter', 4, 'Chs. 13–14', 'The barrows', ['wendlyn-barrows'], 'A presence confronts Celaena during Rowan’s test.'),
    E('first-wyvern-flight', 4, 'Ch. 16', 'First flight', ['ferian-gap'], 'Manon and the Thirteen make their first training flight.'),
    E('aedion-ring', 4, 'Chs. 18–19', 'The replica ring', ['rifthold'],
      'Following Aedion, Chaol learns the general wears a replica and meets Ren and Murtaugh’s circle.'),
    E('training-fire', 4, 'Chs. 20–21', 'Fire in the forest', ['wendlyn-forest'], 'Celaena shifts and releases fire; Rowan contains it, and she leaves the outpost.'),
    E('forest-ambush', 4, 'Ch. 22', 'Skinwalkers', ['wendlyn-forest'], 'Celaena meets the skinwalkers in the forest.'),
    E('abraxos-chosen', 4, 'Ch. 23', 'Abraxos chosen', ['northern-fang'], 'Manon chooses the scarred bait wyvern Abraxos.'),
    E('dorian-overhears', 4, 'Ch. 24', 'Overheard in the tomb', ['royal-tomb'], 'Dorian overhears Chaol and Aedion talking about the lost queen.'),
    E('three-origin-theory', 4, 'Chs. 26, 30', 'Three points', ['rifthold-flat', 'rifthold'],
      'Aedion and Chaol compare accounts; Murtaugh proposes three points from which magic is suppressed.'),
    E('abraxos-crossing', 4, 'Chs. 32–44', 'The Crossing', ['ferian-gap'],
      'Spidersilk mends Abraxos’s wings, and he and Manon succeed at the Crossing.'),
    E('cave-recovery', 4, 'Chs. 34–35', 'The frozen lake', ['frozen-cave'], 'Celaena’s test becomes a rescue; she recovers a ruby-hilted sword and a ring.'),
    E('tower-testimony', 4, 'Chs. 36, 56', 'Black towers', ['rifthold'],
      'A veteran ties Noll and Amaroth to black stone towers; with Rifthold they form a triangle.'),
    E('beltane-fires', 4, 'Chs. 41–43', 'Beltane', ['mistward'], 'The Beltane fires test Celaena’s control; Rowan explains how carranam share power.'),
    E('mistward-siege', 4, 'Chs. 46–55', 'Siege of Mistward', ['mistward'],
      'Narrok’s force attacks the outpost. Aelin relives her childhood and draws on Rowan’s power in the defence.'),
    E('mine-massacres', 4, 'Ch. 48, reported', 'The camps destroyed', ['calaculla', 'endovier'],
      'News reaches Wendlyn that Adarlan sent forces to Calaculla and Endovier and that the prisoners were killed.'),
    E('rowan-reports-camps', 4, 'Ch. 48', 'News in the kitchen', ['mistward'], 'Rowan tells Celaena; she asks about Endovier.'),
    E('king-reports-camps', 4, 'Ch. 49', 'The king boasts', ['rifthold-castle'],
      'At a luncheon in the Great Hall the king describes the suppression of the rebellion.'),
    E('amulet-in-childhood', 4, 'Ch. 54, memory', 'A childhood memory', ['mistward'], 'During the battle, Aelin remembers wearing her family’s amulet.'),
    E('orynth-amulet', 4, 'Ch. 57', 'The amulet reasoned out', ['wendlyn-forest'],
      'Aelin reasons that her family’s amulet holds a Wyrdkey and that Arobynn took it.'),
    E('doranelle-oath', 4, 'Chs. 59–60', 'Before Maeve', ['doranelle'],
      'Aelin disputes Maeve’s story and trades Athril’s ring for Rowan’s release; Rowan swears to Aelin.'),
    E('gap-war-games', 4, 'Chs. 61–62', 'The War Games', ['ferian-gap'], 'Manon rescues Petrah; the Blackbeaks win and Manon is given command.'),
    E('court-arrests', 4, 'Chs. 63–65', 'Arrests at court', ['rifthold-castle'],
      'The king detains Aedion and has Sorscha killed. Dorian helps Chaol escape and is collared.'),
    E('morath-summons', 4, 'Ch. 66', 'Orders for Morath', ['ferian-gap'], 'The witches are ordered to Morath.'),
    E('return-sailing', 4, 'Ch. 68', 'Sailing home', ['wendlyn-farewell-port', 'wendlyn'],
      'Aelin sails from Wendlyn; Rowan follows as a hawk and turns back after the reef.'),

    /* 5 · Queen of Shadows */
    E('captivity-within', 5, 'Ch. 1', 'Under the collar', ['rifthold-castle'], 'Dorian lives with the black collar as an inner darkness.'),
    E('vaults-return', 5, 'Chs. 2–3', 'Back in the Vaults', ['the-vaults'],
      'Aelin sees Chaol at the Vaults and speaks to Arobynn. Her magic left her somewhere offshore on the way.'),
    E('aedion-in-custody', 5, 'Chs. 3–10', 'Aedion in the cells', ['rifthold-dungeon'], 'Aedion is held for execution; the collared Dorian visits.'),
    E('sewer-reunion', 5, 'Chs. 5–7', 'Meeting below the city', ['rifthold-city-sewers', 'rifthold'],
      'Aelin loses her pursuers underground, meets Nesryn Faliq and talks with Chaol.'),
    E('offer-to-arobynn', 5, 'Ch. 7', 'Answering Arobynn', ['rifthold-flat'], 'Aelin answers Arobynn’s proposed exchange involving Aedion.'),
    E('thirteen-at-morath', 5, 'Ch. 8', 'The Thirteen at Morath', ['morath'], 'The witches have been at Morath for weeks; Manon sees Kaltain.'),
    E('lysandra-visits', 5, 'Ch. 9', 'Lysandra visits', ['rifthold-flat'], 'Lysandra and Evangeline visit, with news from Arobynn.'),
    E('market-meeting', 5, 'Ch. 11', 'In the Shadow Market', ['shadow-market'], 'Chaol and Nesryn meet guards who support the rebels.'),
    E('elide-at-morath', 5, 'Chs. 12, 20', 'Elide', ['morath'], 'Elide, from Perranth, is held at Morath; Vernon claims her family’s title.'),
    E('guild-summons', 5, 'Ch. 13', "Arobynn's summons", ['assassins-keep'], 'Aelin answers Arobynn’s summons before the rescue.'),
    E('ballroom-rescue', 5, 'Chs. 15–18', 'Rescue in the ballroom', ['rifthold-castle', 'rifthold-dungeon'],
      'Aedion is brought up to a platform in the ballroom, where Aelin reaches him.'),
    E('escape-to-flat', 5, 'Ch. 19', 'Escape', ['rifthold-castle', 'rifthold-flat'],
      'Nesryn intervenes when Aelin faces Dorian; Aedion is brought to Aelin’s home.'),
    E('yellowlegs-at-morath', 5, 'Chs. 20, 25', 'The Yellowlegs coven', ['morath'],
      'A Yellowlegs coven volunteers and is taken below the keep. Manon offers Elide her protection.'),
    E('pits-encounter', 5, 'Chs. 23–24', 'At the Pits', ['rifthold-pits'], 'A commander threatens to take Aelin to Morath; listening, Chaol realises where the missing prisoners have gone.'),
    E('market-fire-report', 5, 'Ch. 26', 'Market fire', ['rifthold-flat', 'shadow-market'], 'Chaol brings news that the market has burned.'),
    E('wyrdhound-sighting', 5, 'Chs. 26–27', 'Below the city', ['rifthold-city-sewers'], 'Aelin sees a creature rise from the water.'),
    E('rowan-arrives', 5, 'Chs. 27–28', 'Rowan arrives', ['rifthold', 'rifthold-flat'], 'Rowan reaches Rifthold and tells Aedion that Gavriel is his father.'),
    E('morath-aerie', 5, 'Chs. 31–32', "Elide and Abraxos", ['morath'], 'Elide shelters with Abraxos; Manon asks her to look into the coven.'),
    E('wagon-prisoners', 5, 'Chs. 33, 35', 'Prison wagons', ['rifthold-flat'], 'Lysandra reports the prison transports; Chaol and Nesryn free prisoners in a forest.'),
    E('theater-music', 5, 'Ch. 34', 'At the theater', ['royal-theater'], 'Rowan hears Aelin play the piano.'),
    E('lysandra-disclosure', 5, 'Ch. 38', 'A shapeshifter', ['rifthold-flat'], 'Rowan recognises Lysandra as a shapeshifter.'),
    E('sam-memorial', 5, 'Ch. 39', "Sam's grave", ['sam-grave'], 'Aelin visits Sam’s grave with Rowan.'),
    E('elide-investigates', 5, 'Ch. 40', 'Below the keep', ['morath'], 'Elide sees the imprisoned witches for herself.'),
    E('guild-inheritance', 5, 'Chs. 42–47', "Arobynn's end", ['assassins-keep', 'rifthold-flat'],
      'Aelin recovers the amulet. Lysandra kills Arobynn, and his will is read at the Keep.'),
    E('market-survivors', 5, 'Chs. 49–50', "The Sin-Eater's temple", ['sin-eater-temple', 'shadow-market'],
      'A search beneath the market leads to an old temple. Aelin reads Gavin’s account; Rowan names the mountain as Morath.'),
    E('lysandra-in-oakwald', 5, 'Chs. 55–58', 'Rescue in Oakwald', ['oakwald'], 'The party frees Lysandra before the wagon can take her to Morath.'),
    E('temis-crossing', 5, 'Chs. 59–61', 'The ravine shrine', ['temis-temple', 'faliq-farm'],
      'Manon fights Aelin at the shrine; Aelin helps her across as it falls. The wounded Rowan is taken to the Faliq farm.'),
    E('manon-message', 5, 'Chs. 64–66', "Manon's message", ['rifthold'], 'Manon flies to the capital and sends Aelin word about Dorian.'),
    E('clock-tower-falls', 5, 'Chs. 67–75', 'The tower falls', ['clock-garden', 'rifthold-city-sewers'],
      'Rowan and Aedion reach the castle catacombs from the sewers. The clock tower falls and magic returns.'),
    E('dorian-breaks-collar', 5, 'Chs. 74–79', 'The collar breaks', ['rifthold-castle', 'rifthold'],
      'Dorian breaks free. His father names Perrington’s possessor, the glass castle falls and Aelin shields the city.'),
    E('kaltain-entrusts-shard', 5, 'Chs. 80–82', "Kaltain's gift", ['morath'],
      'Kaltain gives Elide something for Celaena, then unleashes shadowfire.'),
    E('southern-healers-proposed', 5, 'Chs. 84, 88', 'South for healing', ['rifthold-castle', 'rifthold'],
      'Dorian proposes the Torre Cesme for Chaol; Aelin asks Chaol to seek an alliance there.'),
    E('elide-heads-north', 5, 'Ch. 85', 'Elide goes north', ['oakwald'], 'Elide leaves Manon with the wrapped object and directions north.'),
    E('new-reign', 5, 'Chs. 84, 86', 'A new reign', ['rifthold-castle'],
      'Dorian names Chaol his Hand and Nesryn acting Captain, and releases the conquered kingdoms.'),
    E('terrasen-homecoming', 5, 'Chs. 88–89', 'Into Terrasen', ['terrasen-border-stone', 'rifthold'],
      'After three weeks riding north, Aelin crosses into Terrasen on foot.'),

    /* 6 · Empire of Storms */
    E('nightfall-council', 6, 'Nightfall', 'Elena and Gavin', ['black-mountains'],
      'Long ago, Elena and Gavin discuss how to delay Erawan as his forces gather.'),
    E('elide-in-oakwald', 6, 'Chs. 1, 9–10', 'Elide and Lorcan', ['oakwald'],
      'Elide seeks her queen. Kneeling by a stream in Oakwald, she sees Lorcan on the far bank; she gives him her mother’s name.'),
    E('morath-council-orders', 6, 'Ch. 3', 'Orders against Rifthold', ['morath'], 'Erawan appears to Manon and gives orders concerning Rifthold.'),
    E('darrow-refuses', 6, 'Chs. 4–5', 'Darrow refuses', ['oakwald-crossroads'],
      'Darrow refuses to recognise Aelin. Rowan leaves to help Dorian.'),
    E('rifthold-attacked', 6, 'Chs. 6–8', 'Rifthold attacked', ['rifthold-castle', 'rifthold'],
      'The attack reaches Dorian’s tower and Manon intervenes. Dorian escapes aboard a boat from the sewers while Rowan, in hawk form, flies above it to shield him.'),
    E('asterin-sentenced', 6, 'Chs. 11–18', 'Asterin sentenced', ['morath'],
      'The Matron sentences Asterin; Manon turns on her grandmother, who names Manon’s father a Crochan prince.'),
    E('ilium-vision', 6, 'Chs. 14–16', 'The Rock of Ilium', ['ilium-temple', 'ilium'],
      'On the sacred Rock, Brannon directs Aelin to the Stone Marshes. Erawan speaks through a former overseer.'),
    E('return-to-sea-dragon', 6, 'Chs. 20–23', 'Rowan and Dorian in Skull’s Bay', ['sea-dragon-inn', 'skulls-bay'],
      'Rowan and Dorian speak with Rolfe in the Sea Dragon and meet Fenrys and Gavriel.'),
    E('terrasen-party-sails', 6, 'Chs. 24–27', 'From Ilium to Rolfe', ['ilium', 'sea-dragon-inn'],
      'Aelin’s party sails from Ilium. Lysandra appears as Aelin before revealing the ruse to Rolfe.'),
    E('gavriel-meets-aedion', 6, 'Ch. 32', 'Father and son', ['skulls-bay'], 'Aedion meets his father in person.'),
    E('battle-of-skulls-bay', 6, 'Chs. 33–38', "Battle of Skull's Bay", ['skulls-bay'], 'Lysandra takes a sea dragon’s form in the harbour battle.'),
    E('elena-marsh-direction', 6, 'Ch. 39', 'Directions from Elena', ['skulls-bay'],
      'Elena tells Aelin to look for a temple in a half-drowned city in the Stone Marshes.'),
    E('wyvern-at-sea', 6, 'Ch. 39', 'A wyvern at sea', ['southbound-ship'], 'Manon and Abraxos approach the ship; Manon falls into the water.'),
    E('manon-aboard', 6, 'Ch. 42', 'Word of Elide', ['southbound-ship'], 'Manon asks Dorian to tell Aelin that Elide is alive and seeking her.'),
    E('bloodhound-in-cabin', 6, 'Chs. 45–46', 'An impostor', ['southbound-ship'], 'Manon unmasks an impostor wearing Fenrys’s shape.'),
    E('crochan-disclosure', 6, 'Ch. 48', 'A Crochan queen', ['southbound-ship'], 'Manon tells her shipmates of her heritage; Aelin acknowledges her as a queen.'),
    E('fires-of-eyllwe', 6, 'Chs. 48–60', 'Fires on the coast', ['eyllwe-coast'], 'The travellers see fires on the coast of Eyllwe.'),
    E('marsh-temple-found', 6, 'Chs. 51–54', 'The marsh temple', ['sandrian-temple', 'stone-marshes'], 'The party finds the temple and a marked chest.'),
    E('elide-delivers', 6, 'Chs. 55–57', 'Elide reaches Aelin', ['stone-marshes'],
      'After an ilken attack, Elide finds Aelin and hands over Kaltain’s gift and message.'),
    E('mirror-uncovered', 6, 'Ch. 58', 'A mirror', ['sandrian-temple'], 'Manon identifies the chest’s contents as a witch mirror and doubts it is the Lock they sought; Aelin still wonders.'),
    E('ansel-returns', 6, 'Chs. 58–60', 'Ansel returns', ['eyllwe-coast'], 'Ansel of Briarcliff meets Aelin on the beach with ships from Melisande.'),
    E('mirror-witness', 6, 'Chs. 62–64', 'Into the mirror', ['eyllwe-coast'], 'Aelin and Manon touch the mirror together and are drawn into its visions.'),
    E('elena-lock-memory', 6, 'Ch. 65, vision', 'Elena and the Lock', ['obsidian-passes'],
      'The mirror shows Elena and Gavin at a stone prison after the Lock was used on Erawan.'),
    E('nehemia-sandrian-memory', 6, 'Ch. 65, vision', 'Nehemia and Elena', ['sandrian-temple'],
      'In another memory, Nehemia reaches the temple and Elena meets her at the chest.'),
    E('maeve-at-shore', 6, 'Chs. 66–74', 'Maeve takes Aelin', ['eyllwe-coast'],
      'Ships change sides offshore and Maeve takes Aelin on the shore. Manon gives Dorian the two keys.'),
    E('marriage-recalled', 6, 'Chs. 74–75', 'Husband and wife', ['eyllwe-coast'],
      'On the shore Rowan calls Aelin his wife. He recalls a ceremony before dawn, nearly two days earlier, with Aedion and Lysandra as witnesses.',
      { note: 'Where the ceremony took place is not identified.' }),
    E('parties-divide', 6, 'Ch. 75', 'The parties divide', ['eyllwe-coast'],
      'Aedion and Lysandra turn for Terrasen, Dorian joins the witches, and Rowan sets out with Gavriel, Lorcan and Elide to find Aelin.'),

    /* 7 · Tower of Dawn */
    E('antica-audience', 7, 'Chs. 1–2', "The khagan's court", ['antica-palace', 'antica'],
      'Khagan Urus receives Chaol and Nesryn while mourning Tumelun. He asks the Torre to send a healer; military aid stays undecided.'),
    E('rifthold-news-in-antica', 7, 'Ch. 2', 'News of Rifthold', ['antica-palace'], 'The court hears that Rifthold has fallen.'),
    E('hafiza-assigns-yrene', 7, 'Chs. 4–5', 'Yrene assigned', ['torre-cesme', 'antica-palace'], 'Hafiza asks Yrene to treat Chaol; she assesses him in his suite.'),
    E('faliq-family-news', 7, 'Chs. 6–17', 'The Faliq family', ['antica'], 'Nesryn seeks her relatives and news of her family in Rifthold.'),
    E('torre-library-attack', 7, 'Chs. 10–11', 'Attack in the stacks', ['torre-library'], 'Yrene’s search in the library ends with a healer dead.'),
    E('first-kadara-flight', 7, 'Ch. 12', 'Aloft on Kadara', ['antica-aerie', 'antica'], 'Sartaq takes Nesryn up on his ruk, Kadara.'),
    E('torre-lesson', 7, 'Chs. 14–15', 'A lesson at the Torre', ['torre-cesme', 'antica-palace'], 'Chaol teaches the Torre’s acolytes self-defense. He and Yrene ride back in silence; at the palace she asks about the lesson, and he explains his objection in his bedroom.'),
    E('tahome-feast', 7, 'Ch. 21', "Tehome's feast", ['antica-palace'],
      'Chaol gives Yrene Skull’s Bay as a location to report, guessing Aelin would avoid Rolfe.',
      { aka: ['Tehome', 'sea goddess feast'] }),
    E('sartaq-leaves-capital', 7, 'Ch. 24', 'Flight from the capital', ['antica-aerie'], 'Nesryn writes two letters before flying with Sartaq.'),
    E('torre-stacks-search', 7, 'Ch. 25', 'The librarian', ['torre-library'], 'Yrene and Chaol consult the Torre’s librarian about texts in Eyllwe.'),
    E('eridun-welcome', 7, 'Chs. 29–31', 'At the hearth', ['eridun-aerie'], 'Nesryn meets Borte, Houlun and Falkan; Houlun tells of an ancient gate.'),
    E('eidolon-search', 7, 'Chs. 33–35', 'The watchtower', ['eidolon-watchtower'], 'Nesryn and Sartaq search the tower; Falkan reveals he is a shapeshifter.'),
    E('skulls-bay-news', 7, 'Ch. 36', "Skull's Bay sighted", ['antica-palace'], 'At dinner the royal family reports Aelin and Dorian seen in Skull’s Bay.'),
    E('aksara-tombs', 7, 'Chs. 43–46', 'The oasis tombs', ['aksara-oasis'], 'Yrene and Chaol recognise a Fae burial site.'),
    E('dagul-testimony', 7, 'Chs. 41–51', 'The kharankui', ['dagul-fells'],
      'A captive Nesryn hears a spider say Maeve is a Valg queen and tell how she came among the Fae.'),
    E('return-to-eridun', 7, 'Ch. 57', 'Back at the aerie', ['eridun-aerie'], 'The hearth leaders consider sending riders to war.'),
    E('duva-revealed', 7, 'Chs. 60–62', 'Below the Torre', ['torre-necropolis', 'torre-library'],
      'Chaol and Yrene reach Hafiza through the tunnels and recognise the Valg in Duva.'),
    E('chaol-life-bond', 7, 'Chs. 63–64', 'Chaol healed', ['torre-necropolis'], 'The healers save Chaol; his mobility depends on Yrene’s strength.'),
    E('duva-freed', 7, 'Chs. 64–65', 'Duva freed', ['antica'], 'Yrene removes the Valg from Duva. Hasar commits ships and Sartaq pledges riders.'),
    E('antica-departure', 7, 'Chs. 67–68', 'Departure', ['antica', 'narrow-sea'],
      'At sea, Chaol recognises the handwriting on the note Yrene kept from Innish.'),
    E('fireheart-enclosure', 7, 'Fireheart', 'Fireheart', ['iron-coffin'], 'The book closes with Aelin in captivity.'),

    /* 8 · Kingdom of Ash */
    E('eldrys-landing', 8, 'Ch. 1, reported', 'Landing at Eldrys', ['eldrys'], 'A letter reports that Morath’s troops have landed at Eldrys.'),
    E('kyllian-letter', 8, 'Ch. 1', "Kyllian's letter", ['allsbrook-castle'], 'Aedion reads the letter and estimates how soon Orynth could be reached.'),
    E('crochan-search', 8, 'Chs. 4–15', 'Searching for the Crochans', ['white-fangs'],
      'Dorian travels with Manon and the Thirteen along the mountains until Manon meets Glennis.'),
    E('diplomats-turn-inland', 8, 'Chs. 6–19', 'To Anielle', ['anielle', 'narrow-sea'],
      'The southern expedition sails north; Chaol and Yrene reach Anielle ahead of much of the army.'),
    E('captivity-located', 8, 'Prologue, ch. 8', 'Held in Doranelle', ['doranelle', 'iron-coffin'],
      'The enclosure lies on a river island; an audience places Aelin in Doranelle.'),
    E('escape-from-camp', 8, 'Chs. 21–31', 'Escape', ['doranelle-east-camp', 'doranelle'],
      'Elide follows the trail; Aelin gets free in the army camp with Fenrys’s help and her companions find her.'),
    E('lanis-retreat', 8, 'Chs. 34–53', 'Retreat along the Lanis', ['perranth', 'lanis-river'],
      'Aedion’s forces reach the frozen Lanis. Lysandra’s transformation exposes an impersonation, and the army falls back toward Orynth.'),
    E('passage-to-sea', 8, 'Chs. 35–41', 'Through the caves', ['wendlyn-cave-route', 'wendlyn-west-cove'],
      'A boat carries the party through the caves to a cove; they walk north to find a ship.'),
    E('witches-at-gap', 8, 'Chs. 40–43', 'Return to the Gap', ['omega', 'ferian-gap'],
      'Manon speaks from Abraxos at the Omega; Petrah hears her but makes no pledge.'),
    E('anielle-relief', 8, 'Chs. 39–50', 'Relief of Anielle', ['anielle'],
      'The southern allies and Aelin’s party meet at the siege; Yrene and Aelin recognise each other from Innish.'),
    E('anielle-flood', 8, 'Chs. 58–61', 'The dam breaks', ['anielle'], 'The dam fails; Aelin’s fire holds back the flood.'),
    E('dorian-third-key', 8, 'Chs. 68–78', 'The third key', ['morath'], 'Dorian enters Morath alone, takes the third Wyrdkey and escapes.'),
    E('orynth-invested', 8, 'Chs. 69–82', 'Orynth besieged', ['orynth', 'theralis-plain'],
      'The northern army reaches Orynth; Manon arrives with the Crochans as Morath gathers outside.'),
    E('florine-tunnel-sortie', 8, 'Chs. 84–89', 'The river sortie', ['orynth-river-tunnels', 'orynth', 'florine-river'],
      'Lysandra reaches the Florine from below the castle and fights for the river entrances.'),
    E('thirteen-yield', 8, 'Chs. 89–90', 'The Thirteen', ['theralis-plain', 'orynth'],
      'The twelve sacrifice themselves at the witch tower; Manon survives.'),
    E('lock-at-endovier', 8, 'Chs. 93–99', 'Return to Endovier', ['endovier'],
      'Aelin and Dorian enter the abandoned camp. Dorian returns first; Aelin falls through other worlds before returning.'),
    E('army-reaches-orynth', 8, 'Chs. 103–106', 'The relief army', ['theralis-plain', 'orynth', 'perranth-mountains'],
      'The Lord of the North and the Little Folk guide the army through the mountains; Aelin reaches the capital during the siege.'),
    E('gavriel-west-gate', 8, 'Ch. 108', 'The west gate', ['orynth-west-gate'], 'Gavriel holds the attackers back at the gate at the cost of his life.'),
    E('erawan-at-tower', 8, 'Chs. 109–114', 'Erawan at the tower', ['orynth-high-tower', 'orynth-south-gate'],
      'Erawan leaves the fight at the gate; Yrene faces him on the tower with her allies.'),
    E('wolf-riders-arrive', 8, 'Ch. 114', 'Through the portals', ['theralis-plain'],
      'Portals open on the battlefield; Terrasen Fae and riders of the Wolf Tribe come through with their wolves.',
      { note: 'The glen seen through the opening has no recorded position.' }),
    E('maeve-at-gate', 8, 'Chs. 109–115', 'Maeve at the gate', ['orynth-south-gate'], 'Aelin and her companions confront Maeve at the southern gate.'),
    E('wastes-flower', 8, 'Ch. 118', 'A flower from the Wastes', ['orynth', 'theralis-plain', 'western-wastes'],
      'Glennis explains that the curse has lifted; Manon flies to lay the flower where the Thirteen fell.'),
    E('terrasen-coronation', 8, 'Chs. 119–120', 'Coronation', ['orynth'], 'Darrow crowns Aelin; the Little Folk bring Mab’s crown.'),
    E('spring-kingsflame', 8, 'A Better World', 'Spring', ['orynth'], 'The closing scene moves forward to spring and the returning bloom.'),
  ];

  /* ---------- journeys ---------- */
  const PARTIAL = 'Ordered stops only; routes between them are not described in detail.';
  const J = (id, book, title, who, ids, text, locator, legs) =>
    Object.assign({ id, book, title, who, path: ids.map(key), text, locator, note: PARTIAL }, legs ? { legs } : {});

  const JOURNEYS = [
    J('endovier-escort', 1, 'From the mines to the prince', ['Celaena', 'Chaol'], ['endovier', 'endovier-audience'],
      'A deliberately roundabout walk to the officials’ building.', 'Ch. 1'),
    J('endovier-to-rifthold', 1, 'Endovier to Rifthold', ['Celaena', 'Chaol', 'Dorian'], ['endovier', 'oakwald', 'rifthold', 'rifthold-castle'],
      'Through the forest to a hill above the capital, then into the city next day.', 'Chs. 4–7'),
    J('castle-tour', 1, 'First tour of the castle', ['Chaol', 'Celaena'], ['rifthold-castle', 'clock-garden', 'castle-library'],
      'Attested stops; the corridors between are unplotted.', 'Ch. 8'),
    J('samhuinn-passages', 1, 'Into the passages', ['Celaena'], ['stone-suite', 'castle-passage'],
      'From her bedroom behind the tapestry into two branches of passages.', 'Ch. 24'),
    J('tomb-next-morning', 1, 'Back to the tomb', ['Celaena'], ['stone-suite', 'castle-passage', 'royal-tomb'],
      'The morning after Samhuinn she returns to inspect the tomb.', 'Ch. 26'),
    J('tomb-and-pursuit', 1, 'Pursued to the tomb', ['Celaena'], ['summoning-chamber', 'royal-tomb', 'stone-suite'],
      'Chased downstairs to the tomb, then back to her rooms.', 'Chs. 41–43'),
    J('bellhaven-return', 2, 'Back from Bellhaven', ['Celaena'], ['nirall-manor', 'rifthold-council'],
      'Both ends are given; the road between is not.', 'Chs. 1–2'),
    J('willows-walk', 2, 'Walk to the Willows', ['Celaena', 'Chaol'], ['rifthold', 'the-willows'], 'Through the city to the tea house.', 'Ch. 7'),
    J('davis-return', 2, 'Wounded return', ['Celaena'], ['davis-house', 'palace-barracks', 'chaol-office', 'stone-suite'],
      'From the ball to the barracks side entrance, Chaol’s office and her rooms.', 'Chs. 12–13'),
    J('warehouse-return', 2, 'Back from the warehouse', ['Celaena'], ['rebel-warehouse', 'rifthold', 'rifthold-castle'],
      'Across the city to the castle gardens.', 'Chs. 28–29'),
    J('grave-in-rifthold', 2, 'Celaena searches for Grave', ['Celaena'],
      ['stone-suite', 'castle-passage', 'royal-tomb', 'rifthold-sewer', 'rifthold', 'the-vaults', 'rifthold'],
      'Out through the secret door past Mort, by the sewer into the city, to the Vaults and the streets beyond.', 'Ch. 35'),
    J('portal-rescue', 2, 'Through the opening and back', ['Chaol', 'Celaena', 'Fleetfoot'], ['portal-hall', 'unnamed-portal-world', 'portal-hall'],
      'Away from Erilea and back; the opening then closes.', 'Chs. 47–50'),
    J('assassins-to-skulls-bay', 3, "To Skull's Bay", ['Celaena', 'Sam'], ['assassins-keep', 'skulls-bay', 'sea-dragon-inn'],
      'The voyage between the two ports is not described.', 'Pirate Lord 1–3'),
    J('yrene-to-innish', 3, "Yrene's road to Innish", ['Yrene'], ['fenharrow', 'melisande', 'oakwald', 'innish', 'white-pig'],
      'Recalled: over the mountains into Melisande, through Oakwald, to Innish. Antica is her goal.', 'Healer 2'),
    J('desert-training-journey', 3, 'To the Red Desert', ['Celaena'], ['innish', 'yurpa', 'singing-sands', 'silent-fortress'],
      'By sea to Yurpa, then across the sands with a guide and on foot to the fortress.', 'Healer 6; Desert 1, 10'),
    J('xandria-excursion', 3, 'Ride to Xandria', ['Ansel', 'Celaena'], ['silent-fortress', 'xandria', 'desert-cleaver', 'silent-fortress'],
      'Out to the city around the Cleaver; back through it.', 'Desert 4–7'),
    J('prison-wagon', 3, 'The prison wagon', ['Celaena'], ['rifthold', 'oakwald', 'endovier'],
      'About two weeks in transit; this comes before the first book in story time.', 'Empire 12, ending'),
    J('wendlyn-inland', 4, 'Into Wendlyn', ['Celaena', 'Rowan'], ['rifthold-docks', 'wendlyn-port', 'varese', 'wendlyn-forest', 'mistward'],
      'By sea to the largest port, four days inland to Varese, then with Rowan to the outpost.', 'CoM 55–56; HoF 1–8'),
    J('ironteeth-summons', 4, 'The summons to the Gap', ['Manon'], ['fenharrow', 'adarlan', 'ferian-gap', 'omega'],
      'From Fenharrow to her grandmother in Adarlan, then to the gathering.', 'Chs. 4, 9, 12'),
    J('outpost-to-doranelle', 4, 'Doranelle and the coast', ['Aelin', 'Rowan'], ['mistward', 'doranelle', 'wendlyn-farewell-port'],
      'To Doranelle after the battle, then two weeks to the nearest port.', 'Chs. 57–60, 68'),
    J('return-to-rifthold', 5, 'Home to Rifthold', ['Aelin'], ['wendlyn-farewell-port', 'rifthold', 'the-vaults'],
      'By sea to Adarlan; the opening scene finds her in the Vaults.', 'HoF 68; QoS 2'),
    J('aedion-rescue', 5, "Aedion's rescue", ['Aelin', 'Aedion'], ['rifthold-dungeon', 'rifthold-castle', 'rifthold', 'rifthold-flat'],
      'Separate approaches to the ballroom, then a shared escape.', 'Chs. 15–19', [
        'Aedion only: brought up under guard to the ballroom platform.',
        'Aelin comes in through the servants’ hall with the performers; from here they leave together through the gardens.',
        'By carriage, with Lysandra’s help.',
        'On foot to the apartment.',
      ]),
    J('oakwald-rescue', 5, 'The Oakwald rescue', ['Aelin'], ['rifthold', 'oakwald', 'temis-temple', 'faliq-farm'],
      'To the forest meeting place, across the ravine shrine, to the Faliq farm.', 'Chs. 55–61'),
    J('elide-north', 5, 'Elide leaves Morath', ['Elide'], ['morath', 'oakwald'], 'With the witches, then on alone from Oakwald.', 'Chs. 82, 85'),
    J('aelin-north', 5, 'The ride north', ['Aelin', 'Aedion', 'Rowan', 'Lysandra'], ['rifthold', 'terrasen-border-stone'],
      'Three weeks to Terrasen’s border; no arrival in Orynth is shown.', 'Chs. 88–89'),
    J('rowan-to-skulls-bay', 6, "Rowan to Skull's Bay", ['Rowan', 'Dorian'], ['oakwald-crossroads', 'rifthold', 'skulls-bay', 'sea-dragon-inn'],
      'Rowan fetches Dorian from Rifthold; they reach Rolfe’s tavern.', 'Chs. 5–23'),
    J('aelin-to-skulls-bay', 6, "Aelin to Skull's Bay", ['Aelin', 'Aedion', 'Lysandra'], ['ilium', 'skulls-bay', 'sea-dragon-inn'],
      'By ship from Ilium to the same tavern.', 'Chs. 24–27'),
    J('marsh-expedition', 6, 'The marsh expedition', ['Aelin and companions'],
      ['skulls-bay', 'southbound-ship', 'eyllwe-coast', 'stone-marshes', 'sandrian-temple', 'eyllwe-coast'],
      'By sea to Eyllwe, inland to the temple and back to Ansel’s fleet. Anchorages and river junctions are unplaced.', 'Chs. 39–60'),
    J('to-antica', 7, 'The mission to Antica', ['Chaol', 'Nesryn'], ['rifthold', 'antica', 'antica-palace'],
      'Proposed in Rifthold; the sea crossing ends at the khagan’s palace.', 'QoS 84, 88; ToD 1–2'),
    J('rukhin-watchtower', 7, 'To the aerie and the watchtower', ['Nesryn', 'Sartaq'], ['antica', 'eridun-aerie', 'eidolon-watchtower', 'eridun-aerie'],
      'By ruk to the hearth, out to the watchtower and back.', 'Chs. 24–35'),
    J('rukhin-fells', 7, 'Into the Dagul Fells', ['Nesryn', 'Sartaq'], ['eridun-aerie', 'dagul-fells', 'eridun-aerie'],
      'A separate expedition into spider country.', 'Chs. 41–57'),
    J('aksara-visit', 7, 'To Aksara', ['Chaol', 'Yrene'], ['antica', 'aksara-oasis'], 'With the royal party to the desert retreat.', 'Chs. 32, 43–46'),
    J('southern-fleet', 7, 'The southern fleet sails', ['Southern army', 'Torre healers'], ['antica', 'narrow-sea'],
      'Departure only; no landing is shown in this book.', 'Chs. 67–68'),
    J('rescuers-to-camp', 8, 'On the trail', ['Elide', 'Rowan and companions'], ['doranelle', 'doranelle-east-camp'],
      'From Doranelle to the camp named as the new destination.', 'Chs. 21–31'),
    J('rescue-to-anielle', 8, 'From Wendlyn to Anielle', ['Aelin and companions'],
      ['doranelle-east-camp', 'wendlyn-cave-route', 'wendlyn-west-cove', 'anielle'],
      'Through the caves to the cove, on foot north for hours to an unnamed port, by ship to the northern continent, and to the siege instead of Terrasen.', 'Chs. 31–50'),
    J('last-march', 8, 'The last march to Orynth', ['Aelin', 'the allied army'],
      ['anielle', 'endovier', 'oakwald', 'perranth-mountains', 'theralis-plain', 'orynth'],
      'After Anielle the army camps about three miles from the Endovier mines while Aelin and Dorian go on into the abandoned camp. The Little Folk and the Lord of the North then guide the army by forest paths and through the mountains, not through Perranth city.',
      'Chs. 64–106',
      ['', 'Aelin and Dorian only; the army camps about three miles from the mines.', '', '', '', '']),
  ];

  /* ---------- codex ---------- */
  const C = (id, first, name, desc, more, extra) => Object.assign({ id, name, first, desc }, more ? { more } : {}, extra || {});
  const CODEX = [
    { id: 'people', title: 'People', list: [
      C('celaena', 1, 'Celaena Sardothien', 'Imprisoned assassin; she has spent a year at Endovier when Chaol arrives.', [
        [2, 'Beyond the opening her Fae form shows. Chaol establishes that she is Aelin Ashryver Galathynius; the genealogy names Mab as her mother Evalin’s grandmother.'],
        [6, 'Rowan identifies her as his wife.'],
        [8, 'Crowned queen in Orynth.'],
      ]),
      C('chaol', 1, 'Chaol', 'Captain of the Royal Guard and Celaena’s escort.', [
        [5, 'Dorian names him his Hand.'],
        [7, 'The Torre healers save him; his mobility varies with Yrene’s strength.'],
      ]),
      C('dorian', 1, 'Dorian', 'Crown prince of Adarlan and Celaena’s sponsor in the competition.', [
        [4, 'He is collared after helping Chaol escape.'],
        [5, 'He breaks the collar and becomes king.'],
      ]),
      C('nehemia', 1, 'Nehemia', 'Princess of Eyllwe. She names the Wyrdmark in the garden.'),
      C('cain', 1, 'Cain', 'Competitor sponsored by Perrington who confronts Celaena in the hall.'),
      C('brullo', 1, 'Brullo', 'Weapons Master and judge of the competition.'),
      C('nox', 1, 'Nox', 'A fellow competitor who practises with Celaena; she saves him during the wall Test.'),
      C('elena', 1, 'Elena', 'Brannon’s daughter, a Terrasen princess who became Gavin’s queen in Adarlan.'),
      C('gavin', 1, 'Gavin', 'First king of Adarlan; his sword Damaris lies in the tomb.'),
      C('brannon-galathynius', 1, 'Brannon', 'Fae king connected with Oakwald in the lore Celaena recounts; Elena’s father.', [
        [4, 'Aelin recalls the stags he brought from Wendlyn and the royal amulet.'],
      ]),
      C('erawan', 1, 'Erawan', 'Named in a legend that says Gavin’s sword killed him.', [
        [5, 'Gavin’s account tells of an ancient burial; the old king identifies Erawan as the present possessor.'],
      ], { note: 'The early mention is legend.' }),
      C('mort', 2, 'Mort', 'The bronze skull on the tomb door. He speaks, gives his name and tells of older magic.'),
      C('arobynn-hamel', 1, 'Arobynn Hamel', 'Celaena’s former master.', [
        [3, 'The prequels show what his agreements with Rolfe, Leighfer and Farran meant for her.'],
        [5, 'Lysandra kills him.'],
      ]),
      C('sam-cortland', 1, 'Sam', 'Remembered by Celaena.', [
        [2, 'His full name, Sam Cortland, is given.'],
        [3, 'The prequels show their alliance, relationship and his death.'],
      ]),
      C('archer-finn', 2, 'Archer Finn', 'Rifthold courtesan named by the king as a target.'),
      C('lysandra', 2, 'Lysandra', 'A former rival Celaena remembers at Davis’s masquerade.', [
        [3, 'The prequel shows their earlier rivalry.'],
        [5, 'Rowan recognises her as a shapeshifter.'],
      ]),
      C('aedion-ashryver', 2, 'Aedion Ashryver', 'The lost princess’s cousin, remembered by Dorian as a general.', [
        [4, 'He comes to court wearing a black ring that proves to be a replica.'],
        [5, 'Gavriel is his father.'],
      ]),
      C('maeve', 2, 'Maeve', 'A Fae queen credited, in Yellowlegs’s story, with banishing the Valg.', [
        [4, 'Ruler of Doranelle, which borders the kingdom of Wendlyn.'],
        [7, 'The kharankui say she is a Valg queen who came among the Fae.'],
      ]),
      C('rolfe', 3, 'Rolfe', 'Pirate lord of Skull’s Bay.', [[6, 'Lends a ship for the voyage to Eyllwe.']]),
      C('yrene-towers', 3, 'Yrene Towers', 'Healer from Fenharrow, working at the White Pig.', [[7, 'Trained at the Torre Cesme; she treats Chaol.']]),
      C('rowan-whitethorn', 4, 'Rowan Whitethorn', 'Fae warrior in Maeve’s service.', [[6, 'He calls Aelin his wife.']]),
      C('manon-blackbeak', 4, 'Manon Blackbeak', 'Blackbeak heir who leads a coven of thirteen.', [
        [6, 'Her father was a Crochan prince.'],
        [8, 'She meets her Crochan kin.'],
      ]),
      C('sorscha', 4, 'Sorscha', 'Palace healer who tends Dorian.'),
      C('elide-lochan', 4, 'Elide Lochan', 'Named as Cal and Marion’s daughter, whose fate is unknown.', [
        [5, 'She is held at Morath under Vernon.'],
      ]),
      C('nesryn-faliq', 5, 'Nesryn Faliq', 'City guard and rebel.'),
      C('lord-darrow', 6, 'Darrow', 'Terrasen lord who speaks for the majority in refusing to recognise Aelin.'),
    ] },
    { id: 'peoples', title: 'Peoples and orders', list: [
      C('champion', 1, "King's Champion", 'A position in the king’s service, decided by the competition.'),
      C('silent-assassins', 1, 'Silent Assassins', 'Celaena remembers training with them.', [[3, 'Their Master, Ilias and Ansel at the oasis fortress.']]),
      C('crochans', 2, 'Crochans', 'Dorian knows the legend of the Crochan queens, the Ironteeth clans and their land.', [
        [6, 'Manon learns her father was a Crochan.'],
        [8, 'Manon meets Glennis.'],
      ]),
      C('thirteen', 4, 'The Thirteen', 'Manon’s coven; Blackbeak, Blueblood and Yellowlegs are separate clans.'),
      C('rukhin', 7, 'Ruk riders', 'Riders commanded by Sartaq; Kadara is his ruk.'),
    ] },
    { id: 'lore', title: 'Names, objects and powers', list: [
      C('lillian-cover', 1, 'Lillian Gordaina', 'The cover name Dorian gives Celaena, with a Bellhaven merchant family.'),
      C('elentiya', 1, 'Elentiya', 'A name Nehemia gives Celaena.'),
      C('wyrdmarks', 1, 'Wyrdmarks', 'Marks in the garden paving that Nehemia names.'),
      C('wyrdgate', 1, 'The Wyrd and its gates', 'A theory of travel between worlds, an observed summoning and Nehemia’s account.'),
      C('damaris', 1, 'Damaris', 'Gavin’s sword, kept in the tomb.'),
      C('eye-of-elena', 1, 'Eye of Elena', 'The amulet Celaena finds in her hand after meeting Elena; Dorian later names it.'),
      C('wyrdkeys', 2, 'Wyrdkeys', 'Three hidden objects; Yellowlegs names them and Elena’s hiding place is found empty.'),
      C('goldryn', 4, 'Goldryn', 'Athril’s sword, recovered from the frozen cave; not Gavin’s Damaris.'),
      C('abraxos', 4, 'Abraxos', 'Manon’s wyvern.'),
      C('traveling-mirror', 6, 'The mirror', 'A witch mirror recovered at Sandrian. Aelin and Manon use it to witness memories of the past.'),
      C('the-yielding', 6, 'The Yielding', 'A witch’s last expenditure of power, discussed by Manon and Dorian.', [[8, 'The Thirteen use it at Orynth.']]),
    ] },
  ];

  const LEGEND = Object.keys(BOOKS).map((k) => {
    const b = BOOKS[k];
    return [b.n + ' · ' + b.y, b.title];
  });

  return {
    id: 'throne-of-glass',
    layout: 'cards',
    meta: {
      title: 'The Throne of Glass Atlas',
      series: 'Throne of Glass',
      author: 'Sarah J. Maas',
      years: '2012–2018',
      publisher: 'Bloomsbury',
      notice:
        "An unofficial fan atlas of Sarah J. Maas's Throne of Glass series, for personal, non-commercial use; not " +
        'endorsed by or affiliated with the author or Bloomsbury. Names belong to their rights holders. No maps, ' +
        'art or quotations are reproduced; places are listed without positions.',
      srcnote:
        'Sources: the eight books in the author’s reading order, the printed maps (2012 and 2023 editions) for names, ' +
        'and chapter guides checked against the novels for selected chapters (docs/universes/packs/throne-of-glass/sources.md).',
    },
    /* salt white, iron grey, pale glass (research.md §1) */
    theme: {
      void: '#0a0c0f',
      deep: '#12161b',
      panel: 'rgba(20, 25, 31, 0.86)',
      accent: '#a9c3d9',
      accentHi: '#eef3f7',
      accentLo: '#46586a',
      chrome: '#f1f4f7',
      text: '#e3e8ed',
      muted: '#a3adb7',
      faint: '#6c7782',
      line: 'rgba(214, 226, 238, 0.15)',
      lineStrong: 'rgba(200, 222, 240, 0.45)',
      ink: '#0b0e12',
      chromeGrad: 'linear-gradient(180deg, #ffffff 0%, #d4dde6 45%, #8a99a8 72%, #eaf2f8 100%)',
    },
    books: BOOKS,
    spoilers: { mode: 'cumulative', start: 'choose', all: false },
    ui: {
      bookLabel: 'Completed through',
      editorialNote: 'This atlas supplies the grouping or display label.',
      booksAria: 'The last Throne of Glass book you have finished, in the author’s reading order',
      placesTitle: 'Places',
      gateText:
        'Pick the last book you have finished, in the author’s reading order (The Assassin’s Blade is third). ' +
        'Anything first met in a later book stays hidden, including in links, events and journeys.',
      chronNote: 'Major scenes per book, in chapter order. Facts from one book unlock together when you finish it.',
      journeysNote:
        'Journeys are ordered stops only. Routes, distances and the legs between stops are not drawn or measured.',
      codexNote: 'Short reference entries; each appears from the book where it is first described.',
    },
    intro: {
      text:
        "Explore Sarah J. Maas's eight Throne of Glass books through places, events and journeys. Nothing is " +
        'placed on a map: places are cards linked by where they sit. The reading gate follows the author’s ' +
        'recommended order; the Chronological switch only moves the prequel collection first.',
      coverage:
        'Coverage: major places, scenes and journeys from all eight books, researched chapter by chapter. Some ' +
        'chapter-guide details are still awaiting a full canon audit, and cross-series connections are not shown.',
      legend: LEGEND,
    },
    groups: [
      { id: 'lands', name: 'Lands and seas' },
      { id: 'beyond', name: 'Beyond Erilea' },
    ],
    worlds: WORLDS,
    events: EVENTS,
    journeys: JOURNEYS,
    codex: CODEX,
  };
})();
