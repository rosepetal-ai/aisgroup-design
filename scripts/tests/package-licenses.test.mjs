import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const lock = JSON.parse(read('package-lock.json')).packages;
const design = read('packages/design/LICENSE');
const notice = design.slice(design.indexOf('Copyright (c) 2023 unovue'));

test('the design package, its vendored copy and the lint bundle retain the component licence', t => {
  const vendor = 'plugin/skills/live-animation/templates/explainer/vendor/aisgroup/design';
  assert.equal(read(vendor + '/LICENSE'), design);
  assert.equal(JSON.parse(read(vendor + '/package.json')).license, 'SEE LICENSE IN LICENSE');
  assert.match(notice, /Permission is hereby granted/);
  assert.match(notice, /THE SOFTWARE IS PROVIDED/);

  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'ais-pack-'));
  t.after(() => fs.rmSync(out, { recursive: true, force: true }));
  for (const dir of ['packages/design', 'packages/lint']) {
    // Include prepack so the assertion covers the registry files copied into design-lint.
    const cwd = path.join(root, dir);
    const name = execFileSync('npm', ['pack', '--silent', '--pack-destination', out],
      { cwd, encoding: 'utf8', shell: process.platform === 'win32' }).trim().split('\n').at(-1);
    const packed = file => execFileSync('tar', ['-xOf', path.join(out, name), 'package/' + file], { encoding: 'utf8' });
    const manifest = JSON.parse(packed('package.json'));
    assert.equal(manifest.license, 'SEE LICENSE IN LICENSE', dir);
    assert.equal(lock[dir].license, manifest.license, dir);
    assert.ok(packed('LICENSE').includes(notice), dir + ' is missing the shadcn-vue notice');
    if (dir === 'packages/lint') assert.match(packed('core/plugin/brand/registry/button.json'), /Button\.vue/);
  }
});
