import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const origin = new URL(process.env.SITE_URL?.trim() || 'https://mohammed-personalspace.pages.dev').origin;
const dist = new URL('../dist/', import.meta.url);

function htmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? htmlFiles(path) : entry.name.endsWith('.html') ? [path] : [];
  });
}

test('built pages expose one complete social card in raw HTML without running JavaScript', () => {
  const pages = htmlFiles(dist.pathname);
  assert.ok(pages.length >= 6, 'Expected the homepage, CV, and case studies');
  for (const path of pages) {
    const head = readFileSync(path, 'utf8').split('</head>')[0];
    const meta = new Map();
    for (const tag of head.matchAll(/<meta\s[^>]*>/g)) {
      const attrs = Object.fromEntries([...tag[0].matchAll(/([\w:-]+)="([^"]*)"/g)].map((match) => [match[1], match[2]]));
      const key = attrs.property || attrs.name;
      if (!key?.startsWith('og:') && !key?.startsWith('twitter:')) continue;
      assert.ok(!meta.has(key), `${path}: duplicate ${key}`);
      meta.set(key, attrs.content);
    }
    for (const key of ['og:title', 'og:description', 'og:image:alt', 'twitter:title', 'twitter:description', 'twitter:image:alt']) {
      assert.ok(meta.get(key)?.trim(), `${path}: missing ${key}`);
    }
    assert.equal(meta.get('og:type'), 'website');
    assert.equal(meta.get('twitter:card'), 'summary_large_image');
    assert.equal(meta.get('og:image'), `${origin}/og-cover.png?v=monogram-m`);
    assert.equal(meta.get('og:image:secure_url'), meta.get('og:image'));
    assert.equal(meta.get('twitter:image'), meta.get('og:image'));
    assert.equal(meta.get('og:image:type'), 'image/png');
    assert.equal(meta.get('og:image:width'), '1200');
    assert.equal(meta.get('og:image:height'), '630');
    const pageUrl = new URL(meta.get('og:url'));
    assert.equal(pageUrl.protocol, 'https:');
    assert.equal(pageUrl.origin, origin);
    assert.ok(head.includes(`<link rel="canonical" href="${pageUrl.href}"`), `${path}: canonical mismatch`);
    assert.doesNotMatch(head, /content="[^"]*noindex/i);
  }
});

test('the published social image is a compact 1200×630 PNG and crawlers can access it', () => {
  const image = readFileSync(new URL('og-cover.png', dist));
  assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  assert.ok(image.length < 5_000_000);
  const robots = readFileSync(new URL('robots.txt', dist), 'utf8');
  assert.match(robots, /User-agent:\s*\*/i);
  assert.match(robots, /Allow:\s*\//i);
  assert.doesNotMatch(robots, /Disallow:\s*\//i);
});
