import { clamp } from './noise.js';
import { GRID, ZONE } from './plan.js';
import { BigLand, BigPlan } from './big.js';
import { NYC } from '../data/nyc.js'; import { OPEN } from '../data/open.js';

// The two very large maps: New York from real shorelines, and Open Country for trying things out.
// 1 unit is 2.25 m on both, so trains, houses and blocks stand at close to their true size.
const rad = Math.PI / 180, LON = -74.236, LAT = 41.066, KX = 84200 / 2.25, KZ = 111050 / 2.25;
export const geo = (lon, lat) => [(lon - LON) * KX, (LAT - lat) * KZ];
export const PLATFORM = 140, YARD = 200, GATE = 40;      // straight track through a station, a freight yard and a gateway
// Street grids, from the real blocks. Manhattan: 274 m between avenues, 80 m between streets, a wide street every ninth.
const MANHATTAN = { U: 122, V: 36, half: 3.8, halfU: 6.5, boulevard: 6.5, every: 9, tower: 13, tall: 38 }, TOWN = { U: 92, V: 56, half: 5, boulevard: 9, every: 5 };

// under: this station is always below the street. side: which way the tracks run, as a compass bearing.
const NY = {
  stations: [
    ['newark', 'Newark', -74.1672, 40.7343, 100], ['jersey', 'Jersey City', -74.0630, 40.7325, 100], ['secaucus', 'Secaucus', -74.0757, 40.7613, 75],
    ['penn', 'Penn Station', -73.9935, 40.7506, 118.9, { under: true, house: 'garden', nu: 1, nv: 2 }], ['gct', 'Grand Central', -73.9772, 40.7527, 28.9, { under: true, house: 'grand', nu: 1, nv: 2 }], ['harlem', 'Harlem', -73.9449, 40.7972, 28.9, { under: true, house: 'kiosk', nu: 1, nv: 1 }],
    ['fordham', 'Fordham', -73.8905, 40.8615, 25], ['wakefield', 'Wakefield', -73.8556, 40.9059, 25], ['rochelle', 'New Rochelle', -73.7843, 40.9115, 45], ['stamford', 'Stamford', -73.5432, 41.0465, 70],
    ['nyard', 'Oak Island Yard', -74.1330, 40.7085, 90, { yard: true }], ['hunts', 'Oak Point Yard', -73.9020, 40.8085, 250, { yard: true }],
  ],
  // real ways over and under the water. west or south end first. y: how high the rails lie at a tunnel shaft or bridge end
  gates: [
    ['dock', 'Dock Bridge', 'bridge', null, 'Dock Bridge'], ['hack', 'Hackensack Bridge', 'bridge', 'Hackensack Bridge'], ['portal', 'Portal Bridge', 'bridge', 'Portal Bridge'], ['north', 'North River Tunnels', 'tunnel', [[-74.0418, 40.7713], [-74.0005, 40.7533]]], ['uptown', 'Uptown Tubes', 'tunnel', 'Uptown Tubes'],
    ['east', 'East River Tunnels', 'tunnel', 'East River Tunnels'], ['hell', 'Hell Gate Bridge', 'bridge', 'Hell Gate Bridge'], ['river', 'Harlem River Bridge', 'bridge', 'Harlem River Bridge'], ['pelham', 'Pelham Bay Bridge', 'bridge', null, 'Pelham Bay Bridge'],
  ],
  cores: [[-73.982, 40.755, 1150, 1.35], [-74.0105, 40.7085, 620, 1.3], [-73.992, 40.740, 700, .62], [-73.958, 40.772, 800, .6], [-74.0335, 40.7190, 300, 1.0], [-74.170, 40.7365, 380, .95], [-73.945, 40.7475, 420, .9], [-73.985, 40.6925, 420, .8], [-73.5420, 41.0510, 330, .85], [-73.9, 40.8615, 260, .5], [-74.063, 40.7325, 300, .6]],
  bridges: [[-73.9527, 40.8517, 118, 21, 'George Washington Bridge'], [-73.9545, 40.7565, 128, 18, 'Queensboro Bridge'], [-73.9969, 40.7061, 130, 18, 'Brooklyn Bridge'], [-73.9722, 40.7136, 112, 18, 'Williamsburg Bridge']],
  // ten of the best known towers, and how they are drawn. Base half sizes and heights in units
  marks: [['empire', 'Empire State Building', -73.9857, 40.7484, 27, 13, 169], ['chrysler', 'Chrysler Building', -73.9755, 40.7516, 13, 13, 142], ['wtc', 'One World Trade Center', -74.0132, 40.7130, 14, 14, 185], ['rock', '30 Rockefeller Plaza', -73.9794, 40.7590, 25, 9, 115], ['flatiron', 'Flatiron Building', -73.9897, 40.7411, 11, 7, 39], ['woolworth', 'Woolworth Building', -74.0083, 40.7124, 12, 13, 107], ['citigroup', 'Citigroup Center', -73.9703, 40.7585, 11, 11, 124], ['park432', '432 Park Avenue', -73.9719, 40.7616, 6.3, 6.3, 189], ['metlife', 'MetLife Building', -73.9766, 40.7541, 24, 9, 109], ['bofa', 'Bank of America Tower', -73.9845, 40.7556, 17, 13, 128]],
};
const OC = {
  stations: [['arden', 'Port Arden', 5200, 14300, 78], ['west', 'Westhaven', 2600, 4600, 110], ['mill', 'Millbrook', 11600, 3400, 60], ['stone', 'Stonebridge', 11500, 9300, 98], ['lake', 'Lakeside', 14250, 4900, 35], ['east', 'Eastwick', 21800, 3300, 72], ['cedar', 'Cedar Point', 20300, 11300, 116], ['marlow', 'Marlow', 13900, 13300, 84], ['fern', 'Fernhill', 25300, 7300, 14], ['salt', 'Saltmarsh', 25200, 15000, 156], ['docks', 'Arden Docks', 6500, 15300, 90, { yard: true }], ['pits', 'Cedar Yard', 20900, 12300, 206, { yard: true }]],
  cores: [[5200, 14300, 620, 1.1], [11500, 9300, 520, .95], [21800, 3300, 380, .8], [20300, 11300, 380, .75], [11600, 3400, 300, .6]],
};
const between = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const SQUARE = { back: 20, house: 30 };

export class Region extends BigLand {
  constructor(map = 'nyc') {
    const ny = map === 'nyc', S = ny ? NY : OC; super(ny ? NYC : OPEN); this.map = map; this.env = map; this.seed = 1; this.free = !ny; this.name = ny ? 'New York' : 'Open Country'; const at = ny ? geo : (x, z) => [x, z];
    this.areas = this.data.areas.map(([name, a, x, z]) => ({ name, a: a * rad, x, z })); this.stations = [];
    for (const [id, name, x, z, b, o = {}] of S.stations) { const [X, Z] = at(x, z); this.stations.push({ id, name, x: X, z: Z, th: (b - 90) * rad, ...o, len: o.yard ? YARD : PLATFORM }); }
    for (const [id, name, kind, two, one] of S.gates || []) {      // each end is a gateway that lines link up to, like a small station without platforms
      const c = this.data.cross.find(q => q[0] === (one || two)), p = Array.isArray(two) ? two.map(q => geo(...q)) : [[c[2], c[3]], [c[4], c[5]]], th = between(...p); for (const [k, d] of [[0, -1], [1, 1]]) for (let i = 0; i < 30 && this.shore(p[k][0], p[k][1]) < 26; i++) { p[k][0] += Math.cos(th) * d * 8; p[k][1] += Math.sin(th) * d * 8; }
      const ew = Math.abs(Math.cos(th)) > .7, G = (k, end) => this.stations.push({ id: id + (one ? '' : end), name, side: one ? '' : (ew ? ['west side', 'east side'] : ['south side', 'north side'])[Math.cos(th) < 0 && ew ? 1 - k : k], x: p[k][0], z: p[k][1], th, gate: kind, len: GATE }); if (!one) G(0, 'A'); G(1, 'B');
    }
    this.stations.forEach((s, i) => { s.i = i; }); this.districts = this.data.areas.flatMap(([name, a, x, z], q) => [false, true].map(city => ({ name, city, a: a * rad, o: [x, z], G: city ? (ny && q < 6 ? MANHATTAN : TOWN) : GRID.suburb }))); this.square();
    for (const s of this.stations) { s.y = clamp(this.flat(s.x, s.z), 5.5, 90) + .55; if (!s.gate) { const c = Math.cos(s.th), n = Math.sin(s.th), a = s.yard ? -YARD : -PLATFORM / 2, b = s.yard ? 0 : PLATFORM / 2; this.shelves.push([s.x, s.z, [s.x + c * a, s.z + n * a, s.x + c * b, s.z + n * b], s.y - .55, 0, 330, 60]); } }
    this.bridges = (S.bridges || []).map(([a, b, th, y, name]) => { const [x, z] = geo(a, b); return this.span(x, z, (th - 90) * rad, y, name); }).filter(Boolean);
    const cores = S.cores.map(([a, b, r, p]) => [...at(a, b), r, p]); const marks = [...this.stations.filter(s => s.house && s.house !== 'kiosk').map(s => ({ id: s.house, name: s.house === 'garden' ? 'Madison Square Garden' : 'Grand Central Terminal', x: s.x, z: s.z, th: s.th, ...(s.house === 'garden' ? { hx: 29, hz: 29, h: 17 } : { hx: 31, hz: 21, h: 16 }) })), ...(S.marks || []).map(m => this.place(m))]; const plan = this.plan = new BigPlan(this, { seed: 4711, cell: 20, districts: this.districts, shore: this.shore, bridges: this.bridges, squares: this.squares, parks: this.data.parks.map(([, p]) => this.ringOf(p)), cores, marks }); plan.build(); this.marks = marks; for (const s of this.stations) if (s.gate === 'tunnel') this.vent(s);
    for (const s of this.stations) { const under = s.y - this.tunnelAt - 2.5; if (s.gate) { const w = s.gate === 'tunnel' ? (s.y > 30 || this.shore(s.x, s.z) > 400 ? s.y : Math.min(under, -8.7)) : Math.max(12, 5.9 + Math.max(...[-140, -100, -60, -20, 20, 60, 100, 140].map(d => this.at(s.x + Math.cos(s.th) * d, s.z + Math.sin(s.th) * d)))); s.levels = [w]; s.city = false; } else { s.city = plan.city(plan.idAt(s.x, s.z)) || !!s.under; s.levels = s.yard ? [s.y] : s.under ? [under] : this.free ? [under, s.y, s.y + 8] : s.city ? [under, s.y + 8] : [s.y, s.y + 8]; } }
    this.A = { x: 0, z: 0, th: 0, y: 0 }; this.B = { ...this.A };
  }
  // A ventilation tower beside each tunnel shaft, on the nearest clear spot.
  vent(s) { const c = Math.cos(s.th), n = Math.sin(s.th), W = 7, P = this.plan; let best = null; for (const o of [20, -20, 26, -26, 34, -34, 44, -44, 56, -56]) for (const u of [0, 14, -14, 28, -28, 44, -44]) { const x = s.x + c * u - n * o, z = s.z + n * u + c * o, d = Math.max(P.road(x, z), P.road(x + 6, z), P.road(x - 6, z), P.road(x, z + 6), P.road(x, z - 6)); if (this.shore(x, z) < 14 || P.at_(x, z) >= 0) continue; const k = Math.max(0, d + 3) * 20 + Math.abs(o) + Math.abs(u) * .5; if (!best || k < best.k) best = { k, x, z }; } if (best) this.marks.push({ id: 'vent', name: s.name, x: best.x, z: best.z, th: s.th, hx: W, hz: W, h: 17 }); }
  ringOf(s) { const n = s.split(' ').map(Number), o = [[n[0], n[1]]]; for (let i = 2; i < n.length; i += 2) o.push([o[o.length - 1][0] + n[i], o[o.length - 1][1] + n[i + 1]]); return o; }
  label(x, z) { const c = this.data.cols; if (!this.lab) { this.lab = new Uint8Array(c * Math.ceil(this.D / 40 + 2)); let k = 0; for (const [, a, b] of this.data.lab.matchAll(/([A-Z]+)([0-9a-z]+)/g)) { let v = 0; for (const q of a) v = v * 26 + q.charCodeAt(0) - 64; const l = parseInt(b, 36); this.lab.fill(v - 1, k, k + l); k += l; } } return this.lab[Math.round(z / 40) * c + Math.round(x / 40)] || 0; }
  areaAt(x, z) { const v = this.label(x, z); if (v) return { q: (v - 1) >> 1, city: !((v - 1) & 1 ? 0 : 1) }; let b = 0, d = 1e12; this.areas.forEach((a, i) => { const e = (a.x - x) ** 2 + (a.z - z) ** 2; if (e < d) { d = e; b = i; } }); return { q: b, city: false }; }
  // Turn every station onto the street grid it stands in, and move the grid (or the station, a little) so that whole blocks fit round it.
  square() {
    this.squares = []; this.holes = []; const set = new Set(); for (const s of this.stations) {
      if (s.gate) continue; const { q, city } = this.areaAt(s.x, s.z), d = this.districts[q * 2 + (city || s.under ? 1 : 0)], G = d.G; let k = Math.round(wrap(s.th - d.a) / (Math.PI / 2)); s.th = d.a + k * Math.PI / 2; const c = Math.cos(s.th), n = Math.sin(s.th); if (s.yard) { const u = -YARD / 2 + 6; this.squares.push({ x: s.x + c * u + n * 21, z: s.z + n * u - c * 21, th: s.th, hu: YARD / 2 + 14, hv: 42, city, s, yard: true }); continue; }
      const flat = k % 2 === 0, A = flat ? G.U : G.V, B = flat ? G.V : G.U, na = flat ? (s.nu || Math.max(1, Math.round(184 / A))) : (s.nv || Math.round(172 / A)), nb = flat ? (s.nv || Math.max(1, Math.round(70 / B))) : (s.nu || 1), hu = na * A / 2, hv = nb * B / 2, back = s.under ? hv : SQUARE.back, ca = Math.cos(d.a), sa = Math.sin(d.a);
      const C = () => [s.x + c * hu - n * back, s.z + n * hu + c * back], uv = ([x, z]) => { const a = x - d.o[0], b = z - d.o[1]; return [a * ca + b * sa, -a * sa + b * ca]; }, up = flat ? (Math.cos(s.th - d.a) > 0 ? [0, 2] : [0, 2 + nb]) : [0, Math.sin(s.th - d.a) > 0 ? 1 + na : 1]; const p = C(); if (!set.has(q)) { set.add(q); const o = [p[0] - up[0] * G.U * ca + up[1] * G.V * sa, p[1] - up[0] * G.U * sa - up[1] * G.V * ca]; for (const e of [0, 1]) this.districts[q * 2 + e].o = o; }
      else { const [u, v] = uv(p), U = Math.round(u / G.U) * G.U - u, V = Math.round(v / G.V) * G.V - v; s.x += U * ca - V * sa; s.z += U * sa + V * ca; } if (s.under && s.house !== 'kiosk') this.holes.push({ x: s.x, z: s.z, th: s.th, hu, hv }); if (s.house === 'kiosk') continue; const m = hv - back; this.squares.push({ x: s.x + n * m, z: s.z - c * m, th: s.th, hu, hv, city: city || !!s.under, s, plain: !!s.under });
    }
  }
  // A road bridge: found from its middle, ends a little way inland on both shores.
  span(x, z, th, y, name) { const c = Math.cos(th), n = Math.sin(th); let a = 0, b = 0; while (a < 900 && this.shore(x + c * a, z + n * a) < 24) a += 8; while (b < 900 && this.shore(x - c * b, z - n * b) < 24) b += 8; if (a >= 900 || b >= 900 || a + b < 40) return null; const m = (a - b) / 2; return { x: x + c * m, z: z + n * m, th, y, len: (a + b) / 2 + 14, name }; }
  // Set a famous tower in the middle of the block nearest to its address, but not on a station.
  place([id, name, lon, lat, hx, hz, h]) { const [x, z] = geo(lon, lat), { q } = this.areaAt(x, z), d = this.districts[q * 2 + 1], G = d.G, c = Math.cos(d.a), s = Math.sin(d.a), a = x - d.o[0], b = z - d.o[1]; let u = a * c + b * s, v = -a * s + b * c; const i = Math.floor(u / G.U), j = Math.floor(v / G.V), m = 9; u = clamp(u, i * G.U + m + hx, (i + 1) * G.U - m - hx); v = (j + .5) * G.V; const X = d.o[0] + u * c - v * s, Z = d.o[1] + u * s + v * c, h0 = this.holes.find(o => Math.abs((X - o.x) * Math.cos(o.th) + (Z - o.z) * Math.sin(o.th)) < o.hu && Math.abs(-(X - o.x) * Math.sin(o.th) + (Z - o.z) * Math.cos(o.th)) < o.hv); if (h0) v -= G.V * (h0.hu > 40 && id === 'metlife' ? 1 : 1); return { id, name, x: d.o[0] + u * c - v * s, z: d.o[1] + u * s + v * c, th: d.a, hx, hz: Math.min(hz, G.V / 2 - 4.5), h }; }
  downtown(x, z) { if (this.map !== 'nyc' || this.at(x, z) < 1.5) return false; const v = this.label(x, z); return v > 0 && v < 13 ? true : v === 0 && this.plan.kindAt(x, z) === ZONE.park && [80, 200, 400].some(d => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const w = this.label(x + a * d, z + b * d); return w > 0 && w < 13; })); }      // Manhattan, its parks too
  nearStation(x, z) { let d = 1e9; for (const s of this.stations) if (Math.abs(s.x - x) < 500 && Math.abs(s.z - z) < 500) d = Math.min(d, Math.hypot(s.x - x, s.z - z) - s.len / 2); return d; }
}
