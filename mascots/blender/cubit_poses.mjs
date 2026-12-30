// The pose of every part of the web Cubit at the chosen moment of each gesture.
//   node cubit_poses.mjs ../cubit-web cubit_expressions.json cubit_poses.json   (npm ci in ../cubit-web first; needs Chrome, or CHROME_PATH)
// cubit_expressions.json: [expression, gesture, second]
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const dir = path.resolve(process.argv[2]), req = createRequire(dir + '/x.js');
const { build } = req('esbuild'), { chromium } = req('playwright-core');
const S = JSON.parse(fs.readFileSync(process.argv[3]));
const src = `import { montarCubit } from './src/cubit.js'; import { crearMotor } from './src/motor_three.js';
window.monta = (caja, modelo) => { let N; const c = montarCubit(caja, { modelo, crearMotor: (l, g) => { const m = crearMotor(l, g); N = m.nodos; return m; } });
 c._nodos = () => Object.fromEntries(Object.entries(N).map(([k, o]) => [k, { t: o.position.toArray(), q: o.quaternion.toArray(), s: o.scale.toArray(), v: o.visible }])); return c; };`;
const js = (await build({ stdin: { contents: src, resolveDir: dir }, bundle: true, write: false, format: 'iife' })).outputFiles[0].text;
const b = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 900, height: 500 } }); p.on('pageerror', e => console.log('ERR', e.message));
await p.setContent('<div id=caja style="margin:250px 50px 0;height:60px"><input></div>'); await p.addScriptTag({ content: js });
const out = await p.evaluate(async ([S, m]) => { const modelo = Uint8Array.from(atob(m), c => c.charCodeAt(0)).buffer, R = {};
  Math.random = () => .5;
  for (const [id, g, t] of S) { document.querySelectorAll('[data-cubit]').forEach(e => e.remove()); const c = monta(document.querySelector('#caja'), modelo); c._para(); for (let i = 0; i < 20; i++) c._paso(1 / 60, true);
    if (g === 'duerme') c.duerme(); else if (g) c.haz(g); if (g) for (let i = 0; i < t * 60; i++) c._paso(1 / 60, true); c._paso(1 / 600, false); R[id] = c._nodos(); c.destruir(); }
  return R; }, [S, fs.readFileSync(dir + '/cubit.glb').toString('base64')]);
fs.writeFileSync(process.argv[4], JSON.stringify(out)); await b.close(); console.log(Object.keys(out).length, 'poses');
