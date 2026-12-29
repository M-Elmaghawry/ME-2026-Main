import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createServer } from 'vite';
import { zodResolver } from '@hookform/resolvers/zod';

const server = await createServer({ configFile: false, optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false }, appType: 'custom' });
after(() => server.close());
const { contactSchema } = await server.ssrLoadModule('/src/lib/contact.ts');
const valid = { name: 'Synthetic User', email: 'user@example.invalid', countryCode: '+20', phone: '', company: '', service: '', message: 'A synthetic contact message.', website: '' };
const options = { criteriaMode: 'all', fields: {}, shouldUseNativeValidation: false };

for (const language of ['ar', 'en']) {
  const schema = contactSchema(language, ['bim-training']);
  test(`${language}: contact length boundaries and optional fields remain unchanged`, () => {
    for (const [field, minimum, maximum] of [['name', 2, 100], ['message', 10, 5000], ['company', 0, 150]]) {
      for (const length of [minimum, maximum]) assert.equal(schema.safeParse({ ...valid, [field]: 'x'.repeat(length) }).success, true, `${field}:${length}`);
      if (minimum) assert.equal(schema.safeParse({ ...valid, [field]: 'x'.repeat(minimum - 1) }).success, false);
      assert.equal(schema.safeParse({ ...valid, [field]: 'x'.repeat(maximum + 1) }).success, false);
    }
    assert.equal(schema.safeParse({ ...valid, email: 'a'.repeat(242) + '@example.com' }).success, true);
    assert.equal(schema.safeParse({ ...valid, email: 'a'.repeat(243) + '@example.com' }).success, false);
    assert.equal(schema.safeParse({ ...valid, phone: '1'.repeat(13) }).success, true);
    assert.equal(schema.safeParse({ ...valid, phone: '1'.repeat(14) }).success, false, 'country code counts toward 15-digit limit');
    assert.equal(schema.safeParse({ ...valid, countryCode: '', phone: '1'.repeat(15) }).success, true);
    assert.equal(schema.safeParse({ ...valid, countryCode: '', phone: '1'.repeat(16) }).success, false);
    assert.equal(schema.safeParse({ ...valid, email: 'a'.repeat(243) + '@example.com' }).error.issues[0].message, 'String must contain at most 254 character(s)');
    assert.equal(schema.safeParse({ ...valid, phone: '1'.repeat(41) }).error.issues[0].message, 'String must contain at most 40 character(s)');
  });

  test(`${language}: email acceptance and malformed-value rejection match the previous schema`, () => {
    for (const email of ["o'hara@example.com", 'user+tag@example.com', 'a@a.co', 'a@host-.com']) assert.equal(schema.safeParse({ ...valid, email }).success, true, email);
    for (const patch of [
      { name: '   ' }, { message: '   ' }, { email: '' }, { email: 'invalid' },
      { email: 'a@-host.com' }, { email: 'a@host_name.com' }, { email: 'a..b@example.com' },
      { email: '.a@example.com' }, { email: 'user@localhost' }, { email: 'a@host.c' },
      { email: 'user@example.com\r\nBcc: other@example.com' }, { email: 'ü@example.com' },
      { countryCode: '+999' }, { service: 'forged' }, { website: 'bot' },
      { phone: '123<script>' }, { phone: '+201096189832' },
    ]) assert.equal(schema.safeParse({ ...valid, ...patch }).success, false, JSON.stringify(patch));
    for (const field of Object.keys(valid)) for (const value of [undefined, null, 12, [], {}]) assert.equal(schema.safeParse({ ...valid, [field]: value }).success, false, `${field}:${JSON.stringify(value)}`);
  });

  test(`${language}: resolver preserves localized field errors and returns normalized output`, async () => {
    const resolver = zodResolver(schema);
    const bad = await resolver({ ...valid, name: '', email: 'invalid', message: '' }, {}, options);
    assert.deepEqual(bad.values, {});
    assert.equal(bad.errors.name.message, language === 'ar' ? 'أدخل اسمًا من حرفين على الأقل.' : 'Enter at least 2 characters.');
    assert.equal(bad.errors.email.message, language === 'ar' ? 'أدخل بريدًا إلكترونيًا صحيحًا.' : 'Enter a valid email address.');
    assert.equal(bad.errors.message.message, language === 'ar' ? 'اكتب رسالة من 10 أحرف على الأقل.' : 'Enter at least 10 characters.');
    const good = await resolver({ ...valid, name: '  Synthetic User  ', email: ' user@example.invalid ', phone: '١٠٩ ٦١٨ ٩٨٣٢', message: '  A synthetic contact message.  ' }, {}, options);
    assert.deepEqual(good.errors, {});
    assert.deepEqual(good.values, { ...valid, phone: '1096189832' });
    const again = await resolver({ ...valid, name: '' }, {}, options);
    assert.ok(again.errors.name, 'errors can return after a valid resubmission');
  });

  test(`${language}: localized refinements and honeypot errors survive resolver migration`, async () => {
    const resolver = zodResolver(schema);
    const result = await resolver({ ...valid, phone: '+201096189832', service: 'forged', website: 'bot' }, {}, options);
    assert.equal(result.errors.phone.message, language === 'ar' ? 'أدخل الرقم المحلي فقط، أو اختر «أخرى» للرقم الدولي الكامل.' : 'Enter a local number, or choose Other for a full international number.');
    assert.equal(result.errors.service.message, language === 'ar' ? 'اختر خدمة من القائمة.' : 'Choose a service from the list.');
    assert.equal(result.errors.website.message, language === 'ar' ? 'تعذّر إرسال الرسالة.' : 'Unable to send this message.');
  });
}
