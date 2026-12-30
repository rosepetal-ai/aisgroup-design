import { WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BufferGeometry, BufferAttribute, RawShaderMaterial, GLSL3 } from 'three';
import { VERT, FRAG, CAMARA } from './material.js';

export function crearMotor(canvas, glb) {
  const r = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  const escena = new Scene(), cam = new PerspectiveCamera(CAMARA.fov, 1, 1, 30), nodos = {}, geos = [];
  cam.position.set(...CAMARA.pos); cam.lookAt(...CAMARA.mira);
  const sinVersion = (s) => s.replace('#version 300 es\n', '');
  const mat = new RawShaderMaterial({ vertexShader: sinVersion(VERT), fragmentShader: sinVersion(FRAG), glslVersion: GLSL3 });
  const crear = (i) => {
    const q = glb.nodos[i]; let o;
    if (q.malla) {
      const g = new BufferGeometry(), at = (a) => new BufferAttribute(a.datos, a.k, a.norm);
      g.setAttribute('position', at(q.malla.pos)); g.setAttribute('normal', at(q.malla.nor)); g.setAttribute('tono', at(q.malla.tono));
      g.setIndex(new BufferAttribute(q.malla.ind, 1)); geos.push(g); o = new Mesh(g, mat); o.frustumCulled = false;
    } else o = new Group();
    o.position.set(...q.t); o.scale.set(...q.e); o.rotation.order = 'YXZ'; nodos[q.nombre] = o;
    q.hijos.forEach((h) => o.add(crear(h)));
    return o;
  };
  glb.raiz.forEach((i) => escena.add(crear(i)));
  return {
    nombre: 'three', gl: r.getContext(), nodos,
    tam(w, h, dpr) { r.setPixelRatio(dpr); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); },
    pintar() { r.render(escena, cam); },
    destruir() { geos.forEach((g) => g.dispose()); mat.dispose(); r.dispose(); r.forceContextLoss(); },
  };
}
