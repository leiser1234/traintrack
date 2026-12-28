import * as THREE from 'three';
import { GRID } from '../core/city.js';
import { rng } from '../core/noise.js';
import { Kit } from './kit.js';
import { houseGeo } from './scenery.js'; import { DISTRICTS } from '../core/region.js';

// Draws what src/core/city.js laid out. All walls share one material: windows, shopfronts and cornices are
// worked out per pixel from the real size of each box, so thousands of buildings cost a few draw calls.
const facade = new THREE.MeshStandardMaterial({ roughness: .9, metalness: 0 });
facade.onBeforeCompile = (s) => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aLook; varying vec3 vL; flat varying vec3 vSz; flat varying vec3 vNo; flat varying vec3 vLook;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSz = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vL = position * vSz; vNo = normal; vLook = aLook;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL; flat varying vec3 vSz; flat varying vec3 vNo; flat varying vec3 vLook; float gWin; float gLit; float h1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); }')
    .replace('#include <color_fragment>', `#include <color_fragment>
      gWin = 0.; gLit = 0.; float kind = vLook.x, seed = vLook.y; vec3 wall = diffuseColor.rgb;
      if (vNo.y > .5) { float e = min(vSz.x * .5 - abs(vL.x), vSz.z * .5 - abs(vL.z)); wall = mix(wall * .75, mix(vec3(.2), vec3(.33,.32,.3), h1(vec2(seed, 3.))), smoothstep(.35, .5, e)); }
      else if (kind < 3.5) {
        bool sideX = abs(vNo.x) > .5; float wide = sideX ? vSz.z : vSz.x, x = (sideX ? vL.z : vL.x) + wide * .5, y = vL.y - vLook.z;       // vLook.z = height of the ground line
        float fh = kind > 1.5 ? 3.3 : 2.9, bay = kind > 1.5 ? 2.2 + h1(vec2(seed, 1.)) * 1.2 : 2.1, n = max(1., floor(wide / bay)), fx = x / wide * n, fy = y / fh; vec2 id = floor(vec2(fx, fy)), f = fract(vec2(fx, fy)), w = fwidth(vec2(fx, fy)) * .8 + .01;
        float gl = kind > 1.5 ? h1(vec2(seed, 2.)) : 0.; vec2 m = gl > .55 ? vec2(.06, .1) : vec2(.24, .24);                                  // glass towers have wide windows
        float win = smoothstep(m.x - w.x, m.x + w.x, f.x) * smoothstep(m.x - w.x, m.x + w.x, 1. - f.x) * smoothstep(m.y - w.y, m.y + w.y, f.y) * smoothstep(m.y - w.y, m.y + w.y, 1. - f.y), top = vSz.y - vLook.z;
        win *= step(0., y) * step(fh * (id.y + 1.), top - .4); float r = h1(id + seed * 17.); vec3 glass = mix(vec3(.05,.075,.095), vec3(.13,.18,.22), r);
        if (kind < 2.5 && kind > .5 && y < fh && y > 0.) { float sw = 3.8, sx = fract(x / sw), sid = floor(x / sw); win = smoothstep(.07, .1, sx) * smoothstep(.07, .1, 1. - sx) * step(.35, y) * step(y, 2.); float aw = step(2., y) * step(y, 2.5); vec3 ac = mix(vec3(.5,.12,.08), vec3(.08,.27,.2), step(.5, h1(vec2(sid, seed)))); wall = mix(wall * .8, mix(ac, vec3(.75,.7,.6), step(.5, fract(x * 1.3)) * step(.6, h1(vec2(seed, sid + 9.)))), aw); }
        wall *= .93 + .1 * h1(vec2(floor(y * 2.), seed)); wall = mix(wall, wall * 1.22, step(top - .55, y)); wall *= mix(.72, 1., smoothstep(0., 1.5, y));
        gWin = win; gLit = win * step(.88, h1(id * 1.7 + seed)) * .5; wall = mix(wall, glass, win);
      }
      diffuseColor.rgb = wall;`)
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .16, gWin);')
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1., .72, .38) * gLit;');
};
const unit = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0);
const WALL = { row: ['#a5553d', '#8d4a38', '#b9785a', '#c7b391', '#7f5445', '#9c8f7c', '#b4634a'], block: ['#a9694f', '#cbb995', '#9a8f80', '#8d4d3b', '#d3c8b0', '#7d7f80'], tower: ['#b9b2a2', '#8b98a3', '#6d7c88', '#c9c0ac', '#5f6b74', '#a58f78'], shed: ['#7e8a8d', '#8c7461', '#6f8278', '#9a9488'] };
const KIND = { shed: 0, row: 1, block: 2, tower: 3, plain: 4 };
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(), COL = new THREE.Color(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

export class City {
  constructor(t) {
    const g = this.group = new THREE.Group(), r = rng(t.seed * 5 + 9); this.t = t; this.of = new Map(); this.gone = new Set(); const tiles = new Map(), houses = [[], [], [], [], []], tanks = [];
    const box = (b, w, y, h, d, col, look, dx = 0, dz = 0) => { const c = Math.cos(b.th), s = Math.sin(b.th), x = b.x + dx * c - dz * s, z = b.z + dx * s + dz * c, k = `${b.x / 330 | 0},${b.z / 330 | 0}`; let T = tiles.get(k); if (!T) tiles.set(k, T = []); T.push({ id: b.id, m: M.clone().compose(P.set(x, y, z), Q.setFromEuler(E.set(0, -b.th, 0)), S.set(w, h, d)), col, look }); };
    for (const b of t.buildings) {
      if (!b) continue; const w = b.hx * 2, d = b.hz * 2, y0 = b.lo - 1, base = b.y - y0, pick = (l) => l[Math.floor(b.tone * 997) % l.length];
      if (b.kind === 'house') { houses[Math.floor(b.tone * 5)].push(b); continue; } if (b.kind === 'road') { g.add(this.road(b)); continue; }
      const col = pick(WALL[b.kind]), look = [KIND[b.kind], b.tone * 60, base];
      if (b.kind === 'tower') {
        const a = .3 + r() * .2, q = .62 + r() * .18; box(b, w, y0, base + b.h * a, d, col, look); box(b, w * .84, y0, base + b.h * q, d * .84, col, look); box(b, w * .64, y0, base + b.h * .95, d * .64, col, look); box(b, w * .34, b.y + b.h * .95, b.h * .05 + 1, d * .34, '#6b6f72', [4, 0, 0]); if (r() > .55) box(b, .5, b.y + b.h, 10 + r() * 12, .5, '#9aa0a4', [4, 0, 0]);
      } else {
        box(b, w, y0, base + b.h, d, col, look); const top = b.y + b.h;
        for (let i = 0, n = b.kind === 'block' ? 3 : r() > .5 ? 1 : 0; i < n; i++) box(b, 1.2 + r() * 1.6, top, .8 + r() * .9, 1.2 + r() * 1.4, '#8f9496', [4, 0, 0], (r() - .5) * w * .7, (r() - .5) * d * .6); if (b.kind === 'block' && r() > .45) tanks.push([b, (r() - .5) * w * .5, (r() - .5) * d * .5]);
      }
    }
    const note = (id, im, j, m) => { let l = this.of.get(id); if (!l) this.of.set(id, l = []); l.push([im, j, m]); };
    for (const T of tiles.values()) { const geo = unit.clone(), look = new Float32Array(T.length * 3), im = new THREE.InstancedMesh(geo, facade, T.length); T.forEach((q, j) => { look.set(q.look, j * 3); im.setMatrixAt(j, q.m); im.setColorAt(j, COL.set(q.col)); note(q.id, im, j, q.m); }); geo.setAttribute('aLook', new THREE.InstancedBufferAttribute(look, 3)); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); g.add(im); }
    if (t.region) this.villages(houses, note); else houses.forEach((l, i) => { if (!l.length) return; const w = 5.4 + i % 2; for (const m of houseGeo(i).build().children) { const im = new THREE.InstancedMesh(m.geometry, m.material, l.length); l.forEach((b, j) => { const s = b.hx * 2 / w, k = M.clone().compose(P.set(b.x, b.y - .3, b.z), Q.setFromEuler(E.set(0, -b.th + (b.tone * 100 % 1 > .5 ? Math.PI : 0), 0)), S.set(s, b.h / (5.3 + (i % 3) * .8), s)); im.setMatrixAt(j, k); note(b.id, im, j, k); }); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); g.add(im); } });
    if (tanks.length) { const k = new Kit(); k.cy('matte', '#7a5b3f', 1.25, 2.4, 0, 3, 0, 14); k.cy('iron', '#3b3f42', 1.4, 1, 0, 4.7, 0, 14, .05); for (const [a, b] of [[-.8, -.8], [.8, -.8], [-.8, .8], [.8, .8]]) k.cy('matte', '#4d3b2c', .12, 2, a, 1, b, 5); for (const m of k.build().children) { const im = new THREE.InstancedMesh(m.geometry, m.material, tanks.length); tanks.forEach(([b, dx, dz], j) => { const c = Math.cos(b.th), s = Math.sin(b.th), q = M.clone().makeTranslation(b.x + dx * c - dz * s, b.y + b.h, b.z + dx * s + dz * c); im.setMatrixAt(j, q); note(b.id, im, j, q); }); im.castShadow = true; im.computeBoundingSphere(); g.add(im); } }
    this.cars(r);
  }
  // Thousands of houses: whole ones near the camera, plain blocks with a roof further off, one map tile at a time.
  villages(houses, note) {
    const T = new Map(); houses.forEach((l, i) => l.forEach(b => { const k = `${b.x / 420 | 0},${b.z / 420 | 0}`; let q = T.get(k); if (!q) T.set(k, q = [[], [], [], [], []]); q[i].push(b); })); const parts = houses.map((_, i) => houseGeo(i).build().children), k = new Kit(), s = new THREE.Shape(); k.box('matte', '#ffffff', 1, .56, 1, 0, .28, 0); s.moveTo(-.55, 0); s.lineTo(0, .42); s.lineTo(.55, 0); s.closePath(); k.extrude('matte', '#77615a', s, 1.08, -.54, .56, 0, 0, Math.PI / 2, 0); const plain = k.build().children[0], tint = ['#d8cfba', '#b9684a', '#c9b68d', '#a9b3ac', '#e3ddcf'];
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
  cars(r) {
    if (this.t.region) return this.traffic(r); const t = this.t, { x: ox, z: oz, c, s } = t.origin, k = new Kit(), C = GRID.city, U = GRID.suburb; k.box('paint', '#ffffff', 2.5, .62, 1.15, 0, .55, 0); k.box('glass', '#1b2329', 1.35, .5, 1.02, -.1, 1.05, 0); for (const x of [-.8, .8]) k.cz('matte', '#151515', .27, 1.2, x, .27, 0, 9);
    const spots = [], put = (u, v, a) => { const x = ox + u * c - v * s, z = oz + u * s + v * c; if (x < 20 || z < 20 || x > t.W - 20 || z > t.D - 20) return; const y = t.at(x, z); if (y < 4) return; const q = t.zone[Math.round(z / 4) * t.nx + Math.round(x / 4)]; spots.push([x, y, z, a - t.A.th, q]); };
    for (let i = 0; i < 2600; i++) { const city = r() > .3, G = city ? C : U, u = (r() - 1) * 2500 + 150, j = Math.floor(r() * 24) - 12, half = city && ((j % 3) + 3) % 3 === 0 ? C.boulevard : G.half, along = r() > .35, side = r() > .5 ? 1 : -1; if (along) put(u, j * G.V + side * (half - 1.4) - (city ? 0 : U.bend * Math.sin(u / U.wave)), side > 0 ? 0 : Math.PI); else put(Math.round(u / G.U) * G.U + side * (G.half - 1.4), (r() - .5) * 1500, side > 0 ? Math.PI / 2 : -Math.PI / 2); const L = spots[spots.length - 1]; if (L && (city ? L[4] !== 2 : L[4] !== 1)) spots.pop(); }
    this.parked = []; const paint = ['#b3261c', '#e8e6e0', '#22262a', '#3b5f8a', '#c9a13b', '#6f777c', '#2f5a4c', '#d8d3c4']; for (const m of k.build().children) { const im = new THREE.InstancedMesh(m.geometry, m.material, spots.length), body = m.material.clearcoat > 0; spots.forEach(([x, y, z, a], j) => { const q = M.clone().compose(P.set(x, y + .05, z), Q.setFromEuler(E.set(0, a, 0)), S.set(1, 1, 1)); im.setMatrixAt(j, q); if (body) im.setColorAt(j, COL.set(paint[Math.floor(r() * 8)])); this.parked.push({ im, j, x, z, m: q, off: false }); }); im.castShadow = true; im.receiveShadow = true; this.group.add(im); }
  }
  traffic(r) {
    const t = this.t, C = GRID.city, U = GRID.suburb, spots = []; for (let i = 0; i < 30000 && spots.length < 3600; i++) {
      const x = 20 + r() * (t.W - 40), z = 20 + r() * (t.D - 40), kk = Math.round(z / t.cell) * t.nx + Math.round(x / t.cell), q = t.zone[kk]; if (q !== 1 && q !== 2) continue; if (q === 1 && r() > .25) continue; const d = DISTRICTS[t.area[kk]], c = Math.cos(d.a), s = Math.sin(d.a), G = q === 2 ? C : U; let u = (x - d.o[0]) * c + (z - d.o[1]) * s, v = -(x - d.o[0]) * s + (z - d.o[1]) * c, a; const side = r() > .5 ? 1 : -1;
      if (r() > .35) { const j = Math.round(v / G.V), half = q === 2 && ((j % 3) + 3) % 3 === 0 ? C.boulevard : G.half; v = j * G.V + side * (half - 1.4) - (q === 2 ? 0 : U.bend * Math.sin(u / U.wave)); a = side > 0 ? 0 : Math.PI; } else { u = Math.round(u / G.U) * G.U + side * (G.half - 1.4); a = side > 0 ? Math.PI / 2 : -Math.PI / 2; }
      const X = d.o[0] + u * c - v * s, Z = d.o[1] + u * s + v * c; if (X < 9 || Z < 9 || X > t.W - 9 || Z > t.D - 9 || t.nearStation(X, Z) < 16) continue; const y = t.at(X, Z); if (y > 3.5) spots.push([X, y, Z, a - d.a]);
    }
    const k = new Kit(); k.box('paint', '#ffffff', 2.5, .62, 1.15, 0, .55, 0); k.box('glass', '#1b2329', 1.35, .5, 1.02, -.1, 1.05, 0); for (const x of [-.8, .8]) k.cz('matte', '#151515', .27, 1.2, x, .27, 0, 9); this.parked = []; const paint = ['#b3261c', '#e8e6e0', '#22262a', '#3b5f8a', '#e0b32a', '#6f777c', '#2f5a4c', '#e0b32a'], T = new Map(); for (const q of spots) { const n = `${q[0] / 700 | 0},${q[2] / 700 | 0}`; if (!T.has(n)) T.set(n, []); T.get(n).push(q); }
    for (const l of T.values()) for (const m of k.build().children) { const im = new THREE.InstancedMesh(m.geometry, m.material, l.length), body = m.material.clearcoat > 0; l.forEach(([x, y, z, a], j) => { const q = M.clone().compose(P.set(x, y + .05, z), Q.setFromEuler(E.set(0, a, 0)), S.set(1, 1, 1)); im.setMatrixAt(j, q); if (body) im.setColorAt(j, COL.set(paint[Math.floor(r() * 8)])); this.parked.push({ im, j, x, z, m: q, off: false }); }); im.receiveShadow = true; im.computeBoundingSphere(); this.group.add(im); }
  }
  clear(ids) {                                                    // take down what the line runs through; put it back if the line moves
    const now = ids || new Set(), hit = new Set(), set = (id, off) => { for (const [im, j, m] of this.of.get(id) || []) { im.setMatrixAt(j, off ? ZERO : m); hit.add(im); } };
    for (const id of now) if (!this.gone.has(id)) set(id, true); for (const id of this.gone) if (!now.has(id)) set(id, false); this.gone = new Set(now); for (const im of hit) im.instanceMatrix.needsUpdate = true;
  }
}
