import * as THREE from 'three';
import { Kit, lettering, canvasTex } from './kit.js';
import { wheelsets, rollAll } from './steam.js';
// The local: stainless city cars with ribbed sides, real door openings, and doors that slide.
export const METRO_LIVERIES = Object.fromEntries([['red', 'Signal red', '#c8362a'], ['blue', 'Harbor blue', '#1f5fa8'], ['green', 'Park green', '#2c8a4b'], ['amber', 'Amber', '#e39a1f']].map(([k, name, c]) => [k, { name, stripe: c, base: '#c6cbcf', band: c }]));
const W = 1.46, F = 1.08, EAVE = 3.22, L = 14.4, DOORS = [-5.25, -1.75, 1.75, 5.25], STEEL = '#c6cbcf', DARK = '#23272a';
function sideShape() {
  const s = new THREE.Shape(); s.moveTo(-L / 2, F - .12); s.lineTo(L / 2, F - .12); s.lineTo(L / 2, EAVE); s.lineTo(-L / 2, EAVE); s.closePath();
  const hole = (x, w, y0, y1) => { const p = new THREE.Path(); p.moveTo(x - w / 2, y0); p.lineTo(x + w / 2, y0); p.lineTo(x + w / 2, y1); p.lineTo(x - w / 2, y1); p.closePath(); s.holes.push(p); };
  for (const x of DOORS) hole(x, 1.3, F, 2.98); for (const x of [-3.5, 0, 3.5]) hole(x, 1.55, 1.98, 2.82); for (const x of [-6.6, 6.6]) hole(x, .62, 1.98, 2.82); return s;
}
function leaf(k, x, z) { k.box('metal', '#b9bfc4', .64, 1.9, .045, x, F + .95, z); k.box('glass', '#26323a', .4, .85, .05, x, 2.38, z); k.box('iron', DARK, .03, 1.9, .05, x + (x > 0 ? 0 : 0) + .31, F + .95, z); }
const cache = {};
export function buildMetroCar(livery = 'red', lead = false) {
  const key = `${livery}${lead}`; let c = cache[key];
  if (!c) {
    const S = METRO_LIVERIES[livery].stripe, g = new THREE.Group(), k = new Kit(), shape = sideShape();
    for (const z of [W - .06, -W]) k.extrude('metal', STEEL, shape, .06, 0, 0, z);
    k.both((k, s) => {                                           // ribs, stripe, window glass and rubber
      const z = (W + .012) * s; for (const [a, b] of [[-L / 2 + .1, -5.98], [-4.52, -2.48], [-1.02, 1.02], [2.48, 4.52], [5.98, L / 2 - .1]]) { for (let i = 0; i < 6; i++) k.box('metal', i % 2 ? '#aeb5ba' : '#d5dadd', b - a, .055, .03, (a + b) / 2, 1.06 + i * .11, z); k.box('paint', S, b - a, .13, .025, (a + b) / 2, 1.8, z); }
      k.box('paint', S, L - .1, .1, .025, 0, 3.12, z); for (const x of [-3.5, 0, 3.5]) { k.box('glass', '#2b3a42', 1.5, .8, .02, x, 2.4, (W - .035) * s); k.box('iron', DARK, .04, .84, .05, x, 2.4, (W - .02) * s); } for (const x of [-6.6, 6.6]) k.box('glass', '#2b3a42', .58, .8, .02, x, 2.4, (W - .035) * s);
      for (const x of DOORS) { k.box('iron', DARK, 1.36, .05, .08, x, 3.0, (W - .01) * s); k.box('glow', '#ffb347', .16, .05, .03, x, 3.09, (W + .03) * s); k.box('metal', '#8f979c', 1.3, .04, .16, x, F - .02, (W + .02) * s); }
      for (const x of DOORS) if (s < 0) { leaf(k, x - .325, -(W - .1)); leaf(k, x + .325, -(W - .1)); }                                       // far side doors stay shut
      for (const x of [-3.5, 0, 3.5]) { k.box('matte', '#d9752b', 1.9, .1, .5, x, 1.55, (W - .4) * s); k.box('matte', '#e3a13a', 1.9, .5, .08, x, 1.8, (W - .14) * s); }
    });
    const roof = new THREE.Shape(); roof.moveTo(-W - .02, EAVE); roof.quadraticCurveTo(-W, 3.62, -.9, 3.72); roof.quadraticCurveTo(0, 3.8, .9, 3.72); roof.quadraticCurveTo(W, 3.62, W + .02, EAVE); roof.lineTo(W - .1, EAVE); roof.quadraticCurveTo(0, 3.6, -W + .1, EAVE); roof.closePath();
    k.extrude('metal', '#aab1b6', roof, L, -L / 2, 0, 0, 0, Math.PI / 2, 0, 0, 12); for (const x of [-4.4, 4.4]) { k.box('iron', '#8a9196', 2.6, .22, 1.5, x, 3.82, 0); for (let i = 0; i < 6; i++) k.box('iron', '#4b5257', .08, .03, 1.3, x - 1.1 + i * .44, 3.94, 0); }
    k.box('matte', '#5a5550', L - .1, .08, W * 2 - .12, 0, F - .05, 0); k.box('matte', '#e9e6dc', L - .2, .05, W * 2 - .3, 0, 3.24, 0); for (const z of [-.5, .5]) k.box('glow', '#fff1d0', L - 1, .03, .14, 0, 3.2, z);        // lit interior
    for (const x of [-5.25, -1.75, 1.75, 5.25]) for (const z of [-.55, .55]) k.cy('metal', '#d8dde0', .025, 2.1, x, 2.15, z, 8);
    for (const e of [1, -1]) {                                   // ends
      const f = new THREE.Shape(); f.moveTo(-W, F - .12); f.lineTo(W, F - .12); f.lineTo(W, EAVE); f.quadraticCurveTo(0, 4.2, -W, EAVE); f.closePath(); for (const [z, w, y0, y1] of [[0, .72, 1.95, 2.85], [-.95, .68, 1.95, 2.85], [.95, .68, 1.95, 2.85]]) { const p = new THREE.Path(); p.moveTo(z - w / 2, y0); p.lineTo(z + w / 2, y0); p.lineTo(z + w / 2, y1); p.lineTo(z - w / 2, y1); p.closePath(); f.holes.push(p); }
      k.extrude('metal', STEEL, f, .08, e > 0 ? L / 2 - .08 : -L / 2, 0, 0, 0, Math.PI / 2, 0); const x = (L / 2 + .02) * e; for (const z of [0, -.95, .95]) k.box('glass', '#1b252b', .03, .9, z ? .68 : .72, x - .06 * e, 2.4, z); k.box('iron', DARK, .04, 1.9, .05, x, 2.02, .42); k.box('iron', DARK, .04, 1.9, .05, x, 2.02, -.42);
      for (const z of [-1.0, 1.0]) k.box('paint', S, .03, .5, .8, x, 1.5, z); k.box('iron', '#3a4046', .5, .2, .3, x + .2 * e, .8, 0); for (const z of [-.62, .62]) k.pipe('iron', DARK, .03, [[x, 1.0, z], [x + .35 * e, .8, z], [x + .5 * e, .85, z]], 8);
    }
    if (lead) for (const e of [1]) { const x = L / 2 + .04; for (const z of [-1.0, 1.0]) { k.cx('iron', DARK, .15, .06, x, 1.32, z, 18); k.cx('glow', '#fff8e2', .11, .03, x + .04, 1.32, z, 18); k.cx('glow', '#ff3b26', .05, .03, x + .03, 1.62, z, 12); } k.box('iron', '#0d1012', .05, .3, 1.5, x - .03, 3.12, 0); }
    // underside and trucks
    k.box('iron', DARK, L - .4, .22, 2.4, 0, F - .22, 0); for (const [x, w] of [[-1.7, 1.5], [.2, 1.2], [1.9, 1.3]]) k.box('iron', '#3b4146', w, .42, 2.3, x, .66, 0);
    const t = 4.95; for (const x of [t, -t]) k.both((k, s) => { k.box('iron', '#30363a', 2.7, .24, .14, x, .56, 1.0 * s); k.box('iron', '#30363a', .5, .34, .2, x, .72, 1.02 * s); for (const d of [-.95, .95]) { k.box('iron', '#1c2023', .36, .32, .22, x + d, .46, 1.02 * s); k.cz('metal', '#8a9196', .08, .26, x + d, .44, 1.03 * s, 10); } k.box('iron', '#5d4b33', .7, .06, .3, x, .3, 1.24 * s); });
    g.add(k.build());
    if (lead) { const n = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .26), new THREE.MeshBasicMaterial({ toneMapped: false, map: canvasTex(512, 96, (c, w, h) => { c.fillStyle = '#0d1012'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffb02e'; c.font = '700 78px "Barlow Condensed"'; c.textAlign = 'center'; c.textBaseline = 'middle'; let s = 78; while (c.measureText('ALL STOPS LOCAL').width > w - 24) c.font = `700 ${--s}px "Barlow Condensed"`; c.fillText('ALL STOPS LOCAL', w / 2, h / 2 + 5); }) })); n.position.set(L / 2 + .045, 3.12, 0); n.rotation.y = Math.PI / 2; g.add(n); }
    for (const s of [1, -1]) { const n = lettering('GRANITE & WILLOW TRANSIT', 3.6, .15, '#3a4247'); n.position.set(0, 2.94, (W + .006) * s); if (s < 0) n.rotation.y = Math.PI; g.add(n); }
    const D = [new Kit(), new Kit()]; for (const x of DOORS) { leaf(D[0], x - .325, W - .1); leaf(D[1], x + .325, W - .1); } c = cache[key] = { g, doors: D.map(d => d.build()), t };
  }
  const g = c.g.clone(), a = c.doors[0].clone(), b = c.doors[1].clone(); g.add(a, b); const ws = wheelsets(g, [c.t - .95, c.t + .95, -c.t - .95, -c.t + .95]);
  return { group: g, bf: c.t, br: -c.t, len: L, update: rollAll(ws), doors: (k) => { a.position.x = -.62 * k; b.position.x = .62 * k; }, eye: new THREE.Vector3(L / 2 + .2, 2.62, .35) };
}
