import * as THREE from 'three';
import { BRIDGE, TUNNEL, GROUND } from '../core/track.js';
import { MAT, Kit, canvasTex } from './kit.js'; import { headwall } from './earth.js'; import { viaduct } from './viaduct.js';

// Turns track samples into rails, ties, ballast, bridges, tunnels and (for the fast line) overhead wire.
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S1 = new THREE.Vector3(1, 1, 1);
const mats = {
  rail: new THREE.MeshStandardMaterial({ color: '#8b9095', metalness: .9, roughness: .35 }),
  stone: new THREE.MeshStandardMaterial({ color: '#8d8577', roughness: 1, side: THREE.DoubleSide }), slab: new THREE.MeshStandardMaterial({ color: '#a9aaa6', roughness: .85, side: THREE.DoubleSide }),
  lining: new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }), lamp: new THREE.MeshBasicMaterial(),
  el: new THREE.MeshStandardMaterial({ color: '#3f6658', roughness: .6, metalness: .3, side: THREE.DoubleSide }), board: new THREE.MeshStandardMaterial({ color: '#8d8778', roughness: .95, side: THREE.DoubleSide }), hall: new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }),
  day: new THREE.MeshBasicMaterial({ color: '#dfe8ea', transparent: true, opacity: 0, visible: false, side: THREE.DoubleSide, depthWrite: false, fog: false }),
  dark: new THREE.MeshStandardMaterial({ color: '#2a2724', roughness: 1, side: THREE.DoubleSide }), wire: new THREE.LineBasicMaterial({ color: '#2b3035', transparent: true, opacity: .7 }),
};
// sweep a flat outline (list of [side, up]) along the samples. A sample's `h` pushes both sides outward: that is
// how the same bridge, bore or platform is drawn for one, two or three tracks.
export function sweep(sm, outline, close = false) {
  const n = outline.length, m = close ? n : n - 1, pos = [], idx = [];
  for (const s of sm) { const nx = -Math.sin(s.th), nz = Math.cos(s.th); for (const [q, b] of outline) { const a = q + Math.sign(q) * (s.h || 0); pos.push(s.x + nx * a, s.y + b, s.z + nz * a); } }
  const np = [], P = (i, j) => { const k = (i * n + j % n) * 3; np.push(pos[k], pos[k + 1], pos[k + 2]); };
  for (let i = 0; i < sm.length - 1; i++) for (let j = 0; j < m; j++) { P(i, j); P(i, j + 1); P(i + 1, j); P(i + 1, j); P(i, j + 1); P(i + 1, j + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(np, 3)); g.computeVertexNormals(); return g;
}
const mesh = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
function split(sm) { const out = []; let c = null; for (let i = 0; i < sm.length; i++) { const w = sm[i].w, bk = !!sm[i].bk; if (!c || c.w !== w || c.bk !== bk) { if (c) c.s.push(sm[i]); c = { w, bk, s: i && sm[i - 1].w !== w ? [sm[i]] : [sm[i]] }; out.push(c); } else c.s.push(sm[i]); } return out.filter(r => r.s.length > 1); }
// march along samples at an even spacing
function march(sm, step, fn, off = step / 2) {
  let next = off, i = 0; const s0 = sm[0].d; for (;;) { while (i < sm.length - 1 && sm[i + 1].d - s0 < next) i++; if (i >= sm.length - 1) return; const a = sm[i], b = sm[i + 1], t = (next - (a.d - s0)) / (b.d - a.d || 1);
    fn({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t, th: a.th + (b.th - a.th) * t, g: a.g, h: (a.h || 0) + ((b.h || 0) - (a.h || 0)) * t, gy: a.gy + (b.gy - a.gy) * t, d: next }); next += step; }
}
const box = new THREE.BoxGeometry(1, 1, 1);
class Boxes {                                                   // thousands of boxes in one draw call
  constructor(mat) { this.mat = mat; this.m = []; this.c = []; }
  put(x, y, z, w, h, d, yaw = 0, pitch = 0, roll = 0, col) { M4.compose(P.set(x, y, z), Q.setFromEuler(E.set(roll, -yaw, pitch, 'YZX')), new THREE.Vector3(w, h, d)); this.m.push(M4.clone()); this.c.push(col); }
  beam(a, b, t, col) { const d = new THREE.Vector3().subVectors(b, a), l = d.length(); Q.setFromUnitVectors(new THREE.Vector3(1, 0, 0), d.normalize()); M4.compose(P.addVectors(a, b).multiplyScalar(.5), Q, new THREE.Vector3(l, t, t)); this.m.push(M4.clone()); this.c.push(col); }
  mesh() { if (!this.m.length) return null; const o = new THREE.InstancedMesh(box, this.mat, this.m.length), c = new THREE.Color(); this.m.forEach((m, i) => { o.setMatrixAt(i, m); o.setColorAt(i, c.set(this.c[i] || '#ffffff')); }); o.castShadow = o.receiveShadow = true; o.computeBoundingSphere(); return o; }
}
const plain = new THREE.MeshStandardMaterial({ roughness: .9 }), steelM = new THREE.MeshStandardMaterial({ roughness: .6, metalness: .35 });

// Cut a tunnel into plain bore and station halls.
// Pieces of a tunnel that get a lining of their own. Where a junction cavern takes over, the lining is as wide as the cavern (hl) or left out (skip).
function bores(s) { if (!s.some(p => p.skip || p.hl)) return [s]; const out = []; let c = null, kind = null; s.forEach((p, i) => { const k = p.skip ? 'x' : p.hl ? 'c' : 'n'; if (k !== kind) { if (c && kind !== 'x') { if (c.length > 1) { c[c.length - 1].cut = true; out.push(c); } } c = i && k !== 'x' && kind !== null ? [{ ...s[k === 'c' ? i : i - 1], h: k === 'c' ? p.hl : s[i - 1].h, cut: true }] : []; kind = k; } if (k !== 'x') c.push({ ...p, h: k === 'c' ? p.hl : p.h }); }); if (kind !== 'x' && c.length > 1) out.push(c); return out; }
function cavernWall({ q, W, holes }) {
  const sh = new THREE.Shape(), X = W + 3.2; sh.moveTo(-X, -.6); sh.lineTo(X, -.6); sh.lineTo(X, 6.2); sh.lineTo(-X, 6.2); sh.closePath(); const m = holes.slice().sort((a, b) => a[0] - b[0]); let edge = -1e9; for (const [o, dy, w] of m) { const h = new THREE.Path(), a = Math.max(o - w - 2.9, edge + .2), b = o + w + 2.9; edge = b; h.moveTo(a, -.55 + dy); h.lineTo(a, 3 + dy); h.absarc(a + 2.9, 3 + dy, 2.9, Math.PI, Math.PI / 2, true); h.absarc(b - 2.9, 3 + dy, 2.9, Math.PI / 2, 0, true); h.lineTo(b, -.55 + dy); h.closePath(); sh.holes.push(h); }
  const g = new THREE.Mesh(new THREE.ShapeGeometry(sh, 10), mats.wall ||= new THREE.MeshBasicMaterial({ color: '#4a3a30', side: THREE.DoubleSide })); g.position.set(q.x, q.y, q.z); g.rotation.y = -q.th - Math.PI / 2; return g;
}
function digHalls(s, halls) {
  const out = []; let i = 0; for (const [a, b] of halls) { let p = i; while (p < s.length - 1 && s[p + 1].d <= a) p++; let q = p; while (q < s.length - 1 && s[q].d < b) q++; if (s[p].d > b || s[s.length - 1].d < a || q - p < 4) continue; if (p > i) out.push([s.slice(i, p + 1), false]); out.push([s.slice(p, q + 1), true]); i = q; }
  if (i < s.length - 1) out.push([s.slice(i), false]); return out;
}
const tile = () => { const t = canvasTex(256, 128, g => { g.fillStyle = '#b9b5a8'; g.fillRect(0, 0, 256, 128); for (let y = 0; y < 4; y++) for (let x = -1; x < 5; x++) { const v = 236 + ((x * 31 + y * 57) % 9) * 2; g.fillStyle = `rgb(${v},${v},${v - 6})`; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
function stationHall(g, s, lamps, blind) {                              // white tiles, a colour band and bright lamps
  const ring = [[5.5, -.6], [5.5, 2.0], [5.5, 2.35], [5.5, 4.7], [4.4, 5.5], [-4.4, 5.5], [-5.5, 4.7], [-5.5, 2.35], [-5.5, 2.0], [-5.5, -.6], [5.5, -.6]], hg = sweep(s, ring), m = ring.length - 1, col = [], uv = [], A = [0]; for (let j = 1; j < ring.length; j++) A.push(A[j - 1] + Math.hypot(ring[j][0] - ring[j - 1][0], ring[j][1] - ring[j - 1][1]));
  for (let i = 0; i < s.length - 1; i++) for (let j = 0; j < m; j++) { const c = j === 1 || j === 7 ? [.1, .3, .24] : j === m - 1 ? [.09, .09, .1] : j === 4 ? [.52, .51, .48] : [.78, .77, .72]; for (const [a, b] of [[i, j], [i, j + 1], [i + 1, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]]) { const q = Math.cos(s[a].d * .785) * .07 + .93; col.push(c[0] * q, c[1] * q, c[2] * q); uv.push(s[a].d / 2.2, A[b] / 1.1); } }
  hg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); hg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); mats.hall.map ||= tile(); g.add(mesh(hg, mats.hall, false));
  march(s, 8, p => { for (const e of [3.4, -3.4]) { const q = e + Math.sign(e) * (p.h || 0); lamps.put(p.x - Math.sin(p.th) * q, p.y + 5.1, p.z + Math.cos(p.th) * q, 3.4, .1, .3, p.th, 0, 0, '#fffbe9'); } }, 4);
  for (const [e, dir] of blind) g.add(bricked({ ...e, y: e.y }, dir));
  for (const e of [s[0], s[s.length - 1]]) { const sh = new THREE.Shape(); const W = e.h || 0; ring.slice(0, -1).forEach(([q, b], i) => { const a = q + Math.sign(q) * W; i ? sh.lineTo(a, b) : sh.moveTo(a, b); }); sh.closePath(); const h = new THREE.Path(); h.moveTo(-2.9 - W, -.5); h.lineTo(-2.9 - W, 3); h.absarc(-W, 3, 2.9, Math.PI, Math.PI / 2, true); h.absarc(W, 3, 2.9, Math.PI / 2, 0, true); h.lineTo(2.9 + W, -.5); h.closePath(); sh.holes.push(h); const w = new THREE.Mesh(new THREE.ShapeGeometry(sh, 10), mats.cap ||= new THREE.MeshBasicMaterial({ color: '#a9a595', side: THREE.DoubleSide })); w.position.set(e.x, e.y, e.z); w.rotation.y = -e.th - Math.PI / 2; g.add(w); }
}
const brick = () => { const t = canvasTex(256, 256, g => { g.fillStyle = '#8b8b8b'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { const v = 205 + ((x * 37 + y * 71) % 13) * 4; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
// Where a tunnel simply stops: a brick wall across the bore, with a buffer beam in front of it.
const endWall = () => mats.end ||= new THREE.MeshBasicMaterial({ color: '#8a4a34', side: THREE.DoubleSide, map: brick() });
function bricked(s, dir) {
  const W = s.h || 0, g = new THREE.Group(), sh = new THREE.Shape(); sh.moveTo(-3 - W, -.7); sh.lineTo(-3 - W, 3); sh.absarc(-W, 3, 3, Math.PI, Math.PI / 2, true); sh.absarc(W, 3, 3, Math.PI / 2, 0, true); sh.lineTo(3 + W, -.7); sh.closePath(); const q = new THREE.ShapeGeometry(sh, 16), p = q.attributes.position, uv = q.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 2.6, p.getY(i) / 2.6);
  const w = new THREE.Mesh(q, endWall()); g.add(w); const k = new Kit(); for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14, x = Math.cos(a) * 2.9; k.box('matte', i % 2 ? '#8f4f38' : '#a35d42', .55, .42, .34, x + Math.sign(x) * W, 3 + Math.sin(a) * 2.9, .1, 0, 0, a + Math.PI / 2); } for (let x = -W; x <= W + .1; x += 4.4) { k.box('iron', '#a8321f', 2.6, .5, .4, x, .95, .75); for (const e of [-.8, .8]) { k.box('iron', '#2b2e30', .22, 1.5, .3, x + e, .3, .6); k.cz('iron', '#4a4e50', .24, .5, x + e, .95, 1.1, 12); } k.box('glow', '#ff5136', .34, .34, .1, x, 2.1, .2); }
  g.add(k.build()); g.position.set(s.x, s.y, s.z); g.rotation.y = -s.th + Math.PI / 2 * dir; return g;
}
export const daylight = (k) => { mats.day.opacity = k; mats.day.visible = k > .02; };
// the part of each lane that runs alongside a stretch of the main line
function cutLanes(lanes, s, all) { if (lanes.length === 1) return [s.map(p => ({ ...p, h: 0 }))]; const a = s[0].d / (all[all.length - 1].d || 1), b = s[s.length - 1].d / (all[all.length - 1].d || 1); return lanes.map(l => l.filter(p => { const o = p.at ?? p.d; return o >= s[0].d - .6 && o <= s[s.length - 1].d + .6; })).filter(l => l.length > 1); }
function portal(s, dir, fast, land) {
  const W = s.h || 0, X = (x) => x + Math.sign(x) * W;                                 // stone face with an arched mouth
  const g = new THREE.Group(), sh = new THREE.Shape(); sh.moveTo(-9 - W, -3); sh.lineTo(9 + W, -3); sh.lineTo(9 + W, 8.2); sh.lineTo(-9 - W, 8.2); sh.closePath();
  const h = new THREE.Path(); h.moveTo(-2.9 - W, -.7); h.lineTo(-2.9 - W, 3.0); h.absarc(-W, 3.0, 2.9, Math.PI, Math.PI / 2, true); h.absarc(W, 3.0, 2.9, Math.PI / 2, 0, true); h.lineTo(2.9 + W, -.7); h.closePath(); sh.holes.push(h);
  const k = new Kit(), c = fast ? '#a7a9a6' : '#8a8173', c2 = fast ? '#c2c4c0' : '#a39a88';
  for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; k.box('matte', i % 2 ? c2 : '#948b7b', .8, .62, 1.75, X(Math.cos(a) * 3.25), 3.0 + Math.sin(a) * 3.25, 0, 0, 0, a); }
  for (const x of [-3.25, 3.25]) for (let y = 0; y < 5; y++) k.box('matte', y % 2 ? c2 : '#948b7b', .8, .68, 1.75, X(x), -.5 + y * .72, 0); if (W) k.box('matte', c2, 2 * W, .62, 1.75, 0, 6.25, 0);
  const day = new THREE.Mesh(new THREE.ShapeGeometry(h.getPoints ? new THREE.Shape(h.getPoints(18)) : sh), mats.day); day.position.z = 1.2; day.renderOrder = 5; g.add(day);      // daylight, seen from inside
  g.add(k.build()); g.position.set(s.x, s.y, s.z); g.rotation.y = -s.th + Math.PI / 2 * -dir; if (!land) return g; const o = new THREE.Group(); o.add(g, headwall(land, s, dir, fast ? [.68, .68, .66] : undefined)); return o;
}

// Tell every sample of a bridge where the whole bridge begins and ends, and how tall it is, before it is cut into parts.
export function spans(S, key = 'd') { for (let i = 0; i < S.length;) { if (!S[i].bk || S[i].b0 !== undefined) { i++; continue; } let j = i, h = 0; while (j < S.length && S[j].bk) { h = Math.max(h, S[j].y - Math.max(S[j].gy, 0)); j++; } for (let q = i; q < Math.min(S.length, j + 1); q++) Object.assign(S[q], { bd: S[q][key], b0: S[i][key], b1: S[Math.min(S.length, j + 1) - 1][key], bh: h }); i = j; } }
export function buildRails(samples, { fast = false, mountain = false, metro = false, halls = [], lanes, openA, openB, blindA, blindB, walls, land } = {}) {
  const g = new THREE.Group(); if (samples.length < 2) return g; const H = (p) => p.h || 0, run = (l) => { let d = 0; return l.map((s, i) => { if (i) d += Math.hypot(s.x - l[i - 1].x, s.z - l[i - 1].z); return { ...s, h: 0, d }; }); }; const first = samples[0], last = samples[samples.length - 1]; lanes = lanes ? lanes.map(run) : [run(samples)];
  let d = 0; samples = samples.map((s, i) => { if (i) d += Math.hypot(s.x - samples[i - 1].x, s.z - samples[i - 1].z); return { ...s, d }; }); samples.forEach((s, i) => { if (s.w !== GROUND) for (const q of [samples[i - 1], samples[i + 1]]) if (q?.w === GROUND) s.wl = q.wl; });      // a tunnel front fits the cutting it stands in
  const ties = new Boxes(plain), wood = new Boxes(plain), steel = new Boxes(steelM), conc = new Boxes(plain), lamps = new Boxes(mats.lamp);
  for (const lane of lanes) for (const s of [.76, -.76]) g.add(mesh(sweep(lane, [[s - .075, -.22], [s - .04, -.05], [s - .06, 0], [s + .06, 0], [s + .04, -.05], [s + .075, -.22]].reverse()), mats.rail, false));
  if (metro) for (const samples of lanes) { g.add(mesh(sweep(samples, [[-1.42, -.24], [-1.42, -.02], [-1.3, -.02], [-1.3, -.24]]), mats.rail, false), mesh(sweep(samples, [[-1.56, .08], [-1.56, .13], [-1.28, .13], [-1.28, .08]]), mats.board, false)); }      // third rail and its cover board
  const seed = i => { const v = Math.sin(i * 91.7) * 4375.5; return v - Math.floor(v); }; let n = 0;
  for (const samples of lanes) if (!fast) march(samples, .86, p => { const v = seed(++n); ties.put(p.x, p.y - .3, p.z, .3, .19, 2.7 + v * .12, p.th + (v - .5) * .03, Math.atan(p.g), 0, v > .6 ? '#5a4634' : v > .3 ? '#4d3b2c' : '#66523f'); });
  else march(samples, 1.3, p => ties.put(p.x, p.y - .27, p.z, .42, .16, 2.6, p.th, Math.atan(p.g), 0, '#8d8f8c'));
  for (const r of split(samples)) {
    const s = r.s, L = s[s.length - 1].d - s[0].d;
    if (r.w === GROUND) g.add(mesh(sweep(s, fast ? [[2.9, -.75], [1.75, -.34], [-1.75, -.34], [-2.9, -.75]] : [[2.8, -.78], [1.65, -.33], [-1.65, -.33], [-2.8, -.78]]), fast ? mats.slab : mats.stone, false));
    if (r.w === TUNNEL) for (const [s0, hall] of digHalls(r.s, halls)) if (hall) stationHall(g, s0, lamps, [...(blindA && s0[0].d < .1 ? [[s0[0], 1]] : []), ...(blindB && s0[s0.length - 1].d > d - .1 ? [[s0[s0.length - 1], -1]] : [])]); else for (const s of bores(s0)) {                                        // brick lining with wall lamps: the light pools rush past in the cab view
      const o = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14; o.push([Math.cos(a) * 2.95, 3.0 + Math.sin(a) * 2.95]); }
      const ring = [[2.95, -.5], ...o, [-2.95, -.5], [2.95, -.5]], tg = sweep(s, ring), m = ring.length - 1, col = [], uv = []; const GAP = 16, c0 = fast ? [.55, .6, .63] : [.62, .42, .29];
      const A = [0]; for (let j = 1; j < m; j++) A.push(A[j - 1] + Math.hypot(ring[j][0] - ring[j - 1][0], ring[j][1] - ring[j - 1][1])); const V = (p, b, j) => j === 8 || j === m - 1 ? ring[b][0] + Math.sign(ring[b][0]) * (p.h || 0) : j < 8 ? A[b] : A[m - 1] - A[b];      // courses of brick stay level however wide the tunnel gets
      const lit = (i, j) => { const u = (s[i].d - s[0].d) % GAP, k = Math.min(u, GAP - u), y = ring[j % ring.length][1], side = Math.max(0, 1 - Math.abs(y - 3.4) / 5), b = (.05 + .95 * Math.exp(-((k / 3.6) ** 2)) * side) * (j >= m - 1 ? .35 : 1); return c0.map(v => v * b); };
      for (let i = 0; i < s.length - 1; i++) for (let j = 0; j < m; j++) for (const [a, b] of [[i, j], [i, j + 1], [i + 1, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]]) { col.push(...lit(a, b)); uv.push(s[a].d / 1.7, V(s[a], b, j) / .9); }
      tg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); tg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); mats.lining.map ||= brick(); g.add(mesh(tg, mats.lining, false)); march(s, GAP, p => { for (const e of [2.82, -2.82]) { const q = e + Math.sign(e) * H(p); lamps.put(p.x - Math.sin(p.th) * q, p.y + 3.4, p.z + Math.cos(p.th) * q, .7, .34, .14, p.th, 0, 0, '#ffdf9e'); } }, GAP);
      const e0 = s[0], e1 = s[s.length - 1]; if (!(e0.d < .1 && openA) && !e0.cut) g.add(e0.d < .1 && blindA ? bricked(e0, 1) : portal(e0, 1, fast, land)); if (!(e1.d > d - .1 && openB) && !e1.cut) g.add(e1.d > d - .1 && blindB ? bricked(e1, -1) : portal(e1, -1, fast, land));
      if (s.some(p => p.gy < -1 && p.y + 7 > p.gy)) { const c = [[3.6, -1.4]]; for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; c.push([Math.cos(a) * 3.5, 3 + Math.sin(a) * 3.4]); } c.push([-3.6, -1.4]); let run = []; const put = () => { if (run.length > 1) g.add(mesh(sweep(run, c), mats.tube ||= new THREE.MeshStandardMaterial({ color: '#4d5a55', roughness: 1, side: THREE.DoubleSide }), false)); run = []; }; for (const p of s) if (p.gy < -1) run.push(p); else put(); put(); }      // on the river bed the tunnel is a sunk tube
    }
    if (r.w === BRIDGE && r.bk) { spans(s); g.add(viaduct(s)); } else if (r.w === BRIDGE) {
      if (fast) {                                                // concrete viaduct
        g.add(mesh(sweep(s, [[2.6, .55], [2.6, -.6], [1.2, -.95], [.95, -2.5], [-.95, -2.5], [-1.2, -.95], [-2.6, -.6], [-2.6, .55], [-2.35, .55], [-2.35, -.35], [2.35, -.35], [2.35, .55], [2.6, .55]]), mats.slab));
        march(s, 24, p => { const top = p.y - 2.5, bot = Math.min(p.gy, p.y - 3) - 3, h = top - bot; conc.put(p.x, top - .35, p.z, 2.2, .7, 3.0, p.th, 0, 0, '#a4a6a2'); conc.put(p.x, bot + h / 2, p.z, 1.6, h, 2.2, p.th, 0, 0, '#b0b1ad'); conc.put(p.x, Math.max(p.gy, -2) + .2, p.z, 3.4, 1.6, 4.2, p.th, 0, 0, '#9a9b97'); }, L < 27 ? 1e9 : 12);
      } else if (metro) {                                        // the elevated: twin steel legs astride the street
        for (const ln of cutLanes(lanes, s, samples)) for (const q of [1.0, -1.0]) g.add(mesh(sweep(ln, [[q - .16, -.4], [q - .16, -1.55], [q + .16, -1.55], [q + .16, -.4], [q - .16, -.4]]), mats.el)); for (const q of [1.9, -1.9]) g.add(mesh(sweep(s, [[q - .05, .8], [q - .05, .72], [q + .05, .72], [q + .05, .8], [q - .05, .8]]), mats.dark, false)); march(s, 1.72, p => steel.put(p.x, p.y - .42, p.z, .3, .16, 4.0 + 2 * H(p), p.th, Math.atan(p.g), 0, '#4d3b2c')); march(s, 3, p => { for (const e of [1.9, -1.9]) { const q = e + Math.sign(e) * H(p); steel.put(p.x - Math.sin(p.th) * q, p.y + .2, p.z + Math.cos(p.th) * q, .08, 1.2, .08, p.th, 0, 0, '#35574b'); } });
        march(s, 15, p => { const top = p.y - 1.55, low = Math.max(p.gy, -4) - 1, h = top - low, wet = p.gy < .3; if (wet) { conc.put(p.x, low + h / 2, p.z, 2.4, h, 4.4 + 2 * H(p), p.th, 0, 0, '#8b8375'); return; } steel.put(p.x, top - .35, p.z, .6, .8, 7.2 + 2 * H(p), p.th, 0, 0, '#35574b'); for (const e of [3.1, -3.1]) { const q = e + Math.sign(e) * H(p), x = p.x - Math.sin(p.th) * q, z = p.z + Math.cos(p.th) * q; steel.put(x, low + h / 2, z, .5, h, .5, p.th, 0, 0, '#3f6658'); steel.put(x, p.gy + .3, z, 1.1, .7, 1.1, p.th, 0, 0, '#8b8375'); const v = (o, y) => new THREE.Vector3(p.x - Math.sin(p.th) * o, y, p.z + Math.cos(p.th) * o); steel.beam(v(q, top - 2.4), v(q * .42, top - .6), .22, '#35574b'); } }, L < 27 ? 1e9 : 7.5);
      } else {
        const T = mountain ? steel : wood, col = mountain ? ['#8f3a2b', '#a04633', '#7a3024'] : ['#6d5238', '#7b5e41', '#5d4530'], v3 = (p, a, y, f = 0) => new THREE.Vector3(p.x - Math.sin(p.th) * a + Math.cos(p.th) * f, y, p.z + Math.cos(p.th) * a + Math.sin(p.th) * f);
        for (const q of [1.05, -1.05]) g.add(mesh(sweep(s, [[q - .16, -.4], [q - .16, -1.7], [q + .16, -1.7], [q + .16, -.4], [q - .16, -.4]]), mountain ? new THREE.MeshStandardMaterial({ color: '#8f3a2b', roughness: .6, metalness: .3 }) : new THREE.MeshStandardMaterial({ color: '#5d4530', roughness: .95 })));
        for (const q of [1.75, -1.75]) { g.add(mesh(sweep(s, [[q - .035, .95], [q - .035, .87], [q + .035, .87], [q + .035, .95], [q - .035, .95]]), mats.dark, false)); march(s, 3, p => { T.put(...v3(p, q, p.y + .28).toArray(), .09, 1.35, .09, p.th, 0, 0, col[0]); }); } march(s, 1.72, p => T.put(p.x, p.y - .42, p.z, .32, .16, 3.7, p.th, Math.atan(p.g), 0, col[2]));
        const wet = s.some(p => p.gy < .3); let prev = null;
        march(s, 11, p => {
          const top = p.y - 1.7, bot = Math.max(p.gy, -3) - .6, h = top - bot, w = q => 1.15 + (top - q) * .13;
          if (p.gy < 1.2) {                                      // masonry pier standing in the river
            const pt = Math.min(top, 5 + (top > 14 ? 1 : 99)); conc.put(p.x, (pt + bot) / 2, p.z, 2.6, pt - bot, 5.4 + Math.min(h, 30) * .1, p.th, 0, 0, '#8b8375'); conc.put(p.x, pt - .25, p.z, 3.2, .5, 6 + Math.min(h, 30) * .1, p.th, 0, 0, '#a39a88'); if (pt >= top - .1) { prev = null; return; } tower(p, top, pt); return;
          } tower(p, top, bot);
          function tower(p, top, bot) {
            for (const a of [-1, 1]) T.beam(v3(p, a * w(top), top), v3(p, a * w(bot), bot), .42, col[0]); for (const a of [-.4, .4]) T.beam(v3(p, a, top), v3(p, a * (1 + (top - bot) * .06), bot), .34, col[1]); T.beam(v3(p, -2.1, top - .1), v3(p, 2.1, top - .1), .5, col[2]);
            const lev = Math.max(1, Math.round((top - bot) / 7)); for (let i = 0; i < lev; i++) { const a = top - (top - bot) * i / lev, b = top - (top - bot) * (i + 1) / lev; T.beam(v3(p, -w(a), a, .15), v3(p, w(b), b, .15), .2, col[2]); T.beam(v3(p, w(a), a, -.15), v3(p, -w(b), b, -.15), .2, col[2]); if (i) { T.beam(v3(p, -w(a) - .2, a), v3(p, w(a) + .2, a), .3, col[1]); if (prev && prev.lev === lev) for (const q of [-1, 1]) T.beam(v3(prev.p, q * w(a), prev.top - (prev.top - prev.bot) * i / lev), v3(p, q * w(a), a), .2, col[2]); } }
            prev = { p, lev, top, bot };
          }
        }, L < 27 ? 1e9 : 5.5);
      }
    }
  }
  for (const w of walls || []) g.add(cavernWall(w));
  if (fast) {                                                    // masts and contact wire
    const pts = []; let last = null; march(samples, 22, p => { const c = Math.cos(p.th), s = Math.sin(p.th), hide = samples[Math.min(samples.length - 1, Math.round(p.d / d * (samples.length - 1)))].w === TUNNEL; if (!hide) { steel.put(p.x + s * 2.9, p.y + 2.8, p.z - c * 2.9, .16, 7, .16, p.th, 0, 0, '#8b949b'); steel.put(p.x + s * 1.4, p.y + 5.95, p.z - c * 1.4, .08, .08, 3.0, p.th, 0, 0, '#8b949b'); }
      if (last) { pts.push(last.x, last.y + 5.36, last.z, p.x, p.y + 5.36, p.z); const m = [(last.x + p.x) / 2, (last.y + p.y) / 2 + 5.55, (last.z + p.z) / 2]; pts.push(last.x, last.y + 6.1, last.z, ...m, ...m, p.x, p.y + 6.1, p.z); } last = p; }, 6);
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); if (pts.length) g.add(new THREE.LineSegments(wg, mats.wire));
  }
  for (const b of [ties, wood, steel, conc, lamps]) { const m = b.mesh(); if (m) g.add(m); } return g;
}
export function disposeRails(g) { g.traverse(o => { if (o.isInstancedMesh) o.dispose(); else if (o.geometry && o.geometry !== box) o.geometry.dispose(); }); }

// Flat ribbon used for the piece previews.
export function ribbon(samples, w, lift = .35) { return sweep(samples, [[w, lift], [-w, lift]]); }
