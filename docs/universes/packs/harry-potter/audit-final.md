# Harry Potter · final canon audit

PR #61, `pack/harry-potter`, head [4ee0c5a63a7f14d50b0ef0c77f38f0ea730cd226](https://github.com/mckayec/universe-sandbox/commit/4ee0c5a63a7f14d50b0ef0c77f38f0ea730cd226). Covers the seven-novel, selected-scene atlas. The corrected pack was evaluated at this revision. All 6 focused tests passed locally.

| Build finding | Recheck |
|---|---|
| HP-B01 | At IV the independent St Mungo’s card reads “Wizarding hospital,” has no London ancestor, and the Cup event links only the stadium and hospital. At V the type changes, both wards open and the shopfront is linked. The “Elsewhere” grouping is neutral at IV. |
| HP-B02 | The attack and Everard’s report now span V.21–22. The portrait reports while Harry is still in the office. |
| HP-B03 | The emitted journey contains two stops, Time Room then circular room. The account from the other party is separate. |
| HP-B04 | All four numbered stops and their party captions distinguish the two visits and both returns. The original locket belongs only to the second return. |
| HP-B05–07 | The station source note identifies III.5. The Order entry separates the note outside, the explanation inside and the later photo. The bus is just outside Birmingham in V.24. |

Compared the corrected fields with the chapters linked in [the seven findings](./audit-build.md). Viewed all six committed correction screenshots, including the IV index, IV/V hospital views and both numbered routes. These are builder-captured images. The independent checks used the exact pack and gate code. The separate browser and full-site validations remain Claude’s technical responsibility.

## Source spot-check

Selected 20 of 289 events without replacement from emitted order by Fisher–Yates, seeded with the first eight hex digits of the audited SHA. At each swap update the unsigned 32-bit seed by multiplying by 1664525 and adding 1013904223, then take the remainder modulo the number of remaining entries. Opened chapter guides to compare the event, viewpoint and disclosure. The judgments below concern those claims. The chapter guides are secondary sources. [Additional Paddington location evidence](https://www.hp-lexicon.org/place/great-britain-united-kingdom/england/london/paddington-station/).

| Event | Novel or chapter guide | Claim checked |
|---|---|---|
| `kreacher-remembers` | [Deathly Hallows, ch. 10](https://www.hp-lexicon.org/source/the-harry-potter-novels/dh/dh10/) | Kreacher’s testimony at headquarters |
| `two-vaults` | [Philosopher’s Stone, ch. 5](https://www.hp-lexicon.org/source/the-harry-potter-novels/ps/ps5/) | Money and concealed package in separate vaults |
| `hospital-explanation` | [Philosopher’s Stone, ch. 17](https://www.hp-lexicon.org/source/the-harry-potter-novels/ps/ps17/) | Dumbledore speaks to Harry in the hospital wing |
| `seven-departures` | [Deathly Hallows, ch. 4](https://www.hp-lexicon.org/source/the-harry-potter-novels/dh/dh4/) | Six decoys and seven pairs |
| `floo-consultation` | [Order of the Phoenix, ch. 29](https://www.hp-lexicon.org/source/the-harry-potter-novels/op/op29/) | Harry’s fireplace conversation with Sirius and Lupin |
| `three-brothers-reading` | [Deathly Hallows, ch. 21](https://www.hp-lexicon.org/source/the-harry-potter-novels/dh/dh21/) | Reading, identification of the gifts and escape |
| `pensieve-trials` | [Goblet of Fire, ch. 30](https://www.hp-lexicon.org/source/the-harry-potter-novels/gf/gf30/) | Hearings experienced through the Pensieve |
| `cafe-attack` | [Deathly Hallows, ch. 9](https://www.hp-lexicon.org/source/the-harry-potter-novels/dh/dh9/) | Café duel before refuge at headquarters |
| `impostor-identified` | [Goblet of Fire, ch. 35](https://www.hp-lexicon.org/source/the-harry-potter-novels/gf/gf35/) | Interrogation and discovery of the real Moody |
| `snape-at-shack` | [Deathly Hallows, ch. 32](https://www.hp-lexicon.org/source/the-harry-potter-novels/dh/dh32/) | Nagini attacks in the Shack; Snape gives Harry memories |
| `after-slughorn-party` | [Half-Blood Prince, ch. 15](https://www.hp-lexicon.org/source/the-harry-potter-novels/hbp/hbp15/) | Harry overhears the conversation after the party |
| `elf-assignment` | [Half-Blood Prince, ch. 19](https://www.hp-lexicon.org/source/the-harry-potter-novels/hbp/hbp19/) | Hospital-wing assignment to trail Draco |
| `paddington-farewell` | [Philosopher’s Stone, ch. 5](https://www.hp-lexicon.org/source/the-harry-potter-novels/ps/ps5/) | Ticket and return journey, distinct from the Hogwarts Express |
| `first-hospital-visit` | [Order of the Phoenix, ch. 22](https://www.hp-lexicon.org/source/the-harry-potter-novels/op/op22/) | Visit to Arthur after reaching headquarters |
| `vernon-commute` | [Philosopher’s Stone](https://www.hp-lexicon.org/source/the-harry-potter-novels/ps/ps1/) | Unusual figures on Vernon’s drive |
| `bank-report-at-tea` | [Philosopher’s Stone, ch. 8](https://www.hp-lexicon.org/source/the-harry-potter-novels/ps/ps8/) | Harry learns of the bank break-in at Hagrid’s |
| `skeeter-interview` | [Order of the Phoenix, ch. 25](https://www.hp-lexicon.org/source/the-harry-potter-novels/op/op25/) | Skeeter’s interview for the Quibbler |
| `hagrid-removed` | [Chamber of Secrets, ch. 14](https://www.hp-lexicon.org/source/the-harry-potter-novels/cs/cs14/) | Officials take Hagrid away and suspend Dumbledore |
| `fourth-year-vision` | [Goblet of Fire, ch. 29](https://www.hp-lexicon.org/source/the-harry-potter-novels/gf/gf29/) | Harry dreams in Divination |
| `ireland-wins` | [Goblet of Fire, ch. 8](https://www.hp-lexicon.org/source/the-harry-potter-novels/gf/gf8/) | Ireland wins despite Krum’s catch |

Reviewed [the builder’s addendum dispositions and known gaps](./research-review.md) and the Q1–Q3 answers. No tagged low-confidence or unverified claim in the base research or addendum was identified as a factual assertion requiring removal. The atlas expressly leaves the zoo’s city, precise castle geometry and rail alignment unplotted. The sample supports the selected inventory and does not establish exhaustive novel coverage.

**Canon: approved** at `4ee0c5a63a7f14d50b0ef0c77f38f0ea730cd226`.

## Technical final check (Claude, 2026-12-22T05:17Z)

Audited exactly `4ee0c5a63a7f14d50b0ef0c77f38f0ea730cd226` (PR #61). No code changed.

- `pnpm format`: 0 changes. `pnpm check`: pass (format, tsc + build, 499/499 unit tests, check:dist 148 files OK).
- Atlas validator (`tests/atlas-packs.test.ts`) 16/16, `tests/atlas-harry-potter.test.ts` 6/6.
- `pnpm test:pages` pass (20 pages × 2 viewports), `pnpm test:browser` pass (29/29), `test:chapters`, `test:touch`, `test:exhibits` pass. `test:places` timed out in its Dune-only fixture step (places engine, untouched by this PR) while another run shared the machine; not an HP result.
- Playwright on the built preview: 0 console/page errors, 0 third-party requests, no horizontal overflow. First visit shows only the book chooser. Books I–VII swept (places/events/journeys I 48/51/8 … VII 163/289/39, matching the build report). No later-book term appears before its book; Astronomy Tower rename at VI; St Mungo's at IV per HP-B01. Event/journey links open the right place; URL hash restore exact; stored-book guard holds `#book=7&place=london/grimmauld-place` at II with the toast.
- Fan-work notice and "← Gravity Lab" back link present; registered in registry.js, src/universe-packs.ts and tests/standalone-pages.mjs.
- Screenshots viewed at 3840x2160, 1440x900, 1280x800, 390x844 ([shots](./shots/)): crisp, no overlaps. Non-blocking engine notes on phones: tab strip scrolls (About clipped to "ABO…"), fan footer ~11% of height. Source comment at harry-potter.js:3 still says "awaiting build audit" (invisible).
- Merge with current main is **not clean**: add/add conflicts in registry.js, src/universe-packs.ts and tests/standalone-pages.mjs from Throne of Glass (#58). Keeping both entries resolves it (local trial: `pnpm check` 505/505). This is a registration-only integration step with no HP content change, so it needs only a technical re-check before merge.

**Technical: approved** at `4ee0c5a63a7f14d50b0ef0c77f38f0ea730cd226`.
