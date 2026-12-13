/** One content tree for the sky laboratory, related diagrams and annual observations. */
(() => {
  if (!document.body.hasAttribute('data-entry-view') || !uiWorkspace) return;
  const rail = uiWorkspace.rail;
  const menu = document.createElement('section');
  menu.id = 'workbenchViews';
  menu.className = 'workbench-views';
  menu.dataset.i18nSkip = '';
  menu.hidden = true;
  rail.append(menu);
  const english = () => (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const tr = (zh, en) => (english() ? en : zh);
  const linkedSettings = rail.querySelector('.ui-linked-settings');
  const tree = document.createElement('div');
  tree.className = 'workbench-view-tree';
  menu.append(tree);
  const entries = [];
  const catalog = window.SkySiteCatalog;
  const groups = catalog.groups.map(([zh, en], group) => [
    zh,
    en,
    catalog.views
      .filter((view) => view.group === group && !view.sidebarHidden)
      .map((view) => [view.id, ...(view.labels.sun || view.labels.moon)]),
    catalog.groupIds[group],
  ]);
  function allowedViewIds() {
    return new Set(
      catalog
        .availableViews(state.body, window.SkyCustomization?.active !== false)
        .map((view) => view.id),
    );
  }
  function select(id, { toggleOverview = false } = {}) {
    if (id === 'solarCompare') {
      const api = window.skyWorkspacePresentation;
      const target = toggleOverview && api.active ? api.activeView : 'solarCompare';
      if (target === 'solarCompare') api.openOverview();
      uiWorkspace.selectDiagram(target);
      return;
    }
    const layoutId = catalog.layoutId(id, state.body);
    if (!window.skyWorkspacePresentation?.selectView(layoutId)) {
      if (!allowedViewIds().has(id)) return;
      uiWorkspace.selectDiagram(id);
      return;
    }
    schedule();
  }
  for (const [zh, en, items, key] of groups) {
    const group = document.createElement('details');
    group.open = true;
    group.className = 'workbench-content-group menu-section';
    group.dataset.group = key;
    const summary = document.createElement('summary');
    group.append(summary);
    tree.append(group);
    if (key === 'compare' && linkedSettings) {
      linkedSettings.classList.add('workbench-setting-row');
      group.append(linkedSettings);
    }
    for (const [id, name, translation] of items) {
      const row = document.createElement('div');
      row.className = 'workbench-content-row';
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.workbenchView = id;
      button.dataset.diagram = id;
      button.onclick = () => select(id, { toggleOverview: true });
      row.append(button);
      const add = document.createElement('button');
      add.type = 'button';
      add.className = 'workbench-add-view';
      add.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
      add.onclick = () => {
        const api = window.skyWorkspacePresentation;
        const layoutId = catalog.layoutId(id, state.body);
        if (api.views.includes(layoutId) && uiWorkspace.selected === 'solarCompare')
          api.removeView(layoutId);
        else api.addView(layoutId);
        sync();
      };
      row.append(add);
      group.append(row);
      entries.push({ id, name, translation, button, add, row });
    }
    group.dataset.zh = zh;
    group.dataset.en = en;
  }
  // Relocate the original controls: one owner, one event path, no duplicate tabs.
  const viewpoints = document.querySelector('.view-tabs');
  const skyEntry = entries.find((entry) => entry.id === 'skyPanel');
  if (viewpoints && skyEntry) {
    skyEntry.row.after(viewpoints);
    viewpoints.classList.remove('md-connected-choice', 'motion-segments');
    viewpoints.classList.add('workbench-viewpoints');
    for(const button of [...viewpoints.querySelectorAll('button[data-view]')]) {
      const perspective=button.dataset.view,id=window.SkyPerspectives.ids[perspective];
      const row=document.createElement('div');row.className='workbench-content-row';row.dataset.skyPerspective=perspective;
      const add=skyEntry.add.cloneNode(true);add.dataset.addSkyView=id;
      add.onclick=()=>{const api=window.skyWorkspacePresentation;if(api.active&&api.views.includes(id))api.removeView(id);else api.addView(id);sync();};
      viewpoints.append(row);row.append(button,add);
      entries.push({id,perspective,name:button.textContent,translation:button.textContent,button,add,row});
    }
    viewpoints.addEventListener('click',event=>{if(event.target.closest('[data-view]')&&!window.skyWorkspacePresentation?.active)select('skyPanel');},true);
  }
  const layout = document.createElement('details');
  layout.className = 'workbench-layout-section menu-section';
  const summary = document.createElement('summary');
  layout.append(summary);
  const options = document.getElementById('workspaceOptions');
  if (window.skyWorkspacePresentation?.shareControl) layout.append(skyWorkspacePresentation.shareControl);
  if (options) layout.append(options);
  menu.append(layout);
  const annual = rail.querySelector('[data-for="analemmaPanel"]');
  const clockLink = document.createElement('label');
  clockLink.className = 'workbench-clock-link toggle-row';
  const follow = document.createElement('input');
  follow.type = 'checkbox';
  follow.setAttribute('role', 'switch');
  follow.id = 'analemmaFollowClock';
  follow.checked = uiWorkspace.analemmaClockLinked;
  follow.onchange = () => {
    stop();
    uiWorkspace.analemmaClockLinked = follow.checked;
    schedule();
  };
  const followText = document.createElement('span');
  const samplingClock = document.createElement('span');
  samplingClock.className = 'workbench-sampling-clock';
  uiWorkspace.cards.analemmaPanel
    .querySelector('.ui-diagram-card-head')
    .append(samplingClock);
  clockLink.append(followText, follow);
  annual?.prepend(clockLink);
  for (const id of ['analemmaClock', 'analemmaBasis']) {
    document.getElementById(id).addEventListener('change', () => {
      uiWorkspace.analemmaClockLinked = false;
      follow.checked = false;
    });
  }
  function sync() {
    const api = window.skyWorkspacePresentation;
    const editing = window.SkyCustomization?.active === true;
    const views = api?.views || [];
    const includedViews = new Set(api?.active ? views : []);
    const visible = api?.active ? api.visibleIds : new Set([uiWorkspace.selected]);
    syncSkyViewControls();

    for (const group of tree.children) {
      const title = group.querySelector('summary');
      uiViewText(title, tr(group.dataset.zh, group.dataset.en));
    }
    const allowedIds = allowedViewIds();
    for (const entry of entries) {
      uiViewHidden(entry.row, !allowedIds.has(entry.id));
      const label = catalog.label(entry.id, state.body);
      const name = entry.id === 'solarCompare' && api?.active
        ? tr('返回单图', 'Back to single view')
        : entry.perspective === 'orbit'
          ? tr('空间视图', 'Spatial view')
          : tr(...(label || [entry.name, entry.translation]));
      const layoutId = catalog.layoutId(entry.id, state.body);
      uiViewText(entry.button, name);
      uiViewAttribute(
        entry.button,
        'title',
        api?.active &&
          Object.hasOwn(uiWorkspace.cards, layoutId) &&
          !visible.has(layoutId)
          ? tr('在当前图位显示：', 'Show in the current pane: ') + name
          : tr('查看：', 'View: ') + name,
      );
      const selected = entry.perspective
        ? skyViewSelected(entry.perspective)
        : entry.id === 'solarCompare' ? !!api?.active : visible?.has(layoutId);
      entry.row.classList.toggle(
        'workbench-current-view',
        api?.active ? api.activeView === layoutId : Boolean(selected),
      );
      uiViewAttribute(entry.button, 'aria-pressed', String(!!selected));
      uiViewAttribute(
        entry.button,
        'aria-busy',
        String(entry.id === 'lunarOrbit' && !!uiWorkspace.pendingLunar),
      );
      const canEditLayout = editing || !!api?.active;
      uiViewHidden(entry.add, !canEditLayout || !Object.hasOwn(uiWorkspace.cards, layoutId));
      const included = includedViews.has(layoutId);
      uiViewAttribute(
        entry.add,
        'aria-label',
        tr(
          included ? '移除：' : '加入组合：',
          included ? 'Remove: ' : 'Add to layout: ',
        ) + name,
      );
      uiViewAttribute(entry.add, 'aria-pressed', String(!!included));
      const disabled = included ? views.length === 1 : api?.active && views.length >= 6;
      if (entry.add.disabled !== Boolean(disabled)) entry.add.disabled = Boolean(disabled);
    }
    for (const group of tree.children) {
      const setting = group.querySelector('.workbench-setting-row');
      uiViewHidden(
        group,
        ![...group.querySelectorAll('.workbench-content-row')].some(
          (row) => !row.hidden,
        ) &&
          (!setting || setting.hidden),
      );
    }
    uiViewText(summary, tr('排列、收藏与分享', 'Arrangement, saved layouts & sharing'));
    uiViewHidden(layout, false);
    const canEditLayout = editing || !!api?.active;
    if (!canEditLayout) uiViewHidden(options, true);
    else uiViewHidden(options, false);
    follow.checked = uiWorkspace.analemmaClockLinked;
    uiViewText(
      followText,
      tr(
        '跟随下方真太阳时（不含均时差的左右变化）',
        'Follow the apparent solar clock (removes equation-of-time motion)',
      ),
    );
    uiViewText(
      samplingClock,
      hhmm(state.analemmaClock) +
        ' · ' +
        tr(
          state.analemmaBasis === 'clock' ? '固定钟表时' : '固定真太阳时',
          state.analemmaBasis === 'clock'
            ? 'Fixed civil clock'
            : 'Fixed apparent solar time',
        ),
    );
    document.body.classList.toggle('workbench-editing', canEditLayout);
    window.SkyObserverExplanation?.sync();
  }
  window.SkyWorkbenchMenu = {
    sync,
    select,
    openLayout() {
      if (window.SkyDiagramTools?.selectSidebar('views') === false) return;
      layout.open = true;
      menu.hidden = false;
      options.hidden = !(window.SkyCustomization?.active || window.skyWorkspacePresentation?.active);
      const revealLayout = () => {
        const header = rail.querySelector('.obs-sheet-header, .motion-menu-header');
        rail.scrollTop +=
          layout.getBoundingClientRect().top -
          (header?.getBoundingClientRect().bottom || rail.getBoundingClientRect().top) -
          8;
      };
      requestAnimationFrame(() => {
        revealLayout();
        Promise.all(
          layout.getAnimations().map((animation) => animation.finished.catch(() => {})),
        ).then(revealLayout);
      });
      if (
        matchMedia('(max-width:760px)').matches &&
        !document.getElementById('uiParameterDrawer').open
      )
        uiWorkspace.openParameters?.();
    },
  };
  layout.addEventListener('toggle', () => {
    if (layout.open && options.hidden && window.SkyCustomization?.active)
      window.skyWorkspacePresentation.openOptions();
  });
  document.addEventListener('skymotion:language', sync);
  document.addEventListener('skymotion:customization', sync);
  document.addEventListener('DOMContentLoaded',()=>{
    const params=new URLSearchParams(location.search),targetId=params.get('control');
    if(params.get('edit')==='1')window.SkyCustomization?.enter();
    const body=params.get('body');if(['sun','moon'].includes(body))document.querySelector('.body-switch [data-body="'+body+'"]').click();
    if(params.get('edit')==='1'||body){const view=location.hash.slice(1);if(catalog.views.some(item=>item.id===view))select(view);}
    const sidebar=params.get('sidebar');if(['views','conditions'].includes(sidebar))window.SkyDiagramTools?.selectSidebar(sidebar);
    if(sidebar==='references')Promise.resolve(window.skyFirstFontsReady).then(()=>requestAnimationFrame(()=>window.SkyDiagramTools?.selectSidebar(sidebar))).catch(()=>{});
    if(targetId==='layout'){window.SkyWorkbenchMenu.openLayout();return;}
    const allowed=new Set(['conditionsMenu','coordinatesMenu','workbenchMore','modelMenu','displayMenu']);
    if(!allowed.has(targetId))return;
    window.SkyDiagramTools?.selectSidebar('conditions');
    const target=document.getElementById(targetId);if(!target)return;
    for(let node=target;node&&node!==rail;node=node.parentElement)if(node.tagName==='DETAILS')node.open=true;
    if(matchMedia('(max-width:760px)').matches&&!document.getElementById('uiParameterDrawer').open)uiWorkspace.openParameters?.();
    requestAnimationFrame(()=>{target.scrollIntoView({block:'nearest'});const focus=target.querySelector('summary,button,input:not(.md-choice-native)');focus?.focus({preventScroll:true});});
  },{once:true});
  // The existing tabs remain the routing mechanism; the sidebar is the sole visible catalog.
  uiWorkspace.tabs.classList.add('workbench-route-tabs');
  sync();
})();
