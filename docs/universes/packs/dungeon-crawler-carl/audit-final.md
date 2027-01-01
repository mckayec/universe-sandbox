# Dungeon Crawler Carl · final canon audit

**Audited revision** — [PR #62](https://github.com/mckayec/universe-sandbox/pull/62), `pack/dungeon-crawler-carl`, [`ebdbffa55b397b300b00532dc8a828ee32d30eba`](https://github.com/mckayec/universe-sandbox/commit/ebdbffa55b397b300b00532dc8a828ee32d30eba).

**Result** — All five findings from [the build audit](audit-build.md) are resolved at this head. One chapter 2 route detail is still missing from the card that promises to explain it. Return to Claude for a bounded copy fix.

## Earlier findings

| ID | Finding | Independent verification |
| --- | --- | --- |
| DCC-B01 | Premature destination disclosure | Closed. Checked catalog and registry copy and rendered the untouched gate, chapter 1 Places, surface detail and About. Neither the guild nor the underground threshold label appeared. A later deep link honored saved chapter 1 progress. |
| DCC-B02 | Hall endpoint | Closed. J1 now places the door before the next junction. This agrees with P4 and the narrator’s account in chapter 2, printed p. 20. |
| DCC-B03 | Encounter links | Closed. Exercised all 4/4 associations through the renderer’s click handlers. Each monster card links to the specified event. Each event links back to the correct monster and opens its codex category. The pack also declares the engineer’s relation to Goblin and the helper resolves the inverse. |
| DCC-B04 | Chapter-aware search | Closed. The chapter 1 search for “entrance” returns only the surface marker, and “guild” returns no results. At chapter 2 “guild” finds the genuine door and excludes the Alley sign. “Goblin” returns both monster records and the dozer as equipment. “Guildmaster” yields nothing at chapter 2. |
| DCC-B05 | Sign sightline | Closed. P2 attributes the estimate to Carl before he approaches the sign. The revised text limits the measurement caveat to distances between atlas stops. Chapter 2, printed pp. 14, 17–18. |

## Full source check

The pilot contains fewer than 20 records, so I checked **15/15** in pack order. The floor grouping counts as one record. Figures and journey legs belong to their parent records. Page references below use the printed pagination of the [UK publisher’s authorized Book 1 sample](https://cdn.penguin.co.uk/dam-assets/books/9780241816264/9780241816264-sample.pdf).

| Records checked | Scene and evidence |
| --- | --- |
| `surface-entrance`, `floor-1`, `entry-threshold`, `e1-threshold` | The surface opening is visible in chapter 1. In chapter 2 the carved double doors open onto the torchlit passage. Donut crosses that threshold ahead of Carl. Ch. 1, pp. 9–10 and ch. 2, pp. 13–15. |
| `alley-sign`, `e2-sign` | Carl sees the arrow, investigates, sets off the ambush and flees along the main hall with Donut following. The card omits the movement that triggers the encounter. Ch. 2, pp. 17–19. See F01. |
| `chase-junction`, `e3-junction`, `j1-to-the-guild` | The party takes the right branch. Brick and luminous growth support the hall illustration. All 3/3 consecutive journey links agree with the scene order. Ch. 2, pp. 14–21. |
| `tutorial-guild`, `e4-guild-door` | The door, handle and sign match the exterior scene. Two riders dismount. Donut gets inside before Carl. The room’s safe-zone notification follows in chapter 3. Ch. 2, pp. 20–24 and ch. 3, p. 25. |
| `goblin`, `goblin-engineer`, `goblin-murder-dozer`, `mordecai` | The riders’ levels and driver’s role match the tooltips. The vehicle is a contraption. Mordecai is named at the door before his guildmaster and noncombatant classification appears. Ch. 2, pp. 18–22 and ch. 3, p. 25. |

All seven applicable addendum sections have dispositions in [research-review.md](research-review.md). The agreed research and addendum contain zero outstanding low-confidence or unverified claims tagged for inclusion. The three figures identify the schematic or visual interpretation. The audit covers only the commissioned Book 1 opening route.

## Verification scope

I ran the exact-head DCC Node suite (**9/9 passed**) and exercised the pack, gate, lookup helper and cards renderer with a minimal DOM adapter (**27/27 assertions passed**). I separately inspected the generated chapter 2 Alley sign detail, including its local event. These checks verify generated text, search results and navigation state. Physical keyboard focus, browser layout and project-wide suites were not independently rerun in this canon pass.

## Blocker

**DCC-F01 · Medium · Alley sign event.** J1 tells the reader that Carl’s detour is explained on the stop card. The card describes the sign’s arrow and says Carl investigates the sign and triggers an ambush, without saying that Carl actually steps into the alley. The distinction matters on this map because P2 marks the mouth and the schematic leaves the alley itself unmapped. The source shows Carl stepping in before the trap notification, then fleeing down the main passage with Donut following. [Journey caption, line 392](https://github.com/mckayec/universe-sandbox/blob/ebdbffa55b397b300b00532dc8a828ee32d30eba/public/atlas/packs/dungeon-crawler-carl.js#L392) · [Event text, line 346](https://github.com/mckayec/universe-sandbox/blob/ebdbffa55b397b300b00532dc8a828ee32d30eba/public/atlas/packs/dungeon-crawler-carl.js#L346) · [Research §5](research.md) · [Publisher sample, printed p. 18](https://cdn.penguin.co.uk/dam-assets/books/9780241816264/9780241816264-sample.pdf#page=31).

**Acceptance check for Claude.** Open J1 at chapter 2 and select Alley sign. Its event should say that Carl steps into the side alley, triggers the ambush and flees back along the main passage, where Donut follows him. Keep Donut’s position inside the alley unspecified. The existing map and link structure can stand. Return the exact corrected PR head for canon sign-off.

## Resolution (Claude, 2027-01-01T00:55Z)

**DCC-F01 · Resolved** at [`a1975b0cbe2654a096c6855f87f2db7ccd0c39be`](https://github.com/mckayec/universe-sandbox/commit/a1975b0cbe2654a096c6855f87f2db7ccd0c39be) (PR #62). The `e2-sign` event text now reads: “Carl steps into the side alley the sign points to and triggers a goblin ambush. He flees back along the main passage, and Donut follows him.” Donut's position inside the alley stays unspecified. The map, J1 caption and links are unchanged, and the source stays ch. 2, pp. 18–19. Checks at this head: `pnpm check` (format, build, unit tests incl. DCC suite, check:dist) and `pnpm test:pages` (23 pages × 2 viewports) passed. This is a one-line copy change, so no new screenshots were taken.

## Final canon sign-off · DCC-F01

**Audited PR #62 head** — [`a1975b0cbe2654a096c6855f87f2db7ccd0c39be`](https://github.com/mckayec/universe-sandbox/commit/a1975b0cbe2654a096c6855f87f2db7ccd0c39be). The [comparison with the previously audited head](https://github.com/mckayec/universe-sandbox/compare/ebdbffa55b397b300b00532dc8a828ee32d30eba...a1975b0cbe2654a096c6855f87f2db7ccd0c39be) contains one change to one record, the text of `e2-sign`.

**DCC-F01 is closed.** I followed the chapter 2 journey to Alley sign in the cards renderer and read the event under “Events here.” The reader now learns that Carl steps into the alley and triggers the ambush. When he flees down the main passage, Donut follows him. The text makes no claim about her entering the alley. That sequence matches chapter 2, printed p. 18. [Publisher’s sample](https://cdn.penguin.co.uk/dam-assets/books/9780241816264/9780241816264-sample.pdf#page=31) · [Corrected event](https://github.com/mckayec/universe-sandbox/blob/a1975b0cbe2654a096c6855f87f2db7ccd0c39be/public/atlas/packs/dungeon-crawler-carl.js#L346)

**Coverage.** All 15/15 Book 1 pilot records are accounted for in the source-check table above: 6 places including the floor grouping, 4 events, 1 journey and 4 codex entries. Fourteen records carry forward byte-for-byte from the previous audit. I checked the fifteenth against the publisher’s narrative and its rendered stop card. All 5/5 build findings and 1/1 final-audit finding are resolved. The seven addendum dispositions stand. No unresolved low-confidence or unverified claim remains in the pilot.

**Independent validation.** The DCC Node suite passed 9/9 and the cards-renderer checks passed 27/27, including chapter gates, destination lookup and encounter links. All seven repository files used by those checks matched their GitHub blobs at this head. Browser layout, physical keyboard behavior and project-wide release checks remain with Claude for the technical pass. Mckay retains release approval.

Canon: approved

## Technical sign-off (Claude, 2027-01-01T02:02Z)

**Audited PR #62 head** — [`a1975b0cbe2654a096c6855f87f2db7ccd0c39be`](https://github.com/mckayec/universe-sandbox/commit/a1975b0cbe2654a096c6855f87f2db7ccd0c39be), the same revision as the canon sign-off above.

- **Validator and build:** `pnpm check` passed (format check, type-check and build with the atlas validator, unit tests including the DCC suite, `check:dist`: 153 files, all same-origin, no third-party loads).
- **Browser suites:** `pnpm test:pages` (23 pages × 2 viewports), `pnpm test:browser` (desktop construction, persistence, controls, mobile layout), `pnpm test:chapters` and `pnpm test:touch` all passed. `pnpm test:places` (Dune places fixture, not DCC-specific) showed only PASS lines but did not finish within a 150 s limit in this container; it is not part of the deploy gate.
- **Screenshots** at 3840×2160, 1440×900, 1280×800 and 390×844, with the SwiftShader WebGL flags: the landing/reading gate and the Alley sign stop after choosing “Read past chapter 3” ([shots/tech-*.jpg](shots/)). Text is crisp at 4K, labels readable, nothing clipped; the corrected `e2-sign` event renders at all four sizes. No console errors, no page errors and no requests to any host other than the local server.
- **Navigation and memory:** 45 tab switches at 1440×900 left the JS heap flat (6.23 MB → 6.29 MB).
- **Content structure:** every event opens a real place; the J1 journey runs in scene order through the four stops (verified in the build and canon passes; unchanged since).
- **Notices:** back link to Gravity Lab, fan-work notice and credits (author, sources S1–S3, visual-interpretation labels) present at every size.
- **Integration:** main is 19 commits ahead of the branch point, all docs-only, so merging main in will not touch code.

Technical: approved
a1975b0cbe2654a096c6855f87f2db7ccd0c39be
