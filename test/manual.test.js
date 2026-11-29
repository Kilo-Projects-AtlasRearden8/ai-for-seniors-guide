import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

function exists(file) {
  return fs.existsSync(path.join(ROOT, file));
}

const DOCS = ['docs/index.md', 'docs/01-chatbots.md', 'docs/02-video-calls.md', 'docs/03-photo-sharing.md', 'docs/04-scams.md'];

test('all docs exist', () => {
  for (const doc of DOCS) {
    assert.ok(exists(doc), `missing ${doc}`);
  }
});

test('docs total at least 3000 words', () => {
  let total = 0;
  for (const doc of DOCS) {
    const text = read(doc);
    const words = text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w));
    total += words.length;
  }
  assert.ok(total >= 3000, `expected at least 3000 words across docs, got ${total}`);
});

test('every markdown local link resolves to an existing file', () => {
  const linkRe = /\[([^\]]*)\]\(([^)]+)\)/g;
  for (const doc of DOCS) {
    const text = read(doc);
    let match;
    while ((match = linkRe.exec(text)) !== null) {
      const target = match[2];
      if (target.startsWith('http://') || target.startsWith('https://')) continue;
      if (target.startsWith('#')) continue;
      const targetPath = path.join(path.dirname(path.join(ROOT, doc)), target);
      assert.ok(fs.existsSync(targetPath), `broken link in ${doc}: ${target}`);
    }
  }
});

test('site HTML files exist', () => {
  const pages = ['site/index.html', 'site/chatbots.html', 'site/video-calls.html', 'site/photo-sharing.html', 'site/scams.html'];
  for (const page of pages) {
    assert.ok(exists(page), `missing ${page}`);
  }
  assert.ok(exists('site/assets/style.css'), 'missing stylesheet');
});

test('every HTML internal link resolves to an existing file', () => {
  const pages = ['site/index.html', 'site/chatbots.html', 'site/video-calls.html', 'site/photo-sharing.html', 'site/scams.html'];
  const linkRe = /(?:href|src)="([^"]+)"/g;
  for (const page of pages) {
    const text = read(page);
    let match;
    while ((match = linkRe.exec(text)) !== null) {
      const target = match[1];
      if (target.startsWith('http://') || target.startsWith('https://')) continue;
      const targetPath = path.join(path.dirname(path.join(ROOT, page)), target);
      assert.ok(fs.existsSync(targetPath), `broken link in ${page}: ${target}`);
    }
  }
});

test('README has a Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^## Usage/m.test(readme), 'README missing ## Usage section');
  assert.ok(/```/.test(readme), 'README missing code block with commands');
  assert.ok(/npm test/.test(readme), 'README missing npm test command');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README does not credit Asdale Dynamics, LLC');
});

test('LICENSE has exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE missing exact copyright line');
});

test('no stubs, TODOs, or placeholders', () => {
  const files = DOCS.concat([
    'README.md', 'LICENSE', 'site/index.html', 'site/chatbots.html',
    'site/video-calls.html', 'site/photo-sharing.html', 'site/scams.html',
    'site/assets/style.css', 'package.json'
  ]);
  const bad = /TODO|FIXME|PLACEHOLDER|xxx|lore ipsum|lorem ipsum/gi;
  for (const file of files) {
    const text = read(file);
    assert.ok(!bad.test(text), `${file} contains placeholder/stub text`);
  }
});
