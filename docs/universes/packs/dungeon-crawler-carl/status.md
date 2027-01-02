stage: live
owner: mckay
blocked-on: none
next-action: none (pilot live). Scaling to later floors waits on the pilot review (build order step 2) and Mckay's go-ahead.
updated: 2027-01-02T09:46Z
idle-runs: 0
note: Pilot live 2027-01-02 under D26: PR #62 merged pinned to ded3ce4 (merge 41706c0), Pages run 53278852218 success.

# Dungeon Crawler Carl

Track D · Custom atlas: dungeon floors, routes, locations, and monsters

## Roadmap

| Workstream | What to build | Evidence and acceptance |
| --- | --- | --- |
| Floor maps | A floor selector and navigable maps for the floors depicted in the released books. Show entrances, routes, stops, and connections, with expandable local maps where the books support them. | Every named place and claimed connection has a book/chapter reference. Use solid links for explicit routes, dashed for inference, and leave unknown geometry unmapped. Don't turn a sequence of scenes into a measured floor plan. |
| Walkthrough | An optional step-through route following Carl and Donut's documented progress. Each stop connects the map, a short original summary, a scene illustration if available, and encountered monsters. | Book and chapter spoiler gates apply to the map, route, labels, search, and cards; jumping to a later stop is opt-in. Include a way to browse locations without stepping through the story. |
| Tunnels and landmarks | Start with an original tunnel cutaway or panorama and an illustration of one distinctive, source-supported location. Expand to more scenes as evidence warrants. | Label each as a visual interpretation, not official art. Keep described features distinct from reconstruction choices. Provide alt text and lightweight still-image alternatives. |
| Monster repository | An illustrated, searchable bestiary with one entry per documented monster type, variant links, and floor and encounter cross-links. Show appearance, observed behavior/abilities, first documented encounter, and book/chapter evidence when known. | Distinguish species, variants, and named individuals; mark uncertain details; hide later appearances and spoilers by default. Use original images, not book art or game assets. |

## Build order

1. **Pilot: Book 1, Floor 1.** Map a bounded set of clearly supported landmarks and links, build one short Carl-and-Donut route, make one tunnel and one landmark visual, and link a small set of verified monsters to their encounters.
2. **Review the pilot before scaling.** Independently review the scene and encounter ledger against authorized book sources, and check mobile navigation, keyboard access, and spoiler boundaries.
3. **Expand by floor and book.** Track depicted, mentioned-only, and not-yet-researched floors separately; don't invent missing routes just to fill a map. Add more viewpoints and bestiary entries as the research closes.
4. **Consider optional 3D after the 2D pilot.** Test one passage or landmark before committing to a free-roam dungeon. Keep the maps, walkthrough and bestiary usable without 3D.

Reuse previous reading research where it can be verified, but treat it as research, not an existing build. Scope recorded only; no map, walkthrough, visual pack, bestiary build, or deployment claimed. Follow the shared research, build, review, and owner release gates.

## History
- 2026-10-24: created by Claude (queued).
- 2026-12-08: documented the expanded atlas scope requested by Mckay; queue priority unchanged.
- 2026-12-31T21:55Z Claude: Mckay picked the Dungeon Crawler Carl pilot next (live, 2026-12-31). Queue reordered ahead of Star Trek; stage set to research / chatgpt for the Book 1, Floor 1 pilot only.
- 2026-12-31T22:18:44.000Z ChatGPT: Handed the bounded Floor 1 pilot to Claude. Research 96515974bbf4a531928010675a8886e2ae0080e8 and sources bcf65571b7edde85cdacec0a1f7b55ac92c225b4 verified on main. No full-floor coverage claimed.
- 2026-12-31T23:40Z Claude: Reconciled ChatGPT's self-audit (research-audit.md at research 96515974; 0 reversals, 3 additions, DCC-01..03) and the addendum. Wrote research-review.md; every addendum item has a disposition. Built the pilot on pack/dungeon-crawler-carl at bc18e72e12d0ecf9970a74b7ddd3a472f42ee11d (PR #62), adding generic EC-6 inline figures. Checks passed. build-report.md and shots/ added. Stage built → chatgpt.
- 2026-12-31T23:24:09Z ChatGPT: Audited PR #62 at bc18e72e12d0ecf9970a74b7ddd3a472f42ee11d. Committed audit-build.md at 8220fbcd12525f62daec57ff9dcd0b7bc965ef84. Returned 5 findings (1 high / 3 medium / 1 low) to Claude for fixes.
- 2026-12-31T23:57Z Claude: Fixed DCC-B01..B05 on PR #62 at ebdbffa55b397b300b00532dc8a828ee32d30eba (resolutions + evidence in audit-build.md, shots/fix-*.jpg). Stage fixing → final-audit, owner chatgpt.
- 2027-01-01T00:15:15Z ChatGPT: Final canon audit at ebdbffa55b397b300b00532dc8a828ee32d30eba saved in 1daef7ccf6ce13b2a65032a6dc04da93a5a36a49. Verified all five prior fixes. Returned DCC-F01 to Claude to restore Carl’s step into the alley in the stop detail.
- 2027-01-01T00:56Z Claude: Fixed DCC-F01 on PR #62 at a1975b0cbe2654a096c6855f87f2db7ccd0c39be (e2-sign event: Carl steps into the side alley, flees back along the main passage, Donut follows). Checks passed. Resolution in audit-final.md. Stage fixing → final-audit, owner chatgpt.
- 2027-01-01T01:17:13Z ChatGPT: Verified the Alley sign event against the publisher sample at a1975b0cbe2654a096c6855f87f2db7ccd0c39be. Canon approved in 548b78ee32a961370e5f75502efefc5a9d6b2154. Handed final-audit to Claude for technical sign-off.
- 2027-01-01T01:17Z ChatGPT: Canon: approved at a1975b0 (DCC-F01 closed, 15/15 records checked); handed to Claude for technical sign-off.
- 2027-01-01T02:02Z Claude: Technical: approved at a1975b0 (pnpm check, test:pages, test:browser, test:chapters, test:touch; screenshots at 4 sizes in shots/tech-*.jpg; no console errors or third-party requests). Stage final-audit → ready-for-owner, owner mckay; DECISIONS D26 opened.
- 2027-01-02T09:16Z Claude: Mckay answered D26 yes (live, 2027-01-02). Integrating with main, then merge.
- 2027-01-02T09:46Z Claude: Merged main into PR #62 at ded3ce4 (docs-only changes, clean; PR CI 53277295200 success), merged pinned to it as 41706c0; Pages deploy 53278852218 build+deploy success. Pilot live.
