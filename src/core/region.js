import { makeNoise, rng, smooth, lerp, clamp } from './noise.js';
import { segDist } from './terrain.js';
import { GRID, ZONE } from './city.js';

// The New York region, Newark to Stamford, from real shorelines. East-west 74.235 W to 73.515 W, north-south
// 41.06 N to 40.655 N. Offers the same questions as Terrain (at, building, inCity), so all track rules work here.
const LON = 74.235, LAT = 41.06, KX = 7500, KZ = 8148, rad = Math.PI / 180;
export const geo = (lon, lat) => [(lon + LON) * KX, (LAT - lat) * KZ];
const P = (s) => s.trim().split(/\s+/).map(q => { const [a, b] = q.split(','); return geo(-(70 + +a), 40 + +b); });

// ---- land, as outlines (longitude past 70 W, latitude past 40 N) ----
const LAND = {
  jersey: P('4.40,1.20 3.918,1.20 3.916,1.03 3.916,.985 3.919,.945 3.930,.905 3.946,.875 3.960,.850 3.972,.822 3.987,.800 4.008,.778 4.022,.757 4.027,.742 4.030,.725 4.036,.710 4.052,.697 4.066,.682 4.076,.668 4.088,.650 4.085,.60 4.128,.60 4.122,.655 4.112,.680 4.104,.700 4.108,.716 4.122,.712 4.134,.700 4.145,.680 4.152,.655 4.155,.60 4.40,.60'),
  manhattan: P('4.014,.701 4.018,.712 4.011,.735 4.008,.752 3.997,.768 3.985,.784 3.972,.802 3.960,.820 3.950,.836 3.945,.850 3.934,.868 3.928,.877 3.914,.873 3.923,.858 3.932,.845 3.937,.834 3.935,.815 3.931,.802 3.940,.790 3.944,.778 3.959,.758 3.969,.747 3.974,.735 3.972,.726 3.977,.711 3.998,.707'),
  main: P('3.865,1.20 3.872,1.07 3.878,1.03 3.888,.990 3.898,.955 3.905,.930 3.914,.900 3.922,.881 3.906,.878 3.914,.858 3.922,.845 3.926,.833 3.924,.815 3.917,.804 3.900,.803 3.884,.801 3.873,.806 3.868,.818 3.860,.812 3.850,.806 3.838,.813 3.815,.810 3.792,.804 3.795,.825 3.812,.846 3.800,.866 3.784,.882 3.768,.893 3.745,.905 3.728,.925 3.702,.940 3.672,.958 3.655,.982 3.622,.998 3.596,1.006 3.572,1.004 3.548,1.018 3.530,1.022 3.40,1.045 3.40,1.20'),
  island: P('4.05,.60 4.022,.655 4.016,.670 4.006,.690 3.996,.702 3.976,.704 3.966,.715 3.961,.735 3.952,.747 3.941,.760 3.934,.775 3.920,.785 3.900,.782 3.877,.780 3.858,.765 3.846,.784 3.822,.796 3.792,.794 3.772,.785 3.765,.766 3.752,.775 3.756,.815 3.735,.824 3.716,.792 3.702,.818 3.716,.856 3.682,.866 3.656,.832 3.645,.872 3.602,.904 3.562,.900 3.542,.872 3.515,.905 3.40,.905 3.40,.60'),
};
const ISLES = [[3.926, .789, 50, 78], [3.884, .791, 48, 26], [4.017, .690, 34, 24], [3.787, .852, 15, 48], [3.950, .760, 7, 62], [4.0445, .6895, 9, 9]];   // Wards, Rikers, Governors, City, Roosevelt, Liberty
const RIVERS = [[P('4.108,.722 4.098,.738 4.082,.752 4.070,.772 4.052,.792 4.040,.815 4.034,.845 4.030,.880 4.026,.915'), 24, 9], [P('4.112,.722 4.124,.733 4.142,.741 4.162,.738 4.168,.750 4.158,.768 4.142,.790 4.122,.808 4.116,.840'), 17, 8]];      // Hackensack, Passaic
const inside = (poly, x, z) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [p, q] = poly[j]; if ((b > z) !== (q > z) && x < (p - a) * (z - b) / (q - b) + a) c = !c; } return c; };
const edge = (poly, x, z, open) => { let d = 1e9; for (let i = open ? 1 : 0, j = open ? 0 : poly.length - 1; i < poly.length; j = i++) d = Math.min(d, segDist(x, z, ...poly[i], ...poly[j])); return d; };

// ---- districts: each has its own street grid. city: built up solid; the rest are houses and gardens ----
const D = (name, city, angle, at, poly, core) => ({ name, city, a: angle * rad, o: geo(-(70 + at[0]), 40 + at[1]), poly: poly && P(poly), core });
export const DISTRICTS = [
  D('Manhattan', true, -61.5, [3.990, .752], '4.03,.69 4.02,.76 3.96,.83 3.92,.89 3.90,.872 3.935,.79 3.96,.70', [[3.984, .755, 300, 1.25], [4.010, .710, 170, 1.2], [3.955, .776, 200, .55], [3.948, .806, 150, .5]]),
  D('Bronx', true, -66, [3.890, .861], '3.94,.795 3.94,.872 3.918,.908 3.862,.908 3.848,.868 3.862,.822 3.868,.795', [[3.922, .817, 150, .62], [3.890, .861, 170, .6]]),
  D('Newark', true, -74, [4.164, .7345], '4.200,.712 4.205,.765 4.158,.772 4.140,.742 4.140,.716 4.170,.708', [[4.172, .735, 170, .95]]),
  D('Hudson County', true, -68, [4.034, .735], '4.092,.690 4.072,.728 4.052,.765 4.010,.808 3.98,.805 4.01,.70 4.05,.68', [[4.036, .720, 130, 1.1]]),
  D('Queens and Brooklyn', true, -52, [3.940, .745], '4.05,.60 4.05,.71 3.93,.80 3.905,.79 3.895,.60', [[3.945, .748, 110, .85], [3.988, .693, 120, .8]]),
  D('Stamford', true, -24, [3.5435, 1.036], '3.578,1.05 3.566,1.022 3.520,1.015 3.505,1.05 3.52,1.07', [[3.543, 1.040, 130, .85]]),
  D('Bergen', false, -72, [4.05, .88], null), D('Westchester', false, -46, [3.80, .93], null), D('Connecticut', false, -24, [3.60, 1.02], null), D('Long Island', false, -14, [3.75, .77], null),
];
const PARKS = [['Central Park', P('3.9815,.7685 3.9585,.8000 3.9495,.7965 3.9730,.7645')], ['Van Cortlandt Park', P('3.900,.888 3.898,.908 3.878,.908 3.880,.888')], ['Bronx Park', P('3.882,.848 3.880,.873 3.868,.873 3.868,.846')], ['Pelham Bay Park', P('3.825,.852 3.812,.880 3.785,.880 3.80,.85')], ['Inwood Hill', P('3.932,.866 3.926,.876 3.920,.872 3.927,.862')], ['Liberty Park', P('4.064,.70 4.046,.706 4.046,.690 4.070,.685')], ['Branch Brook Park', P('4.184,.750 4.178,.772 4.170,.770 4.176,.749')]];
const MEADOW = P('4.100,.735 4.150,.752 4.125,.800 4.075,.845 4.030,.845 4.038,.800 4.062,.762');

// ---- stations: a straight run of platforms, with a way in at each end. yard: a freight terminal, one way out ----
export const PLATFORM = 140, YARD = 200;
const S = (id, name, x, z, deg, o = {}) => ({ id, name, x, z, th: deg * rad, ...o });
export const STATIONS = [
  S('newark', 'Newark', 540, 2652, -6), S('jersey', 'Jersey City', 1260, 2655, 0), S('midtown', 'Midtown', 1850, 2494, -61.5), S('harlem', 'Harlem', 2146, 2096, -61.5), S('fordham', 'Fordham', 2590, 1618, -56), S('wakefield', 'Wakefield', 2890, 1276, -52),
  S('rochelle', 'New Rochelle', 3340, 1206, -34), S('stamford', 'Stamford', 5165, 172, -24), S('nyard', 'Newark Yard', 610, 2812, -22, { yard: true }), S('hunts', 'Hunts Point Yard', 2520, 1960, 172, { yard: true }),
];

export class Region {
  constructor() {
    this.env = 'nyc'; this.seed = 1; this.W = 5400; this.D = 3300; this.look = 'valley'; this.region = true; this.tunnelAt = 8; const C = this.cell = 8, W = this.W, H = this.D;
    const nx = this.nx = W / C + 1, nz = this.nz = Math.floor(H / C) + 1, N = this.N = makeNoise(77); this.h = new Float32Array(nx * nz); this.D = (nz - 1) * C;
    // distance to the nearest shore, worked out on a coarse grid: positive on land
    const K = 20, mx = Math.ceil(W / K) + 2, mz = Math.ceil(H / K) + 2, sd = new Float32Array(mx * mz), hud = new Float32Array(mx * mz), polys = Object.values(LAND), hw = LAND.jersey.slice(1, 20), mar = new Uint8Array(mx * mz);
    for (let j = 0; j < mz; j++) for (let i = 0; i < mx; i++) {
      const x = i * K, z = j * K; let d = 1e9, on = false; for (const p of polys) { if (inside(p, x, z)) on = true; d = Math.min(d, edge(p, x, z)); } d = on ? d : -d;
      for (const [a, b, rx, rz] of ISLES) { const [cx, cz] = geo(-(70 + a), 40 + b); d = Math.max(d, (1 - Math.hypot((x - cx) / rx, (z - cz) / rz)) * Math.min(rx, rz)); }
      for (const [l, w0, w1] of RIVERS) { const q = edge(l, x, z, true), t = clamp((2720 - z) / 1500, 0, 1); d = Math.min(d, q - lerp(w0, w1, t)); } sd[j * mx + i] = d; hud[j * mx + i] = edge(hw, x, z, true); mar[j * mx + i] = inside(MEADOW, x, z) ? 1 : 0;
    }
    const pick = (A, x, z) => { const fx = x / K, fz = z / K, i = Math.min(mx - 2, fx | 0), j = Math.min(mz - 2, fz | 0), u = fx - i, v = fz - j, k = j * mx + i; return (A[k] * (1 - u) + A[k + 1] * u) * (1 - v) + (A[k + mx] * (1 - u) + A[k + mx + 1] * u) * v; }; this.shore = (x, z) => pick(sd, x, z);
    const bump = (x, z, lon, lat, r, a) => { const [cx, cz] = geo(-(70 + lon), 40 + lat); return a * Math.exp(-(((x - cx) ** 2 + (z - cz) ** 2) / r ** 2)); };
    const raw = (x, z) => {
      const d = pick(sd, x, z) + N.n2(x / 34, z / 34) * 5; if (d < -14) return -4.5; const wet = smooth(-9, 7, d), north = smooth(2500, 900, z), jersey = x < 1830 - (z > 2300 ? 200 : 0) + (2600 - z) * .5 && pick(hud, x, z) < 9e8 && inJersey(x, z);
      let h = 8 + 6 * north + N.fbm(x / 420, z / 420, 3) * (8 + 26 * north) + N.fbm(x / 130, z / 130, 3) * (3 + 7 * north);
      if (jersey) { const m = pick(mar, x, z), e = pick(hud, x, z), ridge = 30 * smooth(2560, 2050, z) + 7; h += ridge * smooth(6, 34, e) * smooth(330, 90, e); h += 34 * smooth(420, 60, x) * smooth(2900, 2100, z); h = lerp(h, 3.7 + N.n2(x / 60, z / 60) * .5, m); }
      h += bump(x, z, 3.940, .852, 150, 13) + bump(x, z, 3.958, .815, 110, 8) + bump(x, z, 3.906, .893, 150, 14) + bump(x, z, 3.888, .930, 240, 14) + bump(x, z, 3.84, .97, 300, 12) + bump(x, z, 3.65, 1.05, 330, 14);
      h = h < 6 ? 4 + 2 * Math.exp((h - 6) / 2) : h; h = lerp(Math.min(h, 3.6), h, smooth(4, 46, d)); return lerp(-4.5, h, wet);
    };
    const inJersey = (x, z) => inside(LAND.jersey, x, z), flat = (x, z) => { let s = 0; for (let i = 0; i < 9; i++) s += Math.max(3, raw(x + (i % 3 - 1) * 30, z + ((i / 3 | 0) - 1) * 30)); return s / 9; };
    this.stations = STATIONS.map((s, i) => ({ ...s, i, y: clamp(flat(s.x, s.z), 6.5, 40) + .55 }));
    const L = (s) => { const c = Math.cos(s.th), q = Math.sin(s.th), a = s.yard ? -YARD : -PLATFORM / 2, b = s.yard ? 0 : PLATFORM / 2; return [s.x + c * a, s.z + q * a, s.x + c * b, s.z + q * b]; }; const lines = this.stations.map(L);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = i * C, z = j * C; let h = raw(x, z); if (h > 1) this.stations.forEach((s, k) => { if (Math.abs(x - s.x) > 330 || Math.abs(z - s.z) > 330) return; const t = smooth(26, 95, segDist(x, z, ...lines[k])); if (t < 1) h = lerp(s.y - .55, h, t); }); this.h[j * nx + i] = h; }
    this.nearStation = (x, z) => { let d = 1e9; for (const l of lines) if (Math.abs(x - l[0]) < 400 && Math.abs(z - l[1]) < 400) d = Math.min(d, segDist(x, z, ...l)); return d; };
    this.districts(); this.build();
    for (const s of this.stations) { const c = this.zone[Math.round(s.z / C) * nx + Math.round(s.x / C)] === ZONE.city; s.city = c; s.levels = s.yard ? [s.y] : c ? [s.y - this.tunnelAt - 2.5, s.y + 8] : [s.y, s.y + 8]; }
    this.A = { x: 0, z: 0, th: 0, y: 0 }; this.B = { ...this.A };
  }
  districts() {
    const { nx, nz, cell: C } = this, Z = this.zone = new Float32Array(nx * nz), Q = this.area = new Float32Array(nx * nz), N = this.N;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = i * C, z = j * C, k = j * nx + i, d = this.shore(x, z); if (d < 3 || this.h[k] < 3.2) continue;
      const wx = x + N.n2(x / 90, z / 90) * 120, wz = z + N.n2(x / 90 + 9, z / 90) * 60; let q = DISTRICTS.findIndex(o => o.poly && inside(o.poly, wx, wz)); const mead = inside(MEADOW, x, z);
      if (q < 0) { q = inside(LAND.jersey, x, z) ? 6 : inside(LAND.island, x, z) ? 9 : x > 4080 ? 8 : 7; const home = N.fbm(x / 230 + 7, z / 230 + 3, 2) + .32 * Math.exp(-((this.nearStation(x, z) / 190) ** 2)); Z[k] = !mead && d > 14 && home > -.04 ? ZONE.suburb : 0; } else Z[k] = mead ? 0 : ZONE.city;
      Q[k] = q; if (PARKS.some(p => inside(p[1], x, z))) Z[k] = ZONE.park;
    }
  }
  build() {
    const r = rng(4711), N = this.N, C = 4, bx = this.bx = this.W / C + 1, bz = this.bz = Math.floor(this.D / C) + 1; this.roof = new Uint16Array(bx * bz); const list = this.buildings = [null], zoneAt = (x, z) => this.zone[Math.round(z / this.cell) * this.nx + Math.round(x / this.cell)], areaAt = (x, z) => this.area[Math.round(z / this.cell) * this.nx + Math.round(x / this.cell)];
    DISTRICTS.forEach((d, di) => {
      const c = Math.cos(d.a), s = Math.sin(d.a), xz = (u, v) => [d.o[0] + u * c - v * s, d.o[1] + u * s + v * c], G = d.city ? GRID.city : GRID.suburb;
      const put = (u, v, hx, hz, h, kind, val, solid, turn = 0) => {
        const [x, z] = xz(u, v); if (x < 18 || z < 18 || x > this.W - 18 || z > this.D - 18) return; const R = Math.hypot(hx, hz); if (this.nearStation(x, z) < 17 + R) return; let lo = 1e9, hi = -1e9; const th = d.a + turn, cc = Math.cos(th), ss = Math.sin(th);
        for (const [a, b] of [[0, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const y = this.at(x + a * hx * cc - b * hz * ss, z + a * hx * ss + b * hz * cc); lo = Math.min(lo, y); hi = Math.max(hi, y); } if (lo < 3 || hi - lo > 8 || list.length > 60000) return;
        const id = list.length, y = kind === 'house' ? (lo + hi) / 2 : hi; list.push({ id, x, z, hx, hz, th, y, lo, h, top: y + h, kind, val, solid: !!solid, tone: r() }); const m = 3.4, q = R + m;
        for (let j = Math.max(0, Math.floor((z - q) / C)); j <= Math.min(bz - 1, Math.ceil((z + q) / C)); j++) for (let i = Math.max(0, Math.floor((x - q) / C)); i <= Math.min(bx - 1, Math.ceil((x + q) / C)); i++) { const dx = i * C - x, dz = j * C - z; if (Math.abs(dx * cc + dz * ss) > hx + m || Math.abs(-dx * ss + dz * cc) > hz + m) continue; const k = j * bx + i, o = list[this.roof[k]]; if (!o || y + h > o.top) this.roof[k] = id; }
      };
      // the part of the grid that covers this district
      const box = [1e9, -1e9, 1e9, -1e9]; for (let j = 0; j < this.nz; j += 6) for (let i = 0; i < this.nx; i += 6) { const k = j * this.nx + i; if (this.area[k] !== di || !this.zone[k]) continue; const q = i * this.cell - d.o[0], w = j * this.cell - d.o[1], u = q * c + w * s, v = -q * s + w * c; box[0] = Math.min(box[0], u); box[1] = Math.max(box[1], u); box[2] = Math.min(box[2], v); box[3] = Math.max(box[3], v); }
      if (box[0] > box[1]) return; const i0 = Math.floor(box[0] / G.U) - 1, i1 = Math.ceil(box[1] / G.U) + 1, j0 = Math.floor(box[2] / G.V) - 1, j1 = Math.ceil(box[3] / G.V) + 1, ok = (x, z, want) => x > 0 && z > 0 && x < this.W && z < this.D && zoneAt(x, z) === want && areaAt(x, z) === di;
      if (!d.city) { for (let i = i0; i < i1; i++) for (let j = j0; j <= j1; j++) for (let k = 0; k < 6; k++) for (const side of [-1, 1]) { const u = i * G.U + 14 + k * 17.5 + (r() - .5) * 3, v = j * G.V - G.bend * Math.sin(u / G.wave) + side * (13.5 + r() * 2), skip = r(), size = r(), [x, z] = xz(u, v); if (!ok(x, z, ZONE.suburb) || skip < .16) continue; put(u, v, 3 + size * .9, 2.4 + size * .5, 5.6 + size * 1.6, 'house', .5 + size * .3, false, -Math.atan(G.bend / G.wave * Math.cos(u / G.wave))); } return; }
      const big = (n) => ((n % G.every) + G.every) % G.every === 0 ? G.boulevard : G.half, heart = d.core.map(([a, b, w, p]) => [...geo(-(70 + a), 40 + b), w, p]);
      for (let i = i0; i < i1; i++) for (let j = j0; j <= j1; j++) {
        const u0 = i * G.U + G.half + 2.5, u1 = (i + 1) * G.U - G.half - 2.5, v0 = j * G.V + big(j) + 2.5, v1 = (j + 1) * G.V - big(j + 1) - 2.5, [x, z] = xz((u0 + u1) / 2, (v0 + v1) / 2), roll = r(), W = u1 - u0, H = v1 - v0; if (x < 0 || z < 0 || x > this.W || z > this.D) continue;
        let I = N.n2(x / 170, z / 170) * .16; for (const [a, b, w, p] of heart) I += p * Math.exp(-(((x - a) ** 2 + (z - b) ** 2) / w ** 2)); const sh = this.shore(x, z);
        const lots = (n, m, fn) => { for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) { const u = u0 + (a + .5) * W / n, v = v0 + (b + .5) * H / m, q = xz(u, v); if (ok(...q, ZONE.city) && this.shore(...q) > 12) fn(u, v, W / n / 2, H / m / 2); } };
        if (I > .74) { const two = W > 60 && roll > .3; lots(two ? 2 : 1, 1, (u, v, a, b) => { const f = Math.min(17, a - 1, b); put(u, v, f, Math.min(f, b), 44 + Math.pow(r(), 1.5) * 70 * clamp(I, .7, 1.2), 'tower', 60, true); }); }
        else if (I > .4) lots(3, H > 34 ? 2 : 1, (u, v, a, b) => { if (r() < .05) return; put(u, v, a - .35, b - .35, 13 + r() * 17 * (I + .3), 'block', 3 + r() * 2); });
        else if (sh < 95 && roll > .55) lots(2, 1, (u, v, a, b) => { if (r() < .12) return; put(u, v, a - 2, b - 2, 6.5 + r() * 2.5, 'shed', 1.8 + r()); });
        else lots(di === 0 || di === 1 ? 5 : 4, H > 30 ? 2 : 1, (u, v, a, b) => { if (r() < .08) return; put(u, v, a - .12, b - 1.5 - r() * 1.5, 7.5 + r() * 5, 'row', 1.1 + r() * .7); });
      }
    });
    // the great road bridge over the Hudson, and one over the East River: the railway has to clear them
    this.roads = []; for (const [lon, lat, a, y, len] of [[3.9525, .8515, -8, 21, 92], [3.9545, .7565, 38, 15, 92]]) { const [x, z] = geo(-(70 + lon), 40 + lat), th = a * rad, id = list.length; list.push({ id, x, z, hx: len, hz: 6, th, y, lo: -4, h: 2.2, top: y + 2.2, kind: 'road', val: 0, solid: true, tone: 0 }); this.roads.push(id); for (let u = -len; u <= len; u += 2) for (let v = -9; v <= 9; v += 2) { const i = Math.round((x + u * Math.cos(th) - v * Math.sin(th)) / C), k = Math.round((z + u * Math.sin(th) + v * Math.cos(th)) / C); this.roof[k * bx + i] = id; } }
  }
  inCity(x, z) { const i = Math.round(x / this.cell), j = Math.round(z / this.cell); return i >= 0 && j >= 0 && i < this.nx && j < this.nz && this.zone[j * this.nx + i] === ZONE.city && this.nearStation(x, z) > 24; }
  building(x, z) { const i = Math.round(x / 4), j = Math.round(z / 4); return i < 0 || j < 0 || i >= this.bx || j >= this.bz ? null : this.buildings[this.roof[j * this.bx + i]]; }
  at(x, z) { const fx = clamp(x / this.cell, 0, this.nx - 1.001), fz = clamp(z / this.cell, 0, this.nz - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * this.nx + i, h = this.h; return (h[k] * (1 - u) + h[k + 1] * u) * (1 - v) + (h[k + this.nx] * (1 - u) + h[k + this.nx + 1] * u) * v; }
}
