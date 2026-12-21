import test from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Each Studio process reads the setting once, before setup or any download.
function library(setting) {
  const module = new URL('../../scripts/media.mjs', import.meta.url);
  const result = spawnSync(process.execPath, ['--input-type=module', '-e',
    `import { MEDIA_HOME } from ${JSON.stringify(module.href)}; process.stdout.write(MEDIA_HOME);`], {
    env: { ...process.env, AIS_MEDIA_LIBRARY: setting }, encoding: 'utf8',
  });
  assert.equal(result.status, 0, result.stderr);
  return result.stdout;
}

const home = os.userInfo().homedir;
test('pasting a quoted media path preserves spaces and apostrophes', () => {
  const folder = path.join(home, "Team's AIS Media");
  for (const setting of [folder, `  "${folder}"  `, `'${folder}'`]) {
    assert.equal(library(setting), folder);
  }
});

test('home shortcuts resolve to the account folder even when quoted', () => {
  for (const setting of ['~/AIS Media', '"$HOME/AIS Media"', '${HOME}/AIS Media']) {
    assert.equal(library(setting), path.join(home, 'AIS Media'));
  }
});

test('blank settings and ambiguous paths always use the shared cache', () => {
  const cache = path.join(home, '.cache/ais-group-design/media');
  for (const setting of ['', '  ', '""', 'media', './assets', '../media', '~other/media', '$HOME_COPY/media']) {
    assert.equal(library(setting), cache, setting);
  }
});

test('setup explains how to correct a relative media folder', () => {
  const setup = fileURLToPath(new URL('../../scripts/setup.mjs', import.meta.url));
  const check = spawnSync(process.execPath, [setup, '--check'], {
    env: { ...process.env, AIS_MEDIA_LIBRARY: 'media' }, encoding: 'utf8',
  });
  assert.match(check.stdout, /Media library folder.*absolute path.*shared cache/i);
});
