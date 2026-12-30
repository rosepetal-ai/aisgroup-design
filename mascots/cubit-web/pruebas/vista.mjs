// Hoja de fotogramas, sin tocar dist/ ni prueba.html:
//   node pruebas/vista.mjs <grupo> <salida.png> <gesto|anda-nombre|duerme> [...] [--n 8] [--desde s] [--hasta s] [--alto 112] [--fondo oscuro] [--ancho 210] [--ciego 1: numeros en vez de nombres]
import { chromium } from 'playwright-core'; import { pagina } from './monta.mjs';
const av = process.argv.slice(2), op = {}; for (let i = 0; i < av.length;) if (av[i].startsWith('--')) { op[av[i].slice(2)] = av[i + 1]; av.splice(i, 2); } else i++;
const [grupo, sal, ...gs] = av, n = +(op.n || 8), an = +(op.ancho || 210), html = await pagina(grupo);
const b = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const p = await b.newPage({ viewport: { width: 900, height: 460 }, deviceScaleFactor: 1.5, colorScheme: op.fondo === 'oscuro' ? 'dark' : 'light' }); p.setDefaultTimeout(60000);
  p.on('pageerror', (e) => console.log('ERROR', e.message)); p.on('console', (e) => e.type() === 'error' && console.log('CONSOLA', e.text()));
  await p.setContent(html); await p.waitForFunction(() => window.cubit); const o = [];
  await p.evaluate(() => { cubit._para(); const q = (s) => { for (let i = Math.round(s * 60); i--;) { cubit._paso(1 / 60, i > 0); window._t += 1 / 60; for (const x of document.querySelectorAll('#caja span')) for (const y of x.getAnimations()) if (y._t0 == null) { y._t0 = window._t; y.pause(); } } }; window._t = 0; window._q = q; cubit.ve(430); q(4); document.querySelectorAll('h1,.nota').forEach((e) => (e.style.visibility = 'hidden')); });
  for (const g of gs) {
    const D = await p.evaluate((g) => { document.querySelectorAll('#caja span').forEach((e) => e.remove()); if (g.startsWith('anda-')) { cubit.ve(120); _q(5); cubit.ve(800, g.slice(5)); return 2.4; } if (g === 'duerme') { cubit.duerme(); return 4; } if (!cubit.gestos.includes(g)) return 0; cubit.haz(g); return cubit.dur(g); }, g);
    if (!D) { console.log('no existe el gesto', g); continue; }
    const a = +(op.desde ?? D * .04), z = Math.min(+(op.hasta ?? D * .98), D + 1); let t = 0;
    for (let i = 0; i < n; i++) {
      const q = a + (z - a) * i / Math.max(1, n - 1);
      const r = await p.evaluate(([d]) => { _q(d); for (const x of document.querySelectorAll('#caja span')) for (const y of x.getAnimations()) { y.pause(); y.currentTime = ((window._t - y._t0) * 1000); if (y.currentTime >= y.effect.getTiming().duration) y.finish(); } const c = document.querySelector('#caja canvas').parentNode.getBoundingClientRect(); return { x: c.left, y: c.top }; }, [q - t]); t = q;
      o.push([(await p.screenshot({ clip: { x: Math.max(0, r.x - an / 2), y: r.y - 185, width: an, height: 205 + (an - 210) / 1.6 } })).toString('base64'), op.ciego ? (i ? '' : `${gs.indexOf(g) + +op.ciego}`) : `${i ? '' : g + ' '}${q.toFixed(2)}s`]);
    }
    await p.evaluate(() => { _q(1.6); cubit.ve(430); _q(4); });
  }
  const col = Math.min(n, 8); await p.setViewportSize({ width: col * (an + 3), height: 300 });
  await p.setContent(`<body style="margin:0;background:#fff;color:#000;display:grid;grid-template-columns:repeat(${col},${an}px);gap:3px;font:13px sans-serif">` + o.map(([s, e]) => `<div>${e}<br><img width=${an} src="data:image/png;base64,${s}"></div>`).join(''));
  await p.screenshot({ path: sal, fullPage: true }); console.log('ok', sal);
} finally { await b.close(); }
