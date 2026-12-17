// The studio's first piece starts the setup in the background; a second call while it runs must not start another.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const data = fs.mkdtempSync(path.join(os.tmpdir(), 'ais-setup-'));
process.env.AIS_PLUGIN_DATA = data;
const { setupRunning, startSetup, SETUP_LOG } = await import('../../scripts/setup.mjs');
test.after(() => fs.rmSync(data, { recursive: true, force: true }));

test('a running studio adopts the new plugin venv and respects an explicit Python override', async t => {
  const { PATH, AIS_PYTHON } = process.env;
  t.after(() => {
    process.env.PATH = PATH;
    if (AIS_PYTHON === undefined) delete process.env.AIS_PYTHON;
    else process.env.AIS_PYTHON = AIS_PYTHON;
  });
  delete process.env.AIS_PYTHON;
  t.mock.method(os, 'userInfo', () => ({ homedir: data }));
  const { pythonPath, useVenv, bin } = await import('../../scripts/setup.mjs?upgrade');
  const current = bin('python');
  const legacy = path.join(data, '.cache/ais-group-design', path.relative(data, current));
  const create = file => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, '');
  };
  create(legacy);
  useVenv();
  assert.equal(pythonPath(), legacy);
  create(current);
  assert.equal(pythonPath(), current, 'the next readiness check must use the new environment');
  useVenv();
  assert.equal(process.env.PATH.split(path.delimiter)[0], path.dirname(current));
  process.env.AIS_PYTHON = legacy;
  useVenv();
  assert.equal(pythonPath(), legacy);
});

test('a setup already running is not started again, and a finished one no longer counts', () => {
  assert.equal(SETUP_LOG, path.join(data, 'setup.log'));
  fs.writeFileSync(path.join(data, 'setup.lock'), String(process.pid));
  assert.equal(setupRunning(), true);
  startSetup();
  assert.equal(fs.existsSync(SETUP_LOG), false, 'a second setup was started');

  fs.writeFileSync(path.join(data, 'setup.lock'), '999999999');
  assert.equal(setupRunning(), false);
});
