/**
 * SkyMotion Observatory — Full-Canvas Floating HUD Shell & Intent Controller.
 * Orchestrates floating Liquid Glass HUD islands, contextual sheets, time capsules,
 * and unified navigation across Lab, Sundial, 3D Sky, Lunar, Docs, and Welcome pages
 * while preserving 100% of astronomical calculation engines, DOM IDs, and state contracts.
 */
(() => {
  'use strict';

  const en = () => (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const tr = (zh, english) => (en() ? english : zh);

  function isEmbedded() {
    if (document.body?.dataset.embedded === 'true') return true;
    const params = new URLSearchParams(location.search);
    if (params.get('embed') === '1' || params.get('embedded') === '1') return true;
    try {
      return window.parent !== window;
    } catch {
      return true;
    }
  }

  if (isEmbedded()) {
    document.documentElement.dataset.obsEmbedded = 'true';
    return;
  }

  const ICONS = {
    brand:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5.6 5.6l2 2m8.8 8.8 2 2M18.4 5.6l-2 2M7.6 16.4l-2 2"/></svg>',
    menu:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    pin:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    grid:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    layers:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>',
    planet:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5.5"/><ellipse cx="12" cy="12" rx="10.5" ry="3.6" transform="rotate(-24 12 12)"/></svg>',
    search:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    themeMoon:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
    themeSun:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2m0 14.6v2.2M2.5 12h2.2m14.6 0h2.2M5.3 5.3l1.6 1.6m10.2 10.2 1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>',
    settings:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1Z"/></svg>',
    chevDown:
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    close:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    pen:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  };

  const observatoryApi = {
    syncRender: null,
    onDrawerOpen: null,
    openSheet: null,
    closeSheet: null,
  };
  window.SkyObservatory = observatoryApi;

  const positionPopoverNearTrigger =
    window.skyPositionPopoverNearTrigger ||
    function fallbackPositionPopover(popover, trigger) {
      if (!popover || !trigger || popover.hidden) return;
      const rect = trigger.getBoundingClientRect();
      popover.style.left = Math.max(12, Math.round(rect.left)) + 'px';
      popover.style.top = Math.max(12, Math.round(rect.bottom + 8)) + 'px';
    };

  const MagneticFloat = window.SkyMagneticFloat || {
    register: () => null,
    reflowAll: () => {},
    get: () => null,
  };

  function toggleThemeMode() {
    const root = document.documentElement;
    const nextDark = root.dataset.theme !== 'dark';
    root.classList.add('obs-no-trans');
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
    root.classList.remove('obs-no-trans');
    syncThemeIcons();
  }

  function syncThemeIcons() {
    const isDark = document.documentElement.dataset.theme === 'dark';
    const target = isDark ? 'sun' : 'moon';
    document.querySelectorAll('.obs-theme-toggle .obs-nav-icon').forEach((el) => {
      if (el.dataset.themeIcon !== target) {
        el.dataset.themeIcon = target;
        el.innerHTML = isDark ? ICONS.themeSun : ICONS.themeMoon;
      }
    });
  }

  let themePrefsSubscribed = false;

  function restoreDocumentTitle() {
    const legacyTopBar = document.querySelector('.language-nav');
    const docHeader = document.querySelector('.document-header');
    if (!legacyTopBar || !docHeader) return;
    const docTitle = legacyTopBar.querySelector('.document-title');
    if (docTitle && docTitle.parentElement !== docHeader) {
      docHeader.prepend(docTitle);
    }
  }

  function detachNavIfWrapped(nav) {
    const legacyTopBar = nav.closest('.language-nav');
    if (legacyTopBar) {
      restoreDocumentTitle();
      document.body.prepend(nav);
    }
  }

  function observeHudBottom(hud, varName = '--obs-hud-bottom') {
    if (!hud) return;
    const update = () => {
      const rect = hud.getBoundingClientRect();
      if (rect.height > 0) {
        document.documentElement.style.setProperty(varName, Math.ceil(rect.bottom) + 'px');
      }
    };
    update();
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(update).observe(hud);
    }
    window.addEventListener('resize', update, { passive: true });
    requestAnimationFrame(update);
  }

  function createNavPopoverTrigger(onBeforeOpen) {
    const navTrigger = document.createElement('button');
    navTrigger.type = 'button';
    navTrigger.id = 'obsNavTrigger';
    navTrigger.className = 'obs-hud-brand-btn';
    navTrigger.setAttribute('aria-label', tr('导航与设置菜单', 'Navigation & settings'));
    navTrigger.innerHTML = ICONS.brand;
    navTrigger.onclick = () => {
      const nav = document.querySelector('nav.page-nav');
      if (!nav) return;
      nav.hidden = !nav.hidden;
      if (!nav.hidden) {
        onBeforeOpen?.();
        positionPopoverNearTrigger(nav, navTrigger, 228);
      }
    };
    return navTrigger;
  }

  function createSheetHeader(onClose, titleId = '') {
    const sheetHeader = document.createElement('div');
    sheetHeader.className = 'obs-sheet-header';
    sheetHeader.dataset.i18nSkip = '';
    const sheetTitle = document.createElement('h3');
    if (titleId) sheetTitle.id = titleId;
    const sheetClose = document.createElement('button');
    sheetClose.type = 'button';
    sheetClose.className = 'obs-sheet-close';
    sheetClose.setAttribute('aria-label', tr('关闭面板', 'Close panel'));
    sheetClose.innerHTML = ICONS.close;
    sheetClose.onclick = () => onClose();
    sheetHeader.append(sheetTitle, sheetClose);
    return { sheetHeader, sheetTitle, sheetClose };
  }

  function createHudZones() {
    const hud = document.createElement('header');
    hud.className = 'obs-top-hud';
    hud.id = 'obsStageToolbar';
    const leftZone = document.createElement('div');
    leftZone.className = 'obs-hud-island obs-hud-left';
    leftZone.dataset.i18nSkip = '';
    const centerZone = document.createElement('div');
    centerZone.className = 'obs-hud-island obs-hud-center';
    const rightZone = document.createElement('div');
    rightZone.className = 'obs-hud-island obs-hud-right';
    rightZone.dataset.i18nSkip = '';
    return { hud, leftZone, centerZone, rightZone };
  }

  function bindSheetDismiss({ surface, isOpen, isFloated, onClose, ignoreDialogSelector }) {
    surface?.addEventListener('pointerdown', () => {
      if (isOpen() && !isFloated()) onClose();
    });
    document.addEventListener('keydown', (e) => {
      if (
        e.key === 'Escape' &&
        !e.defaultPrevented &&
        isOpen() &&
        !document.querySelector(`dialog[open]:not(${ignoreDialogSelector}), [popover]:popover-open`) &&
        ![...document.querySelectorAll('md-outlined-select')].some((s) => s.open)
      ) {
        onClose();
      }
    });
  }

  function positionSheetNearIsland(sheetEl, sheetFloat, triggerEl, triggerFloat, fallbackWidth) {
    const manuallyFloated = sheetFloat?.syncGroup?.() || false;
    if (manuallyFloated || !sheetEl) return;
    sheetEl.style.left = '';
    sheetEl.style.top = '';
    sheetEl.style.right = '';
    sheetEl.style.bottom = '';
    if (triggerFloat?.isFloated?.() && triggerEl) {
      requestAnimationFrame(() => positionPopoverNearTrigger(sheetEl, triggerEl, fallbackWidth));
    }
  }

  function adoptAnnotateButton(targetHost, { extraEvents = [], onSync } = {}) {
    let adopting = false;
    const adopt = () => {
      if (adopting) return;
      const btn =
        document.querySelector('.layout-launch') ||
        document.querySelector('.customization-launch');
      if (!btn) return;
      adopting = true;
      try {
        btn.classList.add('obs-hud-pill', 'obs-hud-icon-btn', 'obs-stage-annotate-btn');
        if (btn.parentElement !== targetHost) targetHost.append(btn);
        const txt = (btn.textContent || tr('图内标注', 'Annotate')).trim();
        if (btn.getAttribute('aria-label') !== txt) btn.setAttribute('aria-label', txt);
        if (btn.title !== txt) btn.title = txt;
        onSync?.(btn);
      } finally {
        adopting = false;
      }
    };
    adopt();
    for (const ev of ['skymotion:header-ready', 'skymotion:language', 'skymotion:ready', 'skymotion:customization']) {
      document.addEventListener(ev, adopt);
    }
    for (const ev of extraEvents) window.addEventListener(ev, adopt);
    return adopt;
  }

  /* =========================================================================
     1. UNIFIED TOP NAV / POPOVER MENU (Zero Left Rail!)
        - On Lab, Sundial & 3D Space: nav.page-nav becomes a sleek Popover Menu
          triggered by Top-Left Brand button, freeing 100% width for the canvas!
        - On Docs / Contact / 404: nav.page-nav becomes a crisp 54px sticky top bar.
     ========================================================================= */
  function mountTopNav(isImmersiveCanvas) {
    let nav = document.querySelector('nav.page-nav');
    if (!nav && document.body.dataset.page === 'not-found') {
      nav = document.createElement('nav');
      nav.className = 'page-nav';
      nav.setAttribute('aria-label', tr('页面导航', 'Site navigation'));
      nav.innerHTML = en()
        ? '<a href="/index.en.html">Welcome</a><a href="/lab.en.html">Lab</a><a href="/space/index.en.html">3D Sky</a><a href="/docs.en.html">Docs</a>'
        : '<a href="/">欢迎页</a><a href="/lab.html">实验台</a><a href="/space/">三维天空</a><a href="/docs.html">文档中心</a>';
      document.body.prepend(nav);
    }
    if (!nav) return;
    if (nav.dataset.obsNavReady === '1') {
      detachNavIfWrapped(nav);
      nav._obsSyncLaunchers?.();
      return;
    }
    nav.dataset.obsNavReady = '1';
    detachNavIfWrapped(nav);

    document.body.classList.add(isImmersiveCanvas ? 'obs-canvas-mode' : 'obs-doc-mode');
    nav.classList.add(isImmersiveCanvas ? 'obs-nav-popover' : 'obs-nav-topbar');
    if (isImmersiveCanvas) nav.hidden = true;

    const isSpacePage = document.body.dataset.page === 'space';
    const links = [...nav.querySelectorAll(':scope > a')];
    const destMap = [
      {
        match: (href) =>
          /(?:^|\/)space\/(?:index(?:\.en)?\.html)?$/.test(href) ||
          (isSpacePage && /^\.\/?(?:index(?:\.en)?\.html)?$/.test(href)),
        key: 'space',
        zh: '三维天空',
        en: '3D Sky',
      },
      {
        match: (href) => /(?:^|\/)(?:lab|diagrams|analemma|sundial)(?:\.en)?\.html$/.test(href),
        key: 'lab',
        zh: '统一实验台',
        en: 'Lab',
      },
      {
        match: (href) =>
          /(?:^|\/)(?:docs|guide|project-guide|development-guide)(?:\.en)?\.html$/.test(href),
        key: 'docs',
        zh: '文档手册',
        en: 'Docs',
      },
      {
        match: (href) => /(?:^|\/)index(?:\.en)?\.html$|^\/$|^\.\.\/?$/.test(href),
        key: 'welcome',
        zh: '探索首页',
        en: 'Explore',
      },
    ];

    const welcomeLink =
      links.find((a) => /(?:^|\/)index(?:\.en)?\.html$|^\/$|^\.\.\/?$/.test(a.getAttribute('href') || '')) ||
      links[0];
    let brandLabel = null;
    if (!isImmersiveCanvas && welcomeLink) {
      const brand = document.createElement('a');
      brand.className = 'obs-topbar-brand';
      brand.href = welcomeLink.getAttribute('href') || 'index.html';
      brand.dataset.i18nSkip = '';
      brand.innerHTML = `<span class="obs-brand-mark">${ICONS.brand}</span><span class="obs-brand-text">${tr('天体视运动实验室', 'SkyMotion')}</span>`;
      brandLabel = brand.querySelector('.obs-brand-text');
      nav.prepend(brand);
    }

    const destGroup = document.createElement('div');
    destGroup.className = 'obs-nav-links';
    links.forEach((a) => {
      const href = a.getAttribute('href') || '';
      const info = destMap.find((d) => d.match(href)) || {
        key: 'lab',
        zh: a.textContent.trim(),
        en: a.textContent.trim(),
      };
      a.classList.add('obs-nav-link');
      a.dataset.obsDest = info.key;
      a.dataset.obsZh = info.zh;
      a.dataset.obsEn = info.en;
      a.textContent = tr(info.zh, info.en);
      destGroup.append(a);
    });
    const order = ['welcome', 'lab', 'space', 'docs'];
    [...destGroup.children]
      .sort((a, b) => order.indexOf(a.dataset.obsDest) - order.indexOf(b.dataset.obsDest))
      .forEach((el) => destGroup.append(el));
    nav.append(destGroup);

    // Utilities container (keeps exact data-obs-utility-host="rail" contract!)
    const utilGroup = document.createElement('div');
    utilGroup.className = 'obs-nav-utils';
    utilGroup.dataset.i18nSkip = '';
    utilGroup.dataset.obsUtilityHost = 'rail';

    const themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.className = 'obs-nav-util-btn obs-theme-toggle';
    themeBtn.innerHTML = `<span class="obs-nav-icon" aria-hidden="true">${ICONS.themeMoon}</span><span class="obs-nav-util-lbl">${tr('切换主题', 'Theme')}</span>`;
    themeBtn.onclick = () => {
      toggleThemeMode();
      if (isImmersiveCanvas) nav.hidden = true;
    };
    utilGroup.append(themeBtn);
    nav.append(utilGroup);

    function styleLauncher(btn, iconSvg, zh, enLbl, prepend = false) {
      if (!btn) return;
      if (btn.parentElement !== utilGroup) {
        if (prepend) utilGroup.prepend(btn);
        else utilGroup.append(btn);
      }
      btn.classList.add('obs-nav-util-btn');
      if (!btn.querySelector('.obs-nav-icon')) {
        btn.innerHTML = `<span class="obs-nav-icon" aria-hidden="true">${iconSvg}</span><span class="obs-nav-util-lbl">${tr(zh, enLbl)}</span>`;
      }
    }

    let adopting = false;
    function adoptLaunchers() {
      if (adopting) return;
      adopting = true;
      try {
        styleLauncher(document.querySelector('.assistant-launch'), ICONS.search, '搜索', 'Search', true);
        styleLauncher(document.querySelector('.preferences-launch'), ICONS.settings, '设置', 'Settings', false);
        syncThemeIcons();
      } finally {
        adopting = false;
      }
    }
    nav._obsSyncLaunchers = adoptLaunchers;
    adoptLaunchers();
    document.addEventListener('skymotion:launcher-mounted', adoptLaunchers);
    document.dispatchEvent(new Event('skymotion:shell-ready'));

    if (isImmersiveCanvas) {
      utilGroup.addEventListener('click', (e) => {
        if (e.target.closest?.('.assistant-launch, .preferences-launch')) {
          nav.hidden = true;
        }
      });
      document.addEventListener('click', (e) => {
        if (nav.hidden) return;
        if (nav.contains(e.target) || e.target.closest?.('#obsNavTrigger')) return;
        nav.hidden = true;
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !nav.hidden) nav.hidden = true;
      });
    }

    document.addEventListener('skymotion:language', () => {
      if (brandLabel) brandLabel.textContent = tr('天体视运动实验室', 'SkyMotion');
      destGroup.querySelectorAll('.obs-nav-link').forEach((a) => {
        if (a.dataset.obsZh) a.textContent = tr(a.dataset.obsZh, a.dataset.obsEn);
      });
      const tl = themeBtn.querySelector('.obs-nav-util-lbl');
      if (tl) tl.textContent = tr('切换主题', 'Theme');
      adoptLaunchers();
      const sl = utilGroup.querySelector('.assistant-launch .obs-nav-util-lbl');
      if (sl) sl.textContent = tr('搜索', 'Search');
      const pl = utilGroup.querySelector('.preferences-launch .obs-nav-util-lbl');
      if (pl) pl.textContent = tr('设置', 'Settings');
    });
  }

  /* =========================================================================
     2. WELCOME PAGE (Horizontal Top Bar + Crisp Star-Toy Dock)
     ========================================================================= */
  function mountWelcome() {
    if (document.body.dataset.page !== 'welcome') return;
    const brand = document.querySelector('.welcome-brand');
    const links = document.querySelector('.welcome-corner-links');
    const enter = document.getElementById('enterLab');
    if (brand && links && !brand.dataset.obsWelcomeReady) {
      brand.dataset.obsWelcomeReady = '1';
      const topUtils = document.createElement('div');
      topUtils.className = 'obs-welcome-top-utils';
      topUtils.append(links);
      const utilSlot = document.createElement('div');
      utilSlot.className = 'obs-welcome-utility-actions';
      utilSlot.dataset.obsUtilityHost = 'welcome';
      topUtils.append(utilSlot);
      brand.append(topUtils);

      const adoptWelcomeTools = () => {
        const host = brand.querySelector('.language-actions');
        if (host && host.parentElement !== topUtils) topUtils.append(host);
        for (const sel of ['.assistant-launch', '.preferences-launch']) {
          const btn = document.querySelector(sel);
          if (btn && btn.parentElement !== utilSlot) utilSlot.append(btn);
        }
      };
      adoptWelcomeTools();
      for (const ev of ['skymotion:launcher-mounted', 'skymotion:header-ready', 'skymotion:ready']) {
        document.addEventListener(ev, adoptWelcomeTools);
      }
      document.dispatchEvent(new Event('skymotion:shell-ready'));
    }

    if (enter && !document.getElementById('enterSpaceSecondary')) {
      const actions = document.createElement('div');
      actions.className = 'obs-welcome-cta-row';
      enter.after(actions);
      actions.append(enter);
      const spaceLink = document.createElement('a');
      spaceLink.id = 'enterSpaceSecondary';
      spaceLink.className = 'obs-welcome-secondary';
      const syncSpaceLink = () => {
        spaceLink.href = en() ? 'space/index.en.html' : 'space/';
        spaceLink.textContent = tr('三维天空 ↗', '3D Sky ↗');
      };
      syncSpaceLink();
      document.addEventListener('skymotion:language', syncSpaceLink);
      actions.append(spaceLink);
    }

    const toy = document.querySelector('.welcome-sky-actions');
    if (toy) toy.classList.remove('md-connected-choice');
  }

  /* =========================================================================
     3. UNIFIED LAB — FULL-CANVAS FLOATING HUD OBSERVATORY
     ========================================================================= */
  function mountLab() {
    const shell = document.querySelector('.ui-shell');
    if (!shell || shell.dataset.obsLabReady === '1') return;
    const visual = shell.querySelector('.ui-visual');
    const rail = document.querySelector('.ui-parameters');
    const plot = shell.querySelector('.ui-plot');
    if (!visual || !rail || !plot) return;
    shell.dataset.obsLabReady = '1';
    document.body.classList.add('obs-lab-shell', 'obs-hud-lab');

    const { hud, leftZone, centerZone, rightZone } = createHudZones();
    const navTrigger = createNavPopoverTrigger(() => closeSheet());
    leftZone.append(navTrigger);

    // Intent 1: Location & Date Pill
    const locTrigger = document.createElement('button');
    locTrigger.type = 'button';
    locTrigger.className = 'obs-hud-pill';
    locTrigger.dataset.sheetTrigger = 'location';
    locTrigger.title = tr('地点与日期', 'Location & Date');
    locTrigger.innerHTML = `<span id="obsLocText">${tr('北京', 'Beijing')}</span>${ICONS.chevDown}`;
    leftZone.append(locTrigger);

    // Center: Sun/Moon + 4 Sky Perspectives + Views & Multi-pane Popover
    const bodySwitch = document.getElementById('observationBody');
    if (bodySwitch) centerZone.append(bodySwitch);

    const perspDefs = [
      ['orbit', '空间', 'Spatial'],
      ['top', '俯视', 'Top'],
      ['horizon', '地平', 'Horizon'],
      ['observer', '仰望', 'Look up'],
    ];
    const perspGroup = document.createElement('div');
    perspGroup.className = 'md-connected-choice obs-stage-persp';
    perspGroup.setAttribute('role', 'group');
    perspGroup.setAttribute('aria-label', tr('天空视角', 'Sky perspective'));
    perspGroup.dataset.i18nSkip = '';

    const perspButtons = perspDefs.map(([view, zh, enLbl]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.obsPersp = view;
      b.dataset.zh = zh;
      b.dataset.en = enLbl;
      b.textContent = tr(zh, enLbl);
      b.onclick = () => {
        const real = document.querySelector(`button[data-view="${view}"]`);
        if (window.skyWorkspacePresentation?.active || (plot.dataset.kind && plot.dataset.kind !== 'skyPanel')) {
          window.SkyWorkbenchMenu?.select('skyPanel');
        }
        if (real) real.click();
        syncHud();
      };
      perspGroup.append(b);
      return b;
    });
    if (document.querySelector('button[data-view="orbit"]')) {
      centerZone.append(perspGroup);
    }

    // Intent 2: All Diagrams & Multi-Pane Trigger
    const viewsTrigger = document.createElement('button');
    viewsTrigger.type = 'button';
    viewsTrigger.className = 'obs-hud-pill';
    viewsTrigger.dataset.sheetTrigger = 'views';
    viewsTrigger.dataset.i18nSkip = '';
    viewsTrigger.title = tr('全部图解与多图组合', 'All views & multi-pane');
    viewsTrigger.innerHTML = `${ICONS.grid}<span>${tr('图解', 'Views')}</span>${ICONS.chevDown}`;
    centerZone.append(viewsTrigger);

    // Right: Live Altitude Chip + Display/Layers Trigger + Annotate
    const teleTrigger = document.createElement('button');
    teleTrigger.type = 'button';
    teleTrigger.className = 'obs-hud-pill obs-hud-telemetry';
    teleTrigger.dataset.sheetTrigger = 'telemetry';
    teleTrigger.title = tr('实时遥测与说明', 'Live telemetry & notes');
    teleTrigger.innerHTML = `<strong id="obsTeleAlt">73.5°</strong>`;
    rightZone.append(teleTrigger);

    const layersTrigger = document.createElement('button');
    layersTrigger.type = 'button';
    layersTrigger.className = 'obs-hud-pill';
    layersTrigger.dataset.sheetTrigger = 'layers';
    layersTrigger.title = tr('日影、影迹与显示图层', 'Shadow trace & display layers');
    layersTrigger.innerHTML = `${ICONS.layers}<span>${tr('显示', 'Layers')}</span>${ICONS.chevDown}`;
    rightZone.append(layersTrigger);

    adoptAnnotateButton(rightZone);
    hud.append(leftZone, centerZone, rightZone);
    document.body.append(hud);

    const { sheetHeader, sheetTitle, sheetClose } = createSheetHeader(() => closeSheet(), 'obsSheetTitle');
    rail.prepend(sheetHeader);

    // Quick Single/Multi toggle bar at top of Views mode
    const viewsQuickBar = document.createElement('div');
    viewsQuickBar.className = 'obs-views-quickbar';
    viewsQuickBar.dataset.i18nSkip = '';
    const layoutSeg = document.createElement('div');
    layoutSeg.className = 'md-connected-choice obs-layout-seg';
    const singleBtn = document.createElement('button');
    singleBtn.type = 'button';
    singleBtn.textContent = tr('单图聚焦', 'Single view');
    const multiBtn = document.createElement('button');
    multiBtn.type = 'button';
    multiBtn.textContent = tr('多图组合', 'Multi-pane');
    singleBtn.onclick = () => {
      if (window.skyWorkspacePresentation?.active) {
        window.SkyWorkbenchMenu?.select('solarCompare', { toggleOverview: true });
      }
      syncHud();
    };
    multiBtn.onclick = () => {
      if (!window.skyWorkspacePresentation?.active) {
        window.SkyWorkbenchMenu?.select('solarCompare', { toggleOverview: false });
      }
      syncHud();
    };
    layoutSeg.append(singleBtn, multiBtn);
    if (window.skyWorkspacePresentation) {
      viewsQuickBar.append(layoutSeg);
      sheetHeader.after(viewsQuickBar);
    }

    const dateMenu = document.getElementById('conditionsMenu');
    const displayMenu = document.getElementById('displayMenu');
    const coordMenu = document.getElementById('coordinatesMenu');
    const shadowMenu = document.getElementById('shadowMenu');
    const solarOverlayBar = document.getElementById('solarOverlayBar');

    for (const m of [coordMenu, shadowMenu, dateMenu, displayMenu]) {
      if (m) m.open = true;
    }
    if (solarOverlayBar && displayMenu) {
      const mc = displayMenu.querySelector('.menu-content');
      if (mc && !mc.contains(solarOverlayBar)) mc.prepend(solarOverlayBar);
    }
    for (const sel of ['.context-view-switch', '.model-switch']) {
      document.querySelector(sel)?.classList.add('md-connected-choice');
    }

    const obsLayersEmpty = document.createElement('div');
    obsLayersEmpty.className = 'obs-layers-empty';
    obsLayersEmpty.dataset.i18nSkip = '';
    obsLayersEmpty.hidden = true;
    rail.append(obsLayersEmpty);

    // Live Expressive Altitude Arc Telemetry Card
    const altMetric = document.getElementById('altMetric');
    const altLabel = document.getElementById('altLabel');
    const azMetric = document.getElementById('azMetric');
    const dayMetric = document.getElementById('dayMetric');
    const shadowMetric = document.getElementById('shadowMetric');
    let syncTelemetry = () => {};
    if (altMetric && azMetric && dayMetric && shadowMetric && !document.getElementById('obsHeroGaugeCard')) {
      const oldReadout = altMetric.closest('.metrics, .readout-grid');
      const hero = document.createElement('section');
      hero.id = 'obsHeroGaugeCard';
      hero.className = 'obs-hero-gauge-card';
      hero.innerHTML = `
        <div class="obs-hero-top">
          <div class="obs-hero-main">
            <div class="obs-hero-label" id="obsHeroAltLabel"></div>
            <div class="obs-hero-value-host"></div>
          </div>
          <svg class="obs-hero-svg" width="84" height="50" viewBox="0 0 88 54" aria-hidden="true">
            <path d="M 8 46 A 36 36 0 0 1 80 46" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="5" stroke-linecap="round"/>
            <path id="obsGaugeArc" d="M 8 46 A 36 36 0 0 1 80 46" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-dasharray="113" stroke-dashoffset="20"/>
            <circle id="obsGaugeDot" cx="72" cy="18" r="4.5" fill="var(--design-sun)"/>
          </svg>
        </div>
        <div class="obs-hero-stats">
          <div class="obs-hero-stat"><span class="obs-hero-stat-lbl" data-src="azLabel"></span><div class="obs-hero-stat-val" data-slot="az"></div></div>
          <div class="obs-hero-stat"><span class="obs-hero-stat-lbl" data-src="durationLabel"></span><div class="obs-hero-stat-val" data-slot="day"></div></div>
          <div class="obs-hero-stat"><span class="obs-hero-stat-lbl" data-src="fourthLabel"></span><div class="obs-hero-stat-val" data-slot="shadow"></div></div>
        </div>`;
      sheetHeader.after(hero);
      hero.querySelector('.obs-hero-value-host').append(altMetric);
      hero.querySelector('[data-slot="az"]').append(azMetric);
      hero.querySelector('[data-slot="day"]').append(dayMetric);
      hero.querySelector('[data-slot="shadow"]').append(shadowMetric);
      if (oldReadout && oldReadout !== rail) oldReadout.classList.add('obs-readout-adopted');

      syncTelemetry = () => {
        const heroLbl = document.getElementById('obsHeroAltLabel');
        if (heroLbl && altLabel && heroLbl.textContent !== altLabel.textContent) {
          heroLbl.textContent = altLabel.textContent;
        }
        hero.querySelectorAll('.obs-hero-stat-lbl').forEach((el) => {
          const src = document.getElementById(el.dataset.src);
          if (src && el.textContent !== src.textContent) el.textContent = src.textContent;
        });
        const altStr = (altMetric.textContent || '').trim();
        const tAlt = document.getElementById('obsTeleAlt');
        if (tAlt) {
          const nextAlt = altStr || '—';
          if (tAlt.textContent !== nextAlt) tAlt.textContent = nextAlt;
        }

        const locSummary =
          document.querySelector('#conditionsMenu .menu-summary')?.textContent?.trim() ||
          document.getElementById('sceneSubtitle')?.textContent?.trim();
        const locTxt = document.getElementById('obsLocText');
        if (locTxt && locSummary) {
          const cityOnly = locSummary.split(/\s*[·•]\s*/)[0].trim() || locSummary;
          if (locTxt.textContent !== cityOnly) locTxt.textContent = cityOnly;
        }

        const num = parseFloat(altStr.replace(/[^\d.-]/g, ''));
        const frac = Number.isFinite(num) ? Math.max(0, Math.min(1, num / 90)) : 0;
        const arc = document.getElementById('obsGaugeArc');
        const dot = document.getElementById('obsGaugeDot');
        if (arc) arc.setAttribute('stroke-dashoffset', (113 * (1 - frac)).toFixed(1));
        if (dot) {
          const ga = Math.PI * (1 - frac);
          dot.setAttribute('cx', (44 + 36 * Math.cos(ga)).toFixed(1));
          dot.setAttribute('cy', (46 - 36 * Math.sin(ga)).toFixed(1));
        }
      };
      syncTelemetry();
    }

    const SHEET_TITLES = {
      location: ['地点与日期', 'Location & Date'],
      views: ['全部图解与多图', 'Views & Multi-pane'],
      layers: ['显示与图解选项', 'Display & Controls'],
      telemetry: ['实时遥测与说明', 'Telemetry & Notes'],
      annotate: ['图内标注对象', 'Plot Annotations'],
    };
    let activeSheet = null;

    function clickRailNavTab(idx) {
      const btns = [...rail.querySelectorAll('.dt-rail-navigation > button')];
      if (btns[idx] && !btns[idx].hidden) btns[idx].click();
    }

    function syncLayersEmpty() {
      if (activeSheet !== 'layers') {
        obsLayersEmpty.hidden = true;
        return;
      }
      const displayVisible = [...rail.querySelectorAll('#displayMenu .menu-content > *')].some((el) => {
        if (el.hidden || getComputedStyle(el).display === 'none') return false;
        return [...el.querySelectorAll('input, select, button')].some(
          (ctrl) => !ctrl.hidden && getComputedStyle(ctrl).display !== 'none',
        );
      });
      const detailVisible = [...rail.querySelectorAll(':scope > .ui-diagram-details')].some((det) => {
        if (det.hidden || getComputedStyle(det).display === 'none') return false;
        return [...det.querySelectorAll('button, input, select')].some((ctrl) => {
          if (ctrl.hidden) return false;
          const cs = getComputedStyle(ctrl);
          return cs.display !== 'none' && ctrl.offsetParent !== null;
        });
      });
      if (!displayVisible && !detailVisible) {
        obsLayersEmpty.textContent = tr(
          '当前图解暂无额外显示开关。可使用顶部「图解 ▾」切换视图或调整多图组合。',
          'No extra display controls for this diagram. Use Views to switch perspectives or customize multi-pane layout.',
        );
        obsLayersEmpty.hidden = false;
      } else {
        obsLayersEmpty.hidden = true;
      }
    }

    function openSheet(mode) {
      if (activeSheet === mode) {
        closeSheet();
        return;
      }
      activeSheet = mode;
      const nav = document.querySelector('nav.page-nav');
      if (nav) nav.hidden = true;

      const drawer = rail.closest('dialog.ui-parameter-drawer');
      if (drawer && !drawer.open) {
        if (shell.skyOpenParameters) shell.skyOpenParameters();
        else document.getElementById('uiParametersButton')?.click();
      }

      if (mode === 'views') clickRailNavTab(0);
      else if (mode === 'annotate') clickRailNavTab(2);
      else clickRailNavTab(1);

      if (mode === 'location') {
        if (dateMenu) dateMenu.open = true;
        if (coordMenu) coordMenu.open = true;
      } else if (mode === 'layers') {
        if (displayMenu) displayMenu.open = true;
        if (shadowMenu) shadowMenu.open = true;
      }

      document.body.dataset.obsSheet = mode;
      rail.dataset.obsSheet = mode;
      rail.classList.add('obs-sheet-open');
      const titlePair =
        mode === 'annotate' && document.body.classList.contains('scene-builder-active')
          ? ['搭建自己的实验', 'Scene Builder']
          : SHEET_TITLES[mode];
      sheetTitle.textContent = tr(titlePair[0], titlePair[1]);
      rail.scrollTop = 0;

      const trigIsland =
        mode === 'location'
          ? [leftZone, leftFloat]
          : mode === 'views'
            ? [centerZone, centerFloat]
            : [rightZone, rightFloat];
      positionSheetNearIsland(rail, railFloat, trigIsland[0], trigIsland[1], mode === 'annotate' ? 344 : 312);
      syncHud();
      requestAnimationFrame(syncLayersEmpty);
    }

    function closeSheet() {
      activeSheet = null;
      delete document.body.dataset.obsSheet;
      delete rail.dataset.obsSheet;
      rail.classList.remove('obs-sheet-open');
      obsLayersEmpty.hidden = true;
      const drawer = rail.closest('dialog.ui-parameter-drawer');
      if (drawer?.open) {
        if (shell.skyCloseParameters) shell.skyCloseParameters();
        else drawer.close();
      }
      syncHud();
    }

    hud.querySelectorAll('[data-sheet-trigger]').forEach((btn) => {
      btn.onclick = () => openSheet(btn.dataset.sheetTrigger);
    });

    rail.addEventListener(
      'click',
      (e) => {
        const sbBtn = e.target.closest?.('button[data-workbench-view="sceneBuilder"]');
        if (!sbBtn || window.SkyCustomization?.active === true) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        if (window.SkyCustomization?.enter) {
          window.SkyCustomization.enter();
        } else {
          document.querySelector('.layout-launch')?.click();
        }
        window.SkyWorkbenchMenu?.select('sceneBuilder', { toggleOverview: true });
      },
      true,
    );

    rail.addEventListener('click', (e) => {
      if (
        activeSheet === 'annotate' &&
        e.target.closest?.('.dt-panel.dt-docked .dt-head > button:not(.dt-collapse)')
      ) {
        closeSheet();
      }
    });

    bindSheetDismiss({
      surface: plot,
      isOpen: () => Boolean(activeSheet) && activeSheet !== 'annotate',
      isFloated: () => Boolean(railFloat?.isFloated?.()),
      onClose: closeSheet,
      ignoreDialogSelector: '.ui-parameter-drawer',
    });
    document.addEventListener('keydown', (e) => {
      if (
        e.key === 'Escape' &&
        !e.defaultPrevented &&
        activeSheet === 'annotate' &&
        !document.querySelector('dialog[open]:not(.ui-parameter-drawer), [popover]:popover-open') &&
        ![...document.querySelectorAll('md-outlined-select')].some((s) => s.open)
      ) {
        closeSheet();
      }
    });
    document.getElementById('uiParameterDrawer')?.addEventListener('close', () => {
      if (activeSheet) closeSheet();
    });

    document.addEventListener('skymotion:customization', () => {
      const on = window.SkyCustomization?.active === true;
      document.body.classList.toggle('obs-annotating', on);
      if (on) openSheet('annotate');
      else if (activeSheet === 'annotate') closeSheet();
      syncHud();
    });

    setupTimeDock();

    const leftFloat = MagneticFloat.register(leftZone, {
      subtleGrip: true,
      allowSurfaceDrag: true,
      useFlexSlot: true,
      isTopHud: true,
    });
    const centerFloat = MagneticFloat.register(centerZone, {
      subtleGrip: true,
      allowSurfaceDrag: true,
      useFlexSlot: true,
      isTopHud: true,
    });
    const rightFloat = MagneticFloat.register(rightZone, {
      subtleGrip: true,
      allowSurfaceDrag: true,
      useFlexSlot: true,
      isTopHud: true,
    });
    const railFloat = MagneticFloat.register(rail, {
      gripHost: sheetHeader,
      handleSelector: '.obs-sheet-header, .dt-panel.dt-docked > .dt-head',
      canDrag: () => !rail.closest('dialog.ui-parameter-drawer'),
      groupKey: () =>
        activeSheet === 'location'
          ? 'location'
          : activeSheet === 'views'
            ? 'views'
            : 'right',
    });

    const timelineHost = document.querySelector('.ui-timeline-host');
    const timeWbEl = document.getElementById('timeWorkbench');
    let prevDockAway = null;
    const syncDockPlacement = (st) => {
      let dockAway = false;
      let snapTag = 'bottom-center';
      if (st?.floated && window.matchMedia('(min-width: 761px)').matches) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const r = timelineHost?.getBoundingClientRect();
        const left = r ? r.left : st.left;
        const right = r ? r.right : st.left + (st.w || 580);
        const bottom = r ? r.bottom : st.top + (st.h || 110);
        const nearBottom = bottom > vh - 130;
        const overlapsCenter = right > vw * 0.34 && left < vw * 0.66;
        dockAway = !(nearBottom && overlapsCenter);
        if (nearBottom) {
          if (st.anchorX === 'left' || left < 48) snapTag = 'bottom-left';
          else if (st.anchorX === 'right' || right > vw - 48) snapTag = 'bottom-right';
          else snapTag = 'bottom-center';
        } else {
          snapTag = 'away';
        }
      }
      document.body.dataset.obsDockSnap = snapTag;
      document.body.classList.toggle('obs-dock-away', dockAway);
      if (prevDockAway !== dockAway) {
        prevDockAway = dockAway;
        requestAnimationFrame(() => dispatchEvent(new Event('resize')));
      }
    };
    if (timelineHost) {
      MagneticFloat.register(timelineHost, {
        gripHost: timeWbEl || timelineHost,
        allowSurfaceDrag: true,
        onUpdate: syncDockPlacement,
      });
      syncDockPlacement(null);
    }

    const bindBuilderToolbarFloat = () => {
      const sbToolbar = document.querySelector('.sb-toolbar');
      if (sbToolbar) {
        MagneticFloat.register(sbToolbar, {
          gripHost: sbToolbar.querySelector(':scope > div') || sbToolbar,
          subtleGrip: true,
          allowSurfaceDrag: true,
        });
      }
    };
    bindBuilderToolbarFloat();
    document.addEventListener('skymotion:builder-open', bindBuilderToolbarFloat);

    function isEdgeToEdgeStage() {
      if (document.body.classList.contains('scene-builder-active')) return true;
      if (document.querySelector('.ui-linked-scenes.is-linked')) return true;
      if (window.skyWorkspacePresentation?.active) return false;
      const kind = plot.dataset.kind || '';
      if (kind === 'lunarOrbit') return true;
      const stageVisible = !!document.getElementById('stage') && !document.getElementById('stage').hidden;
      return (
        stageVisible &&
        (!kind ||
          kind === 'skyPanel' ||
          kind === 'skyTopPanel' ||
          kind === 'skyHorizonPanel' ||
          kind === 'skyObserverPanel')
      );
    }

    let prevEdgeToEdge = null;
    let prevSkyView = null;
    let prevBodySb = document.body.classList.contains('scene-builder-active');
    let syncingHud = false;
    let groundTonePending = false;

    const syncObserverGroundTone = () => {
      groundTonePending = false;
      if (document.body.dataset.obsSkyView !== 'observer') return;
      const badgeTxt = (document.getElementById('dayBadge')?.textContent || '').trim();
      let groundHex = /^(白昼|Day)/i.test(badgeTxt) ? '#203e35' : '#142920';
      const skyCanvas = document.getElementById('sky');
      if (skyCanvas && skyCanvas.width > 4 && skyCanvas.height > 4) {
        try {
          const ctx2d = skyCanvas.getContext('2d');
          const px = ctx2d?.getImageData(4, skyCanvas.height - 2, 1, 1)?.data;
          if (px && px[3] > 200) {
            groundHex = `rgb(${px[0]}, ${px[1]}, ${px[2]})`;
          }
        } catch {}
      }
      document.documentElement.style.setProperty('--obs-observer-ground', groundHex);
    };
    const scheduleGroundTone = () => {
      if (groundTonePending) return;
      groundTonePending = true;
      requestAnimationFrame(syncObserverGroundTone);
    };

    const syncBuilderSheet = (forceBuilder = false) => {
      const curSb = forceBuilder || document.body.classList.contains('scene-builder-active');
      if (curSb && activeSheet) {
        activeSheet = 'annotate';
        document.body.dataset.obsSheet = 'annotate';
        rail.dataset.obsSheet = 'annotate';
        sheetTitle.textContent = tr('搭建自己的实验', 'Scene Builder');
        rail.scrollTop = 0;
        syncHud();
      } else if (activeSheet === 'annotate') {
        sheetTitle.textContent = curSb
          ? tr('搭建自己的实验', 'Scene Builder')
          : tr(SHEET_TITLES.annotate[0], SHEET_TITLES.annotate[1]);
      }
    };
    document.addEventListener('skymotion:builder-open', () => syncBuilderSheet(true));

    function syncHud() {
      if (syncingHud) return;
      syncingHud = true;
      try {
        const curSb = document.body.classList.contains('scene-builder-active');
        if (curSb !== prevBodySb) {
          prevBodySb = curSb;
          syncBuilderSheet();
        }
        const multi = !!window.skyWorkspacePresentation?.active;
        const edgeToEdge = isEdgeToEdgeStage();
        document.body.classList.toggle('obs-stage-padded', !edgeToEdge);

        let activeSkyView = 'orbit';
        perspButtons.forEach((b) => {
          const real = document.querySelector(`button[data-view="${b.dataset.obsPersp}"]`);
          const isRealActive = real?.getAttribute('aria-pressed') === 'true';
          if (isRealActive) activeSkyView = b.dataset.obsPersp;
          const on = !multi && isRealActive;
          b.setAttribute('aria-pressed', String(on));
          b.classList.toggle('active', on);
        });
        document.body.dataset.obsSkyView = activeSkyView;
        if (activeSkyView === 'observer') scheduleGroundTone();

        singleBtn.setAttribute('aria-pressed', String(!multi));
        singleBtn.classList.toggle('active', !multi);
        multiBtn.setAttribute('aria-pressed', String(multi));
        multiBtn.classList.toggle('active', multi);

        hud.querySelectorAll('[data-sheet-trigger]').forEach((btn) => {
          const on = activeSheet === btn.dataset.sheetTrigger;
          btn.classList.toggle('is-open', on);
          btn.setAttribute('aria-expanded', String(on));
        });
        window.SkyMaterial?.updateChoices?.(hud);
        window.SkyMaterial?.updateChoices?.(viewsQuickBar);
        syncLayersEmpty();
        if (prevEdgeToEdge !== edgeToEdge || prevSkyView !== activeSkyView) {
          prevEdgeToEdge = edgeToEdge;
          prevSkyView = activeSkyView;
          requestAnimationFrame(() => {
            dispatchEvent(new Event('resize'));
            if (activeSkyView === 'observer') scheduleGroundTone();
          });
        }
      } finally {
        syncingHud = false;
      }
    }

    observatoryApi.syncRender = () => {
      syncTelemetry();
      syncHud();
    };
    observatoryApi.onDrawerOpen = () => {
      if (!activeSheet) {
        openSheet(
          document.body.classList.contains('scene-builder-active') ||
            rail.dataset.editorView === 'references'
            ? 'annotate'
            : rail.dataset.editorView === 'views'
              ? 'views'
              : 'location',
        );
      }
    };
    observatoryApi.openSheet = openSheet;
    observatoryApi.closeSheet = closeSheet;

    syncHud();
    observeHudBottom(hud);

    document.addEventListener('skymotion:language', () => {
      navTrigger.setAttribute('aria-label', tr('导航与设置菜单', 'Navigation & settings'));
      locTrigger.title = tr('地点与日期', 'Location & Date');
      viewsTrigger.title = tr('全部图解与多图组合', 'All views & multi-pane');
      const vSpan = viewsTrigger.querySelector('span');
      if (vSpan) vSpan.textContent = tr('图解', 'Views');
      teleTrigger.title = tr('实时遥测与说明', 'Live telemetry & notes');
      layersTrigger.title = tr('日影、影迹与显示图层', 'Shadow trace & display layers');
      const lSpan = layersTrigger.querySelector('span');
      if (lSpan) lSpan.textContent = tr('显示', 'Layers');
      perspGroup.setAttribute('aria-label', tr('天空视角', 'Sky perspective'));
      perspButtons.forEach((b) => {
        b.textContent = tr(b.dataset.zh, b.dataset.en);
      });
      singleBtn.textContent = tr('单图聚焦', 'Single view');
      multiBtn.textContent = tr('多图组合', 'Multi-pane');
      sheetClose.setAttribute('aria-label', tr('关闭面板', 'Close panel'));
      if (activeSheet) {
        const titlePair =
          activeSheet === 'annotate' && document.body.classList.contains('scene-builder-active')
            ? ['搭建自己的实验', 'Scene Builder']
            : SHEET_TITLES[activeSheet];
        sheetTitle.textContent = tr(titlePair[0], titlePair[1]);
      }
      syncTelemetry();
      syncHud();
    });
  }

  function setupTimeDock() {
    const timeWb = document.getElementById('timeWorkbench');
    const wbTop = timeWb?.querySelector('.workbench-top');
    const wbClockPanel = document.getElementById('workbenchClockPanel');
    const wbMore = document.getElementById('workbenchMore');
    const basisSelect = document.getElementById('workbenchBasis');
    if (!timeWb || !wbTop || !wbMore) return;

    const basisField =
      basisSelect?.closest('label, .workbench-basis-row') || basisSelect?.parentElement;
    const shortcuts = wbMore.querySelector('.workbench-events, .workbench-shortcuts, .ui-sundial-presets');
    if (basisField && !document.getElementById('obsBasisDockSlot')) {
      const slot = document.createElement('div');
      slot.id = 'obsBasisDockSlot';
      slot.className = 'obs-dock-basis';
      slot.append(basisField);
      wbTop.insertBefore(slot, wbTop.querySelector('.workbench-calendar'));
    }
    if (shortcuts && wbClockPanel && !wbClockPanel.contains(shortcuts)) {
      shortcuts.classList.add('obs-dock-shortcuts');
      const head = wbClockPanel.querySelector('.workbench-panel-head');
      if (head) head.prepend(shortcuts);
      else wbClockPanel.append(shortcuts);
    }

    if (!document.getElementById('obsDockToggle')) {
      const dockToggle = document.createElement('button');
      dockToggle.type = 'button';
      dockToggle.id = 'obsDockToggle';
      dockToggle.className = 'obs-dock-toggle';
      dockToggle.dataset.i18nSkip = '';
      dockToggle.setAttribute('aria-expanded', 'true');
      const syncDockToggleLabel = () => {
        const label = tr('收起 / 展开时间控制台', 'Collapse / expand time dock');
        dockToggle.title = label;
        dockToggle.setAttribute('aria-label', label);
      };
      syncDockToggleLabel();
      document.addEventListener('skymotion:language', syncDockToggleLabel);
      dockToggle.innerHTML = ICONS.chevDown;
      dockToggle.onclick = () => {
        const mini = timeWb.classList.toggle('obs-dock-mini');
        document.body.classList.toggle('obs-dock-minimized', mini);
        dockToggle.setAttribute('aria-expanded', String(!mini));
      };
      wbTop.append(dockToggle);
    }
  }

  /* =========================================================================
     3B. DEDICATED SUNDIAL OBSERVATORY HUD (sundial.html)
     ========================================================================= */
  function mountSundial() {
    const shell = document.querySelector('.ui-shell');
    const visual = shell?.querySelector('.ui-visual');
    const rail = document.querySelector('.ui-parameters');
    const plot = shell?.querySelector('.ui-plot');
    if (!shell || !visual || !rail || !plot || shell.dataset.obsLabReady === '1') return;
    shell.dataset.obsLabReady = '1';
    document.body.classList.add('obs-lab-shell', 'obs-hud-lab', 'obs-hud-sundial');

    const secKeys = ['location', 'device', 'clocks', 'info'];
    const sections = [...rail.querySelectorAll(':scope > details.menu-section')];
    sections.forEach((sec, idx) => {
      sec.dataset.obsSundialSec = secKeys[idx] || 'info';
      sec.open = true;
    });

    const { hud, leftZone, centerZone, rightZone } = createHudZones();
    const navTrigger = createNavPopoverTrigger(() => closeSheet());
    leftZone.append(navTrigger);

    const locTrigger = document.createElement('button');
    locTrigger.type = 'button';
    locTrigger.className = 'obs-hud-pill';
    locTrigger.dataset.sheetTrigger = 'location';
    locTrigger.title = tr('观测地点', 'Location');
    locTrigger.innerHTML = `<span id="obsLocText">${tr('北京', 'Beijing')}</span>${ICONS.chevDown}`;
    leftZone.append(locTrigger);

    const dialTypes = document.querySelector('.ui-sundial-types');
    const dialViews = document.querySelector('.sundial-view-controls');
    if (dialTypes) {
      dialTypes.classList.add('md-connected-choice');
      centerZone.append(dialTypes);
    }
    if (dialViews) {
      dialViews.classList.add('md-connected-choice');
      centerZone.append(dialViews);
    }

    const teleTrigger = document.createElement('button');
    teleTrigger.type = 'button';
    teleTrigger.className = 'obs-hud-pill obs-hud-telemetry';
    teleTrigger.dataset.sheetTrigger = 'telemetry';
    teleTrigger.title = tr('钟表时对照与制作原理', 'Clock comparison & notes');
    teleTrigger.innerHTML = `<strong id="obsSundialRead">12:00</strong>`;
    rightZone.append(teleTrigger);

    const deviceTrigger = document.createElement('button');
    deviceTrigger.type = 'button';
    deviceTrigger.className = 'obs-hud-pill';
    deviceTrigger.dataset.sheetTrigger = 'device';
    deviceTrigger.title = tr('装置参数与晷针长度', 'Device parameters');
    deviceTrigger.innerHTML = `${ICONS.layers}<span>${tr('装置', 'Dial')}</span>${ICONS.chevDown}`;
    rightZone.append(deviceTrigger);

    hud.append(leftZone, centerZone, rightZone);
    document.body.append(hud);

    const camTools = document.getElementById('sundialCameraTools');
    if (camTools && camTools.parentElement !== visual) {
      visual.append(camTools);
    }

    const { sheetHeader, sheetTitle, sheetClose } = createSheetHeader(() => closeSheet(), 'obsSheetTitle');
    rail.prepend(sheetHeader);

    const SHEET_TITLES = {
      location: ['观测地点', 'Location'],
      device: ['装置参数', 'Dial Setup'],
      telemetry: ['钟表时对照与原理', 'Clocks & Principle'],
    };
    let activeSheet = null;

    const leftFloat = MagneticFloat.register(leftZone, {
      subtleGrip: true,
      allowSurfaceDrag: true,
      useFlexSlot: true,
      isTopHud: true,
    });
    MagneticFloat.register(centerZone, {
      subtleGrip: true,
      allowSurfaceDrag: true,
      useFlexSlot: true,
      isTopHud: true,
    });
    const rightFloat = MagneticFloat.register(rightZone, {
      subtleGrip: true,
      allowSurfaceDrag: true,
      useFlexSlot: true,
      isTopHud: true,
    });
    const railFloat = MagneticFloat.register(rail, {
      gripHost: sheetHeader,
      handleSelector: '.obs-sheet-header',
      canDrag: () => !rail.closest('dialog.ui-parameter-drawer'),
      groupKey: () => (activeSheet === 'location' ? 'location' : 'right'),
    });
    if (camTools) {
      MagneticFloat.register(camTools, {
        subtleGrip: true,
        allowSurfaceDrag: true,
      });
    }

    function syncSundialHud() {
      const placeSel = document.getElementById('place');
      const optTxt = placeSel?.selectedOptions?.[0]?.textContent?.trim();
      const locEl = document.getElementById('obsLocText');
      if (locEl && optTxt) {
        const nextLoc = optTxt.split(/\s*[·•]\s*/)[0].trim() || optTxt;
        if (locEl.textContent !== nextLoc) locEl.textContent = nextLoc;
      }

      const activeKind = shell.dataset.sundialKind || 'horizontal';
      const isEq = activeKind === 'equatorial';
      const readEl = document.getElementById(isEq ? 'equatorialDialReading' : 'horizontalDialReading');
      const pillRead = document.getElementById('obsSundialRead');
      if (pillRead && readEl) {
        const nextRead = (readEl.textContent || '').trim() || '—';
        if (pillRead.textContent !== nextRead) pillRead.textContent = nextRead;
      }

      dialTypes?.querySelectorAll('[data-kind]').forEach((b) => {
        const on = b.dataset.kind === activeKind;
        b.setAttribute('aria-selected', String(on));
        b.classList.toggle('active', on);
      });

      hud.querySelectorAll('[data-sheet-trigger]').forEach((btn) => {
        const on = activeSheet === btn.dataset.sheetTrigger;
        btn.classList.toggle('is-open', on);
        btn.setAttribute('aria-expanded', String(on));
      });
      window.SkyMaterial?.updateChoices?.(hud);
    }

    function openSheet(mode) {
      if (activeSheet === mode) {
        closeSheet();
        return;
      }
      activeSheet = mode;
      const nav = document.querySelector('nav.page-nav');
      if (nav) nav.hidden = true;
      const drawer = rail.closest('dialog.ui-parameter-drawer');
      if (drawer && !drawer.open) {
        if (shell.skyOpenParameters) shell.skyOpenParameters();
        else document.getElementById('uiParametersButton')?.click();
      }
      sections.forEach((sec) => {
        if (sec.dataset.obsSundialSec === mode || (mode === 'telemetry' && sec.dataset.obsSundialSec === 'clocks')) {
          sec.open = true;
        }
      });
      document.body.dataset.obsSheet = mode;
      rail.dataset.obsSheet = mode;
      rail.classList.add('obs-sheet-open');
      sheetTitle.textContent = tr(SHEET_TITLES[mode][0], SHEET_TITLES[mode][1]);
      rail.scrollTop = 0;

      const trigIsland = mode === 'location' ? [leftZone, leftFloat] : [rightZone, rightFloat];
      positionSheetNearIsland(rail, railFloat, trigIsland[0], trigIsland[1], 312);
      syncSundialHud();
    }

    function closeSheet() {
      activeSheet = null;
      delete document.body.dataset.obsSheet;
      delete rail.dataset.obsSheet;
      rail.classList.remove('obs-sheet-open');
      const drawer = rail.closest('dialog.ui-parameter-drawer');
      if (drawer?.open) {
        if (shell.skyCloseParameters) shell.skyCloseParameters();
        else drawer.close();
      }
      syncSundialHud();
    }

    hud.querySelectorAll('[data-sheet-trigger]').forEach((btn) => {
      btn.onclick = () => openSheet(btn.dataset.sheetTrigger);
    });
    bindSheetDismiss({
      surface: plot,
      isOpen: () => Boolean(activeSheet),
      isFloated: () => Boolean(railFloat?.isFloated?.()),
      onClose: closeSheet,
      ignoreDialogSelector: '.ui-parameter-drawer',
    });
    document.getElementById('uiParameterDrawer')?.addEventListener('close', () => {
      if (activeSheet) closeSheet();
    });

    observatoryApi.syncRender = syncSundialHud;
    observatoryApi.onDrawerOpen = () => {
      if (!activeSheet) openSheet('location');
    };
    observatoryApi.openSheet = openSheet;
    observatoryApi.closeSheet = closeSheet;

    document.getElementById('place')?.addEventListener('change', syncSundialHud);
    hud.addEventListener('click', () => requestAnimationFrame(syncSundialHud));
    document.addEventListener('skymotion:language', () => {
      navTrigger.setAttribute('aria-label', tr('导航与设置菜单', 'Navigation & settings'));
      locTrigger.title = tr('观测地点', 'Location');
      teleTrigger.title = tr('钟表时对照与制作原理', 'Clock comparison & notes');
      deviceTrigger.title = tr('装置参数与晷针长度', 'Device parameters');
      const dSpan = deviceTrigger.querySelector('span');
      if (dSpan) dSpan.textContent = tr('装置', 'Dial');
      sheetClose.setAttribute('aria-label', tr('关闭面板', 'Close panel'));
      if (activeSheet) sheetTitle.textContent = tr(SHEET_TITLES[activeSheet][0], SHEET_TITLES[activeSheet][1]);
      syncSundialHud();
    });

    setupTimeDock();
    const sdTimelineHost = document.querySelector('.ui-timeline-host');
    if (sdTimelineHost) {
      MagneticFloat.register(sdTimelineHost, {
        gripHost: document.getElementById('timeWorkbench') || sdTimelineHost,
        allowSurfaceDrag: true,
      });
    }
    syncSundialHud();
    observeHudBottom(hud);
    requestAnimationFrame(() => dispatchEvent(new Event('resize')));
  }

  /* =========================================================================
     4. 3D SPACE — FULL-CANVAS FLOATING HUD OBSERVATORY
     ========================================================================= */
  function mountSpace() {
    if (document.body.dataset.page !== 'space') return;
    const side = document.querySelector('.space-shell .side, #spaceDrawer .side, aside.side');
    const viewbar = document.querySelector('.space-shell .viewbar');
    const sceneTools = document.getElementById('sceneTools');
    if (!side || !viewbar || side.dataset.obsSpaceReady === '1') return;
    side.dataset.obsSpaceReady = '1';
    document.body.classList.add('obs-space-shell', 'obs-hud-space');

    const closeSpaceAnnotate = () => {
      if (window.SkyCustomization?.active) window.SkyCustomization.exit();
      const dt = document.getElementById('diagram-tool-panel');
      if (dt && !dt.hidden) {
        if (window.SkyDiagramTools?.leave) window.SkyDiagramTools.leave();
        else dt.querySelector('.dt-head > button:last-child')?.click();
      }
    };

    const navTrigger = createNavPopoverTrigger(() => {
      closeSpaceAnnotate();
      closeSpaceSheet();
    });
    window.addEventListener(
      'resize',
      () => {
        const nav = document.querySelector('nav.page-nav');
        if (nav && !nav.hidden) positionPopoverNearTrigger(nav, navTrigger, 228);
      },
      { passive: true },
    );
    viewbar.prepend(navTrigger);

    // Organize side into 2 clean contextual panes: Bodies & Optics
    const bodiesPane = document.createElement('div');
    bodiesPane.className = 'obs-space-pane';
    bodiesPane.id = 'obsSpaceBodiesPane';

    const opticsPane = document.createElement('div');
    opticsPane.className = 'obs-space-pane';
    opticsPane.id = 'obsSpaceOpticsPane';
    opticsPane.hidden = true;

    const existingCards = [...side.children].filter(
      (el) => !el.classList.contains('motion-menu-header') && !el.classList.contains('dt-rail-navigation'),
    );
    existingCards.forEach((c) => bodiesPane.append(c));

    if (sceneTools) {
      const panel = sceneTools.querySelector('.scene-tools-panel');
      if (panel) {
        const card = document.createElement('section');
        card.className = 'card obs-optics-card';
        panel.classList.remove('md-dark-surface');
        card.append(panel);
        opticsPane.append(card);
        sceneTools.hidden = true;
      }
    }

    const { sheetHeader, sheetTitle, sheetClose } = createSheetHeader(() => closeSpaceSheet());
    side.prepend(sheetHeader, bodiesPane, opticsPane);

    const actions = viewbar.querySelector('.head-actions') || viewbar;
    const bodiesTrigger = document.createElement('button');
    bodiesTrigger.type = 'button';
    bodiesTrigger.id = 'obsSpaceTabBodies';
    bodiesTrigger.className = 'obs-hud-pill';
    bodiesTrigger.title = tr('天体与播放设置', 'Bodies & Playback');
    bodiesTrigger.innerHTML = `${ICONS.planet}<span id="obsSpaceBodyLbl">${tr('天体', 'Bodies')}</span>${ICONS.chevDown}`;

    const opticsTrigger = document.createElement('button');
    opticsTrigger.type = 'button';
    opticsTrigger.id = 'obsSpaceTabOptics';
    opticsTrigger.className = 'obs-hud-pill';
    opticsTrigger.title = tr('视角与深空图层', 'Camera & Deep Sky');
    opticsTrigger.innerHTML = `${ICONS.layers}<span id="obsSpaceOpticsLbl">${tr('视角', 'Camera')}</span>${ICONS.chevDown}`;

    actions.prepend(bodiesTrigger, opticsTrigger);

    const sidebarHost = document.querySelector('.space-sidebar-host');
    const spaceDrawer = document.getElementById('spaceDrawer');
    let activeSpaceSheet = null;

    adoptAnnotateButton(actions, {
      extraEvents: ['space:layout'],
      onSync: (btn) => {
        const pressed = btn.getAttribute('aria-pressed') === 'true';
        if (document.body.classList.contains('obs-annotating') !== pressed) {
          document.body.classList.toggle('obs-annotating', pressed);
        }
        if (pressed) {
          const nav = document.querySelector('nav.page-nav');
          if (nav) nav.hidden = true;
          if (activeSpaceSheet) closeSpaceSheet();
        }
      },
    });

    const watchSpaceDtPanel = () => {
      const dt = document.getElementById('diagram-tool-panel');
      if (!dt || dt.dataset.obsSpaceWatched === '1') return;
      dt.dataset.obsSpaceWatched = '1';
      new MutationObserver(() => {
        if (!dt.hidden) {
          const nav = document.querySelector('nav.page-nav');
          if (nav) nav.hidden = true;
          if (activeSpaceSheet) closeSpaceSheet();
        }
      }).observe(dt, { attributes: true, attributeFilter: ['hidden'] });
    };
    watchSpaceDtPanel();
    document.addEventListener('skymotion:ready', watchSpaceDtPanel);
    document.addEventListener('skymotion:customization', watchSpaceDtPanel);

    // Sync active planet label into the HUD pill (M4 space/scene.js writes #inspectTitle directly)
    const syncBodyLabel = () => {
      const name = document.getElementById('inspectTitle')?.textContent?.trim() || tr('天体', 'Bodies');
      const lbl = document.getElementById('obsSpaceBodyLbl');
      if (lbl && lbl.textContent !== name) lbl.textContent = name;
    };
    syncBodyLabel();
    const inspectTitle = document.getElementById('inspectTitle');
    if (inspectTitle) {
      new MutationObserver(syncBodyLabel).observe(inspectTitle, {
        characterData: true,
        childList: true,
        subtree: true,
      });
    }

    const syncSpaceLang = () => {
      navTrigger.setAttribute('aria-label', tr('导航与设置菜单', 'Navigation & settings'));
      sheetClose.setAttribute('aria-label', tr('关闭面板', 'Close panel'));
      bodiesTrigger.title = tr('天体与播放设置', 'Bodies & Playback');
      opticsTrigger.title = tr('视角与深空图层', 'Camera & Deep Sky');
      const opticsLbl = document.getElementById('obsSpaceOpticsLbl');
      const nextOptics = tr('视角', 'Camera');
      if (opticsLbl && opticsLbl.textContent !== nextOptics) opticsLbl.textContent = nextOptics;
      syncBodyLabel();
      if (activeSpaceSheet) {
        const nextTitle =
          activeSpaceSheet === 'bodies'
            ? tr('天体与播放设置', 'Bodies & Playback')
            : tr('视角与深空图层', 'Camera & Deep Sky');
        if (sheetTitle.textContent !== nextTitle) sheetTitle.textContent = nextTitle;
      }
    };
    document.addEventListener('skymotion:language', syncSpaceLang);

    function openSpaceSheet(which) {
      const inDrawer = !!side.closest('#spaceDrawer');
      if (activeSpaceSheet === which && (!inDrawer || spaceDrawer?.open)) {
        closeSpaceSheet();
        return;
      }
      activeSpaceSheet = which;
      const nav = document.querySelector('nav.page-nav');
      if (nav) nav.hidden = true;
      closeSpaceAnnotate();
      window.SkyDiagramTools?.selectSidebar?.('conditions', { open: false });
      const isBodies = which === 'bodies';
      bodiesPane.hidden = !isBodies;
      opticsPane.hidden = isBodies;
      sheetTitle.textContent = isBodies
        ? tr('天体与播放设置', 'Bodies & Playback')
        : tr('视角与深空图层', 'Camera & Deep Sky');
      if (inDrawer && spaceDrawer) {
        if (!spaceDrawer.open) {
          const spBtn = document.getElementById('spaceParameters');
          if (spBtn) spBtn.click();
          else spaceDrawer.showModal();
        }
      } else {
        sidebarHost?.classList.add('obs-sheet-open');
        positionSheetNearIsland(
          sidebarHost,
          spaceSheetFloat,
          isBodies ? bodiesTrigger : opticsTrigger,
          viewbarFloat,
          316,
        );
      }
      bodiesTrigger.classList.toggle('is-open', isBodies);
      opticsTrigger.classList.toggle('is-open', !isBodies);
    }

    function closeSpaceSheet() {
      activeSpaceSheet = null;
      sidebarHost?.classList.remove('obs-sheet-open');
      if (spaceDrawer?.open) {
        const closeBtn = document.getElementById('spaceDrawerClose');
        if (closeBtn) closeBtn.click();
        else spaceDrawer.close();
      }
      bodiesTrigger.classList.remove('is-open');
      opticsTrigger.classList.remove('is-open');
    }

    observatoryApi.openSheet = openSpaceSheet;
    observatoryApi.closeSheet = closeSpaceSheet;

    spaceDrawer?.addEventListener('close', () => {
      activeSpaceSheet = null;
      bodiesTrigger.classList.remove('is-open');
      opticsTrigger.classList.remove('is-open');
    });

    bodiesTrigger.onclick = () => openSpaceSheet('bodies');
    opticsTrigger.onclick = () => openSpaceSheet('optics');

    bindSheetDismiss({
      surface: document.querySelector('.space-shell .stage'),
      isOpen: () => Boolean(activeSpaceSheet),
      isFloated: () => Boolean(spaceSheetFloat?.isFloated?.()),
      onClose: closeSpaceSheet,
      ignoreDialogSelector: '#spaceDrawer',
    });

    observeHudBottom(viewbar, '--space-hud-bottom');
    const viewbarFloat = MagneticFloat.register(viewbar, {
      subtleGrip: true,
      allowSurfaceDrag: true,
      isTopHud: true,
    });
    const spaceSheetFloat = sidebarHost
      ? MagneticFloat.register(sidebarHost, {
          gripHost: sheetHeader,
          handleSelector: '.obs-sheet-header',
          canDrag: () => !side.closest('#spaceDrawer'),
        })
      : null;
    const spTimeline = document.querySelector('.space-shell > .timeline');
    if (spTimeline) {
      MagneticFloat.register(spTimeline, { allowSurfaceDrag: true });
    }
    const spReadout = document.querySelector('.space-shell .stage .inspection-readout');
    if (spReadout) {
      MagneticFloat.register(spReadout, { subtleGrip: true, allowSurfaceDrag: true });
    }

    requestAnimationFrame(() => dispatchEvent(new Event('resize')));
  }

  /* =========================================================================
     5. PLOT CUSTOMIZATION PANEL (.dt-panel) APPLE CHROME ENHANCEMENT
     ========================================================================= */
  function enhanceDtPanel() {
    const panel = document.getElementById('diagram-tool-panel');
    if (!panel) return;
    const head = panel.querySelector(':scope > .dt-head');
    const tabs = panel.querySelector(':scope > .dt-tabs');
    const history = panel.querySelector('.dt-history');
    const fold = head?.querySelector(':scope > .dt-collapse');
    const objTab = tabs?.querySelector('[data-dt-view="objects"]');

    if (head && history && history.parentElement !== head) {
      if (fold) head.insertBefore(history, fold);
      else head.insertBefore(history, head.lastElementChild);
    }
    if (tabs && !tabs.classList.contains('obs-dt-segmented')) {
      tabs.classList.add('obs-dt-segmented');
    }

    const dtFloat = MagneticFloat.register(panel, {
      gripHost: head || panel,
      handleSelector: '.dt-head',
      canDrag: () => !panel.classList.contains('dt-docked'),
    });
    if (head && head.dataset.obsDockResetBound !== '1') {
      head.dataset.obsDockResetBound = '1';
      head.addEventListener('dblclick', (e) => {
        if (e.target.closest('button, a, input, select')) return;
        if (panel.classList.contains('dt-docked')) {
          const hostRail = panel.closest('.ui-parameters');
          if (hostRail) MagneticFloat.get(hostRail)?.reset?.();
        } else {
          dtFloat?.reset?.();
        }
      });
    }

    let syncingDt = false;
    const syncDtTabs = () => {
      if (syncingDt || !objTab) return;
      syncingDt = true;
      try {
        if (objTab.hidden) objTab.hidden = false;
        const nextLbl = tr('对象', 'Objects');
        if (objTab.textContent !== nextLbl) objTab.textContent = nextLbl;
        if (objTab.title !== nextLbl) objTab.title = nextLbl;
      } finally {
        syncingDt = false;
      }
    };

    if (panel.dataset.obsEnhanced !== '1') {
      panel.dataset.obsEnhanced = '1';
      if (objTab) {
        new MutationObserver(syncDtTabs).observe(objTab, {
          attributes: true,
          attributeFilter: ['hidden', 'aria-expanded', 'aria-current'],
          childList: true,
          characterData: true,
          subtree: true,
        });
      }
      document.addEventListener('skymotion:language', syncDtTabs);
    }
    syncDtTabs();
  }

  /* =========================================================================
     BOOT
     ========================================================================= */
  function boot() {
    if (!document.body) return;
    if (!themePrefsSubscribed && window.SkyPreferences?.subscribe) {
      themePrefsSubscribed = true;
      window.SkyPreferences.subscribe(syncThemeIcons);
    }

    const page = document.body.dataset.page || '';
    const isSundial = page === 'sundial';
    const isLab = !isSundial && !!document.querySelector('.ui-shell');
    const isSpace = page === 'space';
    const isWelcome = page === 'welcome';

    if (!isWelcome) {
      mountTopNav(isLab || isSpace || isSundial);
      enhanceDtPanel();
    }
    if (isWelcome) mountWelcome();
    if (isSundial) mountSundial();
    if (isLab) mountLab();
    if (isSpace) mountSpace();
    observatoryApi.syncRender?.();
    syncThemeIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  document.addEventListener('skymotion:header-ready', boot);
  document.addEventListener('skymotion:ready', boot);
  document.addEventListener('skymotion:customization', enhanceDtPanel);
})();
