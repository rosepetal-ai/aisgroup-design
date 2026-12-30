// Canales de la postura y ayudas comunes a todos los gestos. No depende de la libreria 3D.
const { sin, cos, PI, abs, min, max } = Math;
export const lim = (x, a = 0, b = 1) => min(b, max(a, x));
export const suave = (x) => ((x = lim(x)), x * x * (3 - 2 * x));
/** sube entre a y b, y baja entre c y d */
export const tramo = (t, a, b, c, d) => suave((t - a) / (b - a)) * (1 - suave((t - c) / (d - c)));

/** p.mem: objeto vacio al empezar cada gesto, para recordar algo mientras dura (los efectos lo reciben como `mem`) */
export const NEUTRA = {
  y: 0, dx: 0, giro: 0, vuelta: 0, cabeceo: 0, ladeo: 0, chafado: 0, hundir: 0,   // cuerpo entero (vuelta: giro sin suavizar)
  alaI: 0, alaD: 0, frI: 0, frD: 0, frY: 0,                                                // alas: subir (negativo: hacia dentro) y pasar por delante
  parpado: 0, bajo: 0, visera: 0, inclina: 0, feliz: 0, pupila: 1, miraX: 0, miraY: 0, // ojo
  corazon: 0, estrella: 0, espiral: 0,                                             // ojos especiales
  ceja: 0, cejaRot: 0, cejaV: 0, boca: .55, triste: 0, o: 0, rubor: 0,             // cara
  gota1: -1, gota2: -1, sudor: -1,                                                 // recorrido de las gotas, de 0 a 1 (-1: no hay)
  pieIz: 0, pieDz: 0, pieIy: 0, pieDy: 0, crestaX: 0, crestaZ: 0, oculto: 0,
};
/** alas por delante del cuerpo: k cantidad, a angulo hacia dentro (1.2 barriga, 1.75 ojo) */
export const delante = (p, k, aI, aD = aI, baja = .4) => { p.frY += baja * k; p.alaI += -aI * k; p.alaD += -aD * k; p.frI += k; p.frD += k; };
export const tiembla = (p, t, k) => { p.dx += k * .035 * sin(t * 55); p.ladeo += k * .02 * sin(t * 47); };
/** reparte efectos cada `cada` segundos entre a y b */
export const cadaTanto = (tipo, a, b, cada) => { const r = []; for (let t = a; t < b; t += cada) r.push([t, tipo]); return r; };
export const aleteo = (p, t, f, amp) => { p.alaI += amp * (.5 + .5 * sin(t * f)); p.alaD += amp * (.5 + .5 * sin(t * f)); };
export const salto = (p, t, t0, dur, alto) => {
  const u = (t - t0) / dur;
  p.chafado += .16 * tramo(t, t0 - .16, t0 - .03, t0 - .01, t0 + .07) + .17 * tramo(t, t0 + dur - .02, t0 + dur + .06, t0 + dur + .07, t0 + dur + .26);
  if (u > 0 && u < 1) { p.y += alto * 4 * u * (1 - u); p.chafado -= .09 * sin(u * PI); p.pieIz += .5 * sin(u * PI); p.pieDz += .5 * sin(u * PI); }
};

export const azar = (a, b) => a + Math.random() * (b - a);
/**
 * Muestra un objeto 3D en este fotograma. e: escala 0..1 (hazla entrar y salir con tramo). r*: giros en radianes.
 * Lupa, Tablet, Taza, Destornillador, Flor y Micro van en el espacio del cuerpo (origen: centro de la base; ojo en 0,1.07,.77; pico en 0,.66,1).
 * Portatil, Bombilla, Tic y Equis van en el espacio del suelo (y=0: suelo). ala:'D'|'I' suma la posicion de la punta de esa ala (solo los del cuerpo).
 */
export const pon = (p, cosa, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, e = 1, ala = '' }) => { p.cosas[cosa] = { x, y, z, rx, ry, rz, e, ala }; };
export const COSAS = ['Lupa', 'Tablet', 'Taza', 'Destornillador', 'Flor', 'Micro', 'Portatil', 'Bombilla', 'Tic', 'Equis'];
