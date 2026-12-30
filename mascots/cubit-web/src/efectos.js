// Particulas y letreros comunes. Coordenadas en unidades del modelo desde los pies: x a la derecha, y hacia arriba.
import { azar } from './base.js';

/** formas SVG (viewBox 24): nombre: [path, color] */
export const FORMAS = {
  corazon: ['M12 21C4 14 2 11 2 7.500A5.300 5.300 0 0 1 12 5a5.300 5.300 0 0 1 10 2.500C22 11 20 14 12 21z', '#ff3b62'],
  estrella: ['M12 2l3 6.700 7.200.7-5.400 4.900 1.600 7.200L12 17.700 5.600 21.500l1.600-7.200L1.800 9.400 9 8.700z', '#ffb800'],
  nota: ['M9 3l11-2v14.500a3.500 3 0 1 1-2-2.700V6L11 7.300v11.200a3.500 3 0 1 1-2-2.700z', '#5b78c9'],
  brillo: ['M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z', '#ffb800'],
  humo: ['M7 19a5 5 0 0 1-1-9.900A6 6 0 0 1 17.500 7 6 6 0 0 1 18 19z', '#9aa3bd'],
};

/** letrero que aparece junto a la cabeza */
export const letrero = (suelta, txt, color, x, y, tam, ms = 1200) => suelta(txt, x, y, tam, [[0, 0, -.1, .3], [1, 0, .08, 1.15], [1, 0, .05, 1], [1, 0, .05, 1], [0, 0, .25, 1]], ms, `color:${color}`);

/**
 * suelta(formaOTexto, x, y, tam, pasos, ms, css): pasos = [[opacidad, dx, dy, escala, grados], ...]. u: pixeles por unidad.
 * lado: -1 o 1 al azar. q: desvio al azar entre -.3 y .3
 */
export const EFECTOS = {
  flash: ({ suelta, u }) => suelta('', -3, 4.4, 1, [[0, 0, 0, .2], [1, 0, 0, 1], [.6, 0, 0, 1.05], [0, 0, 0, 1.15]], 420, `width:${u * 6}px;height:${u * 6}px;border-radius:50%;background:radial-gradient(closest-side,#fff,rgba(190,220,255,.75) 35%,transparent)`),
  corazon: ({ suelta, lado, q }) => suelta('corazon', lado * azar(.7, 1.2) - .2, 1.9, azar(.3, .5), [[0, 0, 0, .3], [1, q, .4, 1, q * 40], [1, -q, .8, 1, -q * 40], [0, q, 1.3, .8]], 1500),
  nota: ({ suelta, lado, q }) => suelta('nota', lado * azar(.9, 1.2) - .2, 2, .42, [[0, 0, 0, .4], [1, q, .35, 1, -15], [1, -q, .7, 1, 15], [0, q, 1.1, .9]], 1500),
  humo: ({ suelta }) => { for (const s of [-1, 1]) suelta('humo', s * .95 - .2, 2.5, .4, [[0, 0, 0, .3], [.95, s * .3, .15, 1], [0, s * .7, .4, 1.5]], 700); },
  brillo: ({ suelta }) => suelta('brillo', .55, 2.35, .6, [[0, 0, 0, 0], [1, .1, .05, 1.1, 45], [0, .15, .1, 0, 120]], 750),
  estrellas: ({ suelta }) => { for (let i = 0; i < 4; i++) { const f = i * Math.PI / 2, r = [0, 1, 2, 3, 4, 5, 6].map((j) => [j % 6 ? 1 : 0, 1.05 * Math.cos(f + j * .9), .22 * Math.sin(f + j * .9), 1, j * 30]); suelta('estrella', -.15, 2.75, .32, r, 1150); } },
  confeti: ({ suelta, u }) => { for (let i = 0; i < 12; i++) { const x = azar(-1.7, 1.7), y = azar(.5, 1.4); suelta('', 0, 1.8, .1, [[1, 0, 0, 1], [1, x * .8, y, 1, azar(90, 300)], [1, x, y * .3, 1, azar(300, 500)], [0, x * 1.1, -1.3, 1, azar(500, 700)]], azar(1000, 1500), `width:${u * .12}px;height:${u * .19}px;border-radius:2px;background:${['#e2262a', '#ffb800', '#1e86e6', '#ff8412', '#2fb67c'][i % 5]}`); } },
  z: ({ suelta }) => suelta('z', 1.05, 2.1, .42, [[0, 0, 0, .6], [1, .15, .3, .8], [0, .5, .9, 1.2]], 2200, 'color:#5b78c9'),
  achis: ({ suelta }) => letrero(suelta, '¡achís!', '#5b78c9', 1.15, 2.45, .38),
  ja: ({ suelta, lado }) => letrero(suelta, 'ja', '#ff8412', lado * 1.25 - .2, azar(2, 2.5), .42, 750),
  '!': ({ suelta }) => letrero(suelta, '!', '#e2262a', .95, 2.85, .8),
  '?': ({ suelta }) => letrero(suelta, '?', '#1e86e6', .95, 2.85, .75),
};
