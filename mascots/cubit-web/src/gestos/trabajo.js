// Gestos: Trabajo en la app. Cada gesto es una funcion f(p, t): recibe la postura del fotograma y la modifica.
import { lim, suave, tramo, delante, tiembla, cadaTanto, aleteo, salto, pon, azar } from '../base.js';
const { sin, cos, PI, abs, min, max } = Math;

export const TITULO = 'Trabajo en la app';
/** nombre visible de cada gesto */
export const NOMBRES = {
  foto: 'Hacer una foto', escanea: 'Escanear', busca: 'Buscar con la lupa', teclea: 'Teclear', espera: 'Esperar', repara: 'Reparar',
  acierto: 'Acierto', fallo: 'Fallo', informa: 'Presentar un informe', cafe: 'Tomar café',
};

// ---- ayudas de este grupo
const va = (a, b, k) => a + (b - a) * k;
/** paso suave de 0 a 1 entre a y b */
const sube = (t, a, b) => suave((t - a) / (b - a));
/** como tramo, pero al entrar se pasa de largo y vuelve: para objetos, que no llevan resorte */
const brota = (t, a, b, c, d) => { const q = lim((t - a) / (b - a)) - 1; return q <= -1 ? 0 : (1 + 2.7 * q ** 3 + 1.7 * q * q) * (1 - sube(t, c, d)); };
/** lleva la punta de un ala a (x, y) por delante del cuerpo, en el espacio del cuerpo. La altura es comun a las dos alas: solo la fija la que recibe y */
const alcanza = (p, k, l, x, y) => {
  const a = Math.asin(lim((x * (l === 'I' ? 1 : -1) - .89) / .85, -1, 1));
  p['ala' + l] = va(p['ala' + l], a, k); p['fr' + l] = va(p['fr' + l], 1, k);
  if (y != null) p.frY = va(p.frY, 1.18 - .85 * cos(a) - y, k);
};

/** pasa un punto del mundo (pies de Cubit en 0,0,0) al espacio del cuerpo. c: { gi, ca, la, hu } = giro, cabeceo, ladeo y hundir que se ven en ese momento */
const enCuerpo = (X, Y, Z, { gi = 0, ca = 0, la = 0, hu = 0 }) => {
  const x = X * cos(gi) - Z * sin(gi), z = X * sin(gi) + Z * cos(gi), y = Y - .35 + hu, y2 = y * cos(ca) + z * sin(ca);
  return { x: x * cos(la) + y2 * sin(la), y: y2 * cos(la) - x * sin(la), z: z * cos(ca) - y * sin(ca) };
};

/** recorrido del escaner entre -1 y 1: va, se para a enfocar, vuelve y se para otra vez. u: segundos dentro del bucle (4 s) */
const barrido = (u) => -1 + 2 * sube(u, .15, 1.65) - 2 * sube(u, 2.15, 3.65);
/** de que lado mira la lupa. Bucle de 4 s */
const husmeo = (u) => -1 + 2 * sube(u, 1.5, 2) - 2 * sube(u, 3.5, 4);

export const GESTOS = {
  foto: { dur: 3.9, animo: .3, efectos: [[1.4, 'flash'], [1.85, 'instantanea']], f(p, t) {
    // es una camara: encuadra, gira el anillo de enfoque, aguanta la respiracion, dispara y saca la foto por el pico
    const k = tramo(t, 0, .3, 3.4, 3.9), enf = tramo(t, .3, .55, 1.12, 1.3), quieto = tramo(t, 1.12, 1.25, 1.35, 1.46), pum = tramo(t, 1.38, 1.44, 1.5, 1.85);
    const saca = tramo(t, 1.72, 1.84, 2.1, 2.25), mira = tramo(t, 2.2, 2.45, 3.3, 3.6), gusto = tramo(t, 2.72, 2.8, 3.3, 3.45);
    p.parpado *= 1 - k; p.giro = p.giro * (1 - k) + .22 * mira; p.ceja += .12 * tramo(t, .05, .2, .3, .45);
    const rosca = sin((t - .45) * 9.5);
    alcanza(p, enf, 'D', -.51 - .07 * rosca, .76 + .11 * rosca); p.alaI += 1.1 * enf + 1.9 * quieto + .5 * pum;
    p.cabeceo += .16 * enf - .05 * quieto - .2 * pum; p.ladeo += .09 * enf; p.hundir += .1 * enf; p.visera += .22 * enf; p.bajo += .32 * enf;
    p.pupila += enf * (-.16 - .14 * rosca) + .1 * quieto; p.chafado += -.09 * quieto + .16 * pum - .04 * saca; p.ceja += .1 * quieto;
    p.boca -= .45 * (enf + quieto + pum * .6); p.parpado += tramo(t, 1.38, 1.42, 1.5, 1.6); p.crestaX += .3 * pum; p.alaD += .7 * pum;
    p.o += saca * .9; p.cabeceo += .08 * saca; p.miraY -= saca;
    const coge = tramo(t, 1.98, 2.13, 2.18, 2.34); p.alaI -= 1.05 * coge; p.frI += coge; p.alaD += .35 * saca; p.ladeo += .05 * saca;
    p.alaI += 1.75 * mira; p.miraX += 1.1 * mira; p.miraY += .5 * mira; p.ladeo -= .1 * mira; p.feliz += gusto; p.boca += .5 * mira; p.rubor += .8 * gusto; p.chafado += .05 * gusto * abs(sin((t - 2.72) * 10)); p.ceja += .08 * mira;
  } },

  escanea: { dur: 5.4, bucle: [.6, 4.6], efectos: [[.72, 'haz_ida'], [2.2, 'fijado_d'], [2.72, 'haz_vuelta'], [4.2, 'fijado_i']], f(p, t) {
    // barre el input con un haz de luz; en cada extremo enfoca y confirma con un parpadeo
    const k = tramo(t, 0, .5, 4.7, 5.15), u = t - .6, s = barrido(u), va1 = tramo(u, .15, .5, 1.3, 1.65), va2 = tramo(u, 2.15, 2.5, 3.3, 3.65);
    const fija = tramo(u, 1.58, 1.7, 1.95, 2.15) + tramo(u, 3.58, 3.7, 3.85, 4), clic = tramo(u, 1.74, 1.79, 1.83, 1.92) + tramo(u, 3.74, 3.79, 3.83, 3.92), fin = tramo(t, 4.72, 4.86, 5.1, 5.35);
    p.parpado *= 1 - k; p.giro = p.giro * (1 - k) + .62 * s * k; p.miraX = va(p.miraX, .5 * s, k); p.miraY -= .6 * k; p.cabeceo += k * .2 + .06 * fija - .1 * fin; p.hundir += k * .08; p.ladeo -= k * .07 * s;
    p.alaI += k * (.55 + .4 * max(0, -s)) + .25 * clic; p.alaD += k * (.55 + .4 * max(0, s)) + .25 * clic;
    p.bajo += k * .25; p.visera += .16 * fija; p.pupila -= k * .1 + .2 * fija - .32 * clic; p.parpado += clic; p.chafado += .08 * clic; p.ceja += k * .02 + .1 * clic + .06 * fin; p.boca += -k * .35 + .3 * clic + .5 * fin; p.feliz += fin;
    const pasito = (e, q) => e * max(0, sin(u * 12.6 + q)); p.pieIy += .13 * pasito(va1 + va2, 0); p.pieDy += .13 * pasito(va1 + va2, PI);
  } },

  busca: { dur: 5.6, animo: .1, bucle: [.75, 4.75], efectos: [[3.1, '?'], [5, 'brillo']], f(p, t) {
    // la lupa delante del ojo, que se ve enorme: husmea agachado a un lado y de puntillas al otro
    const k = tramo(t, 0, .45, 4.95, 5.5), ojo = tramo(t, .42, .56, 4.85, 5), u = t - .75, s = husmeo(u), iz = lim(-s), de = lim(s), anda = tramo(u, 1.45, 1.6, 1.9, 2.05) + tramo(u, 3.45, 3.6, 3.85, 4);
    const eh = tramo(t, 4.8, 4.95, 5.3, 5.5), acerca = tramo(u, .2, .8, 1.1, 1.4), giro = .3 * s, cab = .2 * iz - .1 * de + .07 * acerca;
    // sin parpadeos: el parpado no llega a tapar un ojo tan grande; en su lugar entorna y vuelve a abrir
    p.parpado *= 1 - k; p.giro = p.giro * (1 - k) + k * giro; p.dx += k * .3 * s; p.pieIy += .16 * anda * max(0, sin(u * 14)); p.pieDy += .16 * anda * max(0, -sin(u * 14));
    p.hundir += k * .2 * iz + .07 * acerca; p.bajo += .38 * tramo(u, .25, .5, .85, .95) + .3 * tramo(u, 2.95, 3.1, 3.35, 3.5); p.ceja += .07 * tramo(u, 1, 1.06, 1.3, 1.45); p.cabeceo += k * cab; p.ladeo += k * (.13 * iz - .15 * de) + .06 * acerca; p.chafado -= k * .08 * de;
    alcanza(p, k, 'D', -.93, .42); p.alaI += k * (.35 + .9 * de);
    p.pupila += .25 * ojo - .25 * tramo(t, .1, .3, .36, .46); p.miraX = va(p.miraX, .2 * s + .45 * sin(u * PI), k); p.miraY -= k * (.5 * iz - .5 * de);
    p.ceja += k * (.08 + .1 * de); p.cejaRot += k * (.28 * de - .12 * iz); p.boca += -k * .4 + .75 * eh; p.rubor += eh * .7;
    // en la recta que va del ojo a quien mira, para que el aro lo encuadre
    pon(p, 'Lupa', { ala: 'D', x: .93 - .5 * giro + .05 * iz + .08 * acerca, y: .65 + .5 * (cab + .1) + .07 * acerca, z: .2, rz: -.95 - .12 * iz - .25 * acerca, e: (1.72 + .14 * acerca) * brota(t, .1, .4, 5.05, 5.4) });
  } },

  teclea: { dur: 5.6, bucle: [.7, 4.9], efectos: [[.95, 'codigo'], [1.3, 'codigo'], [1.7, 'codigo'], [2.95, 'codigo'], [3.3, 'codigo'], [4.16, 'intro']], f(p, t) {
    // sentado de lado para que se vean las alas y el pico: rafaga, mirada a la persona, otra rafaga mas encima y un intro con ganas
    const k = tramo(t, 0, .45, 5.05, 5.5), u = t - .7, r1 = tramo(u, .02, .15, 1.35, 1.5), r2 = tramo(u, 2.15, 2.28, 2.88, 2.98), tec = r1 + r2, reojo = tramo(u, 1.42, 1.6, 1.98, 2.2);
    const arma = tramo(u, 2.92, 3.16, 3.32, 3.47), zas = tramo(u, 3.38, 3.44, 3.5, 3.72), listo = tramo(u, 3.46, 3.54, 3.98, 4.16), w = u * 2 * PI * 4.5;
    p.parpado *= 1 - max(reojo, arma, zas); p.giro = p.giro * (1 - k) + k * (.86 - .5 * reojo - .12 * arma - .4 * listo); p.hundir += k * .15 + .07 * r2 - .07 * arma + .05 * zas; p.pieIz += k * .55; p.pieDz += k * .7;
    p.frY += k * .25 - .06 * r2; p.frI += k; p.frD += k * (1 - .7 * arma);
    p.alaI += k * -.55 - tec * .34 * sin(w * 1.5 + 1); p.alaD += k * -.66 + tec * .42 * sin(w) + 3.1 * arma + .3 * reojo;
    p.cabeceo += k * .1 + .15 * r2 + tec * .03 * sin(w) - .14 * reojo - .2 * arma + .14 * zas - .08 * listo; p.ladeo += .08 * reojo + .1 * arma - .06 * listo + .05 * r1 * sin(u * 4.6);
    p.miraY -= k * (.8 - 1.2 * reojo - .9 * listo); p.miraX = va(p.miraX, .6 * tec * sin(u * 5.2) - .3 * reojo, k); p.bajo += k * .2 * (1 - reojo) * (1 - listo); p.visera += .2 * r2; p.ceja += .13 * reojo + .13 * arma - .03 * r2; p.cejaRot += .25 * reojo;
    p.boca += -.25 * tec + .45 * reojo - .2 * arma + .6 * listo; p.feliz += listo; p.rubor += .7 * listo; p.chafado += .12 * zas - .07 * arma; p.crestaX += .09 * tec * sin(w) + .3 * zas; p.pupila += .08 * reojo;
    pon(p, 'Portatil', { z: 1.32, y: .06 + .05 * zas * abs(sin(t * 40)), rx: .02 * tec * sin(w), e: 1.05 * brota(t, .05, .35, 5.1, 5.45) });
  } },

  espera: { dur: 6, bucle: [.5, 5.3], efectos: [[.95, 'espera_silba'], [1.5, 'espera_silba'], [2.3, 'espera_reloj'], [4.45, 'espera_suspira']], f(p, t) {
    // alas cruzadas, silba y lleva el ritmo con la pata; consulta el reloj que no tiene, le da unos toques, mira al techo y suspira
    const k = tramo(t, 0, .4, 5.4, 5.9), u = t - .5, pata = tramo(u, .05, .3, 1.5, 1.7), rel = tramo(u, 1.65, 1.95, 2.95, 3.2), techo = tramo(u, 3.15, 3.5, 4.4, 4.75), g = pata * max(0, sin(u * 2 * PI / .4));
    const va2 = tramo(u, 2.25, 2.4, 2.8, 2.95), toque = max(0, sin((u - 2.4) * 2 * PI / .22)) * tramo(u, 2.36, 2.4, 2.78, 2.84), cruza = k * (1 - techo), D = 1 - rel + va2, aire = tramo(u, 3.4, 3.75, 3.85, 3.98), fuu = tramo(u, 3.88, 4, 4.3, 4.55), otea = sube(u, 3.45, 3.95);
    p.parpado *= 1 - max(rel, techo); p.giro = p.giro * (1 - k) + k * (-.3 * pata + .16 * rel + techo * va(.34, -.12, otea)); p.ladeo += k * (.07 * pata - .1 * rel - techo * va(.14, -.06, otea)); p.pieDz += .75 * g; p.crestaX += .1 * g; p.chafado += .03 * g - .08 * aire + .1 * fuu;
    p.miraX = va(p.miraX, -.9 * pata + .5 * rel + techo * va(.9, -.9, otea), k); p.miraY += k * (.35 * pata - 1.1 * rel + 1.3 * techo - 1.1 * fuu); p.o += .42 * pata + .5 * fuu;
    p.frY += .45 * cruza; p.alaI -= (1.1 + .42 * rel) * cruza; p.frI += cruza; p.alaD += cruza * (-1.2 * D + .3 * (1 - D) + .3 * toque); p.frD += cruza * D;
    p.alaI += techo * (.5 + .4 * aire - .35 * fuu); p.alaD += techo * (.75 + .45 * aire - .55 * fuu); p.cabeceo += .22 * rel - .22 * techo + .2 * fuu;
    p.ceja += .13 * rel + .1 * techo; p.cejaRot += .35 * rel - .25 * techo; p.bajo += .3 * techo * (1 - fuu); p.visera += .3 * fuu; p.boca += -.3 * rel - .5 * techo; p.hundir += .04 * techo + .12 * fuu; p.pupila += .06 * rel; p.crestaX += .15 * fuu;
  } },

  repara: { dur: 5.4, animo: .1, bucle: [.65, 4.65], efectos: [[.9, 'chispa'], [1.72, 'chispa'], [3.12, 'chispas']], f(p, t) {
    // con las dos alas y la lengua fuera: dos vueltas, una tercera que se resiste, cede de golpe y se seca la frente
    const k = tramo(t, 0, .45, 4.8, 5.3), u = t - .65, gira = (v, a) => tramo(v, a, a + .22, a + .34, a + .74);
    const en = (v) => { // postura en el segundo v del bucle
      const g = gira(v, .04) + gira(v, .86), fue = tramo(v, 1.68, 2, 2.38, 2.47), pum = tramo(v, 2.4, 2.48, 2.54, 2.8), uf = tramo(v, 2.62, 2.9, 3.5, 3.85);
      return { g, fue, pum, uf, gi: -.74 - .26 * g - .12 * fue + .38 * uf, ca: .16 + .07 * g + .13 * fue - .22 * pum - .14 * uf, la: .1 * g + .1 * fue - .1 * uf, hu: .05 + .05 * g + .18 * fue - .03 * uf };
    };
    const { g, fue, pum, uf, gi, ca, la, hu } = en(u), tr = tramo(u, 1.9, 2.1, 2.34, 2.42);
    p.parpado *= 1 - max(g, fue, pum); p.giro = p.giro * (1 - k) + k * gi; p.cabeceo += k * ca; p.ladeo += k * la; p.hundir += k * hu; tiembla(p, t, tr); p.chafado += .1 * fue - .1 * pum; p.y += .16 * pum;
    p.frY += k * (.16 + .1 * fue); p.frI += k; p.frD += k; p.alaI -= k * (.72 + .2 * g) * (1 - uf) + uf * (2.1 + .24 * sin((u - 2.9) * 9)); p.alaD -= k * (.98 + .25 * g - .55 * uf);
    p.miraX = va(p.miraX, -.2, k); p.miraY -= k * (1 - 1.2 * uf); p.bajo += k * .35 * (1 - uf) + .15 * fue; p.visera += k * .16 * (1 - uf) + .24 * fue; p.feliz += tramo(u, 2.72, 2.82, 3.4, 3.52);
    p.boca += k * .3 - .75 * fue + .3 * (pum + uf); p.cejaRot += .25 * k * (1 - uf) + .2 * fue; p.ceja += -.03 * fue + .12 * (pum + uf); p.rubor += .7 * uf + .5 * fue; p.crestaX += .14 * g + .25 * fue - .3 * pum;
    p.sudor = u > 1.9 && u < 2.8 ? (u - 1.9) / .9 : -1; p.pieIy += .16 * tr * max(0, sin(u * 24)); p.pieIz += .4 * pum;
    // la punta se queda clavada en el tornillo y el mango sigue a las alas (con el retraso con el que se mueve el cuerpo)
    const v = en(u - .1), q = tramo(t - .1, 0, .45, 4.8, 5.3), L = 1.65, b = enCuerpo(-1.18, .1, 1, { gi: v.gi * q, ca: v.ca * q, la: v.la * q, hu: v.hu * q });
    const m = [-.24 - .34 * v.uf - b.x, .7 - .1 * fue - b.y, 1.24 - b.z], n = Math.hypot(...m), [dx, dy, dz] = m.map((c) => c / n);
    pon(p, 'Destornillador', { x: b.x + dx * .54 * L, y: b.y + dy * .54 * L, z: b.z + dz * .54 * L, rz: PI - Math.asin(dx), rx: Math.atan2(dz, dy), e: L * brota(t, .1, .4, 4.85, 5.2) });
  } },

  acierto: { dur: 1.7, animo: .35, efectos: [[.24, 'destello']], f(p, t) {
    // responde a un suceso: tiene que leerse antes de medio segundo
    const k = tramo(t, .05, .2, 1.3, 1.65), a = tramo(t, 0, .08, .1, .2), si = max(0, sin((t - .55) * 2 * PI / .36)) * tramo(t, .55, .6, 1.2, 1.27);
    p.giro *= 1 - k; p.hundir += .16 * a; p.chafado += .1 * a - .09 * tramo(t, .14, .24, .3, .5); p.y += .3 * max(0, sin(lim((t - .14) / .3) * PI));
    p.alaI += k * 2.35; p.alaD += k * .75; p.ladeo -= k * .1; p.feliz += tramo(t, .12, .18, 1.25, 1.35); p.boca += k * .5; p.ceja += k * .09; p.rubor += k * .8; p.cabeceo += .26 * si; p.hundir += .06 * si; p.alaI -= .55 * si; p.alaD += .3 * si; p.crestaX += .2 * si;
    pon(p, 'Tic', { x: 1.5, y: 2.75, z: .5, rz: -.05, ry: -.15, e: brota(t, .12, .32, 1.3, 1.5) });
  } },

  fallo: { dur: 2.5, animo: .05, efectos: [[1.45, 'otravez']], f(p, t) {
    // le duele un momento y enseguida anima a probar otra vez
    const k = tramo(t, 0, .12, 2.1, 2.5), ay = tramo(t, .06, .16, .85, 1.1), duele = tramo(t, .1, .15, .5, .6), va2 = tramo(t, 1.1, 1.3, 2.05, 2.35), puno = max(0, sin((t - 1.35) * 2 * PI / .36)) * tramo(t, 1.35, 1.4, 2, 2.07);
    p.giro *= 1 - k; p.parpado *= 1 - max(ay, va2); p.dx -= .16 * ay; p.ladeo += .17 * ay - .06 * va2; p.hundir += .16 * ay; p.chafado += .06 * ay; delante(p, ay, .9, 1.05, .3);
    p.feliz -= duele; p.cejaRot -= .6 * ay; p.ceja += .06 * ay + .1 * va2; p.triste += tramo(t, .1, .14, .95, 1.05); p.crestaX += .25 * ay; p.miraX += .9 * ay; p.miraY += .5 * ay; p.pupila -= .12 * ay;
    p.alaD += 2 * va2 + .45 * puno; p.alaI += .5 * va2; p.boca += .45 * va2; p.y += .1 * puno; p.rubor += .6 * va2; p.cabeceo += .08 * puno;
    pon(p, 'Equis', { x: 1.5 + .07 * sin(t * 45) * tramo(t, .25, .3, .35, .6), y: 2.55, z: .5, ry: -.15, e: brota(t, .05, .24, .95, 1.15) });
  } },

  informa: { dur: 4.6, animo: .2, efectos: [[1.86, 'informa_toca'], [2.26, 'informa_toca2'], [3.2, 'destello_i']], f(p, t) {
    // repasa los datos, se gira para senalar dos cosas en la tableta y la levanta, orgulloso
    const k = tramo(t, 0, .4, 4.1, 4.6), lee = tramo(t, .1, .4, 1.1, 1.4), alza = tramo(t, 2.75, 3, 3.9, 4.2), si = max(0, sin((t - 3.12) * 2 * PI / .42)) * tramo(t, 3.12, 3.17, 3.88, 3.96), dale = tramo(t, 1.7, 1.83, 1.88, 2.06) + tramo(t, 2.1, 2.23, 2.28, 2.46);
    const en = (v) => { const e = tramo(v, 1.15, 1.5, 2.6, 2.9), a = tramo(v, 2.75, 3, 3.9, 4.2), l = tramo(v, .1, .4, 1.1, 1.4); return { gi: .56 * e - .1 * a, ca: .2 * l + .02 * e, la: .06 * l - .06 * e - .08 * a, hu: 0, e, a }; };
    const { gi, ca, la, e: toc } = en(t), v = en(t - .09);
    p.parpado *= 1 - max(toc, alza); p.giro = p.giro * (1 - k) + gi; p.cabeceo += ca + .16 * si + .04 * dale; p.ladeo += la - .05 * dale; p.dx += .05 * dale - .05 * alza; p.chafado -= .06 * alza + .03 * toc; p.hundir += .05 * lee;
    delante(p, lee, .75, .75, .3); p.frY += .56 * toc; p.frD += toc; p.alaD -= toc * (1 + .5 * dale); p.giro += .12 * dale; p.alaI += .92 * toc + 1.08 * alza + .1 * si; p.alaD += .55 * alza;
    p.miraY -= lee + .5 * toc - .3 * alza; p.miraX = va(p.miraX, sin((t - .3) * 7), lee) + .9 * toc * dale + .8 * alza; p.boca += -.3 * lee + .3 * toc + .3 * dale + .5 * alza;
    p.ceja += .12 * tramo(t, .98, 1.12, 1.45, 1.65) + .05 * toc + .06 * dale + .05 * alza; p.cejaRot += .2 * toc; p.bajo += .2 * lee; p.feliz += tramo(t, 2.98, 3.06, 3.85, 3.95); p.rubor += .6 * tramo(t, 2.9, 3.1, 3.95, 4.15);
    // la tableta se coloca respecto al suelo, siempre de cara a quien mira
    const w = v.e + v.a, b = enCuerpo(1.24 * v.e + 1.4 * v.a, va(.58, 1, v.e) + 1.02 * v.a + .05 * si, 1.36 - .5 * v.e - .3 * v.a, v);
    pon(p, 'Tablet', { ...b, rx: -.06 - v.ca, rz: .05 - v.la - .1 * w + .03 * dale, ry: -v.gi - .12 * w, e: 1.22 * brota(t, .05, .35, 3.9, 4.14) });
  } },

  cafe: { dur: 4.8, animo: .4, efectos: [[.5, 'vapor'], [.8, 'vapor'], [1.15, 'soplo'], [2.75, 'vapor'], [3.1, 'vapor'], [3.45, 'vapor']], f(p, t) {
    // sopla, da un sorbo con el ojo cerrado y se derrite de gusto
    const k = tramo(t, 0, .4, 4.3, 4.8), sopla = tramo(t, .85, 1, 1.3, 1.45), sorbo = tramo(t, 1.55, 1.85, 2.35, 2.6), ay = tramo(t, 2.55, 2.75, 4.1, 4.35);
    p.giro *= 1 - k; p.parpado *= 1 - max(sopla, sorbo, ay); const sb = max(sorbo, .3 * sopla);
    alcanza(p, k, 'I', va(.8, .42, sb), va(.42, .5, sb)); p.miraX = va(p.miraX, .7, k); p.miraY -= k * .9 * (1 - ay); p.o += .6 * sopla; p.cabeceo += .14 * sopla - .2 * sorbo; p.boca -= .4 * sorbo * k; p.feliz -= tramo(t, 1.72, 1.82, 2.4, 2.5);
    p.feliz += ay; p.rubor += tramo(t, 2.2, 2.6, 4.2, 4.5); p.boca += .35 * ay; p.ceja += .1 * ay + .05 * sorbo; p.ladeo += .1 * ay * sin((t - 2.5) * 4); p.hundir += .12 * ay; p.chafado += .05 * ay; p.alaD += .3 * k + .9 * ay * (.5 + .5 * sin((t - 2.5) * 4)); p.crestaZ += .14 * tramo(t, 2.5, 2.55, 2.8, 3.2) * sin(t * 30); p.pupila += .2 * tramo(t, 2.4, 2.5, 2.64, 2.78);
    pon(p, 'Taza', { ala: 'I', x: -.3, y: .06, z: .3, rx: -.55 * sorbo, rz: .06, e: 1.45 * brota(t, .1, .4, 4.35, 4.65) });
  } },
};

/** formas SVG propias (viewBox 24): nombre: [path, color] */
const MIRA = 'M1 8V3a2 2 0 0 1 2-2h5v3H4v4zM16 1h5a2 2 0 0 1 2 2v5h-3V4h-4zM1 16h3v4h4v3H3a2 2 0 0 1-2-2zM20 16h3v5a2 2 0 0 1-2 2h-5v-3h4z';
export const FORMAS = {
  mira: [MIRA, '#1e86e6'], mira_ok: [MIRA, '#22a565'],
  vapor: ['M10 23c-5-5 3-7 0-12-2-4 0-7 3-10-1 4 0 6 2 9 3 6-4 8-5 13z', '#a9b4d2'],
  intro: ['M18 4h3v8a3 3 0 0 1-3 3H9v4l-7-5.500L9 8v4h9z', '#22a565'],
  otravez: ['M12 3a9 9 0 1 0 8.700 6.700l-3 .8A6 6 0 1 1 12 6v3.500L18 4.800 12 0z', '#1e86e6'],
};

/** suelta() aplica una curva de frenado a toda la animacion; esto reparte los pasos para que fn(s) ocurra en el segundo s */
const guion = (dur, fn, n = 24) => Array.from({ length: n + 1 }, (_, i) => {
  let a = 0, b = 1; for (let j = 0; j < 24; j++) { const m = (a + b) / 2; if (3 * (1 - m) * m * m + m ** 3 < i / n) a = m; else b = m; }
  return fn(dur * (3 * (1 - a) * a * a * .58 + a ** 3));
});
/** haz de luz que sale de la lente y recorre el input. t0: segundo del bucle de escanea en el que empieza */
const haz = (t0) => ({ suelta, u }) => {
  const D = 1.8, OJO = 1.3, SUELO = -.78, luz = (s) => .95 * tramo(s, 0, .16, D - .24, D), s_ = (s) => barrido(t0 + s - .1);
  const cono = (x) => { const ex = .47 * x, dx = 2.05 * x - ex, dy = OJO - SUELO; return [ex, -Math.atan2(dx, dy) * 180 / PI, Math.hypot(dx, dy) / dy]; };
  const alto = OJO - SUELO + .15, abre = 21, masc = 'linear-gradient(transparent 6%,#000 24%,#000 72%,transparent)';
  // un cono de luz con los bordes difuminados, con el vertice en la pupila
  suelta('', -1.1, OJO, 1, guion(D, (s) => { const [ex, g, e] = cono(s_(s)); return [luz(s), ex, 0, e, g]; }), D * 1000,
    `width:${u * 2.2}px;height:${u * alto}px;transform-origin:50% 0;background:conic-gradient(from ${180 - abre}deg at 50% 0,transparent,rgba(60,160,255,.5) ${abre * .45}deg,rgba(175,228,255,.85) ${abre}deg,rgba(60,160,255,.5) ${abre * 1.55}deg,transparent ${abre * 2}deg);-webkit-mask:${masc};mask:${masc}`);
  suelta('', -.95, SUELO + .3, 1, guion(D, (s) => [luz(s), 2.05 * s_(s), 0, 1]), D * 1000, `width:${u * 1.9}px;height:${u * .6}px;border-radius:50%;background:radial-gradient(closest-side,rgba(110,200,255,.75),rgba(60,160,255,.25) 60%,transparent)`);
  suelta('mira', -.45, SUELO + .45, .9, guion(D, (s) => [tramo(s, 0, .16, 1.4, 1.52), 2.05 * s_(s), 0, 1.05 + .12 * sin(s * 9)]), D * 1000);
};
/** enfocado: la mira se cierra y se pone verde */
const fijado = (x) => ({ suelta }) => suelta('mira_ok', x - .45, -.78 + .45, .9, guion(.62, (s) => [tramo(s, 0, .06, .42, .62), 0, 0, 1.3 - .45 * brota(s, .02, .2, 9, 10)], 14), 620);
/** onda azul en el punto de la tableta que toca con el ala */
const onda = (x, y) => ({ suelta, u }) => { for (const [d, ms] of [[.34, 420], [.62, 620]]) suelta('', x - d / 2, y + d / 2, .1, [[.95, 0, 0, .3], [.8, 0, 0, .8], [0, 0, 0, 1.2]], ms, `width:${u * d}px;height:${u * d}px;border-radius:50%;box-sizing:border-box;border:${u * .07}px solid #1e86e6`); };
/** reloj de pared pequeno, con las agujas corriendo: esfera y agujas van en dos piezas para que solo giren las agujas */
const linea = (d, stroke, ancho) => ['path', { d, stroke, 'stroke-width': ancho, 'stroke-linecap': 'round' }];
const RELOJ = [[['circle', { cx: 12, cy: 12, r: 10, fill: '#fff', stroke: '#2b3563', 'stroke-width': 2.6 }], linea('M12 3.800v2M12 18.200v2M3.800 12h2M18.200 12h2', '#8d9ac4', 1.6)], [linea('M12 12V5.800', '#1e86e6', 2.2), linea('M12 12h3.600', '#2b3563', 2.4)]];
/** foto instantanea con un paisaje */
const FOTO = { vista: '0 0 24 28', w: .8, h: .933, piezas: [['rect', { x: .5, y: .5, width: 23, height: 27, rx: 2, fill: '#fff', stroke: '#b9c2dc' }], ['rect', { x: 3, y: 3, width: 18, height: 17, rx: 1, fill: '#8ccbff' }], ['circle', { cx: 16, cy: 8, r: 2.6, fill: '#ffc21f' }], ['path', { d: 'M3 20v-4l5-5 5 5 3-2.500 5 4V20z', fill: '#2fb67c' }]] };
const SIMBOLOS = ['{ }', '01', '</>', '#', '10', '( )', '=']; let turno = 0;

/** efectos propios: nombre: ({ suelta, u, lado, q }) => { ... } */
export const EFECTOS = {
  haz_ida: haz(.12), haz_vuelta: haz(2.12), fijado_d: fijado(2.05), fijado_i: fijado(-2.05),
  // foto instantanea: sale por el pico, pasa al ala y se queda un rato
  instantanea: ({ suelta }) => suelta(FOTO, -.4, 1.18, 1,
    guion(1.75, (s) => { const b = sube(s, .32, .6), f = sube(s, 1.5, 1.75); return [tramo(s, 0, .05, 1.55, 1.75), 1.5 * b, -.36 * sube(s, 0, .28) + 1.5 * b + .1 * sin(b * PI), va(.45, 1, sube(s, 0, .3)) - .4 * f, 10 * b + 5 * sin(s * 7) * b]; }), 1750),
  codigo: ({ suelta, q }) => suelta(SIMBOLOS[turno++ % SIMBOLOS.length], azar(1.2, 1.5), 1.15, .38, [[0, -.1, -.1, .5], [1, .05, .3, 1, q * 30], [1, .15, .7, 1, -q * 30], [0, .35, 1.1, .9]], 1100, 'color:#6485ee;font-family:ui-monospace,monospace'),
  intro: ({ suelta }) => suelta('intro', 1.25, 1.7, .66, [[0, 0, -.3, .3], [1, 0, .15, 1.2], [1, 0, .15, 1], [0, 0, .5, .9]], 900),
  vapor: ({ suelta, q }) => suelta('vapor', .5 + q * .3, 1.5, .5, [[0, 0, -.1, .5], [.9, q * .3, .15, .9, q * 30], [.7, -q * .3, .45, 1.1, -q * 30], [0, q * .4, .85, 1.3]], 1300),
  soplo: ({ suelta }) => { for (let i = 0; i < 3; i++) suelta('vapor', .5, 1.3 - i * .12, .34, [[0, 0, 0, .5, 80], [.9, .35 + i * .12, .06, 1, 90], [0, .95 + i * .2, .2, 1.3, 100]], 700 + i * 90); },
  chispa: ({ suelta }) => { for (let i = 0; i < 3; i++) suelta('brillo', -1.3, .28, azar(.2, .3), [[1, 0, 0, .5], [1, (i - 1) * .4, azar(.2, .4), 1, 60], [0, (i - 1) * .6, .05, .3, 120]], 420); },
  chispas: ({ suelta }) => { for (let i = 0; i < 7; i++) { const a = PI * i / 6, r = azar(.6, .95); suelta('brillo', -1.34, .3, azar(.24, .4), [[1, 0, 0, .5], [1, r * cos(a), r * sin(a), 1.1, 60], [0, r * 1.2 * cos(a), r * sin(a) - .15, .2, 160]], 620); } },
  espera_silba: ({ suelta, q }) => suelta('nota', -1.55, 1.75, .44, [[0, .35, -.25, .4], [1, .05, .15, 1, -15], [1, -.15 + q * .3, .6, 1, 15], [0, q * .3, 1.05, .9]], 1300),
  espera_reloj: ({ suelta }) => RELOJ.forEach((s, i) => suelta({ vista: '0 0 24 24', w: .72, h: .72, piezas: s }, 1.18, 3.05, 1, guion(1.15, (v) => [tramo(v, 0, .06, .95, 1.15), 0, 0, brota(v, 0, .24, 9, 10), i ? 720 * v : 0]), 1150)),
  espera_suspira: ({ suelta }) => suelta('humo', -1.2, 1.02, .4, [[0, .15, 0, .3], [.95, -.2, 0, .9], [0, -.7, .12, 1.5]], 800),
  informa_toca: onda(1.05, 1.1), informa_toca2: onda(1.1, .88),
  destello: ({ suelta }) => { for (const [x, y, e, r] of [[2, 3.3, .42, 0], [1.05, 3.35, .3, 60], [2.15, 2.6, .28, 90]]) suelta('brillo', x - e / 2, y + e / 2, e, [[0, 0, 0, 0, r], [1, 0, .04, 1.15, r + 30], [0, 0, .06, 0, r + 90]], 620); },
  destello_i: ({ suelta }) => { for (const [x, y, e, r] of [[2.15, 2.3, .4, 0], [1.05, 2.4, .28, 60]]) suelta('brillo', x - e / 2, y + e / 2, e, [[0, 0, 0, 0, r], [1, 0, .04, 1.15, r + 30], [0, 0, .06, 0, r + 90]], 620); },
  otravez: ({ suelta }) => suelta('otravez', -1.9, 2.95, .72, guion(.95, (s) => [tramo(s, 0, .08, .72, .95), 0, 0, brota(s, 0, .22, 9, 10), 360 * sube(s, .12, .7)]), 950),
};
/** gestos que hace por su cuenta; repetir un nombre lo hace mas frecuente */
export const ESPONTANEOS = ['foto', 'foto', 'cafe', 'busca', 'informa'];
/** respuestas a lo que se escribe; se leen en el navegador y no se guardan ni se envian */
export const PALABRAS = [];
