import * as THREE from 'three';
import { rng, smooth } from '../core/noise.js';
import { City, townTrees } from './city.js'; import { treeGeo, treeMat } from './scenery.js'; import { buildTerminal } from './terminal.js'; import { Kit, lettering } from './kit.js';
import { SQUARE } from '../core/region.js';

// Everything that stands on the New York map apart from the railway itself.
const T4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color();
export class RegionScenery {
  constructor(t) {
    this.t = t; this.group = new THREE.Group(); this.city = new City(t); this.group.add(this.city.group); const r = rng(99), N = t.N;
    // station buildings beside the platforms, and sheds at the yards
    for (const s of t.stations) { const c = Math.cos(s.th), n = Math.sin(s.th), sd = SQUARE.house, x = s.x + n * sd, z = s.z - c * sd, g = s.yard ? this.shed(s.name) : buildTerminal(s.name, s.city ? { w: 58, d: 22 } : { w: 38, d: 13, h: 9, tint: '#b9785a' }); g.position.set(s.yard ? s.x - c * 100 + n * 24 : x, 0, s.yard ? s.z - n * 100 - c * 24 : z); g.position.y = t.at(g.position.x, g.position.z) + .2; g.rotation.y = -s.th; this.group.add(g); }
    // trees, one tile at a time
    const tiles = new Map(), want = 8200, add = (kind, q) => { const key = `${kind},${q[0] / 420 | 0},${q[2] / 420 | 0}`; let l = tiles.get(key); if (!l) tiles.set(key, l = { kind, l: [] }); l.l.push(q); }; for (let i = 0, n = 0; i < want * 12 && n < want; i++) {
      const x = 8 + r() * (t.W - 16), z = 8 + r() * (t.D - 16), y = t.at(x, z); if (y < 3.3 || t.nearStation(x, z) < 24 || t.building(x, z)) continue; const q = t.plan.kindAt(x, z), rd = t.plan.road(x, z); if (rd > -2.6 || q === 5 || q === 6) continue; const p = q === 1 ? .22 : q === 2 ? (rd < -14 ? .5 : 0) : q === 3 ? 1 : q === 4 ? .12 : y < 5 ? .02 : smooth(-.15, .25, N.fbm(x / 130 + 40, z / 130, 3)) * .8;
      if (r() > p) continue; n++; add(r() > .14 ? 'oak' : 'pine', [x, y, z, r() * 6.28, .75 + r() * .75, r()]);
    } for (const q of townTrees(t, r)) add('oak', q);
    this.trees = []; this.woods = []; const geo = {}, k2 = new Kit(); k2.add(new THREE.IcosahedronGeometry(1.9, 0), 'matte', '#4c7030', 0, 3.1, 0); const blob = k2.build().children[0].geometry;
    for (const { kind, l } of tiles.values()) { const near = new THREE.InstancedMesh(geo[kind] ||= treeGeo(kind), treeMat, l.length), far = new THREE.InstancedMesh(blob, treeMat, l.length); let cx = 0, cz = 0; l.forEach(([x, y, z, a, s, c], j) => { T4.compose(V.set(x, y - .25, z), Q.setFromEuler(E.set(0, a, 0)), S.set(s, s * (.85 + c * .35), s)); C.setRGB(.8 + c * .45, .82 + c * .3, .75 + c * .3); for (const im of [near, far]) { im.setMatrixAt(j, T4); im.setColorAt(j, C); this.trees.push({ im, j, x, z, m: T4.clone(), off: false }); } cx += x; cz += z; }); near.castShadow = near.receiveShadow = true; near.computeBoundingSphere(); far.computeBoundingSphere(); near.visible = false; this.group.add(near, far); this.woods.push({ near, far, x: cx / l.length, z: cz / l.length }); }
    this.liberty();
  }
  shed(name) { const g = new THREE.Group(), k = new Kit(), w = 74, d = 20; k.box('matte', '#7f8a88', w, 9, d, 0, 4.5, 0); const s = new THREE.Shape(); s.moveTo(-d / 2 - .6, 0); s.lineTo(0, 3.4); s.lineTo(d / 2 + .6, 0); s.closePath(); k.extrude('matte', '#59646a', s, w + 1, -w / 2 - .5, 9, 0, 0, Math.PI / 2, 0); for (let i = 0; i < 8; i++) { const x = -w / 2 + 5 + i * 9.2; k.box('iron', i % 3 ? '#39454b' : '#c98a24', 6, 5.6, .3, x, 2.9, d / 2 + .05); k.box('iron', '#39454b', 6, 5.6, .3, x, 2.9, -d / 2 - .05); } const col = ['#b5402b', '#2c5f8a', '#c98a24', '#3c7a55', '#8b8f92']; for (let i = 0; i < 16; i++) { const x = -34 + (i % 8) * 9.6, h = 1 + (i * 7 % 3); for (let q = 0; q < h; q++) k.box('paint', col[(i + q * 2) % 5], 9, 2.4, 2.3, x, 1.2 + q * 2.42, -d / 2 - 6 - (i > 7 ? 3.2 : 0)); } for (const x of [-24, 20]) { k.both((k, s) => { k.box('iron', '#c98a24', .8, 15, .8, x - 5, 7.5, 11 * s + 24); k.box('iron', '#c98a24', .8, 15, .8, x + 5, 7.5, 11 * s + 24); k.box('iron', '#c98a24', 11, .8, .8, x, 14.6, 11 * s + 24); }); k.box('iron', '#c98a24', 1.6, 1.4, 25, x, 15.4, 24); k.box('glass', '#26333a', 1.6, 1.4, 1.6, x + 1, 13.8, 27); } g.add(k.build()); const a = lettering(name.toUpperCase(), 24, 2.4, '#f3ead6', { spacing: .06 }); a.position.set(0, 7.3, d / 2 + .25); g.add(a); return g; }
  liberty() {                                                     // the statue in the harbor, very small and simple
    const x = (74.235 - 74.0445) * 7500, z = (41.06 - 40.6895) * 8148, k = new Kit(), g = '#6fa08e'; k.box('matte', '#a39a88', 7, 1.6, 7, 0, .6, 0); k.cy('matte', '#b3a994', 2, 6, 0, 4, 0, 4, .72); k.cy('matte', g, 1.15, 5.6, 0, 9.6, 0, 10, .55); k.add(new THREE.SphereGeometry(.5, 10, 8), 'matte', g, 0, 12.9, 0); k.bar('matte', g, .2, [.35, 11.9, 0], [.95, 14.8, 0], 6); k.add(new THREE.SphereGeometry(.28, 8, 6), 'glow', '#ffd98a', .97, 15, 0); for (let i = -2; i <= 2; i++) k.bar('matte', g, .05, [0, 13.2, 0], [0, 13.8, i * .32], 4); const o = k.build(); o.position.set(x, Math.max(0, this.t.at(x, z)), z); o.rotation.y = 2.4; this.group.add(o);
  }
  clear(extra, razed, earth) {                                   // take away what stands on the line or its banks; put it back if the line moves
    this.city.clear(razed); const zero = new THREE.Matrix4().makeScale(0, 0, 0), hit = new Set(), near = new Set(), k = (x, z) => ((x / 8) | 0) * 1000 + ((z / 8) | 0); for (const s of extra) { const h = 8 + (s.h || 0); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) near.add(k(s.x + a * h, s.z + b * h)); }
    for (const l of [this.trees, this.city.parked]) for (const t of l) { const off = earth.covers(t.x, t.z) || near.has(k(t.x, t.z)); if (off !== t.off) { t.off = off; t.im.setMatrixAt(t.j, off ? zero : t.m); hit.add(t.im); } } for (const im of hit) im.instanceMatrix.needsUpdate = true;
  }
  lod(c) { this.city.lod(c); for (const q of this.woods) { const d = Math.hypot(q.x - c.x, q.z - c.z, c.y * .8), on = q.near.visible ? d < 800 : d < 720; q.near.visible = on; q.far.visible = !on; } }
}
