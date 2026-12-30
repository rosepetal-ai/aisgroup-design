// empaqueta la pagina de prueba en memoria. grupo: solo ese archivo de src/gestos (o 'andares') debe estar bien; los demas, si fallan, se dejan vacios
import { build, transform } from 'esbuild'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VACIO = "export const TITULO='',NOMBRES={},GESTOS={},FORMAS={},EFECTOS={},ESPONTANEOS=[],PALABRAS=[];";
export async function pagina(grupo) {
  const tolera = { name: 'tolera', setup(b) { b.onLoad({ filter: /src\/gestos\/\w+\.js$|src\/andares\.js$/ }, async (a) => {
    const s = fs.readFileSync(a.path, 'utf8'); if (path.basename(a.path, '.js') === grupo) return { contents: s };
    try { await transform(s); return { contents: s }; } catch { return { contents: a.path.endsWith('andares.js') ? s : VACIO }; } }); } };
  const js = (await build({ entryPoints: [RAIZ + '/src/entrada_three.js'], bundle: true, minify: false, format: 'iife', globalName: 'Cubit', write: false, plugins: [tolera] })).outputFiles[0].text;
  return fs.readFileSync(RAIZ + '/src/prueba.html', 'utf8').replace(/<link rel="stylesheet"[^>]*>/, '').replace('/*PESOS*/null', '{three:{gzip:1},modelo:{gzip:1}}').replace('/*THREE*/', () => js.replace(/<\/script/gi, '<\\/script')).replace('MODELO_B64', () => fs.readFileSync(RAIZ + '/cubit.glb').toString('base64'));
}
