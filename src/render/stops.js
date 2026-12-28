import * as THREE from 'three';
import { Kit, lettering, canvasTex } from './kit.js';
import { sweep } from './rails.js';
import { rng } from '../core/noise.js';
import { STOP } from '../core/config.js';

// Platforms for the local, drawn along the real curve and height of the track. Three kinds: street level,
// up on steel legs, and underground (the cavern itself is dug in rails.js).
const M = { slab: new THREE.MeshStandardMaterial({ color: '#a7a49b', roughness: .95, side: THREE.DoubleSide }), edge: new THREE.MeshStandardMaterial({ color: '#e8b923', roughness: .8, side: THREE.DoubleSide }), roof: new THREE.MeshStandardMaterial({ color: '#2f5a4c', roughness: .7, side: THREE.DoubleSide }), wall: new THREE.MeshStandardMaterial({ color: '#36584b', roughness: .85, side: THREE.DoubleSide }) };
let person; const COATS = ['#8c2f27', '#2d4a6b', '#c59a3d', '#3d5b43', '#5c4a63', '#b9b2a4', '#2b2f33', '#a5613a'];
function folk() { if (!person) { const k = new Kit(); k.add(new THREE.CapsuleGeometry(.2, .55, 3, 8), 'matte', '#ffffff', 0, 1.02, 0); k.box('matte', '#2a2d31', .26, .75, .2, 0, .4, 0); k.add(new THREE.SphereGeometry(.15, 8, 6), 'matte', '#c99b78', 0, 1.62, 0); person = k.build().children[0]; } return person; }

export function buildStop(path, spot, name, gate = 14) {                    // spot.from..to are distances from the start of the line
  const g = new THREE.Group(), S = [], a = path.from + spot.from, b = path.from + spot.to, r = rng(Math.round(spot.d) + 3); for (let i = 0; i <= 31; i++) S.push(path.at(a + (b - a) * i / 31, {}));
  const add = (o, m, cast = true) => { const q = new THREE.Mesh(sweep(S, o), m); q.castShadow = cast; q.receiveShadow = true; g.add(q); }, at = (s, sd, up, fn) => { const p = path.at(a + s, {}), side = sd + Math.sign(sd) * (p.h || 0); const o = new THREE.Group(); o.position.set(p.x - Math.sin(p.th) * side, p.y + up, p.z + Math.cos(p.th) * side); o.rotation.y = -p.th; fn(o, p); g.add(o); };
  const under = spot.w === 2, high = spot.w === 1, k = new Kit(), put = (s, sd, up, fn) => { const p = path.at(a + s, {}), side = sd + Math.sign(sd) * (p.h || 0); k.at(p.x - Math.sin(p.th) * side, p.y + up, p.z + Math.cos(p.th) * side, fn, 0, -p.th, 0); }, LEN = STOP.length, mid = LEN / 2;
  for (const q of [1, -1]) {
    add([[1.66 * q, high ? .5 : -.5], [1.66 * q, .98], [5.1 * q, .98], [5.1 * q, high ? .5 : -1.6], [1.66 * q, high ? .5 : -.5]], M.slab); add([[1.67 * q, 1.0], [2.05 * q, 1.0]], M.edge, false);
    for (let s = 5; s < LEN; s += 13) at(s, 4.92 * q, 2.75, o => { const n = lettering(name.toUpperCase(), 4.6, .62, '#f3ead6', { spacing: .04 }); n.position.z = -.09 * q; if (q > 0) n.rotation.y = Math.PI; o.add(n); }), put(s, 4.94 * q, 2.75, k => k.box('paint', '#12362c', 5.2, .86, .1, 0, 0, 0));
    for (let s = 11; s < LEN - 6; s += 13) put(s, 4.4 * q, .98, k => { k.box('matte', '#7b5535', 2.2, .1, .5, 0, .48, 0); k.box('matte', '#7b5535', 2.2, .5, .08, 0, .8, .24 * q); for (const x of [-.9, .9]) k.box('iron', '#333', .08, .48, .4, x, .24, 0); });
    if (!under) {
      add([[5.06 * q, 1], [5.06 * q, 2.1]], M.wall); const C = S.slice(7, 25), top = new THREE.Mesh(sweep(C, [[1.9 * q, 4.45], [3.4 * q, 4.62], [5.5 * q, 4.3], [5.5 * q, 4.18], [3.4 * q, 4.5], [1.9 * q, 4.33], [1.9 * q, 4.45]]), M.roof); top.castShadow = top.receiveShadow = true; g.add(top);
      for (let s = 15; s < LEN - 13; s += 8) put(s, 4.7 * q, .98, k => { k.cy('iron', '#26382f', .09, 3.4, 0, 1.7, 0, 8); k.bar('iron', '#26382f', .05, [0, 2.7, 0], [0, 3.45, -1.5 * q]); }); for (const s of [4, LEN - 4]) put(s, 4.6 * q, .98, k => { k.cy('iron', '#26382f', .07, 3.2, 0, 1.6, 0, 8); k.box('glow', '#ffe6b0', .5, .12, .3, 0, 3.2, -.2 * q); });
    }
    if (high) for (let s = 4; s < LEN; s += 13.5) put(s, 0, 0, (k) => { const p = path.at(a + s, {}), y = Math.max(path.pts ? spotGround(path, a + s) : 0, 0); const h = p.h || 0; k.box('iron', '#35574b', .4, .5, 3.9, 0, .25, (3.3 + h) * q); k.box('iron', '#3f6658', .45, Math.max(1, p.y + .2 - y + 1), .45, 0, .1 - Math.max(1, p.y + .2 - y + 1) / 2, (4.7 + h) * q); });
    if (high) { const p = path.at(a + mid, {}), y = spotGround(path, a + mid), h = p.y + .9 - y, run = Math.min(24, h * 1.5); put(mid, 6.1 * q, .9 - h / 2, k => { const len = Math.hypot(run, h); k.box('iron', '#4b5a53', len, .18, 1.7, 0, 0, 0, 0, 0, -Math.atan2(h, run)); k.box('iron', '#36584b', len, .08, .08, 0, 1.0, .8, 0, 0, -Math.atan2(h, run)); k.box('iron', '#36584b', len, .08, .08, 0, 1.0, -.8, 0, 0, -Math.atan2(h, run)); }); }
  }
  if (under) put(mid, gate, 0, k => { const p = path.at(a + mid, {}), up = spotGround(path, a + mid) - p.y; k.box('matte', '#8b8375', 5.6, .3, 3, 0, up + .1, 0); k.box('iron', '#12362c', 5.4, 1.0, .1, 0, up + .7, 1.4); k.box('iron', '#12362c', 5.4, 1.0, .1, 0, up + .7, -1.4); k.box('iron', '#12362c', .1, 1.0, 2.8, 2.7, up + .7, 0); k.box('matte', '#0c0f10', 4.6, .1, 2.4, -.2, up + .27, 0); for (const z of [-1.4, 1.4]) { k.cy('iron', '#12362c', .07, 2.6, -2.7, up + 1.4, z, 8); k.add(new THREE.SphereGeometry(.26, 12, 10), 'glow', '#bff0c8', -2.7, up + 2.9, z); } k.box('paint', '#12362c', .12, .6, 3.4, -2.7, up + 2.3, 0); });   // stairs down from the street
  if (k.stack.length === 1 && Object.keys(k.parts).length) g.add(k.build());
  const n = 26, F = folk(), im = new THREE.InstancedMesh(F.geometry, F.material, n), m = new THREE.Matrix4(), c = new THREE.Color(); for (let i = 0; i < n; i++) { const p = path.at(a + 4 + r() * (LEN - 8), {}), q = i < 20 ? 1 : -1, w = (2.5 + r() * 1.7 + (p.h || 0)) * q; m.makeRotationY(-p.th + (q > 0 ? Math.PI / 2 : -Math.PI / 2) + (r() - .5) * 1.6); const sc = .92 + r() * .16; m.scale(new THREE.Vector3(sc, sc, sc)); m.setPosition(p.x - Math.sin(p.th) * w, p.y + .98, p.z + Math.cos(p.th) * w); im.setMatrixAt(i, m); im.setColorAt(i, c.set(COATS[Math.floor(r() * 8)])); } im.castShadow = true; im.computeBoundingSphere(); g.add(im); g.userData.people = im; return g;
}
function spotGround(path, s) { const P = path.pts; let i = 0; while (i < P.length - 1 && P[i].s < s) i++; return P[i].gy ?? P[i].y; }

// Ring and name board shown while building: amber until a platform fits, green once it does.
const ringTex = {};
export function stopMarker(stop, terrain, ok) {
  const g = new THREE.Group(), pos = [], n = 72, c = ok ? '#5fd07a' : '#ffb52e'; for (let i = 0; i < n; i++) for (const [a, w] of [[i, 0], [i, 2.6], [i + 1, 0], [i + 1, 0], [i, 2.6], [i + 1, 2.6]]) { const t = a / n * 6.2832, R = STOP.reach - w, x = stop.x + Math.cos(t) * R, z = stop.z + Math.sin(t) * R; pos.push(x, Math.max(terrain.at(x, z), 0) + 1.2, z); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .75, side: THREE.DoubleSide, depthTest: false, fog: false })); m.renderOrder = 12; g.add(m);
  const t = ringTex[stop.name + ok] ||= canvasTex(512, 128, (x, w, h) => { x.fillStyle = 'rgba(11,36,29,.92)'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 26); x.fill(); x.strokeStyle = c; x.lineWidth = 6; x.stroke(); x.fillStyle = c; x.beginPath(); x.arc(64, h / 2, 26, 0, 7); x.fill(); x.strokeStyle = '#0b241d'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); if (ok) { x.moveTo(52, 65); x.lineTo(61, 75); x.lineTo(77, 53); } else { x.moveTo(64, 50); x.lineTo(64, 67); x.moveTo(64, 79); x.lineTo(64, 79.5); } x.stroke(); x.fillStyle = '#f3ead6'; x.font = '600 62px "Barlow Condensed"'; x.textBaseline = 'middle'; let s = 62; while (x.measureText(stop.name).width > w - 140) x.font = `600 ${--s}px "Barlow Condensed"`; x.fillText(stop.name, 108, h / 2 + 4); });
  const y = Math.max(terrain.at(stop.x, stop.z), 0), sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, sizeAttenuation: false, depthTest: false, fog: false })); sp.scale.set(.15, .0375, 1); sp.position.set(stop.x, y + 26, stop.z); sp.renderOrder = 13; g.add(sp); const pole = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 24, 6), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .8, fog: false })); pole.position.set(stop.x, y + 12, stop.z); g.add(pole); return g;
}
