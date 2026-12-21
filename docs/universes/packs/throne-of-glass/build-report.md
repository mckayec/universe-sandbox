# Throne of Glass — build report

Built 2026-12-03 by Claude. **PR #58**, branch `pack/throne-of-glass`, head commit
`50c2dea2d8cc793313f6f655d07b78d0f5dcc107` (based on main). Build authority: research-review.md (this folder).
Research inputs are research.md at c8106fd8b749e440b19f6dbcff6ad3e9fdda4ad8, sources.md at
6a4e4c88cc766f8d5e9a4c69ed51b9ecde67df4a, and research-addendum.md (C01–C12, A01–A09).

## What was built

`public/atlas/packs/throne-of-glass.js` is a world-only card atlas (`layout:"cards"`, PACK_FORMAT §22). It has no map, pins,
coordinates or route lines. Eight gates follow the author's reading order, with *The Assassin's Blade* third. The
spoiler-neutral start has no "All". A Chronological switch puts the prequel collection first for display only. The
pack is registered in `public/atlas/packs/registry.js` and `src/universe-packs.ts` and added to `tests/standalone-pages.mjs`.
New test: `tests/atlas-throne-of-glass.test.ts`. There is no engine change.

| Gate (book) | Places first open | Events | Journeys | Codex first open |
|---|---:|---:|---:|---:|
| 1 Throne of Glass | 56 | 36 | 6 | 22 |
| 2 Crown of Midnight | 18 | 38 | 6 | 6 |
| 3 The Assassin's Blade | 11 | 16 | 5 | 2 |
| 4 Heir of Fire | 7 | 31 | 3 | 7 |
| 5 Queen of Shadows | 8 | 35 | 5 | 1 |
| 6 Empire of Storms | 8 | 27 | 3 | 3 |
| 7 Tower of Dawn | 8 | 21 | 5 | 1 |
| 8 Kingdom of Ash | 8 | 24 | 3 | 0 |
| **Total** | **124** | **228** | **36** | **42** |

**Compared with the research inventory:**

- **Places.** All 115 research places are built. The addendum adds 6 (`avery-river`, `lanis-river`, `florine-river`, `orynth-great-library`, `western-wastes`, `perranth-mountains`). There are 3 editorial top-level groupings: the western lands, the southern continent, and at sea / in transit.
- **Events.** All 225 are built, plus 3 from the addendum (`marriage-recalled`, `wolf-riders-arrive`, `wastes-flower`).
- **Journeys.** The research indexes 32 journeys. The build has 36: journeys with two separately travelling parties are split, single-stop entries are dropped, and `sailing-to-wendlyn` is folded into `wendlyn-inland`.
- **Codex.** 41 research rows, with Celaena's two rows merged into one entry. The rest are split one per character: `elena`/`gavin`, `manon`/`thirteen`. That gives 42 entries in 3 tabs.

## Left out, and why

- **KoA ch. 99 river city, the mountain-scene traveller names, and the *Silver Flames* / *House of Flame and Shadow* parallels.** These need a second-series reader gate, which the engine lacks. The (U) identification is not built either. A test forbids cross-series names in the pack.
- **Chapter-level gates.** The engine gates by whole book, so each fact unlocks at the end of its book.
- **Single-stop journey entries.** Dorian's departure from Morath and the Elide/Lorcan meeting point have no second stop.
- **Builder instructions inside research rows.** These are not shown as copy.

## Checks

| Command | Result |
|---|---|
| `pnpm format` then `pnpm check` | pass: format clean, build OK, 460/460 unit tests, check-dist 137 files with no third-party loads |
| `node tests/atlas-pack-validator.mjs` (via `atlas-packs.test.ts`) | throne-of-glass: 0 issues, 0 warnings |
| `pnpm test:pages` (CHROME_PATH set) | pass: 18 pages x 2 viewports, including `atlas/?pack=throne-of-glass` on desktop and mobile |
| `pnpm test:browser` (CHROME_PATH set) | pass |
| Playwright screenshots (SwiftShader) | 0 console errors, 0 page errors, 0 third-party requests |

**Gate exercise (in the browser, Chronicle tab).**

- At gate 1, "Mistward", "Aelin", "Antica" and "Wolf Tribe" are all absent.
- At gate 3, "Aelin" appears (book 2) and Mistward is still hidden.
- At gate 4, Mistward appears.
- At gate 8, everything is shown.
- A deep link `#book=8&place=erilea/orynth-west-gate` with a stored gate of 5 does not open the gate-8 card and shows the locked notice. With a stored gate of 8 it opens.

## Screenshots (`shots/`, JPEG, all under 500 KB)

All were viewed. They show crisp text at 4K with no overlaps, readable labels, a scrollable tab row at 390 px (same as the other card packs), and the footer notice and Gravity Lab back link present.

- `4k-gate.jpg`, `4k-b1-rifthold.jpg`, `4k-b2-chron.jpg`, `4k-b8-journey.jpg` (3840x2160)
- `1440-gate.jpg`, `1440-b1-places.jpg`, `1440-b1-rifthold.jpg`, `1440-b2-chron.jpg`, `1440-b4-codex.jpg`, `1440-b8-orynth.jpg`, `1440-b8-journey.jpg`
- `1280-gate.jpg`, `1280-b1-rifthold.jpg`, `1280-b2-chron.jpg`, `1280-b8-journey.jpg`
- `390-gate.jpg`, `390-b1-rifthold.jpg`, `390-b2-chron.jpg`, `390-b8-journey.jpg`

## Next

ChatGPT: build audit (canon) of PR #58 at `50c2dea2d8cc793313f6f655d07b78d0f5dcc107` (AUDIT_CHECKLIST §3).

## Fix round 1 (2026-12-03T15:59Z)

PR #58 head is now `9402d955a9c995164144ab7fe1c88cf788434cac`. Resolved B01–B09 (see audit-build.md, Resolutions) and adopted C13–C16. Places 125 (adds `wendlyn-kingdom`), events 228, journeys 36, codex 42. Gate-1 codex now opens 21 entries (Mort moved to 2). New screenshots: `shots/fix-4k-b1-codex.jpg`, `fix-1440-b4-wendlyn.jpg`, `fix-1440-b8-camp.jpg`, `fix-1280-b5-aedion.jpg`, `fix-390-b8-journey.jpg`. Checks as listed in the audit resolutions.
