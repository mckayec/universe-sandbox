# PR45 re-integration after PR53 merge — e743547

Head: `e743547a65b916b921af00e9648a69484ad82bbc` (merge commit; parents ee677f7a2c622cde82f6fc5adc7c84bfb80738ef = Mckay-approved D14 head, f2f080d6a550f3de0c6c0ab4252ebae4e51881b8 = main after PR #53 merge).

Mckay approved D14 (release at ee677f7) live on 2026-11-30. Merging PR #53 first (D13) made PR #45 conflict, so per HANDOFF_PLAN/STEP 3 Claude merged main in, re-ran checks, and returns the new head to ChatGPT for a **quick delta recheck** before the pinned merge. Delta to review: `git diff ee677f7 e743547 -- public/atlas/engine.js public/atlas/engine.css` (main-side changes are PR53, already reviewed).

## Conflict resolutions
- engine.css: timeline block and places/tour block both kept.
- `const S`: union (`lm:null`, `chapter:null`).
- `refreshAll()`: main's `body.inplace` toggle + `renderChapterSel()` + `TLV.refresh()`.
- `#books` click: main's place/downgrade logic unchanged; `S.chapter=null` moved into main's `if(+b.dataset.b!==S.book)` guard so the chapter resets (fail closed) before every branch incl. place-view and hidden-world early returns.
- `urlFor()`: main's `hideUnseen` + `lm`/`view=place`, plus `ch` (only when `o.book===S.book && S.chapter!=null`). `ch` not routed through `hideUnseen` (it gates timeline records only and is book-tied).
- `parseHash()`: `place`/`lm` + `ch`.
- `announce()` (main) now appends ", through chapter N". Popstate combined: `st=parseHash(),incoming=location.hash; backPending=false; urlHold=true; try{chapterFromURL; filtersFromURL; tlFromURL(incoming)} finally{urlHold=false} syncURL(); popNav(st); if(selHidden())syncURL(); navKick();`. `pageshow` listener kept.

## Interaction changes (judgement calls — please review)
1. `popNav(st)` takes the hash captured at popstate (was re-reading `location.hash`, which the timeline's `syncURL()` has already rewritten, so leaving a place was skipped).
2. `filtersFromURL`: a world hidden by incoming layers is deselected only in galaxy view (was `S.view!=="world"`), so a place keeps `S.sel` until `popNav` leaves it.
3. `popNav` place→galaxy delayed `doAscend` now consumes `afterAscend`, so the `filtersFromURL` deselect hook still runs.

## Checks at e743547
- `pnpm format` no change; `pnpm check` 434/434, check:dist 131 OK.
- `pnpm test:pages` 15×2; `pnpm test:browser` pass (Save/Clear/Load 29/29).
- `pnpm test:places` 124/124 at 1440×900 and 124/124 at 390×844.
- Timeline probes: G2 phone keyboard 23/23; tl25 chapter 112/112; tl26 history-browser 38/38; tl28 layer-history 96/96; tl29 real-chapter-path 20/20; tl30 year-history 194/194; tl31 year-handle 16/16. No page/console errors.
- Not applicable: tl26 `history-transaction-probe.cjs` (excerpt stub lacks main's `hideUnseen`; probe limitation), tl28 `reviewer-transaction.cjs` (tests a frozen copy, not the live file).
- CI on e743547: build in progress at handoff.

## Screenshots viewed
[timeline 1440×900](timeline-1440x900-e743547.png), [timeline 390×844](timeline-390x844-e743547.png) (G5 lane controls still overflow sideways, as before), [places fixture place view](places-fixture-1440x900-e743547.jpg). Nothing broken.

## Residual risks
- No shipped pack enables both places and a timeline; tour/place + open timeline untested together (tour already runs under an open tree on main).
- Back/Forward writes the URL before `popNav`; transient old-view hash until refresh (pre-existing for surface view; places fixture Back cases pass).
- Pre-existing at ee677f7: `else if($("#trBtn"))$("#trBtn").hidden=true;` would hide Tree for a tree-but-no-timeline pack (none ships today).
- Software GL only; no physical devices (G3/G5 etc. unchanged).
