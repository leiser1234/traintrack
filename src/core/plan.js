import { rng, smooth, clamp } from './noise.js';

// A town plan for any map: which land is built on, a street network with no loose ends, and buildings that line it.
//
//   1. Every patch of land gets a label: a district, a park, a station square, or nothing.
//   2. The labels are smoothed and their outlines traced. Each outline becomes a street, so a district always
//      ends at a proper road, never in the middle of a block.
//   3. Each district's own grid is clipped to its outline. Streets that would squeeze along the edge are cut back
//      to the last cross street. A street may only end at another street or at the edge of the map.
//   4. Separate towns are joined by country roads.
//   5. Buildings go where they fit between the streets, first along the outline, then inside the blocks.
//
// The result is plain data. `road(x, z)` is how far inside a carriageway a point lies (negative = outside), and the
// same numbers go to the ground shader as a texture, so the drawn streets have exact edges at any zoom.
export const GRID = {
  suburb: { U: 118, V: 66, half: 4.5, bend: 9, wave: 95 },
  city: { U: 92, V: 68, half: 7, boulevard: 16, every: 3 },          // every third street is a wide boulevard
};
export const ZONE = { country: 0, suburb: 1, city: 2, park: 3, quay: 4, square: 5, yard: 6 };
const TX = 2;                                            // dots of the street map
const segD = (px, pz, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz, t = l ? clamp(((px - ax) * dx + (pz - az) * dz) / l, 0, 1) : 0; return Math.hypot(px - ax - dx * t, pz - az - dz * t); };

export class Plan {
  // spec: { districts: [{ name, city, a, o, core }], label(x, z) -> district number or -1, parks: [test(x, z)],
  //         squares: [{ x, z, th, hu, hv, city }], shore(x, z), bridges: [{ x, z, th, len }], seed }
  // K: cell of the label map
  constructor(t, spec) {
    this.t = t; this.W = t.W; this.D = t.D; this.spec = spec; this.K = spec.cell || 5; this.nx = Math.floor(t.W / this.K) + 1; this.nz = Math.floor(t.D / this.K) + 1; this.roads = []; this.nd = spec.districts.length; this.r = rng(spec.seed || 1);
    this.city = (id) => id > 0 && (id <= this.nd ? spec.districts[id - 1].city : id > 100 && spec.squares[id - 101].city);
    this.labels(); this.outlines(); this.reach(); this.streets(); this.map(); this.links(); this.kinds();
  }
  // ---- 1. labels. 0 nothing, 1.. districts, 60.. parks, 101.. station squares ----
  labels() {
    const { nx, nz, spec } = this, n = nx * nz, id = this.id = new Uint8Array(n);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = i * this.K, z = j * this.K, k = j * nx + i, d = spec.shore(x, z); let v = 0;
      if (d > 8) for (let q = 0; q < spec.squares.length && !v; q++) { const s = spec.squares[q], dx = x - s.x, dz = z - s.z; if (Math.abs(dx) > 260 || Math.abs(dz) > 260) continue; const c = Math.cos(s.th), e = Math.sin(s.th); if (Math.abs(dx * c + dz * e) <= s.hu && Math.abs(-dx * e + dz * c) <= s.hv) v = 101 + q; }
      if (!v && d > 21) { const q = spec.label(x, z); if (q >= 0) { v = q + 1; const p = spec.parks.findIndex(f => f(x, z)); if (p >= 0) v = 60 + p; } } id[k] = v;
    }
    this.tidy(id); this.slim(id); this.tidy(id); this.soften(id);
  }
  // Strips of town too thin for a block go to the nearest land that has room, so two streets never run side by side.
  slim(id) {
    const { nx, nz, nd } = this, n = id.length, T = this.K > 5 ? 32 : 17, D = Math.SQRT2, sweep = (d, own) => { for (const s of [1, -1]) { const O = [-s, -s * nx, -s - s * nx, s - s * nx], w = [this.K, this.K, D * this.K, D * this.K]; for (let a = 0; a < n; a++) { const k = s > 0 ? a : n - 1 - a, i = k % nx, l = s > 0 ? i > 0 : i < nx - 1, r = s > 0 ? i < nx - 1 : i > 0, u = s > 0 ? k >= nx : k < n - nx; let m = d[k], o = -1; for (let e = 0; e < 4; e++) { if ((e !== 1 && e !== 3 && !l) || (e && !u) || (e === 3 && !r)) continue; const c = d[k + O[e]] + w[e]; if (c < m) { m = c; o = k + O[e]; } } if (o >= 0) { d[k] = m; if (own) own[k] = own[o]; } } } };
    const edge = new Float32Array(n).fill(1e3); for (let k = 0; k < n; k++) { const i = k % nx, j = (k / nx) | 0, v = id[k]; if ((i && id[k - 1] !== v) || (i < nx - 1 && id[k + 1] !== v) || (j && id[k - nx] !== v) || (j < nz - 1 && id[k + nx] !== v)) edge[k] = this.K / 2; } sweep(edge);
    const far = new Float32Array(n), own = new Uint8Array(n); for (let k = 0; k < n; k++) { const core = edge[k] >= T && id[k] <= nd; far[k] = core ? 0 : 1e3; own[k] = core ? id[k] : 0; } sweep(far, own); for (let k = 0; k < n; k++) if (id[k] && id[k] <= nd && own[k] !== id[k]) id[k] = far[k] < (this.K > 5 ? 120 : 70) ? own[k] : 0; else if (id[k] && id[k] <= nd && far[k] > T + 9) id[k] = 0;
  }
  // Drop scraps of town, and fill in small gaps.
  tidy(id) {
    const { nx, nz } = this, seen = new Uint8Array(id.length), st = []; for (let k0 = 0; k0 < id.length; k0++) {
      if (seen[k0]) continue; const v = id[k0], cells = []; let edge = false, wet = false; const by = new Map(); seen[k0] = 1; st.push(k0);
      while (st.length) { const k = st.pop(), i = k % nx, j = (k / nx) | 0; if (cells.length < 1600) cells.push(k); else cells.length++; if (!i || !j || i === nx - 1 || j === nz - 1) edge = true; if (!v && !wet && this.spec.shore(i * this.K, j * this.K) < 14) wet = true; for (const q of [i ? k - 1 : -1, i < nx - 1 ? k + 1 : -1, j ? k - nx : -1, j < nz - 1 ? k + nx : -1]) { if (q < 0) continue; if (id[q] !== v) { by.set(id[q], (by.get(id[q]) || 0) + 1); continue; } if (!seen[q]) { seen[q] = 1; st.push(q); } } }
      if (v > 100) continue; const big = this.K > 5, small = big ? (v === 0 ? 130 : v >= 60 ? 15 : this.city(v) ? 60 : 90) : v === 0 ? 520 : v >= 60 ? 60 : this.city(v) ? 300 : 460; if (cells.length >= small || (v === 0 && (wet || edge))) continue; let to = 0, m = 0; for (const [q, c] of by) if (c > m && q < 60) { m = c; to = q; } for (const k of cells) id[k] = to;
    }
  }
  // Blur every label a little and keep the strongest: corners become curves. Keeps the winning margin for tracing.
  soften(id) {
    const { nx, nz } = this, n = id.length, box = new Map(); for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++, k++) { const v = id[k]; let b = box.get(v); if (!b) box.set(v, b = [i, i, j, j]); if (i < b[0]) b[0] = i; if (i > b[1]) b[1] = i; if (j < b[2]) b[2] = j; if (j > b[3]) b[3] = j; }
    const f1 = this.f1 = new Float32Array(n), f2 = this.f2 = new Float32Array(n), i1 = this.i1 = new Uint8Array(n), i2 = this.i2 = new Uint8Array(n), R = 2;
    for (const [v, b] of box) {
      const x0 = Math.max(0, b[0] - 6), x1 = Math.min(nx - 1, b[1] + 6), z0 = Math.max(0, b[2] - 6), z1 = Math.min(nz - 1, b[3] + 6), w = x1 - x0 + 1, h = z1 - z0 + 1; let a = new Float32Array(w * h), c = new Float32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) a[j * w + i] = id[(j + z0) * nx + i + x0] === v ? 1 : 0;
      for (let pass = 0; pass < 2; pass++) {
        for (let j = 0; j < h; j++) { let s = 0; const o = j * w; for (let i = -R; i <= R; i++) s += a[o + clamp(i, 0, w - 1)]; for (let i = 0; i < w; i++) { c[o + i] = s / (2 * R + 1); s += a[o + Math.min(w - 1, i + R + 1)] - a[o + Math.max(0, i - R)]; } }
        for (let i = 0; i < w; i++) { let s = 0; for (let j = -R; j <= R; j++) s += c[clamp(j, 0, h - 1) * w + i]; for (let j = 0; j < h; j++) { a[j * w + i] = s / (2 * R + 1); s += c[Math.min(h - 1, j + R + 1) * w + i] - c[Math.max(0, j - R) * w + i]; } }
      }
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const f = a[j * w + i]; if (f <= 0) continue; const k = (j + z0) * nx + i + x0; if (f > f1[k]) { f2[k] = f1[k]; i2[k] = i1[k]; f1[k] = f; i1[k] = v; } else if (f > f2[k]) { f2[k] = f; i2[k] = v; } }
    } this.id = i1;
  }
  margin(A, k) { return this.i1[k] === A ? this.f1[k] - this.f2[k] : this.i2[k] === A ? this.f2[k] - this.f1[k] : -this.f1[k]; }
  inside(A, x, z) { const fx = clamp(x / this.K, 0, this.nx - 1.001), fz = clamp(z / this.K, 0, this.nz - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * this.nx + i; return (this.margin(A, k) * (1 - u) + this.margin(A, k + 1) * u) * (1 - v) + (this.margin(A, k + this.nx) * (1 - u) + this.margin(A, k + this.nx + 1) * u) * v; }
  idAt(x, z) { const i = Math.round(x / this.K), j = Math.round(z / this.K); return i < 0 || j < 0 || i >= this.nx || j >= this.nz ? 0 : this.id[j * this.nx + i]; }
  // ---- 2. outlines ----
  halfOf(a, b) { return this.city(a) || this.city(b) ? 7 : (a >= 60 && a < 100 && !b) || (b >= 60 && b < 100 && !a) ? 0 : 4.5; }
  outlines() {
    const { nx, nz, id } = this, at = new Map(), join = new Map(), link = (a, b) => { let l = join.get(a); if (!l) join.set(a, l = []); l.push(b); };
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const k = j * nx + i, q = [k, k + 1, k + nx + 1, k + nx], v = [id[q[0]], id[q[1]], id[q[2]], id[q[3]]]; if (v[0] === v[1] && v[1] === v[2] && v[2] === v[3]) continue;
      for (const A of new Set(v)) {
        if (!A) continue; const m = q.map(c => this.margin(A, c)), cut = []; for (let e = 0; e < 4; e++) { const a = m[e], b = m[(e + 1) & 3]; if ((a > 0) === (b > 0)) continue; const t = a / (a - b), p = [[i + t, j], [i + 1, j + t], [i + 1 - t, j + 1], [i, j + 1 - t]][e], key = `${A}:${e === 0 ? k * 2 : e === 1 ? (k + 1) * 2 + 1 : e === 2 ? (k + nx) * 2 : k * 2 + 1}`, B = m[e] > 0 ? v[(e + 1) & 3] : v[e]; cut.push([key, p[0] * this.K, p[1] * this.K, B]); }
        for (let e = 0; e + 1 < cut.length; e += 2) { const [a, b] = [cut[e], cut[e + 1]], B = Math.max(a[3], b[3]) === A ? Math.min(a[3], b[3]) : Math.max(a[3], b[3]); if (B && B < A) continue; const hw = this.halfOf(A, B); if (!hw) continue; at.set(a[0], [a[1], a[2], hw, A, B]); at.set(b[0], [b[1], b[2], hw, A, B]); link(a[0], b[0]); link(b[0], a[0]); }
      }
    }
    const used = new Set(), take = (s) => { const l = [s]; used.add(s); for (;;) { const n = join.get(l[l.length - 1]).find(q => !used.has(q)); if (!n) break; used.add(n); l.push(n); } return l; };
    const out = []; for (const ends of [true, false]) for (const [k, l] of join) { if (used.has(k) || (ends && l.length !== 1)) continue; const c = take(k), loop = !ends && join.get(c[0]).includes(c[c.length - 1]) && c.length > 3; out.push([c, loop]); }
    for (const [c, loop] of out) {
      let p = c.map(q => at.get(q)); if (p.length < 6) continue; for (let n = 0; n < 5; n++) p = p.map((q, i) => { if (!loop && (!i || i === p.length - 1)) return q; const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length]; return [q[0] * .5 + (a[0] + b[0]) * .25, q[1] * .5 + (a[1] + b[1]) * .25, q[2], q[3], q[4]]; }); if (loop) p.push(p[0]);
      let a = 0; for (let i = 1; i <= p.length; i++) if (i === p.length || p[i][2] !== p[a][2]) { const s = p.slice(a, Math.min(p.length, i + 1)); if (s.length > 4) this.roads.push({ kind: 'ring', hw: p[a][2], pts: thin(s.map(q => [q[0], q[1]]), .22) }); a = i; }
    }
    // where three outlines meet, an end can fall just short: carry it on to the nearest street
    const all = this.roads, near = (x, z, me) => { let b = null, bd = 40; for (const o of all) if (o !== me) for (let e = 1; e < o.pts.length; e++) { const [ax, az] = o.pts[e - 1], [bx, bz] = o.pts[e], dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz, t = l ? clamp(((x - ax) * dx + (z - az) * dz) / l, 0, 1) : 0, d = Math.hypot(x - ax - dx * t, z - az - dz * t) - o.hw - me.hw; if (d < bd) { bd = d; b = [ax + dx * t, az + dz * t]; } } return bd > 0 ? b : null; };
    for (const r of all) { const a = r.pts[0], b = r.pts[r.pts.length - 1]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) continue; const p = near(...a, r), q = near(...b, r); if (p) r.pts.unshift(p); if (q) r.pts.push(q); }
  }
  // distance from every cell to the nearest outline, for judging how close a street runs to it
  reach() {
    const { nx, nz, id } = this, d = this.near = new Float32Array(nx * nz).fill(1e3); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i, v = id[k]; if ((i < nx - 1 && id[k + 1] !== v) || (j < nz - 1 && id[k + nx] !== v) || (i && id[k - 1] !== v) || (j && id[k - nx] !== v)) d[k] = this.K / 2; }
    const D = this.K * Math.SQRT2; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i; let m = d[k]; if (i) m = Math.min(m, d[k - 1] + this.K); if (j) { m = Math.min(m, d[k - nx] + this.K); if (i) m = Math.min(m, d[k - nx - 1] + D); if (i < nx - 1) m = Math.min(m, d[k - nx + 1] + D); } d[k] = m; }
    for (let j = nz - 1; j >= 0; j--) for (let i = nx - 1; i >= 0; i--) { const k = j * nx + i; let m = d[k]; if (i < nx - 1) m = Math.min(m, d[k + 1] + this.K); if (j < nz - 1) { m = Math.min(m, d[k + nx] + this.K); if (i < nx - 1) m = Math.min(m, d[k + nx + 1] + D); if (i) m = Math.min(m, d[k + nx - 1] + D); } d[k] = m; }
  }
  edgeAt(x, z) { const i = clamp(Math.round(x / this.K), 0, this.nx - 1), j = clamp(Math.round(z / this.K), 0, this.nz - 1); return this.near[j * this.nx + i]; }
  // ---- 3. grids, clipped ----
  frame(q) { const d = this.spec.districts[q], c = Math.cos(d.a), s = Math.sin(d.a), G = d.G || (d.city ? GRID.city : GRID.suburb), bend = (u) => G.bend ? G.bend * Math.sin(u / G.wave) : 0; return { d, G, c, s, xz: (u, v) => [d.o[0] + u * c - (v - bend(u)) * s, d.o[1] + u * s + (v - bend(u)) * c], uv: (x, z) => { const a = x - d.o[0], b = z - d.o[1], u = a * c + b * s; return [u, -a * s + b * c + bend(u)]; }, tilt: (u) => G.bend ? -Math.atan(G.bend / G.wave * Math.cos(u / G.wave)) : 0 }; }
  half(G, j) { return G.boulevard && ((j % G.every) + G.every) % G.every === 0 ? G.boulevard : G.half; }
  streets() {
    const { nx, nz, id, W, D } = this; for (let q = 0; q < this.nd; q++) {
      const A = q + 1, F = this.frame(q), { G } = F, b = [1e9, -1e9, 1e9, -1e9]; for (let j = 0; j < nz; j += 3) for (let i = 0; i < nx; i += 3) if (id[j * nx + i] === A) { const [u, v] = F.uv(i * this.K, j * this.K); b[0] = Math.min(b[0], u); b[1] = Math.max(b[1], u); b[2] = Math.min(b[2], v); b[3] = Math.max(b[3], v); } if (b[0] > b[1]) continue;
      const off = (x, z) => x < 1 || z < 1 || x > W - 1 || z > D - 1, L = [], run = (dir, n, hw, lo, hi) => {      // dir 0: along u at v = n * V. dir 1: along v at u = n * U
        const P = dir ? (p) => F.xz(n * G.U, p) : (p) => F.xz(p, n * G.V), need = hw + 7 + 9; let on = null; const S = []; const close = (e, end) => { if (on) { on.hi = e; on.he = end; S.push(on); on = null; } };
        const dp = this.K > 5 ? 12 : 4; for (let p = lo - 2 * dp; p <= hi + 2 * dp; p += dp) { const [x, z] = P(p), ok = !off(x, z) && this.inside(A, x, z) > 0; if (ok && !on) { let a = p - dp, c = p; const edge = off(...P(a)); for (let i = 0; i < 8 && !edge; i++) { const m = (a + c) / 2; if (this.inside(A, ...P(m)) > 0) c = m; else a = m; } on = { dir, n, hw, lo: edge ? a : c, le: 1 }; } else if (!ok && on) { let a = p - dp, c = p; const edge = off(x, z); for (let i = 0; i < 8 && !edge; i++) { const m = (a + c) / 2; if (this.inside(A, ...P(m)) > 0) a = m; else c = m; } close(edge ? c : a, 1); } } close(hi + 8, 1);
        for (const s of S) {                              // cut away the parts that squeeze along the outline
          const bad = []; let a = null; for (let p = s.lo; p <= s.hi + .01; p += dp) { const [x, z] = P(p), c = this.edgeAt(x, z) < need && !off(x, z); if (c && a === null) a = p; if (!c && a !== null) { bad.push([a, p]); a = null; } } if (a !== null) bad.push([a, s.hi]);
          let parts = [{ ...s }]; for (const [x0, x1] of bad) { const end = x0 <= s.lo + 5 || x1 >= s.hi - 5; if (x1 - x0 <= (end ? need * 1.75 : 34)) continue; parts = parts.flatMap(p => x1 <= p.lo || x0 >= p.hi ? [p] : [...(x0 - p.lo > 20 ? [{ ...p, hi: x0, he: 0 }] : []), ...(p.hi - x1 > 20 ? [{ ...p, lo: x1, le: 0 }] : [])]); } L.push(...parts);
        }
      };
      for (let n = Math.floor(b[2] / G.V); n <= Math.ceil(b[3] / G.V); n++) run(0, n, this.half(G, n), b[0], b[1]); for (let n = Math.floor(b[0] / G.U); n <= Math.ceil(b[1] / G.U); n++) run(1, n, G.halfU || G.half, b[2], b[3]);
      // a loose end is pulled back to the last cross street; repeat until every end holds
      const by = new Map(); for (const s of L) { const k = `${s.dir}:${s.n}`; if (!by.has(k)) by.set(k, []); by.get(k).push(s); } const step = [G.U, G.V], meets = (s, m) => { const o = by.get(`${1 - s.dir}:${m}`), w = s.n * step[1 - s.dir]; return !!o && o.some(q => !q.gone && q.lo <= w + .6 && q.hi >= w - .6); };
      for (let it = 0, moved = true; moved && it < 30; it++) { moved = false; for (const s of L) { if (s.gone) continue; const g = step[s.dir];
        if (s.le !== 1) { let m = Math.ceil(s.lo / g - .01); while (m * g < s.hi && !meets(s, m)) m++; if (Math.abs(m * g - s.lo) > .01 || s.le !== 2) { s.lo = m * g; s.le = 2; moved = true; } }
        if (s.he !== 1) { let m = Math.floor(s.hi / g + .01); while (m * g > s.lo && !meets(s, m)) m--; if (Math.abs(m * g - s.hi) > .01 || s.he !== 2) { s.hi = m * g; s.he = 2; moved = true; } }
        if (s.hi - s.lo < 26) { s.gone = true; moved = true; } } }
      for (const s of L) { if (s.gone) continue; const pts = [], n = G.bend && !s.dir ? Math.max(1, Math.ceil((s.hi - s.lo) / 12)) : 1; for (let i = 0; i <= n; i++) { const p = s.lo + (s.hi - s.lo) * i / n; pts.push(s.dir ? F.xz(s.n * G.U, p) : F.xz(p, s.n * G.V)); } this.roads.push({ kind: 'grid', hw: s.hw, pts, d: q }); }
    }
  }
  // ---- the street map: how far inside a carriageway, and signed distance from the middle of the nearest outline or country road ----
  map() {
    this.mx = Math.floor(this.W / TX) + 1; this.mz = Math.floor(this.D / TX) + 1; const n = this.mx * this.mz; this.tex = new Uint8Array(n * 2); for (let i = 0; i < n; i++) this.tex[i * 2 + 1] = 255; for (const r of this.roads) this.draw(r);
  }
  // Grid streets end square, everything else ends round.
  draw(r) {
    const { mx, mz, tex } = this, A = r.d === undefined ? 0 : r.d + 1, R = Math.max(r.hw + 15, 16), other = r.kind !== 'grid'; for (let e = 1; e < r.pts.length; e++) { const [ax, az] = r.pts[e - 1], [bx, bz] = r.pts[e], i0 = Math.max(0, Math.ceil((Math.min(ax, bx) - R) / TX)), i1 = Math.min(mx - 1, Math.floor((Math.max(ax, bx) + R) / TX)), j0 = Math.max(0, Math.ceil((Math.min(az, bz) - R) / TX)), j1 = Math.min(mz - 1, Math.floor((Math.max(az, bz) + R) / TX)), L = Math.hypot(bx - ax, bz - az) || 1, ux = (bx - ax) / L, uz = (bz - az) / L;
      for (let j = j0; j <= j1; j++) { const z = j * TX - az; let l0 = i0, l1 = i1; if (Math.abs(uz) > .02) { const m = z * ux / uz, w = R / Math.abs(uz); l0 = Math.max(i0, Math.ceil((ax + m - w) / TX)); l1 = Math.min(i1, Math.floor((ax + m + w) / TX)); } for (let i = l0; i <= l1; i++) { const x = i * TX - ax, along = x * ux + z * uz; if (Math.abs(-x * uz + z * ux) > R || along < -R || along > L + R) continue; const lat = Math.abs(-x * uz + z * ux), over = Math.max(-along, along - L, 0), d = other && over ? Math.hypot(lat, over) : lat, k = (j * mx + i) * 2, m = other ? r.hw - d : Math.min(r.hw - lat, 5 - over), code = (m) => clamp(Math.round(128 + m * 8), 0, 255); let v = code(m); if (!other && v > tex[k] && this.edgeAt(i * TX, j * TX) < 26) v = code(Math.min(m, 2 + this.inside(A, i * TX, j * TX) * 22)); if (v > tex[k]) tex[k] = v; if (other) { const o = clamp(Math.round(128 + (z * ux - x * uz < 0 ? -d : d) * 6), 0, 255); if (Math.abs(o - 128) < Math.abs(tex[k + 1] - 128)) tex[k + 1] = o; } } } }
  }
  road(x, z) { const fx = clamp(x / TX, 0, this.mx - 1.001), fz = clamp(z / TX, 0, this.mz - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = (j * this.mx + i) * 2, t = this.tex, m = this.mx * 2; return ((t[k] * (1 - u) + t[k + 2] * u) * (1 - v) + (t[k + m] * (1 - u) + t[k + m + 2] * u) * v - 128) / 8; }
  add(r) { this.roads.push(r); this.draw(r); }
  // ---- 4. country roads between towns, and streets up to the big bridges ----
  links() {
    const C = 4 * this.K, mx = Math.floor(this.W / C) + 1, mz = Math.floor(this.D / C) + 1, n = mx * mz, own = new Int32Array(n).fill(-1), cost = new (this.t.winter ? Float64Array : Float32Array)(n).fill(1e9), from = new Int32Array(n).fill(-1), { spec, t } = this; let comps = 0;
    for (const b of spec.bridges || []) for (const e of [-1, 1]) { const c = Math.cos(b.th) * e, s = Math.sin(b.th) * e, x = b.x + c * (b.len - 2), z = b.z + s * (b.len - 2); let d = 0; while (d < 260 && this.road(x + c * d, z + s * d) < 1) d += 2; if (d < 260 && d > 2) { let wet = false; for (let q = 0; q < d; q += 8) if (spec.shore(x + c * q, z + s * q) < 2 && q > 12) wet = true; if (!wet) { this.add({ kind: 'link', hw: 5, pts: [[x, z], [x + c * d, z + s * d]] }); continue; } } (b.loose ||= []).push([x, z]); }
    // towns: patches of labelled land that touch each other
    const id = (i, j) => { const v = this.idAt(i * C, j * C); return v && !(v >= 60 && v < 100); }, st = []; for (let k0 = 0; k0 < n; k0++) { if (own[k0] >= 0 || !id(k0 % mx, (k0 / mx) | 0)) continue; own[k0] = comps; st.push(k0); while (st.length) { const k = st.pop(), i = k % mx, j = (k / mx) | 0; for (const [a, b] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) if (a >= 0 && b >= 0 && a < mx && b < mz && own[b * mx + a] < 0 && id(a, b)) { own[b * mx + a] = comps; st.push(b * mx + a); } } comps++; }
    for (const b of spec.bridges || []) for (const [x, z] of b.loose || []) { const k = Math.round(z / C) * mx + Math.round(x / C); if (own[k] < 0) own[k] = comps++; }
    const heap = [], push = (c, k) => { let i = heap.length; heap.push([c, k]); while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pop = () => { const o = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < heap.length && heap[c][0] < heap[m][0]) m = c; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return o; };
    for (let k = 0; k < n; k++) if (own[k] >= 0) { cost[k] = 0; push(0, k); } const meet = [], N8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    while (heap.length) { const [c, k] = pop(); if (c > cost[k]) continue; const i = k % mx, j = (k / mx) | 0, h = t.at(i * C, j * C); for (const [a, b] of N8) { const x = i + a, z = j + b; if (x < 1 || z < 1 || x >= mx - 1 || z >= mz - 1) continue; const m = z * mx + x; if (spec.shore(x * C, z * C) < 16 || t.keep?.(x * C, z * C) || t.calm?.(x * C, z * C)) continue; const w = Math.hypot(a, b) * (1 + Math.abs(t.at(x * C, z * C) - h) * .5), e = c + w; if (own[m] >= 0 && own[m] !== own[k]) meet.push([cost[m] + e, k, m]); if (e < cost[m]) { cost[m] = e; own[m] = own[k]; from[m] = k; push(e, m); } } }
    const up = Array.from({ length: comps }, (_, i) => i), root = (a) => { while (up[a] !== a) a = up[a]; return a; }; for (const [c, a, b] of meet.sort((x, y) => x[0] - y[0])) {
      const p = root(own[a]), q = root(own[b]); if (p === q || c > 70) continue; up[p] = q; const l = []; for (let k = a; k >= 0; k = from[k]) l.unshift(k); for (let k = b; k >= 0; k = from[k]) l.push(k); let pts = l.map(k => [(k % mx) * C, ((k / mx) | 0) * C]);
      for (let it = 0; it < 6; it++) pts = pts.map((o, i) => !i || i === pts.length - 1 ? o : [(pts[i - 1][0] + o[0] * 2 + pts[i + 1][0]) / 4, (pts[i - 1][1] + o[1] * 2 + pts[i + 1][1]) / 4]); pts = curve(pts, 8); let s = 0, e = pts.length - 1; while (s < e && this.road(...pts[s]) < 1.5) s++; if (s >= e) continue; while (s < e && this.road(...pts[s + 1]) > 1.5) s++; while (e > s && this.road(...pts[e]) < 1.5) e--; while (e > s && this.road(...pts[e - 1]) > 1.5) e--; if (e - s < 1) { continue; } this.add({ kind: 'link', hw: 4.5, pts: thin(pts.slice(s, e + 1), .2) });
    }
  }
  // what the ground is, for drawing and for the rules
  kinds() {
    const { nx, nz, id } = this, k2 = this.kind = new Uint8Array(id.length); for (let k = 0; k < id.length; k++) { const v = id[k]; k2[k] = !v ? 0 : v > 100 ? (this.spec.squares[v - 101].yard ? ZONE.yard : ZONE.square) : v >= 60 ? ZONE.park : this.spec.districts[v - 1].city ? ZONE.city : ZONE.suburb; }
    const town = this.greens = new Set(); for (let j = 0; j < nz - 4; j++) for (let i = 0; i < nx - 4; i++) { const k = j * nx + i, v = id[k]; for (const q of [id[k + 4], id[k + 4 * nx]]) if (q !== v) { if (v >= 60 && v < 100 && this.city(q)) town.add(v); if (q >= 60 && q < 100 && this.city(v)) town.add(q); } }      // parks inside a town
    const R = this.K > 5 ? 3 : 9; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i; if (id[k] || this.near[k] > 46) continue; let c = false; for (let a = -R; a <= R && !c; a += R / 3) for (let b = -R; b <= R && !c; b += R / 3) { const x = i + a, z = j + b; if (x >= 0 && z >= 0 && x < nx && z < nz && this.city(id[z * nx + x])) c = true; } if (c) k2[k] = ZONE.quay; }
  }
  kindAt(x, z) { const i = Math.round(x / this.K), j = Math.round(z / this.K); return i < 0 || j < 0 || i >= this.nx || j >= this.nz ? 0 : this.kind[j * this.nx + i]; }

  // ---- 5. buildings ----
  build(opt = {}) {
    const { t, spec, r, W, D } = this, C = 4, bx = this.bx = Math.floor(W / C) + 1, bz = this.bz = Math.floor(D / C) + 1, roof = this.roof = new Uint16Array(bx * bz), list = this.buildings = [null], hash = new Map(), H = 40, free = opt.free || (() => true);
    const corners = (x, z, th, hx, hz) => { const c = Math.cos(th), s = Math.sin(th); return [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([a, b]) => [x + a * hx * c - b * hz * s, z + a * hx * s + b * hz * c]); };
    const apart = (a, b) => { for (const q of [a, b]) for (let e = 0; e < 2; e++) { const nx = -(q[e + 1][1] - q[e][1]), nz = q[e + 1][0] - q[e][0], pr = (o) => { let lo = 1e9, hi = -1e9; for (const [x, z] of o) { const v = x * nx + z * nz; if (v < lo) lo = v; if (v > hi) hi = v; } return [lo, hi]; }, [a0, a1] = pr(a), [b0, b1] = pr(b); if (a1 <= b0 || b1 <= a0) return true; } return false; };
    const cells = (x, z, R) => { const o = []; for (let j = Math.floor((z - R) / H); j <= Math.floor((z + R) / H); j++) for (let i = Math.floor((x - R) / H); i <= Math.floor((x + R) / H); i++) o.push(j * 1000 + i); return o; };
    // Does a footprint fit: right district, clear of streets and water, not on another building?
    const fits = (A, x, z, th, hx, hz, gap = 2.1) => { if (x < 18 || z < 18 || x > W - 18 || z > D - 18) return false; const c = Math.cos(th), s = Math.sin(th); for (let a = -1; a <= 1; a += .5) for (let b = -1; b <= 1; b += .5) { const px = x + a * hx * c - b * hz * s, pz = z + a * hx * s + b * hz * c; if (this.idAt(px, pz) !== A || this.road(px, pz) > -gap || spec.shore(px, pz) < 10) return false; } const me = corners(x, z, th, hx - .12, hz - .12), R = Math.hypot(hx, hz); for (const k of cells(x, z, R)) for (const o of hash.get(k) || []) if (!apart(me, o)) return false; return true; };
    const put = (A, x, z, th, hx, hz, h, kind, val, solid, gap) => {
      if (list.length > 60000 || !fits(A, x, z, th, hx, hz, gap) || !free(x, z, Math.hypot(hx, hz))) return false; let lo = 1e9, hi = -1e9; for (const [a, b] of [[x, z], ...corners(x, z, th, hx, hz)]) { const y = t.at(a, b); lo = Math.min(lo, y); hi = Math.max(hi, y); } if (lo < 3 || hi - lo > 8) return false;
      const id = list.length, y = kind === 'house' ? (lo + hi) / 2 : hi, R = Math.hypot(hx, hz), me = corners(x, z, th, hx, hz); list.push({ id, x, z, hx, hz, th, y, lo, h, top: y + h, kind, val, solid: !!solid, tone: r() }); for (const k of cells(x, z, R)) { let l = hash.get(k); if (!l) hash.set(k, l = []); l.push(me); }
      const m = 3.4, q = R + m, cc = Math.cos(th), ss = Math.sin(th); for (let j = Math.max(0, Math.floor((z - q) / C)); j <= Math.min(bz - 1, Math.ceil((z + q) / C)); j++) for (let i = Math.max(0, Math.floor((x - q) / C)); i <= Math.min(bx - 1, Math.ceil((x + q) / C)); i++) { const dx = i * C - x, dz = j * C - z; if (Math.abs(dx * cc + dz * ss) > hx + m || Math.abs(-dx * ss + dz * cc) > hz + m) continue; const k = j * bx + i, o = list[roof[k]]; if (!o || y + h > o.top) roof[k] = id; } return true;
    };
    this.big = (b) => { const id = list.length; list.push({ id, x: b.x, z: b.z, hx: b.len, hz: 6, th: b.th, y: b.y, lo: -4, h: 2.2, top: b.y + 2.2, kind: 'road', val: 0, solid: true, tone: 0 }); for (let u = -b.len; u <= b.len; u += 2) for (let v = -9; v <= 9; v += 2) { const i = Math.round((b.x + u * Math.cos(b.th) - v * Math.sin(b.th)) / C), k = Math.round((b.z + u * Math.sin(b.th) + v * Math.cos(b.th)) / C); if (i >= 0 && k >= 0 && i < bx && k < bz) roof[k * bx + i] = id; } return id; };
    const heat = (d, x, z) => { let I = t.N.n2(x / 170, z / 170) * (d.rough || .16); for (const [a, b, w, p] of d.core || []) I += p * Math.exp(-(((x - a) ** 2 + (z - b) ** 2) / w ** 2)); return I; };
    // along every outline and country road, facing it
    const along = (road, step, fn) => { let next = step * .5, run = 0; for (let i = 1; i < road.pts.length; i++) { const [ax, az] = road.pts[i - 1], [bx, bz] = road.pts[i], l = Math.hypot(bx - ax, bz - az); while (next <= run + l) { const f = (next - run) / l; next += fn(ax + (bx - ax) * f, az + (bz - az) * f, Math.atan2(bz - az, bx - ax), next) || step; } run += l; } };
    for (const road of this.roads) { if (road.kind !== 'ring') continue; for (const side of [1, -1]) along(road, 13, (x, z, th) => {
      const nx = -Math.sin(th) * side, nz = Math.cos(th) * side, q = this.idAt(x + nx * (road.hw + 12), z + nz * (road.hw + 12)); if (!q || q > this.nd) return 8; const d = spec.districts[q - 1]; if (!d.city) return 13; const I = heat(d, x, z); if (I > .74) return 13; const tall = I > .4, hx = tall ? 9 + r() * 3 : 6 + r() * 2.2, hz = tall ? 9 : 7 + r() * 2, o = road.hw + 2.6 + hz, ok = put(q, x + nx * o, z + nz * o, th, hx, hz, tall ? 13 + r() * 17 * (I + .3) : 7.5 + r() * 5, tall ? 'block' : 'row', tall ? 3 + r() * 2 : 1.1 + r() * .7); return ok ? hx * 2 + .3 : 6; }); }
    // inside the blocks
    for (let q = 0; q < this.nd; q++) {
      const A = q + 1, F = this.frame(q), { G, d } = F; if (!d.city) continue; const b = [1e9, -1e9, 1e9, -1e9]; for (let j = 0; j < this.nz; j += 3) for (let i = 0; i < this.nx; i += 3) if (this.id[j * this.nx + i] === A) { const [u, v] = F.uv(i * this.K, j * this.K); b[0] = Math.min(b[0], u); b[1] = Math.max(b[1], u); b[2] = Math.min(b[2], v); b[3] = Math.max(b[3], v); } if (b[0] > b[1]) continue;
      for (let i = Math.floor(b[0] / G.U); i <= Math.ceil(b[1] / G.U); i++) for (let j = Math.floor(b[2] / G.V); j <= Math.ceil(b[3] / G.V); j++) {
        const u0 = i * G.U + G.half + 2.5, u1 = (i + 1) * G.U - G.half - 2.5, v0 = j * G.V + this.half(G, j) + 2.5, v1 = (j + 1) * G.V - this.half(G, j + 1) - 2.5, [x, z] = F.xz((u0 + u1) / 2, (v0 + v1) / 2), roll = r(), w = u1 - u0, h = v1 - v0; if (x < -60 || z < -60 || x > W + 60 || z > D + 60) continue; const I = heat(d, x, z), sh = spec.shore(x, z);
        const lots = (n, m, fn) => { for (let a = 0; a < n; a++) for (let c = 0; c < m; c++) fn(u0 + (a + .5) * w / n, v0 + (c + .5) * h / m, w / n / 2, h / m / 2); }, set = (u, v, hx, hz, ...o) => put(A, ...F.xz(u, v), d.a, hx, hz, ...o);
        const low = () => lots(5, h > 30 ? 2 : 1, (u, v, a, c) => { if (r() < .06) return; const f = c - 1.5 - r() * 1.5, y = 7.5 + r() * 5; if (!set(u, v, a - .12, f, y, 'row', 1.1 + r() * .7)) for (const e of [-1, 1]) set(u + e * a / 2, v, a / 2 - .1, f * .8, y * .8, 'row', .8); });
        if (I > .74) { const two = w > 60 && roll > .3; lots(two ? 2 : 1, 1, (u, v, a, c) => { const f = Math.min(17, a - 1, c), y = 44 + Math.pow(r(), 1.5) * 70 * clamp(I, .7, 1.2); if (![1, .8, .62].some(e => set(u, v, f * e, Math.min(f, c) * e, y * (.4 + e * .6), 'tower', 60, true))) for (const [e, g] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]]) set(u + e * a, v + g * c, a / 2 - .3, c / 2 - .3, 14 + r() * 16, 'block', 3 + r() * 2); }); }
        else if (I > .4) lots(3, h > 34 ? 2 : 1, (u, v, a, c) => { if (r() < .04) return; if (!set(u, v, a - .35, c - .35, 13 + r() * 17 * (I + .3), 'block', 3 + r() * 2)) for (const e of [-1, 1]) set(u + e * a / 2, v, a / 2 - .2, c - 2, 9 + r() * 6, 'row', 1.4); });
        else if (sh < 95 && roll > .6) lots(2, 1, (u, v, a, c) => { if (!set(u, v, a - 2, c - 2, 6.5 + r() * 2.5, 'shed', 1.8 + r())) set(u, v, a * .5, c * .6, 6, 'shed', 1.2); });
        else low();
      }
    }
    for (const road of this.roads) if (road.kind === 'ring') for (const side of [1, -1]) along(road, 12, (x, z, th) => { const nx = -Math.sin(th) * side, nz = Math.cos(th) * side, q = this.idAt(x + nx * (road.hw + 12), z + nz * (road.hw + 12)); if (!q || q > this.nd) return 8; const d = spec.districts[q - 1]; if (!d.city || heat(d, x, z) <= .74) return 12; const hx = 8 + r() * 3, hz = 8, o = road.hw + 2.6 + hz; return put(q, x + nx * o, z + nz * o, th, hx, hz, 18 + r() * 16, 'block', 3 + r() * 2) ? hx * 2 + .3 : 6; });
    // houses, along every street that runs through a suburb
    for (const road of this.roads) for (const side of [1, -1]) along(road, 17.5, (x, z, th) => { const nx = -Math.sin(th) * side, nz = Math.cos(th) * side, o = road.hw + 9 + r() * 2, X = x + nx * o, Z = z + nz * o, q = this.idAt(X, Z), size = r(), skip = r(); if (!q || q > this.nd || spec.districts[q - 1].city) return 17.5; if (skip > .1) put(q, X, Z, th, 3 + size * .9, 2.4 + size * .5, 5.6 + size * 1.6, 'house', .5 + size * .3, false, 3.2); return 16.4 + r() * 2.2; });
    return this;
  }
  building(x, z) { const i = Math.round(x / 4), j = Math.round(z / 4); return i < 0 || j < 0 || i >= this.bx || j >= this.bz ? null : this.buildings[this.roof[j * this.bx + i]]; }
  // Ground where a cutting or bank must have retaining walls: town blocks, quays, city squares and parks.
  walled(x, z) { const k = this.kindAt(x, z); return k === ZONE.city || k === ZONE.quay || (k === ZONE.square && this.city(this.idAt(x, z))) || (k === ZONE.park && this.greens.has(this.idAt(x, z))); }
  // Streets that a stretch of railway crosses at ground level. S: samples. Returns { x, z, th (street heading), hw, i (sample), a (angle between) }.
  crossings(S) {
    if (!this.cells) {                                    // every street segment, filed under each small square it passes through or close by
      const V = this.segs = [], C = this.cells = new Map(); for (const r of this.roads) for (let e = 1; e < r.pts.length; e++) { const [ax, az] = r.pts[e - 1], [bx, bz] = r.pts[e], m = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 8)), n = V.length; V.push([ax, az, bx - ax, bz - az, r.hw]); for (let i = 0; i <= m; i++) for (const u of [-6, 6]) for (const v of [-6, 6]) { const k = Math.floor((az + (bz - az) * i / m + v) / 32) * 1000 + Math.floor((ax + (bx - ax) * i / m + u) / 32); let l = C.get(k); if (!l) C.set(k, l = []); if (l[l.length - 1] !== n) l.push(n); } }
    }
    const out = []; for (let i = 1; i < S.length; i++) {
      const a = S[i - 1], b = S[i]; if (a.w && b.w) continue; const l = this.cells.get(Math.floor((a.z + b.z) / 64) * 1000 + Math.floor((a.x + b.x) / 64)); if (!l) continue; const rx = b.x - a.x, rz = b.z - a.z; for (const n of l) {
        const [px, pz, sx, sz, hw] = this.segs[n], den = rx * sz - rz * sx; if (Math.abs(den) < 1e-9) continue; const t = ((px - a.x) * sz - (pz - a.z) * sx) / den, u = ((px - a.x) * rz - (pz - a.z) * rx) / den; if (t < 0 || t >= 1 || u < 0 || u > 1) continue;
        const th = Math.atan2(sz, sx), ang = Math.abs(Math.sin(th - (a.th + b.th) / 2)); if (ang < .42) continue; const x = a.x + rx * t, z = a.z + rz * t; if (!out.some(o => Math.hypot(o.x - x, o.z - z) < hw + o.hw)) out.push({ x, z, th, hw, i, t, ang });
      }
    } return out;
  }
}
// straighten a polyline: drop points that lie within e of the line between their neighbours
function thin(p, e) { const keep = new Uint8Array(p.length); keep[0] = keep[p.length - 1] = 1; const st = [[0, p.length - 1]]; while (st.length) { const [a, b] = st.pop(); let m = 0, k = -1; for (let i = a + 1; i < b; i++) { const d = segD(p[i][0], p[i][1], ...p[a], ...p[b]); if (d > m) { m = d; k = i; } } if (m > e || (k > 0 && p[a][0] === p[b][0] && p[a][1] === p[b][1])) { keep[k] = 1; st.push([a, k], [k, b]); } } return p.filter((q, i) => keep[i]); }
function curve(p, step) { const o = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)], n = Math.max(1, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / step)); for (let k = 0; k < n; k++) { const t = k / n, f = (q) => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t); o.push([f(0), f(1)]); } } o.push(p[p.length - 1]); return o; }
