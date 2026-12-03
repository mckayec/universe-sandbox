# The Wheel of Time — research review (Claude)

Reviewed inputs, exact revisions:

- `research.md` at `cfd5cefe90f61fc9bbeb72dc03e004f354d0855a`; `sources.md` at `3a833e87a8b3d492f33705962cd6091e8cb1ca93`.
- `eye-of-the-world-intake.md`: initial intake commit `7f6e264c1df10c1162bd5cb258f09b1707e08bf2` (as linked from status.md and S2). The revision on main at pickup was read in full. IDs WOT-EOTW-01..10 are carried below.
- `research-addendum.md` (applies to cfd5cef; items A1, A2) and `research-audit.md` (WSA-1..WSA-4), as on main at pickup.

Build branch: `pack/wheel-of-time`. The exact head SHA is in build-report.md.

## 1. Template and engine fit (AUDIT_CHECKLIST §2)

- **Template.** Every place has an ID, name, type, relative placement and `first` (1/1). Every event has a book/chapter, place and participants. The one journey has resolvable endpoints. The §6 records each have a reader gate and a locator. No missing `first:` values.
- **Contradictions.** None blocking.
  - The research coverage table put the checked passages in the Exclusions column. WSA-1 corrects this, and I followed the correction.
  - The rider had a binary seen/identified gate. Addendum §6 makes it three states (1/1, 1/6, 1/8), and I built all three.
  - Elsbet vs Alsbet: see §3.
- **Unclear positions.** Positions are relative statements only. Mountains of Mist and the Sand Hills are not stated to lie inside the Two Rivers: the wind passes from them into it. I therefore built them as top-level entries beside the Two Rivers, not as children of it. The Winespring Inn is nested under Emond's Field with no position inside the village.
- **What the engine couldn't show, and what I added.**
  - The card layout gated by whole books only, so a single-book pack could not show chapter gates. I added generic chapter-level progress:
    - `gate.js` gained `chapters`, `gatePos`, `itemGate`, `parseProgress`, `progressToken` and `bookStarted`. A book declares `books[b].chapters`, and records carry `ch`.
    - `cards.js` gained a chapter picker in the header and the chooser, chapter-aware places, events, journeys, codex and links, and opt-in codex tabs (`optin`) whose entries are neither listed nor counted until the reader asks.
    - Packs without `chapters` behave exactly as before.
  - The card layout has no search box and no graph or edge view. Connections are therefore gated codex records ("Connections" tab), and place-to-event and place-to-journey links act as the map edges. A force-directed relationship graph is deferred (see WOT-EOTW-04).
- **Questions for ChatGPT.** Q1: what does Lan identify the rider as at 1/8? research.md records only that he identifies it. The build shows "Lan identifies the rider" without a name and says why. If the addendum supplies the term with a locator, it can be added at the 1/8 gate.

## 2. Intake acceptance ledger: dispositions

| ID | Disposition | Detail |
|---|---|---|
| WOT-EOTW-01 | **Implemented** (Great Hunt preview **excluded**) | The pack has one book (book 1, 53 chapters). Narrative records are chapter-gated. The four glossary records are a separate opt-in tab gated to "finished the book". "Ravens" carries an edition flag in About (legend "Edition") and in the source note: edition-specific, not used. The Great Hunt preview is book-2 material and is excluded. No record or book 2 entry exists, so nothing inherits a book-1 gate. Follow-up: a book 2 entry with its own sources when The Great Hunt is researched. |
| WOT-EOTW-02 | **Implemented in part; rest deferred** | Built from research §6: "The One Power" tab has *Saidin and saidar* (1/12, Moiraine's explanation, era/speaker shown) and *Egwene's lesson* (1/12, risk of learning alone; ordinary stone, no angreal). The glossary tab has *Five Powers* and *Angreal*. There are no numbers, costs or recipes. Deferred: the glossary entries "channel" and "gentling", because research.md records that they were checked but gives no content to build from. Follow-up: ChatGPT supplies (C) paraphrases with locators. |
| WOT-EOTW-03 | **Implemented** | A separate "Wolves" tab, not under the One Power. It holds *Elyas and the wolves* (1/23: wolves recognized the link first, he cannot teach it, it is not the One Power, Perrin shares it) and *Perrin senses Burn* (1/23, felt impression). It has no dialogue, cost or summon. |
| WOT-EOTW-04 | **Implemented (bounded); graph view deferred** | Connections tab: *Rand and the rider: seen* (1/1, observation), *The rider with Trollocs* (1/6, association), *Lan identifies the rider* (1/8, identification) and *Rand's conclusion* (1/52, belief). Each shows its evidence type, chapter locator and source. Deferred: an exhaustive character/affiliation graph, because the research has no inventory (intake Known gap 1). |
| WOT-EOTW-05 | **Implemented (key only)** | Opt-in glossary *Calendar key*: AB, FY, FF and NE with provenance and the disputed-records caveat, plus an explicit "no conversions" note. No timeline dates; the Chronicle states it gives no days or durations. Deferred: a dated timeline, because no dated events are in the research. |
| WOT-EOTW-06 | **Implemented** | A "Stories" tab with Lenn, Salya, Anla, Mosk, Alsbet and Materese (1/4), labelled as literary references told inside the book, with no real-world identifications and no cross-universe travel. Elsbet is only an alias (`aka`) on Alsbet, with a spelling note. There is no second record. |
| WOT-EOTW-07 | **Implemented** | A "Finds at the Eye" tab: *Horn of Valere* (Lan identifies it, Nynaeve describes its legendary purpose, recovery ≠ demonstrated power), *Dragon banner* (Moiraine: Lews Therin's banner) and *Broken seal* (Moiraine: fragments are a seal). All three are at 1/52. Later uses are deferred to later-book research. |
| WOT-EOTW-08 | **Implemented** | *Rand's conclusion* (1/52) is shown as his belief. The glossary *Ba'alzamon (glossary)* is a separate record (post-book, opt-in) that states the identification as believed. Later books are not used. |
| WOT-EOTW-09 | **Implemented and tested** | `tests/atlas-chapter-gates.mjs` (`pnpm test:chapters`) checks each reveal (1/6, 1/8, 1/12, 1/23, 1/52, finished-book glossary) one chapter before and at the reveal, then the downgrade, plus 8→6→1. It covers listed text, every place card, the Chronicle, Journeys, every Reference tab (tab names and "more" notes, the layout's only counts), title/aria-label attributes, the page title and the hash, and direct links. A mutation run (moving the 1/8 record to 1/7, and an angreal gate) made it fail as expected. There is no search box in this layout, so search is N/A. Unit tests: `tests/atlas-wheel-of-time.test.ts`. |
| WOT-EOTW-10 | **Implemented (bounded)** | Records feed the world-only card atlas: Places (8), Chronicle (3), Journeys (1), Reference (Connections, One Power, Wolves, Stories, Finds, Glossary). The geometry is schematic and relative, with no coordinates, durations or astronomy. The per-ID component map is in build-report.md. |

## 3. Research-addendum and audit items

| Item | Disposition |
|---|---|
| Addendum §1 / WSA-1 (coverage column) | Accepted; the pack's coverage note lists chapters 4, 6, 8, 12, 23 and 52 as selected passages. |
| Addendum §2 (keep relative geography) | Implemented: relative `facts`/notes only. |
| Addendum §3 / WSA-2 `winespring-inn` | Implemented: a site nested under Emond's Field, 1/1, with no position inside the village. |
| Addendum §4 / WSA-3 `rider-passes-with-trollocs` | Implemented: an event at 1/6 on the Quarry Road, plus the Connections record *The rider with Trollocs*. The rider is still unidentified. |
| Addendum §5 (journey purpose) | Implemented: the journey text names the delivery purpose. The arrival event notes that unloading is not an event. |
| Addendum §6 (three rider states, downgrade 8→6→1) | Implemented and tested. |
| Addendum §7 / WSA-4 (Alsbet/Elsbet) | Implemented as one record with alias; unresolved spelling stated. |
| A1, A2 sources | A1 is cited on the 1/6 records. A2 is used only for the spelling hold; its footnotes are not used. |

## 4. Known gaps (research.md and intake)

| Gap | Disposition |
|---|---|
| Routes beyond the opening, later volumes, full character/chapter inventory (research) / full chapter inventory unfinished (intake) | **Deferred**: the pack is labelled a selective book 1 preview in the tagline, intro, coverage note, notice and gallery blurb. Follow-up: next research unit. |
| Owner's edition text unavailable (Elsbet) | **Implemented as hold**: alias only, no real-world IDs. |
| Glossary knowledge may precede story | **Implemented**: opt-in, post-book, excluded from earlier listings, counts and links (tested). |
| Precision geography and rights-holder wording | **Deferred**: schematic only. The rights credit uses the generic fan-work notice, and no publisher or rights-holder line is shown until the wording is verified. |
| Chapter-aware UI untested | **Implemented**: tested at the PR head (build-report.md). |
| Later volumes not reviewed (intake) | **Excluded**: no later-book facts used. |
| Real-world Easter-egg identifications unverified (intake) | **Excluded**: none shown. |
| Maps, distances, chronology, visual specs not audited (intake) | **Excluded**: none drawn; original schematic card UI only. |
| No implementation branch/head (intake) | **Closed by this build**: see build-report.md for branch and SHA. |
