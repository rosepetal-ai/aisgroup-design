// Busca gestos en los que Cubit o un objeto tocan el borde del lienzo (se verian cortados).  node pruebas/recorte.mjs
import { chromium } from 'playwright-core'; import { pagina } from './monta.mjs';
const html = await pagina(), b = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), K = 6; let mal = 0;
await Promise.all(Array.from({ length: K }, async (_, k) => {
  const p = await b.newPage({ viewport: { width: 900, height: 460 } }); p.setDefaultTimeout(120000); await p.setContent(html); await p.waitForFunction(() => window.cubit);
  const r = await p.evaluate(([k, K]) => {
    const l = document.querySelector('#caja canvas'), c = document.createElement('canvas'), w = c.width = l.width, h = c.height = l.height, g = c.getContext('2d', { willReadFrequently: true }), R = [];
    cubit._para(); const q = (s) => { for (let i = 0; i < s * 60; i++) cubit._paso(1 / 60, true); };
    for (const n of cubit.gestos.filter((_, i) => i % K === k)) {
      q(1); cubit.haz(n); const D = cubit.dur(n), toca = {};
      for (let t = 0; t < D; t += 1 / 15) {
        for (let i = 0; i < 3; i++) cubit._paso(1 / 60, true); cubit._paso(1 / 60);
        const corte = parseFloat((l.style.clipPath.match(/0 ([\d.]+)px/) || [])[1]) || 0; g.clearRect(0, 0, w, h); g.drawImage(l, 0, 0);
        const max = (x, y, a, b) => { const d = g.getImageData(x, y, a, b).data; let m = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 60) m++; return m; };
        for (const [lado, m] of [['arriba', max(0, 0, w, 1)], ['izquierda', max(0, 0, 1, h)], ['derecha', max(w - 1, 0, 1, h)], ['abajo', corte ? 0 : max(0, h - 1, w, 1)]]) if (m) { (toca[lado] ||= [t, t, 0])[1] = t; toca[lado][2] = Math.max(toca[lado][2], m); }
      }
      for (const [lado, [a, z, m]] of Object.entries(toca)) R.push(`${n}: se corta por ${lado}, de ${a.toFixed(2)} a ${z.toFixed(2)} s, hasta ${m} px`);
    } return R;
  }, [k, K]);
  for (const x of r) { mal++; console.log('MAL', x); }
}));
await b.close(); console.log(mal ? `${mal} cortes` : 'nada se corta');
