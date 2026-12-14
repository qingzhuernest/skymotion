# Project: SkyMotion Full-Spectrum Audit & Code Simplification (`main` & `v2`)

## Overview & Authoritative Scope
Per `/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md` (`## Follow-up — 2026-12-08T02:26:37Z` through `## Follow-up — 2026-12-13T11:00:46Z`), conduct a comprehensive, parallelized code simplification and full-spectrum audit/review across **BOTH** `main` (`7bf33c1bf07ca060171f1e5a0fdbf80be8f6219f`) and `v2` (`6cc67c6a72de821f48f79f38cb6cad5ba49983d9`) of `/home/antigravity/skymotion`, covering:
1. **Core Astronomical, Mathematical & Rendering Algorithms** (ephemeris, solar/lunar geometry, analemma, sundials, projections, shadow clipping, WebGL 3D solar system & Earthrise, render loops)
2. **UI, CSS, Observatory HUD, Controls & Startup Performance** (shell architecture, CSS cascade bloat, dead UI code/assets, cold-load network bloat, responsive & theme behavior, active regressions; preserving `v2`'s Apple Dark Observatory Liquid Glass HUD & cyan-blue `#0e6a87`/`#5bc8ea` design language while fixing `main`'s Material 3 UI regression)
3. **Textual Descriptions, Bilingual Copy (`zh`/`en`), Metadata, Docs & CI/Test Alignment** (i18n key collisions & runtime Chinglish, HTML SEO/semantic parity, manuals & architecture docs, `build-documents.py` links, `.github/` CI & 77 Playwright browser tests)

## Preserved Discovery Handoffs (REUSE DIRECTLY — DO NOT REPEAT DISCOVERY)
1. **Step 0 Surveys**:
   - `/home/antigravity/.agents/teamwork/r5_survey_v2_codebase/handoff.md`
   - `/home/antigravity/.agents/teamwork/r5_survey_main_codebase/handoff.md`
   - `/home/antigravity/.agents/teamwork/r5_survey_docs_text_specs/handoff.md`
2. **Gen 3 Wave 1 Explorer Handoffs & Scopes**:
   - `M1` (`main` Core): `/home/antigravity/.agents/teamwork/r5g3_m1_disc_ephemeris/handoff.md`, `/home/antigravity/.agents/teamwork/r5g3_m1_disc_space/handoff.md`, `/home/antigravity/.agents/teamwork/r5g3_m1_explore/handoff.md`, `/home/antigravity/.agents/teamwork/r5g3_sub_orch_m1_main_core/SCOPE.md`
   - `M2` (`main` UI): `/home/antigravity/.agents/teamwork/r5g3_sub_orch_m2_main_ui/SCOPE.md`
   - `M4` (`v2` Core): `/home/antigravity/.agents/teamwork/r5g3_m4_1_exp1_moon_obs/handoff.md`, `/home/antigravity/.agents/teamwork/r5g3_m4_1_exp3_analemma_sampling_order/handoff.md`, `/home/antigravity/.agents/teamwork/r5g3_sub_orch_m4_v2_core/SCOPE.md`
   - `M5` (`v2` UI): `/home/antigravity/.agents/teamwork/r5g3_m5_1_iter1_exp1/handoff.md`, `/home/antigravity/.agents/teamwork/r5g3_sub_orch_m5_v2_ui/SCOPE.md`
   - `E2E Track`: `/home/antigravity/.agents/teamwork/r5g3_e2e_m1_exp3_repo_boot/handoff.md`, `/home/antigravity/.agents/teamwork/r5g3_sub_orch_e2e/SCOPE.md`, plus probe scripts under `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/0523599047df394f7982f13e4313b56b/scratch_e2e/m1/`

## Architecture & Branch Isolation Strategy
- Repository: `/home/antigravity/skymotion` (`qingzhuernest/skymotion`) — local-only git policy (NEVER `git push` to any remote unless explicitly instructed).
- Shared Playwright & Chrome runtime: `SKY_MOTION_PLAYWRIGHT=/home/antigravity/skymotion/tests/browser/node_modules/playwright`, `SKY_MOTION_CHROMIUM=/usr/bin/google-chrome`, Python `playwright.sync_api`
- Preserved Wave 1 Clean Isolated Git Worktrees & E2E Baseline (`f0ad4cb314fe807f83d280269c888ff0/`):
  - Wave 1 `main` Core worktree: `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/f0ad4cb314fe807f83d280269c888ff0/worktrees/main_core` (branch `r5/main-core` off `main` `7bf33c1`)
  - Wave 1 `main` UI worktree: `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/f0ad4cb314fe807f83d280269c888ff0/worktrees/main_ui` (branch `r5/main-ui` off `main` `7bf33c1`)
  - Wave 1 `v2` Core worktree: `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/f0ad4cb314fe807f83d280269c888ff0/worktrees/v2_core` (branch `r5/v2-core` off `v2` `6cc67c6`)
  - Wave 1 `v2` UI worktree: `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/f0ad4cb314fe807f83d280269c888ff0/worktrees/v2_ui` (branch `r5/v2-ui` off `v2` `6cc67c6`)
  - E2E Testing Track isolated suite: `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/f0ad4cb314fe807f83d280269c888ff0/e2e_suite/`
  - Read-only `main` baseline snapshot: `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/f0ad4cb314fe807f83d280269c888ff0/e2e_main_snap/`
- Gen-4 Orchestrator Scratch Root (`912cfa1c0627bbe4d5a08da4857d3bc6/`):
  - Sub-milestone scratch folders: `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/912cfa1c0627bbe4d5a08da4857d3bc6/scratch_{m1,m2,m4,m5,e2e,m3,m6,m7}/`
  - Wave 2 `main` Integration worktree (`M3`): `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/912cfa1c0627bbe4d5a08da4857d3bc6/worktrees/main_integ` (merges `r5/main-core` + `r5/main-ui` -> updates local `main`)
  - Wave 2 `v2` Integration worktree (`M6`): `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/912cfa1c0627bbe4d5a08da4857d3bc6/worktrees/v2_integ` (merges `r5/v2-core` + `r5/v2-ui` -> updates local `v2`)
- Shared Dual-Track Coordination Outputs (relocated outside git repo to prevent pollution):
  - `TEST_INFRA.md`: `/home/antigravity/.agents/teamwork/orchestrator_r5_gen4/TEST_INFRA.md`
  - `TEST_READY.md`: `/home/antigravity/.agents/teamwork/orchestrator_r5_gen4/TEST_READY.md`
- **Zero Repo Pollution & Zero `/tmp` Rule**: NEVER write `.agents/`, `PROJECT.md`, `BRIEFING.md`, `progress.md`, `TEST_INFRA.md`, `TEST_READY.md`, or temporary test scripts inside `/home/antigravity/skymotion` or any worktree, and NEVER use `/tmp`. Keep all coordination files under `/home/antigravity/.agents/teamwork/<unique_r5g4_folder>/` (never write to `r5_*`, `r5g2_*`, or `r5g3_*`) and all temp scratch/probes under `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/912cfa1c0627bbe4d5a08da4857d3bc6/`.

## Code Layout & Exclusive File Ownership
### `main` Branch Layout (`site/` flat root)
- **`M1` (`main` Core Math & Rendering)** owns exclusively:
  - `site/moon.js`, `site/observer-comparison.js`, `site/solar-study.js`, `site/shadow.js`, `site/solar-date.js`, `site/app.js`, `site/analemma.js`, `site/diagram-sampling.js`, `site/diagram-reference-renderer.js`, `site/diagram-reference-store.js`, `site/coverage.js`, `site/motion.js`, `site/sundial.js`, `site/sundial-device.js`, `site/observer.js`
  - `site/lunar/model.js`, `site/lunar/lunar.js`
  - `site/space/{model,earth-frame,observer,stars,population,scene,compare,lab-compare,appearance,nebulae,exploration,immersive,ui,customization,embed,history}.js`
  - `tests/{space-*,analemma-references,city-comparison-math,diagram-reference-store}.cjs`
- **`M2` (`main` UI, CSS & Perf)** owns exclusively:
  - `site/diagram-tools.{js,css}`, `site/scene-builder.{js,css}`, `site/custom-layout.{js,css}`, `site/workbench-menu.{js,css}`, `site/interface-motion.{js,css}`, `site/time-workbench.{js,css}`, `site/parameter-controls.{js,css}`, `site/page-navigation.js`, `site/companion.js`, `site/preferences.{js,css}`, `site/material-controls.js`, `site/date-picker.js` (plus `site/date-picker.css` if present), `site/customization-mode.js`, `site/customization-session.js`, `site/experiment-share.js`, `site/experiment-storage.js`, `site/interaction-history.js`, `site/lab-history.js`, `site/welcome.js`, `site/page-boot.js`, `site/page-cache.js`, `site/assistant/ui.js` (plus `site/observer-explanation.js` if present)
  - `site/{style,pages,design-system,controls,ui-palette,language,documents,solar-study}.css`, `site/space/*.css`, `site/lunar/*.css`
  - Note: Preserve `site/ui-palette.css` single 6-hex literal invariant (`--design-accent`, `--design-palette-blue`, `--design-palette-gray`) and `BEGIN GENERATED`/`END GENERATED` markers (`page-boot.js`, `experiment-storage.js`, `preferences.js`). Do NOT add/delete tracked files or edit `site/*.html` / `docs/*` / `scripts/*` / `site/i18n-*.json` / `site/lab-controls.js` / `site/workspace.js` / `site/menu.js` in `M2` (those belong to `M3` after `M1`+`M2` merge).
- **`M3` (`main` Docs, i18n, Dead Assets, HTML Templates, Remaining Shell Wiring & CI/Build Sync — Wave 2)**:
  - Runs on merged `M1`+`M2` (`main_integ`): owns file removals (`lab-customization.js`, `lab-comparison-controls.{js,css}`, `site/fonts/*.woff`, `docs/assistant/sources/website.txt`), `site/*.html`, `site/{space,lunar}/*.html`, `site/i18n-*.json`, `site/language.js`, remaining merged-only JS files (`site/lab-controls.js`, `site/workspace.js`, `site/menu.js` if present), `site/sitemap.xml`, `docs/**`, `site/docs/**`, `README*.md`, `scripts/**`, `.github/**`, generated manifests/docs (`page-cache-manifest.json`, `language-data.js`, `docs/file-inventory.md`, `docs/architecture/CODE-MAP.md`, `site/assistant/knowledge.json`), and browser test/CI alignment in `tests/*.cjs` + `.github/scripts/select-checks.cjs`.

### `v2` Branch Layout (`site/{js,css,observatory,vendor,data,space,lunar,assistant,docs,fonts}/`)
- **`M4` (`v2` Core Math & Rendering)** owns exclusively:
  - `site/js/{moon,observer-comparison,solar-study,shadow,solar-date,app,analemma,diagram-sampling,diagram-reference-renderer,diagram-reference-store,coverage,motion,sundial,sundial-device,observer}.js`
  - `site/lunar/{model,lunar}.js`
  - `site/space/{model,earth-frame,observer,stars,population,scene,compare,lab-compare,appearance,nebulae,exploration,immersive,ui,customization,embed,history}.js`
  - `tests/{space-*,analemma-references,city-comparison-math,diagram-reference-store}.cjs`
- **`M5` (`v2` Observatory HUD Shell, CSS Consolidation & Perf)** owns exclusively:
  - `site/observatory/{shell,magnetic-float}.js`, `site/observatory/{core,lab,space,docs,welcome}.css`
  - `site/js/{page-navigation,workbench-menu,interface-motion,material-controls,preferences,time-workbench,diagram-tools,custom-layout,scene-builder,parameter-controls,date-picker,customization-mode,customization-session,experiment-share,experiment-storage,interaction-history,lab-history,sky-perspectives,welcome,page-boot,page-cache,companion,observer-explanation}.js`
  - `site/css/{style,pages,design-system,controls,ui-palette,language,documents,solar-study,diagram-tools,custom-layout,scene-builder,time-workbench,interface-motion,workbench-menu,preferences,parameter-controls}.css`
  - `site/space/*.css`, `site/lunar/*.css`, `site/assistant/ui.js`
  - Note: Preserve `v2`'s Apple Dark Observatory Liquid Glass HUD & `#0e6a87`/`#5bc8ea` aesthetic (do NOT revert `v2` to `main`'s sidebar or `#255c43` palette); preserve `site/css/ui-palette.css` single 6-hex literal invariant (`--design-accent`, `--design-palette-blue`, `--design-palette-gray`) and `BEGIN GENERATED`/`END GENERATED` markers (`page-boot.js`, `experiment-storage.js`, `preferences.js`). Do NOT add/delete tracked files or edit `site/*.html` / `docs/*` / `scripts/*` / `site/data/*` / `site/js/{lab-controls,workspace,menu}.js` in `M5` (those belong to `M6` after `M4`+`M5` merge).
- **`M6` (`v2` Docs, i18n, Dead Assets, HTML Templates, Remaining Shell Wiring, CI & Browser Test Realignment — Wave 2)**:
  - Runs on merged `M4`+`M5` (`v2_integ`): owns file removals (`site/js/lab-customization.js`, `site/js/lab-comparison-controls.js`, `site/css/lab-comparison-controls.css`, `site/fonts/*.woff`, `docs/assistant/sources/website.txt`), `site/*.html`, `site/{space,lunar}/*.html`, `site/data/{i18n-*,site-catalog,lab-state,page-cache-manifest}.json`, `site/js/{language,lab-controls,workspace,menu}.js`, `site/sitemap.xml`, `site/space/credits.txt`, `docs/**`, `site/docs/**`, `README*.md`, `scripts/**`, `.github/**`, AND realignment of all 77 Playwright browser tests in `tests/*.cjs` to `v2`'s Observatory HUD / dark theme / palette / typography contracts!

## Feature Inventory (100% Assigned — Zero Unassigned Features)
| # | Feature | Description | Milestone(s) | Source |
|---|---------|-------------|--------------|--------|
| 1 | `scripts/site_sources.py` | Single-source sync & `ui-palette.css` hex literal invariant | M3 (`main`), M6 (`v2`) | survey3 |
| 2 | `scripts/document_model.py` & `build-documents.py` | Bilingual manual generation & GitHub source URL builder (fix `/blob/main/site/` bug on `v2`) | M3 (`main`), M6 (`v2`) | survey3 |
| 3 | `scripts/prerender-pages.py` | Bilingual `.en.html`, `language-data.js`, `page-cache-manifest.json` | M3 (`main`), M6 (`v2`) | survey3 |
| 4 | `scripts/build-assistant-knowledge.py` & `assistant/build.mjs` | 633-card knowledge base, embeddings, runtime build | M3 (`main`), M6 (`v2`) | survey3 |
| 5 | `scripts/check-sources.py` & `repository-index.py` | Syntax/asset checks + `file-inventory.md` & `CODE-MAP.md` | M3 (`main`), M6 (`v2`) | survey3 |
| 6 | Maintenance scripts | Font/catalog/vendor maintenance scripts | M3 (`main`), M6 (`v2`) | survey3 |
| 7 | CI/CD & Packaging | `.github/workflows/*`, `select-checks.cjs`, `prepare_site.py`, `verify-site.cjs` | M3 (`main`), M6 (`v2`) | survey3 |
| 8 | `docs/architecture/*.md` | `DESIGN`, `PRODUCT`, `SHARING`, `SEARCH`, `CODE-MAP` consistency | M3 (`main`), M6 (`v2`) | survey3 |
| 9 | `docs/document-content.json` & 4 manuals | User & developer prose accuracy (remove stale sidebar/M3/`main` refs on `v2`, `"语言按钮旁"` on `main`) | M3 (`main`), M6 (`v2`) | survey3 |
| 10 | `site/docs/*`, `docs/branches.json`, `docs/assistant/*` | Guides, branch metadata, assistant corpus cards | M3 (`main`), M6 (`v2`) | survey3 |
| 11 | Notices & Licenses | `credits.txt`, `space/credits.txt` (`../vendor/astronomy.js` fix), `THIRD-PARTY-NOTICES.md` | M3 (`main`), M6 (`v2`) | survey3 |
| 12 | i18n Pipeline & Dictionaries | Resolve 31 key collisions, 73 whitespace dupes, 12 dead `${...}` keys in `i18n-*.json` | M3 (`main`), M6 (`v2`) | survey3 |
| 13 | Bilingual HTML & SEO Metadata | Fix `space/index.en.html` meta, distinct canonicals/titles (`lab`/`diagrams`/`analemma`), `contact.html` & `sundial.html` `<h1>`, `sitemap.xml` | M3 (`main`), M6 (`v2`) | survey3 |
| 14 | Dynamic JS English Strings | Fix Chinglish in `time-workbench.js:259`, `page-navigation.js:734`, `companion.js:87,115,220,225`, `interface-motion.js:157,196-197` | M2+M3 (`main`), M5+M6 (`v2`) | survey3 |
| 15 | Typography & Test Drift | Resolve `--obs-font-sans` vs serif/8s font preload & test assertions (`layout-invariants.cjs`, `ui-palette.cjs`) | M5+M6 (`v2`), M2 (`main` ui-palette regression) | survey1,2,3 |
| 16 | Dead Code & Template Deduplication | Prune dead files/fonts/dialogs/`data-page="lab"`/stale comments; template `lab`/`diagrams`/`analemma`/`sundial` | M2+M3 (`main`), M5+M6 (`v2`) | survey1,2,3 |
| 17 | Welcome (`index.html`) | `Ad Astra` starfield opening, star-toy connect/meteor, `v2` secondary `3D Sky` CTA & utility dock | M2 (`main`), M5 (`v2`), E2E, M7 | survey1,2,3 |
| 18 | Unified Lab Workbench | Sun/Moon ephemeris, dates, lat/lon, solar mode, shadows, bottom time workbench, telemetry | M1+M2 (`main`), M4+M5 (`v2`), E2E, M7 | survey1,2,3 |
| 19 | 14 Catalogued Diagram & Tool Views | Sky/Context/Chart/RiseSet/Geometry/Companion/Lunar/Analemma/Compare/Study/SceneBuilder | M1+M2 (`main`), M4+M5 (`v2`), E2E, M7 | survey1,2,3 |
| 20 | Customization, Layout, Persistence & Sharing | `diagram-tools`, `custom-layout`, `experiment-share`, `experiment-storage` | M1+M2 (`main`), M4+M5 (`v2`), E2E, M7 | survey1,2,3 |
| 21 | Sundial (`sundial.html`) | Horizontal & Equatorial sundials, gnomon, shadow click/drag, `v2` top HUD & camera tools | M1+M2 (`main`), M4+M5 (`v2`), E2E, M7 | survey1,2,3 |
| 22 | 3D Space (`space/index.html`) | WebGL solar system, 8 planets + Moon, trails, 2D reference, Immersive deep sky, `v2` HUD | M1+M2 (`main`), M4+M5 (`v2`), E2E, M7 | survey1,2,3 |
| 23 | Earthrise (`lunar/index.html`) | Circular-orbit Earthrise dual WebGL views (`THREE.Color` alloc + unused geometry fix) | M1+M2 (`main`), M4+M5 (`v2`), E2E, M7 | survey1,2,3 |
| 24 | Search Assistant (`assistant/`) | Hybrid lexical + BGE semantic search (lazy-load 48 MB WASM/ONNX on open, preserve `SkyAssistantDebug`) | M2+M3 (`main`), M5+M6 (`v2`), E2E, M7 | survey1,2,3 |
| 25 | Preferences & Utility Routes | Settings modal (remove dead `rememberRail` on `v2`), `contact.html`, `404.html`, `geography-review.html` | M2+M3 (`main`), M5+M6 (`v2`), E2E, M7 | survey1,2,3 |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|--------------|--------|
| 1 | `M1`: `main` Core Algorithms & Render Simplification | `main` (`r5/main-core`) — math deduplication, `drawWorldMap` cache, `motion.js` hidden-pane skip, `lunar.js` allocs, 3D space perf, unit tests | none | IN_PROGRESS (dispatching Wave 1) |
| 2 | `M2`: `main` UI, CSS Consolidation, Startup Perf & Regression Fix | `main` (`r5/main-ui`) — fix `ui-palette.cjs` `136px` bug, defer 48 MB assistant/cache load, prune CSS/dead JS logic, fix JS runtime strings | none | IN_PROGRESS (dispatching Wave 1) |
| 3 | `M3`: `main` Docs, i18n, Dead Assets, HTML Templates & CI Sync | `main` (merged `M1`+`M2`) — fix 31 i18n collisions, SEO/HTML template deduplication, remove dead files/`.woff`/dialogs, docs polish, `lab-controls`/`workspace`/`menu` audit, full checks | M1, M2 | PENDING |
| 4 | `M4`: `v2` Core Algorithms & Render Simplification | `v2` (`r5/v2-core`) — math deduplication (`skyAtInstant`, `solarDateFromUTC`, shadow/horizon splits), `drawWorldMap` cache, `motion.js` skip, `lunar.js` allocs, 3D space perf, unit tests | none | IN_PROGRESS (dispatching Wave 1) |
| 5 | `M5`: `v2` Observatory Shell Unification, CSS Consolidation & Perf | `v2` (`r5/v2-ui`) — collapse 3-layer DOM + 23 `MutationObserver`s, >80% `!important` reduction & CSS cleanup, remove `rememberRail`, align font preload, defer 48 MB assistant/cache load, simplify monolithic UI JS | none | IN_PROGRESS (dispatching Wave 1) |
| 6 | `M6`: `v2` Docs, i18n, Dead Assets, HTML Templates, CI & Test Realignment | `v2` (merged `M4`+`M5`) — fix `build-documents.py:70`, `space/credits.txt`, `branches.json`, all stale `v2` docs/assistant corpus, 31 i18n collisions, SEO/HTML template deduplication, dead files/`.woff`/dialogs, `select-checks.cjs`, `lab-controls`/`workspace`/`menu` audit, align ALL 77 Playwright browser tests | M4, M5 | PENDING |
| 7 | `M7`: Final Dual-Branch E2E & Tier 5 Adversarial Hardening | `main` & `v2` — compound milestone (`M7A` `main` + `M7B` `v2`): Pass 100% E2E Tiers 1–4 + Tier 5 white-box adversarial hardening + full real-browser visual screenshot verification across both branches | M3, M6, E2E Track | PENDING |
| — | `E2E Track`: Opaque-Box Dual-Branch E2E Suite | Scratch (`.../e2e_suite/`) — Tiers 1–4 across F1–F25 supporting both `main` and `v2` -> `/home/antigravity/.agents/teamwork/orchestrator_r5_gen4/TEST_INFRA.md` & `TEST_READY.md` | none | IN_PROGRESS (dispatching Wave 1) |

## Interface Contracts
### Core Math (`M1` / `M4`) ↔ UI Shell & Controls (`M2` / `M5`)
- Preserve all global namespaces and signatures expected by UI/tests (`SkyMoon`, `SkyDiagramSampling`, `SkyDiagramReferenceStore`, `SkyDiagramReferenceRenderer`, `SolarSpaceModel`, `SolarSpaceEarthFrame`, `SolarSpaceObserver`, `SolarSpaceStars`, `SolarSpacePopulation`, `SolarSpaceLabCompare`, `SkyLunarModel`, `SkyWorkspace`, etc.).
- `motion.js` playback optimization: `motionFrame()` must still update active/visible views and telemetry readouts; skip DOM/canvas work strictly for hidden panels/views (`offsetParent === null` / `!isActiveView(id)`), and verify `play`/`pause`/scrub triggers full render on view switch!
- `M1`/`M4` removes dead `data-page="lab"` branches inside `observer-comparison.js` (owned by `M1`/`M4`); `M2`/`M5` removes dead `data-page="lab"` branches inside `customization-session.js`, `diagram-tools.js`, `scene-builder.js`, `time-workbench.js`.

### UI JS (`M2` / `M5`) ↔ Bilingual i18n & HTML Templates (`M3` / `M6`)
- `M2` and `M5` normalize the runtime Chinglish keys in `time-workbench.js:259` (unambiguous key for lunar peak vs solar peak, or clean `tr()`), `page-navigation.js:734`, `companion.js:87,115,220,225`, `interface-motion.js:157,196-197`, while `M3` and `M6` add the matching non-colliding entries in `site/data/i18n-lab.json` (or `site/i18n-lab.json` on `main`) and resolve all 31 cross-file dictionary collisions.
- `M5` aligns `site/observatory/core.css` + `site/js/page-boot.js` typography & font preloading cleanly so `page-boot.js` does not stall 8s waiting on unused fonts, and `M6` updates `DESIGN.md`, `PRODUCT.md`, and `tests/layout-invariants.cjs` + `tests/ui-palette.cjs` to match the final unified design.
- `M2` and `M5` keep `assistant/ui.js` lazy-loading `runtime.prepare()` (on first search focus/open/input/button click or `SkyAssistantDebug` request) so cold page paint never triggers a 48 MB WASM/ONNX download, while preserving 100% search functionality and test hooks.
