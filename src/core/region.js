import { makeNoise, rng, smooth, lerp, clamp } from './noise.js';
import { segDist } from './terrain.js';
import { Plan, GRID, ZONE } from './plan.js';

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
// Outlines are flattened once into plain numbers with a bounding box: these two run millions of times while the map loads.
const pack = (poly) => { const n = poly.length, f = poly.f = new Float64Array(n * 2), q = poly.box = [1e9, -1e9, 1e9, -1e9]; poly.forEach(([x, z], i) => { f[i * 2] = x; f[i * 2 + 1] = z; q[0] = Math.min(q[0], x); q[1] = Math.max(q[1], x); q[2] = Math.min(q[2], z); q[3] = Math.max(q[3], z); }); return f; };
const inside = (poly, x, z) => { const f = poly.f || pack(poly), q = poly.box; if (x < q[0] || x > q[1] || z < q[2] || z > q[3]) return false; let c = false; for (let i = 0, j = f.length - 2; i < f.length; j = i, i += 2) { const b = f[i + 1], w = f[j + 1]; if ((b > z) !== (w > z) && x < (f[j] - f[i]) * (z - b) / (w - b) + f[i]) c = !c; } return c; };
const edge = (poly, x, z, open) => { const f = poly.f || pack(poly), n = f.length; let m = 1e18; for (let i = open ? 2 : 0, j = open ? 0 : n - 2; i < n; j = i, i += 2) { const ax = f[i], az = f[i + 1], dx = f[j] - ax, dz = f[j + 1] - az; let t = ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz); t = t < 0 ? 0 : t > 1 ? 1 : t; const u = x - ax - dx * t, v = z - az - dz * t, d = u * u + v * v; if (d < m) m = d; } return Math.sqrt(m); };

// ---- districts: each has its own street grid. city: built up solid; the rest are houses and gardens ----
// st: the grid is lined up with this station, so its square fits between the streets.
const D = (name, city, angle, at, poly, core = [], st) => ({ name, city, a: angle * rad, o: geo(-(70 + at[0]), 40 + at[1]), poly: poly && P(poly), core: core.map(([a, b, w, p]) => [...geo(-(70 + a), 40 + b), w, p]), st });
export const DISTRICTS = [
  D('Manhattan', true, -61.5, [3.990, .752], '4.03,.69 4.02,.76 3.96,.83 3.92,.89 3.90,.872 3.935,.79 3.96,.70', [[3.984, .755, 300, 1.25], [4.010, .710, 170, 1.2], [3.955, .776, 200, .55], [3.948, .806, 150, .5]], 'midtown'),
  D('South Bronx', true, -8, [3.899, .8194], '3.94,.795 3.935,.838 3.885,.838 3.862,.830 3.868,.795', [[3.922, .817, 150, .62]], 'hunts'),
  D('Bronx', true, -56, [3.890, .861], '3.935,.838 3.94,.872 3.918,.908 3.862,.908 3.848,.868 3.862,.830 3.885,.838', [[3.890, .861, 170, .6]], 'fordham'),
  D('Newark', true, -6, [4.164, .7345], '4.200,.712 4.205,.765 4.158,.772 4.140,.742 4.140,.716 4.170,.708', [[4.172, .735, 170, .95]], 'newark'),
  D('Hudson County', true, -90, [4.034, .735], '4.110,.690 4.096,.735 4.064,.768 4.010,.808 3.98,.805 4.01,.70 4.05,.68', [[4.036, .720, 130, 1.1]], 'jersey'),
  D('Queens and Brooklyn', true, -52, [3.940, .745], '4.05,.60 4.05,.71 3.93,.80 3.905,.79 3.895,.60', [[3.945, .748, 110, .85], [3.988, .693, 120, .8]]),
  D('Stamford', true, -24, [3.5435, 1.036], '3.578,1.05 3.566,1.022 3.520,1.015 3.505,1.05 3.52,1.07', [[3.543, 1.040, 130, .85]], 'stamford'),
  D('Bergen', false, -72, [4.05, .88], null), D('Westchester', false, -34, [3.80, .93], null, [], 'rochelle'), D('Connecticut', false, -24, [3.60, 1.02], null), D('Long Island', false, -14, [3.75, .77], null),
];
const PARKS = [['Central Park', P('3.9815,.7685 3.9585,.8000 3.9495,.7965 3.9730,.7645')], ['Van Cortlandt Park', P('3.900,.888 3.898,.908 3.878,.908 3.880,.888')], ['Bronx Park', P('3.882,.848 3.880,.873 3.868,.873 3.868,.846')], ['Pelham Bay Park', P('3.825,.852 3.812,.880 3.785,.880 3.80,.85')], ['Inwood Hill', P('3.932,.866 3.926,.876 3.920,.872 3.927,.862')], ['Liberty Park', P('4.064,.70 4.046,.706 4.046,.690 4.070,.685')], ['Branch Brook Park', P('4.184,.750 4.178,.772 4.170,.770 4.176,.749')]];
const MEADOW = P('4.100,.735 4.150,.752 4.125,.800 4.075,.845 4.030,.845 4.038,.800 4.062,.762');

// ---- stations: a straight run of platforms, with a way in at each end. yard: a freight terminal, one way out ----
export const PLATFORM = 140, YARD = 200;
const S = (id, name, x, z, deg, o = {}) => ({ id, name, x, z, th: deg * rad, ...o });
export const STATIONS = [
  S('newark', 'Newark', 400, 2640, -6), S('jersey', 'Jersey City', 1250, 2648, 0), S('midtown', 'Midtown', 1850, 2494, -61.5), S('harlem', 'Harlem', 2146, 2096, -61.5), S('fordham', 'Fordham', 2590, 1618, -56), S('wakefield', 'Wakefield', 2890, 1276, -56),
  S('rochelle', 'New Rochelle', 3320, 1196, -34), S('stamford', 'Stamford', 5150, 176, -24), S('nyard', 'Newark Yard', 610, 2806, -6, { yard: true }), S('hunts', 'Hunts Point Yard', 2520, 1960, 172, { yard: true }),
];
// The square a station stands in: tracks and platforms on one side, station house and forecourt on the other.
// Lengths match two blocks of the street grid, so the streets around it run straight on into the district.
export const SQUARE = { back: 21, front: 63, half: GRID.city.U, house: 34 };
export const squareOf = (s, city) => { const c = Math.cos(s.th), n = Math.sin(s.th), v = (SQUARE.back - SQUARE.front) / 2, u = s.yard ? -YARD / 2 + 6 : 0; return { x: s.x + c * u - n * v, z: s.z + n * u + c * v, th: s.th, hu: s.yard ? YARD / 2 + 14 : SQUARE.half, hv: (SQUARE.back + SQUARE.front) / 2, city, s, yard: !!s.yard }; };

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
    this.stations = STATIONS.map((s, i) => ({ ...s, i })); this.align(); for (const s of this.stations) s.y = clamp(flat(s.x, s.z), 6.5, 40) + .55;
    const L = (s) => { const c = Math.cos(s.th), q = Math.sin(s.th), a = s.yard ? -YARD : -PLATFORM / 2, b = s.yard ? 0 : PLATFORM / 2; return [s.x + c * a, s.z + q * a, s.x + c * b, s.z + q * b]; }; const lines = this.stations.map(L);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = i * C, z = j * C; let h = raw(x, z); if (h > 1) this.stations.forEach((s, k) => { if (Math.abs(x - s.x) > 330 || Math.abs(z - s.z) > 330) return; const t = smooth(58, 130, segDist(x, z, ...lines[k])); if (t < 1) h = lerp(s.y - .55, h, t); }); this.h[j * nx + i] = h; }
    this.nearStation = (x, z) => { let d = 1e9; for (const l of lines) if (Math.abs(x - l[0]) < 400 && Math.abs(z - l[1]) < 400) d = Math.min(d, segDist(x, z, ...l)); return d; };
    this.city();
    for (const s of this.stations) s.levels = s.yard ? [s.y] : s.city ? [s.y - this.tunnelAt - 2.5, s.y + 8] : [s.y, s.y + 8];
    this.A = { x: 0, z: 0, th: 0, y: 0 }; this.B = { ...this.A };
  }
  districtAt(x, z) { const N = this.N, wx = x + N.n2(x / 90, z / 90) * 40, wz = z + N.n2(x / 90 + 9, z / 90) * 40, q = DISTRICTS.findIndex(o => o.poly && inside(o.poly, wx, wz)); return q >= 0 ? q : inside(LAND.jersey, x, z) ? 7 : inside(LAND.island, x, z) ? 10 : x > 4080 ? 9 : 8; }
  // Shift each grid so that its station's square lies between streets, then slide the district's other stations onto the same grid.
  align() {
    this.grids = DISTRICTS.map(d => ({ ...d, o: d.o.slice() })); const by = Object.fromEntries(this.stations.map(s => [s.id, s])), back = (s) => [s.x - Math.sin(s.th) * SQUARE.back, s.z + Math.cos(s.th) * SQUARE.back];
    for (const d of this.grids) if (d.st) { const s = by[d.st]; d.o = back(s); if (s.yard) d.o = [d.o[0] - Math.cos(s.th) * (YARD + 8), d.o[1] - Math.sin(s.th) * (YARD + 8)]; const k = -2 * GRID.city.V; if (d.city) d.o = [d.o[0] - Math.sin(d.a) * k, d.o[1] + Math.cos(d.a) * k]; }      // two streets in, so that no boulevard runs into the square
    for (const [id, st] of [['harlem', 'midtown'], ['wakefield', 'fordham'], ['nyard', 'newark']]) { const s = by[id], d = this.grids.find(q => q.st === st), c = Math.cos(d.a), n = Math.sin(d.a), p = back(s), a = p[0] - d.o[0], b = p[1] - d.o[1], G = GRID.city, u = a * c + b * n, v = -a * n + b * c, U = Math.round(u / G.U) * G.U - (s.yard ? 8 : 0), V = Math.round(v / G.V) * G.V; s.x += (U - u) * c - (V - v) * n; s.z += (U - u) * n + (V - v) * c; }
  }
  city() {
    const { nx, nz, cell: C, N } = this, geoAt = (lon, lat) => geo(-(70 + lon), 40 + lat); this.bridges = [[3.9525, .8515, -8, 21, 92], [3.9545, .7565, 38, 15, 92]].map(([lon, lat, a, y, len]) => { const [x, z] = geoAt(lon, lat); return { x, z, th: a * rad, y, len }; });
    const near = (x, z) => this.nearStation(x, z); for (const s of this.stations) s.city = !!DISTRICTS[this.districtAt(s.x, s.z)].city;
    const plan = this.plan = new Plan(this, { seed: 4711, districts: this.grids, shore: this.shore, bridges: this.bridges, squares: this.stations.map(s => squareOf(s, s.city)), parks: PARKS.map(([, p]) => (x, z) => inside(p, x, z)),
      label: (x, z) => { if (this.at(x, z) < 3.6 || inside(MEADOW, x, z)) return -1; const q = this.districtAt(x, z); if (DISTRICTS[q].city) return q; return N.fbm(x / 230 + 7, z / 230 + 3, 2) + .4 * Math.exp(-((near(x, z) / 210) ** 2)) > .02 ? q : -1; } });
    plan.build(); this.buildings = plan.buildings; this.roof = plan.roof; this.roads = this.bridges.map(b => plan.big(b));
    this.zone = new Float32Array(nx * nz); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) this.zone[j * nx + i] = plan.kindAt(i * C, j * C);
  }
  walled(x, z) { return this.plan.walled(x, z); }
  inCity(x, z) { return this.plan.kindAt(x, z) === ZONE.city; }
  building(x, z) { return this.plan.building(x, z); }
  at(x, z) { const fx = clamp(x / this.cell, 0, this.nx - 1.001), fz = clamp(z / this.cell, 0, this.nz - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * this.nx + i, h = this.h; return (h[k] * (1 - u) + h[k + 1] * u) * (1 - v) + (h[k + this.nx] * (1 - u) + h[k + this.nx + 1] * u) * v; }
}
