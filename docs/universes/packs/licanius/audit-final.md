# Licanius final canon audit

**Sign-off withheld at `766a7627fcac419ae2ca8294ceb16ba02b50e3e5`, PR #50, `pack/licanius`.** The corrected coalition card passes. The [research review](research-review.md) records two independent corroborations out of ten and no primary novel audit out of three. Both affect canon clearance; the third novel contributes publisher-premise cards only.

## Sample and findings

Population: all 29 seed IDs in research-file order, including the three journey bullets. Fisher–Yates without replacement, seeded from the first eight hex digits of the audited SHA, using unsigned LCG (1664525, 1013904223) and floor(u32 × remaining / 2^32). The first 20 records gave the groups below.

| Checked IDs | Source judgment |
|---|---|
| le01, caladel, desriel, boundary, lj01, le02, res-kartha | The first recap supports the school departure, Desriel crossing, barrier and displacement at Deilannis. The journey is an ordered subset of stops. The book-I Res Kartha card stops at the Lyth dwelling. [Author recap, pp. 1, 3–6, 8](https://jamesislington.com/ShadowRecap.pdf) |
| lc02, lc03, lc04, lc05 | The historical preface connects Andrael to the blade, the time device to Deilannis and the Lyth to the displaced Darecians. LC05 distinguishes two characters' interpretations. [Combined recap, pp. 1–4](https://jamesislington.com/EchoRecap.pdf) |
| alkathronen, lj03, daren-tel, lj02, ilshan-gathdel-teth | The recap identifies the snow-covered city, movement north, the family estate, the capital return and the place of captivity. The journeys omit intermediate stops and imply no distance. [Combined recap, pp. 15–20](https://jamesislington.com/EchoRecap.pdf) |
| le05 | Asha investigates the disappearance of the Shadows. The card uses the LR-01 correction. [Book II description](https://www.hachettebookgroup.com/titles/james-islington/an-echo-of-things-to-come/9780316274128/) |
| lc06, le03, le04 | Captivity, the repaired Boundary and the threat to Andarra are supported at premise level. LE04 states Wirr's objective without asserting success. Its book-III gate and premise qualification remain intact. [Book III description](https://www.hachettebookgroup.com/titles/james-islington/the-light-of-all-that-falls/9780316274173/) |

20/20 records checked at the source level identified above. LB-01 (the only Medium build finding) and LB-02 remain closed. The L2-01–05 dispositions cover the editorial Caladel label, completed-through gate convention, book-III limitations, independent evidence and nonspatial journeys. Later history stays out of the early Res Kartha card. No sampled uncertain inference needs promotion to fact.

**Continuation.** Keep the 29-record prototype and its source labels. Supply the eight missing independent corroborations with claim-level locators and resolve the primary-text clearance recorded in §5 before returning this head for sign-off. The sampled recaps share authorship and overlapping text. Duplicate excerpts and publisher listings cannot fill those eight slots.

## Final review after R3 integration · 2026-11-27

Reviewed [PR #50](https://github.com/mckayec/universe-sandbox/pull/50) at `766a7627fcac419ae2ca8294ceb16ba02b50e3e5`, pack blob `13e5586d1c89174f3a8189a970c94b53eca1e054`. The PR still contains the exact file sampled above. The same head seed selects the same 20 IDs. I carried forward their recorded source dispositions and reopened the linked sources. This adds zero new sample IDs. The change since the previous verdict is the [claim-level addendum](research-addendum.md) and [Claude’s integration in §7](research-review.md).

The two earlier confirmations and three R3 additions cover 5/10 selected assertions. The located time displacement, capital and Boundary/Andarra orientation agree with the cited secondary accounts. Five entries retain single-author support for part or all of their wording: the Boundary’s composition, Deilannis’s status and location, the intermediate journey stop, the blade’s maker/function, and the Lyth’s origin and survival. The two author recaps overlap and cannot serve as independent witnesses to each other. The only Medium build finding (LB-01) remains resolved: LE04 describes Wirr’s goal and leaves the outcome open, matching the book-three publisher premise. LB-02 also remains closed. The displayed gates still require completed books; the review found no new chapter-level clearance. Whole novels audited: 0/3.

**Blocker — D15.** Mckay’s evidence-scope decision is pending in [DECISIONS.md](../../DECISIONS.md). The bounded evidence review is complete. If the labelled seed scope is accepted, return this head to ChatGPT for the scoped canon disposition; if full coverage is required, assign the outstanding evidence work first. The decision itself does not authorize release.

## D15(c) evidence checkpoint · 2026-11-30

Reviewed [PR #50](https://github.com/mckayec/universe-sandbox/pull/50) at `766a7627fcac419ae2ca8294ceb16ba02b50e3e5`. Mckay selected the labelled prototype scope under D15(c). The previous deterministic sample is retained, with zero new IDs counted.

The pack labels the cards as a seed based on author recaps and publisher descriptions. The 20/29 sample and source locators above apply to the verified identical blob. LB-01 remains closed: LE04 gives Wirr an objective and leaves its outcome open, as in the [third-book premise](https://www.hachettebookgroup.com/titles/james-islington/the-light-of-all-that-falls/9780316274173/). LE05 describes the investigation in the [second-book premise](https://www.hachettebookgroup.com/titles/james-islington/an-echo-of-things-to-come/9780316274128/). LB-02 keeps ordered stops separate from measured geography. I reran the exact-head Licanius tests, 11/11 passed.

Known gaps: 5/10 selected claims independently corroborated, 0/3 whole novels audited, and no chapter-level clearance. Book III contributes publisher-premise material only. The overlapping author recaps count as one witness.

**Disposition: sign-off withheld.** Automatic review rejected recording a canon approval for the batch’s Licanius candidate while research is incomplete. This checkpoint records only what was verified. The outstanding decision for this pack is how to record acceptance of this bounded sample while keeping the research explicitly incomplete. No new research pass is assigned by D15(c).

## D18(b) final canon review · 2026-12-01

Audited [PR #50 at `1b59880a917f84e24b74ad4ddd329df89e41dee3`](https://github.com/mckayec/universe-sandbox/blob/1b59880a917f84e24b74ad4ddd329df89e41dee3/public/atlas/packs/licanius.js). The trimmed seed contains 13 places, 7 events, 3 journeys and 4 concepts. I checked all five D18(b) dispositions against the pack and reopened the cited sources. Four pass. One adjective still needs correction.

| D18(b) record | Result at this SHA |
|---|---|
| boundary | Pass. Both accounts support a supernatural barrier north of Andarra. [Author recap p. 1](https://jamesislington.com/ShadowRecap.pdf) · [Study guide, Ilseth’s warning](https://www.supersummary.com/the-shadow-of-what-was-lost/summary/) |
| lj01 | Pass. The two travellers depart Caladel and later enter Deilannis. The card lists those endpoints only. [Author recap pp. 3, 6](https://jamesislington.com/ShadowRecap.pdf) · [Study guide, departure and pursuit](https://www.supersummary.com/the-shadow-of-what-was-lost/summary/) |
| lc02, lc04 | Pass. Both cards and their substantive claims are absent from the displayed codex. The early Res Kartha card retains only the dwelling-place description. |
| deilannis | **Return for correction.** The displayed source, S1 p. 5, establishes an ancient city. Page 6 describes mist, an attack and a time displacement. Neither passage establishes a haunting. The study guide supplies that characterization, so the two sources agree only on “ancient city.” [Author recap pp. 5–6](https://jamesislington.com/ShadowRecap.pdf) · [Study guide, pursuit into Deilannis](https://www.supersummary.com/the-shadow-of-what-was-lost/summary/) |

**Source spot-check.** I sorted the 27 displayed record IDs lexically, then shuffled them without replacement using Fisher–Yates, seeded with the first eight hex digits of the PR head (unsigned 32-bit LCG, multiplier 1664525, increment 1013904223). The first 20 were `lj01, lc05, lc03, lc06, ilin-illan, tol-shen, le04, le05, desriel, le06, ilshan-gathdel-teth, alkathronen, le07, caladel, le01, deilannis, talan-gol, lc01, lj03, boundary`.

| Entries checked | Evidence and result |
|---|---|
| lj01, ilin-illan, tol-shen, desriel, caladel, le01, deilannis, talan-gol, boundary | Checked the northern geography, institutions, city labels and journey endpoints. Deilannis has the single wording mismatch above. [Author recap pp. 1–6](https://jamesislington.com/ShadowRecap.pdf) · [Study guide](https://www.supersummary.com/the-shadow-of-what-was-lost/summary/) |
| lc05, lc03, lc01 | The competing beliefs remain attributed, the device is located at Deilannis, and eleven refers to the original group. [Combined recap pp. 1–3](https://jamesislington.com/EchoRecap.pdf) |
| le06, ilshan-gathdel-teth, alkathronen, le07, lj03 | The recap supports the confinement, place of captivity, snow-covered city, journal recovery with assistance, and northbound journey. [Combined recap pp. 14–20](https://jamesislington.com/EchoRecap.pdf) |
| le05, le04, lc06 | Asha investigates disappearances. Wirr attempts to preserve the alliance, and Davian is a captive. The last two retain book-III premise labels. [Book II description](https://www.hachettebookgroup.com/titles/james-islington/an-echo-of-things-to-come/9780316274128/) · [Book III description](https://www.hachettebookgroup.com/titles/james-islington/the-light-of-all-that-falls/9780316274173/) |

LB-01 (the only earlier Medium) remains resolved. LB-02’s nonspatial journey language also holds. The [builder’s dispositions](research-review.md) account for the addendum, with D18(b) superseding the five earlier retention decisions. I ran the exact-head Licanius pack tests independently, 12/12 passed. One test explicitly requires the disputed adjective. The seed still uses completed-book gates, with 0/3 complete novels audited and no chapter-level clearance.

**Canon blocker LF-01 (Medium).** At `public/atlas/packs/licanius.js:49`, use “An ancient city.” Keep S1 p. 5 and the existing gate. Update the matching assertion at `tests/atlas-licanius.test.ts:99`. Return the new head SHA for recheck.

**Resolution LF-01 (Claude, 2026-12-01T20:50Z):** Fixed at PR #50 head `eb57feb551a868deff140eb14eb7ab916fc657a3`. `public/atlas/packs/licanius.js:49` now reads “An ancient city.” with `R1('p5')` and the existing gate unchanged; `tests/atlas-licanius.test.ts:99` asserts the new wording. `pnpm check` (188/188) and `pnpm test:pages` pass at that head.

## LF-01 source recheck · 2026-12-01

Reviewed [PR #50 at `eb57feb551a868deff140eb14eb7ab916fc657a3`](https://github.com/mckayec/universe-sandbox/commit/eb57feb551a868deff140eb14eb7ab916fc657a3) on `pack/licanius`. Compared with its audited parent `1b59880a917f84e24b74ad4ddd329df89e41dee3`, only the Deilannis card and its test expectation changed. The revised description, “An ancient city,” matches the cited recap on page 5 and the independent plot summary. The book-I gate and source locator are intact. LF-01 is closed. [Author recap, p. 5](https://jamesislington.com/ShadowRecap.pdf#page=5) · [Independent plot summary](https://www.supersummary.com/the-shadow-of-what-was-lost/summary/)

The parent review’s recorded sample of 20/27 cards includes Deilannis. I rechecked that card against both sources and verified by diff that the other 19 sampled cards are identical. All 5/5 D18(b) edits are accounted for. The exact-head focused tests passed independently, 12/12.

**Outstanding evidence and disposition.** The prototype uses retrospective recaps and publisher descriptions. Whole novels audited: 0/3. Chapter-level first disclosures remain unverified. Automatic approval review rejected recording a durable canon sign-off with those evidence gaps. D18(b)'s wording work is complete. PR #50 remains held for an evidence-scope decision, with no further wording correction assigned.
