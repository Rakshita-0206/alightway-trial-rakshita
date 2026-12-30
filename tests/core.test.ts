import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeIndianPhone,
  validateBudget,
  validateConsent,
  validateEnquiryForm,
  validateName,
  validatePhone,
} from '../src/lib/validation.ts';
import {
  mergeAttribution,
  parseAttributionFromSearch,
} from '../src/lib/attribution.ts';

test('normalizeIndianPhone handles standard, +91, 91, 0, and formatted inputs', () => {
  assert.equal(normalizeIndianPhone('9876543210'), '9876543210');
  assert.equal(normalizeIndianPhone('+91 98765 43210'), '9876543210');
  assert.equal(normalizeIndianPhone('+919876543210'), '9876543210');
  assert.equal(normalizeIndianPhone('919876543210'), '9876543210');
  assert.equal(normalizeIndianPhone('09876543210'), '9876543210');
  assert.equal(normalizeIndianPhone('98765-43210'), '9876543210');
});

test('validatePhone accepts valid 10-digit Indian mobiles and rejects invalid ones', () => {
  assert.equal(validatePhone('9876543210'), undefined);
  assert.equal(validatePhone('+91 81234 56789'), undefined);
  assert.equal(validatePhone('6000000000'), undefined);
  assert.equal(validatePhone('7999999999'), undefined);

  assert.ok(validatePhone(''));
  assert.ok(validatePhone('   '));
  assert.ok(validatePhone('1234567890'));
  assert.ok(validatePhone('5876543210'));
  assert.ok(validatePhone('987654321'));
  assert.ok(validatePhone('98765432101'));
  assert.ok(validatePhone('98765abc10'));
});

test('validateName rejects empty, whitespace, too short, and non-letter inputs', () => {
  assert.equal(validateName('Aarav Verma'), undefined);
  assert.equal(validateName('आरव शर्मा'), undefined);

  assert.ok(validateName(''));
  assert.ok(validateName('    '));
  assert.ok(validateName('A'));
  assert.ok(validateName('12345'));
});

test('validateBudget and validateConsent enforce required selections', () => {
  assert.equal(validateBudget('20-30 Lakhs'), undefined);
  assert.equal(validateBudget('Not Decided Yet'), undefined);
  assert.ok(validateBudget(''));
  assert.ok(validateBudget('Invalid Tier'));

  assert.equal(validateConsent(true), undefined);
  assert.ok(validateConsent(false));
});

test('validateEnquiryForm reports all missing fields at once', () => {
  const errors = validateEnquiryForm({
    name: '  ',
    phone: '12345',
    budget: '',
    consent: false,
  });
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.budget);
  assert.ok(errors.consent);
});

test('parseAttributionFromSearch extracts all four tracking parameters accurately', () => {
  const parsed = parseAttributionFromSearch(
    '?utm_source=facebook&utm_campaign=aliganj_launch&utm_content=creative_01&fbclid=ABC123',
  );
  assert.deepEqual(parsed, {
    utm_source: 'facebook',
    utm_campaign: 'aliganj_launch',
    utm_content: 'creative_01',
    fbclid: 'ABC123',
  });
});

test('parseAttributionFromSearch handles missing parameters gracefully', () => {
  const parsed = parseAttributionFromSearch('?utm_source=instagram&unrelated=foo');
  assert.deepEqual(parsed, { utm_source: 'instagram' });
  assert.deepEqual(parseAttributionFromSearch(''), {});
});

test('mergeAttribution preserves previously captured values when URL params disappear', () => {
  const existing = {
    utm_source: 'facebook',
    utm_campaign: 'aliganj_launch',
    utm_content: 'creative_01',
    fbclid: 'ABC123',
  };
  const merged = mergeAttribution(existing, {});
  assert.deepEqual(merged, existing);

  const updated = mergeAttribution(existing, { utm_content: 'creative_02' });
  assert.deepEqual(updated, {
    utm_source: 'facebook',
    utm_campaign: 'aliganj_launch',
    utm_content: 'creative_02',
    fbclid: 'ABC123',
  });
});
