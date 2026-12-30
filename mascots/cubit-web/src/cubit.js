// montarCubit(caja, { crearMotor, modelo }) pone a Cubit a pasear sobre el borde superior de `caja`.
import { leerGLB } from './glb.js';
import * as TODO from './gestos.js';
import { ANDARES } from './andares.js';
const { ESPONTANEOS, PALABRAS, NEUTRA, COSAS, lim, suave, azar } = TODO;

const CAMPO = 'textarea,input:not([type=hidden],[type=file],[type=checkbox],[type=radio],[type=button],[type=submit],[type=reset],[type=image],[type=range],[type=color])';
const ANCHO = 4.5, ALTO = 4.22, SUELO = .28;   // ventana de la camara en unidades del modelo, y margen bajo los pies

export function montarCubit(caja, { crearMotor, modelo, alto = 112, fps = 30, siesta = 45, pausa = [2, 5], extras = {}, campo: suCampo = null }) {
  if (caja.matches('input,textarea')) throw new Error('Cubit: `caja` tiene que ser el contenedor del campo, no el propio campo');
  // extras: { GESTOS, EFECTOS, FORMAS } para anadir gestos propios sin tocar esta carpeta
  const [GESTOS, EFECTOS, FORMAS] = ['GESTOS', 'EFECTOS', 'FORMAS'].map((k) => ({ ...TODO[k], ...extras[k] }));
  const u = alto / 2.75, W = Math.round(ANCHO * u), H = Math.round(ALTO * u), pie = SUELO * u;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  let campo = suCampo || caja.querySelector(CAMPO);
  /** crea un elemento sin innerHTML ni atributos style, para que valga con una CSP estricta */
  const crea = (tag, css, padre) => { const e = document.createElement(tag); e.style.cssText = css; padre?.appendChild(e); return e; };

  // ---- capa: va delante de la caja sin capturar clics, salvo la zona de Cubit, que queda por encima del borde
  const capa = crea('div', 'position:absolute;top:0;left:0;width:100%;height:0;margin:0;padding:0;overflow-x:clip;overflow-y:visible;pointer-events:none;z-index:2');
  capa.setAttribute('aria-hidden', 'true'); capa.dataset.cubit = '';
  const mov = crea('div', 'position:absolute;left:0;top:0;will-change:transform', capa);
  const sombra = crea('i', `position:absolute;left:${-u * 1.35}px;top:${-u * .16}px;width:${u * 2.7}px;height:${u * .32}px;border-radius:50%;background:radial-gradient(closest-side,rgba(70,35,30,.42),transparent)`, mov);
  const lienzo = crea('canvas', `position:absolute;left:${-W / 2}px;top:${pie - H}px;width:${W}px!important;height:${H}px!important;max-width:none!important;max-height:none!important;display:block`, mov);
  const zona = crea('b', `position:absolute;left:${-u}px;top:${-u * 2.5}px;width:${u * 2}px;height:${u * 2.45}px;pointer-events:auto;cursor:pointer`, mov);

  // el motor va antes de tocar la pagina: si no hay WebGL o el modelo no vale, el error sale sin dejar nada puesto
  const motor = crearMotor(lienzo, leerGLB(modelo)), N = motor.nodos;
  const base = Object.fromEntries(Object.entries(N).map(([k, o]) => [k, { x: o.position.x, y: o.position.y, z: o.position.z }]));
  let nitidez = 0;
  function ajusta() { const d = Math.min(devicePixelRatio || 1, 2); if (d !== nitidez) motor.tam(W, H, nitidez = d); }
  ajusta();

  const recoloca = getComputedStyle(caja).position === 'static', estiloPrevio = caja.style.position;
  if (recoloca) caja.style.position = 'relative';
  caja.appendChild(capa);
  /** antepasado que recorta o desplaza en horizontal: la capa no puede salirse de el */
  let marco; const buscaMarco = () => { marco = caja.parentElement; while (marco && marco !== document.documentElement && getComputedStyle(marco).overflowX === 'visible') marco = marco.parentElement; };
  let sobraI = 0, sobraD = 0;
  /** la capa sobresale de la caja lo justo para Cubit y sus particulas, sin pasar del marco ni de la ventana, para no crear nunca barra horizontal */
  function encaja(nada) {
    let i = 0, d = 0;
    if (!nada) {
      const r = caja.getBoundingClientRect(); let a = 0, b = document.documentElement.clientWidth;
      if (marco && marco !== document.documentElement) { const m = marco.getBoundingClientRect(); a = Math.max(a, m.left + marco.clientLeft); b = Math.min(b, m.left + marco.clientLeft + marco.clientWidth); }
      i = Math.floor(lim(r.left - a, 0, u * 3)); d = Math.floor(lim(b - r.right, 0, u * 3));
    }
    if (i === sobraI && d === sobraD) return;
    sobraI = i; sobraD = d; capa.style.left = `${-i}px`; capa.style.width = `calc(100% + ${i + d}px)`; mov.style.left = `${i}px`;
  }
  buscaMarco(); encaja(quieto.matches);

  let ancho = caja.clientWidth, x = ancho * .72, meta = null, vel = 0, paso = 0, t = 0, giroMeta = 0;
  let gesto = null, tg = 0, ef = 0, bucle = null, ultimo = '', espera = 1.2, actividad = 0, dormido = 0, parpadeo = 2, zt = 0;
  let raton = null, tecleo = -99, vivo = true, destruido = false, visible = true, mem = {}, restoGiro = 0, restoX = 0, rafId = 0, antes = 0, bamboleo = 0, bambVel = 0;
  let micro = { t: 0, ceja: 0, rot: 0, ladeo: 0, boca: 0, bajo: 0 }, clics = [], caricia = 0, sigue = false, propio = false, animo = 0, andar = ANDARES.normal, cosas = {};
  const RESORTE = { cabeceo: 1, ladeo: 1, chafado: 1, alaI: 1, alaD: 1, ceja: 1, cejaRot: 1, pupila: 1, corazon: 1, estrella: 1, cejaV: 1 }, V = {};
  const RAPIDO = { parpado: 1, feliz: 1, o: 1, triste: 1 }, DIRECTO = { gota1: 1, gota2: 1, sudor: 1, vuelta: 1, dx: 1 };
  const P = { ...NEUTRA }, coste = { ms: 0, n: 0, fps: 0 };
  const margen = () => Math.min(ancho / 2, u * 1.45);
  const dentro = (v) => lim(v, margen(), ancho - margen());

  function haz(nombre) {
    if (!GESTOS[nombre] || quieto.matches) return;
    if (gesto) recoge();
    gesto = GESTOS[nombre]; mem = {}; tg = 0; ef = 0; sigue = propio = false; ultimo = nombre; meta = null; dormido = 0; actividad = t;
    animo = lim(animo + (gesto.animo || 0), -1, 1);
  }
  /** elige una forma de andar segun su peso */
  function eligeAndar() { const l = Object.values(ANDARES).map((a) => [a, a.peso * (1 + (a.humor || 0) * animo * 3 > 0 ? 1 + (a.humor || 0) * animo * 3 : 0)]); let r = Math.random() * l.reduce((q, [, w]) => q + w, 0); return (l.find(([, w]) => (r -= w) < 0) || [ANDARES.normal])[0]; }
  function decide() {
    if (t - actividad > siesta) { dormido = 1; return; }
    if (Math.random() < .5) { meta = dentro(azar(0, ancho)); andar = eligeAndar(); if (Math.abs(meta - x) < u) meta = null; espera = azar(.6, 1.5); }
    else { const op = ESPONTANEOS.filter((g) => g !== ultimo); const act = actividad; haz(op[Math.random() * op.length | 0]); actividad = act; propio = true; espera = azar(...pausa); }
  }

  /** dibujo SVG hecho a mano: piezas = [[etiqueta, { atributo: valor }], ...] */
  function dibuja(padre, vista, w, h, piezas) {
    const n = (t, at, p) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in at) e.setAttribute(k, at[k]); p.appendChild(e); return e; };
    const g = n('svg', { viewBox: vista, width: w, height: h }, padre); g.style.cssText = 'display:block;max-width:none;overflow:visible'; for (const [t, at] of piezas) n(t, at, g);
  }
  /** particula en el DOM: que = nombre de una forma, texto o { vista, w, h, piezas }; x,y en unidades del modelo desde los pies; se borra sola */
  function suelta(que, x0, y0, tam, pasos, ms, estilo = '') {
    const e = crea('span', `position:absolute;left:${x0 * u}px;top:${-y0 * u}px;font:800 ${tam * u}px/1 system-ui,sans-serif;white-space:nowrap;opacity:0;${estilo}`);
    if (que.piezas) dibuja(e, que.vista, que.w * u, que.h * u, que.piezas);
    else if (FORMAS[que]) dibuja(e, '0 0 24 24', tam * u, tam * u, [['path', { fill: FORMAS[que][1], d: FORMAS[que][0] }]]);
    else e.textContent = que;
    mov.appendChild(e); e.animate(pasos.map(([o, x, y, s, g = 0]) => ({ opacity: o, transform: `translate(${x * u}px,${-y * u}px) scale(${s}) rotate(${g}deg)` })), { duration: ms, easing: 'ease-out' }).onfinish = () => e.remove();
  }
  /** al cortar un gesto, sus particulas se apagan con el, y el giro y el desplazamiento que llevaba se deshacen poco a poco */
  function recoge() {
    restoGiro = Math.atan2(Math.sin(P.vuelta), Math.cos(P.vuelta)); restoX = P.dx;
    for (const e of mov.querySelectorAll('span')) { e.getAnimations().forEach((a) => { a.onfinish = null; a.pause(); }); e.animate([{ opacity: getComputedStyle(e).opacity }, { opacity: 0 }], 140).onfinish = () => e.remove(); }
  }
  function efecto(tipo) { EFECTOS[tipo]?.({ suelta, u, lado: Math.random() < .5 ? -1 : 1, q: azar(-.3, .3), mem }); }

  function cursorTexto() {
    if (!campo?.isConnected) return x;
    const s = getComputedStyle(campo), c = (cursorTexto.c ||= document.createElement('canvas').getContext('2d'));
    c.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    const linea = campo.value.slice(0, campo.selectionStart ?? campo.value.length).split('\n').pop();
    const r = campo.getBoundingClientRect(), b = caja.getBoundingClientRect();
    const hueco = parseFloat(s.paddingLeft) || 0; return r.left - b.left + hueco + Math.min(c.measureText(linea).width, Math.max(0, r.width - hueco * 2));
  }

  function avanza(dt) {
    t += dt;
    const p = { ...NEUTRA, cosas: {}, mem }, escribe = t - tecleo < 2.5;
    // ---- que hace
    if (gesto) {
      tg += dt;
      if (bucle && gesto === GESTOS[bucle]) { const [a, b] = gesto.bucle || [0, gesto.dur]; if (tg > b) { tg -= b - a; ef = 0; while (gesto.efectos?.[ef]?.[0] < tg) ef++; } }
      else if (tg > gesto.dur) gesto = null;
    } else if (bucle && meta == null) haz(bucle);
    else if (escribe) { const c = dentro(cursorTexto() + u * 1.2); if (Math.abs(c - x) > u * .8) { meta = c; andar = ANDARES.prisa; } }
    else if (!dormido && meta == null && caricia < .15 && (espera -= dt) < 0) decide();

    // ---- andar
    let v = 0;
    if (meta != null && !gesto) { const d = meta - x; if (Math.abs(d) < 3) meta = null; else v = Math.sign(d) * Math.min(u * andar.vel, Math.abs(d) * 4 + 8); }
    vel += (v - vel) * Math.min(1, dt * 9); x = dentro(x + vel * dt);
    const and = lim(Math.abs(vel) / (u * Math.min(.9, andar.vel * .6))); paso += Math.abs(vel) / u * dt * andar.cad;
    if (and > .01) andar.f(p, { and, s: Math.sin(paso), c: Math.cos(paso), t, dir: Math.sign(vel) });

    // ---- mirar
    giroMeta = and > .15 ? Math.sign(vel) * .95 : 0;
    if (and < .15 && !dormido) {
      if (escribe) { const k = lim((cursorTexto() - x) / (u * 2), -1, 1); giroMeta = k * .5; p.miraX = k; p.miraY = -1; p.cabeceo += .16 + .05 * Math.max(0, Math.sin(t * 5)); p.ceja += .05; }
      else if (raton && t - raton.t < 6) {
        const b = caja.getBoundingClientRect(), dx = raton.x - b.left - x, dy = raton.y - b.top + u * 1.4;
        giroMeta = lim(dx / 420, -1, 1) * .7; p.miraX = lim(dx / 200, -1, 1); p.miraY = lim(-dy / 200, -1, 1); p.cabeceo += lim(dy / 700, -.16, .2);
      } else { giroMeta = .28 * Math.sin(t * .5); p.miraX = Math.sin(t * .9) * .7; }
    }
    p.giro += giroMeta;
    // ---- microexpresiones: nunca se queda con la misma cara
    if (t > micro.t) micro = { t: t + azar(1.4, 3.8), ceja: azar(-.02, .1), rot: azar(-.22, .22), ladeo: azar(-.09, .09), boca: azar(-.45, .4), bajo: Math.random() < .35 ? azar(.2, .4) : 0 };
    if (!dormido && !gesto) { p.ceja += micro.ceja; p.cejaRot += micro.rot; p.ladeo += micro.ladeo * (1 - and); p.boca += micro.boca; p.bajo += micro.bajo * (1 - and); }
    // ---- el humor dura un rato despues de cada gesto
    animo *= Math.exp(-dt / 14);
    if (!dormido && !gesto) { const mal = Math.max(0, -animo), bien = Math.max(0, animo); p.boca += .4 * bien - .5 * mal; p.cejaRot -= .3 * mal; p.visera += .16 * mal; p.crestaX += .15 * mal; p.bajo += .22 * bien; p.triste += mal > .55 ? 1 : 0; }
    p.rubor += lim(caricia); caricia *= Math.exp(-dt / 3);
    // ---- respirar, parpadear, dormir
    p.chafado += .014 * Math.sin(t * (dormido ? 1.6 : 2.6)) * (dormido ? 2.2 : 1);
    if ((parpadeo -= dt) < 0) parpadeo = Math.random() < .2 ? .28 : azar(2, 5.5);
    if (parpadeo < .15 && !dormido) p.parpado = 1;
    if (dormido) {
      p.hundir = .3; p.parpado = 1; p.feliz = -1; p.boca = .15; p.cabeceo = .1; p.giro = .3; p.pieIz = p.pieDz = .55; p.ceja = -.03; p.crestaX = .12;
      if ((zt -= dt) < 0) { efecto('z'); zt = 1.5; }
    }
    if (gesto) { gesto.f(p, tg); while (gesto.efectos?.[ef]?.[0] < tg) efecto(gesto.efectos[ef++][1]); }

    p.parpado *= 1 - lim(Math.max(p.corazon, p.estrella, p.espiral) * 2);
    // ---- mezclar con la postura anterior para que nada salte
    const k = 1 - Math.exp(-dt * 20), kg = 1 - Math.exp(-dt * 8), kr = 1 - Math.exp(-dt * 38);
    p.vuelta += restoGiro; p.dx += restoX; restoGiro *= Math.exp(-dt * 9); restoX *= Math.exp(-dt * 9);
    // un objeto que deja de usarse encoge en su sitio en vez de desaparecer de golpe
    for (const q in cosas) if (!p.cosas[q] && cosas[q].e > .03) { p.cosas[q] = cosas[q]; cosas[q].e *= Math.exp(-dt * 16); }
    cosas = p.cosas; delete p.cosas; delete p.mem;
    for (const q in p) {
      if (DIRECTO[q]) P[q] = p[q];
      else if (RESORTE[q]) for (let i = 0; i < 3; i++) { V[q] = (V[q] || 0) + ((p[q] - P[q]) * 620 - (V[q] || 0) * 31) * dt / 3; P[q] += V[q] * dt / 3; }   // se pasa un poco y vuelve
      else P[q] += (p[q] - P[q]) * (q === 'giro' ? kg : RAPIDO[q] ? kr : k);
    }
    // la cresta va con retraso, como gelatina
    bambVel += ((-P.ladeo * 1.6 - vel / u * .05) - bamboleo) * 160 * dt; bambVel *= Math.exp(-dt * 7); bamboleo += bambVel * dt;
  }

  const ver = (o, k) => { o.visible = k > .02; o.scale.x = o.scale.y = o.scale.z = Math.max(k, .001); };
  function gota(o, k, x0, y0, x1, y1, z) { o.visible = k >= 0; if (k < 0) return; const s = Math.min(1, k * 5) * (1 - suave((k - .85) / .15)); o.scale.x = o.scale.y = o.scale.z = Math.max(s, .001); o.position.x = x0 + (x1 - x0) * k; o.position.y = y0 + (y1 - y0) * k * k; o.position.z = z; }
  function coloca() {
    const f = lim(P.feliz, -1, 1), cerrado = lim(Math.max(P.parpado, Math.abs(f))), C = N.Cuerpo;
    N.Cubit.rotation.y = P.giro + P.vuelta;
    C.position.y = base.Cuerpo.y - P.hundir; C.rotation.x = P.cabeceo; C.rotation.z = P.ladeo;
    C.scale.x = C.scale.z = 1 + P.chafado * .5; C.scale.y = 1 - P.chafado;
    for (const [o, b, a, fr, s] of [[N.Ala_izquierda, base.Ala_izquierda, P.alaI, P.frI, 1], [N.Ala_derecha, base.Ala_derecha, P.alaD, P.frD, -1]]) {
      o.rotation.z = s * a; o.position.x = b.x - s * .16 * fr; o.position.y = b.y - P.frY; o.position.z = b.z + .62 * lim(fr);
    }
    // ---- ojo
    const pone = (o, k, abajo) => { o.visible = k > .02; o.rotation.x = (abajo ? 1 : -1) * Math.PI * (1 - lim(k)); };
    N.Parpados.scale.z = .4; N.Parpados.rotation.z = P.inclina;
    pone(N.Parpado, suave(cerrado)); pone(N.Parpado_bajo, P.bajo * (1 - cerrado), true); pone(N.Visera, P.visera * (1 - cerrado));
    const a = cerrado > .7, esp = Math.max(P.corazon, P.estrella, P.espiral); N.Arco_ojo.visible = a; N.Arco_ojo.scale.y = f > 0 ? -.4 + 1.4 * f : -.4 + .3 * f;   // la raya del ojo cerrado: sonriente, dormida o de simple parpadeo
    N.Ojo.position.x = base.Ojo.x + P.miraX * .028; N.Ojo.position.y = base.Ojo.y + P.miraY * .028; N.Ojo.scale.x = N.Ojo.scale.y = P.pupila;
    N.Brillos.visible = esp < .3 && cerrado < .62; N.Brillos.position.x = P.miraX * .05; N.Brillos.position.y = P.miraY * .05; N.Brillos.position.z = base.Brillos.z + .03 * lim(Math.hypot(Math.min(0, P.miraX), Math.min(0, P.miraY)) / 1.4);   // la lente es abombada
    ver(N.Ojo_corazon, P.corazon); ver(N.Ojo_estrella, P.estrella); ver(N.Ojo_espiral, P.espiral); N.Ojo_estrella.rotation.z = Math.sin(t * 5) * .2; N.Ojo_espiral.rotation.z = t * 7;
    // ---- cara
    const v = P.cejaV > .3; N.Ceja_V.visible = v; N.Ceja.visible = !v; N.Ceja_V.position.y = base.Ceja_V.y + (1 - P.cejaV) * .12;
    N.Ceja.position.y = base.Ceja.y + P.ceja - .05 * lim(P.parpado); N.Ceja.rotation.z = P.cejaRot;
    const tr = P.triste > .5, oo = !tr && P.o > .15; N.Boca_triste.visible = tr; N.Boca_o.visible = oo; N.Mandibula.visible = !tr && !oo;
    N.Boca_o.scale.x = .6 + .4 * P.o; N.Boca_o.scale.y = .4 + .7 * P.o; N.Mandibula.scale.y = .22 + .78 * lim(P.boca, 0, 1.2);
    const ru = P.rubor > .2 ? .6 + .4 * lim(P.rubor) : 0; ver(N.Mejilla_izquierda, ru); ver(N.Mejilla_derecha, ru);
    gota(N.Gota_1, P.sudor >= 0 ? P.sudor : P.gota1, ...(P.sudor >= 0 ? [.8, 1.72, .84, 1.2, .72] : [.34, .82, .5, .1, .86])); gota(N.Gota_2, P.gota2, -.34, .82, -.5, .1, .86);
    // ---- patas y cresta
    N.Pata_izquierda.rotation.x = -P.pieIz; N.Pata_derecha.rotation.x = -P.pieDz;
    N.Pata_izquierda.position.y = base.Pata_izquierda.y + P.pieIy; N.Pata_derecha.position.y = base.Pata_derecha.y + P.pieDy;
    N.Cresta.rotation.x = P.crestaX + P.chafado * .5; N.Cresta.rotation.z = lim(bamboleo, -.35, .35) + P.crestaZ; N.Cresta.scale.y = 1 - P.chafado * .8;
    // ---- objetos
    for (const q of COSAS) {
      const o = N[q], d = cosas[q]; if (!o) continue; o.visible = !!d && d.e > .02; if (!o.visible) continue;
      let { x: ox, y: oy, z: oz } = d;
      if (d.ala) { const iz = d.ala === 'I', sg = iz ? 1 : -1, an = iz ? P.alaI : P.alaD, fr = iz ? P.frI : P.frD; ox += sg * (1.05 - .16 * fr + .85 * Math.sin(an)); oy += 1.18 - P.frY - .85 * Math.cos(an); oz += .48 + .62 * lim(fr); }
      o.position.x = ox; o.position.y = oy; o.position.z = oz; o.rotation.x = d.rx; o.rotation.y = d.ry; o.rotation.z = d.rz; o.scale.x = o.scale.y = o.scale.z = Math.max(d.e, .001);
    }
    // saltar y esconderse mueven el lienzo entero, asi el lienzo puede ser pequeno
    const baja = lim(P.oculto) * u * 2.75, sube = Math.max(0, P.y) * u;
    mov.style.transform = `translate3d(${(x + P.dx * u).toFixed(2)}px,0,0)`;
    lienzo.style.transform = `translate3d(0,${(baja - sube).toFixed(2)}px,0)`;
    const corte = baja - sube; lienzo.style.clipPath = corte > .5 ? `inset(0 0 ${(corte + pie).toFixed(1)}px 0)` : '';
    sombra.style.transform = `scale(${(1 - lim(P.y) * .45).toFixed(3)})`; sombra.style.opacity = (1 - lim(P.y) * .5) * (1 - lim(P.oculto * 3));
    zona.style.pointerEvents = quieto.matches || P.oculto > .1 ? 'none' : 'auto';
  }

  function fotograma(ahora) {
    rafId = 0; if (!vivo || !visible || document.hidden) return;
    rafId = requestAnimationFrame(fotograma);
    const cada = 1000 / (dormido && !gesto ? 12 : fps), d = ahora - antes;
    if (d < cada - 2) return;
    antes = ahora;
    const a = performance.now(); encaja(); ajusta(); avanza(Math.min(d / 1000, .1)); coloca(); motor.pintar(); const ms = performance.now() - a;
    coste.ms += (ms - coste.ms) * .05; coste.fps += (1000 / d - coste.fps) * .1; coste.n++;
  }
  function arranca() {
    if (destruido) return;
    if (quieto.matches) {
      cancelAnimationFrame(rafId); rafId = 0; recoge(); gesto = meta = null; dormido = vel = bamboleo = bambVel = restoGiro = restoX = caricia = 0; cosas = {}; for (const q in V) V[q] = 0;
      Object.assign(P, NEUTRA, { giro: -.3 }); encaja(true); ajusta(); if (vivo) { coloca(); motor.pintar(); } return;
    }
    if (!visible) encaja(true);   // parado no puede seguir a la caja si se mueve
    if (!rafId && vivo && visible && !document.hidden) { antes = performance.now(); rafId = requestAnimationFrame(fotograma); }
  }

  // ---- eventos
  const despierta = () => { actividad = t; if (dormido) { dormido = 0; espera = .8; haz('cosquillas'); } };
  const corta = new AbortController(), on = (o, e, f) => o.addEventListener(e, f, { signal: corta.signal, passive: true });
  on(window, 'pointermove', (e) => {
    raton = { x: e.clientX, y: e.clientY, t };
    if (dormido) { const b = lienzo.getBoundingClientRect(); if (Math.hypot(e.clientX - b.left - W / 2, e.clientY - b.top - H / 2) < W * .7) despierta(); } else actividad = t;
  });
  on(document, 'visibilitychange', arranca); on(window, 'resize', () => { buscaMarco(); if (quieto.matches) arranca(); }); on(quieto, 'change', arranca);
  zona.addEventListener('mousedown', (e) => e.preventDefault(), { signal: corta.signal });   // el campo no pierde el foco
  on(zona, 'click', (e) => { e.stopPropagation(); clics = clics.filter((q) => t - q < 4); clics.push(t); if (clics.length > 7) { clics = []; haz('marea'); } else if (clics.length === 5) haz('enfada'); else if (gesto !== GESTOS.enfada) haz(clics.length > 2 ? 'rie' : 'cosquillas'); });
  // acariciarlo con el cursor
  on(zona, 'pointermove', (e) => { caricia += Math.min(30, Math.hypot(e.movementX || 0, e.movementY || 0)) / 700; if (caricia > 1 && (!gesto || propio)) { caricia = 0; haz('enamora'); } });
  on(zona, 'pointerleave', () => { caricia = 0; });
  // se escucha en la caja, no en el campo, porque la aplicacion puede cambiar el campo por otro
  const suyo = (e) => { const c = suCampo || (e.target.matches?.(CAMPO) ? e.target : null); if (c) campo = c; return !!c; };
  on(suCampo || caja, 'input', (e) => {
    if (!suyo(e)) return;
    if (dormido) despierta(); actividad = tecleo = t; if (gesto === GESTOS.asoma || quieto.matches) return;
    const hasta = campo.value.slice(0, campo.selectionStart ?? campo.value.length), g = PALABRAS.find(([re]) => re.test(hasta))?.[1];
    if (g) { if (sigue && gesto === GESTOS[g]) return; haz(g); sigue = true; tecleo = t; } else if (gesto && !sigue && !(bucle && gesto === GESTOS[bucle])) { recoge(); gesto = null; }
  });
  on(suCampo || caja, 'focusin', (e) => { if (suyo(e) && dormido) despierta(); });
  // se mira la caja y tambien a Cubit, que va por encima y puede estar a la vista sin ella
  const vistos = new Set(), io = new IntersectionObserver((l) => { for (const e of l) vistos[e.isIntersecting ? 'add' : 'delete'](e.target); visible = vistos.size > 0; arranca(); }); io.observe(caja); io.observe(lienzo);
  const ro = new ResizeObserver(() => { ancho = caja.clientWidth; x = dentro(x); if (meta != null) meta = dentro(meta); if (quieto.matches) arranca(); }); ro.observe(caja);
  on(lienzo, 'webglcontextlost', () => { capa.style.display = 'none'; vivo = false; });
  on(lienzo, 'webglcontextrestored', () => { capa.style.display = ''; vivo = true; arranca(); });
  arranca();

  return {
    /** nombre del gesto en marcha, 'duerme' o null */
    haciendo: () => (gesto ? ultimo : dormido ? 'duerme' : null),
    haz, coste, dur: (g) => GESTOS[g].dur,
    /** repite un gesto hasta llamar a estado(null). Ej.: 'piensa' mientras responde la IA */
    estado(nombre) {
      if ((nombre || null) === bucle || (nombre && !GESTOS[nombre])) return;
      if (!nombre && gesto && gesto === GESTOS[bucle] && gesto.bucle) {   // a mitad del bucle pasa a la salida; si aun estaba entrando, se corta
        if (tg < gesto.bucle[0]) { recoge(); gesto = null; } else { tg = Math.max(tg, gesto.bucle[1]); ef = 0; while (gesto.efectos?.[ef]?.[0] < tg) ef++; }
      }
      bucle = nombre || null; if (bucle) haz(bucle);
    },
    motor: motor.nombre, gestos: Object.keys(GESTOS),
    duerme() { if (gesto) recoge(); bucle = null; gesto = meta = null; dormido = 1; raton = null; actividad = t - siesta; },
    get x() { return x; }, get ancho() { return ancho; },
    /** lo manda a un punto; andar: nombre de una forma de andar */
    ve(px, como = 'normal') { meta = dentro(px); andar = ANDARES[como] || ANDARES.normal; if (gesto) recoge(); gesto = null; dormido = 0; },
    /** para pruebas: avanza a mano y pinta */
    _paso(dt, ciego) { avanza(dt); if (!ciego) { coloca(); motor.pintar(); } }, _para() { cancelAnimationFrame(rafId); rafId = 0; vivo = false; },
    destruir() {
      if (destruido) return; destruido = true; vivo = false; cancelAnimationFrame(rafId); corta.abort(); io.disconnect(); ro.disconnect(); motor.destruir(); capa.remove();
      if (recoloca && !caja.querySelector(':scope > [data-cubit]')) caja.style.position = estiloPrevio;
    },
  };
}
