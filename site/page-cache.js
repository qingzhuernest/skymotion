/** Defer whole-site cache warming past cold startup; warm on link intent or quiet idle. */
(() => {
  if (document.body?.dataset.embedded === 'true') return;
  const base = new URL('.', document.currentScript.src);
  const status = (window.skyPageCache = {
    state: 'waiting',
    completed: 0,
    total: 0,
    failed: [],
  });
  let triggerWarm;
  const warmSignal = new Promise((resolve) => {
    triggerWarm = resolve;
  });
  status.warm = () => triggerWarm();
  const waitForQuietStart = () => {
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 100));
    return new Promise((resolve) => {
      let settled = false;
      let timer = 0;
      const done = () => {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        if (typeof document.removeEventListener === 'function')
          document.removeEventListener('pointerover', onIntent, true);
        idle(resolve, { timeout: 1000 });
      };
      const onIntent = (event) => {
        const link = event.target?.closest?.('a[href]');
        if (!link) return;
        try {
          const url = new URL(link.href, location.href);
          if (url.origin === base.origin && url.pathname.startsWith(base.pathname)) done();
        } catch {}
      };
      if (typeof document.addEventListener === 'function')
        document.addEventListener('pointerover', onIntent, { capture: true, passive: true });
      warmSignal.then(done);
      timer = setTimeout(done, 10000);
    });
  };
  window.skyPageCacheReady = (async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.connection?.saveData) {
        status.state = 'skipped';
        document.dispatchEvent(new CustomEvent('skymotion:preloaded', { detail: status }));
        return status;
      }
      if (window.skyFirstFontsReady)
        await Promise.resolve(window.skyFirstFontsReady).catch(() => {});
      if (document.readyState !== 'complete')
        await new Promise((resolve) => addEventListener('load', resolve, { once: true }));
      await waitForQuietStart();
      status.state = 'loading';
      const response = await fetch(new URL('page-cache-manifest.json', base), {
        cache: 'no-cache',
        credentials: 'same-origin',
      });
      if (!response.ok) throw new Error('Preload manifest unavailable');
      const manifest = await response.json();
      const english = document.documentElement.lang === 'en';
      // Warm the chosen language first, then keep warming every other page and asset.
      const pages = [...manifest.pages].sort(
        (a, b) =>
          Number(a.includes('.en.html') !== english) -
          Number(b.includes('.en.html') !== english),
      );
      const files = [...new Set([...pages, ...(manifest.assets || [])])];
      status.total = files.length;
      let cursor = 0;
      async function worker() {
        while (cursor < files.length) {
          const file = files[cursor++];
          try {
            const assetUrl = new URL(file, base);
            if (/\.(js|css)$/.test(file) && manifest.resourceVersion)
              assetUrl.searchParams.set('v', manifest.resourceVersion);
            // Match the foreground font URL, so the next page uses this exact cache entry.
            if (
              /^fonts\/reading-(regular|bold)\.woff2$/.test(file) &&
              manifest.readingFontVersion
            )
              assetUrl.searchParams.set('v', manifest.readingFontVersion);
            const result = await fetch(assetUrl, {
              cache: 'force-cache',
              credentials: 'same-origin',
              priority: 'low',
            });
            if (!result.ok) throw new Error(String(result.status));
            await result.arrayBuffer();
          } catch {
            status.failed.push(file);
          }
          status.completed++;
        }
      }
      await worker();
      status.state = status.failed.length ? 'partial' : 'ready';
    } catch {
      status.state = 'failed';
    }
    document.dispatchEvent(new CustomEvent('skymotion:preloaded', { detail: status }));
    return status;
  })();
})();
