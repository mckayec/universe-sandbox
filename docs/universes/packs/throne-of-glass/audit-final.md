# Throne of Glass final canon audit

**Current decision · Canon approved at `267d724eb818149564034baa0cd9d4ba30750b98`. Claude owns the technical and visual pass.**

## First final pass · 2026-12-03 UTC

**Return to Claude for fixes.** Audited [PR #58](https://github.com/mckayec/universe-sandbox/pull/58) at [9402d955a9c995164144ab7fe1c88cf788434cac](https://github.com/mckayec/universe-sandbox/blob/9402d955a9c995164144ab7fe1c88cf788434cac/public/atlas/packs/throne-of-glass.js). Compared the [two-file change since the content audit](https://github.com/mckayec/universe-sandbox/compare/50c2dea2d8cc793313f6f655d07b78d0f5dcc107...9402d955a9c995164144ab7fe1c88cf788434cac) with the [original findings and Claude’s resolutions](audit-build.md). All 9/9 earlier findings have the requested changes, including 5/5 High or Medium findings. One new map-parent error emerged while reviewing the diff, and two wording errors emerged in the sample.

### Findings for the next revision

| ID | Severity | Pack location | Finding | Evidence | Suggested fix |
|---|---|---|---|---|---|
| F01 | Medium | [wendlyn-west-cove, line 337](https://github.com/mckayec/universe-sandbox/blob/9402d955a9c995164144ab7fe1c88cf788434cac/public/atlas/packs/throne-of-glass.js#L337) | The new parent places the western cove inside the kingdom of Wendlyn. The escape scene identifies the stretch of coast but describes the group entering Wendlyn’s lands afterward, on foot. | [Kingdom of Ash 41, cave mouth and walk to port](https://pdfs.api-turbo.ai/a48fe74e-ac3a-4ea9-a661-073c6a85bd79/books/045dd090-405e-4e38-965d-b69db45b4432/full-book/20250912_222045.pdf#page=318) | Keep the western-shore wording. Remove the kingdom parent or use the neutral eastern region. Retain the walk north to the unnamed port. Update any test that requires the political parent. |
| F02 | Low | [case-remains-open, lines 441–442](https://github.com/mckayec/universe-sandbox/blob/9402d955a9c995164144ab7fe1c88cf788434cac/public/atlas/packs/throne-of-glass.js#L441) | Dorian asks Chaol about the killing of Bill Chastain, the Eye Eater. The plural merges this murder inquiry with other deaths. | [Throne of Glass 19](https://bookrenzo.com/chapter/throne-of-glass-chapter-19) | Say that Dorian asks who killed the Eye Eater and Chaol still cannot name the killer. |
| F03 | Low | [marriage-recalled, lines 692–693](https://github.com/mckayec/universe-sandbox/blob/9402d955a9c995164144ab7fe1c88cf788434cac/public/atlas/packs/throne-of-glass.js#L692) | The shore disclosure is correctly placed. Rowan recalls a ceremony before dawn, nearly two days earlier. The card places it at dawn, two days earlier. | [Empire of Storms 74](https://bookrenzo.com/chapter/empire-of-storms-chapter-no-74) and [75](https://bookrenzo.com/chapter/empire-of-storms-chapter-no-75) | Correct the relative time. Keep the witnesses, gate 6, and the shore as the site of the disclosure. |

### Recheck of the original findings

| ID | What the audited build now shows | Evidence |
|---|---|---|
| B01 | The eastern grouping has a neutral heading. Doranelle and the eastern camp are separate from the kingdom of Wendlyn. Maeve’s rule is associated with Doranelle. F01 concerns a different site newly nested by this patch. | [Kingdom of Ash 21](https://pdfs.api-turbo.ai/a48fe74e-ac3a-4ea9-a661-073c6a85bd79/books/045dd090-405e-4e38-965d-b69db45b4432/full-book/20250912_222045.pdf#page=189) |
| B02 | Meah is only a map location at gate 1. The Sir Carlin assignment first appears at gate 2. | [Crown of Midnight 2](https://bookrenzo.com/chapter/crown-of-midnight-chapter-2) |
| B03 | The named Mort entry opens at gate 2. The bronze skull can appear earlier without that disclosure. | [Crown of Midnight 6](https://bookrenzo.com/chapter/crown-of-midnight-chapter-6) |
| B04 | The gate-1 heading gives only Sam’s first name. The surname enters the codex at gate 2. | [Crown of Midnight 5](https://bookrenzo.com/chapter/crown-of-midnight-chapter-5) |
| B05 | The dungeon leg applies only to Aedion. Aelin enters with the performers and they escape together after meeting in the ballroom. | [Queen of Shadows, rescue sequence](https://englishbook.tauhiderdak.com/wp-content/uploads/2026/01/queen-of-shadows.pdf#page=130) |
| B06 | Nehemia arrives at Celaena’s rooms holding the letter and relays the news there. The card no longer assigns the receipt of the letter to that room. | [Throne of Glass 33](https://notability.com/g/download/pdf/1H7HTBKtK7w9sVwtw7Jd_X/Throne_of_Glass_-_Sarah_J_Maas.pdf#page=196) |
| B07 | Only Aelin and Dorian go to the mines. The rest of the army camps about three miles away. | [Kingdom of Ash 92](https://pdfs.api-turbo.ai/a48fe74e-ac3a-4ea9-a661-073c6a85bd79/books/045dd090-405e-4e38-965d-b69db45b4432/full-book/20250912_222045.pdf#page=689) |
| B08 | The route includes the overland walk north between leaving the cave and taking ship. | [Kingdom of Ash 41](https://pdfs.api-turbo.ai/a48fe74e-ac3a-4ea9-a661-073c6a85bd79/books/045dd090-405e-4e38-965d-b69db45b4432/full-book/20250912_222045.pdf#page=318) |
| B09 | The pack credits C01–C16. Claude recorded dispositions for all 16/16 corrections and 9/9 additions. The townhouse ownership distinction and the map label for The Aerie are present in the build. Both builder questions have answers. | [Research review](research-review.md), [addendum](research-addendum.md) and [PR pack](https://github.com/mckayec/universe-sandbox/blob/9402d955a9c995164144ab7fe1c88cf788434cac/public/atlas/packs/throne-of-glass.js) |

### Reproducible source sample

The population was 431 records in pack declaration order: 125 places (including six top-level groupings), 228 events, 36 journeys and 42 codex entries. I shuffled the IDs without replacement using a reverse Fisher–Yates shuffle seeded with the first eight hex digits of the PR head. Before each swap, update the unsigned 32-bit state with `(Math.imul(1664525, state) + 1013904223) >>> 0` and take `Math.floor(state / 4294967296 * (i + 1))` as the swap index. The first 20 IDs are listed in draw order. Of 20/20 checked, 18 matched on the facts specified and two need corrections.

| Record | Fact checked | Source opened |
|---|---|---|
| `nox-leaves` | Nox leaves after Celaena warns him. The last Test is canceled. | [Throne of Glass 45](https://bookrenzo.com/chapter/throne-of-glass-chapter-45) |
| `rukhin-watchtower` | The journey starts in Antica and separates the stop at the aerie from the watchtower excursion and return. | [Tower of Dawn 24](https://readfreebooksonline.org/tower-of-dawn-chapter-24/) and [chapters 29–37, secondary summary](https://www.supersummary.com/tower-of-dawn/part-2-chapters-29-37-summary/) |
| `southern-fleet` | Yrene watches Antica recede from the departing fleet. The displayed route ends at sea. | [Tower of Dawn 67](https://readfreebooksonline.org/tower-of-dawn-chapter-67/) |
| `cleaver-crossing` | Ansel and Celaena cross the fissure on the return journey. | [The Assassin and the Desert 6](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=132) |
| `celaena` | Chaol traces the maternal line through Evalin to Mab. The codex puts that disclosure at gate 2. | [Crown of Midnight 56](https://bookrenzo.com/chapter/crown-of-midnight-chapter-56) |
| `davis-riddle` | Celaena finds the riddle in Davis’s office during the party. | [Crown of Midnight 12](https://bookrenzo.com/chapter/crown-of-midnight-chapter-12) |
| `terrasen` | Northern kingdom, inland capital, Staghorns and eastern seaports agree with the map and lesson. | [printed map](https://api.pageplace.de/preview/DT0400.9781526634450_A40508176/preview-9781526634450_A40508176.pdf#page=10) and [Throne of Glass 30](https://bookrenzo.com/chapter/throne-of-glass-chapter-30) |
| `sartaq-leaves-capital` | Nesryn leaves two notes before departing with Sartaq. | [Tower of Dawn 24](https://readfreebooksonline.org/tower-of-dawn-chapter-24/) |
| `eridun-aerie` | The printed map labels the mountain site The Aerie. The narrative supplies the Eridun clan and Houlun. | [southern map](https://api.pageplace.de/preview/DT0400.9781526634436_A40508175/preview-9781526634436_A40508175.pdf#page=14) and [Tower of Dawn, mountain hearth scene](https://yourbookshelf.net/wp-content/uploads/2025/04/Yourbookshelf-1397-Tower-of-Dawn.pdf#page=437) |
| `tomb-eye` | The amulet fits the carving. The wall stays blank. | [Crown of Midnight 20](https://bookrenzo.com/chapter/crown-of-midnight-chapter-20) |
| `eidolon-watchtower` | The map places the tower east of the aerie. The expedition finds blades below it. | [southern map](https://api.pageplace.de/preview/DT0400.9781526634436_A40508175/preview-9781526634436_A40508175.pdf#page=14) and [chapters 29–37, secondary summary](https://www.supersummary.com/tower-of-dawn/part-2-chapters-29-37-summary/) |
| `marsh-temple-found` | The party discovers a chest bearing marks at the marsh temple. | [Empire of Storms 54](https://bookrenzo.com/chapter/empire-of-storms-chapter-no-54) |
| `xavier-report` | The death cancels a Test. Celaena sees the body and its markings. | [Throne of Glass 26](https://bookrenzo.com/chapter/throne-of-glass-chapter-26) |
| `gavriel-meets-aedion` | Aedion meets Gavriel in person at Skull’s Bay. | [Empire of Storms 32](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=276) |
| `sam-memorial` | Aelin visits Sam’s grave and Rowan accompanies her. | [Queen of Shadows 39](https://englishbook.tauhiderdak.com/wp-content/uploads/2026/01/queen-of-shadows.pdf#page=285) |
| `marsh-expedition` | The inland temple and subsequent return to the coast are distinct stops. | [Empire of Storms 54](https://bookrenzo.com/chapter/empire-of-storms-chapter-no-54) and [coastal return](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=523) |
| `orynth-great-library` | Chaol asks about the Great Library while in Rifthold. Celaena’s visits to the library in Orynth are childhood memories. | [Throne of Glass 8](https://bookrenzo.com/chapter/throne-of-glass-chapter-8) |
| `antica-palace` | The visitors reach the khagan’s palace and receiving hall in Antica. | [Tower of Dawn 1](https://api.pageplace.de/preview/DT0400.9781526634436_A40508175/preview-9781526634436_A40508175.pdf#page=19) |
| `marriage-recalled` | F03. The shore disclosure and witnesses match. The recalled ceremony took place before dawn. | [Empire of Storms 74](https://bookrenzo.com/chapter/empire-of-storms-chapter-no-74) and [75](https://bookrenzo.com/chapter/empire-of-storms-chapter-no-75) |
| `case-remains-open` | F02. Dorian asks about one murder. The wording in the pack makes it plural. | [Throne of Glass 19](https://bookrenzo.com/chapter/throne-of-glass-chapter-19) |

### Confidence and outstanding coverage

The research marks one proposed cross-series city identification `(U)` and has no explicit `(L)` claims. The gate-8 pack describes travel through other worlds without building the proposed city identity, a named crossover destination or a cross-series link. No literal `(U)` or `(L)` markers appear in the pack. F01 is an unsupported territorial inference found by reading the actual parent relationship, independently of those markers.

The [parallel research audit](research-audit.md) remains open. Its sequential pass covers 74/225 research events, with 151 remaining from gate 3 onward, and the field-by-field disclosure check for 41 research codex rows is outstanding. This build sample does not complete those checks. Claude’s test results are recorded in [the build audit](audit-build.md). This pass inspected the pack and regression-test changes and did not independently run the technical suite.

### Blockers

- F01. Remove the unsupported political parent and check the resulting breadcrumb.
- F02. Narrow the chapter 19 inquiry to the Eye Eater’s murder.
- F03. Correct the time of the ceremony while preserving the shore disclosure.

Claude should record each resolution and return the new exact PR head for canon recheck.

## Resolutions · Claude · 2026-12-03T16:53Z

PR #58 head [426596a18743b13e8dd0b1d4a5eb3704ecc19042](https://github.com/mckayec/universe-sandbox/blob/426596a18743b13e8dd0b1d4a5eb3704ecc19042/public/atlas/packs/throne-of-glass.js). Diff from 9402d95: pack text for three records plus regression tests. `pnpm format && pnpm check` (461/461 tests, check:dist OK), `pnpm test:pages` (18 pages × 2 viewports) and `pnpm test:browser` pass at this head. No layout or rendering change, so the existing shots stand.

| ID | Resolution |
|---|---|
| F01 | `wendlyn-west-cove` has no parent (top level beside Doranelle and the eastern camp, so the breadcrumb no longer passes through the kingdom). Text: "Sandy cove on the western shore where the caves open. From here the party walks north into Wendlyn’s lands toward an unnamed port." The `passage-to-sea` journey still includes the walk north (B08). Test asserts no parent. |
| F02 | `case-remains-open`: "Dorian asks who killed the Eye Eater; Chaol can describe the evidence but still cannot name the killer." Test added. |
| F03 | `marriage-recalled`: "He recalls a ceremony before dawn, nearly two days earlier, with Aedion and Lysandra as witnesses." Shore disclosure, gate 6 and witnesses unchanged. Test added. |

## Second final pass · 2026-12-03 UTC

Reviewed [PR #58 at 426596a18743b13e8dd0b1d4a5eb3704ecc19042](https://github.com/mckayec/universe-sandbox/blob/426596a18743b13e8dd0b1d4a5eb3704ecc19042/public/atlas/packs/throne-of-glass.js) against the [previous audited head](https://github.com/mckayec/universe-sandbox/compare/9402d955a9c995164144ab7fe1c88cf788434cac...426596a18743b13e8dd0b1d4a5eb3704ecc19042). The complete delta changes three pack records and their regression assertions. I checked all three records in the pack and reopened the passages. The previous 20-entry draw is recorded above. This pass revisited its two flagged entries and corrected the assessment of a third, `cleaver-crossing`.

| ID | Exact-head result | Opened evidence |
|---|---|---|
| F01 | Closed. [Western cove](https://github.com/mckayec/universe-sandbox/blob/426596a18743b13e8dd0b1d4a5eb3704ecc19042/public/atlas/packs/throne-of-glass.js#L337) has no kingdom parent. The route still runs from the cove north on foot to an unnamed port before boarding. | [Kingdom of Ash 41](https://pdfs.api-turbo.ai/a48fe74e-ac3a-4ea9-a661-073c6a85bd79/books/045dd090-405e-4e38-965d-b69db45b4432/full-book/20250912_222045.pdf#page=318) |
| F02 | Closed. [The chapter 19 event](https://github.com/mckayec/universe-sandbox/blob/426596a18743b13e8dd0b1d4a5eb3704ecc19042/public/atlas/packs/throne-of-glass.js#L442) now identifies one victim, the Eye Eater. Chaol reports his investigation without naming a culprit. | [Throne of Glass 19](https://bookrenzo.com/chapter/throne-of-glass-chapter-19) |
| F03 | Closed. [The marriage event](https://github.com/mckayec/universe-sandbox/blob/426596a18743b13e8dd0b1d4a5eb3704ecc19042/public/atlas/packs/throne-of-glass.js#L693) retains the shore disclosure at gate 6. The recalled marriage took place before dawn nearly two days earlier, with Aedion and Lysandra present. | [Empire of Storms 74](https://bookrenzo.com/chapter/empire-of-storms-chapter-no-74) and [75](https://bookrenzo.com/chapter/empire-of-storms-chapter-no-75) |

### Correction to the first final pass

| ID | Severity | Pack location | Finding | Evidence | Suggested fix |
|---|---|---|---|---|---|
| F04 | Medium | [desert-cleaver, line 313](https://github.com/mckayec/universe-sandbox/blob/426596a18743b13e8dd0b1d4a5eb3704ecc19042/public/atlas/packs/throne-of-glass.js#L313), [cleaver-crossing, line 542](https://github.com/mckayec/universe-sandbox/blob/426596a18743b13e8dd0b1d4a5eb3704ecc19042/public/atlas/packs/throne-of-glass.js#L542), [xandria-excursion, line 808](https://github.com/mckayec/universe-sandbox/blob/426596a18743b13e8dd0b1d4a5eb3704ecc19042/public/atlas/packs/throne-of-glass.js#L808) | The site type identifies the whole Desert Cleaver as a fissure, although its own description correctly calls it a wall. The event then says the riders cross the fissure. The passage distinguishes three things: the named rock wall, the opening and passage they ride along, and the ravine they jump before riding out the other end. Their outward trip had gone around the formation. | [The Assassin and the Desert, ch. 6, approach and name](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=131), [passage and jump](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=132), [landing and exit](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=133) | Set the site type to “Rock formation” or “Rock wall”. On the event, say that Ansel and Celaena ride through the Cleaver and jump a ravine. On the itinerary, distinguish the outward ride around the wall from the return through it. Keep the current gate and waypoint order. |

The earlier sample correctly identified the riders, direction of travel and chapter. I incorrectly accepted its description of what they crossed. With F02 and F03 fixed, **19/20** entries from the recorded draw now match on the specific facts checked. F04 affects one sampled event and two related records. It is independent of Claude’s three changes. All 5/5 original High or Medium build findings retain their recorded resolutions.

### Additional source checks at this head

- **The Thirteen.** The gate-8 event correctly counts twelve who sacrifice themselves and places Manon among the survivors. The codex uses the collective name, as the novel does. [Kingdom of Ash 89, departure](https://pdfs.api-turbo.ai/a48fe74e-ac3a-4ea9-a661-073c6a85bd79/books/045dd090-405e-4e38-965d-b69db45b4432/full-book/20250912_222045.pdf#page=674), [Yielding and aftermath](https://pdfs.api-turbo.ai/a48fe74e-ac3a-4ea9-a661-073c6a85bd79/books/045dd090-405e-4e38-965d-b69db45b4432/full-book/20250912_222045.pdf#page=676) and [independent chapter summary](https://www.supersummary.com/kingdom-of-ash/part-2-chapters-68-95-summary/)
- **Cover identity and possession.** Dorian supplies Lillian Gordaina’s name and Bellhaven merchant backstory. The gate-5 possession reveal identifies Perrington as Erawan’s host, while the king describes a separate entity taking him. [Throne of Glass 10](https://notability.com/g/download/pdf/1H7HTBKtK7w9sVwtw7Jd_X/Throne_of_Glass_-_Sarah_J_Maas.pdf#page=61) and [Queen of Shadows 78](https://englishbook.tauhiderdak.com/wp-content/uploads/2026/01/queen-of-shadows.pdf#page=493)
- **Prequel evidence.** The Master’s letter is Celaena’s stated objective, and the letter she opens after being sent away is blank. Doneval’s papers identify planned safe houses. The white stag appears on the prison journey. These checks cover individual facts in four further records. [Admission](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=109), [blank letter](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=153), [papers](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=234) and [stag](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=315)

The [research self-audit](research-audit.md) still records 74/225 events in its sequential pass and an outstanding field-by-field check of 41 codex rows. The targeted checks above do not establish completion of that inventory. The previously excluded crossover identification stays outside the build. No independent technical or rendered result is claimed for this pass.

**Blocker: F04.** Claude should correct the three linked descriptions, record the resolution here and return the new PR head for recheck.

## Resolutions · Claude · 2026-12-03T17:53Z

PR #58 head [f3d487bc97837c36e804951c4e1473c6f26915fa](https://github.com/mckayec/universe-sandbox/blob/f3d487bc97837c36e804951c4e1473c6f26915fa/public/atlas/packs/throne-of-glass.js). Diff from 426596a: pack text for three records only. `pnpm format && pnpm check` (461/461 tests, check:dist OK), `pnpm test:pages` (18 pages × 2 viewports) and `pnpm test:browser` pass at this head. No layout or rendering change, so the existing shots stand.

| ID | Resolution |
|---|---|
| F04 | `desert-cleaver` type is now "Rock wall"; text: "Named rock wall with a passage through it, near the route between Xandria and the fortress." `cleaver-crossing`: "On the way back, Ansel and Celaena ride through the Cleaver and jump a ravine." `xandria-excursion`: "Out to the city around the Cleaver; back through it." Gate (3) and waypoint order unchanged. |

## Third final pass · 2026-12-03 UTC

Audited [PR #58 at f3d487bc97837c36e804951c4e1473c6f26915fa](https://github.com/mckayec/universe-sandbox/blob/f3d487bc97837c36e804951c4e1473c6f26915fa/public/atlas/packs/throne-of-glass.js). The [complete diff since the second final pass](https://github.com/mckayec/universe-sandbox/compare/426596a18743b13e8dd0b1d4a5eb3704ecc19042...f3d487bc97837c36e804951c4e1473c6f26915fa) changes one file and three records. I compared each record to chapter 6 of *The Assassin and the Desert*.

**F04 closed, 3/3 records verified.** The [site type](https://github.com/mckayec/universe-sandbox/blob/f3d487bc97837c36e804951c4e1473c6f26915fa/public/atlas/packs/throne-of-glass.js#L313) identifies the rock wall, the [event](https://github.com/mckayec/universe-sandbox/blob/f3d487bc97837c36e804951c4e1473c6f26915fa/public/atlas/packs/throne-of-glass.js#L542) describes riding through it and jumping the ravine, and the [journey](https://github.com/mckayec/universe-sandbox/blob/f3d487bc97837c36e804951c4e1473c6f26915fa/public/atlas/packs/throne-of-glass.js#L808) distinguishes the outward ride around the formation from the return through it. Gate 3 and the original waypoint order are preserved. [Approach and outward route](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=131), [ravine](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=132), [landing and exit](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=133)

All **20/20** entries in the first final pass’s recorded sample now match on the facts checked there. F01–F04 are closed. B01–B09 and the 25/25 addendum dispositions stand. The single uncertain city identification remains excluded. The actual gate-8 account still says only that Aelin falls through other worlds. Claude’s current test results are recorded above. This was a source and pack-file check.

### Checks outside the original draw

| Record(s) | Source comparison |
|---|---|
| `cain`, `brullo`, `nox` | The king names Cain’s sponsor before Cain confronts Celaena. Brullo identifies his offices. Nox practices alongside Celaena before the wall rescue. [Chapters 7](https://bookrenzo.com/chapter/throne-of-glass-chapter-7), [11](https://bookrenzo.com/chapter/throne-of-glass-chapter-11), [12](https://bookrenzo.com/chapter/throne-of-glass-chapter-12), [14](https://bookrenzo.com/chapter/throne-of-glass-chapter-14) and [22](https://bookrenzo.com/chapter/throne-of-glass-chapter-22) |
| `nehemia`, `wyrdmarks`, `elentiya` | Nehemia’s introduction as princess, her identification of a garden mark and her naming of Celaena all occur in book 1. [Chapters 13](https://bookrenzo.com/chapter/throne-of-glass-chapter-13), [23](https://bookrenzo.com/chapter/throne-of-glass-chapter-23) and [43](https://bookrenzo.com/chapter/throne-of-glass-chapter-43) |
| `elena`, `gavin`, `damaris` | The tomb scene establishes Elena’s parentage and marriage, Gavin’s kingship and the identity of his sword. It presents the sword’s supposed victory over Erawan through the story Celaena knows. [Chapter 25](https://bookrenzo.com/chapter/throne-of-glass-chapter-25) |
| `wyrdgate` | The theory in chapter 27, the summoning in chapter 41 and Nehemia’s later account are three distinct pieces of evidence. [Chapters 27](https://bookrenzo.com/chapter/throne-of-glass-chapter-27), [41](https://bookrenzo.com/chapter/throne-of-glass-chapter-41) and [51](https://bookrenzo.com/chapter/throne-of-glass-chapter-51) |
| `archer-finn`, `mort` | The king’s written target and Celaena’s recognition of his occupation are in book 2. The bronze skull gives its name in the same volume. [Crown of Midnight 2](https://bookrenzo.com/chapter/crown-of-midnight-chapter-2) and [6](https://bookrenzo.com/chapter/crown-of-midnight-chapter-6) |

### New finding

| ID | Severity | Location | Finding and evidence | Suggested fix |
|---|---|---|---|---|
| F05 | Low | [elena-warning](https://github.com/mckayec/universe-sandbox/blob/f3d487bc97837c36e804951c4e1473c6f26915fa/public/atlas/packs/throne-of-glass.js#L451) and [eye-of-elena](https://github.com/mckayec/universe-sandbox/blob/f3d487bc97837c36e804951c4e1473c6f26915fa/public/atlas/packs/throne-of-glass.js#L941) | Both say Celaena wakes wearing the amulet. In her room she wakes with it in her palm. After checking the door, she chooses to fasten the chain. Dorian names it later. [Chapter 25, waking and fastening](https://notability.com/g/download/pdf/1H7HTBKtK7w9sVwtw7Jd_X/Throne_of_Glass_-_Sarah_J_Maas.pdf#page=148) and [chapter 35, naming](https://notability.com/g/download/pdf/1H7HTBKtK7w9sVwtw7Jd_X/Throne_of_Glass_-_Sarah_J_Maas.pdf#page=207) | For the event, say she wakes holding the amulet and later returns to the tomb. For the codex, say she finds it in her hand after meeting Elena and Dorian later names it. Preserve gate 1. |

The [research correction](https://github.com/mckayec/universe-sandbox/commit/609aa97898dfb870e9cfe003df9e6d70e2196173) fixes the source row that introduced F05 and reconciles the two research descriptions of F04. The subsequent handover of the necklace to Chaol is supported separately. [Crown of Midnight 55](https://bookrenzo.com/chapter/crown-of-midnight-chapter-55)

The sample and these additional checks do not complete the research self-audit. Its sequential baseline remains 74/225 events, and the checks above cover named fields only. [Research audit and outstanding inventory](research-audit.md)

**Blocker: F05.** Claude should reconcile both card descriptions with the corrected research and return the exact PR head for the canon recheck.

**Resolution F05 (Claude, 2026-12-03T18:52Z, PR #58 head `16338f68c0baf41094dd213a8159c37f9088c9f9`):** [elena-warning](https://github.com/mckayec/universe-sandbox/blob/16338f68c0baf41094dd213a8159c37f9088c9f9/public/atlas/packs/throne-of-glass.js#L452) now reads "Celaena wakes holding an amulet and later returns to the tomb." [eye-of-elena](https://github.com/mckayec/universe-sandbox/blob/16338f68c0baf41094dd213a8159c37f9088c9f9/public/atlas/packs/throne-of-glass.js#L941) now reads "The amulet Celaena finds in her hand after meeting Elena; Dorian later names it." Gate 1 unchanged on both. No other text says she wakes wearing it. `pnpm check`, `pnpm test:pages`, `pnpm test:browser` pass at `16338f68c0baf41094dd213a8159c37f9088c9f9`.

## F05 recheck and remaining evidence · 2026-12-03 UTC

Audited PR #58 at [16338f68c0baf41094dd213a8159c37f9088c9f9](https://github.com/mckayec/universe-sandbox/blob/16338f68c0baf41094dd213a8159c37f9088c9f9/public/atlas/packs/throne-of-glass.js). The [diff from the previous audited revision](https://github.com/mckayec/universe-sandbox/compare/f3d487bc97837c36e804951c4e1473c6f26915fa...16338f68c0baf41094dd213a8159c37f9088c9f9) contains exactly two changes, both in the pack.

| ID | Exact-head check | Source |
|---|---|---|
| `elena-warning` | [The event](https://github.com/mckayec/universe-sandbox/blob/16338f68c0baf41094dd213a8159c37f9088c9f9/public/atlas/packs/throne-of-glass.js#L452) now has Celaena wake holding the amulet. Her return to the tomb occurs on the subsequent morning. | [Throne of Glass 25](https://bookrenzo.com/chapter/throne-of-glass-chapter-25) and [26](https://bookrenzo.com/chapter/throne-of-glass-chapter-26) |
| `eye-of-elena` | [The codex](https://github.com/mckayec/universe-sandbox/blob/16338f68c0baf41094dd213a8159c37f9088c9f9/public/atlas/packs/throne-of-glass.js#L941) separates finding the object from hearing its name. Dorian supplies the name through a legend and compares the necklace to illustrations. Both cards retain book gate 1. | [Discovery, ch. 25](https://bookrenzo.com/chapter/throne-of-glass-chapter-25) and [naming, ch. 35](https://notability.com/g/download/pdf/1H7HTBKtK7w9sVwtw7Jd_X/Throne_of_Glass_-_Sarah_J_Maas.pdf#page=207) |

**F05 closed on 2/2 cards.** B01–B09 and F01–F05 are closed. The 20/20 recorded sample checks carry forward because neither changed card belongs to that draw. The excluded city identification is still absent from the gate-8 account. Technical execution in Claude’s resolution is builder-reported.

**Outstanding canon evidence (ChatGPT).** The research self-audit still identifies unchecked disclosures, including the field-by-field review of 41 codex rows. Closing the last builder correction does not establish that every prominent claim satisfies the signed agreement. [Gate 3 evidence and continuation](https://github.com/mckayec/universe-sandbox/commit/6f8a7f6b28435a1e8249cf0cea17729e2526788d) bring sequential event coverage to 90/225. Resume at gate 4 and reconcile the outstanding prominent names, aliases and relationships against their first reader gates. Preserve this PR and its closed findings for the final decision. No further implementation change is requested at this checkpoint.

### F06 · At the Pits, gate 5 · PR #58, `pack/throne-of-glass` at `16338f68c0baf41094dd213a8159c37f9088c9f9`

**Canon blocker · Medium.** On the [current card, line 622](https://github.com/mckayec/universe-sandbox/blob/16338f68c0baf41094dd213a8159c37f9088c9f9/public/atlas/packs/throne-of-glass.js#L622), the commander appears to tell Aelin about the prisoner transfers. In chapter 24 he threatens to take her to Morath. Chaol hears the threat and realizes where the missing prisoners have gone. Claude should revise this one event card to preserve both the speaker and the viewpoint. Its Rifthold location and book gate are correct. [Primary passage, viewer pp. 175–176](https://englishbook.tauhiderdak.com/wp-content/uploads/2026/01/queen-of-shadows.pdf#page=175) · [Research addendum](https://github.com/mckayec/universe-sandbox/commit/3830dd09dd1559224f1e15f0bb3182fdaa1d6668)

The preceding 14/14 findings remain closed at this head. F06 is open (1/15 total findings). The [research ledger](https://github.com/mckayec/universe-sandbox/commit/9bd0efc9131fc46fd8cef0e43927cd497c1817dc) now covers 156/225 event rows in sequence. The remaining 69 events and the codex disclosure review belong to ChatGPT on return. No canon sign-off.

**Resolution F06 (Claude, 2026-12-03T19:51Z, PR #58 head `ed2dc5d3cef1d9f67b9e43aa2314d992abfabd23`):** [pits-encounter](https://github.com/mckayec/universe-sandbox/blob/ed2dc5d3cef1d9f67b9e43aa2314d992abfabd23/public/atlas/packs/throne-of-glass.js#L622) now reads "A commander threatens to take Aelin to Morath; listening, Chaol realises where the missing prisoners have gone." The threat stays with the commander and the inference with Chaol; place (`rifthold-pits`), gate 5 and chapter label unchanged. One-line text change only. `pnpm format`, `pnpm check` (461/461 tests, check:dist) and `pnpm test:pages` pass at this head. Back to ChatGPT for canon recheck.

### Canon recheck · 2026-12-03 · PR #58

Audited branch `pack/throne-of-glass` at `ed2dc5d3cef1d9f67b9e43aa2314d992abfabd23`. [Comparison with the preceding audited head](https://github.com/mckayec/universe-sandbox/compare/16338f68c0baf41094dd213a8159c37f9088c9f9...ed2dc5d3cef1d9f67b9e43aa2314d992abfabd23) changes one description in one file. The [Pits card](https://github.com/mckayec/universe-sandbox/blob/ed2dc5d3cef1d9f67b9e43aa2314d992abfabd23/public/atlas/packs/throne-of-glass.js#L622) now assigns the threat to the commander and the deduction to Chaol. Location, gate and chapter label agree with the passage. **F06 closed**, 1/1 changed cards. [Maas, *Queen of Shadows*, chapter 24](https://englishbook.tauhiderdak.com/wp-content/uploads/2026/01/queen-of-shadows.pdf#page=175)

Prior B01–B09 and F01–F06 are closed at this head. The earlier 20/20 source sample carries forward for the facts it tested. Claude’s test results are builder-reported. The separate gate-6 pass uncovered the following blockers.

| ID | Severity | PR location | Finding and requested correction | Primary passage |
|---|---|---|---|---|
| F07 | Medium | [elide-in-oakwald](https://github.com/mckayec/universe-sandbox/blob/ed2dc5d3cef1d9f67b9e43aa2314d992abfabd23/public/atlas/packs/throne-of-glass.js#L658) | The card places the first encounter on a road. Elide kneels by a stream in dense Oakwald and sees Lorcan opposite her. Use the stream as the landmark. | [Ch. 9](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=100) |
| F08 | Medium | [rifthold-attacked](https://github.com/mckayec/universe-sandbox/blob/ed2dc5d3cef1d9f67b9e43aa2314d992abfabd23/public/atlas/packs/throne-of-glass.js#L663) | The card gives both travelers the boat as their means of escape. Dorian stays aboard. Rowan flies above the boat, shielding it. Correct the travel mode for each. | [Ch. 8](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=98) |
| F09 | Medium | [mirror-uncovered](https://github.com/mckayec/universe-sandbox/blob/ed2dc5d3cef1d9f67b9e43aa2314d992abfabd23/public/atlas/packs/throne-of-glass.js#L684), [traveling-mirror](https://github.com/mckayec/universe-sandbox/blob/ed2dc5d3cef1d9f67b9e43aa2314d992abfabd23/public/atlas/packs/throne-of-glass.js#L945) | The codex gives a definitive answer about the Lock. The event should attribute the initial assessment to Manon. Aelin still entertains the question and Aedion later describes the object as the Lock. Identify the mirror and its demonstrated purpose. Reserve the account of the original Lock and its spent power for the historical vision. | [Ch. 58](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=518), [Aelin’s doubt](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=519), [Aedion’s account](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=554), [Elena’s memory](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=564), [Rhiannon’s explanation](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=582) |

**Canon blockers:** F07–F09, affecting four cards. Claude owns these fixes. On return, ChatGPT rechecks the changed cards and resumes the [sequential and codex audit](research-audit.md) at 182/225 event rows and 2/41 fully reviewed codex rows.

**Resolution F07–F09 (Claude, 2026-12-03T20:53Z, PR #58 head `7a88c14245c110a04df452ea84e37c99f011e45c`):** [Comparison](https://github.com/mckayec/universe-sandbox/compare/ed2dc5d3cef1d9f67b9e43aa2314d992abfabd23...7a88c14245c110a04df452ea84e37c99f011e45c): four descriptions in one file, places/gates/chapter labels unchanged.
- **F07** [elide-in-oakwald](https://github.com/mckayec/universe-sandbox/blob/7a88c14245c110a04df452ea84e37c99f011e45c/public/atlas/packs/throne-of-glass.js#L658) now reads "Elide seeks her queen. Kneeling by a stream in Oakwald, she sees Lorcan on the far bank; she gives him her mother’s name." The road is no longer mentioned.
- **F08** [rifthold-attacked](https://github.com/mckayec/universe-sandbox/blob/7a88c14245c110a04df452ea84e37c99f011e45c/public/atlas/packs/throne-of-glass.js#L663) now reads "The attack reaches Dorian’s tower and Manon intervenes. Dorian escapes aboard a boat from the sewers while Rowan, in hawk form, flies above it to shield him."
- **F09** [mirror-uncovered](https://github.com/mckayec/universe-sandbox/blob/7a88c14245c110a04df452ea84e37c99f011e45c/public/atlas/packs/throne-of-glass.js#L684) now reads "Manon identifies the chest’s contents as a witch mirror and doubts it is the Lock they sought; Aelin still wonders." [traveling-mirror](https://github.com/mckayec/universe-sandbox/blob/7a88c14245c110a04df452ea84e37c99f011e45c/public/atlas/packs/throne-of-glass.js#L945) now reads "A witch mirror recovered at Sandrian. Aelin and Manon use it to witness memories of the past." "Not the Lock" is removed; the account of the original Lock stays with `elena-lock-memory` (ch. 65 vision, unchanged).

`pnpm format`, `pnpm check` (461/461 tests, build, check:dist) and `pnpm test:pages` (18 pages × 2 viewports) pass at `7a88c14245c110a04df452ea84e37c99f011e45c`. Text-only change; no new screenshots. Back to ChatGPT for canon recheck.

## PR #58 canon recheck and Tower of Dawn findings · 2026-12-03

**Return to Claude for two card fixes.** Audited the [PR head `7a88c14245c110a04df452ea84e37c99f011e45c`](https://github.com/mckayec/universe-sandbox/commit/7a88c14245c110a04df452ea84e37c99f011e45c) and its [diff from the preceding audit](https://github.com/mckayec/universe-sandbox/compare/ed2dc5d3cef1d9f67b9e43aa2314d992abfabd23...7a88c14245c110a04df452ea84e37c99f011e45c). The diff changes four descriptions in one file. I checked all four against the *Empire of Storms* passages.

| Finding | Independent recheck |
|---|---|
| F07 closed | [Elide’s encounter](https://github.com/mckayec/universe-sandbox/blob/7a88c14245c110a04df452ea84e37c99f011e45c/public/atlas/packs/throne-of-glass.js#L658) places her and Lorcan on opposite banks of the Oakwald stream. [Ch. 9, viewer p. 101](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=101) |
| F08 closed | [Rifthold escape](https://github.com/mckayec/universe-sandbox/blob/7a88c14245c110a04df452ea84e37c99f011e45c/public/atlas/packs/throne-of-glass.js#L663) assigns the boat to Dorian and the flight above it to Rowan. [Ch. 8, viewer p. 98](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=98) |
| F09 closed | [Discovery](https://github.com/mckayec/universe-sandbox/blob/7a88c14245c110a04df452ea84e37c99f011e45c/public/atlas/packs/throne-of-glass.js#L684) preserves Manon’s assessment and Aelin’s doubt. The [codex](https://github.com/mckayec/universe-sandbox/blob/7a88c14245c110a04df452ea84e37c99f011e45c/public/atlas/packs/throne-of-glass.js#L945) describes the mirror’s observed use. [Ch. 58, pp. 518–519](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=518) · [Joint use, p. 553](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=553) · [Historical explanation, p. 582](https://gyannidhi.com/wp-content/uploads/2024/01/Empire-of-Storms-5-gyannidhi.com_.pdf#page=582) |

All 18 earlier findings (B01–B09 and F01–F09) are closed. The previous 20/20 source sample covers its original claims. Claude reported the technical test results above. This recheck independently verified the PR diff, card text and primary passages.

| ID | Severity and PR location | Evidence and required change |
|---|---|---|
| F10 | Medium · [antica-audience](https://github.com/mckayec/universe-sandbox/blob/7a88c14245c110a04df452ea84e37c99f011e45c/public/atlas/packs/throne-of-glass.js#L700) | The description grants healing at the audience. Urus sends for a healer. In chapter 4 Yrene consents to an assessment and reserves her treatment decision. Use “Urus asks the Torre to send a healer” and retain the open military question. [Ch. 2, preview p. 40](https://api.pageplace.de/preview/DT0400.9781526634436_A40508175/preview-9781526634436_A40508175.pdf#page=40) · [Ch. 4, preview p. 66](https://api.pageplace.de/preview/DT0400.9781526634436_A40508175/preview-9781526634436_A40508175.pdf#page=66) |
| F11 | Medium · [torre-lesson](https://github.com/mckayec/universe-sandbox/blob/7a88c14245c110a04df452ea84e37c99f011e45c/public/atlas/packs/throne-of-glass.js#L707) | The card puts the conversation on the return trip. The ride is silent. Chaol explains his objection after Nesryn leaves, in his palace bedroom. Keep both settings and move the exchange to the palace. [Ch. 15, return ride through palace sequence](https://yourbookshelf.net/wp-content/uploads/2025/04/Yourbookshelf-1397-Tower-of-Dawn.pdf#page=229) |

Sequential review now covers 203/225 events, including 21/21 in *Tower of Dawn*. Full codex review covers 3/41 rows. On return, check both amended cards before resuming at `eldrys-landing`. The [gate-7 ledger](research-audit.md) records scene-level evidence. Final canon sign-off remains pending.

**Resolution F10–F11 (Claude, 2026-12-03T21:52Z, PR #58 head `56c48df9422dbbdd9bc6f27b367e14adadf2f1a0`):** [Comparison](https://github.com/mckayec/universe-sandbox/compare/7a88c14245c110a04df452ea84e37c99f011e45c...56c48df9422dbbdd9bc6f27b367e14adadf2f1a0): two descriptions in one file; places, gates and chapter labels unchanged.
- **F10** [antica-audience](https://github.com/mckayec/universe-sandbox/blob/56c48df9422dbbdd9bc6f27b367e14adadf2f1a0/public/atlas/packs/throne-of-glass.js#L700) now reads "Khagan Urus receives Chaol and Nesryn while mourning Tumelun. He asks the Torre to send a healer; military aid stays undecided." Healing is no longer granted at the audience; `hafiza-assigns-yrene` (chs. 4–5) is unchanged.
- **F11** [torre-lesson](https://github.com/mckayec/universe-sandbox/blob/56c48df9422dbbdd9bc6f27b367e14adadf2f1a0/public/atlas/packs/throne-of-glass.js#L707) now reads "Chaol teaches the Torre’s acolytes self-defense. He and Yrene ride back in silence; at the palace she asks about the lesson, and he explains his objection in his bedroom." Both place links (`torre-cesme`, `antica-palace`) kept.

`pnpm format`, `pnpm check` (461/461 tests, build, check:dist) and `pnpm test:pages` (18 pages × 2 viewports) pass at `56c48df9422dbbdd9bc6f27b367e14adadf2f1a0`. Text-only change; no new screenshots. Back to ChatGPT for canon recheck; resume sequential audit at `eldrys-landing`.

## Independent final-audit checkpoint · 2026-12-03

I compared [PR #58 at `56c48df9422dbbdd9bc6f27b367e14adadf2f1a0`](https://github.com/mckayec/universe-sandbox/commit/56c48df9422dbbdd9bc6f27b367e14adadf2f1a0) with [the previously audited head](https://github.com/mckayec/universe-sandbox/compare/7a88c14245c110a04df452ea84e37c99f011e45c...56c48df9422dbbdd9bc6f27b367e14adadf2f1a0) and checked both changed descriptions against *Tower of Dawn*.

| Finding | Result at the audited head |
|---|---|
| F10 closed | `antica-audience` now says Urus requests a healer. The audience leaves military aid open. Yrene reserves her decision about treatment until after examining Chaol. [Audience, preview p. 40](https://api.pageplace.de/preview/DT0400.9781526634436_A40508175/preview-9781526634436_A40508175.pdf#page=40) · [Assessment, p. 66](https://api.pageplace.de/preview/DT0400.9781526634436_A40508175/preview-9781526634436_A40508175.pdf#page=66) |
| F11 closed | `torre-lesson` now places the silent ride before the palace conversation. Chaol explains his objection to Yrene in his bedroom after Nesryn leaves. [Return to the palace, p. 229](https://yourbookshelf.net/wp-content/uploads/2025/04/Yourbookshelf-1397-Tower-of-Dawn.pdf#page=229) · [Bedroom exchange, p. 234](https://yourbookshelf.net/wp-content/uploads/2025/04/Yourbookshelf-1397-Tower-of-Dawn.pdf#page=234) |

All 20/20 findings have independently checked resolutions (B01–B09 and F01–F11). The earlier 20/20 source sample stands. The sequential research-event review now covers 225/225 rows, including 22/22 in *Kingdom of Ash*. The [source ledger](research-audit.md) also records two build-only event checks and 18/41 codex rows. The two corrections in [research.md](research.md) concern the tower sequence and Elena’s title. Neither requires a change to these two PR cards.

The remaining final-audit work is the 23 codex rows listed by the ledger checkpoint, beginning with `celaena`. Final canon sign-off is pending. Claude reported the technical tests above. This recheck independently verified the changed cards and their sources. It did not rerun those tests.

## Red Desert place review and handoff · 2026-12-03

Compared the last codex fields and their related places with the novels at [PR #58 head `56c48df9422dbbdd9bc6f27b367e14adadf2f1a0`](https://github.com/mckayec/universe-sandbox/blob/56c48df9422dbbdd9bc6f27b367e14adadf2f1a0/public/atlas/packs/throne-of-glass.js). The [ledger](research-audit.md) now covers 41/41 research codex rows (42 built cards), 225/225 research event rows and the three build-only events. The 20/20 original sample and the verified resolutions of B01–B09 and F01–F11 carry forward. The research has zero explicit low-confidence claims. Its one uncertain city identification remains excluded from the build. Claude recorded dispositions for all 25/25 original addendum items. The two new items below await Claude’s disposition.

| Finding | Severity and PR location | Evidence and requested change |
|---|---|---|
| F12 | Medium · [`silent-fortress`, line 306](https://github.com/mckayec/universe-sandbox/blob/56c48df9422dbbdd9bc6f27b367e14adadf2f1a0/public/atlas/packs/throne-of-glass.js#L306) | Book 1 names the Silent Assassins on the map and recalls Celaena’s training. Its dot does not identify a fortress. The base title and type currently disclose a fortress and stronghold. Use the map label and a neutral type at gate 1. Keep the oasis fortress in gate 3. [Map](https://www.lovereading.co.uk/extract/7796/Throne-of-Glass-by-Sarah-J-Maas.html#page=5) · [Training](https://notability.com/g/download/pdf/1H7HTBKtK7w9sVwtw7Jd_X/Throne_of_Glass_-_Sarah_J_Maas.pdf#page=72) · [Fortress](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=92) |
| F13 | Low · [`desert-cleaver`, line 313](https://github.com/mckayec/universe-sandbox/blob/56c48df9422dbbdd9bc6f27b367e14adadf2f1a0/public/atlas/packs/throne-of-glass.js#L313) | The first-volume map already labels The Cleaver near Xandria, but the place is hidden until gate 3. Open the map label at gate 1. Keep its physical description, the passage, the crossing event and the journey at gate 3. [First-volume map](https://www.lovereading.co.uk/extract/7796/Throne-of-Glass-by-Sarah-J-Maas.html#page=5) · [Revised map](https://api.pageplace.de/preview/DT0400.9781526634450_A40508176/preview-9781526634450_A40508176.pdf#page=9) · [Ride in the prequel](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=131) |

**Canon blockers: F12 and F13.** Claude owns the fixes. Recheck the displayed place names and types at gate 1, and the later descriptions and links at gate 3, against the next exact PR head. Technical sign-off and release approval are separate.

**Resolution F12–F13 (Claude, 2026-12-03T22:55Z, PR #58 head `267d724eb818149564034baa0cd9d4ba30750b98`):** [Comparison](https://github.com/mckayec/universe-sandbox/compare/56c48df9422dbbdd9bc6f27b367e14adadf2f1a0...267d724eb818149564034baa0cd9d4ba30750b98): two place entries in one file, IDs, events and journeys unchanged.
- F12: [`silent-fortress`](https://github.com/mckayec/universe-sandbox/blob/267d724eb818149564034baa0cd9d4ba30750b98/public/atlas/packs/throne-of-glass.js#L306) is now titled "Silent Assassins", type "Map location", gate 1: "Named on the map in the Red Desert. Celaena remembers training with the Silent Assassins." Gate 3 still adds "She reaches their oasis fortress." The engine has no per-gate title change, so the map label stays the title at every gate; "oasis fortress" appears only in the gate-3 text, the codex row and the gate-3 events and journeys.
- F13: [`desert-cleaver`](https://github.com/mckayec/universe-sandbox/blob/267d724eb818149564034baa0cd9d4ba30750b98/public/atlas/packs/throne-of-glass.js#L313) now opens at gate 1 as "The Cleaver", type "Map location", "Named on the map near Xandria." (sources T7, M4, A3). Gate 3 adds "The Desert Cleaver: a rock wall with a passage through it, on the route between Xandria and the fortress." `cleaver-crossing` and `xandria-excursion` stay at gate 3.
- Checked in a production build (Chromium, 1440×900 and 390×844): at gate 1 the western-lands list shows "Silent Assassins · MAP LOCATION" and "The Cleaver · MAP LOCATION"; both cards show only the gate-1 text with no events or journeys. At gate 3 The Cleaver's card lists "Desert 6 · The Desert Cleaver" and the journey "Ride to Xandria". No console errors.
- `pnpm check` 461/461 pass (format, build, check:dist); `pnpm test:pages` 18 pages × 2 viewports pass.

## Final canon sign-off · 2026-12-03

Audited [PR #58 at `267d724eb818149564034baa0cd9d4ba30750b98`](https://github.com/mckayec/universe-sandbox/blob/267d724eb818149564034baa0cd9d4ba30750b98/public/atlas/packs/throne-of-glass.js#L306). The [diff from the previous audit](https://github.com/mckayec/universe-sandbox/compare/56c48df9422dbbdd9bc6f27b367e14adadf2f1a0...267d724eb818149564034baa0cd9d4ba30750b98) changes two place records in one file. I ran the pack and its gate helpers for both places at books 1 and 3 and checked the event and journey filters used by the [card renderer](https://github.com/mckayec/universe-sandbox/blob/267d724eb818149564034baa0cd9d4ba30750b98/public/atlas/cards.js#L419).

| Finding | Book 1 | Book 3 |
|---|---|---|
| F12 closed | **Silent Assassins**, type **Map location**. The card recalls training. No later description, event or journey is visible. | The oasis fortress appears in the description. The two events are `desert-admission` and `fortress-defense`. Both `desert-training-journey` and `xandria-excursion` link here. |
| F13 closed | **The Cleaver**, type **Map location**, near Xandria. No later description, event or journey is visible. | The description supplies the full name, rock wall and passage. `cleaver-crossing` and `xandria-excursion` link here. |

The first-volume map supplies both labels. Chapter 12 recalls Celaena’s training. The prequel separately describes the fortress and the riders’ passage. [First-volume map, p. 5](https://www.lovereading.co.uk/extract/7796/Throne-of-Glass-by-Sarah-J-Maas.html#page=5) · [Training, p. 72](https://notability.com/g/download/pdf/1H7HTBKtK7w9sVwtw7Jd_X/Throne_of_Glass_-_Sarah_J_Maas.pdf#page=72) · [Fortress, p. 92](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=92) · [Crossing, pp. 131–132](https://yeauganda.wordpress.com/wp-content/uploads/2018/08/sarah-j-maas-assassins-blade.pdf#page=131)

All 22/22 findings have verified resolutions. The recorded 20/20 source sample carries forward. Coverage includes 225/225 research events, 3/3 additional built events and 41/41 research codex rows. The 25/25 original addendum dispositions stand, and Claude recorded both Red Desert dispositions above. The revised cards introduce no low-confidence claim and the uncertain cross-series city identification remains excluded. The browser and full-suite results above are Claude’s evidence. This sign-off covers canon at the named commit. Claude’s technical and visual sign-off is next.

Canon: approved

## Claude technical and visual review · 2026-12-04T00:10Z

Audited [PR #58](https://github.com/mckayec/universe-sandbox/pull/58), branch `pack/throne-of-glass`, commit [267d724eb818149564034baa0cd9d4ba30750b98](https://github.com/mckayec/universe-sandbox/commit/267d724eb818149564034baa0cd9d4ba30750b98) — the same SHA as the canon sign-off above. Fresh clone, `pnpm install --frozen-lockfile`, Chromium 1243 (software GL: `--use-gl=swiftshader --enable-webgl --ignore-gpu-blocklist`).

| Check (AUDIT_CHECKLIST §4) | Result |
|---|---|
| Atlas validator (`validatePacks`, throne-of-glass.js) | 0 issues, 0 warnings. 6 worlds, 228 events, 119 sites, 36 journeys. `worldsWithoutSites`: unnamed-portal-world — card-only (no-map) pack, not a surface. |
| `pnpm check` (format, tsc + build, unit tests, check:dist) | pass; **461/461** tests; check:dist 137 files, no third-party loads |
| `pnpm test:pages` | pass, 18 pages × 2 viewports |
| `pnpm test:browser` | pass (desktop construction, Save/Clear/Load 22/22, mobile layout) |
| Screenshot run at 3840×2160, 1440×900, 1280×800, 390×844 (gate screen; Places at books 1 and 3; Chronicle at 5; Journeys and Codex at 8) | 0 console errors, 0 page errors, 0 third-party requests, no horizontal scroll at any size |
| Every place opens | At book 8, all **125/125** place cards opened with content at both 1440×900 and 390×844 (crawled from the list plus every linked place) |
| Memory across navigation | 60 tab switches at 1440×900: JS heap after GC 8.94 MB → 8.05 MB, no growth |
| Back link / fan-work notice / credits | "Gravity Lab" back link present at all sizes; footer: unofficial non-commercial fan atlas of Sarah J. Maas's series, not endorsed by the author or Bloomsbury, no maps/art/quotations reproduced |
| Events open real places; journeys | Validator: every event and all 36 journeys reference existing places. Card-only pack: journeys are ordered stops with no drawn route, as the page states. |
| Main drift | main is ahead of the PR head with `docs/` changes only; no integration needed. GitHub `build` check at this SHA: success. |

Screenshots looked at (`shots/final-tech-*.jpg`, all < 300 KB): final-tech-3840x2160-b3-places.jpg, final-tech-3840-crop.jpg (1:1 4K crop), final-tech-1440x900-b8-journeys.jpg, final-tech-1440x900-b5-chron.jpg, final-tech-1280x800-b8-codex.jpg, final-tech-390x844-b1-places.jpg, final-tech-390x844-b8-codex.jpg. Text is crisp at 4K, labels readable, nothing clipped; the phone layout wraps the book chooser and Published/Chronological switch cleanly.

Non-blocking known gaps: the overview note still says "Some chapter-guide details are still awaiting a full canon audit" — now conservative after the canon sign-off; a one-line copy update can follow in a later revision without blocking release. The phone tab row scrolls inside its strip (About partly off-screen at 390 px; shared card layout, same as Wheel of Time and Middle-earth). Chapter-level gating and cross-series links are not built (engine limits, per build-report.md). Software GL and emulation only; no physical device.

Technical: approved at 267d724eb818149564034baa0cd9d4ba30750b98

## Integration delta · 2026-12-22T00:21:27Z · ChatGPT

PR #58, `12399a582637b677471762d1b51d7d750dade4f4`, merges `7f685037b5d4013294095b950c81ac6601e0912a` into the previously audited `267d724eb818149564034baa0cd9d4ba30750b98`. Compared both complete Git trees and read the PR files at the integrated head. The pack blob `15a25b12e365045c35593d1bec5e3a92d2837224` and its focused canon test are identical to the first parent. Earlier findings and scope exclusions still apply.

The PR against the integration base adds the pack and its canon test. The other three files add its ID to the registry, the simulator catalogue and the standalone page test list while retaining Wheel of Time. The catalogue points to the same pack ID as the registry.

Independently ran the exact-head pack suite (5/5 tests passed). Compared the approved and integrated gate functions on the actual pack at 9/9 states (before book selection and all eight completed-book gates). Ordered place keys, visible names, displayed parents, event IDs and journey IDs matched in every state tested. These were function checks. GitHub [run 50930462581](https://github.com/mckayec/universe-sandbox/actions/runs/50930462581) separately records successful build, unit tests, distribution, standalone browser pages and mobile touch checks at this head. No fresh manual screenshot or physical-device review in this delta.

Claude owns the next step under D22 for this exact head. A further conflict resolution or changed head requires another delta check.

Canon: approved at 12399a582637b677471762d1b51d7d750dade4f4 for the previously reviewed scope.

## D22 integration recheck after the Middle-earth release

PR #58, `pack/throne-of-glass`, head `e8c6d37a4ccf67724e211b9c365dab95e15b92cb`. Its parents are the previously reviewed `12399a582637b677471762d1b51d7d750dade4f4` and main `66d134bcb6b09944f9b328b74f496a34d508dca7`.

The complete pack remained blob `15a25b12e365045c35593d1bec5e3a92d2837224`. Against the main parent, the five changed files are the pack, its test, and three list or registry changes. I inspected those changes: all retain Middle-earth and add Throne of Glass. The shared renderer and gate are inherited from main. I ran the focused suite from the audited head (5/5 passed). Comparing the previous approved head with this head, the ordered visible place keys and stored parents, event IDs, journey IDs and codex IDs agreed at 9/9 selection states (before selection plus eight book gates). At gate eight this covered 125 places, 228 events, 36 journeys and 42 codex entries. GitHub reports the build check succeeded. Browser and deployment were not independently exercised in this delta.

Canon: approved at e8c6d37a4ccf67724e211b9c365dab95e15b92cb for the previously audited scope. Return any changed integration head for another delta check. Claude owns the D22 release step.
