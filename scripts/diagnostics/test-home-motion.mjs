import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { serve, metrics } from '../ssg-browser-utils.mjs';

// Observe the real SSR paint before releasing module requests, then every frame
// through hydration. --baseline records the known failure without accepting it.
const baseline = process.argv.includes('--baseline');
const output = process.env.ME_MOTION_REPORT || 'dist-ssr/phase5c4-e/motion';
await mkdir(output, { recursive: true });
const site = await serve('dist-ssr/candidate/repo/site', '/ME-2026-Main/', true);
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, chromiumSandbox: true });
const report = { browser: browser.version(), baseline, cases: [], failures: [] };
try {
  for (const width of [390, 1440]) for (const language of ['ar', 'en']) for (const motion of ['reduce', 'no-preference']) {
    const key = `${width}-${language}-${motion}`;
    const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 1000 }, reducedMotion: motion });
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    await context.route('**/*', async route => {
      if (new URL(route.request().url()).origin !== site.origin) return route.abort();
      if (route.request().resourceType() === 'script') await gate;
      return route.continue();
    });
    await context.addInitScript(() => {
      window.__HOME_FRAMES__ = [];
      const sample = () => {
        const heading = document.querySelector('h1');
        if (heading) {
          const ancestors = [];
          for (let n = heading; n instanceof HTMLElement; n = n.parentElement) {
            const css = getComputedStyle(n);
            ancestors.push({ tag: n.tagName, inline: n.getAttribute('style'), opacity: css.opacity, transform: css.transform, display: css.display, visibility: css.visibility });
          }
          window.__HOME_FRAMES__.push({ time: performance.now(), hydrated: !!window.__SSG_EVIDENCE__?.hydrated, ancestors });
        }
        if (window.__HOME_FRAMES__.length < 300) requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    });
    const page = await context.newPage();
    const errors = [], assets = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('response', r => { if (r.status() >= 400) assets.push(r.url()); });
    await context.tracing.start({ screenshots: true, snapshots: true, sources: true });
    const cdp = await context.newCDPSession(page);
    const events = [];
    cdp.on('Tracing.dataCollected', e => events.push(...e.value));
    await cdp.send('Tracing.start', { categories: 'devtools.timeline,blink.user_timing,loading,disabled-by-default-devtools.screenshot', transferMode: 'ReportEvents' });
    try {
      const response = await page.goto(`${site.origin}/ME-2026-Main/${language === 'en' ? 'en/' : ''}`, { waitUntil: 'commit' });
      assert.equal(response.status(), 200);
      await page.waitForFunction(() => performance.getEntriesByName('first-contentful-paint').length && window.__HOME_FRAMES__?.length >= 3);
      const ssr = await page.evaluate(() => ({ heading: document.querySelector('h1').outerHTML, frames: window.__HOME_FRAMES__.slice(), paints: performance.getEntriesByType('paint').map(e => e.toJSON()) }));
      await page.screenshot({ path: `${output}/${key}-ssr.png` });
      release();
      await page.waitForFunction(() => window.__SSG_EVIDENCE__?.hydrated || window.__SSG_EVIDENCE__?.bootstrapError);
      const hydratedAt = await page.evaluate(() => performance.now());
      await page.waitForTimeout(1800);
      const state = await metrics(page);
      const frames = await page.evaluate(() => window.__HOME_FRAMES__);
      const hidden = frames.filter(f => f.ancestors.some(a => Number(a.opacity) < 1 || a.display === 'none' || a.visibility === 'hidden'));
      const row = { key, ssr, hydratedAt, state, frames, hiddenFrames: hidden.length, firstHydratedFrame: frames.find(f => f.hydrated), errors, assets };
      report.cases.push(row);
      assert.equal(state.rootPreserved, true); assert.equal(state.idsPreserved, true);
      assert.deepEqual(state.recoverableErrors, []); assert.equal(state.bootstrapError, undefined);
      assert.deepEqual(errors, []); assert.deepEqual(assets, []); assert.equal(state.overflow, 0);
      if (motion === 'reduce' && !baseline) {
        assert.equal(hidden.length, 0, 'Essential heading must be visible in every SSR/hydration frame');
        assert.ok(frames.every(f => f.ancestors.slice(0, 2).every(a => a.transform === 'none')), 'Reduced-motion heading must not translate');
      }
      console.log(`${key}: ${frames.length} frames, ${hidden.length} hidden, hydrated at ${hydratedAt.toFixed(1)}ms`);
    } catch (e) { report.failures.push({ key, error: e.stack }); throw e; }
    finally {
      release();
      const ended = new Promise(resolve => cdp.once('Tracing.tracingComplete', resolve));
      await cdp.send('Tracing.end'); await ended;
      await writeFile(`${output}/${key}-performance.json`, JSON.stringify({ traceEvents: events }));
      await context.tracing.stop({ path: `${output}/${key}-playwright.zip` });
      await context.close();
      await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
    }
  }
  for (const width of [390, 1440]) for (const language of ['ar', 'en']) {
    const key = `${width}-${language}-no-js`;
    const context = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: 'reduce', javaScriptEnabled: false });
    await context.route('**/*', r => new URL(r.request().url()).origin === site.origin ? r.continue() : r.abort());
    try {
      const page = await context.newPage();
      assert.equal((await page.goto(`${site.origin}/ME-2026-Main/${language === 'en' ? 'en/' : ''}`)).status(), 200);
      const heading = await page.locator('h1').evaluate(el => {
        const ancestors = [];
        for (let n = el; n instanceof HTMLElement; n = n.parentElement) {
          const css = getComputedStyle(n);
          ancestors.push({ opacity: css.opacity, display: css.display, visibility: css.visibility, transform: css.transform });
        }
        return { text: el.textContent, ancestors };
      });
      assert.ok(heading.text.trim());
      assert.ok(heading.ancestors.every(a => a.opacity === '1' && a.display !== 'none' && a.visibility !== 'hidden'));
      assert.equal(heading.ancestors[0].transform, 'none');
      report.cases.push({ key, heading });
    } catch (e) { report.failures.push({ key, error: e.stack }); throw e; }
    finally { await context.close(); await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2)); }
  }
} finally { await browser.close(); await site.close(); }
assert.deepEqual(report.failures, []);
