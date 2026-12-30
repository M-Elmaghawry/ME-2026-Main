import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import path from 'node:path';
import { createServer } from 'vite';
import { createInstance } from 'i18next';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { I18nextProvider, Trans, useTranslation } from 'react-i18next';

const server = await createServer({ configFile: false, resolve: { alias: { '@': path.resolve('src') } }, optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
after(() => server.close());
const { createPageI18n } = await server.ssrLoadModule('/src/i18n/createPageI18n.ts');
const { resources } = await server.ssrLoadModule('/src/i18n/resources.ts');
const { preferredLanguage } = await server.ssrLoadModule('/src/lib/language.ts');
const { browserLanguage } = await server.ssrLoadModule('/src/lib/browserLanguage.ts');
const leaves = (value, prefix = '') => Object.entries(value).flatMap(([key, child]) => typeof child === 'string' ? [[prefix + key, child]] : leaves(child, prefix + key + '.'));

test('Arabic is the default; only explicit supported URL preferences select English', () => {
  assert.equal(browserLanguage(), 'ar');
  for (const search of ['', '?lang=ar', '?lang=fr', '?lang=EN', '?lang=', '?ref=en']) assert.equal(preferredLanguage(search), 'ar');
  assert.equal(preferredLanguage('?ref=guide&lang=en#ignored'), 'ar');
  assert.equal(preferredLanguage('?ref=guide&lang=en'), 'en');
});

test('SSG page instances initialize independently before rendering', async () => {
  const [ar, en] = await Promise.all([createPageI18n('ar'), createPageI18n('en')]);
  assert.notEqual(ar, en);
  assert.equal(ar.isInitialized, true); assert.equal(en.isInitialized, true);
  await en.changeLanguage('ar');
  assert.equal(ar.language, 'ar');
  await en.changeLanguage('en');
  assert.equal(ar.t('nav.home'), resources.ar.translation.nav.home);
  assert.equal(en.t('nav.home'), resources.en.translation.nav.home);
});

for (const language of ['ar', 'en']) {
  test(`${language}: every checked-in resource resolves without missing keys or backend loading`, async () => {
    const instance = await createPageI18n(language);
    assert.equal(instance.isInitialized, true);
    assert.equal(instance.language, language);
    assert.equal(instance.dir(), language === 'ar' ? 'rtl' : 'ltr');
    assert.deepEqual(instance.options.fallbackLng, ['ar']);
    assert.equal(instance.options.interpolation.escapeValue, false);
    assert.equal(instance.services.backendConnector.backend, null);
    const own = leaves(resources[language].translation);
    assert.equal(own.length, 40);
    assert.deepEqual(own.map(([key]) => key).sort(), leaves(resources[language === 'ar' ? 'en' : 'ar'].translation).map(([key]) => key).sort());
    for (const [key, value] of own) { assert.ok(instance.exists(key), key); assert.equal(instance.t(key), value, key); }
  });

  test(`${language}: Arabic fallback, default values, interpolation and React escaping preserve the contract`, async () => {
    const page = await createPageI18n(language);
    const instance = createInstance();
    await instance.init({ ...page.options, resources: { ar: { translation: { onlyArabic: 'Arabic fallback', greeting: 'Hello {{name}}' } }, en: { translation: { greeting: 'Hello {{name}}' } } } });
    assert.equal(instance.t('onlyArabic'), 'Arabic fallback');
    assert.equal(instance.t('missing.key'), 'missing.key');
    assert.equal(instance.t('missing.key', { defaultValue: 'Default text' }), 'Default text');
    assert.equal(instance.t('greeting', { name: '<test>' }), 'Hello <test>');
    assert.equal(instance.t('greeting', { name: '<test>', interpolation: { escapeValue: true } }), 'Hello &lt;test&gt;');
    function Greeting() { const { t } = useTranslation(); return h('span', null, t('greeting', { name: '<test>' })); }
    assert.equal(renderToStaticMarkup(h(I18nextProvider, { i18n: instance }, h(Greeting))), '<span>Hello &lt;test&gt;</span>');
    assert.equal(page.exists('onlyArabic'), false, 'Fixture resources never leak into application instances');
  });

  test(`${language}: Intl plural selection remains compatible`, async () => {
    const page = await createPageI18n(language);
    const instance = createInstance();
    const plural = Object.fromEntries(['zero', 'one', 'two', 'few', 'many', 'other'].map(form => ['items_' + form, form]));
    await instance.init({ ...page.options, resources: { ar: { translation: plural }, en: { translation: { items_one: 'one', items_other: 'other' } } } });
    const cases = language === 'ar' ? [[0, 'zero'], [1, 'one'], [2, 'two'], [3, 'few'], [11, 'many'], [100, 'other']] : [[0, 'other'], [1, 'one'], [2, 'other']];
    for (const [count, expected] of cases) assert.equal(instance.t('items', { count }), expected, `${language}:${count}`);
  });

  test(`${language}: real Hero and Footer Trans markup renders before hydration`, async () => {
    const instance = await createPageI18n(language);
    for (const key of ['hero.subtitle', 'footer.description']) {
      const html = renderToStaticMarkup(h(I18nextProvider, { i18n: instance }, h(Trans, { i18nKey: key, shouldUnescape: key === 'footer.description', components: { br: h('br'), strong: h('strong'), ul: h('ul'), li: h('li') } })));
      assert.ok(html.includes('<strong>'), key);
      assert.ok(!html.includes(key), 'Translation keys must not render as visible text');
      assert.ok(!html.includes('{{'), 'No unresolved interpolation');
    }
  });
}
