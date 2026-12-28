import { WORLD, ENVS, SCALE } from './config.js';
import { makeNoise, rng, smooth, lerp, clamp } from './noise.js';
import { buildCity } from './city.js';
import { placeStops } from './stops.js';

// Heights are world units; water is always the flat plane y = 0.
export class Terrain {
  constructor(env, seed) {
    const E = ENVS[env]; this.env = env; this.seed = seed; this.W = E.W; this.D = E.D; this.look = E.look; this.tunnelAt = E.tunnelAt || 10; this.cell = E.cell || WORLD.CELL;
    this.nx = Math.round(this.W / this.cell) + 1; this.nz = Math.round(this.D / this.cell) + 1;
    this.h = new Float32Array(this.nx * this.nz);
    const N = this.N = makeNoise(seed * 31 + E.salt), r = rng(seed + 100), D = this.D;
    const ph = r() * 6.28, zA = D * (0.38 + r() * 0.24), zB = D * (0.34 + r() * 0.32), aA = (r() - .5) * .3, aB = (r() - .5) * .4;
    const wind = (x0, a, l, a2, l2, p) => (z) => x0 + a * Math.sin(z / l + p) + a2 * Math.sin(z / l2 + p * 2);
    this.rivers = E.rivers.map((x, i) => E.look === 'mountain' ? wind(x, 55, 190, 20, 71, ph + i * 2.1) : wind(x, E.city ? 46 : i ? 70 : 110, 200, E.city ? 0 : 34, 83, ph + i * 2.6));
    this.river = this.rivers[0];
    this.passZ = (x) => D / 2 + 125 * Math.sin((x - 900) / 150 + ph);
    this.hill = { x: E.city ? this.river(D / 2) + 440 : 0, z: D * (r() > .5 ? .24 : .76) };
    const raw = this[E.city ? 'metro' : E.look].bind(this);

    // Stations: railhead pose where the player starts (A) and must arrive (B).
    const flat = (x, z) => { let s = 0; for (let i = 0; i < 9; i++) s += raw(x + (i % 3 - 1) * 40, z + ((i / 3 | 0) - 1) * 40); return s / 9; };
    const xA = 245, xB = this.W - 255, [loA, hiA, loB, hiB] = E.sit;
    this.A = { x: xA, z: zA, th: aA, y: clamp(flat(xA - 60, zA), loA, hiA) };
    this.B = { x: xB, z: zB, th: E.city ? aA : aB, y: clamp(flat(xB + 60, zB), loB, hiB) };

    for (let j = 0; j < this.nz; j++) for (let i = 0; i < this.nx; i++) {
      const x = i * this.cell, z = j * this.cell;
      let h = raw(x, z);
      for (const [s, dir] of [[this.A, -1], [this.B, 1]]) {
        // flat shelf along the platform tracks, melting back into the hills
        const ex = s.x + Math.cos(s.th) * WORLD.STUB * dir, ez = s.z + Math.sin(s.th) * WORLD.STUB * dir;
        const d = segDist(x, z, s.x, s.z, ex, ez), t = E.city ? smooth(58, 130, d) : smooth(34, 120, d);
        if (t < 1) h = lerp(s.y - 0.55, h, t);
      }
      this.h[j * this.nx + i] = h;
    }
    if (E.city) { this.B.levels = [this.B.y - this.tunnelAt - 2.5, this.B.y + 8]; buildCity(this); }      // the city terminus has an upper and a lower level
    placeStops(this);
  }
  inCity(x, z) { if (!this.zone) return false; return this.plan.kindAt(x, z) === 2; }
  walled(x, z) { return !!this.plan && this.plan.walled(x, z); }
  bld(id) { return this.buildings[id]; }
  get scale() { return SCALE; }
  // Building standing in the way at this spot, if any (already widened to the clearance a train needs).
  building(x, z) {
    return this.plan ? this.plan.building(x, z) : null;
  }
  valley(x, z) {
    const N = this.N;
    let h = 17 + N.fbm(x / 330, z / 330, 3) * 38 + N.fbm(x / 120, z / 120, 3) * 13;
    for (const [x0, w, lo, hi, q] of [[1080, 130, 14, 48, 3.3], [1690, 115, 10, 44, 8.1]]) {   // two lines of hills with saddles
      const hill = Math.exp(-(((x - x0 - 70 * Math.sin(z / 170 + q)) / w) ** 2)); h += hill * (lo + hi * smooth(-.35, .4, N.n2(z / 190 + q, 7.7)));
    }
    h = h < 6 ? 3 + 3 * Math.exp((h - 6) / 3) : h;
    this.rivers.forEach((rv, i) => { const d = Math.abs(x - rv(z)) * .92, w = i ? 12 : 21; h = lerp(3.2 + N.n2(x / 60, z / 60), h, smooth(w, i ? 95 : 150, d)); h = lerp(-6, h, smooth(w * .5, w * 1.3, d)); });
    return h;
  }
  mountain(x, z) {
    const N = this.N, E = ENVS[this.env];
    let h = 36 + N.fbm(x / 300, z / 300, 3) * 18 + N.fbm(x / 90, z / 90, 3) * 5;
    const peaks = 60 + 110 * N.ridge(x / 260, z / 260, 5), wall = smooth(16, 170, Math.abs(z - this.passZ(x)));
    for (const [x0, w, floor, size] of E.chains) h += Math.exp(-Math.pow(Math.abs(x - x0) / w, 2.6)) * (wall * peaks * size + floor);   // the pass floor still climbs
    for (const [x0, w, lo, hi] of E.ridges) h += Math.exp(-(((x - x0 - 60 * Math.sin(z / 150)) / w) ** 2)) * (lo + hi * smooth(-.35, .4, N.n2(z / 180 + 4.4, 2.7)));
    const edge = Math.max(smooth(210, 0, z), smooth(this.D - 210, this.D, z)); // framed by mountains
    h += edge * edge * (30 + 80 * N.ridge(x / 220 + 9, z / 220, 4));
    for (const rv of this.rivers) { const d = Math.abs(x - rv(z)) * .95 + N.n2(x / 40, z / 40) * 5; h = lerp(4, h, smooth(14, 72, d)); h = lerp(-7, h, smooth(8, 20, d)); }
    return h;
  }
  metro(x, z) {                                                  // hilly suburbs, a wide river, then a flatter city with one steep park
    const N = this.N, b = x - this.river(z), town = smooth(-60, 160, b);
    const out = 20 + N.fbm(x / 300, z / 300, 3) * 34 + N.fbm(x / 120, z / 120, 3) * 10, inn = 17 + N.fbm(x / 420, z / 420, 2) * 9;
    let h = lerp(Math.max(out, 7 + (out - 7) * .3), inn, town);
    h += 34 * Math.exp(-(((x - this.hill.x) ** 2 + (z - this.hill.z) ** 2) / 90 ** 2));
    const d = Math.abs(b); h = lerp(6, h, smooth(50, b < 0 ? 170 : 92, d)); return lerp(-7, h, smooth(38, 54, d));
  }
  at(x, z) {
    const fx = clamp(x / this.cell, 0, this.nx - 1.001), fz = clamp(z / this.cell, 0, this.nz - 1.001);
    const i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * this.nx + i, h = this.h;
    return (h[k] * (1 - u) + h[k + 1] * u) * (1 - v) + (h[k + this.nx] * (1 - u) + h[k + this.nx + 1] * u) * v;
  }
}
export function segDist(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz), 0, 1);
  return Math.hypot(px - ax - dx * t, pz - az - dz * t);
}
// Height of the land exactly as it is drawn (two flat triangles per cell), so that anything laid on it fits without gaps.
export function surf(t, x, z) {
  if (t.surf) return t.surf(x, z);
  const fx = clamp(x / t.cell, 0, t.nx - 1.001), fz = clamp(z / t.cell, 0, t.nz - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * t.nx + i, h = t.h, a = h[k], b = h[k + 1], c = h[k + t.nx], d = h[k + t.nx + 1];
  if ((i + j) & 1) return u + v <= 1 ? a + u * (b - a) + v * (c - a) : d + (1 - u) * (c - d) + (1 - v) * (b - d); return v >= u ? a + v * (c - a) + u * (d - c) : a + u * (b - a) + v * (d - b);
}
