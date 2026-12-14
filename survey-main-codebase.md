# Step 0 Survey Report — `main` (`7bf33c1bf07ca060171f1e5a0fdbf80be8f6219f`)

**Summary**: `main` passes all verified static syntax, bilingual generation, catalog, knowledge-build, and 13 Node/Python math & model tests, while an active UI regression (`tests/ui-palette.cjs:103`) fails due to 136 px editor chrome wrapping and cold page startup pulls 34.43 MB across 198 requests due to eager local-search/WASM initialization and whole-site cache warming. Substantial non-astronomy structural bloat remains in stacked CSS overrides (16,091 lines across 27 files), unreferenced legacy files/fonts (1.32 MB dead `.woff` + 3 orphan scripts/styles), duplicated HTML shells, and minor duplicated horizon/sampling/Three.js helpers.

---

## 1. Observation

### 1.1 Repository Snapshot & Baseline Health
- `/home/antigravity/skymotion` working `HEAD` was `6cc67c6a72de821f48f79f38cb6cad5ba49983d9`; `main` was `7bf33c1bf07ca060171f1e5a0fdbf80be8f6219f`. All observations were taken from an isolated `git archive main` snapshot (`survey_main_snap`).
- **Static & generation checks**:
  - Whole-tree syntax + HTML local asset check (matching `scripts/check-sources.py` logic): `Errors: []` across `JavaScript=175, Python=15, JSON=36, HTML=29`.
  - `python3 scripts/site_sources.py --check`: exit `0`.
  - `python3 scripts/build-documents.py --check`: `Validated four bilingual documents and 56 shared-state definitions` (exit `0`).
  - `python3 scripts/prerender-pages.py --check`: `Validated structure, IDs, input/option values, scripts, and numerical attributes for 14 page pairs. Cached HTML estimate: 1,446,616 bytes; dictionary: 3,040 entries.` (exit `0`).
  - `python3 scripts/build-assistant-knowledge.py --check`: `Built 633 cards; 28 source-checked; version da97c08ebfaeb931` (exit `0`).
- **Node/Python regression tests** (`node .github/scripts/verify-site.cjs`):
  - **13 PASS**: `assistant-corpus.cjs` (633 rephrasings), `assistant-coverage.cjs` (35 queries + 633 units), `bilingual-pages.cjs`, `diagram-reference-store.cjs`, `document-generation.cjs`, `release-selection.cjs`, `session-validation.cjs`, `space-earth-frame.cjs`, `space-exploration.cjs`, `space-model.cjs`, `space-observer.cjs`, `space-population.cjs`, `space-stars.cjs`.
  - **1 snapshot-env error**: `deployment-paths.cjs` failed with `fatal: not a git repository` because `.github/scripts/prepare_site.py:17` invokes `git ls-files -z` (and `scripts/repository-index.py` was likewise unrunnable in a non-`.git` archive).
- **Browser regression tests** (`SKY_MOTION_CHROMIUM=/usr/bin/google-chrome`, SwiftShader under host load average `12.07`):
  - **PASS**: `analemma-references.cjs`, `city-comparison-math.cjs`.
  - **FAIL on `main`**: `ui-palette.cjs` (`RC=1`, `41.2s`):
    - Output: `AssertionError [ERR_ASSERTION]: lab.html editor chrome consumes too much vertical space: 136` at `tests/ui-palette.cjs:103:7` (expects `<= 100` on desktop, `<= 124` on touch).
    - Direct source cause: `site/diagram-tools.js:273-275` puts `historyActions` (including `.dt-help-toggle`) inside `tabs` (`.dt-tabs`) instead of `head` (`.dt-head`), and `site/diagram-tools.css:183-188` forces `.dt-tabs > .dt-history { grid-column: 1 / -1; justify-content: flex-end; margin: 0; }` onto a second row. Meanwhile `tests/ui-palette.cjs:111` still checks `.dt-head .dt-help-toggle`.
    - CI blindspot: `.github/scripts/select-checks.cjs:24-25` maps `site/diagram-(tools|tool-definitions|reference-renderer).(js|css)` to `['diagram-tools.cjs', 'diagram-editing.cjs', 'reported-layout.cjs']` — excluding `ui-palette.cjs`.
  - **Timed out / stalled**: `workspace-rendering.cjs` hit `120s` timeout after loading all assets including `ort-wasm-simd-threaded.jsep.wasm`; `code-quality.cjs` stalled >90s.

### 1.2 Startup Network, Eager Compute & Asset Footprint
- Disk breakdown on `main` (`du -sh site/*`):
  - `site/assistant`: **48 MB** (`models/bge-small-zh-v1.5` 24 MB, `runtime/ort-wasm-simd-threaded.jsep.wasm` 21 MB, `index.bin` 1.7 MB, `worker.js` 878 KB, `knowledge.json` 600 KB)
  - `site/space`: **7.5 MB** (`textures/` 3.8 MB, `assets/stars.json` 2.0 MB, `vendor/three.min.js` 726 KB, `assets/population.json` 351 KB)
  - `site/fonts`: **2.2 MB**
  - `site/language-data.js`: **636 KB** (`site/i18n-docs.json` 536 KB, `site/i18n-lab.json` 108 KB, `site/i18n-space.json` 28 KB)
  - `site/earth.jpg`: **504 KB**, `site/material-web.js`: **208 KB**, `site/astronomy.js`: **116 KB**
- Measured cold startup on `lab.en.html` (`127.0.0.1`, headless Chrome):
  - **Default `main`**: `tDom=4164 ms`, `tFonts=22303 ms`, `tReady=22415 ms`, **`reqs=198`**, **`bytesMB='34.43'`**
  - **Blocking `**/assistant/**` + `**/page-cache-manifest.json`**: `tDom=4496 ms`, `tFonts=17781 ms`, `tReady=17810 ms`, **`reqs=70`**, **`bytesMB='2.74'`** (-65% requests, -92% cold bytes).
  - Cause: `site/assistant/ui.js:430-432` unconditionally calls `loading().then(() => runtime.prepare()).catch(() => {})` on script load across every page (`index.html`, `lab.html`, `docs.html`, `space/`, `lunar/`, `404.html`), downloading and initializing `worker.js` + 21 MB WASM + 24 MB ONNX model even if the user never opens Search. Simultaneously `site/page-cache.js:6-41` fetches every page (`1.45 MB` HTML) and asset in `page-cache-manifest.json`.
  - Pre-rendered English pages (`*.en.html`) still load `language-data.js` (636 KB), compile a 3,040-term `RegExp` in `site/language.js:32-36`, and run a document-wide `MutationObserver` (`site/language.js:299-314`).
  - Embedded sub-pages (`lunar/index.html?embedded=1` and `space/index.html?embed=1`) reload `theme-colors.js`, `material-web.js`, `language-data.js` (636 KB), `language.js`, `date-picker.js` inside each iframe.

### 1.3 Dead Code, Unused Assets & Over-Fragmented HTML/CSS/JS
| Category | Observed Evidence | Impact / Size |
|---|---|---|
| Dead JS/CSS files | `site/lab-customization.js` (33 lines), `site/lab-comparison-controls.js` (6 lines), `site/lab-comparison-controls.css` (3 lines) have 0 `<script>`/`<link>` references across all `site/**/*.html`, yet are still listed in `site/page-cache-manifest.json:91-94` and preloaded by `page-cache.js`. | Dead files + wasted preload requests |
| Dead font files | `site/fonts/interface-regular.woff` (369 KB), `interface-bold.woff` (377 KB), `reading-regular.woff` (500 KB), `welcome-sans.woff` (74 KB). `scripts/prerender-pages.py:332-333` already labels them `legacy_fonts` and omits them from `page-cache-manifest.json`. `'SkyMotion Interface'` (`design-system.css:5-18`) has 0 `font-family` consumers; `'SkyMotion Welcome Sans'` (`pages.css:1994-2016`) is overridden by `design-system.css:1063-1072`. | **1.32 MB** dead `.woff` files shipped in `dist/` |
| Dead `data-page="lab"` branches | `lab.html` uses `<body data-page="diagrams" data-entry-view="skyPanel">` (`lab.html:55`), leaving `data-page === 'lab'` branches in `customization-session.js:3,20`, `diagram-tools.js:109`, `observer-comparison.js:51`, `scene-builder.js:3`, `time-workbench.js:76`, `diagram-tools.css:835,839` unreachable. | Leftover dead conditions |
| Retired toggle widget | `site/language.js:329-335` still creates, wires, and updates a hidden `button.language-toggle` (`hidden=true`, `aria-hidden="true"`, `tabIndex=-1`) even though language switching moved to `preferences.js`. | Dead DOM + listener overhead |
| Stacked / duplicate CSS | `docs/architecture/CODE-MAP.md:17` counts **27 handwritten CSS files (16,091 lines / 407,865 bytes)**. `lab.html:15-53` loads **19 `<link rel="stylesheet">` tags**. `style.css` (4,145 lines / 88 KB) defines dark/blue rules (lines 1-613), intermediate semantic aliases + 39×23 switches (lines 614-800), overridden by `pages.css` (2,514 lines, including obsolete `#173b70`/`#dce7ff`/`#eef2f8` tokens at 754-757), `controls.css` (52×32 switches), and `design-system.css` (2,499 lines / 76 KB, repeating `:root` aliases at 72-93 and `@media` overrides up to line 2499). `diagram-tools.css:910-931` duplicates the `@media (pointer: coarse), (max-width: 760px)` block from lines 762-780. | High CSS specificity fights, parse/cascade overhead, 19 requests |
| Duplicated Lab HTML | `lab.html`, `diagrams.html`, `analemma.html` (and `.en.html`) are 6 copies (~74 KB ZH / ~120 KB EN each) differing only in `<head>` meta/canonical and `data-entry-view` (`lab.html:55` vs `diagrams.html:55`). `sundial.html` (~72 KB ZH / ~120 KB EN) ships the entire 1,396-line Lab DOM even though `page-navigation.js:311,333-443` keeps the original `<main>` hidden and uses only sundial panels. | ~580 KB duplicated HTML + unused DOM parsed on `sundial.html` |
| Unbundled JS tags | `lab.html` loads **37 `<script>` tags** (22+ deferred modules in `lab.html` tail), many small (`customization-mode.js` 66 lines, `customization-session.js` 26 lines, `diagram-sampling.js` 72 lines). | Request fan-out & startup main-thread churn |

### 1.4 Duplicated Helpers & Runtime Micro-Inefficiencies (Non-Astronomy)
- **Horizon helper duplication**: `at(instant, lat, lon)` is duplicated verbatim in `site/observer-comparison.js:15-29` and `site/solar-study.js:354-367` (and mirrors `skyRaw` in `site/moon.js:40-54`).
- **Rise/set root-finding duplication**: `site/moon.js:55-108` (`ephemerisDay`: 5-min grid + `refineExtremum` + binary search) and `site/diagram-sampling.js:10-54` (`crossings`: 10-min grid + ternary extremum + binary search) implement parallel crossing finders.
- **Un-memoized reference redraw**: `site/diagram-reference-renderer.js:180-184` recomputes 145 points on every frame for `altitude` date `curve`, whereas `sky` `curve` at line 124 memoizes via `SkyDiagramSampling.memo`.
- **Three.js per-frame allocation & unused geometry**: `site/lunar/lunar.js:474-475` constructs two `new THREE.Color(...)` objects inside `draw(q)` on every frame; lines 313-321 & 369 retain `unusedGeometry: moon.geometry` until `pagehide`.
- **Redundant DOM writes & string overrides**: `site/time-workbench.js:105-111,116-133,214-218` writes `workbenchContext` and `workbenchClockLabel` before immediately overwriting them on `sundial` / `analemmaPanel` entries; `site/scene-builder.js:162-174` overwrites earlier `strings` keys mid-file.
- **Core astronomy & architecture assessment**: `site/moon.js`, `site/app.js`, `site/observer.js`, `site/sundial.js`, `site/analemma.js`, `site/coverage.js`, `site/lunar/model.js`, `site/space/model.js`, `site/space/earth-frame.js`, `site/space/observer.js`, `site/space/stars.js`, `site/space/population.js` have clean mathematical separation and passed all 13 Node math/ephemeris/model checks (`space-model`, `space-earth-frame`, `space-observer`, `space-stars`, `space-population`, `space-exploration`, `diagram-reference-store`, `session-validation`).

---

## 2. Logic Chain

1. Observation 1.1 shows all core mathematical, ephemeris, coordinate-frame, document-generation, and state-store modules are sound and verified, while one live UI regression (`tests/ui-palette.cjs:103`) fails on `main` because `diagram-tools.js:273-275` + `diagram-tools.css:183-188` wrapped `.dt-history` onto a second tab row (136 px > 100 px) and `.github/scripts/select-checks.cjs:24-25` omitted `ui-palette.cjs` from `diagram-tools.*` triggers.
2. Observation 1.2 proves that 92% of cold-page transfer volume (31.69 MB of 34.43 MB) and 65% of HTTP requests (128 of 198) on `lab.en.html` are caused by `assistant/ui.js:430-432` eagerly booting the 48 MB WASM/ONNX Search worker + `page-cache.js` immediately preloading every page and asset, rather than the astronomy/lab UI itself (2.74 MB).
3. Observation 1.3 establishes that substantial repository size and maintenance friction come from accumulated UI layers rather than scientific logic: 1.32 MB of `legacy_fonts`, 3 unreferenced JS/CSS files still warmed by `page-cache-manifest.json`, 19 stacked stylesheets where `style.css` + `pages.css` legacy rules are overwritten by `controls.css` + `design-system.css`, and 6+ copies of a 1,422-line Lab DOM HTML shell.
4. Combining (1)–(3), cleanup and performance engineering should target: (a) fixing the `ui-palette.cjs` editor-chrome regression and `select-checks.cjs` coverage gap; (b) deferring/gating Search worker/model prep and trimming aggressive eager preloading; (c) pruning verified dead files/fonts/branches and consolidating stacked CSS/HTML layers without altering astronomy math, URLs, or storage schemas.

---

## 3. Caveats

- **Non-git snapshot limitation**: `survey_main_snap` lacked `.git`, so `tests/deployment-paths.cjs` and `scripts/repository-index.py --check` could not execute inside the snapshot; `scripts/check-sources.py` logic was verified via an equivalent Python scan over all tracked/present files.
- **Incomplete browser suite execution**: Only 4 browser tests completed (`analemma-references.cjs` PASS, `city-comparison-math.cjs` PASS, `ui-palette.cjs` FAIL; `workspace-rendering.cjs` timed out at 120s and `code-quality.cjs` stalled under SwiftShader + box load average `12.07`). The remaining 78 browser tests were not run, so additional UI regressions or flaky tests under SwiftShader may exist on `main`.
- **Timing baseline context**: Cold load timings (`22.4s` normal vs `17.8s` isolated) were measured under high host CPU contention (load `12.07`, multiple Chromium processes on the box); absolute ms figures reflect machine load, whereas request counts (`198` vs `70`) and transferred bytes (`34.43 MB` vs `2.74 MB`) are load-independent.
- **Line/byte inventory**: File counts and sizes in `docs/architecture/CODE-MAP.md` were cross-checked on disk via `du`, `ls`, and `wc -l` in `survey_main_snap`.

---

## 4. Conclusion

`main` (`7bf33c1`) has a mathematically verified scientific/ephemeris core and working document/bilingual pipelines, but exhibits four concrete engineering debts suitable for prioritized remediation:
1. **Immediate bug & CI gap**: Restore `.dt-panel` chrome height `<= 100 px` (or reconcile the `DESIGN.md` separation requirement with `tests/ui-palette.cjs:103,111`) and include `ui-palette.cjs` under `diagram-tools.*` / core CSS rules in `.github/scripts/select-checks.cjs`.
2. **Highest-impact runtime win**: Stop unconditional cold-start downloading/initializing of the 48 MB local Search WASM/ONNX runtime (`site/assistant/ui.js:430-432`) and throttle/scope `site/page-cache.js` (cuts initial `lab.en.html` load from 198 reqs / 34.43 MB to ~70 reqs / 2.74 MB, and eliminates unnecessary ONNX/WASM contention in headless browser CI).
3. **Zero-risk asset/dead-code pruning**: Remove the 4 dead `legacy_fonts` (`1.32 MB`), the 3 unreferenced JS/CSS files (`lab-customization.js`, `lab-comparison-controls.js`, `lab-comparison-controls.css`), the hidden `.language-toggle` DOM remnant (`language.js:329-335`), and dead `data-page="lab"` branches (updating `scripts/repository-index.py` + `scripts/prerender-pages.py` + `tests/review-followup.cjs` if needed).
4. **Structural CSS/HTML/helper consolidation**: Prune overridden legacy CSS layers in `style.css` / `pages.css` and duplicate media blocks in `diagram-tools.css`, generate `lab.html`/`diagrams.html`/`analemma.html` (and slim `sundial.html`) from shared HTML templates in `scripts/`, and deduplicate `at()` / memoize `altitude` reference curves / pre-allocate `THREE.Color` in `lunar.js`.

---

## 5. Verification Method

To independently verify all claims on `main` (`7bf33c1`):
1. **Create a clean `main` worktree or clone** (with `.git` intact, unlike `git archive`) and run all static & Node/Python checks:
   ```sh
   python3 scripts/check-sources.py
   python3 scripts/site_sources.py --check
   python3 scripts/build-documents.py --check
   python3 scripts/prerender-pages.py --check
   python3 scripts/build-assistant-knowledge.py --check
   python3 scripts/repository-index.py --check
   node .github/scripts/verify-site.cjs \
     assistant-corpus.cjs assistant-coverage.cjs bilingual-pages.cjs \
     deployment-paths.cjs diagram-reference-store.cjs document-generation.cjs \
     release-selection.cjs session-validation.cjs space-earth-frame.cjs \
     space-exploration.cjs space-model.cjs space-observer.cjs \
     space-population.cjs space-stars.cjs
   ```
2. **Reproduce the `tests/ui-palette.cjs` failure on `main`**:
   ```sh
   SKY_MOTION_PLAYWRIGHT="$PWD/tests/browser/node_modules/playwright" \
   SKY_MOTION_CHROMIUM=/usr/bin/google-chrome \
   node .github/scripts/verify-site.cjs ui-palette.cjs
   ```
   Expected on unmodified `7bf33c1`: fails at `tests/ui-palette.cjs:103` with `136`.
3. **Verify dead files & CSS/HTML assertions**:
   - `grep -rn "lab-customization\|lab-comparison-controls" site/*.html site/*/*.html` returns empty.
   - `ls -lh site/fonts/*.woff` confirms the 4 legacy `.woff` files total ~1.32 MB (`369K + 377K + 500K + 74K`).
   - `diff -u site/lab.html site/diagrams.html` shows only metadata + `data-entry-view` differences.
4. **Invalidation conditions**: Any commit advancing `main` past `7bf33c1` changes the baseline; running browser tests under low host CPU contention (`load < 2`) may speed up `tReady` and allow `workspace-rendering.cjs` / `code-quality.cjs` to complete within 120s.
