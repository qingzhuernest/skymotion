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
    gauge:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
    dockReset:
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    thumbtack:
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6a1 1 0 0 1 1-1 1 1 0 0 0 0-2H8a1 1 0 0 0 0 2 1 1 0 0 1 1 1z"/></svg>',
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

  function syncNavTriggerState() {
    const nav = document.querySelector('nav.page-nav.obs-nav-popover');
    const trigger = document.getElementById('obsNavTrigger');
    if (!nav || !trigger) return;
    const open = !nav.hidden;
    trigger.setAttribute('aria-expanded', String(open));
    trigger.classList.toggle('is-open', open);
  }

  function setNavPopoverOpen(nav, open) {
    if (!nav) return;
    nav.hidden = !open;
    syncNavTriggerState();
  }

  function createNavPopoverTrigger(onBeforeOpen) {
    const navTrigger = document.createElement('button');
    navTrigger.type = 'button';
    navTrigger.id = 'obsNavTrigger';
    navTrigger.className = 'obs-hud-brand-btn';
    navTrigger.dataset.i18nSkip = '';
    navTrigger.setAttribute('aria-haspopup', 'menu');
    navTrigger.setAttribute('aria-expanded', 'false');
    navTrigger.setAttribute('aria-label', tr('导航与设置菜单', 'Navigation & settings'));
    navTrigger.title = tr('导航与设置菜单', 'Navigation & settings');
    navTrigger.innerHTML = `<span class="obs-brand-icon" aria-hidden="true">${ICONS.brand}</span><span class="obs-nav-trigger-lbl">${tr('菜单', 'Menu')}</span>${ICONS.chevDown}`;
    navTrigger.onclick = () => {
      const nav = document.querySelector('nav.page-nav');
      if (!nav) return;
      const nextOpen = nav.hidden;
      setNavPopoverOpen(nav, nextOpen);
      if (nextOpen) {
        onBeforeOpen?.();
        positionPopoverNearTrigger(nav, navTrigger, 232);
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
    const sheetActions = document.createElement('div');
    sheetActions.className = 'obs-sheet-actions';
    const sheetPin = document.createElement('button');
    sheetPin.type = 'button';
    sheetPin.className = 'obs-sheet-action-btn obs-sheet-pin';
    sheetPin.hidden = true;
    sheetPin.setAttribute('aria-pressed', 'false');
    sheetPin.setAttribute('aria-label', tr('钉住遥测卡片', 'Pin telemetry card'));
    sheetPin.title = tr('钉住到画布角落', 'Pin to canvas corner');
    sheetPin.innerHTML = ICONS.thumbtack;
    const sheetReset = document.createElement('button');
    sheetReset.type = 'button';
    sheetReset.className = 'obs-sheet-action-btn obs-sheet-reset';
    sheetReset.hidden = true;
    sheetReset.setAttribute('aria-label', tr('面板归位', 'Reset panel position'));
    sheetReset.title = tr('恢复默认停靠位置', 'Reset docked position');
    sheetReset.innerHTML = ICONS.dockReset;
    const sheetClose = document.createElement('button');
    sheetClose.type = 'button';
    sheetClose.className = 'obs-sheet-close';
    sheetClose.setAttribute('aria-label', tr('关闭面板', 'Close panel'));
    sheetClose.innerHTML = ICONS.close;
    sheetClose.onclick = () => onClose();
    sheetActions.append(sheetPin, sheetReset, sheetClose);
    sheetHeader.append(sheetTitle, sheetActions);
    return { sheetHeader, sheetTitle, sheetClose, sheetReset, sheetPin };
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

  function createHudPill({ id, trigger, title, html, className = 'obs-hud-pill', i18nSkip = false, parent } = {}) {
    const btn = document.createElement('button');
    btn.type = 'button';
    if (id) btn.id = id;
    btn.className = className;
    if (trigger) btn.dataset.sheetTrigger = trigger;
    if (i18nSkip) btn.dataset.i18nSkip = '';
    if (title) btn.title = title;
    if (html) btn.innerHTML = html;
    if (parent) parent.append(btn);
    return btn;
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
      const r = triggerEl.getBoundingClientRect();
      const vw = window.innerWidth;
      const onLeftHalf = r.left + r.width / 2 < vw / 2;
      sheetEl.style.left = onLeftHalf ? '12px' : 'auto';
      sheetEl.style.right = onLeftHalf ? 'auto' : '12px';
      sheetEl.style.top = '60px';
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
    const isSundialPage = document.body.dataset.page === 'sundial';
    const isLunarPage = document.body.dataset.page === 'lunar';
    const inSubdir = isSpacePage || isLunarPage || /\/(?:space|lunar)\//.test(location.pathname);
    const relPrefix = inSubdir ? '../' : '';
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
        match: (href) =>
          /(?:^|\/)lunar\/(?:index(?:\.en)?\.html)?$/.test(href) ||
          (isLunarPage && /^\.\/?(?:index(?:\.en)?\.html)?$/.test(href)),
        key: 'lunar',
        zh: '地出',
        en: 'Earthrise',
      },
      {
        match: (href) => /(?:^|\/)sundial(?:\.en)?\.html$/.test(href),
        key: 'sundial',
        zh: '日晷',
        en: 'Sundial',
      },
      {
        match: (href) => /(?:^|\/)(?:lab|diagrams|analemma)(?:\.en)?\.html$/.test(href),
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
    const presentKeys = new Set();
    links.forEach((a) => {
      const href = a.getAttribute('href') || '';
      const info = destMap.find((d) => d.match(href)) || {
        key: 'lab',
        zh: a.textContent.trim(),
        en: a.textContent.trim(),
      };
      presentKeys.add(info.key);
      a.classList.add('obs-nav-link');
      a.dataset.obsDest = info.key;
      a.dataset.obsZh = info.zh;
      a.dataset.obsEn = info.en;
      a.textContent = tr(info.zh, info.en);
      destGroup.append(a);
    });

    const extraDests = [
      { key: 'sundial', zh: '日晷', en: 'Sundial', cnPath: `${relPrefix}sundial.html`, enPath: `${relPrefix}sundial.en.html` },
      { key: 'lunar', zh: '地出', en: 'Earthrise', cnPath: `${relPrefix}lunar/index.html`, enPath: `${relPrefix}lunar/index.en.html` },
    ];
    for (const extra of extraDests) {
      if (presentKeys.has(extra.key)) continue;
      const a = document.createElement('a');
      a.className = 'obs-nav-link';
      a.dataset.obsDest = extra.key;
      a.dataset.obsZh = extra.zh;
      a.dataset.obsEn = extra.en;
      a.dataset.cnHref = extra.cnPath;
      a.href = en() ? extra.enPath : extra.cnPath;
      a.textContent = tr(extra.zh, extra.en);
      destGroup.append(a);
    }

    if (isSundialPage || isLunarPage) {
      const currentKey = isSundialPage ? 'sundial' : 'lunar';
      destGroup.querySelectorAll('.obs-nav-link').forEach((a) => {
        if (a.dataset.obsDest === currentKey) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
    }

    const order = ['welcome', 'lab', 'sundial', 'space', 'lunar', 'docs'];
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
      if (isImmersiveCanvas) setNavPopoverOpen(nav, false);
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
      nav.setAttribute('role', 'menu');
      utilGroup.addEventListener('click', (e) => {
        if (e.target.closest?.('.assistant-launch, .preferences-launch')) {
          setNavPopoverOpen(nav, false);
        }
      });
      document.addEventListener('click', (e) => {
        if (nav.hidden) return;
        if (nav.contains(e.target) || e.target.closest?.('#obsNavTrigger')) return;
        setNavPopoverOpen(nav, false);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !nav.hidden) {
          setNavPopoverOpen(nav, false);
          document.getElementById('obsNavTrigger')?.focus();
          return;
        }
        if (!nav.hidden && (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Home' || e.key === 'End')) {
          const items = [...nav.querySelectorAll('a.obs-nav-link, button.obs-nav-util-btn')].filter(
            (el) => !el.hidden && !el.disabled,
          );
          if (!items.length) return;
          e.preventDefault();
          const idx = items.indexOf(document.activeElement);
          let nextIdx = 0;
          if (e.key === 'Home') nextIdx = 0;
          else if (e.key === 'End') nextIdx = items.length - 1;
          else if (e.key === 'ArrowDown') nextIdx = idx < 0 ? 0 : (idx + 1) % items.length;
          else nextIdx = idx <= 0 ? items.length - 1 : idx - 1;
          items[nextIdx].focus();
        }
      });
    }

    if (!window._obsSearchShortcutBound) {
      window._obsSearchShortcutBound = true;
      document.addEventListener('keydown', (e) => {
        if (e.defaultPrevented || e.isComposing) return;
        const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
        const isSlash = !e.metaKey && !e.ctrlKey && !e.altKey && e.key === '/';
        if (!isCmdK && !isSlash) return;
        const active = document.activeElement;
        if (
          active &&
          (active.matches?.('input, textarea, select, [contenteditable], md-outlined-select') ||
            active.closest?.('dialog[open]'))
        ) {
          return;
        }
        const searchBtn = document.querySelector('.assistant-launch');
        if (!searchBtn) return;
        e.preventDefault();
        setNavPopoverOpen(document.querySelector('nav.page-nav.obs-nav-popover'), false);
        searchBtn.click();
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
    const locTrigger = createHudPill({
      trigger: 'location',
      title: tr('地点与日期', 'Location & Date'),
      html: `<span id="obsLocText">${tr('北京', 'Beijing')}</span>${ICONS.chevDown}`,
      parent: leftZone,
    });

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
    const viewsTrigger = createHudPill({
      trigger: 'views',
      i18nSkip: true,
      title: tr('全部图解与多图组合', 'All views & multi-pane'),
      html: `${ICONS.grid}<span id="obsViewsLabel">${tr('图解', 'Views')}</span>${ICONS.chevDown}`,
      parent: centerZone,
    });

    // Right: Live Altitude Chip + Display/Layers Trigger + Annotate
    const teleTrigger = createHudPill({
      trigger: 'telemetry',
      className: 'obs-hud-pill obs-hud-telemetry',
      title: tr('实时遥测与说明', 'Live telemetry & notes'),
      html: `${ICONS.gauge}<strong id="obsTeleAlt">73.5°</strong>${ICONS.chevDown}`,
      parent: rightZone,
    });

    const layersTrigger = createHudPill({
      trigger: 'layers',
      title: tr('日影、影迹与显示图层', 'Shadow trace & display layers'),
      html: `${ICONS.layers}<span>${tr('显示', 'Layers')}</span>${ICONS.chevDown}`,
      parent: rightZone,
    });

    adoptAnnotateButton(rightZone);
    hud.append(leftZone, centerZone, rightZone);
    document.body.append(hud);

    const { sheetHeader, sheetTitle, sheetClose, sheetReset, sheetPin } = createSheetHeader(() => closeSheet(), 'obsSheetTitle');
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
        <button type="button" class="obs-hero-unpin" aria-label="${tr('取消钉住遥测卡片', 'Unpin telemetry card')}" title="${tr('取消钉住', 'Unpin')}">${ICONS.close}</button>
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

    const detachedPanels = new Map();
    let topPanelZ = 52;
    const bringPanelToFront = (panelEl) => {
      if (!panelEl) return;
      topPanelZ = Math.min(topPanelZ + 1, 90);
      panelEl.style.zIndex = String(topPanelZ);
    };
    rail.addEventListener('pointerdown', () => bringPanelToFront(rail), true);

    const isDesktopViewport = () => window.matchMedia('(min-width: 761px)').matches;

    const collectModeNodes = (mode) => {
      if (mode === 'location') {
        const el = document.getElementById('conditionsMenu');
        return el ? [{ node: el, wrapControls: true }] : [];
      }
      if (mode === 'views') {
        const list = [];
        if (viewsQuickBar && rail.contains(viewsQuickBar)) list.push({ node: viewsQuickBar });
        const wv = document.getElementById('workbenchViews');
        if (wv && rail.contains(wv)) list.push({ node: wv });
        return list;
      }
      if (mode === 'telemetry') {
        const hc = document.getElementById('obsHeroGaugeCard');
        return hc && rail.contains(hc) ? [{ node: hc }] : [];
      }
      if (mode === 'layers') {
        const list = [];
        const dm = document.getElementById('displayMenu');
        if (dm) list.push({ node: dm, wrapControls: true });
        rail.querySelectorAll(':scope > .ui-diagram-details').forEach((d) => list.push({ node: d }));
        if (obsLayersEmpty && rail.contains(obsLayersEmpty)) list.push({ node: obsLayersEmpty });
        return list;
      }
      if (mode === 'annotate') {
        const dt = rail.querySelector(':scope > .dt-panel.dt-docked');
        return dt ? [{ node: dt }] : [];
      }
      return [];
    };

    function closeDetachedPanel(mode, { skipExit = false } = {}) {
      const rec = detachedPanels.get(mode);
      if (!rec) return;
      detachedPanels.delete(mode);
      for (const restore of rec.restorers) {
        try {
          restore();
        } catch {}
      }
      rec.el.remove();
      if (mode === 'annotate' && !skipExit && window.SkyCustomization?.active === true) {
        if (window.SkyCustomization?.exit) window.SkyCustomization.exit();
        else document.querySelector('.layout-launch')?.click();
      }
      syncHud();
    }

    function detachCurrentSheet() {
      const mode = activeSheet;
      if (!mode || detachedPanels.has(mode) || !isDesktopViewport()) return false;
      const items = collectModeNodes(mode);
      if (!items.length) return false;

      const curRect = rail.getBoundingClientRect();
      const panel = document.createElement('section');
      panel.className = 'ui-parameters obs-sheet-open obs-float-panel obs-floated-el';
      panel.dataset.obsSheet = mode;
      panel.dataset.obsFloated = 'true';
      if (mode === 'views') panel.dataset.editorView = 'views';
      if (mode === 'annotate') panel.dataset.editorView = 'references';
      panel.style.setProperty('--obs-float-left', Math.round(curRect.left) + 'px');
      panel.style.setProperty('--obs-float-top', Math.round(curRect.top) + 'px');
      panel.style.width = Math.round(curRect.width || (mode === 'annotate' ? 344 : 312)) + 'px';

      const {
        sheetHeader: pHead,
        sheetTitle: pTitle,
        sheetReset: pReset,
        sheetPin: pPin,
      } = createSheetHeader(() => closeDetachedPanel(mode));
      pPin.hidden = true;
      pReset.hidden = true;
      const titlePair =
        mode === 'annotate' && document.body.classList.contains('scene-builder-active')
          ? ['搭建自己的实验', 'Scene Builder']
          : SHEET_TITLES[mode];
      pTitle.textContent = tr(titlePair[0], titlePair[1]);
      panel.append(pHead);

      let controlsWrap = null;
      const restorers = [];
      for (const item of items) {
        const { node, wrapControls } = item;
        const origParent = node.parentNode;
        if (!origParent) continue;
        const anchor = document.createComment(`obs-slot:${mode}`);
        origParent.insertBefore(anchor, node);
        if (wrapControls) {
          if (!controlsWrap) {
            controlsWrap = document.createElement('div');
            controlsWrap.className = 'controls';
            panel.append(controlsWrap);
          }
          controlsWrap.append(node);
        } else {
          panel.append(node);
        }
        restorers.push(() => {
          if (anchor.parentNode) {
            anchor.parentNode.insertBefore(node, anchor);
            anchor.remove();
          }
        });
      }

      if (mode === 'annotate') {
        panel.addEventListener('click', (e) => {
          if (e.target.closest?.('.dt-panel.dt-docked .dt-head > button:not(.dt-collapse)')) {
            closeDetachedPanel('annotate');
          }
        });
      }
      panel.addEventListener('pointerdown', () => bringPanelToFront(panel), true);

      document.body.append(panel);
      bringPanelToFront(panel);
      MagneticFloat.register(panel, {
        gripHost: pHead,
        handleSelector: '.obs-sheet-header, .dt-panel.dt-docked > .dt-head',
      });
      detachedPanels.set(mode, { el: panel, restorers });

      // Clear rail so the next sheet opens fresh without inheriting the detached sheet's drag position
      activeSheet = null;
      delete document.body.dataset.obsSheet;
      delete rail.dataset.obsSheet;
      rail.classList.remove('obs-sheet-open');
      railFloat?.reset?.();
      sheetReset.hidden = true;
      return true;
    }

    function placeNonOverlappingRail(mode) {
      if (!isDesktopViewport() || !detachedPanels.size) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const railW = mode === 'annotate' ? 344 : 312;
      const railEstH = mode === 'telemetry' ? 235 : 320;
      const maxTop = Math.max(60, vh - 148 - railEstH);
      const preferLeft = mode === 'location' || mode === 'views';
      const defaultLeft = preferLeft ? 12 : vw - railW - 12;
      const defaultTop = 60;
      const overlapsAny = (x, y) => {
        for (const rec of detachedPanels.values()) {
          const r = rec.el.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0) continue;
          const overlapX = x < r.right + 8 && x + railW + 8 > r.left;
          const overlapY = y < r.bottom + 8 && y + railEstH + 8 > r.top;
          if (overlapX && overlapY) return true;
        }
        return false;
      };
      if (!overlapsAny(defaultLeft, defaultTop)) return;
      const candidates = [[preferLeft ? vw - railW - 12 : 12, 60]];
      for (const rec of detachedPanels.values()) {
        const r = rec.el.getBoundingClientRect();
        if (r.width > 0 && r.bottom + 12 <= maxTop) {
          candidates.push([Math.round(r.left), Math.round(r.bottom + 12)]);
        }
      }
      candidates.push(
        [preferLeft ? 12 + railW + 12 : vw - (railW + 12) * 2, 60],
        [preferLeft ? 12 + 28 : vw - railW - 40, 96],
      );
      for (const [cx, cy] of candidates) {
        const clampedX = Math.max(12, Math.min(vw - railW - 12, cx));
        const clampedY = Math.max(60, Math.min(maxTop, cy));
        if (!overlapsAny(clampedX, clampedY)) {
          rail.style.left = clampedX + 'px';
          rail.style.right = 'auto';
          rail.style.top = clampedY + 'px';
          if (clampedY > 60) {
            rail.style.maxHeight = Math.max(220, vh - clampedY - 24) + 'px';
          }
          return;
        }
      }
    }

    function openSheet(mode) {
      if (detachedPanels.has(mode)) {
        closeDetachedPanel(mode);
        return;
      }
      if (activeSheet === mode) {
        closeSheet();
        return;
      }
      if (activeSheet && isDesktopViewport() && !rail.closest('dialog.ui-parameter-drawer')) {
        detachCurrentSheet();
      }
      activeSheet = mode;
      const nav = document.querySelector('nav.page-nav');
      if (nav) setNavPopoverOpen(nav, false);

      const drawer = rail.closest('dialog.ui-parameter-drawer');
      if (drawer) {
        if (shell.skyOpenParameters) shell.skyOpenParameters();
        else if (!drawer.open) document.getElementById('uiParametersButton')?.click();
      }

      if (mode === 'views') {
        clickRailNavTab(0);
        rail.dataset.editorView = 'views';
        const wv = document.getElementById('workbenchViews');
        if (wv) wv.hidden = false;
      } else if (mode === 'annotate') {
        clickRailNavTab(2);
      } else {
        clickRailNavTab(1);
      }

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
      sheetPin.hidden = mode !== 'telemetry';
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
      placeNonOverlappingRail(mode);
      bringPanelToFront(rail);
      syncHud();
      requestAnimationFrame(syncLayersEmpty);
    }

    function closeSheet() {
      activeSheet = null;
      delete document.body.dataset.obsSheet;
      delete rail.dataset.obsSheet;
      rail.classList.remove('obs-sheet-open');
      rail.style.left = '';
      rail.style.right = '';
      rail.style.top = '';
      rail.style.maxHeight = '';
      sheetPin.hidden = true;
      obsLayersEmpty.hidden = true;
      const drawer = rail.closest('dialog.ui-parameter-drawer');
      if (drawer?.open) {
        if (shell.skyCloseParameters) shell.skyCloseParameters();
        else drawer.close();
      }
      syncHud();
    }

    window.addEventListener(
      'resize',
      () => {
        if (!isDesktopViewport() && detachedPanels.size) {
          for (const m of [...detachedPanels.keys()]) closeDetachedPanel(m, { skipExit: true });
        }
      },
      { passive: true },
    );

    let telemetryPinned = false;
    const heroCard = document.getElementById('obsHeroGaugeCard');
    const heroUnpinBtn = heroCard?.querySelector('.obs-hero-unpin');
    const syncTelemetryPin = () => {
      document.body.classList.toggle('obs-telemetry-pinned', telemetryPinned);
      sheetPin.setAttribute('aria-pressed', String(telemetryPinned));
      sheetPin.classList.toggle('is-active', telemetryPinned);
      sheetPin.title = telemetryPinned
        ? tr('取消钉住遥测卡片', 'Unpin telemetry card')
        : tr('钉住到画布角落', 'Pin to canvas corner');
      if (heroUnpinBtn) {
        heroUnpinBtn.setAttribute('aria-label', tr('取消钉住遥测卡片', 'Unpin telemetry card'));
        heroUnpinBtn.title = tr('取消钉住', 'Unpin');
      }
      if (heroCard) {
        if (telemetryPinned && heroCard.parentElement !== document.body) {
          heroCard.classList.add('obs-hero-pinned');
          document.body.append(heroCard);
        } else if (!telemetryPinned && heroCard.parentElement !== rail) {
          heroCard.classList.remove('obs-hero-pinned');
          sheetHeader.after(heroCard);
        }
      }
    };
    sheetPin.onclick = () => {
      telemetryPinned = !telemetryPinned;
      syncTelemetryPin();
    };
    if (heroUnpinBtn) {
      heroUnpinBtn.onclick = () => {
        telemetryPinned = false;
        syncTelemetryPin();
      };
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
        !e.isComposing &&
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
      if (on) {
        if (!detachedPanels.has('annotate') && activeSheet !== 'annotate') openSheet('annotate');
      } else {
        if (detachedPanels.has('annotate')) closeDetachedPanel('annotate', { skipExit: true });
        else if (activeSheet === 'annotate') closeSheet();
      }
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
      onUpdate: (st) => {
        sheetReset.hidden = !st?.floated;
      },
    });
    sheetReset.onclick = () => {
      railFloat?.reset?.();
      sheetReset.hidden = true;
    };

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
        const kind = plot.dataset.kind || 'skyPanel';
        const isSkyKind =
          !multi &&
          (!kind ||
            kind === 'skyPanel' ||
            kind === 'skyTopPanel' ||
            kind === 'skyHorizonPanel' ||
            kind === 'skyObserverPanel');
        const edgeToEdge = isEdgeToEdgeStage();
        document.body.classList.toggle('obs-stage-padded', !edgeToEdge);
        centerZone.classList.toggle('obs-non-sky-view', !isSkyKind);

        const vSpan = document.getElementById('obsViewsLabel');
        if (vSpan) {
          let nextViewsLabel = tr('图解', 'Views');
          if (multi) {
            nextViewsLabel = tr('多图组合', 'Multi-pane');
          } else if (!isSkyKind) {
            const bodyMode = document.body.dataset.body === 'moon' ? 'moon' : 'sun';
            const pair = window.SkySiteCatalog?.label?.(kind, bodyMode);
            if (Array.isArray(pair) && pair.length >= 2) {
              nextViewsLabel = tr(pair[0], pair[1]);
            }
          }
          if (vSpan.textContent !== nextViewsLabel) vSpan.textContent = nextViewsLabel;
        }
        viewsTrigger.classList.toggle('is-active-view', !isSkyKind);

        let activeSkyView = 'orbit';
        perspButtons.forEach((b) => {
          const real = document.querySelector(`button[data-view="${b.dataset.obsPersp}"]`);
          const isRealActive = real?.getAttribute('aria-pressed') === 'true';
          if (isRealActive) activeSkyView = b.dataset.obsPersp;
          const on = !multi && isSkyKind && isRealActive;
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
          const m = btn.dataset.sheetTrigger;
          const on = activeSheet === m || detachedPanels.has(m);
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
      navTrigger.title = tr('导航与设置菜单', 'Navigation & settings');
      const navLbl = navTrigger.querySelector('.obs-nav-trigger-lbl');
      if (navLbl) navLbl.textContent = tr('菜单', 'Menu');
      locTrigger.title = tr('地点与日期', 'Location & Date');
      viewsTrigger.title = tr('全部图解与多图组合', 'All views & multi-pane');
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
      sheetReset.setAttribute('aria-label', tr('面板归位', 'Reset panel position'));
      sheetReset.title = tr('恢复默认停靠位置', 'Reset docked position');
      sheetPin.setAttribute('aria-label', tr('钉住遥测卡片', 'Pin telemetry card'));
      syncTelemetryPin();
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

    const locTrigger = createHudPill({
      trigger: 'location',
      title: tr('观测地点', 'Location'),
      html: `<span id="obsLocText">${tr('北京', 'Beijing')}</span>${ICONS.chevDown}`,
      parent: leftZone,
    });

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

    const teleTrigger = createHudPill({
      trigger: 'telemetry',
      className: 'obs-hud-pill obs-hud-telemetry',
      title: tr('钟表时对照与制作原理', 'Clock comparison & notes'),
      html: `${ICONS.gauge}<strong id="obsSundialRead">12:00</strong>${ICONS.chevDown}`,
      parent: rightZone,
    });

    const deviceTrigger = createHudPill({
      trigger: 'device',
      title: tr('装置参数与晷针长度', 'Device parameters'),
      html: `${ICONS.layers}<span>${tr('装置', 'Dial')}</span>${ICONS.chevDown}`,
      parent: rightZone,
    });

    hud.append(leftZone, centerZone, rightZone);
    document.body.append(hud);

    const camTools = document.getElementById('sundialCameraTools');
    if (camTools && camTools.parentElement !== visual) {
      visual.append(camTools);
    }

    const { sheetHeader, sheetTitle, sheetClose, sheetReset } = createSheetHeader(() => closeSheet(), 'obsSheetTitle');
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
      onUpdate: (st) => {
        sheetReset.hidden = !st?.floated;
      },
    });
    sheetReset.onclick = () => {
      railFloat?.reset?.();
      sheetReset.hidden = true;
    };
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
      if (nav) setNavPopoverOpen(nav, false);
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
      navTrigger.title = tr('导航与设置菜单', 'Navigation & settings');
      const navLbl = navTrigger.querySelector('.obs-nav-trigger-lbl');
      if (navLbl) navLbl.textContent = tr('菜单', 'Menu');
      locTrigger.title = tr('观测地点', 'Location');
      teleTrigger.title = tr('钟表时对照与制作原理', 'Clock comparison & notes');
      deviceTrigger.title = tr('装置参数与晷针长度', 'Device parameters');
      const dSpan = deviceTrigger.querySelector('span');
      if (dSpan) dSpan.textContent = tr('装置', 'Dial');
      sheetClose.setAttribute('aria-label', tr('关闭面板', 'Close panel'));
      sheetReset.setAttribute('aria-label', tr('面板归位', 'Reset panel position'));
      sheetReset.title = tr('恢复默认停靠位置', 'Reset docked position');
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

    const { sheetHeader, sheetTitle, sheetClose, sheetReset } = createSheetHeader(() => closeSpaceSheet());
    side.prepend(sheetHeader, bodiesPane, opticsPane);

    const actions = viewbar.querySelector('.head-actions') || viewbar;
    const bodiesTrigger = createHudPill({
      id: 'obsSpaceTabBodies',
      title: tr('天体与播放设置', 'Bodies & Playback'),
      html: `${ICONS.planet}<span id="obsSpaceBodyLbl">${tr('天体', 'Bodies')}</span>${ICONS.chevDown}`,
    });
    const opticsTrigger = createHudPill({
      id: 'obsSpaceTabOptics',
      title: tr('视角与深空图层', 'Camera & Deep Sky'),
      html: `${ICONS.layers}<span id="obsSpaceOpticsLbl">${tr('视角', 'Camera')}</span>${ICONS.chevDown}`,
    });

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
          if (nav) setNavPopoverOpen(nav, false);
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
          if (nav) setNavPopoverOpen(nav, false);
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
      navTrigger.title = tr('导航与设置菜单', 'Navigation & settings');
      const navLbl = navTrigger.querySelector('.obs-nav-trigger-lbl');
      if (navLbl) navLbl.textContent = tr('菜单', 'Menu');
      sheetClose.setAttribute('aria-label', tr('关闭面板', 'Close panel'));
      sheetReset.setAttribute('aria-label', tr('面板归位', 'Reset panel position'));
      sheetReset.title = tr('恢复默认停靠位置', 'Reset docked position');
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
      if (nav) setNavPopoverOpen(nav, false);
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
          onUpdate: (st) => {
            sheetReset.hidden = !st?.floated;
          },
        })
      : null;
    sheetReset.onclick = () => {
      spaceSheetFloat?.reset?.();
      sheetReset.hidden = true;
    };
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
