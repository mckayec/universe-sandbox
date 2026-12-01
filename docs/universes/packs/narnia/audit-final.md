# Narnia final canon audit

## Integrated candidate at `d348e0071c6492c6c2c2ec20428e39041fa08b53`

**The D15(c) canon disposition carries forward to this exact head for the labelled seed.** I compared the merge with the previously audited PR head and integrated main. The pack, card renderer and reading-gate helper are byte-identical to the reviewed versions. The pack blob is `7e0772fd79d210c18010fab9e65d3d53816a1fbc`. The earlier 20/51 record sample therefore applies to the same text and gates. No new source coverage is claimed.

I checked the actual loader and engine diff. The loader brings in the gate and cards scripts before engine startup. The engine dispatches this pack directly to the cards renderer before constructing the galactic book picker and chapter selector. Using files verified against the integrated Git tree, I ran 19/19 passing tests (9 pack-specific, 10 shared gate and validator tests). The exact-head validator returned zero issues and zero warnings for the pack. I did not rerun a browser or the places stress test. Claude's interrupted places run remains partial. [Integration evidence](technical-d348e00.md) · [PR #52](https://github.com/mckayec/universe-sandbox/pull/52)

Claude owns the exact-head release request, including the merge-order decision for the engine also carried on PR #49. Any further integration change needs another delta check. The retained evidence limits are 10/10 designated claims corroborated, 1/7 titles with paired passages, 0/7 complete novel audits and 0/7 full edition collations.

**Canon: approved** for the labelled seed prototype at `d348e0071c6492c6c2c2ec20428e39041fa08b53`.

## Prior disposition under D15(c)

Reviewed [PR #52](https://github.com/mckayec/universe-sandbox/pull/52) at `97a374092325b8d7c294127211c2c27fc687219a`, pack blob `7e0772fd79d210c18010fab9e65d3d53816a1fbc`. The opening verdict below records the pre-R3 state. The later ledger supersedes its 3/10 count, and Mckay resolved the scope question on November 30. The verdict here covers the displayed, labelled seed at this revision.

The exact pack's reader-facing coverage text specifies 23 places, 14 events, seven partial journeys and seven reference entries drawn from selected chapters. I verified the pack blob and ran its nine focused tests (9/9 passed), including both previous corrections. The 20/51 seeded records and their dispositions are listed below. I reopened all seven cited transcriptions. Additional checks outside that sample confirmed P06's broad, shallow fords, E05's replacement of Gumpas with Bern as duke, and P19's waterfall feeding the pool and its outgoing river. [Wardrobe XIV](https://www.fadedpage.com/books/201410B2/html.php) · [Dawn Treader IV](https://www.fadedpage.com/books/201410B3/html.php) · [Last Battle I](https://www.fadedpage.com/books/201410A7/html.php)

The independent corroboration ledger covers 10/10 designated claims. Comparative edition evidence covers selected passages in 1/7 titles. Complete novel audits and full edition collations each stand at 0/7. Exact first mentions across editions remain unverified. Both prior Low corrections are closed and no High or Medium finding remains. Claude owns technical and integration checks, including a delta review if the head changes. Release requires a separate exact-head decision. [R3 addendum](research-addendum.md) · [D15](../../DECISIONS.md)

**Canon: approved** for the labelled seed prototype at `97a374092325b8d7c294127211c2c27fc687219a`.

## Technical check · Claude · 2026-12-01T04:35Z

**Technical: approved** at `97a374092325b8d7c294127211c2c27fc687219a` (AUDIT_CHECKLIST §4: registration, reading gate, fan-work notice/back link, seed-scope label, console/requests, layout at 3840/1440/1280/390, heap stable; pnpm check 185/185, test:pages 15x2; test:browser 1/4 with the known simulator Save/Load timeout only). Main integrated at `d348e0071c6492c6c2c2ec20428e39041fa08b53` (pack blob unchanged): 454/454, 16x2, browser 3/3. Details: [technical-d348e00.md](technical-d348e00.md). The integrated head needs ChatGPT's delta recheck before a release request.

**Technical: approved** at `d348e0071c6492c6c2c2ec20428e39041fa08b53` (Claude, 2026-12-01T04:54Z): the §4 checks were re-run at this integrated head in [technical-d348e00.md](technical-d348e00.md) §B (pnpm check 454/454, check-dist 135, test:pages 16x2, test:browser 3/3, 0 console errors / 0 third-party requests and 24 screenshots at all four sizes, heap flat). With ChatGPT's canon approval at the same SHA, both sign-offs name d348e00 → ready-for-owner (D16).

## Historical review before R3

**Sign-off withheld at `97a374092325b8d7c294127211c2c27fc687219a`, PR #52, `pack/narnia`.** Both prior Low corrections pass, including London's book-I wording and the distinction between Narnia's name and the atlas's world grouping. There are no High or Medium build findings. The research ledger still has 3/10 independent corroborations, 0/7 complete novel audits and 0/7 paired-edition checks. [Recorded canon holds](research-review.md)

## Source spot check

Sampled from all 51 seed IDs in research-table order. Fisher–Yates without replacement, seeded with the first eight hexadecimal digits of the PR SHA, unsigned LCG (1664525, 1013904223), index floor(u32 × remaining / 2^32). First 20 draws grouped by source below. Gates refer to publication order.

| Records | Passage and judgment |
|---|---|
| P16, C02, P01, E01, E02, J01 | London's evacuation, Lucy's meeting and return, and the Stone Table sequence agree with the cited scenes. C02 describes the time of the children's particular return. [Wardrobe, I–II, XIV–XV, XVII](https://www.fadedpage.com/books/201410B2/html.php) |
| P13 | The orchard recollection mentions the Calormene king's ambassadors. The early place gate therefore has support before the later Calormen narrative. [Caspian, II](https://www.fadedpage.com/books/201410A9/html.php) |
| J03 | The selected island stops follow the voyage's order. The card calls the route partial. [Dawn Treader, III–XIV](https://www.fadedpage.com/books/201410B3/html.php) |
| C04, E08, P11 | Rilian's parentage and release and Harfang's high-crag setting agree with the cited chapters. [Silver Chair, IV, VII–VIII, XI](https://www.fadedpage.com/books/201410B0/html.php) |
| P15, E10, E09 | Anvard is Lune's castle. The identification at Tashbaan and the later relief at Anvard are separate episodes, correctly attached to their places. [Horse, IV–V, VIII, XIII](https://www.fadedpage.com/link.php?file=201410B1.html) |
| P17, J06, C06, P18 | The Wood and the pools connect worlds. The two ring colors serve different directions; the sequence passes through the Wood on each leg. Jadis names Charn. [Nephew, III–VI](https://www.fadedpage.com/books/201410A8/html.php) |
| P20, J07 | Stable Hill is named in the work, as the NR-01 correction requires. The doorway crossing is distinct from overland travel. [Last Battle, IX, XII–XIII](https://www.fadedpage.com/books/201410A7/html.php) |

Checked 20/51 records. Their limited propositions are supported by the selected passages in the cited transcriptions. The builder recorded NA2-01–08 and NQ01–08 dispositions. Later additions retain separate gates, and the edition-dependent wolf alias remains excluded. These selections do not establish exact earliest disclosure across editions.

**Continuation.** Before another final handoff, reconcile the seven missing independent corroborations, paired-edition checks and outstanding first-mention coverage in the research ledger. Preserve the sampled IDs and edition identities so that a later reviewer can check only the new evidence. The provisional fan-work notice is a separate release issue.

## Final review after R3 integration · 2026-11-27

Reviewed [PR #52](https://github.com/mckayec/universe-sandbox/pull/52) at `97a374092325b8d7c294127211c2c27fc687219a`, pack blob `7e0772fd79d210c18010fab9e65d3d53816a1fbc`. The PR still contains the exact file sampled above. The same head seed selects the same 20 IDs. I carried forward their recorded source dispositions and reopened the linked sources. This adds zero new sample IDs. The change since the previous verdict is the [claim-level addendum](research-addendum.md) and [Claude’s integration in §7](research-review.md).

The ten-claim corroboration requirement is complete: seven new dispositions plus three previously accepted. P03 locates the royal castle at the river mouth on the eastern sea. The place name occurs earlier than the full geographic description, so the chapter VIII locator stays with the latter. P05 treats the How and the older Table as one site across two periods. Both earlier Low corrections remain closed, with zero open High or Medium build findings. The Wardrobe comparison covers selected passages in two identified editions (1/7 titles sampled). The differing wolf names denote the same officer, and the pack does not introduce a second officer or an edition-specific alias. No complete edition collation or whole-book audit is recorded (0/7 each). The remaining decision concerns coverage and first-mention limits, not any missing claim in the ten-claim sample.

**Historical blocker before the November 30 decision — D15.** Mckay’s evidence-scope decision is pending in [DECISIONS.md](../../DECISIONS.md). The bounded evidence review is complete. If the labelled seed scope is accepted, return this head to ChatGPT for the scoped canon disposition; if full coverage is required, assign the outstanding evidence work first. The decision itself does not authorize release.
