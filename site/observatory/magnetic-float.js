/**
 * SkyMotion Observatory — Apple Liquid Glass Magnetic Floating & Snap Docking Engine.
 * Provides drag-to-float, viewport edge/center magnetic snapping, peer-to-peer alignment
 * docking, dashed Liquid Glass snap-target preview, Escape cancel, and double-click reset.
 */
(() => {
  'use strict';

  const en = () => (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const tr = (zh, english) => (en() ? english : zh);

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

  const MARGIN = 12;
  const EDGE_SNAP = 28;
  const CENTER_SNAP = 24;
  const PEER_SNAP = 20;
  const PEER_GAP = 8;
  const DRAG_THRESHOLD = 8;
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

  let languageBound = false;
  function bindGlobalLanguage() {
    if (languageBound) return;
    languageBound = true;
    document.addEventListener('skymotion:language', () => {
      for (const entry of items) {
        for (const grip of entry.grips) syncGripTitle(grip);
      }
    });
  }

  function ensureGrip(host, subtle, onReset, entry) {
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
    entry?.grips.add(grip);
    if (grip.dataset.obsBound !== '1') {
      grip.dataset.obsBound = '1';
      grip.addEventListener('dblclick', (e) => {
        e.preventDefault();
        e.stopPropagation();
        onReset();
      });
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

    if (!entry.opts.isTopHud) {
      const hudVal = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--obs-hud-bottom')) || 0;
      const spaceHudVal = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--space-hud-bottom')) || 0;
      const safeHudTop = Math.max(hudVal, spaceHudVal);
      if (safeHudTop > 24 && safeHudTop + 8 < maxTop) {
        yTargets.push({ pos: Math.round(safeHudTop + 8), dist: EDGE_SNAP, anchor: 'hud-top' });
      }
    }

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
      entry.snapTimer = setTimeout(() => el.classList.remove('obs-float-snapping'), 340);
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

  function registerMagneticFloat(el, opts = {}) {
    if (!el) return null;
    if (registered.has(el)) return registered.get(el);
    bindGlobalResize();
    bindGlobalLanguage();

    const entry = {
      el,
      opts,
      states: new Map(),
      grips: new Set(),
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
    ensureGrip(gripHost, !!opts.subtleGrip, resetCurrent, entry);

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
      let dragW = startRect.width;
      let dragH = startRect.height;

      const cleanup = () => {
        window.removeEventListener('pointermove', onMove, true);
        window.removeEventListener('pointerup', onUp, true);
        window.removeEventListener('pointercancel', onCancel, true);
        window.removeEventListener('keydown', onKey, true);
        window.removeEventListener('blur', onBlur);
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
          // Pin coordinates BEFORE enabling fixed floated positioning to prevent any (0,0) jump.
          el.style.setProperty('--obs-float-left', Math.round(startRect.left) + 'px');
          el.style.setProperty('--obs-float-top', Math.round(startRect.top) + 'px');
          el.classList.add('obs-floated-el');
          el.classList.remove('obs-float-snapping');
          el.dataset.obsFloated = 'true';
          el.dataset.obsDragging = 'true';
          const floatedRect = el.getBoundingClientRect();
          dragW = floatedRect.width || startRect.width;
          dragH = floatedRect.height || startRect.height;
        }
        ev.preventDefault();

        latestSnap = computeSnap(entry, startRect.left + dx, startRect.top + dy, dragW, dragH);

        // Follow pointer 1:1 smoothly during drag; glide into magnetic snap target on release.
        el.style.setProperty('--obs-float-left', Math.round(latestSnap.left) + 'px');
        el.style.setProperty('--obs-float-top', Math.round(latestSnap.top) + 'px');
        if (latestSnap.engaged) {
          el.dataset.obsMagnet = 'true';
          showGuide(latestSnap.snapLeft, latestSnap.snapTop, dragW, dragH, borderRadius);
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

      const onBlur = () => {
        cleanup();
        if (moved) applyStateToDom(entry, prevState, true);
      };

      window.addEventListener('pointermove', onMove, { capture: true, passive: false });
      window.addEventListener('pointerup', onUp, true);
      window.addEventListener('pointercancel', onCancel, true);
      window.addEventListener('keydown', onKey, true);
      window.addEventListener('blur', onBlur);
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
      ensureGrip: (host, subtle) => ensureGrip(host, subtle, resetCurrent, entry),
    };
    registered.set(el, api);
    return api;
  }

  window.skyPositionPopoverNearTrigger = positionPopoverNearTrigger;
  window.SkyMagneticFloat = {
    register: registerMagneticFloat,
    reflowAll,
    get: (el) => registered.get(el),
  };
})();
