// Formas de andar. vel: unidades por segundo. cad: radianes de paso por unidad recorrida (2 pasos cada 2*PI). peso: cuanto se elige. humor: -1 triste .. 1 alegre, para elegirlo segun el animo.
// f(p, { and, s, c, t, dir }): and 0..1 cuanto anda, s y c seno y coseno del paso, t tiempo, dir -1 o 1. Se multiplica todo por `and`.
// Con c > 0 la pata izquierda va hacia delante (y por el aire) y la derecha empuja; con c < 0, al reves.
import { tramo } from './base.js';
const { sin, abs, max, sign } = Math;

/** patas alternas: z amplitud de la zancada, y altura del paso */
const patas = (p, k, s, c, z, y) => { p.pieIz += k * z * s; p.pieDz -= k * z * s; p.pieIy += k * y * max(0, c); p.pieDy += k * y * max(0, -c); };

export const ANDARES = {
  // paseo de pollito: cabecea, menea la cresta y de vez en cuando te mira de reojo
  normal: { vel: 1.5, cad: 4.6, peso: 5, f(p, { and, s, c, t, dir }) {
    const ojo = tramo(t % 5.3, 1.2, 1.5, 2.2, 2.6);
    patas(p, and, s, c, .62, .16); p.ladeo += and * .11 * c; p.y += and * .06 * abs(c); p.chafado += and * .035 * (abs(s) - .5); p.cabeceo += and * (.05 + .07 * (abs(s) - .5));
    p.alaI += and * (.4 + .34 * s); p.alaD += and * (.4 - .3 * s); p.crestaZ += and * .06 * s; p.crestaX -= and * .08 * abs(c);
    p.giro -= and * dir * .42 * ojo; p.miraX += and * dir * (.8 - 2 * ojo); p.ceja += and * .06 * ojo; p.boca += and * (.12 + .3 * ojo);
  } },

  // sprint: cuerpo por delante, alas hacia atras y patas que no se ven
  prisa: { vel: 3.4, cad: 4.6, peso: 0, f(p, { and, s, c, t, dir }) {
    patas(p, and, s, c, .95, .2); p.cabeceo += and * (.26 + .04 * c); p.y += and * .09 * abs(c); p.ladeo += and * .06 * c; p.chafado -= and * .04;
    p.alaI += and * (1.25 + .3 * sin(t * 31)); p.alaD += and * (1.05 + .3 * sin(t * 31 + 1.8)); p.crestaX -= and * .3; p.miraX += and * dir * 1.6; p.ceja += and * .08; p.boca += and * .2; p.pupila -= and * .08;
  } },

  // a saltitos con los pies juntos, aleteando en el aire
  saltitos: { vel: 1.55, cad: 3.6, peso: 3, humor: .8, f(p, { and, s, c, dir }) {
    const h = abs(s), aire = h * (2 - h), suelo = max(0, 1 - h * 2.6), alt = sign(s);   // alt: un salto se inclina a cada lado
    p.y += and * .36 * aire; p.chafado += and * (.17 * suelo - .07 * aire); p.hundir += and * .1 * suelo; p.cabeceo += and * .09 * (s * c > 0 ? -1 : 1) * abs(s * c) * 2;
    p.pieIz += and * (.55 * aire - .15); p.pieDz += and * (.3 * aire - .15); p.pieIy += and * .07 * aire;
    p.alaI += and * (.35 + 1.35 * aire); p.alaD += and * (.35 + 1.05 * aire); p.ladeo += and * .1 * alt * aire; p.crestaX -= and * .25 * aire - and * .15 * suelo;
    p.boca += and * (.3 + .3 * aire); p.rubor += and * .7; p.ceja += and * .1 * aire; p.miraX += and * dir; p.giro -= and * dir * .2;
  } },

  // de puntillas y encogido, con las alas recogidas, comprobando que nadie mira
  puntillas: { vel: .85, cad: 4.4, peso: 2, f(p, { and, s, c, t, dir }) {
    const q = sign(s) * abs(s) ** .55, sube = abs(c) ** 1.6, eI = max(0, c) ** .8, eD = max(0, -c) ** .8, vig = tramo(t % 3.4, .7, .95, 1.75, 2);
    p.pieIz += and * .8 * q; p.pieDz -= and * .8 * q; p.pieIy += and * .26 * eI; p.pieDy += and * .26 * eD;
    p.y += and * .05 * sube; p.hundir += and * (.07 - .12 * sube); p.chafado += and * (.07 - .13 * sube); p.cabeceo += and * (.15 - .06 * sube) * (1 - vig); p.ladeo += and * .09 * c;
    // alas en equilibrio, como en la cuerda floja; al vigilar se las lleva al pico
    p.frI += and * vig; p.frD += and * vig; p.frY += and * .45 * vig; p.alaI += and * ((1.15 + .3 * c) * (1 - vig) - 1.05 * vig); p.alaD += and * ((.95 - .3 * c) * (1 - vig) - 1.2 * vig);
    p.visera += and * .2 * (1 - vig); p.pupila -= and * .1 * vig; p.giro -= and * dir * 1.15 * vig; p.miraX += and * dir * (1.8 - 3.6 * vig); p.boca -= and * .5; p.ceja += and * .13 * vig; p.cejaRot += and * .2 * dir * (1 - vig);
  } },

  // desfile: pecho fuera, rodillas al cielo y alas de soldado
  marcha: { vel: 1.35, cad: 3.7, peso: 2, f(p, { and, s, c, dir }) {
    const e = (v) => max(0, v) ** .6, q = sign(s) * abs(s) ** .6;
    p.pieIz += and * (1.05 * e(c) - .35 * e(-c)); p.pieDz += and * (1.05 * e(-c) - .35 * e(c)); p.pieIy += and * .26 * e(c); p.pieDy += and * .26 * e(-c);
    p.chafado += and * (-.08 + .09 * (1 - abs(c)) ** 2); p.cabeceo -= and * .17; p.y += and * .06 * abs(c); p.ladeo -= and * .05 * c;
    p.alaI += and * (.85 - .75 * q); p.alaD += and * (.85 + .75 * q); p.crestaX += and * .16 * (.5 - abs(c)); p.crestaZ += and * .05 * c;
    p.visera += and * .2; p.boca -= and * .5; p.rubor += and * .5; p.hundir -= and * .05 * abs(c); p.ceja += and * .11; p.miraY += and * .8; p.miraX += and * dir * .6; p.giro -= and * dir * .15;
  } },

  // contoneo de pinguino: todo el cuerpo cae de lado a lado
  contoneo: { vel: 1.15, cad: 4.2, peso: 3, humor: .5, f(p, { and, s, c, dir }) {
    patas(p, and, s, c, .5, .24); p.ladeo += and * .27 * c; p.giro += and * (.3 * s - dir * .3); p.y += and * .05 * abs(c); p.chafado += and * .06 * (abs(s) - .4);
    p.alaI += and * (.85 - .4 * c); p.alaD += and * (.85 + .4 * c); p.crestaZ -= and * .16 * s; p.cabeceo -= and * .04;
    p.bajo += and * .08; p.boca += and * (.25 + .2 * abs(c)); p.rubor += and * .6; p.miraX -= and * 1.2 * c; p.ceja += and * .06;
  } },

  // no puede con su alma: arrastra las patas, se le cae la cresta y se le cierra el ojo
  cansado: { vel: .7, cad: 5, peso: 1, humor: -1, f(p, { and, s, c, t, dir }) {
    const susp = tramo(t % 4.4, 2, 2.5, 2.8, 3.5), tiron = max(0, c) ** 2;
    p.pieIz += and * .42 * s; p.pieDz -= and * .34 * s; p.pieDy += and * .05 * max(0, -c);
    p.cabeceo += and * (.23 + .06 * tiron - .13 * susp); p.hundir += and * (.07 - .04 * tiron - .05 * susp); p.chafado += and * (.05 - .07 * susp); p.ladeo += and * (.09 * c + .04); p.dx += and * dir * .07 * s;
    p.alaI += and * (.06 + .1 * s); p.alaD += and * (.02 - .12 * s); p.frY += and * .12; p.crestaX += and * (.42 - .15 * susp); p.crestaZ += and * .1 * c;
    p.parpado += and * (.4 + .3 * susp + .08 * s); p.boca -= and * .75 * (1 - susp); p.triste += and * (1 - 2 * susp); p.cejaRot -= and * (.5 - .2 * susp); p.ceja += and * .03; p.miraY -= and * 1.2; p.o += and * .45 * susp; p.giro -= and * dir * .2;
  } },
};
/** nombre visible de cada forma de andar */
export const NOMBRES_ANDARES = { normal: 'Paseo', prisa: 'Con prisa', saltitos: 'A saltitos', puntillas: 'De puntillas', marcha: 'Desfilando', contoneo: 'Contoneo', cansado: 'Cansado' };
