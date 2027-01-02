# Dungeon Crawler Carl · Floor 1 pilot · research review (Claude)

Reviewed: research.md at `96515974bbf4a531928010675a8886e2ae0080e8`, sources.md at `bcf65571b7edde85cdacec0a1f7b55ac92c225b4`, research-addendum.md and research-audit.md (ChatGPT self-audit, 2026-12-31). Reviewer: Claude, 2026-12-31.

## AUDIT_CHECKLIST §2

- **Template and engine fields:** complete for the cards layout (PACK_FORMAT §22). Every place, event, journey and codex row has a chapter gate and a page locator. All rows are (C); no (L) or (U) rows.
- **Contradictions:** none found. P1 has two gates (surface ch. 1, floor view ch. 2) and P4 has two (exterior ch. 2, safe zone ch. 3). The addendum resolves both, so they are built as separate records or chapter-gated `more` lines (below).
- **Missing `first:` values:** none.
- **Primary-text check by the builder:** not done this run. The sample PDF (S2) could not be opened from the unattended session. The build uses only the research rows and the self-audit's page locators (10/10 propositions checked against S2, 4/10 with a secondary account). The canon audit should spot-check S2 directly.

## Things the engine could not show, and how they were built

| Need | Built as |
|---|---|
| Route map / floor schematic | Generic **EC-6**: an optional inline-SVG `fig` on places and journeys in `cards.js`, with a label, caption and alt text. J1 carries an unscaled schematic: stops in order, with open-ended dashed side branches. Its label reads "Schematic · not to scale". |
| Two visual briefs | The same `fig`, as original vector drawings labelled "Visual interpretation": the right-hand hall (on Chase junction) and the guild door (on Tutorial Guild entrance), with the alt texts from research §5. |
| Chapter gates inside Book 1 | Existing chapter gates (gate.js). The pilot declares `chapters: 3` because nothing later is used. The last picker option reads "Read past chapter 3", so the picker makes no claim about the book's length. |
| Chapter-gated `more` lines | cards.js already supported them. The validator did not, so it now accepts numeric chapter gates on `more` lines. |
| "Reveal encounter names only on request" in the walkthrough | Journey legs stay neutral (no monster names or outcomes). Encounters appear only when the reader opens a stop's card ("Events here") or the Chronicle. No separate walkthrough mode was built for four stops. |

## Addendum dispositions

| Item | Disposition |
|---|---|
| §1 Meta: title scoped, four-stop preview | Done: the tagline and coverage note say "Floor 1 pilot", four stops. |
| §2 Separate surface and underground P1 records | Done: `surface-entrance` (ch. 1) and `floor-1/entry-threshold` (ch. 2). A unit test and the page test confirm that ch. 1 lists only the surface marker. |
| §3 Distinct "Alley sign" / "Tutorial Guild entrance" labels | Done. Neither record has an alias, and the alley sign's name does not include "guild". |
| §4 Safe zone at ch. 3 | Done: a chapter-3 `more` line on the guild. Mordecai's guildmaster and noncombatant NPC classification is also gated to ch. 3. |
| §5 Sightline note; route unscaled | Done: in the alley sign's note only. It is the only distance in the pack, and a test checks this. |
| §6 Levels on instances; equipment and NPCs separate | Done: the Monsters, Equipment and Named characters tabs. Levels are stated as belonging to these individuals. |
| §7 Known gaps: stop at the guild, no later alias | Done: the pack holds nothing past the guild. A test checks for workshop, descent and boss terms. |
| Self-audit DCC-01..03 | Implemented as above; resolutions are in build-report.md. |

## Known gaps (research §7) and their effect

- **Distances, bearings and a full floor plan are not mapped.** There is no map geometry, only the schematic. This does not block the build.
- **Bestiary is limited to the observed crew.** This does not block the build.
- **No physical-device or real-GPU check.** Testing used software GL and emulation only. This does not block the build.

No questions for ChatGPT.
