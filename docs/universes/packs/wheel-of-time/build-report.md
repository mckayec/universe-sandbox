# The Wheel of Time — build report (Claude)

- **PR:** #54, https://github.com/mckayec/universe-sandbox/pull/54. It is open and not merged.
- **Branch:** `pack/wheel-of-time`
- **Exact head SHA:** `d27e1b2c381e9a0000afd006f51f2fa15e1af28a`
- **Inputs:**
  - research `cfd5cefe90f61fc9bbeb72dc03e004f354d0855a`
  - sources `3a833e87a8b3d492f33705962cd6091e8cb1ca93`
  - intake (initial commit `7f6e264c1df10c1162bd5cb258f09b1707e08bf2`)
  - research-addendum.md and research-audit.md as on main at pickup
  - builder decisions in research-review.md

## What was built

`public/atlas/packs/wheel-of-time.js` is registered in `public/atlas/packs/registry.js` and `src/universe-packs.ts`. It uses `layout:"cards"`, has one book (*The Eye of the World*, 1990, `chapters: 53`), and uses `spoilers: {start:"choose", all:false}`. Palette: pine green and weathered grey. It is labelled as a selective book 1 preview and a fan-made, simplified educational model, with the fan-work notice in the footer and About, and the "← Gravity Lab" back link.

| Component | Records (gate = book/chapter finished) |
|---|---|
| Places | `mountains-of-mist`, `sand-hills`, `two-rivers` › `westwood`, `quarry-road`, `emonds-field` › `winespring-inn`, `waterwood`. All are at 1/1. They carry relative facts and notes only. |
| Chronicle | `rider-sighting` 1/1 (who: "an unidentified rider"), `village-arrival` 1/1, `rider-passes-with-trollocs` 1/6. |
| Journeys | `opening-approach` 1/1: `quarry-road → emonds-field`, with the delivery purpose and no route line. |
| Reference › Connections | `rider-seen` 1/1, `rider-with-trollocs` 1/6, `rider-identified` 1/8, `rand-conclusion` 1/52. |
| Reference › The One Power | `two-halves` 1/12, `egwene-lesson` 1/12. |
| Reference › Wolves | `wolf-bond` 1/23, `burn-anger` 1/23. |
| Reference › Stories | `lenn`, `salya`, `anla`, `mosk`, `alsbet` (aka Elsbet), `materese`, all 1/4. |
| Reference › Finds at the Eye | `horn-of-valere`, `dragon-banner`, `broken-seal`, all 1/52. |
| Reference › Glossary (opt-in, finished book) | `five-powers`, `angreal`, `calendar-key`, `baalzamon-glossary`. |

### Engine work (generic, reusable)

- `public/atlas/gate.js` gains chapter-level positions:
  - A book declares `chapters`, and a record declares `ch`.
  - A position is one number: completed book b = b; reading book b through chapter c = (b−1) + c/1000. Every cumulative comparison therefore keeps working.
  - Progress tokens look like `1ch8`. `resolveBook` accepts a `valid` callback.
  - `placeIndex(worlds, books)` and `journeyOpen(..., books)` apply chapter gates. Without `books` the behaviour is unchanged.
- `public/atlas/cards.js` and `cards.css`:
  - A chapter picker (one select) in the header and the chooser.
  - Chapter-aware place, event, journey, codex, badge, `more` and Chronicle gates.
  - Deep links are guarded with chapter tokens, including `cx`.
  - Codex tabs with no open entry are not offered.
  - `optin` codex tabs list and count nothing until the reader clicks; the opt-in resets on any progress change.
  - Codex sub-tabs wrap on narrow screens. This fixes a phone overflow found in the screenshots.
- `tests/atlas-pack-validator.mjs` rejects `ch` outside 1..chapters, or `ch` on a book without chapters. It also rejects events and journeys that open before a place they name.

## Left out, and why

- **Great Hunt preview:** book-2 material, so it is excluded. No book 2 entry exists, so nothing can inherit a book-1 gate.
- **Ravens:** flagged as an edition-specific opening; its content is not used.
- **Glossary "channel" and "gentling":** checked by research but no paraphrase was supplied. They are deferred.
- **What Lan identifies the rider as:** not in research.md, so the card says that he identifies the rider and why no name is shown (question Q1 in research-review.md).
- **Exhaustive character/relationship graph:** no inventory exists. Connections are gated cards.
- **Publisher and rights-holder line:** unverified, so none is shown.
- **Not invented anywhere:** coordinates, distances, durations, dates, calendar conversions and numerical magic values.

## Per-ID mapping

| ID | Component / deferral |
|---|---|
| WOT-EOTW-01 | One-book `books` with `chapters`. The Glossary tab is opt-in and post-book. Ravens has an edition flag in About and `meta.srcnote`. The Great Hunt is excluded (unit test: books = ["1"]; `test:chapters` checks that no "The Great Hunt" option exists). |
| WOT-EOTW-02 | The One Power tab (`two-halves`, `egwene-lesson`) and Glossary (`five-powers`, `angreal`). Channel and gentling are deferred. |
| WOT-EOTW-03 | Wolves tab (`wolf-bond`, `burn-anger`), separate from the One Power (unit test). |
| WOT-EOTW-04 | Connections tab, the Chronicle and place event links. The exhaustive graph is deferred. |
| WOT-EOTW-05 | Glossary `calendar-key`. The Chronicle note gives no dates; the dated timeline is deferred. |
| WOT-EOTW-06 | Stories tab. Alsbet carries the `aka` Elsbet. |
| WOT-EOTW-07 | Finds at the Eye tab. |
| WOT-EOTW-08 | `rand-conclusion` (Connections, 1/52) and `baalzamon-glossary` (Glossary, separate gate). |
| WOT-EOTW-09 | `tests/atlas-chapter-gates.mjs` (`pnpm test:chapters`) and `tests/atlas-wheel-of-time.test.ts`. |
| WOT-EOTW-10 | Places, Chronicle, Journeys and Reference components in the world-only card atlas. This report holds the mapping. |

## Checks run (on the final tree, head `d27e1b2`)

| Check | Result |
|---|---|
| `pnpm format` then `pnpm check` (format check, tsc + vite build, 463 unit tests, check:dist) | **pass**: 463/463; check-dist 137 files, no third-party loads |
| Atlas validator, wheel-of-time | **pass**: 0 issues, 0 warnings |
| `pnpm test:pages` (18 pages × desktop/phone, includes wheel-of-time with a chooser check) | **pass** |
| `pnpm test:browser` | **pass** (Save/Clear/Load round trip 22/22) |
| `pnpm test:chapters` (WOT-EOTW-09) | **pass**; a mutation run (1/8 record moved to 1/7, angreal given a chapter gate) **failed as expected** with 5 findings |
| Screenshot run (4 viewports): console errors and horizontal scroll | none |

### WOT-EOTW-09 test detail

- **Positions tested:** 1/1; 1/5→1/6; 1/7→1/8; 1/11→1/12; 1/22→1/23; 1/51→1/52; 1/53→finished; and downgrades for each.
- **Rider downgrade:** 8→6→1 (the identification goes first, then the Trollocs association).
- **Surfaces checked:**
  - listed place names and every place card
  - the Chronicle, including the locked-book text
  - Journeys
  - every Reference sub-tab: tab names and the "more" notes, which are the only count-like surfaces in this layout
  - all `title`, `aria-label` and `alt` attributes, `document.title` and `location.hash`
- **Direct links:** a `#book=<reveal>&tab=…&cx=…` link from a reader stored one chapter earlier neither raises progress nor shows content.
- **Glossary:** its tab is absent at 1/53. At the finished book it opens only after the opt-in click, and the "more" note does not count hidden entries before then. After a downgrade it disappears, and a direct glossary link at 1/52 stays closed.
- **Search:** not applicable, because the card layout has no search box.

## Screenshots

All are in `shots/`, each a JPEG under 500 KB. Software GL was used (`--use-gl=swiftshader`). The 3840×2160 captures are scaled to 1920×1080 for size.

| File | What it shows |
|---|---|
| `3840-gate.jpg`, `1440-gate.jpg`, `1280-gate.jpg`, `390-gate.jpg` | Fresh visitor: the chapter chooser, an empty index, the coverage note, the legend (Edition/Glossary) and the fan notice. |
| `*-place-ch8.jpg` | Quarry Road card at 1/8: the 1/1 and 1/6 events, the journey link, and the relative "Runs through" fact. |
| `*-chron-ch8.jpg` | Chronicle at 1/8. |
| `*-glossary.jpg` | Finished book, Glossary after opt-in. |
| `*-wolves.jpg` | Wolves tab with its separation note. |
| `390-journeys.jpg` | Phone journeys view. |

**What I saw and fixed:**

- At 390 px the six Reference sub-tabs overflowed and scrolled the column sideways. They now wrap into two rows; re-captured and verified.
- The 1/6 event note "who the rider is comes later" hinted at a later reveal. It now reads "The rider is not identified in this scene."
- Text is legible at all four sizes, with no overlap and no horizontal page scroll.

**Known cosmetic issue, not fixed:** at 390 px the top tab row scrolls horizontally, so "About" is off-screen until swiped. This is the existing card-layout pattern, shared with the other packs.

## Fix round 1 (2026-12-03T01:57Z) — head `96b07a205e3004dce9f6d531afb9782082f9f380`

Resolved WCB-1..WCB-5 (dispositions in audit-build.md). Changed: public/atlas/cards.js (locked journey/category cleared from state and address on any progress change), public/atlas/packs/wheel-of-time.js (Myrddraal at 1/8, Horn/seal/Ba’alzamon explanations, channel and gentling glossary entries, Two Rivers blurb), tests/atlas-chapter-gates.mjs, tests/atlas-wheel-of-time.test.ts.

Checks: `pnpm check` pass (463 tests); `pnpm test:chapters` pass and the new address checks were confirmed to fail on the previous cards.js; `pnpm test:pages` and `pnpm test:browser` pass. Screenshots looked at: shots/fix-connections-ch8-3840.png, shots/fix-finds-ch52-1440.png, shots/fix-glossary-1280.png, shots/fix-connections-ch8-390.png — no console errors, text wraps cleanly on phone. Phone top tab row scrolling (shared card layout) is unchanged and remains a known gap.
