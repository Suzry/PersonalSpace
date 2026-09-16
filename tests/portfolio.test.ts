import assert from 'node:assert/strict';
import test from 'node:test';
import { validatePortfolio, type Portfolio } from '../src/lib/portfolio.ts';

const draft = (): Portfolio => ({
  draft: true, locale: 'en', name: '', focus: '', introduction: [],
  links: [], experience: [], education: [], projects: [], writing: [],
});

test('a blank draft can build, but cannot be published', () => {
  assert.doesNotThrow(() => validatePortfolio(draft()));
  assert.throws(() => validatePortfolio({ ...draft(), draft: false }), /Before publishing/);
});

test('published content requires a useful contact or work link', () => {
  const profile = { ...draft(), draft: false, name: 'Test fixture', focus: 'Testing', introduction: ['Test content.'] };
  assert.throws(() => validatePortfolio(profile), /contact or work link/);
  assert.doesNotThrow(() => validatePortfolio({ ...profile, links: [{ label: 'Email', href: 'mailto:test@example.com' }] }));
});

test('placeholder and executable links fail validation in every section', () => {
  for (const href of ['#', '', 'javascript:alert(1)', '//example.com', '/\\example.com', 'mailto:', 'mailto:invalid']) {
    assert.throws(() => validatePortfolio({ ...draft(), projects: [{ title: 'Test', description: 'Test', links: [{ label: 'Source', href }] }] }), /real URL/);
  }
  assert.doesNotThrow(() => validatePortfolio({ ...draft(), resume: { label: 'Resume', href: '/resume.pdf' } }));
});

test('writing rejects invalid dates instead of silently normalizing them', () => {
  for (const date of ['invalid', '2026-02-30', '2026-13-01']) {
    assert.throws(() => validatePortfolio({ ...draft(), writing: [{ title: 'Test', href: 'https://example.com', date }] }), /valid YYYY-MM-DD/);
  }
});
