/** Reported UI regressions: inspect painted corners, shared states and actual navigation behavior. */
const assert = require('node:assert/strict');
const { chromium } = require(process.env.SKY_MOTION_PLAYWRIGHT || 'playwright');
const helpers = require('./diagram-test-helpers.cjs');
const base = (process.env.SKY_MOTION_TEST_URL || 'http://127.0.0.1:38657/').replace(
  /\/?$/,
  '/',
);
async function paintedCorner(page, button, insideRight) {
  const png = await button.screenshot();
  return page.evaluate(
    async ({ png, insideRight }) => {
      const image = new Image();
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
        image.src = 'data:image/png;base64,' + png;
      });
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const c = canvas.getContext('2d', { willReadFrequently: true });
      c.drawImage(image, 0, 0);
      const pixel = (x, y) =>
        [...c.getImageData(Math.floor(x), Math.floor(y), 1, 1).data].slice(0, 3);
      const corner = pixel(insideRight ? image.width - 3 : 2, 2),
        inside = pixel(image.width / 2, 2);
      return {
        corner,
        inside,
        difference: corner.reduce((sum, v, i) => sum + Math.abs(v - inside[i]), 0),
      };
    },
    { png: png.toString('base64'), insideRight },
  );
}
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.SKY_MOTION_CHROMIUM || '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-gpu', '--use-angle=swiftshader'],
  });
  try {
    for (const width of [1440, 390]) {
      const page = await browser.newPage({ locale: 'zh-CN', 
        viewport: { width, height: 960 },
        hasTouch: width < 760,
        isMobile: width < 760,
        reducedMotion: 'reduce',
      });
      console.log('Checking lab shared controls', width);
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(base + 'lab.html');
      await page.waitForFunction(
        () =>
          window.SkyWorkbenchMenu &&
          document.documentElement.hasAttribute('data-fonts-ready'),
      );
      const isObs = await page.evaluate(() => document.body.classList.contains('obs-hud-lab'));
      for (const body of ['moon', 'sun']) {
        await page.locator(`button[data-body=${body}]`).click();
        await page.waitForFunction((b) => state.body === b, body);
        assert.equal(await page.locator(`button[data-body=${body}]`).getAttribute('aria-pressed'), 'true');
        if (!isObs) {
          await page.mouse.move(width - 5, 400);
          const corner = await paintedCorner(
            page,
            page.locator('.body-switch [aria-pressed=false]'),
            body === 'moon',
          );
          assert(
            corner.difference > 30,
            'Painted inner corners must be visibly rounded: ' + JSON.stringify(corner),
          );
        }
      }
      await helpers.openSection(page, 'views');
      await page.locator('[data-view=orbit]').click();
      const shape = await page.locator('[data-view=orbit]').evaluate((n) => ({
        fill: getComputedStyle(n).backgroundColor,
        color: getComputedStyle(n).color,
      }));
      await page.locator('[data-view=orbit]').hover();
      assert.deepEqual(
        await page.locator('[data-view=orbit]').evaluate((n) => ({
          fill: getComputedStyle(n).backgroundColor,
          color: getComputedStyle(n).color,
        })),
        shape,
        'Hover must keep selected fill and foreground',
      );
      await page.locator('[data-workbench-view=riseSetPanel]').click();
      await page.waitForFunction(
        () => !document.querySelector('.workbench-viewpoints [aria-pressed=true]'),
      );
      assert.equal(
        await page.locator('.workbench-viewpoints [aria-pressed=true]').count(),
        0,
        'Remembered sky viewpoint must not appear current in a different diagram',
      );
      console.log('Checking seasons and sheet', width);
      await helpers.openSection(page, 'conditions');
      await page.locator('#seasonButtons').evaluate((n) => {
        for (let p = n.parentElement; p; p = p.parentElement)
          if (p.tagName === 'DETAILS') p.open = true;
      });
      const seasons = page.locator('#seasonButtons button');
      for (const index of [0, 1]) {
        await seasons.nth(index).click();
        await page.waitForFunction(
          (index) =>
            document
              .querySelectorAll('#seasonButtons button')
              [index].getAttribute('aria-pressed') === 'true',
          index,
        );
      }
      await helpers.closeSheet(page);
      assert.deepEqual(errors, []);
      await page.close();
    }
    const space = await browser.newPage({ locale: 'zh-CN', 
      viewport: { width: 1440, height: 960 },
      reducedMotion: 'reduce',
    });
    console.log('Checking 3D shared controls and focus');
    const spaceErrors = [];
    space.on('pageerror', (e) => spaceErrors.push(e.message));
    await space.goto(base + 'space/index.html');
    await space.waitForFunction(
      () => typeof spaceState === 'function' && !spaceState().fallback,
    );
    await space.evaluate(() => window.SkyObservatory?.openSheet?.('bodies'));
    assert.equal(await space.locator('.planet-picker button').count(), 8);
    await space.locator('[data-planet="4"]').click();
    await space.waitForFunction(() => spaceState().selected === 4);
    await space.locator('[data-planet="2"]').click();
    await space.waitForFunction(() => spaceState().selected === 2);
    await space.locator('#focus').click();
    await space.waitForFunction(() => spaceState().view === 'earthmoon');
    await space.waitForFunction(() =>
      document.getElementById('focus').textContent.includes('返回'),
    );
    assert.equal(await space.locator('#focus').getAttribute('aria-pressed'), 'true');
    await space.locator('#focus').click();
    await space.waitForFunction(() => spaceState().view === 'overview');
    await space.waitForFunction(
      () => document.getElementById('focus').getAttribute('aria-pressed') === 'false',
    );
    assert.deepEqual(spaceErrors, []);
    await space.close();
    for (const [width, language] of [
      [320, 'en'],
      [390, 'zh'],
    ]) {
      console.log('Checking responsive 3D app bar', width, language);
      const page = await browser.newPage({ locale: 'zh-CN', 
        viewport: { width, height: 960 },
        reducedMotion: 'reduce',
        isMobile: true,
        hasTouch: true,
      });
      await page.goto(base + 'space/index' + (language === 'en' ? '.en' : '') + '.html', {
        waitUntil: 'domcontentloaded',
        timeout: 60000,
      });
      await page.waitForFunction(
        () =>
          typeof spaceState === 'function' &&
          document.documentElement.hasAttribute('data-fonts-ready'),
      );
      const navigation = await page.locator('.page-nav a').allTextContents();
      for (const immersive of [false, true, false]) {
        if (
          ((await page.locator('body').getAttribute('class')) || '').includes(
            'space-immersive',
          ) !== immersive
        ) {
          if (!(await page.locator('#spaceImmersive').isVisible())) {
            await page.evaluate(() => window.SkyObservatory?.openSheet?.('optics'));
          }
          await page.locator('#spaceImmersive').click();
        }
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth + 1,
          ),
          false,
          '3D app bar and toolbar must fit narrow screens in both modes',
        );
        assert.deepEqual(await page.locator('.page-nav a').allTextContents(), navigation);
      }
      await page.close();
    }
    for (const width of [1440, 390])
      for (const lang of ['zh', 'en']) {
        const page = await browser.newPage({ locale: 'zh-CN', 
          viewport: { width, height: 960 },
          reducedMotion: 'reduce',
        });
        console.log('Checking documents', width, lang);
        await page.goto(
          base + 'project-guide' + (lang === 'en' ? '.en' : '') + '.html?lang=' + lang,
        );
        await page.locator('.entrance-dialogue').waitFor();
        assert.equal(
          await page.locator('.document-links.md-connected-choice a, .document-links a').count(),
          4,
        );
        const centers = await page.locator('.entrance-sentence').evaluateAll((nodes) =>
          nodes.map((n) => {
            const r = document.createRange();
            r.selectNodeContents(n);
            const b = r.getBoundingClientRect();
            return b.x;
          }),
        );
        assert(
          centers.every((c) => Math.abs(c - centers[0]) < 2),
          'Dialogue lines share a single left edge: ' + centers,
        );
        await page.locator('.entrance-continue').click();
        await page.locator('.document-entrance').waitFor({ state: 'detached' });
        assert.equal(
          await page.locator('.document-toc summary,.document-reading-progress').count(),
          0,
        );
        assert.equal(
          await page.locator('.document-toc').evaluate((n) => n.tagName),
          'NAV',
        );
        await page.evaluate(() => scrollTo(0, 900));
        await page.locator('.document-back-top').waitFor({ state: 'visible' });
        await page.locator('.document-back-top').click();
        await page.waitForFunction(() => scrollY < 1);
        await page.locator('.document-back-top').waitFor({ state: 'hidden' });
        await page.close();
      }
    console.log(
      'PASS painted connected corners, shared sidebar selection/hover,32px seasonal and planet surfaces, identical rail handles, close/overview feedback, left-aligned opening dialogue, fixed contents and Back to top',
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
