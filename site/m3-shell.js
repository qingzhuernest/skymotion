/**
 * SkyMotion 4.0 — Full-Canvas Floating HUD Observatory Shell & Intent Controller.
 * Breaks completely free of legacy boxed sidebars and nested accordion workflows
 * while preserving 100% of original astronomical engines, DOM IDs, and features:
 * 1. Lab & 3D Space: 100% full-bleed edge-to-edge canvas with floating glass Top HUD,
 *    intent-driven Contextual Glass Sheets (Location, Views & Multi-pane, Shadow & Layers,
 *    Telemetry & Formula, Plot Objects), and collapsible Floating Glass Time Dock.
 * 2. Docs / Contact / 404: Clean 56px sticky top navigation header (no bulky side rail).
 * 3. Welcome: Clean horizontal top utility bar + gold/glass CTAs + crisp star-toy dock.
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
    document.documentElement.dataset.m3Embedded = 'true';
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
    syncThemeIcons();
  }

  function syncThemeIcons() {
    const isDark = document.documentElement.dataset.theme === 'dark';
    const target = isDark ? 'sun' : 'moon';
    document.querySelectorAll('.m3-theme-toggle .m3-nav-icon').forEach((el) => {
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
    if (nav.dataset.m3NavReady === '1') {
      detachNavIfWrapped(nav);
      nav._m3SyncLaunchers?.();
      return;
    }
    nav.dataset.m3NavReady = '1';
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

    // Brand link on doc pages
    const welcomeLink =
      links.find((a) => /(?:^|\/)index(?:\.en)?\.html$|^\/$|^\.\.\/?$/.test(a.getAttribute('href') || '')) ||
      links[0];
    if (!isImmersiveCanvas && welcomeLink) {
      const brand = document.createElement('a');
      brand.className = 'obs-topbar-brand';
      brand.href = welcomeLink.getAttribute('href') || 'index.html';
      brand.dataset.i18nSkip = '';
      brand.innerHTML = `<span class="obs-brand-mark">${ICONS.brand}</span><span>${tr('天体视运动实验室', 'SkyMotion')}</span>`;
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
      a.dataset.m3Dest = info.key;
      a.dataset.m3Zh = info.zh;
      a.dataset.m3En = info.en;
      a.textContent = tr(info.zh, info.en);
      destGroup.append(a);
    });
    const order = ['welcome', 'lab', 'space', 'docs'];
    [...destGroup.children]
      .sort((a, b) => order.indexOf(a.dataset.m3Dest) - order.indexOf(b.dataset.m3Dest))
      .forEach((el) => destGroup.append(el));
    nav.append(destGroup);

    // Utilities container (keeps exact data-m3-utility-host="rail" contract!)
    const utilGroup = document.createElement('div');
    utilGroup.className = 'obs-nav-utils';
    utilGroup.dataset.i18nSkip = '';
    utilGroup.dataset.m3UtilityHost = 'rail';

    const themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.className = 'obs-nav-util-btn m3-theme-toggle';
    themeBtn.innerHTML = `<span class="m3-nav-icon" aria-hidden="true">${ICONS.themeMoon}</span><span class="obs-nav-util-lbl">${tr('切换主题', 'Theme')}</span>`;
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
      if (!btn.querySelector('.m3-nav-icon')) {
        btn.innerHTML = `<span class="m3-nav-icon" aria-hidden="true">${iconSvg}</span><span class="obs-nav-util-lbl">${tr(zh, enLbl)}</span>`;
      }
    }

    let adopting = false;
    function adoptLaunchers() {
      if (adopting) return;
      adopting = true;
      try {
        const searchBtn = document.querySelector('.assistant-launch');
        const prefBtn = document.querySelector('.preferences-launch');
        styleLauncher(searchBtn, ICONS.search, '搜索', 'Search', true);
        styleLauncher(prefBtn, ICONS.settings, '设置', 'Settings', false);
        syncThemeIcons();
      } finally {
        adopting = false;
      }
    }
    nav._m3SyncLaunchers = adoptLaunchers;
    adoptLaunchers();
    setTimeout(adoptLaunchers, 120);
    setTimeout(adoptLaunchers, 450);
    new MutationObserver(adoptLaunchers).observe(nav, { childList: true });
    new MutationObserver(adoptLaunchers).observe(utilGroup, { childList: true });

    // Close popover when clicking outside, launching Settings/Search, or pressing Esc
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
      destGroup.querySelectorAll('.obs-nav-link').forEach((a) => {
        if (a.dataset.m3Zh) a.textContent = tr(a.dataset.m3Zh, a.dataset.m3En);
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
    if (brand && links && !brand.dataset.m3WelcomeReady) {
      brand.dataset.m3WelcomeReady = '1';
      const topUtils = document.createElement('div');
      topUtils.className = 'm3-welcome-top-utils';
      topUtils.append(links);
      const utilSlot = document.createElement('div');
      utilSlot.className = 'm3-welcome-utility-actions';
      utilSlot.dataset.m3UtilityHost = 'welcome';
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
      setTimeout(adoptWelcomeTools, 150);
      new MutationObserver(adoptWelcomeTools).observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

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

    const toy = document.querySelector('.welcome-sky-actions');
    if (toy) toy.classList.remove('md-connected-choice');
  }

  const disarmedRailContainers = new WeakSet();
  function clearCollapsedRail(container, ...rails) {
    try {
      localStorage.removeItem('sky-menu-collapsed');
    } catch {}
    const reset = () => {
      if (container?.classList.contains('motion-rail-collapsed')) {
        container.classList.remove('motion-rail-collapsed');
      }
      const edge = container?.querySelector('.motion-menu-edge');
      if (edge && !edge.hidden) edge.hidden = true;
      for (const el of rails) {
        if (!el) continue;
        if (el.inert) el.inert = false;
        if (el.hasAttribute('aria-hidden')) el.removeAttribute('aria-hidden');
      }
    };
    reset();
    if (container && !disarmedRailContainers.has(container)) {
      disarmedRailContainers.add(container);
      new MutationObserver(reset).observe(container, {
        attributes: true,
        attributeFilter: ['class'],
      });
    }
  }

  function observeHudBottom(hud, varName = '--obs-hud-bottom') {
    if (!hud) return;
    const update = () => {
      const rect = hud.getBoundingClientRect();
      if (rect.height > 0) {
        document.documentElement.style.setProperty(
          varName,
          Math.ceil(rect.bottom) + 'px',
        );
      }
    };
    update();
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(update).observe(hud);
    }
    window.addEventListener('resize', update, { passive: true });
    requestAnimationFrame(update);
  }

  function positionPopoverNearTrigger(popover, trigger, fallbackWidth = 232) {
    if (!popover || !trigger || popover.hidden) return;
    const rect = trigger.getBoundingClientRect();
    if (rect.width <= 0 && rect.height <= 0) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const popRect = popover.getBoundingClientRect();
    const w = popRect.width > 40 ? popRect.width : fallbackWidth;
    const h = popRect.height > 30 ? popRect.height : 260;
    const left = Math.max(12, Math.min(vw - w - 12, Math.round(rect.left)));
    const openUp = rect.bottom + 8 + Math.min(h, 240) > vh - 12 && rect.top > vh * 0.45;
    const top = openUp
      ? Math.max(12, Math.round(rect.top - h - 8))
      : Math.max(12, Math.min(vh - Math.min(h, vh - 24) - 12, Math.round(rect.bottom + 8)));
    popover.style.left = left + 'px';
    popover.style.top = top + 'px';
    popover.style.right = 'auto';
    popover.style.bottom = 'auto';
  }

  /* =========================================================================
     2B. APPLE LIQUID GLASS MAGNETIC FLOATING & SNAP DOCKING ENGINE
     ========================================================================= */
  const MagneticFloat = (() => {
    const MARGIN = 12;
    const EDGE_SNAP = 28;
    const CENTER_SNAP = 24;
    const PEER_SNAP = 20;
    const PEER_GAP = 8;
    const DRAG_THRESHOLD = 4;
    const INTERACTIVE_SEL =
      'button, a, input, select, textarea, summary, label, output, md-outlined-select, .md-choice-field, [role="button"], [role="option"], [contenteditable]';

    const items = [];
    const registered = new WeakMap();
    let snapGuide = null;
    let resizeBound = false;

    const isDesktop = () => window.matchMedia('(min-width: 761px)').matches;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

    function ensureGuide() {
      if (snapGuide && snapGuide.isConnected) return snapGuide;
      snapGuide = document.getElementById('obsSnapGuide');
      if (!snapGuide && document.body) {
        snapGuide = document.createElement('div');
        snapGuide.id = 'obsSnapGuide';
        snapGuide.setAttribute('aria-hidden', 'true');
        document.body.append(snapGuide);
      }
      return snapGuide;
    }

    function hideGuide() {
      if (snapGuide) snapGuide.dataset.visible = 'false';
    }

    function showGuide(x, y, w, h, radius) {
      const g = ensureGuide();
      if (!g) return;
      g.style.left = Math.round(x) + 'px';
      g.style.top = Math.round(y) + 'px';
      g.style.width = Math.round(w) + 'px';
      g.style.height = Math.round(h) + 'px';
      if (radius) g.style.borderRadius = radius;
      g.dataset.visible = 'true';
    }

    function syncGripTitle(grip) {
      const tip = tr(
        '拖动移动 · 靠近边缘自动吸附 · 双击归位',
        'Drag to move · Snaps to edges · Double-click to reset',
      );
      if (grip.title !== tip) grip.title = tip;
    }

    function ensureGrip(host, subtle, onReset) {
      if (!host) return null;
      let grip = host.querySelector(':scope > .obs-drag-grip');
      if (!grip) {
        grip = document.createElement('span');
        grip.className = subtle ? 'obs-drag-grip obs-drag-grip-subtle' : 'obs-drag-grip';
        grip.setAttribute('aria-hidden', 'true');
        grip.dataset.i18nSkip = '';
        host.prepend(grip);
      }
      syncGripTitle(grip);
      if (grip.dataset.obsBound !== '1') {
        grip.dataset.obsBound = '1';
        grip.addEventListener('dblclick', (e) => {
          e.preventDefault();
          e.stopPropagation();
          onReset();
        });
        document.addEventListener('skymotion:language', () => syncGripTitle(grip));
      }
      return grip;
    }

    function isVisibleEl(el) {
      if (!el || !el.isConnected || el.hidden) return false;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
      const r = el.getBoundingClientRect();
      return r.width > 20 && r.height > 16;
    }

    function computeSnap(entry, rawLeft, rawTop, w, h) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const maxLeft = Math.max(MARGIN, vw - w - MARGIN);
      const maxTop = Math.max(MARGIN, vh - h - MARGIN);
      const left = clamp(rawLeft, MARGIN, maxLeft);
      const top = clamp(rawTop, MARGIN, maxTop);

      const xTargets = [
        { pos: MARGIN, dist: EDGE_SNAP, anchor: 'left' },
        { pos: Math.round((vw - w) / 2), dist: CENTER_SNAP, anchor: 'center' },
        { pos: maxLeft, dist: EDGE_SNAP, anchor: 'right' },
      ];
      const yTargets = [
        { pos: MARGIN, dist: EDGE_SNAP, anchor: 'top' },
        { pos: Math.round((vh - h) / 2), dist: 18, anchor: 'middle' },
        { pos: maxTop, dist: EDGE_SNAP, anchor: 'bottom' },
      ];

      // Safe snap line right underneath Top HUD bar for non-HUD floating panels
      if (!entry.opts.isTopHud) {
        const hudVal = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--obs-hud-bottom')) || 0;
        const spaceHudVal = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--space-hud-bottom')) || 0;
        const safeHudTop = Math.max(hudVal, spaceHudVal);
        if (safeHudTop > 24 && safeHudTop + 8 < maxTop) {
          yTargets.push({ pos: Math.round(safeHudTop + 8), dist: EDGE_SNAP, anchor: 'hud-top' });
        }
      }

      // Peer-to-peer magnetic docking & alignment with other visible floating components
      for (const peerEntry of items) {
        const peer = peerEntry.el;
        if (peer === entry.el || peer.contains(entry.el) || entry.el.contains(peer) || !isVisibleEl(peer)) continue;
        const pr = peer.getBoundingClientRect();
        const vOverlap = top < pr.bottom - 2 && top + h > pr.top + 2;
        const hOverlap = left < pr.right - 2 && left + w > pr.left + 2;
        const vClose = Math.abs(top - pr.bottom) <= 36 || Math.abs(top + h - pr.top) <= 36;
        const hClose = Math.abs(left - pr.right) <= 36 || Math.abs(left + w - pr.left) <= 36;
        if (vOverlap && hClose) {
          if (pr.right + PEER_GAP <= maxLeft) {
            xTargets.push({ pos: Math.round(pr.right + PEER_GAP), dist: PEER_SNAP, anchor: null });
          }
          if (pr.left - w - PEER_GAP >= MARGIN) {
            xTargets.push({ pos: Math.round(pr.left - w - PEER_GAP), dist: PEER_SNAP, anchor: null });
          }
          yTargets.push({ pos: clamp(Math.round(pr.top), MARGIN, maxTop), dist: 16, anchor: null });
          yTargets.push({ pos: clamp(Math.round(pr.bottom - h), MARGIN, maxTop), dist: 16, anchor: null });
        }
        if (hOverlap && vClose) {
          if (pr.bottom + PEER_GAP <= maxTop) {
            yTargets.push({ pos: Math.round(pr.bottom + PEER_GAP), dist: PEER_SNAP, anchor: null });
          }
          if (pr.top - h - PEER_GAP >= MARGIN) {
            yTargets.push({ pos: Math.round(pr.top - h - PEER_GAP), dist: PEER_SNAP, anchor: null });
          }
          xTargets.push({ pos: clamp(Math.round(pr.left), MARGIN, maxLeft), dist: 16, anchor: null });
          xTargets.push({ pos: clamp(Math.round(pr.right - w), MARGIN, maxLeft), dist: 16, anchor: null });
        }
      }

      let bestX = null;
      for (const c of xTargets) {
        const d = Math.abs(left - c.pos);
        if (d <= c.dist && (!bestX || d < bestX.d)) bestX = { ...c, d };
      }
      let bestY = null;
      for (const c of yTargets) {
        const d = Math.abs(top - c.pos);
        if (d <= c.dist && (!bestY || d < bestY.d)) bestY = { ...c, d };
      }

      const snapLeft = bestX ? clamp(bestX.pos, MARGIN, maxLeft) : left;
      const snapTop = bestY ? clamp(bestY.pos, MARGIN, maxTop) : top;
      const engaged = !!(bestX || bestY);
      return {
        left,
        top,
        snapLeft,
        snapTop,
        engaged,
        anchorX: bestX?.anchor || null,
        anchorY: bestY?.anchor || null,
      };
    }

    function applyStateToDom(entry, st, animate = false) {
      const { el, opts } = entry;
      if (!st || !st.floated || !isDesktop()) {
        if (entry.slotEl) entry.slotEl.remove();
        entry.slotEl = null;
        delete el.dataset.obsFloated;
        delete el.dataset.obsSnapCorner;
        el.classList.remove('obs-float-snapping');
        el.style.removeProperty('--obs-float-left');
        el.style.removeProperty('--obs-float-top');
        opts.onUpdate?.(null, el);
        return;
      }

      if (opts.useFlexSlot && !entry.slotEl && el.parentElement) {
        const r = el.getBoundingClientRect();
        const slot = document.createElement('span');
        slot.className = 'obs-float-slot';
        slot.setAttribute('aria-hidden', 'true');
        slot.style.width = Math.max(40, Math.round(st.slotW || r.width)) + 'px';
        slot.style.height = Math.max(28, Math.round(st.slotH || r.height)) + 'px';
        el.parentElement.insertBefore(slot, el);
        entry.slotEl = slot;
      }

      el.classList.add('obs-floated-el');
      if (animate) {
        el.classList.add('obs-float-snapping');
        clearTimeout(entry.snapTimer);
        entry.snapTimer = setTimeout(() => el.classList.remove('obs-float-snapping'), 240);
      } else {
        el.classList.remove('obs-float-snapping');
      }

      el.dataset.obsFloated = 'true';
      el.style.setProperty('--obs-float-left', Math.round(st.left) + 'px');
      el.style.setProperty('--obs-float-top', Math.round(st.top) + 'px');
      const isRight = st.anchorX === 'right' || st.left + (st.w || 300) > window.innerWidth - 64;
      const isTop = st.anchorY === 'top' || st.anchorY === 'hud-top' || st.top < 110;
      if (isRight && isTop) el.dataset.obsSnapCorner = 'top-right';
      else delete el.dataset.obsSnapCorner;
      opts.onUpdate?.(st, el);
    }

    function reflowAll() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      for (const entry of items) {
        const key = entry.opts.groupKey ? entry.opts.groupKey() : 'default';
        const st = entry.states.get(key);
        if (!isDesktop()) {
          if (entry.el.dataset.obsFloated === 'true') {
            delete entry.el.dataset.obsFloated;
            entry.opts.onUpdate?.(null, entry.el);
          }
          continue;
        }
        if (!st?.floated) continue;
        const rect = entry.el.getBoundingClientRect();
        const w = rect.width > 20 ? rect.width : st.w || 280;
        const h = rect.height > 16 ? rect.height : st.h || 56;
        const maxLeft = Math.max(MARGIN, vw - w - MARGIN);
        const maxTop = Math.max(MARGIN, vh - h - MARGIN);

        if (st.anchorX === 'left') st.left = MARGIN;
        else if (st.anchorX === 'center') st.left = Math.round((vw - w) / 2);
        else if (st.anchorX === 'right') st.left = maxLeft;
        else if (typeof st.rx === 'number') st.left = Math.round(st.rx * maxLeft);
        st.left = clamp(st.left, MARGIN, maxLeft);

        if (st.anchorY === 'top') st.top = MARGIN;
        else if (st.anchorY === 'bottom') st.top = maxTop;
        else if (typeof st.ry === 'number') st.top = Math.round(st.ry * maxTop);
        st.top = clamp(st.top, MARGIN, maxTop);

        applyStateToDom(entry, st, false);
      }
    }

    function bindGlobalResize() {
      if (resizeBound) return;
      resizeBound = true;
      window.addEventListener('resize', reflowAll, { passive: true });
    }

    function register(el, opts = {}) {
      if (!el) return null;
      if (registered.has(el)) return registered.get(el);
      bindGlobalResize();

      const entry = {
        el,
        opts,
        states: new Map(),
        slotEl: null,
        snapTimer: null,
      };
      items.push(entry);

      const getKey = () => (opts.groupKey ? opts.groupKey() : 'default');
      const resetCurrent = () => {
        const key = getKey();
        entry.states.delete(key);
        applyStateToDom(entry, null, false);
      };

      const gripHost = opts.gripHost || el;
      ensureGrip(gripHost, !!opts.subtleGrip, resetCurrent);

      if (opts.handleSelector) {
        el.addEventListener('dblclick', (e) => {
          if (!isDesktop()) return;
          if (e.target.closest(INTERACTIVE_SEL)) return;
          if (e.target.closest(opts.handleSelector)) {
            e.preventDefault();
            resetCurrent();
          }
        });
      }

      el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 || !isDesktop()) return;
        if (opts.canDrag && !opts.canDrag()) return;

        const onGrip = !!e.target.closest('.obs-drag-grip') && el.contains(e.target.closest('.obs-drag-grip'));
        let onHandle = false;
        if (!onGrip && opts.handleSelector) {
          const hMatch = e.target.closest(opts.handleSelector);
          if (hMatch && el.contains(hMatch) && !e.target.closest(INTERACTIVE_SEL)) {
            onHandle = true;
          }
        }
        let onSurface = false;
        if (!onGrip && !onHandle && opts.allowSurfaceDrag) {
          if (!e.target.closest(INTERACTIVE_SEL)) {
            onSurface = true;
          }
        }
        if (!onGrip && !onHandle && !onSurface) return;

        // Prevent canvas behind floating toolbar (e.g. .sb-toolbar inside #plot) from starting camera/sheet close
        e.stopPropagation();

        const key = getKey();
        const prevState = entry.states.get(key) ? { ...entry.states.get(key) } : null;
        const startRect = el.getBoundingClientRect();
        if (startRect.width <= 0 || startRect.height <= 0) return;
        const startX = e.clientX;
        const startY = e.clientY;
        const borderRadius = getComputedStyle(el).borderRadius || '16px';
        const pid = e.pointerId;
        let moved = false;
        let latestSnap = null;

        const cleanup = () => {
          window.removeEventListener('pointermove', onMove, true);
          window.removeEventListener('pointerup', onUp, true);
          window.removeEventListener('pointercancel', onCancel, true);
          window.removeEventListener('keydown', onKey, true);
          delete el.dataset.obsDragging;
          delete el.dataset.obsMagnet;
          hideGuide();
        };

        const onMove = (ev) => {
          if (ev.pointerId !== pid) return;
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          if (!moved) {
            if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
            moved = true;
            try {
              el.setPointerCapture?.(pid);
            } catch {}
            if (opts.useFlexSlot && !entry.slotEl && el.parentElement) {
              const slot = document.createElement('span');
              slot.className = 'obs-float-slot';
              slot.setAttribute('aria-hidden', 'true');
              slot.style.width = Math.round(startRect.width) + 'px';
              slot.style.height = Math.round(startRect.height) + 'px';
              el.parentElement.insertBefore(slot, el);
              entry.slotEl = slot;
            }
            el.classList.add('obs-floated-el');
            el.classList.remove('obs-float-snapping');
            el.dataset.obsFloated = 'true';
            el.dataset.obsDragging = 'true';
          }
          ev.preventDefault();

          const curRect = el.getBoundingClientRect();
          const w = curRect.width || startRect.width;
          const h = curRect.height || startRect.height;
          latestSnap = computeSnap(entry, startRect.left + dx, startRect.top + dy, w, h);

          const liveLeft = latestSnap.engaged
            ? latestSnap.left + (latestSnap.snapLeft - latestSnap.left) * 0.62
            : latestSnap.left;
          const liveTop = latestSnap.engaged
            ? latestSnap.top + (latestSnap.snapTop - latestSnap.top) * 0.62
            : latestSnap.top;

          el.style.setProperty('--obs-float-left', Math.round(liveLeft) + 'px');
          el.style.setProperty('--obs-float-top', Math.round(liveTop) + 'px');
          if (latestSnap.engaged) {
            el.dataset.obsMagnet = 'true';
            showGuide(latestSnap.snapLeft, latestSnap.snapTop, w, h, borderRadius);
          } else {
            delete el.dataset.obsMagnet;
            hideGuide();
          }
        };

        const finishCommit = () => {
          if (!moved || !latestSnap) {
            cleanup();
            return;
          }
          const curRect = el.getBoundingClientRect();
          const w = curRect.width || startRect.width;
          const h = curRect.height || startRect.height;
          const maxLeft = Math.max(MARGIN, window.innerWidth - w - MARGIN);
          const maxTop = Math.max(MARGIN, window.innerHeight - h - MARGIN);
          const nextState = {
            floated: true,
            left: latestSnap.snapLeft,
            top: latestSnap.snapTop,
            w,
            h,
            slotW: prevState?.slotW || startRect.width,
            slotH: prevState?.slotH || startRect.height,
            anchorX: latestSnap.anchorX,
            anchorY: latestSnap.anchorY === 'hud-top' ? null : latestSnap.anchorY,
            rx: maxLeft > MARGIN ? (latestSnap.snapLeft - MARGIN) / (maxLeft - MARGIN) : 0,
            ry: maxTop > MARGIN ? (latestSnap.snapTop - MARGIN) / (maxTop - MARGIN) : 0,
          };
          entry.states.set(key, nextState);
          cleanup();
          applyStateToDom(entry, nextState, true);

          // Suppress accidental click right after dragging a pill
          const eatClick = (ce) => {
            ce.preventDefault();
            ce.stopImmediatePropagation();
          };
          window.addEventListener('click', eatClick, true);
          setTimeout(() => window.removeEventListener('click', eatClick, true), 60);
        };

        const onUp = (ev) => {
          if (ev.pointerId !== pid) return;
          finishCommit();
        };

        const onCancel = (ev) => {
          if (ev.pointerId !== pid) return;
          cleanup();
          if (moved) applyStateToDom(entry, prevState, true);
        };

        const onKey = (ke) => {
          if (ke.key === 'Escape' && moved) {
            ke.preventDefault();
            ke.stopImmediatePropagation();
            cleanup();
            applyStateToDom(entry, prevState, true);
          }
        };

        window.addEventListener('pointermove', onMove, { capture: true, passive: false });
        window.addEventListener('pointerup', onUp, true);
        window.addEventListener('pointercancel', onCancel, true);
        window.addEventListener('keydown', onKey, true);
      });

      const api = {
        syncGroup() {
          const key = getKey();
          const st = entry.states.get(key) || null;
          applyStateToDom(entry, st, false);
          return !!st?.floated;
        },
        isFloated() {
          const st = entry.states.get(getKey());
          return !!st?.floated && isDesktop();
        },
        reset: resetCurrent,
        ensureGrip: (host, subtle) => ensureGrip(host, subtle, resetCurrent),
      };
      registered.set(el, api);
      return api;
    }

    return { register, reflowAll, get: (el) => registered.get(el) };
  })();

  /* =========================================================================
     3. UNIFIED LAB — FULL-CANVAS FLOATING HUD OBSERVATORY
     ========================================================================= */
  function mountLab() {
    const shell = document.querySelector('.ui-shell');
    if (!shell || shell.dataset.m3LabReady === '1') return;
    const visual = shell.querySelector('.ui-visual');
    const rail = document.querySelector('.ui-parameters');
    const plot = shell.querySelector('.ui-plot');
    if (!visual || !rail || !plot) return;
    shell.dataset.m3LabReady = '1';
    document.body.classList.add('m3-lab-reboot', 'obs-hud-lab');
    clearCollapsedRail(shell, rail);

    // A. Build Floating Glass Top HUD Bar (3 clean zones over 100% full-bleed canvas)
    const hud = document.createElement('header');
    hud.className = 'obs-top-hud';
    hud.id = 'm3StageToolbar';

    const leftZone = document.createElement('div');
    leftZone.className = 'obs-hud-island obs-hud-left';
    leftZone.dataset.i18nSkip = '';
    const centerZone = document.createElement('div');
    centerZone.className = 'obs-hud-island obs-hud-center';
    const rightZone = document.createElement('div');
    rightZone.className = 'obs-hud-island obs-hud-right';
    rightZone.dataset.i18nSkip = '';

    // Brand Nav Popover Trigger
    const navTrigger = document.createElement('button');
    navTrigger.type = 'button';
    navTrigger.id = 'obsNavTrigger';
    navTrigger.className = 'obs-hud-brand-btn';
    navTrigger.setAttribute('aria-label', tr('导航与设置菜单', 'Navigation & settings'));
    navTrigger.innerHTML = `${ICONS.brand}`;
    navTrigger.onclick = () => {
      const nav = document.querySelector('nav.page-nav');
      if (nav) {
        nav.hidden = !nav.hidden;
        if (!nav.hidden) {
          closeSheet();
          positionPopoverNearTrigger(nav, navTrigger, 228);
        }
      }
    };
    leftZone.append(navTrigger);

    // Intent 1: Location & Date Pill (北京 ▾)
    const locTrigger = document.createElement('button');
    locTrigger.type = 'button';
    locTrigger.className = 'obs-hud-pill';
    locTrigger.dataset.sheetTrigger = 'location';
    locTrigger.title = tr('地点与日期', 'Location & Date');
    locTrigger.innerHTML = `<span id="obsLocText">北京</span>${ICONS.chevDown}`;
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
    perspGroup.className = 'md-connected-choice m3-stage-persp';
    perspGroup.setAttribute('role', 'group');
    perspGroup.setAttribute('aria-label', tr('天空视角', 'Sky perspective'));
    perspGroup.dataset.i18nSkip = '';

    const perspButtons = perspDefs.map(([view, zh, enLbl]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.m3Persp = view;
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

    // Intent 2: All Diagrams & Multi-Pane Trigger (⊞ 图解 ▾)
    const viewsTrigger = document.createElement('button');
    viewsTrigger.type = 'button';
    viewsTrigger.className = 'obs-hud-pill';
    viewsTrigger.dataset.sheetTrigger = 'views';
    viewsTrigger.dataset.i18nSkip = '';
    viewsTrigger.title = tr('全部图解与多图组合', 'All views & multi-pane');
    viewsTrigger.innerHTML = `${ICONS.grid}<span>${tr('图解', 'Views')}</span>${ICONS.chevDown}`;
    centerZone.append(viewsTrigger);

    // Right: Minimal Live Altitude Chip + Display/Layers Trigger + Icon-only Annotate
    const teleTrigger = document.createElement('button');
    teleTrigger.type = 'button';
    teleTrigger.className = 'obs-hud-pill obs-hud-telemetry';
    teleTrigger.dataset.sheetTrigger = 'telemetry';
    teleTrigger.title = tr('实时遥测与说明', 'Live telemetry & notes');
    teleTrigger.innerHTML = `<strong id="obsTeleAlt">73.5°</strong>`;
    rightZone.append(teleTrigger);

    // Intent 3: Display & Shadow Trace Trigger (图层 / 显示 ▾)
    const layersTrigger = document.createElement('button');
    layersTrigger.type = 'button';
    layersTrigger.className = 'obs-hud-pill';
    layersTrigger.dataset.sheetTrigger = 'layers';
    layersTrigger.title = tr('日影、影迹与显示图层', 'Shadow trace & display layers');
    layersTrigger.innerHTML = `${ICONS.layers}<span>${tr('显示', 'Layers')}</span>${ICONS.chevDown}`;
    rightZone.append(layersTrigger);

    // Adopt real Annotate button (.layout-launch) idempotently & race-free
    let adoptingLabCustom = false;
    const adoptCustomBtn = () => {
      if (adoptingLabCustom) return;
      const customBtn =
        document.querySelector('.layout-launch') ||
        document.querySelector('.customization-launch');
      if (!customBtn) return;
      adoptingLabCustom = true;
      try {
        const syncCustomTitle = () => {
          const txt = (customBtn.textContent || tr('图内标注', 'Annotate')).trim();
          if (customBtn.getAttribute('aria-label') !== txt) customBtn.setAttribute('aria-label', txt);
          if (customBtn.title !== txt) customBtn.title = txt;
        };
        if (
          !customBtn.classList.contains('obs-hud-pill') ||
          !customBtn.classList.contains('obs-hud-icon-btn') ||
          !customBtn.classList.contains('m3-stage-annotate-btn')
        ) {
          customBtn.classList.add('obs-hud-pill', 'obs-hud-icon-btn', 'm3-stage-annotate-btn');
        }
        if (customBtn.parentElement !== rightZone) {
          rightZone.append(customBtn);
        }
        if (customBtn.dataset.m3Adopted !== '1') {
          customBtn.dataset.m3Adopted = '1';
          new MutationObserver(syncCustomTitle).observe(customBtn, {
            characterData: true,
            childList: true,
            subtree: true,
          });
        }
        syncCustomTitle();
      } finally {
        adoptingLabCustom = false;
      }
    };
    adoptCustomBtn();
    new MutationObserver(adoptCustomBtn).observe(rightZone, { childList: true });
    new MutationObserver(adoptCustomBtn).observe(document.body, { childList: true });
    document.addEventListener('skymotion:header-ready', adoptCustomBtn);
    document.addEventListener('skymotion:language', adoptCustomBtn);
    document.addEventListener('skymotion:ready', adoptCustomBtn);

    hud.append(leftZone, centerZone, rightZone);
    document.body.append(hud);

    // B. Contextual Floating Glass Sheet Header inside .ui-parameters
    const sheetHeader = document.createElement('div');
    sheetHeader.className = 'obs-sheet-header';
    sheetHeader.dataset.i18nSkip = '';
    const sheetTitle = document.createElement('h3');
    sheetTitle.id = 'obsSheetTitle';
    const sheetClose = document.createElement('button');
    sheetClose.type = 'button';
    sheetClose.className = 'obs-sheet-close';
    sheetClose.setAttribute('aria-label', tr('关闭面板', 'Close panel'));
    sheetClose.innerHTML = ICONS.close;
    sheetClose.onclick = () => closeSheet();
    sheetHeader.append(sheetTitle, sheetClose);
    rail.prepend(sheetHeader);

    // Quick Single/Multi toggle bar placed cleanly at top of Views mode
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

    // Tag real sections inside .ui-parameters so each intent sheet shows ONLY what matters!
    const dateMenu = document.getElementById('conditionsMenu');
    const solarModelMenu = document.getElementById('modelMenu');
    const displayMenu = document.getElementById('displayMenu');
    const coordMenu = document.getElementById('coordinatesMenu');
    const shadowMenu = document.getElementById('shadowMenu');
    const solarOverlayBar = document.getElementById('solarOverlayBar');

    if (coordMenu) coordMenu.open = true;
    if (shadowMenu) shadowMenu.open = true;
    if (dateMenu) dateMenu.open = true;
    if (displayMenu) displayMenu.open = true;

    // Move solarOverlayBar (叠加月球视运动) right into displayMenu so layers sheet has ALL overlays together
    if (solarOverlayBar && displayMenu) {
      const mc = displayMenu.querySelector('.menu-content');
      if (mc && !mc.contains(solarOverlayBar)) mc.prepend(solarOverlayBar);
    }

    for (const sel of ['.context-view-switch', '.model-switch']) {
      const grp = document.querySelector(sel);
      if (grp) grp.classList.add('md-connected-choice');
    }

    // Helpful empty-state message when a diagram has no extra toggle/layer controls
    const obsLayersEmpty = document.createElement('div');
    obsLayersEmpty.className = 'obs-layers-empty';
    obsLayersEmpty.dataset.i18nSkip = '';
    obsLayersEmpty.hidden = true;
    rail.append(obsLayersEmpty);

    // Build Live Expressive Altitude Arc Telemetry Card (shown cleanly inside 'telemetry' sheet!)
    const altMetric = document.getElementById('altMetric');
    const altLabel = document.getElementById('altLabel');
    const azMetric = document.getElementById('azMetric');
    const dayMetric = document.getElementById('dayMetric');
    const shadowMetric = document.getElementById('shadowMetric');
    let syncTelemetry = () => {};
    if (altMetric && azMetric && dayMetric && shadowMetric && !document.getElementById('m3HeroGaugeCard')) {
      const oldReadout = altMetric.closest('.metrics, .readout-grid');
      const hero = document.createElement('section');
      hero.id = 'm3HeroGaugeCard';
      hero.className = 'm3-hero-gauge-card';
      hero.innerHTML = `
        <div class="m3-hero-top">
          <div class="m3-hero-main">
            <div class="m3-hero-label" id="m3HeroAltLabel"></div>
            <div class="m3-hero-value-host"></div>
          </div>
          <svg class="m3-hero-svg" width="84" height="50" viewBox="0 0 88 54" aria-hidden="true">
            <path d="M 8 46 A 36 36 0 0 1 80 46" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="5" stroke-linecap="round"/>
            <path id="m3GaugeArc" d="M 8 46 A 36 36 0 0 1 80 46" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-dasharray="113" stroke-dashoffset="20"/>
            <circle id="m3GaugeDot" cx="72" cy="18" r="4.5" fill="var(--design-sun)"/>
          </svg>
        </div>
        <div class="m3-hero-stats">
          <div class="m3-hero-stat"><span class="m3-hero-stat-lbl" data-src="azLabel"></span><div class="m3-hero-stat-val" data-slot="az"></div></div>
          <div class="m3-hero-stat"><span class="m3-hero-stat-lbl" data-src="durationLabel"></span><div class="m3-hero-stat-val" data-slot="day"></div></div>
          <div class="m3-hero-stat"><span class="m3-hero-stat-lbl" data-src="fourthLabel"></span><div class="m3-hero-stat-val" data-slot="shadow"></div></div>
        </div>`;
      sheetHeader.after(hero);
      hero.querySelector('.m3-hero-value-host').append(altMetric);
      hero.querySelector('[data-slot="az"]').append(azMetric);
      hero.querySelector('[data-slot="day"]').append(dayMetric);
      hero.querySelector('[data-slot="shadow"]').append(shadowMetric);
      if (oldReadout && oldReadout !== rail) oldReadout.classList.add('m3-readout-adopted');

      syncTelemetry = () => {
        const heroLbl = document.getElementById('m3HeroAltLabel');
        if (heroLbl && altLabel) heroLbl.textContent = altLabel.textContent;
        hero.querySelectorAll('.m3-hero-stat-lbl').forEach((el) => {
          const src = document.getElementById(el.dataset.src);
          if (src) el.textContent = src.textContent;
        });
        const altStr = (altMetric.textContent || '').trim();
        const tAlt = document.getElementById('obsTeleAlt');
        if (tAlt) tAlt.textContent = altStr || '—';

        const locSummary =
          document.querySelector('#conditionsMenu .menu-summary')?.textContent?.trim() ||
          document.getElementById('sceneSubtitle')?.textContent?.trim();
        const locTxt = document.getElementById('obsLocText');
        if (locTxt && locSummary) {
          const cityOnly = locSummary.split(/\s*[·•]\s*/)[0].trim();
          locTxt.textContent = cityOnly || locSummary;
        }

        const num = parseFloat(altStr.replace(/[^\d.-]/g, ''));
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
      syncTelemetry();
      for (const el of [altMetric, azMetric, shadowMetric, altLabel, document.querySelector('#conditionsMenu .menu-summary')]) {
        if (!el) continue;
        new MutationObserver(syncTelemetry).observe(el, {
          characterData: true,
          childList: true,
          subtree: true,
        });
      }
    }

    // Sheet Manager — opens clean floating glass sheet filtered to the clicked intent!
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

      // On mobile <= 760px, open the native dialog drawer cleanly if .ui-parameters is inside it
      const drawer = rail.closest('dialog.ui-parameter-drawer');
      if (drawer && !drawer.open) {
        document.getElementById('uiParametersButton')?.click();
      }

      // Sync real underlying rail tab (0=Views, 1=Controls, 2=Objects)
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

      clearCollapsedRail(shell, rail);
      document.body.dataset.obsSheet = mode;
      rail.dataset.obsSheet = mode;
      rail.classList.add('obs-sheet-open');
      const titlePair =
        mode === 'annotate' && document.body.classList.contains('scene-builder-active')
          ? ['搭建自己的实验', 'Scene Builder']
          : SHEET_TITLES[mode];
      sheetTitle.textContent = tr(titlePair[0], titlePair[1]);
      rail.scrollTop = 0;

      const manuallyFloated = railFloat?.syncGroup?.() || false;
      if (!manuallyFloated) {
        rail.style.left = '';
        rail.style.top = '';
        rail.style.right = '';
        rail.style.bottom = '';
        const trigIsland =
          mode === 'location'
            ? [leftZone, leftFloat]
            : mode === 'views'
              ? [centerZone, centerFloat]
              : [rightZone, rightFloat];
        if (trigIsland[1]?.isFloated?.()) {
          requestAnimationFrame(() =>
            positionPopoverNearTrigger(rail, trigIsland[0], mode === 'annotate' ? 344 : 312),
          );
        }
      }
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
      if (drawer?.open) document.getElementById('uiDrawerClose')?.click();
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

    // Click on canvas closes transient un-pinned menu popovers; pinned/annotate panels stay open
    plot.addEventListener('pointerdown', () => {
      if (activeSheet && activeSheet !== 'annotate' && !railFloat?.isFloated?.()) {
        closeSheet();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (
        e.key === 'Escape' &&
        !e.defaultPrevented &&
        activeSheet &&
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
      document.body.classList.toggle('m3-annotating', on);
      if (on) openSheet('annotate');
      else if (activeSheet === 'annotate') closeSheet();
      syncHud();
    });

    // C. Relocate Rise/Noon/Set shortcuts & Play Basis into sleek Single-Deck Floating Glass Time Dock
    const syncDockBasis = setupTimeDock();

    // D. Register Magnetic Floating & Snap Docking across Lab capsules & floating panels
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
      const multi = !!window.skyWorkspacePresentation?.active;
      if (multi) return false;
      const kind = plot.dataset.kind || '';
      if (kind === 'lunarOrbit') return true;
      const stageVisible = !!document.getElementById('stage') && !document.getElementById('stage').hidden;
      return stageVisible && (!kind || kind === 'skyPanel' || kind === 'skyTopPanel' || kind === 'skyHorizonPanel' || kind === 'skyObserverPanel');
    }

    let prevEdgeToEdge = null;
    let prevSkyView = null;
    let prevBodySb = document.body.classList.contains('scene-builder-active');
    let syncingHud = false;

    const syncObserverGroundTone = () => {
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

    const dayBadgeEl = document.getElementById('dayBadge');
    if (dayBadgeEl) {
      new MutationObserver(() => requestAnimationFrame(syncObserverGroundTone)).observe(dayBadgeEl, {
        characterData: true,
        childList: true,
        subtree: true,
      });
    }

    function syncHud() {
      if (syncingHud) return;
      syncingHud = true;
      try {
        const multi = !!window.skyWorkspacePresentation?.active;
        const edgeToEdge = isEdgeToEdgeStage();
        document.body.classList.toggle('obs-stage-padded', !edgeToEdge);
        syncDockBasis();

        let activeSkyView = 'orbit';
        perspButtons.forEach((b) => {
          const real = document.querySelector(`button[data-view="${b.dataset.m3Persp}"]`);
          const isRealActive = real?.getAttribute('aria-pressed') === 'true';
          if (isRealActive) activeSkyView = b.dataset.m3Persp;
          const on = !multi && isRealActive;
          b.setAttribute('aria-pressed', String(on));
          b.classList.toggle('active', on);
        });
        document.body.dataset.obsSkyView = activeSkyView;
        if (activeSkyView === 'observer') {
          requestAnimationFrame(syncObserverGroundTone);
        }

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
            if (activeSkyView === 'observer') requestAnimationFrame(syncObserverGroundTone);
          });
        }
      } finally {
        syncingHud = false;
      }
    }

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

    const viewTabs = document.querySelector('.view-tabs');
    if (viewTabs) {
      new MutationObserver(syncHud).observe(viewTabs, {
        attributes: true,
        subtree: true,
        attributeFilter: ['aria-pressed'],
      });
    }
    new MutationObserver(syncHud).observe(plot, {
      attributes: true,
      attributeFilter: ['data-kind'],
    });
    new MutationObserver(syncHud).observe(shell, {
      attributes: true,
      attributeFilter: ['class'],
    });
    const linkedScenes = document.querySelector('.ui-linked-scenes');
    if (linkedScenes) {
      new MutationObserver(syncHud).observe(linkedScenes, {
        attributes: true,
        attributeFilter: ['class'],
      });
    }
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
    document.addEventListener('skymotion:builder-open', () => {
      syncBuilderSheet(true);
    });
    new MutationObserver(() => {
      const curSb = document.body.classList.contains('scene-builder-active');
      if (curSb !== prevBodySb) {
        prevBodySb = curSb;
        syncBuilderSheet();
        syncHud();
      }
    }).observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    });
    const paramDrawer = document.getElementById('uiParameterDrawer');
    if (paramDrawer) {
      new MutationObserver(() => {
        if (paramDrawer.open && !activeSheet) {
          openSheet(
            document.body.classList.contains('scene-builder-active') ||
              rail.dataset.editorView === 'references'
              ? 'annotate'
              : rail.dataset.editorView === 'views'
                ? 'views'
                : 'location',
          );
        }
      }).observe(paramDrawer, {
        attributes: true,
        attributeFilter: ['open'],
      });
    }
  }

  function setupTimeDock() {
    const timeWb = document.getElementById('timeWorkbench');
    const wbTop = timeWb?.querySelector('.workbench-top');
    const wbClockPanel = document.getElementById('workbenchClockPanel');
    const wbMore = document.getElementById('workbenchMore');
    const basisSelect = document.getElementById('workbenchBasis');
    const syncDockBasis = () => {
      if (!timeWb) return;
      const mode = timeWb.dataset.basis === 'date' || basisSelect?.value === 'date' ? 'date' : 'clock';
      if (timeWb.dataset.obsBasis !== mode) timeWb.dataset.obsBasis = mode;
      document.body.classList.toggle('obs-observer-dock', timeWb.dataset.observer === 'true');
    };
    if (timeWb && wbTop && wbMore) {
      const basisField =
        basisSelect?.closest('label, .workbench-basis-row') ||
        basisSelect?.parentElement;
      const shortcuts = wbMore.querySelector('.workbench-events, .workbench-shortcuts, .ui-sundial-presets');
      if (basisField && !document.getElementById('m3BasisDockSlot')) {
        const slot = document.createElement('div');
        slot.id = 'm3BasisDockSlot';
        slot.className = 'm3-dock-basis';
        slot.append(basisField);
        wbTop.insertBefore(slot, wbTop.querySelector('.workbench-calendar'));
      }
      if (shortcuts && wbClockPanel && !wbClockPanel.contains(shortcuts)) {
        shortcuts.classList.add('m3-dock-shortcuts');
        const head = wbClockPanel.querySelector('.workbench-panel-head');
        if (head) head.prepend(shortcuts);
        else wbClockPanel.append(shortcuts);
      }

      if (basisSelect) {
        basisSelect.addEventListener('change', syncDockBasis);
        const basisHost = basisSelect.closest('.md-choice-field') || basisSelect.parentElement;
        if (basisHost) {
          basisHost.addEventListener('click', () => setTimeout(syncDockBasis, 30));
        }
      }
      new MutationObserver(syncDockBasis).observe(timeWb, {
        attributes: true,
        attributeFilter: ['data-basis', 'data-observer'],
      });
      syncDockBasis();

      // Add sleek Minimize/Expand toggle button to Time Dock for 100% pure cinema mode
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
    return syncDockBasis;
  }

  /* =========================================================================
     3B. DEDICATED SUNDIAL OBSERVATORY HUD (sundial.html)
     ========================================================================= */
  function mountSundial() {
    const shell = document.querySelector('.ui-shell');
    const visual = shell?.querySelector('.ui-visual');
    const rail = document.querySelector('.ui-parameters');
    const plot = shell?.querySelector('.ui-plot');
    if (!shell || !visual || !rail || !plot || shell.dataset.m3LabReady === '1') return;
    shell.dataset.m3LabReady = '1';
    document.body.classList.add('m3-lab-reboot', 'obs-hud-lab', 'obs-hud-sundial');
    clearCollapsedRail(shell, rail);

    // Tag the 4 accordion groups inside .ui-parameters for crisp intent sheets
    const secKeys = ['location', 'device', 'clocks', 'info'];
    const sections = [...rail.querySelectorAll(':scope > details.menu-section')];
    sections.forEach((sec, idx) => {
      sec.dataset.obsSundialSec = secKeys[idx] || 'info';
      sec.open = true;
    });

    const hud = document.createElement('header');
    hud.className = 'obs-top-hud';
    hud.id = 'm3StageToolbar';

    const leftZone = document.createElement('div');
    leftZone.className = 'obs-hud-island obs-hud-left';
    leftZone.dataset.i18nSkip = '';
    const centerZone = document.createElement('div');
    centerZone.className = 'obs-hud-island obs-hud-center';
    const rightZone = document.createElement('div');
    rightZone.className = 'obs-hud-island obs-hud-right';
    rightZone.dataset.i18nSkip = '';

    const navTrigger = document.createElement('button');
    navTrigger.type = 'button';
    navTrigger.id = 'obsNavTrigger';
    navTrigger.className = 'obs-hud-brand-btn';
    navTrigger.setAttribute('aria-label', tr('导航与设置菜单', 'Navigation & settings'));
    navTrigger.innerHTML = ICONS.brand;
    navTrigger.onclick = () => {
      const nav = document.querySelector('nav.page-nav');
      if (nav) {
        nav.hidden = !nav.hidden;
        if (!nav.hidden) {
          closeSheet();
          positionPopoverNearTrigger(nav, navTrigger, 228);
        }
      }
    };
    leftZone.append(navTrigger);

    const locTrigger = document.createElement('button');
    locTrigger.type = 'button';
    locTrigger.className = 'obs-hud-pill';
    locTrigger.dataset.sheetTrigger = 'location';
    locTrigger.title = tr('观测地点', 'Location');
    locTrigger.innerHTML = `<span id="obsLocText">北京</span>${ICONS.chevDown}`;
    leftZone.append(locTrigger);

    // Adopt real dial-type and view-mode segmented switches into Center HUD island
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

    // Relocate floating 3D camera controls above Time Dock
    const camTools = document.getElementById('sundialCameraTools');
    if (camTools && camTools.parentElement !== visual) {
      visual.append(camTools);
    }

    // Floating Sheet Header inside .ui-parameters
    const sheetHeader = document.createElement('div');
    sheetHeader.className = 'obs-sheet-header';
    sheetHeader.dataset.i18nSkip = '';
    const sheetTitle = document.createElement('h3');
    sheetTitle.id = 'obsSheetTitle';
    const sheetClose = document.createElement('button');
    sheetClose.type = 'button';
    sheetClose.className = 'obs-sheet-close';
    sheetClose.setAttribute('aria-label', tr('关闭面板', 'Close panel'));
    sheetClose.innerHTML = ICONS.close;
    sheetClose.onclick = () => closeSheet();
    sheetHeader.append(sheetTitle, sheetClose);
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
      if (locEl && optTxt) locEl.textContent = optTxt.split(/\s*[·•]\s*/)[0].trim() || optTxt;

      const activeKind = shell.dataset.sundialKind || 'horizontal';
      const isEq = activeKind === 'equatorial';
      const readEl = document.getElementById(isEq ? 'equatorialDialReading' : 'horizontalDialReading');
      const pillRead = document.getElementById('obsSundialRead');
      if (pillRead && readEl) pillRead.textContent = (readEl.textContent || '').trim() || '—';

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
      if (drawer && !drawer.open) document.getElementById('uiParametersButton')?.click();
      sections.forEach((sec) => {
        if (sec.dataset.obsSundialSec === mode || (mode === 'telemetry' && sec.dataset.obsSundialSec === 'clocks')) {
          sec.open = true;
        }
      });
      clearCollapsedRail(shell, rail);
      document.body.dataset.obsSheet = mode;
      rail.dataset.obsSheet = mode;
      rail.classList.add('obs-sheet-open');
      sheetTitle.textContent = tr(SHEET_TITLES[mode][0], SHEET_TITLES[mode][1]);
      rail.scrollTop = 0;

      const manuallyFloated = railFloat?.syncGroup?.() || false;
      if (!manuallyFloated) {
        rail.style.left = '';
        rail.style.top = '';
        rail.style.right = '';
        rail.style.bottom = '';
        const trigIsland = mode === 'location' ? [leftZone, leftFloat] : [rightZone, rightFloat];
        if (trigIsland[1]?.isFloated?.()) {
          requestAnimationFrame(() => positionPopoverNearTrigger(rail, trigIsland[0], 312));
        }
      }
      syncSundialHud();
    }

    function closeSheet() {
      activeSheet = null;
      delete document.body.dataset.obsSheet;
      delete rail.dataset.obsSheet;
      rail.classList.remove('obs-sheet-open');
      const drawer = rail.closest('dialog.ui-parameter-drawer');
      if (drawer?.open) document.getElementById('uiDrawerClose')?.click();
      syncSundialHud();
    }

    hud.querySelectorAll('[data-sheet-trigger]').forEach((btn) => {
      btn.onclick = () => openSheet(btn.dataset.sheetTrigger);
    });
    plot.addEventListener('pointerdown', () => {
      if (activeSheet && !railFloat?.isFloated?.()) closeSheet();
    });
    document.addEventListener('keydown', (e) => {
      if (
        e.key === 'Escape' &&
        !e.defaultPrevented &&
        activeSheet &&
        !document.querySelector('dialog[open]:not(.ui-parameter-drawer), [popover]:popover-open') &&
        ![...document.querySelectorAll('md-outlined-select')].some((s) => s.open)
      ) {
        closeSheet();
      }
    });
    document.getElementById('uiParameterDrawer')?.addEventListener('close', () => {
      if (activeSheet) closeSheet();
    });

    for (const id of ['horizontalDialReading', 'equatorialDialReading', 'place']) {
      const node = document.getElementById(id);
      if (node) {
        node.addEventListener('change', syncSundialHud);
        new MutationObserver(syncSundialHud).observe(node, {
          characterData: true,
          childList: true,
          subtree: true,
        });
      }
    }
    new MutationObserver(syncSundialHud).observe(shell, {
      attributes: true,
      attributeFilter: ['data-sundial-kind'],
    });
    hud.addEventListener('click', () => setTimeout(syncSundialHud, 20));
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
    if (!side || !viewbar || side.dataset.m3SpaceReady === '1') return;
    side.dataset.m3SpaceReady = '1';
    document.body.classList.add('m3-space-reboot', 'obs-hud-space');
    const spaceShell = document.querySelector('.space-shell');
    const initSidebarHost = document.querySelector('.space-sidebar-host');
    clearCollapsedRail(spaceShell, side, initSidebarHost);

    // Add Brand Nav trigger to floating viewbar left
    const navTrigger = document.createElement('button');
    navTrigger.type = 'button';
    navTrigger.id = 'obsNavTrigger';
    navTrigger.className = 'obs-hud-brand-btn';
    navTrigger.setAttribute('aria-label', tr('导航与设置菜单', 'Navigation & settings'));
    navTrigger.innerHTML = ICONS.brand;
    const positionSpaceNav = () => {
      const nav = document.querySelector('nav.page-nav');
      if (!nav || nav.hidden) return;
      positionPopoverNearTrigger(nav, navTrigger, 228);
    };
    const closeSpaceAnnotate = () => {
      if (window.SkyCustomization?.active) window.SkyCustomization.exit();
      const dt = document.getElementById('diagram-tool-panel');
      if (dt && !dt.hidden) {
        if (window.SkyDiagramTools?.leave) window.SkyDiagramTools.leave();
        else dt.querySelector('.dt-head > button:last-child')?.click();
      }
    };

    navTrigger.onclick = () => {
      const nav = document.querySelector('nav.page-nav');
      if (nav) {
        nav.hidden = !nav.hidden;
        if (!nav.hidden) {
          closeSpaceAnnotate();
          closeSpaceSheet();
          positionSpaceNav();
        }
      }
    };
    window.addEventListener('resize', positionSpaceNav, { passive: true });
    viewbar.prepend(navTrigger);

    // Organize side into 2 clean contextual panes: Bodies & Optics
    const bodiesPane = document.createElement('div');
    bodiesPane.className = 'm3-space-pane';
    bodiesPane.id = 'm3SpaceBodiesPane';

    const opticsPane = document.createElement('div');
    opticsPane.className = 'm3-space-pane';
    opticsPane.id = 'm3SpaceOpticsPane';
    opticsPane.hidden = true;

    const existingCards = [...side.children].filter((el) => !el.classList.contains('motion-menu-header'));
    existingCards.forEach((c) => bodiesPane.append(c));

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

    // Floating Glass Sheet Header inside .side
    const sheetHeader = document.createElement('div');
    sheetHeader.className = 'obs-sheet-header';
    sheetHeader.dataset.i18nSkip = '';
    const sheetTitle = document.createElement('h3');
    const sheetClose = document.createElement('button');
    sheetClose.type = 'button';
    sheetClose.className = 'obs-sheet-close';
    sheetClose.setAttribute('aria-label', tr('关闭面板', 'Close panel'));
    sheetClose.innerHTML = ICONS.close;
    sheetClose.onclick = () => closeSpaceSheet();
    sheetHeader.append(sheetTitle, sheetClose);
    side.prepend(sheetHeader, bodiesPane, opticsPane);

    // Add 2 clear intent pills to the floating viewbar: [🌍 地球 ▾] & [视角 ▾]
    const actions = viewbar.querySelector('.head-actions') || viewbar;
    const bodiesTrigger = document.createElement('button');
    bodiesTrigger.type = 'button';
    bodiesTrigger.id = 'm3SpaceTabBodies';
    bodiesTrigger.className = 'obs-hud-pill';
    bodiesTrigger.title = tr('天体与播放设置', 'Bodies & Playback');
    bodiesTrigger.innerHTML = `${ICONS.planet}<span id="obsSpaceBodyLbl">${tr('天体', 'Bodies')}</span>${ICONS.chevDown}`;

    const opticsTrigger = document.createElement('button');
    opticsTrigger.type = 'button';
    opticsTrigger.id = 'm3SpaceTabOptics';
    opticsTrigger.className = 'obs-hud-pill';
    opticsTrigger.title = tr('视角与深空图层', 'Camera & Deep Sky');
    opticsTrigger.innerHTML = `${ICONS.layers}<span id="obsSpaceOpticsLbl">${tr('视角', 'Camera')}</span>${ICONS.chevDown}`;

    actions.prepend(bodiesTrigger, opticsTrigger);

    const sidebarHost = document.querySelector('.space-sidebar-host');
    const spaceDrawer = document.getElementById('spaceDrawer');
    let activeSpaceSheet = null;

    // Adopt .layout-launch into floating viewbar idempotently & race-free
    let adoptingSpaceCustom = false;
    const adoptSpaceCustom = () => {
      if (adoptingSpaceCustom) return;
      const btn = document.querySelector('.layout-launch');
      if (!btn) return;
      adoptingSpaceCustom = true;
      try {
        const syncSpaceCustomTitle = () => {
          const txt = (btn.textContent || tr('图内标注', 'Annotate')).trim();
          if (btn.getAttribute('aria-label') !== txt) btn.setAttribute('aria-label', txt);
          if (btn.title !== txt) btn.title = txt;
          const pressed = btn.getAttribute('aria-pressed') === 'true';
          if (document.body.classList.contains('m3-annotating') !== pressed) {
            document.body.classList.toggle('m3-annotating', pressed);
          }
          if (pressed) {
            const nav = document.querySelector('nav.page-nav');
            if (nav) nav.hidden = true;
            if (activeSpaceSheet) closeSpaceSheet();
          }
        };
        if (
          !btn.classList.contains('obs-hud-pill') ||
          !btn.classList.contains('obs-hud-icon-btn') ||
          !btn.classList.contains('m3-stage-annotate-btn')
        ) {
          btn.classList.add('obs-hud-pill', 'obs-hud-icon-btn', 'm3-stage-annotate-btn');
        }
        if (btn.parentElement !== actions) {
          actions.append(btn);
        }
        if (btn.dataset.m3Adopted !== '1') {
          btn.dataset.m3Adopted = '1';
          new MutationObserver(syncSpaceCustomTitle).observe(btn, {
            attributes: true,
            attributeFilter: ['aria-pressed'],
            characterData: true,
            childList: true,
            subtree: true,
          });
        }
        syncSpaceCustomTitle();
      } finally {
        adoptingSpaceCustom = false;
      }
    };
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
    adoptSpaceCustom();
    watchSpaceDtPanel();
    new MutationObserver(adoptSpaceCustom).observe(actions, { childList: true });
    new MutationObserver(() => {
      adoptSpaceCustom();
      watchSpaceDtPanel();
    }).observe(document.body, { childList: true });
    document.addEventListener('skymotion:header-ready', adoptSpaceCustom);
    document.addEventListener('skymotion:language', adoptSpaceCustom);
    document.addEventListener('skymotion:ready', () => {
      adoptSpaceCustom();
      watchSpaceDtPanel();
    });
    document.addEventListener('skymotion:customization', () => {
      adoptSpaceCustom();
      watchSpaceDtPanel();
    });

    // Sync active planet label into the HUD pill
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
        const nextTitle = activeSpaceSheet === 'bodies'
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
      clearCollapsedRail(spaceShell, side, sidebarHost);
      const isBodies = which === 'bodies';
      bodiesPane.hidden = !isBodies;
      opticsPane.hidden = isBodies;
      sheetTitle.textContent = isBodies ? tr('天体与播放设置', 'Bodies & Playback') : tr('视角与深空图层', 'Camera & Deep Sky');
      if (inDrawer && spaceDrawer) {
        if (!spaceDrawer.open) {
          const spBtn = document.getElementById('spaceParameters');
          if (spBtn) spBtn.click();
          else spaceDrawer.showModal();
        }
      } else {
        sidebarHost?.classList.add('obs-sheet-open');
        const manuallyFloated = spaceSheetFloat?.syncGroup?.() || false;
        if (!manuallyFloated && sidebarHost) {
          sidebarHost.style.left = '';
          sidebarHost.style.top = '';
          sidebarHost.style.right = '';
          sidebarHost.style.bottom = '';
          if (viewbarFloat?.isFloated?.()) {
            const trigBtn = isBodies ? bodiesTrigger : opticsTrigger;
            requestAnimationFrame(() => positionPopoverNearTrigger(sidebarHost, trigBtn, 316));
          }
        }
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

    spaceDrawer?.addEventListener('close', () => {
      activeSpaceSheet = null;
      bodiesTrigger.classList.remove('is-open');
      opticsTrigger.classList.remove('is-open');
    });

    bodiesTrigger.onclick = () => openSpaceSheet('bodies');
    opticsTrigger.onclick = () => openSpaceSheet('optics');

    document.querySelector('.space-shell .stage')?.addEventListener('pointerdown', () => {
      if (activeSpaceSheet && !spaceSheetFloat?.isFloated?.()) closeSpaceSheet();
    });
    document.addEventListener('keydown', (e) => {
      if (
        e.key === 'Escape' &&
        !e.defaultPrevented &&
        activeSpaceSheet &&
        !document.querySelector('dialog[open]:not(#spaceDrawer), [popover]:popover-open') &&
        ![...document.querySelectorAll('md-outlined-select')].some((s) => s.open)
      ) {
        closeSpaceSheet();
      }
    });

    // Sync Play state on 3D Space #play
    const playBtn = document.getElementById('play');
    if (playBtn) {
      const syncSpPlay = () => {
        const next = String(
          playBtn.getAttribute('aria-pressed') === 'true' ||
          /暂停|Pause/i.test(playBtn.textContent || '')
        );
        if (playBtn.dataset.playing !== next) playBtn.dataset.playing = next;
      };
      syncSpPlay();
      new MutationObserver(syncSpPlay).observe(playBtn, {
        attributes: true,
        attributeFilter: ['aria-pressed'],
        childList: true,
        characterData: true,
        subtree: true,
      });
    }

    // Track live viewbar bottom for mobile clearance & register Magnetic Floating across 3D Space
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
      MagneticFloat.register(spTimeline, {
        allowSurfaceDrag: true,
      });
    }
    const spReadout = document.querySelector('.space-shell .stage .inspection-readout');
    if (spReadout) {
      MagneticFloat.register(spReadout, {
        subtleGrip: true,
        allowSurfaceDrag: true,
      });
    }

    // Trigger resize so WebGL canvas immediately fills 100% full viewport!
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
  window.addEventListener('load', () => setTimeout(boot, 80));
})();
