// Revisa los gestos sin navegador: canales inexistentes, NaN, principio y final fuera de la postura neutra, saltos bruscos, bucles y efectos.
//   node pruebas/salud.mjs [grupo]
import { NEUTRA, COSAS } from '../src/base.js'; import { EFECTOS } from '../src/efectos.js'; import { ANDARES } from '../src/andares.js';
const grupos = process.argv[2] ? [process.argv[2]] : ['alegria', 'animo', 'cuerpo', 'trabajo', 'andares']; let mal = 0; const di = (...a) => { mal++; console.log('MAL', ...a); };
// limites de lo que se ve bien; giro y vuelta aparte
const LIM = { y: [-.01, 1.3], dx: [-.8, .8], giro: [-1.6, 1.6], cabeceo: [-.5, .75], ladeo: [-.45, .45], chafado: [-.25, .35], hundir: [-.05, .34], alaI: [-2.4, 3.3], alaD: [-2.4, 3.3], frI: [0, 1.1], frD: [0, 1.1], frY: [-.5, .9], pupila: [.35, 1.25], ceja: [-.1, .24], cejaRot: [-.7, .7], boca: [-.8, 2], corazon: [0, 1.3], estrella: [0, 1.3], espiral: [0, 1.2], visera: [0, .7], pieIy: [0, .5], pieDy: [0, .5], oculto: [0, 1] };
const nueva = (o = {}, mem = {}) => ({ ...NEUTRA, ...o, cosas: {}, mem });
function mira(id, p) {
  for (const k in p) if (k !== 'cosas' && k !== 'mem' && !(k in NEUTRA)) return di(id, 'canal inexistente:', k);
  for (const k in NEUTRA) { if (!Number.isFinite(p[k])) return di(id, 'no es un numero:', k, p[k]); const l = LIM[k]; if (l && (p[k] < l[0] - 1e-6 || p[k] > l[1] + 1e-6)) return di(id, `fuera de limites: ${k}=${p[k].toFixed(2)} [${l}]`); }
  for (const c in p.cosas) { if (!COSAS.includes(c)) return di(id, 'objeto inexistente:', c); for (const k in p.cosas[c]) if (k !== 'ala' && !Number.isFinite(p.cosas[c][k])) return di(id, 'objeto con valor no numerico:', c, k); }
}
const SALTO = new Set(['vuelta', 'gota1', 'gota2', 'sudor']);
for (const g of grupos) {
  if (g === 'andares') { for (const [n, a] of Object.entries(ANDARES)) for (let i = 0; i < 200 && mal < 40; i++) { const p = nueva({ giro: .95 }); a.f(p, { and: 1, s: Math.sin(i * .1), c: Math.cos(i * .1), t: i / 30, dir: 1 }); const m = mal; mira('andar ' + n, p); const q = nueva(); a.f(q, { and: 0, s: Math.sin(i * .1), c: Math.cos(i * .1), t: i / 30, dir: 1 }); for (const k in NEUTRA) if (Math.abs(q[k] - NEUTRA[k]) > .02) { di('andar ' + n, 'con and=0 no queda quieto:', k); break; } if (mal > m) break; } continue; }
  const G = await import(`../src/gestos/${g}.js`);
  for (const [n, q] of Object.entries(G.GESTOS)) {
    const id = `${g}.${n}`, D = q.dur; if (!(D > .5 && D < 9)) di(id, 'duracion rara', D); if (!G.NOMBRES[n]) di(id, 'sin nombre visible');
    for (const ini of [{}, { giro: .7, cabeceo: .1, miraX: 1 }, { giro: -.7 }]) {
      let ant = null, m = mal; const mem = {};
      for (let i = 0; i <= Math.ceil(D * 60) && mal === m; i++) { const t = Math.min(i / 60, D), p = nueva(ini, mem); q.f(p, t); mira(id + ` t=${t.toFixed(2)}`, p);
        if (ant) for (const k in NEUTRA) if (!SALTO.has(k) && Math.abs(p[k] - ant[k]) > (k.startsWith('mira') ? .9 : .62)) { di(id, `salto brusco de ${k} en t=${t.toFixed(2)}: ${ant[k].toFixed(2)} a ${p[k].toFixed(2)}`); break; }
        if (ant) for (const c of new Set([...Object.keys(p.cosas), ...Object.keys(ant.cosas)])) { const a = ant.cosas[c]?.e ?? 0, b = p.cosas[c]?.e ?? 0; if (Math.abs(a - b) > .45) { di(id, `el objeto ${c} aparece o desaparece de golpe en t=${t.toFixed(2)}`); break; } }
        ant = p; }
      for (const [t, cual] of [[0, 'principio'], [D, 'final']]) { const p = nueva(ini), r = nueva(ini); q.f(p, t); for (const k in NEUTRA) if (k !== 'vuelta' && Math.abs(p[k] - r[k]) > .06) { di(id, `${cual} fuera de la postura de partida: ${k}=${p[k].toFixed(2)}`); break; } if (k0(p)) di(id, `${cual} con un objeto a la vista`); const v = p.vuelta / (2 * Math.PI); if (Math.abs(v - Math.round(v)) > .01) di(id, `${cual} a media vuelta`); }
    }
    if (q.bucle) { const [a, b] = q.bucle, A = nueva(), B = nueva(); q.f(A, a); q.f(B, b); for (const k in NEUTRA) if (!SALTO.has(k) && Math.abs(A[k] - B[k]) > .12) di(id, `el bucle no empalma: ${k} ${A[k].toFixed(2)} / ${B[k].toFixed(2)}`); if (!(a < b && b < D)) di(id, 'bucle mal puesto'); }
    let ta = -1; for (const [t, e] of q.efectos || []) { if (t < ta) di(id, 'efectos sin ordenar'); ta = t; if (t > D) di(id, 'efecto despues del final'); if (!(G.EFECTOS[e] || EFECTOS[e])) di(id, 'efecto inexistente:', e); }
  }
  for (const n of G.ESPONTANEOS) if (!G.GESTOS[n]) di(g, 'espontaneo inexistente:', n);
  for (const [, n] of G.PALABRAS) if (!G.GESTOS[n]) di(g, 'palabra a gesto inexistente:', n);
}
if (!process.argv[2]) { const v = {}; for (const g of grupos.slice(0, 4)) { const G = await import(`../src/gestos/${g}.js`); for (const k of ['GESTOS', 'EFECTOS', 'FORMAS']) for (const n in G[k]) { const c = k + '.' + n; if (v[c]) di(`${n} repetido en ${v[c]} y ${g} (${k})`); v[c] = g; } } }
function k0(p) { return Object.values(p.cosas).some((c) => c.e > .05); }
console.log(mal ? `${mal} problemas` : 'todo bien'); process.exit(mal ? 1 : 0);
