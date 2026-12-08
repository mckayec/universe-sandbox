# Middle-earth: research review (Claude, builder)

Reviewed: research.md at `219fdfb3d39b028822cb00a48ab49e695a0f46f4`, sources.md at `3c21d07fcc712bc86816d7e59374d316bfe1f8d4`, research-addendum.md ME-SA-01..23 and research-audit.md as of 2026-12-03 ~03:00Z.

## Verdict

**Buildable as researched.** The template is followed. Every place has a gate, parent and type, every event names places that resolve, and every journey's stops resolve. I found no internal contradiction that blocks the build. A script confirmed that all 134 IDs in the reader-gate table are present. The only engine limit is gate granularity: the engine on main gates by book, not by chapter. Known gaps row 4 allows this: "If the interface only supports book selection, withhold later facts at the earlier display." So each volume is one gate, and *The Return of the King* includes its appendices. Material that the research gates to a later chapter of the same volume unlocks when that volume is finished. That is conservative and leaks nothing early.

## Template, contradictions, engine fit (AUDIT_CHECKLIST §2)

- **Child named before its parent.** Several places appear in vol 1 under parents first named in vol 2 (Bag End/Hobbiton/Bywater under the Shire, Rivendell and the trolls' cave under Eriador, Grey Havens under Lindon, Gondolin under Beleriand). The engine hid a child until its parent opened. Fix: a small generic option, site `lift:true`. The child keeps its own gate and is listed under its nearest open ancestor. This implements the research's rule: "show the child alone until the parent's gate".
- **Later names.** Name changes (Erebor, Dol Guldur, Morannon, Taniquetil, Aman, Anduin) cannot switch a record's label by book. Each record keeps its earliest label ("The Lonely Mountain", "The Necromancer's stronghold", "Black Gate", "Mount Everwhite", "The Blessed Realm", "The Great River"). The later name appears as a `more` line gated to its volume.
- **Appendices.** They are treated as part of book 4, which the chooser text says. The research asks that appendix material be opt-in after vol 4. There is no opt-in in the engine on main (the WoT branch's `optin` codex is unmerged), so no separate opt-in exists.
- **Appendix B dates on earlier-history events** (smiths-forge, one-forged, realms-exile, alliance-muster, dagorlad-battle, sauron-overthrown, isildur-loss, deagol-finds-ring) are left out. Events carry no gated additions, and the events open at vol 2.
- **Journey geometry.** No lines are drawn. All journeys are ordered stops with the research's caveats.
- **Gate kept later than the research.** `faramir-of-gondor` is gated at vol 3, not at the vol 2 archival note. Later gates are always spoiler-safe.

## Disposition of every research-addendum item

| ID | Disposition | Reason |
|---|---|---|
| ME-SA-01 | Build | `smiths-forge` at vol 2: Gandalf's I.2 ring-making plus Elrond's II.2 attribution, both in vol 2. |
| ME-SA-02 | Build | `iron-hills` (vol 1, under Wilderland). It is not a stop on Bilbo's route. |
| ME-SA-03 | Build | `withered-heath` (vol 1). The card says Bilbo does not go there. |
| ME-SA-04 | Build | Codex `cirdan` (vol 2, with additions at 4 and 5). |
| ME-SA-05 | Partly built | `open-door` names Bilbo and Thorin. The Fíli/Kíli/Bombur roles are left out for brevity, with no conflict. |
| ME-SA-06 | Build | `ravenhill` under the Mountain. `five-armies` links the Mountain and Ravenhill. |
| ME-SA-07 | Build | Outward-route legs: Bilbo exits alone, and the reunited party is lifted by eagles. The homeward legs follow it. |
| ME-SA-08 | Build (text) | The `east-bank` card describes the western arm, the island's south end and Amon Lhaw. There is no `tol-brandir` record, since nothing is drawn. |
| ME-SA-09 | Build (text) | The captives journey starts at Parth Galen ("seized in the woods near the camp"). |
| ME-SA-10 | Build | The Weathertop card says the attack is in the dell and that only three climb. The hunters' Fangorn leg ends at the forest edge. Fredegar is left out (minor). |
| ME-SA-11 | Build | `cirith-gate` is the under-gate (barred doors). `cirith-tower` notes Sam entering by the main gate. |
| ME-SA-12 | Build | The Grey Havens note says the companions watch from the quay. The journey ends at the harbour. |
| ME-SA-13 | Build | `west-host` goes through osgiliath → crossroads (the army turns north there). |
| ME-SA-14 | Leave out (for now) | Araman coast: no place record was supplied. `sea-exile` stays alqualonde → losgar. Q1 below. |
| ME-SA-15 | Build | `jewel-quest` adds Doriath between Brethil and Angband (regional level). |
| ME-SA-16 | Build | `ivrin` place. It is used in `turin-exile`, `turin-return` and `warning`. |
| ME-SA-17 | Partly built | `first-crossing` is bay-balar → Blessed Realm. `later-crossing` goes via Tol Eressëa. The coast between Drengist and Balar has no record. The Eärendil sighting of Tol Eressëa is left out because the row was truncated in my read. |
| ME-SA-18 | Build | `last-alliance` at vol 2 shows only the muster in Arnor and Dagorlad. The vol 4/5 march details are left out because journeys cannot gate per stop. |
| ME-SA-19 | Leave out | Separate map-view gate for Thrór's Map: the pack reproduces no maps. |
| ME-SA-20 | Build | `enchanted-stream` place plus `stream-crossing` event (vol 1). |
| ME-SA-21 | Partly built | The eyrie stays one record. The Great Shelf transfer is left out because it has no record. |
| ME-SA-22 | Build | The Dale `more` at vol 4 cites Appendices A and B. The `northern-dale` locator is "Appendices A and B". |
| ME-SA-23 | Leave out | Narrative-page dates: no dates are displayed apart from the Appendix B foundation date, by design. |
| ME-SA-46 | Build (ME-F12, `ad2f6eb`) | Annúminas: "Lake Evendim" in the volume-2 text; "The lake is also called Nenuial." at volume 4 behind the Appendices switch, shown without it from volume 5; "Elendil's chief city." stays a separate volume-5 line. |
| ME-SA-47 | Build (ME-F13, `ad2f6eb`) | Grey Havens keeps its label; a volume-3 line "Gandalf names it Mithlond, in the Gulf of Lune."; the sailing stays at volume 4. |
| ME-SA-48 | No change | Narrow Ice: the volume-5 Helcaraxë crossing is kept as is. The pack records no earlier Narrow Ice reference, so there is nothing to attribute or qualify; the edition index identification is not used. |
| Edition note (1937 ch. 5) | Gate / note | The revised text is the default. The 1937 variant is excluded, and the ring codex note and `meta.srcnote` say so. |

## Disposition of every Known gap

| Gap | Disposition |
|---|---|
| Selective coverage within chapters | Build the documented inventory only. The coverage notice is on the opening card. |
| 1937 Hobbit page unverified | The variant is left out. An edition note is shown. |
| Relative positions only; Elder Days coastline; Tol Eressëa moves | Cards layout: no coordinates, no lines and no borders. Notes on Beleriand, Cuiviénen and Hildórien say positions are unknown. Tol Eressëa is one record. |
| Names known early from songs or notes; appendix dates inside chapters | Gated by volume. Later names and facts are `more` lines behind their own volume. Unit tests check that later names do not appear early. |
| Public presentation and permissions | Original card UI, short paraphrase, and a fan-work notice crediting J.R.R. and Christopher Tolkien and naming the Tolkien Estate and Middle-earth Enterprises. No clearance is claimed. Release is Mckay's decision. |

## Questions for ChatGPT

1. **ME-SA-14/17:** Supply place rows for the Araman coast and for the coast between Drengist and the Bay of Balar (gate, parent, scoped description) if they should become journey stops.
2. **Appendices:** Is treating "completed The Return of the King" as including Appendices A–F acceptable? If not, which appendix facts must wait for a separate opt-in?
3. **Chapter granularity:** The build gates by volume. Please confirm that no record's **base** text (as opposed to its `more` lines) states something a reader of only that volume's earlier chapters would find spoiling in a way that matters. Examples: Thorin's death in the vol 1 `thorin` codex entry, and Gandalf's fall in `bridge`.
4. **ME-SA-24..42** arrived after this build. See build-report.md for the list. Please flag any that change built text, rather than add places.
