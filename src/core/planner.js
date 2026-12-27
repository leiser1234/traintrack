import { PIECES, TRAINS, slopeToGrade } from './config.js';
import { makePiece, makeConnect } from './track.js';

// A surveyor that plays the game with the same pieces the player has (weighted A*).
// It proves a map can be solved, sets a fair budget, and powers the Hint button.
// Written as a generator so the page can keep drawing while it thinks.
export function* survey(terrain, trainId, { from, maxUp = 9, minR = 0, budgetNodes = 3000, greed = 1.15, tries = 3 } = {}) {
  const train = TRAINS[trainId], B = terrain.B, unit = .034 * train.costMul;
  const start = from || { ...terrain.A, g: 0 };
  const lie = coarseMap(terrain, B, train, Math.min(train.maxGrade, maxUp));
  // Position seen from the platform: `back` = how far short of it, `off` = how far to one side.
  const cb = Math.cos(B.th), sb = Math.sin(B.th), Rm = Math.max(minR, train.minR), back = (p) => (B.x - p.x) * cb + (B.z - p.z) * sb;
  const aim = (p) => { const b = Math.max(0, back(p)), off = Math.abs(-(B.x - p.x) * sb + (B.z - p.z) * cb), turn = Math.abs(Math.atan2(Math.sin(p.th - B.th), Math.cos(p.th - B.th))); return Math.max(0, off - b * b / (4 * Rm)) * 1.5 + Math.max(0, turn * Rm - b * .5); };
  const h = (p) => (lie(p) + aim(p) * unit * 2 + Math.max(0, Math.abs(B.y - p.y) / .05 - Math.hypot(B.x - p.x, B.z - p.z)) * 1.5 * unit) * greed;
  const heap = [], push = (n) => { let i = heap.push(n) - 1; while (i) { const j = (i - 1) >> 1; if (heap[j].f <= heap[i].f) break; [heap[i], heap[j]] = [heap[j], heap[i]]; i = j; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1].f < heap[c].f) c++; if (heap[i].f <= heap[c].f) break; [heap[i], heap[c]] = [heap[c], heap[i]]; i = c; } } return t; };
  const fine = trainId === "speed", [cell, turn] = fine ? [16, .11] : [22, .22];     // fast lines need finer aim
  const seen = new Map(), key = (p) => `${Math.round(p.x / cell)},${Math.round(p.z / cell)},${Math.round(p.th / turn)},${Math.round(p.y / 5)}${fine ? "," + Math.round(p.g / .05) : ""}`;
  const mg = Math.min(train.maxGrade, maxUp), grades = ['fit', 0, mg, mg / 2, -train.maxGrade, -train.maxGrade / 2];
  push({ pose: start, g: 0, f: h(start), via: null, up: null });
  let best = null, n = 0;
  while (heap.length && n < budgetNodes) {
    const cur = pop();
    if (best && cur.f >= best.g) break;
    const k = key(cur.pose); if (seen.has(k) && seen.get(k) <= cur.g) continue; seen.set(k, cur.g); n++;
    if (n % 40 === 0) yield n / budgetNodes;
    const c = makeConnect(cur.pose, B, terrain, train);
    if (c && !c.why && slopeToGrade(Math.max(...c.samples.map(s => s.g))) <= mg + .05 && c.minR >= minR) {
      const g = cur.g + c.cost; if (!best || g < best.g) best = { g, via: 'join', up: cur };
    }
    for (const d of PIECES) {
      if (d.R && (d.R < train.minR || d.R < minR)) continue;
      if (d.len === 40 && cur.via) continue;
      for (const G of grades) {
        const p = makePiece(d, cur.pose, G, terrain, train, Math.min(trainId === 'speed' ? 2.8 : 1.5, mg));
        if (p.blocked || p.G > mg + .01 || Math.abs(p.end.th - B.th) > 2.4 || back(p.end) < 30) continue;
        const g = cur.g + p.cost + (d.R ? .3 : .12) * train.costMul;
        push({ pose: p.end, g, f: g + h(p.end), via: [d, p.G], up: cur });                   // keep only the recipe: storing whole pieces eats memory
      }
    }
  }
  if (!best) return tries > 1 ? yield* survey(terrain, trainId, { from, maxUp, minR, budgetNodes, tries: tries - 1, greed: greed < 1.6 ? 1.8 : 3.2 }) : null;   // try again, less fussy about cost
  const steps = [], pieces = [], razed = new Set(); for (let q = best; q && q.via; q = q.up) steps.unshift(q.via); let pose = start;
  for (const v of steps) { const p = v === 'join' ? makeConnect(pose, B, terrain, train, razed) : makePiece(v[0], pose, v[1], terrain, train, 1.5, razed); for (const b of p.razed) razed.add(b); pieces.push(p); pose = p.end; }
  return { pieces, cost: pieces.reduce((a, p) => a + p.cost, 0), nodes: n };
}
export function runSurvey(...a) { const it = survey(...a); let r; do r = it.next(); while (!r.done); return r.value; }

// Rough cost-to-go from every part of the map, ignoring curves. Leads the search to crossings and passes.
function coarseMap(terrain, B, train, mg) {
  const C = 40, nx = Math.floor(terrain.W / C), nz = Math.floor(terrain.D / C), D = new Float64Array(nx * nz).fill(Infinity), H = new Float32Array(nx * nz), P = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    let s = 0; for (const [a, b] of [[.25, .25], [.75, .25], [.25, .75], [.75, .75], [.5, .5]]) s += terrain.at((i + a) * C, (j + b) * C);
    H[j * nx + i] = s / 5;
    if (terrain.roof) { const seen = new Set(); let v = 0; for (let a = 2; a < C; a += 6) for (let b = 2; b < C; b += 6) { const q = terrain.building(i * C + a, j * C + b); if (q && q.kind !== 'road' && !seen.has(q.id)) { seen.add(q.id); v += q.solid ? 6 : q.val; } } P[j * nx + i] = v / C / C * 9 / train.costMul; }   // property in the way, per unit of track
  }
  const slope = mg * .025, q = [], bi = Math.min(nx - 1, B.x / C | 0), bj = Math.min(nz - 1, B.z / C | 0);
  D[bj * nx + bi] = 0; q.push([0, bi, bj]);
  while (q.length) {
    let m = 0; for (let i = 1; i < q.length; i++) if (q[i][0] < q[m][0]) m = i;
    const [d, i, j] = q[m]; q[m] = q[q.length - 1]; q.pop();
    if (d > D[j * nx + i]) continue;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const x = i + a, z = j + b; if ((!a && !b) || x < 0 || z < 0 || x >= nx || z >= nz) continue;
      const len = Math.hypot(a, b) * C, dh = Math.abs(H[z * nx + x] - H[j * nx + i]), over = Math.max(0, dh - slope * len);
      const per = Math.min(.30, .034 + .012 * over + (H[z * nx + x] < 3 ? .05 : 0) + P[z * nx + x] + (terrain.inCity((x + .5) * C, (z + .5) * C) ? .05 : 0));
      const e = d + len * per * train.costMul; if (e < D[z * nx + x]) { D[z * nx + x] = e; q.push([e, x, z]); }
    }
  }
  return (p) => {
    const fx = Math.min(nx - 1.01, Math.max(0, p.x / C - .5)), fz = Math.min(nz - 1.01, Math.max(0, p.z / C - .5)), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * nx + i;
    return (D[k] * (1 - u) + D[k + 1] * u) * (1 - v) + (D[k + nx] * (1 - u) + D[k + nx + 1] * u) * v;
  };
}
