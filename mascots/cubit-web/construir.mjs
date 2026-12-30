// node construir.mjs  -> dist/ (archivos para integrar) y prueba.html (todo en uno)
import { build } from 'esbuild'; import fs from 'fs'; import z from 'zlib';
fs.mkdirSync('dist', { recursive: true }); const kb = {}; const js = {};
const mide = (b) => ({ total: b.length, gzip: z.gzipSync(b, { level: 9 }).length, brotli: z.brotliCompressSync(b).length });
for (const m of ['three']) {
  await build({ entryPoints: [`src/entrada_${m}.js`], bundle: true, minify: true, format: 'esm', outfile: `dist/cubit-${m}.js`, legalComments: 'none', banner: { js: '/*! Incluye three.js (MIT, © three.js authors) y meshoptimizer (MIT, © Arseny Kapoulkine) */' } });
  kb[m] = mide(fs.readFileSync(`dist/cubit-${m}.js`));
  js[m] = (await build({ entryPoints: [`src/entrada_${m}.js`], bundle: true, minify: true, format: 'iife', globalName: 'Cubit', write: false, legalComments: 'none' })).outputFiles[0].text;
}
fs.copyFileSync('cubit.glb', 'dist/cubit.glb'); kb.modelo = mide(fs.readFileSync('cubit.glb')); console.log(kb);
const seguro = (s) => s.replace(/<\/script/gi, '<\\/script');
const h = fs.readFileSync('src/prueba.html', 'utf8').replace('/*PESOS*/null', () => JSON.stringify(kb)).replace('/*THREE*/', () => seguro(js.three)).replace('MODELO_B64', () => fs.readFileSync('cubit.glb').toString('base64'));
fs.writeFileSync('prueba.html', h);
