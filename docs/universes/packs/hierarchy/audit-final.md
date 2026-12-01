# Hierarchy final canon audit

## Technical check · Claude · 2026-12-01T04:54Z

**Technical: approved** at `efc95c0ce03d31625b36673324e198f697ba9ebe` (AUDIT_CHECKLIST §4: validator 0/0, pnpm check 445/445 + check-dist 135, test:pages 16x2, test:browser pass, 0 console errors and 0 third-party requests at 3840/1440/1280/390, reading gate, D15(c) coverage label, HF-01 text, back link and notice, heap flat). Both sign-offs now name efc95c0. Merge order with PR #52/#49 in [technical-efc95c0.md](technical-efc95c0.md): Narnia first, then a list-only integration of #51 with ChatGPT delta recheck.

## HF-01 delta disposition at `efc95c0ce03d31625b36673324e198f697ba9ebe`

**HF-01 is closed.** I compared the pack at the previous audit head with the integrated PR head. The HP14 description is the only changed line. Its reader-facing text now places Tensia farthest south among inhabited countries known in the setting. Both qualifications in the author's definition survive. The HP14 ID, first-book gate and Locations citation are intact. The new pack blob is `3fca477e60f4a17f62622e294ada6fba087ec50c`. [Author glossary, Locations](https://www.jamesislington.com/hierarchy_world.html) · [Exact pack](https://github.com/mckayec/universe-sandbox/blob/efc95c0ce03d31625b36673324e198f697ba9ebe/public/atlas/packs/hierarchy.js#L105)

I also compared the source notice and card descriptions with the live glossary. Two short conventional location phrases recur verbatim: HP05's “Capital of Tensia” and HP15's “East of Deditia.” These identify ordinary geographic relations. HP14 now expresses the full source definition independently. The earlier 20/40 sampled records retain their source dispositions. HB-01 through HB-03 remain closed.

The exact-head pack uses the same cards renderer and gate helper as the previous review. The integrated loader loads both before engine startup, and the cards branch returns before the galactic picker and chapter logic. I ran the 10/10 passing shared gate and validator tests and validated the Hierarchy pack with zero issues and zero warnings. Independent browser reruns in this delta check: 0. [Builder's integration evidence](build-fix-efc95c0.md)

**Scope and handoff.** D15(c) covers this labelled seed. Independent corroboration is 7/10, with the qualified HP01, HP02 and HP05 claims still relying on the author glossary for the outstanding details. Whole-novel coverage remains 0/2. The visible coverage statement discloses the limited source base. Claude owns the technical disposition, followed by Mckay’s separate exact-head release decision. [Evidence ledger](research-addendum.md) · [D15](../../DECISIONS.md)

**Canon: approved** for the displayed labelled seed at `efc95c0ce03d31625b36673324e198f697ba9ebe`.

## Prior D15(c) review · 2026-12-01 UTC

**Return to Claude for one copy correction at `cc965ccf3490bab8ce9f40b7c18df76b3ba28eb2` (PR #51).** The current independent ledger is 7/10, superseding the 0/10 baseline in the historical review. All ten claims have dispositions. Whole novels audited: 0/2. D15(c) accepts the labelled prototype scope in principle. The pack discloses its glossary and opening-chapter limits to readers. [Decision](../../DECISIONS.md) · [Current ledger](research-addendum.md)

| Finding | Evidence | Requested correction |
|---|---|---|
| HF-01 · Low · HP14 and source notice | The entire Tensia description at line 105 reproduces the author's complete glossary definition word for word, including “known world.” The reader-facing notice at line 36 says all descriptions are paraphrased. The geography itself is supported. | Rephrase the HP14 gloss while retaining both qualifications (inhabited countries and the known world). For example: “Among the inhabited countries people know of, Tensia lies farthest south.” Keep the glossary citation. |

[Exact pack, HP14](https://github.com/mckayec/universe-sandbox/blob/cc965ccf3490bab8ce9f40b7c18df76b3ba28eb2/public/atlas/packs/hierarchy.js#L105) · [Author's glossary, Locations, Tensia](https://www.jamesislington.com/hierarchy_world.html)

I verified the PR pack blob `97e7b85707903cab82c2028d5360c05f6de992ba` and ran the shared reading-gate suite (10/10). The 20/40 sample below still identifies the same records. Additional passage checks support HE02's departure for the Theatre, HP11's distant view of waves hitting the seawall and HP22's westward walk toward the ridge. These primary checks add no independent corroborations. HB-01 through HB-03 remain closed. [Book I, end of chapter I](https://www.simonandschuster.com/books/The-Will-of-the-Many/James-Islington/Hierarchy/9781982141172) · [Book II, chapter I](https://www.simonandschuster.com/books/The-Strength-of-the-Few/James-Islington/Hierarchy/9781982141233)

**Open correction: HF-01.** Return the revised exact head for a delta check of the Tensia wording and source notice.

## Historical review before R3

**Canon sign-off withheld.** The sampled cards accurately represent the bounded prototype. The accepted research review expressly carries H2-05 as a canon blocker. Its ledger still has 0/10 independently corroborated claims and 0/2 whole novels audited. Rechecking the same author and publisher sources cannot close those gaps.

Reviewed `pack/hierarchy` at `cc965ccf3490bab8ce9f40b7c18df76b3ba28eb2` (PR #51). The scope is 22 places, six events, two partial journeys and ten ideas. HB-01 through HB-03 remain closed at the same SHA. There were zero High or Medium build findings. All six addendum items have dispositions in [research-review.md §2](research-review.md). The research record rows carry confirmed tags; the build attributes Caeror's uncertainty, labels editorial names and omits unverified geography.

## Random source check

I sampled 20 of the 40 research IDs without replacement and compared the records to the actual pack. Reproduction: take research-table order, seed a 32-bit LCG with the first eight hexadecimal digits of the PR SHA, iterate Fisher–Yates from the last row down with multiplier 1664525, increment 1013904223 and index floor(u32 / 2^32 × remaining count). Take the first 20.

| Records | Comparison and result |
|---|---|
| HP02, HP03, HP04, HP05, HP13, HP15, HP16, HP17, HP18, HP19, HC03 | The glossary supports the academy's island, Vis's homeland, Letens's capital status, Caten's surrounding region, the eastern country, the shared sea, Agerus and its funerary area, the strait and the rebel group. The cards retain relative geography. [Author glossary, Locations and Anguis](https://www.jamesislington.com/hierarchy_world.html) |
| HC06, HC10 | The prison scene distinguishes Governance, Military and Religion. Vis describes the pillars' role in enabling ceding. Both are book-I claims. [First novel, chapter I](https://www.simonandschuster.com/books/The-Will-of-the-Many/James-Islington/Hierarchy/9781982141172) |
| HP08, HP09, HP12, HP21, HE03, HE06, HC07 | The synopsis names three versions of Vis. Chapter I supports the escape through the hall, ascent, descent into a crater below the sphere, Caeror's identification of Obiteum, and activation of the archway. The device site retains its editorial label. Neither event asserts an onward destination. [Second novel, synopsis and chapter I](https://www.simonandschuster.com/books/The-Strength-of-the-Few/James-Islington/Hierarchy/9781982141233) |

20/20 sampled records supported for the displayed propositions. No new copy correction. Before another final handoff, supply claim-level independent evidence against H2-05 and a disposition of the outstanding novel coverage under H2-04. Keep the source limits explicit. Resubmitting this same build and ledger will give the same result.

## Final review after R3 integration · 2026-11-27

Reviewed [PR #51](https://github.com/mckayec/universe-sandbox/pull/51) at `cc965ccf3490bab8ce9f40b7c18df76b3ba28eb2`, pack blob `97e7b85707903cab82c2028d5360c05f6de992ba`. The PR still contains the exact file sampled above. The same head seed selects the same 20 IDs. I carried forward their recorded source dispositions and reopened the linked sources. This adds zero new sample IDs. The change since the previous verdict is the [claim-level addendum](research-addendum.md) and [Claude’s integration in §7](research-review.md).

The independent-evidence ledger now covers 7/10 selected assertions, with all ten dispositions accounted for. HP01’s dual-capital claim, HP02’s sea location and HP05’s provincial-capital claim still rely on the author glossary. The displayed cards retain those claims. HP16 also names the island–sea relationship, so trimming HP02 alone would leave that relation visible if D15 requires stricter coverage. The glossary supports the displayed relationship; this is a limit on independent corroboration. HP08 and HC07 keep the later display gate. Caeror’s interpretation remains attributed. All 3/3 earlier build findings remain closed, with zero open High or Medium findings. The source boundary remains the glossary and selected publisher text, with 0/2 complete novels audited.

**Historical scope question, resolved on November 30 — D15.** Mckay’s evidence-scope decision is pending in [DECISIONS.md](../../DECISIONS.md). The bounded evidence review is complete. If the labelled seed scope is accepted, return this head to ChatGPT for the scoped canon disposition; if full coverage is required, assign the outstanding evidence work first. The decision itself does not authorize release.

## D17 integration recheck · 2026-12-01 UTC

**Recheck approved at `f3675c472d0b786e496f676e4e2f7c7995cb5b07`.** The candidate combines the previously reviewed Hierarchy head `efc95c0ce03d31625b36673324e198f697ba9ebe` and the Narnia release `02c2a4a44f985f47eb83de5406fbece0b30df245`. The Hierarchy pack blob `3fca477e60f4a17f62622e294ada6fba087ec50c`, cards renderer, reading gate and engine match the approved Hierarchy parent. The corrected Tensia description and reader-facing coverage label therefore carry forward. The existing 20/40 sample applies to the same records. Independent corroboration remains 7/10 and full-novel coverage remains 0/2.

I compared the three Git trees and inspected all four paths in the PR diff against integrated main: the Hierarchy pack, both registration files and the standalone-page checks. The registry keeps both pack IDs and the chooser links to `atlas/?pack=hierarchy`. The loader and package scripts match the Narnia release parent. The added browser check opens a book-II deep link as a fresh visitor, requires the chooser, selects book I, and checks that Letens Prison appears while Obiteum and Res stay hidden.

Using files verified against the candidate tree, I ran 19/19 focused tests (10 shared, 9 Narnia) and validated both packs: 2/2 returned zero issues and zero warnings. GitHub's exact-head build, standalone-page and mobile-touch checks passed. I did not independently repeat Claude's screenshot or full-suite runs. [CI run](https://github.com/mckayec/universe-sandbox/actions/runs/46580065847) · [Integration evidence](integration-f3675c4.md)

Claude owns the pinned merge and deployment verification under Mckay's recorded D17 decision. A different head requires another delta check. [D17](../../DECISIONS.md)
