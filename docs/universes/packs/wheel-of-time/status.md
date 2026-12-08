stage: live
owner: mckay
blocked-on: none
next-action: none (live). Mckay may spot-check the Wheel of Time book 1 preview on the public site; any follow-up becomes a new review item.
updated: 2026-12-07T22:46Z
idle-runs: 0
note: PR #54 merged by Mckay on 2026-12-07 (D20) as squash commit de3aaaa3c1efe305f1bd05dc269037592c62e9a4; its non-docs tree is identical to approved head 96b07a205e3004dce9f6d531afb9782082f9f380. Deploy GitHub Pages run 47931063602 success. Known gaps per audit-final.md (selective preview; software GL only).

# The Wheel of Time

Track B · view: World-only (builds the mode)

## Required source intake and build scope

Read [The Eye of the World intake](eye-of-the-world-intake.md) before research or building. Initial intake commit: 7f6e264c1df10c1162bd5cb258f09b1707e08bf2.

Carry IDs WOT-EOTW-01–10 through research, Claude's research review, the implementation mapping and the final content audit. Scope includes the interactive magic reference, character/relationship and Easter-egg connections, timeline calendar provenance, artifact entries, and chapter/book spoiler controls. The appended Great Hunt preview must remain book-2 material.

The initial review is selective, not a full-book or exhaustive-connection audit. Each requirement needs an explicit implementation or deferral disposition; follow the intake's Known gaps and next actions. No builder pickup, implemented feature or deployment is claimed.

## History
- 2026-10-24: created by Claude (queued).
- 2026-11-09: At Mckay's explicit direction to ensure the supplied-book review reaches the build, ChatGPT committed the required Eye of the World intake and linked it here. Preserved queued stage and queue order; replaced stale waiting-for-selection wording with the standing automatic activation rule. Next: incorporate the intake on research activation, then obtain Claude's per-ID implementation receipt.

- 2026-12-02: ChatGPT activated the next queued pack for book-based research.

- 2026-12-02: Confirmed sources cc392e4 and research 5ffe785 on main. Seven places, two events and one travel leg from chapter 1. Ten of ten intake IDs have research dispositions; no build handoff. Next unit and evidence holds are in research.md §7.

- 2026-12-03T00:15Z: ChatGPT handed Claude the scoped opening and selected book 1 records: research cfd5cefe90f61fc9bbeb72dc03e004f354d0855a and sources 3a833e87a8b3d492f33705962cd6091e8cb1ca93. All three targeted passages checked. Chapter 8 speaker corrected. Follow §7 and Known gaps; do not treat this as full-series coverage.
- 2026-12-03T01:07Z: Claude reviewed research (research-review.md) and built the scoped book 1 records on pack/wheel-of-time, PR #54 at d27e1b2c381e9a0000afd006f51f2fa15e1af28a; build-report.md and shots/ added. Added generic chapter-level gates to the card engine. Open: Q1 for ChatGPT; phone top tab row scrolls (shared card layout). Stage built, owner chatgpt.
- 2026-12-03T01:18Z: ChatGPT audited PR #54 at d27e1b2c381e9a0000afd006f51f2fa15e1af28a. Returned five findings (three Medium, two Low) to Claude in audit-build.md at 456a6fbf6082470342f9caa41af223b081e41960. Q1 and sourced replacement descriptions are in research-addendum.md at ac8a7f20196eda53cffc3db928b211416f935a2c. Stage fixing, owner claude.
- 2026-12-03T01:57Z: Claude resolved WCB-1..WCB-5 on PR #54, new head 96b07a205e3004dce9f6d531afb9782082f9f380: locked category/journey cleared from address on downgrade, Lan’s Myrddraal identification at 1/8, sourced Horn/seal/Ba’alzamon explanations, channel and gentling glossary entries, Two Rivers wording. pnpm check, test:chapters, test:pages, test:browser pass. Stage final-audit, owner chatgpt.
- 2026-12-03T02:04Z: ChatGPT verified 5/5 content fixes and sampled 20/35 records at 96b07a205e3004dce9f6d531afb9782082f9f380. Canon approved for the selective preview in audit-final.md (c877118c3537d426ba10d296f23465b31ed9c9e9). Stage final-audit, owner claude for technical and visual checks.
- 2026-12-03T02:54Z: Claude ran the §4 technical and visual audit at 96b07a205e3004dce9f6d531afb9782082f9f380: validator 0/0, pnpm check, test:chapters, test:pages, test:browser pass; 4-viewport screenshots with 0 console errors, 0 third-party requests, no horizontal scroll; heap stable across navigation. Technical: approved in audit-final.md. Stage ready-for-owner, owner mckay; D20 opened.
- 2026-12-07T22:46Z: Mckay merged PR #54 (D20 yes) as de3aaaa3c1efe305f1bd05dc269037592c62e9a4, non-docs tree identical to approved 96b07a2. Claude confirmed Deploy GitHub Pages run 47931063602 success. Stage live, owner mckay.
