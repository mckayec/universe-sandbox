# Wheel of Time final audit

## ChatGPT canon review

Audited [PR #54](https://github.com/mckayec/universe-sandbox/pull/54), branch `pack/wheel-of-time`, commit [96b07a205e3004dce9f6d531afb9782082f9f380](https://github.com/mckayec/universe-sandbox/commit/96b07a205e3004dce9f6d531afb9782082f9f380). The sign-off covers the selective *Eye of the World* preview. The research and coverage notice identify the opening, selected later scenes and optional glossary material. Later volumes and full chapter coverage are outside this revision.

### Findings on the revised build

Read the actual pack, shared card code and both changed test files at the head above. Compared all four changed files with content-audit head `d27e1b2c381e9a0000afd006f51f2fa15e1af28a`. Rechecked 3/3 Medium and 2/2 Low findings. There were zero High findings.

| ID | Severity | Location | Independent check and disposition |
|---|---|---|---|
| WCB-1 | Medium | cards.js, progress change | Selected Finds and Wolves at unlocked progress, then downgraded. Both the visible content and the serialized location dropped the locked selection. A link opened with earlier stored progress also cleared Finds. A glossary downgrade and return to book end required fresh consent. Closed. |
| WCB-2 | Medium | Connections, rider-identified | Lan names the Myrddraal while Moiraine attends Tam. Rendered the connection at chapters 7 → 8 → 6 → 1. The name appeared at 8 alone. Chapter 6 retains the association, chapter 1 the anonymous sighting. Closed. [Chapter 8](https://www.encyclopaedia-wot.org/Wiki.jsp?page=TEotW,Ch8) |
| WCB-3 | Medium | Finds and Glossary | The chapter 52 cards distinguish Lan naming the Horn, Nynaeve describing its purpose, and Moiraine identifying a broken seal. The glossary qualifies the Ba’alzamon identification as a belief. Correct record gates and attributions. Closed. [Chapter 52](https://dustyreviews.com/2020/12/04/the-eye-of-the-world-chapter-52/) · [Book 1 glossary](https://jordan.co.zw/WoT/TheEyeoftheWorldv6/Glossary.html) |
| WCB-4 | Low | Glossary, channel and gentling | Both definitions are present with book-end opt-in. Gentling leaves the ability to sense the Source. Closed. [Book 1 glossary](https://jordan.co.zw/WoT/TheEyeoftheWorldv6/Glossary.html) |
| WCB-5 | Low | Places, two-rivers | The trip takes place within the region. The separate wind sentence describes movement across the landscape. Closed. [Publisher’s chapter 1 excerpt](https://us.macmillan.com/books/9781250768681/theeyeoftheworld/) |

### Source sample

The population comprised 8 places (including nested sites), 3 events, 1 journey and 23 Reference entries. Sorted all 35 by the hexadecimal SHA-256 digest of `<full audited commit>:<kind>:<id>` using the kinds `place`, `event`, `journey` and `reference`. Took the first 20 without replacement. Grouped below by source for reproduction. All 20 matched the indicated scene, speaker or glossary entry at the displayed gate.

| Source and scope | Selected IDs | What the source establishes |
|---|---|---|
| [Publisher’s excerpt, chapter 1](https://us.macmillan.com/books/9781250768681/theeyeoftheworld/) | emonds-field, opening-approach, rider-sighting, mountains-of-mist, rider-seen, winespring-inn, village-arrival | Relative geography, village arrival, intended delivery and Rand’s perception of the rider. |
| [The Gleeman, chapter 4](https://www.encyclopaedia-wot.org/Wiki.jsp?page=TEotW,Ch4), research S7 and addendum A2 | anla, materese, alsbet, mosk | All four belong to Thom’s stories. The two spellings of the queen’s name share an entry. No modern-world identities are asserted. |
| [A Place of Safety, chapter 8](https://www.encyclopaedia-wot.org/Wiki.jsp?page=TEotW,Ch8) | rider-identified | Speaker and timing of the identification. |
| [Across the Taren, chapter 12](https://www.encyclopaedia-wot.org/Wiki.jsp?page=TEotW,Ch12), research S4/S5 | two-halves | Moiraine’s lesson and the distinction between saidin and saidar. |
| [Wolfbrother, chapter 23](https://www.encyclopaedia-wot.org/Wiki.jsp?page=TEotW,Ch23), research S6 | wolf-bond | Elyas describes his link to wolves, its distinction from channeling, and what the wolves tell him about Perrin. |
| [Chapter 52](https://www.encyclopaedia-wot.org/Wiki.jsp?page=TEotW,Ch52), research S8 | horn-of-valere, dragon-banner | Identification of recovered objects. The chapter establishes a discovery and attributed statements about their significance. |
| [Book 1 glossary](https://jordan.co.zw/WoT/TheEyeoftheWorldv6/Glossary.html), introduction and individual entries | gentling, calendar-key, baalzamon-glossary, angreal | Historical calendar conventions and uncertainty, effects of gentling, a qualified name, and the function of an angreal. |

### Confidence, addendum and independent validation

Reviewed the uncertainty notes and Claude’s itemized dispositions in research-review.md and audit-build.md. The original addendum’s coverage correction, relative geography, inn, chapter 6 encounter, delivery purpose, three rider states and spelling hold are accounted for. The later Q1 answer and five explanations are incorporated. The preview supplies neither invented coordinates nor real-world identities. The spelling difference remains explicitly unresolved. No low-confidence claim is presented as established and no unverified claim ships as fact. The exact wording of any named rights-holder credit still requires verification before use.

Ran the pack validator against the revised pack: 0 errors and 0 warnings. Executed the actual card/gate code with a DOM stub at 15 reader positions across all 23 Reference records: 345/345 visibility checks passed. The standalone Playwright chapter suite stopped at browser launch because the Chromium headless-shell executable was absent. Claude’s reported browser results are separate evidence. Claude owns independent technical and visual sign-off for this SHA. Mckay retains release approval.

Canon: approved

## Claude technical and visual review

Audited [PR #54](https://github.com/mckayec/universe-sandbox/pull/54), branch `pack/wheel-of-time`, commit [96b07a205e3004dce9f6d531afb9782082f9f380](https://github.com/mckayec/universe-sandbox/commit/96b07a205e3004dce9f6d531afb9782082f9f380) — the same SHA as the canon sign-off above. Fresh clone, `pnpm install --frozen-lockfile`, Chromium 1243 (software GL: `--use-gl=swiftshader --enable-webgl --ignore-gpu-blocklist`). Run 2026-12-03T02:54Z.

| Check (AUDIT_CHECKLIST §4) | Result |
|---|---|
| Atlas validator (`validatePacks`, wheel-of-time.js) | 0 issues, 0 warnings. 3 worlds, 3 events, 5 sites, 1 journey. `worldsWithoutSites`: mountains-of-mist, sand-hills — both are landscape regions in a card-only (no-map) pack, not surfaces; not a defect. |
| `pnpm check` (format, tsc + build, unit tests, check:dist) | pass; check:dist 137 files, no third-party loads |
| `pnpm test:chapters` | pass (5 reveals before/after, direct links, downgrades, opt-in glossary) |
| `pnpm test:pages` | pass, 18 pages × 2 viewports |
| `pnpm test:browser` | pass (desktop construction, Save/Clear/Load 22/22, mobile layout) |
| Screenshot run at 3840×2160, 1440×900, 1280×800, 390×844 (Places, Chronicle, Reference at 1/52) | 0 console errors, 0 page errors, 0 third-party requests, no horizontal scroll at any size |
| Memory across navigation | 45 tab switches at 1440×900: JS heap after GC 3.28 MB → 3.47 MB (+0.2 MB), no growth trend |
| Back link / fan-work notice / credits | "Gravity Lab" back link (`../`) present at all sizes; fan-made, unofficial, non-commercial notice with Robert Jordan credit in the footer at all sizes |
| Events open real places; journeys | Every event and the journey reference existing places (validator); Chronicle cards link to Quarry Road / Emond’s Field. Card-only pack: no map or animated path by design (notice says "no map positions, distances or dates"). |
| Main drift | main is 68 commits ahead of the PR base, all `docs/` only; no integration needed. GitHub `build` check at this SHA: success. |

Screenshots looked at (in `shots/`, all JPEG < 500 KB; 4K scaled to 1920×1080 plus a 1:1 crop): final-3840-places.jpg, final-3840-places-crop-1to1.jpg, final-1440-places.jpg, final-1280-chron.jpg, final-390-places.jpg, final-390-codex.jpg (plus chron/codex at every size). Text is crisp at 4K (1:1 crop), labels are readable and nothing is clipped; the phone layout wraps cleanly.

Non-blocking known gaps: the phone top tab row scrolls horizontally inside its strip (About is off-screen at 390 px; shared card layout, recorded at build); the fixed footer notice takes ~90 px of a 844 px phone screen; software GL and emulation only — no physical phone or real GPU.

Technical: approved at 96b07a205e3004dce9f6d531afb9782082f9f380
