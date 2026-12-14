/** Menu collapse is structural; layout editing uses one progressively disclosed entry. */
const assert = require('node:assert/strict');
const { chromium } = require(process.env.SKY_MOTION_PLAYWRIGHT || 'playwright');
const base = (process.env.SKY_MOTION_TEST_URL || 'http://127.0.0.1:8999/').replace(/\/?$/, '/');
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.SKY_MOTION_CHROMIUM || '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-gpu', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  const { openSheet, closeSheet, selectDiagram, layoutAction, toggleCustomization } = require('./diagram-test-helpers.cjs');
  try {
    for (const route of ['lab.html', 'diagrams.en.html', 'analemma.html', 'space/index.en.html']) {
      const page = await browser.newPage({ viewport: { width: 1280, height: 960 } });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(base + route, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(
        () => window.SkyCustomization && !document.querySelector('.layout-launch').disabled,
      );
      const isObsLab = await page.evaluate(() => document.body.classList.contains('obs-hud-lab'));
      const isObsSpace = await page.evaluate(() => document.body.classList.contains('obs-hud-space'));
      await toggleCustomization(page);
      if (isObsLab) {
        for (const mode of ['annotate', 'location', 'annotate']) {
          await openSheet(page, mode);
          assert.equal(await page.evaluate(() => document.body.dataset.obsSheet), mode);
          await closeSheet(page);
          assert.equal(await page.evaluate(() => !document.body.dataset.obsSheet), true);
        }
      } else if (isObsSpace) {
        await page.evaluate(() => window.SkyObservatory?.openSheet?.('bodies'));
        await page.evaluate(() => window.SkyObservatory?.openSheet?.('optics'));
        await page.evaluate(() => window.SkyObservatory?.closeSheet?.());
      } else {
        const grip = page.locator('.motion-menu-grip');
        await grip.waitFor({ state: 'visible' });
        for (const section of ['references', 'conditions', 'references']) {
          await page.locator(`[data-rail-section="${section}"]`).click();
          assert(await grip.isVisible(), route + ': collapse survives sidebar changes');
          const position = await grip.boundingBox();
          await grip.evaluate((node) => (node.closest('aside, .side').scrollTop = 10000));
          const after = await grip.boundingBox();
          assert(
            Math.abs(position.y - after.y) < 2,
            route + ': collapse remains pinned when scrolling',
          );
          await grip.click();
          await page.waitForFunction(() => document.querySelector('.motion-rail-collapsed'));
          await page.locator('.motion-menu-edge').click();
          await page.waitForFunction(() => !document.querySelector('.motion-rail-collapsed'));
          assert(await grip.isVisible());
        }
      }
      if (route.startsWith('diagrams')) {
        await selectDiagram(page, 'solarCompare');
        await page.waitForFunction(() => skyWorkspacePresentation.active);
        await layoutAction(page, 'four');
        assert.equal(await page.locator('.ui-diagram-card:visible').count(), 4);
        await page.setViewportSize({ width: 390, height: 844 });
        await layoutAction(page, 'two');
        assert.equal(await page.evaluate(() => skyWorkspacePresentation.views.length), 2);
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
          false,
        );
      }
      await toggleCustomization(page);
      assert.deepEqual(errors, []);
      await page.close();
      console.log('PASS fixed collapse and compact menu: ' + route);
    }
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
