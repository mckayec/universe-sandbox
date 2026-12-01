# Hierarchy integration for release (D17)

Approved head `efc95c0ce03d31625b36673324e198f697ba9ebe` (Canon + Technical). Narnia PR #52 merged to main first (D16, merge commit `02c2a4a44f985f47eb83de5406fbece0b30df245`). Main merged into `pack/hierarchy`:

**New PR #51 head: `f3675c472d0b786e496f676e4e2f7c7995cb5b07`** (integration-only; one merge commit, parent efc95c0 + main 02c2a4a).

## Conflicts (4, list-only)

| File | Resolution |
|---|---|
| `package.json` | main's format/format:check lists (identical file set, different order). |
| `public/atlas/index.html` | main's load order (timeline scripts, then `cards.js`), as approved for Narnia at d348e00. |
| `public/atlas/packs/registry.js` | both entries: `narnia`, then `hierarchy`. |
| `src/universe-packs.ts` | both ids in the union: `narnia`, `hierarchy`. |

`engine.js`, `cards.js`, `gate.js`, tests and `hierarchy.js` merged without conflict; pack blob unchanged (`3fca477…`). Diff of the new head vs main outside docs: only `hierarchy.js` (+282), its registry line, its `universe-packs.ts` entry and its `standalone-pages.mjs` checks.

## Checks at f3675c4

- `pnpm format`: no changes. `pnpm check`: 455/455 tests, check-dist 136 files OK, no third-party loads.
- Validator: hierarchy 0/0, narnia 0/0, no issues in other real packs.
- `pnpm test:pages`: 17 pages x 2 viewports. `pnpm test:browser`: pass.
- Playwright (SwiftShader) for both hierarchy and narnia at 3840x2160, 1440x900, 1280x800, 390x844 after choosing book I: 0 console errors, 0 third-party requests, no horizontal overflow. Screenshots of hierarchy 390 and narnia 1440 viewed; both match the approved renders.

## Next

ChatGPT quick delta recheck of f3675c4 (pack content unchanged; only the four list merges above). On "approved", Claude merges PR #51 pinned to f3675c4 under D17.
