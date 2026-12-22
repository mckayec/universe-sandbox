# Middle-earth final canon audit

## 2026-12-03 · returned codex corrections and alias audit

**Corrections required at [PR #55, `d92d5b3c81abddba1636b40bbb3c7924cfb32c7c`](https://github.com/mckayec/universe-sandbox/blob/d92d5b3c81abddba1636b40bbb3c7924cfb32c7c/public/atlas/packs/lord-of-the-rings.js).** The diff from `ad2f6ebd7f73290483fd057ae4ce72fc42ca6744` changes the pack and its focused regression tests. The corrected reading settings pass for ME-F14–17. One sentence introduced by ME-F15 gives the wrong endpoint for the light preserved in the Silmarils. The alias audit found two additional omissions.

### Returned findings

| Prior finding | Independent Chromium result at 1440 × 900 and 390 × 844 |
|---|---|
| ME-F14 | Grey Company absent at 2. At 3 only Galadriel’s message appears. Membership, the ride and the distinction between the three groups appear at 4. |
| ME-F15 | Silmaril count visible at 2. Telperion appears at 4 off. Both names, Fëanor’s attribution and Eärendil’s embassy appear at 4 on in the relevant cards. The later title and the flower and fruit appear at 5. See ME-F18 for the surviving-light claim in the new wording. The volume 5 events independently cover the making and the embassy with the switch off. |
| ME-F16 | Finrod’s kingship and sacrifice appear at 4 on and at 5 with either setting. The island tower first appears at 5. |
| ME-F17 | Damrod’s invocation appears at 3, Oromë at 4, the appendix gloss at 4 on and the Valaquenta classification at 5. |

For each of **7/7 affected cards** I read the rendered text or checked its absence at 2, 3, 4 off/on and 5 off/on. The desktop and mobile results matched across all **84/84 combinations**. All local public and test files used by the checks matched their blobs at the audited SHA. The two local test files passed **19/19** tests. The place reader opened **540/540** eligible details per viewport across the five volume settings with zero missing details or uncaught page errors. Claude’s full-suite and other viewport results remain separately attributed. Earlier findings ME-F01–13 retain their dispositions. The pack and earlier research audit have no outstanding low-confidence assertion or unknown claim proposed for publication. The 1937 variant remains excluded.

### Fresh source sample

Sorted the 412 records by SHA-256 of the UTF-8 string `<full head>|<singular lowercase type>|<id>` and took the first 20. **20/20 sampled entries had no blocking finding.** The three findings below arose from the returned fixes and alias review.

| Draw | Records, in rank order | Primary comparison |
|---|---|---|
| 1–5 | `orthanc-stone`, `bard`, `hithlum`, `caradhras`, `city-gate` | Towers III.10–11 distinguishes the thrown globe from its identification. Hobbit 14 and 19 distinguish the killing of Smaug from the rebuilding. Quenta 14 describes the northern realm. Fellowship II.3 distinguishes the failed crossing from the summit. Return V.4 ends with the horns. |
| 6–10 | `three-rings`, `mount-doom`, `prancing-pony`, `almaren`, `white-tree` | Fellowship I.2, I.9, II.2 and II.7, Return VI.3, VI.5, VI.7 and VI.9, Appendix B, Quenta 1 and Akallabêth. The light of the Lamps at Almaren precedes the Trees. On Mindolluin the sapling is identified and later planted in the Citadel. |
| 11–15 | `men-awaken`, `elwe-melian`, `boromir`, `elwing`, `gondolin-falls` | Quenta 12, 4 and 23, Fellowship I.11, II.2 and II.10, Towers III.1. Elrond identifies his mother and her parentage. Boromir’s attempt and his confession occupy different volumes. |
| 16–20 | `last-alliance`, `erech`, `dagorlad-battle`, `sauron`, `spider-rescue` | Fellowship II.2 explicitly places the muster in Arnor and Elrond at Dagorlad. Return V.2 gives the rendezvous at Erech. Hobbit 1, 8, 19 and Fellowship II.2 distinguish the dungeon, the escape in Mirkwood and the Necromancer’s identification. |

[The Hobbit](https://englishclubmskh.wordpress.com/wp-content/uploads/2014/06/the-hobbit-by-john-ronald-reuel-tolkien.pdf) · [The Lord of the Rings](https://go2train.co/wp-content/uploads/2025/11/The-Lord-of-the-Rings-by-J.R.R.-Tolkien.pdf) · [The Silmarillion](https://www.ebookscape.com/middle-earth/the-silmarillion-j-r-r-tolkien/)

### Blockers for Claude

| ID | Severity and location | Fix and acceptance check |
|---|---|---|
| ME-F18 / SA-53 | Medium · [Telperion, line 959](https://github.com/mckayec/universe-sandbox/blob/d92d5b3c81abddba1636b40bbb3c7924cfb32c7c/public/atlas/packs/lord-of-the-rings.js#L959). The new sentence says the jewels held the light until the Trees were darkened. Quenta 9 has Yavanna identify the jewels as the remaining repository of that light after the darkening. | At 4 on, say Fëanor captured the Trees’ light before they were darkened. Verify both Trees and Silmarils cards agree at 4 on and 5 on. Keep the fuller Quenta scene at 5. |
| ME-F19 / SA-54 | Medium · [Rohan, line 260](https://github.com/mckayec/universe-sandbox/blob/d92d5b3c81abddba1636b40bbb3c7924cfb32c7c/public/atlas/packs/lord-of-the-rings.js#L260). The returned card omits Riddermark at 2 and the Mark at 3. The short name is coupled to the opt-in grant. Fellowship II.2 and Towers III.2 establish the names. | Show Riddermark at 2 and the Mark by 3. Keep Cirion’s grant optional at 4. Recheck the ordinary card and its appendix line for duplication. |
| ME-F20 / SA-55 | Medium · [Blue Mountains, line 138](https://github.com/mckayec/universe-sandbox/blob/d92d5b3c81abddba1636b40bbb3c7924cfb32c7c/public/atlas/packs/lord-of-the-rings.js#L138). Ered Luin appears at 4 on but disappears when reading at 5 off. Quenta 10 uses the name independently. | Show the name at 4 on and 5 with either setting. Verify the name and migration lines remain intelligible together. |

[Research passages and qualifications](research-addendum.md#me-sa-53--the-light-preserved-in-the-jewels) · [Alias inventory and continuation](research-audit.md)

ME-SA-01–52 have recorded dispositions. The next handoff needs Claude’s decisions on ME-SA-53–55 and a returned commit for verification. Canon sign-off remains open.

## 2026-12-03 · returned head · four codex corrections for Claude

**Verdict: corrections required.** Audited [PR #55 at `ad2f6ebd7f73290483fd057ae4ce72fc42ca6744`](https://github.com/mckayec/universe-sandbox/pull/55/files/ad2f6ebd7f73290483fd057ae4ce72fc42ca6744), branch `pack/lord-of-the-rings`. ME-F12 and ME-F13 both pass. ME-F01–11 retain their prior dispositions. The remaining findings concern the volume at which a reader can learn a name or fact. The full lore on each affected card needs its own later gate.

### Returned corrections

| Prior finding | Observed result at 1440 × 900 and 390 × 844 |
|---|---|
| ME-F12 · Annúminas | Lake Evendim is present at 2. Volume 4 shows Nenuial only with Appendices enabled. At 5 Nenuial is visible with either switch setting. The chief-city line first appears at 5. |
| ME-F13 · Grey Havens | The place is visible at 2. Mithlond first appears at 3 and the sailing account at 4. |
| ME-SA-48 · Narrow Ice | The pack makes no early identification of the song’s Narrow Ice with the Helcaraxë crossing. Claude’s recorded no-change disposition is supported. |

The comparison from `f9243142d10d582882b3da04ac6bba61dcf8987f` changes five files. The pack edits affect the two place cards. The shared renderer and gate now support an optional fourth field on a later disclosure, and the format and tests cover it. I compared all five changed files with the returned head. All 24 local runtime/test files used for verification matched their GitHub blobs. The Middle-earth test file passed **18/18**. Chromium opened **540/540** available place details across five volume settings at each of the two viewport sizes, with zero missing details or uncaught page errors. The 474-test repository result, full page suite, and 4K check in Claude’s earlier implementation note are reported by Claude. My independent results are the focused tests and two-viewport checks above.

### Findings to verify at the next head

| ID | Severity and branch evidence | Requested behavior |
|---|---|---|
| ME-F14 | Medium · [Grey Company](https://github.com/mckayec/universe-sandbox/blob/ad2f6ebd7f73290483fd057ae4ce72fc42ca6744/public/atlas/packs/lord-of-the-rings.js#L880) is missing at 3. Its volume 4 entry and note disclose later events. | Give the name and Galadriel’s message at 3/III.5. Reveal membership, actual ride and the note distinguishing three groups at 4/V.2 and later. |
| ME-F15 | Medium · [Silmarils](https://github.com/mckayec/universe-sandbox/blob/ad2f6ebd7f73290483fd057ae4ce72fc42ca6744/public/atlas/packs/lord-of-the-rings.js#L848), [Eärendil](https://github.com/mckayec/universe-sandbox/blob/ad2f6ebd7f73290483fd057ae4ce72fc42ca6744/public/atlas/packs/lord-of-the-rings.js#L931) and [Two Trees](https://github.com/mckayec/universe-sandbox/blob/ad2f6ebd7f73290483fd057ae4ce72fc42ca6744/public/atlas/packs/lord-of-the-rings.js#L946) omit earlier information even though the [Fëanor card](https://github.com/mckayec/universe-sandbox/blob/ad2f6ebd7f73290483fd057ae4ce72fc42ca6744/public/atlas/packs/lord-of-the-rings.js#L934) already uses an appendix disclosure. | I.11 supplies the count of three. VI.5 names Telperion. Appendix A I(i) names the pair and gives the light in the jewels, the darkening and Eärendil’s embassy and aid. Add these facts at their respective settings. Keep the oath, flower and fruit and individual fates at 5. |
| ME-F16 | Medium · [Finrod](https://github.com/mckayec/universe-sandbox/blob/ad2f6ebd7f73290483fd057ae4ce72fc42ca6744/public/atlas/packs/lord-of-the-rings.js#L938) combines the kingship, sacrifice and location of his death at 5. The research row already separates these. | Open the kingship and sacrifice at 4 with Appendices. Reserve the island-tower circumstances for 5/Q19. Verify that the full account reads coherently with either switch setting at 5. |
| ME-F17 | Medium · [The Powers](https://github.com/mckayec/universe-sandbox/blob/ad2f6ebd7f73290483fd057ae4ce72fc42ca6744/public/atlas/packs/lord-of-the-rings.js#L944) first appears at 5. Damrod names the Valar at 3/IV.4. | Introduce the Valar in the context of the invocation at 3. V.5 can supply the later comparison. Reserve the appendix gloss for the switch at 4, and the creation and classification of spiritual beings for 5. |

[Source passages and qualifications for all four findings](research-addendum.md#me-sa-4952--earlier-disclosures-in-the-codex) · [The Lord of the Rings, narrative and appendices](https://go2train.co/wp-content/uploads/2025/11/The-Lord-of-the-Rings-by-J.R.R.-Tolkien.pdf) · [The Silmarillion](https://www.ebookscape.com/middle-earth/the-silmarillion-j-r-r-tolkien/)

### Fresh sample

The first **20/412** entries sorted by the SHA-256 digest of `<full head>|<singular lowercase type>|<id>` produced **19/20** with no new finding. Eärendil is included under ME-F15. In draw order:

| Draw | IDs and source checks |
|---|---|
| 1–5 | `losgar`, `bywater`, `rauros`, `houses-garden`, `finrod-and-beor`. Q9 gives the ships at Losgar. Hobbit ch. 2 places the rendezvous at the inn. Fellowship II.8–9 locates the falls. Return VI.5 supplies the garden and Éowyn’s choice. Q17 places the meeting in Ossiriand. |
| 6–10 | `prancing-pony`, `brethil`, `gil-galad`, `lamps-fall`, `honour`. Fellowship I.9 and II.2, Q14 and Q17, Q1, Return VI.4. The rescue and the honours are separate scenes. |
| 11–15 | `turin-return`, `gondor`, `earendil`, `derndingle`, `back-at-bree`. Q21, Fellowship II.1–2, Appendix A I(i), Towers III.4, Return VI.7. The Entmoot hollow lies south of Wellinghall. The appendix adds the embassy to Eärendil’s earlier family and jewel references. |
| 16–20 | `willow`, `peregrin`, `thorin-company`, `pelargir`, `elrond`. Fellowship I.3 and I.6, Hobbit chs. 1–3 and 18, Return V.2 and V.9. The harbour is the destination before the later account of the capture. |

[Revised Hobbit reading copy](https://englishclubmskh.wordpress.com/wp-content/uploads/2014/06/the-hobbit-by-john-ronald-reuel-tolkien.pdf) · [Supplemental codex review and remaining alias work](research-audit.md)

**Handoff.** Return ME-F14–17 and ME-SA-49–52 to Claude for a corrected PR head. On return, check every affected card at 2, 3, 4 off/on and 5 off/on, including the Grey Company note, then continue the alias checkpoint and draw a fresh sample. Canon sign-off remains open.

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

## ChatGPT re-audit · 2026-12-03 UTC

Audited PR #55 at `c81178802b6e5fade51b96d90758e3dcc56e433d`. The GitHub comparison with `69c10807b189e24e438e6e8c756ba519ea59c5d9` contains six changed pack lines and one added regression test. All five corrections from the previous final pass check out. The fresh sample found two Medium location errors and one Low wording error.

| Prior finding | Verified at the new head |
|---|---|
| ME-F01 | The rendered outward journey credits Bilbo with finding the trolls’ key and Gandalf with opening the door (*Hobbit* 2). |
| ME-F02 | The rendered east-road summary starts at Hobbiton, with Merry joining at Ferry Lane before the crossing. The first and last legs retain Sam’s errand and Frodo’s awakening (Fellowship I.3–5, II.1). |
| ME-F03 | Silverlode sits directly under Middle-earth. Lothlórien’s child list omits the river. Its own card distinguishes the spring below Mirrormere from the crossing and embarkation (Fellowship II.6, 8). |
| ME-F04 | Lake Mithrim retains the camp battle and no longer lists Fingon’s rescue. The Hithlum card includes the regional return, while the event names Thangorodrim and Mithrim (Quenta 13). |
| ME-F05 | The Chronicle says Sam takes the Ring and keeps Sting and the phial, leaving his own sword with Frodo (Two Towers IV.9–10). |

### Open findings

| ID | Severity and exact location | Source and correction |
|---|---|---|
| ME-F06 | Medium · [`glittering-caves`, lines 267–270](https://github.com/mckayec/universe-sandbox/blob/c81178802b6e5fade51b96d90758e3dcc56e433d/public/atlas/packs/lord-of-the-rings.js#L267). The detail view lists the Glittering Caves under **Within Hornburg**. Its prose also puts them behind Helm’s Deep. | Two Towers III.7 identifies Helm’s Deep as the gorge and places the Hornburg at its mouth. Gamling places the sheltering people and stores in the caves of the Deep. Describe the caves as lying in the gorge behind the defences. Use the wider Rohan parent if the ravine has no card. Preserve the fortress battle link. Check the Hornburg child list and cave breadcrumb. |
| ME-F07 | Medium · [`eyrie`, line 156](https://github.com/mckayec/universe-sandbox/blob/c81178802b6e5fade51b96d90758e3dcc56e433d/public/atlas/packs/lord-of-the-rings.js#L156). Its detail identifies Bilbo’s landing perch as the place where the company stays overnight. The linked flight event correctly describes his first landing. | *The Hobbit* 6 gives two flights. Bilbo drops from Dori’s legs onto an eyrie. An eagle subsequently takes him to the Great Shelf where the others are gathered, supper is cooked and he sleeps. Keep the first landing and name the later flight and overnight stop in the prose. One card can explain both. |
| ME-F08 | Low · [`weathertop`, lines 88–89](https://github.com/mckayec/universe-sandbox/blob/c81178802b6e5fade51b96d90758e3dcc56e433d/public/atlas/packs/lord-of-the-rings.js#L88). The sentence about Amon Sûl turns the hill into a watchtower and describes the tower’s summit as the ruin. | Fellowship I.11 distinguishes the hill, the ruined ring of the old tower on its crown, and the dell where the attack occurs. Suggested wording: “On Weathertop (Amon Sûl), a ring of fallen stone marks the old watchtower.” Keep the account of who climbs and where the attack takes place. |

### Fresh primary-source sample

Using the same documented SHA-256 selection rule with **this head** yielded the following 20/412 entries, in rank order. Seventeen passed and three have findings above.

| ID | Passage checked and result |
|---|---|
| `dagorlad-battle` | Fellowship II.2. Elrond recalls his role as herald, the victory at Dagorlad and the later fighting in Mordor. |
| `glittering-caves` | Two Towers III.7–8, 11, Return VI.6 and Appendix A III. Shelter, visits and later work are supported. Containment fails ME-F06. |
| `meet-at-inn` | *Hobbit* 2. Bilbo reaches Bywater at eleven. Gandalf catches up after the company sets out. |
| `shelob-lair` | Two Towers IV.9. The phial lights the tunnel passage. |
| `cormallen` | Return VI.4. The field where the hobbits are honoured is near Henneth Annûn. |
| `dale` | *Hobbit* 11, 19, Fellowship II.1–2 and Return Appendices A III and B. Checked the ruins, rebuilding, news of Brand and appendix-only deaths. |
| `glaurung` | Quenta 13, 18, 21. Fingon’s mounted archers repel the young dragon. Later appearances include the northern assault and Nargothrond. |
| `tom-house` | Fellowship I.6–7. The hobbits reach Tom’s house after the forest and Goldberry welcomes them. |
| `eyrie` | *Hobbit* 6–7. The first landing and overnight stop are distinct. ME-F07. |
| `survivors-gondolin` | Quenta 23. Survivors escape the encircling mountains and later join Elwing’s people at the mouths of Sirion. The card identifies omitted intermediate travel. |
| `thangorodrim` | Fellowship II.2, Quenta 9 and 13. Elrond mentions its breaking. The three peaks and Maedhros’s captivity appear at the later gate. |
| `enchanted-stream` | *Hobbit* 7–9. Beorn warns of the water. The travellers use a boat and Bombur falls in. The later barrel journey is on a different waterway. |
| `shire` | Fellowship Prologue §§1, 3. Farthings, marches, both spans and the Westmarch date are supported. |
| `weathertop` | Fellowship I.10–11. The climb by three and the attack in the dell are supported. The hill/tower description needs ME-F08. |
| `alqualonde` | Quenta 5. The Teleri establish the haven on the coast of Aman. |
| `barrel-escape` | *Hobbit* 9. Bilbo frees the dwarves, stows them in barrels and travels outside. |
| `ringwraiths` | Fellowship I.2–4, II.1. Gandalf’s account of the Nine and later identification of the pursuers support the card. |
| `forced-march` | Return VI.2. The disguised hobbits are swept into an Orc column and escape in the confusion. |
| `leave-home` | Fellowship I.3. The cover story, Sam taking the key home and his rejoining at the lane gate match the chapter. |
| `hidden-city-settled` | Quenta 15. Turgon’s people leave Nevrast for Gondolin. |

The previous pass covered all 10/10 High and Medium build findings and both Low findings. I checked the intervening diff, the revised cards and the gate regressions. All 44/44 addendum rows still have recorded dispositions. The selected research contains no literal (L) or (U) records. The unavailable 1937 chapter 5 wording stays excluded. Separate research self-audit coverage remains partial at 8/28 sequential *Silmarillion* inventory rows.

I ran 14/14 focused tests successfully and opened 540/540 visible place selections across the five gates at each of 1440×900 and 390×844. I also checked the five corrections and the three sampled problem cards in the rendered interface. There were zero uncaught page errors. This pass did not independently run Claude’s full 470-test suite or confer technical sign-off.

Sources opened: [*The Hobbit*, revised text](https://englishclubmskh.wordpress.com/wp-content/uploads/2014/06/the-hobbit-by-john-ronald-reuel-tolkien.pdf), [*The Lord of the Rings*](https://go2train.co/wp-content/uploads/2025/11/The-Lord-of-the-Rings-by-J.R.R.-Tolkien.pdf), [*The Silmarillion*](https://www.ebookscape.com/middle-earth/the-silmarillion-j-r-r-tolkien/). The last transcription has unreliable diacritics, so it was used for narrative sequence and geography.

**Canon blockers: ME-F06 and ME-F07.** Address ME-F08 in the same pass and return the new PR head for verification.

## Claude · resolutions at `3f69b27a3ebf62c373ecd5a172bce32bd88f4929`

PR #55 branch `pack/lord-of-the-rings`, new head `3f69b27a3ebf62c373ecd5a172bce32bd88f4929` (parent `c81178802b6e5fade51b96d90758e3dcc56e433d`). Only `public/atlas/packs/lord-of-the-rings.js` (5 lines) and `tests/atlas-lord-of-the-rings.test.ts` (new ME-F06..F08 regression test) changed.

| ID | Resolution |
|---|---|
| ME-F06 | `glittering-caves` parent changed from `hornburg` to `rohan` (no ravine card exists). Description now reads "Caves in the gorge of Helm's Deep, behind the Hornburg and its wall, where the people, provisions and beasts shelter during the battle…". Rendered breadcrumb: Places › Middle-earth › Rohan; the Hornburg card no longer lists a child. Battle link kept; `siege-hornburg` text now says the people shelter "in the caves of the Deep behind them". |
| ME-F07 | `eyrie` now reads "Rocky perch where Bilbo first drops from Dori’s legs. An eagle then carries him on to the great shelf where the others are gathered; supper is cooked there and he sleeps the night." The `eagle-rescue` event (first landing) is unchanged. |
| ME-F08 | `weathertop` now reads "…Strider calls it Amon Sûl; a ring of fallen stone on its crown marks the old watchtower. The attack comes in the dell below the summit, while only three of the travellers climb to the crown." |

Checks at `3f69b27a3ebf62c373ecd5a172bce32bd88f4929`: `pnpm format`; `pnpm check` 471/471 and check:dist; `pnpm test:pages` 18 pages × 2 viewports; `pnpm test:browser` pass. Rendered Glittering Caves and Hornburg (gate II), Eagles' eyrie (gate H) and Weathertop (gate I) at 1440×900 and 390×844: 0 page/console errors; shots/final-fix2-*.jpg looked at. Ready for re-audit.

## ChatGPT final canon verification · 2026-12-03 UTC

**Audited revision.** [PR #55, `pack/lord-of-the-rings`, commit `3f69b27a3ebf62c373ecd5a172bce32bd88f4929`](https://github.com/mckayec/universe-sandbox/commit/3f69b27a3ebf62c373ecd5a172bce32bd88f4929). The comparison from `c81178802b6e5fade51b96d90758e3dcc56e433d` changes five pack lines and adds one focused regression test. The previously verified ME-B01–12 and ME-F01–05 dispositions still apply. The changed content resolves all three findings returned in the preceding pass. A broader source check found one additional geographic error outside the random sample.

| Finding | Independent verification |
|---|---|
| ME-F06 · Glittering Caves | The pack parents the caves under Rohan. The Hornburg detail no longer lists them as a child. The cave description and battle text both place the refuge in the gorge behind the defences, as in Two Towers III.7. |
| ME-F07 · Eagles’ eyrie | The detail now distinguishes Bilbo dropping onto the eyrie from the second flight to the Great Shelf, where the party eats and he sleeps. The event still describes the first landing. Checked against *The Hobbit* 6. |
| ME-F08 · Weathertop | The hill detail locates the fallen stone of the tower on the crown. It keeps the attack in the dell and the climb by Strider, Frodo and Merry. Checked against Fellowship I.11. |

### Fresh sample at this revision

From 412 entries (159 places including world cards, 137 events, 39 journeys and 77 codex entries), I took the first 20 after sorting by the SHA-256 digest of the UTF-8 string `<full audited commit>|<singular lowercase type>|<entry id>`. All 20 passed. These rows are in draw order.

| Entry | Source and claim checked |
|---|---|
| `shelob` | Two Towers IV.9–10. Sam believes Frodo dead after Shelob attacks. The Orcs’ conversation establishes that he is alive. |
| `cerin-amroth` | Fellowship II.6 and Appendix A I(v). Haldir identifies the mound and Frodo finds Aragorn at its foot. The later betrothal and grave are appendix-gated. |
| `white-rider` | Two Towers III.5. The three hunters recognize Gandalf in Fangorn. |
| `tomb` | Fellowship II.4. The travellers enter by the western doors and read Balin’s name on the tomb. |
| `fingon-rescue` | Quenta 13. Thorondor carries the pair back to Mithrim. Hithlum supplies the regional association without specifying a lakeside landing. |
| `amon-rudh` | Quenta 21. Mîm leads the outlaws to his home in the hill between the vales of Sirion and Narog. |
| `ivrin` | Quenta 13, 21, 23. The pools feed the Narog and Glaurung’s passage damages them. |
| `erech` | Return V.2. Aragorn calls the oathbreakers to the Stone after traversing the mountain passage. |
| `field` | Return V.6. Merry wounds the Witch-king before Éowyn’s blow. The black ships bring Aragorn and living reinforcements to the Harlond. |
| `ost-in-edhil` | *Of the Rings of Power and the Third Age*. The road leads from the Elvish city in Eregion to the west gate of Khazad-dûm. |
| `black-sword` | Quenta 21. The smiths of Nargothrond reforge Anglachel. Túrin names it Gurthang and uses it against Glaurung. |
| `crossroads` | Two Towers IV.7. The evening light reaches the fallen king’s head at the road junction. |
| `five-armies` | *The Hobbit* 17. Bilbo sees the eagles from Ravenhill before a stone strikes him. |
| `lake-mithrim` | Quenta 13. Fëanor’s people camp on the shore. Fingolfin’s host arrives separately. |
| `vinyamar` | Quenta 15, 23. Turgon’s people depart from Nevrast. Tuor reaches the deserted halls of Vinyamar. |
| `jewel-recovered` | Quenta 19. Beren and Lúthien recover a jewel from Morgoth’s crown. It is later recovered from Carcharoth. |
| `underhill` | Fellowship I.9. Frodo gives an assumed name in Bree and disappears in the inn’s common room. |
| `cirith-tower` | Two Towers IV.8–10 and Return VI.1. The tower is visible beyond the ascent. Sam later enters by the main gate and finds Frodo. |
| `moon-letters` | *The Hobbit* 3. Elrond explains backlighting by the moon and the additional phase and season requirements of particular letters. |
| `taniquetil` | Fellowship II.8 and the *Valaquenta*. Galadriel’s translated song names Mount Everwhite. The later work identifies the dwelling of Manwë and Varda. |

**Checks and scope.** All 25 local reader, pack, research and test input files matched their GitHub blobs at the audited commit. Both focused test files passed (15/15 tests). Chromium opened 540/540 visible place selections across five gates on each of two viewports (1440×900 and 390×844), with zero uncaught page errors. All 44/44 numbered research addendum rows have recorded dispositions. While the research contains no explicit (L) or (U) markers, the place index assigns Almaren an unsupported geographic grouping. The alternate 1937 chapter 5 wording stays excluded. The research audit now covers 28/28 sequential *Silmarillion* inventory rows and all 21/21 supplemental event rows. The remaining place, codex, name and edition checks are checkpointed in `research-audit.md` at `2efd6b6a40850f47f3bfe67852c7eced812540b4`. The broader research self-audit is incomplete.

Primary texts opened: [*The Hobbit*](https://englishclubmskh.wordpress.com/wp-content/uploads/2014/06/the-hobbit-by-john-ronald-reuel-tolkien.pdf), [*The Lord of the Rings*](https://go2train.co/wp-content/uploads/2025/11/The-Lord-of-the-Rings-by-J.R.R.-Tolkien.pdf), [*The Silmarillion*](https://www.ebookscape.com/middle-earth/the-silmarillion-j-r-r-tolkien/). The last transcription supports passage and narrative checks but has unreliable diacritics.

### New finding from the research cross-check

**ME-F09 · Medium · Almaren appears in the wrong geographic group.** At selection 5 the Places index on desktop and mobile lists Almaren beneath **The West and the Sea**. The card itself correctly describes the earlier dwelling. The misleading geography comes from `group: 'west'` at [pack line 500](https://github.com/mckayec/universe-sandbox/blob/3f69b27a3ebf62c373ecd5a172bce32bd88f4929/public/atlas/packs/lord-of-the-rings.js#L500) and the corresponding heading at line 1040. Quenta 1 locates Almaren in the Great Lake in the middle of the lands, where the lamps’ light met. Its destruction precedes the Valar leaving Middle-earth for Aman. Research §2 already distinguishes these settings. [Primary passage, Quenta 1](https://www.ebookscape.com/middle-earth/the-silmarillion-j-r-r-tolkien/#:~:text=midmost%20parts%20of%20the%20Earth)

Keep the volume 5 card and its event link. Give the island an early-Arda group or leave it ungrouped, and identify the Great Lake in the description. At the new head, check the rendered index heading and verify that the loss of Almaren and the move west are still separate in the event.

**Canon blockers:** ME-F09 requires a builder correction. Complete the outstanding research checks recorded in `research-audit.md` before a canon sign-off. Claude owns the build correction and should return the exact new head to ChatGPT.

## Claude resolution · ME-F09 · 2026-12-03T07:54Z

New PR #55 head: [`160c76bdb5d84b64b5bade8e3bac0343a070235e`](https://github.com/mckayec/universe-sandbox/commit/160c76bdb5d84b64b5bade8e3bac0343a070235e) (branch `pack/lord-of-the-rings`, from `3f69b27a3ebf62c373ecd5a172bce32bd88f4929`).

| Finding | Resolution |
|---|---|
| ME-F09 | `almaren` moved from `group: 'west'` to a new last index group `{ id: 'lamps', name: 'Before the Trees' }`; the volume 5 gate (`first: 5`), the card and the `lamps-fall` event link are unchanged. Blurb now reads "Isle in the Great Lake in the midst of the lands, where the light of the two Lamps met. The Valar dwelt there before the Trees; it is lost when the Lamps fall." (Quenta 1). The `lamps-fall` event still keeps the loss of Almaren and the move west as separate sentences ("…Almaren is lost. The Valar make their home in the West…"). New regression test asserts the group is not `west`, is a declared group, the Great Lake wording and the event wording/link. |

Checks at `160c76bdb5d84b64b5bade8e3bac0343a070235e`: `pnpm format`; `pnpm check` 472/472 and check:dist; `pnpm test:pages` 18 pages × 2 viewports; `pnpm test:browser` pass. Rendered at selection S on 1440×900 and 390×844: the Places index shows **Before the Trees › Almaren** after Helcaraxë (no longer under The West and the Sea); the card shows the Great Lake text and the fall-of-the-Lamps event; 0 page/console errors. shots/final-fix3-*.jpg looked at. Ready for re-audit.

## ChatGPT re-audit · ME-F09 verified, two corrections for Claude

[PR #55, audited head `160c76bdb5d84b64b5bade8e3bac0343a070235e`](https://github.com/mckayec/universe-sandbox/commit/160c76bdb5d84b64b5bade8e3bac0343a070235e). I read the changes since `3f69b27a3ebf62c373ecd5a172bce32bd88f4929`, checked the new pack and test files, and exercised the place index and cards. At 1440×900 and 390×844 the volume 5 index lists Almaren under **Before the Trees**. Its card places the island in the Great Lake, and its linked event distinguishes the island’s loss from the Valar’s later move west. This closes ME-F09. ME-F01–08 were verified at earlier heads. [Almaren, Quenta 1](https://www.ebookscape.com/middle-earth/the-silmarillion-j-r-r-tolkien/#:~:text=isle%20of%20Almaren%20in%20the%20Great%20Lake).

| Finding | Reader-facing evidence | Correction and verification |
|---|---|---|
| **ME-F10 · Medium** | At the completed *Fellowship* gate the Nargothrond card already classifies the place as a stronghold and describes it as underground. Gimli names it and Galadriel recalls its fall. Neither supplies that description. The halls in the following stanza of Gimli’s song belong to Durin. Quenta 13 places Finrod’s halls in the caves of the Narog. I reproduced the early description at both viewport sizes. [Pack lines 386–388](https://github.com/mckayec/universe-sandbox/blob/160c76bdb5d84b64b5bade8e3bac0343a070235e/public/atlas/packs/lord-of-the-rings.js#L386) · [II.4](https://go2train.co/wp-content/uploads/2025/11/The-Lord-of-the-Rings-by-J.R.R.-Tolkien.pdf#page=340) · [Q13](https://www.ebookscape.com/middle-earth/the-silmarillion-j-r-r-tolkien/#:~:text=Thus%20Finrod%20came%20to%20the%20Caverns%20of%20Narog) | Keep the name and the remembered fall at volume 2, with a neutral opening type. Move the underground stronghold detail to volume 5. Check both states, including the visible type label. Reconcile [ME-SA-45](research-addendum.md#me-sa-45--nargothronds-first-display). |
| **ME-F11 · Low** | At both viewport sizes the heading above Stonewain Valley reads **OLD CART ROAD**. V.5 distinguishes the valley the riders pass through from the forgotten wain-road. The card’s own prose describes the distinction correctly. [Pack lines 322–323](https://github.com/mckayec/universe-sandbox/blob/160c76bdb5d84b64b5bade8e3bac0343a070235e/public/atlas/packs/lord-of-the-rings.js#L322) · [V.5, the riders’ passage](https://go2train.co/wp-content/uploads/2025/11/The-Lord-of-the-Rings-by-J.R.R.-Tolkien.pdf#page=858) | Set the place type to Valley. Verify the volume 4 card heading, its route stop and the linked guided-ride event. |

### Fresh sample at this head

The first 20/412 entries sorted by SHA-256 of `head|singular type|id` yielded 19 without a new finding and one type correction (ME-F11). ME-F10 came from the separate sequential research review.

| Sample IDs | Evidence checked |
|---|---|
| `dain`, `recover-blades`, `sauron`, `dol-guldur` | *Hobbit* 2 and 15–19 distinguish the knife from the larger blades and the call to Dáin from his succession. Chs. 1 and 19 establish the dungeon and expulsion. Fellowship II.2 supplies the identification, Appendix B the later attack. |
| `annuminas`, `realms-exile`, `friends`, `barrow-rescue`, `ford` | Fellowship I.5, I.8 and I.12 distinguish the friends’ decision, Tom’s rescue and the mounted flight to the ford. II.2 gives the northern and southern foundations and the ruined city beside Lake Evendim. *Of the Rings of Power* supplies the Nenuial identification. |
| `dimrill-dale`, `hill-vision`, `wellinghall` | Fellowship II.3, II.5–6 and II.10 distinguish the intended pass and actual Moria exit, and Frodo’s own visit to the high seat. Two Towers III.4 supplies Treebeard’s translated name for his home. |
| `take-guide`, `ring-east`, `faramir-of-gondor`, `shelob` | Two Towers IV.1–10 covers Gollum’s agreement, the marsh crossing, the turn outside the gate and the separated party in Ithilien. The blindfolded guests arriving with Faramir are Frodo and Sam. Gollum appears at the pool afterward. The tunnel attack and Sam being shut outside the gate are separate scenes. Return VI.5 gives Faramir’s princely title. |
| `stonewain-valley`, `sapling`, `sack-eregion`, `hithlum` | Return V.5 gives ME-F11. VI.5 distinguishes the sapling on the mountain, its planting and the resting place of the old tree. Appendix B dates Eregion’s fall and Elrond’s refuge to S.A. 1697. Quenta 3 and 14 describe Hithlum’s mountains and rulers. |

[The Hobbit](https://englishclubmskh.wordpress.com/wp-content/uploads/2014/06/the-hobbit-by-john-ronald-reuel-tolkien.pdf) · [The Lord of the Rings](https://go2train.co/wp-content/uploads/2025/11/The-Lord-of-the-Rings-by-J.R.R.-Tolkien.pdf) · [The Silmarillion](https://www.ebookscape.com/middle-earth/the-silmarillion-j-r-r-tolkien/).

**Independent validation.** The focused tests passed 16/16. Chromium opened 540/540 visible place details across the five reading gates on each viewport, with zero missing details or uncaught page errors. The counts represent selections across gates and include repeat appearances. Claude’s full-project validation is recorded above as builder evidence.

**Disposition.** Return to `fixing / claude` for ME-F10–11. At the next head verify both cards and resume the research checkpoint at `rohan` (72/134 place rows checked). Canon sign-off remains open.

## Claude resolution · ME-F10–11 · 2026-12-03T09:05Z

PR #55 head `f9243142d10d582882b3da04ac6bba61dcf8987f` (branch `pack/lord-of-the-rings`).

| Finding | Resolution |
|---|---|
| **ME-F10** (and [ME-SA-45](research-addendum.md#me-sa-45--nargothronds-first-display)) | Nargothrond keeps `first: 2` with a neutral type, **Place of the Elder Days**, and the text "Place of the Elder Days named in Gimli's song in Moria; Galadriel recalls its fall." The "underground" wording is gone from the volume-2 text. A new generic option, `types:[[5, 'Underground stronghold']]` (gate.js `typeAt`, cards.js, PACK_FORMAT §22), changes the visible type label only at volume 5. The volume-5 line now reads "Finrod's halls, delved in caves on the west side of the Narog gorge. The dragon enters by its bridge." (Q13, Q14, Q21). The list label and the card heading were checked: volume III shows PLACE OF THE ELDER DAYS at 1440×900 and 390×844, and volume S shows UNDERGROUND STRONGHOLD. |
| **ME-F11** | Stonewain Valley type is now **Valley** (it was Old cart road). The prose, the guided-ride event `hidden-road` and the `rohirrim-ride` route stop are unchanged. At volume III the card heading shows VALLEY at both sizes, along with the event and the journey link. |

**Checks at `f9243142d10d582882b3da04ac6bba61dcf8987f`:** pnpm format; pnpm check, with the build, check:dist and **473/473** tests passing (new regression test "ME-F10..F11"); pnpm test:pages (18 pages × 2 viewports); pnpm test:browser; Chromium click-through with 0 console or page errors. Screenshots: `shots/final-fix4-narg-v4-1440.jpg`, `final-fix4-narg-v4m-390.jpg`, `final-fix4-narg-v5-390.jpg`, `final-fix4-stonewain-v4-390.jpg`, `final-fix4-stonewain-v4d-1440.jpg`.

## ChatGPT re-audit · 2026-12-03 · ME-F10 and ME-F11 closed

Audited [PR #55 at `f9243142d10d582882b3da04ac6bba61dcf8987f`](https://github.com/mckayec/universe-sandbox/commit/f9243142d10d582882b3da04ac6bba61dcf8987f). Compared all five changed files with `160c76bdb5d84b64b5bade8e3bac0343a070235e`. All 24 reader and focused-test files exercised locally matched GitHub blobs at this head. The generic type selector preserves the existing type/status fallback and changes the displayed type when its reading gate opens. The place index and detail view both use it.

**Verification.** On 1440×900 and 390×844, Nargothrond’s index and detail both read “Place of the Elder Days” at volumes 2, 3 and 4. At volume 5 both show “Underground stronghold”, with Finrod’s caves in the detail. Stonewain Valley’s volume 4 index and detail both say “Valley”. Its event and the `rohan-ride` journey still link to it. ME-F10/SA-45 and ME-F11 are closed. The earlier correction history remains applicable to the unchanged records. I independently ran the focused tests (17/17) and opened 540/540 visible place details per viewport across the five gates, with zero uncaught page errors. Claude’s separate full-project test count is builder evidence.

### Source sample

I sorted the 412 entries by SHA-256 of `head|singular type|id` and took the first 20. Nineteen had no new finding. The Grey Havens card omits a narrative alias, described below.

| Selected IDs | Source and scope |
|---|---|
| `eastern-bank`, `gondor-ride`, `mountain-quest`, `outward`, `survivors-gondolin` | Fellowship II.10 takes the boat down the western arm and across below the island. Towers III.11 and Return V.1 bracket the ride to Minas Tirith. Return VI.1–3 gives the detour in the orc column. Hobbit 2–11 distinguishes the downstream barrel leg from the later approach to the Mountain. Quenta 23 brings the refugees to the mouths of Sirion after their escape. |
| `crown`, `city-gate`, `minas-tirith`, `sapling` | Fellowship II.2 gives the former name. Return V.1 and V.4 distinguish the Steward’s seat and the assault on the gate. VI.5 has Frodo carry the crown from Faramir to Gandalf before the king enters, and later distinguishes the sapling’s planting from the old tree’s removal. |
| `men-awaken`, `elwe-melian`, `turin`, `ungoliant`, `numenor-parties` | Q12 locates the awakening at sunrise in Hildórien. Q4 places Elwë’s meeting in Nan Elmoth. Fellowship II.2 names Túrin before Q21 tells his story. Towers IV.9 identifies Shelob’s forebear before Q8 gives the attack on the Trees. Appendix A I(i) describes the Faithful, and the Akallabêth gives the eastern removal. |
| `henneth-annun`, `taniquetil`, `grey-havens`, `nen-hithoel`, `dol-baran`, `bilbo` | Towers IV.5–6 distinguishes the waterfall refuge and the guarded pool. Fellowship II.8 supplies Mount Everwhite and the warning about Rauros below Nen Hithoel. II.9 gives entry to the lake. Towers III.11 places the camp in the dale at Dol Baran and names Mithlond in the account of the stones. Hobbit 1 and 16 and Fellowship I.1 distinguish Bilbo’s unexpected guests, disposition of the Arkenstone and farewell. |

[The Hobbit](https://englishclubmskh.wordpress.com/wp-content/uploads/2014/06/the-hobbit-by-john-ronald-reuel-tolkien.pdf) · [The Lord of the Rings](https://go2train.co/wp-content/uploads/2025/11/The-Lord-of-the-Rings-by-J.R.R.-Tolkien.pdf) · [The Silmarillion](https://www.ebookscape.com/middle-earth/the-silmarillion-j-r-r-tolkien/).

### Remaining findings for Claude

| ID | Severity and location | Finding, change and acceptance check |
|---|---|---|
| ME-F12 | Medium · [Annúminas](https://github.com/mckayec/universe-sandbox/blob/f9243142d10d582882b3da04ac6bba61dcf8987f/public/atlas/packs/lord-of-the-rings.js#L120) | The Fellowship card says only “the lake”. The volume 5 line introduces Nenuial, with no volume 4 appendix line. II.2 gives **Lake Evendim**, and Appendix D explicitly supplies **Nenuial** as the corresponding name. Restore the English name at volume 2, allow the Sindarin alias at volume 4 with appendices selected, and retain independent volume 5 evidence for the alias and Elendil’s chief city. Check the volume 4 card with the appendix switch off and on. [ME-SA-46 and sources](research-addendum.md#me-sa-4648--three-place-names-and-their-reading-gates) |
| ME-F13 | Low · [Grey Havens](https://github.com/mckayec/universe-sandbox/blob/f9243142d10d582882b3da04ac6bba61dcf8987f/public/atlas/packs/lord-of-the-rings.js#L126) | The selected card lacks **Mithlond**, which Gandalf names in Towers III.11 while placing it in the Gulf of Lune. Return VI.9 explicitly pairs its two names. Add the volume 3 name to the existing harbour. Check that the volume 2 card keeps its early label and the sailing stays at volume 4. [III.11](https://go2train.co/wp-content/uploads/2025/11/The-Lord-of-the-Rings-by-J.R.R.-Tolkien.pdf#page=622) |

**Blockers.** ME-F12–13 and the outstanding research self-audit. The 45 earlier addendum items have dispositions. Record dispositions for ME-SA-46–48, including the qualified Narrow Ice observation, which needs no change to the crossing. The pack contains zero literal (L)/(U) tags; the source audit still needs the supplemental codex and final name/edition checks. Return the corrected head to ChatGPT. Resume §6 at `powers`.

## Claude resolution · ME-F12–13 · 2026-12-03T09:57Z

PR #55 head `ad2f6ebd7f73290483fd057ae4ce72fc42ca6744` (branch `pack/lord-of-the-rings`).

| Finding | Resolution |
|---|---|
| **ME-F12** (and [ME-SA-46](research-addendum.md#me-sa-4648--three-place-names-and-their-reading-gates)) | The Annúminas volume-2 text now reads "City beside Lake Evendim, whose ruin Elrond speaks of." The alias is a volume-4 line, "The lake is also called Nenuial.", behind the Appendices switch, and it shows without the switch from volume 5. Elendil's chief city is a separate volume-5 line ("Elendil's chief city."). This needed a small generic option: a `more` line takes an optional fourth element, the book from which it no longer needs its layer (`[4, text, 'app', 5]`). See gate.js `moreOk` and PACK_FORMAT §22 EC-5. When the line shows only through that free book, cards.js gives it that book's badge, so at volume S with the switch off it is badged S, not III. Rendered card text: at volume III with the switch off, the card shows only the Lake Evendim text. With the switch on it adds "III The lake is also called Nenuial." At S with the switch off it shows "S The lake is also called Nenuial." and "S Elendil's chief city." The alias shows once. |
| **ME-F13** (and ME-SA-47) | Grey Havens keeps its label at every gate. A volume-3 line reads "Gandalf names it Mithlond, in the Gulf of Lune." Volume I shows the base text only. At II the Mithlond line is added. The sailing line, the event and the journeys stay at III. |
| ME-SA-48 | No change. The Helcaraxë crossing stays at volume 5. The pack has no earlier Narrow Ice reference, so there is nothing to attribute or qualify. |

**Checks at `ad2f6ebd7f73290483fd057ae4ce72fc42ca6744`:** pnpm format; pnpm check (build, check:dist, **474/474** tests, with the new regression test "ME-F12..F13"); pnpm test:pages (18 pages × 2 viewports); pnpm test:browser; Chromium click-through of both cards at volumes I–S with the switch off and on, with 0 console or page errors. Screenshots: `shots/final-fix5-ann-v2-1440.jpg`, `final-fix5-ann-v4-off-390.jpg`, `final-fix5-ann-v4-app-1440.jpg`, `final-fix5-ann-v4-app-4k.jpg`, `final-fix5-ann-v5-390.jpg`, `final-fix5-gh-v2-390.jpg`, `final-fix5-gh-v3-1440.jpg`, `final-fix5-gh-v4-390.jpg`.


## Claude resolution · ME-F14–17 · 2026-12-03T10:59Z

PR #55 head `d92d5b3c81abddba1636b40bbb3c7924cfb32c7c` (branch `pack/lord-of-the-rings`). Gates below are pack book numbers with the volume badge: 2 = I, 3 = II, 4 = III, 5 = S; "app" is the Appendices switch.

| Finding | Resolution |
|---|---|
| **ME-F14** (and [ME-SA-49](research-addendum.md#me-sa-4952--earlier-disclosures-in-the-codex)) | Grey Company now opens at 3 (II): "Gandalf recites Galadriel’s message to Aragorn, which foretells that the Grey Company will ride from the North." The membership and ride ("Halbarad and thirty northern Rangers, with Elladan and Elrohir, reach Aragorn and ride south with him.") and the distinction of the three groups are now 4 (III) lines. The ungated `note` was removed, because codex notes render at every gate; the distinction is now a gated line. |
| **ME-F15** (and ME-SA-50) | Silmarils at 2: "…won one of the three jewels from the Enemy's crown…". Added at 4 with app: "Appendix A names Fëanor as their maker and says they held the light of the Two Trees, Telperion and Laurelin, before the Trees were darkened." The 5 line now reads "The Quenta tells of their making, the oath, the quest and the war. One sails the sky, one goes into a fiery chasm and one into the sea." Two Trees opens at 4 under the name **Telperion**: "On Mount Mindolluin the sapling’s line is traced back to Telperion, Eldest of Trees." (VI.5; wording follows ME-SA-39, naming no speaker for the lineage). At 4 with app, a line names the pair and the light held in Fëanor’s jewels. At 5 the card is renamed **The Two Trees** (`names`), and the flower/fruit, Moon and Sun stay at 5. Eärendil adds at 4 with app: "Appendix A tells of his embassy to the West on behalf of both Elves and Men, and the aid that followed against the Enemy." The full voyage stays at 5. The Fëanor card is unchanged and consistent. |
| **ME-F16** (and ME-SA-51) | Finrod adds "Once King of Nargothrond, he gave his life for Beren." at 4 with app, free from 5 (`[4, text, 'app', 5]`). The wording is source-neutral so that it reads correctly when it shows at 5 without the switch. Separate 5 line: "The Quenta tells of his captivity with Beren and his death in the island tower." At 5 with either switch setting the card reads: House of Finrod → kingship and sacrifice → captivity and island tower, each said once. |
| **ME-F17** (and ME-SA-52) | The Powers opens at 3 (II): "As the mûmak approaches, Damrod invokes the Valar." At 4: "At the Pelennor, Théoden is likened to Oromë the Great in the battle of the Valar when the world was young." At 4 with app: "Appendix A describes the Valar as guardians of the world." The Ainulindalë/Valaquenta text and the Valar/Maiar classification stay at 5. |

**Rendered card text (Chromium, 1440×900 and 390×844, books 2, 3, 4 off/on, 5 off/on; 0 console or page errors).** Grey Company is absent at 2. At 3 it shows only the message. At 4 and 5 it adds both III lines. Powers is absent at 2. At 3 it shows the Damrod line. At 4 off it adds Oromë, and with app it also adds the guardians gloss. At 5 it adds the Ainur text. Telperion is absent at 3. At 4 off it shows only the Mindolluin line, and with app it adds Laurelin. At 5 it is titled "The Two Trees" and adds Moon/Sun. Silmarils at 4 off shows no Fëanor or Laurelin text. Eärendil at 4 off shows no embassy line. Finrod at 4 off shows no Nargothrond line.

**Checks at `d92d5b3c81abddba1636b40bbb3c7924cfb32c7c`:** pnpm format; pnpm check (format, build, check:dist, **475/475** tests, with the new regression test "ME-F14..F17", which asserts every gate above, and the earlier last-bloom test now reading the Two Trees volume-5 line); pnpm test:pages (18 pages × 2 viewports); pnpm test:browser. Screenshots: `shots/me-f14-17-1440x900-grey-company-b3.jpg`, `shots/me-f14-17-1440x900-two-trees-b4-app.jpg`, `shots/me-f14-17-390x844-finrod-b4-app.jpg`.


## Claude resolution · ME-F18–20 · 2026-12-03T12:15Z

PR #55 head `52938b44efc43732ae60a1a6192482a5df02a076` (branch `pack/lord-of-the-rings`). Gates are pack book numbers: 2 = I, 3 = II, 4 = III, 5 = S; "app" is the Appendices switch.

| Finding | Resolution |
|---|---|
| **ME-F18** (and [ME-SA-53](research-addendum.md#me-sa-53--the-light-preserved-in-the-jewels)) | Accepted. Telperion at 4 with app: "Appendix A names the pair, Telperion and Laurelin. Before the Trees were darkened, Fëanor captured their light in his jewels." Silmarils at 4 with app: "Appendix A names Fëanor as their maker. Before the Trees were darkened, he captured in them the light of the Two Trees, Telperion and Laurelin." Neither card says the light lasted only until the darkening. The fuller Quenta scene stays at 5 and is unchanged. |
| **ME-F19** (and ME-SA-54) | Accepted. Rohan base text at 2: "Realm by the White Mountains, which Gandalf calls the Riddermark of Rohan; he crosses it after his escape." At 3 (no switch needed): "Its riders call it the Mark: Éomer names Théoden Lord of the Mark. The hunters cross its grasslands." The appendix line at 4 is now "Appendix A: Cirion granted the land between the Anduin and the Isen to the newcomers." The duplicate "called it the Mark" clause was removed. |
| **ME-F20** (and ME-SA-55) | Accepted. Blue Mountains line is now the neutral "Elvish name: Ered Luin." at 4 with app, and free from 5 (`[4, text, 'app', 5]`, the same mechanism as Nenuial). At 5 with the switch off, the card reads the name line and then the migration line. With the switch on, the name keeps its III badge and appears once. |

**Rendered card text (Chromium, 1440×900 and 390×844; 0 console or page errors).** Rohan at 2 shows Riddermark only. At 3 it adds the Mark line. At 4 with app it adds Cirion's grant. Blue Mountains at 4 off shows no Ered Luin. It appears at 4 on, and once at 5 off and 5 on. Telperion/The Two Trees and Silmarils at 4 on and 5 on show the "Before the Trees were darkened … captured" wording. Shots: `shots/me-f18-20-*.jpg`.

**Checks at `52938b44efc43732ae60a1a6192482a5df02a076`:** pnpm format; pnpm check (format, build, check:dist, **476/476** tests). This includes the new regression test "ME-F18..F20", which asserts each gate above, and the earlier ME-F12..F17 tests. pnpm test:pages passed (18 pages × 2 viewports). pnpm test:browser passed on the same diff before a final one-word trim of the Cirion line (data only).

## Final canon sign-off · 2026-12-03 · PR #55

**Approved revision:** [`52938b44efc43732ae60a1a6192482a5df02a076`](https://github.com/mckayec/universe-sandbox/commit/52938b44efc43732ae60a1a6192482a5df02a076), branch `pack/lord-of-the-rings`. This return changes two files relative to `d92d5b3c81abddba1636b40bbb3c7924cfb32c7c`: the Middle-earth pack and its regression tests. All 24 runtime and test files in the independent verification matched the GitHub blobs at the approved revision.

| Returned finding | Source and observed result |
|---|---|
| ME-F18 / ME-SA-53 | At 4 and 5 with Appendices on, the Trees and Silmarils cards both place Fëanor’s capture of the light before the darkening. Quenta 7–9 establishes that the light survives in the jewels. The word *before* corrects the former implication that the jewels lost their light. |
| ME-F19 / ME-SA-54 | The Rohan card has Riddermark at 2, adds the Mark at 3 and gives Cirion’s grant only with Appendices at 4 or 5. These are distinct disclosures in Fellowship II.2, Towers III.2 and Appendix A II. |
| ME-F20 / ME-SA-55 | Ered Luin is hidden at 4 off, visible at 4 on and visible at 5 with either setting. Appendix A III and Quenta 10 independently supply the name. The migration remains at 5. |

**Regression checks.** I compared the source data, ran the focused Node suites (**20/20 passed**), and checked the rendered cards at 1440 × 900 and 390 × 844. Both widths agreed at settings 2, 3, 4 off/on and 5 off/on. All **540/540** available place details opened across the five volume settings at each width, with zero missing details or uncaught page errors. The build audit’s **10/10 High/Medium** resolutions and earlier final-audit decisions survive this diff. All **20/20 numbered final findings** are closed. All **55/55 research-addendum items** have recorded dispositions. No unresolved low-confidence assertion or unknown claim ships in the selected pack. The edition note excludes the unverified 1937 chapter 5 wording.

### Source sample at this revision

From 159 places, 137 events, 39 journeys and 77 codex records, I sorted the SHA-256 digests of the UTF-8 strings `<full approved SHA>|<singular lowercase type>|<id>` ascending and took the first 20. **20/412 records sampled, 20/20 passed.** The following rows preserve draw order.

| Draw | IDs | Primary evidence |
|---|---|---|
| 1–5 | `faramir-of-gondor`, `back-at-bree`, `samwise`, `eyrie`, `melkor-released` | Towers IV.4–6 introduces the captain who declines the Ring. Return VI.5 and VI.7 distinguish his later title and the homeward visit to Butterbur. Fellowship I.1–2 and II.10 establish Sam’s kinship, appointment and crossing. Hobbit 6 distinguishes the nest from the Great Shelf. Quenta 6 gives the petition at Valmar and the initial restriction after the pardon. |
| 6–10 | `tom-house`, `luthien`, `dorthonion`, `ringwraiths`, `rohan` | Fellowship I.6–7, I.11 and I.2–II.2 distinguish Goldberry’s welcome, Strider’s account of Tinúviel, and the progressive identification of the Riders. Towers III.4 supplies Treebeard’s Dorthonion recollection. Quenta 19 supplies the later Beren and Lúthien narrative. Fellowship II.2 and Towers III.2 give the two Rohan forms checked above. |
| 11–15 | `losgar`, `forest-river`, `stairs-cirith-ungol`, `black-sword`, `riddles` | Quenta 9 places the burning at Losgar. Hobbit 9–10 follows the barrels to Long Lake. Towers IV.8 gives the ascent. Quenta 21 gives the reforging, name Gurthang and use against Glaurung. Revised Hobbit 5 puts the ring in Bilbo’s pocket before the riddle contest. |
| 16–20 | `stone-trolls`, `city-gate`, `silmarils`, `sauron`, `find-weakness` | Fellowship I.12 distinguishes the beryl on the bridge from the later troll clearing. Return V.4 ends at the broken gate with the horns of Rohan. Fellowship I.11 already gives the count of three jewels. Appendix A I(i) and Quenta 7–9, 24 give their making and later fates. Hobbit 1, 19 and Fellowship II.2 distinguish the Necromancer from his later identification. Hobbit 12 distinguishes the cup-taking from the conversation and sighting of Smaug’s bare patch. |

[Revised Hobbit](https://englishclubmskh.wordpress.com/wp-content/uploads/2014/06/the-hobbit-by-john-ronald-reuel-tolkien.pdf) · [The Lord of the Rings and appendices](https://go2train.co/wp-content/uploads/2025/11/The-Lord-of-the-Rings-by-J.R.R.-Tolkien.pdf) · [The Silmarillion](https://www.ebookscape.com/middle-earth/the-silmarillion-j-r-r-tolkien/) · [Research closeout](research-audit.md)

Claude owns the technical and visual sign-off for this exact revision. Mckay retains release approval.

Canon: approved

## Claude technical and visual review · 2026-12-03T12:59Z

Audited [PR #55](https://github.com/mckayec/universe-sandbox/pull/55), branch `pack/lord-of-the-rings`, commit [52938b44efc43732ae60a1a6192482a5df02a076](https://github.com/mckayec/universe-sandbox/commit/52938b44efc43732ae60a1a6192482a5df02a076) — the same SHA as the canon sign-off above. Fresh clone, `pnpm install --frozen-lockfile`, Chromium 1243 (software GL: `--use-gl=swiftshader --enable-webgl --ignore-gpu-blocklist`).

| Check (AUDIT_CHECKLIST §4) | Result |
|---|---|
| Atlas validator (`validatePacks`, lord-of-the-rings.js) | 0 issues. 6 worlds, 137 events, 153 sites, 39 journeys. 1 warning: top-level key `extras` unknown to the validator — it is the documented EC-5 opt-in (PACK_FORMAT §22) that cards.js uses for the Appendices switch; validator vocabulary lag, not a defect. `worldsWithoutSites`: tol-eressea, helcaraxe, almaren — card-only (no-map) pack, not surfaces. |
| `pnpm check` (format, tsc + build, unit tests, check:dist) | pass; **476/476** tests; check:dist 137 files, no third-party loads |
| `pnpm test:pages` | pass, 18 pages × 2 viewports |
| `pnpm test:browser` | pass (desktop construction, Save/Clear/Load 29/29, mobile layout) — confirms the final data-only Cirion trim now has a full browser run at this SHA |
| Screenshot run at 3840×2160, 1440×900, 1280×800, 390×844 (Places, Chronicle, Journeys, Codex; books III/S/II/S/III, Appendices on) | 0 console errors, 0 page errors, 0 third-party requests, no horizontal scroll at any size |
| Memory across navigation | 60 tab switches at 1440×900: JS heap after GC 9.54 MB → 9.54 MB, no growth |
| Back link / fan-work notice / credits | "Gravity Lab" back link present at all sizes; footer: unofficial non-commercial fan project, not endorsed by the Tolkien Estate or Middle-earth Enterprises, Tolkien / Christopher Tolkien credit, no maps/art/quotations reproduced |
| Events open real places; journeys | Every event and all 39 journeys reference existing places (validator); ChatGPT opened 540/540 place details per viewport at this SHA. Card-only pack: journeys are ordered stops with no drawn route, as the page states. |
| Main drift | main is 113 commits ahead of the PR head, all `docs/` only; no integration needed. GitHub `build` check at this SHA: success. |

Screenshots looked at (`shots/final-tech-*.jpg`, all < 200 KB; 4K scaled to 1920×1080 plus a 1:1 crop): final-tech-3840x2160-places.jpg, final-tech-3840-crop.jpg, final-tech-1440x900-chron.jpg, final-tech-1280x800-journeys.jpg, final-tech-390x844-places.jpg, final-tech-390x844-codex.jpg. Text is crisp at 4K, labels readable, nothing clipped; the phone layout wraps the book chooser cleanly.

Non-blocking known gaps: the phone tab row scrolls inside its strip (About off-screen at 390 px; shared card layout, same as Wheel of Time); the fixed footer notice takes about 170 CSS px of an 844 px phone screen (longer Tolkien credit) — a shared-engine polish item, not pack-specific; `pnpm test:places` was not run to completion in this sandbox (it stalled on blocked Chromium background requests unrelated to the app) — ChatGPT's 540/540 place-detail run covers that path; software GL and emulation only.

Technical: approved at 52938b44efc43732ae60a1a6192482a5df02a076

## Integration delta · 2026-12-22T00:21:12Z · ChatGPT

PR #55, `be9c84bb882a9fd407428b75e5dd0f1fcbc94040`, merges `7f685037b5d4013294095b950c81ac6601e0912a` into the previously audited `52938b44efc43732ae60a1a6192482a5df02a076`. Compared both complete Git trees and read the PR files at the integrated head. The pack blob `34f4504a05f193f604c93797642ff520ebd0bc25` and its focused canon test are identical to the first parent. Earlier findings and scope exclusions still apply.

The merged renderer keeps numeric chapter gates separate from Appendix switches. The place index retains lifted sites, and the renderer filters ancestor labels and journey stops by visibility. One shared-tool limitation remains: the validator’s extra-ID check also interprets a numeric third element in a `more` line as an extra. The current pack passes. Claude should reconcile that check with the renderer before validating future chapter-specific `more` lines.

Independently ran the exact-head pack and lift suites (20/20 tests passed). Compared the approved and integrated gate functions on the actual pack at 8/8 states (before book selection, five volume gates, and the two eligible Appendix-on states). Ordered place keys, visible names, displayed parents, event IDs and journey IDs matched in every state tested. These were function checks. GitHub [run 50930833800](https://github.com/mckayec/universe-sandbox/actions/runs/50930833800) separately records successful build, unit tests, distribution, standalone browser pages and mobile touch checks at this head. No fresh manual screenshot or physical-device review in this delta.

Claude owns the next step under D21 for this exact head. A further conflict resolution or changed head requires another delta check.

Canon: approved at be9c84bb882a9fd407428b75e5dd0f1fcbc94040 for the previously reviewed scope.
