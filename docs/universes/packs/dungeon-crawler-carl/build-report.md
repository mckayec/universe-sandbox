# Dungeon Crawler Carl · Floor 1 pilot · build report

**PR:** #62 · branch `pack/dungeon-crawler-carl` · commit `bc18e72e12d0ecf9970a74b7ddd3a472f42ee11d` · 2026-12-31 (Claude)

## Built
- `public/atlas/packs/dungeon-crawler-carl.js` (cards layout, `spoilers.start:"choose"`, `all:false`, chapters 1–3), registered in `public/atlas/packs/registry.js` and `src/universe-packs.ts`.
- Places: Surface entrance (ch. 1); Floor 1 · opening route (ch. 2) with Entry threshold, Alley sign, Chase junction and Tutorial Guild entrance. The safe-zone line on the guild opens at ch. 3.
- Events E1–E4 (ch. 2), each linked to its stop. Journey J1, four stops with neutral legs and the route schematic.
- Codex: Monsters (Goblin, Goblin Engineer), Equipment (Goblin Murder Dozer, contraption), Named characters (Mordecai; guildmaster and noncombatant NPC line at ch. 3).
- Figures: route schematic ("Schematic · not to scale"), the right-hand hall and the guild door (both "Visual interpretation"). All are original inline SVG with alt text from research §5, with no book art or external files.
- Generic engine (EC-6): `fig` in `public/atlas/cards.js` and `cards.css`. Validator: figure checks and numeric chapter gates on `more` lines. Tests: `tests/atlas-dungeon-crawler-carl.test.ts`, plus a check in `tests/standalone-pages.mjs` that ch. 1 shows the surface marker alone.
- Fan-work notice, credits, sources note and the Gravity Lab back link are in the footer and the About tab.

## Left out, and why
- Everything past the guild (the rest of Floor 1, later floors, workshop alias, boss, descent): outside the pilot (research §7, addendum §7).
- Distances and compass: not supported by the research. The one sightline stays in stop detail (DCC-03).
- A separate walkthrough mode: four stops do not need one. Encounters open only from a stop's card or the Chronicle (research-review.md).

## Self-audit findings
| ID | Resolution |
|---|---|
| DCC-01 | Fixed: separate ch. 1 surface record. Unit and page tests confirm that ch. 1 lists only "Surface entrance", and that a `#book=1ch3` link is capped by a stored ch. 1 choice. Keyboard: the picker is a native select and place entries are buttons. |
| DCC-02 | Fixed: distinct labels, no alias, and no workshop. |
| DCC-03 | Fixed: the sightline appears in the stop note only. The schematic is labelled not to scale. |

## Checks (at `bc18e72e12d0ecf9970a74b7ddd3a472f42ee11d`)
- `pnpm format`, then `pnpm check`: format, build, 526/526 tests and check-dist all passed.
- `pnpm test:pages`: 23 pages × 2 viewports passed, including the new DCC checks.
- `pnpm test:browser`: passed.
- Playwright (Chromium 1243, SwiftShader) at 3840×2160, 1440×900, 1280×800 and 390×844 showed no console errors, no third-party requests and no horizontal scroll. Chapter 1 lists only the surface marker, and a deep link to ch. 3 is capped by a stored ch. 1 choice.
- Looked at: the gate, ch. 1 list, guild, junction, journey and codex views at every size. The first capture had a schematic label colliding with the alley branch, and end labels clipped at 390 px. Both were fixed before this commit. At 390 px the schematic text is small, but the numbered stop list above it carries the same names.

## Screenshots (shots/, PNG under 500 KB)
gate-1280, ch1-390, guild-1440, guild-3840, guild-390, junction-1440, junction-1280, journey-1440, journey-390, codex-3840.

## Known limits
- Software GL and emulation only.
- The builder did not open S2 this run; canon verification rests on the research self-audit.
