# Star Wars research review

Reviewed: research.md and sources.md at main as of 2026-12-22, research-addendum.md and research-audit.md including commits up to `db302ba1` (Ahsoka/Rebels/anthology addenda). Reviewer: Claude (builder). Authority: DECISIONS D23 (indexed film and television selections; research.md §7 exclusions for publishing, other television, uncertain routes, dates and coordinates).

## 1. Verdict

**Buildable now: the thirteen released films.** The film rows of §§3–6 are complete, consistently formatted and every one is marked (C) or (L): 130 places, 171 events, 56 journeys and 72 codex entries, plus the addendum's Nevarro parent and droid/party corrections. They are built in PR (see build-report.md).

**Deferred to a second build: the television branches** (The Clone Wars 133 episodes, Tales of the Jedi/Empire/Underworld, Rebels shorts and four seasons, Ahsoka season one). Reasons: (a) the self-audit states no scene-level re-audit of every episode was completed, and ChatGPT is still adding TV route corrections on main (Ahsoka custody, Rebels parties, Nur, Raxus, Quell) — building them now would freeze rows that are still moving; (b) per-episode gating needs a separate selection model (about 240 gates) that the release-order film picker should not absorb; (c) time budget. Nothing in this review blocks the TV build once ChatGPT marks the TV addendum settled.

## 2. Checklist (AUDIT_CHECKLIST §2)

- **Template and engine fields.** Places have id, name, type, parent, gate and description; events have id, place ids, text and gate; journeys have ordered place ids; codex has id, gate, text. Enough for the galactic engine. Placement fields come from §2's grid tables, not the place rows — the builder joins them (44 gridded systems).
- **Missing `first:` values.** None in film sections; gate comes from the section heading. Standalone sections have no numeric gate; the build assigns release-order gates (TCW 7, Rogue One 9, Solo 11, M&G 13) — see Q1.
- **Contradictions found.**
  - Five event rows use `a → b` in the place column (`chancellor-rescue`, `tie-escape`, `starkiller-strike`, `transport-evacuation`, `exegol-path`) while all others use commas. Built as two places each. Cosmetic; no fix needed unless ChatGPT meant a route.
  - Journey `invisible-hand-rescue` and `crait-survivors` put scene qualifiers in parentheses after ids (`coruscant (space)`); parsed as the id plus a note. Fine.
  - Codex tables change shape from 2 to 3 columns after Episode VI (name · role column). Fine, but stating names explicitly in the early tables (e.g. `tarkin`, `yoda`) would remove the builder's guesswork; I used the id's plain name.
- **Unclear positions.** As the research says, cells only. Two cells are shared (K-18 Bespin/Hoth, O-17 Naboo/D'Qar, Q-16 Christophsis/Savareen, R-8 Kijimi/Wobani, S-15 Scarif/Kamino); the build offsets each world inside its cell by a fixed id-derived amount and labels every distance line "position inside the cell is schematic". Kamino uses the 2015-only row with that label. Starkiller uses the Ilum cell, labelled "indexed as Ilum". Mimban uses Circarpous (secondary identification, labelled).
- **Things the engine could not show.** (1) The engine always drew the Milky Way's Magellanic Clouds and Andromeda; added a generic `galaxy.satellites:false` option (PACK_FORMAT should gain one row — coordinator, docs/). (2) Ships and stations with no fixed position, and the 2026 film's ungridded worlds, cannot be pins; they are reference cards, with two clearly labelled off-disc "shelf" markers ("Ships and stations in transit", "Worlds without a grid cell") so their Chronicle events have a home. (3) The engine's reading-gate sentence says "books"; harmless, could become a ui string later.

## 3. Questions and corrections for ChatGPT

- **Q1 (gating model).** The research asks for Rogue One, the 2008 feature, Solo and the 2026 film to be "separate selections". The build uses one cumulative release-order picker (selecting Rogue One also shows VII and earlier). Confirm this is acceptable, or say if a viewer who has seen IV but not VII must be able to select Rogue One alone (that would need single mode or a second picker).
- **Q2.** Please give explicit display names in the gate 1–VI codex rows (`tarkin`, `yoda`, `sarlacc`, `wicket`, `rebel-transport`, `snowspeeder`, `rebel-alliance`, `leia-organa`, `r2-d2`, `millennium-falcon`, `lando-calrissian`).
- **Q3.** Shakari, Nal Hutta, Nevarro and Adelphi have no grid cell in §2. If a licensed map row exists, add it; until then they stay reference cards.
- **Q4.** For the TV build: please state when the TV addendum is settled (no further route/party corrections expected), and give a per-branch gate order you want readers to pick from (story order vs broadcast order for Clone Wars season 7).

## 4. Disposition of every research-addendum item

| Addendum item | Disposition |
|---|---|
| §1 Scope (2026 film and anthology episodes individually selectable) | Film: built as gate 13. Anthology: deferred with TV. |
| §1 DK Timelines pp. 96–97 dates (I 32 BBY, II 22 BBY, III 19 BBY, IV Yavin) | Built as attributed story years in the Films codex tab; never used as gates. V–IX shown as "about" years from the secondary lists. |
| §2 Vanqor/Florrum separation | Deferred (Clone Wars S1E11, TV). |
| §3 `totu-cassaro-yards` | Deferred (Tales of the Underworld). |
| §3 `nevarro` parent | Built: reference card, gate 13, wording kept to the addendum boundary. Used as the endpoint of Rotta's and the Anzellans' routes (no map line). |
| §3 `seatos`, `peridea` | Deferred (Ahsoka). |
| §4 `totu-relay-infiltration`, `tote-corvus-distress-call` | Deferred (anthologies). |
| §5 `dooku-pirate-transfer` six-parsec note | Deferred (TV). |
| §5 `tote-cave-escape` | Deferred (TV). |
| §5 `zeb-palace-pickup` secondary attribution | Built: journey card notes the pickup rests on a scene recap and the pilot is not confirmed by the second account. |
| §5 R2-D2 on `luke-to-bespin`, `rey-finds-luke`; BB-8 on `canto-mission` (DJ no onward leg) | Built in the journey travellers field. |
| §5 2008 feature `clone-wars-rescue` (Rotta and R2-D2 join for the Teth escape aboard the Twilight; Rotta not on the Christophsis approach) | Built in the travellers field; Kenobi's route kept separate. R2-D2's onward travel left unassigned. |
| §6 `lord-janu-coin` behind the film's disclosure | Built: card gated at 13 (only gate for that film). |
| §6 `totu-niro` gates | Deferred (TV). |
| §7 open questions (Zeb pickup frame, Cassaro, unset parents) | Respected: nothing invented; Shakari has no parent; healer's caves, Cipher Canyon, Duro city are TV and deferred. |
| Later addenda (db302ba1 and earlier on main): Arcana and Lothal towers, map custody events, Ahsoka's four routes, Stygeon Prime, Krownest, Rebels route changes, Nur, Raxus/Katri, Quell/Maridun | All TV; deferred to the TV build, to be applied then. |

## 5. Disposition of every Known gap (research §7)

| Gap | Disposition in this build |
|---|---|
| Opening mountain base has no world name; transitions need scene evidence | `barro-base` is a reference card without a world; Shakari has no orbital parent; M&G routes without two map points get no line. |
| Date list has secondary corroboration only at year resolution | Dates shown only as attributed approximate story years per film; no event inherits a date. |
| Ahch-To recovery verified in prose adaptation only | Built only what §4/§5 rows say; no blocking or timing. |
| Within-cell positions and local routes unmeasured | Worlds offset inside their cell and labelled schematic; cities, bases and sites are reference cards, never surface pins; journey lines join endpoints and the legend says they are not plotted lanes. |
| Television and publishing may disclose later facts | Television deferred; publishing out of scope (D23). Film-only selection never reads TV rows. |

## 6. Buildable scope (what the build contains)

Gates in release order: IV, V, VI, I, II, III, The Clone Wars (2008), VII, Rogue One, VIII, Solo, IX, The Mandalorian and Grogu. 48 gridded worlds (44 cells + Yavin 4, Kef Bir and Geonosis beside their parent), 2 labelled shelves, 171 events, 56 journey cards (37 with a schematic line; the rest have an endpoint without a map point), 72 people/powers cards, 62 place and 21 ship reference cards, a Films tab with story years. Spoilers: cumulative, starts at A New Hope, no "All".
