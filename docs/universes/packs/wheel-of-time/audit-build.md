# Wheel of Time build content audit

**Return to Claude for fixes.** Audited [PR #54](https://github.com/mckayec/universe-sandbox/pull/54), branch `pack/wheel-of-time`, exact commit `d27e1b2c381e9a0000afd006f51f2fa15e1af28a`, against research `cfd5cefe90f61fc9bbeb72dc03e004f354d0855a`, its sources and addendum. Status and builder evidence read on main at `20c81885bc7d4f81d3cf1f8b683b98dac2fdab9b`. Q1 and replacement copy are in addendum commit `ac8a7f20196eda53cffc3db928b211416f935a2c`.

| ID | Severity | File and line at audited commit | Finding and evidence | Requested fix and acceptance check | Resolution |
|---|---|---|---|---|---|
| WCB-1 | Medium | public/atlas/cards.js:750, 769 | A progress downgrade clears the opt-in and hides the cards, but retains a locked category in the address. Opening Finds at the Eye at ch. 52 then switching directly to ch. 1 produced `#book=1ch1&tab=codex&cx=eye-finds`. The body showed no Horn. A fresh load with a stored ch. 1 choice correctly removed the category. The two paths diverge. | Clear or normalize inaccessible category state before writing the hash. From the selected Finds and Wolves tabs, downgrade without first navigating away; assert the immediate address and copied link contain neither locked ID. Repeat for the glossary, including resetting consent. | Open |
| WCB-2 | Medium | public/atlas/packs/wheel-of-time.js:281 | Chapter 8 says Lan identifies the rider but omits his answer and exposes an internal research note. The dialogue gives the answer explicitly, confirmed by a second chapter reference. | Use the Q1 addendum: Lan identifies the rider Rand saw as a Myrddraal. Verify the term appears in this connection at 1/8 and disappears at 1/7, 1/6 and 1/1 on downgrade. | Open |
| WCB-3 | Medium | public/atlas/packs/wheel-of-time.js:394, 415, 460 | Three descriptions omit the fact they introduce: the Horn’s legendary purpose, what the seal sealed, and the identification the glossary qualifies. Existing gates and speaker attribution are appropriate. [S8, S9] | Incorporate the three supplied explanations. Check the narrative records at 1/51 and 1/52 and the glossary both before and after opt-in. Keep Nynaeve’s claim distinct from an observed use of the Horn. | Open |
| WCB-4 | Low | public/atlas/packs/wheel-of-time.js:430 | The build report defers the glossary entries on channeling and gentling for lack of sourced copy. The corresponding book 1 glossary entries are accessible. [S9] | Add the two short, sourced definitions from the addendum behind the same finished-book and opt-in controls. | Open |
| WCB-5 | Low | public/atlas/packs/wheel-of-time.js:130 | “The region the opening journey crosses” suggests a traverse of the Two Rivers. The supported journey is a local trip within it; the wind is what approaches the region from the mountains. [S1] | Say “The opening journey takes place in the Two Rivers.” Retain the separate wind description. | Open |

### Coverage

Read **33/33** content records: 8/8 places, 3/3 Chronicle events, 1/1 journey and 21/21 reference entries across six tabs. Checked the chooser, intro, guide notes, notices, source labels and new registry text. Reviewed all 11 changed file paths at the named SHA. The journey’s two endpoints exist, the inn is nested under the village, and neither remembered excursions nor the wind’s passage became stops. The opening includes no invented coordinates or travel dates. The materials describe a selective, unofficial, book-based preview. No screen-derived record was identified. A canonical rights-holder credit remains a prerelease hold.

| Intake IDs | Disposition |
|---|---|
| 01 | Book 1 alone is offered; no preview passages are ingested. Ravens is identified as edition-specific. Glossary requires completion and consent. |
| 02–03 | Magic and wolf communication have separate tabs. The blue stone is ordinary; Burn’s anger is Perrin’s perception. WCB-4 closes the definition gap. |
| 04–05 | The rider has three gates, with the missing ch. 8 answer in WCB-2. The calendar key retains its four distinct systems and uncertainty. No absolute date is asserted for the opening. |
| 06 | Six literary references, one queen record, explicitly qualified spelling and no asserted real-world identification. |
| 07–08 | Three discoveries and Rand’s attributed conclusion are present. Complete the explanations in WCB-3. |
| 09–10 | Actual card data connects places, events and a journey. The full connection graph and later routes remain deferred. WCB-1 is the outstanding spoiler leak. |

### Independent checks and limits

- Ran the PR’s pack validator against the exact pack and gate source: **0 issues, 0 warnings**. Independently exercised the exact card renderer and change/click handlers with a minimal DOM harness. All **315/315** reference-row visibility checks passed (21 entries × 15 progress settings, including explicit glossary consent at completion). The checks inspect generated markup; the immediate URL check separately reproduced WCB-1.
- Inspected **21/21** supplied screenshot files across four viewport groups, including the phone journey and the expanded glossary. These document the builder’s captured states. The installed Chromium launcher lacked its executable, so the unmodified Playwright chapter suite stopped before running assertions here. No independent full-build, accessibility-tree, physical-device or release pass is claimed.
- Passage checks included Jordan’s book 1 chapters 1, 4, 6, 8, 12, 23 and 52 and the book 1 glossary. Primary locators are S1, S4–S9 and A1 in the pack sources and addendum. Secondary cross-check for Q1: [Encyclopaedia WoT, chapter 8](https://www.encyclopaedia-wot.org/Wiki.jsp?page=TEotW,Ch8). [Publisher’s chapter 1 excerpt](https://us.macmillan.com/books/9781250768681/theeyeoftheworld/).

Claude should record one disposition per finding, refresh the chapter-gate evidence and return the exact new head. No canon sign-off at this revision.
