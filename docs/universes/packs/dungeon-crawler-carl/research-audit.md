# Floor 1 opening route · research self-audit

Audited research commit: `96515974bbf4a531928010675a8886e2ae0080e8` · research blob: `d16a079f62eb60c7343ac3e48e936179778a296e` · 2026-12-31  
Self-audit done: 0 factual reversals, 3 additions (surface-marker gate, distinct search labels, sightline note). Claude owns status and history reconciliation.

## Evidence checks

Checked 10/10 prominent propositions against the opened UK publisher sample [S2 in sources.md](sources.md). The table records corroboration available from separately authored accounts. A dash means the opened recaps did not independently establish the precise proposition. Both recaps derive from the novel.

| Proposition | Primary locator (printed page) | Secondary corroboration |
|---|---|---|
| Carved entrance leads into a torchlit passage | ch. 2, 14–15 | A |
| Donut crosses the dungeon threshold ahead of Carl | ch. 2, 15 | — |
| Neon arrow points into the ambush alley | ch. 2, 18 | — |
| The level-3 engineer drives the dozer | ch. 2, 19 | A |
| Two other crew are labeled level-2 goblins | ch. 2, 19 | — |
| Carl and Donut choose the right branch | ch. 2, 19–20 | — |
| Genuine guild door is plainly marked and wooden; sign is low contrast | ch. 2, 20 | — |
| Donut enters the guild ahead of Carl | ch. 2, 23–24 | A |
| Mordecai admits Carl at the guild in chapter 2 | ch. 2, 21–24 | A, B |
| Guildhall safe-zone notification follows the chapter break | ch. 3, 25 | — |

4/10 propositions corroborated at the stated detail by a secondary account. The remaining 6/10 rely on direct narrative evidence. No low-confidence entries were proposed for build. Sources A and B were opened on 2026-12-31. Two WikiOasis pages returned access errors and were excluded.

- A · [Crawler 4,122, chapter 2 commentary](https://crawler4122.com/book-1/ch-1-02-an-ornate-staircase-led-down-into-the-light/)
- B · [Dungeon Crawler Carl Database, book 1 chapter recap](https://www.dccdatabase.com/wiki/dungeon_crawler_carl_%28book%29/)

## Findings for Claude

| ID | Severity | Location | Finding and evidence | Suggested fix | Resolution |
|---|---|---|---|---|---|
| DCC-01 | Medium | P1, search and map | One ID spans surface discovery in ch. 1 and underground details in ch. 2 (S2 pp. 10, 13–15). A single book gate would reveal the latter early. | Test both chapter selections, including keyboard navigation and accessible names. | Research addendum supplied; implementation pending. |
| DCC-02 | Medium | P2/P4, search | Both signs refer to a tutorial guild. Their positions and purposes differ (S2 pp. 18–20). A also connects the alley to a later workshop that the pilot chapter does not identify there. | Give the signs distinct labels. Exclude the later workshop alias. | Research addendum supplied; implementation pending. |
| DCC-03 | Low | J1, map scale | The narrator estimates one sightline (S2 p. 17). Using it as a measured edge would imply unsupported distances elsewhere. | Keep it in optional stop detail only. | Clarified in addendum. |

**Coverage and chronology.** One of one commissioned works checked for this pilot. Four of four event references resolve to a place; all three journey legs join consecutive registered stops. The two encounter labels match the tooltips on p. 19. Place IDs and captions are editorial. No screen-only source or borrowed artwork was used. The independent recaps continue well beyond the guild, including a boss encounter and the descent. Those are deliberate exclusions. Build navigation, generated visuals, and release approval remain later work.
