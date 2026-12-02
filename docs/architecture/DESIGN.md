# SkyMotion 2.0 — Material 3 Expressive

## Design authority
SkyMotion 2.0 adopts a clean-slate Material 3 Expressive architecture built around a 78px desktop Navigation Rail (floating bottom navigation bar at 760px and below), floating stage toolbars, a collapsible 324px right inspector, and unified floating time docks. Scientific behavior, astronomy engines, bilingual pages, saved experiments, sharing links, and accessible keyboard/screen-reader interactions remain intact.

## Typography
- **UI & Controls**: Clean humanist sans stack (`PingFang SC`, `Noto Sans SC`, `Hiragino Sans GB`, `Microsoft YaHei`, system-ui) for crisp legibility in compact toolbars, segmented controls, and navigation pills.
- **Poetry & Long-Form Reading**: Self-hosted `SkyMotion Reading` / `SkyMotion Charter` serif stack for Welcome headlines, philosophical reading openings, and document body copy.
- **Scientific Numerals**: `font-variant-numeric: tabular-nums` on all live readouts, clocks, coordinates, and orbital metrics.

## Color roles
`site/ui-palette.css` owns all semantic roles and palette seeds (`scripts/site_sources.py` syncs them into `preferences.js`).
- **Light (Glacial Sky)**: Paper `#eef3f8`, lowest surface `#ffffff`, surface-low `#f2f6fb`, container `#e6eef6`, high `#dce6f0`, highest `#d1deeb`. Primary Celestial Teal-Blue `#0d5c75` (`on-primary` `#ffffff`, `primary-container` `#c5e8f5`, `on-primary-container` `#002d3c`). Tertiary Solar Amber `#945600` (`tertiary-container` `#ffdfba`, `on-tertiary-container` `#331b00`). Ink `#111c24`, supporting text `#465764`.
- **Dark & 3D Immersive (Starlight Slate)**: Paper `#0b1219`, surface `#16222e`, inset `#1b2836`, primary `#83d0eb`, selected `#0c475c`, tertiary `#f4c16f`, ink `#e8f0f6`.
- Scientific canvases retain their independent deep astronomical palette (`#091523`) and data series colors.

## Core Interaction Architecture
- **Global Navigation**: 78px left M3 Expressive Navigation Rail (`探索 / 实验台 / 三维 / 手册` + bottom `搜索 / 主题 / 设置`) on desktop; floating pill Bottom Navigation Bar on mobile (`<= 760px`).
- **Unified Lab**:
  - Floating M3 Expressive Stage Toolbar directly above the 28px sculpted canvas: Sun/Moon connected choice, 4 direct Sky Perspectives (`空间 / 俯视 / 地平 / 仰望`), Single/Multi-pane toggle, focused `图内标注` button, and right-inspector collapse toggle.
  - Right Inspector (`324px`): Live Expressive Altitude Hero Gauge Card (semicircular SVG altitude indicator + 3 compact stats), flattened location/season/coordinate controls without 2nd-level accordion traps, and permanently visible `地点与时间对照` & `搭建实验` entries.
  - Unified Time Dock: Permanently locked Left = Time of Day, Right = Date across both Sun and Moon modes (never swapping sides), Morphing Play FAB, direct `按时刻 / 按日期` toggle, `日出 / 正午 / 日落` shortcut chips, and 16px M3 upright-handle sliders with separated tick rows.
  - Focused Annotation Mode (`图内标注`): Displays a dedicated M3 Tertiary editing banner above the stage without hiding other diagrams or gating multi-pane layout management.
- **3D Sky**: Shares the 78px Navigation Rail, floating command bar (`太阳系 / 日地月`, `三维 / 参照`, `原图对照`, `沉浸观察`), and a 2-tab Right Inspector (`天体与播放` with untruncated `2天/秒 | 10天/秒 | 30天/秒` speed buttons, plus `视角与深空` liberating all camera presets, trails, axis, ecliptic plane, moons, asteroids, comets, and nebula controls).
- **Welcome & Reading**: Welcome keeps the interactive starfield, 56px golden primary CTA, clean horizontal top utility bar, and a 2-button star-toy dock (`星空连线 / 召唤流星`). Docs use sculpted 28px reading sheets with 3-column manual index cards and preserve the timed philosophical opening dialogue.

## Ownership
`site/ui-palette.css` owns color roles; `site/m3-reboot.css` owns the Material 3 Expressive visual system and responsive layouts; `site/m3-shell.js` owns the navigation rail, floating toolbars, hero gauge card, and 3D 2-tab inspector assembly; `site/material-controls.js` renders 2–4 option selects as untruncated M3 pill button groups and drives slider fill progress. Scientific engines remain completely framework-independent.
