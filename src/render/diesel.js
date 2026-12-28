import * as THREE from 'three';
import { Kit, poly, lettering } from './kit.js';
import { wheelsets, rollAll } from './steam.js';
// Six-axle road diesel: low short hood, wide-view cab, long hood with grilles and roof fans, walkways and rails.
export const DIESEL_LIVERIES = { orange: { name: 'Harbor orange', body: '#d2691f', trim: '#1b2a33' }, blue: { name: 'Freight blue', body: '#1f4a7a', trim: '#f0c23c' }, green: { name: 'Granite green', body: '#1e5a41', trim: '#e6dcc0' }, gray: { name: 'Steel gray', body: '#5f6a72', trim: '#c8362a' } };
const BLK = '#1a1c1e', DK = '#2a2e31', ST = '#c3c8cc', L = 17.8;
export function buildDiesel(livery = 'orange') {
  const C = DIESEL_LIVERIES[livery] || DIESEL_LIVERIES.orange, g = new THREE.Group(), k = new Kit(), y0 = 1.55, B = C.body, T = C.trim;
  k.box('iron', BLK, L - .5, .3, 2.9, 0, y0 - .15, 0); k.box('iron', BLK, L - 5.5, .36, 1.2, 0, y0 - .45, 0); k.both((k, s) => k.box('paint', T, L - .6, .16, .04, 0, y0 - .06, 1.47 * s));
  // long hood
  const hx0 = -8.1, hx1 = 3.35, hl = hx1 - hx0, hc = (hx0 + hx1) / 2; k.box('paint', B, hl, 2.35, 1.86, hc, y0 + 1.17, 0); const top = new THREE.Shape(); top.moveTo(-.93, 0); top.lineTo(-.7, .22); top.lineTo(.7, .22); top.lineTo(.93, 0); top.closePath(); k.extrude('paint', B, top, hl, hx0, y0 + 2.34, 0, 0, Math.PI / 2, 0);
  k.both((k, s) => {
    for (let i = 0; i < 11; i++) { const x = -5.2 + i * .74; k.box('paint', B, .66, 1.5, .04, x, y0 + .95, .945 * s); k.box('iron', DK, .05, .16, .05, x + .24, y0 + 1.0, .965 * s); }                    // engine doors
    for (const [x, w] of [[-7.1, 1.5], [2.3, 1.6]]) { k.box('iron', '#14171a', w, .85, .05, x, y0 + 1.72, .94 * s); for (let i = 0; i < 7; i++) k.box('iron', '#454c51', w, .035, .08, x, y0 + 1.38 + i * .115, .95 * s, .5 * s); }
    k.box('paint', T, hl, .1, .05, hc, y0 + 1.98, .94 * s); k.box('paint', T, 4.6, .34, .045, -2.2, y0 + .12, .945 * s);
    for (let i = 0; i < 13; i++) k.cy('metal', T, .022, 1.02, -8.2 + i * .98, y0 + .5, 1.4 * s, 6); k.bar('metal', T, .024, [-8.2, y0 + 1.0, 1.4 * s], [3.56, y0 + 1.0, 1.4 * s]); k.bar('metal', T, .018, [-8.2, y0 + .55, 1.4 * s], [3.56, y0 + .55, 1.4 * s]);
    for (const e of [1, -1]) { for (let i = 0; i < 4; i++) k.box('iron', DK, .5, .05, .5, (L / 2 - .62) * e, y0 - .35 - i * .27, 1.2 * s); k.cy('metal', T, .025, 1.9, (L / 2 - .36) * e, y0 + .1, 1.43 * s, 6); k.cy('metal', T, .025, 1.9, (L / 2 - .92) * e, y0 + .1, 1.43 * s, 6); }
  });
  for (const x of [-7.4, -6.2, -5.0]) { k.cy('iron', DK, .5, .2, x, y0 + 2.62, 0, 24); k.cy('iron', '#4c5459', .44, .06, x, y0 + 2.74, 0, 24); for (let i = 0; i < 4; i++) k.box('iron', '#8a9196', .86, .03, .06, x, y0 + 2.78, 0, 0, i * .785, 0); }
  k.box('iron', DK, 1.1, .34, .62, -1.6, y0 + 2.7, 0); k.box('iron', BLK, .8, .1, .34, -1.6, y0 + 2.9, 0); k.box('iron', DK, 1.5, .3, 1.5, 1.4, y0 + 2.66, 0); for (const z of [-.5, .5]) k.cy('iron', '#4c5459', .36, .08, 1.4, y0 + 2.84, z * .7, 18);
  // cab and nose
  const w = 1.44, cx0 = 3.35, cx1 = 6.0, cs = poly([[cx0, y0], [cx1, y0], [cx1, y0 + 1.45], [cx1 - .32, y0 + 2.35], [cx0, y0 + 2.45]]), hole = (x, W, a, b) => { const p = new THREE.Path(); p.moveTo(x, y0 + a); p.lineTo(x + W, y0 + a); p.lineTo(x + W, y0 + b); p.lineTo(x, y0 + b); p.closePath(); cs.holes.push(p); }; hole(3.6, .86, 1.4, 2.12); hole(4.62, .86, 1.4, 2.12);
  for (const z of [w - .07, -w]) k.extrude('paint', B, cs, .07, 0, 0, z); k.both((k, s) => { for (const x of [4.03, 5.05]) k.box('glass', '#17222a', .84, .7, .03, x, y0 + 1.76, (w - .05) * s); k.box('matte', '#3b2b20', 1.9, .08, .14, 4.55, y0 + 1.36, (w + .03) * s); k.box('iron', DK, .06, .34, .3, 5.75, y0 + 1.7, (w + .2) * s); });
  k.box('paint', B, .08, 2.4, 2 * w - .1, cx0 + .04, y0 + 1.2, 0); k.box('paint', B, .08, 1.45, 2 * w - .1, cx1 - .04, y0 + .72, 0); const roof = new THREE.Shape(); roof.moveTo(-w - .06, 0); roof.lineTo(-w * .7, .3); roof.lineTo(w * .7, .3); roof.lineTo(w + .06, 0); roof.closePath(); k.extrude('paint', T, roof, 2.62, cx0 - .1, y0 + 2.4, 0, 0, Math.PI / 2, 0);
  k.add(new THREE.BoxGeometry(.06, 1.02, 2 * w - .12), 'paint', B, cx1 - .17, y0 + 1.92, 0, 0, 0, .34); for (const z of [-.68, .68]) k.add(new THREE.BoxGeometry(.04, .74, 1.08), 'glass', '#17222a', cx1 - .125, y0 + 1.94, z, 0, 0, .34);
  k.box('paint', B, 2.15, 1.3, 1.9, 7.05, y0 + .65, 0); k.add(new THREE.BoxGeometry(2.12, .1, 1.9), 'paint', B, 7.05, y0 + 1.36, 0, 0, 0, -.06); k.box('paint', T, .05, .42, 1.92, 8.13, y0 + .38, 0); k.box('iron', DK, .06, 1.05, .62, 8.12, y0 + .62, 0);
  // ends: lights, plow, couplers, hoses
  for (const e of [1, -1]) { const x = (L / 2 - .2) * e; k.box('iron', BLK, .2, .75, 2.9, x, y0 - .32, 0); k.extrude('iron', DK, poly([[0, 0], [.55 * e, -.5], [.5 * e, -.62], [-.1 * e, -.62]]), 2.6, x, y0 - .5, -1.3); k.box('iron', DK, .5, .2, .24, x + .3 * e, .95, 0); k.box('iron', DK, .2, .36, .3, x + .52 * e, .95, 0); for (const z of [-.55, .55]) k.pipe('iron', BLK, .03, [[x, 1.2, z], [x + .3 * e, .9, z], [x + .42 * e, .95, z]], 8); for (const z of [-1.05, 1.05]) k.cx('glow', '#fff3cf', .09, .05, x + .12 * e, y0 + .12, z, 12); k.bar('metal', T, .024, [x, y0 + 1.0, -.6], [x, y0 + 1.0, .6]); for (const z of [-.6, .6]) k.cy('metal', T, .022, 1.0, x, y0 + .5, z, 6); }
  for (const z of [-.13, .13]) { k.cx('glow', '#fff8e0', .1, .05, cx1 + .1, y0 + 2.52, z, 14); k.cx('glow', '#fff3cf', .09, .05, hx0 - .05, y0 + 2.2, z, 12); } k.box('iron', '#0d1012', .06, .26, 1.0, cx1 + .04, y0 + 2.52, 0); for (const [x, l] of [[4.2, .5], [4.35, .38], [4.05, .32]]) k.cx('metal', '#b9bfc3', .05, l, x, y0 + 2.86, .25 + (x - 4.2) * .9, 10, .1);
  // fuel tank and trucks
  k.box('iron', DK, 4.0, .72, 2.4, 0, .84, 0); k.both((k, s) => { k.cx('iron', DK, .2, 3.4, 0, 1.34, 1.2 * s, 14); for (const x of [-1.8, 1.8]) k.box('iron', '#4c5459', .08, .74, .06, x, .84, 1.22 * s); });
  const t = 5.55; for (const x of [t, -t]) k.both((k, s) => { const z = 1.02 * s; k.box('iron', '#33393d', 4.5, .26, .16, x, .82, z); k.box('iron', '#33393d', 3.6, .2, .14, x, 1.08, z); for (const d of [-1.7, 0, 1.7]) { k.box('iron', '#23282b', .5, .46, .24, x + d, .54, z); k.cz('metal', '#8a9196', .13, .1, x + d, .54, z + .14 * s, 14); } for (const d of [-.85, .85]) for (const q of [-.16, .16]) k.cy('iron', '#5b6368', .1, .4, x + d + q, .72, z + .05 * s, 8); });
  g.add(k.build()); const ws = wheelsets(g, [t - 1.7, t, t + 1.7, -t - 1.7, -t, -t + 1.7], .52);
  for (const s of [1, -1]) { const a = lettering('GRANITE & WILLOW', 5.4, .46, T, { spacing: .05 }), b = lettering('7042', 1.1, .42, T); a.position.set(-2.2, y0 + 1.42, .985 * s); b.position.set(4.6, y0 + .7, (w + .012) * s); if (s < 0) a.rotation.y = b.rotation.y = Math.PI; g.add(a, b); }
  return { group: g, update: rollAll(ws), len: L, bf: t, br: -t, stack: new THREE.Vector3(-1.6, y0 + 3.0, 0), eye: new THREE.Vector3(6.25, y0 + 2.0, .6), diesel: true };
}
const BOX = ['#b5402b', '#2c5f8a', '#c98a24', '#3c7a55', '#8b8f92', '#6d3a5a'];
export function containerCar(under, truckKit) {                   // one 40 ft box, or two 20s, on a skeleton flat
  return (i) => {
    const g = new THREE.Group(), k = new Kit(), l = 12.6; under(k, l, 1.0); k.box('iron', DK, l - .4, .12, 2.5, 0, 1.06, 0);
    const box = (x, len, c) => { k.box('paint', c, len, 2.5, 2.36, x, 2.4, 0); const n = Math.round(len / .31); k.both((k, s) => { for (let j = 0; j < n; j++) k.box('paint', c, .15, 2.24, .07, x - len / 2 + .2 + j * (len - .4) / (n - 1), 2.4, 1.19 * s); k.box('paint', c, len, .13, .1, x, 3.6, 1.18 * s); k.box('paint', c, len, .13, .1, x, 1.2, 1.18 * s); for (const e of [1, -1]) k.box('paint', c, .13, 2.5, .13, x + e * (len / 2 - .05), 2.4, 1.17 * s); }); for (const e of [1, -1]) { k.box('iron', '#c9ced1', .04, 2.2, .05, x + e * (len / 2 + .02), 2.4, .3); k.box('iron', '#c9ced1', .04, 2.2, .05, x + e * (len / 2 + .02), 2.4, -.3); } };
    if (i % 3 === 2) { box(-3.05, 5.9, BOX[4]); box(3.05, 5.9, BOX[1]); } else box(0, 12.0, BOX[(i * 2) % 6]);
    const t = l / 2 - 1.75; truckKit(k, t); truckKit(k, -t); g.add(k.build()); for (const s of [1, -1]) { const a = lettering(['HARBOR LINES', 'TRI-RIVER', 'NORTH SOUND'][i % 3], 4.2, .7, '#f3ead6'); a.position.set(i % 3 === 2 ? 3.05 * s : 0, 2.55, 1.232 * s); if (s < 0) a.rotation.y = Math.PI; g.add(a); } const ws = wheelsets(g, [t - .88, t + .88, -t - .88, -t + .88]); return { group: g, bf: t, br: -t, update: rollAll(ws) };
  };
}
