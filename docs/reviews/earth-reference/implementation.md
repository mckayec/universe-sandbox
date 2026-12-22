# Reference Earth implementation — draft, release blocked

Original implementation base: `2ec7cb9d3c282383213e4d3dca24da0186967053` (2026-11-20).
Reconciled base: `b82ad01f6fdafa9135816a315256be62186c92a5` (2026-12-02).
Final draft base: `f3c635488038addf0c4a24bda7af966e731444e7` (2026-12-04).
Scope: the Solar System Atlas and its vendored Three.js r128 only.

## Changes

The two verified descending Earth smoothsteps now use one minus an ascending smoothstep. The procedural fallback also explicitly decodes its day/night samples and encodes its output. Its old color-based water heuristic remains confined to the labeled procedural fallback.

The reference path loads NASA Earth Observatory's Blue Marble cloud-free surface and separate cloud image, with a separately rasterized Natural Earth water mask. Three MeshStandardMaterials provide rough terrain, a masked nonmetallic ocean (roughness 0.28), and a transparent cloud shell. The existing origin-Sun point light illuminates all three in world space. Surface and ocean share one color texture. Cloud opacity and water coverage are non-color data. The cloud shell is at a nominal 10 km altitude and retains the existing independent spin/pause clock. Ocean geometry follows the surface; cutaways omit that overlay, preserve their opening, and receive the surface material if loading finishes while open.

Texture ownership is explicit: one fixed 2048x1024 tier on desktop or 1024x512 on coarse/low-memory devices, no low/high overlap. All three maps install atomically. Failure reclaims the reference set before invoking the procedural fallback; late completion after disposal cannot install it. Non-bfcache page exit disposes the reference textures and materials. Geometry remains owned by the atlas. This is bounded reference-Earth ownership, not an eviction retrofit for other planets' procedural caches.

## Exact assets and reproducibility

See `public/atlas/earth-reference/manifest.json` for all six shipped file hashes, dimensions, exact source URLs and source hashes. NASA source products: `land_ocean_ice_2048.jpg` and `cloud_combined_2048.jpg`, attributed to Reto Stöckli and Robert Simmon. Natural Earth land polygons are pinned to `ca96624a56bd078437bca8184e78163e5039ad19`, public domain per that repository's README. User-facing attribution and limitations are linked from the Atlas's credits.

`python scripts/build-reference-earth.py SOURCE_DIR` rebuilds from local `day.jpg`, `clouds.jpg`, `land.geojson` and verifies their manifest hashes. Environment: Python 3.12 with Pillow 13.0.0. A second generation reproduced every output SHA-256. Water samples in the Sahara, Amazon and Antarctica are 0; Pacific and Atlantic samples are 255 at both tiers. Files use north-up equirectangular projection and the Atlas's longitude convention.

## Color evidence

Tests load the actual vendored r128 library in a Node VM without creating a renderer or browser. `map_fragment` invokes `mapTexelToLinear` once; the standard fragment includes `encodings_fragment` once and uses `linearToOutputTexel`. Day maps declare sRGB; masks declare LinearEncoding. No custom conversion is layered onto the standard materials. The custom fallback uses r128's injected `sRGBToLinear` and one output chunk.

The neutral scalar fixture converts 0.5 sRGB to 0.21404114 linear. r128's approximate inverse exponent returns 0.5000057, so its numerical round-trip tolerance is 1e-5. This is source/numeric evidence, not GPU shader compilation or rendered color acceptance.

## Allocation estimate

| Tier | RGBA8 GPU textures, including mip chains | Additional decoded RGBA images |
| --- | ---: | ---: |
| 2048x1024, three maps | 32 MiB | 24 MiB |
| 1024x512, three maps | 8 MiB | 6 MiB |

These are conservative calculated allocations, not measured VRAM or a whole-scene budget. Driver overhead, browser decode transients and the rest of the scene require additional headroom. Runtime rejects unexpected dimensions. No 4K/8K textures were introduced.

## Non-browser validation

- After the two smoothstep edits alone: `pnpm format` and `pnpm check` passed, 118 unit tests, 113 distribution files.
- Original implementation: `pnpm format` and `pnpm check` passed, 126 unit tests, 122 distribution files.
- Reconciled implementation: `pnpm format` and `pnpm check` passed, 389 unit tests, 132 distribution files.
- Final conflict resolution: `pnpm format` and `pnpm check` passed, 463 unit tests, 145 distribution files. Build includes TypeScript, Vite and service-worker stamping. Existing bundle-size advisory remains.
- New tests cover actual scalar shader expressions, r128 color chunks/numeric fixture, non-color masks, tier admission, asset hashes/dimensions, all-or-nothing loading, wrong dimensions, failures, cancellation, idempotent disposal, bfcache behavior, cutaway loading and transparency order.
- `node --check public/atlas/solar.js` and `git diff --check` passed.
- Dependencies installed from the frozen lockfile. Initial Node v24.22.1, reconciled check Node v24.22.3, pnpm v11.25.0; repository CI normally uses Node 22/pnpm 10. No dependency or lockfile changes.
- The existing Prettier ignore file excludes public/. The new module/asset metadata/credits have an explicit formatting pass; solar.js retains its existing layout to avoid unrelated whole-file churn.

## Restrictions and release gates — unchanged and open

No browser, Playwright, local server, alternate preview, rendered screenshots or physical-device tests were run. The previously denied Solar System Scope request was not retried. NASA assets are a different provider/product, fetched for this authorized implementation.

The draft commit uses `[skip ci]` because the existing pull_request workflow launches Playwright. No workflow, protection, release rule, review verdict or unrelated atlas status was changed. Skipped CI is not a passing release check. The draft is not eligible for merge or deployment on the strength of local checks.

A permitted reviewer must still verify the exact final revision: shader compilation and console errors; neutral color against a standard-material fixture; landmark alignment, seams and poles; camera-dependent glint with a star-fixed terminator; cloud occlusion and limb ordering; cutaway entry/exit and loading races; pause/accelerated time; desktop and compact/mobile controls; offline behavior and failed loads; sustained device performance and memory; then independent review and Mckay's release approval. No merge or deployment is authorized here.

## Deliberate limits

The source is a 2001 seasonal color composite, not calibrated reflectance or current imagery. Cloud grayscale is an illustrative opacity approximation, not optical depth. Water polygons do not mask seasonal sea ice. There are no measured night lights, terrain normal maps, cloud shadows, physical atmospheric scattering or eclipse claims. Existing atmosphere/auroras remain artistic. These are follow-up work and visual acceptance limits, not completed audit findings.

## Reconciliation receipt

The app update interrupted draft publication. Main advanced while work was paused. A three-way merge of solar.js was clean; package.json preserves the new tree modules and touch-test command. The GitHub connector supplied the newer source because shell networking was unavailable after restart. All 271 non-document source/asset files were checked against the pinned main Git blob hashes before applying the Earth delta. Required updated test-data CSVs and the two existing Node-only helper scripts were also loaded from that revision. The full check ran in an isolated local source snapshot, reusing the unchanged frozen-lockfile dependencies; redundant automatic dependency installation was disabled for that check. Only package.json, solar.html and solar.js differ among the existing source files; new Earth files are listed in the PR. No unrelated source changes, workflow changes or review verdict changes are included.

Main advanced again during PR publication. The final draft was reconciled to `f3c6354`, preserving the additional formatting targets and commands. All 295 non-document source/asset files were checked against that revision; only the three existing Earth integration files differ, plus the new Earth files. The subsequent 463-test run used the same non-browser commands and dependencies. This resolves the package.json conflict without changing main or its release workflow.

## Tested production source hashes

- `public/atlas/solar.js`: `fe3e2541c67396ed1f4ce52b6d826844930a49aa5e0bbb1199e03dcbf0b072a5`
- `public/atlas/solar-earth.js`: `8adf8d49530de1ef7a50a0ed0a4342bccbf003a1a8f6f5dd240fab9257da8fe5`
- `tests/solar-earth.test.ts`: `97bdf50147b91a0e50ba747574d756fda0f0cc7c900adc79d8e3a23736e20cf7`
