import { clamp, lerp, smooth } from './noise.js';

// The Road North: an invented winter country as large as New York. It climbs from a village in the south west to
// Santa's village on a mountain in the north east. Heights are in map units (0.9 m), places in units of 2.25 m.
// at: [name, x, z, bearing, height, how far the houses and the blocks reach]
export const PLACES = {
  maple: ['Maple Hollow', 2700, 16300, 62, 14, 980, 0], birch: ['Birchwater', 6500, 14300, 82, 24, 620, 0], fern: ['Fernley', 9900, 15300, 63, 42, 560, 0], lark: ['Lark Ridge', 11700, 11700, 61, 150, 330, 0], alder: ['Alderdale', 15000, 12500, 63, 78, 640, 0],
  moss: ['Mossbeck', 16300, 9400, 37, 104, 520, 0], raven: ['Ravenscar', 18600, 7700, 57, 205, 320, 0], frost: ['Frostgate', 20700, 6600, 57, 150, 560, 0], foot: ['Snowfoot', 22200, 5400, 45, 178, 360, 0], pole: ['North Pole', 24500, 2700, 47, 490, 0, 0],
};
const W = 27000, D = 19200, P = Object.values(PLACES), POLE = PLACES.pole, FOOT = PLACES.foot;
const ring = (pts) => pts.map((p, i) => i ? `${p[0] - pts[i - 1][0]} ${p[1] - pts[i - 1][1]}` : `${p[0]} ${p[1]}`).join(' ');
// A river or lake as an outline round a middle line: [x, z, half width].
const water = (line) => { const L = [], R = []; line.forEach(([x, z, w], i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, nz = (b[0] - a[0]) / d; L.push([Math.round(x + nx * w), Math.round(z + nz * w)]); R.push([Math.round(x - nx * w), Math.round(z - nz * w)]); }); return ring([...L, ...R.reverse()]); };
const bend = (pts) => { const o = []; for (let i = 1; i < pts.length; i++) { const p = (k) => pts[clamp(k, 0, pts.length - 1)], [a, b, c, d] = [p(i - 2), p(i - 1), p(i), p(i + 1)]; for (let q = 0; q < 6; q++) { const t = q / 6; o.push([0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } } o.push(pts[pts.length - 1]); return o; };
const LOW = [[900, 900, 60], [900, 6000, 40], [900, 10500, 22], [900, 14000, 12], [900, 18300, 20], [4500, 17800, 8], [4500, 12000, 14], [5200, 4500, 95], [8800, 8500, 80], [9800, 1200, 120], [13500, 4200, 130], [13500, 17500, 70], [18500, 16500, 115], [24000, 17500, 150], [25800, 12000, 190], [19800, 1500, 190], [21500, 9200, 190], [26200, 7000, 210]];
export const NORTH = {
  W, D, cols: 676, lab: '', flat: '', cross: [], parks: [['Maple Common', '2250 15650 420 -60 60 300 -430 50']],
  rings: [ring([[-300, -300], [W + 300, -300], [W + 300, D + 300], [-300, D + 300]]), water(bend([[-200, 9200, 150], [1300, 10300, 130], [2700, 11600, 120], [4100, 12900, 130], [4650, 14700, 120], [4300, 16500, 140], [5100, 18000, 150], [5300, 19500, 160]])), water(bend([[6300, 12500, 60], [7000, 12700, 260], [7700, 12500, 330], [8300, 12800, 60]]))],
  areas: P.map(([n, x, z, b]) => [n, b - 90, x, z]), spots: [...P.slice(0, 9).map(q => [q[1], q[2], q[4] / .62]), ...LOW.map(([x, z, h]) => [x, z, h / .62])],
};
// Smooth land through the known heights.
const KNOWN = [...P.slice(0, 9).map(q => [q[1], q[2], q[4]]), ...LOW];
const base = (x, z) => { let a = 0, b = 0; for (const [X, Z, h] of KNOWN) { const d = ((X - x) ** 2 + (Z - z) ** 2) / 1e6 + .06, w = 1 / (d * d); a += w * h; b += w; } return a / b; };
// The land itself: a country that rises to the north east, ranges between the valleys, and one mountain with a flat top.
export function lay(land, x, z) {
  const N = land.N, d = land.shore(x, z) + N.n2(x / 40, z / 40) * 4; if (d < -16) return -4.5; const go = clamp(((x - 2700) * 21800 + (16300 - z) * 13600) / (21800 ** 2 + 13600 ** 2), 0, 1.1); const low = base(x, z); let near = 1e9; for (const q of P) near = Math.min(near, Math.hypot(x - q[1], z - q[2]) - q[5]);
  const wx = x + N.n2(x / 2600, z / 2600) * 700, wz = z + N.n2(x / 2600 + 7, z / 2600 + 3) * 700, r = N.ridge((wx * .8 + wz * .45) / 3300 + 4, (wz * .85 - wx * .5) / 2100 + 9, 2), peak = smooth(.36, 1.02, r) * (.75 + .5 * N.fbm(x / 640, z / 640, 3)), wild = smooth(100, 1700, near), dp = Math.hypot(x - POLE[1], z - POLE[2]);
  let h = low + peak * lerp(70, 300, smooth(.12, .85, go)) * wild + N.fbm(x / 520, z / 520, 3) * lerp(6, 22, go) * smooth(-200, 700, near) + N.n2(x / 150, z / 150) * 1.6;
  // the mountain: a long spur comes down towards Snowfoot, the other sides fall away fast
  const a = Math.atan2(z - POLE[2], x - POLE[1]) - Math.atan2(FOOT[2] - POLE[2], FOOT[1] - POLE[1]), spur = Math.exp(-((Math.atan2(Math.sin(a), Math.cos(a)) / .62) ** 2)), len = lerp(1700, 3150, spur), t = clamp((dp - 680) / len, 0, 1); if (t < 1) { const top = POLE[4] + N.fbm(x / 300, z / 300, 3) * 26 * smooth(0, .15, t) * (1 - spur * .7), k = lerp(t * t * (3 - 2 * t), t, .75); h = lerp(top, lerp(h, low, spur * .9 * (1 - t * t)), k); }
  h = h < 6 ? 4 + 2 * Math.exp((h - 6) / 2) : h; h = lerp(Math.min(h, 3.6), h, smooth(4, 60 + h * 1.6, d)); return lerp(-4.5, h, smooth(-9, 7, d));
}
