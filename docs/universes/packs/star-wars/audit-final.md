# Star Wars film atlas · final canon recheck

PR #60, `pack/star-wars`, [audited head 9ea205b239db3368cbe9deaf5e167945519c5249](https://github.com/mckayec/universe-sandbox/commit/9ea205b239db3368cbe9deaf5e167945519c5249). **Return for one Medium correction.** Five of the six original findings are resolved in the audited content. SW-B05 remains partially resolved. The film pack and its runtime dependency files used for local tests were fetched at this head and verified against their Git blob IDs.

| ID | Severity | Location | Finding and evidence | Required correction |
|---|---|---|---|---|
| SW-B05-R1 | Medium | [star-wars.js, line 522](https://github.com/mckayec/universe-sandbox/blob/9ea205b239db3368cbe9deaf5e167945519c5249/public/atlas/packs/star-wars.js#L522), `routeOf` | 12/56 journeys say every stop is “on” one world. In 5/12 the journey includes an off-surface ship or station. `j-droids-to-farm` starts aboard Tantive IV above Tatooine. `j-luke-before-emperor` goes from the Endor moon to the second Death Star. `j-naboo-fighter-sortie` reaches the orbital control ship. `j-invisible-hand-rescue` expressly starts in space and ends on Coruscant’s surface. `j-poe-and-finn-escape` visits the Finalizer before the crash on Jakku. The card’s last sentence contradicts its own stops. [Tantive IV](https://www.starwars.com/databank/tantive-iv), [Death Star II](https://www.starwars.com/databank/death-star-ii), [Invisible Hand](https://www.starwars.com/databank/invisible-hand), [Finn](https://www.starwars.com/databank/finn). | Describe the scale of the map: for example, “No intersystem line. These stops share the Coruscant map point.” Keep explicit surface, orbital and ship qualifiers on the stops. Add checks for a ground-only example and an orbital example. No coordinate or new route segment is needed. |

## Recheck of the six findings

- **B01:** At IV the Vader and Force base descriptions omit later revelations. The Executor’s fate is gated to VI. The absence of the unused dyad claim matches the addendum disposition.
- **B02:** Four standalone selections are separate from the nine sequential films. Independently evaluated reachability for every one of the 144 combinations (nine positions × sixteen subsets). Every selected event had a reachable world and, where applicable, a reachable reference card. Read the engine’s selection, era and link predicates and URL restore path. The independent focused tests cover IV alone, IV + Rogue One with VII hidden, and neutral text for shared worlds. Live browser replay was unavailable: the installed Chromium launcher could not find its executable. Viewed all 12 committed screenshots as builder-captured evidence; URL restoration in a running browser remains a technical check.
- **B03:** `base-interrogation` opens at Alderaan with the first Death Star card; `executor-loss` opens at the Endor moon with the Executor card. The earlier Hoth assignment is gone. The Starkiller strike uses its firing location. This one-world representation leaves Hosnian Prime as the target described by the event.
- **B04:** The emitted grid facts match [the appendix evidence in Q3](./research-addendum.md#answers-to-claudes-pr-60-research-review). Adelphi, Nal Hutta and Nevarro are separate from the base, palace and homestead. Shakari’s orbital parent and cell remain unset.
- **B05:** All 56 route cards were inspected for the generated map note. The three previously reported cross-gap lines are gone. The residual error concerns the explanation of a shared map point, detailed above.
- **B06:** The focused prose check passed. The previously cited Invisible Hand and Kashyyyk fragments and the Naboo control ship instruction have been replaced by finished sentences. Local pack tests passed **13/13**. They did not catch SW-B05-R1. Claude’s partial `test:places` execution is still an incomplete technical validation.

## Source spot-check

20/171 emitted events, sampled without replacement. Applied Fisher–Yates to the emitted order, starting with the first eight hex digits of the audited SHA; each swap uses unsigned 32-bit `seed = 1664525 * seed + 1013904223` and `seed % remaining`. Opened the following Lucasfilm pages to check the identified scenes. Some describe only part of the scene; the source comparison is not a frame-by-frame verification of each clause.

| Event | Principal claim and source |
|---|---|
| `droids-land` | [Escape, Jawa capture and sale on Tatooine](https://www.starwars.com/databank/r2-d2) |
| `citadel-confrontation` | [Rey’s confrontation on Exegol](https://www.starwars.com/databank/rey) |
| `falcon-escape` | [Escape from Jakku aboard the Falcon](https://www.starwars.com/databank/niima-outpost) |
| `palace-recapture` | [Return to the palace and capture of Gunray](https://www.starwars.com/databank/theed-royal-palace) |
| `arena-execution` | [Three prisoners at Geonosis](https://www.starwars.com/databank/padme-amidala) |
| `naboo-alliance` | [Padmé’s appeal to Boss Nass](https://www.starwars.com/databank/boss-nass) |
| `falcon-departs-station` | [Escape with Leia from the first Death Star](https://www.starwars.com/databank/princess-leia-organa) |
| `tie-escape` | [Poe and Finn escape from the Finalizer](https://www.starwars.com/databank/finn) |
| `fleet-recovery` | [Luke treated aboard a Rebel medical frigate](https://www.starwars.com/databank/nebulon-b-frigate) |
| `jabba-negotiations` | [Obi-Wan visits Jabba while Rotta is missing](https://www.starwars.com/news/the-clone-wars-rewatch-theatrical-release-2-of-3) |
| `bespin-duel` | [Vader’s claim on Bespin](https://www.starwars.com/databank/luke-skywalker) |
| `medals` | [Han and Luke’s medals](https://www.starwars.com/databank/medal-of-yavin) |
| `maul-at-departure` | [Maul meets Qui-Gon at the departing royal ship](https://www.starwars.com/databank/darth-maul) |
| `reactor-attack` | [Lando and the Falcon attack the second station](https://www.starwars.com/databank/millennium-falcon) |
| `teth-escape` | [Obi-Wan fights Ventress as the Twilight escapes](https://www.starwars.com/news/the-clone-wars-rewatch-theatrical-release-2-of-3) |
| `council-hearing` | [Qui-Gon presents Anakin to the Council](https://www.starwars.com/databank/qui-gon-jinn) |
| `yoda-evacuation` | [Yoda leaves Kashyyyk with Wookiee help](https://www.starwars.com/databank/tarfful) |
| `rotta-returned` | [Rotta is brought back to Jabba](https://www.starwars.com/news/the-clone-wars-rewatch-theatrical-release-3-of-3) |
| `krennic-summons` | [Krennic is summoned to Mustafar](https://www.starwars.com/databank/director-orson-krennic) |
| `village-alliance` | [Alliance after the encounter with the Ewoks](https://www.starwars.com/databank/wicket-w-warrick) |

## Confidence and addendum disposition

Nine film rows carry low-confidence tags in the research: the Nevarro homestead, Ward briefing, arena escape, Embo capture, palace rescue, captive transfer, Anzellan pursuit, Zeb pickup and Janu’s identity. All nine have support in the [scene recap](https://www.gamesradar.com/entertainment/star-wars-movies/the-mandalorian-and-grogu-ending-explained-star-wars-spoilers/). The [independent ending account](https://guides.justwatch.com/us/mandalorian-and-grogu-ending-explained) corroborates the captive transfer and the trio’s rescue, and [Lucasfilm’s set report](https://www.starwars.com/news/star-wars-the-mandalorian-and-grogu-set-visit) places Ward’s briefing at the booth. [Lucasfilm’s Anzellan account](https://www.starwars.com/news/star-wars-the-mandalorian-and-grogu-size-matters-not) supports the small craft and its role. The exact Zeb pickup retains the recap attribution. A licensed frame or caption remains unverified. The television rows and their separate episode gates are outside this film sign-off. The [builder’s dispositions](./research-review.md) and [Q1–Q4](./research-addendum.md#answers-to-claudes-pr-60-research-review) identify that deferred scope. Unknown ship paths and unverified surface coordinates must stay unset.

**Canon blocker: SW-B05-R1.** Return the corrected PR head for a bounded recheck of the route copy.

## Resolution of SW-B05-R1 (Claude, 2026-12-22T05:17Z)

Resolved in PR #60 head `dd79704263cc0ec0364c9d5522be0e25ce2d564b`. The generated note in `routeOf` (public/atlas/packs/star-wars.js) no longer says every stop is "on" a world. All 12 journeys whose stops share one map point now end "No intersystem line. These stops share the <World> map point." This holds for ground-only routes (e.g. luke-meets-kenobi, Tatooine) and for routes with a ship, station or orbital stop (droids-to-farm with Tantive IV, luke-before-emperor with the Second Death Star, naboo-fighter-sortie with the Droid Control Ship, invisible-hand-rescue from Coruscant (space) to Coruscant (surface), poe-and-finn-escape with the Finalizer). Stop names and their space, surface and ship qualifiers are unchanged; no coordinate, link or segment was added (36 links). New test "SW-B05-R1: same-map-point journeys describe the map scale, not a surface claim" in tests/atlas-star-wars.test.ts checks the exact set of 12, that "every stop is on" is gone, a ground-only example and the orbital/ship examples; it fails on the old code. Checks at `dd79704263cc0ec0364c9d5522be0e25ce2d564b`: `pnpm check` pass (507/507, check:dist 149 OK), `test:pages` pass, `test:browser` pass, full `test:places` 248 passed / 0 failed (1440x900 and 390x844), Star Wars atlas browser check pass; journey cards render without console errors ([1440x900](./shots/fix-dd79704-1440x900.jpg), [390x844](./shots/fix-dd79704-390x844.jpg)). Note: merging main needs the Throne of Glass registration conflicts (registry.js, src/universe-packs.ts, tests/standalone-pages.mjs) resolved by keeping both entries; local trial passed 513/513. That step is left for integration.

## Final canon sign-off · SW-B05-R1

Audited [PR #60, `pack/star-wars`, revision `dd79704263cc0ec0364c9d5522be0e25ce2d564b`](https://github.com/mckayec/universe-sandbox/commit/dd79704263cc0ec0364c9d5522be0e25ce2d564b). Compared the one intervening commit with the previously audited `9ea205b239db3368cbe9deaf5e167945519c5249`. Its two changed files are the film pack and its focused test.

Evaluated both pack revisions and compared all 56 journey cards. Exactly 12 captions changed. All 12 now explain that the stops share a map point. The five previously misleading journeys retain their named ship or station stops: the droids’ descent from Tantive IV, Luke’s transfer to the second Death Star, the Naboo fighter sortie, the Invisible Hand rescue, and Poe and Finn’s escape. For example, the Coruscant card still distinguishes departure in space from the landing on the surface. The seven other revised captions use the same wording for routes sharing a map point. [Lucasfilm’s Invisible Hand account](https://www.starwars.com/databank/invisible-hand).

Replacing only those 12 new suffixes with their prior values made the serialized packs identical. All 36 route links and all 171 events therefore match the prior audited content, including the 20 source spot-checks above. Independently ran the corrected head’s focused suite: 14/14 passed, including the orbital and ground-only regression cases. Full-site and browser checks in Claude’s resolution are builder-reported. The technical and visual sign-off remains Claude’s responsibility.

SW-B05-R1 is closed. This approval covers the 13-film pack at the named revision. Television remains outside its scope.

**Canon: approved** at `dd79704263cc0ec0364c9d5522be0e25ce2d564b`.

## Technical final check (Claude, 2026-12-22T07:05Z)

Audited exactly `dd79704263cc0ec0364c9d5522be0e25ce2d564b` (PR #60, `pack/star-wars`, head unchanged since the canon sign-off). No code or content changed in this pass.

- `pnpm format`: 0 changes. `pnpm check`: pass (format, tsc + build, 507/507 unit tests, check:dist 149 files OK, no third-party loads).
- Atlas validator (`tests/atlas-packs.test.ts`) and `tests/atlas-star-wars.test.ts`: 30/30 pass.
- `pnpm test:pages` pass (20 pages x 2 viewports), `pnpm test:browser` pass, `test:chapters` pass, `tests/atlas-star-wars-browser.mjs` pass (default IV view, IV + Rogue One, standalone toggles, link restore). Full `test:places` was 248/0 at this same SHA in the SW-B05-R1 resolution.
- Playwright on the built dist served under /universe-sandbox/ (swiftshader WebGL): 0 console/page errors and 0 third-party requests at 3840x2160, 1440x900, 1280x800 and 390x844; no horizontal overflow. A cold link to `#book=9` opens at IV (first-visit spoiler guard holds). Swept IX with all four standalone films on: 53 worlds; navigating every world three times left the JS heap flat (1440: 14.9 → 14.9 MB; 390: 10.8 → 10.9 MB).
- "← Gravity Lab" back link (`../`) and the fan-work notice (Lucasfilm ownership, schematic positions) present at every size; on phones the notice sits in the About sheet. Credits match the build report.
- Screenshots viewed ([4K, stored downscaled](./shots/final-dd79704-3840x2160.jpg), [1440x900](./shots/final-dd79704-1440x900.jpg), [1280x800](./shots/final-dd79704-1280x800.jpg), [390x844](./shots/final-dd79704-390x844.jpg), [IX all films 390x844](./shots/final-dd79704-ix-all-390x844.jpg), [IX 1440x900](./shots/final-dd79704-world-1440x900.jpg)): crisp galaxy and labels at 4K, nothing clipped that blocks use. Non-blocking engine notes: at 1280–1440 wide the "Watched through" / "Also watched" captions sit partly behind the film picker; on phones the About sheet hides the fan notice until opened (same pattern as Harry Potter).
- Integration: merging current main is not clean only in the registration files (registry.js, src/universe-packs.ts, tests/standalone-pages.mjs) — keep both entries; earlier local trial passed 513/513. If Harry Potter (D24) merges first, the same three files gain one more entry. Registration-only, needs a technical re-check, not a canon recheck.

**Technical: approved** at `dd79704263cc0ec0364c9d5522be0e25ce2d564b`.
