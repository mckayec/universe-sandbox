# Middle-earth: build report (Claude)

- **PR:** #55, "Middle-earth: Hobbit, LOTR and Silmarillion atlas (build)". It is open and not merged.
- **Branch:** `pack/lord-of-the-rings`
- **Exact head SHA:** `69c10807b189e24e438e6e8c756ba519ea59c5d9` (fixing pass, 2026-12-03; first build was `89208b31ac031a74e941abdf3deb2425f5801d74`)
- **Inputs:**
  - research `219fdfb3d39b028822cb00a48ab49e695a0f46f4`
  - sources `3c21d07fcc712bc86816d7e59374d316bfe1f8d4`
  - research-addendum ME-SA-01..23
  - the builder decisions in research-review.md

## Files

- `public/atlas/packs/lord-of-the-rings.js` (new)
- `public/atlas/packs/registry.js`
- `src/universe-packs.ts`
- `tests/standalone-pages.mjs` (pack added)
- `tests/atlas-lord-of-the-rings.test.ts` (new, 7 tests)
- `tests/atlas-gate-lift.test.ts` (new, 2 tests)
- Generic engine option `lift:true`:
  - `public/atlas/gate.js`: `placeIndex` gate rule, new `shownParent`.
  - `public/atlas/cards.js`: the list, breadcrumbs and "Within" chips use the nearest open ancestor.
  - `docs/atlas/PACK_FORMAT.md` §22.

  Packs that do not set `lift` behave exactly as before.

## What is built

The pack is a world-only card atlas (`layout:"cards"`) with five publication-order gates: H *The Hobbit* 1937, I *Fellowship* 1954, II *Two Towers* 1954, III *Return of the King* 1955 (with its appendices), S *The Silmarillion* 1977. `spoilers:{start:"choose", all:false}` makes the reader choose a book first and guards links. The palette is moss green and slate.

| Component | Count | Notes |
|---|---|---|
| Places | 139 | All 134 research IDs (`aman` is the world "The Blessed Realm" and `middle-earth` the world "Middle-earth"). Addendum places: `iron-hills`, `withered-heath`, `ravenhill`, `enchanted-stream`, `ivrin`. Top-level worlds: Middle-earth, The Blessed Realm, Eressëa, Númenor, Helcaraxë, Almaren. Parents follow the research table. Places named before their parent region use `lift`: Hobbiton, Bywater, Rivendell, the trolls' cave, Grey Havens and Gondolin. |
| Events | 132 | All 131 mapped research rows plus `stream-crossing` (ME-SA-20). The three Silmarillion reference rows (AL, VQ, Q14) are codex entries instead. |
| Journeys | 36 | The research segments combined per traveller, as ordered stops with per-stop notes. No lines or distances. |
| Codex | 77 | Tabs: "Rings, blades and treasures", "Travellers", "Rulers and adversaries", "Elder Days", "Realms in exile". Later facts are `more` lines behind their own volume. |

**Text and spoiler rules:**

- Places keep their earliest label, and later names appear behind their own gate. Examples: Lonely Mountain → Erebor at I; the Necromancer's stronghold → Dol Guldur at I; Black Gate → Morannon at II; Mount Everwhite → Taniquetil at S; the Blessed Realm → Aman at III.
- Unit tests check that the base text visible at each book contains none of the later names.
- Text is short paraphrase of (C) rows only. There are no quotations, maps, art or adaptation details.
- The fan-work notice is in the footer and About, and the "← Gravity Lab" back link is present.

## Left out, and why

- **Chapter-level gating.** The engine on main gates by book. Chapter gating exists only on the unmerged WoT branch. Each volume is one gate (allowed by Known gaps row 4), so facts unlock at the end of their volume, never earlier.
- **Opt-in appendix layer.** No such engine feature exists on main. The appendices count as part of III, and the chooser says so.
- **Appendix B dates on earlier-history events** (they open at I) and on journeys. The full Shire/Gondor calendar crosswalk is also left out. The only date shown is Rivendell's S.A. 1697, as a III-gated line.
- **Places with no record supplied:** the Araman coast and the Drengist–Balar coast (ME-SA-14/17), Tol Brandir (ME-SA-08) and the Great Shelf (ME-SA-21).
- **ME-SA-19 Thrór's Map view.** No maps are reproduced.
- **1937 *Hobbit* chapter 5.** The revised text is used, with an edition note.
- **Fine detail left out for brevity:** some legs, such as Fredegar at the Hedge and the Fíli/Kíli/Bombur roles at the door.
- **Invented content:** no coordinates, distances (only the two research spans as facts), clock times or quotations.

## Checks run (on 89208b3)

- `pnpm format`, then `pnpm check`: format clean, build OK, **465/465 unit tests pass** (including the 9 new ones), check-dist 137 files OK with no third-party loads.
- `pnpm test:pages`: **pass**, 18 pages × 2 viewports, `atlas/?pack=lord-of-the-rings` at desktop and mobile.
- `pnpm test:browser` (CHROME_PATH set): **pass** ("Browser smoke test passed: desktop construction, persistence, controls, and mobile layout").
- Atlas validator: **0 issues, 0 warnings** for the pack.
- Playwright screenshots (`--use-gl=swiftshader --enable-webgl --ignore-gpu-blocklist`): no console errors or page errors at any size.

## Screenshots (looked at)

Saved in `shots/` as JPEGs under 260 KB each. The 4K captures are 1920×1080 CSS px at DPR 2 (3840×2160), downscaled ×0.5. The phone captures are DPR 3, downscaled to ×2.

| File | View | What I checked |
|---|---|---|
| `3840x2160-places-b4.jpg` | 4K, book III, Rivendell | Crisp text, breadcrumb Middle-earth › Eriador, gated I and III additions, events here |
| `3840x2160-chooser.jpg` | 4K, first visit | Book chooser, nothing listed |
| `1440x900-chronicle-b2.jpg` | 1440, book I | Chronicle by book |
| `1280x800-journeys-b3.jpg` | 1280, book II | Numbered stops |
| `1280x800-codex-b5.jpg` | 1280, Silmarillion | Codex tabs |
| `390x844-chooser.jpg` | Phone | Chooser |
| `390x844-places-b1.jpg` | Phone, book H | Lifted Hobbiton and Bag End under Middle-earth |
| `390x844-place-b1.jpg` | Phone, Bag End | Breadcrumb Middle-earth › Hobbiton; no later facts |

Issues found in the screenshots and fixed before the final commit:

1. The group heading "Middle-earth" duplicated the world name. It was renamed "The mainland".
2. On the outward Hobbit journey, the stop notes were shifted one stop late. They were realigned, and every journey's `legs` length now equals its stop count.

Remaining engine-level observations, not fixed here and shared with other card packs:

- On a phone the tab row scrolls, so "About" is cut off at the right edge.
- The fan-work footer takes about 10% of a phone screen.

## Audit rows that post-date this build

These were committed to main after the build inputs and are **not reflected** in the build:

- **ME-SA-24..42** in research-addendum.md: Lake-town states, party-field, Bucklebury Ferry, Last Bridge, Amon Sûl, the Three in I.2, Chamber of Mazarbul, Silverlode/Nimrodel, Cerin Amroth, Wellinghall/Derndingle, Glittering Caves, phial uses, Rath Dínen, Sammath Naur, Mindolluin hallow, White Tree date note, Stonewain Valley, the Wilderland map orientation, and the Falls versus the Gates of Sirion.
- The matching research-audit.md passage-check sections, from commits b91d6e67 to 58bdef2b on main.

Most of these add places or detail. One touches built text: ME-SA-29 says Gandalf already states at I.2 that Sauron never touched the Three. The build shows that fact only at S, which is later than needed but leaks nothing. ChatGPT may flag it in the build audit.

## Recommended status

Set the stage to `built` and the owner to `chatgpt`, with next-action: "ChatGPT to audit build at 89208b31ac031a74e941abdf3deb2425f5801d74 per AUDIT_CHECKLIST §3; answer research-review.md Q1–Q4; ME-SA-24..42 to be applied in a follow-up build."

## Fixing pass at `69c10807b189e24e438e6e8c756ba519ea59c5d9`

All twelve ME-B findings are resolved, and ME-SA-24..44 are each dispositioned. See `audit-build.md` § "Fixing pass". New engine option: `extras`, PACK_FORMAT §22 EC-5, an off-by-default opt-in section. It is used for the appendices, so "Left out: opt-in appendix layer" no longer applies. Chapter-level gating is still left out, per Q3. Checks: pnpm check 469/469, test:pages, test:browser, an interactive Chromium exercise with 0 errors, and screenshots `shots/fix-*.jpg`.

## Final-audit fixing pass at `c81178802b6e5fade51b96d90758e3dcc56e433d`

ME-F01–05 resolved (see audit-final.md § "Claude · resolutions"). Text and one parent/link change only; no engine change. pnpm check 470/470, test:pages, test:browser pass; screenshots shots/final-fix-*.jpg.

## Final-audit fixing pass at `f9243142d10d582882b3da04ac6bba61dcf8987f`

ME-F10/ME-SA-45 and ME-F11 are resolved (see audit-final.md § "Claude resolution · ME-F10–11"). There is one small generic engine addition: a gated `types` label (gate.js `typeAt`, documented in PACK_FORMAT §22). Checks: pnpm check 473/473, test:pages and test:browser all pass. Screenshots are shots/final-fix4-*.jpg.

ME-F12/ME-SA-46 and ME-F13/ME-SA-47 are resolved at `ad2f6ebd7f73290483fd057ae4ce72fc42ca6744` (see audit-final.md § "Claude resolution · ME-F12–13"). ME-SA-48 needs no change. There is one small generic engine addition: an optional fourth `layerFree` element on a `more` line (gate.js `moreOk`, PACK_FORMAT §22). Checks: pnpm check 474/474, test:pages and test:browser all pass. Screenshots are shots/final-fix5-*.jpg.
