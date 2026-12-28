import { WORLD } from './config.js';
import { rng, smooth } from './noise.js';
import { segDist } from './terrain.js';
import { Plan, GRID, ZONE } from './plan.js';

// Harbor City: suburbs west of the river, blocks and towers east of it. The street network and the buildings come
// from the town planner in plan.js; this file only says what goes where.
export function buildCity(t) {
  const r = rng(t.seed * 13 + 77), { A, B, N } = t, c = Math.cos(B.th), s = Math.sin(B.th), back = 21, front = 63, hv = (back + front) / 2;
  const off = back - 2 * GRID.city.V, o = { x: B.x - s * off, z: B.z + c * off, c, s },       // the grid lies so that no boulevard runs into the station square
    uv = (x, z) => [(x - o.x) * c + (z - o.z) * s, -(x - o.x) * s + (z - o.z) * c], xz = (u, v) => [o.x + u * c - v * s, o.z + u * s + v * c];
  const EA = [A.x - Math.cos(A.th) * WORLD.STUB, A.z - Math.sin(A.th) * WORLD.STUB], EB = [B.x + c * WORLD.STUB, B.z + s * WORLD.STUB], nearLine = (x, z) => Math.min(segDist(x, z, A.x, A.z, ...EA), segDist(x, z, B.x, B.z, ...EB));
  const bank = (x, z) => x - t.river(z), mid = t.downtown = { x: B.x - 330, z: B.z + (r() - .5) * 160 }, hill = t.hill, K = GRID.city;
  const settled = (x, z) => N.fbm(x / 260 + 5, z / 260, 2) + .55 * Math.exp(-((Math.hypot(x - A.x, z - A.z) / 330) ** 2)) + .25 * smooth(-520, -120, bank(x, z)) - .02;
  // the station squares. The house at the start stands to the right of the track, the terminus to the left.
  const ends = [{ x: A.x - Math.cos(A.th) * 105 - Math.sin(A.th) * 8, z: A.z - Math.sin(A.th) * 105 + Math.cos(A.th) * 8, th: A.th, hu: 118, hv: 33, city: false, plain: true }, { x: B.x + c * 105 + s * (front - back) / 2, z: B.z + s * 105 - c * (front - back) / 2, th: B.th, hu: 138, hv, city: true }];
  const parks = [(x, z) => Math.hypot(x - hill.x, z - hill.z) < 104]; for (let i = 0, n = 0; i < 60 && n < 4; i++) { const a = -3 - Math.floor(r() * 9), b = Math.floor(r() * 12) - 6, [x, z] = xz((a + .5) * K.U, (b + .5) * K.V); if (bank(x, z) < 130 || z < 40 || z > t.D - 40 || Math.hypot(x - mid.x, z - mid.z) < 130 || Math.hypot(x - hill.x, z - hill.z) < 210 || nearLine(x, z) < 90) continue; n++; parks.push((x, z) => { const [u, v] = uv(x, z); return u > a * K.U && u < (a + 1) * K.U && v > b * K.V && v < (b + 1) * K.V; }); }
  t.bridges = []; for (const j of [-6, 6]) { const v = j * K.V; for (let q = -2600; q < 0; q += 8) { const [x, z] = xz(q, v); if (x > 60 && z > 60 && x < t.W - 60 && z < t.D - 60 && Math.abs(bank(x, z)) < 5) { t.bridges.push({ x, z, th: B.th, y: 15, len: 92 }); break; } } }
  const plan = t.plan = new Plan(t, { seed: t.seed * 13 + 5, squares: ends, parks, bridges: t.bridges, shore: (x, z) => Math.abs(bank(x, z)) - 46,
    districts: [{ name: 'suburbs', city: false, a: A.th, o: [EA[0] - Math.cos(A.th) * 13 - Math.sin(A.th) * 41, EA[1] - Math.sin(A.th) * 13 + Math.cos(A.th) * 41] }, { name: 'city', city: true, a: B.th, o: [o.x - c * 33, o.z - s * 33], core: [[mid.x, mid.z, 330, 1.12]], rough: .22 }],
    label: (x, z) => bank(x, z) < 0 ? (settled(x, z) > .1 ? 0 : -1) : 1 }).build();
  t.origin = { x: o.x - c * 33, z: o.z - s * 33, c, s }; t.buildings = plan.buildings; t.roof = plan.roof; t.roads = t.bridges.map(b => plan.big(b));
  t.zone = new Float32Array(t.nx * t.nz); for (let j = 0; j < t.nz; j++) for (let i = 0; i < t.nx; i++) t.zone[j * t.nx + i] = plan.kindAt(i * t.cell, j * t.cell);
}
export { GRID, ZONE };
