// Junta los grupos de gestos de src/gestos/ con los efectos comunes.
import * as alegria from './gestos/alegria.js';
import * as animo from './gestos/animo.js';
import * as cuerpo from './gestos/cuerpo.js';
import * as trabajo from './gestos/trabajo.js';
import * as comunes from './efectos.js';

const G = [alegria, animo, cuerpo, trabajo], junta = (k, ...mas) => Object.assign({}, ...mas, ...G.map((g) => g[k]));
export const GESTOS = junta('GESTOS'), EFECTOS = junta('EFECTOS', comunes.EFECTOS), FORMAS = junta('FORMAS', comunes.FORMAS);
export const ESPONTANEOS = G.flatMap((g) => g.ESPONTANEOS), PALABRAS = G.flatMap((g) => g.PALABRAS);
/** [titulo, { gesto: nombre visible }] por grupo */
export const NOMBRES = G.map((g) => [g.TITULO, g.NOMBRES]);
export * from './base.js';
