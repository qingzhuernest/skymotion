# Hard Handoff Report — `v2` Full-Spectrum Technical Audit & Simplification Survey

**Summary:** On branch `v2` (`6cc67c6`, 13 commits ahead of `main` `7bf33c1`, 396 tracked files / 166,064 lines / ~66.88 MB), the core astronomical/3D math modules remain untouched and verified by all 6 generator/static checks and 14 pure-Node unit tests, while `v2` overlays a 9,721-line Observatory shell (`site/observatory/`) with 23 `MutationObserver`s and 963 `!important` CSS rules on top of two prior UI shells—leaving 3 dead files, triplicated 1,425-line entry HTML files, and 77 browser tests misaligned with hidden legacy selectors and changed theme/font defaults.

---

## 1. Observation

### 1.1 Git & Workspace State
- Working directory `/home/antigravity/skymotion`: `git status -sb` returned `## v2...origin/v2` with zero untracked non-ignored files (`[]`).
- `git rev-parse HEAD main origin/v2 origin/main`:
  - `HEAD` / `origin/v2`: `6cc67c6a72de821f48f79f38cb6cad5ba49983d9` (`refactor(naming): rename branch to v2 and unify obs-* identifiers`)
  - `main` / `origin/main`: `7bf33c1bf07ca060171f1e5a0fdbf80be8f6219f` (`Fix multi-pane layouts and stale canvas visibility; avoid redundant UI writes`)
  - `v2` is **13 commits ahead of `main`**, **0 behind** (`git diff --stat main...HEAD`: 166 files changed, 12,682 insertions, 2,255 deletions; `db38273` moved assets into `site/js/`, `site/css/`, `site/vendor/`, `site/data/`, `site/docs/` and added `site/observatory/`).
- `docs/branches.json:18-24` still lists `"original": "v2"` at `"commit": "db382735854286c1cb5a02867acf21966501cb4e"` (`"aheadOfMain": 12`), stale by 1 commit (`6cc67c6`).
- `.github/workflows/deploy.yml:22-66` gates `main` through `.github/workflows/validate.yml` before deploying; `.github/workflows/preview.yml:17-47` deploys non-`main` branches (`v2`) via `.github/scripts/prepare_site.py` **without running `validate.yml`**.

### 1.2 Complete File & Line-Count Inventory of `v2`

| Module / Directory | Files | Lines | Bytes | Primary Role & Contents |
| --- | ---: | ---: | ---: | --- |
| `site/observatory/` | 7 | 9,721 | 324,060 | Liquid Glass HUD shell (`shell.js` 1,988), magnetic float (`magnetic-float.js` 495), 5 CSS overlays (`core.css` 2,905, `lab.css` 2,341, `space.css` 1,321, `docs.css` 438, `welcome.css` 233) |
| `site/css/` | 17 | 14,024 | 354,300 | Base & M3 UI stylesheets (`style.css` 4,145, `pages.css` 2,516, `design-system.css` 2,498, `diagram-tools.css` 957, `custom-layout.css` 827, `scene-builder.css` 533, `documents.css` 454, `language.css` 381, `solar-study.css` 340, `time-workbench.css` 291, `ui-palette.css` 279, `interface-motion.css` 227, `workbench-menu.css` 215, `controls.css` 191, `preferences.css` 96, `parameter-controls.css` 72, dead `lab-comparison-controls.css` 2) |
| `site/js/` | 48 | 22,692 | 1,500,657 | Core sky/ephemeris/diagram engines, UI shell, storage, history, generated `language-data.js` |
| `site/space/` | 47 | 10,059 | 7,739,050 | 3D Solar System WebGL (`scene.js` 1,374, `population.js` 331, `observer.js` 288, `compare.js` 272, `appearance.js` 186, `lab-compare.js` 156, `stars.js` 154, `model.js` 138, `nebulae.js` 132, `ui.js` 118, `exploration.js` 72, `immersive.js` 55, `earth-frame.js` 49, `customization.js` 38, `embed.js` 30, `history.js` 16), 7 CSS files (1,295 lines), `vendor/three.min.js`, textures/assets |
| `site/lunar/` | 6 | 1,848 | 72,152 | Earthrise WebGL lesson (`lunar.js` 763, `model.js` 55, `lunar.css` 551, `entry.css` 155, `index.html` 178, `index.en.html` 146) |
| `site/assistant/` | 23 | 44,919 | 49,408,004 | Local search UI (`ui.js` 466), lexical retrieval (`search.js` 471), lifecycle (`runtime.js` 157), bundled `worker.js` + ONNX/BGE model & WASM |
| `site/data/` | 6 | 3,935 | 695,448 | Canonical `site-catalog.json` (307), `lab-state.json` (218), `i18n-lab.json` (947), `i18n-space.json` (318), `i18n-docs.json` (1,922), `page-cache-manifest.json` (223) |
| `site/ (root HTML)` | 25 | 10,187 | 1,379,742 | 12 ZH HTML + 12 EN `.en.html` pages + Google site verification HTML |
| `site/ (root MD & misc)` | 17 | 3,731 | 794,787 | Generated ZH/EN docs Markdown (`development-guide.*`, `learning-guide.*`, `project-guide.*`, `documentation.*`), `earth.jpg`, `favicon.svg`, `_headers`, `robots.txt`, `sitemap.xml` |
| `site/docs/` | 10 | 326 | 40,520 | Static doc assets (`docs/architecture/*` etc.) |
| `site/fonts/` | 16 | 5,858 | 2,213,782 | Subset reading/charter WOFF2 fonts & font reports |
| `site/vendor/` | 6 | 1,533 | 426,969 | `astronomy.js` (2.1.19), bundled `material-web.js` + `theme-colors.js` & licenses |
| `scripts/` | 25 | 4,434 | 181,808 | Build/check/font/catalog generators (`prerender-pages.py` 350, `site_sources.py` 225, `build-documents.py` 195, `document_model.py` 165, `repository-index.py` 158, `build-assistant-knowledge.py` 131, `check-sources.py` 55, etc.) |
| `tests/` | 96 | 8,996 | 585,150 | 94 `.cjs` files (14 pure-Node unit tests, 3 `*-test-helpers.cjs`, 77 Playwright browser tests) + `package.json` / `package-lock.json` |
| `docs/` | 32 | 22,414 | 1,096,869 | `document-content.json`, `assistant/` corpus/sources, `architecture/`, `file-inventory.md`, `branches.json` |
| `.github/` | 7 | 488 | 19,887 | Workflows (`validate.yml`, `deploy.yml`, `preview.yml`, `github-pages.yml`) & CI scripts (`verify-site.cjs`, `select-checks.cjs`, `prepare_site.py`) |
| Root config & legal | 9 | 888 | 49,336 | `LICENSE`, `NOTICE`, `README.md`, `README.en.md`, `THIRD-PARTY-NOTICES.md`, `.gitignore`, `.prettierignore`, `.prettierrc.json` |
| **TOTAL** | **396** | **166,064** | **66,881,921** | Complete `v2` tracked workspace |

### 1.3 Core Astronomical, Mathematical & Rendering Audit
- **Core math preserved across `v2`**: `git diff main...HEAD` confirms `app.js`, `moon.js`, `analemma.js`, `coverage.js`, `sundial.js`, `sundial-device.js`, `shadow.js`, `observer.js`, `motion.js`, `companion.js`, `diagram-sampling.js`, `solar-date.js`, `solar-study.js`, `observer-comparison.js`, `site/lunar/model.js`, `site/lunar/lunar.js`, and all `site/space/*.js` physics/rendering engines are algorithmically identical to `main`.
- **Verified code duplication & simplification targets in scientific/rendering modules**:
  1. **4x duplicated topocentric horizon conversion** (`Astronomy.Observer` + `Astronomy.Equator` + `Astronomy.Horizon` -> `{alt, az, x, y, z}`):
     - `site/js/moon.js:40-54` (`skyRaw(body, time, date, lat, lon)`)
     - `site/js/observer-comparison.js:15-29` (`at(instant, lat, lon)`)
     - `site/js/solar-study.js:354-367` (`at(instant, lat, lon)`)
     - `site/space/observer.js:70-75` (same 3-call sequence without unit vector conversion)
  2. **Duplicated solar-time / date-inversion math**: `site/js/moon.js:257-262` (`seasonDate`) and `site/js/moon.js:524-535` (`initPhaseInteraction.applyDrag`) repeat the identical `utcMinutes` / `meanHour` / `equation` formula to convert a UTC instant to local mean/apparent date at `state.lon`; `site/js/coverage.js:907-922` separately defines `observerClockAt(instant, lon)`.
  3. **Duplicated shadow segment clipping & stitching**: `site/js/shadow.js:35-76` (`shadowTipSegments`) and `site/js/solar-date.js:101-129` (`annualShadowSegments`) duplicate the exact `shadowTip()` + `clipShadowSegment()` + endpoint continuity-stitching loop (`Math.hypot(end.x - cut.a.x, end.z - cut.a.z) < 1e-7 && Math.abs(end.t - cut.a.t) < 1e-7`).
  4. **3x horizon/seam segment splitting**: `site/js/app.js:197-254` (`skyTrackSegments`), `site/js/analemma.js:124-155` (`analemmaSegments`), and `site/js/solar-study.js:328-353` (`paths`) each implement custom horizon-crossing interpolation (`alt = 0` / `y = 0`) and north-seam cuts.
  5. **Dual annual analemma sampling & Kepler solvers**: `site/js/analemma.js:75-98` (`analemmaYear`, 365/366 daily samples, 16-entry FIFO) vs `site/js/diagram-sampling.js:62-69` (`SkyDiagramSampling.year`, 6-day step, 100-entry `memo`); `site/js/analemma.js:11-35` (`analemmaIdealPosition`, 8-step fixed Newton loop) vs `site/space/population.js:10-21` (`solveKepler`, tolerance `1e-13` up to 24 steps).
  6. **Per-frame render & CPU work**:
     - `site/js/coverage.js:115-143` (`drawWorldMap`) recomputes a `360×180` (`64,800` pixels, `Math.sqrt` per pixel) `ImageData` raster on CPU every frame (even though `worldNightPath` at `85-114` already caches its `Path2D`).
     - `site/js/motion.js:299-302` calls full `render()` every `100ms` during playback, invoking 12 UI/DOM update functions (`updateUI`, `updateMenu`, `updateShadowUI`, `updateWorkspaceUI`, `renderCompanion`, `renderObserverControls`, `renderSolarDateUI`, `renderAnalemma`, `renderSundials`, `renderTimeWorkbench`, `renderUIWorkspace`, `SolarSpaceLabCompare.sync`) even for hidden panels—where unguarded `.textContent` / `.innerHTML` writes trigger `MutationObserver` callbacks in `observatory/shell.js` and `language.js`.
  7. **Large monolithic orchestrators**: `site/js/diagram-tools.js` (**3,066 lines**), `site/js/scene-builder.js` (**2,098 lines**), `site/observatory/shell.js` (**1,988 lines**), `site/js/app.js` (**1,724 lines**), `site/js/custom-layout.js` (**1,676 lines**), `site/space/scene.js` (**1,374 lines**), `site/js/coverage.js` (**1,007 lines**), `site/js/page-navigation.js` (**1,002 lines**).

### 1.4 UI, CSS, Observatory HUD & Interaction Audit
- **Three-layer DOM stacking on `lab.html` / `diagrams.html` / `analemma.html` / `sundial.html`**:
  1. **Original static HTML** (`lab.html`, `diagrams.html`, `analemma.html` are **1,425 lines each**; `diff -u` confirms **100% identical content except 1 attribute**: `data-entry-view="skyPanel"` vs `"contextPanel"` vs `"analemmaPanel"`, duplicated again across 3 prerendered `.en.html` siblings of 823 lines each).
  2. **`page-navigation.js` + `language.js` + `workbench-menu.js` + `interface-motion.js` + `diagram-tools.js`**: hide original `<header>`/`<main>`, wrap content in `.ui-shell`, wrap `nav.page-nav` in `.language-nav.workbench-header`, build `.ui-viewbar` (later hidden via `.workbench-route-tabs`), build `#workbenchViews`, and mount `.motion-menu-header` / `.dt-rail-navigation`.
  3. **`site/observatory/shell.js` + `observatory/*.css`**: runs last and tears apart/hides Layer 2:
     - `observatory/core.css:488-490` sets `.language-nav { display: none !important; }`; `shell.js:99-105` detaches `nav.page-nav` back onto `document.body` and restores `.document-title` into `.document-header`.
     - `observatory/lab.css:31-39` hides `.ui-heading`, `.ui-viewbar`, `.ui-parameters > h2`, `.ui-parameters > .motion-menu-header` (including `[data-rail-section=views|conditions|references]`), `.motion-menu-edge`, and `#stage > .diagram-tool-launch` with `display: none !important;`.
     - `shell.js:338-362` (`clearCollapsedRail`) actively clears `localStorage['sky-menu-collapsed']` and uses a `MutationObserver` to strip `.motion-rail-collapsed` applied by `interface-motion.js`.
     - `shell.js` registers **23 `MutationObserver` instances** (out of **30 total `MutationObserver`s across `site/`**) to mirror hidden legacy DOM mutations (`#altMetric`, `#azMetric`, `#dayMetric`, `#shadowMetric`, `#riseInline`, `#setInline`, `#peakInline`, `#phaseName`, `#phaseFraction`, `#dayBadge`, `#sceneSubtitle`, `#inspectTitle`, `#play`, `viewTabs`, `plot`, `shell`, `linkedScenes`, `timeWb`, `objTab`, `document.body`) into `#obsStageToolbar`, `#obsHeroTelemetry`, and `#obsSheetHeader`.
     - `site/js/material-controls.js:185-210` and `site/js/language.js:299-314` simultaneously run whole-document/whole-body `subtree: true` `MutationObserver`s alongside `shell.js` DOM reparenting.
- **CSS override explosion**:
  - **32 CSS files**, **23,518 total lines**, **1,102 `!important` declarations** (`lab.html` loads **22 stylesheets** and **38+ deferred scripts**).
  - **`site/observatory/*.css` accounts for 7,238 lines and 963 `!important` declarations (87.4%)**: `lab.css` (`523`), `space.css` (`251`), `core.css` (`180`), `welcome.css` (`6`), `docs.css` (`3`), overriding `style.css` (`4,145` lines), `pages.css` (`2,516`), `design-system.css` (`2,498`), `diagram-tools.css` (`957`), `custom-layout.css` (`827`), `scene-builder.css` (`533`).
- **Confirmed dead / unloaded files in `site/`** (parsed all `<script src>` / `<link rel="stylesheet" href>` across all 14 source HTML pages):
  - `site/js/lab-customization.js` (32 lines) — **never loaded by any HTML page**
  - `site/js/lab-comparison-controls.js` (5 lines) — **never loaded by any HTML page**
  - `site/css/lab-comparison-controls.css` (2 lines) — **never loaded by any HTML page**
  - All 3 remain in `site/data/page-cache-manifest.json:43,103,105` (causing background prefetching by `page-cache.js`), `docs/file-inventory.md`, `docs/document-content.json:6831-6835`, `docs/architecture/CODE-MAP.md`, and `docs/assistant/sources/update142/developer.txt:621-631` (which also cites stale pre-refactor path `site/lab-customization.js`).
- **Contract / spec / test mismatches introduced on `v2`**:
  - `observatory/core.css:50-54` forces `html:lang(en) { --design-font: var(--obs-font-sans); --design-reading-font: var(--obs-font-sans); }` overriding `'SkyMotion Charter'` (`language.css:1-11`), conflicting with `docs/architecture/PRODUCT.md:13` and breaking 4 browser tests (`layout-invariants.cjs:102-114`, `diagram-release-candidate.cjs`, `expressive-controls.cjs`, `material-components.cjs`).
  - `site/css/ui-palette.css` changed `--design-accent` from `#255c43` (`rgb(37, 92, 67)`) to `#0e6a87`, and `observatory/lab.css` turned `.layout-launch` into a transparent glass pill (`rgba(0, 0, 0, 0)`), breaking `tests/ui-palette.cjs:122-138` and `tests/customization-entry.cjs`.
  - Hidden `.motion-menu-header` / `[data-rail-section=...]` breaks **33 browser test files** (including `diagram-test-helpers.cjs`, `unified-workbench.cjs`, `reported-layout.cjs`, `custom-layout.cjs`, `layout-invariants.cjs`); hidden `.language-nav` / `.language-toggle` breaks **7 test files**.

### 1.5 Build, Check & Test Baseline (`v2`)
- **All 6 static & generator checks PASS**:
  - `python3 scripts/check-sources.py` -> `PASS tracked source parsing and HTML asset references: JavaScript=177, Python=15, JSON=36, HTML=29`
  - `python3 scripts/site_sources.py --check` -> exit 0
  - `python3 scripts/build-documents.py --check` -> `Validated four bilingual documents and 56 shared-state definitions`
  - `python3 scripts/prerender-pages.py --check` -> 14 page pairs (`1,458,686` bytes cached HTML estimate; `3,043` dictionary entries)
  - `python3 scripts/build-assistant-knowledge.py --check` -> `Built 633 cards; 28 source-checked; version 3054146492280df8`
  - `python3 scripts/repository-index.py --check` -> `PASS inventory and code map cover all 396 tracked files`
- **All 14 pure-Node unit tests PASS (`RC=0`)**:
  - `assistant-corpus.cjs`, `assistant-coverage.cjs`, `bilingual-pages.cjs`, `deployment-paths.cjs`, `diagram-reference-store.cjs`, `document-generation.cjs`, `release-selection.cjs`, `session-validation.cjs`, `space-earth-frame.cjs`, `space-exploration.cjs`, `space-model.cjs`, `space-observer.cjs`, `space-population.cjs`, `space-stars.cjs`.
- **Browser regression suite (`77` Playwright `.cjs` tests) fails/timeouts against `v2`**:
  - Sampled 8 key tests (`settings-center.cjs`, `workspace-rendering.cjs`, `ui-palette.cjs`, `layout-invariants.cjs`, `mobile-appbar.cjs`, `unified-workbench.cjs`, `reported-layout.cjs`, `shared-ui-lifecycle.cjs`): all 8 timed out at 15s (`ui-palette.cjs` printed its static PASS line then hung on `.layout-launch` / `#255c43` check).
  - Direct 3s Playwright probe on `v2`:
    - `docs.html`: `data-fonts-ready` ok, `.preferences-launch` visible (`1 true`), click opens `dialog.preferences-dialog` (`open: true`), `errs= []`.
    - `lab.html`: `data-fonts-ready` ok, `errs= []`, `.layout-launch` visible (`bg: rgba(0, 0, 0, 0)`), `.preferences-launch` `visible: false`, `[data-rail-section=references]` `visible: false`, `.language-toggle` `visible: false`, `.ui-heading` `visible: false`.
    - `space/index.html`: `page.goto` (`load`) timed out at 3,000 ms (`errs= []`).

---

## 2. Logic Chain

1. **Why `v2` became structurally complex without altering scientific outputs**: Because prior constraints forbade modifying astronomical/WebGL logic or underlying legacy DOM IDs, `v2` added `site/observatory/` (`9,721` lines, `963` `!important`s, `23` `MutationObserver`s) on top of `page-navigation.js`/`language.js`/`material-controls.js`/`workbench-menu.js` instead of replacing them (`Observation 1.3, 1.4`). Every lab page now mounts three successive UI shells before settling (`HTML -> page-navigation/language/workbench-menu -> observatory/shell.js`).
2. **Why `v2` accumulates dead weight and CSS wars**: Pre-2.0 (`style.css`), 2.0 M3 (`pages.css`, `design-system.css`, `workbench-menu.js`), and `v2` Observatory (`observatory/*.css`) are all loaded simultaneously (`22` stylesheets on `lab.html`, `23,518` CSS lines), forcing `observatory/` to emit `963` `!important` overrides (`Observation 1.4`). Meanwhile, 3 unused files (`lab-customization.js`, `lab-comparison-controls.js`, `lab-comparison-controls.css`) remain in `page-cache-manifest.json` and docs, and `lab.html`/`diagrams.html`/`analemma.html` duplicate 1,425 lines × 3 + 823 lines × 3 (`Observation 1.4`).
3. **Why CI & browser tests silently diverged on `v2`**: `preview.yml` skips `validate.yml`, while `observatory/` changed default theme (`dark`), accent color (`#0e6a87`), English UI font (`--obs-font-sans`), and hid legacy selectors (`.ui-heading`, `.language-nav`, `.motion-menu-header`, `[data-rail-section]`) relied upon by 35+ Playwright tests (`Observation 1.1, 1.4, 1.5`).
4. **Why safe simplification requires staged module-boundary refactoring**: Core math/ephemeris/3D engines (`app.js`, `moon.js`, `coverage.js`, `analemma.js`, `shadow.js`, `space/`, `lunar/`) are pure-JS/Canvas/WebGL and verified by 14 Node unit tests; UI shells/CSS are cleanly separable once DOM ownership (`page-navigation.js` + `language.js` + `observatory/shell.js`) is collapsed into a single shell owner and `tests/` + `docs/document-content.json` are aligned with the target architecture (`Observation 1.3, 1.4, 1.5`).

---

## 3. Caveats

- All 77 Playwright browser tests were not run end-to-end; 8 representative tests (`settings-center.cjs`, `workspace-rendering.cjs`, `ui-palette.cjs`, `layout-invariants.cjs`, `mobile-appbar.cjs`, `unified-workbench.cjs`, `reported-layout.cjs`, `shared-ui-lifecycle.cjs`) were probed with 15s–18s timeouts plus a 3s selector/style Playwright probe, and static grep audited all 94 `.cjs` files against `v2` selectors/tokens.
- `main` branch internals were only inspected via `git diff --stat main...HEAD` (`166` changed files); deep `main` file-by-file inventory and `docs/` textual quality audit belong to peer surveys (`r5_survey_main_codebase`, `r5_survey_docs_text_specs`).
- No visual screenshot comparison across light/dark/mobile states was performed in this survey (documented as out-of-scope until simplification plan approval).

---

## 4. Conclusion & Recommended Simplification Roadmap

### Priority Simplification Candidates (Scoped by Module Boundary)

| Milestone | Target Boundary | Concrete Action | Estimated Impact |
| --- | --- | --- | --- |
| **M1: Dead Code & Manifest Hygiene** | `site/js/`, `site/css/`, `docs/`, `site/data/` | Remove unreferenced `lab-customization.js`, `lab-comparison-controls.js`, `lab-comparison-controls.css`; remove `docs/branches.json` commit lag for `v2` (`6cc67c6`); regenerate `page-cache-manifest.json`, `docs/document-content.json`, `CODE-MAP.md`, `file-inventory.md`, and assistant knowledge. | Eliminates 3 dead files + stale manifest prefetch + broken `update142` URL; zero behavior change. |
| **M2: Core Algorithm & Render Loop Cleanup** | `site/js/` (`moon.js`, `observer-comparison.js`, `solar-study.js`, `shadow.js`, `solar-date.js`, `app.js`, `analemma.js`, `coverage.js`, `motion.js`) | (a) Extract `skyAtInstant(body, utc, lat, lon)` in `moon.js` and reuse in `observer-comparison.js`, `solar-study.js`, `space/observer.js`. (b) Extract shared `solarDateFromUTC(utc, lon)` in `moon.js` (`seasonDate` + `applyDrag`). (c) Unify `buildClippedShadowSegments` (`shadow.js` + `solar-date.js`) and horizon-crossing segment splitter (`app.js` / `analemma.js` / `solar-study.js`). (d) Skip `render()` / DOM writes for hidden panes during `motionFrame()` playback and cache static map shading when `sunContext()`/`size` unchanged in `drawWorldMap()`. | Removes ~250–350 lines of duplicated astronomical/clipping code, cuts playback `MutationObserver` chatter, and improves map FPS. |
| **M3: Entry HTML & Template Deduplication** | `site/lab.html`, `diagrams.html`, `analemma.html`, `sundial.html`, `scripts/site_sources.py` | Generate `lab.html`, `diagrams.html`, `analemma.html` from one shared template in `scripts/site_sources.py` (varying only metadata + `data-entry-view`) instead of hand-maintaining 3×1,425-line copies (and extract shared `#controls` / `#timeWorkbench` partials with `sundial.html`). | Eliminates ~2,850+ lines of copy-pasted source HTML maintenance risk. |
| **M4: Single UI Shell Owner (Collapse 3-Layer DOM Surgery)** | `site/observatory/shell.js`, `site/js/page-navigation.js`, `site/js/language.js`, `site/js/workbench-menu.js`, `site/js/interface-motion.js` | Stop rendering hidden `.ui-heading`, `.ui-viewbar`, `.language-nav`, `.motion-menu-header` only for `shell.js` to hide them and mirror them via 23 `MutationObserver`s. Let one explicit shell/adapter (either `main` clean shell or native `observatory` shell) own top bar, rail/sheet routing, and telemetry updates directly via clean state callbacks instead of DOM observation. | Removes ~1,500–2,000 JS lines, eliminates 20+ `MutationObserver`s, fixes startup reflow/race fragility. |
| **M5: CSS Layer Consolidation** | `site/css/`, `site/observatory/`, `site/space/*.css` | Collapse `style.css` + `pages.css` + `design-system.css` + `observatory/*.css` into clean cascade layers (`@layer base, components, theme`) or prune superseded legacy rules (`.has-time-workbench`, hidden `#sunTimeline`/`#moonTimeline`, hidden `.ui-heading`/`.ui-viewbar`) and resolve the `SkyMotion Charter` vs `--obs-font-sans` conflict in `observatory/core.css:50-54`. | Targets cutting **1,102 `!important` rules** by >80% and reducing 22 stylesheet requests + ~8,000+ redundant CSS lines. |
| **M6: Large-Module Decomposition & Test/CI Realignment** | `diagram-tools.js` (3,066L), `scene-builder.js` (2,098L), `custom-layout.js` (1,676L), `space/scene.js` (1,374L), `tests/*.cjs`, `.github/workflows/preview.yml` | Split `diagram-tools.js` into rail/panel shell, inspector form bindings, and import/export; split `scene-builder.js` into pure geometry/measurement model vs canvas/UI controller; update browser tests + `diagram-test-helpers.cjs` + `preferences-test-helpers.cjs` for current UI contracts (or unify UI contract first), and run fast `validate.yml` checks on preview branches. | Restores green end-to-end Playwright CI coverage across both branches. |

---

## 5. Verification Method

Run these read-only commands in `/home/antigravity/skymotion` to independently reproduce every finding in this report:

1. **Verify Git state & diff vs `main`**:
   ```bash
   git status -sb
   git rev-parse HEAD main origin/v2 origin/main
   git diff --stat main...HEAD
   ```
2. **Verify HTML duplicate parity & dead files**:
   ```bash
   diff -u site/lab.html site/diagrams.html
   diff -u site/lab.html site/analemma.html
   grep -rn "lab-customization\|lab-comparison-controls" site/ docs/ scripts/
   ```
3. **Verify CSS `!important` counts & `MutationObserver` counts**:
   ```bash
   grep -rc "!important" site/observatory/*.css site/css/*.css site/space/*.css site/lunar/*.css site/assistant/*.css
   grep -rn "MutationObserver" site/observatory/ site/js/ site/space/ site/lunar/
   ```
4. **Verify all 6 static/generator checks (all expected PASS)**:
   ```bash
   python3 scripts/check-sources.py
   python3 scripts/site_sources.py --check
   python3 scripts/build-documents.py --check
   python3 scripts/prerender-pages.py --check
   python3 scripts/build-assistant-knowledge.py --check
   python3 scripts/repository-index.py --check
   ```
5. **Verify pure-Node unit tests (14 expected PASS) vs browser tests**:
   ```bash
   for f in tests/assistant-corpus.cjs tests/assistant-coverage.cjs tests/bilingual-pages.cjs tests/deployment-paths.cjs tests/diagram-reference-store.cjs tests/document-generation.cjs tests/release-selection.cjs tests/session-validation.cjs tests/space-earth-frame.cjs tests/space-exploration.cjs tests/space-model.cjs tests/space-observer.cjs tests/space-population.cjs tests/space-stars.cjs; do node "$f"; done
   ```
   *(Invalidation condition: any edit to `site/observatory/`, `site/js/`, `site/css/`, `tests/`, or `docs/branches.json` invalidates the exact counts and probe results above and requires re-running steps 1–5.)*
