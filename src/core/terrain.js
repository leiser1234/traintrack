import { WORLD } from './config.js';
import { makeNoise, rng, smooth, lerp, clamp } from './noise.js';

// Heights are world units; water is always the flat plane y = 0.
export class Terrain {
  constructor(env, seed) {
    this.env = env; this.seed = seed;
    this.nx = Math.round(WORLD.W / WORLD.CELL) + 1;
    this.nz = Math.round(WORLD.D / WORLD.CELL) + 1;
    this.h = new Float32Array(this.nx * this.nz);
    const N = makeNoise(seed * 31 + (env === 'valley' ? 1 : 2)), r = rng(seed + 100);
    this.N = N;
    const ph = r() * 6.28, zA = WORLD.D * (0.38 + r() * 0.24), zB = WORLD.D * (0.34 + r() * 0.32);
    const aA = (r() - .5) * .3, aB = (r() - .5) * .4;
    this.river = env === 'valley'
      ? (z) => 660 + 110 * Math.sin(z / 200 + ph) + 34 * Math.sin(z / 83 + ph * 2)
      : (z) => 505 + 55 * Math.sin(z / 190 + ph) + 20 * Math.sin(z / 71 + ph * 2);
    this.passZ = (x) => WORLD.D / 2 + 125 * Math.sin((x - 900) / 150 + ph);
    const raw = env === 'valley' ? this.valley.bind(this) : this.mountain.bind(this);

    // Stations: railhead pose where the player starts (A) and must arrive (B).
    const flat = (x, z) => { let s = 0; for (let i = 0; i < 9; i++) s += raw(x + (i % 3 - 1) * 40, z + ((i / 3 | 0) - 1) * 40); return s / 9; };
    const xA = 245, xB = 1505;
    this.A = { x: xA, z: zA, th: aA, y: clamp(flat(xA - 60, zA), 9, env === 'valley' ? 17 : 38) };
    this.B = { x: xB, z: zB, th: aB, y: clamp(flat(xB + 60, zB), 9, env === 'valley' ? 20 : 46) };

    for (let j = 0; j < this.nz; j++) for (let i = 0; i < this.nx; i++) {
      const x = i * WORLD.CELL, z = j * WORLD.CELL;
      let h = raw(x, z);
      for (const [s, dir] of [[this.A, -1], [this.B, 1]]) {
        // flat shelf along the platform tracks, melting back into the hills
        const ex = s.x + Math.cos(s.th) * WORLD.STUB * dir, ez = s.z + Math.sin(s.th) * WORLD.STUB * dir;
        const d = segDist(x, z, s.x, s.z, ex, ez), t = smooth(34, 120, d);
        if (t < 1) h = lerp(s.y - 0.55, h, t);
      }
      this.h[j * this.nx + i] = h;
    }
  }
  valley(x, z) {
    const N = this.N;
    let h = 17 + N.fbm(x / 330, z / 330, 3) * 38 + N.fbm(x / 120, z / 120, 3) * 13;
    const hill = Math.exp(-(((x - 1080 - 70 * Math.sin(z / 170)) / 130) ** 2));    // a line of hills with saddles
    h += hill * (14 + 48 * smooth(-.35, .4, N.n2(z / 190 + 3.3, 7.7)));
    h = h < 6 ? 3 + 3 * Math.exp((h - 6) / 3) : h;
    const d = Math.abs(x - this.river(z)) * .92, w = 21;
    h = lerp(3.2 + N.n2(x / 60, z / 60), h, smooth(w, 150, d));
    return lerp(-6, h, smooth(w * .5, w * 1.3, d));
  }
  mountain(x, z) {
    const N = this.N;
    let h = 36 + N.fbm(x / 300, z / 300, 3) * 18 + N.fbm(x / 90, z / 90, 3) * 5;
    const chain = Math.exp(-Math.pow(Math.abs(x - 960) / 270, 2.6));
    const dz = Math.abs(z - this.passZ(x)), wall = smooth(16, 170, dz);
    const peaks = 60 + 110 * N.ridge(x / 260, z / 260, 5);
    h += chain * (wall * peaks + 27);                                          // the pass floor still climbs
    const edge = Math.max(smooth(210, 0, z), smooth(WORLD.D - 210, WORLD.D, z)); // framed by mountains
    h += edge * edge * (30 + 80 * N.ridge(x / 220 + 9, z / 220, 4));
    const d = Math.abs(x - this.river(z)) * .95 + N.n2(x / 40, z / 40) * 5;
    h = lerp(4, h, smooth(14, 72, d));
    return lerp(-7, h, smooth(8, 20, d));
  }
  at(x, z) {
    const fx = clamp(x / WORLD.CELL, 0, this.nx - 1.001), fz = clamp(z / WORLD.CELL, 0, this.nz - 1.001);
    const i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * this.nx + i, h = this.h;
    return (h[k] * (1 - u) + h[k + 1] * u) * (1 - v) + (h[k + this.nx] * (1 - u) + h[k + this.nx + 1] * u) * v;
  }
}
export function segDist(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz), 0, 1);
  return Math.hypot(px - ax - dx * t, pz - az - dz * t);
}
