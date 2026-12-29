import * as THREE from 'three';
import { Kit, poly, roundRect, lettering, canvasTex } from './kit.js';

// Steam locomotives and tender, built from measured parts. 1 unit = 1 m on the model.
// Forward is +x, up is +y, rail tops are y = 0.
const BLK = '#17191b', GRAPH = '#3a3d40', STEEL = '#c3c8cc', DARK = '#26292b', BRASS = '#d9a441', COPPER = '#b8693c', RED = '#a3261b';
export const LIVERIES = {
  night:  { name: 'Midnight', body: '#14233f', cab: '#14233f', trim: '#e2b04e', wheel: '#7c2018', tire: '#8f969b', hide: true },
  black:  { name: 'Coal black', body: '#1b1d1f', cab: '#1f2224', trim: '#d9a441', wheel: '#232527', tire: '#8f969b' },
  green:  { name: 'Forest green', body: '#1c4a34', cab: '#1c4a34', trim: '#e2b04e', wheel: '#7c2018', tire: '#8f969b' },
  blue:   { name: 'Lake blue', body: '#1b3f66', cab: '#1b3f66', trim: '#dfe3e6', wheel: '#1b3f66', tire: '#8f969b' },
  maroon: { name: 'Crimson', body: '#6a1a1f', cab: '#6a1a1f', trim: '#e2b04e', wheel: '#6a1a1f', tire: '#8f969b' },
};
const DIM = {
  consolidation: { r: .74, cr: .33, drivers: [2.95, 1.33, -.29, -1.91], main: 2, axis: 2.82, rb: .93, x0: -3.0, x1: 4.7, sb: 6.45, cyl: 5.0, cylY: .92, pilot: [5.55], pr: .43, trail: null, cab: -4.75, front: 7.0, back: -7.35, stack: 5.65, len: 15.1, num: '2814' },
  pacific:       { r: .99, cr: .36, drivers: [2.75, .62, -1.51], main: 1, axis: 3.08, rb: .97, x0: -3.3, x1: 5.5, sb: 7.35, cyl: 5.75, cylY: 1.05, pilot: [4.95, 6.6], pr: .46, trail: -4.35, cab: -5.5, front: 8.0, back: -8.2, stack: 6.5, len: 16.9, num: '4622' },
};

function spokedWheel(r, spokes, L, { weight = 0, pin = 0, cr = 0 } = {}) {   // faces +z
  const k = new Kit();
  k.add(new THREE.LatheGeometry([[r - .075, -.06], [r - .075, .07], [r - .01, .075], [r, .05], [r, -.04], [r + .035, -.05], [r + .035, -.08], [r - .075, -.06]].map(p => new THREE.Vector2(...p)), 44), 'metal', L.tire, 0, 0, 0, -Math.PI / 2);
  k.add(new THREE.TorusGeometry(r - .1, .042, 8, 44), 'paint', L.wheel);
  for (let i = 0; i < spokes; i++) { const a = i / spokes * 6.2832; k.add(new THREE.CylinderGeometry(.028, .045, r - .2, 6), 'paint', L.wheel, Math.sin(a) * r * .48, Math.cos(a) * r * .48, 0, 0, 0, -a); }
  k.cz('paint', L.wheel, .17, .2, 0, 0, .01, 20); k.cz('metal', STEEL, .085, .26, 0, 0, .02, 16);
  if (weight) { const s = new THREE.Shape(), a0 = Math.PI - weight, a1 = Math.PI + weight; s.absarc(0, 0, r - .12, a0, a1); s.closePath(); k.extrude('paint', L.wheel, s, .09, 0, 0, -.02, 0, 0, 0, .01, 16); }
  if (pin) { k.cz('paint', L.wheel, .12, .16, cr, 0, .02, 16); k.box('paint', L.wheel, cr, .18, .1, cr / 2, 0, .02); k.cz('metal', STEEL, .06, pin, cr, 0, pin / 2 + .05, 14); }
  return k;
}
function rodGeo(len, h, col, ends = .11) {                    // rod along +x from 0 to len, with eyes
  const k = new Kit();
  const s = poly([[0, -h * .8], [len, -h], [len, h], [0, h * .8]]);
  k.extrude('metal', col, s, .05, 0, 0, -.025, 0, 0, 0, .008);
  k.box('metal', '#8d9296', len - .5, h * .8, .062, len / 2, 0, 0);          // fluted face
  for (const x of [0, len]) { k.cz('metal', STEEL, ends, .085, x, 0, 0, 18); k.cz('metal', BRASS, ends * .5, .1, x, 0, 0, 12); }
  return k;
}

export function buildLoco(type, livery = 'black') {
  const D = DIM[type], L = LIVERIES[livery], g = new THREE.Group(), k = new Kit(), { r, axis: ay, rb } = D, drv = D.drivers;
  // ---- frames and running gear support ----
  const fx0 = D.back + .5, fx1 = D.front - .55, fy = r + .12;
  k.both((k, s) => {
    k.box('iron', BLK, fx1 - fx0, .3, .1, (fx0 + fx1) / 2, fy, .5 * s);
    for (const x of drv) { k.box('iron', BLK, .46, .62, .14, x, r, .5 * s); k.pipe('iron', DARK, .03, [[x - .55, fy + .34, .56 * s], [x, fy + .44, .56 * s], [x + .55, fy + .34, .56 * s]]); k.bar('iron', DARK, .03, [x - .55, fy + .34, .56 * s], [x - .55, fy + .1, .56 * s]); k.bar('iron', DARK, .03, [x + .55, fy + .34, .56 * s], [x + .55, fy + .1, .56 * s]); }
    // brake shoes
    for (const x of drv) { k.box('iron', GRAPH, .09, .42, .13, x - r - .07, r + .05, .74 * s, 0, 0, .12); k.bar('iron', GRAPH, .025, [x - r - .12, r + .5, .74 * s], [x - r - .1, r - .2, .74 * s]); }
  });
  k.box('iron', BLK, .35, .34, 1.1, fx1, fy, 0);
  // ---- boiler: slightly tapered courses with bands ----
  const bl = D.x1 - D.x0, prof = [];
  prof.push([rb + .07, 0], [rb + .07, bl * .38], [rb, bl * .62], [rb, bl]);
  k.lathe('paint', L.body, prof, 48, D.x0, ay, 0, 0, 0, -Math.PI / 2);
  for (let i = 0; i <= 6; i++) { const t = i / 6, R = t < .38 ? rb + .07 : t < .62 ? rb + .07 * (1 - (t - .38) / .24) : rb; k.cx(i === 0 || i === 6 ? 'metal' : 'paint', i === 0 || i === 6 ? L.trim : L.body, R + .018, .07, D.x0 + bl * t, ay, 0, 48); }
  // smokebox and front
  const sl = D.sb - D.x1, sr = rb + .035;
  k.cx('iron', '#2b2d2f', sr, sl, D.x1 + sl / 2, ay, 0, 48);
  k.lathe('iron', '#2b2d2f', [[0, .2], [.34, .19], [.62, .12], [.72, .03], [.74, 0], [sr - .02, 0], [sr, -.03]], 48, D.sb, ay, 0, 0, 0, -Math.PI / 2);
  for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; k.cx('metal', GRAPH, .025, .05, D.sb + .02, ay + Math.cos(a) * (sr - .1), Math.sin(a) * (sr - .1), 6); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .39; k.box('metal', GRAPH, .05, .13, .06, D.sb + .05, ay + Math.cos(a) * .72, Math.sin(a) * .72, a); }
  k.cx('metal', STEEL, .07, .12, D.sb + .23, ay, 0, 14); k.box('metal', STEEL, .03, .36, .04, D.sb + .27, ay, 0, .5); k.box('metal', STEEL, .03, .36, .04, D.sb + .3, ay, 0, -.9);
  k.box('iron', GRAPH, .05, .08, .74, D.sb + .13, ay + .3, .42); k.box('iron', GRAPH, .05, .08, .74, D.sb + .13, ay - .3, .42); k.cy('iron', GRAPH, .04, .8, D.sb + .07, ay, .78, 8);
  k.add(new THREE.CylinderGeometry(.2, .2, .05, 28), 'metal', L.trim, D.sb + .2, ay - .38, 0, 0, 0, -Math.PI / 2);                 // number disc
  // saddle and cylinders
  k.extrude('iron', BLK, poly([[-.62, 0], [.62, 0], [.5, 1.25], [-.5, 1.25]]), 1.1, D.stack - .55 - .1, ay - 1.95, 0, 0, Math.PI / 2, 0);
  k.both((k, s) => {
    const z = 1.27 * s, cy = D.cylY;
    k.cx('paint', L.body, .43, 1.2, D.cyl, cy, z, 30); k.cx('metal', STEEL, .45, .07, D.cyl + .62, cy, z, 30); k.cx('metal', STEEL, .45, .07, D.cyl - .62, cy, z, 30); k.cx('metal', L.trim, .2, .1, D.cyl + .68, cy, z, 20);
    k.cx('paint', L.body, .27, 1.35, D.cyl, cy + .63, z - .04 * s, 24); k.cx('metal', STEEL, .28, .05, D.cyl + .69, cy + .63, z - .04 * s, 24); k.cx('metal', STEEL, .28, .05, D.cyl - .69, cy + .63, z - .04 * s, 24);
    k.box('paint', L.body, 1.1, .5, .5, D.cyl, cy + .3, z - .22 * s);
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; k.cx('metal', GRAPH, .022, .04, D.cyl + .66, cy + Math.cos(a) * .36, z + Math.sin(a) * .36, 6); }
    k.pipe('iron', '#2b2d2f', .15, [[D.stack - .1, ay + .35, .78 * s], [D.stack - .1, ay - .3, 1.12 * s], [D.cyl, cy + .85, 1.2 * s]], 14);          // steam pipe
    // crosshead guides
    const gx = D.cyl - .7, gl = 1.55;
    for (const y of [.17, -.17]) k.box('metal', '#9aa0a4', gl, .055, .12, gx - gl / 2, cy + y, z);
    k.box('iron', DARK, .1, .95, .1, gx - gl, cy + .32, z - .05 * s); k.box('iron', DARK, .1, .1, .75, gx - gl, cy + .7, z - .35 * s);
    k.cx('iron', DARK, .03, .3, D.cyl - .4, cy - .5, z, 8); k.cx('iron', DARK, .03, .3, D.cyl + .4, cy - .5, z, 8);
  });
  // ---- stack, domes, bell, generator ----
  const top = ay + sr;
  k.lathe('iron', '#232527', [[.62, -.12], [.5, .02], [.36, .1], [.31, .22], [.3, .85], [.36, .93], [.4, .96], [.4, 1.03], [.34, 1.06], [.27, 1.0], [.26, .4]], 32, D.stack, top - .05, 0);
  k.lathe('metal', L.trim, [[.355, .9], [.41, .95], [.41, 1.03], [.35, 1.05]], 32, D.stack, top - .045, 0);
  const dome = (x, R, h, trim) => { k.lathe('paint', L.body, [[R + .2, -.14], [R + .06, .0], [R, .12], [R, h * .62], [R * .9, h * .84], [R * .6, h * .97], [0, h]], 36, x, ay + rb - .02, 0); if (trim) k.lathe('metal', L.trim, [[R + .1, -.03], [R + .045, .06], [R + .01, .1]], 36, x, ay + rb - .015, 0); };
  const rby0 = Math.max(2 * r + .3, 1.95), dS = D.x0 + bl * .74, dM = D.x0 + bl * .42;
  dome(dS, .4, .72, true); dome(dM, .47, .84, true);
  k.both((k, s) => { for (const x of [drv[0] + .3, drv[1] + .3]) { const P = [], n = 9; for (let i = 0; i <= n; i++) { const t = i / n, A = .32 + t * 1.45, R = rb + .06; P.push([dS + (x - dS) * Math.min(1, t * 1.15), ay + Math.cos(A) * R, Math.sin(A) * R * s]); } P.push([x, rby0, 1.0 * s], [x, 2 * r + .1, .84 * s], [x + .05, 2 * r - .1, .8 * s]); k.pipe('metal', COPPER, .02, P, 44); } }); // sand pipes hug the boiler
  for (const z of [-.16, .16]) { k.cy('metal', BRASS, .07, .34, dM - .95, ay + rb + .22, z, 12, .05); k.cy('metal', STEEL, .035, .2, dM - .95, ay + rb + .45, z, 8); }       // safety valves
  k.cy('metal', BRASS, .055, .42, dM + .1, ay + rb + 1.0, .0, 12); k.cy('metal', BRASS, .085, .16, dM + .1, ay + rb + 1.2, 0, 12);                                     // whistle
  const bx = D.x0 + bl * .9; k.box('iron', DARK, .1, .5, .06, bx, ay + rb + .22, .26); k.box('iron', DARK, .1, .5, .06, bx, ay + rb + .22, -.26); k.bar('iron', DARK, .03, [bx, ay + rb + .45, -.28], [bx, ay + rb + .45, .28]);
  k.lathe('metal', BRASS, [[.0, .3], [.07, .3], [.11, .22], [.13, .08], [.2, -.02], [.18, -.02], [.1, .06]], 24, bx, ay + rb + .13, 0);
  k.cz('iron', DARK, .12, .3, D.x0 + .55, ay + rb + .22, .25, 14); k.box('iron', DARK, .3, .1, .4, D.x0 + .55, ay + rb + .06, .2);                                       // turbo-generator
  // ---- firebox and cab ----
  const fbx = D.cab - .05, fl = D.x0 - fbx + .02, fs = new THREE.Shape(), fr = rb + .1, by = -1.35;
  fs.moveTo(-1.18, by); fs.lineTo(-1.12, -.1); fs.absarc(0, 0, fr, Math.PI * .97, Math.PI * .03, true); fs.lineTo(1.18, by); fs.closePath();
  k.extrude('paint', L.body, fs, fl, fbx, ay, 0, 0, Math.PI / 2, 0, 0, 28);
  k.both((k, s) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) k.cz('metal', GRAPH, .025, .05, fbx + .3 + i * fl / 4.2, ay - .35 - j * .3, 1.15 * s, 6); });
  k.box('iron', '#1d1f20', fl + .5, .5, 1.7, fbx + fl / 2, ay + by - .2, 0);
  const cl = D.cab - D.back - .15, cx = D.cab - cl / 2, cw = 1.48, floor = 1.72, eave = ay + 1.02, cs = new THREE.Shape();
  const win = (x, w) => { const p = new THREE.Path(); p.moveTo(x, eave - .95); p.lineTo(x + w, eave - .95); p.lineTo(x + w, eave - .22); p.lineTo(x, eave - .22); p.closePath(); return p; };
  cs.moveTo(0, floor - .45); cs.lineTo(cl - .55, floor - .45); cs.lineTo(cl - .55, floor + .3); cs.quadraticCurveTo(cl - .2, floor + .9, cl - .22, eave - .2); cs.lineTo(cl - .02, eave); cs.lineTo(0, eave); cs.closePath();
  cs.holes.push(win(.28, .56), win(.94, .56));
  k.both((k, s) => {
    k.extrude('paint', L.cab, cs, .06, D.cab, 0, cw * s + (s > 0 ? -.06 : 0), 0, 0, 0);                                                                     // placed below, mirrored in x
  });
  // cab sides were drawn front-to-back along +x; rebuild mirrored so the opening faces the tender
  k.parts.paint.splice(-2, 2);
  k.at(D.cab, 0, 0, k => k.both((k, s) => {
    k.extrude('paint', L.cab, cs, .06, 0, 0, cw * s - .03, 0, 0, 0);
    for (const [x, w] of [[.28, .56], [.94, .56]]) { k.box('metal', L.trim, w + .08, .04, .09, x + w / 2, eave - .95, cw * s); k.box('metal', L.trim, w + .08, .04, .09, x + w / 2, eave - .22, cw * s); k.box('metal', L.trim, .04, .73, .09, x, eave - .585, cw * s); k.box('metal', L.trim, .04, .73, .09, x + w, eave - .585, cw * s); }
    k.box('matte', '#4a2d1c', 1.25, .07, .14, .9, eave - .99, (cw + .05) * s);                                                                                // arm rest
    k.bar('metal', L.trim, .022, [cl - .62, floor - .3, (cw + .06) * s], [cl - .3, eave - .3, (cw + .06) * s]);
    for (let i = 0; i < 3; i++) k.box('iron', DARK, .42, .035, .28, cl - .85, floor - .55 - i * .33, (cw - .12) * s); k.box('iron', DARK, .04, 1.0, .04, cl - .66, floor - .85, (cw - .02) * s); k.box('iron', DARK, .04, 1.0, .04, cl - 1.05, floor - .85, (cw - .02) * s);
  }), 0, 0, 0, [-1, 1, 1]);
  const front = new THREE.Shape(); front.moveTo(-cw, floor - .45); front.lineTo(cw, floor - .45); front.lineTo(cw, eave); front.quadraticCurveTo(0, eave + .62, -cw, eave); front.closePath();
  for (const s of [1, -1]) { const p = new THREE.Path(); p.moveTo(s * 1.36, eave - .72); p.lineTo(s * 1.36, eave - .08); p.lineTo(s * .98, eave - .02 + .1); p.lineTo(s * 1.16, eave - .72); p.closePath(); front.holes.push(p); }
  k.extrude('paint', L.cab, front, .06, D.cab - .06, 0, 0, 0, Math.PI / 2, 0);
  const roof = new THREE.Shape(); roof.moveTo(-cw - .16, eave - .06); roof.quadraticCurveTo(0, eave + .7, cw + .16, eave - .06); roof.lineTo(cw + .16, eave); roof.quadraticCurveTo(0, eave + .78, -cw - .16, eave); roof.closePath();
  k.extrude('iron', '#232527', roof, cl + .35, D.back - .05, 0, 0, 0, Math.PI / 2, 0, 0, 18); k.box('iron', '#232527', .8, .07, .9, cx, eave + .42, 0);
  k.box('matte', '#4b3a2a', cl, .08, cw * 2 - .1, cx, floor - .1, 0);
  // backhead: firedoor, gauges, throttle
  const bhx = D.cab - .12; k.cx('iron', '#202224', 1.0, .14, bhx, ay - .15, 0, 32); k.box('iron', '#101112', .06, .42, .56, bhx - .09, ay - .82, 0); k.box('glow', '#ff7a1f', .02, .1, .4, bhx - .125, ay - .82, 0);
  for (const [y, z, R] of [[.42, 0, .15], [.3, .38, .1], [.3, -.38, .1]]) { k.cx('metal', BRASS, R + .02, .06, bhx - .1, ay + y, z, 18); k.cx('matte', '#f4f0e2', R, .07, bhx - .105, ay + y, z, 18); }
  k.bar('metal', RED, .03, [bhx - .12, ay + .05, .1], [bhx - .3, ay + .05, .75]); for (const z of [-.5, .5]) { k.cy('metal', BRASS, .03, .4, bhx - .12, ay - .2, z, 8); k.box('matte', '#5a3220', .4, .1, .45, cx - .1, floor + .55, z * 2.1); }
  // ---- running boards, rails, ladders, front end ----
  const rby = Math.max(2 * r + .3, 1.95), rf = D.sb - .35;
  k.both((k, s) => {
    k.box('iron', '#232527', rf - D.cab, .06, .62, (rf + D.cab) / 2, rby, 1.2 * s); k.box('metal', L.trim, rf - D.cab, .05, .025, (rf + D.cab) / 2, rby - .01, 1.52 * s);
    k.pipe('iron', '#232527', .035, [[rf, rby, 1.2 * s], [rf + .5, rby - .5, 1.2 * s], [D.front - .5, fy + .42, 1.2 * s]], 10); for (let i = 1; i < 4; i++) k.box('iron', '#232527', .24, .04, .5, rf + i * (D.front - .5 - rf) / 4, rby - i * (rby - fy - .42) / 4 - .03, 1.15 * s);
    const hy = ay + .42, hz = Math.sqrt(sr * sr - .42 * .42) + .11; k.pipe('metal', STEEL, .024, [[D.cab + .05, hy, hz * s], [0, hy, hz * s], [D.sb - .2, hy, hz * s], [D.sb + .12, hy + .1, (hz - .3) * s], [D.sb + .14, ay + .8, .25 * s]], 40);
    for (let x = D.cab + .5; x < D.sb; x += 1.35) k.cz('metal', STEEL, .018, .14, x, hy, (hz - .06) * s, 6);
    // piping along the boiler
    k.pipe('metal', COPPER, .034, [[D.cab, ay - .25, 1.13 * s], [D.x0 + .5, ay - .22, 1.1 * s], [dS + .3, ay - .1, (rb + .07) * s], [dS + .7, ay + .02, (rb + .02) * s]], 30); k.cz('metal', BRASS, .09, .12, dS + .7, ay + .02, (rb + .03) * s, 12);
    k.pipe('iron', DARK, .045, [[D.cab, rby - .14, 1.3 * s], [0, rby - .14, 1.3 * s], [rf, rby - .14, 1.3 * s]], 12);
    k.cx('iron', DARK, .2, 1.9, D.x0 + bl * .28, rby - .32, 1.18 * s, 20); k.lathe('iron', DARK, [[0, .06], [.13, .04], [.2, 0]], 20, D.x0 + bl * .28 + .95, rby - .32, 1.18 * s, 0, 0, -Math.PI / 2);                              // air tank
  });
  const px = D.x0 + bl * .55; k.cy('metal', '#6d7377', .15, .42, px, rby + .62, 1.16, 16); k.cy('metal', '#6d7377', .17, .42, px, rby + .16, 1.16, 16); k.cy('metal', STEEL, .05, .2, px, rby + .39, 1.16, 8); for (let i = 0; i < 5; i++) k.cy('metal', '#7f868a', .19, .025, px, rby + .02 + i * .075, 1.16, 16); // air pump
  k.box('paint', RED, .16, .34, 2.75, D.front - .5, fy + .24, 0); k.box('iron', '#232527', 1.15, .06, 2.5, D.front - 1.05, fy + .43, 0);                              // pilot beam and deck
  const pb = D.front - .42; for (let i = -7; i <= 7; i++) { const z = i * .17; k.bar('iron', i % 2 ? '#232527' : '#2b2d2f', .034, [pb, fy + .1, z], [pb + .95 - Math.abs(i) * .085, .17, z * .92]); } // cowcatcher
  k.pipe('iron', '#232527', .045, [[pb + .3, .15, 1.2], [pb + .95, .15, .05], [pb + .95, .15, -.05], [pb + .3, .15, -1.2]], 20);
  k.box('iron', GRAPH, .5, .16, .18, pb + .15, fy + .2, 0); k.box('iron', GRAPH, .18, .34, .26, pb + .42, fy + .2, 0);
  k.both((k, s) => { k.cy('metal', L.trim, .02, .75, D.front - .6, fy + .8, 1.15 * s, 8); k.box('glow', '#fff1c4', .07, .13, .1, D.front - .55, fy + .62, .95 * s); k.box('iron', DARK, .13, .2, .15, D.front - .61, fy + .62, .95 * s); });
  // headlight
  const hx = D.sb + .02, hh = ay + sr + .16; k.box('iron', DARK, .5, .06, .4, hx - .08, hh - .22, 0); k.cx('iron', DARK, .24, .46, hx, hh + .02, 0, 24); k.cx('metal', L.trim, .255, .05, hx + .23, hh + .02, 0, 24); k.cx('glow', '#fff6d8', .2, .03, hx + .25, hh + .02, 0, 24);
  g.add(k.build());
  for (const s of [1, -1]) { const n = lettering(D.num, 1.15, .42, L.trim); n.position.set(D.cab - cl / 2 + .15, floor + .02, (cw + .045) * s); if (s < 0) n.rotation.y = Math.PI; g.add(n); }
  const fn = lettering(D.num.slice(0, 2), .3, .2, '#17191b'); fn.position.set(D.sb + .235, ay - .38, 0); fn.rotation.y = Math.PI / 2; g.add(fn);

  // ---- moving parts ----
  const anim = { spin: [], sides: [] }, main = drv[D.main];
  const wk = drv.map((_, i) => spokedWheel(r, r > .9 ? 18 : 14, L, { weight: i === D.main ? .75 : .5, pin: i === D.main ? .4 : .26, cr: D.cr }));
  const wm = wk.map(w => w.build());
  drv.forEach((x, i) => {
    const ax = new THREE.Group(); ax.position.set(x, r, 0);
    for (const s of [1, -1]) { const w = wm[i].clone(); w.position.z = .76 * s; if (s < 0) { w.scale.z = -1; w.rotation.z = Math.PI / 2; } ax.add(w); }
    const a = new Kit(); a.cz('iron', DARK, .09, 1.5, 0, 0, 0, 12); ax.add(a.build()); g.add(ax); anim.spin.push([ax, r]);
  });
  const small = spokedWheel(D.pr, 10, L).build();
  const truck = (xs, R) => { const t = new THREE.Group(), tk = new Kit(); if (xs.length > 1) tk.both((k, s) => k.box('iron', DARK, xs[1] - xs[0] + .5, .16, .1, (xs[0] + xs[1]) / 2, R + .02, .56 * s)); else tk.box('iron', DARK, .3, .2, 1.3, xs[0], R + .1, 0); t.add(tk.build());
    for (const x of xs) { const ax = new THREE.Group(); ax.position.set(x, R, 0); for (const s of [1, -1]) { const w = small.clone(); w.scale.set(R / D.pr, R / D.pr, s); w.position.z = .76 * s; ax.add(w); } t.add(ax); anim.spin.push([ax, R]); } g.add(t); };
  truck(D.pilot, D.pr); if (D.trail) { truck([D.trail], .54); const tk = new Kit(); tk.both((k, s) => k.box('iron', DARK, 1.5, .3, .14, D.trail, .62, 1.0 * s)); g.add(tk.build()); }
  // rods, one set per side, quarter turn apart
  const reach = D.cyl - .7 - main - .78, cw0 = Math.max(...drv) - Math.min(...drv);
  for (const s of [1, -1]) {
    const S = { s, z: s, phase: s > 0 ? 0 : Math.PI / 2 };
    const co = new Kit(); co.at(Math.min(...drv), 0, 0, q => { const R = rodGeo(cw0, .065, '#b9bfc3'); for (const m in R.parts) (co.parts[m] ||= []).push(...R.parts[m].map(G => G.applyMatrix4(co.stack[co.stack.length - 1]))); });
    for (const x of drv) { co.cz('metal', STEEL, .125, .09, x, 0, 0, 18); co.cz('metal', BRASS, .05, .13, x, 0, 0, 10); }
    S.couple = co.build(); S.main = rodGeo(reach, .085, '#c6ccd0', .13).build();
    const xh = new Kit(); xh.box('metal', '#aab0b4', .42, .26, .16, 0, 0, 0); xh.cx('metal', STEEL, .045, 1.5, .95, 0, 0, 12); xh.box('metal', STEEL, .08, .46, .05, 0, -.28, .06 * s); S.cross = xh.build();
    const ec = new Kit(); ec.box('metal', STEEL, .42, .09, .05, .1, 0, 0); S.ecc = ec.build(); S.lx = main + (D.cyl - main) * .52; S.ly = rby - .42;
    const eDist = S.lx - main; S.eLen = Math.hypot(eDist, S.ly - .42 - r); S.er = rodGeo(S.eLen, .035, '#b9bfc3', .06).build();
    const lk = new Kit(); lk.box('metal', '#9aa0a4', .09, .74, .07, 0, -.02, 0, 0, 0, .0); lk.cz('metal', STEEL, .07, .12, 0, 0, 0, 12); S.link = lk.build();
    S.rad = rodGeo(D.cyl - .75 - S.lx, .03, '#b9bfc3', .05).build();
    for (const m of [S.couple, S.main, S.cross, S.ecc, S.er, S.link, S.rad]) g.add(m); anim.sides.push(S);
  }
  const update = (dist) => {                                    // dist = metres rolled
    for (const [a, R] of anim.spin) a.rotation.z = -dist / R;
    for (const S of anim.sides) {
      const a = -dist / r + (S.s < 0 ? Math.PI / 2 : 0), c = Math.cos(a) * D.cr, q = Math.sin(a) * D.cr, z = S.s;
      S.couple.position.set(c, r + q, .92 * z);
      const px = main + c, py = r + q, dy = D.cylY - py, hx = px + Math.sqrt(reach * reach - dy * dy);
      S.main.position.set(px, py, 1.09 * z); S.main.rotation.z = Math.atan2(dy, hx - px); S.cross.position.set(hx, D.cylY, 1.27 * z);
      const e = a + Math.PI / 2, ex = main + Math.cos(e) * .2, ey = r + Math.sin(e) * .2;
      S.ecc.position.set(px, py, 1.17 * z); S.ecc.rotation.z = Math.atan2(ey - py, ex - px);
      const sw = Math.cos(e) * .28, bx = S.lx + sw * .75, byy = S.ly - .4; S.er.position.set(ex, ey, 1.22 * z); S.er.rotation.z = Math.atan2(byy - ey, bx - ex);
      S.link.position.set(S.lx, S.ly, 1.22 * z); S.link.rotation.z = sw * 1.7; S.rad.position.set(S.lx - sw * .35, S.ly + .16, 1.22 * z); S.rad.rotation.z = Math.atan2(D.cylY + .63 - S.ly - .16, D.cyl - .75 - S.lx);
    }
  };
  update(0);
  return { group: g, update, len: D.len, bf: Math.max(...drv), br: Math.min(...drv), stack: new THREE.Vector3(D.stack, top + 1.05, 0), cylinders: [D.cyl + .5, D.cylY, 1.5], eye: new THREE.Vector3(D.cab - .7, ay + .95, 1.98), wheelR: r, whistle: new THREE.Vector3(dM + .1, ay + rb + 1.3, 0) };
}

export function truckKit(k, x, R = .42) {                       // a plain freight/tender truck frame at x
  k.both((k, s) => {
    const z = .98 * s; k.box('iron', DARK, 2.35, .12, .1, x, R + .3, z); k.bar('iron', DARK, .05, [x - 1.1, R + .26, z], [x - .35, R - .12, z]); k.bar('iron', DARK, .05, [x + 1.1, R + .26, z], [x + .35, R - .12, z]); k.box('iron', DARK, .85, .1, .1, x, R - .14, z);
    for (let i = -1; i <= 1; i++) k.cy('iron', '#4b4f52', .07, .34, x + i * .17, R + .08, z, 8); for (const a of [-.88, .88]) { k.box('iron', DARK, .3, .3, .16, x + a, R + .02, z); k.cz('metal', '#777', .07, .18, x + a, R, z, 10); }
  }); k.box('iron', DARK, .34, .22, 2.0, x, R + .28, 0);
}
let axleCache;
export function plainAxle(R = .42) {
  if (!axleCache) { const k = new Kit(); k.both((k, s) => { k.lathe('metal', '#a9adb0', [[0, .03], [.16, .03], [.2, -.01], [.33, 0], [.36, .05], [.42, .05], [.42, -.05], [.465, -.06], [.465, -.09], [0, -.05]], 26, 0, 0, .76 * s, Math.PI / 2 * s); k.box('iron', '#5d6164', .1, .26, .03, .18, 0, .8 * s); }); k.cz('iron', DARK, .07, 1.5, 0, 0, 0, 10); axleCache = k.build(); }
  const a = axleCache.clone(); a.scale.setScalar(R / .42); return a;
}
export function wheelsets(g, xs, R = .42) { return xs.map(x => { const a = plainAxle(R); a.position.set(x, R, 0); g.add(a); return [a, R]; }); }
export const rollAll = (list) => (d) => { for (const [a, R] of list) a.rotation.z = -d / R; };

// A heap of coal: a bumpy mound with loose lumps on top.
export function coalHeap(k, l, w, h, x, y, seed = 1) {
  let s = seed * 9301 + 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const nx = 26, nz = 14, g = new THREE.PlaneGeometry(l, w, nx, nz); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  const H = (px, pz) => h * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(px) / (l / 2), 4)), .8) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(pz) / (w / 2), 2.6)), .8);
  for (let i = 0; i < p.count; i++) p.setY(i, H(p.getX(i), p.getZ(i)) + (rnd() - .5) * .1);
  const G = g.toNonIndexed(); G.computeVertexNormals(); k.add(G, 'iron', '#141517', x, y, 0);
  for (let i = 0; i < l * w * 7; i++) { const a = (rnd() - .5) * l * .94, b = (rnd() - .5) * w * .92, q = new THREE.IcosahedronGeometry(.07 + rnd() * .11, 0); k.add(q, 'iron', rnd() > .5 ? '#1b1c1f' : '#26282c', x + a, y + H(a, b) + .02, b, rnd() * 3, rnd() * 3, rnd() * 3); }
}

export function buildTender(type, livery = 'black') {
  const L = LIVERIES[livery], g = new THREE.Group(), k = new Kit(), l = 9.3, w = 1.42, y0 = 1.12, yt = type === 'pacific' ? 3.25 : 2.95;
  k.box('iron', BLK, l, .24, 2.3, 0, y0 - .06, 0); k.box('iron', BLK, .24, .36, 2.8, l / 2 - .1, y0, 0); k.box('paint', RED, .24, .36, 2.8, -l / 2 + .1, y0, 0);
  // tank with rounded corners, coal bunker sides that flare out
  const tank = roundRect(l - .5, w * 2, .28); k.add(new THREE.ExtrudeGeometry(tank, { depth: yt - y0 - .5, bevelEnabled: false, curveSegments: 6 }), 'paint', L.body, 0, y0 + .06, 0, -Math.PI / 2);
  k.box('iron', '#1b1d1f', 3.2, .06, w * 2 - .1, -l / 2 + 1.95, yt - .42, 0);
  k.both((k, s) => {
    k.extrude('paint', L.body, poly([[0, 0], [.07, 0], [.07, .55], [.25, .95], [.2, .98], [0, .6]].map(([a, b]) => [a * s, b])), 5.35, -1.2, yt - .46, (w - .07) * s, 0, Math.PI / 2, 0);
    k.box('metal', L.trim, l - .9, .035, .02, 0, y0 + .32, (w + .005) * s); k.box('metal', L.trim, l - .9, .035, .02, 0, yt - .62, (w + .005) * s);
    for (let i = 0; i < 34; i++) { const x = -l / 2 + .6 + i * (l - 1.2) / 33; for (const y of [y0 + .16, yt - .5]) k.add(new THREE.SphereGeometry(.022, 6, 4), 'paint', L.body, x, y, w * s); }
    for (const x of [-2.6, 0, 2.6]) for (let j = 0; j < 9; j++) k.add(new THREE.SphereGeometry(.02, 6, 4), 'paint', L.body, x, y0 + .25 + j * (yt - y0 - .8) / 8, w * s);
    k.bar('metal', L.trim, .022, [l / 2 - .22, y0 + .2, (w + .07) * s], [l / 2 - .22, yt - .1, (w + .07) * s]); k.bar('metal', L.trim, .022, [-l / 2 + .25, y0 + .2, (w + .05) * s], [-l / 2 + .25, yt - .6, (w + .05) * s]);
    for (let i = 0; i < 2; i++) k.box('iron', DARK, .5, .04, .26, l / 2 - .5, y0 - .35 - i * .32, 1.28 * s);
    k.pipe('metal', STEEL, .022, [[-l / 2 + .3, yt - .42, w * .92 * s], [-l / 2 + .3, yt - .1, w * .92 * s], [-1.6, yt - .1, w * .92 * s], [-1.4, yt - .42, w * .92 * s]], 26);
  });
  k.box('paint', L.body, .08, .95, w * 2 - .1, -1.24, yt - .04, 0); k.box('paint', L.body, .08, .5, w * 2 - .5, l / 2 - .5, yt - .3, 0);
  coalHeap(k, 5.1, w * 2 - .15, .85, 1.4, yt - .1, 3);
  k.cy('iron', DARK, .36, .16, -l / 2 + 1.7, yt - .32, 0, 24); k.cy('iron', GRAPH, .32, .07, -l / 2 + 1.7, yt - .21, 0, 24); k.box('metal', STEEL, .05, .05, .5, -l / 2 + 1.7, yt - .16, 0);
  for (let i = 0; i < 6; i++) k.box('iron', '#232527', .05, .035, .46, -l / 2 + .06, y0 + .35 + i * .28, .85); k.both((k, s) => k.bar('iron', '#232527', .022, [-l / 2 + .06, y0 + .1, .85 + .22 * s], [-l / 2 + .06, yt - .3, .85 + .22 * s]));
  k.cx('iron', DARK, .17, .22, -l / 2 + .12, yt - .1, 0, 18); k.cx('glow', '#ffe9b0', .13, .03, -l / 2 - .005, yt - .1, 0, 18); k.box('glow', '#ff3a22', .04, .1, .08, -l / 2 - .03, y0 + .1, 1.05); k.box('glow', '#ff3a22', .04, .1, .08, -l / 2 - .03, y0 + .1, -1.05);
  k.box('iron', GRAPH, .5, .16, .18, -l / 2 - .2, .92, 0); k.box('iron', GRAPH, .18, .34, .26, -l / 2 - .42, .92, 0);
  const tx = 2.75; truckKit(k, tx); truckKit(k, -tx); g.add(k.build());
  for (const s of [1, -1]) { const t = lettering('GRANITE & WILLOW', 6.6, .62, L.trim, { spacing: .08 }); t.position.set(0, (y0 + yt) / 2 - .12, (w + .022) * s); if (s < 0) t.rotation.y = Math.PI; g.add(t); }
  return { group: g, update: rollAll(wheelsets(g, [tx - .88, tx + .88, -tx - .88, -tx + .88])), len: l + .9, bf: tx, br: -tx };
}
