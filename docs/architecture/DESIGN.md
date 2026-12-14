# SkyMotion v2 Observatory — Liquid Glass Spatial UI Architecture

## Design authority
SkyMotion Observatory pairs 100% full-bleed astronomical canvases with floating Apple Liquid Glass HUD islands, contextual glass sheets, floating time capsules, and magnetic edge/peer snap docking. Scientific behavior, astronomy engines, bilingual pages, saved experiments, sharing links, and accessible keyboard/screen-reader interactions remain intact.

## Typography
- **UI & Controls (`--obs-font-sans`)**: Clean humanist sans stack (`-apple-system`, `BlinkMacSystemFont`, `SF Pro Text`, `PingFang SC`, `Noto Sans SC`, `Hiragino Sans GB`, system-ui) for crisp legibility in floating HUD pills, segmented controls, and compact inspectors.
- **Poetry & Long-Form Reading**: Self-hosted `SkyMotion Reading` / `SkyMotion Charter` serif stack for Welcome headlines, philosophical reading openings, and document body copy.
- **Scientific Numerals**: `font-variant-numeric: tabular-nums` on all live readouts, clocks, coordinates, and orbital metrics.

## Color roles
`site/css/ui-palette.css` owns semantic color roles and palette seeds (`#0e6a87` / `#5bc8ea` dark-default Observatory cyan accent; `scripts/site_sources.py` syncs them into `site/js/preferences.js`), while `site/observatory/core.css` defines Liquid Glass surface translucency, specular rim borders, and magnetic snap tokens across dark and light modes. Scientific canvases retain their independent deep astronomical palette (`#091523`) and data series colors.

## Core Interaction Architecture
- **Global Navigation (`site/observatory/shell.js`)**: Compact top-left Brand popover menu on immersive canvas routes (`实验台 / 三维天空 / 文档手册 / 探索首页` + `搜索 / 主题 / 设置`) freeing 100% viewport width; sticky 54px Liquid Glass top bar on documentation and reading routes.
- **Magnetic Floating & Snap Docking (`site/observatory/magnetic-float.js`)**: Desktop floating HUD islands, time capsules, Scene Builder toolbars, contextual sheets, and `.dt-panel` inspectors support pointer drag-to-float, magnetic snapping to viewport edges/centers and neighboring floating islands, dashed `#obsSnapGuide` target preview, `Escape` cancel, and double-click reset.
- **Unified Lab & Sundial (`site/observatory/lab.css`)**:
  - Three floating Top HUD islands over the edge-to-edge canvas (`Brand + Sun/Moon + Location/Telemetry`, `Views + Perspectives + Multi-pane`, and `Custom Scene Builder / Annotate / Share`), plus collapsible floating Time & Date capsules at the bottom.
  - Unoccluded sky & horizon stage geometry across `空间 / 俯视 / 地平 / 仰望` views with seamless ground backdrop integration and dynamic HUD/dock clearance.
  - Clean two-step Customization & Scene Builder workflow (`1. 放置实验对象` -> `2. 选中对象与几何属性`) and focused `图内标注` floating inspector.
- **3D Sky & Earth from Moon (`site/observatory/space.css`)**: Full-bleed WebGL cosmos with floating command islands, planet-picker cards, camera & deep-sky controls, and magnetic time/telemetry docks.
- **Welcome & Reading (`site/observatory/welcome.css`, `site/observatory/docs.css`)**: Pure cosmos interactive starfield with horizontal utility pills and bottom-right star-toy dock on Welcome; centered reading studio cards with sticky table of contents on Docs.

## Ownership
- `site/observatory/` owns the Liquid Glass visual system (`core.css`, `lab.css`, `space.css`, `docs.css`, `welcome.css`), magnetic snap docking engine (`magnetic-float.js`), and floating HUD/sheet orchestration (`shell.js`).
- `site/css/ui-palette.css` owns theme color seeds; `site/js/material-controls.js` bridges Material Web controls and slider fill progress; `site/js/*`, `site/space/*`, and `site/lunar/*` own all astronomical models, Canvas/WebGL rendering, state validation, and storage contracts.
