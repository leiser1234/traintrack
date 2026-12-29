import * as THREE from 'three';
import { Kit, poly, lettering, canvasTex, MAT } from './kit.js';
import { containerCar } from './diesel.js';
import { truckKit, wheelsets, rollAll, coalHeap } from './steam.js';
const DARK = '#26292b', GRAPH = '#3a3d40', STEEL = '#c3c8cc';

function under(k, l, h = 1.0) {                                 // frame, couplers, brake gear
  k.box('iron', DARK, l - .3, .22, .5, 0, h - .12, 0); k.both((k, s) => { k.box('iron', DARK, l - .2, .2, .1, 0, h - .06, 1.3 * s); k.box('iron', GRAPH, .45, .16, .18, (l / 2 + .1) * s, .92, 0); k.box('iron', GRAPH, .18, .32, .26, (l / 2 + .3) * s, .92, 0); });
  k.cx('iron', GRAPH, .16, .9, .6, h - .38, .55, 14); k.bar('iron', GRAPH, .025, [-l * .3, h - .4, .3], [l * .3, h - .4, .3]);
}
const ladder = (k, x, z, y0, y1, face) => { for (let y = y0; y < y1; y += .32) k.box('metal', '#8a8f92', face ? .03 : .42, .03, face ? .42 : .03, x, y, z); };
function text(g, s, w, h, y, z, col = '#ece6d6', x = 0) { for (const d of [1, -1]) { const t = lettering(s, w, h, col); t.position.set(x * d, y, z * d); if (d < 0) t.rotation.y = Math.PI; g.add(t); } }

const make = {
  hopper(i) {
    const g = new THREE.Group(), k = new Kit(), l = 10.4, col = i % 2 ? '#4a2b22' : '#2c3033', w = 1.42; under(k, l);
    k.both((k, s) => { k.box('paint', col, l, 1.75, .07, 0, 2.05, w * s); k.box('paint', col, l + .1, .12, .16, 0, 2.95, w * s); for (let j = 0; j <= 9; j++) k.box('paint', col, .1, 1.75, .12, -l / 2 + .05 + j * (l - .1) / 9, 2.05, (w + .07) * s); ladder(k, (l / 2 - .4) * s, (w + .12) * s, 1.2, 2.9, false); });
    k.box('paint', col, .07, 1.0, w * 2, l / 2 - .02, 2.45, 0); k.box('paint', col, .07, 1.0, w * 2, -l / 2 + .02, 2.45, 0);
    for (const d of [1, -1]) k.box('paint', col, 2.0, .07, w * 2, d * (l / 2 - .85), 1.55, 0, 0, 0, d * .62);
    for (const x of [-1.6, 1.6]) for (const d of [1, -1]) k.box('iron', '#212426', 1.5, .07, 2.4, x + d * .55, .88, 0, 0, 0, d * .85);
    coalHeap(k, l - .15, w * 2 - .1, .62, 0, 2.72, i + 5); truckKit(k, l / 2 - 1.75); truckKit(k, -l / 2 + 1.75); g.add(k.build());
    text(g, 'G&W', 2.2, .7, 2.2, w + .145); text(g, String(5100 + i * 37), 1.2, .32, 1.55, w + .145); const t = l / 2 - 1.75;
    return { group: g, bf: t, br: -t, update: rollAll(wheelsets(g, [t - .88, t + .88, -t - .88, -t + .88])) };
  },
  boxcar(i) {
    const g = new THREE.Group(), k = new Kit(), l = 11.4, col = ['#7c2f22', '#8a5a24', '#3c5a48'][i % 3], w = 1.42, h = 2.55; under(k, l);
    k.box('paint', col, l, h, w * 2, 0, 1.05 + h / 2, 0); const rf = new THREE.Shape(); rf.moveTo(-w - .1, 0); rf.lineTo(0, .42); rf.lineTo(w + .1, 0); rf.closePath(); k.extrude('iron', '#4d5154', rf, l + .1, -l / 2 - .05, 1.05 + h, 0, 0, Math.PI / 2, 0);
    k.box('matte', '#6e5a41', l + .2, .06, .5, 0, 1.55 + h, 0);
    k.both((k, s) => { for (let j = 0; j <= 14; j++) { const x = -l / 2 + .08 + j * (l - .16) / 14; if (Math.abs(x) > 1.2) k.box('paint', col, .07, h, .06, x, 1.05 + h / 2, (w + .02) * s); } k.box('paint', col, 1.95, h - .25, .1, .1, 1.05 + h / 2 - .03, (w + .06) * s); k.box('metal', '#8a8f92', 4.2, .06, .1, 1.0, 1.02 + h, (w + .1) * s); k.box('metal', '#8a8f92', 4.2, .06, .1, 1.0, 1.1, (w + .1) * s); k.box('metal', STEEL, .05, .5, .06, .85, 2.2, (w + .14) * s); ladder(k, (l / 2 - .35) * s, (w + .08) * s, 1.2, 3.6, false); ladder(k, (l / 2 + .04) * s, .9, 1.2, 3.7, true); });
    k.cz('metal', '#8a8f92', .26, .04, 0, 4.2, 0, 16); truckKit(k, l / 2 - 1.75); truckKit(k, -l / 2 + 1.75); g.add(k.build());
    text(g, 'GRANITE', 2.6, .55, 3.0, w + .062, '#ece6d6', -3.1); text(g, '& WILLOW', 2.6, .5, 2.45, w + .062, '#ece6d6', -3.1); text(g, String(20400 + i * 73), 1.6, .36, 1.75, w + .062, '#ece6d6', 3.3); const t = l / 2 - 1.75;
    return { group: g, bf: t, br: -t, update: rollAll(wheelsets(g, [t - .88, t + .88, -t - .88, -t + .88])) };
  },
  logs(i) {
    const g = new THREE.Group(), k = new Kit(), l = 11.8, w = 1.4; under(k, l); k.box('matte', '#5d4a35', l, .12, w * 2, 0, 1.1, 0); let s0 = i * 77 + 3; const rnd = () => (s0 = (s0 * 9301 + 49297) % 233280) / 233280;
    k.both((k, s) => { for (let j = 0; j < 6; j++) { k.box('iron', GRAPH, .1, 1.9, .1, -l / 2 + .8 + j * (l - 1.6) / 5, 2.0, (w - .02) * s); k.box('iron', GRAPH, .18, .3, .16, -l / 2 + .8 + j * (l - 1.6) / 5, 1.1, w * s); } });
    [[4, 1.45], [3, 1.99], [4, 2.51], [3, 3.03]].forEach(([n, y]) => { for (let j = 0; j < n; j++) { const r = .27 + rnd() * .045, z = (j - (n - 1) / 2) * .64, L = l - .9 + rnd() * .7, x = (rnd() - .5) * .4, c = ['#6b4a30', '#5a3d28', '#7a5738'][rnd() * 3 | 0]; k.cx('matte', c, r, L, x, y, z, 11, r * .92); for (const d of [1, -1]) { k.cx('matte', '#d9b27a', r * .9, .02, x + d * (L / 2 + .005), y, z, 11); k.cx('matte', '#b98a52', r * .5, .02, x + d * (L / 2 + .012), y, z, 9); } } });
    for (const x of [-3, 3]) k.pipe('metal', '#777', .02, [[x, 1.2, w - .05], [x, 2.9, w - .12], [x, 3.42, .6], [x, 3.42, -.6], [x, 2.9, -w + .12], [x, 1.2, -w + .05]], 20);
    truckKit(k, l / 2 - 1.75); truckKit(k, -l / 2 + 1.75); g.add(k.build()); const t = l / 2 - 1.75; return { group: g, bf: t, br: -t, update: rollAll(wheelsets(g, [t - .88, t + .88, -t - .88, -t + .88])) };
  },
  tank(i) {
    const g = new THREE.Group(), k = new Kit(), l = 10.8, col = i % 2 ? '#d9d4c5' : '#22262a', R = 1.22, y = 2.5; under(k, l);
    k.lathe('paint', col, [[0, 0], [R * .6, .06], [R * .92, .22], [R, .42], [R, l - 1.0], [R * .92, l - .8], [R * .6, l - .64], [0, l - .58]], 36, l / 2 - .29, y, 0, 0, 0, Math.PI / 2);
    for (const x of [-3.6, -1.2, 1.2, 3.6]) k.cx('metal', '#6a7074', R + .015, .08, x, y, 0, 36); for (const x of [-3.4, 3.4]) k.box('iron', DARK, .5, .6, 2.1, x, 1.3, 0);
    k.lathe('paint', col, [[.52, -.3], [.52, .42], [.44, .52], [0, .56]], 24, 0, y + R, 0); k.cy('metal', '#8a8f92', .2, .1, 0, y + R + .6, 0, 16); k.box('metal', '#8a8f92', 2.2, .04, .5, -1.6, y + R - .02, 0);
    k.both((k, s) => { k.pipe('metal', '#8a8f92', .025, [[-l / 2 + .4, y - .1, 1.3 * s], [0, y - .1, 1.32 * s], [l / 2 - .4, y - .1, 1.3 * s]], 12); ladder(k, .75, 1.3 * s, 1.2, 3.7, false); }); truckKit(k, l / 2 - 1.75); truckKit(k, -l / 2 + 1.75); g.add(k.build());
    const t = l / 2 - 1.75; text(g, i % 2 ? 'DAIRY' : 'FAIRHAVEN OIL', 3.0, .5, y + .12, R + .02, i % 2 ? '#1c4a34' : '#ece6d6', -2.4); return { group: g, bf: t, br: -t, update: rollAll(wheelsets(g, [t - .88, t + .88, -t - .88, -t + .88])) };
  },
  xcoach(i) {                                                  // night express: short, round-roofed, windows lit
    const g = new THREE.Group(), k = new Kit(), l = 12.9, w = 1.42, col = '#1a2c50', cream = '#d9c79a', y0 = 1.0; under(k, l, 1.02); const r = new THREE.Shape(); r.moveTo(-w - .1, 0); r.bezierCurveTo(-w, .75, -.6, .98, 0, .98); r.bezierCurveTo(.6, .98, w, .75, w + .1, 0); r.closePath();
    k.box('paint', col, l - .5, 1.05, w * 2, 0, y0 + .52, 0); k.box('paint', cream, l - .5, 1.25, w * 2 - .02, 0, 2.67, 0); k.box('paint', col, l - .5, .16, w * 2 + .04, 0, 3.32, 0); k.extrude('iron', '#59616e', r, l, -l / 2, 3.38, 0, 0, Math.PI / 2, 0, 0, 14);
    k.both((k, s) => { for (let j = 0; j < 7; j++) { const x = (j - 3) * 1.62; k.box('metal', '#d9a441', 1.24, 1.06, .02, x, 2.66, (w + .0) * s); k.box('glow', '#ffcf7a', 1.1, .92, .03, x, 2.66, (w + .01) * s); k.box('paint', col, .05, .92, .04, x, 2.66, (w + .015) * s); } for (const y of [1.12, 2.0, 3.22]) k.box('metal', '#d9a441', l - .5, .035, .02, 0, y, (w + .025) * s); k.box('paint', col, .1, 2.3, 1, (l / 2 - .2) * s, 2.15, 0); k.box('glow', '#ffcf7a', .04, .8, .5, (l / 2 - .13) * s, 2.7, 0); k.add(new THREE.SphereGeometry(.1, 8, 6), 'glow', '#ff4a3a', (l / 2 - .1) * s, 2.1, 1.2); });
    const t = l / 2 - 2.2; truckKit(k, t); truckKit(k, -t); g.add(k.build()); text(g, 'NIGHT EXPRESS', 4.2, .34, 1.58, w + .02, '#e2b04e'); return { group: g, bf: t, br: -t, update: rollAll(wheelsets(g, [t - .88, t + .88, -t - .88, -t + .88])) };
  },
  coach(i, liv) {
    const g = new THREE.Group(), k = new Kit(), l = 16.8, w = 1.42, col = { black: '#24382e', green: '#1c4a34', blue: '#1b3f66', maroon: '#6a1a1f' }[liv] || '#24382e', y0 = 1.0, sill = 2.05, head = 2.95, eave = 3.3; under(k, l, 1.02);
    k.both((k, s) => {
      k.box('paint', col, l - 1.7, sill - y0, .08, 0, (sill + y0) / 2, w * s); k.box('paint', col, l - 1.7, eave - head, .08, 0, (eave + head) / 2, w * s); k.box('glass', '#8d7348', l - 1.8, head - sill, .02, 0, (head + sill) / 2, (w - .05) * s);
      const n = 12; for (let j = 0; j <= n; j++) k.box('paint', col, j % 2 ? .16 : .26, head - sill, .08, -(l - 1.7) / 2 + .1 + j * (l - 1.9) / n, (head + sill) / 2, w * s); k.box('metal', '#d9a441', l - 1.7, .03, .02, 0, sill - .06, (w + .045) * s); k.box('metal', '#d9a441', l - 1.7, .03, .02, 0, y0 + .12, (w + .045) * s);
      k.box('iron', DARK, .08, .5, 2.5, (l / 2 - .06) * s, 1.45, 0); for (const z of [-1.3, 1.3]) k.cy('metal', '#d9a441', .025, 2.2, (l / 2 - .08) * s, 2.15, z, 8); k.box('paint', col, .08, eave - y0, w * 2, (l / 2 - .86) * s, (eave + y0) / 2, 0); k.box('glass', '#5b4630', .03, 1.7, .8, (l / 2 - .8) * s, 2.05, 0);
      for (let j = 0; j < 3; j++) k.box('iron', DARK, .7, .05, .3, (l / 2 - .45) * s, .95 - j * .27, 1.25); for (let j = 0; j < 3; j++) k.box('iron', DARK, .7, .05, .3, (l / 2 - .45) * s, .95 - j * .27, -1.25);
      k.pipe('iron', GRAPH, .035, [[-l * .34, .95, .9 * s], [-l * .16, .55, .9 * s], [l * .16, .55, .9 * s], [l * .34, .95, .9 * s]], 16);
    });
    k.box('matte', '#4b3a2a', l, .1, w * 2 - .1, 0, y0, 0); const r = new THREE.Shape(); r.moveTo(-w - .12, 0); r.quadraticCurveTo(-w * .95, .36, -.72, .42); r.lineTo(-.72, .74); r.quadraticCurveTo(0, .95, .72, .74); r.lineTo(.72, .42); r.quadraticCurveTo(w * .95, .36, w + .12, 0); r.closePath();
    k.extrude('iron', '#3b3f42', r, l + .1, -l / 2 - .05, eave, 0, 0, Math.PI / 2, 0, 0, 10); k.both((k, s) => { for (let j = 0; j < 10; j++) k.box('glass', '#a08657', .9, .18, .02, -l / 2 + 1.5 + j * 1.53, eave + .58, .73 * s); }); for (let j = 0; j < 5; j++) k.cy('iron', GRAPH, .12, .16, -l / 2 + 2 + j * 3.2, eave + .95, 0, 10);
    const t = l / 2 - 2.6; truckKit(k, t); truckKit(k, -t); g.add(k.build()); text(g, 'GRANITE & WILLOW', 5.2, .28, 3.13, w + .05, '#e2b04e'); return { group: g, bf: t, br: -t, update: rollAll(wheelsets(g, [t - .88, t + .88, -t - .88, -t + .88])) };
  },
};
make.container = containerCar(under, truckKit);
const cache = {};
export function buildCar(type, i = 0, livery) {                  // geometry is shared between copies
  const key = `${type}${i % 3}${type === 'coach' ? livery : ''}`, c = cache[key] ||= make[type](i % 3, livery), g = c.group.clone();
  const wheels = g.children.slice(-4).map(a => [a, .42]);
  return { group: g, bf: c.bf, br: c.br, update: rollAll(wheels) };
}
