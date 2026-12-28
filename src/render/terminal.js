import * as THREE from 'three';
import { Kit, lettering } from './kit.js';
// A grand stone terminal at street level: arched windows, a clock, and a long canopy over the doors.
// The trains themselves arrive above it on legs or below it in a tunnel.
export function buildTerminal(name, { w = 58, d = 24, h = 15, tint = '#cfc4ab' } = {}) {
  const k = new Kit(), g = new THREE.Group(), dk = '#8b8270', roof = '#4f6b61', n = Math.round(w / 8.2) | 1, step = (w - 6) / n;
  k.box('matte', dk, w + 1.6, 3.4, d + 1.6, 0, -.9, 0); k.box('matte', tint, w, h, d, 0, h / 2, 0); k.box('matte', '#ded5bf', w + 1.4, .7, d + 1.4, 0, h + .2, 0); k.box('matte', tint, w - .6, 1.6, d - .6, 0, h + 1.2, 0); k.box('matte', '#ded5bf', w, .4, d, 0, h + 2.1, 0);
  k.box('matte', roof, w * .82, 2.2, d * .7, 0, h + 2.9, 0); k.box('glass', '#7e9aa0', w * .7, 1.4, d * .4, 0, h + 4.4, 0); k.box('matte', roof, w * .72, .3, d * .44, 0, h + 5.2, 0);
  for (const s of [1, -1]) {
    const z = d / 2 * s; for (let i = 0; i < n; i++) { const x = -w / 2 + 3 + step * (i + .5), W = step * .62; k.box('glass', '#3c4a50', W, h * .5, .3, x, h * .42, z); k.cz('glass', '#3c4a50', W / 2, .3, x, h * .67, z, 20); k.box('matte', '#ded5bf', W + .9, .5, .6, x, h * .15, z); for (const q of [-.25, 0, .25]) k.box('matte', '#e9e1cd', .16, h * .52, .42, x + W * q, h * .43, z); k.box('matte', '#e9e1cd', W, .16, .42, x, h * .46, z); }
    for (let i = 0; i <= n; i++) { const x = -w / 2 + 3 + step * i; k.box('matte', '#ded5bf', 1.1, h * .88, .8, x, h * .46, z); k.box('matte', '#efe8d6', 1.7, .6, 1.2, x, h * .9, z); }
    k.box('iron', '#26382f', w * .5, .35, 4.6, 0, 3.6, z + 2.2 * s); for (let i = 0; i < 6; i++) { const x = -w * .24 + i * w * .096; k.cy('iron', '#26382f', .12, 3.6, x, 1.8, z + 4.1 * s, 8); k.box('glow', '#ffe6b0', .9, .1, .5, x, 3.38, z + 2.4 * s); }
    k.box('matte', '#ded5bf', 7.4, 5.4, 1.4, 0, h + 3.1, z - .1 * s); k.cz('matte', '#f4f0e2', 2, .3, 0, h + 3.4, z + .62 * s, 28); k.box('iron', '#1b1d1f', .16, 1.5, .1, 0, h + 4.0, z + .82 * s); k.box('iron', '#1b1d1f', 1.0, .16, .1, .42, h + 3.4, z + .82 * s);
  }
  for (const s of [1, -1]) for (let i = 0; i < 3; i++) { const z = (i - 1) * d * .29; k.box('glass', '#3c4a50', .3, h * .5, d * .17, w / 2 * s, h * .42, z); k.box('matte', '#e9e1cd', .42, h * .52, .16, w / 2 * s, h * .43, z); }
  g.add(k.build()); for (const s of [1, -1]) { const t = lettering(name.toUpperCase(), Math.min(w * .52, name.length * 2.2), 2.0, '#3a3226', { spacing: .08 }); t.position.set(0, h * .985 - .9, (d / 2 + .62) * s); if (s < 0) t.rotation.y = Math.PI; const b = new THREE.Group(); b.add(t); g.add(b); }
  return g;
}
