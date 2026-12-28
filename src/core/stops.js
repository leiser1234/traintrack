import { WORLD, ENVS, STOP, COST, slopeToGrade } from './config.js';
import { GRID } from './city.js';
import { rng, clamp } from './noise.js';

// Stops for the local train. A stop is a place on the map with a ring round it. The line serves it when a
// platform fits somewhere inside the ring: long enough, nearly level, and not on a tight curve.

export function placeStops(t) {
  const E = ENVS[t.env]; if (!E.stops) return; const r = rng(t.seed * 17 + 41), { A, B } = t; let side = r() > .5 ? 1 : -1;
  t.stops = E.stops.map(([name, f], i) => {
    const x0 = t.W * f, z0 = A.z + (B.z - A.z) * (x0 - A.x) / (B.x - A.x); side = -side; let best = null, bs = 1e9;
    for (let k = 0; k < 90; k++) {
      let x = x0 + (r() - .5) * 150, z = clamp(z0 + side * (70 + r() * 150), 130, t.D - 130);
      if (E.city && x > t.river(z) + 90) {                       // in the city, stops sit on the wide boulevards
        const o = t.origin, u = (x - o.x) * o.c + (z - o.z) * o.s, w = GRID.city.V * GRID.city.every, v = Math.round((-(x - o.x) * o.s + (z - o.z) * o.c) / w) * w; x = o.x + u * o.c - v * o.s; z = o.z + u * o.s + v * o.c;
      }
      if (x < 90 || z < 90 || x > t.W - 90 || z > t.D - 90 || t.rivers.some(q => Math.abs(x - q(z)) < 105)) continue;
      const y = t.at(x, z); let rough = 0; for (let a = 0; a < 8; a++) rough += Math.abs(t.at(x + Math.cos(a * .785) * 45, z + Math.sin(a * .785) * 45) - y) / 8;
      const s = rough * 1.4 + Math.max(0, y - 34) * .5 + Math.max(0, 7 - y) * 3 + Math.abs(Math.abs(z - z0) - 140) * .02 + (t.building(x, z)?.solid ? 40 : 0); if (s < bs) { bs = s; best = { x, z, y }; }
    }
    return best && { i, name, ...best };
  }).filter(Boolean);
}

// Try to fit a platform for one stop. S: samples with running distance `d`. Returns the spot, or why not.
export function platformOn(S, stop, terrain) {
  const near = []; for (let i = 0; i < S.length; i++) { const q = Math.hypot(S[i].x - stop.x, S[i].z - stop.z); if (q <= STOP.reach) near.push([q, i]); }
  if (!near.length) return { why: null }; near.sort((a, b) => a[0] - b[0]);
  const H = STOP.length / 2, d0 = S[0].d, d1 = S[S.length - 1].d; let why = '', best = null, bs = 1e9;
  for (const [q, i] of near) {
    const c = S[i], tell = (w) => { why ||= w; }; if (c.d - H < d0 - .01 || c.d + H > d1 + .01) { tell('The line needs to run on a little for the platform'); continue; }
    let a = i, b = i; while (a > 0 && S[a].d > c.d - H) a--; while (b < S.length - 1 && S[b].d < c.d + H) b++;
    let g = 0, k = 0, w = c.w, mix = false, wall = false; const razed = new Set();
    for (let j = a; j <= b; j++) {
      const p = S[j]; g = Math.max(g, Math.abs(p.g)); if (j > a && j < b) k = Math.max(k, Math.abs(p.k)); if (p.w !== w) { if (p.w === 2 || w === 2) mix = true; else w = 1; }
      if (terrain.roof && p.w !== 2) for (const o of [-STOP.width, STOP.width]) { const h = terrain.building(p.x - Math.sin(p.th) * o, p.z + Math.cos(p.th) * o); if (h && p.y - 2.5 < h.top && !(h.kind === 'road' && p.y < h.y - 9)) { if (h.solid) wall = true; else razed.add(h); } }
    }
    if (slopeToGrade(g) > STOP.grade + .01) { tell(`Too steep for a platform here (${slopeToGrade(g).toFixed(1)}%). Keep it under ${STOP.grade}%`); continue; }
    if (k > 1 / STOP.minR + 1e-9) { tell('Too sharp a curve for a platform here'); continue; }
    if (mix) { tell('A platform cannot sit across a tunnel mouth'); continue; } if (wall) { tell('No room for a platform beside the tower'); continue; }
    let land = 0; for (const h of razed) land += h.val; const cost = COST.stop[w] + land, s = cost + q * .03; if (s < bs) { bs = s; best = { d: c.d, w, cost, razed: [...razed].map(h => h.id), mid: { x: c.x, y: c.y, z: c.z, th: c.th }, from: c.d - H, to: c.d + H }; }
  }
  return best || { why };
}

// Which stops does this line serve?
export function serve(pieces, terrain) {
  const S = []; let run = 0; for (const p of pieces) { for (let i = S.length ? 1 : 0; i < p.samples.length; i++) { const q = p.samples[i]; S.push({ x: q.x, y: q.y, z: q.z, th: q.th, g: q.g, k: q.k, w: q.w, d: run + q.s }); } run += p.len; }
  const list = terrain.stops.map(stop => { const r = S.length ? platformOn(S, stop, terrain) : { why: null }; return { stop, ok: r.d !== undefined, ...r }; });
  const good = list.filter(q => q.ok).sort((a, b) => a.d - b.d), taken = []; for (const q of good) { if (taken.some(o => Math.abs(o.d - q.d) < STOP.length + 4)) { q.ok = false; q.why = 'Too close to the last platform'; } else taken.push(q); }
  return { list, served: taken, cost: taken.reduce((a, q) => a + q.cost, 0), razed: taken.flatMap(q => q.razed) };
}
