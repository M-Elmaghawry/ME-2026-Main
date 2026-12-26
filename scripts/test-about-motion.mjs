import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { serve, metrics } from './ssg-browser-utils.mjs';

const output = 'dist-ssr/phase01-about-motion';
await mkdir(output, { recursive: true });
const report = { browser: '', cases: [], failures: [] };
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true, chromiumSandbox: true,
});
report.browser = await browser.version();

// Check computed opacity on the grid and every heading ancestor, including
// before hydration. No visibility wait or retry is used for reduced motion.
function sampleHeading() {
  const heading = document.querySelector('main h1');
  const grid = heading?.closest('.grid');
  if (!grid) return null;
  const style = getComputedStyle(grid);
  let visible = true;
  for (let node = heading; node instanceof HTMLElement; node = node.parentElement) {
    const ancestor = getComputedStyle(node);
    if (Number(ancestor.opacity) !== 1 || ancestor.display === 'none' || ancestor.visibility !== 'visible') visible = false;
  }
  return {
    visible, opacity: Number(style.opacity), transform: style.transform,
    columns: style.gridTemplateColumns.split(' ').length,
    width: grid.getBoundingClientRect().width,
    headingWidth: heading.getBoundingClientRect().width,
  };
}

try {
  for (const variant of ['repo', 'root', 'custom']) {
    const build = JSON.parse(await readFile(`dist-ssr/candidate/${variant}/ssr-report.json`, 'utf8'));
    const site = await serve(`dist-ssr/candidate/${variant}/site`, build.base, true);
    try {
      for (const [device, viewport] of Object.entries({ desktop: { width: 1440, height: 1000 }, mobile: { width: 390, height: 844 } })) {
        for (const language of ['ar', 'en']) for (const alias of [false, true]) for (const reducedMotion of ['reduce', 'no-preference']) {
          const name = `${variant}:${device}:${language}:${alias ? 'alias' : 'direct'}:${reducedMotion}`;
          const ctx = await browser.newContext({ viewport, reducedMotion });
          const errors = [];
          try {
            await ctx.route('**/*', route => new URL(route.request().url()).origin === site.origin ? route.continue() : route.abort());
            const page = await ctx.newPage();
            page.on('pageerror', error => errors.push(error.message));
            await page.addInitScript(sample => {
              const read = (0, eval)(`(${sample})`);
              window.__ABOUT_MOTION__ = [];
              const observe = () => {
                const value = read();
                if (value) window.__ABOUT_MOTION__.push(value);
                requestAnimationFrame(observe);
              };
              requestAnimationFrame(observe);
            }, sampleHeading.toString());

            // Hold the application scripts to inspect the real styled SSG tree.
            let release;
            const gate = new Promise(resolve => { release = resolve; });
            await page.route(/\.js(?:\?|$)/, async route => { await gate; await route.continue(); });
            const prefix = build.base + (language === 'en' ? 'en/' : '');
            try {
              assert.equal((await page.goto(site.origin + prefix + 'about/' + (alias ? 'index.html' : ''), { waitUntil: 'commit' })).status(), 200);
              await page.waitForFunction(() => document.querySelector('h1') && [...document.querySelectorAll('link[rel="stylesheet"]')].every(link => link.sheet));
              const staticState = await page.evaluate(sampleHeading);
              assert.ok(staticState);
              if (reducedMotion === 'reduce') {
                assert.equal(staticState.visible, true, 'SSG heading and grid immediately visible');
                assert.equal(staticState.transform, 'none');
              } else {
                assert.equal(staticState.opacity, 0, 'Normal entrance still starts hidden');
                assert.notEqual(staticState.transform, 'none', 'Normal entrance retains its translation');
              }
              release();
              await page.waitForFunction(() => window.__SSG_EVIDENCE__?.hydrated || window.__SSG_EVIDENCE__?.bootstrapError);
              const immediate = await page.evaluate(sampleHeading);
              assert.equal(staticState.columns, device === 'desktop' ? 2 : 1);
              assert.equal(immediate.columns, staticState.columns);
              assert.equal(immediate.width, staticState.width);
              assert.ok(immediate.headingWidth > 0 && immediate.headingWidth <= immediate.width);
              if (reducedMotion === 'reduce') {
                assert.equal(immediate.visible, true, 'Heading and grid visible immediately at hydration');
                assert.equal(immediate.transform, 'none');
              } else {
                // Waiting is intentional only for normal animation completion.
                await page.waitForFunction(() => getComputedStyle(document.querySelector('main h1').closest('.grid')).opacity === '1');
                const samples = await page.evaluate(() => window.__ABOUT_MOTION__);
                assert.ok(samples.some(value => value.opacity > 0 && value.opacity < 1), 'Normal entrance still interpolates opacity');
                assert.equal((await page.evaluate(sampleHeading)).visible, true);
              }
              const state = await metrics(page);
              assert.equal(state.rootPreserved, true);
              assert.equal(state.lang, language);
              assert.equal(state.dir, language === 'ar' ? 'rtl' : 'ltr');
              assert.ok(state.h1.includes(language === 'en' ? 'Mahmoud Elmekawy' : 'محمود'));
              assert.deepEqual(state.recoverableErrors, []);
              assert.equal(state.bootstrapError, undefined);
              assert.deepEqual(errors, []);
              if (reducedMotion === 'reduce') {
                const samples = await page.evaluate(() => window.__ABOUT_MOTION__);
                assert.ok(samples.length > 0);
                assert.ok(samples.every(value => value.visible && value.transform === 'none'), 'Visible throughout sampled hydration frames');
              }
              assert.equal(new URL(page.url()).pathname, prefix + 'about/');
              report.cases.push({ name, passed: true, staticState, immediate, rootPreserved: state.rootPreserved });
              console.log(`PASS ${name}`);
            } finally { release(); }
          } catch (error) {
            report.failures.push({ name, error: error.stack });
            throw error;
          } finally {
            await ctx.close();
            await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
          }
        }
      }
    } finally { await site.close(); }
  }
} finally { await browser.close(); }
console.log(`${report.cases.length} passed; ${report.failures.length} failed`);
