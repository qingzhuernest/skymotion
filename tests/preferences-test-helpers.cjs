/** Shared, visible settings flow supporting v2 Observatory HUD popover and reading top bar. */
exports.openSettings = async (page) => {
  const launch = page.locator('.preferences-launch').first();
  if (!(await launch.isVisible())) {
    const navTrigger = page.locator('#obsNavTrigger');
    if ((await navTrigger.count()) && (await navTrigger.isVisible())) {
      await navTrigger.click();
    }
  }
  await launch.waitFor({ state: 'visible' });
  await launch.click();
  await page.locator('dialog.preferences-dialog').waitFor({ state: 'visible' });
};
exports.openAssistant = async (page) => {
  const launch = page.locator('.assistant-launch').first();
  if (!(await launch.isVisible())) {
    const navTrigger = page.locator('#obsNavTrigger');
    if ((await navTrigger.count()) && (await navTrigger.isVisible())) {
      await navTrigger.click();
    }
  }
  await launch.waitFor({ state: 'visible' });
  await launch.click();
  await page.locator('dialog.assistant-dialog').waitFor({ state: 'visible' });
};
exports.toggleLanguage = async (page) => {
  const next = await page.evaluate(() => (document.documentElement.lang === 'en' ? 'zh' : 'en'));
  await exports.openSettings(page);
  await page.locator('[data-category-link=reading]').click();
  await page.locator('#pref-language').selectOption(next);
  await page.locator('.preferences-heading md-outlined-button').click();
  await page.locator('.preferences-dialog').waitFor({ state: 'hidden' });
};
exports.setRange = async (page, name, value) => {
  await page.locator('#pref-' + name).evaluate((input, value) => {
    input.value = String(value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
};
