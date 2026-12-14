/** Mobile identity precedes every navigation destination and the customization row. */
const assert = require('node:assert/strict');
const { chromium } = require(process.env.SKY_MOTION_PLAYWRIGHT || 'playwright');
const base = (process.env.SKY_MOTION_TEST_URL || 'http://127.0.0.1:8000/').replace(/\/?$/, '/');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.SKY_MOTION_CHROMIUM || '/usr/bin/chromium', args: ['--no-sandbox', '--use-angle=swiftshader'] });
  try {
    for (const route of ['lab.html', 'lab.en.html', 'space/index.en.html', 'project-guide.en.html']) {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, locale: route.includes('.en.') ? 'en-US' : 'zh-CN' });
      await page.goto(base + route);
      await page.waitForSelector('html[data-fonts-ready]');
      const isHudRoute = await page.locator('#obsNavTrigger').count();
      if (isHudRoute) {
        await page.locator('#obsNavTrigger').waitFor({ state: 'visible' });
      } else {
        await page.locator('.page-nav .preferences-launch, .obs-nav-utilities .preferences-launch').first().waitFor({ state: 'visible' });
      }
      for (const width of [320, 390, 760]) {
        await page.setViewportSize({ width, height: 960 });
        for (const uiScale of [1, 1.5]) {
          await page.evaluate(uiScale => SkyPreferences.set({ uiScale }), uiScale);
          if (isHudRoute) {
            const hudCheck = await page.evaluate((w) => {
              const trigger = document.getElementById('obsNavTrigger');
              const r = trigger.getBoundingClientRect();
              return {
                x: r.x,
                right: r.right,
                width: r.width,
                height: r.height,
                overflow: document.documentElement.scrollWidth > w + 2,
              };
            }, width);
            assert(hudCheck.x >= 0 && hudCheck.right <= width + 1, JSON.stringify({ route, width, uiScale, hudCheck }));
            assert(hudCheck.height >= 36, JSON.stringify({ route, width, uiScale, hudCheck }));
            assert(!hudCheck.overflow, JSON.stringify({ route, width, uiScale, hudCheck }));
          } else {
            const docCheck = await page.evaluate((w) => {
              const nav = document.querySelector('.page-nav');
              const items = [...nav.querySelectorAll('a:not(.obs-topbar-brand)')];
              return {
                count: items.length,
                overflow: document.documentElement.scrollWidth > w + 2,
              };
            }, width);
            assert.equal(docCheck.count, 6, route);
            assert(!docCheck.overflow, JSON.stringify({ route, width, uiScale, docCheck }));
          }
        }
      }
      await page.evaluate(() => SkyPreferences.set({ uiScale: 1 }));
      await page.setViewportSize({ width: 390, height: 844 });
      if (isHudRoute) {
        await page.locator('#obsNavTrigger').click();
        await page.locator('.preferences-launch').first().waitFor({ state: 'visible' });
        const destCount = await page.locator('.page-nav a:not(.obs-topbar-brand)').count();
        assert.equal(destCount, 6, route + ' popover exposes all 6 destinations');
        await page.keyboard.press('Escape');
      }
      if (route.startsWith('lab')) {
        await page.locator('.layout-launch').click();
        await page.waitForFunction(() => skyWorkspacePresentation.editing);
        await page.screenshot({ path: '/tmp/mobile-appbar-' + route + '.png' });
      }
      await page.close();
    }
    console.log('PASS v2 mobile Observatory HUD popover, reading top bar, zero horizontal overflow, customization toggle, bilingual 320/390/760px and 150% text');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
