# Museum exhibit upgrade plan

## Phase 1 — Nebula physics and accretion feedback

- [x] Model a nebula as a broad density field with drag and gradual mass transfer.
- [x] Prevent a body from swallowing an entire cloud in one collision.
- [x] Make clouds move under gravity, merge, deform, shrink, and visibly feed nearby bodies.
- [x] Add visible gas streams, wakes, and accretion flashes.
- [x] Make mass-driven transformations cascade correctly when a large amount of material is gained.

Acceptance: a planet, star, or black hole can pass through a cloud; the cloud and object visibly influence one another over time; neither disappears without clear feedback.

## Phase 2 — Volumetric-looking space materials

- [x] Replace sprite-like nebula layers with depth-aware procedural cloud volumes.
- [x] Add richer star photospheres, temperature-driven coronae, and prominences.
- [x] Improve rocky terrain, oceans, ice, lava, clouds, and gas-giant band variety.
- [x] Upgrade black-hole lensing, photon ring, accretion disk, and inflow effects.

Acceptance: major object categories remain recognizable when labels are hidden and still render smoothly on modern mobile hardware.

## Phase 3 — Transformation and lifecycle clarity

- [x] Tie stellar appearance and lifecycle pacing to both mass and temperature.
- [x] Branch stellar outcomes into stable red-dwarf, white-dwarf, and supernova tracks.
- [x] Clarify protostar, brown-dwarf, gas-giant ignition, pulsar-collapse, and supernova thresholds.
- [x] Add a short transformation timeline and explain why each change occurred.
- [x] Balance spectacular flashes with accessibility and exposure controls.

Acceptance: every transformation has an understandable cause, a readable state change, and a distinctive visual event.

## Phase 4 — Exhibit presentation and reliability

- [x] Add curated one-tap scenarios and a resettable guided mode.
- [x] Add visual quality presets, reduced-motion support, and adaptive particle budgets.
- [x] Add deterministic tests for stellar tracks, habitability, and collision regimes.
- [x] Add automated browser interaction smoke tests.
- [x] Add kiosk/fullscreen affordances, idle demonstration behavior, and concise educational captions.
- [x] Add pinch zoom and two-finger pan for current mobile/tabletop browsers.

Acceptance: the exhibit can run unattended, recover cleanly, and remain understandable to a first-time visitor.

## Phase 5 — Current hardening pass

- [x] Split catalog, climate, runtime, and continuity logic out of the main renderer.
- [x] Add fixed-step catch-up limits and high-speed velocity safeguards.
- [x] Add automatic session recovery, installable PWA metadata, and offline shell caching.
- [x] Add exhibit, educational, and realistic pacing controls.
- [x] Add richer rocky-planet climate readouts and rotating attract-mode interpretation.
- [x] Add deterministic continuity/runtime tests and a desktop/mobile Playwright smoke test.

Future production work: source-map-guided bundle splitting, real-device thermal profiling, calibrated multi-channel audio, and a dedicated kiosk deployment profile.

## Phase 6 — Disks that orbit, slow accretion, and colliding galaxies

- [x] Accretion and protoplanetary disks rotate differentially (Keplerian shear in the shader) in one plane and one sense; no surface flapping, no counter-rotating layer, and Doppler beaming fixed to the viewer.
- [x] Jets leave along the disk axis; inflow clumps orbit in the disk plane; lensed rings face the viewer.
- [x] Matter streams join the disk rim tangentially, and a black hole's own disk is fed and brightened instead of a second disk being drawn.
- [x] Stars and giant planets that reach a black hole or pulsar are captured and stripped into the disk over tens of seconds (physics/infall.ts); clouds drain into compact objects over about a minute.
- [x] New exhibit "A Slow Feast".
- [x] Galaxies: denser star fields, more member stars, larger halos; every rendered star becomes a tracer once another galaxy or a loose black hole comes close (galaxy-field.ts, visuals/galaxy-motion.ts), so encounters raise tidal tails, bridges and shells.
- [x] Halos pull on every galaxy, dynamical friction merges cores after a pass or two, and swallowed cores hand their stars and halo to the survivor (bodies/galaxy-merger.ts).
- [x] New exhibit "Collide Two Galaxies"; a galaxy built near another is set on an off-centre, prograde encounter course.

Acceptance: disks hold their plane and shear like orbiting gas at every time speed; nothing larger than a planet vanishes in one frame when it falls into a compact object; two galaxies that meet visibly tear each other apart and merge, with every star still on screen.

## Phase 7 — Believable explosions, lasting disks, visible spin

- [x] Supernovae are drawn from camera-facing shader layers (visuals/supernova.ts) instead of displaced sphere meshes, so there are no polygon facets or red mesh creases: a blue-white breakout flash, a fireball that cools from white to deep red, a lumpy filamentary blast shell that ages from white-hot to hydrogen red with oxygen teal inside and lingers as a fading remnant, and soft ejecta clumps that cool as they fly. The petal-shaped lobes and remnant cloud sprites are gone.
- [x] High-speed planetary fragmentation adds a cooling impact fireball; impact sparks are soft round points instead of square pixels.
- [x] A transfer disk outlives its stream: it brightens with the feed at once and drains over about 25 simulated seconds once the feed stops or the donor has been swallowed, settling inward as it fades. One leftover disk per receiver (merged into any stream still feeding it), and a swallowed donor no longer truncates it.
- [x] A protostar's disk is fed directly (no second transfer disk at a different tilt) and, at ignition, clears over several seconds around the new star instead of vanishing.
- [x] Protostar visuals no longer tumble about a tilted axis (the source of the nebula "wobble"); the core spins about its disk's axis.
- [x] Faster, per-body spin rates (±25% by kind) and an axial tilt for every world and star, matched to the ring plane on ringed worlds, so rotation reads clearly at 1×.

Acceptance: an explosion shows no mesh facets at any zoom; no disk disappears in a single frame; every non-compact body visibly turns within a few seconds at 1×.
