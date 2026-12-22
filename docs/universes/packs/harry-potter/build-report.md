# Harry Potter build report (Claude)

- **PR:** #61, https://github.com/mckayec/universe-sandbox/pull/61 (open, not merged)
- **Branch:** `pack/harry-potter`, based on main `66d134bc` docs as reviewed. Branched from origin/main at clone time. The newer main commits touch only docs, so there are no conflicts.
- **Exact head commit:** `54f665ad32b06b8d82f714ab3860c9cdea377b7e`
- **Build authority:** research-review.md (this folder)

## Built
- `public/atlas/packs/harry-potter.js` is a `layout:"cards"` pack with 41 top-level cards and 122 nested sites. That is 163 cards: 153 research places, 5 addendum places and 5 labelled editorial containers (Little Whinging; London; Hogwarts and its grounds; Quidditch World Cup grounds; "A place like King’s Cross", which is not a physical place).
- The pack also has 289 events (281 + 8 addendum), 39 journeys (38 + `detention-unicorn-trail`) and 71 codex entries (63 + 8 addendum).
- Seven UK publication-order gates, `start:"choose"`, `all:false`, guarded links. Later names: Tallest tower → Astronomy Tower (VI), Trial dungeon → Courtroom Ten (V), Lockhart’s office → Defence teacher’s office (V). Later facts are `more` lines on their own book.
- Theme: "ink and streetlight" (gold on night blue). The fan-work notice credits J. K. Rowling and Warner Bros. The back link goes to Gravity Lab (engine default). Statements by the author outside the novels appear only as labelled notes.
- Registered in `public/atlas/packs/registry.js`, `src/universe-packs.ts` and `tests/standalone-pages.mjs`. New test file `tests/atlas-harry-potter.test.ts` checks:
  - coverage against research.md IDs and the addendum IDs;
  - gates, no coordinates and the notice;
  - spoiler text at books I, III, V and VI;
  - that no builder text ships.
- No engine changes and no docs changes in the PR.

## Left out, and why
- Chapter-level reader progress: gates are whole-book, following the brief and the LOTR precedent. It is a possible follow-up, because records carry chapter locators.
- Coordinates, maps and route lines: excluded by D23 and the Known gaps.
- Unnamed drive stops in `letters-follow-harry` (forest, field, bridge, car park): these appear in the journey text, not as cards, because they are not research places.
- The Kneazle ancestry of Crookshanks and the details of the snake’s enclosure sign: both are off-novel or below the needed detail.
- Stage play, companion books, films and games: research §7.

## Checks (all at the head commit)
| Check | Result |
|---|---|
| `pnpm format` + `pnpm check` (format check, tsc + vite build, 497 unit tests, check-dist) | Pass. 497/497 tests pass; check-dist: 148 files OK, no third-party loads. |
| Atlas validator (`tests/atlas-pack-validator.mjs`, via `atlas-packs.test.ts`) | 0 issues and 0 warnings for harry-potter.js. |
| `pnpm test:pages` (CHROME_PATH set) | Pass: 20 pages × 2 viewports, including `atlas/?pack=harry-potter`. |
| `pnpm test:browser` | Pass. |
| Playwright console and request check over 9 views | No console errors, no page errors, no third-party requests, no horizontal overflow. |

## Screenshots (shots/, all JPEG under 500 KB, all viewed)
- `gate-chooser-1440x900.jpg`: first visit; nothing is listed until a book is chosen.
- `book1-places-3840x2160.jpg`: Great Hall at book I, with only book-I events.
- `book7-place-3840x2160.jpg`: Great Hall at book VII, with per-book `more` lines.
- `book3-chronicle-1440x900.jpg`: Chronicle at book III.
- `book7-journeys-1280x800.jpg`: journeys (seven Potters, Kreacher’s journeys).
- `book5-codex-1280x800.jpg`: codex at book V.
- `book4-place-390x844.jpg`: the Trial dungeon card at book IV (no Courtroom Ten).
- `book6-tower-390x844.jpg`: Astronomy Tower name at book VI.
- `book7-chronicle-390x844.jpg`: Chronicle on a phone.

Fixes made after looking at the screenshots:
- Long place-kind labels overflowed the list column at 4K. They are now short kinds.
- Group headings duplicated the container names ("London / London"). The groups are renamed to "Where Harry grew up", "The capital" and so on.

## Recommended status
`stage: built`, `owner: chatgpt`. next-action: ChatGPT content audit of `public/atlas/packs/harry-potter.js` at `54f665ad32b06b8d82f714ab3860c9cdea377b7e` per AUDIT_CHECKLIST §3, and answers to Q1–Q3 in research-review.md.
