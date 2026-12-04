/* =====================================================================================================
   MIDDLE-EARTH: world-only reference-card pack (schema: docs/atlas/PACK_FORMAT.md §6.1, §22).
   BUILD (awaiting build audit). Not a complete atlas, canon clearance or release.

   Research: docs/universes/packs/lord-of-the-rings/ — research.md at 219fdfb3d39b028822cb00a48ab49e695a0f46f4,
   sources.md at 3c21d07fcc712bc86816d7e59374d316bfe1f8d4, research-addendum.md (ME-SA-01..23) and the builder
   review research-review.md (the build authority).

   Rules followed here:
   * Five reading gates in publication order: 1 The Hobbit, 2 Fellowship, 3 Two Towers, 4 Return of the King,
     5 The Silmarillion. The appendices of The Return of the King are a separate opt-in switch (`extras`, engine
     EC-5): appendix-only cards and lines carry `layer:'app'` (or a third `'app'` element on a `more` line) and stay
     hidden until the reader turns the switch on, even after the last chapter (research-addendum Q2, ME-B03).
     `layerFree:5` marks appendix facts that The Silmarillion also discloses. The gate is the whole volume ("completed through"). The research
     gates by chapter; where a record's facts span chapters of one volume they unlock together at the end of that
     volume, and anything first disclosed in a later volume is a `more` addition behind its own gate (Known gaps,
     row 4: "withhold later facts at the earlier display").
   * layout:"cards": no map, no pins, no coordinates, no route lines. Parent links are physical groupings from the
     research's parent table, never political claims. `lift:true` sites (engine option) show before their
     research parent opens, under the nearest open ancestor, as the research asks.
   * Later names are never shown early: a place keeps its earliest label and gains the later name in `more`.
   * Copy is short paraphrase of the research's (C) rows. No quotations, maps, art or adaptation details.
   ===================================================================================================== */
(window.ATLAS_PACKS = window.ATLAS_PACKS || {})['lord-of-the-rings'] = (function () {
  const BOOKS = {
    1: { n: 'H', title: 'The Hobbit', y: 1937, c: '#c9b26a' },
    2: { n: 'I', title: 'The Fellowship of the Ring', y: 1954, c: '#9cc08a' },
    3: { n: 'II', title: 'The Two Towers', y: 1954, c: '#8fb3c8' },
    4: { n: 'III', title: 'The Return of the King', y: 1955, c: '#d9c58a' },
    5: { n: 'S', title: 'The Silmarillion', y: 1977, c: '#b7a6d9' },
  };
  const WORK = {
    1: 'The Hobbit',
    2: 'The Fellowship of the Ring',
    3: 'The Two Towers',
    4: 'The Return of the King',
    5: 'The Silmarillion',
  };

  /* ---------- places ---------- */
  /* S(id, first, name, type, parent, desc, extra): `parent` is a site id in the same world, or null. */
  const S = (id, first, name, type, parent, desc, extra) =>
    Object.assign({ id, first, name, type, desc }, parent ? { parent } : {}, extra || {});
  const lift = { lift: true };

  const ME = [
    /* Eriador and the Shire */
    S('eriador', 2, 'Eriador', 'Region', null,
      'Western lands between the Blue Mountains and the Misty Mountains; a region broader than the Shire.', {
        more: [[4, 'Appendix A gives its southern river limits, the Greyflood and the Glanduin.', 'app']],
      }),
    S('shire', 2, 'The Shire', 'Region', 'eriador',
      'Hobbit homeland. The Prologue divides it into four Farthings, with the marches outside them.', {
        facts: [['Spans in the Prologue', '40 leagues from the Far Downs to the Brandywine Bridge; 50 leagues from the northern moors to the southern marshes']],
        note: 'These spans describe the early Shire, before the Westmarch was added in S.R. 1452.',
      }),
    S('hobbiton', 1, 'Hobbiton', 'Village', 'shire', "Bilbo's home village; the auction notice gives its address.", lift),
    S('bag-end', 1, 'Bag End', 'Home under the Hill', 'hobbiton',
      'Bilbo hosts an unplanned gathering of dwarves here, and the expedition is planned indoors.', {
        more: [[2, 'After vanishing from his party Bilbo comes back indoors and leaves his ring here for Frodo; Gandalf later tests it by the fire.']],
      }),
    S('party-field', 2, 'Party field', 'Field', 'hobbiton',
      "Field south of Bag End's front door, beside Bagshot Row, where the pavilion for Bilbo's birthday party stands.", {
        more: [[4, 'Sam finds the party tree felled. He plants a silver nut where it stood, and a mallorn grows.']],
      }),
    S('bywater', 1, 'Bywater', 'Village', 'shire', 'Settlement near Hobbiton; Bilbo hurries to its inn to join the company.',
      Object.assign({ more: [[4, 'The returning hobbits fight a battle here.']] }, lift)),
    S('green-dragon', 1, 'Green Dragon Inn', 'Inn', 'bywater',
      'Bilbo finds Balin at the door, and the journey begins.'),
    S('ivy-bush', 2, 'Ivy Bush', 'Inn', 'shire',
      'Inn on the Bywater road where the Gaffer talks about the Baggins family. A different inn from the Green Dragon.'),
    S('maggot-farm', 2, "Farmer Maggot's farm", 'Farm', 'shire',
      'Farm in the Marish. Maggot feeds the travelling hobbits and drives them to the lane by the ferry, where Merry meets them.'),
    S('bucklebury-ferry', 2, 'Bucklebury Ferry', 'River crossing', 'eriador',
      'Ferry over the Brandywine, planned as the way into Buckland. Merry poles the hobbits across and the pursuing figure is left on the far stage.',
      { note: 'Farmer Maggot does not make the crossing.' }),
    S('crickhollow', 2, 'Crickhollow', 'House', 'eriador',
      'House in Buckland, across the Brandywine. An apparent permanent move there gives Frodo cover for leaving Bag End.',
      { note: 'In Buckland, not inside one of the four Farthings.' }),
    S('old-forest', 2, 'Old Forest', 'Woodland', 'eriador',
      "Woodland beyond Buckland. The hobbits' chosen way carries them into the Withywindle valley."),
    S('tom-house', 2, "Tom Bombadil's house", 'Refuge', 'eriador', 'Refuge after the forest, where Goldberry welcomes the hobbits.'),
    S('barrow', 2, 'Barrow on the Downs', 'Burial mound', 'eriador', 'A wight traps the travellers inside this mound.'),
    S('bree', 2, 'Bree', 'Village', 'eriador', 'Settlement on the East Road, where Men and hobbits live in homes around the hill.'),
    S('prancing-pony', 2, 'The Prancing Pony', 'Inn', 'bree', 'Bree inn. Butterbur receives Frodo under an assumed surname.', {
      more: [[4, 'The returning hobbits visit Butterbur here.']],
    }),
    S('weathertop', 2, 'Weathertop', 'Hill', 'eriador',
      'Hill that Strider names as a destination in Bree. Strider calls it Amon Sûl; a ring of fallen stone on its crown marks the old watchtower. The attack comes in the dell below the summit, while only three of the travellers climb to the crown.'),
    S('last-bridge', 2, 'Last Bridge', 'Road bridge', 'eriador',
      'Bridge carrying the road over the Hoarwell (Mitheithel) before the Ford. Strider finds a beryl on it; Glorfindel later says he left it as a token.'),
    S('troll-clearing', 1, "Trolls' clearing", 'Clearing', 'eriador',
      'Clearing by the road where the three trolls are caught by dawn and turned to stone. Separate from their cave.',
      Object.assign({ more: [[2, 'Strider and the hobbits come on the stone trolls still standing here.']] }, lift)),
    S('bruinen-ford', 2, 'Ford of Bruinen', 'River crossing', 'eriador',
      'Crossing on the approach to Rivendell, where floodwater cuts off the pursuing Riders.'),
    S('rivendell', 1, 'Rivendell', 'Valley', 'eriador',
      'Valley west of the Misty Mountains. Gandalf names it before the company descends into it.', Object.assign({
        more: [
          [2, "A dream names Imladris, identified with Elrond's valley. Frodo recovers here and the Council meets."],
          [4, 'Appendix B dates its founding as a refuge to S.A. 1697.', 'app'],
          [5, 'Of the Rings of Power tells how Elrond founded the refuge after Eregion fell.'],
        ],
      }, lift)),
    S('last-homely-house', 1, 'Last Homely House', 'House', 'rivendell',
      "Elrond's house in the valley, where he reads the travellers' finds."),
    S('troll-hoard', 1, "Trolls' cave", 'Cave', 'eriador',
      'A key opens the cave where trolls keep provisions, money and weapons. Separate from the outdoor encounter.',
      Object.assign({ more: [[2, 'Strider and Merry look into the abandoned cave on the way to the Ford.']] }, lift)),
    S('eregion', 2, 'Eregion', 'Region', 'eriador',
      'Elven land near the western gate of Moria, named for its ring-making. Gandalf identifies Hollin as Eregion.', {
        more: [
          [4, 'Appendix B: laid waste in S.A. 1697.', 'app'],
          [5, 'Of the Rings of Power expands the history of its smiths.'],
        ],
      }),
    S('ost-in-edhil', 5, 'Ost-in-Edhil', 'City', 'eregion', 'Elvish city of Eregion, with a road to the western gate of Khazad-dûm.'),
    S('arnor', 2, 'Arnor', 'Kingdom', 'eriador',
      'Northern kingdom of the exiles. Elrond explains the northern and southern realms and the decline of the northern line.'),
    S('annuminas', 2, 'Annúminas', 'City', 'arnor', 'City beside Lake Evendim, whose ruin Elrond speaks of.', {
      more: [
        [4, 'The lake is also called Nenuial.', 'app', 5],
        [5, "Elendil's chief city."],
      ],
    }),
    S('lindon', 4, 'Lindon', 'Region', null,
      'Named in the northern annals of Appendix A. Appendix B places it west of the Blue Mountains, on both sides of the Lune.',
      { more: [[5, 'Elendil comes ashore here after the Downfall.']], layer: 'app', layerFree: 5 }),
    S('grey-havens', 2, 'Grey Havens', 'Harbour', 'lindon',
      'Western harbour beyond the Shire where High Elves dwell. Galdor comes to the Council from the Havens.', Object.assign({
        more: [
          [3, 'Gandalf names it Mithlond, in the Gulf of Lune.'],
          [4, 'Frodo and Bilbo sail from here; Sam, Merry and Pippin watch from the quay until the ship is lost to sight.'],
        ],
      }, lift)),
    S('blue-mountains', 2, 'Blue Mountains', 'Mountains', null, 'Range on the west side of Eriador; dwarves travel to their mines there.', {
      more: [
        [4, 'Elvish name: Ered Luin.', 'app', 5],
        [5, 'The migrating Elves cross these mountains into Beleriand.'],
      ],
    }),

    /* The Misty Mountains */
    S('misty-mountains', 1, 'Misty Mountains', 'Mountain chain', null,
      "Range that Balin distinguishes from the company's distant goal. The company tries a high crossing and escapes through tunnels.",
      { more: [[2, 'The Fellowship tries a different route farther south.']] }),
    S('caradhras', 2, 'Caradhras', 'Mountain', 'misty-mountains',
      'Mountain on the Redhorn route. Snow forces the travellers back before they complete the crossing.',
      { note: 'The pass on its flank and the summit are different features.' }),
    S('moria', 1, 'Moria', 'Mines', 'misty-mountains', 'Thorin mentions its goblins at Bag End; Elrond later speaks of the mines.', {
      more: [[2, "Glóin gives the Dwarvish name Khazad-dûm. The Fellowship passes through it and finds Balin's tomb."]],
    }),
    S('chamber-of-records', 2, 'Chamber of Mazarbul', 'Chamber', 'moria',
      "Room in Moria where the company finds Balin's tomb. Gandalf reads a damaged record there, and the company fights in it before fleeing to the bridge.",
      { note: "Balin is buried here; the record says he was killed outside, at Mirrormere." }),
    S('goblin-hall', 1, "Great Goblin's hall", 'Cavern', 'misty-mountains',
      'Captors bring Bilbo and the dwarves here after seizing them in a mountain shelter.'),
    S('underground-lake', 1, "Gollum's lake", 'Underground water', 'misty-mountains',
      'Water deep in the tunnels where Bilbo meets Gollum. He has already picked up a ring in a passage.',
      { more: [[2, 'A different passage from the mines near Caradhras.']] }),
    S('lower-gate', 1, "Goblins' back door", 'Mountain exit', 'misty-mountains', 'A watched exit; Bilbo squeezes out past the guards.'),
    S('eyrie', 1, "Eagles' eyrie", 'Mountain refuge', 'misty-mountains', 'Rocky perch where Bilbo first drops from Dori’s legs. An eagle then carries him on to the great shelf where the others are gathered; supper is cooked there and he sleeps the night.'),
    S('dimrill-dale', 2, 'Dimrill Dale', 'Valley', 'misty-mountains',
      'Eastern mountain valley named by Gimli, the intended descent from the Redhorn pass. The company escapes Moria on this side instead.'),
    S('mirrormere', 2, 'Mirrormere', 'Lake', 'dimrill-dale',
      'Lake in Dimrill Dale. Gimli, Frodo and Sam leave the trail to look into its water. The record found in Moria says Balin was killed here, long before, when he came to look into the lake alone.'),

    /* Wilderland */
    S('wilderland', 1, 'Wilderland', 'Region', null,
      'Eastern region beyond the Misty Mountains, on the way to the Lonely Mountain.'),
    S('mirkwood', 1, 'Mirkwood', 'Forest', 'wilderland',
      'Forest Thorin recognizes on the map. The travellers reach its edge, cross a stream and lose their way.', {
        more: [
          [2, 'The Prologue gives its older name, Greenwood the Great.'],
          [4, 'Appendix B: after the war it is renamed Eryn Lasgalen and divided.', 'app'],
        ],
      }),
    S('forest-gate', 1, 'Forest Gate', 'Forest entrance', 'mirkwood',
      'Entrance of the elf-path on the western edge of the forest, where Gandalf leaves the company. The company enters the forest here.'),
    S('enchanted-stream', 1, 'Dark stream', 'Stream', 'mirkwood',
      'Stream across the forest path that Beorn warns of. The company crosses by boat; Bombur falls in and must be carried asleep.',
      { note: 'Not the cargo river below the Elvenking’s halls.' }),
    S('elf-halls', 1, "Elvenking's halls", 'Halls', 'mirkwood',
      'Thorin is held here before his companions. Bilbo slips in behind them and finds a water exit used for cargo.', {
        more: [[2, 'The king is Thranduil, father of Legolas, in northern Mirkwood.']],
      }),
    S('dol-guldur', 1, "The Necromancer's stronghold", 'Stronghold', 'mirkwood',
      "Gandalf recalls finding Thorin's father in its dungeons. Bilbo later hears of the Necromancer's expulsion from southern Mirkwood.",
      {
        more: [
          [2, 'Gandalf names it Dol Guldur and identifies the Necromancer as Sauron.'],
          [4, 'Appendix B: Celeborn crosses the Anduin, its destruction begins, and Galadriel brings down its walls.', 'app'],
        ],
      }),
    S('beorn-house', 1, "Beorn's house", 'Homestead', 'wilderland',
      'The company receives shelter and help for the road. Bilbo and Gandalf stay here over winter on the way home.'),
    S('long-lake', 1, 'Long Lake', 'Lake', 'wilderland', 'Lake Thorin proposes as a landmark; the raft reaches it from the Forest River.'),
    S('lake-town', 1, 'Lake-town', 'Town', 'long-lake',
      'Town built on piles out from the shore, linked to land by a bridge; old rotting piles along the shore mark an earlier, larger town. It burns in the dragon’s attack, and the survivors plan a new town farther north along the shore. Balin later reports that the new town prospers.'),
    S('forest-river', 1, 'Forest River', 'River', 'wilderland', 'Waterway from the woodland realm to Long Lake; Bilbo rides it downstream with the barrels.'),
    S('running-river', 1, 'Running River', 'River', 'wilderland',
      'River flowing from the Mountain past Dale into Long Lake, entering it apart from the Forest River.'),
    S('mountain', 1, 'The Lonely Mountain', 'Mountain', 'wilderland',
      "Former home of Thorin's people, lost to a dragon. Balin names it as the goal beyond the mountain range.", {
        more: [
          [2, 'The Prologue calls it Erebor.'],
          [4, 'Appendix B: survivors of a later Battle of Dale shelter in Erebor.', 'app'],
        ],
      }),
    S('west-door', 1, 'Hidden door', 'Entrance', 'mountain',
      'A way into the halls shown on the map. Elrond reads its directions; Bilbo recognizes the moment to try the key.'),
    S('ravenhill', 1, 'Ravenhill', 'Watch-post', 'mountain',
      "Summit watch-post at the end of the Mountain's southern spur. Bilbo stands here with the Elves during the battle and wakes here afterwards."),
    S('dale', 1, 'Dale', 'Town', 'wilderland', 'Ruined town below the Mountain. News of its rebuilding under Bard comes at the end.', {
      more: [
        [2, 'Glóin reports a threat to King Brand.'],
        [4, 'Appendices A and B: Brand and Dáin fall in a later Battle of Dale.', 'app'],
      ],
    }),
    S('iron-hills', 1, 'Iron Hills', 'Hills', 'wilderland', "Hills east of the Lonely Mountain, home of Dáin's people. Thorin sends to them for aid."),
    S('withered-heath', 1, 'Withered Heath', 'Upland', 'wilderland',
      'Northern upland in the Grey Mountains that Thorin mentions as a place where dragons bred. Bilbo does not go there.'),

    /* The Great River */
    S('anduin', 1, 'The Great River', 'River', null,
      'River east of the Misty Mountains. The eagles set the travellers down on a rock in it.',
      { more: [[2, 'Named Anduin in the Prologue. It continues south into Gondor, and the Fellowship later goes down it by boat.']] }),
    S('carrock', 1, 'Carrock', 'Rock in the river', 'anduin',
      'Rock in the Great River where the eagles set their passengers down. The company leaves it by a ford of stones at its foot.'),
    S('gladden-fields', 2, 'Gladden Fields', 'Floodplain', null, 'Floodplain beside the Anduin, scene of two losses on the river far apart in time.',
      { note: 'The text gives no shared point for the two incidents.' }),
    S('golden-wood', 2, 'Lothlórien', 'Woodland', null,
      "Woodland refuge, home of Arwen's mother's kin, which the diminished company enters with Aragorn leading.",
      { more: [[4, 'Appendix B: Lórien drives back three attacks during the war.', 'app']] }),
    S('nimrodel-stream', 2, 'Nimrodel', 'Stream', 'golden-wood',
      'Stream on the edge of Lórien. The company fords it and sleeps near its falls; Legolas tells of the Elf-maiden who shares its name.'),
    S('silverlode', 2, 'Silverlode', 'River', null,
      'River also called Kibil-nâla. It rises in Dimrill Dale below Mirrormere, and the company follows it for miles before reaching the eaves of Lórien. Within the Wood they cross it by rope and later set out from a landing on it.'),
    S('cerin-amroth', 2, 'Cerin Amroth', 'Mound', 'golden-wood',
      'Mound in Lórien named by Haldir. The company stops here before the city, and Frodo finds Aragorn lost in memory at its foot.',
      { more: [[4, "Appendix A: Aragorn and Arwen were betrothed on the hill, and much later Arwen's grave is made there.", 'app']] }),
    S('caras-galadhon', 2, 'Caras Galadhon', 'City', 'golden-wood',
      'City in Lothlórien. Haldir brings the eight to its entrance; the audience with Celeborn and Galadriel follows.'),
    S('sarn-gebir', 2, 'Sarn Gebir', 'Rapids', 'anduin', 'Rapids that the company passes by carrying boats and baggage along the western bank.'),
    S('argonath', 2, 'Argonath', 'River landmark', null,
      'Named at the Council. Two great carved kings stand one on either side of the river, both facing north toward the approaching boats; the company passes between them.'),
    S('nen-hithoel', 2, 'Nen Hithoel', 'Lake', 'anduin', 'Lake on the Anduin above Rauros, entered after the Argonath.'),
    S('rauros', 2, 'Rauros', 'Falls', 'anduin', 'Falls of the Anduin below Nen Hithoel.', {
      more: [[3, "The companions send Boromir's boat toward the falls."]],
    }),
    S('emyn-muil', 2, 'Emyn Muil', 'Hills', null, 'Broken uplands about the river, described by Celeborn before the travellers reach them.', {
      more: [[3, 'Frodo and Sam descend the eastern hills, where Gollum joins them.']],
    }),
    S('amon-hen', 2, 'Amon Hen', 'Hill', 'emyn-muil', 'Hill of Sight on the western side of the lake, with a high seat.'),
    S('parth-galen', 2, 'Parth Galen', 'Landing', 'amon-hen', 'Lawn running from the foot of Amon Hen to the west shore, the last shared camp.'),
    S('east-bank', 2, 'East bank of the Anduin', 'Landing', null,
      "Frodo and Sam go down the western arm past the island's southern end, cross the current and hide their boat below the southern slope of Amon Lhaw."),

    /* Rohan, Isengard and Fangorn */
    S('rohan', 2, 'Rohan', 'Realm', null, 'Realm by the White Mountains, which Gandalf calls the Riddermark of Rohan; he crosses it after his escape.', {
      more: [
        [3, 'Its riders call it the Mark: Éomer names Théoden Lord of the Mark. The hunters cross its grasslands.'],
        [4, 'Appendix A: Cirion granted the land between the Anduin and the Isen to the newcomers.', 'app'],
      ],
    }),
    S('edoras', 2, 'Edoras', 'Town', 'rohan', 'Seat of the lord of Rohan.', {
      more: [
        [3, 'The visitors climb the hill to its hall.'],
        [4, 'Théoden is buried at Edoras.'],
      ],
    }),
    S('meduseld', 3, 'Meduseld', 'Hall', 'edoras', "Théoden's hall. Háma meets the visitors at the door."),
    S('hornburg', 3, 'Hornburg', 'Fortress', 'rohan',
      "Stronghold at Helm's Gate. Helm's Deep is the ravine; the Hornburg and the wall are distinct features."),
    S('glittering-caves', 3, 'Glittering Caves', 'Caves', 'rohan',
      "Caves in the gorge of Helm's Deep, behind the Hornburg and its wall, where the people, provisions and beasts shelter during the battle. Gimli describes them and Gandalf calls them Aglarond.", {
        more: [
          [4, 'Legolas visits them with Gimli after the war.'],
          [4, 'Appendix A: Gimli later becomes lord of the caves, and his people make new gates for Minas Tirith.', 'app'],
        ],
      }),
    S('dunharrow', 3, 'Dunharrow', 'Refuge', 'rohan', 'Mountain refuge that Théoden proposes for his people.', {
      more: [
        [4, 'It lies above Harrowdale. The host musters here; Aragorn passes through first.'],
        [4, 'The mustering ground, the road and the entrance to the Paths of the Dead are different places.'],
      ],
    }),
    S('isengard', 2, 'Isengard', 'Enclosure', null, "Saruman's enclosure, where Gandalf reports he was held.", {
      more: [
        [3, 'The riders find the enclosure ruined.'],
        [4, 'Treebeard greets the returning party in its replanted grounds.'],
      ],
    }),
    S('orthanc', 2, 'Orthanc', 'Tower', 'isengard', 'Tower within Isengard, where Gandalf reports he was imprisoned.', {
      more: [[3, 'The tower still stands at the parley with Saruman.']],
    }),
    S('dol-baran', 3, 'Dol Baran', 'Hill and camp', null, 'Hill and campsite near Isengard after the parley.'),
    S('fangorn', 2, 'Fangorn', 'Forest', null, 'Forest whose birds Aragorn identifies from afar.', {
      more: [[3, 'The captives escape near it and meet Treebeard; the hunters meet Gandalf, returned.']],
    }),
    S('wellinghall', 3, 'Wellinghall', 'Ent-house', 'fangorn', "Treebeard's home, where he takes the hobbits for the night."),
    S('derndingle', 3, 'Derndingle', 'Hollow', 'fangorn', 'Hollow south of Wellinghall where the Ents gather for the Entmoot.'),

    /* Gondor and Mordor */
    S('gondor', 2, 'Gondor', 'Realm', null,
      'Southern realm of the exiles. The Council distinguishes its former seat on the Anduin from the present seat at Minas Tirith.'),
    S('minas-tirith', 2, 'Minas Tirith', 'City', 'gondor', 'City of Gondor, once called Minas Anor.', {
      more: [[4, 'Gandalf and Pippin climb its levels to the Citadel, where the Steward receives them below the empty throne. The new White Tree is later planted in the court of the fountain.']],
    }),
    S('city-gate', 4, 'Gate of the City', 'Gate', 'minas-tirith',
      'Main gate of Minas Tirith, broken in the siege. The coronation is held before it, and the crowned king then enters the city.'),
    S('rath-dinen', 4, 'Rath Dínen', 'Street of tombs', 'minas-tirith',
      'The Silent Street, reached through Fen Hollen, with the House of the Stewards where Denethor builds his pyre.',
      { more: [[4, 'The withered White Tree is laid to rest here.']] }),
    S('healing-houses', 4, 'Houses of Healing', 'Houses', 'minas-tirith',
      'Houses in the sixth circle near the south wall, where the wounded are tended after the battle.'),
    S('mindolluin-hallow', 4, 'Hallow on Mindolluin', 'Mountain hallow', 'gondor',
      'High place on Mount Mindolluin above the city, where Gandalf takes Aragorn and they find a sapling of the White Tree.'),
    S('pelennor', 4, 'Pelennor Fields', 'Fields', 'gondor', 'Land outside Minas Tirith, reached by armies over land and by river.'),
    S('gondor-harlond', 4, 'Harlond', 'River quays', 'gondor', 'Quays at the southern edge of the Pelennor, outside the city levels.'),
    S('osgiliath', 2, 'Osgiliath', 'City', 'gondor',
      'Old capital on both banks of the Anduin, between Minas Anor and Minas Ithil, whose decline the Council describes.', {
        more: [[4, "Faramir's retreat shows the changing front."]],
      }),
    S('pelargir', 4, 'Pelargir', 'Harbour', 'gondor', 'Harbour on the Anduin that Aragorn names as his destination. The account of the captured fleet comes later.'),
    S('erech', 4, 'Stone of Erech', 'Meeting place', 'gondor', 'Meeting place beyond the mountain passage, where Aragorn summons the oathbreakers.'),
    S('druadan-forest', 4, 'Drúadan Forest', 'Wooded hills', 'gondor', 'Wooded hills of East Anórien, where the riders camp and hear drums.'),
    S('stonewain-valley', 4, 'Stonewain Valley', 'Valley', 'druadan-forest',
      'Valley of an old cart road that Ghân-buri-Ghân describes and guides the riders through, past the blocked main road.'),
    S('ithilien', 2, 'Ithilien', 'Region', 'gondor', "Gondor's eastern lands across the Anduin, under pressure from the enemy in Boromir's account.", {
      more: [[3, "Frodo and Sam meet Faramir's Rangers here."]],
    }),
    S('henneth-annun', 3, 'Henneth Annûn', 'Refuge', 'ithilien', "The Rangers' refuge behind a waterfall; the pool below is guarded."),
    S('crossroads', 3, 'Cross-roads', 'Road junction', 'ithilien', 'Junction where the fallen head of a carved king catches the evening light.'),
    S('cormallen', 4, 'Field of Cormallen', 'Field', 'ithilien', 'Field near Henneth Annûn where the recovered hobbits are honoured.'),
    S('paths-dead', 4, 'Paths of the Dead', 'Passage', null, "Passage under the mountains from the Dunharrow side, taken by Aragorn's company."),
    S('minas-morgul', 2, 'Minas Morgul', 'City', null, 'Stronghold by the Mountains of Shadow, once Minas Ithil, renamed after its capture.', {
      more: [[3, 'The hobbits watch an army leave it, from outside the city.']],
    }),
    S('stairs-cirith-ungol', 3, 'Stairs of Cirith Ungol', 'Ascent', null, 'Climb above the Morgul valley toward the pass.'),
    S('shelob-lair', 3, "Shelob's lair", 'Tunnel', null, 'Tunnel on the pass, crossed by the light of the phial.'),
    S('cirith-gate', 3, 'Under-gate of Cirith Ungol', 'Threshold', null,
      'Barred doors at the end of the Orc passage, where Sam is shut out from the captive Frodo.',
      { note: 'A different threshold from the main gate of the tower.' }),
    S('mordor', 2, 'Mordor', 'Realm', null, 'Realm east of the Anduin whose danger Gandalf explains at Bag End.', {
      more: [[4, 'The hobbits cross it in disguise and are swept into a marching column.']],
    }),
    S('mount-doom', 2, 'Orodruin', 'Mountain', 'mordor',
      'Gandalf says the Cracks of Doom within it could destroy the Ring; in Gondor it is called Mount Doom.', {
        more: [[4, 'A road leads to a door in its side; inside, the quest ends at the Cracks of Doom.']],
      }),
    S('sammath-naur', 4, 'Sammath Naur', 'Chambers of Fire', 'mount-doom',
      'The Chambers of Fire inside the mountain, entered by the door in its side, with the Crack of Doom at their brink.'),
    S('barad-dur', 2, 'Barad-dûr', 'Fortress', 'mordor', "Sauron's Dark Tower, which Gandalf distinguishes from Mirkwood's stronghold.", {
      more: [[4, 'It falls after the Ring is destroyed.']],
    }),
    S('cirith-tower', 3, 'Tower of Cirith Ungol', 'Tower', 'mordor', 'Tower seen beyond the stairs, on the Mordor side of the pass.', {
      more: [[4, 'Sam enters by its main gate and finds Frodo.']],
    }),
    S('morannon', 2, 'Black Gate', 'Gate', 'mordor',
      "Gate closing the gap between two ranges at Mordor's north-western approach. Elrond recalls the battle outside it.", {
        more: [
          [3, 'Also called the Morannon. Frodo sees it from a vantage point, and the travellers turn south.'],
          [4, 'The western captains face the enemy before it.'],
        ],
      }),
    S('dead-marshes', 2, 'Dead Marshes', 'Wetland', null, 'Marshes on the approach to Mordor, where Aragorn tracked Gollum.', {
      more: [[3, 'Gollum leads the hobbits across; they see lights and faces in the water.']],
    }),
    S('dagorlad', 2, 'Dagorlad', 'Battle plain', null, 'Plain before the Black Gate where Elrond fought in the Last Alliance.', {
      more: [[3, 'Gollum says the marshes have spread over graves.']],
    }),

    /* The Elder Days in Middle-earth */
    S('beleriand', 2, 'Beleriand', 'Region', null, 'Western lands of the Elder Days, named by Elrond at the Council.', {
      more: [[5, 'The Quenta surveys its realms and rivers; at the end of the War of Wrath it is broken and drowned.']],
      note: 'Its former extent is not the later Third Age coastline.',
    }),
    S('doriath', 2, 'Doriath', 'Realm', 'beleriand', 'Realm with which Elrond identifies Lúthien.', {
      more: [
        [4, "Appendix A names Thingol its king and Melian Lúthien's mother.", 'app'],
        [5, 'A guarded woodland realm, which loses its protection after Thingol dies.'],
      ],
    }),
    S('menegroth', 5, 'Menegroth', 'Halls', 'doriath', "Thingol's halls beside the Esgalduin."),
    S('neldoreth', 2, 'Neldoreth', 'Forest', 'doriath', "Forest beside the Esgalduin where Strider places Beren's meeting with Lúthien.", {
      more: [
        [3, 'Treebeard recalls its beeches.'],
        [5, 'The Quenta places it in northern Doriath.'],
      ],
    }),
    S('nargothrond', 2, 'Nargothrond', 'Place of the Elder Days', 'beleriand',
      "Place of the Elder Days named in Gimli's song in Moria; Galadriel recalls its fall.", {
        types: [[5, 'Underground stronghold']],
        more: [[5, "Finrod's halls, delved in caves on the west side of the Narog gorge. The dragon enters by its bridge."]],
      }),
    S('gondolin', 1, 'Gondolin', 'City', 'beleriand', 'Old city that Elrond names while identifying the blades; he says it was destroyed.', Object.assign({
      more: [[5, "Hidden city in the vale of Tumladen within encircling mountains, built and settled by Turgon's people."]],
    }, lift)),
    S('sirion', 5, 'Sirion', 'River', 'beleriand', 'River dividing the western and eastern lands of Beleriand, with falls and an underground passage.', {
      facts: [
        ['Scale given in the Quenta', 'East Beleriand at its widest: 100 leagues from Sirion to the Gelion side of Ossiriand'],
        ['Falls and Gates', 'Below the Falls of Sirion the river runs underground for three leagues and emerges at the Gates of Sirion'],
      ],
    }),
    S('tol-sirion-tower', 5, 'Tower on Tol Sirion', 'Tower', 'sirion', 'First Age Minas Tirith on an island in the Sirion, later taken by Sauron.', {
      note: 'A different place from the city of Gondor that bears the same name.',
    }),
    S('sirion-havens', 5, 'Havens of Sirion', 'Refuge', 'beleriand', 'Refuge at the mouths of Sirion, where survivors of Doriath and Gondolin gather.'),
    S('brethil', 5, 'Brethil', 'Forest', 'beleriand', "Forest between Sirion and Teiglin, settled by Haleth's people."),
    S('amon-rudh', 5, 'Amon Rûdh', 'Hill', 'beleriand', "Hill between Sirion and Narog; Mîm leads Túrin's band to his home inside it."),
    S('ivrin', 5, 'Ivrin', 'Pools', 'beleriand', 'Pools and springs at the head of the Narog, later damaged.'),
    S('ossiriand', 3, 'Ossiriand', 'Land', 'beleriand', 'Land of summer elms and seven rivers, remembered by Treebeard.', {
      more: [[5, "Finrod meets Bëor's people here after they cross the mountains."]],
    }),
    S('nan-elmoth', 5, 'Nan Elmoth', 'Woodland', 'beleriand', 'Wood where Elwë meets Melian.'),
    S('bay-balar', 5, 'Bay of Balar', 'Bay', 'beleriand', "Bay at the mouth of Sirion, where Ulmo's island ferry takes on the first hosts."),
    S('beleriand-western-shore', 5, 'Coast between Drengist and the Bay of Balar', 'Coast', 'beleriand',
      'Stretch of western coast that the leading Vanyar and Noldor reach at the end of their march.', { editorial: true }),
    S('falas', 5, 'Falas', 'Coast', 'beleriand', 'Coastal lands with the havens of Brithombar and Eglarest, where some Teleri remain with Círdan.'),
    S('vinyamar', 5, 'Vinyamar', 'Dwelling', null, "Turgon's dwelling in Nevrast before the move inland; Tuor later finds it deserted."),
    S('dorthonion', 3, 'Dorthonion', 'Highlands', null, 'Wooded highlands whose pines Treebeard recalls.', {
      more: [[5, "Highlands of the northern war, from which Beren flees south."]],
    }),
    S('ard-galen', 5, 'Ard-galen', 'Plain', null, 'Green plain north of Dorthonion, burned when the siege breaks and afterwards called Anfauglith.'),
    S('hithlum', 5, 'Hithlum', 'Land', null, 'Northern land enclosed by mountains, held by Fingolfin and Fingon.'),
    S('lake-mithrim', 5, 'Lake Mithrim', 'Lake', 'hithlum', "Lake where Fëanor's people camp after crossing by ship; Fingolfin's people arrive separately."),
    S('dor-lomin', 5, 'Dor-lómin', 'District', 'hithlum', 'District of Hithlum, where Morwen stays when her son leaves.'),
    S('angband', 2, 'Angband', 'Fortress', null, "Northern fortress named in Strider's tale of Beren and Lúthien.", {
      more: [[5, "Morgoth's fortress. Fingolfin challenges him at its doors."]],
    }),
    S('thangorodrim', 2, 'Thangorodrim', 'Peaks', null, 'Peaks whose breaking Elrond recalls.', {
      more: [[5, 'Three peaks above Angband; Maedhros is held on them.']],
    }),
    S('losgar', 5, 'Losgar', 'Landing', null, 'Landing in the Firth of Drengist where Fëanor burns the ships.'),
    S('cuivienen', 5, 'Cuiviénen', 'Waters', null, 'Waters in the east beside which the Elves awaken.', {
      note: 'Its position on later maps is unknown.',
    }),
    S('hildorien', 5, 'Hildórien', 'Land', null, 'Land in the east where Men awaken.', { note: 'No position on a Third Age map is given.' }),
  ];

  const WEST = [
    S('valinor', 2, 'Valinor', 'Realm', null, "Named in Bilbo's song.", {
      more: [[5, 'Realm of the Valar, lit by the Two Trees.']],
    }),
    S('tirion', 2, 'Tirion', 'City', null, 'Elven city of towers, sung of by Bilbo.', {
      more: [[5, 'It stands on Túna, in the pass through the Mountains of Aman.']],
    }),
    S('taniquetil', 2, 'Mount Everwhite', 'Mountain', null, "Mountain where Galadriel's song places Varda.", {
      more: [[5, 'The Valaquenta names it Taniquetil, dwelling of Manwë and Varda.']],
    }),
    S('alqualonde', 5, 'Alqualondë', 'Haven', null, "Haven of the Teleri on Aman's coast."),
    S('valmar', 5, 'Valmar', 'City', null,
      'City of the Valar. Outside its western gate is the green mound Ezellohar, where Yavanna sings and the Two Trees grow; nearby is Máhanaxar, the Ring of Doom, where the Valar sit in council.'),
    S('araman-coast', 5, 'Araman', 'Coast', null,
      'Bare coast north of Valinor between the mountains and the sea. Fëanor sails from here with his chosen followers, and Fingolfin’s host goes on north toward the ice.'),
  ];

  const NUMENOR = [
    S('meneltarma', 4, 'Meneltarma', 'Mountain', null, 'High mountain in the middle of the island, named in Appendix A.', {
      more: [[5, 'A tradition holds that its summit survived the Downfall; no later location is confirmed.']],
      layer: 'app', layerFree: 5,
    }),
    S('armenelos', 5, 'Armenelos', 'City', null, "Royal city on a hill near the Meneltarma, with the king's court and the White Tree."),
    S('romenna', 5, 'Rómenna', 'Harbour', null, "Eastern harbour where the Faithful gather and Elendil's people prepare ships."),
    S('andunie', 4, 'Andúnië', 'Harbour', null, 'Harbour in the west of the island, whose lords Appendix A mentions.', {
      more: [[5, 'The Akallabêth describes the harbour and its western community.']],
      layer: 'app', layerFree: 5,
    }),
  ];

  const WORLDS = [
    {
      id: 'me', name: 'Middle-earth', group: 'me', type: 'Setting', first: 1,
      blurb: "The broad setting of Bilbo's journey and of the later quest.",
      more: [[2, 'The Prologue names it explicitly.']],
      sites: ME,
    },
    {
      id: 'west', name: 'The Blessed Realm', group: 'west', type: 'Land in the West', first: 2,
      blurb: 'Western land known through Elvish talk and songs.',
      more: [
        [4, 'Appendix A gives the name Aman.', 'app'],
        [5, 'The Valar settle here after the Lamps fall; Valinor is the realm within it.'],
      ],
      sites: WEST,
    },
    {
      id: 'tol-eressea', name: 'Eressëa', group: 'west', type: 'Island', first: 2,
      blurb: "Island named by Elrond in the White Tree's history.",
      more: [[5, 'Ulmo uses the island for two sea crossings before it comes to rest in the Bay of Eldamar.']],
    },
    {
      id: 'numenor', name: 'Númenor', group: 'west', type: 'Island realm', first: 2,
      blurb: 'Island from which the kings came over the Sea. Elrond recalls its fall.',
      more: [
        [4, "Appendix A tells of Elros's kingship.", 'app'],
        [5, 'The Akallabêth tells of its Downfall.'],
      ],
      sites: NUMENOR,
    },
    {
      id: 'helcaraxe', name: 'Helcaraxë', group: 'west', type: 'Ice crossing', first: 5,
      blurb: 'Northern crossing of ice between Aman and Middle-earth.',
    },
    {
      id: 'almaren', name: 'Almaren', group: 'lamps', type: 'Island dwelling', first: 5,
      blurb:
        'Isle in the Great Lake in the midst of the lands, where the light of the two Lamps met. ' +
        'The Valar dwelt there before the Trees; it is lost when the Lamps fall.',
    },
  ];

  /* address lookup: site id -> "world/site" (worlds address themselves) */
  const KEY = {};
  WORLDS.forEach(w => {
    KEY[w.id] = w.id;
    (w.sites || []).forEach(s => (KEY[s.id] = w.id + '/' + s.id));
  });
  KEY.aman = 'west';
  const K = id => {
    if (!KEY[id]) throw new Error('lord-of-the-rings: unknown place ' + id);
    return KEY[id];
  };

  /* ---------- events ---------- */
  const H = n => 'ch. ' + n;
  const L = (bk, n) => 'Book ' + bk + ', ch. ' + n;
  const EV = (id, book, locator, title, text, places, who, extra) => {
    const keys = places.map(K);
    const [world, site] = keys[0].split('/');
    const e = { id, book, locator, title, text, world, who, src: WORK[book] + ', ' + locator };
    if (site) e.site = site;
    if (keys.length > 1) e.places = keys.slice(1);
    return Object.assign(e, extra || {});
  };
  const APP = { layer: 'app' };
  const EVENTS = [
    /* The Hobbit */
    EV('party', 1, H(1), 'The meeting at Bag End', 'Gandalf proposes Bilbo for the expedition and entrusts the key to Thorin.', ['bag-end'], ['Bilbo', 'Gandalf', 'Thorin', 'the dwarves']),
    EV('meet-at-inn', 1, H(2), 'The appointment in Bywater', 'Bilbo reaches the inn on time and rides out with the company; Gandalf catches up on the road.', ['green-dragon'], ['Bilbo', 'Balin', 'the company']),
    EV('recover-blades', 1, H(2), "Blades from the trolls' hoard", 'Bilbo takes a knife fit to serve him as a sword; Gandalf and Thorin take two larger blades.', ['troll-hoard'], ['Bilbo', 'Gandalf', 'Thorin']),
    EV('read-finds', 1, H(3), 'Elrond reads the map', 'On midsummer’s eve Elrond identifies the swords and finds further writing on the map.', ['last-homely-house'], ['Elrond', 'Thorin', 'Gandalf', 'Bilbo']),
    EV('captured', 1, H(4), "In the Great Goblin's hall", 'The Great Goblin questions the captives. Gandalf rescues them, but Bilbo falls behind in the flight.', ['goblin-hall'], ['Bilbo', 'the dwarves', 'Gandalf']),
    EV('riddles', 1, H(5), 'Riddles by the lake', 'A game of riddles gives Bilbo a chance of a way out. The ring is already in his pocket.', ['underground-lake'], ['Bilbo', 'Gollum']),
    EV('escape', 1, H(5), 'Out through the back door', 'After sparing Gollum, Bilbo slips past the guards and reaches daylight alone.', ['lower-gate'], ['Bilbo']),
    EV('eagle-rescue', 1, H(6), 'The flight to the eyrie', 'Eagles lift the reunited party from burning trees. Bilbo clings to Dori’s legs until he can drop onto the eyrie.', ['eyrie'], ['Bilbo', 'Dori', 'Gandalf', 'the eagles']),
    EV('beorn-aids', 1, H(7), 'Beorn receives the travellers', 'From the Carrock the company crosses a ford of stones and walks to Beorn’s house. Once he checks their tale, he lends ponies and supplies.', ['beorn-house', 'carrock'], ['Beorn', 'Bilbo', 'Gandalf', 'the dwarves']),
    EV('stream-crossing', 1, H(8), 'Across the dark stream', 'The company crosses the stream by boat. Bombur falls in and must be carried asleep.', ['enchanted-stream'], ['Bombur', 'the company']),
    EV('spider-rescue', 1, H(8), 'Bilbo and the spiders', 'Bilbo draws the spiders away and helps his companions escape. Thorin has been taken separately by the Wood-elves.', ['mirkwood'], ['Bilbo', 'the dwarves']),
    EV('barrel-escape', 1, H(9), 'Downriver in barrels', 'Bilbo frees the prisoners and hides them in empty barrels; he rides outside on the same river.', ['elf-halls'], ['Bilbo', 'thirteen dwarves']),
    EV('lake-welcome', 1, H(10), 'Thorin at Lake-town', 'Thorin presents himself, and the town welcomes and provisions the travellers.', ['lake-town'], ['Thorin', 'Bilbo', 'townspeople']),
    EV('open-door', 1, H(11), 'The hidden door opens', 'The thrush and the evening light recall the clue, and Thorin turns the key.', ['west-door'], ['Bilbo', 'Thorin']),
    EV('find-weakness', 1, H(12), 'Bilbo speaks with Smaug', 'On a second visit to the hoard Bilbo sees a bare patch in the dragon’s covering.', ['mountain'], ['Bilbo', 'Smaug']),
    EV('take-stone', 1, H(13), 'Bilbo finds the Arkenstone', 'While the dragon is away, Bilbo finds the Arkenstone and keeps it to himself.', ['mountain'], ['Bilbo']),
    EV('dragon-falls', 1, H(14), 'The attack on Lake-town', "The thrush brings the clue to Bard, whose black arrow kills Smaug. The town is destroyed, and the survivors plan to rebuild farther north along the shore.", ['lake-town'], ['Bard', 'Smaug']),
    EV('claims', 1, H(15), 'Bard and Thorin debate the hoard', 'Bard presses Dale’s claim and the needs of the lake survivors; Thorin refuses to settle under arms.', ['mountain'], ['Bard', 'Thorin']),
    EV('give-stone', 1, H(16), "Bilbo's offer to Bard", 'Bilbo gives Bard the Arkenstone to bargain with, then returns to his companions.', ['mountain'], ['Bilbo', 'Bard', 'the Elvenking']),
    EV('five-armies', 1, H(17), 'The armies at the Mountain', 'A common enemy interrupts the standoff. From Ravenhill Bilbo sees the eagles arrive, then loses consciousness.', ['mountain', 'ravenhill'], ['dwarves', 'elves', 'men', 'goblins', 'wolves']),
    EV('farewell', 1, H(18), "Bilbo and Thorin's farewell", 'In a tent in the valley Bilbo and the dying Thorin are reconciled.', ['dale'], ['Bilbo', 'Thorin']),
    EV('auction', 1, H(19), 'The auction at Bag End', 'Bilbo comes home in the middle of an auction of his belongings.', ['bag-end'], ['Bilbo']),

    /* The Fellowship of the Ring */
    EV('birthday', 2, L('I', 1), "Bilbo's birthday party", 'Bilbo vanishes from the pavilion in the party field. Indoors at Bag End he leaves his ring for Frodo, who turns 33 the same day.', ['party-field', 'bag-end'], ['Bilbo', 'Frodo', 'Gandalf']),
    EV('fire-test', 2, L('I', 2), "Gandalf's test at Bag End", 'Gandalf heats the ring. Its letters confirm that Frodo holds Sauron’s One Ring.', ['bag-end'], ['Gandalf', 'Frodo']),
    EV('smiths-forge', 2, L('I', 2) + '; ' + L('II', 2), 'The smiths of Eregion', 'Gandalf places Elvish ring-making in Eregion; Elrond says Celebrimbor made the Three.', ['eregion'], ['Celebrimbor']),
    EV('one-forged', 2, L('I', 2) + '; ' + L('II', 2), 'The making of the One', 'Gandalf names Sauron as the maker of the One; Elrond places its making in Orodruin.', ['mount-doom'], ['Sauron']),
    EV('sauron-overthrown', 2, L('I', 2) + '; ' + L('II', 2), 'The last combat on the slopes of Orodruin', "On the mountain's slopes Gil-galad and Elendil fall overcoming Sauron, and Isildur cuts the Ring from his hand with the broken Narsil.", ['mount-doom'], ['Gil-galad', 'Elendil', 'Isildur']),
    EV('isildur-loss', 2, L('I', 2), 'Isildur at the Gladden Fields', 'Orcs attack Isildur near the Gladden Fields; the Ring slips from him as he swims and he dies.', ['gladden-fields', 'anduin'], ['Isildur']),
    EV('deagol-finds-ring', 2, L('I', 2), "Déagol's find", 'Long after, Déagol finds the Ring while fishing; Sméagol kills him and takes it.', ['gladden-fields', 'anduin'], ['Déagol', 'Sméagol']),
    EV('leave-home', 2, L('I', 3), 'Three hobbits leave home', 'Frodo and Pippin set out from Bag End while Sam takes the key home; he rejoins them at the lane gate below the Hill. The announced move to Crickhollow explains the departure to the neighbours.', ['bag-end'], ['Frodo', 'Sam', 'Pippin']),
    EV('farmer', 2, L('I', 4), "At Farmer Maggot's", 'Maggot shelters the three hobbits and drives them to the lane by the ferry, where Merry meets them.', ['maggot-farm'], ['Farmer Maggot', 'Merry']),
    EV('ferry', 2, L('I', 5), 'Over the Bucklebury Ferry', 'Merry poles the ferry across the Brandywine, leaving a pursuing figure on the far stage.', ['bucklebury-ferry'], ['Merry', 'Frodo', 'Sam', 'Pippin']),
    EV('friends', 2, L('I', 5), 'The friends at Crickhollow', 'Frodo learns how much his friends already know; Merry, Pippin and Sam mean to go with him.', ['crickhollow'], ['Frodo', 'Merry', 'Pippin', 'Sam']),
    EV('willow', 2, L('I', 6), 'Old Man Willow', 'Bombadil intervenes when Old Man Willow traps Merry and Pippin.', ['old-forest'], ['Tom Bombadil', 'Merry', 'Pippin']),
    EV('tom-ring', 2, L('I', 7), 'Tom and the Ring', 'Tom puts the Ring on his finger and stays visible. The story does not explain what he is.', ['tom-house'], ['Tom Bombadil', 'Frodo']),
    EV('barrow-rescue', 2, L('I', 8), 'Rescue on the Barrow-downs', 'Tom answers Frodo’s call and frees the captives, who take blades from the barrow’s hoard.', ['barrow'], ['Tom Bombadil', 'the hobbits']),
    EV('underhill', 2, L('I', 9), 'An evening at the Prancing Pony', 'Frodo gives his name as Underhill; his disappearance in the common room spoils the attempt to go unnoticed.', ['prancing-pony'], ['Frodo', 'Butterbur']),
    EV('letter', 2, L('I', 10), "Gandalf's letter", 'Butterbur hands over Gandalf’s delayed letter, which gives the hobbits reason to trust Strider, whose name is Aragorn.', ['prancing-pony'], ['Butterbur', 'Strider']),
    EV('wound', 2, L('I', 11), 'The attack below Weathertop', 'A Rider wounds Frodo in the left shoulder.', ['weathertop'], ['Frodo', 'the Riders']),
    EV('alliance-muster', 2, L('I', 11) + '; ' + L('II', 2), 'The gathering of the Alliance', 'Strider recalls the Last Alliance; Elrond says its host mustered in Arnor.', ['arnor'], ['Gil-galad', 'Elendil']),
    EV('stone-trolls', 2, L('I', 12), 'The stone trolls', 'Beyond the Last Bridge, where Strider finds a beryl, the travellers come on the three stone trolls from Bilbo’s tale.', ['troll-clearing', 'last-bridge'], ['Strider', 'the hobbits']),
    EV('ford', 2, L('I', 12), 'Crossing the Bruinen', 'Frodo crosses on Glorfindel’s horse and sees the flood overtake his pursuers before he faints.', ['bruinen-ford'], ['Frodo', 'Glorfindel']),
    EV('recovery', 2, L('II', 1), 'Frodo awakes at Rivendell', 'Gandalf credits Elrond with raising the flood and describes his own touches to it.', ['rivendell'], ['Frodo', 'Gandalf']),
    EV('council', 2, L('II', 2), 'The Council of Elrond', 'The Council hears its witnesses, and Frodo volunteers to take the Ring.', ['rivendell'], ['Elrond', 'Frodo', 'the Council']),
    EV('realms-exile', 2, L('II', 2), 'The realms in exile', 'Elrond tells how Elendil and his sons founded a northern and a southern realm.', ['arnor', 'gondor'], ['Elendil', 'Isildur', 'Anárion']),
    EV('dagorlad-battle', 2, L('II', 2), 'The Battle of Dagorlad', "Elrond fought at Dagorlad as Gil-galad's herald; the allies won and entered Mordor.", ['dagorlad'], ['Elrond', 'Gil-galad']),
    EV('turn-back', 2, L('II', 3), 'Snow on the Redhorn route', 'The nine leave Rivendell. Deep snow stops the attempt on the pass and they go down again.', ['caradhras'], ['the Fellowship']),
    EV('tomb', 2, L('II', 4), "Balin's tomb", 'The company enters Moria by its western doors and comes to a room where an inscription on a tomb names Balin.', ['chamber-of-records', 'moria'], ['the Fellowship']),
    EV('bridge', 2, L('II', 5), 'The bridge of Khazad-dûm', 'Gandalf reads the damaged record in the Chamber of Mazarbul, and the company fights there. At the bridge a Balrog falls and drags Gandalf down. The others escape east.', ['moria', 'chamber-of-records'], ['Gandalf', 'the Fellowship']),
    EV('wood', 2, L('II', 6), 'From Mirrormere to Lórien', 'Gimli takes Frodo to Mirrormere and Sam follows. In Lórien the company fords the Nimrodel, crosses the Silverlode by rope and stops at Cerin Amroth.', ['mirrormere', 'golden-wood', 'nimrodel-stream', 'silverlode', 'cerin-amroth'], ['Gimli', 'Frodo', 'Sam', 'Haldir']),
    EV('mirror', 2, L('II', 7), "Galadriel's mirror", 'Sam and Frodo look into the Mirror. Galadriel refuses Frodo’s offer of the Ring.', ['caras-galadhon'], ['Galadriel', 'Frodo', 'Sam']),
    EV('gifts', 2, L('II', 8), 'Gifts at the farewell', 'The company embarks on the Silverlode. Near its meeting with the Anduin, Galadriel gives Frodo a phial holding the light of Eärendil’s star, and the boats go downriver.', ['silverlode', 'golden-wood'], ['Galadriel', 'Frodo']),
    EV('river-portage', 2, L('II', 9), 'The portage at Sarn Gebir', 'After nearing the rapids at night the company withdraws, then carries boats and gear along the western bank.', ['sarn-gebir'], ['Aragorn', 'Legolas', 'the company']),
    EV('argonath-passage', 2, L('II', 9), 'Between the Argonath', 'The boats pass between the carved figures and enter the lake above Rauros.', ['argonath', 'nen-hithoel'], ['the company']),
    EV('hill-vision', 2, L('II', 10), 'Frodo at the high seat', 'Fleeing Boromir, Frodo reaches the seat on Amon Hen and sees far lands, then makes his choice.', ['amon-hen'], ['Frodo', 'Boromir']),
    EV('crossing', 2, L('II', 10), 'The company divides', 'Boromir tries to take the Ring. Frodo means to go alone, but Sam joins him and they cross the river.', ['parth-galen', 'east-bank'], ['Frodo', 'Sam', 'Boromir']),

    /* The Two Towers */
    EV('last-words', 3, L('III', 1), "Boromir's last words", 'Aragorn finds Boromir dying in a glade near Parth Galen. His companions send his funeral boat toward Rauros.', ['parth-galen', 'rauros'], ['Aragorn', 'Boromir', 'Legolas', 'Gimli']),
    EV('riders', 3, L('III', 2), 'Éomer meets the hunters', 'Éomer tells of the destroyed orc-band but cannot say whether the hobbits escaped.', ['rohan'], ['Éomer', 'Aragorn', 'Legolas', 'Gimli']),
    EV('captive-escape', 3, L('III', 3), 'The captives near Fangorn', 'Pippin drops his brooch on the plain as a clue. He and Merry escape the Orcs near the forest.', ['rohan', 'fangorn'], ['Merry', 'Pippin']),
    EV('entmoot', 3, L('III', 4), 'The gathering of the Ents', 'The hobbits meet Treebeard and spend the night at Wellinghall. After the Ents confer at Derndingle, they march on Isengard.', ['derndingle', 'wellinghall', 'fangorn'], ['Treebeard', 'Merry', 'Pippin', 'the Ents']),
    EV('white-rider', 3, L('III', 5), 'The white rider', 'In Fangorn the three hunters recognize Gandalf, returned in white.', ['fangorn'], ['Gandalf', 'Aragorn', 'Legolas', 'Gimli']),
    EV('king-rides', 3, L('III', 6), 'Théoden rides from Edoras', 'Gandalf counsels Théoden, who takes up command again and rides out.', ['meduseld'], ['Théoden', 'Gandalf']),
    EV('siege-hornburg', 3, L('III', 7), 'The battle at the Hornburg', 'The defenders hold the fortress while the people shelter in the caves of the Deep behind them; Gandalf returns at dawn with Erkenbrand and the men of the Westfold.', ['hornburg', 'glittering-caves'], ['Théoden', 'Gandalf', 'Erkenbrand']),
    EV('isengard-gate', 3, L('III', 8), 'The gate of Isengard', 'The riders find Merry and Pippin at the gate, with Orthanc standing above the ruin.', ['isengard'], ['Merry', 'Pippin', 'the riders']),
    EV('ents-report', 3, L('III', 9), 'The hobbits recount the assault', 'Merry and Pippin tell of the Ents’ attack and the flooding of Isengard.', ['isengard'], ['Merry', 'Pippin']),
    EV('parley', 3, L('III', 10), 'The parley at Orthanc', 'Saruman speaks to the visitors; Gandalf breaks his staff. A globe is thrown down from above.', ['orthanc'], ['Saruman', 'Gandalf']),
    EV('seeing-stone', 3, L('III', 11), 'Pippin and the stone', 'Pippin looks into the stone. Gandalf questions him and rides away with him on Shadowfax.', ['dol-baran'], ['Pippin', 'Gandalf']),
    EV('take-guide', 3, L('IV', 1), 'A guide below the Emyn Muil', 'Frodo and Sam confront the creature following them, and Gollum agrees to guide them.', ['emyn-muil'], ['Frodo', 'Sam', 'Gollum']),
    EV('marsh-lights', 3, L('IV', 2), 'Lights in the Dead Marshes', 'Gollum guides them across; the hobbits see lights and dead faces along the way.', ['dead-marshes'], ['Frodo', 'Sam', 'Gollum']),
    EV('shut-gate', 3, L('IV', 3), 'At the Black Gate', 'The guarded Morannon forces a choice, and Gollum offers another way into Mordor.', ['morannon'], ['Frodo', 'Sam', 'Gollum']),
    EV('rangers', 3, L('IV', 4), 'The Rangers of Ithilien', "Frodo and Sam meet Faramir's Rangers before an ambush of a force from the south.", ['ithilien'], ['Faramir', 'Frodo', 'Sam']),
    EV('faramir', 3, L('IV', 5), 'Faramir hears of the Ring', "Faramir tells of seeing what looked like Boromir's funeral boat. Inside the refuge, Sam's words reveal the Ring, and Faramir declines it.", ['henneth-annun', 'ithilien'], ['Faramir', 'Frodo', 'Sam']),
    EV('pool', 3, L('IV', 6), 'The forbidden pool', "Frodo coaxes Gollum within reach of Faramir's men, saving his life at a cost to his trust.", ['henneth-annun'], ['Frodo', 'Gollum', 'Faramir']),
    EV('fallen-king', 3, L('IV', 7), 'The fallen king at the Cross-roads', 'Frodo sees flowers growing about the fallen head of a defaced statue.', ['crossroads'], ['Frodo', 'Sam']),
    EV('morgul-march', 3, L('IV', 8), 'The host leaves Minas Morgul', 'From outside the city the hobbits watch its army cross the bridge; Frodo grips the phial as he resists the urge to put on the Ring. Then they climb the stairs.', ['minas-morgul', 'stairs-cirith-ungol'], ['Frodo', 'Sam', 'Gollum']),
    EV('lair', 3, L('IV', 9), "The passage through Shelob's lair", 'Frodo uses the phial and his blade in the tunnels. Gollum attacks Sam as Shelob closes on Frodo.', ['shelob-lair'], ['Frodo', 'Sam', 'Gollum', 'Shelob']),
    EV('sam-choice', 3, L('IV', 10), "Sam's choice", 'Sam wounds Shelob and, thinking Frodo dead, takes the Ring and keeps Sting and the phial, leaving his own sword with Frodo. Orc talk tells him Frodo is alive and captive.', ['shelob-lair', 'cirith-gate'], ['Sam', 'Shelob']),

    /* The Return of the King */
    EV('steward-service', 4, L('V', 1), "Pippin enters the Steward's service", 'In Minas Tirith Pippin offers his service to Denethor after the death of Boromir.', ['minas-tirith'], ['Pippin', 'Denethor']),
    EV('oath-call', 4, L('V', 2), 'The summons at Erech', 'Aragorn takes the mountain passage with the Grey Company, Legolas and Gimli, and at Erech calls the Dead to their oath.', ['erech', 'paths-dead'], ['Aragorn', 'the Grey Company']),
    EV('muster', 4, L('V', 3), 'The muster of Rohan', 'The host gathers at Dunharrow and rides to Edoras, where Merry accepts a rider named Dernhelm’s offer to carry him.', ['dunharrow', 'edoras'], ['Théoden', 'Merry', 'Dernhelm']),
    EV('city-gate', 4, L('V', 4), 'The gate of Minas Tirith', 'The city is besieged and its gate broken; Gandalf faces the Lord of the Nazgûl as horns announce Rohan.', ['minas-tirith'], ['Gandalf', 'the Lord of the Nazgûl']),
    EV('hidden-road', 4, L('V', 5), 'The road through Drúadan Forest', 'Ghân-buri-Ghân guides the Rohirrim through the Stonewain Valley around the blocked road; they then cross the broken outer wall.', ['stonewain-valley', 'druadan-forest'], ['Ghân-buri-Ghân', 'Théoden']),
    EV('field', 4, L('V', 6), 'The Battle of the Pelennor Fields', 'Merry wounds the Witch-king and Éowyn strikes him down. Black sails are feared as an enemy fleet until Aragorn’s banner is revealed and living reinforcements land at the Harlond.', ['pelennor', 'gondor-harlond'], ['Merry', 'Éowyn', 'Aragorn']),
    EV('pyre', 4, L('V', 7), 'The pyre of Denethor', 'In the House of the Stewards on Rath Dínen, Pippin and Beregond bring Gandalf in time to save Faramir; Denethor dies on the pyre.', ['rath-dinen', 'minas-tirith'], ['Pippin', 'Beregond', 'Gandalf', 'Denethor', 'Faramir']),
    EV('healing', 4, L('V', 8), 'At the Houses of Healing', 'Aragorn treats Faramir, Éowyn and Merry, and word of it spreads through the city.', ['healing-houses'], ['Aragorn', 'Faramir', 'Éowyn', 'Merry']),
    EV('fleet', 4, L('V', 9), 'The account of the southern fleet', 'Legolas and Gimli tell how the ships were taken at Pelargir and the Dead released. The captains resolve to march on the Black Gate.', ['pelargir', 'minas-tirith'], ['Legolas', 'Gimli', 'the captains']),
    EV('terms', 4, L('V', 10), 'The parley at the Black Gate', "The Mouth of Sauron shows Sam's short sword, a grey cloak with its brooch and Frodo's mithril-mail; the captains cannot tell Frodo's fate from them.", ['morannon'], ['the Mouth of Sauron', 'the captains']),
    EV('tower-rescue', 4, L('VI', 1), 'Sam finds Frodo', 'Sam finds Frodo in the tower and gives the Ring back to him.', ['cirith-tower'], ['Sam', 'Frodo']),
    EV('forced-march', 4, L('VI', 2), 'In the marching column', 'Disguised in orc gear, the hobbits are forced into a marching column before slipping away.', ['mordor'], ['Frodo', 'Sam']),
    EV('ring-ends', 4, L('VI', 3), 'The Ring at the Cracks of Doom', 'Inside the mountain Frodo claims the Ring. Gollum bites it free, loses his footing and falls with it.', ['sammath-naur', 'mount-doom'], ['Frodo', 'Sam', 'Gollum']),
    EV('honour', 4, L('VI', 4), 'Honours at Cormallen', 'Eagles carry Frodo and Sam from the mountain; recovered, they are honoured at Cormallen.', ['cormallen', 'mount-doom'], ['Frodo', 'Sam']),
    EV('crown', 4, L('VI', 5), 'The crowning of the king', 'Before the city gate Faramir comes out, Frodo brings the crown to Gandalf and Gandalf crowns Aragorn. The king then enters the city.', ['city-gate', 'minas-tirith'], ['Aragorn', 'Gandalf', 'Frodo', 'Faramir']),
    EV('sapling', 4, L('VI', 5), 'The sapling on Mindolluin', 'Gandalf takes Aragorn out of the city up Mount Mindolluin, where they find a sapling that Gandalf says is of the line of Nimloth. Aragorn plants it in the court of the fountain, and the withered tree is laid in Rath Dínen.', ['mindolluin-hallow', 'minas-tirith', 'rath-dinen'], ['Aragorn', 'Gandalf']),
    EV('houses-garden', 4, L('VI', 5), 'In the garden of the Houses', 'Faramir and Éowyn meet in the garden of the Houses of Healing, and she chooses to become a healer.', ['healing-houses'], ['Faramir', 'Éowyn']),
    EV('wedding', 4, L('VI', 5), 'The royal wedding', "Arwen comes to the city after the coronation; she and Aragorn marry on Mid-year's Day.", ['minas-tirith'], ['Aragorn', 'Arwen']),
    EV('partings', 4, L('VI', 6), 'Many partings', 'The travellers honour Théoden in Rohan, where Éomer announces the betrothal of Faramir and Éowyn at the feast. Legolas and Gimli visit the Glittering Caves; the company parts along the way, and the hobbits visit Bilbo in Rivendell.', ['edoras', 'glittering-caves', 'isengard', 'rivendell'], ['the hobbits', 'Bilbo', 'Éomer']),
    EV('back-at-bree', 4, L('VI', 7), 'Back at the Prancing Pony', 'The hobbits visit Butterbur. Gandalf leaves them before they reach home.', ['prancing-pony'], ['the hobbits', 'Butterbur', 'Gandalf']),
    EV('bywater', 4, L('VI', 8), 'The Battle of Bywater', 'The returning hobbits help the Shire resist its occupiers; a final reckoning with Saruman follows at Bag End.', ['bywater', 'bag-end'], ['Merry', 'Pippin', 'Sam', 'Frodo', 'Saruman']),
    EV('havens', 4, L('VI', 9), 'Departure from the Grey Havens', 'Elrond rides west wearing Vilya, and at the quay Gandalf openly wears Narya. Frodo and Bilbo sail with them; Merry, Pippin and Sam ride home, and Sam returns to his family.', ['grey-havens', 'bag-end'], ['Frodo', 'Bilbo', 'Gandalf', 'Sam']),
    EV('northern-dale', 4, 'Appendices A and B', 'The later Battle of Dale', 'Brand and Dáin fall at Dale and the survivors shelter in Erebor; on the 27th Bard II and Thorin III drive out the enemy.', ['dale', 'mountain'], ['Brand', 'Dáin', 'Bard II', 'Thorin III'], APP),
    EV('northern-woods', 4, 'Appendix B', 'War in the northern woods', 'Lórien drives back three attacks while Thranduil fights in Mirkwood. Celeborn crosses the Anduin and Dol Guldur is thrown down.', ['golden-wood', 'mirkwood', 'anduin', 'dol-guldur'], ['Celeborn', 'Galadriel', 'Thranduil'], APP),
    EV('sack-eregion', 4, 'Appendix B', 'The fall of Eregion', 'Eregion is laid waste and Celebrimbor dies; surviving Elves under Elrond find refuge.', ['eregion', 'rivendell'], ['Celebrimbor', 'Elrond'], APP),

    /* The Silmarillion */
    EV('lamps-fall', 5, 'Quenta ch. 1', 'The fall of the Lamps', 'The Lamps fall and Almaren is lost. The Valar make their home in the West, and on the mound outside Valmar’s western gate Yavanna brings forth the Two Trees.', ['almaren', 'aman', 'valmar'], ['the Valar', 'Yavanna']),
    EV('fathers-of-dwarves', 5, 'Quenta ch. 2', 'Aulë and Yavanna', 'Aulë makes the Fathers of the Dwarves in a hall below mountains; Yavanna speaks for growing things.', ['me'], ['Aulë', 'Yavanna']),
    EV('elves-awaken', 5, 'Quenta ch. 3', 'The awakening by the water', 'The Elves awaken beside Cuiviénen. Oromë finds them, and an invitation to the West follows.', ['cuivienen'], ['the Elves', 'Oromë']),
    EV('melkor-chained', 5, 'Quenta ch. 3', 'Melkor before the Ring of Doom', 'After the Valar make war for the sake of the Elves, Melkor is brought to the Ring of Doom near Valmar. He sues for pardon, is refused and is imprisoned.', ['valmar'], ['Melkor', 'the Valar']),
    EV('summons-and-division', 5, 'Quenta ch. 3', 'The summons and the divide', 'Ingwë, Finwë and Elwë see the West and urge their people to go; some refuse. Later Lenwë leads a group south along the Anduin.', ['cuivienen', 'anduin'], ['Ingwë', 'Finwë', 'Elwë', 'Lenwë']),
    EV('elwe-melian', 5, 'Quenta ch. 4', 'Elwë meets Melian', 'Elwë meets Melian in Nan Elmoth, and those who wait for him are delayed.', ['nan-elmoth'], ['Elwë', 'Melian']),
    EV('two-sea-crossings', 5, 'Quenta ch. 5', 'The two sea crossings', 'Ulmo carries the Vanyar and Noldor over first; Olwë’s people follow later, while other Teleri stay in Beleriand.', ['bay-balar', 'aman', 'tol-eressea'], ['Ulmo', 'Olwë']),
    EV('teleri-haven', 5, 'Quenta ch. 5', 'The haven of the Teleri', 'The migrations give rise to different settlements in the West; the Teleri build their own haven.', ['alqualonde'], ['the Teleri']),
    EV('melkor-released', 5, 'Quenta ch. 6', "Melkor's release", "Melkor sues for pardon again before the gates of Valmar. He is pardoned but must stay within the city for a time before he is free to go about the land; division grows within Finwë's family.", ['valmar', 'aman'], ['Melkor', 'Finwë']),
    EV('jewels-made', 5, 'Quenta ch. 7', 'The making of the Silmarils', 'Fëanor makes three Silmarils holding the light of the Trees.', ['aman'], ['Fëanor']),
    EV('trees-darkened', 5, 'Quenta ch. 8', 'The darkening of the Trees', 'Melkor and Ungoliant destroy the light of the Two Trees.', ['aman'], ['Melkor', 'Ungoliant']),
    EV('ships-and-ice', 5, 'Quenta ch. 9', 'The ships and the ice', 'Fëanor and his sons swear their oath. Ships are seized at Alqualondë; on the coast of Araman Fëanor sails with his chosen followers, and the ships are burned at Losgar. Fingolfin’s host crosses the ice.', ['alqualonde', 'araman-coast', 'losgar', 'helcaraxe'], ['Fëanor', 'Fingolfin']),
    EV('first-beleriand-battle', 5, 'Quenta ch. 10', 'The first battle in Beleriand', "Orcs attack before the exiles arrive. Thingol's forces overcome one host; another shuts Círdan's people in their havens.", ['beleriand', 'falas'], ['Thingol', 'Círdan', 'Denethor of Ossiriand']),
    EV('guarded-realm', 5, 'Quenta ch. 10', 'The guarding of Doriath', 'Menegroth is made, and Melian later girdles the woodland realm with her protection.', ['menegroth', 'doriath'], ['Thingol', 'Melian']),
    EV('last-bloom', 5, 'Quenta ch. 11', 'The last flower and fruit', 'Telperion’s last silver flower becomes the Moon, and Laurelin’s last golden fruit becomes the Sun.', ['aman'], ['the Valar']),
    EV('men-awaken', 5, 'Quenta ch. 12', 'The awakening in Hildórien', 'Men awaken in Hildórien as the Sun rises.', ['hildorien'], ['Men']),
    EV('under-stars', 5, 'Quenta ch. 13', 'The battle under the stars', 'Morgoth attacks the camp by Lake Mithrim. The Noldor win, but Fëanor is mortally wounded in the pursuit.', ['lake-mithrim', 'hithlum'], ['Fëanor']),
    EV('fingon-rescue', 5, 'Quenta ch. 13', 'Fingon seeks Maedhros', 'Thorondor bears Fingon to Maedhros on Thangorodrim and carries both back to Mithrim.', ['thangorodrim', 'hithlum'], ['Fingon', 'Maedhros', 'Thorondor']),
    EV('glorious-battle', 5, 'Quenta ch. 13', 'The Glorious Battle', 'Fingolfin and Maedhros crush a host attacking Dorthonion and pursue it across Ard-galen; a watch on Angband follows.', ['dorthonion', 'ard-galen', 'angband'], ['Fingolfin', 'Maedhros']),
    EV('counsel-of-ulmo', 5, 'Quenta ch. 13', "Ulmo's counsel", 'Ulmo warns Turgon and Finrod, leading each toward a hidden refuge.', ['beleriand'], ['Ulmo', 'Turgon', 'Finrod']),
    EV('hidden-city-settled', 5, 'Quenta ch. 15', 'Turgon’s people enter Gondolin', 'Turgon’s people leave Vinyamar in Nevrast for the hidden city.', ['vinyamar', 'gondolin'], ['Turgon']),
    EV('maeglin-arrives', 5, 'Quenta ch. 16', 'Maeglin comes to Gondolin', 'Aredhel returns with Maeglin; Eöl follows, with fatal results for her and then himself.', ['gondolin'], ['Aredhel', 'Maeglin', 'Eöl']),
    EV('finrod-and-beor', 5, 'Quenta ch. 17', 'Finrod meets Bëor', "In Ossiriand Finrod meets the Men led by Bëor, newly come over the mountains.", ['ossiriand'], ['Finrod', 'Bëor']),
    EV('northern-siege-broken', 5, 'Quenta ch. 18', 'The breaking of the siege', 'The siege of Angband breaks in fire; the plain burns, and the tower on Tol Sirion later falls to Sauron.', ['ard-galen', 'tol-sirion-tower'], ['Morgoth', 'Sauron']),
    EV('fingolfin-duel', 5, 'Quenta ch. 18', "Fingolfin's challenge", 'Fingolfin rides to the doors of Angband, wounds Morgoth and dies; Thorondor recovers his body.', ['hithlum', 'angband'], ['Fingolfin', 'Morgoth', 'Thorondor']),
    EV('jewel-recovered', 5, 'Quenta ch. 19', "Beren and Lúthien's quest", "Beren and Lúthien take a Silmaril from Morgoth's crown; it is later recovered from the wolf Carcharoth.", ['angband', 'doriath'], ['Beren', 'Lúthien']),
    EV('fifth-battle', 5, 'Quenta ch. 20', 'The Battle of Unnumbered Tears', 'The alliance fails in the Nirnaeth Arnoediad. Turgon withdraws and Húrin is captured.', ['ard-galen', 'angband'], ['Turgon', 'Húrin']),
    EV('dragon-at-nargothrond', 5, 'Quenta ch. 21', 'The dragon at Nargothrond', 'Glaurung enters Nargothrond by its bridge, and the city falls.', ['nargothrond'], ['Glaurung', 'Túrin']),
    EV('doriath-attacks', 5, 'Quenta ch. 22', 'The losses of Doriath', 'Thingol dies, Melian departs and Doriath loses its protection; later attacks follow.', ['menegroth', 'doriath'], ['Thingol', 'Melian', 'Dior']),
    EV('gondolin-falls', 5, 'Quenta ch. 23', 'The fall of Gondolin', "Tuor brings Ulmo's warning. Turgon stays, the city falls, and a remnant escapes.", ['gondolin', 'sirion-havens'], ['Tuor', 'Turgon', 'Idril']),
    EV('sirion-assault', 5, 'Quenta ch. 24', 'The attack at the mouths of Sirion', 'The surviving sons of Fëanor attack for the Silmaril. Elwing escapes to sea with it; Elrond and Elros are taken in by Maglor.', ['sirion-havens'], ['Elwing', 'Elrond', 'Elros', 'Maglor']),
    EV('embassy-and-war', 5, 'Quenta ch. 24', 'The embassy and the War of Wrath', "Eärendil pleads for both peoples. The War of Wrath ends Morgoth's rule and breaks Beleriand; each Silmaril meets a different fate.", ['aman', 'beleriand'], ['Eärendil']),
    EV('downfall', 5, 'Akallabêth', 'The Downfall of Númenor', "Ar-Pharazôn's fleet sails west; the island is drowned and the Faithful escape east.", ['numenor'], ['Ar-Pharazôn', 'Elendil']),
    EV('nimloth-fruit', 5, 'Akallabêth', 'A fruit of the White Tree', 'Isildur secretly takes a fruit of Nimloth in Armenelos and is wounded escaping; he brings it to the Faithful before the tree is destroyed.', ['armenelos', 'romenna'], ['Isildur']),
    EV('refuge-founded', 5, 'Of the Rings of Power', "Elrond's refuge", 'The Rings are made in Eregion; after its ruin Elrond founds Imladris.', ['rivendell', 'eregion'], ['Elrond', 'Celebrimbor']),
  ];

  /* ---------- journeys (ordered stops; no lines, no distances) ---------- */
  const SEL = 'Selected stops only; intermediate travel is omitted and nothing is measured.';
  const JR = (id, book, locator, title, who, stops, text, legs) => {
    const j = { id, book, locator: WORK[book] + ', ' + locator, title, who, path: stops.map(K), text, note: SEL };
    if (legs) j.legs = legs;
    return j;
  };
  const JOURNEYS = [
    JR('outward', 1, 'chs 2–11', "There: Bilbo's road east", ['Bilbo', 'Thorin and company'],
      ['bag-end', 'green-dragon', 'troll-clearing', 'troll-hoard', 'rivendell', 'last-homely-house', 'goblin-hall', 'lower-gate', 'eyrie', 'carrock', 'beorn-house', 'forest-gate', 'elf-halls', 'forest-river', 'long-lake', 'lake-town', 'mountain', 'west-door'],
      'From Bag End over the Misty Mountains, through Mirkwood and down the Forest River to the Mountain.',
      [null, 'Bilbo runs to the inn.', 'The trolls are turned to stone at dawn.', 'Bilbo produces the key he found and Gandalf opens the cave.', 'Down into the valley.', "Elrond's house, where the map is read.", 'Taken from a mountain shelter.', 'Bilbo exits alone after the tunnels; see his own escape.', 'The reunited party is lifted by eagles.', 'Set down on the rock in the river.', 'Over the ford of stones and on foot to the homestead.', 'Gandalf leaves them at the forest entrance.', 'Thorin is taken first; Bilbo enters hidden.', 'Dwarves in barrels, Bilbo outside.', 'The river enters the lake.', 'Brought to the town on the lake.', 'Dale is only seen across the river.', 'The ledge on the western flank.']),
    JR('escape-route', 1, 'ch. 5', "Bilbo's escape from the tunnels", ['Bilbo'], ['underground-lake', 'lower-gate'],
      'Bilbo follows Gollum part of the way, then finds the way out alone; the tunnel geometry is not given.',
      ['The riddle game by the lake.', 'He slips past the guards at the back door.']),
    JR('homeward', 1, 'chs 18–19', 'Back again', ['Bilbo', 'Gandalf'], ['mountain', 'beorn-house', 'rivendell', 'bag-end'],
      'Round the north of Mirkwood with Beorn, a winter at his house, then west to Rivendell and home.',
      ['After the battle.', 'Winter with Beorn; not back through the Elvenking’s halls.', 'Arrival on May 1.', 'Home during the auction.']),
    JR('east-road', 2, 'Book I, ch. 3 – Book II, ch. 1', 'From Bag End to Rivendell', ['Frodo', 'Sam', 'Pippin', 'Merry', 'Strider'],
      ['bag-end', 'maggot-farm', 'bucklebury-ferry', 'crickhollow', 'old-forest', 'tom-house', 'barrow', 'prancing-pony', 'weathertop', 'last-bridge', 'troll-hoard', 'troll-clearing', 'bruinen-ford', 'rivendell'],
      'Frodo, Sam and Pippin leave Hobbiton; Merry meets them at Ferry Lane and takes them over the Brandywine, and with Strider they reach the Ford; Frodo wakes in Rivendell.',
      ['Frodo and Pippin set out; Sam takes the key home and rejoins them at the lane gate.', 'Maggot drives them to the lane, where Merry meets them.', 'Merry poles them across.', 'The cover story house.', 'Bombadil rescues them at the willow.', 'Goldberry’s welcome.', 'Tom frees the captives.', 'Strider joins in Bree.', 'The attack in the dell.', 'Strider finds a beryl on the bridge.', 'Strider and Merry look into the empty cave.', 'The stone trolls in the clearing.', 'Frodo crosses on Glorfindel’s horse and faints.', 'Frodo wakes in the house (Book II, ch. 1).']),
    JR('nine-walkers', 2, 'Book II, chs 3–10', 'The Fellowship goes south', ['the Fellowship'],
      ['rivendell', 'caradhras', 'moria', 'dimrill-dale', 'nimrodel-stream', 'silverlode', 'cerin-amroth', 'caras-galadhon', 'silverlode', 'sarn-gebir', 'argonath', 'nen-hithoel', 'parth-galen'],
      'Turned back by snow on the Redhorn route, the nine go under the mountains; eight come out and go on through Lórien and down the river.',
      ['The nine depart.', 'Snow forces a retreat from the pass.', 'Gandalf falls at the bridge.', 'Only Gimli, Frodo and Sam visit Mirrormere.', 'They ford the stream and sleep near its falls.', 'Crossed by Haldir’s ropes.', 'A halt at the mound before the city.', 'Audience with Celeborn and Galadriel.', 'They embark at a landing; gifts at the farewell.', 'Portage on the western bank.', 'Between the carved figures, both facing north.', 'On the lake above Rauros.', 'Landing on the west shore.']),
    JR('eastern-bank', 2, 'Book II, ch. 10', 'Two cross the river', ['Frodo', 'Sam'], ['parth-galen', 'east-bank'],
      'By boat down the western arm, round the island and across to the eastern shore.'),
    JR('three-hunters', 3, 'Book III, chs 1–8', 'The three hunters', ['Aragorn', 'Legolas', 'Gimli'],
      ['parth-galen', 'fangorn', 'meduseld', 'hornburg', 'isengard'],
      'Overland across Rohan after the captives, on borrowed horses after meeting Éomer, then with Gandalf and Théoden to the Hornburg and Isengard.',
      ['Only the funeral boat goes over Rauros.', 'Their search ends at the forest edge, then Gandalf returns.', 'Théoden joins the ride.', 'Gandalf leaves before the siege and returns at dawn.', 'Merry and Pippin at the gate.']),
    JR('captives', 3, 'Book III, chs 1–4', 'The captives', ['Merry', 'Pippin'], ['parth-galen', 'fangorn'],
      'Seized in the woods near the camp, carried across Rohan, then escape and meet Treebeard.'),
    JR('ent-march', 3, 'Book III, chs 4, 9', 'The march of the Ents', ['the Ents', 'Merry', 'Pippin'], ['fangorn', 'isengard'],
      'From the Entmoot to the outer enclosure; the tower is not taken.'),
    JR('ring-east', 3, 'Book IV', 'Toward Mordor with a guide', ['Frodo', 'Sam', 'Gollum'],
      ['east-bank', 'emyn-muil', 'dead-marshes', 'morannon', 'ithilien', 'henneth-annun', 'crossroads', 'stairs-cirith-ungol', 'shelob-lair', 'cirith-gate'],
      'Down from the hills, through the marshes, south from the Black Gate and up the pass to Shelob’s lair.',
      ['Landing on the east bank.', 'Gollum joins at the descent.', 'Gollum guides the crossing.', 'They turn south outside the gate.', 'Faramir’s Rangers meet them.', 'Led in blindfolded.', 'The fallen king.', 'An army leaves Minas Morgul below.', 'Phial and blade in the dark.', 'Sam is shut out of the under-gate.']),
    JR('gondor-ride', 4, 'Book III, ch. 11; Book V, ch. 1', "Shadowfax's ride", ['Gandalf', 'Pippin'], ['dol-baran', 'minas-tirith'],
      'From the camp at Dol Baran to Minas Tirith on Shadowfax.'),
    JR('southern-host', 4, 'Book V, chs 2, 6, 9', 'The Grey Company goes south', ['Aragorn', 'Legolas', 'Gimli', 'the Grey Company'],
      ['paths-dead', 'erech', 'pelargir', 'gondor-harlond', 'pelennor'],
      'Under the mountains to Erech, south to Pelargir with the Dead, then upriver in the captured ships.',
      ['The passage under the mountains.', 'The Dead are summoned.', 'The fleet is taken and the Dead released.', 'Living reinforcements land.', 'The Dead are not on this field.']),
    JR('rohan-ride', 4, 'Book V, chs 3–6', 'The ride of the Rohirrim', ['Théoden', 'Merry', 'Dernhelm'],
      ['dunharrow', 'edoras', 'druadan-forest', 'stonewain-valley', 'pelennor'],
      'The muster rides from Edoras; Ghân-buri-Ghân guides the host past the blocked road.',
      ['The host gathers.', 'Merry rides with Dernhelm.', 'The riders camp and hear drums.', 'Guided along the old cart road.', 'Over the broken outer wall to the battle.']),
    JR('west-host', 4, 'Book V, chs 9–10', 'The march to the Black Gate', ['the captains', 'Pippin'],
      ['minas-tirith', 'osgiliath', 'crossroads', 'morannon'],
      'A host marches to draw the enemy’s eye; the wounded Merry stays behind.',
      [null, null, 'The army turns north here.', null]),
    JR('mountain-quest', 4, 'Book VI, chs 1–3', 'To the mountain', ['Frodo', 'Sam'], ['cirith-tower', 'mordor', 'mount-doom'],
      'From the tower by a winding route through Mordor, including a forced detour in an orc column.',
      [null, null, 'Through the door in its side to the Cracks of Doom.']),
    JR('return-company', 4, 'Book VI, chs 4–8', 'The road home', ['Frodo', 'Sam', 'Merry', 'Pippin', 'changing escorts'],
      ['cormallen', 'minas-tirith', 'edoras', 'isengard', 'rivendell', 'prancing-pony', 'shire'],
      'From the celebrations in Gondor back through Rohan and Rivendell to the Shire.'),
    JR('ship-departure', 4, 'Book VI, ch. 9', 'To the Havens', ['Frodo', 'Bilbo', 'Sam', 'Merry', 'Pippin'], ['shire', 'grey-havens'],
      'A land journey to the harbour, where the ship departs west.', [null, 'The companions ashore watch the ship until it is gone.']),
    JR('sam-home', 4, 'Book VI, ch. 9', 'Sam comes home', ['Sam', 'Merry', 'Pippin'], ['grey-havens', 'shire', 'bag-end'],
      'Back to the Shire; Sam goes on to his family.'),
    JR('last-alliance', 2, 'Book II, ch. 2', 'The Last Alliance', ['Gil-galad', 'Elendil', 'the allied host'], ['arnor', 'dagorlad'],
      'Mustered in Arnor, the host wins on the plain before the Black Gate and enters Mordor.'),
    JR('alliance-march', 5, 'Of the Rings of Power', 'The march of the Last Alliance', ['Gil-galad', 'Elendil', 'the allied host'],
      ['arnor', 'rivendell', 'misty-mountains', 'anduin', 'dagorlad', 'barad-dur'],
      'The later phase of the campaign: over the mountains by several passes, south along the Anduin, victory at Dagorlad and the siege of the Dark Tower.',
      ['The muster.', 'The host gathers at Imladris.', 'Crossed by several passes; no single trail is given.', 'South along the river.', 'Victory on the plain.', 'The siege of the Dark Tower.']),
    JR('western-march', 5, 'Quenta chs 3–5', 'The Great Journey west', ['Vanyar', 'Noldor'],
      ['cuivienen', 'anduin', 'misty-mountains', 'eriador', 'blue-mountains', 'beleriand', 'beleriand-western-shore'],
      'A many-year migration from the waters of awakening to the sea, guided by Oromë.'),
    JR('teleri-west', 5, 'Quenta chs 3–5', 'The Teleri follow', ['Elwë and Olwë’s Teleri'],
      ['anduin', 'misty-mountains', 'eriador', 'blue-mountains', 'beleriand'],
      'The Teleri come more slowly behind the first hosts and reach eastern Beleriand later. When Elwë is lost, many stay to seek him; others under Olwë go on to the coast.',
      ['The hindmost host.', null, null, null, 'Delayed in Beleriand; some never go on.']),
    JR('first-crossing', 5, 'Quenta ch. 5', 'The first crossing', ['Vanyar', 'Noldor', 'Ulmo'], ['bay-balar', 'west'],
      'Ulmo ferries the first hosts to the West on an island; they disembark before any haven is built.',
      ['They embark in the bay.', 'They land in the West.']),
    JR('later-crossing', 5, 'Quenta ch. 5', 'The later crossing', ["Olwë's Teleri"], ['beleriand', 'tol-eressea', 'alqualonde'],
      'Olwë’s people dwell a while on the island, then sail the last water to build their haven.',
      ['Ferried from the coast.', 'The island comes to rest in the Bay of Eldamar.', 'Swans draw their ships to Aman.']),
    JR('sea-exile', 5, 'Quenta ch. 9', 'The ships of Fëanor', ['Fëanor and his followers'], ['alqualonde', 'araman-coast', 'losgar'],
      'The fleet is seized and the host goes north by land and sea; Fëanor sails east from Araman, and the ships are burned after landing.',
      ['The ships are seized.', 'Fëanor embarks his chosen followers and leaves Fingolfin behind.', 'Landing in the Firth of Drengist; the ships burn.']),
    JR('ice-exile', 5, 'Quenta ch. 9', 'Over the ice', ["Fingolfin's host"], ['araman-coast', 'helcaraxe', 'beleriand'],
      'Left behind, Fingolfin’s people go on north and cross the grinding ice into Middle-earth.',
      ['Left on the coast.', 'The crossing of the ice.', 'They come to Middle-earth.']),
    JR('hidden-city', 5, 'Quenta ch. 15', 'Into the hidden city', ["Turgon's people"], ['vinyamar', 'gondolin'],
      'From Nevrast to the concealed city; the secret way is not traced.'),
    JR('beren-outward', 5, 'Quenta ch. 19', "Beren's road", ['Beren', 'later Finrod and companions'],
      ['dorthonion', 'neldoreth', 'menegroth', 'nargothrond', 'tol-sirion-tower'],
      'Beren flees south, meets Lúthien, is set his task, and goes north with Finrod until Sauron takes them.'),
    JR('luthien-rescue', 5, 'Quenta ch. 19', "Lúthien's rescue", ['Lúthien', 'Huan'], ['doriath', 'nargothrond', 'tol-sirion-tower'],
      'Held at Nargothrond, Lúthien escapes with Huan and comes to the island where Beren is captive.'),
    JR('jewel-quest', 5, 'Quenta ch. 19', 'The quest for the jewel', ['Beren', 'Lúthien'],
      ['tol-sirion-tower', 'brethil', 'doriath', 'angband', 'menegroth'],
      'From the island through Brethil and the borders of Doriath north to Angband, and back to Thingol’s court.',
      [null, null, 'Beren goes north alone for a while; she follows with Huan.', 'The jewel is taken and lost to Carcharoth.', 'Eagles bear them part of the way back.']),
    JR('turin-fostering', 5, 'Quenta ch. 21', "Túrin's fostering and flight", ['Túrin'], ['dor-lomin', 'doriath', 'amon-rudh'],
      'Sent to safety and fostered by Thingol, Túrin later flees and comes with an outlaw band to Mîm’s hill.'),
    JR('turin-exile', 5, 'Quenta ch. 21', 'From Amon Rûdh to Nargothrond', ['Túrin', 'Gwindor'], ['amon-rudh', 'ivrin', 'nargothrond'],
      'Taken captive and rescued, Túrin is led by Gwindor past Ivrin to Nargothrond.'),
    JR('turin-return', 5, 'Quenta ch. 21', "Túrin's return north", ['Túrin'], ['nargothrond', 'ivrin', 'dor-lomin', 'brethil'],
      'Deceived by Glaurung he seeks his family in vain, then turns south and stays in Brethil.'),
    JR('warning', 5, 'Quenta ch. 23', 'Tuor’s errand', ['Tuor', 'Voronwë'], ['vinyamar', 'ivrin', 'gondolin'],
      'Charged on the coast, Tuor is guided inland by Voronwë to the hidden city.'),
    JR('survivors-doriath', 5, 'Quenta ch. 22', 'Escape from Doriath', ['Elwing', 'others'], ['doriath', 'sirion-havens'],
      'Elwing escapes with the jewel to the river mouths.'),
    JR('survivors-gondolin', 5, 'Quenta ch. 23', 'Escape from Gondolin', ['Tuor', 'Idril', 'others'], ['gondolin', 'sirion-havens'],
      'Survivors escape through the mountains and reach the settlements at the mouths of Sirion.'),
    JR('embassy', 5, 'Quenta ch. 24', 'The voyage of Eärendil', ['Eärendil', 'Elwing'], ['sirion-havens', 'west'],
      'Elwing brings the Silmaril to him at sea; they go ashore, and Eärendil presents the plea alone.',
      ['Elwing reaches him at sea.', 'He sights Eressëa and sails past it without landing, anchors in the Bay of Eldamar, and goes inland alone.']),
    JR('faithful-north', 5, 'Akallabêth; Of the Rings of Power', 'Elendil comes to Lindon', ['Elendil'], ['romenna', 'lindon'],
      'Fleeing the Downfall, Elendil’s ships reach the north-west shore.'),
    JR('faithful-south', 5, 'Akallabêth; Of the Rings of Power', 'Isildur and Anárion go up the Anduin', ['Isildur', 'Anárion'],
      ['romenna', 'anduin', 'gondor'],
      'The brothers’ ships reach Middle-earth apart from their father’s and go up the river; their first chief city is Osgiliath.'),
  ];

  /* ---------- codex ---------- */
  const C = (id, first, name, desc, more, extra) => Object.assign({ id, first, name, desc }, more ? { more } : {}, extra || {});
  const CODEX = [
    {
      id: 'objects', title: 'Rings, blades and treasures', list: [
        C('ring', 1, 'The ring', 'Bilbo finds a ring in a tunnel before meeting Gollum and learns that wearing it makes him invisible.', [
          [2, "Frodo inherits it. Gandalf identifies it as Sauron's ruling Ring."],
          [3, 'Sam takes it while he believes Frodo dead.'],
          [4, 'Sam returns it; Gollum takes it from Frodo and falls with it into the fire.'],
        ], { note: 'The Hobbit follows the revised text of chapter 5; the 1937 wording is a separate edition and is not used.' }),
        C('map-and-key', 1, 'Map and key', 'Gandalf gives the company a map and Thorin a key. Elrond finds moon-letters on the map telling of a thrush, the setting sun and Durin’s Day.'),
        C('moon-letters', 1, 'Moon-letters', 'Dwarvish writing that shows only with the moon behind it; some need the same phase and season as when written.'),
        C('blades', 1, "The trolls' blades", "Elrond names Thorin's sword Orcrist and Gandalf's Glamdring, both made in Gondolin. How the trolls got them is unknown."),
        C('sting', 1, 'Sting', 'Bilbo names his small blade after killing a spider in Mirkwood.'),
        C('arkenstone', 1, 'The Arkenstone', 'Gem of the Mountain. Bilbo takes it, gives it to Bard to bargain with, and it is laid on Thorin at his burial.'),
        C('mithril-mail', 1, 'Mithril mail', 'Thorin puts a small mail-shirt of mithril on Bilbo.', [
          [2, 'Bilbo gives it to Frodo; it turns a spear-thrust in Moria.'],
          [4, "The enemy shows it at the Black Gate with Sam's sword and a grey cloak, which cannot prove the wearer's fate."],
        ]),
        C('elendil-sword', 2, 'The sword that was broken', 'Strider carries a broken blade, which Elrond names Narsil, the sword of Elendil. The smiths of Rivendell reforge it and Aragorn names it Andúril.'),
        C('barrow-blades', 2, 'Blades from the barrow', 'The hobbits take blades from the barrow’s hoard.', [
          [3, 'Sam leaves his barrow-blade with Frodo when he takes Sting.'],
          [4, "Merry's blade wounds the Witch-king before Éowyn's stroke. Sam's blade is among the things shown at the Black Gate."],
        ]),
        C('phial', 2, 'The phial of Galadriel', "Galadriel's parting gift to Frodo, holding the light of Eärendil's star.", [
          [3, 'Frodo grips it outside Minas Morgul and uses its light against Shelob; Sam takes it when he believes Frodo dead.'],
          [4, 'Sam uses it against the Watchers at the tower gate.'],
        ]),
        C('galadriel-mirror', 2, "Galadriel's Mirror", 'It may show things past, present or that might yet be; each vision is the viewer’s own.'),
        C('three-rings', 2, 'The Three', 'Gandalf counts the Three and says the Elves hid them and Sauron never touched them. Elrond confirms it and says Celebrimbor made them. Galadriel identifies herself as keeper of Nenya.', [
          [4, 'On the road west Elrond wears Vilya, and at the quay Gandalf openly wears Narya.'],
          [4, 'Appendix B explains how Vilya and Narya passed earlier from Gil-galad and Círdan.', 'app'],
          [5, 'Of the Rings of Power tells their further history, and that the One had power over them.'],
        ]),
        C('orthanc-stone', 3, 'The stone of Orthanc', 'A globe thrown from the tower, identified as a palantír after Pippin looks into it.'),
        C('white-tree', 2, 'The White Tree', 'Elrond tells of the White Tree and its seed from over the Sea.', [
          [4, 'On Mount Mindolluin Gandalf shows Aragorn a sapling and says it is of the line of Nimloth; Aragorn plants it in the Citadel court.'],
          [5, 'The Akallabêth tells how Isildur saved a fruit of Nimloth.'],
        ]),
        C('silmarils', 2, 'The Silmarils', "Strider tells how Beren and Lúthien won one of the three jewels from the Enemy's crown, later worn by Eärendil in the sky.", [
          [4, 'Appendix A names Fëanor as their maker. Before the Trees were darkened, he captured in them the light of the Two Trees, Telperion and Laurelin.', 'app'],
          [5, 'The Quenta tells of their making, the oath, the quest and the war. One sails the sky, one goes into a fiery chasm and one into the sea.'],
        ]),
        C('black-sword', 5, 'The black sword', 'Anglachel, reforged for Túrin at Nargothrond and named Gurthang; he uses it against Glaurung.'),
        C('nauglamir', 5, 'The Nauglamír', 'Necklace made for Finrod. Húrin brings it to Thingol, who has a Silmaril set in it.'),
      ],
    },
    {
      id: 'company', title: 'Travellers', list: [
        C('bilbo', 1, 'Bilbo Baggins', 'Hosts the unexpected party, joins the expedition and gives the Arkenstone to Bard.', [[2, 'He leaves the Ring behind at his farewell party.']]),
        C('gandalf', 1, 'Gandalf', 'Brings the map and key; leaves the travellers at the forest edge.', [
          [2, 'He falls from the bridge in Moria.'],
          [3, 'The three hunters meet him again in Fangorn.'],
        ]),
        C('thorin', 1, 'Thorin', "Tells of his family's loss of the Mountain, summons Dáin, and is reconciled with Bilbo as he dies."),
        C('thorin-company', 1, "Thorin's company", 'Thirteen dwarves: Thorin, Fíli, Kíli, Balin, Dwalin, Óin, Glóin, Dori, Nori, Ori, Bifur, Bofur and Bombur, with Bilbo and Gandalf. Fíli and Kíli fall defending Thorin.', [
          [2, "Balin's tomb is found in Moria."],
        ]),
        C('frodo', 2, 'Frodo Baggins', "Bilbo's heir, who learns the Ring's danger and volunteers at the Council to take it."),
        C('samwise', 2, 'Samwise Gamgee', "The Gaffer's youngest son, sent with Frodo after listening under the window; he follows Frodo across the river."),
        C('meriadoc', 2, 'Merry', 'Meets the travellers by the ferry and explains the friends’ preparations.', [[4, 'He rides to war with Dernhelm.']]),
        C('peregrin', 2, 'Pippin', 'Sets out on foot with Frodo and Sam.', [[4, 'He offers his service to Denethor.']]),
        C('strider', 2, 'Strider', "The Ranger met in Bree; Gandalf's letter gives his name, Aragorn."),
        C('fellowship', 2, 'The Nine Walkers', 'Frodo, Sam, Merry, Pippin, Gandalf, Aragorn, Boromir, Legolas and Gimli.'),
        C('boromir', 2, 'Boromir', 'Comes from Gondor to the Council with a dream; tries to take the Ring.', [[3, 'He confesses and dies near Parth Galen.']]),
        C('legolas', 2, 'Legolas', "Thranduil's son, who brings news of Gollum's escape.", [[4, 'He tells of the southern campaign.']]),
        C('gimli', 2, 'Gimli', "Glóin's son; one of the Nine, who shows Frodo and Sam the lake outside Moria."),
        C('gollum', 1, 'Gollum', 'Bilbo meets him underground.', [
          [2, "Gandalf identifies him as Sméagol, who killed Déagol for the ring."],
          [3, 'He guides the hobbits.'],
          [4, 'He takes the Ring at the end and falls with it.'],
        ]),
        C('grey-company', 3, 'The Grey Company', 'Gandalf recites Galadriel’s message to Aragorn, which foretells that the Grey Company will ride from the North.', [
          [4, 'Halbarad and thirty northern Rangers, with Elladan and Elrohir, reach Aragorn and ride south with him.'],
          [4, 'The living company, the Dead and the reinforcements in the ships are distinct groups.'],
        ]),
      ],
    },
    {
      id: 'people', title: 'Rulers and adversaries', list: [
        C('elrond', 1, 'Elrond', 'Reads the inscriptions and the map.', [[2, 'He hears the Council and recalls the Last Alliance.']]),
        C('woodland-king', 1, 'The Elvenking', 'Questions Thorin and imprisons the dwarves.', [[2, 'His name is Thranduil; Legolas is his son.']]),
        C('beorn', 1, 'Beorn', 'A skin-changer who can take the form of a bear.', null),
        C('smaug', 1, 'Smaug', 'The dragon who took the Mountain; Bilbo speaks with him and Bard brings him down over the lake.'),
        C('bard', 1, 'Bard', 'Bowman of Lake-town who understands the thrush and kills Smaug; he later rebuilds Dale as its king.'),
        C('dain', 1, 'Dáin', "Thorin's kinsman from the Iron Hills, who comes to the Mountain and succeeds Thorin."),
        C('five-armies-name', 1, 'The Battle of Five Armies', 'Goblins and wolves against elves, men and dwarves. The eagles and Beorn take part.'),
        C('sauron', 1, 'The Necromancer', 'Gandalf found Thorin’s father in his dungeons; he is driven from southern Mirkwood.', [
          [2, 'Gandalf identifies the Necromancer as Sauron.'],
        ]),
        C('galadriel', 2, 'Galadriel', 'Receives the company with Celeborn, lets Sam and Frodo look in her Mirror and gives the phial.'),
        C('celeborn', 2, 'Celeborn', 'Questions the visitors and advises them on the way south.'),
        C('cirdan', 2, 'Círdan', 'Galdor comes to the Council as his messenger from the Havens; Elrond places him beside Gil-galad.', [
          [4, 'He meets the departing company at the Havens.'],
          [4, 'Appendix B: he had given his ring to Gandalf long before.', 'app'],
          [5, 'Coastal Elves stay with him when Olwë’s people cross the sea.'],
        ]),
        C('saruman', 2, 'Saruman', 'A wizard who studied the Rings; Gandalf reports his proposal and imprisonment in Orthanc.'),
        C('ringwraiths', 2, 'The Riders', 'Black riders pursue the hobbits. Gandalf tells of the Nine Rings given to Men and later explains the pursuers.'),
        C('denethor', 2, 'Denethor', "Boromir's father.", [[4, "He accepts Pippin's service and dies on the pyre."]]),
        C('theoden', 2, 'The lord of Rohan', 'Ruler of Rohan, mentioned at the Council.', [
          [3, 'His name is Théoden. He takes up his sword again.'],
          [4, 'He dies on the Pelennor.'],
        ], { names: [[3, 'Théoden']] }),
        C('eomer', 3, 'Éomer', 'Meets the hunters on the plain, reports the destroyed orc-band and lends them horses.'),
        C('eowyn', 3, 'Éowyn', 'Chosen to lead the people who stay behind.', [
          [4, 'Revealed as Dernhelm on the Pelennor; she later tells Faramir of her wish to heal.'],
        ]),
        C('faramir-of-gondor', 3, 'Faramir', 'Captain of Gondor met in Ithilien, who learns of the Ring and declines it.', [
          [4, 'Later named Prince of Ithilien.'],
        ]),
        C('treebeard', 3, 'Treebeard', 'Ent who meets Merry and Pippin and also calls himself Fangorn.'),
        C('ents', 3, 'The Ents', 'Tree-herds who confer at the Entmoot and march on Isengard.'),
        C('shelob', 3, 'Shelob', 'Dweller in the tunnel on the pass. Her attack leaves Frodo alive, though Sam at first believes otherwise.'),
        C('oathbreakers', 4, 'The Dead', 'Summoned at Erech to fulfil an oath; released at Pelargir.'),
        C('morgoth', 2, 'Morgoth', "The Great Enemy of Strider's tale, named by Legolas in connection with the Balrog.", [
          [5, 'Melkor in the Music; Fëanor names him Morgoth after the theft of the jewels.'],
        ]),
      ],
    },
    {
      id: 'elder', title: 'Elder Days', list: [
        C('beren', 2, 'Beren', "Son of Barahir, who meets Lúthien and wins a jewel from the Enemy's crown.", [[5, 'The Quenta tells the stages of the quest and the loss of his hand.']]),
        C('luthien', 2, 'Lúthien', 'Called Tinúviel by Beren; she rescues him and chooses mortality.', [[5, 'Her deeds in Sauron’s stronghold and in Angband are told in full.']]),
        C('earendil', 2, 'Eärendil', "Elwing's husband, who bears the jewel in the sky; Elrond's father.", [
          [4, 'Appendix A tells of his embassy to the West on behalf of both Elves and Men, and the aid that followed against the Enemy.', 'app'],
          [5, 'His voyage and embassy to the West are told in full.'],
        ]),
        C('elwing', 2, 'Elwing', "Dior's daughter, Eärendil's wife and Elrond's mother.", [[5, 'She escapes with the jewel and carries it to Eärendil.']]),
        C('thingol', 2, 'Thingol', "Lúthien's father and king.", [[5, 'As Elwë he meets Melian in Nan Elmoth.']]),
        C('feanor', 2, 'Fëanor', "The star of his house is on Moria's western doors.", [
          [4, 'Appendix A names him maker of the Silmarils.', 'app'],
          [5, 'His family, his work and his oath are told.'],
        ]),
        C('finrod', 2, 'Finrod', 'Gildor speaks of the House of Finrod.', [
          [4, 'Once King of Nargothrond, he gave his life for Beren.', 'app', 5],
          [5, 'The Quenta tells of his captivity with Beren and his death in the island tower.'],
        ]),
        C('turin', 2, 'Túrin', 'Named by Elrond among earlier friends of the Elves.', [[5, 'His fostering, the fall of Nargothrond and the dragon are told; he takes the name Turambar.']]),
        C('tuor', 4, 'Tuor', 'Appendix A names Tuor, son of Huor, with Idril and their son Eärendil.', [[5, 'He brings Ulmo’s warning to Gondolin and escapes its fall.']], { layer: 'app', layerFree: 5 }),
        C('melian', 4, 'Melian', "Lúthien's mother, named in Appendix A.", [[5, 'One of the Maiar, whose protection guards Doriath.']], { layer: 'app', layerFree: 5 }),
        C('ungoliant', 3, 'Ungoliant', "Shelob's forebear.", [[5, 'She helps Melkor darken the Trees.']]),
        C('glaurung', 5, 'Glaurung', 'Dragon driven back by Fingon’s archers, later loosed in the northern assault and at Nargothrond.'),
        C('powers', 3, 'The Powers', 'As the mûmak approaches, Damrod invokes the Valar.', [
          [4, 'At the Pelennor, Théoden is likened to Oromë the Great in the battle of the Valar when the world was young.'],
          [4, 'Appendix A describes the Valar as guardians of the world.', 'app'],
          [5, 'The Ainulindalë tells of Ilúvatar and the Ainur; the Valaquenta, as the Eldar tell it, describes the Valar and Maiar.'],
        ]),
        C('music', 5, 'The Music of the Ainur', 'Ilúvatar shows the Ainur a vision and gives the world being.'),
        C('two-trees', 4, 'Telperion', 'On Mount Mindolluin the sapling’s line is traced back to Telperion, Eldest of Trees.', [
          [4, 'Appendix A names the pair, Telperion and Laurelin. Before the Trees were darkened, Fëanor captured their light in his jewels.', 'app'],
          [5, 'Telperion and Laurelin light Valinor until darkened. Telperion’s last silver flower becomes the Moon and Laurelin’s last golden fruit the Sun.'],
        ], { names: [[5, 'The Two Trees']] }),
        C('girdle', 5, 'The Girdle of Melian', "Melian's protection around Thingol's realm, lost after his death.", null, {
          note: 'A marker for Menegroth cannot stand for the whole protected woodland.',
        }),
        C('realm-survey', 5, 'The realms of Beleriand', 'Quenta chapter 14 surveys the realms, rivers and northern frontier of Beleriand.'),
      ],
    },
    {
      id: 'exile', title: 'Realms in exile', list: [
        C('elendil', 2, 'Elendil', 'Opposes Sauron with Gil-galad; father of Isildur and Anárion.', [[5, 'His escape from the Downfall is told.']]),
        C('gil-galad', 2, 'Gil-galad', 'Elven king who fought Sauron beside Elendil; Elrond was his herald.'),
        C('isildur', 2, 'Isildur', "Elendil's son, who takes the Ring from Sauron and loses it in the river.", [[5, 'He saves a fruit of the White Tree.']]),
        C('celebrimbor', 2, 'Celebrimbor', 'Maker of the Three, whose work is on the doors of Moria.', [[4, 'Appendix B: he dies in the sack of Eregion.', 'app']]),
        C('numenor-parties', 4, 'The Faithful and the King’s Men', "Appendix A distinguishes those faithful to the Eldar's friendship from the party of the kings.", [
          [5, 'The Akallabêth tells of the division and the forced move east.'],
        ], { layer: 'app', layerFree: 5 }),
      ],
    },
  ];

  const LEGEND = Object.keys(BOOKS).map(k => [BOOKS[k].n + ' · ' + BOOKS[k].y, BOOKS[k].title + (k === '4' ? ' (its appendices are a separate switch)' : '')]);

  return {
    id: 'lord-of-the-rings',
    layout: 'cards',
    meta: {
      title: 'The Middle-earth Atlas',
      series: 'The Hobbit, The Lord of the Rings and The Silmarillion',
      author: 'J.R.R. Tolkien',
      years: '1937–1977',
      publisher: 'their rights holders',
      notice:
        'Unofficial fan project for personal, non-commercial use, offered as a simplified educational model. ' +
        'Not endorsed by or affiliated with the Tolkien Estate, Middle-earth Enterprises or any publisher. ' +
        'The Hobbit and The Lord of the Rings are by J.R.R. Tolkien; The Silmarillion was edited by Christopher Tolkien. ' +
        'Related names and marks belong to their rights holders. No maps, art or quotations are reproduced; places are listed without positions.',
      srcnote:
        'Sources: selected chapters and sections of all five works and the six appendices of The Lord of the Rings, read ' +
        'from reading copies of the printed text. The Hobbit follows the revised text; the 1937 version of chapter 5 is ' +
        'not used. No film, television or game details are included.',
      sources: [
        'J.R.R. Tolkien, The Hobbit (revised text)',
        'J.R.R. Tolkien, The Lord of the Rings: Prologue, Books I–VI and Appendices A–F',
        'J.R.R. Tolkien, The Silmarillion, ed. Christopher Tolkien (1977)',
        'Research ledger: docs/universes/packs/lord-of-the-rings/sources.md',
      ],
    },
    /* moss green and slate (research §1) */
    theme: {
      void: '#0a0d0b',
      deep: '#121814',
      panel: 'rgba(20, 27, 24, 0.86)',
      accent: '#8fae7c',
      accentHi: '#e2d39a',
      accentLo: '#3f5541',
      chrome: '#eef0ea',
      text: '#e3e7df',
      muted: '#a7b1a6',
      faint: '#6e7a71',
      line: 'rgba(206, 220, 210, 0.15)',
      lineStrong: 'rgba(226, 211, 154, 0.45)',
      ink: '#0c110d',
      chromeGrad: 'linear-gradient(180deg, #f5f6f1 0%, #c9d2cf 42%, #8a9a7a 70%, #e7dba6 100%)',
    },
    books: BOOKS,
    extras: [
      {
        id: 'app',
        name: 'Appendices',
        from: 4,
        tip:
          'Off until you switch it on. Adds material found only in the appendices of The Return of the King: annals, ' +
          'dates and family histories. Finishing the last chapter does not switch it on.',
        hidden: 'Some entries come only from the appendices. Switch on Appendices in the header to include them.',
      },
    ],
    spoilers: { mode: 'cumulative', start: 'choose', all: false },
    ui: {
      bookLabel: 'Completed through',
      booksAria: 'The last Middle-earth book you have finished, in publication order',
      placesTitle: 'Places',
      gateText:
        'Pick the last book you have finished, in publication order. Anything first met in a later book stays hidden, ' +
        'including in links, events and journeys. The appendices of The Return of the King stay hidden until you switch them on.',
      chronNote:
        'Selected scenes, not a complete timeline. Within each book, events follow the order in which the book first tells ' +
        'them, so earlier history appears where a character recounts it.',
      journeysNote:
        'Ordered stops only. Intermediate travel is omitted, no route is drawn and nothing is measured.',
      codexNote: 'Short reference entries; each appears from the book that first describes it, and later facts unlock with their own book.',
    },
    intro: {
      text:
        "Follow Bilbo's expedition, the later journeys of The Lord of the Rings and the older histories of The Silmarillion " +
        'through places, events and journeys, unlocked in the order the books disclose them. Nothing is placed on a map: the books give ' +
        'relations and a few distances, not coordinates, so places are linked cards.',
      coverage:
        'Selected coverage: chosen scenes from every chapter of The Hobbit and The Lord of the Rings and every section of ' +
        'The Silmarillion. Minor places, most named combatants and most appendix entries are not included.',
      legend: LEGEND,
    },
    groups: [
      { id: 'me', name: 'The mainland' },
      { id: 'west', name: 'The West and the Sea' },
      { id: 'lamps', name: 'Before the Trees' },
    ],
    worlds: WORLDS,
    events: EVENTS,
    journeys: JOURNEYS,
    codex: CODEX,
  };
})();
