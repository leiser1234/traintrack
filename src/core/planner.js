import { PIECES, TRACKS, TRAINS, REACH, pieceOf, slopeToGrade } from './config.js';
import { makePiece, makeConnect } from './track.js';
import { platformOn } from './stops.js';

// A surveyor that plays the game with the same pieces the player has (weighted A*).
// It proves a map can be solved, sets a fair budget, and powers the Hint button.
// Written as a generator so the page can keep drawing while it thinks.
export function* survey(terrain, trainId, { from, maxUp = 9, minR = 0, budgetNodes = 3000, greed = 1.15, tries = 3, visit, onward, todo, already, to, block, rev, lanes = 1, visitLog } = {}) {      // rev: laying backwards, so what climbs here falls for the train
  if (TRAINS[trainId].halts && !visit && onward !== null) return yield* surveyStops(terrain, trainId, { from, maxUp, minR, budgetNodes, greed, tries, todo, to, rev });
  const train = TRAINS[trainId], B = visit ? { ...visit, th: (to || terrain.B).th } : to || terrain.B, unit = .034 * train.costMul;
  const start = from || { ...terrain.A, g: 0 };
  const lie = coarseMap(terrain, B, train, Math.min(train.maxGrade, maxUp), start);
  // Position seen from the platform: `back` = how far short of it, `off` = how far to one side.
  const cb = Math.cos(B.th), sb = Math.sin(B.th), Rm = Math.max(minR, train.minR), back = (p) => (B.x - p.x) * cb + (B.z - p.z) * sb;
  const aim = (p) => { const b = Math.max(0, back(p)), off = Math.abs(-(B.x - p.x) * sb + (B.z - p.z) * cb), turn = Math.abs(Math.atan2(Math.sin(p.th - B.th), Math.cos(p.th - B.th))); return Math.max(0, off - b * b / (4 * Rm)) * 1.5 + Math.max(0, turn * Rm - b * .5); };
  const near = terrain.big ? .16 : unit * 2, past = (p) => { if (!terrain.big) return 0; const b = back(p); return b < 60 ? (60 - b) * 2 + Rm * 2 : 0; };      // on a large map a line that has run past the platform must come all the way round
  const h = (p) => (lie(p) + (visit ? 0 : (aim(p) + past(p)) * near) + Math.max(0, Math.min(...(B.levels || [B.y]).map(y => Math.abs(y - p.y))) / .05 - Math.hypot(B.x - p.x, B.z - p.z)) * 1.5 * unit) * greed * TRACKS.cost[lanes];
  const heap = [], push = (n) => { let i = heap.push(n) - 1; while (i) { const j = (i - 1) >> 1; if (heap[j].f <= heap[i].f) break; [heap[i], heap[j]] = [heap[j], heap[i]]; i = j; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1].f < heap[c].f) c++; if (heap[i].f <= heap[c].f) break; [heap[i], heap[c]] = [heap[c], heap[i]]; i = c; } } return t; };
  const fine = trainId === "speed", [cell, turn] = fine ? [16, .11] : [22, .22];     // fast lines need finer aim
  const seen = new Map(), key = terrain.big ? (p) => { const c = Math.min(110, Math.max(22, Math.hypot(B.x - p.x, B.z - p.z) * .05)); return `${Math.round(p.x / c)},${Math.round(p.z / c)},${Math.round(p.th / turn)},${Math.round(p.y / 5)}`; } : (p) => `${Math.round(p.x / cell)},${Math.round(p.z / cell)},${Math.round(p.th / turn)},${Math.round(p.y / 5)}${fine ? "," + Math.round(p.g / .05) : ""}`;
  const mg = Math.min(train.maxGrade, maxUp), grades = [...(train.halts ? [1.4, -1.4] : []), 'fit', ...(terrain.zone ? ['over', 'under'] : []), 0, mg, mg / 2, -train.maxGrade, -train.maxGrade / 2].map(g => rev && typeof g === 'number' ? -g : g), steep = (g) => rev ? g < -mg - .01 : g > mg + .01;
  push({ pose: start, g: 0, f: h(start), via: null, up: null });
  let best = null, n = 0; if (terrain.plan) budgetNodes = Math.round(budgetNodes * 1.6);      // towns have more in the way
  while (heap.length && n < budgetNodes) {
    const cur = pop();
    if (best && (cur.f >= best.g || (terrain.big && n > best.n + 260))) break;
    const k = key(cur.pose); if (seen.has(k) && seen.get(k) <= cur.g) continue; seen.set(k, cur.g); n++;
    visitLog?.(cur.pose, Math.hypot(B.x - cur.pose.x, B.z - cur.pose.z)); if (n % 40 === 0) yield n / budgetNodes;
    const c = visit ? null : makeConnect(cur.pose, B, terrain, train, undefined, lanes);
    if (c && !c.why && !block?.(c) && slopeToGrade(Math.max(...c.samples.map(s => rev ? -s.g : s.g))) <= mg + .05 && c.minR >= minR) {
      const g = cur.g + c.cost; if (!best || g < best.g) best = { g, via: 'join', up: cur, n: best?.n ?? n };
    }
    const gap = Math.hypot(B.x - cur.pose.x, B.z - cur.pose.z); for (const d of terrain.big ? sizes(Math.min(gap, 480 + Math.hypot(start.x - cur.pose.x, start.z - cur.pose.z) * 1.5)) : PIECES) {
      if (d.R && (d.R < train.minR || d.R < minR)) continue;
      if (d.len === 40 && (cur.via || terrain.big)) continue;
      for (const G of grades) {
        const p = makePiece(d, cur.pose, G, terrain, train, Math.min(trainId === 'speed' ? 2.8 : 1.5, mg), undefined, lanes);
        if (p.blocked || steep(p.G) || (to ? Math.cos(p.end.th - Math.atan2(B.z - p.end.z, B.x - p.end.x)) < -.4 : Math.abs(p.end.th - B.th) > 2.4) || (visit ? back(p.end) < -160 : !to && back(p.end) < 30) || block?.(p)) continue;
        const g = cur.g + p.cost + (d.R ? .3 : .12) * train.costMul;
        if (visit && p.len > 75 && Math.abs(p.G) <= 1.5) {       // does a platform fit on this piece? then this leg is done
          const q = platformOn(p.samples.map(s => ({ ...s, d: s.s })), visit, terrain);
          if (q.d !== undefined) { const off = Math.abs(Math.atan2(Math.sin(p.end.th - Math.atan2(onward.z - p.end.z, onward.x - p.end.x)), Math.cos(p.end.th - Math.atan2(onward.z - p.end.z, onward.x - p.end.x)))), v = g + q.cost + Math.max(0, off - .35) * 110 * unit; if (!best || v < best.g) best = { g: v, via: [d, p.G], up: cur }; continue; }
        }
        push({ pose: p.end, g, f: g + h(p.end), via: [d, p.G], up: cur });                   // keep only the recipe: storing whole pieces eats memory
      }
    }
  }
  if (!best) return tries > 1 ? yield* survey(terrain, trainId, { from, maxUp, minR, budgetNodes, visit, onward, already, to, block, rev, lanes, tries: tries - 1, greed: greed < 1.6 ? 1.8 : 3.2 }) : null;   // try again, less fussy about cost
  const steps = [], pieces = [], razed = already || new Set(); for (let q = best; q && q.via; q = q.up) steps.unshift(q.via); let pose = start;
  for (const v of steps) { const p = v === 'join' ? makeConnect(pose, B, terrain, train, razed) : makePiece(v[0], pose, v[1], terrain, train, 1.5, razed); for (const b of p.razed) razed.add(b); pieces.push(p); pose = p.end; }
  return { pieces, cost: pieces.reduce((a, p) => a + p.cost, 0), nodes: n };
}
// The local train: one leg to each stop in turn, then on to the terminus.
function* surveyStops(terrain, trainId, o) {
  const stops = o.todo || terrain.stops, already = new Set(); let from = o.from, pieces = [], nodes = 0;
  for (let i = 0; i <= stops.length; i++) {
    const visit = stops[i], next = stops[i + 1] || o.to || terrain.B, r = yield* survey(terrain, trainId, { ...o, todo: undefined, from, already, visit, onward: visit ? next : null, budgetNodes: visit ? Math.min(o.budgetNodes, 1200) : o.budgetNodes }); if (!r) return null;
    pieces = pieces.concat(r.pieces); from = pieces[pieces.length - 1].end; nodes += r.nodes;
  }
  return { pieces, cost: pieces.reduce((a, p) => a + p.cost, 0), nodes };
}
export function runSurvey(...a) { const it = survey(...a); let r; do r = it.next(); while (!r.done); return r.value; }

// On a large map: long pieces while the goal is far off, shorter ones to finish.
const SIZES = {}, sizes = (gap) => { const r = gap > 3200 ? 8 : gap > 1500 ? 4 : gap > 620 ? 2 : 1; return SIZES[r] ||= [...PIECES.map(p => r > 1 ? pieceOf(`${p.id}@${r}`) : p), ...(r > 2 ? PIECES.filter(p => p.R).map(p => pieceOf(`${p.id}@${r / 2}`)) : [])]; };
// Rough cost-to-go from every part of the map, ignoring curves. Leads the search to crossings and passes.
function coarseMap(terrain, B, train, mg, from) {
  if (terrain.big) return wideMap(terrain, B, train, mg, from);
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
      const per = Math.min(.30, .034 + .012 * over + (H[z * nx + x] < 3 ? .05 : 0) + P[z * nx + x] + (terrain.inCity((x + .5) * C, (z + .5) * C) ? .11 : 0));
      const e = d + len * per * train.costMul; if (e < D[z * nx + x]) { D[z * nx + x] = e; q.push([e, x, z]); }
    }
  }
  return (p) => {
    const fx = Math.min(nx - 1.01, Math.max(0, p.x / C - .5)), fz = Math.min(nz - 1.01, Math.max(0, p.z / C - .5)), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * nx + i;
    return (D[k] * (1 - u) + D[k + 1] * u) * (1 - v) + (D[k + nx] * (1 - u) + D[k + nx + 1] * u) * v;
  };
}

// The same for a very large map: only the country between the two ends, from the smooth outline of the land.
function wideMap(T, B, train, mg, A) {
  const span = Math.hypot(A.x - B.x, A.z - B.z), M = Math.min(1500, 260 + span * .35), C = Math.max(30, span / 70), x0 = Math.max(0, Math.min(A.x, B.x) - M), z0 = Math.max(0, Math.min(A.z, B.z) - M), nx = Math.ceil((Math.min(T.W, Math.max(A.x, B.x) + M) - x0) / C), nz = Math.ceil((Math.min(T.D, Math.max(A.z, B.z) + M) - z0) / C), n = nx * nz, D = new Float64Array(n).fill(Infinity), H = new Float32Array(n), P = new Float32Array(n), done = new Uint8Array(n);
  for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++, k++) { const x = x0 + (i + .5) * C, z = z0 + (j + .5) * C, w = T.shore(x, z) < 0; H[k] = w ? -4 : T.raw(x, z); P[k] = w ? .12 : T.offStreet(x, z) ? .19 : T.plan.kindAt(x, z) === 2 ? .17 : 0; }
  const heap = [[0, 0]], push = (c, k) => { let i = heap.push([c, k]) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pop = () => { const o = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < heap.length && heap[c][0] < heap[m][0]) m = c; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return o; };
  heap.length = 0; const s = Math.min(nz - 1, (B.z - z0) / C | 0) * nx + Math.min(nx - 1, (B.x - x0) / C | 0); D[s] = 0; push(0, s); while (heap.length) { const [d, k] = pop(); if (done[k]) continue; done[k] = 1; const i = k % nx, j = (k / nx) | 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const x = i + a, z = j + b; if ((!a && !b) || x < 0 || z < 0 || x >= nx || z >= nz) continue; const m = z * nx + x, l = Math.hypot(a, b) * C, over = Math.max(0, Math.abs(H[m] - H[k]) - mg * .025 * l) / l * 20, e = d + l * Math.min(.3, .034 + .02 * over + P[m]) * train.costMul; if (e < D[m]) { D[m] = e; push(e, m); } } }
  return (p) => { const fx = Math.min(nx - 1.01, Math.max(0, (p.x - x0) / C - .5)), fz = Math.min(nz - 1.01, Math.max(0, (p.z - z0) / C - .5)), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * nx + i, out = Math.max(0, x0 - p.x, z0 - p.z, p.x - x0 - nx * C, p.z - z0 - nz * C); return (D[k] * (1 - u) + D[k + 1] * u) * (1 - v) + (D[k + nx] * (1 - u) + D[k + nx + 1] * u) * v + out * .2 * train.costMul; };
}
