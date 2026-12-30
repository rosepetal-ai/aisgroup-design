// Lector minimo de GLB: nodos y mallas con atributos cuantizados y compresion meshopt. Sin texturas, pieles ni animaciones.
// El descompresor es la version en JS puro: no usa WebAssembly, asi que funciona con una CSP estricta.
import { MeshoptDecoder } from './meshopt_js.js';

const TIPOS = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
const TAM = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

export function leerGLB(buf) {
  const v = new DataView(buf);
  if (v.getUint32(0, true) !== 0x46546c67) throw new Error('El archivo no es un GLB');
  const n = v.getUint32(12, true);
  const j = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, n)));
  const base = 28 + n, listos = [];
  /** devuelve los bytes de un bufferView, descomprimidos si hace falta */
  const vista = (i) => (listos[i] ||= (() => {
    const b = j.bufferViews[i], m = b.extensions?.EXT_meshopt_compression;
    if (!m) return new Uint8Array(buf, base + (b.byteOffset || 0), b.byteLength);
    const r = new Uint8Array(m.count * m.byteStride);
    MeshoptDecoder.decodeGltfBuffer(r, m.count, m.byteStride, new Uint8Array(buf, base + (m.byteOffset || 0), m.byteLength), m.mode, m.filter || 'NONE');
    return r;
  })());
  const accesor = (i) => {
    const a = j.accessors[i], b = j.bufferViews[a.bufferView], T = TIPOS[a.componentType], k = TAM[a.type];
    const by = vista(a.bufferView), ini = by.byteOffset + (a.byteOffset || 0), paso = b.byteStride || k * T.BYTES_PER_ELEMENT;
    const datos = new T(a.count * k), todo = new T(by.buffer, ini, Math.floor((by.byteOffset + by.byteLength - ini) / T.BYTES_PER_ELEMENT)), salto = paso / T.BYTES_PER_ELEMENT;
    for (let e = 0; e < a.count; e++) for (let q = 0; q < k; q++) datos[e * k + q] = todo[e * salto + q];
    return { datos, k, norm: !!a.normalized };
  };
  const nodos = j.nodes.map((q) => {
    const p = q.mesh != null && j.meshes[q.mesh].primitives[0];
    return {
      nombre: q.name, hijos: q.children || [], t: q.translation || [0, 0, 0], e: q.scale || [1, 1, 1],
      malla: p && { pos: accesor(p.attributes.POSITION), nor: accesor(p.attributes.NORMAL), tono: accesor(p.attributes.COLOR_0), ind: accesor(p.indices).datos },
    };
  });
  return { nodos, raiz: j.scenes[j.scene || 0].nodes };
}
