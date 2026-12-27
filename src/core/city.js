import { WORLD } from './config.js';
import { rng, smooth, clamp } from './noise.js';
import { segDist } from './terrain.js';

// Streets and buildings for the city land. Everything the rules need (where a building stands, how tall it is,
// what it costs to clear) is worked out here with no graphics. The ground shader draws the same street grid.
export const GRID = {
  suburb: { U: 118, V: 66, half: 4.5, bend: 9, wave: 95 },
  city: { U: 92, V: 68, half: 7, boulevard: 16, every: 3 },          // every third street is a wide boulevard
};
export const ZONE = { country: 0, suburb: 1, city: 2, park: 3 };

export function buildCity(t) {
  const r = rng(t.seed * 13 + 77), { A, B } = t, c = Math.cos(A.th), s = Math.sin(A.th), N = t.N;
  const o = t.origin = { x: B.x, z: B.z, c, s };                       // the grid is centred on the boulevard into the terminus
  const uv = (x, z) => [(x - o.x) * c + (z - o.z) * s, -(x - o.x) * s + (z - o.z) * c], xz = (u, v) => [o.x + u * c - v * s, o.z + u * s + v * c];
  const EA = [A.x - Math.cos(A.th) * WORLD.STUB, A.z - Math.sin(A.th) * WORLD.STUB], EB = [B.x + Math.cos(B.th) * WORLD.STUB, B.z + Math.sin(B.th) * WORLD.STUB];
  const nearLine = (x, z) => Math.min(segDist(x, z, A.x, A.z, ...EA), segDist(x, z, B.x, B.z, ...EB));
  const list = t.buildings = [null], nx = t.nx, nz = t.nz, C = WORLD.CELL;
  t.roof = new Int16Array(nx * nz); t.zone = new Float32Array(nx * nz);
  const inMap = (x, z, m = 16) => x > m && z > m && x < t.W - m && z < t.D - m;
  const put = (u, v, hx, hz, h, kind, val, solid, turn = 0) => {
    const [x, z] = xz(u, v); if (!inMap(x, z, 18)) return; const rad = Math.hypot(hx, hz); if (nearLine(x, z) < 15 + rad) return;
    let lo = 1e9, hi = -1e9; const th = A.th + turn, cc = Math.cos(th), ss = Math.sin(th);
    for (const [a, b] of [[0, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const y = t.at(x + a * hx * cc - b * hz * ss, z + a * hx * ss + b * hz * cc); lo = Math.min(lo, y); hi = Math.max(hi, y); }
    if (lo < 3 || hi - lo > 7) return;
    const id = list.length, y = kind === 'house' ? (lo + hi) / 2 : hi; list.push({ id, x, z, hx, hz, th, y, lo, h, top: y + h, kind, val, solid: !!solid, tone: r() });
    const m = 3.4, R = rad + m; for (let j = Math.max(0, Math.floor((z - R) / C)); j <= Math.min(nz - 1, Math.ceil((z + R) / C)); j++) for (let i = Math.max(0, Math.floor((x - R) / C)); i <= Math.min(nx - 1, Math.ceil((x + R) / C)); i++) {
      const dx = i * C - x, dz = j * C - z, a = dx * cc + dz * ss, b = -dx * ss + dz * cc; if (Math.abs(a) > hx + m || Math.abs(b) > hz + m) continue; const k = j * nx + i, q = list[t.roof[k]]; if (!q || y + h > q.top) t.roof[k] = id;
    }
  };
  const bank = (x, z) => x - t.river(z), mid = t.downtown = { x: B.x - 330, z: B.z + (r() - .5) * 160 };
  const settled = (x, z) => N.fbm(x / 260 + 5, z / 260, 2) + .55 * Math.exp(-((Math.hypot(x - A.x, z - A.z) / 330) ** 2)) + .25 * smooth(-520, -120, bank(x, z)) - .02;
  // ---- suburbs: small houses along gently bending streets ----
  const S = GRID.suburb, U0 = Math.floor(uv(0, 0)[0] / S.U) - 3;
  for (let i = U0; i < 6; i++) for (let j = -14; j <= 14; j++) for (let k = 0; k < 6; k++) for (const side of [-1, 1]) {
    const u = i * S.U + 14 + k * 17.5 + (r() - .5) * 3, base = j * S.V, v = base - S.bend * Math.sin(u / S.wave) + side * (13.5 + r() * 2), skip = r(), size = r(), [x, z] = xz(u, v);
    if (!inMap(x, z) || bank(x, z) > -76 || settled(x, z) < .12 || skip < .1) continue;
    const turn = -Math.atan(S.bend / S.wave * Math.cos(u / S.wave)); put(u, v, 3 + size * .9, 2.4 + size * .5, 5.6 + size * 1.6, 'house', .5 + size * .3, false, turn);
  }
  // ---- city: blocks get taller towards downtown ----
  const K = GRID.city, parks = t.parks = [], hill = t.hill;
  for (let i = -40; i < 10; i++) for (let j = -12; j <= 12; j++) {
    const big = (n) => ((n % K.every) + K.every) % K.every === 0 ? K.boulevard : K.half, u0 = i * K.U + K.half + 2.5, u1 = (i + 1) * K.U - K.half - 2.5, v0 = j * K.V + big(j) + 2.5, v1 = (j + 1) * K.V - big(j + 1) - 2.5, uc = (u0 + u1) / 2, vc = (v0 + v1) / 2, [x, z] = xz(uc, vc), roll = r();
    if (!inMap(x, z, 0) || bank(x, z) < 88) continue; const W = u1 - u0, D = v1 - v0, d = Math.hypot(x - mid.x, z - mid.z);
    if (Math.hypot(x - hill.x, z - hill.z) < 118 || (roll < .07 && d > 130)) { parks.push([u0, u1, v0, v1]); continue; }
    const I = 1.12 * Math.exp(-((d / 330) ** 2)) + N.n2(x / 170, z / 170) * .22;
    const lots = (n, m, fn) => { for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) fn(u0 + (a + .5) * W / n, v0 + (b + .5) * D / m, W / n / 2, D / m / 2); };
    if (I > .74) { const two = W > 60 && roll > .35; lots(two ? 2 : 1, 1, (u, v, a, b) => { const f = Math.min(17, a - 1, b); put(u, v, f, Math.min(f, b), 48 + Math.pow(r(), 1.5) * 62 * clamp(I, .7, 1.15), 'tower', 60, true); }); }
    else if (I > .42) lots(3, D > 34 ? 2 : 1, (u, v, a, b) => { if (r() < .05) return; put(u, v, a - .35, b - .35, 13 + r() * 17 * (I + .3), 'block', 3 + r() * 2); });
    else if (bank(x, z) < 230 && roll > .4) lots(2, 1, (u, v, a, b) => { if (r() < .12) return; put(u, v, a - 2, b - 2, 6.5 + r() * 2.5, 'shed', 1.8 + r()); });
    else lots(5, D > 30 ? 2 : 1, (u, v, a, b) => { if (r() < .08) return; put(u, v, a - .12, b - 1.5 - r() * 1.5, 7.5 + r() * 5, 'row', 1.1 + r() * .7); });
  }
  // ---- two road bridges over the river; the railway has to clear them ----
  t.roads = []; for (const j of [-6, 6]) { const v = j * K.V; let u = null; for (let q = -2600; q < 0; q += 8) { const [x, z] = xz(q, v); if (inMap(x, z, 60) && Math.abs(bank(x, z)) < 5) { u = q; break; } } if (u === null) continue; const [x, z] = xz(u, v), y = 15, id = list.length; list.push({ id, x, z, hx: 92, hz: 6, th: A.th, y, lo: -4, h: 2.2, top: y + 2.2, kind: 'road', val: 0, solid: true, tone: 0 }); t.roads.push(id);
    for (let a = -92; a <= 92; a += 2) for (let b = -9; b <= 9; b += 2) { const [px, pz] = xz(u + a, v + b), i = Math.round(px / C), k = Math.round(pz / C); if (i >= 0 && k >= 0 && i < nx && k < nz) t.roof[k * nx + i] = id; } }
  // ---- zones for drawing the ground ----
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = i * C, z = j * C, b = bank(x, z); let q = 0; if (b < -62) q = settled(x, z) > .1 ? ZONE.suburb : 0; else if (b > 66) { q = ZONE.city; const [u, v] = uv(x, z); if (parks.some(p => u > p[0] - 1 && u < p[1] + 1 && v > p[2] - 1 && v < p[3] + 1)) q = ZONE.park; } t.zone[j * nx + i] = q;
  }
}
