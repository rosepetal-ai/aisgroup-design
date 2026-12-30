// Un solo material para todo Cubit. El color y la oclusion vienen en el atributo `tono`; su alfa es el brillo.
export const VERT = `#version 300 es
precision highp float;
in vec3 position; in vec3 normal; in vec4 tono;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
uniform vec3 cameraPosition;
out vec3 vN, vV; out vec4 vT;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.);
  vN = mat3(modelMatrix) * normal; vV = cameraPosition - w.xyz; vT = tono;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
export const FRAG = `#version 300 es
precision highp float;
in vec3 vN, vV; in vec4 vT; out vec4 salida;
void main(){
  vec3 N = normalize(vN), V = normalize(vV), L = normalize(vec3(-.5, .75, .8));
  float d = max(0., (dot(N, L) + .3) / 1.3);
  vec3 luz = mix(vec3(.50, .40, .36), vec3(.60, .60, .62), N.y * .5 + .5) + vec3(.66, .62, .56) * d;
  vec3 c = vT.rgb * luz;
  float r = 1. - max(0., dot(N, V));
  c += vT.rgb * r * r * .22 + vec3(.035) * r * r * r;
  float e = max(0., dot(N, normalize(L + V)));
  c += vT.a * (pow(e, 60.) * .34 + pow(e, 9.) * .045);
  c = min(c, 1.);
  salida = vec4(mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)), 1.);
}`;
export const CAMARA = { fov: 23, pos: [0, 2.64, 10.4], mira: [0, 1.79, 0] };
