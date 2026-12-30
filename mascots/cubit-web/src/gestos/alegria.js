// Gestos: Alegría y cariño. Cada gesto es una funcion f(p, t): recibe la postura del fotograma y la modifica.
import { suave, tramo, tiembla, salto, pon } from '../base.js';
import { letrero } from '../efectos.js';
const { sin, cos, PI, abs, max } = Math;

export const TITULO = 'Alegría y cariño';
/** nombre visible de cada gesto */
export const NOMBRES = { enamora: 'Enamorarse', rie: 'Reírse', celebra: 'Celebrar', presume: 'Presumir', guina: 'Guiñar', aplaude: 'Aplaudir', cosquillas: 'Cosquillas', asiente: 'Decir que sí', regala: 'Regalar una flor', beso: 'Lanzar un beso', abrazo: 'Dar un abrazo', emociona: 'Emocionarse', chocala: '¡Chócala!' };

/** pose a pose: t y luego parejas instante, valor; repetir un valor es aguantar la pose */
const claves = (t, ...k) => {
  if (t <= k[0]) return k[1];
  for (let i = 2; i < k.length; i += 2) if (t < k[i]) return k[i - 1] + (k[i + 1] - k[i - 1]) * suave((t - k[i - 2]) / (k[i] - k[i - 2]));
  return k[k.length - 1];
};
/** un impulso suelto que empieza en a y dura d */
const golpe = (t, a, d) => (t > a && t < a + d ? sin(PI * (t - a) / d) : 0);
const golpes = (t, d, ...ts) => ts.reduce((s, a) => s + golpe(t, a, d), 0);
/** de frente, mirando a quien mira y sin parpadeos sueltos que estropeen la pose */
const deFrente = (p, k) => { p.giro *= 1 - k; p.miraX *= 1 - k; p.miraY *= 1 - k; p.parpado *= 1 - k; };
const recorre = (t, a, b) => (t > a && t < b ? (t - a) / (b - a) : -1);

const PALMAS = [.42, .76, 1.1, 1.36, 1.59, 1.82, 2.05];

export const GESTOS = {
  // lo ve, se queda tieso, flechazo, suspira a un lado y a otro, y se derrite
  enamora: { dur: 4.3, animo: 0.5, efectos: [[.56, 'flechazo'], [1.15, 'amorD'], [1.55, 'amorI'], [1.95, 'amorD'], [2.35, 'amorI'], [2.75, 'amorD'], [3.3, 'suspiro']], f(p, t) {
    const k = tramo(t, 0, .22, 3.8, 4.2), u = t % .8, late = t > .6 && t < 3 ? golpe(u, 0, .2) + .6 * golpe(u, .24, .2) : 0;
    deFrente(p, k);
    p.chafado += claves(t, 0, 0, .16, -.1, .36, -.1, .5, .2, .62, -.16, .82, 0, 2.95, 0, 3.25, .16, 3.65, .13, 3.95, -.05, 4.2, 0) + .035 * late;
    p.y += .22 * golpe(t, .54, .3); p.hundir += claves(t, .36, 0, .5, .12, .6, 0, 2.9, 0, 3.25, .27, 3.65, .27, 3.95, 0);
    p.o += .5 * tramo(t, .06, .14, .5, .56); p.pupila += .2 * tramo(t, .05, .2, .5, .6);
    p.corazon += claves(t, .52, 0, .62, 1.25, .8, 1, 2.86, 1, 3, 0) * (1 + .13 * late);
    p.alaI += claves(t, .36, 0, .5, -.12, .62, 1.9, .85, 1.7, 1.12, -1.32, 3.5, -1.32, 3.9, 0); p.alaD += claves(t, .36, 0, .5, -.12, .66, 1.5, .85, 1.3, 1.16, -1.08, 3.55, -1.08, 3.95, 0);
    const f = tramo(t, .84, 1.08, 3.65, 3.95); p.frI += f; p.frD += f; p.frY += f * claves(t, 2.9, .64, 3.2, .34);
    p.ladeo += claves(t, .9, 0, 1.25, .21, 1.8, .19, 2.15, -.2, 2.7, -.18, 3.1, .05, 3.6, .05, 4, 0);
    p.pieIy += .2 * tramo(t, 1.1, 1.3, 1.75, 1.95); p.pieIz += .7 * tramo(t, 1.1, 1.3, 1.75, 1.95); p.pieDy += .2 * tramo(t, 2, 2.2, 2.65, 2.85); p.pieDz += .7 * tramo(t, 2, 2.2, 2.65, 2.85);
    p.feliz += tramo(t, 2.98, 3.08, 3.76, 3.88); p.cabeceo += claves(t, .36, 0, .5, .12, .62, -.14, .9, -.06, 2.9, -.06, 3.25, .14, 3.7, .12, 4, 0);
    p.rubor += tramo(t, .5, .7, 3.8, 4.2); p.boca += .55 * tramo(t, .55, .65, 2.95, 3.2) - .1 * tramo(t, 3, 3.2, 3.8, 4.1); p.ceja += .13 * tramo(t, .05, .15, 2.9, 3.2); p.cejaRot += .2 * tramo(t, 1, 1.25, 1.8, 2.1) - .2 * tramo(t, 1.95, 2.2, 3.4, 3.8);
  } },
  // se aguanta la risa, revienta, se troncha a un lado y a otro aporreando el suelo, se seca la lagrima, se pone serio... y se le escapa otra
  rie: { dur: 4.2, animo: 0.4, efectos: [[.6, 'risaD'], [.86, 'risaI'], [1.14, 'risaD'], [1.6, 'risaI'], [1.72, 'lagrimas'], [1.84, 'risaD'], [2.18, 'risaI'], [2.26, 'lagrimas'], [2.42, 'risaD'], [3.5, 'risaI']], f(p, t) {
    const k = tramo(t, 0, .15, 3.8, 4.15), aguanta = tramo(t, .02, .16, .52, .6), serio = tramo(t, 3.02, 3.14, 3.42, 3.48);
    const bote = golpes(t, .26, .86, 1.14), izq = tramo(t, 1.4, 1.58, 1.98, 2.16), der = tramo(t, 2, 2.18, 2.52, 2.72), pum = golpes(t, .2, 1.56, 1.78, 2.14, 2.36);
    deFrente(p, k); tiembla(p, t, .7 * tramo(t, .2, .4, .52, .6) + .5 * serio);
    p.y += .2 * golpe(t, .54, .3) + .17 * bote + .15 * golpe(t, 3.48, .28); p.hundir += .1 * aguanta + .07 * (izq + der) + .07 * serio;
    p.chafado += .12 * aguanta - .19 * tramo(t, .56, .64, .72, .84) - .06 * bote + .09 * golpes(t, .16, 1.1, 1.38, 3.74) + .05 * (izq + der) + .07 * pum - .11 * tramo(t, 2.52, 2.66, 2.72, 2.9) + .07 * serio - .1 * golpe(t, 3.46, .26);
    p.cabeceo += claves(t, 0, 0, .2, .14, .54, .17, .66, -.34, 1.3, -.22, 1.56, .12, 2.5, .1, 2.68, -.04, 3.02, .02, 3.42, .1, 3.54, -.18, 3.8, -.1, 4.15, 0) - .1 * pum;
    p.ladeo += claves(t, .8, 0, .98, .14, 1.12, .1, 1.28, -.14, 1.4, -.12, 1.6, .3, 1.98, .26, 2.18, -.27, 2.5, -.24, 2.72, .02, 3, -.06, 3.42, .05, 3.6, -.12, 3.85, -.08, 4.15, 0);
    p.alaI += claves(t, 0, 0, .2, -.35, .54, -.35, .66, 1.7, .84, 1.1, 1.05, -1.2, 2.5, -1.15, 2.7, -1.7, 2.82, -1.3, 2.96, -1.68, 3.12, -.2, 3.42, -.25, 3.56, 1.2, 3.82, .5, 4.15, 0);
    p.alaD += claves(t, .54, 0, .66, 1.3, .84, .9, 1.02, 1.5, 1.2, .8, 1.36, 1.7, 1.56, 2, 1.98, 2, 2.2, 1.5, 2.5, 1.5, 2.72, .1, 3.42, -.2, 3.56, .8, 3.82, .3, 4.15, 0) - .95 * izq * pum + .5 * der * pum;   // aporrea el suelo
    p.frI += tramo(t, .86, 1.05, 2.98, 3.16); p.frY += claves(t, .86, 0, 1.05, .5, 1.4, .5, 1.6, .36, 2.5, .36, 2.7, .3, 2.98, .3, 3.16, 0);
    p.pieIz += .4 * golpe(t, .86, .26) + izq * (.35 + .75 * pum); p.pieIy += izq * (.16 + .16 * pum); p.pieDz += .5 * golpe(t, 1.14, .26) + der * (.35 + .75 * pum); p.pieDy += der * (.16 + .16 * pum);
    p.feliz += tramo(t, .56, .62, 3, 3.08) + tramo(t, 3.45, 3.5, 3.84, 3.94); p.rubor += tramo(t, .1, .4, 3.7, 4.1); p.visera += .3 * aguanta + .3 * serio; p.bajo += .55 * aguanta + .4 * serio;
    p.boca += -.55 * aguanta + claves(t, .56, 0, .64, .8, 2.4, .6, 2.8, .15, 3.02, .1, 3.12, -.55, 3.44, -.55, 3.52, .75, 3.8, .4, 4.15, 0) + .3 * (golpe(t, .6, .22) + bote + pum); p.ceja += claves(t, 0, 0, .2, -.03, .54, -.03, .64, .13, 2.5, .11, 3, .1, 3.12, 0, 3.42, 0, 3.52, .13, 3.8, .08, 4.15, 0); p.cejaRot += .25 * serio;
  } },
  // un ala, la otra, y el gran salto con vuelta; acaba clavando la pose
  celebra: { dur: 3.8, animo: 0.6, efectos: [[.42, 'brillo'], [1.72, 'confeti'], [2.32, 'confeti'], [2.42, 'destellos']], f(p, t) {
    salto(p, t, .24, .42, .5); salto(p, t, .8, .44, .62); salto(p, t, 1.62, .66, 1.12);
    p.vuelta += 2 * PI * suave((t - 1.64) / .6); const k = tramo(t, 0, .18, 3.3, 3.7); deFrente(p, k);
    p.hundir += .2 * tramo(t, .02, .14, .2, .28) + .28 * tramo(t, 1.3, 1.46, 1.56, 1.66) + .16 * tramo(t, 2.26, 2.34, 2.36, 2.5);
    p.alaI += claves(t, 0, 0, .16, -.1, .34, 2.75, .62, 2.6, .8, .5, 1.24, .7, 1.46, -.15, 1.58, -.15, 1.72, 2.7, 2.24, 2.6, 2.36, 1.3, 2.52, 2.55, 3.2, 2.45, 3.6, 0);
    p.alaD += claves(t, 0, 0, .16, -.1, .34, .7, .74, .4, .9, 2.75, 1.2, 2.6, 1.46, -.15, 1.58, -.15, 1.72, 2.7, 2.24, 2.6, 2.36, 1.1, 2.56, 2.15, 3.25, 2.05, 3.65, 0);
    p.ladeo += claves(t, .2, 0, .36, .16, .66, .1, .92, -.17, 1.24, -.1, 1.46, 0, 2.36, 0, 2.54, -.13, 3.2, -.12, 3.6, 0);
    p.cabeceo += claves(t, 0, 0, .14, .16, .3, -.12, 1.2, -.08, 1.46, .22, 1.58, .22, 1.7, -.15, 2.3, .1, 2.5, -.18, 3.2, -.16, 3.6, 0);
    p.chafado -= .1 * tramo(t, 2.44, 2.56, 3.15, 3.5);
    p.estrella += claves(t, 1.56, 0, 1.72, 1, 2.36, 1, 2.52, 1.25, 2.7, 1, 3.2, 1, 3.4, 0); p.feliz += tramo(t, .26, .32, 1.2, 1.3);
    p.boca += claves(t, 0, 0, .26, .5, 1.2, .5, 1.46, -.3, 1.58, -.3, 1.7, .8, 3.2, .7, 3.6, 0); p.ceja += .13 * tramo(t, .2, .3, 1.3, 1.44) + .15 * tramo(t, 1.6, 1.7, 3.2, 3.6); p.rubor += tramo(t, .2, .5, 3.3, 3.7);
    p.pieDy += .24 * tramo(t, 2.46, 2.58, 3.05, 3.2); p.pieDz += .6 * tramo(t, 2.46, 2.58, 3.05, 3.2);
  } },
  // coge aire, posa de medio lado, se atusa la cresta y mira de reojo a ver si lo han visto
  presume: { dur: 4, animo: 0.3, efectos: [[1.34, 'pulido'], [2.12, 'pulido'], [2.62, 'brillo']], f(p, t) {
    const k = tramo(t, 0, .25, 3.45, 3.9);
    p.parpado *= 1 - k; p.giro = p.giro * (1 - k) + claves(t, 0, 0, .2, -.15, .55, .62, 2.3, .58, 2.62, .3, 3.3, .3, 3.8, 0); p.miraY *= 1 - k; p.miraX = p.miraX * (1 - k) + claves(t, 2.36, 0, 2.5, -1, 3.2, -1, 3.5, 0);
    p.chafado += claves(t, 0, 0, .2, .12, .5, -.17, 2.3, -.14, 2.5, -.06, 2.7, -.13, 3.3, -.1, 3.7, 0); p.hundir += .13 * tramo(t, .04, .18, .22, .4);
    p.cabeceo += claves(t, 0, 0, .2, .13, .55, -.25, 2.3, -.22, 2.6, -.1, 3.3, -.1, 3.7, 0); p.frY -= .32 * tramo(t, .85, 1.1, 2.1, 2.4); p.ladeo += claves(t, .9, 0, 1.15, .12, 2.1, .1, 2.5, .15, 3.3, .13, 3.7, 0);
    p.alaI += claves(t, .2, 0, .5, .62, 3.2, .62, 3.7, 0); p.alaD += claves(t, .2, 0, .5, .5, .85, .5, 1.12, 3.2, 1.36, 2.65, 1.56, 3.2, 1.8, 2.65, 2.1, 3.15, 2.4, .7, 3.25, .7, 3.7, 0);
    p.crestaZ += claves(t, 1.12, 0, 1.36, -.2, 1.56, .05, 1.8, -.22, 2.1, .16, 2.3, -.06, 2.5, 0); p.crestaX -= .12 * tramo(t, .3, .5, 3.2, 3.6);
    p.feliz += tramo(t, .4, .5, 2.32, 2.42); p.visera += .34 * tramo(t, 2.3, 2.42, 3.3, 3.6); p.bajo += .3 * tramo(t, 2.3, 2.42, 3.3, 3.7);
    p.boca += claves(t, .2, 0, .5, -.35, 2.3, -.3, 2.55, .45, 3.3, .4, 3.8, 0); p.ceja += .1 * tramo(t, .3, .5, 2.2, 2.4) + .15 * golpes(t, .24, 2.6, 2.9); p.cejaRot += .3 * tramo(t, 2.3, 2.5, 3.3, 3.7); p.rubor += .8 * tramo(t, .5, .9, 3.4, 3.8);
    p.pieIz += .55 * golpes(t, .22, 2.62, 2.86, 3.1); p.pieIy += .05 * golpes(t, .22, 2.62, 2.86, 3.1); p.crestaZ += .07 * golpes(t, .22, 2.62, 2.86, 3.1);   // espera el piropo dando golpecitos con el pie
  } },
  // se inclina en plan complice, guiña con un chasquido y remata con la ceja
  guina: { dur: 2.3, efectos: [[.6, 'guino']], f(p, t) {
    const k = tramo(t, 0, .2, 1.85, 2.2); deFrente(p, k);
    p.ladeo += claves(t, 0, 0, .28, .13, .46, .13, .6, -.27, 1.25, -.25, 1.6, -.1, 1.8, -.1, 2.15, 0); p.dx += claves(t, .46, 0, .62, .16, 1.3, .16, 1.9, 0); p.y += .13 * golpe(t, .48, .2);
    p.chafado += claves(t, 0, 0, .28, .09, .46, .11, .58, -.1, .8, -.03, 1.3, -.03, 1.6, 0); p.cabeceo += claves(t, 0, 0, .3, .12, .46, .12, .6, -.07, 1.3, -.05, 1.8, 0);
    p.visera += .34 * tramo(t, .1, .26, .5, .56); p.inclina += claves(t, .4, 0, .56, -.2, 1.15, -.2, 1.4, 0); p.feliz += tramo(t, .5, .56, 1.14, 1.24);
    p.alaD += claves(t, .2, 0, .44, -.1, .6, 2.55, .78, 2.3, 1.2, 2.3, 1.5, .4, 1.9, 0); p.alaI += claves(t, .3, 0, .5, .3, 1.3, .35, 1.8, 0);
    p.boca += claves(t, 0, 0, .3, -.3, .48, -.3, .6, .75, 1.3, .6, 2.1, 0); p.cejaRot += claves(t, .1, 0, .3, .3, .5, .3, .6, -.2, 1.2, -.2, 1.5, 0); p.ceja += .06 * tramo(t, .1, .25, .5, .6) + .16 * golpes(t, .2, 1.36, 1.6); p.rubor += .8 * tramo(t, .5, .65, 1.8, 2.2);
    p.pieDy += .16 * tramo(t, .52, .64, 1.2, 1.4); p.pieDz += .5 * tramo(t, .52, .64, 1.2, 1.4);
  } },
  // tres palmadas grandes, se embala y termina con las alas al aire
  aplaude: { dur: 3.6, animo: 0.3, efectos: [...PALMAS.map((t, i) => [t, i % 2 ? 'plasI' : 'plasD']), [2.5, 'bravo']], f(p, t) {
    const k = tramo(t, 0, .2, 3.1, 3.5), f = tramo(t, .08, .28, 2.16, 2.32); deFrente(p, k);
    // c: 1 en cada palmada, 0 con las alas abiertas
    let c = 0; for (const [i, q] of PALMAS.entries()) { const d = i < 3 ? .15 : .1; c = max(c, 1 - suave((abs(t - q) - .02) / d)); }
    const viva = tramo(t, 2.24, 2.4, 3.05, 3.45), amp = claves(t, 1.1, 2.1, 1.3, 1.85, 2.1, 1.85), bote = golpes(t, .22, 1.37, 1.83), otro = golpe(t, 1.6, .22);
    p.frI += f; p.frD += f; p.frY += f * (.16 + .48 * c); p.alaI += -f * (1.42 - amp * (1 - c)) + 2.6 * viva; p.alaD += -f * (1.28 - amp * .85 * (1 - c)) + 2.1 * viva;
    p.chafado += .1 * f * c - .05 * f * (1 - c) - .1 * viva + .1 * tramo(t, 2.12, 2.22, 2.26, 2.34); p.y += .17 * (bote + otro) + .4 * golpe(t, 2.3, .36); p.pieIy += .2 * bote; p.pieIz += .5 * bote; p.pieDy += .2 * otro; p.pieDz += .5 * otro;
    p.ladeo += claves(t, .2, 0, .4, .12, .58, .1, .74, -.12, .92, -.1, 1.08, .12, 1.24, .08, 1.45, -.13, 1.72, .13, 1.95, -.12, 2.15, 0, 2.3, 0, 2.45, .11, 3, .1, 3.4, 0); p.cabeceo += .1 * f * c - .05 * f * (1 - c) - .14 * viva;
    p.feliz += tramo(t, 1.16, 1.24, 2.95, 3.06); p.pupila += .12 * tramo(t, .05, .2, 1.1, 1.2); p.boca += k * .4 + .4 * viva + .15 * f * (1 - c); p.rubor += tramo(t, .2, .5, 3.1, 3.5); p.ceja += k * .1;
  } },
  // da un respingo, se retuerce protegiendose la barriga y acaba pillado, con sonrisa
  cosquillas: { dur: 2, animo: 0.3, efectos: [[.3, 'risaD'], [.72, 'risaI']], f(p, t) {
    const k = tramo(t, 0, .1, 1.6, 1.95), w = tramo(t, .1, .2, .85, 1.25), s = sin((t - .1) * 20); deFrente(p, k);
    p.y += .3 * golpe(t, .01, .24); p.chafado += -.13 * golpe(t, .01, .2) + .1 * tramo(t, .2, .3, 1.05, 1.25) + .04 * w * abs(s) - .06 * tramo(t, 1.2, 1.3, 1.45, 1.7);
    p.ladeo += claves(t, 0, 0, .12, -.15, .5, -.08, .8, .1, 1.1, .08, 1.35, -.09, 1.6, -.08, 1.9, 0) + .15 * w * s; p.dx += .07 * w * s; p.hundir += .09 * tramo(t, .18, .3, 1.05, 1.25); p.cabeceo += .15 * tramo(t, .16, .3, 1.05, 1.25) - .06 * tramo(t, 1.2, 1.3, 1.5, 1.8);
    const f = tramo(t, .1, .22, 1.1, 1.35); p.frI += f; p.alaI += .9 * golpe(t, 0, .2) - 1.2 * f; p.frY += .55 * f; p.alaD += claves(t, 0, 0, .1, 1.9, .3, 1.6, 1, 1.5, 1.25, .2, 1.5, .2, 1.9, 0) + .5 * w * sin((t - .1) * 26);
    p.pieIy += .22 * w * max(0, s); p.pieDy += .22 * w * max(0, -s); p.pieIz += .5 * w * max(0, s); p.pieDz += .5 * w * max(0, -s);
    p.feliz += tramo(t, .02, .07, 1.12, 1.22); p.boca += claves(t, 0, 0, .1, .75, 1.05, .65, 1.25, -.1, 1.6, -.1, 1.9, 0) + .15 * w * s; p.rubor += tramo(t, .02, .15, 1.6, 1.95); p.ceja += .12 * tramo(t, .02, .1, 1, 1.2) + .15 * tramo(t, 1.2, 1.3, 1.5, 1.8); p.bajo += .3 * tramo(t, 1.1, 1.2, 1.6, 1.9);
  } },
  // coge impulso y asiente dos veces con todo el cuerpo; la tercera, chiquitita
  asiente: { dur: 1.9, efectos: [[.36, 'si']], f(p, t) {
    const k = tramo(t, 0, .15, 1.5, 1.85); deFrente(p, k); const n = claves(t, 0, 0, .17, -.55, .36, 1, .46, .95, .64, -.4, .82, .85, .92, .8, 1.1, -.12, 1.24, .35, 1.42, 0);
    p.cabeceo += .4 * n; p.chafado += .13 * n; p.hundir += .06 * max(0, n); p.feliz += tramo(t, .24, .32, .98, 1.08); p.bajo += k * .3; p.ceja += claves(t, 0, 0, .15, .14, .36, .04, .64, .14, .82, .04, 1.1, .12, 1.5, .1, 1.8, 0); p.boca += k * .45;
    p.alaD += claves(t, .1, 0, .36, .55, .64, .25, .82, .5, 1.1, .1, 1.5, 0); p.alaI += claves(t, .1, 0, .36, .35, .64, .5, .82, .3, 1.1, .1, 1.5, 0); p.crestaX += .22 * n; p.rubor += .6 * tramo(t, .2, .4, 1.5, 1.8); p.ladeo += claves(t, .17, 0, .36, .09, .5, .08, .82, -.1, .95, -.09, 1.2, .06, 1.5, .05, 1.8, 0);
  } },
  // la esconde detras, disimula silbando, mira de reojo, se retuerce de verguenza, se arma de valor y la ofrece sin atreverse a mirar
  regala: { dur: 6.4, animo: 0.5, efectos: [[.78, 'silba'], [1.02, 'silba'], [4.42, 'petalos'], [4.86, 'amorI'], [5.1, 'amorD'], [5.45, 'amorI']], f(p, t) {
    const k = tramo(t, 0, .25, 5.8, 6.3), valor = tramo(t, 2.68, 2.8, 4.3, 4.5), silba = tramo(t, .64, .72, 1.14, 1.22), reojo = tramo(t, 1.26, 1.36, 1.72, 1.82), corte = tramo(t, 1.86, 1.98, 2.3, 2.44); deFrente(p, k);
    p.giro += claves(t, .08, 0, .5, .6, 1.2, .62, 1.36, .3, 1.74, .3, 1.94, .6, 2.25, .5, 2.5, .15, 2.8, .4, 3.5, .38, 3.75, .12, 4.3, .12, 4.6, 0);
    p.miraX += claves(t, .3, 0, .45, 1, 1.15, 1, 1.25, -1, 1.75, -1, 1.85, 1, 2.3, 1, 2.45, 0, 3.45, 0, 3.6, -.6, 4.3, -.6, 4.45, 0); p.miraY += claves(t, .3, 0, .45, 1, 1.15, 1, 1.25, 0, 1.75, 0, 1.85, -1, 2.3, -1, 2.45, 0);
    p.ladeo += claves(t, .3, 0, .55, -.1, .78, -.15, .96, .02, 1.14, -.13, 1.32, .16, 1.75, .14, 1.94, -.24, 2.1, .02, 2.28, -.22, 2.5, 0, 2.62, 0, 2.8, -.22, 3.5, -.2, 3.75, .1, 3.92, .02, 4.1, .1, 4.3, .06, 4.55, 0, 4.8, .15, 5.15, .13, 5.4, -.13, 5.75, -.1, 6.1, 0);
    p.cabeceo += claves(t, .3, 0, .5, -.2, 1.15, -.18, 1.32, .1, 1.75, .1, 1.95, .2, 2.3, .2, 2.5, -.12, 2.66, .2, 2.8, -.1, 3.5, -.08, 3.75, .08, 4.3, .08, 4.5, -.16, 5, -.06, 5.8, 0);
    p.hundir += .06 * reojo + .1 * corte + .22 * tramo(t, 2.52, 2.64, 2.68, 2.78) + .2 * tramo(t, 4.44, 4.54, 4.56, 4.64);
    p.chafado += claves(t, .3, 0, .5, -.09, 1.15, -.08, 1.32, .06, 1.78, .06, 1.98, .1, 2.28, .08, 2.5, -.15, 2.64, .17, 2.8, -.12, 3.05, -.02, 3.5, 0, 4.3, 0, 4.42, -.14, 4.55, .1, 4.68, -.1, 4.9, 0); p.y += .42 * golpe(t, 4.62, .36);
    // la flor: agarrada detras del cuerpo, asomando; luego por delante, hacia quien mira
    p.alaD += claves(t, .1, 0, .4, .3, 1.2, .3, 1.34, .7, 1.74, .65, 1.94, .3, 2.3, .3, 2.62, .1, 2.8, 1.9, 3.62, 1.7, 3.74, 2, 3.9, 1.65, 4.06, 2, 4.2, 1.75, 4.42, 1.8, 4.66, 2.7, 4.92, 2.5, 5.12, -1.05, 5.75, -1.05, 6.15, 0);
    p.frD += tramo(t, 2.6, 2.74, 4.42, 4.6) + tramo(t, 4.92, 5.08, 5.75, 6.1);
    p.alaI += claves(t, .5, 0, .72, .35, 1.2, .35, 1.4, -1.2, 2.3, -1.3, 2.6, -.2, 2.82, -1.25, 4.3, -1.25, 4.48, .3, 4.66, 2.4, 4.9, 2.2, 5.12, -1.3, 5.75, -1.3, 6.1, 0); p.frI += tramo(t, 1.18, 1.36, 2.3, 2.55) + tramo(t, 2.6, 2.8, 4.3, 4.45) + tramo(t, 4.9, 5.06, 5.75, 6.05);
    p.frY += .34 * tramo(t, 1.18, 1.36, 2.3, 2.55) + .3 * tramo(t, 2.6, 2.8, 4.3, 4.5) + .6 * tramo(t, 4.92, 5.1, 5.75, 6.1);
    // un pie marca el compas del silbido y luego dibuja circulitos en el suelo
    p.pieIz += .5 * golpes(t, .2, .74, .98) + .5 * corte; p.pieIy += .1 * corte + .06 * golpes(t, .22, 1.94, 2.16);
    p.parpado += golpes(t, .14, 1.44, 3.9); p.feliz += -tramo(t, 2.7, 2.78, 3.42, 3.52) + tramo(t, 1.92, 2, 2.36, 2.44) + tramo(t, 4.6, 4.68, 5.8, 5.92); p.pupila += .16 * tramo(t, 3.45, 3.6, 4.4, 4.6);
    p.boca += claves(t, .3, 0, .5, -.3, 1.2, -.35, 1.35, -.1, 1.8, -.1, 1.95, .15, 2.4, -.2, 2.7, -.5, 3.5, -.4, 3.7, 0, 4.3, 0, 4.5, .1, 4.65, .75, 5.7, .4, 6.2, 0); p.o += .45 * silba + tramo(t, 4.4, 4.46, 4.56, 4.62);
    p.ceja += .12 * silba + .12 * reojo + .1 * tramo(t, 2.7, 2.82, 5.7, 6.1); p.cejaRot += .2 * silba - .3 * corte - .42 * tramo(t, 2.7, 2.82, 4.3, 4.42);
    p.rubor += tramo(t, .3, .7, 5.8, 6.2);
    const m = .05 * valor * sin(t * 30) * tramo(t, 2.8, 2.9, 3.4, 3.6);
    if (t < 2.56) pon(p, 'Flor', { ala: 'D', x: .06, y: .98 + .1 * reojo, z: -.85, rz: .3 + .12 * sin(t * 5), e: 1.15 * tramo(t, .22, .46, 2.36, 2.54) });
    else pon(p, 'Flor', { ala: 'D', x: .27, y: .36, z: .3, rx: .12, rz: .12 + m, e: claves(t, 2.62, 0, 2.82, 1.55, 2.98, 1.4, 4.3, 1.36, 4.42, 1.5, 4.56, 0) });
  } },
  // junta el beso en el pico, lo sopla y lo sigue con la mirada
  beso: { dur: 4, animo: 0.5, efectos: [[1.34, 'beso']], f(p, t) {
    const k = tramo(t, 0, .22, 3.5, 3.95), junta = tramo(t, .55, 1.1, 1.24, 1.32), sigue = tramo(t, 1.62, 1.85, 2.6, 2.8); deFrente(p, k);
    p.alaD += claves(t, .1, 0, .24, .25, .5, -1.62, 1.18, -1.56, 1.38, 1.95, 1.6, 2.15, 2.5, 1.95, 2.85, -1.2, 3.4, -1.2, 3.85, 0); p.frD += tramo(t, .22, .44, 1.18, 1.3) + tramo(t, 2.62, 2.84, 3.4, 3.8);
    p.alaI += claves(t, .3, 0, .55, .35, 1.2, .45, 1.36, -.2, 2.5, 0, 2.85, -1.3, 3.4, -1.3, 3.8, 0); p.frI += tramo(t, 2.5, 2.76, 3.4, 3.75); p.frY += .4 * tramo(t, .2, .45, 1.26, 1.5) + .42 * tramo(t, 2.55, 2.82, 3.4, 3.8);
    p.cabeceo += claves(t, .2, 0, .5, .1, 1.05, -.2, 1.24, -.27, 1.38, .3, 1.62, .24, 1.95, -.14, 2.55, -.16, 2.9, .16, 3.4, .12, 3.8, 0); p.chafado += claves(t, .3, 0, .55, .06, 1.15, -.1, 1.26, -.14, 1.38, .14, 1.62, .05, 1.9, -.07, 2.6, -.05, 2.85, .11, 3.4, .08, 3.6, -.04, 3.85, 0);
    p.ladeo += claves(t, .1, 0, .4, -.1, 1.24, -.13, 1.4, .1, 1.9, .16, 2.2, .1, 2.55, .19, 2.85, -.13, 3.15, .1, 3.45, -.05, 3.8, 0); p.giro += claves(t, 1.3, 0, 1.45, -.2, 2.55, -.4, 2.85, 0); p.hundir += .1 * tramo(t, 2.7, 2.9, 3.4, 3.7);
    p.miraX -= sigue; p.miraY += sigue; p.pieIy += .16 * tramo(t, .6, .8, 1.26, 1.36) + .1 * golpes(t, .24, 2.86, 3.14); p.pieIz += .7 * tramo(t, .6, .8, 1.26, 1.36); p.pieDz += .45 * tramo(t, 2, 2.15, 2.45, 2.6); p.pieDy += .1 * tramo(t, 2, 2.15, 2.45, 2.6);
    p.feliz += -tramo(t, .4, .5, 1.5, 1.6) + tramo(t, 2.66, 2.74, 3.5, 3.6); p.bajo += .35 * tramo(t, 1.5, 1.6, 2.6, 2.7); p.o += .45 * tramo(t, .36, .46, 1.24, 1.3) + 1.1 * tramo(t, 1.27, 1.32, 1.74, 1.82);
    p.boca += claves(t, 1.7, 0, 1.9, .3, 2.6, .35, 2.9, .1, 3.4, .1, 3.9, 0); p.ceja += .12 * tramo(t, .05, .18, .4, .55) + .07 * junta + .13 * tramo(t, 1.6, 1.8, 3.4, 3.8); p.cejaRot += -.2 * junta + .2 * sigue - .2 * tramo(t, 2.7, 2.9, 3.4, 3.8); p.rubor += tramo(t, .5, .9, 3.5, 3.9);
  } },
  // abre las alas de par en par, "ven, ven", se lanza, da palmaditas en la espalda, coge aire y aprieta con todas sus fuerzas
  abrazo: { dur: 4.9, animo: 0.6, efectos: [[1.72, 'amorD'], [2.1, 'amorI'], [2.92, 'apreton'], [3.75, 'suspiro']], f(p, t) {
    const k = tramo(t, 0, .22, 4.4, 4.8), f = tramo(t, 1.42, 1.62, 3.4, 3.7), abierto = tramo(t, .4, .52, 1.36, 1.46); deFrente(p, k);
    const ven = golpes(t, .22, .74, 1), pal = golpes(t, .2, 2.02, 2.24, 2.46), aire = tramo(t, 2.62, 2.76, 2.8, 2.9), fuerte = tramo(t, 2.82, 2.94, 3.3, 3.44);   // "ven, ven"; palmaditas; coge aire; apreton
    p.alaI += claves(t, .05, 0, .34, -.25, .5, 2.15, .7, 1.95, 1.32, 2.05, 1.66, -1.38, 3.36, -1.38, 3.7, 1.2, 3.95, .6, 4.3, .35, 4.75, 0) - .45 * ven + .62 * pal + .4 * aire; p.alaD += claves(t, .05, 0, .34, -.25, .54, 1.75, .74, 1.55, 1.36, 1.7, 1.72, -1.24, 3.36, -1.26, 3.7, .8, 3.95, .35, 4.3, .25, 4.75, 0) - .35 * ven + .5 * aire;
    p.frI += f; p.frD += f; p.frY += f * (.42 - .08 * fuerte);
    p.cabeceo += claves(t, 0, 0, .34, .14, .52, -.24, 1.3, -.27, 1.62, .32, 1.85, .2, 2.6, .18, 2.76, 0, 2.94, .15, 3.32, .13, 3.62, -.16, 4.1, -.1, 4.7, 0);
    p.chafado += claves(t, 0, 0, .16, -.06, .34, .14, .5, -.16, .7, -.08, 1.28, -.1, 1.42, -.14, 1.66, .16, 1.85, .08, 2.6, .07, 2.76, -.08, 2.94, .26, 3.32, .23, 3.56, -.13, 3.9, -.02, 4.7, 0) + .05 * pal;
    p.hundir += .14 * tramo(t, .16, .3, .36, .46) + claves(t, 1.5, 0, 1.7, .1, 2.6, .08, 2.76, 0, 2.94, .04, 3.32, .04, 3.54, 0); p.y += .16 * golpe(t, .4, .24) + .22 * golpe(t, 1.36, .28) + .12 * golpe(t, 3.46, .28);
    p.ladeo += claves(t, .4, 0, .56, -.07, 1.3, -.05, 1.7, .05, 1.96, .16, 2.55, .13, 2.78, 0, 2.96, -.12, 3.3, -.16, 3.62, .1, 4.15, .12, 4.7, 0) + .03 * fuerte * sin((t - 2.9) * 32);
    p.pieIy += .2 * golpe(t, .74, .22) + .2 * tramo(t, 1.86, 2, 2.5, 2.7); p.pieIz += .75 * tramo(t, 1.86, 2, 2.5, 2.7); p.pieDy += .2 * golpe(t, 1, .22) + .12 * fuerte; p.pieDz += .6 * fuerte;
    p.feliz += tramo(t, 1.52, 1.6, 3.5, 3.6) + tramo(t, 3.98, 4.06, 4.5, 4.6); p.pupila += .16 * tramo(t, .02, .14, 1.4, 1.55) + .14 * tramo(t, 3.5, 3.6, 3.9, 4); p.rubor += tramo(t, .4, .8, 4.4, 4.8);
    p.o += .8 * tramo(t, .04, .1, .3, .36) + .4 * tramo(t, 2.64, 2.7, 2.82, 2.88); p.boca += .85 * abierto + claves(t, 1.5, 0, 1.75, -.1, 2.9, -.1, 3.34, -.2, 3.6, .55, 4.2, .4, 4.7, 0); p.ceja += .14 * tramo(t, .03, .12, 1.4, 1.6) + .1 * tramo(t, 1.6, 1.8, 4.2, 4.7); p.cejaRot -= .26 * tramo(t, 1.6, 1.9, 3.4, 3.7) + .12 * fuerte;
    p.crestaZ += .1 * tramo(t, 3.5, 3.56, 3.62, 3.9) * sin((t - 3.5) * 34);
  } },
  // se lleva un ala al pecho, le tiembla el pico, se abanica para no llorar, hace un puchero, se le escapa y se rie entre lagrimas
  emociona: { dur: 6, animo: 0.5, efectos: [[2.3, 'lagrimas'], [2.62, 'lagrimas'], [3, 'lagrimas'], [3.36, 'lagrimas'], [4.52, 'chispita'], [4.7, 'suspiro']], f(p, t) {
    const k = tramo(t, 0, .25, 5.4, 5.9), aguanta = tramo(t, .8, 1.05, 1.9, 2.05), llora = tramo(t, 2.05, 2.25, 4.1, 4.35), hip = golpes(t, .24, 2.55, 2.95, 3.3), abanico = tramo(t, .98, 1.1, 1.6, 1.74), puchero = tramo(t, 1.64, 1.74, 2.02, 2.08); deFrente(p, k);
    p.o += tramo(t, .06, .14, .56, .66); p.ceja += .13 * tramo(t, .05, .15, 5.2, 5.8); p.cejaRot -= claves(t, .4, 0, .7, .45, 4.1, .5, 4.45, .15, 5.6, 0); p.pupila += .2 * tramo(t, .06, .2, 5.2, 5.7) + .035 * aguanta * sin(t * 19);
    p.alaI += claves(t, .2, 0, .36, .3, .62, -1.12, 1.95, -1.12, 2.2, -1.3, 4.1, -1.3, 4.4, -1.12, 4.9, -1.1, 5.6, 0); p.frI += tramo(t, .34, .56, 4.9, 5.5);
    // el ala libre abanica junto al ojo; luego acompaña a la otra; luego seca la lagrima
    p.alaD += claves(t, .85, 0, 1.06, 2.75, 1.62, 2.75, 1.86, .3, 2.2, -1.18, 3.45, -1.18, 3.68, -1.72, 3.86, -1.3, 4.04, -1.7, 4.25, -1.1, 4.5, .15, 5.4, 0) + .5 * abanico * sin((t - 1.02) * 25);
    p.frD += .85 * abanico + tramo(t, 1.94, 2.14, 4.24, 4.5); p.crestaZ -= .13 * abanico * (1 + sin((t - 1.1) * 25)); p.frY += claves(t, .34, 0, .56, .36, .9, .36, 1.08, .22, 1.62, .22, 2.15, .42, 3.45, .42, 3.68, .26, 4.15, .26, 4.45, .34, 4.9, .34, 5.5, 0);
    p.cabeceo += claves(t, 0, 0, .15, -.1, .6, -.04, .95, -.2, 1.6, -.2, 1.8, .06, 1.98, .02, 2.2, .2, 3.4, .17, 3.8, .05, 4.2, .02, 4.5, -.1, 5.2, -.06, 5.8, 0) + .1 * hip; p.miraY += aguanta - 1.4 * puchero; p.miraX += .4 * aguanta;
    p.chafado += claves(t, 0, 0, .15, -.1, .5, -.03, .95, -.09, 1.6, -.1, 1.82, .06, 1.98, -.08, 2.16, .15, 3.4, .1, 4.2, .02, 4.45, -.09, 5, -.02, 5.8, 0) - .13 * hip; p.hundir += .16 * tramo(t, 1.95, 2.2, 3.6, 4.1) - .05 * hip; p.y += .07 * hip;
    p.ladeo += claves(t, .4, 0, .7, .08, 1, -.08, 1.6, -.08, 1.82, .05, 2, .05, 2.2, -.1, 2.8, -.06, 3.4, -.12, 3.75, .07, 4.2, .06, 4.5, .15, 5.2, .13, 5.8, 0); p.pieIz += .4 * tramo(t, 2.1, 2.3, 4, 4.3); p.pieDz -= .1 * tramo(t, 2.1, 2.3, 4, 4.3);
    p.bajo += .42 * tramo(t, .6, .9, 5.2, 5.7) + .06 * aguanta * sin(t * 21); p.feliz += tramo(t, 2.12, 2.24, 4.24, 4.36); p.rubor += tramo(t, .5, 1, 5.4, 5.9); p.triste += puchero; tiembla(p, t, .7 * puchero);
    p.boca += claves(t, .5, 0, .8, -.42, 1.9, -.42, 2.15, .3, 3.5, .3, 4.3, .2, 4.5, .55, 5.2, .45, 5.8, 0) + .2 * (aguanta + llora * .8) * sin(t * 19) + .25 * hip;
    p.gota1 = t < 2.95 ? recorre(t, 1.95, 2.8) : recorre(t, 2.98, 3.7); p.gota2 = recorre(t, 2.45, 3.4);
  } },
  // presenta el ala, coge impulso apuntando, choca, le hormiguea y lo celebra
  chocala: { dur: 3.7, animo: 0.5, efectos: [[1.16, 'impacto'], [1.18, 'zas']], f(p, t) {
    const k = tramo(t, 0, .2, 3.2, 3.6), carga = tramo(t, .34, .56, 1.04, 1.12), dale = tramo(t, 1.06, 1.14, 1.66, 1.9), mira = tramo(t, 1.78, 1.92, 2.5, 2.62), pica = tramo(t, 1.8, 1.9, 2.25, 2.52); deFrente(p, k);
    p.giro += claves(t, .28, 0, .6, .5, 1.02, .54, 1.12, -.5, 1.25, -.24, 1.66, -.22, 2, .12, 2.5, .12, 2.8, 0);
    p.alaI += claves(t, .05, 0, .22, 1.3, .32, 1.2, .56, 2.35, 1.03, 2.5, 1.14, 2.1, 1.7, 2, 1.95, 1.5, 2.45, 1.45, 2.6, .5, 2.8, 2.75, 3.15, 2.6, 3.55, 0) + .16 * tramo(t, .6, .66, .9, 1) * sin((t - .6) * 24) + .7 * pica * sin((t - 1.8) * 25);
    p.frI += tramo(t, 1.05, 1.13, 1.8, 2); p.alaD += claves(t, .3, 0, .56, 1.45, 1.03, 1.6, 1.14, .15, 1.7, .35, 2.1, .1, 2.5, .1, 2.62, -.1, 2.82, .8, 3.15, .7, 3.55, 0); p.frD += .6 * carga;
    p.ladeo += claves(t, 0, 0, .22, -.08, .56, .13, 1.03, .16, 1.14, -.17, 1.66, -.16, 1.95, -.1, 2.5, -.1, 2.82, .13, 3.15, .1, 3.55, 0) + .04 * pica * sin((t - 1.8) * 25 + 1.5);
    p.hundir += .03 * carga + .2 * tramo(t, 2.5, 2.6, 2.64, 2.72); p.chafado += .13 * carga - .09 * tramo(t, 1.06, 1.14, 1.2, 1.4) + .1 * tramo(t, 1.5, 1.56, 1.6, 1.8) + .12 * tramo(t, 2.5, 2.6, 2.64, 2.72) - .1 * tramo(t, 2.7, 2.8, 3.1, 3.5);
    p.y += .34 * claves(t, 1.06, 0, 1.18, 1, 1.32, .9, 1.52, 0) + .4 * golpe(t, 2.68, .34); p.cabeceo += .08 * carga + .08 * dale - .12 * tramo(t, 2.7, 2.82, 3.1, 3.5); tiembla(p, t, 1.2 * tramo(t, 1.15, 1.17, 1.24, 1.42));
    p.pieDy += .2 * tramo(t, 1.08, 1.16, 1.4, 1.54); p.pieDz += .8 * tramo(t, 1.08, 1.16, 1.4, 1.54); p.pieIy += .12 * tramo(t, .5, .62, .98, 1.08); p.pieIz += .5 * tramo(t, .5, .62, .98, 1.08);
    p.miraX += mira + .9 * tramo(t, .4, .56, .74, .82) - .5 * tramo(t, .82, .9, 1.02, 1.1); p.miraY += .7 * mira; p.visera += .36 * carga; p.pupila += .16 * tramo(t, 1.08, 1.14, 1.28, 1.36); p.feliz += tramo(t, 1.3, 1.37, 1.66, 1.76) + tramo(t, 2.6, 2.68, 3.2, 3.32);
    p.boca += claves(t, 0, 0, .2, .3, .5, -.25, 1.03, -.3, 1.13, 1.05, 1.66, .8, 1.9, -.15, 2.5, -.1, 2.78, .8, 3.15, .6, 3.55, 0); p.o += .7 * tramo(t, 1.84, 1.92, 2.36, 2.46); p.ceja += .14 * tramo(t, .04, .16, .32, .46) + .15 * tramo(t, 1.08, 1.14, 3.1, 3.5); p.cejaRot += .28 * carga - .32 * mira; p.rubor += .9 * tramo(t, 1.2, 1.4, 3.2, 3.6);
  } },
};

/** formas SVG propias (viewBox 24): nombre: [path, color] */
export const FORMAS = {
  lagrima: ['M12 1C16 8 19 11.500 19 15.500a7 7 0 0 1-14 0C5 11.500 8 8 12 1z', '#45aef0'],
  lustre: ['M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z', '#fff1b8'],   // claro, para que se vea sobre la cresta
  impacto: ['M12.0 0.0L14.6 4.9L18.5 4.3L18.6 8.2L23.8 9.9L19.5 13.3L20.7 17.0L16.9 17.8L16.1 23.3L12.0 19.6L8.6 21.5L7.1 17.8L1.6 18.0L4.5 13.3L2.1 10.2L5.4 8.2L4.3 2.8L9.4 4.9zM12.0 4.0L10.2 7.1L6.9 5.9L7.5 9.4L5.4 10.8L6.9 12.9L5.1 16.0L8.7 16.0L9.7 18.3L12.0 17.2L14.7 19.5L15.3 16.0L17.8 15.4L17.1 12.9L19.9 10.6L16.5 9.4L16.3 6.9L13.8 7.1z', '#ffb800'],   // hueca, para que se vea el ala
};
/** letrero ladeado que salta hacia fuera */
const cartel = (suelta, txt, x, y, tam, g, ms, color = '#ff8412') => { const l = g < 0 ? -1 : 1; suelta(txt, x, y, tam, [[0, -.2 * l, -.12, .3, 0], [1, 0, .06, 1.2, g], [1, .03 * l, .05, 1, g * .7], [1, .06 * l, .08, 1, g], [0, .12 * l, .28, .9, g * 1.3]], ms, `color:${color}`); };
/** efectos propios: nombre: ({ suelta, u, lado, q }) => { ... } */
export const EFECTOS = {
  flechazo: ({ suelta }) => { for (const [x, y, s] of [[-1.5, .7, .42], [-.95, 1.35, .3], [.1, 1.6, .5], [1.1, 1.25, .34], [1.6, .6, .46]]) suelta('corazon', -s / 2, 2.1, s, [[0, 0, 0, .2], [1, x * .8, y * .75, 1.15, x * 10], [1, x, y, 1, x * 14], [0, x * 1.08, y + .35, .8, x * 5]], 1100); },
  amorI: ({ suelta, q }) => suelta('corazon', -1.35, 2, .4 + q * .25, [[0, .2, -.1, .3, 0], [1, -.1, .35, 1.1, -18], [1, .1, .8, 1, 12], [0, -.1, 1.35, .8, -10]], 1500),
  amorD: ({ suelta, q }) => suelta('corazon', .95, 2, .4 - q * .25, [[0, -.2, -.1, .3, 0], [1, .1, .35, 1.1, 18], [1, -.1, .8, 1, -12], [0, .1, 1.35, .8, 10]], 1500),
  apreton: ({ suelta }) => { for (const [l, x, y, s, g] of [[-1, .75, .7, .46, 25], [1, .8, .5, .4, 25], [-1, .95, .05, .3, 50], [1, .95, .95, .32, 15], [1, .6, 1.35, .5, 8], [-1, .5, 1.5, .34, 8]]) suelta('corazon', l * 1.05 - s / 2, 1.3, s, [[0, -.3 * l, 0, .2, 0], [1, l * x * .7, y * .75, 1.2, l * g], [1, l * x, y, 1, l * g * .6], [0, l * x * 1.1, y + .45, .8, l * g]], 1250); },
  silba: ({ suelta, q }) => suelta('nota', .8, 1.5 + q, .4, [[0, 0, 0, .3, -10], [1, .35, .35, 1.1, 14], [1, .5, .75, 1, -10], [0, .8, 1.15, .8, 12]], 900),
  suspiro: ({ suelta }) => suelta('corazon', .5, 1.2, .36, [[0, 0, 0, .2], [1, .35, .35, 1, 14], [1, .1, .95, 1.1, -12], [0, .4, 1.7, 1.2, 10]], 1500),
  destellos: ({ suelta }) => { for (const [x, y, s] of [[-1.75, 2.9, .5], [1.5, 3.1, .62], [1.75, 1.2, .36]]) suelta('brillo', x - s / 2, y, s, [[0, 0, 0, 0], [1, 0, 0, 1.1, 30], [1, 0, 0, .8, 60], [0, 0, 0, 0, 110]], 800); },
  pulido: ({ suelta }) => suelta('lustre', -.98, 3.3, .62, [[0, 0, 0, 0], [1, 0, .05, 1.15, 30], [1, 0, .05, .9, 50], [0, 0, .1, 0, 110]], 650),
  guino: ({ suelta }) => suelta('brillo', .5, 1.75, .6, [[0, 0, 0, .1], [1, .55, .3, 1.15, 60], [1, .8, .42, .9, 110], [0, 1, .5, 0, 170]], 850),
  risaI: ({ suelta, q }) => cartel(suelta, 'ja', -1.95, 2.5 + q, .44, -14, 800),
  risaD: ({ suelta, q }) => cartel(suelta, 'ja', 1.2, 2.5 + q, .44, 14, 800),
  plasI: ({ suelta, q }) => cartel(suelta, 'plas', 1.22, 2.5 + q * 1.3, .4, 12, 560),
  plasD: ({ suelta, q }) => cartel(suelta, 'plas', -2.2, 2.5 + q * 1.3, .4, -12, 560),
  zas: ({ suelta }) => cartel(suelta, '¡plas!', 1.02, 3.62, .46, 9, 950),
  bravo: ({ suelta }) => letrero(suelta, '¡bravo!', '#ff8412', -.85, 4.25, .46, 900),
  si: ({ suelta }) => letrero(suelta, '¡sí!', '#2fb67c', 1.15, 2.5, .46, 1000),
  petalos: ({ suelta, u }) => { for (let i = 0; i < 7; i++) { const a = i * .9, x = 1.1 * cos(a), y = .8 * sin(a), c = i % 2; suelta(c ? 'corazon' : '', -1.2, 2.1, c ? .36 : .2, [[0, 0, 0, .3], [1, x * .8, y * .8 + .3, 1.1, i * 40], [1, x, y + .3, 1, i * 60], [0, x * 1.2, y - .2, .8, i * 90]], 1100 + i * 60, c ? '' : `width:${u * .2}px;height:${u * .26}px;border-radius:50% 50% 50% 10%;background:#ff6f91`); } },
  beso: ({ suelta }) => {
    letrero(suelta, '¡mua!', '#ff3b62', .85, 2.75, .46, 1100);
    suelta('corazon', -.25, .78, .5, [[0, 0, 0, .3], [1, -.65, .2, 1, -14], [1, -1.3, .75, 1.35, 12], [1, -1.35, 1.6, 1.55, -8], [0, -1, 2.7, 1.6, 10]], 2200);
    for (let i = 1; i < 4; i++) suelta('corazon', -.1, .85, .24, [[0, 0, 0, 0], [0, -.2 * i, .1, .4], [.9, -.95, .3 + .1 * i, 1, i * 20], [0, -1.2 + .15 * i, 1.1, .7]], 1200 + i * 200);
  },
  impacto: ({ suelta }) => { suelta('impacto', .72, 2.9, 1.75, [[0, 0, 0, .3], [1, 0, 0, 1.1, 8], [1, 0, 0, 1, 10], [1, 0, 0, 1.02, 11], [0, 0, 0, 1.35, 18]], 620); for (let i = 0; i < 5; i++) { const a = -.5 + i * .55; suelta('estrella', 1.4, 2.2, .26, [[0, 0, 0, .3], [1, .9 * cos(a), .9 * sin(a), 1, 40 * i], [0, 1.4 * cos(a), 1.4 * sin(a) - .25, .6, 90 * i]], 800); } },
  lagrimas: ({ suelta, q }) => { for (const l of [-1, 1]) { const x = l * (.75 + q * .6); suelta('lagrima', l * .55 - .16, 1.18, .32, [[0, 0, 0, .3, -l * 30], [1, x * .55, .34, 1, -l * 60], [1, x * .95, .1, 1, -l * 140], [0, x * 1.25, -.95, .8, -l * 175]], 850); } },
  chispita: ({ suelta }) => suelta('brillo', .3, 1.95, .42, [[0, 0, 0, 0], [1, .05, .05, 1.1, 45], [0, .08, .08, 0, 130]], 700),
};
/** gestos que hace por su cuenta; repetir un nombre lo hace mas frecuente */
export const ESPONTANEOS = ['guina', 'guina', 'presume', 'rie', 'enamora', 'aplaude', 'beso', 'regala', 'abrazo', 'chocala'];
/** respuestas a lo que se escribe; se leen en el navegador y no se guardan ni se envian */
export const PALABRAS = [[/\b(gracias|thanks)[\s!.,]$|\bte quiero( mucho| un mont[oó]n)?[!.]$/i, 'enamora'], [/\bja(ja)+[\s!.,]$/i, 'rie'], [/\babrazos?[\s!.]$/i, 'abrazo'], [/\bbes(o|os|itos?)[\s!.]$/i, 'beso'], [/\b(bravo|enhorabuena|felicidades)[\s!.,]$/i, 'aplaude'], [/\bch[oó]cala[\s!.]$/i, 'chocala']];
