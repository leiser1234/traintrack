import * as THREE from 'three';
import { WORLD, ENVS } from '../core/config.js';
import { rng, smooth } from '../core/noise.js';
import { segDist } from '../core/terrain.js';
import { Kit, lettering } from './kit.js';
import { City } from './city.js'; import { buildTerminal } from './terminal.js';
import { GRID } from '../core/city.js';

const tmp = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
export function treeGeo(kind) {
  const k = new Kit(), r = rng(kind.length + 3);
  if (kind === 'pine') { k.cy('matte', '#4a3524', .28, 2, 0, .9, 0, 5); for (let i = 0; i < 4; i++) k.add(new THREE.ConeGeometry(2.1 - i * .45, 2.7, 7), 'matte', ['#33573a', '#3a6141', '#446f4a', '#507d54'][i], 0, 2.3 + i * 1.55, 0, 0, i * .7, 0); }
  else if (kind === 'oak') { k.cy('matte', '#54412f', .34, 2.2, 0, 1.0, 0, 5); for (const [x, y, z, s, c] of [[0, 3.7, 0, 1.9, '#4c7030'], [1.1, 3.1, .5, 1.3, '#44652a'], [-1.0, 3.2, .7, 1.35, '#547a36'], [.1, 3.0, -1.1, 1.35, '#476a2d']]) { const g = new THREE.IcosahedronGeometry(s, x ? 0 : 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), d = p.getZ(i), f = 1 + .13 * Math.sin(a * 5 + b * 3) * Math.cos(d * 4 + b * 5); p.setXYZ(i, a * f, b * f * .86, d * f); } g.computeVertexNormals(); k.add(g, 'matte', c, x, y, z); } }
  else { k.add(new THREE.DodecahedronGeometry(1, 0), 'matte', '#7f7a72', 0, .3, 0, .4, .7, 0); }
  return k.build().children[0].geometry;
}
export const treeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95 });

export function houseGeo(i) {
  const k = new Kit(), wall = ['#d8cfba', '#b9684a', '#c9b68d', '#a9b3ac', '#e3ddcf'][i], roof = ['#6e3b2c', '#4c5358', '#7d4a35', '#454b50', '#5b3a2f'][i], w = 5.4 + i % 2, d = 4.4, h = 3 + (i % 3) * .8;
  k.box('matte', wall, w, h, d, 0, h / 2, 0); k.box('matte', '#8b8375', w + .2, 3, d + .2, 0, -1.3, 0); const s = new THREE.Shape(); s.moveTo(-d / 2 - .4, 0); s.lineTo(0, 2.3); s.lineTo(d / 2 + .4, 0); s.closePath(); k.extrude('matte', roof, s, w + .6, -w / 2 - .3, h, 0, 0, Math.PI / 2, 0); k.box('matte', '#8a5a48', .7, 2, .7, w * .28, h + 1.7, .7);
  k.both((k, z) => { for (const x of [-w * .3, 0, w * .3]) { if (x === 0 && z > 0) { k.box('matte', '#4a3323', .9, 1.8, .1, 0, .9, d / 2 * z); continue; } k.box('glass', '#5d6a70', .8, .95, .08, x, h * .5 + .2, d / 2 * z); k.box('matte', '#efeadd', .95, .1, .14, x, h * .5 - .32, d / 2 * z); } }); return k;
}
function station(name, side, fast) {
  const g = new THREE.Group(), k = new Kit(), z = 7.4;
  k.box('matte', '#8d8a82', 118, .95, 5.4, -62, .1, 5.1); k.box('matte', '#d8d3c4', 118, .06, .35, -62, .61, 2.75);                    // platform beside the track
  if (!fast) {
    k.box('matte', '#a8533a', 26, 4.6, 6.5, -58, 2.8, 12); const s = new THREE.Shape(); s.moveTo(-4.2, 0); s.lineTo(0, 3.2); s.lineTo(4.2, 0); s.closePath(); k.extrude('matte', '#474f54', s, 27.4, -71.7, 5.1, 12, 0, Math.PI / 2, 0); k.box('matte', '#a8533a', 5, 7.4, 6.9, -58, 4.2, 12); k.extrude('matte', '#474f54', s, 5.8, -60.9, 7.9, 12, 0, Math.PI / 2, 0); k.cz('matte', '#f4f0e2', .9, .1, -58, 6.7, 8.5, 24); k.box('iron', '#222', .08, .6, .05, -58, 6.95, 8.42); k.box('iron', '#222', .42, .08, .05, -57.82, 6.7, 8.42);
    for (let i = 0; i < 9; i++) { const x = -69 + i * 2.75; if (Math.abs(x + 58) < 1) k.box('matte', '#3f2b1d', 1.7, 2.9, .12, x, 2.0, 8.7); else { k.box('glass', '#6b6a55', 1.2, 1.9, .1, x, 2.8, 8.72); k.box('matte', '#efe7d2', 1.5, .16, .22, x, 1.75, 8.7); k.box('matte', '#efe7d2', 1.5, .16, .22, x, 3.85, 8.7); } }
    k.box('iron', '#3a4a42', 34, .16, 4.2, -58, 4.25, 6.3, .09); for (let i = 0; i < 8; i++) { k.cy('iron', '#26382f', .11, 3.7, -73 + i * 4.3, 2.4, 4.6, 8); }
    k.cy('matte', '#7a5b3f', 2.3, 3.2, -12, 8.2, 8.2, 18); k.cy('iron', '#3b3f42', 2.6, 1.2, -12, 10.4, 8.2, 18, .1); for (const [a, b] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) k.cy('matte', '#5d4530', .2, 6.7, -12 + a, 3.3, 8.2 + b, 6); k.pipe('iron', '#333', .16, [[-12, 6.8, 6.1], [-12, 6.6, 4], [-12, 5.7, 3.2]], 10);
  } else { for (let i = 0; i < 9; i++) { k.cy('metal', '#aeb6bb', .2, 5.6, -14 - i * 12, 3.2, 6.4, 10); } k.extrude('paint', '#e6eaec', (() => { const s = new THREE.Shape(); s.moveTo(-4.6, .6); s.quadraticCurveTo(0, -.7, 4.6, .9); s.lineTo(4.6, 1.2); s.quadraticCurveTo(0, -.2, -4.6, .9); s.closePath(); return s; })(), 104, -114, 5.9, 5.9, 0, Math.PI / 2, 0); k.box('glass', '#5f7a86', 40, 4.6, 5, -60, 2.9, 12); k.box('paint', '#e6eaec', 43, .5, 7, -60, 5.4, 12); for (let i = 0; i < 14; i++) k.box('metal', '#cfd5d8', .14, 4.6, .14, -79 + i * 2.95, 2.9, 9.45); }
  for (const x of [-100, -30]) { k.cy('iron', '#26382f', .09, 2.6, x - 2.4, 1.6, 7.2, 8); k.cy('iron', '#26382f', .09, 2.6, x + 2.4, 1.6, 7.2, 8); k.box('paint', '#143c30', 5.8, 1.15, .14, x, 2.9, 7.2); } for (let i = 0; i < 6; i++) { const x = -20 - i * 16; k.box('matte', '#6b4b30', 1.9, .1, .6, x, 1.0, 6.7); k.box('matte', '#6b4b30', 1.9, .5, .08, x, 1.35, 7.0); }
  g.add(k.build()); for (const x of [-100, -30]) { const t = lettering(name.toUpperCase(), 5.4, .95, '#f3ead6', { spacing: .06 }); t.position.set(x, 2.9, 7.115); t.rotation.y = Math.PI; g.add(t); } return g;
}

export class Scenery {
  constructor(terrain, fast) {
    this.group = new THREE.Group(); this.t = terrain; const { A, B, N } = terrain, r = rng(terrain.seed * 7 + 5), mtn = terrain.look === 'mountain', urban = !!terrain.zone, r2 = rng(terrain.seed * 3 + 11), names = ENVS[terrain.env];
    const end = (s, d) => [s.x + Math.cos(s.th) * WORLD.STUB * d, s.z + Math.sin(s.th) * WORLD.STUB * d], EA = end(A, -1), EB = end(B, 1);
    const nearTown = (x, z) => Math.min(segDist(x, z, A.x, A.z, ...EA), segDist(x, z, B.x, B.z, ...EB));
    if (B.levels) { const g = buildTerminal(names.to), c = Math.cos(B.th), i = Math.sin(B.th), u = 112, w = 30; g.position.set(B.x + c * u + i * w, terrain.at(B.x + c * u + i * w, B.z + i * u - c * w) + .2, B.z + i * u - c * w); g.rotation.y = -B.th; this.group.add(g); }
    for (const [s, d, n] of B.levels ? [[A, -1, names.from]] : [[A, -1, names.from], [B, 1, names.to]]) { const g = station(n, d, fast); g.position.set(s.x, s.y, s.z); g.rotation.y = -s.th; if (d > 0) { const o = new THREE.Group(); o.position.set(s.x + Math.cos(s.th) * 128, s.y, s.z + Math.sin(s.th) * 128); o.rotation.y = -s.th; g.position.set(0, 0, 0); g.rotation.y = 0; o.add(g); this.group.add(o); } else this.group.add(g); }
    // houses gather round each station
    const lots = [[], [], [], [], []]; this.lots = [];
    if (urban) { this.city = new City(terrain); this.group.add(this.city.group); }
    if (!urban) for (const [s, d] of [[A, -1], [B, 1]]) for (let i = 0, n = 0; i < 900 && n < 46; i++) {
      const u = 10 + r() * 190, side = r() > .32 ? 1 : -1, w = (side > 0 ? 24 : 12) + Math.pow(r(), 1.4) * 78, x = s.x + Math.cos(s.th) * u * d - Math.sin(s.th) * w * side, z = s.z + Math.sin(s.th) * u * d + Math.cos(s.th) * w * side; if (x < 14 || z < 14 || x > terrain.W - 14 || z > terrain.D - 14) continue;
      const y = terrain.at(x, z); if (y < 4 || Math.abs(terrain.at(x + 5, z) - y) > 2.2 || Math.abs(terrain.at(x, z + 5) - y) > 2.2 || this.lots.some(l => Math.hypot(l[0] - x, l[1] - z) < 10.5)) continue; this.lots.push([x, z]); n++;
      lots[(r() * 5) | 0].push([x, y - .4, z, -s.th + (r() > .5 ? Math.PI / 2 : 0) + (r() - .5) * .16, .9 + r() * .3]);
    }
    lots.forEach((l, i) => { if (!l.length) return; for (const m of houseGeo(i).build().children) { const im = new THREE.InstancedMesh(m.geometry, m.material, l.length); l.forEach(([x, y, z, a, s], j) => im.setMatrixAt(j, tmp.compose(v.set(x, y, z), q.setFromEuler(e.set(0, a, 0)), sc.setScalar(s)))); im.castShadow = im.receiveShadow = true; this.group.add(im); } });
    // villages round the country stops of the local
    this.trees = []; if (!urban && terrain.stops) { const V = [[], [], [], [], []]; for (const s of terrain.stops) for (let i = 0, n = 0; i < 200 && n < 17; i++) { const a = r2() * 6.283, d = 14 + r2() * 46, x = s.x + Math.cos(a) * d, z = s.z + Math.sin(a) * d, y = terrain.at(x, z); if (y < 4 || Math.abs(terrain.at(x + 5, z) - y) > 2.4 || Math.abs(terrain.at(x, z + 5) - y) > 2.4 || this.lots.some(l => Math.hypot(l[0] - x, l[1] - z) < 10)) continue; this.lots.push([x, z]); n++; V[(r2() * 5) | 0].push([x, y - .3, z, r2() * 6.28, .85 + r2() * .3]); }
      V.forEach((l, i) => { if (l.length) for (const m of houseGeo(i).build().children) { const im = new THREE.InstancedMesh(m.geometry, m.material, l.length); l.forEach(([x, y, z, a, s], j) => { const q2 = new THREE.Matrix4().compose(v.set(x, y, z), q.setFromEuler(e.set(0, a, 0)), sc.setScalar(s)); im.setMatrixAt(j, q2); this.trees.push({ im, j, x, z, m: q2, off: false }); }); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); this.group.add(im); } }); }
    // one church per town
    if (!urban) for (const [s, d] of [[A, -1], [B, 1]]) { const u = 105 * d, w = 42, x = s.x + Math.cos(s.th) * u - Math.sin(s.th) * w, z = s.z + Math.sin(s.th) * u + Math.cos(s.th) * w; if (this.lots.some(l => Math.hypot(l[0] - x, l[1] - z) < 9)) continue; const k = new Kit(); k.box('matte', '#cfc6b2', 11, 5, 5.6, 0, 2.2, 0); const sh = new THREE.Shape(); sh.moveTo(-3.2, 0); sh.lineTo(0, 3.6); sh.lineTo(3.2, 0); sh.closePath(); k.extrude('matte', '#4b5256', sh, 11.6, -5.8, 4.7, 0, 0, Math.PI / 2, 0); k.box('matte', '#cfc6b2', 3.4, 10, 3.4, -6.6, 4.7, 0); k.cy('matte', '#4b5256', 2.4, 6.5, -6.6, 12.8, 0, 4, 0); const c = k.build(); c.position.set(x, terrain.at(x, z), z); c.rotation.y = -s.th; this.group.add(c); }
    // woods, in map tiles so off-screen trees cost nothing
    const tiles = new Map(), want = Math.round((mtn ? 4200 : 2900) * Math.min(1.7, terrain.W / 1760)), o = terrain.origin, zoneAt = (x, z) => terrain.zone[Math.round(z / 4) * terrain.nx + Math.round(x / 4)];
    for (let i = 0, n = 0; i < want * 9 && n < want; i++) {
      const x = 8 + r() * (terrain.W - 16), z = 8 + r() * (terrain.D - 16), y = terrain.at(x, z); if (y < 2.6 || nearTown(x, z) < 20 || this.lots.some(l => Math.abs(l[0] - x) < 6 && Math.abs(l[1] - z) < 6)) continue;
      const s = Math.hypot(terrain.at(x + 4, z) - y, terrain.at(x, z + 4) - y) / 4, wood = N.fbm(x / 130 + 40, z / 130, 3); let p = smooth(-.02, .3, wood) + .035;
      if (mtn) p = smooth(-.25, .2, wood) * smooth(125, 88, y) * smooth(1.0, .62, s) + .02 * smooth(130, 90, y); else p += smooth(.12, .3, s) * .35; if (urban) {                                                // garden and street trees, and proper parks
        const k = zoneAt(x, z); if (terrain.building(x, z)) continue; const u = (x - o.x) * o.c + (z - o.z) * o.s, w = -(x - o.x) * o.s + (z - o.z) * o.c, near = (a, m) => Math.abs(((a % m) + m * 1.5) % m - m / 2);
        if (k === 1) { if (near(u, GRID.suburb.U) < 6.5 || near(w + GRID.suburb.bend * Math.sin(u / GRID.suburb.wave), GRID.suburb.V) < 6.5) continue; p = .3; } else if (k === 2) { const j = Math.round(w / GRID.city.V), dv = Math.abs(w - j * GRID.city.V), big = ((j % 3) + 3) % 3 === 0; if (near(u, GRID.city.U) < 9) continue; p = big && dv < 1.5 ? 1 : big && dv > 16.6 && dv < 18.6 ? .5 : 0; } else if (k === 3) p = .75; else if (x > terrain.river(z)) p = 0;
      }
      if (r() > p) continue; n++;
      const kind = mtn ? (r() > .04 ? 'pine' : 'rock') : r() > .16 ? 'oak' : 'pine', key = `${kind},${x / 220 | 0},${z / 220 | 0}`; let T = tiles.get(key); if (!T) tiles.set(key, T = { kind, l: [] }); T.l.push([x, y, z, r() * 6.28, (kind === 'rock' ? .8 + r() * 2 : .75 + r() * .75), r()]);
    }
    const geo = {}; for (const { kind, l } of tiles.values()) { const im = new THREE.InstancedMesh(geo[kind] ||= treeGeo(kind), treeMat, l.length); l.forEach(([x, y, z, a, s, c], j) => { im.setMatrixAt(j, tmp.compose(v.set(x, y - .25, z), q.setFromEuler(e.set(0, a, 0)), sc.set(s, s * (.85 + c * .35), s))); im.setColorAt(j, col.setRGB(.8 + c * .45, .82 + c * .3, .75 + c * .3)); this.trees.push({ im, j, x, z, m: tmp.clone(), off: false }); }); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); this.group.add(im); }
  }
  clear(samples, razed) { if (this.city) this.city.clear(razed);                                              // fell trees along the line, regrow when track is lifted
    const G = new Set(), k = (x, z) => ((x / 8) | 0) * 1000 + ((z / 8) | 0); for (const s of samples) if (s.w !== 2) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) G.add(k(s.x + a * 8, s.z + b * 8)); const zero = tmp.makeScale(0, 0, 0).clone(), hit = new Set();
    for (const t of this.city ? [...this.trees, ...this.city.parked] : this.trees) { const off = G.has(k(t.x, t.z)); if (off !== t.off) { t.off = off; t.im.setMatrixAt(t.j, off ? zero : t.m); hit.add(t.im); } } for (const im of hit) im.instanceMatrix.needsUpdate = true;
  }
}
