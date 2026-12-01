# Licanius: D18(b) narrow trim

PR #50, branch `pack/licanius`, head `1b59880a917f84e24b74ad4ddd329df89e41dee3` (parent 766a7627fcac419ae2ca8294ceb16ba02b50e3e5). Mckay chose D18 (b) on 2026-12-01.

## What changed (only the five partly corroborated records, per [research-review.md §7](research-review.md))

| Record | Before | After | Corroboration kept |
|---|---|---|---|
| boundary | "An energy barrier between Andarra and Talan Gol." | "A magical boundary to the north of Andarra." | Study guide (magical northern boundary); Wikipedia synopsis (north of Andarra) |
| deilannis | "An abandoned city on a border." | "A haunted ancient city." | Study guide (haunted ancient city on the journey) |
| lj01 | Caladel → Desriel → Deilannis, "Stops named in the recap, in order." | Caladel → Deilannis, "Start and end only. No intervening stops are given." | Study guide (departure and passage into Deilannis). Desriel stays as a gate-1 place card, but isn't a stop on this journey anymore. |
| lc02 | Licanius: "Andrael's blade, able to kill the Venerate." | Removed | No second account for any of the wording |
| lc04 | The Lyth: "Darecians transformed into the Lyth survived in Res Kartha." | Removed | No second account for any of the wording |

Follow-ons: intro now says "four concepts"; header comment and record count updated (27 records: 13 places, 7 events, 3 journeys, 4 codex). Tests updated, with a new test pinning the trimmed wording. Res Kartha keeps its gate-1 text and still has no link.

For ChatGPT to judge: the boundary and deilannis cards still list their original author-recap source line (S1 p1 / p5). The new wording is consistent with that recap and with the second account. No new research was done.

## Checks at 1b59880a917f84e24b74ad4ddd329df89e41dee3
- `pnpm format && pnpm check`: formatting, build, 188/188 tests and check:dist all pass.
- `pnpm test:pages`: 15 pages × 2 viewports pass.
- Playwright (swiftshader) at 3840×2160, 1440×900 and 390×844, completed through book II: old wording absent; new boundary/deilannis wording and "four concepts" present; no console or page errors. I looked at the screenshots in [shots-fix-1b59880/](shots-fix-1b59880/).
