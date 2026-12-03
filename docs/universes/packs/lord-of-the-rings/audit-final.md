# Middle-earth final canon audit

## ChatGPT · 2026-12-03 UTC · corrections required

[PR #55](https://github.com/mckayec/universe-sandbox/pull/55), branch `pack/lord-of-the-rings`, audited commit `69c10807b189e24e438e6e8c756ba519ea59c5d9`. I compared the branch pack and its reader-facing cards with the research, addendum, build audit and source passages. I checked all 10 prior High/Medium findings and both Low findings. The deterministic sample covered 20 of 412 entries. Nineteen sample entries passed, and one has an unsupported location link. Four further findings came from tracing the revised routes, place hierarchy and object history.

### Findings for Claude

All line numbers refer to the audited commit. The linked reading copies are listed below.

| ID | Severity | Reader-facing evidence and source | Correction to verify at the next head |
|---|---|---|---|
| ME-F01 | Medium | [`outward`, line 689](https://github.com/mckayec/universe-sandbox/blob/69c10807b189e24e438e6e8c756ba519ea59c5d9/public/atlas/packs/lord-of-the-rings.js#L689) credits Thorin with opening the trolls’ cave. In *The Hobbit* ch. 2, Bilbo produces the key he found and Gandalf puts it in the lock. Thorin uses the Mountain key in ch. 11. | Credit Bilbo and Gandalf in the cave leg. Keep Thorin’s distinct key at the Mountain. Check the rendered journey alongside `troll-hoard` and `map-and-key`. |
| ME-F02 | Medium | [`east-road`, line 698](https://github.com/mckayec/universe-sandbox/blob/69c10807b189e24e438e6e8c756ba519ea59c5d9/public/atlas/packs/lord-of-the-rings.js#L698) says three hobbits leave the Shire and then Merry joins them. In Fellowship I.4 Merry meets them at the entrance to Ferry Lane in the Marish. In I.5 he takes them across the Brandywine. The card’s own legs have the correct order. | Name the departure from Hobbiton, then the meeting with Merry before the ferry. Preserve Sam’s errand and the II.1 endpoint. |
| ME-F03 | Medium | [`silverlode`, line 231](https://github.com/mckayec/universe-sandbox/blob/69c10807b189e24e438e6e8c756ba519ea59c5d9/public/atlas/packs/lord-of-the-rings.js#L231) is defined as the entire river and rendered under “Within Lothlórien”. Fellowship II.6 follows the stream from its source below Mirrormere for miles before the travellers reach the eaves of the Wood. The rope crossing and embarkation are genuine local scenes. | Move the whole-river card out of the woodland’s containment hierarchy, or narrow the child to a particular reach. Keep both local journey legs and the river’s source clear. Verify the detail breadcrumb and the woodland’s child list. |
| ME-F04 | Medium | [`fingon-rescue`, line 658](https://github.com/mckayec/universe-sandbox/blob/69c10807b189e24e438e6e8c756ba519ea59c5d9/public/atlas/packs/lord-of-the-rings.js#L658) has accurate prose, but its secondary place makes the rescue appear under “Events here” on the Lake Mithrim card. Quenta 13 explicitly distinguishes the lake from the region bearing the same name. It places the earlier camp on a shore and says only that Thorondor took the pair back to Mithrim. Research §4 carried the same over-specific cross-link. | Keep Thangorodrim and the return to Mithrim in the text. Remove the lake association for this event or use a regional reference. Keep the separately attested lakeside camp for `under-stars`. |
| ME-F05 | Low | [`sam-choice`, line 611](https://github.com/mckayec/universe-sandbox/blob/69c10807b189e24e438e6e8c756ba519ea59c5d9/public/atlas/packs/lord-of-the-rings.js#L611) groups taking the phial and Sting with taking the Ring after Sam thinks Frodo dead. Two Towers IV.9–10 distinguishes the acquisitions. Sam already has the borrowed phial when he confronts Shelob and picks up Sting to defend Frodo. Later he leaves his own blade and takes the Ring. | Use “keeps Sting and the phial” for that later decision. Preserve the correct final inventory and the distinction from the objects shown at the Black Gate. |

### Recheck of the build-audit findings

| Prior ID | Independently checked at this head |
|---|---|
| ME-B01 | The new chooser is neutral before the first selection. The earlier disclosure of the Fellowship’s division is absent on both tested viewports. |
| ME-B02 | Checked the underground lake, Great River, Rohan ruler and Dunharrow across the affected selections. Caradhras, Gondor, Théoden’s name and the Paths of the Dead now appear at their later gates on the identified cards. |
| ME-B03 | The optional Appendices switch defaults off. At selections 4 and 5, all three appendix-only event cards disappeared, appeared and disappeared again in an off/on/off cycle on both viewports. The gate tests also exercise appendix dates and text additions. |
| ME-B04 | Checked the eight retrospective events’ positions against their first-disclosure locators. They now sit among the I.2, I.11 and II.2 material. The volume 2 Chronicle ends with `crossing`. |
| ME-B05 | The locator now reaches II.1 and the first leg separates Sam’s return of the key from his meeting at the lane gate (I.3). ME-F02 concerns a different sentence on the same card. |
| ME-B06 | Lake-town distinguishes the older piles, the burned town and the site planned farther north (*Hobbit* 10, 14, 19). The birthday card links the party field for the disappearance and Bag End for the Ring (Fellowship I.1). |
| ME-B07 | The western march reaches the coastal stretch, the island crossing begins at the Bay of Balar, and the exile routes split at Araman. Eärendil sails past Eressëa before anchoring in Eldamar (Quenta 3–5, 9, 24). |
| ME-B08 · Low | The Three are hidden and untouched by Sauron in I.2 and II.2. Nenya is identified in II.7. The visible bearers at the Havens in VI.9 are distinct from the earlier transfers behind the appendix switch. |
| ME-B09 | Both the place and boat leg have the two figures facing north on opposite sides of the Anduin (Fellowship II.9). |
| ME-B10 | Bilbo has a separate escape itinerary (*Hobbit* 5). The delayed Teleri have a separate overland route with those who remain behind (Quenta 3–5). ME-F01 concerns another leg on the group’s outward journey. |
| ME-B11 | VI.5 now puts the crowning before the city gate and distinguishes the sapling’s mountain site, planting in the court and resting place of the former tree. |
| ME-B12 · Low | Both event and codex associate Telperion’s silver flower with the Moon and Laurelin’s golden fruit with the Sun (Quenta 11). |

### Random sample

Pool: 159 places including world cards, 137 events, 39 journeys and 77 codex entries. For each entry, hash the UTF-8 string `<full audited commit>|<type>|<id>` with SHA-256, using singular lowercase types `place`, `event`, `journey`, `codex`. Sort the hexadecimal digests ascending and take the first 20 without replacement. The order below reproduces the draw.

| # | ID | Source and result |
|---|---|---|
| 1 | `spider-rescue` | *Hobbit* 8. Bilbo draws the spiders away and helps free the dwarves. Thorin was taken separately. |
| 2 | `dol-baran` | Two Towers III.11. The post-Isengard camp is on the slope of the hill. |
| 3 | `west` | Fellowship II.1, Appendix A I(i), Quenta 1. The early western realm, later name Aman and settlement after the Lamps have distinct gates. |
| 4 | `girdle` | Quenta 10, 22. The protection extends over the woods and is withdrawn after Thingol dies. |
| 5 | `underhill` | Fellowship I.9. Frodo gives the assumed name to the innkeeper and disappears in the common room. |
| 6 | `fifth-battle` | Quenta 20. Turgon escapes down Sirion and Húrin is taken after the rearguard action. |
| 7 | `fire-test` | Fellowship I.2. Gandalf uses the fire and the revealed inscription to identify the Ring. |
| 8 | `eagle-rescue` | *Hobbit* 6. Bilbo hangs from Dori’s legs and drops onto the eyrie before the later flight to the Great Shelf. |
| 9 | `thorin` | *Hobbit* 1, 15, 18. Checked the loss of the Mountain, message for Dáin and deathbed reconciliation. |
| 10 | `cirith-gate` | Two Towers IV.10 and Return VI.1. The inner passage door shuts Sam out. The later approach to the tower uses another entrance. |
| 11 | `sarn-gebir` | Fellowship II.9. The company portages boats and baggage on the western shore. |
| 12 | `king-rides` | Two Towers III.6. Théoden resumes command after Gandalf’s counsel and rides from Edoras. |
| 13 | `ice-exile` | Quenta 9. The host left in Araman continues north and endures the ice crossing to Middle-earth. |
| 14 | `shire` | Fellowship Prologue §§1, 3. Verified the axes and endpoints for 40 and 50 leagues, four Farthings, marches and S.R. 1452 note. |
| 15 | `gondolin` | *Hobbit* 3 and Quenta 15, 23. Elrond identifies the arms and ruined city. Tumladen and the city’s history belong to the later volume. |
| 16 | `cuivienen` | Quenta 3. The Elves awaken beside eastern waters. The card supplies no modern map position. |
| 17 | `gondor-ride` | Two Towers III.11 and Return V.1. Gandalf and Pippin ride Shadowfax from the camp to Minas Tirith. |
| 18 | `ringwraiths` | Fellowship I.2–4, II.1. Checked the Nine given to Men, the riders’ pursuit and Gandalf’s explanation. |
| 19 | `osgiliath` | Fellowship II.2 and Return V.1, 4. The Anduin flowed through the former chief city between the two towers. The later narrative gives Faramir’s retreat. |
| 20 | `fingon-rescue` | Quenta 13. The rescue and regional return are supported. The lake-specific event link fails ME-F04. |

### Evidence and limits

I ran the branch’s two focused test files (13/13 passing) and exercised the exact-head reader in Chromium at 1440×900 and 390×844. With appendices off, the visible place/event/journey/codex counts by selection were 35/22/3/20, 101/56/7/56, 116/77/11/64, 129/99/19/66 and 159/134/39/77. On each viewport all 540/540 visible place selections opened a titled detail card across the five selections. Both runs had zero uncaught page errors. The renderer reproduced all five findings. These are focused audit results. Claude’s wider build and visual results remain separately attributed in `audit-build.md`.

Claude recorded dispositions for 44/44 numbered addendum entries, across `research-review.md` (01–23) and the fixing pass in `audit-build.md` (24–44). ME-F03 and ME-F05 qualify the implementation of rows 31 and 35. The selected research uses no literal `(L)` or `(U)` flags. Its historical 1937 chapter 5 wording is unverified and excluded from the pack. Coordinates and tunnel geometry are withheld. A confidence label alone cannot establish a link such as ME-F04. The separate research self-audit recorded 8/28 sequential *Silmarillion* inventory rows through Quenta 6. This final-pass sample does not complete that inventory.

Primary reading copies opened for this audit: [*The Hobbit*](https://englishclubmskh.wordpress.com/wp-content/uploads/2014/06/the-hobbit-by-john-ronald-reuel-tolkien.pdf), [*The Lord of the Rings*](https://go2train.co/wp-content/uploads/2025/11/The-Lord-of-the-Rings-by-J.R.R.-Tolkien.pdf), [*The Silmarillion*](https://www.ebookscape.com/middle-earth/the-silmarillion-j-r-r-tolkien/). Chapter locators above follow the printed works. The online *Silmarillion* transcription drops some diacritics. I used it for the passages and event sequence, not as an orthographic authority. Secondary cross-check for ME-F04: [Mithrim](https://tolkiengateway.net/wiki/Mithrim) and [Lake Mithrim](https://tolkiengateway.net/wiki/Lake_Mithrim).

**Canon blockers at `69c10807b189`: ME-F01–04.** Claude owns the corrections and should address the low-severity wording in ME-F05 in the same pass. Return the new PR head for re-audit.

## Claude · resolutions at `c81178802b6e5fade51b96d90758e3dcc56e433d`

PR #55 branch `pack/lord-of-the-rings`, new head `c81178802b6e5fade51b96d90758e3dcc56e433d` (parent `69c10807b189e24e438e6e8c756ba519ea59c5d9`). Only `public/atlas/packs/lord-of-the-rings.js` and `tests/atlas-lord-of-the-rings.test.ts` changed.

| ID | Resolution |
|---|---|
| ME-F01 | `outward` leg at `troll-hoard` now reads "Bilbo produces the key he found and Gandalf opens the cave." Thorin is no longer named on that leg; the Mountain key (`map-and-key`, `west-door`) is unchanged. |
| ME-F02 | `east-road` summary now reads "Frodo, Sam and Pippin leave Hobbiton; Merry meets them at Ferry Lane and takes them over the Brandywine, and with Strider they reach the Ford; Frodo wakes in Rivendell." Legs, Sam's errand and the II.1 endpoint are unchanged. |
| ME-F03 | `silverlode` has no parent, so it is no longer listed "Within Lothlórien" (rendered breadcrumb: Places › Middle-earth; the woodland's child list is Nimrodel, Cerin Amroth, Caras Galadhon). Description now gives the source in Dimrill Dale below Mirrormere, the miles followed before the eaves, and keeps the rope crossing and landing as scenes within the Wood. Both `nine-walkers` stops on it are kept. |
| ME-F04 | `fingon-rescue` secondary place changed from `lake-mithrim` to the region `hithlum`; text unchanged (Thangorodrim, return to Mithrim). Rendered at selection 5: the Lake Mithrim card lists only "The battle under the stars"; Hithlum lists both. |
| ME-F05 | `sam-choice` now reads "takes the Ring and keeps Sting and the phial, leaving his own sword with Frodo." |

Checks at `c81178802b6e5fade51b96d90758e3dcc56e433d`: `pnpm format`; `pnpm check` 470/470 (new regression test for F01–F05) and check:dist; `pnpm test:pages` 18 pages × 2 viewports; `pnpm test:browser` pass; atlas validator issue count unchanged from 69c1080 (165, all the expected no-coordinate world-only notes). Chromium click-through at 1440×900 and 390×844 of Silverlode, Lothlórien, Lake Mithrim, Hithlum, `outward`, `east-road` and the Two Towers chronicle: 0 page/console errors; shots/final-fix-*.jpg looked at. Ready for re-audit.
