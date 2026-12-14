/* Use the same HUD and sheet navigation a person uses in v2 Observatory and legacy shells. */
const hasObservatoryLab = (page) =>
  page.evaluate(() => document.body.classList.contains('obs-hud-lab'));

exports.openSheet = async (page, mode) => {
  const current = await page.evaluate(() => document.body.dataset.obsSheet || '');
  if (current === mode) return;
  const modalOpen = await page.evaluate(() => !!document.getElementById('uiParameterDrawer')?.open);
  const trigger = page.locator(`[data-sheet-trigger="${mode}"]`).first();
  if (!modalOpen && (await trigger.count()) && (await trigger.isVisible())) {
    await trigger.click({ timeout: 2000 }).catch(() => {});
  }
  await page.evaluate((m) => {
    if (document.body.dataset.obsSheet !== m) window.SkyObservatory?.openSheet?.(m);
  }, mode);
  await page.waitForFunction((m) => document.body.dataset.obsSheet === m, mode);
  await page.evaluate(async () => {
    const d = document.getElementById('uiParameterDrawer');
    if (d?.open) await Promise.all(d.getAnimations().map((a) => a.finished.catch(() => {})));
  });
};

exports.closeSheet = async (page) => {
  const current = await page.evaluate(() => document.body.dataset.obsSheet || '');
  if (!current) return;
  const close = page.locator('.obs-sheet-close:visible').first();
  if (await close.count()) {
    await close.click({ timeout: 2000 }).catch(async () => {
      await page.evaluate(() => window.SkyObservatory?.closeSheet?.());
    });
  } else {
    await page.evaluate(() => window.SkyObservatory?.closeSheet?.());
  }
  await page.waitForFunction(() => !document.body.dataset.obsSheet);
};

exports.openSection = async (page, section) => {
  if (await hasObservatoryLab(page)) {
    const map = {
      views: 'views',
      references: 'annotate',
      annotate: 'annotate',
      layers: 'layers',
      conditions: 'location',
      location: 'location',
    };
    await exports.openSheet(page, map[section] || 'location');
    return;
  }
  const tab = page.locator(`[data-rail-section="${section}"]`);
  if (await tab.count()) {
    if (await page.evaluate(() => matchMedia('(max-width:760px)').matches))
      await exports.openDrawer(page);
    await tab.click();
  }
};

exports.selectDiagram = async (page, id) => {
  if (await hasObservatoryLab(page)) {
    if (id === 'skyPanel') {
      const rememberedView = await page.evaluate(() => state.view || 'orbit');
      const perspBtn = page.locator(`.obs-stage-persp button[data-obs-persp="${rememberedView}"]`);
      if ((await perspBtn.count()) && (await perspBtn.isVisible())) {
        await perspBtn.click();
        await exports.closeSheet(page);
        await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        return;
      }
    }
    await exports.openSheet(page, 'views');
    const rememberedView = id === 'skyPanel' ? await page.evaluate(() => state.view) : null;
    const entry =
      id === 'skyPanel'
        ? page.locator(`.workbench-viewpoints button[data-view=${JSON.stringify(rememberedView)}]`)
        : page.locator(`[data-diagram="${id}"]`);
    await entry.evaluate((node) => {
      const group = node.closest('details');
      if (group) group.open = true;
    });
    const alreadySelected = await page.evaluate(
      (targetId) =>
        typeof uiWorkspace !== 'undefined' &&
        uiWorkspace?.selected === targetId &&
        (targetId === 'solarCompare'
          ? !!window.skyWorkspacePresentation?.active
          : !window.skyWorkspacePresentation?.active) &&
        (targetId !== 'sceneBuilder' || document.body.classList.contains('scene-builder-active')),
      id,
    );
    if (!alreadySelected) {
      await entry.waitFor({ state: 'visible' });
      await entry.click();
    }
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    if (id === 'sceneBuilder' && (await page.evaluate(() => innerWidth > 760))) {
      await exports.openSheet(page, 'annotate');
    } else {
      await exports.closeSheet(page);
    }
    return;
  }
  const viewTab = page.locator('[data-rail-section="views"]');
  if (await viewTab.count()) {
    if (await page.evaluate(() => matchMedia('(max-width:760px)').matches))
      await exports.openDrawer(page);
    await viewTab.click();
    const rememberedView =
      id === 'skyPanel' ? await page.evaluate(() => state.view) : null;
    const entry =
      id === 'skyPanel'
        ? page.locator(
            `.workbench-viewpoints button[data-view=${JSON.stringify(rememberedView)}]`,
          )
        : page.locator(`[data-diagram="${id}"]`);
    await entry.evaluate((node) => {
      const group = node.closest('details');
      if (group) group.open = true;
    });
    if (id !== 'solarCompare' || !(await page.evaluate(() => window.skyWorkspacePresentation?.active)))
      await entry.click();
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
    if (await page.locator('#uiParameterDrawer').evaluate((node) => node.open))
      await page.locator('#uiDrawerClose').click();
    await page.waitForFunction(() => !document.getElementById('uiParameterDrawer').open);
  } else await page.locator(`[data-diagram="${id}"]`).click();
};

exports.openWorkbench = async (page) => {
  if (await page.evaluate(() => window.SkyCustomization?.active === false))
    await page.locator('.layout-launch').click();
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
  if (await hasObservatoryLab(page)) {
    if (!(await page.locator('.dt-panel').isVisible())) {
      if ((await page.evaluate(() => document.body.dataset.obsSheet)) === 'annotate') {
        await exports.closeSheet(page);
      }
      await exports.openSheet(page, 'annotate');
    }
    if (await page.locator('.dt-panel').isVisible()) return;
  }
  if (await page.evaluate(() => document.body.classList.contains('obs-hud-space'))) {
    if (!(await page.locator('.dt-panel').isVisible())) {
      await page.evaluate(() => {
        window.SkyObservatory?.closeSheet?.();
        if (window.SkyDiagramTools?.openObjects) window.SkyDiagramTools.openObjects();
        else window.SkyDiagramTools?.selectSidebar?.('references', { open: true });
      });
    }
    if (await page.locator('.dt-panel').isVisible()) return;
  }
  const references = page.locator('[data-rail-section="references"]');
  if ((await page.locator('#workbenchViews').count()) && (await references.isVisible())) {
    if (await page.evaluate(() => matchMedia('(max-width:760px)').matches))
      await exports.openDrawer(page);
    await references.click();
    if (await page.locator('.dt-panel').isVisible()) return;
  }
  const source = await page.locator('.dt-panel').getAttribute('data-canvas');
  if (
    !(await page.locator('.dt-panel').isVisible()) ||
    (source && !(await page.locator('#' + source).isVisible()))
  ) {
    const launch = page.locator('.diagram-tool-launch:visible').first();
    if (await launch.count()) {
      await launch.click({ timeout: 3000 }).catch(async () => {
        await page.evaluate(() => window.SkyDiagramTools?.openObjects?.());
      });
    } else {
      await page.evaluate(() => window.SkyDiagramTools?.openObjects?.());
    }
  }
};

exports.addTool = async (page, type) => {
  await exports.openWorkbench(page);
  const fold = page.locator('.dt-collapse');
  if ((await fold.count()) && (await fold.isVisible()) && (await fold.getAttribute('aria-expanded')) === 'false')
    await fold.click();
  if (
    (await page.locator('[data-dt-view=library]').getAttribute('aria-current')) !== 'page'
  )
    await page.locator('[data-dt-view=library]').click();
  await page.locator('.dt-advanced').evaluate((node) => (node.open = true));
  if (type === 'build') await page.locator('[data-build-kind=rod]').click();
  else await page.locator(`[data-tool-type="${type}"]`).click();
};

exports.enterCustomization = async (page) => {
  if (!(await page.locator('.layout-launch').count())) return;
  await page.waitForFunction(() => !!window.SkyCustomization);
  if (await page.evaluate(() => SkyCustomization.active)) return;
  const selected = await page.evaluate(() =>
    typeof uiWorkspace === 'undefined' || !uiWorkspace
      ? null
      : window.SkySiteCatalog.availableViews(state.body).some(
            (view) => view.editing && view.id === location.hash.slice(1),
          )
        ? location.hash.slice(1)
        : uiWorkspace.selected,
  );
  await page.locator('.layout-launch').click();
  await page.waitForTimeout(60);
  if (await hasObservatoryLab(page)) {
    await exports.closeSheet(page);
  } else if (await page.locator('.dt-panel').isVisible()) {
    await page.locator('.dt-head button').last().click();
  }
  if (!selected) return;
  const tab = page.locator(`[data-diagram="${selected}"]`);
  if (await tab.count()) {
    await exports.selectDiagram(page, selected);
    await page.waitForFunction(
      (selected) =>
        uiWorkspace.selected === selected &&
        (selected === 'solarCompare'
          ? skyWorkspacePresentation.active
          : !skyWorkspacePresentation.active),
      selected,
    );
  }
};

exports.objectAction = async (page, name) => {
  if (!(await page.locator('#dt-object-menu').isVisible())) {
    const tab = page.locator('[data-dt-view=objects]');
    if (await tab.isVisible()) await tab.click();
    if (await page.locator('.dt-back-list').isVisible())
      await page.locator('.dt-back-list').click();
    await page.locator('.dt-more').click();
  }
  await page
    .getByRole('menuitem', {
      name:
        name === '保存' ? '保存本图对象' : name === 'Save' ? 'Save plot objects' : name,
      exact: true,
    })
    .click();
};

exports.builderAction = async (page, kind) => {
  const selected = page
    .locator('.sb-object[aria-pressed=true]')
    .locator('..')
    .locator('.sb-row-more');
  await selected.click();
  const en = await page.evaluate(() => document.documentElement.lang === 'en');
  await page
    .getByRole('menuitem', {
      name: kind === 'copy' ? (en ? 'Duplicate' : '复制') : en ? 'Delete' : '删除',
      exact: true,
    })
    .click();
};

/* Secondary layout actions live in the existing Layout & saved views panel. */
exports.layoutAction = async (page, word) => {
  if (await hasObservatoryLab(page)) {
    const sheetWasOpen = await page.evaluate(() => document.body.dataset.obsSheet || '');
    await exports.openSheet(page, 'views');
    const layoutSec = page.locator('details.workbench-layout-section');
    if (await layoutSec.count()) {
      await layoutSec.evaluate((node) => {
        node.open = true;
      });
    }
    const target =
      word === 'add'
        ? page.locator('.workbench-add-view[aria-pressed="false"]:visible').first()
        : page.locator(`#workspaceOptions [data-word="${word}"]`);
    if (!(await target.isVisible())) {
      const trigger = page.locator('[data-word="options"]');
      if ((await trigger.count()) && (await trigger.isVisible())) {
        const wasOpen = (await trigger.getAttribute('aria-expanded')) === 'true';
        if (!wasOpen) await trigger.click();
      }
    }
    await target.evaluate((node) => node.scrollIntoView({ block: 'center' }));
    await target.click();
    if (!sheetWasOpen) await exports.closeSheet(page);
    return;
  }
  const drawerWasOpen = await page
    .locator('#uiParameterDrawer')
    .evaluate((node) => node.open);
  const trigger = page.locator('[data-word="options"]');
  const wasOpen = (await trigger.getAttribute('aria-expanded')) === 'true';
  if (!wasOpen) await trigger.click();
  const target =
    word === 'add'
      ? page.locator('.workbench-add-view[aria-pressed="false"]:visible').first()
      : page.locator(`#workspaceOptions [data-word="${word}"]`);
  await target.click();
  if (!wasOpen) await page.keyboard.press('Escape');
  if (
    !drawerWasOpen &&
    (await page.locator('#uiParameterDrawer').evaluate((node) => node.open))
  ) {
    await page.locator('#uiDrawerClose').click();
    await page.waitForFunction(() => !document.getElementById('uiParameterDrawer').open);
  }
};

exports.openLibrary = async (page) => {
  if (!(await page.locator('[data-dt-view=library]').isVisible()))
    await exports.openWorkbench(page);
  const library = page.locator('[data-dt-view=library]');
  if ((await library.getAttribute('aria-current')) !== 'page') await library.click();
  await page.locator('.dt-library').waitFor({ state: 'visible' });
  const tools = page.locator('.dt-advanced');
  if (!(await tools.evaluate((node) => node.open)))
    await tools.locator('summary').click();
  await tools.locator('[data-tool-type]').first().waitFor({ state: 'visible' });
};

exports.closeDrawer = async (page) => {
  if (await hasObservatoryLab(page)) {
    await exports.closeSheet(page);
  }
  const drawer = page.locator('#uiParameterDrawer');
  if ((await drawer.count()) && (await drawer.evaluate((node) => node.open))) {
    const closeBtn = page.locator('#uiDrawerClose:visible');
    if (await closeBtn.count()) await closeBtn.click();
    else await drawer.evaluate((node) => node.close());
    await page.waitForFunction(() => !document.getElementById('uiParameterDrawer').open);
  }
};

exports.toggleCustomization = async (page) => {
  await exports.closeDrawer(page);
  await page.locator('.layout-launch').click();
};

exports.openDrawer = async (page) => {
  if (await hasObservatoryLab(page)) {
    await exports.openSheet(page, 'location');
    return;
  }
  await page.locator('#uiParameterDrawer').evaluate(async (node) => {
    await Promise.all(
      node.getAnimations().map((animation) => animation.finished.catch(() => {})),
    );
  });
  if (!(await page.locator('#uiParameterDrawer').evaluate((node) => node.open)))
    await page.locator('#uiParametersButton').click();
  await page.waitForFunction(() => {
    const node = document.getElementById('uiParameterDrawer');
    return (
      node.open &&
      node.getBoundingClientRect().left >= -1 &&
      node.getAnimations().every((animation) => animation.playState !== 'running')
    );
  });
};

exports.selectViewpoint = async (page, view) => {
  if (await hasObservatoryLab(page)) {
    const hudBtn = page.locator(`.obs-stage-persp button[data-obs-persp="${view}"]`);
    if ((await hudBtn.count()) && (await hudBtn.isVisible())) {
      await hudBtn.click();
      return;
    }
    await exports.openSheet(page, 'views');
    const viewpoints = page.locator('.workbench-viewpoints');
    await viewpoints.evaluate((node) => {
      const d = node.closest('details');
      if (d) d.open = true;
    });
    await viewpoints.locator(`[data-view="${view}"]`).click();
    await exports.closeSheet(page);
    return;
  }
  const viewpoints = page.locator('.workbench-viewpoints');
  if (!(await viewpoints.count())) {
    await page.locator(`[data-view="${view}"]`).click();
    return;
  }
  const previous = await page
    .locator('[data-rail-section][aria-selected=true]')
    .getAttribute('data-rail-section');
  if (await page.evaluate(() => matchMedia('(max-width:760px)').matches))
    await exports.openDrawer(page);
  await page.locator('[data-rail-section=views]').click();
  await viewpoints.evaluate((node) => {
    node.closest('details').open = true;
  });
  await viewpoints.locator(`[data-view="${view}"]`).click();
  if (previous && previous !== 'views')
    await page.locator(`[data-rail-section="${previous}"]`).click();
  await exports.closeDrawer(page);
};
