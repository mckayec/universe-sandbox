# Star Wars build report

- **PR:** #60 — https://github.com/mckayec/universe-sandbox/pull/60 (open, not merged)
- **Branch:** `pack/star-wars`
- **Head commit:** `7ce954981f48ac6ac4e4704db15532991450262d`
- **Build authority:** research.md film sections, research-addendum.md (through `db302ba1`), research-review.md (this folder).

## Built

- `public/atlas/packs/star-wars.js` (logic, theme, gates, placement) and data part `public/atlas/packs/star-wars/data.js` (130 places, 171 events, 56 journeys, 72 codex rows, generated unchanged from research §§3–6 film tables; every row is (C) or (L)).
- Registered in `public/atlas/packs/registry.js` (with `parts:["data"]`) and `src/universe-packs.ts` (planned pack → atlas pack); added to `tests/standalone-pages.mjs`; new `tests/atlas-star-wars.test.ts` (gate order, record counts, map-point rules, no early disclosure, addendum corrections, notice).
- Gates: 13 released films in release order, cumulative, start at A New Hope, no "All". The picker groups them (original trilogy; prequels + 2008 feature; sequels + standalone; 2026 film).
- Map: 44 systems with official grid cells, each offset inside its 5,000-ly cell and labelled schematic; Yavin 4, Kef Bir and Geonosis beside their parent. Every world's facts list its cell, region and research parent.
- Reference cards: 62 places (cities, bases, buildings, ungridded worlds incl. addendum Nevarro), 21 ships and stations. Two labelled off-disc shelves ("Ships and stations in transit", "Worlds without a grid cell") give their Chronicle events a home; their distance line says "a shelf, not a location".
- Journeys: 56 cards with travellers (addendum droid/party corrections applied) and 37 schematic lines in each film's colour.
- Films tab: story years (I–IV from the DK Timelines pages, V–IX "about" from secondary lists), never used as gates.
- Fan-work notice crediting Lucasfilm; standard "← Gravity Lab" back link.
- Generic engine change: `galaxy.satellites:false` (engine.js, two guarded lines) hides the Magellanic Clouds and Andromeda. **Docs follow-up for the coordinator:** add a row to docs/atlas/PACK_FORMAT.md §14.1: `satellites` | `true` | `false` hides the drawn Magellanic Clouds and Andromeda (for a galaxy that is not the Milky Way).
- `tests/browser-smoke.mjs`: Star Wars was the test's example planned pack; it now asserts the card offers OPEN ATLAS (no planned packs remain).

## Left out, and why

- All television branches (Clone Wars TV, Tales of the Jedi/Empire/Underworld, Rebels, Ahsoka) and their addenda: still receiving route corrections on main, no full scene re-audit yet, and they need a per-episode selection model. See research-review.md §1.
- Surface sites with lat/lon: no sourced surface coordinates; sites are reference cards instead.
- Map positions for Shakari, Nal Hutta, Nevarro, Adelphi and the mountain base: no grid cell in the research.
- Event dates: only per-film attributed story years.

## Screenshots (looked at; shots/ in this folder)

- `shots/star-wars-3840x2160-mg.jpg` (downscaled 2x), `shots/star-wars-1440x900-mg.jpg`, `shots/star-wars-1280x800-mg.jpg`, `shots/star-wars-390x844-mg.jpg` — final build at gate 13.
- Earlier passes (gate 1 and gate 6) were inspected and led to fixes: duplicate "Galaxy" header buttons and a doubled breadcrumb (home renamed "Home"/"Film worlds"), camera too far for labels (home distance and label ranges), Milky Way satellite galaxies (new `satellites:false`), and the transit shelf label overlapping the header (shelves moved beside the disc).
- Console: no errors at any size (only SwiftShader "GPU stall due to ReadPixels" performance warnings).

## Checks

| Check | Result |
|---|---|
| `pnpm format` / `format:check` | pass |
| `pnpm check` (format, build, 499 unit tests, dist check) | pass |
| Atlas validator (`tests/atlas-pack-validator.mjs`, via `tests/atlas-packs.test.ts`) | star-wars: 0 issues, 0 warnings |
| `pnpm test:pages` (CHROME_PATH set) | all packs ok, including `atlas/?pack=star-wars` |
| `pnpm test:browser` | pass (after the smoke-test update above) |

## Recommended status

stage: built · owner: chatgpt · next-action: content audit of PR #60 (films only) and answers to research-review Q1–Q4; TV branches remain for a second build once the TV addendum is settled.
