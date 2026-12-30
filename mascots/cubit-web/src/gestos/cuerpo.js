// Gestos: Cuerpo y payasadas. Cada gesto es una funcion f(p, t): recibe la postura del fotograma y la modifica.
import { lim, suave, tramo, delante, tiembla, cadaTanto, salto, azar, pon } from '../base.js';
import { letrero } from '../efectos.js';
const { sin, cos, PI, abs, min, max } = Math, VUELTA = 2 * PI;

export const TITULO = 'Cuerpo y payasadas';
/** nombre visible de cada gesto */
export const NOMBRES = {
  saluda: 'Saludar', baila: 'Bailar', canta: 'Cantar', salta: 'Saltar', picotea: 'Picotear', tropieza: 'Tropezar', estornuda: 'Estornudar', bosteza: 'Bostezar', asoma: 'Esconderse',
  vuela: 'Intentar volar', estira: 'Estirarse', pirueta: 'Pirueta', resbala: 'Resbalar', acicala: 'Acicalarse',
};

// ---- ayudas de este grupo
/** claves t0,v0, t1,v1...: pasa por cada valor en su instante, con frenada suave. Dos valores iguales seguidos son una pausa */
const claves = (t, ...k) => {
  if (t <= k[0]) return k[1];
  for (let i = 2; i < k.length; i += 2) if (t < k[i]) return k[i - 1] + (k[i + 1] - k[i - 1]) * suave((t - k[i - 2]) / (k[i] - k[i - 2]));
  return k[k.length - 1];
};
/** golpe breve: empieza en t0, tarda `sube` en llegar a 1 y `baja` en irse */
const golpe = (t, t0, sube, baja) => tramo(t, t0, t0 + sube, t0 + sube, t0 + sube + baja);
/** cambia la orientacion de reposo por la que se le pide */
const encara = (p, k, a = 0) => { p.giro = p.giro * (1 - k) + a * k; };
/** cambia la mirada de reposo por la que se le pide (2 ya es mirar muy de lado) */
const mira = (p, k, x, y = 0) => { p.miraX = p.miraX * (1 - k) + x * k; p.miraY = p.miraY * (1 - k) + y * k; };
/** alas por separado: d la de la izquierda de la pantalla, i la de la derecha */
const alas = (p, d, i) => { p.alaD += d; p.alaI += i; };
/** lado hacia el que miraba al empezar, para que no cambie a mitad del gesto */
const lado = (p, t) => { const m = p.mem || {}; if (t < .11 || !m.lado) m.lado = p.giro < 0 ? -1 : 1; return m.lado; };

export const GESTOS = {
  // te ve, coge impulso y saluda con todo el cuerpo
  saluda: { dur: 2.8, animo: .2, f(p, t) {
    const k = tramo(t, .16, .34, 2.25, 2.7), w = sin((t - .42) * VUELTA / .44) * tramo(t, .4, .5, 1.85, 2.05);
    encara(p, tramo(t, 0, .2, 2.5, 2.8)); salto(p, t, .2, .3, .3);
    p.hundir += .16 * golpe(t, 0, .15, .1); p.pupila += .12 * golpe(t, 0, .2, .3);
    alas(p, k * 2.3 + .5 * w, k * .55 + .12 * w); p.ladeo += -.17 * k + .06 * w; p.pieDy += .16 * tramo(t, .55, .65, 1.8, 1.95); p.pieDz += .3 * tramo(t, .55, .65, 1.8, 1.95);
    p.boca += k * .65; p.ceja += k * .12; p.rubor += k * .7; p.bajo += k * .2; p.feliz += tramo(t, 1.25, 1.33, 1.95, 2.05); p.cabeceo += .16 * tramo(t, 2, 2.15, 2.2, 2.45);
  } },

  // dos poses de discoteca a cada lado, pajaritos, meneo hasta el suelo, vuelta en el aire y pose de rayo
  baila: { dur: 5.2, animo: .4, efectos: [...cadaTanto('nota', .4, 3.4, .55), [4.1, 'brillo']], f(p, t) {
    const k = tramo(t, 0, .25, 4.8, 5.2), b = .42, i = (t - .25) / b, paj = tramo(t, 1.95, 2.08, 2.55, 2.7), pata = sin((t - 1.95) * PI / .21), men = tramo(t, 2.55, 2.85, 3.1, 3.25), w = sin((t - 2.6) * VUELTA / .32) * men, aire = tramo(t, 3.3, 3.4, 3.6, 3.75), fin = tramo(t, 3.74, 3.94, 4.7, 5);
    encara(p, k, claves(t, .25, 0, .4, .4, .67, .4, .82, -.4, 1.09, -.4, 1.24, .4, 1.51, .4, 1.66, -.4, 1.9, -.4, 2.1, 0) + .42 * w - .2 * fin);
    const a = claves(t, .2, 0, .42, 1, .62, 1, .86, -1, 1.04, -1, 1.28, 1, 1.46, 1, 1.7, -1, 1.88, -1, 2.1, 0), dcha = max(0, a), izda = max(0, -a);
    // brazo al cielo y el otro en la cadera
    alas(p, 2.55 * izda + .8 * dcha, 2.55 * dcha + .8 * izda); p.ladeo += .24 * a; p.pieIy += .2 * dcha; p.pieIz += .5 * dcha; p.pieDy += .2 * izda; p.pieDz += .5 * izda; mira(p, abs(a), 1.6 * a, 1.2); p.hundir -= .05 * abs(a);
    if (i > 0 && i < 4) p.chafado += .13 * golpe(i % 1, 0, .2, .4);
    // pajaritos: codos arriba y abajo, una pata y la otra
    const codo = paj * (1.15 + 1.05 * sin((t - 1.95) * VUELTA / .21)); alas(p, codo, codo); p.ladeo += .2 * paj * pata; p.pieIy += .34 * paj * max(0, pata); p.pieDy += .34 * paj * max(0, -pata); p.pieIz += .5 * paj * max(0, pata); p.pieDz += .5 * paj * max(0, -pata); p.y += .07 * paj * abs(pata);
    // y bajando, bajando, con la cadera a su aire
    p.hundir += .33 * men; p.chafado += .06 * men; p.ladeo += -.16 * w; p.dx += .07 * w; alas(p, men * 2.3 + .5 * w, men * 1.5 - .7 * w); p.crestaZ += .2 * w; p.cabeceo -= .06 * men;
    // vuelta
    p.hundir += .1 * golpe(t, 3.18, .1, .1); p.vuelta += VUELTA * suave((t - 3.3) / .48); if (t > 3.3 && t < 3.78) p.y += 1.7 * ((t - 3.3) / .48) * (1 - (t - 3.3) / .48); alas(p, 1.6 * aire, 1.6 * aire); p.chafado -= .1 * aire;
    // las dos alas apuntando al mismo sitio, quieto, y luego cierra el ojo de gusto
    p.frD += fin; p.frY += .8 * fin; alas(p, -1.75 * fin, 2.25 * fin); p.ladeo += .27 * fin; p.pieIz += .6 * fin; p.pieIy += .2 * fin; p.hundir -= .04 * fin; p.chafado += .2 * golpe(t, 3.74, .08, .2) - .05 * fin; mira(p, fin, 1.9, 1.6);
    p.feliz += tramo(t, 2, 2.1, 3.2, 3.3) + tramo(t, 4.35, 4.43, 4.75, 4.85); p.boca += k * .4 + .3 * fin; p.rubor += k * .6; p.ceja += k * .07 + .06 * fin;
  } },

  // tres notas para calentar, coge aire y clava un agudo que sube y sube hasta que se desinfla; reverencia
  canta: { dur: 6, animo: .3, efectos: [[.62, 'nota'], [1.02, 'nota'], [1.42, 'nota'], ...[2.5, 2.88, 3.2, 3.46, 3.66, 3.82, 3.96].map((q) => [q, 'nota']), [4.2, 'resuello'], [4.5, 'resuello']], f(p, t) {
    const k = tramo(t, .05, .35, 5.5, 5.95), n1 = tramo(t, .55, .64, .78, .9), n2 = tramo(t, .95, 1.04, 1.18, 1.3), n3 = tramo(t, 1.35, 1.44, 1.7, 1.85), aire = tramo(t, 1.9, 2.2, 2.25, 2.4), g = tramo(t, 2.3, 2.45, 4, 4.2), sube = suave((t - 2.6) / 1.2) * g, vib = sin(t * 38) * sube, des = tramo(t, 4.04, 4.18, 4.72, 4.95), rev = tramo(t, 4.98, 5.18, 5.4, 5.7);
    encara(p, k, .3 * (n1 - n2 + n3) - .22 * g * (1 - sube) + .1 * sube);
    p.feliz += tramo(t, .25, .35, 4.04, 4.1) + tramo(t, 5, 5.08, 5.5, 5.6); p.boca += -.4 * k + (n1 + n2 + n3) + 1.15 * g + .45 * sube + .1 * vib - .3 * des + .6 * rev;
    p.ladeo += .19 * (n1 - n2 + 1.2 * n3) - .05 * g + .2 * sube; p.y += .1 * (n1 + n2 + n3); p.chafado += -.06 * (n1 + n2 + n3) + .14 * aire - .07 * g - .14 * sube; p.hundir += .14 * aire - .05 * sube; p.cabeceo += -.1 * k * (1 - rev) * (1 - des) + .22 * aire - .06 * g - .16 * sube + .45 * rev;
    // un ala con el microfono y la otra dirigiendo, cada vez mas arriba
    const pecho = tramo(t, .1, .35, 4.6, 4.9); p.frD += pecho; p.frY += .22 * pecho; p.alaD -= pecho * (.62 - .06 * vib);
    pon(p, 'Micro', { ala: 'D', x: .1, y: .3 + .3 * des + .15 * aire, z: .3, rz: -.55 - .12 * sube, rx: .25, e: 1.15 * pecho }); alas(p, 1.2 * rev, .3 * tramo(t, .1, .35, 4, 4.2) + 1.2 * (n1 + .3 * n2 + 1.35 * n3) + .9 * g + 1.65 * sube + .1 * vib + .9 * rev);
    p.ceja += .06 * (n1 + n2 + n3) + .06 * g + .1 * sube; p.cejaRot -= .1 * g + .25 * sube; p.rubor += k * .5 + .8 * sube + .4 * des; p.crestaX -= .22 * sube; p.crestaZ += .08 * vib; p.pieIy += .24 * sube; p.pieIz -= .6 * sube; if (sube > .85) p.dx += .012 * sin(t * 57);
    // sin una gota de aire
    p.hundir += .22 * des; p.chafado += .14 * des + .04 * des * sin((t - 4.2) * VUELTA / .3); p.cabeceo += .16 * des; p.ladeo -= .07 * des; p.o += .75 * des; p.parpado += .4 * des; p.cejaRot -= .4 * des; p.crestaX += .4 * des; mira(p, des, 0, -.8);
  } },

  // dos saltitos de prueba, se agacha de verdad y pega el salto de su vida
  salta: { dur: 3, animo: .3, efectos: [[2.13, 'polvo']], f(p, t) {
    const k = tramo(t, 0, .2, 2.6, 2.95), g = tramo(t, 1, 1.2, 1.47, 1.55), u = lim((t - 1.5) / .62), v = tramo(t, 1.48, 1.68, 1.98, 2.14), fin = tramo(t, 2.14, 2.22, 2.6, 2.85);
    encara(p, k); salto(p, t, .2, .3, .26); salto(p, t, .66, .34, .44); p.ladeo += .1 * golpe(t, .2, .12, .2) - .13 * golpe(t, .68, .14, .2);
    alas(p, .4 * golpe(t, .2, .12, .2) + 2 * golpe(t, .66, .14, .22), 1.4 * golpe(t, .22, .12, .2) + .8 * golpe(t, .68, .14, .22));
    p.hundir += .27 * g; p.chafado += .17 * g; p.cabeceo += .18 * g; mira(p, max(g, tramo(t, 1, 1.1, 1.6, 1.9)), 0, 2.2); alas(p, .55 * g, .55 * g); p.crestaX += .15 * g; if (g > .8) p.dx += .012 * sin(t * 60); p.cejaV += tramo(t, 1.04, 1.14, 1.46, 1.52); p.boca -= .5 * g;
    p.y += 1.1 * 4 * u * (1 - u); p.chafado -= .13 * v; alas(p, 2.75 * v, 2.5 * v); p.pieIz += .9 * v; p.pieDz -= .7 * v; p.pieIy += .1 * v; p.ladeo += .1 * v;
    p.chafado += .3 * golpe(t, 2.1, .07, .26); p.hundir += .2 * golpe(t, 2.1, .07, .26); alas(p, 1.8 * fin, 1.2 * fin); p.ladeo -= .08 * fin;
    p.feliz += tramo(t, .2, .28, .95, 1.05) + tramo(t, 1.58, 1.64, 2.6, 2.7); p.boca += .5 * tramo(t, .1, .2, 1, 1.1) + .8 * tramo(t, 1.5, 1.58, 2.6, 2.85); p.ceja += .1 * k; p.rubor += tramo(t, 1.6, 1.8, 2.7, 2.95);
  } },

  // descubre un grano, lo ladea con la mirada, tac-tac-tac, y se lo traga con la cabeza en alto
  picotea: { dur: 3.6, animo: .2, efectos: [[.12, 'grano'], [.98, 'migas'], [1.24, 'migas'], [1.5, 'migas']], f(p, t) {
    const s = lado(p, t), k = tramo(t, 0, .25, 1.75, 2.05), m = tramo(t, .2, .36, .72, .84), g = golpe(t, .9, .08, .15) + golpe(t, 1.16, .08, .15) + golpe(t, 1.42, .08, .18), tr = tramo(t, 1.75, 1.95, 2.35, 2.55), fin = tramo(t, 2.6, 2.75, 3.2, 3.45);
    encara(p, tramo(t, 0, .25, 3.2, 3.6), .8 * s * k + .35 * s * tr); mira(p, k, 1.4 * s, -1.8);
    p.ladeo += .26 * s * m; p.ceja += .12 * m; p.pupila += .12 * m; p.cabeceo += .2 * k + .44 * g; p.hundir += .03 * k; p.y += .09 * g; p.boca += -.4 * k + .5 * golpe(t, .88, .06, .06) + .5 * golpe(t, 1.14, .06, .06) + .5 * golpe(t, 1.4, .06, .06);
    alas(p, .3 * k + .55 * g, .3 * k + .4 * g); p.crestaX += .25 * g; p.parpado += .9 * g; p.pieIz -= .3 * k; p.pieDz += .15 * k;
    // tragar: el bulto baja
    p.cabeceo -= .3 * tr; p.chafado += -.16 * tr + .2 * golpe(t, 2.3, .1, .22); p.feliz += tramo(t, 1.8, 1.9, 2.4, 2.48) + tramo(t, 2.64, 2.72, 3.25, 3.35); p.boca += .5 * tr * sin(t * 26) - .4 * tr;
    p.ladeo += .12 * sin((t - 2.6) * 17) * fin; p.boca += .5 * fin; p.rubor += tramo(t, 2.4, 2.6, 3.3, 3.55); alas(p, .35 * fin, .35 * fin);
  } },

  // va tan contento, se traga el suelo, se queda pensandolo y se sacude el polvo con dignidad
  tropieza: { dur: 5, animo: -.1, efectos: [[.98, 'polvo'], [1.02, 'pluma'], [1.16, 'patinazo'], [1.3, 'patinazo'], [2.35, 'estrellas'], [4.05, 'polvillo'], [4.35, 'polvillo']], f(p, t) {
    const s = lado(p, t), an = tramo(t, .1, .2, .55, .62), w = t * 15, av = tramo(t, .52, .68, .84, .98), c = tramo(t, .8, .98, 1.85, 2.15), sen = tramo(t, 1.95, 2.2, 3.05, 3.2), pol = tramo(t, 3.75, 3.95, 4.45, 4.65), fin = tramo(t, 3.4, 3.6, 4.7, 5);
    encara(p, tramo(t, 0, .15, 4.7, 5), claves(t, 1.9, .95 * s, 2.25, .3 * s, 3.2, .3 * s, 3.5, 0));
    p.dx += s * (claves(t, .1, 0, .6, .2, .98, .5, 3.2, .5, 3.5, 0) + .26 * (1 - (1 - lim((t - .98) / .5)) ** 3) * (1 - suave((t - 2) / 1.5)));
    p.pieIz += .6 * an * sin(w); p.pieDz -= .6 * an * sin(w); p.pieIy += .12 * an * max(0, cos(w)); p.pieDy += .12 * an * max(0, -cos(w)); p.ladeo += .08 * an * cos(w); p.cabeceo -= .1 * an; p.boca += .4 * an;
    // el pie se engancha y las alas hacen el molino
    p.o += av; p.pupila -= .45 * av; p.ceja += .15 * av; p.cabeceo += .17 * av; alas(p, av * (1.5 + .9 * sin(t * 28)), av * (1.5 - .9 * sin(t * 28))); p.pieDz -= 1 * av; p.pieIz -= .4 * av;
    // de morros, con las patas en alto
    p.cabeceo += (.75 - p.cabeceo) * c; p.y += .09 * c + .16 * golpe(t, 1.02, .08, .12); p.pieIz -= c * (1.3 + .45 * sin((t - 1.4) * 26) * tramo(t, 1.4, 1.45, 1.62, 1.72)); p.pieDz -= 1.45 * c; alas(p, 1.7 * c, 1.35 * c); p.chafado += .24 * golpe(t, .97, .06, .2); p.parpado += tramo(t, .94, .98, 2.05, 2.15); p.crestaX += .3 * c;
    // sentado, viendo estrellas
    p.hundir += .16 * sen; p.pieIz += .75 * sen; p.pieDz += .6 * sen; p.espiral += tramo(t, 2.1, 2.2, 3, 3.1); p.ladeo += .17 * sen * sin((t - 2.1) * 6.5); p.cabeceo += .06 * sen * cos((t - 2.1) * 6.5); p.o += .6 * sen; p.crestaZ += .12 * sen * sin((t - 2.1) * 6.5 - 1);
    salto(p, t, 3.2, .3, .35); p.ladeo += .16 * sin(t * 36) * tramo(t, 3.02, 3.06, 3.2, 3.3);
    // aqui no ha pasado nada: se cepilla la barriga
    delante(p, pol, 1.15 + .3 * sin(t * 21), 1.15 - .3 * sin(t * 21), .5); p.cabeceo += .12 * pol; mira(p, fin, 1.8 * (1 - suave(pol * 1.5)), -1.6 * pol); p.rubor += tramo(t, 3.4, 3.6, 4.7, 5); p.visera += .22 * fin; p.boca -= .45 * fin; p.cabeceo -= .13 * tramo(t, 4.5, 4.65, 4.75, 5); p.ceja += .1 * fin;
  } },

  // a... aah... ¡achis!, y se queda despeinado
  estornuda: { dur: 3.9, efectos: [[1.7, 'achis'], [1.7, 'plumas'], [3.05, 'pluma']], f(p, t) {
    const a = claves(t, .1, 0, .3, .35, .42, .35, .58, .12, .78, .65, .9, .65, 1.02, .4, 1.32, 1, 1.6, 1, 1.7, 0), b = tramo(t, 1.64, 1.7, 2.05, 2.3), at = tramo(t, 2.2, 2.35, 2.75, 2.9), li = tramo(t, 2.8, 2.98, 3.4, 3.6);
    encara(p, tramo(t, 0, .25, 3.5, 3.9)); if (a > .9) p.dx += .014 * sin(t * 58);
    p.cabeceo += -.36 * a + .36 * b; p.chafado += -.12 * a + .15 * golpe(t, 1.62, .1, .34); p.parpado += .85 * a + b; p.o += 1.6 * a; p.cejaRot -= .45 * a; p.ceja += .16 * a; alas(p, 1.75 * a, 1.1 * a); p.crestaX += -.3 * a + .35 * b; p.pieIy += .06 * a;
    salto(p, t, 1.68, .24, .24); alas(p, 1.1 * b, 2.05 * b); p.boca -= .4 * b; p.hundir += .14 * b; p.pieIz -= .3 * b;
    // cresta revuelta, ojo como un plato, dos parpadeos
    p.crestaZ += .38 * tramo(t, 1.7, 1.85, 3.3, 3.6); p.pupila -= .4 * at; p.ladeo += .12 * at; p.ceja += .12 * at; p.boca -= .5 * at; p.parpado += golpe(t, 2.45, .06, .08) + golpe(t, 2.65, .06, .08);
    // se limpia el pico con un ala
    p.frI += li; p.alaI -= li * (1.42 + .13 * sin(t * 24)); p.frY += .12 * li; p.cabeceo += .08 * li; p.ladeo -= .1 * li; p.rubor += tramo(t, 2.4, 2.7, 3.5, 3.85); p.feliz += tramo(t, 2.95, 3.05, 3.45, 3.55);
  } },

  // bostezo enorme, se queda frito de pie y se despierta del susto
  bosteza: { dur: 5.4, efectos: [[3.35, 'z'], [3.95, 'z']], f(p, t) {
    const pre = tramo(t, 0, .3, .5, .8), k = tramo(t, .5, 1.25, 2, 2.35), kk = tramo(t, .8, 1.45, 1.95, 2.25), z = tramo(t, 2.95, 3.6, 4.22, 4.28), sus = tramo(t, 4.24, 4.38, 4.7, 4.95);
    encara(p, tramo(t, 0, .3, 5, 5.4), .12 * z);
    p.parpado += max(.55 * pre, claves(t, .5, .3, 1, .4, 1.3, 1, 2.1, 1, 2.4, .5, 2.9, .55, 3.2, 1, 4.24, 1, 4.29, 0)) * suave(t / .3); p.cabeceo += .14 * pre; p.hundir += .06 * pre;
    p.o += 1.7 * k; p.cabeceo -= .3 * k; p.chafado -= .13 * k; alas(p, 2.75 * k, 1.75 * kk); p.ladeo -= .14 * kk; p.cejaRot -= .35 * k; p.ceja += .14 * k; p.crestaX -= .15 * k; if (k > .95) p.crestaZ += .03 * sin(t * 45); p.gota1 = t > 1.9 && t < 2.8 ? (t - 1.9) / .9 : -1;
    // chasquea el pico
    p.boca += tramo(t, 2.3, 2.4, 2.85, 3) * (-.35 + .5 * sin((t - 2.35) * 21)); p.chafado += .09 * tramo(t, 2.25, 2.4, 2.6, 2.9);
    // cabezada
    p.feliz -= tramo(t, 3.2, 3.3, 4.2, 4.26); p.cabeceo += z * claves(t, 3, .1, 3.7, .3, 3.85, .22, 4.22, .42); p.ladeo += .17 * z; p.hundir += .05 * z; p.boca -= .35 * z; p.crestaX += .15 * z;
    salto(p, t, 4.28, .26, .3); p.pupila -= .45 * sus; p.ceja += .16 * sus; p.o += .7 * tramo(t, 4.27, 4.31, 4.5, 4.6); alas(p, 1.3 * sus, 1.7 * sus); mira(p, sus, claves(t, 4.42, -1.8, 4.5, -1.8, 4.72, 1.8)); p.rubor += tramo(t, 4.5, 4.7, 5.1, 5.35); p.cabeceo -= .06 * sus;
  } },

  // se esconde detras del input, asoma por un lado, por el otro, y ¡cucu!
  asoma: { dur: 5.8, animo: .4, efectos: [[4.02, 'cucu']], f(p, t) {
    const o = claves(t, .52, 0, .72, 1, 1.05, 1, 1.25, .74, 1.5, .74, 1.72, .4, 2.3, .4, 2.4, 1, 2.62, 1, 2.85, .38, 3.35, .38, 3.44, 1, 3.88, 1, 3.98, 0), pic = tramo(t, 0, .12, .45, .55), vis = 1 - lim((o - .5) * 4), sale = tramo(t, 3.9, 4.06, 4.6, 4.85), rie = tramo(t, 4.55, 4.65, 5.3, 5.6);
    encara(p, tramo(t, 0, .15, 5.4, 5.8), claves(t, 1.5, 0, 1.75, .2, 2.4, .2, 2.7, -.25, 3.5, -.25, 3.8, 0));
    // mira si hay moros en la costa, coge aire y abajo
    mira(p, pic, claves(t, .1, -2, .22, -2, .34, 2)); p.visera += .25 * pic; p.boca -= .3 * pic; p.hundir += .22 * tramo(t, .1, .35, .4, .48); p.chafado -= .13 * golpe(t, .4, .12, .16);
    p.oculto = o; p.dx += claves(t, .74, 0, 1.02, -.6, 2.42, -.6, 2.6, .6, 3.46, .6, 3.8, 0);
    p.crestaZ += .22 * sin(t * 20) * tramo(t, 1.18, 1.25, 1.42, 1.5);
    p.ladeo += .2 * tramo(t, 1.5, 1.7, 2.3, 2.4) - .24 * tramo(t, 2.62, 2.82, 3.35, 3.45); mira(p, tramo(t, 1.5, 1.6, 3.4, 3.5), claves(t, 1.7, -2, 1.92, -2, 2.05, 2.2, 2.4, 2.2, 2.65, -2.2, 3, -2.2, 3.12, 0), .3); p.pupila -= .28 * tramo(t, 3.1, 3.16, 3.4, 3.6); p.ceja += .12 * tramo(t, 1.6, 1.8, 3.4, 3.5);
    // ¡cucu!
    const u = lim((t - 3.95) / .54); p.y += .95 * 4 * u * (1 - u); alas(p, 2.75 * sale, 1.25 * sale); p.chafado += -.12 * tramo(t, 3.94, 4, 4.25, 4.45) + .24 * golpe(t, 4.47, .07, .22); p.pieIz += .7 * tramo(t, 3.95, 4.05, 4.35, 4.48); p.pieDz -= .5 * tramo(t, 3.95, 4.05, 4.35, 4.48); p.estrella += tramo(t, 3.94, 4, 4.45, 4.55); p.boca += .8 * sale + .4 * rie;
    // risita
    delante(p, rie, 1.15, 1.25, .6); p.feliz += tramo(t, 4.58, 4.64, 5.35, 5.45); p.chafado += .08 * rie * abs(sin(t * 13)); p.ladeo += .08 * rie; p.rubor += tramo(t, 4, 4.2, 5.4, 5.7); p.boca *= vis;
  } },

  // un pollo cree que puede: a la segunda despega, presume, mira abajo y...
  vuela: { dur: 6.4, animo: .2, efectos: [[1.02, 'pluma'], [1.95, 'pluma'], [3.52, 'ay'], [4.24, 'polvo'], [4.24, 'plumas']], f(p, t) {
    const pre = tramo(t, 0, .2, .4, .5), i1 = tramo(t, .45, .55, .95, 1.05), et = tramo(t, 1.05, 1.2, 1.55, 1.68), i2 = tramo(t, 1.6, 1.72, 3.24, 3.42), or = tramo(t, 2.55, 2.65, 3.2, 3.28), mir = tramo(t, 3.3, 3.4, 4.02, 4.1), cae = tramo(t, 3.98, 4.08, 4.18, 4.24), pl = tramo(t, 4.2, 4.27, 4.68, 4.78), fin = tramo(t, 4.95, 5.15, 6, 6.35);
    encara(p, tramo(t, 0, .2, 6, 6.4), .16 * sin(t * 2.6) * i2 - .14 * fin);
    // coge carrerilla mirando al cielo; primer intento flojito
    mira(p, tramo(t, 0, .15, 2.2, 2.5), .4, 2.4); p.cabeceo -= .13 * pre; p.hundir += .2 * tramo(t, .25, .4, .45, .52);
    const f1 = sin((t - .5) * VUELTA / .25); alas(p, i1 * (1.1 + .9 * f1), i1 * (1.1 + .9 * f1)); p.y += .16 * i1 * max(0, sin((t - .45) * PI / .3)); p.chafado += .1 * golpe(t, .98, .07, .2);
    // se enfada con el suelo y aprieta
    p.cejaV += tramo(t, 1.1, 1.2, 2.3, 2.45); p.visera += .28 * tramo(t, 1.1, 1.25, 2.2, 2.45); p.hundir += .3 * et; p.chafado += .1 * et; alas(p, .5 * et, .5 * et); p.boca -= .7 * tramo(t, 1.1, 1.2, 2.3, 2.5); p.rubor += .8 * tramo(t, 1.3, 1.7, 2.3, 2.5);
    // cada vez mas deprisa hasta despegar
    const q = max(0, t - 1.65), f2 = sin(VUELTA * (3.1 * q + .4 * min(q, 1.4) ** 2)), sube = claves(t, 1.75, 0, 2.05, .2, 2.2, .15, 2.75, 1, 4, 1.02), y = t < 4 ? sube : 1.02 * (1 - lim((t - 4) / .22) ** 2);
    const amp = .65 + .72 * suave(q / .95) - .3 * suave((t - 2.65) / .3); alas(p, i2 * (1.45 + amp * f2), i2 * (1.35 + amp * f2)); p.y += max(0, y - .07 * i2 * f2 * lim(y * 3)); p.chafado -= .07 * i2 * lim(y * 3); p.ladeo += .1 * i2 * sin(t * 5.2) * lim(y * 2); p.pieIz += lim(y * 2) * (i2 * (.35 + .4 * sin(t * 7)) + .2 * mir); p.pieDz += lim(y * 2) * (i2 * (.35 - .4 * sin(t * 7)) - .3 * mir);
    // mira que alto estoy
    p.feliz += or; p.boca += .85 * tramo(t, 2.45, 2.6, 3.2, 3.3); p.cabeceo -= .17 * or; p.ceja += .12 * or;
    // mira abajo: silencio
    mira(p, mir, 0, claves(t, 3.42, -3, 3.75, -3, 3.85, 0)); p.cabeceo += .3 * tramo(t, 3.28, 3.38, 3.74, 3.86); p.pupila -= .5 * tramo(t, 3.42, 3.5, 4.2, 4.3); p.ceja += .17 * mir; p.cejaRot -= .4 * tramo(t, 3.78, 3.86, 4.15, 4.3); p.o += .85 * tramo(t, 3.48, 3.54, 4.18, 4.24); alas(p, 1.55 * mir, 1.3 * mir);
    alas(p, 1.35 * cae, 1.5 * cae); p.chafado -= .12 * cae; p.crestaX -= .3 * cae;
    // tortilla
    p.chafado += .32 * pl * (1 - .5 * suave((t - 4.56) / .1)); p.hundir += .33 * pl; alas(p, .8 * pl, 1 * pl); p.pieIz += .9 * pl; p.pieDz += .7 * pl; p.parpado += tramo(t, 4.18, 4.24, 4.72, 4.85); p.triste += tramo(t, 4.2, 4.28, 4.68, 4.76); salto(p, t, 4.74, .26, .24);
    // ejem
    alas(p, (2.75 + .14 * sin(t * 19)) * fin, .15 * fin); p.ladeo -= .15 * fin; p.rubor += tramo(t, 4.6, 4.9, 6, 6.35); p.boca += .35 * fin; p.cejaRot -= .3 * fin; p.ceja += .08 * fin; mira(p, fin, claves(t, 5.4, 2, 5.55, 0), .4); p.feliz += tramo(t, 5.6, 5.68, 6, 6.1);
  } },

  // estiron a un lado, al otro con pata y todo, arriba del todo, y se sacude
  estira: { dur: 5.2, animo: .3, efectos: [[4.55, 'brillo']], f(p, t) {
    const pre = tramo(t, 0, .25, .4, .55), a = tramo(t, .4, .75, 1.35, 1.6), b = tramo(t, 1.5, 1.85, 2.45, 2.7), c = tramo(t, 2.65, 3, 3.45, 3.65), sac = tramo(t, 3.62, 3.7, 4.15, 4.4), tem = sin(t * 50) * (tramo(t, 1, 1.05, 1.3, 1.35) + tramo(t, 2.1, 2.15, 2.4, 2.45) + tramo(t, 3.1, 3.15, 3.4, 3.45)), fin = tramo(t, 4.35, 4.5, 4.85, 5.15);
    encara(p, tramo(t, 0, .25, 4.8, 5.2), -.25 * a + .25 * b);
    p.parpado += max(.5 * tramo(t, 0, .2, 3.6, 3.7), a, b); p.hundir += .18 * pre; p.cabeceo += .12 * pre;
    p.ladeo += .4 * a - .4 * b + .012 * tem; alas(p, .55 * a + 2.95 * b, 2.95 * a + .9 * b); p.chafado -= .1 * a + .1 * b; p.crestaZ += .15 * a - .15 * b; p.cejaRot += .3 * a - .3 * b; p.boca -= .5 * (a + b);
    p.pieIy += .1 * a; p.pieIz -= .4 * a; p.pieDy += .26 * b; p.pieDz += .85 * b;
    p.chafado -= .17 * c; p.y += .07 * c; p.cabeceo -= .24 * c; alas(p, 2.95 * c, 2.7 * c); p.feliz += tramo(t, 2.9, 3, 3.5, 3.58); p.o += c; p.ceja += .14 * c; p.dx += .01 * tem; p.crestaX -= .2 * c;
    p.chafado += .18 * golpe(t, 3.5, .1, .2); const w = sin((t - 3.62) * VUELTA / .17) * sac; p.ladeo += .16 * w; p.giro += .25 * w; alas(p, sac * (.75 + .4 * cos((t - 3.62) * VUELTA / .17)), sac * (.75 - .4 * cos((t - 3.62) * VUELTA / .17))); p.crestaZ += .2 * w; p.parpado += sac;
    p.pupila += .12 * fin; p.ceja += .14 * fin; p.boca += .6 * fin; p.rubor += tramo(t, 3, 3.3, 4.8, 5.1); alas(p, .7 * fin, .55 * fin); p.chafado -= .06 * fin;
  } },

  // muy digno: posicion, plie, tres vueltas sobre una pata y pose... que se le va poco a poco. Pisoton, disimulo y reverencia
  pirueta: { dur: 6, animo: .4, efectos: [[1.4, 'brillo'], [3, 'brillo'], [4, 'polvillo']], f(p, t) {
    const po = tramo(t, .1, .4, .8, .95), pl = tramo(t, .8, 1.05, 1.15, 1.25), v = tramo(t, 1.18, 1.34, 2.45, 2.7), ar = tramo(t, 2.65, 2.88, 3.88, 4.08), cai = tramo(t, 3.32, 3.8, 3.88, 4.06), w = sin((t - 3.32) * 25), dis = tramo(t, 4.1, 4.25, 4.85, 5), rev = tramo(t, 4.95, 5.15, 5.35, 5.65);
    encara(p, tramo(t, 0, .2, 5.6, 6), .2 * po - .3 * ar + .22 * dis);
    // posicion y plie
    delante(p, po, .95, .85, .35); p.cabeceo -= .12 * po; p.parpado += .5 * tramo(t, .2, .4, 1, 1.15); p.ceja += .1 * po; p.boca -= .45 * tramo(t, .1, .3, 2.6, 2.8);
    p.hundir += .32 * pl; p.chafado += .1 * pl; alas(p, 1.5 * pl, 1.25 * pl); p.vuelta += -.55 * tramo(t, .85, 1.1, 1.16, 1.5);
    // giro: arranca de golpe y se va frenando
    const u = lim((t - 1.16) / 1.6), g = 1 - (1 - u) ** 2.4; p.vuelta += 3 * VUELTA * g * suave(u * 5); alas(p, 2.8 * v, 2.8 * v); p.chafado -= .1 * v; p.pieDy += .34 * v; p.pieDz += .5 * v; p.y += .05 * v; p.feliz += tramo(t, 1.2, 1.3, 2.7, 2.8);
    // arabesco; empieza a caerse y hace el molino con las alas
    p.ladeo += .27 * ar + .16 * cai; p.dx -= .1 * cai; alas(p, 1.4 * ar + cai * (.5 + w), 2.5 * ar - cai * (.7 + w)); p.pieIy += .3 * ar + .18 * cai; p.pieIz -= .7 * ar; p.chafado -= .1 * ar; p.cabeceo -= .1 * ar;
    mira(p, ar, claves(t, 3.3, 1.8, 3.5, -2), claves(t, 3.3, 1.6, 3.5, -2)); p.boca += .55 * ar * (1 - cai); p.o += tramo(t, 3.42, 3.5, 3.92, 4); p.pupila -= .42 * tramo(t, 3.36, 3.46, 3.95, 4.1); p.ceja += .1 * ar + .08 * cai; p.cejaRot -= .35 * cai; p.crestaZ += .16 * cai;
    // pisoton, y aqui no ha pasado nada
    p.chafado += .24 * golpe(t, 3.96, .07, .2) - .05 * dis; p.y += .12 * golpe(t, 3.84, .08, .08); p.rubor += tramo(t, 4.1, 4.35, 5.5, 5.9); mira(p, dis, claves(t, 4.35, -2, 4.5, 2, 4.72, 2, 4.85, 0), .5); p.boca -= .35 * dis; p.ceja += .12 * dis; alas(p, .25 * dis, .12 * dis);
    // reverencia
    p.cabeceo += .46 * rev; p.hundir += .16 * rev; alas(p, 1.2 * rev, 1.45 * rev); p.pieIz -= .6 * rev; p.feliz += tramo(t, 5, 5.07, 5.5, 5.6); p.boca += .5 * rev;
  } },

  // patina, corre sin moverse del sitio, se salva y silba como si nada
  resbala: { dur: 6, efectos: [...[.62, .9, 1.18, 1.46, 1.74].map((q) => [q, 'patinazo']), [4.1, 'silbido'], [4.65, 'silbido'], [5.1, 'silbido']], f(p, t) {
    const s = lado(p, t), an = tramo(t, .05, .15, .3, .38), sl = tramo(t, .34, .46, .6, .7), co = tramo(t, .56, .74, 1.95, 2.08), eq = tramo(t, 1.98, 2.1, 2.7, 3), dis = tramo(t, 3.6, 3.85, 5.5, 5.85), w = (t - .58) * VUELTA / .24, [az, ay, bz] = s > 0 ? ['pieDz', 'pieDy', 'pieIz'] : ['pieIz', 'pieIy', 'pieDz'], sus = tramo(t, .38, .44, 3.2, 3.4);
    encara(p, tramo(t, 0, .15, 5.6, 6), claves(t, .3, .8 * s, .6, .5 * s, 2.8, .5 * s, 3.15, 0, 3.6, 0, 3.95, -.5 * s));
    p[az] += .55 * an * sin(t * 15) + 1.15 * sl; p[bz] -= .55 * an * sin(t * 15) + .4 * sl; p.boca += .3 * an;
    p.cabeceo += sl * -.42; p.y += .1 * sl; alas(p, 2.2 * sl, 1.7 * sl);
    // corre que te corre: el cuerpo se va atras y adelante mientras las patas no paran
    p.pieIz += 1.3 * co * sin(w); p.pieDz -= 1.3 * co * sin(w); p.pieIy += .4 * co * max(0, cos(w)); p.pieDy += .4 * co * max(0, -cos(w)); p.hundir -= .05 * co;
    p.cabeceo += claves(t, .6, 0, .75, -.42, .9, -.42, 1.15, .24, 1.3, .24, 1.55, -.4, 1.75, -.36, 1.98, .14, 2.15, 0); p.dx += s * claves(t, .4, 0, .75, -.16, 1.2, .2, 1.65, -.14, 2.05, .06, 2.7, .06, 3.1, 0); p.y += .12 * co;
    alas(p, co * (1.6 + 1.15 * sin(t * 21)), co * (1.6 + 1.15 * sin(t * 21 + 2.4)));
    p.o += .9 * tramo(t, .4, .45, 2.05, 2.15); p.pupila -= .48 * tramo(t, .4, .46, 2.7, 3); p.ceja += .16 * sus; p.cejaRot -= .35 * tramo(t, .5, .6, 2, 2.2); p.sudor = t > .8 && t < 2.6 ? ((t - .8) % .6) / .6 : -1;
    // equilibrio congelado, y baja la pata despacito
    p[s > 0 ? 'alaD' : 'alaI'] += 1.3 * eq; p[s > 0 ? 'alaI' : 'alaD'] += 2.1 * eq; p.ladeo -= .27 * eq * s; const pata = tramo(t, 1.98, 2.1, 2.45, 3); p[az] += .75 * pata; p[ay] += .15 * pata; p.boca -= .55 * tramo(t, 2.1, 2.2, 3.4, 3.6);
    // te mira. Parpadea. Silba
    p.parpado += golpe(t, 3.28, .05, .08) + golpe(t, 3.45, .05, .08); p.chafado -= .07 * tramo(t, 3, 3.1, 3.5, 3.7);
    p.o += .34 * dis; p.cabeceo -= .13 * dis; mira(p, dis, claves(t, 4.6, -2 * s, 4.75, 2.2 * s, 5.05, 2.2 * s, 5.2, -2 * s), 1.4); p.ladeo += .1 * dis * sin((t - 3.6) * 5.5); p.rubor += tramo(t, 3.1, 3.4, 5.5, 5.9); p.ceja += .08 * dis; p.pieDz += .3 * dis * max(0, sin((t - 3.6) * 11)); p.chafado -= .05 * dis;
  } },

  // se repasa un ala con el pico, se ahueca como un pompon y se gusta
  acicala: { dur: 6, animo: .3, efectos: [[1.3, 'pluma'], [2.75, 'plumas'], [4, 'brillo'], [4.6, 'brillo']], f(p, t) {
    const s = lado(p, t), ve = tramo(t, .1, .35, .65, .85), k = tramo(t, .6, .85, 2, 2.2), n = tramo(t, .92, .97, 1.3, 1.38) + tramo(t, 1.55, 1.6, 1.92, 2), hu = tramo(t, 2.3, 2.6, 3, 3.1), pose = tramo(t, 3.35, 3.65, 5.3, 5.7), w = sin((t - 2.55) * VUELTA / .15) * tramo(t, 2.6, 2.68, 3, 3.12), [ala, fr, otra] = s > 0 ? ['alaI', 'frI', 'alaD'] : ['alaD', 'frD', 'alaI'];
    encara(p, tramo(t, 0, .2, 5.6, 6), s * claves(t, 0, .3, .7, .3, .9, .4, 2, .4, 2.3, 0, 3.3, 0, 3.65, -.4));
    // que pluma tan rebelde
    p[ala] += 1.5 * ve; mira(p, tramo(t, .1, .3, 2, 2.2), 2.4 * s, claves(t, .6, .2, .9, -1.6)); p.ladeo -= .16 * ve * s; p.ceja += .12 * ve; p.cejaRot += .3 * ve * s;
    // la repasa con el pico, a mordisquitos
    p[fr] += k; p[ala] -= k * (2.05 + claves(t, 1.3, .12, 1.55, -.18)); p.frY += .68 * k; p.cabeceo += .06 * k + .07 * n * sin(t * 44); p.ladeo += -.22 * k * s; p.boca += -.35 * k + .55 * n * sin(t * 44); p.parpado += .75 * tramo(t, .85, .95, 1.95, 2.05); p[otra] += .35 * k; p.crestaX += .1 * n * sin(t * 44);
    // pompon
    p.chafado += -.12 * golpe(t, 2.1, .15, .15) + .24 * hu; p.hundir += .14 * hu; p.ladeo += .13 * w; p.giro += .22 * w; p.crestaZ += .22 * w; alas(p, hu * (1 + .3 * w), hu * (1 - .3 * w)); p.feliz += tramo(t, 2.35, 2.45, 3.1, 3.2); p.boca -= .4 * hu;
    // guapo
    p.chafado -= .1 * tramo(t, 3.12, 3.3, 5.3, 5.7); p.cabeceo -= .13 * pose; p[otra] += pose * (2.75 + .16 * sin((t - 3.7) * 9)); p[ala] += .85 * pose; p.ladeo += .16 * pose * s; p.visera += .3 * pose; p.bajo += .3 * pose; p.boca += .25 * pose; p.rubor += tramo(t, 3.3, 3.6, 5.5, 5.9); mira(p, pose, -1.6 * s, .4); p.ceja += .12 * pose; p.pieIz += .35 * pose; p.feliz += tramo(t, 4.85, 4.92, 5.35, 5.45);
  } },
};

/** formas SVG propias (viewBox 24): nombre: [path, color] */
export const FORMAS = {
  pluma: ['M2.500 22.500C3 14 8 4 20.500 1.500c1 5 .2 8.500-1.700 11.300l-3 .2 1.700 1.700c-2.700 3.200-6.500 4.600-11.300 4.700L4 22.800z', '#efb776'],
  nubecilla: ['M6.500 19a4.800 4.800 0 0 1-.8-9.500A6.200 6.200 0 0 1 17.500 8.200 5.500 5.500 0 0 1 18 19z', '#b4bcd4'],
  grano: ['M12 2c5 4 7 8 7 12a7 7.500 0 0 1-14 0c0-4 2-8 7-12z', '#ffb01f'],
};
/** pluma que cae meciendose */
const cae = (suelta, x, y, dx, dy, tam, ms) => suelta('pluma', x, y, tam, [[0, 0, 0, .4, 0], [1, dx * .6, dy, 1, -50], [1, dx, dy * .75, 1, 35], [1, dx * .7, dy * .3 - .3, 1, -40], [1, dx * 1.1, -.6, 1, 30], [0, dx * .9, -1, .9, -20]], ms);
const nube = (suelta, x, dx, tam, ms = 700) => suelta('nubecilla', x, .3, tam, [[0, 0, 0, .4], [.9, dx * .5, .08, 1], [0, dx, .28, 1.5]], ms);
/** efectos propios: nombre: ({ suelta, u, lado, q }) => { ... } */
export const EFECTOS = {
  polvo: ({ suelta }) => { for (const s of [-1, 1]) { nube(suelta, s * .8 - .25, s * .75, .5); nube(suelta, s * .5 - .2, s * .5, .34, 560); } },
  polvillo: ({ suelta, lado }) => { nube(suelta, lado * .5 - .2, lado * .6, .3, 800); suelta('nubecilla', -lado * .4 - .15, .7, .26, [[0, 0, 0, .4], [.9, -lado * .4, .05, 1], [0, -lado * .8, 0, 1.4]], 800); },
  patinazo: ({ suelta, mem: { lado: L = 1 } }) => nube(suelta, -L * .75 - .2, -L * .8, azar(.32, .46), 600),
  pluma: ({ suelta, lado }) => cae(suelta, lado * .9 - .15, 1.7, lado * .7, .5, .42, 2000),
  plumas: ({ suelta }) => { for (let i = 0; i < 5; i++) { const s = i % 2 ? 1 : -1; cae(suelta, s * .7 - .15, azar(1.3, 2), s * azar(.4, 1.3), azar(.3, 1), azar(.28, .44), azar(1300, 2100)); } },
  grano: ({ suelta, mem: { lado: L = 1 } }) => suelta('grano', L * .95 - .11, .16, .24, [[0, 0, .5, .6, -60], [1, 0, 0, 1, 70], [1, 0, 0, 1, 80], [1, 0, 0, 1, 80], [1, 0, 0, 1, 80], [1, 0, 0, 1, 80], [0, 0, 0, .2, 80]], 1500),
  migas: ({ suelta, u, mem: { lado: L = 1 } }) => { for (let i = 0; i < 3; i++) { const x = azar(-.5, .6) * L; suelta('', L * .95, .12, .1, [[1, 0, 0, 1], [1, x * .6, azar(.3, .6), 1, 120], [0, x, 0, .8, 260]], azar(380, 560), `width:${u * .1}px;height:${u * .1}px;border-radius:40%;background:#ffb01f`); } },
  resuello: ({ suelta, q }) => suelta('nubecilla', .2, .62, .36, [[0, 0, 0, .3], [1, .5, -.1, .9], [1, .75, -.05, 1.1], [0, 1.1 + q * .4, .15, 1.5]], 800),
  silbido: ({ suelta, q, mem: { lado: L = 1 } }) => suelta('nota', -L * .75 - .2, 1.15, .36, [[0, 0, 0, .4], [1, -L * .35, .35, 1, -12], [1, -L * .5 + q, .8, 1, 12], [0, -L * .8, 1.3, .9]], 1500),
  ay: ({ suelta }) => letrero(suelta, '!', '#e2262a', 1.05, 4, .8, 900),
  cucu: ({ suelta }) => letrero(suelta, '¡cucú!', '#e2262a', 1.1, 3, .46, 1100),
};
/** gestos que hace por su cuenta; repetir un nombre lo hace mas frecuente */
export const ESPONTANEOS = ['saluda', 'baila', 'estornuda', 'tropieza', 'picotea', 'picotea', 'asoma', 'salta', 'canta', 'canta', 'bosteza', 'vuela', 'estira', 'estira', 'pirueta', 'resbala', 'acicala', 'acicala'];
/** respuestas a lo que se escribe; se leen en el navegador y no se guardan ni se envian */
// «buenas», «hi» y las despedidas de dos palabras solo cuentan al empezar la frase: «piezas buenas» o «hasta mañana por la tarde» son trabajo
const EMPIEZA = '(^|[!?.])[\\s¡]*';
export const PALABRAS = [[/\bbuenas noches[\s!.,]$/i, 'bosteza'], [/\b(adi[oó]s|chao|bye)[\s!.,]$/i, 'saluda'], [/^[\s¡]*hasta (luego|mañana)[!.]$/i, 'saluda'], [/\b(hola|hello)[\s!.,]$/i, 'saluda'], [new RegExp(EMPIEZA + '(buen[oa]s( (d[ií]as|tardes))?|hi|hey)[\\s!.,]$', 'i'), 'saluda']];
