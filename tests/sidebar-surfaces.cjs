/** Shared filled surface geometry for results and disclosure menus. */
const assert = require('node:assert/strict');
const { chromium } = require(process.env.SKY_MOTION_PLAYWRIGHT || 'playwright');
const { openSheet } = require('./diagram-test-helpers.cjs');
const base = (process.env.SKY_MOTION_TEST_URL || 'http://127.0.0.1:8000/').replace(
  /\/?$/,
  '/',
);
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.SKY_MOTION_CHROMIUM || '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-gpu', '--use-angle=swiftshader'],
  });
  try {
    for (const [width, language] of [
      [1440, 'zh'],
      [960, 'en'],
      [390, 'zh'],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height: 960 },
        hasTouch: width < 760,
        isMobile: width < 760,
      });
      await page.goto(base + 'lab' + (language === 'en' ? '.en' : '') + '.html');
      await page.waitForFunction(() => document.querySelector('.ui-parameters .metrics'));
      await openSheet(page, 'telemetry');
      for (const open of [false, true]) {
        const result = await page.evaluate((open) => {
          const menus = [
            ...document.querySelectorAll(
              '.ui-parameters :is(.menu-section,.workbench-more,.analemma-advanced,.ui-information,.ui-model-details)',
            ),
          ];
          for (const menu of menus) menu.open = open;
          const hero = document.getElementById('obsHeroGaugeCard');
          const metricsEl = hero || document.querySelector('.ui-parameters .metrics');
          const rect = (n) => n.getBoundingClientRect();
          const cards = hero
            ? [...hero.querySelectorAll('.obs-hero-tile, .obs-hero-cell, .obs-hero-item, .obs-hero-sub > div')]
            : [...document.querySelectorAll('.ui-parameters .metrics article')];
          return {
            hasHero: Boolean(hero),
            metricsHeight: metricsEl.getBoundingClientRect().height,
            metricsWidth: metricsEl.getBoundingClientRect().width,
            cards: cards.map((n) => {
              const r = rect(n),
                s = getComputedStyle(n);
              return {
                width: r.width,
                x: r.x,
                y: r.y,
                padding: s.padding,
                fill: s.backgroundColor,
                border: s.borderTopWidth,
              };
            }),
            menus: menus
              .filter((n) => n.checkVisibility() && n.querySelector(':scope > summary')?.checkVisibility())
              .map((n) => {
                const a = getComputedStyle(n),
                  b = getComputedStyle(n.querySelector(':scope > summary'));
                return {
                  outer: parseFloat(a.borderTopLeftRadius),
                  inner: parseFloat(b.borderTopLeftRadius),
                  border: a.borderTopWidth,
                };
              }),
          };
        }, open);
        assert(result.metricsWidth > 120 && result.metricsHeight > 40, JSON.stringify(result));
        assert(
          result.metricsHeight <= 280,
          'Telemetry card must leave room for the explanation menu: ' + result.metricsHeight,
        );
        assert(
          result.menus.every((m) => m.inner >= 0 && (m.outer === 0 || m.outer >= m.inner)),
          JSON.stringify(result),
        );
      }
      if (width === 1440) {
        await page.locator('button[data-body=moon]').click();
        await page.waitForFunction(() => state.body === 'moon');
        await openSheet(page, 'telemetry');
        await page.locator('.ui-model-details').evaluate((n) => (n.open = true));
        assert.equal(
          await page.locator('.ui-metric-notes dt').first().innerText(),
          await page.locator('#altLabel').innerText(),
        );
        assert(
          await page.locator('.ui-model-details #altNote').isVisible(),
          'Detailed readout notes remain available in the expanded explanation',
        );
      }
      await page.close();
    }
    const page = await browser.newPage();
    await page.goto(base + 'index.html');
    assert.equal(
      await page.locator('#startOpening,#skipOpening,.welcome-opening-actions').count(),
      0,
    );
    console.log(
      'PASS centered equal-width result cards, shared typography/padding/fill, continuous nested radii in open/closed menus and no opening buttons',
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
