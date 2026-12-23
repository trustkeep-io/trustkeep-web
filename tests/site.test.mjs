import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(path, 'utf8');

test('source and published pages contain no em dashes', () => {
  const files = globSync([
    '*.{md,mjs,json,toml,yaml}',
    'src/**/*.{astro,css,md,ts,svg}',
    'public/**/*.svg',
    'tests/**/*.mjs',
    'dist/**/*.html',
  ]);
  const emDash = /\u2014|&(?:mdash|#0*8212|#x0*2014);/i;
  for (const path of files) {
    assert.doesNotMatch(read(path), emDash, path);
  }
});

test('Astro components do not hardcode hex colours', () => {
  for (const path of globSync('src/**/*.astro')) {
    assert.doesNotMatch(read(path), /#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})\b/i, path);
  }
});

test('the homepage identifies the audit and gives an example of a check', () => {
  const home = read('dist/index.html');
  const heading = home.match(/<h1\b[^>]*>(.*?)<\/h1>/s);
  assert.ok(heading);
  assert.match(heading[1], /ISO 27001 audit/i);
  assert.match(home, /Google Workspace[^.]*two-step verification/i);
});

test('visitors can reach sign-in, privacy and the same contact address from the homepage', () => {
  const home = read('dist/index.html');
  const privacy = read('dist/privacy/index.html');
  assert.match(home, /href="https:\/\/app\.trustkeep\.io\/login"/);
  assert.match(home, /href="\/privacy\/"/);
  const contact = home.match(/href="mailto:[^"]+"/);
  assert.ok(contact);
  assert.ok(privacy.includes(contact[0]));
});
