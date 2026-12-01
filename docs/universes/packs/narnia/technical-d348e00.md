# Narnia technical audit (AUDIT_CHECKLIST §4, Claude) and main integration

PR #52, branch `pack/narnia`. Run 2026-11-30 (sandbox; SwiftShader software GL, Chromium 158 headless, DPR 1).

## A. §4 technical checks at `97a374092325b8d7c294127211c2c27fc687219a`

Pack blob `7e0772fd79d210c18010fab9e65d3d53816a1fbc` (the same blob ChatGPT approved for canon).

| §4 item | Result | Evidence |
|---|---|---|
| Atlas validator: no errors (references, IDs, coordinates, spoiler order) | PASS | `validatePacks()`: narnia.js 0 issues, 0 warnings (5 worlds, 18 sites, 14 events, 7 journeys; p17/p18/p21 are intentional site-less worlds). All other real packs 0 issues (`_template.js` id mismatch is the template, as before). |
| `pnpm check` | PASS | format clean, tsc + vite build OK, **185/185** unit tests (9/9 atlas-narnia), check-dist **124 files OK, no third-party loads**. |
| Browser smoke tests | PASS (with known flake) | `pnpm test:pages` **15 pages x 2 viewports** pass (incl. `atlas/?pack=narnia`). `pnpm test:browser` passed 1 of 4 runs; the 3 failures are the known 30 s timeout at `tests/browser-smoke.mjs:88` (simulator Save/Load body count, not the atlas; same as build-report §5). It passes 3/3 at the merged head (below). |
| No console errors, no third-party requests | PASS | Own Playwright run at 4 sizes x 6 states: 0 console errors/warnings, 0 page errors, 0 requests to any host other than the local server. |
| Screenshots 3840x2160, 1440x900, 1280x800, 390x844 | PASS | 24 shots (below), viewed. Plain DOM text, crisp at 4K; no textures/glows exist in the cards layout. No horizontal page overflow at any size. Nothing clipped except the known engine nit: at 390 px the "About" tab is cut off at the right edge of the (horizontally scrollable) tab row. |
| Every world with a surface has meaningful sites; events open real places; journeys animate along the right path | PASS (N/A by design) | World-only cards layout: no surfaces, no coordinates, no animation (EC-2/EC-3). Every event links to a place card (validator checks references); journeys are ordered stop lists linking to place cards, each labelled partial. Stable Hill card shows its "Through the stable door" journey link. |
| Performance: phone viewport; textures; memory across navigation | PASS | No WebGL/textures in this layout (≈81 DOM nodes). JS heap 3.70 MB → 3.83 MB after 60 tab switches + 6 book changes with forced GC at 1440x900: no growth. Bounded seed (51 records). |
| Back link, fan-work notice, credits | PASS | `← Gravity Lab` (href `../`) at every size; fan-work notice in the fixed footer on every view and in About; About source note names Faded Page transcriptions, the reading-order page and the official-site chronology essay, with "Editions were not collated". |
| Registry registration | PASS | `public/atlas/packs/registry.js` entry `narnia`; `src/universe-packs.ts` id union, pack list and `atlas/?pack=narnia` page link; `tests/standalone-pages.mjs` PACKS. |
| Spoiler/reading gate | PASS | Fresh context opens on "Which book have you finished?" with all content tabs disabled until a choice; book I shows only book-I places (5 Narnia + Earth/London); book VII shows the full 23-place list; no "All" option (EC-1 `all:false`). Covered additionally by atlas-narnia/atlas-gate unit tests. |
| D15(c) labelled seed-prototype scope visible to readers | PASS | Opening card and About: "Limited coverage: a bounded seed of 23 places, 14 events, 7 partial journeys and 7 reference entries from selected chapters of each book. Many major places and events are not yet included, and no book has been audited in full." Chronicle: "A small sample of events per book, not a complete timeline." Journeys: "All seven journeys are partial…". Note (non-blocking): the UI says "bounded seed"/"Limited coverage" rather than the literal word "prototype"; the canon audit accepted this text as the reader-facing coverage label. |
| No invented facts beyond (C)/(L), technical side | PASS | Pack blob unchanged from the canon-approved blob; no coordinates, maps, art or quotations; validator and focused tests (record counts, gates, NR-01, no wolf alias, NQ07 notes) pass. |
| Mobile layout | PASS | 390x844: header wraps to two rows (back link + title, book buttons, Published/Chronological), cards full width, footer notice ≈75 px. Readable, no overlap with content. |

**Technical: approved at 97a374092325b8d7c294127211c2c27fc687219a**

No blockers. Non-blocking engine nits (not pack issues, carried from build-report): About tab clipped in the scrollable tab row at 390 px; at 4K the reading column is narrow with much empty space; fixed footer notice uses ≈75 px on phones.

## B. Integration of main

- main at merge time: `dca90e966361defe6f40e11670a2bd9cd08dd814` (includes PR #53 Deep Worlds and PR #45 synchronoptic timelines).
- Merge commit = new head: **`d348e0071c6492c6c2c2ec20428e39041fa08b53`** (pushed; `gh api …/pulls/52 .head.sha` matches `git rev-parse HEAD`).
- `pnpm format` after the merge: no changes (no separate format commit).
- Pack file `public/atlas/packs/narnia.js` unchanged (blob still `7e0772f…`); `cards.js`, `cards.css`, `gate.js`, `tests/atlas-narnia.test.ts` unchanged vs 97a3740.
- Diff of the new head vs main: only the branch's existing files (narnia pack, world-only engine EC-1..EC-4: cards.js/css, gate.js, engine.js/layers.js hooks, validator, tests/fixtures, registry/universe-packs, PACK_FORMAT §22). Every other docs/** file is main's.

Note: engine PR #49 (`engine/world-only`) is **not** on main, so this branch still carries the world-only engine, and the merge had to combine it with Deep Worlds.

### Conflicts and resolution (6 files)

| File | Resolution |
|---|---|
| `public/atlas/packs/registry.js` | Kept both: main's `lds-standard-works` and abrahamic `relationship-sources` part, plus `narnia`. |
| `tests/standalone-pages.mjs` | PACKS keeps both `narnia` and `lds-standard-works`; main's surface-start and per-pack checks unchanged. |
| `tests/atlas-pack-validator.mjs` | Allowed top-level keys = main's list (with `places`) + `layout journeys`. |
| `public/atlas/index.html` | Main's `timeline*.js` loads, then `cards.js`, then `engine.js` and main's `places*.js`. |
| `package.json` | Main's format/format:check globs (places*.js) + `gate.js cards.js cards.css`. |
| `public/atlas/engine.js` (non-trivial, 4 hunks) | (1) Book picker: main's line with `chapterSelHTML(K)` plus the branch's `all:K.gate.all`. (2) State: main's `S` (adds `lm`, `chapter`, `route`), then the branch's EC-1 lines (`GATE_FIRST`, starting book, aria-pressed sync). (3) `storedBook()` is the branch's nullable version (needed by `AtlasGate.resolveBook`); `urlFor()` is main's (hideUnseen, `ch`, place/`lm`). (4) Main's `popNav()` refactor kept; `restoreFromURL()` uses the branch's `resolveBook` gate resolution followed by main's chapter-from-link logic. For packs without `spoilers` settings, `normSpoilers` returns start 0 / all true, so their behaviour equals main's. Narnia itself never reaches this code (`layout:"cards"` hands off to cards.js at `start()`). |

### Re-run at `d348e0071c6492c6c2c2ec20428e39041fa08b53`

- `pnpm check`: format clean, build OK, **454/454** unit tests, check-dist **135 files OK, no third-party loads**.
- Validator: narnia 0 issues / 0 warnings; 0 issues across all real packs.
- `pnpm test:pages`: **16 pages x 2 viewports** pass (lds-standard-works now included).
- `pnpm test:browser`: **3/3** runs pass.
- `pnpm test:places` (main's Deep Worlds fixture, not a §4 requirement): **149 PASS / 0 FAIL** before it was cut off by the 10-minute shell limit under SwiftShader; incomplete, not failed.
- Own Playwright run: 0 console errors/warnings, 0 page errors, 0 third-party requests at all 4 sizes; heap 4.17 → 4.28 MB after 60 tab switches (no growth); screenshots match the 97a3740 ones.

## Screenshots (all viewed; outside the repo; JPEG q82, DPR 1, largest 348 KB; 4K kept at native 3840x2160)

`/home/claude/work/narnia-shots/A97a3740-{3840x2160,1440x900,1280x800,390x844}-{gate,places-book1,journeys-book7,codex-book7,chronicle-book7,stablehill-book7}.jpg` (24)
`/home/claude/work/narnia-shots/Bd348e00-{same sizes and states}.jpg` (24)

Viewed in detail: A 3840 gate and stablehill, A 1440 places-book1/journeys/chronicle/stablehill, A 1280 codex, A 390 gate/stablehill/journeys; B 1440 places-book1 and stablehill, B 390 gate and journeys. Text sharp at every size; labels never cover content; notice and back link visible everywhere; the gate hides later books.

## Known gaps

- Software GL (SwiftShader) only, headless Chromium; no physical phone/tablet, no Safari/WebKit, no real-GPU run (the cards layout does not use WebGL, so this matters little for Narnia itself).
- Badge tooltips are `title` attributes, not visible in stills (checked in build-fix-97a3740).
- `test:browser` flake at browser-smoke.mjs:88 (simulator, not atlas) at 97a3740; clean at the merged head.
- `test:places` not run to completion (time limit).
- The engine merge in engine.js was resolved by hand; it is covered by unit tests (atlas-gate), pages and browser smoke, but a reviewer should look at it, because engine PR #49 is still unmerged and the same resolution will be needed there.

## Recommended status

stage: final-audit · owner: chatgpt · blocked-on: none · next-action: ChatGPT: quick delta recheck of the integrated head d348e0071c6492c6c2c2ec20428e39041fa08b53 (pack blob unchanged 7e0772f; only main's files plus the conflict resolution above changed). Then Mckay gives the exact-head release decision. Merge order: engine/world-only PR #49 (or this PR carrying it) as Mckay decides.
