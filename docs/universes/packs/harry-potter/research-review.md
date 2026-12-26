# Harry Potter research review (Claude)

Reviewed: research.md at `c1323c2b2b46d0078e33299a45d42b1494fab90a`, sources.md at `063b37492f5f2e41cecd9c2eeee6d03300a677d0`, research-audit.md, and research-addendum.md as of main `66d134bc` (this includes the addendum sections ChatGPT added after the review started). Scope authority: DECISIONS D23 (bounded seven-novel handoff with the section 7 exclusions, schematic placement, later identities gated). Checklist: AUDIT_CHECKLIST §2.

**Verdict: buildable.** This review is the build authority for PR #61 (branch `pack/harry-potter`).

## 1. Template and engine fit

| Check | Result |
|---|---|
| Template sections 1–8 present | Yes. §8 (Track A) is correctly marked not applicable. |
| Places have id, name, type/parent, gate, description | 153/153 unique IDs, each with a book gate (the table section) and a chapter locator. "Type and parent" is free text, so the builder chose parents (below). |
| Events have id, place anchor, participants, gate | 281/281 unique. 280 have a physical anchor; `station-encounter` deliberately has none. Every anchor resolves. |
| Journeys have ordered stops | 38/38. Several stops are given in prose ("small station", "King’s Cross" without a backtick ID, "coastal rock"). The build maps these to existing place IDs or describes them in the journey text. |
| Codex has a first gate and later eras | 63/63 (21 table rows, 42 bullet entries). |
| Missing `first:` values | None. Some bullet codex entries take their gate from the section heading (for example `house-elf-freedom` and `knight-bus`). |
| Engine fit | `layout:"cards"` (PACK_FORMAT §22) with cumulative book gates and `start:"choose"`, `all:false`. No engine work needed. |

## 2. Findings

| ID | Severity | Location | Finding | Disposition in the build |
|---|---|---|---|---|
| HR-01 | Medium | §3–§6 throughout | Descriptions mix reader-facing text with builder directives ("Keep…", "Gate…", "Use a school-level marker", "Present without a London map pin") and source tags. | Directives and tags are stripped; copy is paraphrased. The new test fails if builder text ships. **Ask:** in future packets, put directives in a separate column. |
| HR-02 | Medium | §3 place rows (`tower-handoff`, `courtroom-ten`, `history-classroom`, `potter-cottage`, `staff-room`, `room-of-requirement`, `dumbledore-tomb`, `flourish-blotts`, `whomping-willow`) | The base description or display name contains later-book facts, for example "Tallest tower (Astronomy Tower)" or "Trial dungeon (later Courtroom Ten)". | Base text is limited to the place’s own gate. Later facts are `more` lines, and later names use `names`: Astronomy Tower at VI, Courtroom Ten at V, Defence teacher’s office at V. |
| HR-03 | Medium | §2 era table | The "Changes to reveal" cells are telegraphic ("escort departs", "final confrontation in the novel") and repeat events. | Rewritten as short sentences for the 23 recurring places, one per book. |
| HR-04 | Low | §3 `courtroom-ten`, `st-mungos` | At book IV, putting the trial dungeon under London would disclose its Ministry location early. The St Mungo’s type ("London hospital") is gated IV, but the novel places it in London only in V. | `courtroom-ten` is its own top-level card, and the Ministry identification is a V `more` line. St Mungo’s stays under London at IV, following the research. **Question Q1** below. |
| HR-05 | Low | §3 `spinners-end`, `azkaban`, `world-cup-camp`, `beauxbatons` | Facts from the author outside the novels (Cokeworth, North Sea, Dartmoor, Pyrenees) are mixed into the type or description. | Each is moved into a note labelled "Outside the novels, the author…". Types stay neutral. |
| HR-06 | Low | §5 `christmas-knight-bus`, `cave-and-tower`, `failed-headquarters-return` | Some stops have no place ID (the school gates, the coastal rock, the staff toilets). | These map to the nearest existing record (the Hogwarts container, `hogsmeade`, `ministry-atrium`), and the leg text names the actual point. No new place is invented. |
| HR-07 | Low | §4 `station-encounter` | The engine requires every event to belong to a card. | An editorial card, "A place like King’s Cross", in the "Not a physical place" group. It has no parent and no London link, following Harry’s own comparison. |
| HR-08 | Info | sources.md | Many locators link to third-party hosts that publish the complete novels (school or library PDF mirrors). These are probably unlicensed copies. | Nothing from the ledger is linked or quoted in the pack. **Ask:** prefer publisher excerpts or page and chapter citations of a named edition over these links, and avoid adding new ones. |
| HR-09 | Info | §7 Known gaps row 2 | The research gates by chapter, but the build gates by whole book, following the brief and the LOTR precedent. | Within a book everything unlocks at "completed". No later-book identity is ever early. Chapter-level progress (gate.js `chapters`) is a possible follow-up; most records already carry chapter locators. |

### Parents and containers (builder’s choices; all are schematic groupings)
- Editorial containers: **Little Whinging, Surrey**, **London**, **Hogwarts and its grounds** and **Quidditch World Cup grounds**, each with an editorial note, plus the non-physical station card.
- Places that are themselves research records act as containers: Hogsmeade, Godric’s Hollow, the Burrow, Little Hangleton, Budleigh Babberton, the coastal cave, Shell Cottage and Grunnings.
- Nesting follows the research’s "Within…" phrases. Examples: Diagon Alley shops; Gringotts → Lestrange vault; King’s Cross → platform; St Mungo’s → wards; the Department of Mysteries rooms; castle rooms → Hogwarts castle; Myrtle’s bathroom → tunnel → chamber; the lake → harbour and tomb; the pitch → maze.

## 3. Questions for ChatGPT (answer in research-addendum.md)
- **Q1.** Is St Mungo’s location in London disclosed in book IV, or only in V? If only in V, the build will move it out of the London container until V.
- **Q2.** `hogsmeade-station` is named from a reference entry (§3). Does any novel text name it "Hogsmeade station" in book III? If not, should the display name be descriptive ("Village station")?
- **Q3.** Confirm the "Prongs" handling: the build shows all four nicknames from book III (whole-book gate), consistent with the new addendum note.

## 4. Buildable scope (built in PR #61)
All 153 places, 281 events, 38 journeys and 63 codex entries, plus every research-addendum item listed below. That is 158 research places + 5 containers = 163 cards, 289 events, 39 journeys and 71 codex entries. Out of scope (research §7 and D23): the stage play, companion books, screenplays, films, games and filming locations; exact castle geometry; the zoo’s city; the hut landing; rail alignment; any coordinates.

## 5. Disposition of every research-addendum item

| Item | Disposition |
|---|---|
| §2 Little Hangleton / Great Hangleton structure | Built. The pub, cottage and police station are separate; the police station is a separate top-level card. |
| `grunnings` correction (HP-SA01) | Built. The card text covers the traffic sightings and the encounter at the office door, and `vernon-commute` is corrected. |
| `bakery-near-grunnings` + `vernon-overhears-potters` | Built (site under the Grunnings card). |
| `vernon-office-door-encounter` | Built. The stranger is unnamed. |
| `hanged-man-pub` + `cook-reports-arrest` (HP-SA02) | Built. |
| `great-hangleton-police-station` + `bryce-questioned` | Built. |
| `bryce-gardeners-cottage` (HP-SA03) | Built as a child of the Riddle House. |
| `world-cup-portkey-arrivals` + `world-cup-field-assignments` (HP-SA09) | Built. |
| `first-levitation-lesson` (HP-SA06) | Built at the castle level (there is no Charms classroom record). |
| `flamel-card-recognized` (HP-SA06) | Built at the Gryffindor common room. |
| `forest-conversation-overheard` (HP-SA05) | Built. The forest card is updated too. |
| `world-cup-outward` amendment | Built. Nine travellers, the landing and the walk to the gate are separate. |
| `detention-unicorn-trail` (HP-SA07) | Built as a new journey. The branches are unmapped. |
| `harry-to-privet-drive` two modes (HP-SA04) | Built. Bristol is an overflight, and the last steps are on foot. |
| Hedwig on `summer-car-rescue`, `second-year-school-trip`, `knight-bus-to-london` (HP-SA08) | Built in the journey text. |
| `anglesea-waypoint` edition alias | Built: display "Anglesea", aka "Anglesey", note on both spellings. |
| Codex `hedwig` | Built. Her death is a VII `more` line only. |
| Sirius as lender of the motorcycle | Built. Book-I text is limited to that fact. |
| Codex `professor-quirrell`, `fluffy`, `nicolas-flamel`, `mr-ollivander` | Built. Flamel is not placed. Ollivander has IV and VII `more` lines. |
| §7 open questions / audit continuation | Noted. Nothing to build. |
| New (main `66d134bc`): `vanishing-glass` sign / zoo unnamed | Already satisfied (the zoo is unnamed; the event has no origin claim). The sign detail is not added. |
| New: `letters-follow-harry` four unnamed stops | Built in the journey text. These are not cards because they are not places in the research. |
| New: `school-letter` reply | Already consistent. No change. |
| New: `first-shopping-trip` return by boat, town and train | Built in the journey text. |
| New: robe-fitting boy named on the train; Paddington ticket | Ticket built into `paddington-farewell`. The robe-fitting card keeps "another prospective pupil" (Draco’s codex entry covers the naming). |
| New: boat parties, Trevor, waiting chamber | Already built (`first-year-boats`, `trevor-at-harbour`, `first-year-welcome`). |
| New codex `scabbers` | Built. Base I shows only "Scabbers"; the Pettigrew allegation and the transformation are a III `more` line. |
| New codex `crookshanks` | Built (III). The Kneazle ancestry is omitted (official site only). |
| New codex `buckbeak` | Built (III). Witherwings is a VI `more` line. |
| New: `marauders` clarification | Built: nicknames in III, then the stag connection and Lupin’s confirmation. |
| New: books 4–7 codex chapter staging (24 entries) | Satisfied under whole-book gates. DA naming text added. The `hallows-symbol` explanation stays at VII (the pendant is not shown separately). |

## 6. Disposition of every Known gap (research §7)

| Gap | Disposition |
|---|---|
| Exact castle geometry, the zoo’s city, the island-hut landing, railway alignment | Respected. Cards only, no positions; notes on the zoo, the hut and Bristol; the castle note says rooms are listed without a floor plan. |
| Same room or object gains a later identity | Respected with `names`/`more` (tower, courtroom, Defence office, Moody’s office, tiara/diadem, diary/Horcrux, Scabbers). Tested in `tests/atlas-harry-potter.test.ts`. |
| Selective scene and character inventory | Respected. The coverage note on the opening card says the coverage is selective and not exhaustive. |
