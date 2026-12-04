/* The Wheel of Time Atlas: a selective, chapter-gated BOOK 1 PREVIEW (PACK_FORMAT section 22, layout:"cards").
   Simplified, fan-made educational model. Not a complete atlas, canon clearance or release.

   Built only from (C)-tagged facts in docs/universes/packs/wheel-of-time/:
     research.md   at cfd5cefe90f61fc9bbeb72dc03e004f354d0855a (seven opening places, two events, one journey, §6 records)
     sources.md    at 3a833e87a8b3d492f33705962cd6091e8cb1ca93 (S1-S10)
     research-addendum.md (A1-A2: winespring-inn, the chapter 6 sighting, the journey's purpose)
     eye-of-the-world-intake.md (WOT-EOTW-01..10), with the builder dispositions in research-review.md.

   Rules kept here:
   * Chapter-level gates: book 1 declares 53 chapters; `ch` on a record means "shown once you have finished that
     chapter". Records without `ch` need the whole book (the opt-in glossary). Engine: gate.js chapter helpers.
   * The rider stays unidentified before 1/8: ch. 1 sighting, ch. 6 sighting with Trollocs, ch. 8 Lan's
     identification, each a separate record (addendum §6).
   * No coordinates, distances, durations, dates, calendar conversions or numerical magic values. Positions are
     relative statements from the text only.
   * Glossary records are post-book and opt-in; they never appear in earlier listings or counts.
   * "Ravens" (an edition-specific opening) is flagged, not used. The Great Hunt preview is book 2 material and is
     excluded (no record inherits a book 1 gate).
   * Story references (ch. 4) are literary references only; Elsbet is an alias of Alsbet, not a second record;
     no real-world identifications.
   * Descriptions are short paraphrases; nothing from the ebook is quoted or published. */
(function () {
  'use strict';
  const S1 = 'ch. 1 (S1, publisher’s excerpt)';
  const src = (loc, s) => 'The Eye of the World, ' + loc + (s ? ' · ' + s : '');
  const GLOSS = 'The Eye of the World, glossary (S9)';

  (window.ATLAS_PACKS = window.ATLAS_PACKS || {})['wheel-of-time'] = {
    id: 'wheel-of-time',
    layout: 'cards',
    meta: {
      title: 'The Wheel of Time Atlas',
      series: 'The Wheel of Time',
      author: 'Robert Jordan',
      years: '1990',
      tagline: 'A <b>book 1 preview</b>: the road into Emond’s Field, gated by chapter',
      credits: 'Fan-made, simplified educational model of Robert Jordan’s <i>The Eye of the World</i>.',
      notice:
        'Unofficial, non-commercial fan atlas. Based on Robert Jordan’s The Wheel of Time. All original rights remain with their respective holders. This is a selective book 1 preview and a simplified educational model: places are linked cards with no map positions, distances or dates.',
      srcnote:
        'Sources: the publisher’s chapter 1 excerpt, selected passages of chapters 4, 6, 8, 12, 23 and 52, and named book 1 glossary entries, as recorded in the atlas research. Descriptions are paraphrased; no book text is reproduced. Edition note: some editions add an extra opening called “Ravens”; it is flagged as edition-specific and not used. The preview of The Great Hunt bound into some editions is book 2 material and is not included.',
      sources: [
        'S1 Macmillan, chapter 1 excerpt',
        'S4–S8 selected chapter passages (4, 8, 12, 23, 52)',
        'A1 chapter 6 passage',
        'S9 book 1 glossary entries',
      ],
    },
    theme: {
      void: '#0b0e0c',
      deep: '#141a16',
      panel: 'rgba(22, 29, 25, 0.86)',
      accent: '#7fa37c',
      accentHi: '#b9d1b3',
      accentLo: '#3f5640',
      chrome: '#e3e6e0',
      ember: '#b98b4e',
      text: '#dfe3dc',
      muted: '#a3aaa2',
      faint: '#7b837b',
      line: 'rgba(185, 209, 179, 0.16)',
      lineStrong: 'rgba(185, 209, 179, 0.45)',
      ink: '#0d140f',
    },
    books: {
      1: { n: 'I', title: 'The Eye of the World', y: 1990, chapters: 53, c: '#7fa37c' },
    },
    spoilers: { mode: 'cumulative', start: 'choose', all: false },
    ui: {
      bookLabel: 'Read through',
      booksAria: 'How far you have read in The Eye of the World',
      gateTitle: 'How far have you read?',
      gateText:
        'Nothing is listed until you choose. Pick the last chapter of The Eye of the World you have finished; anything first met later stays hidden, including in links. You can change this at any time in the header.',
      gatePick: 'The Eye of the World: read through',
      gateAbout:
        'The picker in the header says how far you have read, chapter by chapter. Anything first met in a later chapter stays hidden, including in links. Choosing an earlier chapter hides it again. Glossary entries open only after the whole book, and only on request.',
      finishedWord: 'Finished the book',
      moreNote: 'More appears as you read further.',
      lockedLink: 'That link points past the chapter you chose, so it stays hidden.',
      placesTitle: 'Places',
      tabs: { codex: 'Reference' },
      chronNote:
        'A few sampled scenes in story order. No days, dates or durations are given, and most of the book is not covered.',
      journeysNote:
        'Stops in order only: no route line, distance or travel time. Positions in this atlas are relative descriptions from the text.',
      pickHint: 'Pick a place to open its card. Places are linked by what the text says about them, not by position.',
    },
    intro: {
      text: 'A selective, chapter-gated preview of Robert Jordan’s first Wheel of Time novel. It follows Rand and Tam along the Quarry Road into Emond’s Field and adds a few reference records from later chapters, each hidden until you reach it.',
      coverage:
        'Book 1 preview only: the opening chapter and selected passages of chapters 4, 6, 8, 12, 23 and 52. It is not a complete atlas of the book, and later books are not used. Geography is schematic.',
      legend: [
        ['Read through', 'Choose the last chapter you have finished; later material stays hidden, including in links'],
        ['Speaker', 'Explanations are shown as one character’s account in book 1, not as final rules'],
        ['Glossary', 'Opens only after the whole book, and only when you ask'],
        ['Edition', '“Ravens” is an edition-specific opening and is not used; the Great Hunt preview is excluded'],
      ],
    },

    /* research.md §3 + addendum §3. All first met in ch. 1 [S1]. Relative placement only (no coordinates). */
    worlds: [
      {
        id: 'mountains-of-mist',
        name: 'Mountains of Mist',
        type: 'Mountain range',
        first: 1,
        ch: 1,
        blurb: 'Mountains seen from Emond’s Field, beyond the western woods.',
        note: 'Relative position from the text only; no scale or boundary is given.',
        src: src(S1),
      },
      {
        id: 'sand-hills',
        name: 'Sand Hills',
        type: 'Uplands',
        first: 1,
        ch: 1,
        blurb: 'Uplands between the mountains and the settled woods, on the path of the wind that opens the book.',
        note: 'The wind gives orientation only; no one travels this way in the opening.',
        src: src(S1),
      },
      {
        id: 'two-rivers',
        name: 'Two Rivers',
        type: 'Region',
        first: 1,
        ch: 1,
        blurb: 'The opening journey takes place in the Two Rivers. The opening wind passes from the mountains, over the Sand Hills, into it.',
        src: src(S1),
        sites: [
          {
            id: 'westwood',
            name: 'Westwood',
            type: 'Forest',
            first: 1,
            ch: 1,
            desc: 'The wooded western part of the Two Rivers.',
            src: src(S1),
          },
          {
            id: 'quarry-road',
            name: 'Quarry Road',
            type: 'Track',
            first: 1,
            ch: 1,
            desc: 'A track running through the Westwood toward the village.',
            facts: [['Runs through', 'Westwood, toward Emond’s Field']],
            src: src(S1),
          },
          {
            id: 'emonds-field',
            name: 'Emond’s Field',
            type: 'Village',
            first: 1,
            ch: 1,
            desc: 'The village where the woods thin out; farms stretch away eastward.',
            src: src(S1),
          },
          {
            id: 'winespring-inn',
            name: 'Winespring Inn',
            parent: 'emonds-field',
            type: 'Inn',
            first: 1,
            ch: 1,
            desc: 'Where Tam means to deliver drinks for the festival.',
            note: 'Its position within the village is not established here.',
            src: src(S1, 'addendum §3'),
          },
          {
            id: 'waterwood',
            name: 'Waterwood',
            type: 'Wet woodland',
            first: 1,
            ch: 1,
            desc: 'Woodland beyond the eastern farms, where Rand remembers swimming.',
            note: 'A remembered place, not a stop on the opening journey.',
            src: src(S1),
          },
        ],
      },
    ],

    /* research.md §4 + addendum §4. Sequence only: no day numbers or durations. */
    events: [
      {
        id: 'rider-sighting',
        book: 1,
        ch: 1,
        world: 'two-rivers',
        site: 'quarry-road',
        locator: 'Ch. 1',
        who: ['Rand', 'an unidentified rider'],
        title: 'A rider on the road',
        text: 'Rand sees a cloaked horseman that Tam misses. His fear is his own view of the moment.',
        note: 'The rider is unidentified here.',
        src: src(S1),
      },
      {
        id: 'village-arrival',
        book: 1,
        ch: 1,
        world: 'two-rivers',
        site: 'emonds-field',
        locator: 'Ch. 1',
        who: ['Rand', 'Tam', 'Bela'],
        title: 'Into the village',
        text: 'After the disturbing encounter, the travelers reach the village.',
        note: 'Arrival only: unloading at the inn is not shown as an event.',
        src: src(S1),
      },
      {
        id: 'rider-passes-with-trollocs',
        book: 1,
        ch: 6,
        world: 'two-rivers',
        site: 'quarry-road',
        locator: 'Ch. 6, “The Westwood”',
        who: ['Rand', 'Tam', 'the rider', 'Trollocs'],
        title: 'The rider again',
        text: 'Hidden with Tam, Rand watches the rider pass with Trollocs and recognizes the horse.',
        note: 'The rider is not identified in this scene.',
        src: src('ch. 6', 'A1'),
      },
    ],

    /* research.md §5 + addendum §5 */
    journeys: [
      {
        id: 'opening-approach',
        book: 1,
        ch: 1,
        title: 'The opening approach',
        who: ['Rand', 'Tam', 'Bela'],
        locator: 'Ch. 1',
        path: ['two-rivers/quarry-road', 'two-rivers/emonds-field'],
        legs: ['Through the Westwood', 'Arrival'],
        text: 'Purpose: a delivery of cider and brandy for the Winespring Inn.',
        note: 'Two stops in order, no route line. The Waterwood and the mountain foothills are remembered trips, not stops.',
      },
    ],

    codex: [
      /* WOT-EOTW-04 / -08: connections, each with evidence type and its own gate */
      {
        id: 'connections',
        title: 'Connections',
        note: 'Each connection says what kind of evidence it is and opens at its own chapter. Seeing someone and learning who they are are separate records.',
        list: [
          {
            id: 'rider-seen',
            name: 'Rand and the rider: seen',
            first: 1,
            ch: 1,
            role: 'Observation',
            locator: 'Ch. 1',
            desc: 'Rand sees an unidentified cloaked rider on the Quarry Road.',
            note: 'Evidence: what Rand perceives.',
            src: src(S1),
          },
          {
            id: 'rider-with-trollocs',
            name: 'The rider with Trollocs',
            first: 1,
            ch: 6,
            role: 'Association',
            locator: 'Ch. 6',
            desc: 'Rand sees the rider accompanied by Trollocs and recognizes the horse.',
            note: 'Evidence: what Rand sees from hiding. No identification yet.',
            src: src('ch. 6', 'A1'),
          },
          {
            id: 'rider-identified',
            name: 'Lan identifies the rider',
            first: 1,
            ch: 8,
            role: 'Identification',
            locator: 'Ch. 8',
            desc: 'From Rand’s account, Lan tells him the rider he saw was a Myrddraal, while Moiraine tends Tam.',
            note: 'Evidence: Lan’s identification, as told to Rand. The earlier sightings keep their anonymous labels.',
            src: src('ch. 8', 'S4'),
          },
          {
            id: 'rand-conclusion',
            name: 'Rand’s conclusion',
            first: 1,
            ch: 52,
            role: 'A character’s belief',
            locator: 'Ch. 52',
            desc: 'Rand believes he killed the Dark One.',
            note: 'Shown as Rand’s conclusion, not as a fact of the world. Later books are not used to confirm or correct it.',
            src: src('ch. 52', 'S8'),
          },
        ],
      },
      /* WOT-EOTW-02: magic reference, speaker and era visible; no numbers */
      {
        id: 'one-power',
        title: 'The One Power',
        note: 'Book 1 explanations, shown with their speaker. Later books may refine them; no strengths, costs or recipes are given.',
        list: [
          {
            id: 'two-halves',
            name: 'Saidin and saidar',
            first: 1,
            ch: 12,
            role: 'Moiraine’s explanation',
            locator: 'Ch. 12',
            desc: 'The male and female halves of the True Source, which oppose and complement each other. She describes saidin as tainted in her time.',
            src: src('ch. 12', 'S4, S5'),
          },
          {
            id: 'egwene-lesson',
            name: 'Egwene’s lesson',
            first: 1,
            ch: 12,
            role: 'Training and risk',
            locator: 'Ch. 12',
            desc: 'Moiraine warns that learning alone can kill. She guides Egwene with an ordinary blue stone and credits the last flash to her.',
            note: 'The stone is ordinary: no angreal belongs to this lesson.',
            src: src('ch. 12', 'S4'),
          },
        ],
      },
      /* WOT-EOTW-03: wolves kept apart from channeling */
      {
        id: 'wolves',
        title: 'Wolves',
        note: 'Kept apart from the One Power: Elyas rejects the channeling explanation. Wolves here share feelings and impressions, not speech.',
        list: [
          {
            id: 'wolf-bond',
            name: 'Elyas and the wolves',
            first: 1,
            ch: 23,
            role: 'Elyas’s explanation',
            locator: 'Ch. 23',
            desc: 'Elyas says the wolves recognized the connection first, that he cannot teach it, and that it is not the One Power. He tells Perrin that Perrin shares it.',
            src: src('ch. 23', 'S6'),
          },
          {
            id: 'burn-anger',
            name: 'Perrin senses Burn',
            first: 1,
            ch: 23,
            role: 'Perrin’s experience',
            locator: 'Ch. 23',
            desc: 'As the wolf Burn leaves, Perrin senses its anger.',
            note: 'A felt impression, not words; nothing is cast or spent.',
            src: src('ch. 23', 'S6'),
          },
        ],
      },
      /* WOT-EOTW-06: literary references, optional layer */
      {
        id: 'stories',
        title: 'Stories',
        note: 'Story references from the gleeman’s visit. These are stories told inside the book: no real-world identification is claimed, and nobody travels between worlds.',
        list: [
          { id: 'lenn', name: 'Lenn', first: 1, ch: 4, role: 'Story reference', locator: 'Ch. 4', desc: 'Egwene asks for the story of Lenn and his daughter Salya.', src: src('ch. 4', 'S7') },
          { id: 'salya', name: 'Salya', first: 1, ch: 4, role: 'Story reference', locator: 'Ch. 4', desc: 'Lenn’s daughter, in the story Egwene asks for.', src: src('ch. 4', 'S7') },
          { id: 'anla', name: 'Anla', first: 1, ch: 4, role: 'Story reference', locator: 'Ch. 4', desc: 'Thom names Anla among his stories.', src: src('ch. 4', 'S7') },
          { id: 'mosk', name: 'Mosk', first: 1, ch: 4, role: 'Story reference', locator: 'Ch. 4', desc: 'Thom recounts Mosk’s conflict with Alsbet.', src: src('ch. 4', 'S7') },
          {
            id: 'alsbet',
            name: 'Alsbet',
            aka: ['Elsbet'],
            first: 1,
            ch: 4,
            role: 'Story reference',
            locator: 'Ch. 4',
            desc: 'The other side of Mosk’s conflict in Thom’s story.',
            note: 'Also spelled Elsbet in some references. One record: the edition difference is unresolved.',
            src: src('ch. 4', 'S7'),
          },
          { id: 'materese', name: 'Materese', first: 1, ch: 4, role: 'Story reference', locator: 'Ch. 4', desc: 'A healer in Thom’s catalogue of stories.', src: src('ch. 4', 'S7') },
        ],
      },
      /* WOT-EOTW-07: discovery and explanation, not demonstrated power */
      {
        id: 'eye-finds',
        title: 'Finds at the Eye',
        note: 'What was found and how characters explain it. Finding an object does not show what it can do.',
        list: [
          {
            id: 'horn-of-valere',
            name: 'Horn of Valere',
            first: 1,
            ch: 52,
            role: 'Artifact',
            locator: 'Ch. 52',
            desc: 'Lan names a recovered horn as the Horn of Valere. Nynaeve says it can summon dead heroes to oppose the Dark One.',
            note: 'Recovered, not used: the summoning is Nynaeve’s claim, not something shown here.',
            src: src('ch. 52', 'S8'),
          },
          {
            id: 'dragon-banner',
            name: 'Dragon banner',
            first: 1,
            ch: 52,
            role: 'Artifact',
            locator: 'Ch. 52',
            desc: 'Moiraine identifies a recovered standard as Lews Therin’s banner.',
            src: src('ch. 52', 'S8'),
          },
          {
            id: 'broken-seal',
            name: 'Broken seal',
            first: 1,
            ch: 52,
            role: 'Artifact',
            locator: 'Ch. 52',
            desc: 'Moiraine identifies recovered fragments as one of the seven seals on the Dark One’s prison.',
            note: 'The scene does not establish how it broke.',
            src: src('ch. 52', 'S8'),
          },
        ],
      },
      /* WOT-EOTW-01/02/05/08: post-book, opt-in glossary (no `ch`: needs the whole book) */
      {
        id: 'glossary',
        title: 'Glossary',
        optin: {
          label: 'Show glossary entries',
          text: 'The book’s glossary can explain things the story only reveals later. These entries open after you finish the book, and only if you ask.',
        },
        list: [
          {
            id: 'five-powers',
            name: 'Five Powers',
            first: 1,
            role: 'Glossary',
            desc: 'Earth, Air, Fire, Water and Spirit: threads with different uses. How well a person handles each varies.',
            src: GLOSS,
          },
          {
            id: 'angreal',
            name: 'Angreal',
            first: 1,
            role: 'Glossary',
            desc: 'An object that lets a channeler safely handle more of the Power.',
            note: 'No multiplier is given or implied.',
            src: GLOSS,
          },
          {
            id: 'channel',
            name: 'Channel',
            first: 1,
            role: 'Glossary',
            desc: 'A channeler directs the flow of the One Power.',
            src: GLOSS,
          },
          {
            id: 'gentling',
            name: 'Gentling',
            first: 1,
            role: 'Glossary',
            desc: 'Aes Sedai cut a male channeler off from using the One Power. He can still sense the True Source.',
            src: GLOSS,
          },
          {
            id: 'calendar-key',
            name: 'Calendar key',
            first: 1,
            role: 'Glossary',
            desc: 'Toman years count from the Breaking (AB). Gazaran years (FY) follow the Trolloc Wars. FF counts from the founding of Hawkwing’s empire. Farede years use NE. Lost records leave the older chronology disputed.',
            note: 'Labels only: no conversions between them, and no dates for travel the book leaves undated.',
            src: GLOSS + ', note on dates',
          },
          {
            id: 'baalzamon-glossary',
            name: 'Ba’alzamon (glossary)',
            first: 1,
            role: 'Glossary',
            desc: 'The glossary reports a belief that Ba’alzamon is the Trolloc name for the Dark One, not a certainty.',
            note: 'Kept separate from Rand’s own conclusion in chapter 52.',
            src: GLOSS,
          },
        ],
      },
    ],
  };
})();
