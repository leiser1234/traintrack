import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TRACKS, STOP } from '../core/config.js'; import { GROUND, BRIDGE, TUNNEL } from '../core/track.js'; import { smooth, clamp } from '../core/noise.js';
import { buildRails, disposeRails } from './rails.js'; import { buildStop } from './stops.js'; import { TrainModel } from './train.js'; import { FLEET, typeOf } from '../core/fleet.js'; import { canvasTex } from './kit.js';

// Draws a whole network: one, two or three tracks per stretch, station platforms, junction caverns,
// map lines that show through the ground, name boards, and every train.
const LAY = [null, [0], [-2.2, 2.2], [-4.4, 0, 4.4], [-6.6, -2.2, 2.2, 6.6]], TAPER = 34;
const LOOK = { local: { orange: 'amber' }, speed: { red: 'ember', blue: 'arctic', green: 'mint', orange: 'night' }, pacific: { red: 'maroon', orange: 'maroon' }, consolidation: { red: 'black', blue: 'black', green: 'black', orange: 'black' }, diesel: { red: 'orange' } };
const CMAP = { [GROUND]: '#f7e6b4', [BRIDGE]: '#8fd3ff', [TUNNEL]: '#e79a5c' };
// Melt all plain meshes that share a material into one, so a long line costs a handful of draw calls.
function squash(g) {
  g.updateMatrixWorld(true); const by = new Map(), gone = []; g.traverse(o => { if (!o.isMesh || o.isInstancedMesh || Array.isArray(o.material) || o.renderOrder) return; const a = Object.keys(o.geometry.attributes).sort().join(), k = o.material.uuid + a + o.castShadow; let l = by.get(k); if (!l) by.set(k, l = []); l.push(o); });
  for (const l of by.values()) { if (l.length < 2) continue; const G = l.map(o => { const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); q.morphAttributes = {}; return q.applyMatrix4(o.matrixWorld); }), m = mergeGeometries(G); if (!m) continue; const q = new THREE.Mesh(m, l[0].material); q.castShadow = l[0].castShadow; q.receiveShadow = l[0].receiveShadow; for (const x of G) x.dispose(); for (const o of l) gone.push(o); g.add(q); }
  for (const o of gone) { o.parent.remove(o); if (!o.geometry.userData.shared) o.geometry.dispose(); } return g;
}

export class NetView {
  constructor(world, net) { this.w = world; this.net = net; this.made = new Map(); this.group = new THREE.Group(); this.over = new THREE.Group(); this.tags = new THREE.Group(); this.cars = new THREE.Group(); world.scene.add(this.group, this.over, this.tags, this.cars); this.uw = { value: 2 }; this.pool = []; this.live = new Map(); this.boxes(); }
  // ---- track ----
  strands(e) {                                                  // the centre line of every track on this edge, with the switches where the number changes
    const out = [], S = e.S, P = (i, o, t) => { const q = S[i]; return { ...q, h: 0, at: q.d, x: q.x - Math.sin(q.th) * o, z: q.z + Math.cos(q.th) * o }; };
    for (const r of e.runs) {
      const L = Math.min(TAPER, (r.d1 - r.d0) / 2), own = LAY[r.n], pairs = (M) => { if (M === r.n) return own.map((o, i) => [o, i]); const l = []; for (const m of LAY[M]) { let b = 1e9; for (const o of own) b = Math.min(b, Math.abs(o - m)); own.forEach((o, i) => { if (Math.abs(Math.abs(o - m) - b) < .01) l.push([m, i]); }); } own.forEach((o, i) => { if (!l.some(q => q[1] === i)) l.push([o, i]); }); return l; }, A = pairs(r.M0), B = pairs(r.M1), off = (i, a, b, d) => d - r.d0 < L ? a + (own[i] - a) * smooth(0, 1, (d - r.d0) / L) : r.d1 - d < L ? b + (own[i] - b) * smooth(0, 1, (r.d1 - d) / L) : own[i];
      own.forEach((o, i) => { const a = A.find(q => q[1] === i)[0], b = B.find(q => q[1] === i)[0], l = []; for (let k = r.i0; k <= r.i1; k++) l.push(P(k, off(i, a, b, S[k].d))); out.push(l); });
      for (const [list, end] of [[A, 0], [B, 1]]) { const seen = new Set(); for (const [m, i] of list) { if (!seen.has(i)) { seen.add(i); continue; } const l = []; for (let k = r.i0; k <= r.i1; k++) if (end ? r.d1 - S[k].d <= L + 4 : S[k].d - r.d0 <= L + 4) l.push(P(k, off(i, end ? own[i] : m, end ? m : own[i], S[k].d))); if (l.length > 1) out.push(l); } }
    } return out;
  }
  wide(e) {                                                     // the same edge with its half width at every sample
    const w = (d) => { const r = e.runs.find(q => d <= q.d1 + 1e-6) || e.runs[e.runs.length - 1], L = Math.min(TAPER, (r.d1 - r.d0) / 2), h = TRACKS.half(r.n), a = TRACKS.half(r.M0), b = TRACKS.half(r.M1); return d - r.d0 < L ? a + (h - a) * smooth(0, 1, (d - r.d0) / L) : r.d1 - d < L ? b + (h - b) * smooth(0, 1, (r.d1 - d) / L) : h; };
    return e.S.map(q => ({ ...q, h: w(q.d) }));
  }
  // Where two tunnels part, one wide cavern is dug for both, up to the point where each has a bore of its own.
  cavern(e, S) {
    const walls = []; for (const [n, side, start] of [[e.a.node, e.a.side, true], [e.b.node, e.b.side, false]]) {
      const l = n.out[side], ap = n.apart[side]; if (l.length < 2 || !ap) continue; const near = S.filter(q => (start ? q.d : e.len - q.d) <= ap); if (!near.every(q => q.w === TUNNEL)) continue; const under = l.filter(([o, d]) => (d > 0 ? o.S[0] : o.S[o.S.length - 1]).w === TUNNEL); if (under.length < 2) continue;
      if (under[0][0] !== e) { for (const q of near) q.skip = true; continue; } const grow = (q, d) => { let m = q.h; for (const [o, od] of under) if (o !== e) { let b = null, bd = 1e9; for (const p of o.S) { const u = Math.abs((od > 0 ? p.d : o.len - p.d) - d); if (u < bd) { bd = u; b = p; } } m = Math.max(m, Math.abs(-(b.x - q.x) * Math.sin(q.th) + (b.z - q.z) * Math.cos(q.th)) + TRACKS.half(o.runs[od > 0 ? 0 : o.runs.length - 1].n)); } return m; };
      for (const q of near) q.hl = grow(q, start ? q.d : e.len - q.d); const last = start ? near[near.length - 1] : near[0]; if (last) walls.push({ q: last, dir: start ? 1 : -1, W: last.hl, holes: under.map(([o, od]) => { const p = o.S.reduce((a, b) => Math.abs((od > 0 ? b.d : o.len - b.d) - ap) < Math.abs((od > 0 ? a.d : o.len - a.d) - ap) ? b : a); return [-(p.x - last.x) * Math.sin(last.th) + (p.z - last.z) * Math.cos(last.th), p.y - last.y, TRACKS.half(o.runs[od > 0 ? 0 : o.runs.length - 1].n)]; }) });
    } return walls;
  }
  // Every edge is cut into slices of a few hundred units. A slice is built when the camera comes near, and only rebuilt when it changed.
  sync() {
    const g = this.net.graph(), all = [], T = this.w.terrain, want = this.want = new Map(); for (const e of g.edges) {
      const st = e.st !== undefined ? this.net.stations[e.st] : null; if (st && !st.yard && !this.net.busyStation(e.st) && (this.net.level[e.st] === null || st.gate)) continue;
      const S = this.wide(e), walls = this.cavern(e, S), lanes = this.strands(e), n = S.length, open = (a) => a.node.out[-a.side]?.some(([o, d]) => (d > 0 ? o.S[0] : o.S[o.S.length - 1]).w === TUNNEL) || a.node.out[a.side].length > 1, blind = (a) => !a.node.out[-a.side]?.length && a.node.out[a.side].length === 1, hall = st && !st.gate && this.net.kind(e.st) === TUNNEL; all.push(...S, { x: -999, z: -999, w: 9 });
      const same = (i) => S[i - 1].w === S[i].w && S[i + 1].w === S[i].w && !S[i].skip === !S[i + 1].skip && !S[i].hl === !S[i + 1].hl && !S[i].skip === !S[i - 1].skip && !S[i].hl === !S[i - 1].hl; for (let i0 = 0; i0 < n - 1;) {
        let i1 = st || n - i0 < 150 ? n - 1 : i0 + 110; while (i1 < n - 1 && !same(i1)) i1++; if (n - i1 < 20) i1 = n - 1; const a = i0, b = i1, A = a > 0, B = b < n - 1, oA = A || open(e.a), oB = B || open(e.b), bA = !A && blind(e.a), bB = !B && blind(e.b); let h = (oA ? 1 : 0) + (oB ? 2 : 0) + (bA ? 4 : 0) + (bB ? 8 : 0) + (hall ? 16 : 0) + b - a; const mix = (v) => { h = Math.imul(h ^ (Math.round(v * 64) | 0), 16777619) ^ (h >>> 13); }; for (let i = a; i <= b; i++) { const q = S[i]; mix(q.x); mix(q.y); mix(q.z); mix(q.w * 3 + (q.wl ? 1 : 0) + (q.skip ? 7 : 0)); mix(q.h); if (q.hl) mix(q.hl); }
        const d0 = S[a].d, d1 = S[b].d, W = walls.filter(w => w.q.d >= d0 && w.q.d <= d1), L = lanes.map(l => l.filter(p => p.at >= d0 - .01 && p.at <= d1 + .01)).filter(l => l.length > 1); mix(L.length + W.length * 9); for (const l of L) { mix(l[0].x); mix(l[0].z); mix(l[l.length - 1].x); mix(l[l.length - 1].z); } const m = S[(a + b) >> 1], key = `${a}|${m.x.toFixed(1)}|${m.z.toFixed(1)}|${h}`;
        want.set(key, { x: m.x, z: m.z, R: (d1 - d0) / 2, make: () => { const o = new THREE.Group(); o.add(buildRails(S.slice(a, b + 1), { metro: true, mountain: false, halls: hall ? [[-1, e.len + 1]] : [], land: T, lanes: L.map(l => l.map(p => ({ ...p, at: p.at - d0 }))), openA: oA, openB: oB, blindA: bA, blindB: bB, walls: W })); if (st && !st.yard && !st.gate) { const c = e.len / 2; o.add(buildStop(this.path(S), { d: c, from: c - STOP.length / 2, to: c + STOP.length / 2, w: S[0].w }, st.name, st.house ? 30 : st.city ? -17 : -15)); } return squash(o); } }); i0 = i1;
      }
    }
    const keep = []; for (const s of this.net.stations) if (!s.yard) { const p = this.net.port(s.i, 'b'); for (let d = 0; d <= s.len; d += 10) keep.push({ x: p.x - Math.cos(p.th) * d, z: p.z - Math.sin(p.th) * d, h: s.gate ? 0 : 8 }); }
    for (const [k, m] of this.made) if (!want.has(k)) { this.group.remove(m); disposeRails(m); this.made.delete(k); }
    this.w.ground.carve(all, this.net.lines.flatMap(l => l.pieces.flatMap(p => (p.streets || []).map(c => ({ ...c, h: TRACKS.half(p.n) }))))); this.w.scenery.clear(keep, this.net.razed()); this.lines(g); if (this.cam) this.near(this.cam, true);
  }
  // Build what the camera can see, let go of what it left behind.
  near(c, all) {
    this.cam = { x: c.x, y: c.y, z: c.z }; if (!this.want) return; const m = (q) => Math.max(0, Math.hypot(q.x - c.x, q.z - c.z) - q.R) + Math.max(0, c.y - 150) * .5, t0 = performance.now(), todo = []; for (const [k, q] of this.want) { const d = m(q), had = this.made.get(k); if (had) { if (d > 2000) { this.group.remove(had); disposeRails(had); this.made.delete(k); } } else if (d < 1500) todo.push([d, k, q]); }
    todo.sort((a, b) => a[0] - b[0]); for (const [, k, q] of todo) { const o = q.make(); this.made.set(k, o); this.group.add(o); if (!all && performance.now() - t0 > 5) break; }
  }
  path(S) { return { pts: S.map(q => ({ ...q, s: q.d })), from: 0, len: S[S.length - 1].d, at(s, o = {}) { s = clamp(s, 0, this.len); let i = 0; while (i < S.length - 2 && S[i + 1].d < s) i++; const a = S[i], b = S[i + 1], t = clamp((s - a.d) / (b.d - a.d || 1), 0, 1); for (const k of ['x', 'y', 'z', 'th', 'h', 'g']) o[k] = a[k] + (b[k] - a[k]) * t; o.w = a.w; o.k = a.k; o.s = s; return o; } }; }
  // ---- map lines: always the same width on screen, and visible through hills and streets ----
  lines(g) {
    for (const o of [...this.over.children]) { this.over.remove(o); o.geometry.dispose(); } const pos = [], side = [], col = [], c = new THREE.Color(); const add = (S, tint) => { for (let i = 1; i < S.length; i++) { const a = S[i - 1], b = S[i]; c.set(tint || CMAP[b.w] || CMAP[0]); for (const [q, s] of [[a, -1], [a, 1], [b, -1], [b, -1], [a, 1], [b, 1]]) { pos.push(q.x, q.y + 1, q.z); side.push(-Math.sin(q.th) * s, Math.cos(q.th) * s); col.push(c.r, c.g, c.b); } } };
    for (const e of g.edges) if (e.st === undefined || this.net.busyStation(e.st)) add(e.S); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 2)); q.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    this.lm ||= new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, uniforms: { uW: this.uw, uA: { value: .6 } }, vertexShader: 'attribute vec2 aSide; attribute vec3 color; varying vec3 vC; uniform float uW; void main(){ vC = color; vec3 p = position; p.xz += aSide * uW; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }', fragmentShader: 'varying vec3 vC; uniform float uA; void main(){ gl_FragColor = vec4(vC, uA); }' }); const m = new THREE.Mesh(q, this.lm); m.renderOrder = 10; m.frustumCulled = false; if (pos.length) this.over.add(m);
  }
  // ---- boards and handles ----
  board(name, sub, color, on) { return canvasTex(512, 150, (x, w, h) => { x.fillStyle = on ? 'rgba(11,36,29,.95)' : 'rgba(11,36,29,.82)'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 28); x.fill(); x.lineWidth = 7; x.strokeStyle = color; x.stroke(); x.fillStyle = '#f3ead6'; x.textAlign = 'center'; x.textBaseline = 'middle'; let s = 66; x.font = `700 ${s}px "Barlow Condensed"`; while (x.measureText(name).width > w - 50) x.font = `700 ${--s}px "Barlow Condensed"`; x.fillText(name, w / 2, sub ? 54 : h / 2 + 3); if (sub) { x.fillStyle = color; x.font = '600 38px "Barlow Condensed"'; x.fillText(sub, w / 2, 110); } }); }
  signs(need) {                                                 // name boards. need: station number -> { sub, color }
    for (const o of [...this.tags.children]) { this.tags.remove(o); if (!o.userData.keep) o.material.dispose(); } this.bt ||= new Map(); this.net.stations.forEach((s, i) => { const n = need.get(i); if (!n) return; const k = s.name + (s.side || '') + n.sub + n.color; let t = this.bt.get(k); if (!t) this.bt.set(k, t = this.board(s.name, n.sub || s.side || '', n.color)); const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, sizeAttenuation: false, depthTest: false, fog: false })); const q = s.gate ? .72 : 1; o.userData.q = q; o.scale.set(.135 * q, .0395 * q, 1); o.center.set(.5, -1.5); o.position.set(s.x - (s.yard ? Math.cos(s.th) * 90 : 0), Math.max(s.y, this.net.yOf(i)) + 6, s.z - (s.yard ? Math.sin(s.th) * 90 : 0)); o.renderOrder = 16; o.userData.board = 1; o.userData.st = s; this.tags.add(o); });
  }
  dots(list, tex) { for (const p of list) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex[p.tex] || tex.mark, sizeAttenuation: false, depthTest: false, fog: false })); m.position.set(p.x, p.y + .6, p.z); m.scale.setScalar(p.size || .017); m.renderOrder = 18; m.userData.minor = p.t === 'joint' && !p.held; this.tags.add(m); } }
  // ---- trains ----
  boxes() { const n = 900, g = new THREE.BoxGeometry(1, 1, 1), m = this.bx = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: .6 }), n); m.count = 0; m.frustumCulled = false; m.castShadow = true; m.setColorAt(0, new THREE.Color('#fff')); this.cars.add(m); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(600), 3)); geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(600), 3)); geo.setDrawRange(0, 0); const pts = this.pt = new THREE.Points(geo, new THREE.PointsMaterial({ size: 15, sizeAttenuation: false, vertexColors: true, depthTest: false, transparent: true, fog: false, map: canvasTex(64, 64, (x) => { x.fillStyle = '#0b241d'; x.beginPath(); x.arc(32, 32, 31, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(32, 32, 23, 0, 7); x.fill(); }) })); pts.frustumCulled = false; pts.renderOrder = 17; this.cars.add(pts); }
  model(q) { const s = q.sv, F = FLEET[typeOf(s)], k = `${s.livery}${typeOf(s)}${s.cars}`; const i = this.pool.findIndex(m => m.key === k); if (i >= 0) return this.pool.splice(i, 1)[0]; const c = F.make(s.cars), m = new TrainModel(F.model, { ...c, livery: LOOK[c.engine || F.model]?.[s.livery] || s.livery }); m.key = k; return m; }
  trains(sim, cam, follow, far) {
    const M = this.tm ||= new THREE.Matrix4(), Q = this.tq ||= new THREE.Quaternion(), E = this.te ||= new THREE.Euler(), P = this.tp ||= new THREE.Vector3(), S = this.ts ||= new THREE.Vector3(), C = this.tc ||= new THREE.Color(), o = {}; let n = 0, k = 0; const now = new Set(), gp = this.pt.geometry.attributes.position, gc = this.pt.geometry.attributes.color;
    for (const q of sim ? sim.trains : []) {
      const s = q.run.s, c = q.way.at(s - q.len / 2, o), d = Math.hypot(c.x - cam.x, c.y - cam.y, c.z - cam.z), had = this.live.get(q); C.set(q.sv.color); if (k < 199) { gp.setXYZ(k, c.x, c.y + 4, c.z); gc.setXYZ(k, C.r, C.g, C.b); k++; }
      if (q === follow || d < (had ? 560 : 480)) { let m = had; if (!m) { m = this.model(q); this.live.set(q, m); this.group.parent.add(m.group); } m.onPath(q.way, s, s); if (m.doors) { const open = q.run.waiting > 6 || q.run.state === 'arrived' ? 1 : 0; m.dk = (m.dk || 0) + clamp(open - (m.dk || 0), -.05, .05); m.doors(m.dk); } now.add(q); continue; }
      for (const u of q.run.spec.v) { if (n >= 900) break; const p = q.way.at(s - u.off - u.len / 2, o); M.compose(P.set(p.x, p.y + 1.95, p.z), Q.setFromEuler(E.set(0, -p.th, Math.atan(p.g), 'YZX')), S.set(u.len - .8, 2.9, 2.5)); this.bx.setMatrixAt(n, M); this.bx.setColorAt(n, C); n++; }
    }
    for (const [q, m] of this.live) if (!now.has(q)) { this.live.delete(q); m.group.parent?.remove(m.group); m.dk = 0; if (this.pool.length < 10) this.pool.push(m); }
    this.bx.count = n; this.bx.instanceMatrix.needsUpdate = true; if (this.bx.instanceColor) this.bx.instanceColor.needsUpdate = true; this.pt.geometry.setDrawRange(0, k); gp.needsUpdate = gc.needsUpdate = true; this.pt.visible = far && this.over.visible;
  }
  frame(dist, build, close, cab) {
    this.over.visible = this.pt.visible = !cab; close ||= cab;                          // in the cab there is no map: no lines, no dots, no boards
    const f = clamp(2600 / dist, .5, 1); this.tags.visible = !close; for (const o of this.tags.children) { if (o.userData.board) { const q = o.userData.q * f; o.scale.set(.135 * q, .0395 * q, 1); if (o.userData.q < 1) o.visible = dist < 7000; } else if (o.userData.minor) o.visible = dist < 2300; } this.uw.value = Math.max(.7, dist * .0034); if (this.lm) this.lm.uniforms.uA.value = clamp((dist - 240) / 700, build ? .2 : 0, .75); }
  dispose() { for (const m of this.live.values()) m.group.parent?.remove(m.group); this.live.clear(); }
}
