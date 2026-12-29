import * as THREE from 'three';
import { rng } from '../core/noise.js';
import { Kit } from './kit.js';
import { houseGeo } from './scenery.js'; import { WINTER, wearAll } from './winter.js';

// Draws what src/core/city.js laid out. All walls share one material: windows, shopfronts and cornices are
// worked out per pixel from the real size of each box, so thousands of buildings cost a few draw calls.
export const facade = new THREE.MeshStandardMaterial({ roughness: .9, metalness: 0 });
facade.userData.worn = true;                             // knows about winter itself
facade.onBeforeCompile = (s) => {
  s.uniforms.uSnow = WINTER.k;
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aLook; varying vec3 vL; flat varying vec3 vSz; flat varying vec3 vNo; flat varying vec3 vLook;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSz = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vL = position * vSz; vNo = normal; vLook = aLook;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL; flat varying vec3 vSz; flat varying vec3 vNo; flat varying vec3 vLook; uniform float uSnow; float gWin; float gLit; float h1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); }')
    .replace('#include <color_fragment>', `#include <color_fragment>
      gWin = 0.; gLit = 0.; float kind = vLook.x, seed = vLook.y; vec3 wall = diffuseColor.rgb;
      if (vNo.y > .5) { float e = min(vSz.x * .5 - abs(vL.x), vSz.z * .5 - abs(vL.z)); wall = mix(wall * .75, mix(vec3(.2), vec3(.33,.32,.3), h1(vec2(seed, 3.))), smoothstep(.35, .5, e)); wall = mix(wall, vec3(.80,.86,.95), uSnow * .9); }
      else if (kind < 3.5) {
        bool sideX = abs(vNo.x) > .5; float wide = sideX ? vSz.z : vSz.x, x = (sideX ? vL.z : vL.x) + wide * .5, y = vL.y - vLook.z;       // vLook.z = height of the ground line
        float fh = kind > 1.5 ? 3.3 : 2.9, bay = kind > 1.5 ? 2.2 + h1(vec2(seed, 1.)) * 1.2 : 2.1, n = max(1., floor(wide / bay)), fx = x / wide * n, fy = y / fh; vec2 id = floor(vec2(fx, fy)), f = fract(vec2(fx, fy)), w = fwidth(vec2(fx, fy)) * .8 + .01;
        float gl = kind > 1.5 ? h1(vec2(seed, 2.)) : 0.; vec2 m = gl > .55 ? vec2(.06, .1) : vec2(.24, .24);                                  // glass towers have wide windows
        float win = smoothstep(m.x - w.x, m.x + w.x, f.x) * smoothstep(m.x - w.x, m.x + w.x, 1. - f.x) * smoothstep(m.y - w.y, m.y + w.y, f.y) * smoothstep(m.y - w.y, m.y + w.y, 1. - f.y), top = vSz.y - vLook.z;
        win *= step(0., y) * step(fh * (id.y + 1.), top - .4); float r = h1(id + seed * 17.); vec3 glass = mix(vec3(.05,.075,.095), vec3(.13,.18,.22), r);
        if (kind < 2.5 && kind > .5 && y < fh && y > 0.) { float sw = 3.8, sx = fract(x / sw), sid = floor(x / sw); win = smoothstep(.07, .1, sx) * smoothstep(.07, .1, 1. - sx) * step(.35, y) * step(y, 2.); float aw = step(2., y) * step(y, 2.5); vec3 ac = mix(vec3(.5,.12,.08), vec3(.08,.27,.2), step(.5, h1(vec2(sid, seed)))); wall = mix(wall * .8, mix(ac, vec3(.75,.7,.6), step(.5, fract(x * 1.3)) * step(.6, h1(vec2(seed, sid + 9.)))), aw); }
        wall *= .93 + .1 * h1(vec2(floor(y * 2.), seed)); wall = mix(wall, wall * 1.22, step(top - .55, y)); wall *= mix(.72, 1., smoothstep(0., 1.5, y));
        gWin = win; gLit = win * step(mix(.88, .38, uSnow), h1(id * 1.7 + seed)) * mix(.5, 2.6, uSnow); wall = mix(wall, glass, win);
      }
      diffuseColor.rgb = wall;`)
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .16, gWin);')
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1., .72, .38) * gLit;');
};
const unit = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0);
const WALL = { row: ['#a5553d', '#8d4a38', '#b9785a', '#c7b391', '#7f5445', '#9c8f7c', '#b4634a'], block: ['#a9694f', '#cbb995', '#9a8f80', '#8d4d3b', '#d3c8b0', '#7d7f80'], tower: ['#b9b2a2', '#8b98a3', '#6d7c88', '#c9c0ac', '#5f6b74', '#a58f78'], shed: ['#7e8a8d', '#8c7461', '#6f8278', '#9a9488'] };
const KIND = { shed: 0, row: 1, block: 2, tower: 3, plain: 4 };
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(), COL = new THREE.Color(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

// Trees that belong to the town plan: a row down the middle of every boulevard, and two rows round each station square.
// square: only the trees of this one square
export function townTrees(t, r, square) {
  const p = t.plan, out = [], put = (x, z, s) => { if (x < 9 || z < 9 || x > t.W - 9 || z > t.D - 9) return; const y = t.at(x, z); if (y > 3.4) out.push([x, y, z, r() * 6.28, s * (.85 + r() * .3), r()]); };
  if (!square) for (const q of p.roads) if (q.kind === 'grid' && q.hw > 12) { const [[ax, az], [bx, bz]] = q.pts, l = Math.hypot(bx - ax, bz - az), th = Math.atan2(bz - az, bx - ax), c = Math.cos(th), s = Math.sin(th); for (let d = 6; d < l - 5; d += 11) { const x = ax + c * d, z = az + s * d, o = q.hw + 3; if ([-3, 3].some(e => p.road(x - s * o + c * e, z + c * o + s * e) > 0 || p.road(x + s * o + c * e, z - c * o + s * e) > 0)) continue; put(x, z, .62); } }
  for (const q of square ? [square] : p.spec.squares) { if (q.yard || q.plain) continue; const c = Math.cos(q.th), s = Math.sin(q.th), at = (u, v) => [q.x + c * u - s * v, q.z + s * u + c * v]; for (const e of [1, -1]) for (let v = -q.hv + 12; v < q.hv - 27; v += 9.5) for (const u of [q.hu - 13, q.hu - 25]) put(...at(u * e, v), .8); for (let u = -q.hu + 34; u < q.hu - 30; u += 9.5) put(...at(u, -q.hv + 12), .8); }
  return out;
}
// Shapes that every tile of a large map shares.
let PARTS, PLAIN, CAR; const shared = (l) => { for (const m of l) m.geometry.userData.shared = true; return l; };
const houseParts = () => PARTS ||= [0, 1, 2, 3, 4].map(i => shared(houseGeo(i).build().children.slice()));
const plainHouse = () => { if (PLAIN) return PLAIN; const k = new Kit(), s = new THREE.Shape(); k.box('matte', '#ffffff', 1, .56, 1, 0, .28, 0); s.moveTo(-.55, 0); s.lineTo(0, .42); s.lineTo(.55, 0); s.closePath(); k.extrude('matte', '#77615a', s, 1.08, -.54, .56, 0, 0, Math.PI / 2, 0); return PLAIN = shared(k.build().children.slice())[0]; };
export const carParts = () => { if (CAR) return CAR; const k = new Kit(); k.box('paint', '#ffffff', 2.5, .62, 1.15, 0, .55, 0); k.box('glass', '#1b2329', 1.35, .5, 1.02, -.1, 1.05, 0); for (const x of [-.8, .8]) k.cz('matte', '#151515', .27, 1.2, x, .27, 0, 9); return CAR = shared(k.build().children.slice()); };

export class City {
  // tile: only the buildings of one tile of a large map. far: only the tall ones, for the skyline.
  constructor(t, list = t.buildings, tile = null, far = false) {
    const g = this.group = new THREE.Group(); let r = rng(tile ? tile.k + 9 : t.seed * 5 + 9); this.t = t; this.size = tile ? 1e9 : 330; this.of = new Map(); this.gone = new Set(); const tiles = new Map(), houses = [[], [], [], [], []], tanks = [];
    const box = (b, w, y, h, d, col, look, dx = 0, dz = 0) => { const c = Math.cos(b.th), s = Math.sin(b.th), x = b.x + dx * c - dz * s, z = b.z + dx * s + dz * c, k = `${b.x / this.size | 0},${b.z / this.size | 0}`; let T = tiles.get(k); if (!T) tiles.set(k, T = []); T.push({ id: b.id, m: M.clone().compose(P.set(x, y, z), Q.setFromEuler(E.set(0, -b.th, 0)), S.set(w, h, d)), col, look }); };
    for (const b of list) {
      if (!b || b.kind === 'mark' || (tile && b.kind === 'road') || (far && (b.h < 15 || b.kind === 'house'))) continue; if (tile) r = rng(b.id); const w = b.hx * 2, d = b.hz * 2, y0 = b.lo - 1, base = b.y - y0, pick = (l) => l[Math.floor(b.tone * 997) % l.length];
      if (b.kind === 'house') { houses[Math.floor(b.tone * 5)].push(b); continue; } if (b.kind === 'road') { g.add(this.road(b)); continue; }
      const col = pick(WALL[b.kind]), look = [KIND[b.kind], b.tone * 60, base];
      if (b.kind === 'tower') {
        const a = .3 + r() * .2, q = .62 + r() * .18; box(b, w, y0, base + b.h * a, d, col, look); box(b, w * .84, y0, base + b.h * q, d * .84, col, look); box(b, w * .64, y0, base + b.h * .95, d * .64, col, look); box(b, w * .34, b.y + b.h * .95, b.h * .05 + 1, d * .34, '#6b6f72', [4, 0, 0]); if (r() > .55) box(b, .5, b.y + b.h, 10 + r() * 12, .5, '#9aa0a4', [4, 0, 0]);
      } else {
        box(b, w, y0, base + b.h, d, col, look); const top = b.y + b.h;
        for (let i = 0, n = b.kind === 'block' ? 3 : r() > .5 ? 1 : 0; i < n; i++) box(b, 1.2 + r() * 1.6, top, .8 + r() * .9, 1.2 + r() * 1.4, '#8f9496', [4, 0, 0], (r() - .5) * w * .7, (r() - .5) * d * .6); if (!far && b.kind === 'block' && r() > .45) tanks.push([b, (r() - .5) * w * .5, (r() - .5) * d * .5]);
      }
    }
    const note = (id, im, j, m) => { let l = this.of.get(id); if (!l) this.of.set(id, l = []); l.push([im, j, m]); };
    for (const T of tiles.values()) { const geo = unit.clone(), look = new Float32Array(T.length * 3), im = new THREE.InstancedMesh(geo, facade, T.length); T.forEach((q, j) => { look.set(q.look, j * 3); im.setMatrixAt(j, q.m); im.setColorAt(j, COL.set(q.col)); note(q.id, im, j, q.m); }); geo.setAttribute('aLook', new THREE.InstancedBufferAttribute(look, 3)); im.castShadow = im.receiveShadow = !far; im.computeBoundingSphere(); g.add(im); }
    if (far) return; if (t.region) this.villages(houses, note); else houses.forEach((l, i) => { if (!l.length) return; const w = 5.4 + i % 2; for (const m of houseGeo(i).build().children) { const im = new THREE.InstancedMesh(m.geometry, m.material, l.length); l.forEach((b, j) => { const s = b.hx * 2 / w, k = M.clone().compose(P.set(b.x, b.y - .3, b.z), Q.setFromEuler(E.set(0, -b.th + (b.tone * 100 % 1 > .5 ? Math.PI : 0), 0)), S.set(s, b.h / (5.3 + (i % 3) * .8), s)); im.setMatrixAt(j, k); note(b.id, im, j, k); }); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); g.add(im); } });
    if (tanks.length) { const k = new Kit(); k.cy('matte', '#7a5b3f', 1.25, 2.4, 0, 3, 0, 14); k.cy('iron', '#3b3f42', 1.4, 1, 0, 4.7, 0, 14, .05); for (const [a, b] of [[-.8, -.8], [.8, -.8], [-.8, .8], [.8, .8]]) k.cy('matte', '#4d3b2c', .12, 2, a, 1, b, 5); for (const m of k.build().children) { const im = new THREE.InstancedMesh(m.geometry, m.material, tanks.length); tanks.forEach(([b, dx, dz], j) => { const c = Math.cos(b.th), s = Math.sin(b.th), q = M.clone().makeTranslation(b.x + dx * c - dz * s, b.y + b.h, b.z + dx * s + dz * c); im.setMatrixAt(j, q); note(b.id, im, j, q); }); im.castShadow = true; im.computeBoundingSphere(); g.add(im); } }
    this.cars(rng(tile ? tile.k * 7 + 3 : 77), tile); wearAll(g);
  }
  // Thousands of houses: whole ones near the camera, plain blocks with a roof further off, one map tile at a time.
  villages(houses, note) {
    const T = new Map(); houses.forEach((l, i) => l.forEach(b => { const k = `${b.x / this.size | 0},${b.z / this.size | 0}`; let q = T.get(k); if (!q) T.set(k, q = [[], [], [], [], []]); q[i].push(b); })); const parts = houseParts(), plain = plainHouse(), tint = ['#d8cfba', '#b9684a', '#c9b68d', '#a9b3ac', '#e3ddcf'];
    this.tiles = []; for (const q of T.values()) {
      const near = new THREE.Group(), all = q.flat(), far = new THREE.InstancedMesh(plain.geometry, plain.material, all.length); let n = 0, cx = 0, cz = 0; q.forEach((l, i) => { if (!l.length) return; const w = 5.4 + i % 2, M4 = l.map(b => { const s = b.hx * 2 / w; return new THREE.Matrix4().compose(P.set(b.x, b.y - .3, b.z), Q.setFromEuler(E.set(0, -b.th + (b.tone * 100 % 1 > .5 ? Math.PI : 0), 0)), S.set(s, b.h / (5.3 + (i % 3) * .8), s)); });
        for (const m of parts[i]) { const im = new THREE.InstancedMesh(m.geometry, m.material, l.length); l.forEach((b, j) => { im.setMatrixAt(j, M4[j]); note(b.id, im, j, M4[j]); }); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); near.add(im); }
        l.forEach(b => { const m = new THREE.Matrix4().compose(P.set(b.x, b.y - .3, b.z), Q.setFromEuler(E.set(0, -b.th, 0)), S.set(b.hx * 2, b.h * 1.02, b.hz * 2)); far.setMatrixAt(n, m); far.setColorAt(n, COL.set(tint[i])); note(b.id, far, n, m); n++; cx += b.x; cz += b.z; }); });
      far.receiveShadow = true; far.computeBoundingSphere(); near.visible = false; this.group.add(near, far); this.tiles.push({ near, far, x: cx / n, z: cz / n });
    }
  }
  lod(c) { for (const q of this.tiles || []) { const d = Math.hypot(q.x - c.x, q.z - c.z, c.y * .8), on = q.near.visible ? d < 760 : d < 680; q.near.visible = on; q.far.visible = !on; } }
  road(b) {                                                       // a road bridge across the river
    const k = new Kit(); k.box('matte', '#8f8d86', b.hx * 2, 1.1, 12.5, 0, b.h - .6, 0); k.box('matte', '#2c2e30', b.hx * 2 - .4, .06, 10, 0, b.h, 0); k.both((k, s) => { k.box('iron', '#3f6b5d', b.hx * 2, 1, .2, 0, b.h + .5, 6.1 * s); for (const x of [-48, 48]) { k.box('iron', '#3f6b5d', 1.6, 30, 1.3, x, b.h + 9, 6.6 * s); } const cable = []; for (let i = -92; i <= 92; i += 4) { const a = Math.abs(i), y = a < 48 ? 23 - 20 * (1 - (a / 48) ** 2) : 23 * (1 - (a - 48) / 44); cable.push([i, b.h + Math.max(1, y), 6.6 * s]); } k.pipe('iron', '#3f6b5d', .22, cable, 80); for (const [x, y] of cable) if ((x + 92) % 8 === 0) k.bar('iron', '#3f6b5d', .06, [x, b.h, 6.4 * s], [x, y, 6.6 * s], 4); });
    for (const x of [-48, 48]) { k.box('iron', '#3f6b5d', 1.4, 1.4, 13, x, b.h + 22, 0); k.box('matte', '#8b8375', 7, 24, 17, x, b.h - 13, 0); } for (const x of [-b.hx + 4, b.hx - 4]) k.box('matte', '#8b8375', 10, 14, 13, x, b.h - 8, 0);
    const o = k.build(); o.position.set(b.x, b.y, b.z); o.rotation.y = -b.th; return o;
  }
  // Parked along the kerb of every street on the plan, never on a crossing.
  cars(r, tile) {
    const t = this.t, p = t.plan, spots = [], max = tile ? 90 : 2400; let streets = p.roads; if (tile) { streets = []; for (const [n, e] of p.seg.get(tile.k) || []) { const q = p.roads[n]; streets.push({ hw: q.hw, pts: [q.pts[e - 1], q.pts[e]] }); } } const out = (x, z) => tile && (x < tile.x || z < tile.z || x >= tile.x + 512 || z >= tile.z + 512);
    for (const road of streets) for (const side of [1, -1]) {
      let run = 0, next = r() * 30; for (let i = 1; i < road.pts.length; i++) { const [ax, az] = road.pts[i - 1], [bx, bz] = road.pts[i], l = Math.hypot(bx - ax, bz - az), th = Math.atan2(bz - az, bx - ax); while (next <= run + l) {
        const f = (next - run) / l; if (out(ax + (bx - ax) * f, az + (bz - az) * f)) { next += 24 + r() * 20; continue; } const o = (road.hw - 1.45) * side, x = ax + (bx - ax) * f - Math.sin(th) * o, z = az + (bz - az) * f + Math.cos(th) * o, k = p.kindAt(ax + (bx - ax) * f - Math.sin(th) * (road.hw + 5) * side, az + (bz - az) * f + Math.cos(th) * (road.hw + 5) * side); next += k === 2 ? 5 + r() * (t.region ? 46 : 30) : k === 1 ? 14 + r() * (t.region ? 170 : 70) : 1e9; if (k !== 2 && k !== 1) { next = run + l + r() * 30; break; }
        if (x < 9 || z < 9 || x > t.W - 9 || z > t.D - 9 || Math.abs(p.road(x, z) - 1.45) > .35 || Math.abs(p.road(x + Math.cos(th) * 7, z + Math.sin(th) * 7) - 1.45) > .5 || Math.abs(p.road(x - Math.cos(th) * 7, z - Math.sin(th) * 7) - 1.45) > .5) continue; const y = t.at(x, z); if (y > 3.4) spots.push([x, y, z, -th + (side > 0 ? 0 : Math.PI)]); } run += l; } }
    while (spots.length > max) { spots[Math.floor(r() * spots.length)] = spots[spots.length - 1]; spots.pop(); }
    this.parked = []; const paint = ['#b3261c', '#e8e6e0', '#22262a', '#3b5f8a', '#e0b32a', '#6f777c', '#2f5a4c', '#d8d3c4'], T = new Map(); for (const q of spots) { const n = tile ? 'a' : `${q[0] / 600 | 0},${q[2] / 600 | 0}`; if (!T.has(n)) T.set(n, []); T.get(n).push(q); }
    for (const l of T.values()) for (const m of carParts()) { const im = new THREE.InstancedMesh(m.geometry, m.material, l.length), body = m.material.clearcoat > 0; im.userData.dark = true; l.forEach(([x, y, z, a], j) => { const q = M.clone().compose(P.set(x, y + .05, z), Q.setFromEuler(E.set(0, a, 0)), S.set(1, 1, 1)); im.setMatrixAt(j, q); if (body) im.setColorAt(j, COL.set(paint[Math.floor(r() * 8)])); this.parked.push({ im, j, x, z, m: q, off: false }); }); im.castShadow = !t.region; im.receiveShadow = true; im.computeBoundingSphere(); this.group.add(im); }
  }
  clear(ids) {                                                    // take down what the line runs through; put it back if the line moves
    const now = ids || new Set(), hit = new Set(), set = (id, off) => { for (const [im, j, m] of this.of.get(id) || []) { im.setMatrixAt(j, off ? ZERO : m); hit.add(im); } };
    for (const id of now) if (!this.gone.has(id)) set(id, true); for (const id of this.gone) if (!now.has(id)) set(id, false); this.gone = new Set(now); for (const im of hit) im.instanceMatrix.needsUpdate = true;
  }
}
