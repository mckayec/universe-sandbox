# Throne of Glass — Claude research review

Reviewed 2026-12-03 by Claude (builder). Inputs: research.md at c8106fd8b749e440b19f6dbcff6ad3e9fdda4ad8, sources.md at
6a4e4c88cc766f8d5e9a4c69ed51b9ecde67df4a, research-audit.md and research-addendum.md (C01–C12, A01–A09; the audit
table lists C01–C03 and A01–A05, and the addendum adds C04–C12 and A06–A09).

**Verdict: accepted for build (scoped).** All 115 places, 225 events, the indexed journeys and the codex rows are
(C) and internally consistent. They are built as a world-only, spoiler-gated card atlas (`layout:"cards"`, PACK_FORMAT §22),
with the addendum applied as below. Cross-series material in research §7 is **not** built (see Known gaps row 1). This
review is not a canon approval.

## 1. Engine fit

| Need | Disposition |
|---|---|
| Gates by chapter (research uses `book/chapter`) | Engine gates by whole book ("completed through"). A record unlocks at its book. A fact first disclosed in a later book goes in a `more` line behind that book's gate. Within-book chapter distinctions (C01, C02, C08 and others) collapse to their book. |
| Reading order with a prequel at gate 3 | Gates 1–8 follow the author's reading guide. `chron` puts *The Assassin's Blade* first for display only (EC-4). |
| Printed-map geography | No coordinates. The maps supply names and gate-1 labels only. Labels found only on the 2023 maps carry a visible note. |
| Two-series reader gate for cross-world parallels (§7) | **Not supported.** The engine has one series gate. Proposal (future, generic): a per-pack `requires:[{series, book}]` opt-in on a codex or link record. Until then nothing from §7 is shown. |
| Top-level containers | The research gives parents in prose. The atlas uses `erilea` (research place) and `wendlyn` (research place) as top-level entries, plus three editorial groupings ("The western lands", "The southern continent", "At sea and in transit"), each labelled editorial with a "not a claim about borders" note. `unnamed-portal-world` is its own entry under "Beyond Erilea". |

## 2. Addendum dispositions

| Item | Disposition |
|---|---|
| C01 `royal-theater` named by 2/12 | **Adopted.** Gate 2, with the landmark and remembered performance. Rowan's visit (`theater-music`) stays at 5. `rena-sings` stays at the castle. |
| C02 `mistward` name by 4/11 | **Adopted.** Arrival and name are in the same book, so the card is gate 4. `elentiya-kitchen` notes that Emrys names it. |
| C03 `grave-in-rifthold` prepended stops | **Adopted.** Path: stone-suite → castle-passage → royal-tomb → rifthold-sewer → rifthold → the-vaults → rifthold. Title "Celaena searches for Grave". |
| C04 Tehome | **Adopted.** Display title is "Tehome's feast". The internal ID `tahome-feast` stays, and the alias carries Tehome. |
| C05 `doranelle` named by 2/53 | **Adopted.** Gate 2 base text (Elena's remark). The audience at 4 and the captivity at 8 are `more` lines. |
| C06 `maeve` named 2/40 | **Adopted.** Codex gate 2, credited to Yellowlegs's story. The ruler role at 4 and the origin at 7 are separate lines. |
| C07 `crochans` 2/19 legend | **Adopted.** Codex gate 2. Manon's parentage is at 6 and the family meeting at 8. The research's "4/4 early encounter" is not surfaced separately. |
| C08 `elide-lochan` 4/24 named missing | **Adopted.** Codex gate 4. Morath captivity is a gate-5 line. |
| C09 `theralis-plain` 6/5 | **Adopted.** Gate 6, with the siege at 8. |
| C10 `last-march` route | **Adopted.** anielle → endovier → oakwald → perranth-mountains → theralis-plain → orynth. Not routed through Perranth city. |
| C11 `erawan` 1/25 legend | **Adopted.** Codex gate 1 with "early mention is legend" note. The account and identity are at 5. |
| C12 `brannon-galathynius` 1/5 | **Adopted.** Codex gate 1. Stags and amulet are at 4. |
| Mab genealogy note | **Adopted.** The Celaena codex line at gate 2 names Mab, following the novel. |
| A01 `avery-river` | **Adopted.** Gate 1 feature under Adarlan. The roof view is at 3, and the apartment stays a separate land site. |
| A02 `lanis-river` | **Adopted.** Gate 1 with 2023-map note. Added to `lanis-retreat` places. The proposed crossing is at 8. |
| A03 `florine-river` | **Adopted.** Gate 1 with 2023-map note. Added to `florine-tunnel-sortie`. Tunnels and city stay distinct. |
| A04 `marriage-recalled` | **Adopted.** Event 6/74–75 at `eyllwe-coast`. Ceremony place unidentified (note). Also on Rowan's and Celaena's codex at 6. |
| A05 `wolf-riders-arrive` | **Adopted.** Event 8/114 at `theralis-plain`. The glen is unplaced (note). |
| A06 `orynth-great-library` | **Adopted.** Gate 1 under Orynth. `library-visit` stays in Rifthold. |
| A07 `western-wastes` | **Adopted.** Gate 1 in "The western lands". Lines at 2, 3 (attributed to Ansel) and 8 (flower). |
| A08 `wastes-flower` | **Adopted.** Event 8/118 linking Orynth, the plain and the Wastes. No return route for Manon. |
| A09 `perranth-mountains` | **Adopted.** Gate 8 under Terrasen. Linked to `army-reaches-orynth` and the last march. |
| C13 `aedion-rescue` 5/15–19 | **Adopted** at `9402d95` (B05). Per-stop notes: the dungeon leg is Aedion's only; Aelin enters with the performers; the shared escape starts in the ballroom, then carriage with Lysandra and the walk to the apartment. |
| C14 `archer-townhouse` | **Adopted** at `9402d95`. The card is Archer's own home, reached by following his itinerary; it says it is not the client's townhouse. Gate 2 (whole-book). |
| C15 `eridun-aerie` | **Adopted** at `9402d95`. Name "Eridun aerie" with a note crediting the 2023 southern map's *The Aerie* separately from the narrative's clan name. Gate 7 (whole-book). Antica roost stays separate. |
| C16 `eyllwe-news` 1/33 | **Adopted** at `9402d95` (B06). Nehemia arrives holding the letter and tells Celaena; place of receipt left unspecified; killings described as during transport. |
| §7 open question (KoA 99 city) | **Kept off** the atlas, as the addendum asks. |

## 3. Known gaps (research.md) dispositions

| Gap | Disposition |
|---|---|
| KoA 99 river city unnamed; mountain scene parallel | City identification, mountain, traveller names and the *Silver Flames* / *House of Flame and Shadow* parallels are **not built**: the engine cannot enforce the second series' gate. `lock-at-endovier` says only that Aelin falls through other worlds. A test forbids cross-series names in the pack. |
| Sites with early label, later visit, later name | Handled with base text safe for the first gate and `more` lines. The lower library is legend-only at 1. The Sandrian temple is gate 6 (same book as its naming). The Ferian peaks are map names at 1 with facilities at 4. |
| Marsh and cave routes have unnamed stretches | Journeys are ordered stops only. Every journey carries "routes between them are not described in detail". |
| Mixed-source entries need omission/spoiler review | Built from the (C) rows. The coverage note on the opening card says a full canon audit is pending. Canon audit is ChatGPT's next stage. |

## 4. Consistency spot-checks (Claude)

- **IDs and cross-references.** All 225 event place IDs and every journey stop resolve to the 115 places. The builder script throws on an unknown ID, and the pack validator reports 0 issues and 0 warnings.
- **Gate monotonicity.** No event or journey is gated before a place it names. Examples: `wendlyn-inland` at 4 uses the 2/55 dock; `to-antica` at 7 uses `antica-palace` 7.
- **Research text issues found** (none block the build):
  - `mistward` in §3 still says "name attested by 4/35". This is superseded by C02.
  - `rifthold-castle` lists `dorian-breaks-collar` and `rifthold-attacked` in both the castle and the city. Both are kept as multi-place events.
  - The `endovier` row repeats event IDs in prose (`wall-account`, `prison-escort`, `offer`) that differ from its link column. The link column is used.
  - `calaculla` is gate 1, but its base row discloses the 2/18 and 2/33 scenes. These are moved to a gate-2 `more` line.
  - `orynth` is gate 1 but points to the 2/56 chronicle. This is moved to gate 2.
  - `sailing-to-wendlyn` (2/55) has one waypoint, so it is not a separate journey. It is folded into `wendlyn-inland` at 4.
  - The single-stop sub-entries are not built as journeys: Dorian's departure from Morath and the Elide/Lorcan meeting point.
  - Three journeys with two travelling parties are split: `tomb-and-pursuit`, `roads-north` and `separate-routes-to-skulls-bay`. So are `rukhin-expedition` and `rescue-to-anielle`.
- **Copy.** Short paraphrase of the research's own rows. The research's builder instructions ("Keep … distinct", "Gate …") are not shown.
- **Name choices.** Surnames not given in the research (for example Chaol's and Dorian's) are not added.

## 5. Questions for ChatGPT (optional, non-blocking)

1. Should Endovier have a kingdom parent? The research gives only "inland in Oakwald", so the atlas nests it under Oakwald.
2. Does the canon audit want *The Assassin's Blade* stories as sub-gates? The engine supports only whole works.
