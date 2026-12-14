/** Preload static pages and shared assets gently during idle time without running hidden scenes. */
(() => {
  if (document.body?.dataset.embedded === 'true') return;
  const base = new URL('../', document.currentScript.src);
  const status = (window.skyPageCache = { state: 'waiting', completed: 0, total: 0, failed: [] });
  const idleWait = (timeout = 1000) =>
    new Promise((resolve) =>
      (window.requestIdleCallback || ((fn) => setTimeout(fn, 80)))(resolve, { timeout }),
    );
  const shouldSkip = (file, observatoryActive) => {
    if (
      /(?:^|\/)assistant\/|\.(?:wasm|onnx|bin)(?:$|\?)|(?:^|\/)(?:css\/lab-comparison-controls\.css|js\/lab-comparison-controls\.js|js\/lab-customization\.js)$|^docs\/|\.md$/i.test(
        file,
      )
    )
      return true;
    if (observatoryActive && /^fonts\/(?:charter_|reading-|welcome-hand)/i.test(file)) return true;
    return false;
  };
  window.skyPageCacheReady = (async () => {
    try {
      const conn = typeof navigator !== 'undefined' ? navigator.connection : null;
      if (conn?.saveData || /^(?:slow-2g|2g)$/.test(conn?.effectiveType || '')) {
        status.state = 'skipped';
        document.dispatchEvent(new CustomEvent('skymotion:preloaded', { detail: status }));
        return status;
      }
      if (window.skyFirstFontsReady)
        await Promise.resolve(window.skyFirstFontsReady).catch(() => {});
      if (document.readyState !== 'complete')
        await new Promise((resolve) => addEventListener('load', resolve, { once: true }));
      await new Promise((resolve) => setTimeout(resolve, 3500));
      await idleWait(2000);
      status.state = 'loading';
      const response = await fetch(new URL('data/page-cache-manifest.json', base), {
        cache: 'no-cache',
        credentials: 'same-origin',
        priority: 'low',
      });
      if (!response.ok) throw new Error('Preload manifest unavailable');
      const manifest = await response.json();
      const english = document.documentElement.lang === 'en';
      const observatoryActive = Boolean(
        document.querySelector('link[rel="stylesheet"][href*="observatory/core.css"]'),
      );
      // Warm the chosen language first, then keep warming remaining lightweight pages and assets.
      const pages = [...(manifest.pages || [])].sort(
        (a, b) => Number(a.includes('.en.html') !== english) - Number(b.includes('.en.html') !== english),
      );
      const files = [...new Set([...pages, ...(manifest.assets || [])])].filter(
        (file) => !shouldSkip(file, observatoryActive),
      );
      status.total = files.length;
      let cursor = 0;
      async function worker() {
        while (cursor < files.length) {
          const file = files[cursor++];
          try {
            const assetUrl = new URL(file, base);
            if (/\.(js|css)$/.test(file) && manifest.resourceVersion)
              assetUrl.searchParams.set('v', manifest.resourceVersion);
            if (/^fonts\/reading-(regular|bold)\.woff2$/.test(file) && manifest.readingFontVersion)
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
          if (cursor < files.length) await idleWait(250);
        }
      }
      await Promise.all(Array.from({ length: 2 }, worker));
      status.state = status.failed.length ? 'partial' : 'ready';
    } catch {
      status.state = 'failed';
    }
    document.dispatchEvent(new CustomEvent('skymotion:preloaded', { detail: status }));
    return status;
  })();
})();
