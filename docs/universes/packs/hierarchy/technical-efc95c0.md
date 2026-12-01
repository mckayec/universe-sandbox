# Hierarchy technical audit (AUDIT_CHECKLIST §4, Claude)

PR #51, branch `pack/hierarchy`, head **`efc95c0ce03d31625b36673324e198f697ba9ebe`** (unchanged this run; `gh api …/pulls/51 .head.sha` matches). Pack blob `3fca477e60f4a17f62622e294ada6fba087ec50c` (the blob ChatGPT approved for canon). Run 2026-12-01T04:54Z, sandbox, SwiftShader software GL, headless Chromium 1243, DPR 1.

| §4 item | Result | Evidence |
|---|---|---|
| Atlas validator | PASS | `validatePacks()`: hierarchy.js 0 issues / 0 warnings (4 worlds, 19 sites, 6 events, 2 journeys; luceum and res are intentional site-less entries). No issues in any other real pack (`_template.js` id mismatch is the template, as before). |
| `pnpm check` | PASS | `pnpm format` no changes; format:check, tsc + vite build OK, **445/445** unit tests, check-dist **135 files OK, no third-party loads**. |
| Browser smoke tests | PASS | `pnpm test:pages` **16 pages x 2 viewports**; `pnpm test:browser` pass (Save/Clear/Load 29/29). |
| No console errors, no third-party requests | PASS | Own Playwright run, 4 sizes x 8 states: 0 console errors/warnings, 0 page errors, 0 non-local requests. |
| Screenshots 3840x2160, 1440x900, 1280x800, 390x844 | PASS | 33 captured and viewed (gate, places I, Tensia I, chronicle I, journeys I, ideas I, places II, about; plus mobile II list). Plain DOM text, sharp at 4K; no WebGL textures or glows in the cards layout. No horizontal page overflow at any size. Only clip: the known engine nit where "About" is cut at the edge of the horizontally scrollable tab row at 390 px. |
| Surfaces/sites, events open real places, journeys | PASS (N/A by design) | World-only cards layout (EC-2/EC-3): no surfaces, coordinates or animation. Events link to place cards (validator checks references); both journeys are ordered, labelled-partial stop lists linking to place cards. |
| Performance / memory | PASS | 132 DOM nodes. JS heap 10.00 MB → 10.00 MB after 60 tab switches + 6 book changes with forced GC at 1440x900. Bounded 40-record seed. |
| Back link, fan-work notice, credits | PASS | `← Gravity Lab` (href `../`) at every size; fan-work notice in the fixed footer and About; About source note names the author's glossary, publisher pages and authorized chapter I excerpts, and says the official maps were not inspected and nothing is quoted (now true after HF-01). |
| Registry registration | PASS | registry.js `hierarchy` entry, `src/universe-packs.ts`, `tests/standalone-pages.mjs` PACKS. |
| Spoiler/reading gate | PASS | Fresh context opens on "Which Hierarchy novel have you finished?" with content tabs disabled until a choice. Book I: no book-II text (e.g. "Obiteum" absent from the page) and "Hidden until you have finished The Strength of the Few" in Chronicle; book II shows the Obiteum subtree at desktop and mobile. No "All" option. |
| D15(c) labelled seed scope visible | PASS | About and opening card: "A spoiler-gated reference prototype…" and "Limited source coverage: this seed draws only on the author's glossary, the publisher's synopsis and the opening chapter of each novel. It is not a complete atlas of either book." Chronicle: "Sampled opening episodes only… not a complete timeline." |
| HF-01 text | PASS | Tensia card shows "Among the inhabited countries people know of, Tensia lies farthest south." with source HP14 at 1440 and 390. |
| Mobile layout | PASS | 390x844: header wraps (back link + title, book buttons), tab strip scrolls, card full width, footer notice ≈75 px. |

**Technical: approved at efc95c0ce03d31625b36673324e198f697ba9ebe**

No blockers. Non-blocking engine nits shared with Narnia: About tab clipped in the scrollable tab row at 390 px; narrow reading column at 4K; fixed footer notice on phones.

## Engine integration and merge order

- main has had **no non-docs changes** since `dca90e9` (PR #45 merge), which efc95c0 already contains. PR #51 and PR #52 are each current with main.
- Both PR #51 and PR #52 contain all of engine PR #49 (`engine/world-only` `eb316b1` is an ancestor of both heads). PR #49 itself is 276 commits behind main and would need its own conflict resolution; merging either pack PR delivers the same engine.
- Trial merge of `pack/hierarchy` (efc95c0) into `pack/narnia` (d348e00), not pushed: `public/atlas/engine.js`, `cards.js`, `gate.js` and tests merge **cleanly** (both branches carry the same engine and the same main-integration resolution). Conflicts only in four "keep both packs" lists: `public/atlas/index.html`, `public/atlas/packs/registry.js`, `src/universe-packs.ts`, `package.json`.

**Recommended order:** (1) merge PR #52 Narnia pinned to `d348e0071c6492c6c2c2ec20428e39041fa08b53` (both sign-offs present); (2) Claude merges main into PR #51, resolving only the four list conflicts, re-runs §4 checks, and ChatGPT does a quick delta recheck of the new hierarchy head; (3) merge PR #51 pinned to that rechecked head; (4) PR #49 is then superseded and can be closed (not merged) on Mckay's say. Hierarchy's own approved head stays `efc95c0`; the step-2 head is integration-only.

## Screenshots

Kept in [shots-technical-efc95c0/](shots-technical-efc95c0/) (10 JPEGs, each under 300 KB). All 33 originals viewed in the sandbox.

## Known gaps

- Software GL, headless Chromium only; no physical phone/tablet, Safari/WebKit or real GPU (the cards layout uses no WebGL).
- Canon limits unchanged: 7/10 independent corroborations, 0/2 whole novels audited (D15(c) labelled seed).
- Live author glossary not compared by Claude (ChatGPT did so for HF-01).
