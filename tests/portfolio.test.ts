import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync } from 'node:fs';
import { validatePortfolio, type Portfolio } from '../src/lib/portfolio.ts';
import { projects } from '../src/data/projects.ts';
import { experience, site, ui } from '../src/data/site.ts';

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

test('the published case-study set and repository links stay intentional', () => {
  assert.deepEqual(projects.map(({ slug }) => slug), ['roomify', 'ahyiha', 'chess-chatgpt', 'exampulse']);
  assert.deepEqual(projects.map(({ github }) => github), [
    'https://github.com/yqwz1/roomify-hotel-management',
    'https://github.com/yqwz1/ahyeha',
    'https://github.com/Suzry/chess-chatgpt-bridge',
    'https://github.com/Suzry/exampulse',
  ]);
  for (const project of projects) {
    assert.ok(project.en.summary.trim());
    assert.ok(project.ar.summary.trim());
    assert.ok(project.en.boundaries.trim());
    assert.ok(project.ar.boundaries.trim());
    assert.ok(project.media.length > 0);
    assert.equal(project.architecture.main.length, 4);
    assert.ok(project.architecture.main.some(({ id }) => id === project.architecture.branch.from));
    for (const node of [...project.architecture.main, project.architecture.branch]) {
      assert.ok(node.label.en.trim());
      assert.ok(node.label.ar.trim());
      assert.ok(node.detail.en.trim());
      assert.ok(node.detail.ar.trim());
    }
    for (const media of project.media) {
      assert.match(media.src, new RegExp(`^/projects/${project.slug}/`));
      assert.ok(existsSync(new URL(`../public${media.src}`, import.meta.url)), `Missing static asset: ${media.src}`);
      assert.ok(media.alt.en.trim());
      assert.ok(media.alt.ar.trim());
      assert.ok(media.width > 0 && media.height > 0);
    }
  }
});

test('publication defaults do not expose unapproved contact or domain data', () => {
  assert.equal(site.title, 'Software Engineer | Full-Stack Developer');
  assert.equal(site.email, '');
  assert.equal(site.linkedin, 'https://www.linkedin.com/in/mohammed-al-subhi-160aa92a5');
});

test('final editorial copy and experience remain explicit and evidence-scoped', () => {
  assert.equal(ui.en.heroA, 'Building software, end to end.');
  assert.equal(ui.en.heroB, 'From idea to implementation.');
  assert.equal(ui.ar.heroA, 'أبني أنظمة برمجية متكاملة.');
  assert.equal(ui.ar.heroB, 'من الفكرة إلى التنفيذ.');
  assert.deepEqual(experience.map(({ organization }) => organization), ['TechWin', 'Ahyiha', 'Health Co.']);
  assert.match(experience[0].body.en, /learning path/i);
  assert.match(experience[1].body.en, /ownership is intentionally left unstated/i);
});
