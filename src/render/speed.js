import * as THREE from 'three';
import { Kit, canvasTex } from './kit.js';
import { wheelsets, rollAll } from './steam.js';
export const SPEED_LIVERIES = {
  arctic: { name: 'Arctic white', base: '#eef1f3', band: '#15324f', stripe: '#d5402b', roof: '#c9d0d5' },
  ember:  { name: 'Ember red', base: '#b3261c', band: '#1c1d20', stripe: '#f0ede4', roof: '#7f1b14' },
  mint:   { name: 'Sea green', base: '#e9ede8', band: '#0d6b5e', stripe: '#0d6b5e', roof: '#bfcac5' },
  night:  { name: 'Night silver', base: '#5d666e', band: '#14171a', stripe: '#e0a63a', roof: '#474e55' },
};
const W = 1.5, TOP = 3.75, BOT = .55;
// Body cross-section: v 0..1 runs from the bottom centre, up the right side, over the roof and back down the left.
function section(v, w, top, bot) {
  const a = v * Math.PI * 2 - Math.PI / 2, n = 3.4, c = Math.cos(a), s = Math.sin(a), cy = (top + bot) / 2, hh = (top - bot) / 2;
  const z = Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * w, y = cy + Math.sign(s) * Math.pow(Math.abs(s), 2 / n) * hh;
  return [y, z * (y > cy ? 1 - .1 * Math.pow((y - cy) / hh, 2) : 1)];
}
function loft(len, nose) {                                       // nose = length of the taper at +x
  const NU = nose ? 70 : 6, NV = 48, pos = [], uv = [], idx = [];
  for (let i = 0; i <= NU; i++) {
    const u = nose ? 1 - Math.pow(1 - i / NU, 1.7) : i / NU, x = -len / 2 + u * len, t = nose ? Math.max(0, (x - (len / 2 - nose)) / nose) : 0;
    const top = TOP - (TOP - 1.02) * Math.pow(t, 2.1) , w = W * Math.sqrt(Math.max(.0004, 1 - Math.pow(t, 3.2))) * (1 - .12 * t), bot = BOT + .1 * t * t;
    const tt = Math.max(bot + .02, top - (t > .9 ? (t - .9) * 3.2 * (top - bot) : 0));
    for (let j = 0; j <= NV; j++) { const [y, z] = section(j / NV, w, tt, bot); pos.push(x, y, z); uv.push(u, j / NV); }
  }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function skin(L, end, len) {
  const H = 1024, WW = 2048; const paint = (g, rough) => {
    const Y = v => H * (1 - v), sides = [[v => v, 1], [v => 1 - v, -1]], pick = (c, r) => g.fillStyle = rough ? `rgb(0,${r},${rough === 2 ? 0 : 30})` : c;
    pick(L.base, 80); g.fillRect(0, 0, WW, H); pick(L.roof, 120); g.fillRect(0, Y(.62), WW, Y(.38) - Y(.62));
    const e = end ? .60 : 1;
    for (const [f] of sides) {
      const rect = (u0, u1, v0, v1, c, r) => { pick(c, r); const a = Y(f(v0)), b = Y(f(v1)); g.fillRect(u0 * WW, Math.min(a, b), (u1 - u0) * WW, Math.abs(a - b)); };
      rect(0, 1, .0, .085, '#3a4046', 150); rect(0, end ? .9 : 1, .262, .345, L.band, 40); rect(0, end ? .97 : 1, .15, .163, L.stripe, 80);
      for (let u = .1; u < e - .05; u += 1.75 / len) { const a = Y(f(.272)), b = Y(f(.335)); g.fillStyle = rough ? 'rgb(0,14,60)' : '#0d1318'; g.beginPath(); g.roundRect(u * WW, Math.min(a, b), 1.35 / len * WW, Math.abs(a - b), 12); g.fill(); if (!rough) { g.fillStyle = 'rgba(255,226,170,.22)'; g.fillRect(u * WW + 6, Math.min(a, b) + 8, 1.35 / len * WW - 12, Math.abs(a - b) - 16); } }
      for (const u of end ? [.03, e - .02] : [.03, .965 - .9 / len]) { const a = Y(f(.112)), b = Y(f(.352)); g.strokeStyle = rough ? 'rgb(0,160,0)' : 'rgba(20,26,32,.75)'; g.lineWidth = 4; g.strokeRect(u * WW, Math.min(a, b), 1.0 / len * WW, Math.abs(a - b)); }
    }
    if (end) { // windscreen wraps over the top of the nose
      g.fillStyle = rough ? 'rgb(0,10,80)' : '#0a0f14'; g.beginPath(); g.moveTo(.715 * WW, Y(.60)); g.quadraticCurveTo(.70 * WW, Y(.5), .715 * WW, Y(.40)); g.lineTo(.80 * WW, Y(.385)); g.quadraticCurveTo(.825 * WW, Y(.5), .80 * WW, Y(.615)); g.closePath(); g.fill();
      for (const c of [.335, .665]) { g.fillStyle = rough ? 'rgb(0,10,0)' : '#0a0f14'; g.beginPath(); g.ellipse(.93 * WW, Y(c), 60, 30, 0, 0, 7); g.fill(); if (!rough) { g.fillStyle = '#fffbe8'; g.beginPath(); g.ellipse(.935 * WW, Y(c), 34, 15, 0, 0, 7); g.fill(); } }
    }
  };
  return new THREE.MeshPhysicalMaterial({ map: canvasTex(WW, H, g => paint(g, 0)), roughnessMap: canvasTex(WW, H, g => paint(g, 1), false), metalnessMap: null, roughness: 1, metalness: .1, clearcoat: .8, clearcoatRoughness: .12, side: THREE.FrontSide });
}
const cache = {};
export function buildSpeedCar(end, liv = 'arctic', panto = false) {
  const key = `${end}${liv}${panto}`; let c = cache[key];
  if (!c) {
    const L = SPEED_LIVERIES[liv], len = end ? 23.4 : 20.6, g = new THREE.Group(), body = new THREE.Mesh(loft(len, end ? 8.6 : 0), skin(L, end, len)); body.castShadow = body.receiveShadow = true; g.add(body);
    const k = new Kit(), t = len / 2 - (end ? 4.9 : 3.2), tb = -len / 2 + 3.2;
    k.box('iron', '#1d2023', len - (end ? 5 : 1), .3, 2.2, end ? -1.8 : 0, .62, 0);
    for (const x of [t, tb]) { k.both((k, s) => { k.box('iron', '#2c3135', 3.1, .34, .16, x, .58, 1.06 * s); k.cz('iron', '#4a5157', .17, .24, x - .55, .72, 1.08 * s, 14); k.cz('iron', '#4a5157', .17, .24, x + .55, .72, 1.08 * s, 14); for (const d of [-1.2, 1.2]) k.box('iron', '#14171a', .4, .34, .26, x + d, .48, 1.05 * s); }); k.box('iron', '#1d2023', .6, .3, 2, x, .62, 0); }
    // gangway bellows and roof gear
    const by = 2.15; for (let i = 0; i < 4; i++) k.box('matte', '#1a1c1e', .1, 2.75 - (i % 2) * .16, 2.5 - (i % 2) * .16, -len / 2 - .05 - i * .1, by, 0); if (!end) for (let i = 0; i < 4; i++) k.box('matte', '#1a1c1e', .1, 2.75 - (i % 2) * .16, 2.5 - (i % 2) * .16, len / 2 + .05 + i * .1, by, 0);
    for (const x of end ? [-6.5, -1.5] : [-5.5, 5.5]) { k.box('paint', L.roof, 3.4, .2, 1.6, x, TOP + .02, 0); for (let i = 0; i < 6; i++) k.box('iron', '#3b4248', .3, .02, 1.3, x - 1.3 + i * .52, TOP + .13, 0); }
    if (panto) { const x = 0, y = TOP; for (const z of [-.5, .5]) for (const q of [-.6, .6]) k.cy('matte', '#6b2f22', .07, .28, x + q, y + .12, z, 10); k.box('metal', '#7a8288', 1.5, .07, 1.2, x, y + .28, 0); k.both((k, s) => { k.bar('metal', '#7a8288', .035, [x - .6, y + .3, .42 * s], [x + .75, y + .95, .3 * s]); k.bar('metal', '#7a8288', .03, [x + .75, y + .95, .3 * s], [x - .1, y + 1.62, .5 * s]); }); k.bar('metal', '#c3c8cc', .04, [x - .1, y + 1.62, -.85], [x - .1, y + 1.62, .85]); }
    g.add(k.build()); c = cache[key] = { group: g, bf: t, br: tb, len };
  }
  const g = c.group.clone(), ws = wheelsets(g, [c.bf - 1.2, c.bf + 1.2, c.br - 1.2, c.br + 1.2], .44);
  return { group: g, bf: c.bf, br: c.br, len: c.len, update: rollAll(ws), eye: end ? new THREE.Vector3(len0(c) - 6.4, 2.75, 0) : null };
}
const len0 = c => c.len / 2;
