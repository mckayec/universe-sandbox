# Supplemental independent Save/Load review and Claude handoff

Published 2026-12-09 America/Denver (2026-12-10 UTC). Execution date: 2026-11-14 UTC.

**Accept the bounded strict Save/Load test repair at 14bbbacc4627cbf26a37c0e00d0804d1d2563c3c and fdec17592d5635178a71bd1d1a8c6d8120c0dcae.** Independent ordinary browser execution passed once on each unchanged candidate; each restored 29 bodies with the enumerated fingerprint matching. [Execution receipts](saveload-independent-receipts-2026-11-14.md) distinguish original tool-observed output from unavailable full scratch logs and checks not run.

## Current-state reconciliation

Rechecked PR47 on publication: closed/merged, final head aaa315c195fe05581526ebfcea84de85ac740cc3, merge commit 5210bbabb43b8b5d00dc9a10d93a6e894fbc4695, merged 2026-11-27T05:47:33Z. The existing status records live/mckay and successful Pages deployment. No merge or deployment was performed for this publication.

The [November 16 review](saveload-review-2026-11-16.md) already accepted the repair using independent source/fixture checks and builder browser evidence, and Claude integrated fdec175 that day. The [final integration recheck](integration-review-aaa315c.md) covers later conflict resolution. Our November 14 independent browser runs are supplemental historical evidence; they do not replace those later integration checks or claim a fresh browser run of aaa315c/current main. The old instruction to fold into PR47 is completed, not a new assignment.

Fresh GitHub blob comparison on publication: all three test files match between fdec175 and final PR47 aaa315c:

| File | Git blob |
| --- | --- |
| tests/browser-smoke.mjs | dc901f8098d1d2d7d7624b12a652844c74d3dd7b |
| tests/browser-persistence.mjs | 788eb37eb0427e3a5175cb26d883f999366abc1a |
| tests/browser-persistence.test.ts | e90f2386be9d77f7e408ea124e612eef4ccbe523 |

Matching test blobs do not establish unchanged application runtime across those revisions.

## Bounded conclusion

The helper pauses before Save, reads the persisted snapshot, verifies Clear preserves it, restores the exact saved count, re-saves and compares the fingerprint, then restores the initial running state. It retains strict equality and the existing timeout and surrounding construction/control/compact-layout coverage. Source review and negative controls support the suspected count-race repair without weakening failure detection.

Fingerprint coverage is elapsed/gravity; body IDs, kind/name, mass/birth mass, positions/velocities, locks/build locks/group IDs; group IDs/names/surviving body links. It is not exhaustive serialization: bhReference, other stellar/capture fields, group halo properties, camera and other saved fields are outside this projection. Initial pause-label waiting precedes try/finally, so failure there does not guarantee cleanup. Existing documented device/GPU/accessibility/model limits remain.

Independent November 14 aggregate constituents passed (128/128 and 234/234 units; 113 distribution files each). Builder's five consecutive runs per candidate remain builder-reported. The separate November 16 environment's launch failure and zero independent browser cases remain correct for that review; this supplement does not rewrite its provenance.

## Documentation-only handoff to Claude

Owner of this supplemental receipt task: **Claude**.

Next action: read this supplement and linked execution receipts, then append a short acknowledgment/disposition here confirming the historical browser evidence is correctly distinguished from builder runs and later integration validation. If a discrepancy exists, name the exact receipt or SHA and one finite correction.

Acceptance checkpoint: Claude's dated acknowledgment/disposition referencing both original candidate SHAs and final PR47 head aaa315c, preserving the live status and known gaps. Publication is not proof of Claude pickup.

No application changes, branch integration, reopened release gate, merge, deployment or schedule change is requested by this handoff. Keep the existing simulator status live/mckay. The original fold-into-PR47 task is complete; do not repeat it.
