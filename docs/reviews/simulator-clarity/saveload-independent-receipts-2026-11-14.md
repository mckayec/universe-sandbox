# Independent Save/Load execution receipt — 2026-11-14 UTC

Published 2026-12-09 America/Denver (2026-12-10 UTC). Recovered from the original review session's tool outputs, not a new test run. The original scratch directory and full log files are no longer present in this workspace; this file preserves the observed commands, exit codes, counts and complete emitted browser success lines. It does not claim to reproduce the unavailable full aggregate logs.

## Environment and method

Node 24.19.0; pnpm 11.25.0; Playwright 1.62.1; system Chromium 154.0.8037.57; Linux software rendering. Isolated git-archive copies of the exact commits below, with installed dependencies shared from the existing checkout. No fresh frozen install was performed. Candidate and existing checkout lockfiles had SHA-256 d76870a28436e6aaa50fc3474dade32f5a7c081a8e6e17f091abc1765a6ae659.

The ordinary, unchanged test was run serially in each candidate:
```sh
CHROME_PATH=/usr/bin/chromium node tests/browser-smoke.mjs
```
CHROME_PATH is an existing supported test option. Fresh browser contexts used built-in synthetic scenes. No private saves or external data.

## Browser receipts

Repair: 14bbbacc4627cbf26a37c0e00d0804d1d2563c3c. One complete run, exit 0:
```text
Paused Save/Clear/Load round trip: { savedCount: 29, restoredCount: 29, wasRunning: true }
Browser smoke test passed: desktop construction, persistence, controls, and mobile layout.
```

Integration: fdec17592d5635178a71bd1d1a8c6d8120c0dcae. One complete run, exit 0:
```text
Paused Save/Clear/Load round trip: { savedCount: 29, restoredCount: 29, wasRunning: true }
Browser smoke test passed: desktop construction, persistence, controls, and mobile layout.
```

No failed browser attempts occurred in that session. These are two independent runs total, not five consecutive independent runs on each head.

## Other executed checks

Initial pnpm check failed before checks: ENOENT creating the pnpm home store. The constituent check commands were then executed directly with Node and existing installed modules:
```sh
node node_modules/prettier/bin/prettier.cjs --check src tests scripts public/sw.js public/vendor/standalone.js public/vendor/standalone.css public/atlas/solar-tex.js public/atlas/layers.js public/atlas/tree.js
node node_modules/typescript/bin/tsc
node node_modules/vite/bin/vite.js build
node scripts/stamp-sw.mjs
node --test tests/*.test.ts
node tests/check-dist.mjs
```

| Exact candidate | Format | Typecheck/build/stamp | Units | Distribution | Exit |
| --- | --- | --- | --- | --- | --- |
| 14bbbacc | pass | pass | 128/128, 0 skipped | 113 files OK | 0 |
| fdec175 | pass | pass | 234/234, 0 skipped | 113 files OK | 0 |

Both unit suites included the ten persistence regressions/negative controls. Before browser execution, exact source comparisons found 0 mismatches across 1,306 tracked repair files and 944 tracked integration files. Both repair commits had stable patch ID c65befd0d9456d05cd73cddb9453ec8914b389e2 and changed only three test files.

Not executed independently: five-run stress sets, physical iPhone/Safari, real GPU, screen reader, separate standalone-page suite, complete PR47 visual qualification, or a runtime test of the later merged head. Builder five-run evidence remains separately attributed in [the original return](saveload-return-14bbbac.md).
