import * as THREE from 'three';

// Winter night, for The Road North: snow on everything that faces the sky, and light in the windows. Other maps are not touched.
export const WINTER = { on: false, k: { value: 0 } };
const worn = new Map();
// Snow by the way a surface faces, in the world. Works on ordinary and on instanced meshes.
export function snowy(m, amount = .92, warm = 0) {
  const old = m.onBeforeCompile; m.onBeforeCompile = (s, r) => {
    old?.call(m, s, r); s.uniforms.uSnow = WINTER.k; if (!s.vertexShader.includes('vSnow')) s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vSnow;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n{ vec3 q = objectNormal;\n#ifdef USE_INSTANCING\nq = mat3(instanceMatrix) * q;\n#endif\nvSnow = normalize(mat3(modelMatrix) * q).y; }');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vSnow; uniform float uSnow;').replace('#include <roughnessmap_fragment>', `diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80,.86,.95), uSnow * ${amount.toFixed(2)} * smoothstep(.35, .62, vSnow));\n#include <roughnessmap_fragment>`); if (warm) s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3(1., .66, .42) * ${warm.toFixed(2)};`);
  }; m.customProgramCacheKey = () => `snow${amount},${warm}${old ? old.toString().length : ''}`; return m;
}
// The same material as it looks here and now.
export function wear(m) {
  if (!WINTER.on || !m || Array.isArray(m) || m.userData.worn) return m; let w = worn.get(m.uuid); if (w) return w; w = m; const dark = m.isMeshStandardMaterial && m.metalness > .35 && m.roughness < .12;
  if (dark) { w = m.clone(); w.emissive = new THREE.Color('#ffb458'); w.emissiveIntensity = 1.5; w.color.set('#6b4a22'); } else if (m.isMeshStandardMaterial && !m.transparent) { w = m.clone(); w.onBeforeCompile = m.onBeforeCompile; snowy(w, .9, .09); }
  if (w !== m) w.userData.worn = true; worn.set(m.uuid, w); return w;
}
const inside = new Map();
// Trains, lamp posts and the like: no snow, but a little light of their own so that they do not turn black on the dark side.
export const lift = (g, k = .16) => { if (WINTER.on) g.traverse(o => { const m = o.material; if (!o.isMesh || !m.isMeshStandardMaterial || m.userData.lifted) return; const id = m.uuid + k; let w = inside.get(id); if (!w) { w = m.clone(); w.onBeforeCompile = m.onBeforeCompile; w.userData = { ...m.userData, lifted: true }; snowy(w, 0, k); inside.set(id, w); } o.material = w; }); return g; };
export const wearAll = (g, snow = true) => { if (WINTER.on) g.traverse(o => { if (o.isMesh && (snow || o.material.roughness < .12)) o.material = o.userData.dark && o.material.metalness > .35 ? o.material : wear(o.material); }); return g; };
// Many small lights in one draw call. list: [x, y, z, colour, size]. They twinkle a little and stay visible from far away.
let glow; const night = { value: 0 }; export const twinkle = (t) => { night.value = t; };
export function sparks(list) {
  const n = list.length, p = new Float32Array(n * 3), c = new Float32Array(n * 3), k = new Float32Array(n * 2), C = new THREE.Color(); list.forEach(([x, y, z, col, s = 1], i) => { p.set([x, y, z], i * 3); C.set(col); c.set([C.r, C.g, C.b], i * 3); k.set([s, (i * 7.31) % 6.28], i * 2); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aC', new THREE.BufferAttribute(c, 3)); g.setAttribute('aK', new THREE.BufferAttribute(k, 2)); g.computeBoundingSphere();
  glow ||= new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: night }, vertexShader: 'attribute vec3 aC; attribute vec2 aK; varying vec3 vC; uniform float uT; void main(){ vec4 q = modelViewMatrix * vec4(position, 1.); float d = -q.z; float w = aK.x * 1150. / d; gl_PointSize = clamp(w, 2.2, 60.); vC = aC * (.78 + .22 * sin(uT * 2.3 + aK.y * 5.)) * max(.3, min(1., w * w / 4.8)); gl_Position = projectionMatrix * q; }', fragmentShader: 'varying vec3 vC; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = exp(-d * d * 22.) * 1.1 + exp(-d * d * 5.) * .22 * smoothstep(1., .6, d); if (a < .01) discard; gl_FragColor = vec4(vC * a, 1.);\n#include <colorspace_fragment>\n}' });
  const o = new THREE.Points(g, glow); o.renderOrder = 6; o.userData.beads = true; return o;
}
