# Hierarchy build fix: HF-01 at efc95c0

PR #51, branch `pack/hierarchy`. Previous head `cc965ccf3490bab8ce9f40b7c18df76b3ba28eb2`.

| | SHA |
|---|---|
| HF-01 fix commit | `344e7b5f386a907c8f413166a62b729e4bbcac5e` |
| Merge of origin/main | `efc95c0ce03d31625b36673324e198f697ba9ebe` |
| Final head (local, remote and PR #51) | `efc95c0ce03d31625b36673324e198f697ba9ebe` |

## HF-01 resolution

File: `public/atlas/packs/hierarchy.js`, line 105, record HP14 Tensia.

- Old: `Southernmost populated country in the known world.`
- New: `Among the inhabited countries people know of, Tensia lies farthest south.`

Both qualifications stay: "inhabited countries" (the populated qualifier) and "people know of" (the known-world limit). The citation is unchanged: `src('HP14', S1 + ', Locations')`. No other pack content changed. The reader notice at line 36 ("Descriptions are paraphrased; nothing is quoted.") is unchanged and now matches this card.

## Other verbatim check

I compared every pack `desc` of 20 characters or more with the text in the hierarchy docs on main: research.md, research-addendum.md, research-review.md, independent-review.md, research-audit.md, sources.md, audit-build.md, audit-final.md and build-report.md. I also extracted every quoted string of 25 characters or more from those docs.

- The only glossary sentence quoted in these docs is the Tensia text in research-review.md and independent-review.md, where it was the build copy adopted under HR-01. HF-01 resolves it.
- The other descriptions match research.md's own record descriptions. Those are researcher paraphrases, not glossary quotations. sources.md lists locators only and quotes no glossary sentences.
- I found no other verbatim glossary sentence. Limit: I did not fetch the author's glossary page itself. A full comparison against the live glossary would need the canon reviewer.

## Merge of main

Main includes PR #53 (Deep Worlds engine) and PR #45 (timelines). Conflicts and resolutions:

- `public/atlas/engine.js` had four regions:
  - Book picker: kept the branch's `all:K.gate.all` option and main's `chapterSelHTML(K)`.
  - State: kept main's `S` object, which includes `lm`, `chapter` and `route`, followed by the branch's EC-1 starting-gate lines (`GATE_FIRST`, `S.book` from `K.gate.start`).
  - `storedBook`: kept the branch's gate-aware version with main's `urlFor`.
  - `popNav` and `restoreFromURL`: kept main's `popNav`, plus the branch's `AtlasGate.resolveBook` restore and main's chapter-from-link step.
- `public/atlas/packs/registry.js`: kept main's abrahamic entry, including the `relationship-sources` part, and the hierarchy entry.
- `public/atlas/index.html`: loads `cards.js`, then main's `timeline.js`, `timeline-grounding.js` and `timeline-view.js`.
- `package.json`: the format and format:check lists include both `gate.js`, `cards.js` and `cards.css`, and the `places*.js` files.
- `tests/atlas-pack-validator.mjs`: the TOP keys include `places layout journeys`.
- `tests/standalone-pages.mjs`: kept both `lds-standard-works` and `hierarchy`.
- Nothing under docs/** conflicted.

## Commands (at efc95c0)

| Command | Result |
|---|---|
| `pnpm install --frozen-lockfile` | OK |
| `pnpm format` | No changes, so no format commit |
| `pnpm check` | Pass: format:check OK, build OK, 445/445 unit tests, check-dist 135 files OK |
| `pnpm test:pages` (CHROME_PATH=chromium-1243) | Pass: 16 pages x 2 viewports, including the hierarchy gate assertions |
| `pnpm test:browser` | Pass: Save/Clear/Load round trip 29/29. The known Save/Load race did not occur. |

## Screenshots (looked at)

Captured with `pnpm preview` (built dist) and Playwright Chromium (`--use-gl=swiftshader --enable-webgl --ignore-gpu-blocklist`). In each run I chose "Completed through I" at the gate, then opened Places > First-novel setting > Tensia.

- `/home/claude/work/hierarchy-shots/hierarchy-hp14-tensia-1440x900.jpg` (62 KB): the place tree with Tensia selected and the card showing "COUNTRY / Tensia / I", the new sentence, and "Source: HP14 · author's Hierarchy glossary (S1), Locations".
- `/home/claude/work/hierarchy-shots/hierarchy-hp14-tensia-390x844.jpg` (27 KB): the same card in the single-column mobile layout. The new sentence wraps cleanly and the source line is intact.

On both runs the new text was in the DOM, the old text was absent, there were no console or page errors, and the page did not scroll horizontally. On mobile the tab strip scrolls inside itself ("ABOUT" is cut at the edge); that behaviour predates this change.

## Known gaps

- I did not compare against the live author glossary (see above).
- Canon blockers recorded in audit-final.md are unchanged by this fix: 0/2 whole novels audited, and the ledger is at 7/10 independent.
- The merge brings main's places and timeline engine code onto a cards-layout pack. Automated page tests pass and the hierarchy cards view renders, but I did not exercise main's chapter selector or timeline against hierarchy by hand. Hierarchy does not opt into either.

## Recommended status

Stage `final-audit`, owner `chatgpt`: canon delta review of the HP14 wording and source notice at `efc95c0ce03d31625b36673324e198f697ba9ebe`.
