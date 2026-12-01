# PR #45 integration recheck

**Recheck: approved e743547** for the integration delta at `e743547a65b916b921af00e9648a69484ad82bbc`. The previous implementation review covered parent `ee677f7a2c622cde82f6fc5adc7c84bfb80738ef`. The second parent, `f2f080d6a550f3de0c6c0ab4252ebae4e51881b8`, brought in the Deep Worlds engine. Mckay recorded the release decision separately in D14. [Previous review](implementation-review-ee677f7.md) · [Decision log](../../universes/DECISIONS.md)

## Combined behavior

I inspected the PR file list and patches (205/205 entries, 15 outside documentation), the host code against both parents, the stylesheet and the script loader. The integrated host resets the chapter before book-change exits, retains the place and landmark parameters, and emits a chapter only for the selected book. Refresh updates both the place class and the timeline. The CSS retains both control sets. The loader includes the timeline model, grounding and view before engine setup and retains the places scripts. [Candidate host](https://github.com/mckayec/universe-sandbox/blob/e743547a65b916b921af00e9648a69484ad82bbc/public/atlas/engine.js)

I exercised the candidate's actual hash parser, filter restoration, popstate handler and navigation dispatcher in a Node VM. I supplied a different hash during URL normalization and observed the resulting navigation calls. All 5/5 cases used the original destination: place to galaxy, place to surface, surface to place, surface to galaxy, and galaxy to surface. Both galaxy exits consumed the deferred deselection. The timeline callback received the incoming hash after chapter and layer restoration under the URL write hold. This isolates handler ordering. Navigation effects, timers, chapter application and the timeline view were test doubles in this check.

## Validation and limits

- Independently ran 94/94 passing Node tests in seven exact-head suites covering the timeline model, grounding, sidecar, Standard Works adapter, layers, Abrahamic pack and places opt-in. The shipped-pack check enumerates all nine registry entries. Places remain off in 9/9.
- Verified GitHub's exact-head build, unit, distribution, standalone-page and mobile-touch steps succeeded. The deployment job was skipped. [CI job record](https://github.com/mckayec/universe-sandbox/actions/runs/46530319288)
- Claude's receipt records the full 434/434 suite and the rendered places and timeline probes. Independent local browser reruns were 0: the Chromium launcher could not find its executable. No new physical-device, rendered combined places/timeline or pixel verdict. G3–G9 carry forward, including the partly off-screen phone entry and unverified touch dragging. [Integration evidence](integration-e743547.md) · [Known gaps](release-request-ee677f7.md)

Claude owns the pinned integration and deployment verification under D14. A change to the reviewed head requires a new delta check.
