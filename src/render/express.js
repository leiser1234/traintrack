import * as THREE from 'three';
import { buildLoco, buildTender, rollAll } from './steam.js'; import { buildCar } from './cars.js';

// The night express. The game's own train is a blue and gold Pacific with lit coaches. A computer that has the file local/my-train.js
// shows the model in that file instead. That file stays on the one computer: git ignores it, and nothing here needs it.
const mine = () => typeof window !== 'undefined' && window.MY_TRAIN || null; let kit;
const bin = (s) => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
function load() {
  const D = mine(), tex = D.tex.map(t => { const get = (s) => { const x = new THREE.TextureLoader().load(s); x.colorSpace = THREE.SRGBColorSpace; x.flipY = false; x.wrapS = x.wrapT = THREE.RepeatWrapping; x.anisotropy = 8; return x; }; const m = new THREE.MeshStandardMaterial({ map: get(t.map), roughness: .62, metalness: .1, side: THREE.DoubleSide }); if (t.glow) { m.emissive = new THREE.Color('#ffffff'); m.emissiveMap = get(t.glow); m.emissiveIntensity = 1.4; } m.userData.worn = true; return m; });
  const mesh = (q) => { const p = new Uint16Array(bin(q.p)), P = new Float32Array(q.n * 3), g = new THREE.BufferGeometry(); for (let i = 0; i < p.length; i++) P[i] = q.lo[i % 3] + p[i] * q.s[i % 3]; g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(bin(q.u)), 2)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(bin(q.i)), 1)); const f = g.toNonIndexed(); f.computeVertexNormals(); const o = new THREE.Mesh(f, tex[q.tex]); o.castShadow = o.receiveShadow = true; return o; };
  const K = kit = {}; for (const u of D.units) { const g = new THREE.Group(); for (const m of u.mesh) g.add(mesh(m)); const n = u.wheels.length; for (const w of u.wheels) { const o = mesh(w); o.position.set(w.x, w.y, 0); g.add(o); } K[u.name] = { g, w: u.wheels, n, len: u.len }; } return K;
}
function own(name) { const K = kit || load(), u = K[name], g = u.g.clone(), l = g.children.slice(-u.n), x = u.w.map(w => w.x); return { group: g, len: u.len, bf: Math.max(...x) - .3, br: Math.min(...x) + .3, update: rollAll(l.map((o, i) => [o, u.w[i].r])) }; }
export const credit = () => mine()?.credit || null;
const SP = 26.4 / 28.2, scaled = (u) => { const g = new THREE.Group(); u.group.scale.setScalar(SP); g.add(u.group); return g; };
export function expressLoco() {
  if (mine()) { const u = own('engine'); u.len = 16.6; return { ...u, stack: new THREE.Vector3(6.1, 4.5, 0), eye: new THREE.Vector3(-4.7, 3.05, 2.0), cylinders: [5.4, .95, 1.5], wheelR: .745, lamp: [8.85, 3.1, 0], whistle: new THREE.Vector3(.5, 4.2, 0) }; }
  const l = buildLoco('pacific', 'night'), V = (v) => v.clone().multiplyScalar(SP); return { group: scaled(l), update: (d) => l.update(d / SP), len: l.len * SP, bf: l.bf * SP, br: l.br * SP, stack: V(l.stack), eye: V(l.eye), cylinders: l.cylinders.map(v => v * SP), wheelR: l.wheelR * SP, lamp: [8 * SP, 4.35 * SP, 0], whistle: V(l.whistle) };
}
export function expressTender() { if (mine()) return own('tender'); const t = buildTender('pacific', 'night'); return { group: scaled(t), update: (d) => t.update(d / SP), bf: t.bf * SP, br: t.br * SP }; }
export const expressCoach = (i) => mine() ? own('coach') : buildCar('xcoach', i);
