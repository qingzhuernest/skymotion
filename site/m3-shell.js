/**
 * SkyMotion 2.0 — Clean-Slate Material 3 Expressive Shell & Interaction Controller.
 * Preserves 100% of scientific engines while establishing:
 * 1. 78px Desktop M3 Navigation Rail -> Floating Mobile Bottom Nav Bar
 * 2. Lab Floating Stage Toolbar (Sun/Moon + 4 Sky Perspectives + Single/Multi + Annotate + Inspector Toggle)
 * 3. Live Expressive Altitude Hero Gauge Card & Flattened Right Inspector
 * 4. Unified Time Dock (Fixed Left=Clock / Right=Date, Rise/Peak/Set chips, Morphing Play FAB)
 * 5. 3D Space 2-Tab Right Inspector (liberating #sceneTools into "视角与深空")
 * 6. Welcome Page Clean Top Bar + Pure 2-Button Star-Toy Dock
 */
(() => {
  'use strict';
  if (
    document.body?.dataset.embedded === 'true' ||
    new URLSearchParams(location.search).get('embed') === '1'
  ) {
    return;
  }

  const en = () => (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const tr = (zh, english) => (en() ? english : zh);

  const ICONS = {
    brand:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5.6 5.6l2 2m8.8 8.8 2 2M18.4 5.6l-2 2M7.6 16.4l-2 2"/></svg>',
    welcome:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="m12 3 1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7Z"/></svg>',
    lab: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2m0 14v2M3 12h2m14 0h2m-3.6-6.4-1.4 1.4M7 17l-1.4 1.4m0-12.8L7 7m10 10 1.4 1.4"/></svg>',
    space:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="6.5"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-24 12 12)"/></svg>',
    docs: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    search:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    theme:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
    settings:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1Z"/></svg>',
  };

  function toggleThemeMode() {
    const root = document.documentElement;
    const nextDark = root.dataset.theme !== 'dark';
    root.classList.add('m3r-no-trans');
    if (window.SkyPreferences?.set) {
      try {
        window.SkyPreferences.set({ theme: nextDark ? 'dark' : 'light' });
      } catch {
        root.dataset.theme = nextDark ? 'dark' : 'light';
      }
    } else {
      root.dataset.theme = nextDark ? 'dark' : 'light';
    }
    void root.offsetHeight;
    root.classList.remove('m3r-no-trans');
  }

  /* =========================================================================
     1. M3 EXPRESSIVE NAVIGATION RAIL (Desktop 78px) -> FLOATING BOTTOM NAV (Mobile)
     ========================================================================= */
  function upgradeNavRail() {
    const nav = document.querySelector('nav.page-nav');
    if (!nav || nav.dataset.m3RailReady === '1') return;
    nav.dataset.m3RailReady = '1';
    document.body.classList.add('m3-has-rail');

    // Detach nav.page-nav from legacy .language-nav top-bar wrapper so the 78px M3 Rail stands cleanly on body
    const legacyTopBar = nav.closest('.language-nav');
    if (legacyTopBar) {
      const docTitle = legacyTopBar.querySelector('.document-title');
      const docHeader = document.querySelector('.document-header');
      if (docTitle && docHeader) docHeader.prepend(docTitle);
      document.body.prepend(nav);
    }

    const isSpacePage = document.body.dataset.page === 'space';
    const links = [...nav.querySelectorAll(':scope > a')];
    const destMap = [
      { match: (href) => /space\//.test(href) || (isSpacePage && /^\.\/?$/.test(href)), key: 'space', zh: '三维', en: '3D Sky' },
      { match: (href) => /lab(?:\.en)?\.html$|diagrams|analemma|sundial/.test(href), key: 'lab', zh: '实验台', en: 'Lab' },
      { match: (href) => /docs|guide|project-guide|development-guide/.test(href), key: 'docs', zh: '手册', en: 'Docs' },
      { match: (href) => /index(?:\.en)?\.html$|^\/$|^\.\.\/?$/.test(href), key: 'welcome', zh: '探索', en: 'Explore' },
    ];

    // Brand squircle at top of rail (links to Welcome)
    const welcomeLink = links.find((a) => /index(?:\.en)?\.html$/.test(a.getAttribute('href') || '')) || links[0];
    if (welcomeLink) {
      const brand = document.createElement('a');
      brand.className = 'm3-rail-brand';
      brand.href = welcomeLink.getAttribute('href') || 'index.html';
      brand.setAttribute('aria-label', tr('天体视运动实验室首页', 'SkyMotion Home'));
      brand.title = tr('天体视运动实验室', 'SkyMotion Observatory');
      brand.innerHTML = ICONS.brand;
      brand.dataset.i18nSkip = '';
      nav.prepend(brand);
    }

    // Wrap destination links with icon pills
    const destGroup = document.createElement('div');
    destGroup.className = 'm3-rail-destinations';
    links.forEach((a) => {
      const href = a.getAttribute('href') || '';
      const info =
        destMap.find((d) => d.match(href)) || {
          key: 'lab',
          zh: a.textContent.trim(),
          en: a.textContent.trim(),
        };
      a.classList.add('m3-rail-item');
      a.dataset.m3Dest = info.key;
      a.dataset.m3Zh = info.zh;
      a.dataset.m3En = info.en;
      const pill = document.createElement('span');
      pill.className = 'm3-rail-pill';
      pill.setAttribute('aria-hidden', 'true');
      pill.innerHTML = ICONS[info.key] || ICONS.lab;
      const label = document.createElement('span');
      label.className = 'm3-rail-label';
      label.textContent = tr(info.zh, info.en);
      a.textContent = '';
      a.append(pill, label);
      destGroup.append(a);
    });
    // Ensure consistent visual order: Explore -> Lab -> 3D -> Docs
    const order = ['welcome', 'lab', 'space', 'docs'];
    [...destGroup.children]
      .sort((a, b) => order.indexOf(a.dataset.m3Dest) - order.indexOf(b.dataset.m3Dest))
      .forEach((el) => destGroup.append(el));
    nav.append(destGroup);

    // Bottom utility group: Search, Theme, Settings
    const utilGroup = document.createElement('div');
    utilGroup.className = 'm3-rail-utilities';
    utilGroup.dataset.i18nSkip = '';

    const themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.className = 'm3-rail-item m3-theme-toggle';
    themeBtn.innerHTML = `<span class="m3-rail-pill" aria-hidden="true">${ICONS.theme}</span><span class="m3-rail-label">${tr('主题', 'Theme')}</span>`;
    themeBtn.title = tr('切换晴空浅色 / 星夜深色', 'Toggle Light / Dark theme');
    themeBtn.onclick = toggleThemeMode;
    utilGroup.append(themeBtn);
    nav.append(utilGroup);

    // Adopt assistant-launch & preferences-launch into utilGroup whenever they mount or refresh text
    function ensureRailButton(btn, iconSvg, zh, enLbl, prepend = false) {
      if (!btn) return;
      if (btn.parentElement !== utilGroup) {
        if (prepend) utilGroup.prepend(btn);
        else utilGroup.append(btn);
      }
      btn.classList.add('m3-rail-item');
      if (!btn.querySelector('.m3-rail-pill')) {
        btn.innerHTML = `<span class="m3-rail-pill" aria-hidden="true">${iconSvg}</span><span class="m3-rail-label">${tr(zh, enLbl)}</span>`;
      }
    }

    function adoptLaunchers() {
      const searchBtn = document.querySelector('.assistant-launch');
      const prefBtn = document.querySelector('.preferences-launch');
      ensureRailButton(searchBtn, ICONS.search, '搜索', 'Search', true);
      ensureRailButton(prefBtn, ICONS.settings, '设置', 'Settings', false);
    }
    adoptLaunchers();
    setTimeout(adoptLaunchers, 120);
    setTimeout(adoptLaunchers, 400);
    new MutationObserver(adoptLaunchers).observe(nav, { childList: true, subtree: true });

    document.addEventListener('skymotion:language', () => {
      destGroup.querySelectorAll('.m3-rail-item').forEach((a) => {
        const lbl = a.querySelector('.m3-rail-label');
        if (lbl && a.dataset.m3Zh) lbl.textContent = tr(a.dataset.m3Zh, a.dataset.m3En);
      });
      const tl = themeBtn.querySelector('.m3-rail-label');
      if (tl) tl.textContent = tr('主题', 'Theme');
      adoptLaunchers();
      const sl = utilGroup.querySelector('.assistant-launch .m3-rail-label');
      if (sl) sl.textContent = tr('搜索', 'Search');
      const pl = utilGroup.querySelector('.preferences-launch .m3-rail-label');
      if (pl) pl.textContent = tr('设置', 'Settings');
    });
  }

  /* =========================================================================
     2. WELCOME PAGE OVERHAUL (Top Utility Bar + Pure 2-Button Star-Toy Dock)
     ========================================================================= */
  function upgradeWelcome() {
    if (document.body.dataset.page !== 'welcome') return;
    const brand = document.querySelector('.welcome-brand');
    const links = document.querySelector('.welcome-corner-links');
    const enter = document.getElementById('enterLab');
    if (brand && links && !brand.dataset.m3WelcomeReady) {
      brand.dataset.m3WelcomeReady = '1';
      const topUtils = document.createElement('div');
      topUtils.className = 'm3-welcome-top-utils';
      topUtils.append(links);
      brand.append(topUtils);

      // Adopt assistant & settings launchers into top right bar cleanly
      const adoptWelcomeTools = () => {
        const host = brand.querySelector('.language-actions');
        if (host && host.parentElement !== topUtils) topUtils.append(host);
        for (const sel of ['.assistant-launch', '.preferences-launch']) {
          const btn = document.querySelector('.welcome-corner-actions ' + sel);
          if (btn) topUtils.append(btn);
        }
      };
      adoptWelcomeTools();
      setTimeout(adoptWelcomeTools, 120);
      new MutationObserver(adoptWelcomeTools).observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

    // Add direct secondary CTA to 3D Sky next to Enter Lab
    if (enter && !document.getElementById('enterSpaceSecondary')) {
      const actions = document.createElement('div');
      actions.className = 'm3-welcome-cta-row';
      enter.after(actions);
      actions.append(enter);
      const spaceLink = document.createElement('a');
      spaceLink.id = 'enterSpaceSecondary';
      spaceLink.className = 'm3-welcome-secondary';
      spaceLink.href = en() ? 'space/index.en.html' : 'space/';
      spaceLink.textContent = tr('三维天空 ↗', '3D Sky ↗');
      actions.append(spaceLink);
    }

    // Style the 2 sky-toy buttons cleanly as a connected dock
    const toy = document.querySelector('.welcome-sky-actions');
    if (toy) toy.classList.add('md-connected-choice');
  }

  /* =========================================================================
     3. UNIFIED LAB OVERHAUL (Floating Stage Toolbar + Right Hero Gauge + Time Dock)
     ========================================================================= */
  function upgradeLab() {
    const shell = document.querySelector('.ui-shell');
    if (!shell || shell.dataset.m3LabReady === '1') return;
    const visual = shell.querySelector('.ui-visual');
    const rail = document.querySelector('.ui-parameters');
    const plot = shell.querySelector('.ui-plot');
    if (!visual || !rail || !plot) return;
    shell.dataset.m3LabReady = '1';
    document.body.classList.add('m3-lab-reboot');

    // A. Build Floating M3 Expressive Stage Toolbar directly above canvas
    const toolbar = document.createElement('div');
    toolbar.className = 'm3-stage-toolbar';
    toolbar.id = 'm3StageToolbar';
    toolbar.dataset.i18nSkip = '';

    const leftGroup = document.createElement('div');
    leftGroup.className = 'm3-stage-toolbar-group';
    const rightGroup = document.createElement('div');
    rightGroup.className = 'm3-stage-toolbar-group';

    // Move Sun/Moon switch into floating toolbar
    const bodySwitch = document.getElementById('observationBody');
    if (bodySwitch) leftGroup.append(bodySwitch);

    // Direct 4 Sky Perspectives Connected Choice (synced with real [data-view] buttons)
    const perspDefs = [
      ['orbit', '空间', 'Spatial'],
      ['top', '俯视', 'Top'],
      ['horizon', '地平', 'Horizon'],
      ['observer', '仰望', 'Look up'],
    ];
    const perspGroup = document.createElement('div');
    perspGroup.className = 'md-connected-choice m3-stage-persp';
    perspGroup.setAttribute('role', 'group');
    perspGroup.setAttribute('aria-label', tr('天空视角', 'Sky perspective'));

    const perspButtons = perspDefs.map(([view, zh, enLbl]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.m3Persp = view;
      b.dataset.zh = zh;
      b.dataset.en = enLbl;
      b.textContent = tr(zh, enLbl);
      b.onclick = () => {
        const real = document.querySelector(`button[data-view="${view}"]`);
        if (window.skyWorkspacePresentation?.active) {
          window.SkyWorkbenchMenu?.select('solarCompare', { toggleOverview: true });
        }
        if (real) real.click();
        syncToolbar();
      };
      perspGroup.append(b);
      return b;
    });
    if (document.querySelector('button[data-view="orbit"]')) {
      leftGroup.append(perspGroup);
    }

    // Direct Single / Multi-Pane Connected Choice
    const layoutGroup = document.createElement('div');
    layoutGroup.className = 'md-connected-choice m3-stage-layout-switch';
    const singleBtn = document.createElement('button');
    singleBtn.type = 'button';
    singleBtn.textContent = tr('单图', 'Single');
    const multiBtn = document.createElement('button');
    multiBtn.type = 'button';
    multiBtn.textContent = tr('多图', 'Multi');
    singleBtn.onclick = () => {
      if (window.skyWorkspacePresentation?.active) {
        window.SkyWorkbenchMenu?.select('solarCompare', { toggleOverview: true });
      }
      syncToolbar();
    };
    multiBtn.onclick = () => {
      if (!window.skyWorkspacePresentation?.active) {
        window.SkyWorkbenchMenu?.select('solarCompare', { toggleOverview: false });
      }
      syncToolbar();
    };
    if (window.skyWorkspacePresentation) {
      layoutGroup.append(singleBtn, multiBtn);
      rightGroup.append(layoutGroup);
    }

    // Adopt Annotate button (.layout-launch / .customization-launch) into rightGroup
    const adoptCustomBtn = () => {
      const customBtn =
        document.querySelector('.layout-launch') ||
        document.querySelector('.customization-launch');
      if (customBtn && customBtn.parentElement !== rightGroup) {
        customBtn.classList.add('m3-stage-annotate-btn');
        rightGroup.insertBefore(customBtn, inspToggle);
      }
    };

    // Collapsible Inspector Toggle Button (for 100% full-canvas focus)
    const inspToggle = document.createElement('button');
    inspToggle.type = 'button';
    inspToggle.id = 'm3InspectorToggle';
    inspToggle.className = 'm3-inspector-toggle';
    const updateInspLabel = () => {
      const collapsed = shell.classList.contains('m3-inspector-collapsed');
      inspToggle.textContent = collapsed ? tr('展开面板', 'Show panel') : tr('收起面板', 'Hide panel');
      inspToggle.setAttribute('aria-expanded', String(!collapsed));
    };
    inspToggle.onclick = () => {
      shell.classList.toggle('m3-inspector-collapsed');
      updateInspLabel();
      requestAnimationFrame(() => dispatchEvent(new Event('resize')));
    };
    updateInspLabel();
    rightGroup.append(inspToggle);
    const mobParamBtn = document.getElementById('uiParametersButton');
    if (mobParamBtn) {
      mobParamBtn.classList.add('m3-mobile-param-btn');
      rightGroup.append(mobParamBtn);
    }
    adoptCustomBtn();
    setTimeout(adoptCustomBtn, 120);

    toolbar.append(leftGroup, rightGroup);
    visual.prepend(toolbar);

    // B. Focused Annotation Banner (visible ONLY when SkyCustomization is active)
    const annoBanner = document.createElement('div');
    annoBanner.className = 'm3-annotate-banner';
    annoBanner.hidden = true;
    annoBanner.dataset.i18nSkip = '';
    const annoMsg = document.createElement('span');
    const annoDone = document.createElement('button');
    annoDone.type = 'button';
    annoDone.className = 'm3-annotate-done';
    annoDone.onclick = () => window.SkyCustomization?.exit?.();
    annoBanner.append(annoMsg, annoDone);
    toolbar.after(annoBanner);

    function syncAnnotationBanner() {
      const on = window.SkyCustomization?.active === true;
      annoBanner.hidden = !on;
      annoMsg.textContent = tr(
        '图内标注模式：可在画布添加对比城市、参考日期或文字标注；右侧「观测条件」仍可随时调节。',
        'Annotation mode: add city/date comparisons or markers on the plot. Observation controls remain accessible.',
      );
      annoDone.textContent = tr('完成标注', 'Done');
      document.body.classList.toggle('m3-annotating', on);
    }
    document.addEventListener('skymotion:customization', () => {
      syncAnnotationBanner();
      syncToolbar();
    });

    // C. Live Expressive Altitude Hero Gauge Card inside Right Inspector
    const altMetric = document.getElementById('altMetric');
    const altLabel = document.getElementById('altLabel');
    const azMetric = document.getElementById('azMetric');
    const dayMetric = document.getElementById('dayMetric');
    const shadowMetric = document.getElementById('shadowMetric');
    if (altMetric && azMetric && dayMetric && shadowMetric && !document.getElementById('m3HeroGaugeCard')) {
      const oldReadout = altMetric.closest('.ui-readout, .metrics, .readout-grid, section');
      const hero = document.createElement('section');
      hero.id = 'm3HeroGaugeCard';
      hero.className = 'm3-hero-gauge-card';
      hero.innerHTML = `
        <div class="m3-hero-top">
          <div class="m3-hero-main">
            <div class="m3-hero-label" id="m3HeroAltLabel"></div>
            <div class="m3-hero-value-host"></div>
          </div>
          <svg class="m3-hero-svg" width="88" height="54" viewBox="0 0 88 54" aria-hidden="true">
            <path d="M 8 46 A 36 36 0 0 1 80 46" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="6" stroke-linecap="round"/>
            <path id="m3GaugeArc" d="M 8 46 A 36 36 0 0 1 80 46" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-dasharray="113" stroke-dashoffset="20"/>
            <circle id="m3GaugeDot" cx="72" cy="18" r="5" fill="var(--design-tertiary)"/>
          </svg>
        </div>
        <div class="m3-hero-stats">
          <div class="m3-hero-stat"><span class="m3-hero-stat-lbl" data-src="azLabel"></span><div class="m3-hero-stat-val" data-slot="az"></div></div>
          <div class="m3-hero-stat"><span class="m3-hero-stat-lbl" data-src="durationLabel"></span><div class="m3-hero-stat-val" data-slot="day"></div></div>
          <div class="m3-hero-stat"><span class="m3-hero-stat-lbl" data-src="fourthLabel"></span><div class="m3-hero-stat-val" data-slot="shadow"></div></div>
        </div>`;
      const railHeader = rail.querySelector(':scope > .motion-menu-header');
      if (railHeader) railHeader.after(hero);
      else rail.prepend(hero);
      hero.querySelector('.m3-hero-value-host').append(altMetric);
      hero.querySelector('[data-slot="az"]').append(azMetric);
      hero.querySelector('[data-slot="day"]').append(dayMetric);
      hero.querySelector('[data-slot="shadow"]').append(shadowMetric);
      if (oldReadout && oldReadout !== rail) oldReadout.classList.add('m3-readout-adopted');

      const syncHeroGauge = () => {
        const heroLbl = document.getElementById('m3HeroAltLabel');
        if (heroLbl && altLabel) heroLbl.textContent = altLabel.textContent;
        hero.querySelectorAll('.m3-hero-stat-lbl').forEach((el) => {
          const src = document.getElementById(el.dataset.src);
          if (src) el.textContent = src.textContent;
        });
        const num = parseFloat((altMetric.textContent || '').replace(/[^\d.-]/g, ''));
        const frac = Number.isFinite(num) ? Math.max(0, Math.min(1, num / 90)) : 0;
        const arc = document.getElementById('m3GaugeArc');
        const dot = document.getElementById('m3GaugeDot');
        if (arc) arc.setAttribute('stroke-dashoffset', (113 * (1 - frac)).toFixed(1));
        if (dot) {
          const ga = Math.PI * (1 - frac);
          dot.setAttribute('cx', (44 + 36 * Math.cos(ga)).toFixed(1));
          dot.setAttribute('cy', (46 - 36 * Math.sin(ga)).toFixed(1));
        }
      };
      syncHeroGauge();
      new MutationObserver(syncHeroGauge).observe(altMetric, {
        characterData: true,
        childList: true,
        subtree: true,
      });
      if (altLabel) {
        new MutationObserver(syncHeroGauge).observe(altLabel, {
          characterData: true,
          childList: true,
          subtree: true,
        });
      }
    }

    // D. Flatten nested #coordinatesMenu open by default so Lat/Lon sliders are immediately reachable
    const coordMenu = document.getElementById('coordinatesMenu');
    if (coordMenu) coordMenu.open = true;

    // E. Relocate Rise/Noon/Set shortcuts & Play Basis directly into the visible bottom Time Dock!
    const timeWb = document.getElementById('timeWorkbench');
    const wbTop = timeWb?.querySelector('.workbench-top');
    const wbClockPanel = document.getElementById('workbenchClockPanel');
    const wbMore = document.getElementById('workbenchMore');
    if (timeWb && wbTop && wbMore) {
      const basisField = document.getElementById('workbenchBasis')?.closest('label, .workbench-basis-row') ||
        document.getElementById('workbenchBasis')?.parentElement;
      const shortcuts = wbMore.querySelector('.workbench-events, .workbench-shortcuts');
      if (basisField && !document.getElementById('m3BasisDockSlot')) {
        const slot = document.createElement('div');
        slot.id = 'm3BasisDockSlot';
        slot.className = 'm3-dock-basis';
        slot.append(basisField);
        wbTop.insertBefore(slot, wbTop.querySelector('.workbench-calendar'));
      }
      if (shortcuts && wbClockPanel && !wbClockPanel.contains(shortcuts)) {
        shortcuts.classList.add('m3-dock-shortcuts');
        wbClockPanel.append(shortcuts);
      }
    }

    function syncToolbar() {
      const multi = !!window.skyWorkspacePresentation?.active;
      singleBtn.setAttribute('aria-pressed', String(!multi));
      singleBtn.classList.toggle('active', !multi);
      multiBtn.setAttribute('aria-pressed', String(multi));
      multiBtn.classList.toggle('active', multi);

      perspButtons.forEach((b) => {
        const real = document.querySelector(`button[data-view="${b.dataset.m3Persp}"]`);
        const on = !multi && real?.getAttribute('aria-pressed') === 'true';
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('active', on);
      });
      window.SkyMaterial?.updateChoices?.(toolbar);
    }

    syncToolbar();
    syncAnnotationBanner();
    // Sync toolbar whenever real view buttons or workspace state changes
    const viewTabs = document.querySelector('.view-tabs');
    if (viewTabs) {
      new MutationObserver(syncToolbar).observe(viewTabs, {
        attributes: true,
        subtree: true,
        attributeFilter: ['aria-pressed'],
      });
    }
    const visualEl = shell.querySelector('.ui-visual');
    if (visualEl) {
      new MutationObserver(syncToolbar).observe(visualEl, {
        attributes: true,
        attributeFilter: ['class'],
      });
    }
    document.addEventListener('skymotion:language', () => {
      perspButtons.forEach((b) => (b.textContent = tr(b.dataset.zh, b.dataset.en)));
      singleBtn.textContent = tr('单图', 'Single');
      multiBtn.textContent = tr('多图', 'Multi');
      updateInspLabel();
      syncAnnotationBanner();
    });
  }

  /* =========================================================================
     4. 3D SPACE OVERHAUL (2-Tab Right Inspector + Liberate #sceneTools)
     ========================================================================= */
  function upgradeSpace() {
    if (document.body.dataset.page !== 'space') return;
    const side = document.querySelector('.space-shell .side');
    const sceneTools = document.getElementById('sceneTools');
    if (!side || side.dataset.m3SpaceReady === '1') return;
    side.dataset.m3SpaceReady = '1';
    document.body.classList.add('m3-space-reboot');

    // Create 2-Tab M3 Connected Switcher at top of Right Inspector
    const tabs = document.createElement('div');
    tabs.className = 'md-connected-choice m3-space-tabs';
    tabs.setAttribute('role', 'tablist');
    tabs.dataset.i18nSkip = '';

    const tabBodies = document.createElement('button');
    tabBodies.id = 'm3SpaceTabBodies';
    tabBodies.type = 'button';
    tabBodies.role = 'tab';
    tabBodies.className = 'active';
    tabBodies.setAttribute('aria-selected', 'true');
    tabBodies.setAttribute('aria-pressed', 'true');
    tabBodies.textContent = tr('天体与播放', 'Bodies & playback');

    const tabOptics = document.createElement('button');
    tabOptics.id = 'm3SpaceTabOptics';
    tabOptics.type = 'button';
    tabOptics.role = 'tab';
    tabOptics.setAttribute('aria-selected', 'false');
    tabOptics.setAttribute('aria-pressed', 'false');
    tabOptics.textContent = tr('视角与深空', 'Camera & deep sky');

    tabs.append(tabBodies, tabOptics);

    const bodiesPane = document.createElement('div');
    bodiesPane.className = 'm3-space-pane';
    bodiesPane.id = 'm3SpaceBodiesPane';

    const opticsPane = document.createElement('div');
    opticsPane.className = 'm3-space-pane';
    opticsPane.id = 'm3SpaceOpticsPane';
    opticsPane.hidden = true;

    // Move existing cards into bodiesPane
    const existingCards = [...side.children].filter((el) => !el.classList.contains('motion-menu-header'));
    existingCards.forEach((c) => bodiesPane.append(c));

    // Liberate ALL real controls from bottom-right #sceneTools into opticsPane!
    if (sceneTools) {
      const panel = sceneTools.querySelector('.scene-tools-panel');
      if (panel) {
        const card = document.createElement('section');
        card.className = 'card m3-optics-card';
        panel.classList.remove('md-dark-surface');
        card.append(panel);
        opticsPane.append(card);
        sceneTools.hidden = true;
      }
    }

    const header = side.querySelector(':scope > .motion-menu-header');
    if (header) header.after(tabs, bodiesPane, opticsPane);
    else side.prepend(tabs, bodiesPane, opticsPane);

    // Move .layout-launch (图内标注) into floating 3D viewbar head-actions
    const adoptSpaceCustom = () => {
      const btn = document.querySelector('.layout-launch');
      const actions = document.querySelector('.space-shell .viewbar .head-actions');
      if (btn && actions && btn.parentElement !== actions) {
        btn.classList.add('m3-stage-annotate-btn');
        actions.prepend(btn);
      }
    };
    adoptSpaceCustom();
    setTimeout(adoptSpaceCustom, 120);

    function setTab(which) {
      const isBodies = which === 'bodies';
      bodiesPane.hidden = !isBodies;
      opticsPane.hidden = isBodies;
      tabBodies.classList.toggle('active', isBodies);
      tabBodies.setAttribute('aria-selected', String(isBodies));
      tabBodies.setAttribute('aria-pressed', String(isBodies));
      tabOptics.classList.toggle('active', !isBodies);
      tabOptics.setAttribute('aria-selected', String(!isBodies));
      tabOptics.setAttribute('aria-pressed', String(!isBodies));
      window.SkyMaterial?.updateChoices?.(tabs);
    }
    tabBodies.onclick = () => setTab('bodies');
    tabOptics.onclick = () => setTab('optics');
    window.SkyMaterial?.updateChoices?.(tabs);

    // Sync Play FAB morph state on 3D Space #play button
    const playBtn = document.getElementById('play');
    if (playBtn) {
      const syncSpPlay = () => {
        const playing =
          playBtn.getAttribute('aria-pressed') === 'true' ||
          /暂停|Pause/i.test(playBtn.textContent || '');
        playBtn.dataset.playing = String(playing);
      };
      syncSpPlay();
      new MutationObserver(syncSpPlay).observe(playBtn, {
        attributes: true,
        childList: true,
        characterData: true,
        subtree: true,
      });
    }

    document.addEventListener('skymotion:language', () => {
      tabBodies.textContent = tr('天体与播放', 'Bodies & playback');
      tabOptics.textContent = tr('视角与深空', 'Camera & deep sky');
    });
  }

  /* =========================================================================
     BOOT
     ========================================================================= */
  function boot() {
    upgradeNavRail();
    upgradeWelcome();
    upgradeLab();
    upgradeSpace();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(boot));
  } else {
    requestAnimationFrame(boot);
  }
  window.addEventListener('load', () => setTimeout(boot, 60));
})();
