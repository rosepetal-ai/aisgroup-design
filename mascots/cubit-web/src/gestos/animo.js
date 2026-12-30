// Gestos: Emociones. Cada gesto es una funcion f(p, t): recibe la postura del fotograma y la modifica.
import { suave, tramo, delante, tiembla, salto, pon, azar } from '../base.js';
import { letrero } from '../efectos.js';
const { sin, cos, asin, PI, max, hypot } = Math;

export const TITULO = 'Emociones';
/** nombre visible de cada gesto */
export const NOMBRES = {
  preocupa: 'Preocuparse', llora: 'Llorar', asusta: 'Asustarse', verguenza: 'Avergonzarse', niega: 'Decir que no', enfada: 'Enfadarse', sorprende: 'Sorprenderse', marea: 'Marearse', piensa: 'Pensar', curiosea: 'Curiosear',
  sospecha: 'Sospechar', ruega: 'Rogar', suspira: 'Suspirar', idea: 'Tener una idea', aburre: 'Aburrirse',
};

// ---- ayudas de este grupo
/** apaga giro, mirada y parpadeos de reposo para que mande el gesto */
const atento = (p, k) => { for (const q of ['giro', 'miraX', 'miraY', 'cabeceo', 'parpado']) p[q] *= 1 - k; };
/** pista de poses [cuando, valor, lo que tarda]: va a cada valor y se queda ahi hasta el siguiente. Empieza en 0 */
const pista = (t, ...ks) => { let v = 0, a = 0; for (const [t0, b, d = .2] of ks) { v += (b - a) * suave((t - t0) / d); a = b; } return v; };
/** mirada larga (hasta 3): encoge un poco la pupila para que se note hacia donde va */
const mira = (p, x, y = 0) => { p.miraX += x; p.miraY += y; p.pupila -= Math.min(.24, .085 * hypot(x, y)); };
/** parpadeo que dura d y empieza en t0 */
const guino = (t, t0, d = .17) => tramo(t, t0, t0 + .06, t0 + d - .07, t0 + d);
/** impulso seco: sube en .06 y se apaga en d */
const golpe = (t, t0, d = .25) => tramo(t, t0, t0 + .06, t0 + .07, t0 + d);
/** recorrido de una gota que sale en t0 y dura d (-1: no hay) */
const cae = (t, t0, d) => (t > t0 && t < t0 + d ? (t - t0) / d : -1);
/** pisoton de una pata ('I' o 'D') que toca el suelo en t0 */
const pisa = (p, t, t0, pata, alto = .34) => { const g = tramo(t, t0 - .24, t0 - .1, t0 - .06, t0); p[`pie${pata}y`] += alto * g; p[`pie${pata}z`] += .45 * g; p.ladeo += (pata === 'I' ? 1 : -1) * .1 * g; p.chafado += .13 * golpe(t, t0 - .02, .24) - .04 * g; };

/** cuando salta en 'idea': el resplandor del DOM tiene que subir con la bombilla */
const SALTO_IDEA = 2.16;

export const GESTOS = {
  // oye algo raro, se encoge con las alas juntas, mira a un lado y a otro y traga saliva
  preocupa: { dur: 4.4, animo: -.4, f(p, t) {
    const k = tramo(t, .25, .55, 3.8, 4.3), roza = sin(t * 15) * (tramo(t, .75, .9, 1.5, 1.65) + tramo(t, 3, 3.1, 3.6, 3.75));
    atento(p, tramo(t, 0, .12, 4, 4.4)); mira(p, pista(t, [0, 2.4, .13], [.34, 0], [1, -2.6], [1.7, 2.8, .16], [2.5, 0]), pista(t, [1, .5], [2.5, -.3], [3.8, 0]));
    p.giro += pista(t, [.28, -.15, .3], [1.72, .1, .3], [2.55, -.15, .35], [3.8, 0, .4]); p.ladeo += pista(t, [.28, -.13, .25], [1.72, .1, .3], [2.55, -.13, .3], [3.8, 0, .4]);
    p.ceja += .07 * tramo(t, 0, .12, 3.8, 4.2); p.cejaRot -= k * (.52 + .14 * golpe(t, 2.8, .4)); p.triste += k; p.pupila += .07 * k;
    delante(p, k, 1.5 + .11 * roza, 1.5 - .11 * roza, .72); p.hundir += k * .1; p.crestaX += k * .22; p.pieIz -= k * .1; p.pieDz -= k * .1;
    p.chafado += -.07 * tramo(t, 0, .1, .2, .35) + .12 * golpe(t, 2.8, .3) - .07 * tramo(t, 3, 3.12, 3.15, 3.4); p.parpado += guino(t, 1.7) + guino(t, 2.8, .3) + guino(t, 3.4);
    p.sudor = max(cae(t, .8, 1.3), cae(t, 2.3, 1.4));
  } },
  // aguanta el puchero, revienta a llorar a chorros, dos hipidos y se seca el ojo con un ala
  llora: { dur: 5.4, animo: -.9, efectos: [[1.4, 'animoLlanto'], [1.62, 'animoLlanto'], [1.84, 'animoLlanto'], [2.06, 'animoLlanto'], [2.28, 'animoLlanto'], [2.5, 'animoLlanto'], [2.72, 'animoLlanto']], f(p, t) {
    const k = tramo(t, .1, .45, 4.7, 5.3), ll = tramo(t, 1.25, 1.4, 2.85, 3), h = golpe(t, 3.2, .3) + .8 * golpe(t, 3.65, .3), seca = tramo(t, 3.95, 4.15, 4.6, 4.85), s = .5 + .5 * sin((t - 1.3) * 2 * PI / .5);
    atento(p, k); p.triste += tramo(t, .1, .45, 5.3, 5.39) * (1 - ll); p.boca -= .45 * k; p.o += ll * (1.35 + .55 * s); p.cejaRot -= k * .55; p.ceja += k * (.06 - .01 * ll);
    p.pupila += .1 * tramo(t, .3, .6, 1.1, 1.25); p.bajo += .35 * tramo(t, .4, .7, 1.1, 1.3) + .3 * tramo(t, 3, 3.1, 4.7, 5); p.parpado += .34 * tramo(t, 2.95, 3.05, 4.7, 5.1) + .5 * h; p.feliz += ll;
    tiembla(p, t, .55 * tramo(t, .55, .7, 1.05, 1.2)); p.chafado += -.13 * tramo(t, 1.05, 1.22, 1.24, 1.4) + ll * .09 * s - .1 * h + .05 * k; p.y += .1 * h; p.hundir += k * .13 - .1 * ll;
    p.cabeceo += k * .13 - ll * .3; p.ladeo += ll * .07 * sin((t - 1.3) * 2 * PI) + .1 * seca - .04 * k; p.crestaX += k * .35 - ll * .3;
    p.alaI += ll * (.75 + .3 * s) + .3 * h; p.alaD += ll * (.75 - .3 * s) + .3 * h; p.frI += seca; p.alaI -= seca * (1.62 + .16 * sin(t * 20)); p.miraX -= seca; p.rubor += tramo(t, 1.3, 1.8, 4.6, 5.3);
    p.pieIz -= k * .12; p.pieDz += ll * .25 * s; p.gota1 = max(cae(t, .8, .7), cae(t, 3.05, .9), cae(t, 3.95, .7)); p.gota2 = max(cae(t, 1, .6), cae(t, 3.4, .9));
  } },
  // brinco con la cresta de punta, se queda helado, se encoge temblando, espia a los lados y suelta el aire
  asusta: { dur: 3.8, animo: -.3, efectos: [[.12, 'animoSusto'], [3.05, 'animoSoplo']], f(p, t) {
    salto(p, t, .17, .3, .6); const k = tramo(t, .12, .2, 2.75, 3.05), v = tramo(t, .12, .24, .6, .75), e = tramo(t, .66, .78, 2.7, 3), al = tramo(t, 2.95, 3.1, 3.35, 3.7);
    atento(p, tramo(t, .04, .16, 3.3, 3.8)); p.pupila -= .48 * k; p.ceja += .08 * k; p.cejaRot -= .55 * e + .1 * v; p.o += 1.2 * v + .5 * al; p.triste += tramo(t, .7, .74, 2.96, 3.02); p.boca -= .5 * tramo(t, .6, .8, 3.35, 3.6); p.chafado -= .06 * v; p.crestaX -= .3 * v; p.crestaX += .3 * e;
    p.alaI += 2 * v; p.alaD += 2.3 * v; delante(p, e, 1.42, 1.3, .3); p.hundir += .2 * e + .08 * al; p.chafado += .07 * e + .09 * al; p.dx += .14 * pista(t, [.17, 1, .3], [2.9, 0, .5]);
    tiembla(p, t, 1.1 * (tramo(t, .72, .8, 1.05, 1.25) + .6 * tramo(t, 1.6, 1.65, 1.8, 1.95))); const x = pista(t, [1.2, 3, .14], [1.72, -3, .26], [2.3, 0, .2]); p.miraX += x; p.miraY += .3 * Math.abs(x); p.giro += .09 * x; p.ladeo -= .03 * x;
    p.parpado += guino(t, 2.36) + guino(t, 2.6) + .75 * al; p.sudor = max(cae(t, .85, 1), cae(t, 1.9, .95)); p.cabeceo += .12 * al; p.pieIz += .4 * v;
  } },
  // se tapa el ojo, espia por el hueco, lo pillan, se vuelve a tapar y acaba con sonrisa timida y la pata haciendo circulos
  verguenza: { dur: 5, f(p, t) {
    const k = tramo(t, .25, .5, 3.2, 3.5), a = tramo(t, 1.4, 1.62, 2.2, 2.28), fin = tramo(t, 3.3, 3.6, 4.5, 4.9), w = (t - 3.5) * 2 * PI / .55;
    atento(p, tramo(t, 0, .25, 4.6, 5)); p.rubor += 1.1 * tramo(t, 0, .25, 4.7, 5); p.giro += pista(t, [.1, -.34, .3], [1.4, -.08], [2.2, -.42, .12], [3.3, -.36, .3], [4.5, 0, .4]);
    delante(p, k, 1.68 - .62 * a, 1.5 + .52 * a, .02); p.hundir += k * .14; p.ladeo += -.12 * k + .2 * a - .1 * fin; p.cejaRot -= .45 * k + .25 * fin; p.ceja += .06 * k + .08 * a; p.chafado += .06 * k + .1 * golpe(t, 2.22, .3);
    mira(p, 1.6 * a - 2.6 * fin * (1 - tramo(t, 4, 4.15, 4.45, 4.6)), .6 * fin); p.ladeo += .06 * sin((t - 2.4) * 19) * tramo(t, 2.35, 2.45, 2.8, 3.1); p.boca -= .35 * k + .1 * fin; p.bajo += .4 * fin; p.parpado += tramo(t, .28, .4, 3.22, 3.36) * (1 - tramo(t, 1.42, 1.54, 2.2, 2.26)) + guino(t, 1.8, .14) + guino(t, 4.05);
    p.pieIz += .15 * k; p.pieDz += fin * (.42 + .4 * cos(w)); p.pieDy += fin * (.1 + .09 * sin(w)); p.alaI += .25 * fin; p.crestaX += .2 * k;
  } },
  // no, no y no: ojo cerrado, cabeza a los lados y un ala que dice que no con el dedo; luego mira a ver si ha quedado claro
  niega: { dur: 3.1, animo: -.2, efectos: [[.34, 'animoNoI'], [.78, 'animoNoD'], [1.9, 'animoNo']], f(p, t) {
    const k = tramo(t, .08, .28, 2.6, 3), n = tramo(t, .2, .34, 1.45, 1.75), w = (t - .24) * 2 * PI / .42, serio = tramo(t, 1.62, 1.8, 2.6, 2.9);
    atento(p, k); p.vuelta += n * (.52 - .12 * t) * sin(w); p.ladeo += .07 * n * sin(w + .8) + .11 * serio; p.triste += k; p.parpado += n; p.feliz -= n; p.cejaRot += .42 * serio - .25 * n; p.ceja += .06 * serio - .03 * n;
    p.alaI += .5 * k + 1.65 * tramo(t, 1.45, 1.75, 2.6, 2.9) - .35 * n * sin(w - .6) - .62 * tramo(t, 1.86, 1.94, 2.5, 2.6) * sin((t - 1.86) * 2 * PI / .34); p.alaD += k * .5; p.cabeceo += -.1 * n + .15 * serio; p.chafado -= .06 * k; p.crestaZ += .16 * n * sin(w - 1); p.visera += .36 * tramo(t, 1.5, 1.6, 2.6, 2.8); p.pieDz += .25 * tramo(t, 1.84, 1.9, 1.94, 2.02);
  } },
  // se hincha, tres pisotones echando humo, resopla y gira la cara; por el rabillo mira si le hacen caso
  enfada: { dur: 5, animo: -.8, efectos: [[1.12, 'animoHumo'], [1.5, 'animoHumo'], [1.82, 'animoHumo'], [2.2, 'animoBufido']], f(p, t) {
    const k = tramo(t, .1, .35, 4.35, 4.8), h = tramo(t, .3, .85, .95, 1.1), b = golpe(t, 2.18, .5), m = tramo(t, 2.95, 3.2, 4.25, 4.6), o = tramo(t, 3.5, 3.62, 4.2, 4.4);
    atento(p, k); p.giro += -.3 * k * (1 - m) + .62 * m; p.cejaV += 1.5 * tramo(t, .1, .35, 4.4, 4.6); p.visera += k * (.36 + .08 * h) - .08 * o; p.triste += tramo(t, .1, .35, 4.85, 4.99); p.boca -= .5 * k; p.feliz -= m * (1 - o); p.rubor += tramo(t, .4, .9, 3, 3.6);
    p.alaI += k * .62 + .3 * h + .5 * b; p.alaD += k * .5 + .3 * h + .5 * b; p.frY -= .1 * k; p.chafado += -.15 * h + .09 * b + .03 * k; p.crestaX -= .22 * h; p.cabeceo += k * .1 - .1 * h + .1 * b - .3 * m; p.pupila -= .06 * k;
    pisa(p, t, 1.12, 'D'); pisa(p, t, 1.5, 'I'); pisa(p, t, 1.82, 'D', .4); p.ladeo += .08 * m; p.parpado += m * (1 - o) + guino(t, 3.95); p.miraX -= 2.6 * o; p.miraY += .8 * o - .4 * k * (1 - m); p.pupila -= .14 * o;
    p.crestaZ += .09 * sin(t * 34) * tramo(t, .7, .85, .95, 1.1);
  } },
  // parpadea sin creerselo, brinca con las alas arriba, boquiabierto; se acerca a mirarlo bien y sonrie
  sorprende: { dur: 2.9, efectos: [[.24, 'animoAsombro']], f(p, t) {
    salto(p, t, .17, .38, .62); const k = tramo(t, .1, .22, 1.35, 1.6), f = tramo(t, 1.5, 1.7, 2.4, 2.75);
    atento(p, tramo(t, 0, .12, 2.4, 2.9)); p.o += 1.25 * k; p.ceja += k * .09 + .07 * f; p.cejaRot += .12 * k; p.pupila += -.42 * k + .1 * f; p.alaI += k * (1.75 + .5 * tramo(t, .16, .24, .5, .62)); p.alaD += k * (2.35 + .3 * tramo(t, .16, .24, .5, .62)); p.chafado += -.11 * k - .03 * f; p.crestaX -= .28 * k;
    p.ladeo += -.07 * k + .12 * f; p.parpado += guino(t, .98) + guino(t, 1.2) + guino(t, 2.1); p.boca += .55 * f; p.rubor += .7 * f; p.cabeceo += .17 * f - .06 * k; p.bajo += .2 * f; p.pieIz += .3 * tramo(t, .2, .26, .5, .56); p.alaI += .5 * f; p.alaD += .15 * f;
  } },
  // coge impulso, gira como una peonza, se tambalea, cae de culo y sacude la cabeza
  marea: { dur: 5.6, efectos: [[1.75, 'estrellas'], [2.75, 'estrellas'], [3.75, 'estrellas']], f(p, t) {
    p.vuelta += -.45 * tramo(t, 0, .22, .24, .5) + 6 * PI * suave((t - .25) / 1.35); const v = tramo(t, .3, .5, 1.35, 1.6), k = tramo(t, 1.35, 1.6, 2.95, 3.2), w = (t - 1.4) * 2 * PI / .95, s = tramo(t, 3.05, 3.2, 4.7, 5), z = tramo(t, 4.1, 4.2, 4.55, 4.7);
    atento(p, tramo(t, 0, .2, 5, 5.6)); p.alaI += 1.75 * v + k * (.9 + .5 * sin(w)) + .5 * s; p.alaD += 1.55 * v + k * (.9 - .5 * sin(w)) + .35 * s; p.espiral += tramo(t, 1.3, 1.5, 4.05, 4.2); p.chafado += -.08 * v + .17 * golpe(t, 3.14, .35); p.hundir += .06 * v + .11 * s; p.chafado += .1 * s;
    p.ladeo += k * .23 * sin(w) + .09 * s * sin((t - 3.2) * 4) * (1 - z) + .1 * z * sin((t - 4.1) * 40); p.cabeceo += k * .13 * cos(w) - .12 * s; p.dx += k * .26 * sin(w - .5); p.o += k + .7 * s * (1 - z); p.boca -= .45 * z; p.cejaRot -= .35 * max(k, s); p.ceja += .07 * max(k, s); p.crestaZ += k * .2 * sin(w - 1) - .2 * v;
    p.pieIy += k * .15 * max(0, sin(w)); p.pieDy += k * .15 * max(0, -sin(w)); p.pieIz += .5 * s + .5 * golpe(t, 3.16, .4); p.pieDz += .3 * s + .5 * golpe(t, 3.24, .4); p.parpado += z + guino(t, 4.85) + guino(t, 5.08); p.rubor += .7 * tramo(t, 4.6, 4.8, 5.2, 5.5);
  } },
  // prueba una idea mirando a un lado, la contraria mirando al otro, y las descarta. Se repite mientras responde la IA
  piensa: { dur: 6.2, bucle: [.7, 5.5], efectos: [[.95, 'animoPuntos'], [3.05, '?']], f(p, t) {
    const k = tramo(t, 0, .45, 5.6, 6.15), l = pista(t, [0, 1, .4], [2.45, -1, .3], [4.95, 1, .35], [5.6, 0, .5]), no = tramo(t, 4.2, 4.3, 4.8, 4.95), pie = tramo(t, 1.15, 1.25, 2.2, 2.35), toca = tramo(t, 3.3, 3.4, 4, 4.1);
    atento(p, k); mira(p, 2.5 * l * (1 - no), 2.3 * k * (1 - no)); p.giro += .26 * l; p.vuelta += .16 * no * sin((t - 4.2) * 2 * PI / .25); p.ladeo -= .13 * l; p.cabeceo += -.08 * k + .16 * no;
    p.frI += k; p.frY += .2 * k; p.alaI -= k * (.8 + .1 * l + .1 * sin((t - .7) * 2 * PI / 1.2) * (1 - toca) * (1 - no) + .16 * toca * sin((t - 3.3) * 2 * PI / .25)); p.alaD += .28 * k + .25 * no; p.cejaRot += .3 * l; p.ceja += k * .1 - .1 * no; p.boca -= k * .5; p.visera += .3 * tramo(t, 3.2, 3.4, 4, 4.2);
    p.pieDz += .42 * pie * max(0, sin((t - 1.15) * 2 * PI / .3)); p.parpado += guino(t, 2.42) + no + guino(t, 1.6); p.bajo += .3 * tramo(t, 3.2, 3.4, 4, 4.2); p.crestaZ -= .06 * l;
  } },
  // ladea la cabeza como un perrillo, a un lado y al otro, y mete el ojo para verlo de cerca
  curiosea: { dur: 3.6, efectos: [[.42, 'animoDuda']], f(p, t) {
    const l = pista(t, [.14, 1, .2], [1.2, -1, .2], [2.05, 0, .22]), c = tramo(t, 2.05, 2.25, 2.95, 3.3), k = tramo(t, .1, .3, 2.95, 3.4);
    atento(p, tramo(t, 0, .15, 3, 3.6)); p.ladeo -= .25 * l; p.giro += .24 * l; p.miraX += 1.3 * l; p.miraY += .5 * Math.abs(l); p.cejaRot += .34 * l; p.ceja += .07 * k; p.pupila += .02 * k + .08 * c; p.boca += -.4 * k * (1 - c) + .1 * c; p.crestaZ += .1 * l;
    p.pieDy += .16 * max(0, l); p.pieDz += .3 * max(0, l); p.pieIy += .16 * max(0, -l); p.pieIz += .3 * max(0, -l); p.alaD += .5 * max(0, l) + .75 * c; p.alaI += .5 * max(0, -l) + .6 * c; p.chafado += -.07 * k + .09 * tramo(t, .02, .1, .12, .24) + .08 * golpe(t, 1.13, .2);
    p.cabeceo += .27 * c; p.hundir += .08 * c; p.parpado += guino(t, .06) + guino(t, 1.2) + guino(t, 2.5) + guino(t, 2.72); p.frY -= .08 * c;
  } },
  // entorna el ojo, barre despacio a un lado y al otro, y clava la mirada en quien tiene delante
  sospecha: { dur: 5.4, efectos: [[3.45, 'animoMmm']], f(p, t) {
    const k = tramo(t, .1, .45, 4.5, 4.9), l = pista(t, [.5, 1, .5], [1.75, -1, .8], [3.15, 0, .16]), c = tramo(t, 3.12, 3.3, 4.3, 4.6), anda = tramo(t, 1.75, 1.85, 2.4, 2.55), w = (t - 1.75) * 2 * PI / .36;
    atento(p, tramo(t, 0, .3, 4.7, 5.3)); p.parpado += k * (.36 + .05 * c) + guino(t, 4.5) + guino(t, 4.75); p.bajo += k * (.62 + .08 * c); p.inclina += .16 * l - .2 * c; mira(p, 2.8 * l, .5 * k); p.pupila -= .06 * k; p.giro += .5 * l; p.ladeo += -.09 * l + .14 * c; p.cabeceo += .16 * k + .15 * c; p.dx += .22 * l;
    p.cejaRot += .5 * l + .45 * c; p.ceja += -.01 * k + .1 * c; p.boca -= .55 * k; p.hundir += .1 * k - .06 * c; p.frY += .2 * c; p.pieIy += .13 * anda * max(0, sin(w)); p.pieDy += .13 * anda * max(0, -sin(w)); p.chafado += .05 * golpe(t, 3.2, .25); p.crestaX += .15 * k;
    p.alaI += .3 * k; p.alaD += .3 * k; p.frI += c; p.alaI -= c * (1.1 + .12 * sin((t - 3.3) * 9)); p.alaD += .35 * c;
  } },
  // ojazo de perrillo, alas juntas y botecitos de por favor; al final, un hilo de esperanza
  ruega: { dur: 5, animo: .1, efectos: [[1, 'animoPorfa'], [1.6, 'animoOjito'], [2.35, 'animoPorfa'], [3.3, 'animoOjito']], f(p, t) {
    const k = tramo(t, .15, .5, 4.2, 4.8), l = pista(t, [.3, 1, .3], [2, -1, .3], [3.2, 0, .3]), bote = [1, 1.28, 2.35, 2.63, 2.91].reduce((q, a) => q + sin(PI * suave((t - a) / .24)), 0), fin = tramo(t, 3.3, 3.55, 4.2, 4.7), r = .1 * sin(t * 24) * tramo(t, 3.4, 3.5, 3.9, 4);
    atento(p, tramo(t, 0, .25, 4.5, 5)); p.pupila += .12 * k; p.cejaRot -= .5 * k; p.ceja += .08 * k + .02 * bote; p.miraY += 1.1 * k; p.miraX += .5 * l; p.triste += tramo(t, .3, .4, 3.35, 3.45); p.boca += .25 * fin; p.rubor += tramo(t, .4, .9, 4.4, 4.9);
    delante(p, k, 2.1 + .1 * bote + r, 2.08 + .1 * bote - r, .9); p.hundir += .16 * k - .1 * bote; p.y += .16 * bote; p.chafado += .05 * k - .1 * bote; p.cabeceo += -.1 * k + .05 * bote - .06 * fin; p.ladeo += .14 * l; p.giro += -.1 * l;
    p.parpado += guino(t, 1.75) + guino(t, 3.25) + guino(t, 3.85); p.bajo += .3 * tramo(t, .4, .6, 4.2, 4.6); p.crestaX += .2 * k - .1 * bote; p.pieIz -= .1 * k; p.pieDz -= .1 * k;
  } },
  // coge muchisimo aire, lo aguanta y se deshincha hasta quedar derretido
  suspira: { dur: 5.6, animo: -.15, efectos: [[1.62, 'animoSoplo'], [1.95, 'animoSoplo'], [2.35, 'animoSoplo']], f(p, t) {
    const a = suave(t / 1.1) * (1 - suave((t - 1.45) / .25)), s = tramo(t, 1.5, 1.7, 2.5, 2.8), d = tramo(t, 1.5, 2.7, 4.2, 5.2), k = tramo(t, 0, .5, 4.7, 5.5);
    atento(p, k); p.chafado += -.21 * a + .19 * d; p.hundir += .16 * d; p.cabeceo += -.2 * a + .17 * d; p.crestaX += -.3 * a + .55 * d; p.crestaZ += .12 * d; p.alaI += .75 * a - .05 * d; p.alaD += .6 * a; p.frY += .08 * d; p.ladeo += .06 * a - .07 * d;
    p.ceja += .09 * a - .02 * d; p.cejaRot += -.15 * a - .48 * d; p.miraY += 1.5 * a; mira(p, 2.2 * tramo(t, 3, 3.2, 4, 4.3), -1.2 * tramo(t, 3, 3.2, 4, 4.3)); p.parpado += .7 * tramo(t, .8, 1.1, 1.5, 1.6) + .5 * d + .45 * s + guino(t, 3.6, .4) * .5; p.boca -= .5 * max(a, d); p.o += .75 * s; p.triste += tramo(t, 2.75, 2.85, 4.1, 4.2);
    p.pieIz += .4 * d; p.pieDz += .25 * d; p.bajo += .2 * d; p.giro -= .16 * d;
  } },
  // le da vueltas, se queda de piedra, mira arriba y ve la bombilla; cuando se enciende la senala, brinca y saca pecho
  idea: { dur: 5.4, animo: .5, efectos: [[1.84, 'animoLuz1'], [1.84, 'animoRayos'], [2.44, 'animoLuz2'], [3.04, 'animoLuz3'], [3.1, 'animoRayos'], [3.64, 'animoLuz4']], f(p, t) {
    const k = tramo(t, 0, .35, 1.1, 1.25), l = pista(t, [0, 1, .3], [.65, -1, .18], [1.1, 0, .12]), q = tramo(t, 1.12, 1.2, 1.76, 1.88), ve = tramo(t, 1.42, 1.54, 1.86, 2), b = tramo(t, 1.3, 1.5, 4.4, 4.62), g = tramo(t, 1.84, 1.98, 4.7, 5.1), or = tramo(t, 2.95, 3.2, 4.7, 5.1);
    atento(p, tramo(t, 0, .25, 4.9, 5.4)); mira(p, 2.4 * l, 2 * k + 2.8 * ve); p.ladeo += -.13 * l * k - .06 * g + .14 * or; p.frI += k; p.alaI -= k * (.86 + .13 * sin(t * 21)); p.cejaRot += .3 * l; p.boca += -.5 * k + .55 * g; p.cabeceo += -.05 * k - .16 * ve - .08 * or; p.giro += .2 * l - .22 * or;
    p.o += q * (1 - .3 * ve); p.pupila -= .22 * q; p.ceja += .07 * k + .08 * q + .08 * g; p.chafado += .1 * tramo(t, 1.12, 1.2, 1.3, 1.5) + .05 * ve + .03 * g + .11 * tramo(t, 2.14, 2.24, 2.6, 2.85); p.parpado += guino(t, .62) + guino(t, 2.76, .2); p.alaI += .35 * q; p.alaD += .25 * q;
    salto(p, t, SALTO_IDEA, .46, .62); p.estrella += tramo(t, 1.88, 2, 2.74, 2.84); p.alaD += g * 2.45 - 1.75 * or; p.alaI += g * .7; p.feliz += tramo(t, 3.35, 3.45, 4.35, 4.5); p.rubor += .9 * g; p.crestaZ += .1 * or * sin((t - 3.2) * 9); p.crestaX += .12 * g; p.pieDz += .45 * tramo(t, 3.2, 3.35, 4.5, 4.7);
    if (b > 0) pon(p, 'Bombilla', { y: 3.54 + .015 * sin(t * 3), z: .25, ry: .5 * sin(t * 2), rz: .1 * sin(t * 2.4), e: b * (.58 + .1 * tramo(t, 1.82, 1.9, 4.4, 4.62)) * (1 + .22 * golpe(t, 1.84, .3) + .08 * golpe(t, 3.1, .3)) });
  } },
  // parpados a media asta, da golpecitos con la pata, pone el ojo en blanco y se va escurriendo
  aburre: { dur: 6.4, animo: -.1, efectos: [[1.2, 'animoPuntos'], [4.35, 'animoBuf']], f(p, t) {
    const k = tramo(t, .1, .7, 5.5, 6.2), r = tramo(t, 2.45, 2.65, 3.75, 3.95), u = suave((t - 2.7) / .85) * PI, e = tramo(t, 3.9, 4.3, 5.4, 5.9), l = pista(t, [.2, 1, .6], [2.4, -.6, .5], [3.8, 1, .6], [5.5, 0, .6]);
    const g = [.95, 1.37, 1.79, 4.45, 4.87].reduce((q, a) => q + tramo(t, a, a + .13, a + .25, a + .32), 0), toc = [1.27, 1.69, 2.11, 4.77, 5.19].reduce((q, a) => q + golpe(t, a, .16), 0);
    atento(p, k); p.parpado += .5 * k - .32 * r + .5 * guino(t, 1.5, .3) + .5 * guino(t, 4.2, .4); p.bajo += .18 * k; mira(p, 2.9 * r * cos(u) - 1.8 * k * (1 - r), 2.7 * r * max(sin(u), .35)); p.cejaRot += .12 * k - .3 * e; p.ceja += -.04 * k + .12 * r; p.boca -= .55 * k; p.triste += tramo(t, 3.9, 4, 5.5, 5.6);
    p.ladeo += .17 * l + .035 * g; p.giro += -.22 * l; p.cabeceo += .1 * k - .24 * r * sin(u) + .08 * e; p.hundir += .02 * k + .07 * e; p.chafado += .04 * k + .06 * e - .02 * g + .035 * toc; p.crestaX += .25 * k; p.crestaZ += .08 * l - .07 * g;
    p.pieIz += 1.25 * g; p.pieIy += .05 * g; p.frY += .1 * k; p.alaI += .1 * k + .22 * g;
  } },
};

/** formas SVG propias (viewBox 24): nombre: [path, color] */
export const FORMAS = {
  animoLagrima: ['M12 1C8 8 5 12 5 16a7 7 0 0 0 14 0c0-4-3-8-7-15z', '#3aa0f0'],
  animoNube: ['M7 19a5 5 0 0 1-1-9.900A6 6 0 0 1 17.500 7 6 6 0 0 1 18 19z', '#b9c3da'],
  animoRayo: ['M12 1c1.700 0 2.600 1.200 2.400 3L13.200 21c-.2 2.600-2.200 2.600-2.400 0L9.600 4C9.400 2.200 10.300 1 12 1z', '#ffb800'],
  animoRayoAzul: ['M12 1c1.700 0 2.600 1.200 2.400 3L13.200 21c-.2 2.600-2.200 2.600-2.400 0L9.600 4C9.400 2.200 10.300 1 12 1z', '#5b78c9'],
};
/** corona de rayitas alrededor de (cx, cy) */
const corona = (suelta, forma, cx, cy, r0, r1, angulos, tam, ms) => { for (const g of angulos) { const a = g * PI / 180, x = sin(a), y = cos(a); suelta(forma, cx - tam / 2, cy + tam / 2, tam, [[0, x * r0, y * r0, .3, g], [1, x * (r0 + r1) / 2, y * (r0 + r1) / 2, 1, g], [1, x * r1, y * r1, 1, g], [0, x * r1 * 1.12, y * r1 * 1.12, .5, g]], ms); } };
/** resplandor de la bombilla: sale en t0, dura .95 y se funde con el siguiente (cada .6). Acompana el salto; suelta() reparte los pasos con ease-out, aqui se deshace */
const luz = (t0, entra = .32) => ({ suelta, u }) => suelta('', -.95, 4.5, 1, Array.from({ length: 25 }, (_, j) => {
  const r = .5 - sin(asin(1 - j / 12) / 3), t = .95 * (1.74 * (1 - r) * r * r + r ** 3), v = (t0 + t - .05 - SALTO_IDEA) / .46;
  return [tramo(t, 0, entra, .62, .95), 0, v > 0 && v < 1 ? 2.48 * v * (1 - v) : 0, 1];
}), 950, `width:${u * 1.9}px;height:${u * 1.9}px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,214,70,.75),rgba(255,214,70,.28) 55%,transparent)`);
/** efectos propios: nombre: ({ suelta, u, lado, q }) => { ... } */
export const EFECTOS = {
  animoLlanto: ({ suelta }) => { for (const s of [-1, 1]) { const a = azar(.7, 1.25), h = azar(.3, .65); suelta('animoLagrima', s * .36 - .15, 1.6, azar(.26, .4), [[1, 0, 0, .3, s * 40], [1, s * a * .5, h, 1, s * 70], [1, s * a, h * .3, 1, s * 140], [0, s * a * 1.3, -1.1, .8, s * 170]], 800); } },
  animoSusto: ({ suelta }) => { corona(suelta, 'animoRayoAzul', 0, 2.65, 1.4, 1.9, [-80, -54, -28, 80], .5, 650); letrero(suelta, '!', '#e2262a', 1.05, 4.1, .85, 1000); },
  animoAsombro: ({ suelta }) => { corona(suelta, 'animoRayo', 0, 2.75, 1.4, 1.95, [-82, -54, -27, 27, 54, 82], .5, 800); },
  animoHumo: ({ suelta }) => { for (const s of [-1, 1]) suelta('animoNube', s * .75 - .25, 2.75, .5, [[0, 0, 0, .3], [1, s * .3, .25, 1, s * 10], [0, s * .65, .7, 1.5, s * 25]], 750); },
  animoBufido: ({ suelta }) => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) suelta('animoNube', s * .3 - .2, 1.1, .4, [[0, 0, 0, .3], [1, s * (.7 + i * .25), -.1 + i * .1, 1.1], [0, s * (1.3 + i * .35), .05 + i * .22, 1.6]], 700 + i * 130); },
  animoSoplo: ({ suelta }) => suelta('animoNube', .02, 1.05, .42, [[0, 0, 0, .3], [1, .55, -.12, .9, 8], [.9, 1.05, -.05, 1.25, 14], [0, 1.6, .25, 1.7, 20]], 1300),
  animoPuntos: ({ suelta, u }) => { for (let i = 0; i < 3; i++) suelta('', -1.75 + i * .36, 2.95 + i * .05, .1, [[0, 0, -.12, .2], [0, 0, -.12, .2], ...[0, 1, 2].map((j) => [+(j >= i), 0, 0, j >= i ? 1 : .2]), [1, 0, .08, 1], [0, 0, .2, .8]], 1500, `width:${u * .22}px;height:${u * .22}px;border-radius:50%;background:#5b78c9`); },
  animoDuda: ({ suelta }) => letrero(suelta, '?', '#1e86e6', -1.5, 3, .75),
  animoNoI: ({ suelta }) => letrero(suelta, 'no', '#e2262a', -1.95, 2.75, .5, 800),
  animoNoD: ({ suelta }) => letrero(suelta, 'no', '#e2262a', 1.3, 2.85, .5, 800),
  animoNo: ({ suelta }) => letrero(suelta, '¡que no!', '#e2262a', -2.75, 3.2, .4, 1000),
  animoBuf: ({ suelta }) => letrero(suelta, 'buf…', '#5b78c9', .95, 2.75, .42, 1400),
  animoMmm: ({ suelta }) => letrero(suelta, 'mmm…', '#5b78c9', .75, 3.05, .38, 1300),
  animoPorfa: ({ suelta, lado }) => letrero(suelta, 'porfa', '#ff8412', lado > 0 ? 1.15 : -2.4, 3, .38, 1100),
  animoOjito: ({ suelta }) => { suelta('brillo', .15, 1.95, .42, [[0, 0, 0, 0], [1, .05, .05, 1.1, 45], [0, .1, .1, 0, 110]], 700); suelta('brillo', -.5, 1.4, .26, [[0, 0, 0, 0], [0, 0, 0, 0], [1, 0, .03, 1, 45], [0, 0, .06, 0, 110]], 900); },
  animoLuz1: luz(1.84, .1), animoLuz2: luz(2.44), animoLuz3: luz(3.04), animoLuz4: luz(3.64),
  animoRayos: ({ suelta }) => corona(suelta, 'animoRayo', 0, 3.58, .5, .8, [-95, -60, -22, 22, 60, 95], .3, 750),
};
/** gestos que hace por su cuenta; repetir un nombre lo hace mas frecuente */
export const ESPONTANEOS = ['curiosea', 'curiosea', 'piensa', 'sorprende', 'verguenza', 'marea', 'suspira', 'aburre', 'sospecha', 'idea'];
/** respuestas a lo que se escribe; se leen en el navegador y no se guardan ni se envian */
export const PALABRAS = [[/\bcubit[oa]?[\s!?,.]$/i, 'sorprende'], [/\b(por ?fa|porfi|por favor|please)[\s!?,.]$/i, 'ruega'], [/\?$/, 'curiosea']];
