import * as THREE from 'three';
import { EARTH } from '../core/config.js'; import { GROUND, BRIDGE, TUNNEL } from '../core/track.js'; import { surf } from '../core/terrain.js'; import { clamp, lerp } from '../core/noise.js';
import { canvasTex, Kit } from './kit.js';

// Everything between the rails and the untouched land.
//
// The land itself is never pushed about. Along every stretch at ground level an exact opening is cut out of it (a mask
// that the ground shader reads), and the opening is filled with strips built along the track: a gravel bed, then either
// sloping banks that end exactly on the land, or retaining walls. Streets that cross get gates, a bridge or a closed end.
export const BED = .7;                                   // the bed lies this far below the rail
const M = {}, C = {
  gravel: [.36, .32, .26], ditch: [.17, .15, .115], soil: [.33, .27, .18], grass: [.17, .235, .07], edge: [.15, .21, .06], alp: [.2, .22, .1], rock: [.33, .3, .26], rockHi: [.4, .37, .32],
  stone: [.56, .53, .47], cope: [.72, .69, .62], pave: [.4, .385, .36], tar: [.085, .088, .092], kerb: [.36, .35, .33], line: [.62, .5, .12], concrete: [.6, .6, .57], brick: [.45, .3, .23],
};
const block = () => { const t = canvasTex(256, 256, g => { g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 6; y++) for (let x = -1; x < 4; x++) { const v = 212 + ((x * 37 + y * 71 + 90) % 11) * 4; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x * 85 + (y % 2) * 42 + 2, y * 42.6 + 2, 81, 39); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; };
export function materials(noise) {
  if (M.soil) return M; const rough = (m, k) => { m.onBeforeCompile = (s) => { s.uniforms.uTN = { value: noise }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec2 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position; vQ = uv;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec2 vQ; uniform sampler2D uTN;').replace('#include <color_fragment>', `#include <color_fragment>\nvec3 q1 = texture2D(uTN, vW.xz * .031).rgb, q3 = texture2D(uTN, ${k ? 'vQ' : 'vW.xz'} * .17).rgb; diffuseColor.rgb *= ${k ? '.72 + .34 * q3.r + .24 * q1.g' : '.86 + .28 * q3.r'};`); }; return m; };
  M.soil = rough(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .96, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), true);
  M.flat = rough(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .92, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), false);
  M.wall = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .92, side: THREE.DoubleSide, map: block() }); return M;
}
// ---- the cross-section of the ground at one point of the line ----
// sd: 1 right, -1 left. Offsets are measured from the middle of the line. taken(x, z, o): another line is nearer to this spot.
export function sideOf(T, p, sd, taken) {
  const h = p.h || 0, nx = -Math.sin(p.th) * sd, nz = Math.cos(p.th) * sd, yb = p.y - BED, at = (o) => surf(T, p.x + nx * o, p.z + nz * o);
  if (p.wl) { const W = EARTH.wall + h, g = at(W + EARTH.thick), top = Math.max(at(W + EARTH.thick / 2), g, yb) + .75; return { sd, nx, nz, yb, wl: true, W, g, top, cut: g > yb, e: W + EARTH.thick, hole: W + EARTH.thick * .6, prof: (o) => o < W ? yb : at(o) }; }
  const f = EARTH.bed + h, f1 = f + EARTH.ditch, cut = at(f1 + .3) > yb + .05, k = cut ? (T.look === 'mountain' ? EARTH.rock : EARTH.cut) : -EARTH.fill, max = f1 + EARTH.reach; let e = f1, trim = false, prev = f1; const gap = (o) => (at(o) - yb - (o - f1) * k) * Math.sign(k);
  for (let o = f1 + .6; ; o += .9) { if (taken && taken(p.x + nx * o, p.z + nz * o, o - h)) { e = o; trim = true; break; } if (gap(o) <= 0) { let a = prev, b = o; for (let i = 0; i < 6; i++) { const m = (a + b) / 2; if (gap(m) <= 0) b = m; else a = m; } e = b; break; } prev = o; if (o > max) { e = max; break; } }
  const ys = yb + (e - f1) * k, g = at(e), out = at(e + 1.1); return { sd, nx, nz, yb, wl: false, f, f1, k, cut, e, ys, g, out, trim, hole: trim ? e + 1.8 : cut ? e + .25 : f - .4, prof: (o) => o <= f1 ? yb : o < e ? yb + (o - f1) * k : at(o) };
}

// ---- a bag of triangles with colour ----
class Bag {
  constructor() { this.p = []; this.c = []; this.u = []; this.i = []; this.n = 0; }
  v(x, y, z, c, u = 0, w = 0) { this.p.push(x, y, z); this.c.push(c[0], c[1], c[2]); this.u.push(u, w); return this.n++; }
  quad(a, b, c, d) { this.i.push(a, b, c, c, b, d); }
  // rows of rings -> a skin that is smooth along the line and sharp across it. ring: [[x, y, z, colour, texture v], ...]
  loft(rows, us) { if (rows.length < 2) return; const m = rows[0].length; if (rows[0][0][4] === undefined) for (const R of rows) { let v = 0; R.forEach((q, j) => { if (j) v += Math.hypot(q[0] - R[j - 1][0], q[1] - R[j - 1][1], q[2] - R[j - 1][2]); q[4] = v; }); } for (let j = 0; j < m - 1; j++) { let a = -1, b = -1; rows.forEach((R, i) => { const p = R[j], q = R[j + 1], s = this.v(p[0], p[1], p[2], p[3], us[i], p[4] || 0), t = this.v(q[0], q[1], q[2], q[3], us[i], q[4] || 0); if (i) this.quad(a, b, s, t); a = s; b = t; }); } }
  mesh(m, cast) { if (!this.i.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i); g.computeVertexNormals(); const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; }
}
// A wall square to the track, from lo(o) up to hi(o), between offsets o0 and o1 on one side. `at` moves it along the track.
function face(bag, p, S, o0, o1, lo, hi, col, at = 0, step = .8) {
  const n = Math.max(1, Math.ceil((o1 - o0) / step)), fx = Math.cos(p.th) * at, fz = Math.sin(p.th) * at; let a, b; for (let i = 0; i <= n; i++) { const o = o0 + (o1 - o0) * i / n, y0 = lo(o), y1 = Math.max(y0, hi(o)), x = p.x + S.nx * o + fx, z = p.z + S.nz * o + fz, s = bag.v(x, y0, z, col, o * S.sd / 4, y0 / 3), t = bag.v(x, y1, z, col, o * S.sd / 4, y1 / 3); if (i) bag.quad(a, b, s, t); a = s; b = t; }
}
// ---- the stone front of a tunnel: it fills the end of the cutting exactly, whatever its shape, and leaves the bore open ----
export function headwall(T, p, dir, col = C.stone) {
  const bag = new Bag(), cope = new Bag(), h = p.h || 0, R = 2.9, arch = (o) => p.y + (o <= h ? 3 + R : 3 + Math.sqrt(Math.max(0, R * R - (o - h) ** 2)));
  for (const sd of [1, -1]) {
    const S = sideOf(T, p, sd), at = (o) => surf(T, p.x + S.nx * o, p.z + S.nz * o), E = Math.max(S.wl ? S.W + .1 : S.e + .5, h + 4.6), hi = (o) => Math.max(at(o) + .55, p.y + 6.75 - Math.max(0, o - h - 4) * 1.2), lo = (o) => S.prof(o) - .3; for (const q of [.5 * -dir, .5 * dir]) { face(bag, p, S, 0, h + R, arch, hi, col, q, .45); face(bag, p, S, h + R, E, lo, hi, col, q); }
    const n = Math.max(2, Math.ceil(E / 1.2)), rows = [], us = []; for (let i = 0; i <= n; i++) { const o = E * i / n, y = hi(o), P = (a, b) => [p.x + S.nx * o + Math.cos(p.th) * a, y + b, p.z + S.nz * o + Math.sin(p.th) * a, C.cope, a]; rows.push([P(.72, -.12), P(.72, .3), P(-.72, .3), P(-.72, -.12), P(.72, -.12)]); us.push(o / 4); } cope.loft(rows, us);
  }
  const g = new THREE.Group(); for (const b of [bag, cope]) { const m = b.mesh(M.wall, true); if (m) g.add(m); } return g;
}

// On a very large map only the land round the camera is worked on, one window of this size at a time.
export const WINDOW = 4096;
export class Earth {
  constructor(T, renderer, noise) {
    this.t = T; this.r = renderer; this.group = new THREE.Group(); materials(noise); const w = T.big ? WINDOW : T.W, d = T.big ? WINDOW : T.D; this.box = new THREE.Vector4(0, 0, w, d); this.mask = new THREE.WebGLRenderTarget(Math.ceil(w / 2), Math.ceil(d / 2), { format: THREE.RedFormat, type: THREE.UnsignedByteType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false });
    this.mm = new THREE.ShaderMaterial({ side: THREE.DoubleSide, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true, uniforms: { uS: { value: this.box } }, vertexShader: 'attribute vec2 aD; varying vec2 vD; uniform vec4 uS; void main(){ vD = aD; gl_Position = vec4((position.xz - uS.xy) / uS.zw * 2. - 1., 0., 1.); }', fragmentShader: 'varying vec2 vD; void main(){ gl_FragColor = vec4((clamp(min(vD.x, vD.y), -8., 8.) + 8.) / 16.); }' });
    this.ms = new THREE.Scene(); this.mq = new THREE.Mesh(new THREE.BufferGeometry(), this.mm); this.mq.frustumCulled = false; this.ms.add(this.mq); this.cam = new THREE.OrthographicCamera(); this.paint([], []);
  }
  paint(p, d) { const g = this.mq.geometry; g.dispose(); const n = this.mq.geometry = new THREE.BufferGeometry(); n.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); n.setAttribute('aD', new THREE.Float32BufferAttribute(d, 2)); this.mq.visible = p.length > 0; const r = this.r, old = r.getRenderTarget(), c = r.getClearColor(new THREE.Color()), a = r.getClearAlpha(), s = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setRenderTarget(this.mask); r.setClearColor(0, 0); r.clear(); r.render(this.ms, this.cam); r.setRenderTarget(old); r.setClearColor(c, a); r.shadowMap.autoUpdate = s; }
  // samples: every line one after another; a jump or a sample with w > 2 starts a new one. crossings: from track.js
  // On a large map the full lists are kept, and look() works on what is near.
  build(samples, crossings = []) { if (!this.t.big) return this.make(samples, crossings); this.all = [samples, crossings]; if (this.last) this.look(this.last.x, this.last.z, true); }
  look(x, z, now) {
    if (!this.all) { this.last = { x, z }; return false; } if (!now && this.last && Math.hypot(x - this.last.x, z - this.last.z) < 800) return false; this.last = { x, z };
    const h = WINDOW / 2, near = (s) => Math.abs(s.x - x) < h - 60 && Math.abs(s.z - z) < h - 60, out = []; let on = false; this.box.set(x - h, z - h, WINDOW, WINDOW);
    for (const s of this.all[0]) { if (s.w > 2 || !near(s)) { if (on) out.push({ x: -999, z: -999, w: 9 }); on = false; } else { out.push(s); on = true; } } this.make(out, this.all[1].filter(near)); return true;
  }
  make(samples, crossings) {
    for (const o of [...this.group.children]) { this.group.remove(o); o.traverse(q => { if (q.isInstancedMesh) q.dispose(); else q.geometry?.dispose(); }); }
    const T = this.t, soil = new Bag(), wall = new Bag(), flat = new Bag(), mp = [], md = [], lines = []; let cur = null; for (const s of samples) { if (s.w > 2) { cur = null; continue; } const l = cur?.[cur.length - 1]; if (l && Math.hypot(l.x - s.x, l.z - s.z) < .01) continue; if (!l || Math.hypot(l.x - s.x, l.z - s.z) > 24) lines.push(cur = []); cur.push(s); }
    // where each ground-level line runs, so that neighbours share the land between them
    const H = 16, near = new Map(), key = (x, z) => Math.floor(z / H) * 4096 + Math.floor(x / H); lines.forEach((l, n) => { let d = 0; l.forEach((s, i) => { if (i) d += Math.hypot(s.x - l[i - 1].x, s.z - l[i - 1].z); s.at_ = d; const k = key(s.x, s.z); let q = near.get(k); if (!q) near.set(k, q = []); q.push([s, n, d]); }); });
    const taken = (n, d) => (x, z, own) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = near.get(key(x + a * H, z + b * H)); if (l) for (const [s, m, e] of l) if (s.w === GROUND && (m !== n || Math.abs(e - d) > 70)) { const u = x - s.x, v = z - s.z, al = u * Math.cos(s.th) + v * Math.sin(s.th); if (Math.abs(al) < 2.6 && Math.abs(-u * Math.sin(s.th) + v * Math.cos(s.th)) - (s.h || 0) < own) return true; } } return false; };
    const meets = (n, p) => { let r = null; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const [s, m] of near.get(key(p.x + a * H, p.z + b * H)) || []) if (m !== n && Math.hypot(s.x - p.x, s.z - p.z) < 1.2 && Math.abs(s.y - p.y) < 1) { const w = s.w === TUNNEL ? 'tunnel' : s.w === BRIDGE ? 'bridge' : 'join'; if (!r || w === 'join') r = w; } return r || 'free'; };
    const zone = this.zone = new Set(), mark = (x, z) => zone.add(Math.floor(z / 4) * 4096 + Math.floor(x / 4)); const posts = [], decks = crossings.filter(c => c.kind === 'over' || c.kind === 'level').map(c => ({ c, u: Math.cos(c.th), v: Math.sin(c.th), W: c.hw + 1.6 })), under = (x, z) => decks.some(({ c, u, v, W }) => { const a = x - c.x, b = z - c.z; return Math.abs(-a * v + b * u) < W && Math.abs(a * u + b * v) < 40; }); this.sec = new Map();
    lines.forEach((l, n) => {
      for (let i = 0; i < l.length; i++) {
        if (l[i].w !== GROUND) continue; let j = i; while (j < l.length - 1 && l[j + 1].w === GROUND) j++; const last = Math.min(l.length - 1, j + 1), run = l.slice(i, last + 1), end = (k, out) => out === undefined ? meets(n, l[k]) : out.w === TUNNEL ? 'tunnel' : 'bridge', A = i ? (l[i - 1].w === TUNNEL ? 'tunnel' : 'bridge') : end(0), B = j < l.length - 1 ? (l[j + 1].w === TUNNEL ? 'tunnel' : 'bridge') : end(j); this.run(run, n, A, B, { taken, soil, wall, flat, mp, md, mark, posts, under }); i = j;
      }
      for (const s of l) if (s.w === BRIDGE) for (let o = -7 - (s.h || 0); o <= 7 + (s.h || 0); o += 3.5) mark(s.x - Math.sin(s.th) * o, s.z + Math.cos(s.th) * o);
    });
    this.paint(mp, md); const kit = new Kit(); for (const c of crossings) this.street(c, { soil, wall, flat, kit, mark }); if (Object.keys(kit.parts).length) this.group.add(kit.build());
    if (posts.length) { const g = new THREE.InstancedMesh(new THREE.BoxGeometry(.12, 1.1, .12), new THREE.MeshStandardMaterial({ color: '#39434a', roughness: .6, metalness: .4 }), posts.length), m = new THREE.Matrix4(); posts.forEach((q, i) => g.setMatrixAt(i, m.makeTranslation(q[0], q[1] + .5, q[2]))); g.computeBoundingSphere(); this.group.add(g); }
    for (const [b, m, c] of [[soil, M.soil, true], [wall, M.wall, true], [flat, M.flat, false]]) { const o = b.mesh(m, c); if (o) this.group.add(o); }
  }
  run(S, n, A, B, { taken, soil, wall, flat, mp, md, mark, posts, under }) {
    const T = this.t, N = S.length, us = S.map(p => p.at_), mtn = T.look === 'mountain', lo = T.winter ? [.25, .27, .32] : mtn ? C.rock : C.soil, hi = T.winter ? [.74, .81, .92] : mtn ? C.rockHi : C.grass, mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k)); if (N < 2) return;
    for (const sd of [1, -1]) {
      // the last sample belongs to the tunnel or bridge beyond, so it takes its kind of edge from the one before
      const Q = S.map((p, i) => i === N - 1 && B !== 'free' && B !== 'join' ? { ...p, wl: S[i - 1].wl } : p), X = Q.map(p => sideOf(T, p, sd, taken(n, p.at_)));
      for (let i = 1; i < N - 1; i++) if (!X[i].wl && !X[i - 1].wl && !X[i + 1].wl && !X[i].trim && X[i].e > 1.6 * Math.max(X[i - 1].e, X[i + 1].e)) { X[i].e = (X[i - 1].e + X[i + 1].e) / 2; X[i].ys = X[i].yb + (X[i].e - X[i].f1) * X[i].k; X[i].hole = X[i].cut ? X[i].e + .25 : X[i].hole; }
      X.forEach((s, k) => { if (s.wl && under(Q[k].x + s.nx * s.W, Q[k].z + s.nz * s.W)) { s.top = Math.min(s.g, s.yb + BED) - .8; s.low = true; } });      // the parapet makes way for a road bridge
      let a = 0; for (let i = 1; i <= N; i++) if (i === N || X[i].wl !== X[a].wl) {
        const b = Math.min(N - 1, i), idx = []; for (let k = a; k <= b; k++) idx.push(k); const use = idx.map(k => X[k].wl === X[a].wl ? X[k] : sideOf(T, { ...Q[k], wl: X[a].wl }, sd, taken(n, Q[k].at_))), P = (k, o, y, c, v) => [Q[k].x + X[k].nx * o, y, Q[k].z + X[k].nz * o, c, v], u = idx.map(k => us[k]);
        if (X[a].wl) {
          soil.loft(idx.map((k, q) => [P(k, 0, use[q].yb, C.gravel), P(k, use[q].W, use[q].yb, C.gravel)]), u); wall.loft(idx.map((k, q) => { const s = use[q]; return [P(k, s.W, s.yb - .1, C.stone, s.yb / 3), P(k, s.W, s.top - .3, C.stone, s.top / 3)]; }), u.map(v => v / 4)); wall.loft(idx.map((k, q) => { const s = use[q]; return [P(k, s.e, s.top - .3, C.stone, s.top / 3), P(k, s.e, s.g - .5, C.stone, s.g / 3)]; }), u.map(v => v / 4));
          wall.loft(idx.map((k, q) => { const s = use[q]; return [P(k, s.W - .14, s.top - .3, C.cope, 0), P(k, s.W - .14, s.top, C.cope, .1), P(k, s.e + .14, s.top, C.cope, .3), P(k, s.e + .14, s.top - .3, C.cope, .4), P(k, s.W - .14, s.top - .3, C.cope, 0)]; }), u.map(v => v / 4));
          flat.loft(idx.map((k, q) => { const s = use[q], y = surf(T, Q[k].x + X[k].nx * (s.e + 1.5), Q[k].z + X[k].nz * (s.e + 1.5)); return [P(k, s.e, s.g + .07, C.pave), P(k, s.e + 1.5, y + .07, C.pave)]; }), u);
          idx.forEach((k, q) => { const s = use[q]; if (!s.low && (s.g - s.yb > 3.2 || s.yb - s.g > 2.2)) posts.push([Q[k].x + X[k].nx * (s.W + .35), s.top, Q[k].z + X[k].nz * (s.W + .35)]); }); let r = []; const rail = () => { for (const y of [.55, 1.05]) wall.loft(r.map(([k, s]) => [P(k, s.W + .3, s.top + y, C.ditch), P(k, s.W + .4, s.top + y, C.ditch), P(k, s.W + .35, s.top + y + .09, C.ditch), P(k, s.W + .3, s.top + y, C.ditch)]), r.map(([k]) => us[k])); r = []; }; idx.forEach((k, q) => { const s = use[q]; if (!s.low && (s.g - s.yb > 3.2 || s.yb - s.g > 2.2)) r.push([k, s]); else if (r.length) rail(); }); if (r.length > 1) rail();
        } else soil.loft(idx.map((k, q) => {
          const s = use[q], K = [.3, .62, .9], bump = (t) => { const o = s.f1 + (s.e - s.f1) * t; return Math.sin(us[k] * .37 + t * 9 + sd) * .14 * Math.min(1, Math.abs(s.ys - s.yb) / 2.5); }, d = Math.abs(s.ys - s.yb), g = s.trim ? s.ys : s.cut ? s.g + .06 : s.g - .1, gr = Math.min(1, d / 2);
          return [P(k, 0, s.yb, C.gravel), P(k, s.f, s.yb, C.gravel), P(k, s.f + .55, s.yb - (s.cut ? .32 : .05), s.cut ? C.ditch : C.gravel), P(k, s.f1, s.yb + (s.cut ? .04 : -.02), mix(C.gravel, lo, .7)), ...K.map((t, m) => P(k, s.f1 + (s.e - s.f1) * t, s.yb + (s.ys - s.yb) * t + bump(t), mix(lo, hi, mtn ? m / 2 : .45 + m * .27))), P(k, s.e, s.ys, hi), P(k, s.e, g, s.trim ? lo : T.winter ? hi : mtn ? C.alp : C.edge), s.trim ? P(k, s.e, s.ys - 8, lo) : P(k, s.e + 1.1, s.cut ? s.out + .05 : s.out - .5, T.winter ? hi : mtn ? C.alp : C.edge)];
        }), u);
        // one kind of edge ends and the other begins: close the step between them
        if (i < N) { const w = X[a].wl ? use[use.length - 1] : X[b], s = X[a].wl ? X[b] : use[use.length - 1], p = Q[b], at = (o) => surf(T, p.x + s.nx * o, p.z + s.nz * o); if (!s.wl && w.wl) face(wall, p, s, w.W, Math.max(w.e, s.e + .2), (o) => Math.min(s.prof(o), at(o)) - .3, (o) => Math.max(s.prof(o), at(o)) + (s.cut ? .5 : 0), C.stone); }
        a = i;
      }
      // open the land
      const O = X.map(s => s.hole), quad = (k, m, ea, eb, xa = 0, xb = 0) => { const V = (k, o, d, e, x) => { mp.push(Q[k].x + X[k].nx * o + Math.cos(Q[k].th) * x, 0, Q[k].z + X[k].nz * o + Math.sin(Q[k].th) * x); md.push(d, e); }, q = [[k, -.6, O[k] + .6, ea, xa], [k, O[k] + 8, -8, ea, xa], [m, -.6, O[m] + .6, eb, xb], [m, -.6, O[m] + .6, eb, xb], [k, O[k] + 8, -8, ea, xa], [m, O[m] + 8, -8, eb, xb]]; for (const v of q) V(...v); };
      const cA = A !== 'join', cB = B !== 'join', L = us[N - 1] - us[0]; for (let k = 1; k < N; k++) quad(k - 1, k, cA ? Math.min(8, us[k - 1] - us[0]) : 8, cA ? Math.min(8, us[k] - us[0]) : 8); const from = md.length - (N - 1) * 12; if (cB) for (let k = 1; k < N; k++) { const b = from + (k - 1) * 12, ra = us[N - 1] - us[k - 1], rb = us[N - 1] - us[k]; for (const [i, r] of [[0, ra], [1, ra], [2, rb], [3, rb], [4, ra], [5, rb]]) md[b + i * 2 + 1] = Math.min(md[b + i * 2 + 1], r); }
      if (cA) quad(0, 0, -8, 0, -8, 0); if (cB) quad(N - 1, N - 1, 0, -8, 0, 8);
      // the ends: a stone abutment under a bridge, an earth face where the track simply stops
      for (const [k, kind] of [[0, A], [N - 1, B]]) { const p = Q[k], s = X[k], at = (o) => surf(T, p.x + s.nx * o, p.z + s.nz * o); if (kind === 'bridge') { face(wall, p, s, 0, s.wl ? s.e : s.e + .3, (o) => Math.min(at(o) - .6, s.prof(o)), (o) => (s.wl && o >= s.W ? s.top - .3 : o < 2.9 + (p.h || 0) ? p.y - .4 : s.prof(o) + .12), C.stone); } else if (kind === 'free') face(soil, p, s, 0, s.e + .2, (o) => Math.min(at(o), s.prof(o)) - .3, (o) => Math.max(at(o), s.prof(o)), lo); }
      X.forEach((s, k) => { const E = s.e + 1.6, q = this.sec.get(S[k]) || {}; q[sd] = s; this.sec.set(S[k], q); for (let o = 0; o <= E; o += 2.5) mark(Q[k].x + s.nx * o, Q[k].z + s.nz * o); mark(Q[k].x + s.nx * E, Q[k].z + s.nz * E); });
    }
  }
  // ---- streets across the line ----
  street(c, { soil, wall, flat, kit, mark }) {
    if (c.kind === 'under') return; const T = this.t, u = Math.cos(c.th), v = Math.sin(c.th), X = (o, w) => c.x + u * o - v * w, Z = (o, w) => c.z + v * o + u * w, at = (o, w = 0) => surf(T, X(o, w), Z(o, w)), p = { ...c, th: c.tr, h: c.h || 0 }, e = Math.max(...[1, -1].map(s => sideOf(T, { ...p }, s).e)), W = c.hw, lean = Math.sqrt(1 - c.ang ** 2) / c.ang * W, E = (e + .4) / c.ang + lean * .5;
    const deck = (y, L, skirt, col = C.stone) => { const n = Math.ceil(L * 2 / 1.5), rows = [], us = []; for (let i = 0; i <= n; i++) { const o = -L + 2 * L * i / n; us.push(o / 4); rows.push([-W - .7, -W, W, W + .7].map(w => [X(o, w), Math.max(y(o, w), Math.abs(o) > E ? at(o, w) + .1 : -99), Z(o, w)])); }
      flat.loft(rows.map(r => [[...r[0], C.kerb], [...r[1], C.kerb], [...r[1], C.tar], [...r[2], C.tar], [...r[2], C.kerb], [...r[3], C.kerb]]), us); for (const [k, s] of [[0, -1], [3, 1]]) wall.loft(rows.map((r, i) => { const o = -L + 2 * L * i / n; return [[...r[k], col, r[k][1] / 3], [r[k][0], skirt(o, r[k][1], at(o, s * (W + .7))), r[k][2], col, 0]]; }), us);
      for (let i = 0; i < n; i += 2) { const o = -L + 2 * L * i / n, q = [-.14, .14].flatMap(w => [o, o + 1.7].map(a => flat.v(X(a, w), Math.max(y(a, w), Math.abs(a) > E ? at(a, w) + .1 : -99) + .05, Z(a, w), C.line))); flat.quad(q[0], q[1], q[2], q[3]); } for (let o = -L; o <= L; o += 2) for (const w of [-W, 0, W]) mark(X(o, w), Z(o, w)); };
    const ct = Math.cos(c.tr), st = Math.sin(c.tr), ends = [1, -1].map(s => at(s * (E + .5)));
    if (c.kind === 'level') {
      const B = (EARTH.bed + p.h + .6) / c.ang + lean * .6, R = Math.max(5, Math.abs(c.y - (ends[0] + ends[1]) / 2) * 5 + 3), L = Math.max(B + R, E + 1), rail = (o, w) => c.y - .05 + c.g * ((X(o, w) - c.x) * ct + (Z(o, w) - c.z) * st); deck((o, w) => { const a = Math.abs(o); if (a <= B) return rail(o, w); const k = clamp((a - B) / (L - B), 0, 1), s = k * k * (3 - 2 * k); return lerp(rail(Math.sign(o) * B, w), at(o, w) + .1, s); }, L, (o, y, g) => Math.min(y, g) - .8, C.kerb);
      for (const s of [1, -1]) { const o = s * (B + 1.4), w = s * (W + 1.3), y = Math.max(at(o, w), c.y - 1.5); kit.at(X(o, w), y, Z(o, w), k => { k.box('matte', '#8b8375', 1, .8, 1, 0, .2, 0); k.cy('iron', '#e9e6dc', .13, 4.4, 0, 2.4, 0, 8); for (const r of [.7, -.7]) k.box('paint', '#efece2', .09, .3, 2.6, 0, 4.2, 0, r); for (const z of [-.45, .45]) k.cz('iron', '#15181a', .34, .16, .02, 3.1, z, 10); for (const z of [-.45, .45]) k.box('glow', '#ff5a3c', .2, .34, .34, s * .14, 3.1, z); for (let i = 0; i < 7; i++) k.box('paint', i % 2 ? '#efece2' : '#c2382a', .16, .95, .3, 0, 1.5 + i * .95, -s * .3); }, 0, -c.th, 0); }
    } else if (c.kind === 'over') {
      const y0 = c.y + 6.7, L0 = E + .8, rise = Math.max(0, y0 - Math.min(...ends)), L = L0 + Math.max(4, rise * 4.5), top = (o) => Math.max(y0, lerp(ends[1], ends[0], clamp((o / L0 + 1) / 2, 0, 1)) + .15); deck((o, w) => { const a = Math.abs(o); if (a <= L0) return top(o); const k = clamp((a - L0) / (L - L0), 0, 1), s = k * k * (3 - 2 * k); return lerp(top(Math.sign(o) * L0), at(o, w) + .1, s); }, L, (o, y, g) => Math.abs(o) < E - 1.2 ? y - 1.1 : g - 1);
      for (const s of [1, -1]) { const w = s * (W + .7), rows = [], us = []; for (let i = 0; i <= 14; i++) { const o = -L0 - 1.5 + (2 * L0 + 3) * i / 14, y = top(o), q = (a, b, col) => [X(o, w + a), y + b, Z(o, w + a), col, b / 3]; us.push(o / 4); rows.push([q(-.28, -1.1, C.stone), q(-.28, 1.15, C.stone), q(-.4, 1.15, C.cope), q(-.4, 1.45, C.cope), q(.4, 1.45, C.cope), q(.4, 1.15, C.cope), q(.28, 1.15, C.stone), q(.28, -1.1, C.stone)]); } wall.loft(rows, us); }
      const under = []; for (const o of [-E - 1, E + 1]) under.push([-W - .9, W + .9].map(w => [X(o, w), top(o) - 1.05, Z(o, w), C.ditch])); flat.loft(under, [0, 1]);
      for (const s of [1, -1]) { const o = s * Math.max((EARTH.bed + p.h + .9) / c.ang + lean * .4, E - 2.2), g = [-W - .7, W + .7].map(w => [[X(o, w), c.y - 1.2, Z(o, w), C.stone, 0], [X(o, w), top(o) - 1, Z(o, w), C.stone, 2.6]]); wall.loft(g, [0, W / 2]); }
    } else for (const s of [1, -1]) { const o = s * (E + 1.3); for (let i = 0, n = Math.max(3, Math.round(W * 2 / 2.4)); i < n; i++) { const w = -W + (i + .5) * 2 * W / n, y = at(o, w); kit.at(X(o, w), y, Z(o, w), k => { k.box('matte', '#b9b5aa', .7, 1.1, 2 * W / n - .2, 0, .5, 0); for (let q = 0; q < 3; q++) k.box('paint', q % 2 ? '#efece2' : '#c2382a', .76, .42, (2 * W / n - .3) / 3, 0, .78, ((q - 1) * (2 * W / n - .3)) / 3); }, 0, -c.th, 0); } for (let a = 0; a < 5; a++) for (const w of [-W * .6, W * .6]) mark(X(o + s * a, w), Z(o + s * a, w)); }
  }
  covers(x, z) { return this.zone.has(Math.floor(z / 4) * 4096 + Math.floor(x / 4)); }
  dispose() { this.mask.dispose(); }
}
