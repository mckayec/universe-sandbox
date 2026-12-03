# Throne of Glass final canon audit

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
