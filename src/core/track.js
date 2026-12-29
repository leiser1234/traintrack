import { WORLD, BUILD, COST, EARTH, TRACKS, PIECES, pieceOf, TRAINS, SCALE, gradeToSlope, slopeToGrade } from './config.js';
import { clamp } from './noise.js';
import { serve } from './stops.js';

// ---- horizontal shapes: a list of arcs {len, k} where k = signed curvature (+ = right) ----
export function shapeOf(def) { return [{ len: def.len, k: def.kind === 'curve' ? def.dir / def.R : 0 }]; }

function walk(pose, arcs, step) {                      // -> samples of x,z,th,k,s
  const out = []; let { x, z, th } = pose, s0 = 0;
  for (const a of arcs) {
    const n = Math.max(2, Math.ceil(a.len / step));
    for (let i = out.length ? 1 : 0; i <= n; i++) {
      const s = a.len * i / n, t = th + a.k * s;
      let px, pz;
      if (Math.abs(a.k) < 1e-7) { px = x + Math.cos(th) * s; pz = z + Math.sin(th) * s; }
      else { px = x + (Math.sin(t) - Math.sin(th)) / a.k; pz = z - (Math.cos(t) - Math.cos(th)) / a.k; }
      out.push({ x: px, z: pz, th: t, k: a.k, s: s0 + s });
    }
    const e = out[out.length - 1]; x = e.x; z = e.z; th = e.th; s0 += a.len;
  }
  return out;
}

// ---- vertical profile: slope eases from g0 to g over EASE, then holds (and eases to g1 if given) ----
function profile(samples, y0, g0, g, g1) {
  const L = samples[samples.length - 1].s, T = Math.min(BUILD.EASE, L * (g1 === undefined ? .6 : .4));
  for (const p of samples) {
    const s = p.s;
    if (s < T) { p.y = y0 + g0 * s + (g - g0) * s * s / (2 * T); p.g = g0 + (g - g0) * s / T; }
    else { p.y = y0 + (g0 + g) / 2 * T + g * (s - T); p.g = g; }
    if (g1 !== undefined && s > L - T) { const u = s - (L - T); p.y += (g1 - g) * u * u / (2 * T); p.g = g + (g1 - g) * u / T; }
  }
}

// ---- earthworks: what holds the rail up here, and what it costs ----
export const GROUND = 0, BRIDGE = 1, TUNNEL = 2;
// A scrap of tunnel, bridge or bank shorter than this is not worth building: merge it with its surroundings.
export function tidy(S, ends) {
  for (const [kind, min] of [[TUNNEL, 26], [GROUND, 9]]) for (let i = 0; i < S.length;) {
    if (S[i].w !== kind) { i++; continue; }
    let j = i; while (j < S.length - 1 && S[j + 1].w === kind) j++;
    const inside = i > 0 && j < S.length - 1, run = S[j].s - S[i].s;
    if (run < min && (inside || ends)) { const to = kind === TUNNEL ? GROUND : inside && S[i - 1].w === S[j + 1].w ? S[i - 1].w : kind; for (let k = i; k <= j; k++) S[k].w = to; }
    i = j + 1;
  }
}
// How far the works reach to either side of the middle: walls are narrow, banks widen with every metre up or down.
export const spread = (p, half = 0) => half + (p.wl ? EARTH.wall + EARTH.thick : EARTH.bed + EARTH.ditch + Math.abs(p.y - p.gy) / (p.y < p.gy ? EARTH.cut : EARTH.fill));
// A bank may not spill over a street: there, too, it stands up as a wall.
function nearStreet(p, terrain, half) { const d = Math.abs(p.y - p.gy); if (!terrain.plan || d < 1.3) return false; const e = half + EARTH.bed + EARTH.ditch + d / (p.y < p.gy ? EARTH.cut : EARTH.fill) + 1, s = Math.sin(p.th), c = Math.cos(p.th); for (const o of [0, e, -e, e * .6, -e * .6]) if (terrain.plan.road(p.x - s * o, p.z + c * o) > -1) return true; return false; }
// rough: a quick guess for comparing slopes, without the finer points of walls and clearances.
function works(samples, terrain, mul, already, n = 1, wall = false, rough = false) {
  const half = TRACKS.half(n), flat = half ? [0, half, -half] : [0], ramp = gradeToSlope(BUILD.RAMP);
  for (const p of samples) { if (p.gy === undefined) { p.gy = terrain.at(p.x, p.z); if (terrain.plan) { p.ic = terrain.inCity(p.x, p.z); p.ib = terrain.offStreet ? terrain.offStreet(p.x, p.z) : p.ic; p.wz = terrain.walled(p.x, p.z); p.bc = terrain.building(p.x, p.z); } } const d = p.y - p.gy; p.w = d < -terrain.tunnelAt || (p.gy < WORLD.WATER + .3 && p.y <= WORLD.WATER - BUILD.TUBE) ? TUNNEL : p.gy < WORLD.WATER + .3 || d > BUILD.BRIDGE_AT ? BRIDGE : GROUND; }
  tidy(samples); for (const p of samples) p.wl = p.w === GROUND && (!!(wall & 1) || !!p.wz || (!rough && nearStreet(p, terrain, half))); if (terrain.plan && !rough) { for (let i = 0, a = samples.map(p => p.wl); i < samples.length; i++) if (!a[i] && samples[i].w === GROUND && (a[i - 1] || a[i - 2] || a[i + 1] || a[i + 2])) samples[i].wl = true; for (let i = 0; i < samples.length;) { const p = samples[i]; let j = i; while (j < samples.length - 1 && samples[j + 1].w === p.w && samples[j + 1].wl === p.wl) j++; if (p.w === GROUND && !p.wl && j - i < 5 && ((i && samples[i - 1].wl) || samples[j + 1]?.wl)) for (let k = i; k <= j; k++) samples[k].wl = true; i = j + 1; } }      // no scraps of bank between walls
  for (const p of samples) p.bk = p.w === BRIDGE && !!(wall & 2);
  let cost = 0, bridge = 0, tunnel = 0, bad = null, maxH = 0, land = 0, razed = null;
  for (let i = 0; i < samples.length; i++) {
    const p = samples[i], d = p.y - p.gy, wet = p.gy < WORLD.WATER + .3;
    if (p.w !== TUNNEL && p.y < WORLD.WATER + BUILD.WATER_CLEAR && (wet || p.w === BRIDGE || p.y < 1.5)) bad = 'Too low over water';
    if (p.w !== TUNNEL && terrain.keep) bad = terrain.keep(p.x, p.z) || bad; if (d > BUILD.MAX_BRIDGE) bad = 'Too high above the ground';
    if (p.x < 12 || p.z < 12 || p.x > terrain.W - 12 || p.z > terrain.D - 12) bad = 'Off the edge of the map';
    if (p.w === GROUND && Math.abs(p.g) < ramp && i && i < samples.length - 1 && p.ib) bad = terrain.big ? 'In Manhattan, run above or below the street' : 'In the city, run above or below the street'; let sides = flat; if (!rough && p.w === GROUND && terrain.roof) { const e = spread(p, half) - 2.6; sides = e > half + 7 ? [0, e, -e, e / 2, -e / 2] : [0, e, -e]; }
    if (p.w !== TUNNEL && terrain.roof) for (const o of sides) {                  // buildings: fly over them, tunnel under them, or pay to clear them
      const b = o ? terrain.building(p.x - Math.sin(p.th) * o, p.z + Math.cos(p.th) * o) : p.bc; if (b && p.y - 2.5 < b.top && (b.kind !== 'road' || p.y > b.y - 9)) { if (b.solid) bad = b.kind === 'road' ? 'Hits the road bridge' : 'Runs into a tower'; else if (!already?.has(b.id) && !(razed ||= new Set()).has(b.id)) { razed.add(b.id); land += b.val; } }
    }
    maxH = Math.max(maxH, d);
    if (!i) continue;
    const ds = p.s - samples[i - 1].s;
    if (p.w === BRIDGE) { cost += ds * (COST.bridge + COST.bridgeH * Math.max(0, d)) * (wall & 2 ? 1.25 : 1); bridge += ds; }
    else if (p.w === TUNNEL) { cost += ds * COST.tunnel; tunnel += ds; }
    else cost += ds * (COST.ground + COST.earth * Math.pow(Math.abs(d), 1.5) * (p.wl ? .6 : 1) + (p.wl ? COST.wall * (.3 + Math.abs(d)) : 0) + (p.ic ? COST.street : 0));
  }
  return { cost: cost * mul * TRACKS.cost[n] + land, land, razed: razed ? [...razed] : [], bridge, tunnel, bad, maxH };
}

// Where the line meets streets. High banks open into a short bridge over the street, deep cuttings get a road bridge,
// nearly level ones get gates, and where nothing fits the street is closed off.
function streets(samples, terrain) {
  if (!terrain.plan) return []; const out = []; for (const c of terrain.plan.crossings(samples)) {
    const a = samples[c.i - 1], b = samples[c.i]; if (a.w !== GROUND && b.w !== GROUND) continue; const y = a.y + (b.y - a.y) * c.t, d = y - .7 - terrain.at(c.x, c.z), q = { x: c.x, z: c.z, th: c.th, hw: c.hw, ang: c.ang, tr: a.th, y, g: a.g, wl: a.wl };
    if (d >= EARTH.under) { const r = (c.hw + 2.5) / c.ang, s0 = a.s + (b.s - a.s) * c.t; for (const p of samples) if (Math.abs(p.s - s0) <= r && p.w === GROUND) p.w = BRIDGE; q.kind = 'under'; } else q.kind = d <= EARTH.over ? 'over' : d >= EARTH.level ? 'level' : 'closed'; out.push(q);
  } return out;
}
function finish(def, samples, terrain, train, extra, already) {
  const w = works(samples, terrain, train.costMul, already, extra.n, extra.wall), st = streets(samples, terrain), n = samples.length - 1, e = samples[n], L = e.s;
  let gMax = -9, gMin = 9, kMax = 0, climb = 0;
  for (let i = 0; i <= n; i++) {
    const p = samples[i];
    gMax = Math.max(gMax, p.g); gMin = Math.min(gMin, p.g); kMax = Math.max(kMax, Math.abs(p.k));
    if (i) climb += Math.max(0, p.y - samples[i - 1].y);
  }
  return { def, samples, len: L, end: { x: e.x, z: e.z, th: e.th, y: e.y, g: e.g }, ...w,
    grade: slopeToGrade(Math.abs(gMin) > gMax ? gMin : gMax), minR: kMax ? 1 / kMax : Infinity, climb, blocked: w.bad, streets: st, ...extra };
}

// Pick the slope that suits the land: cheap to build, near ground at the far end, no steeper than it has to be.
// mode 'under' keeps to tunnels and starts down early for rivers; 'over' stays up on legs.
function fitGrade(arcs, pose, terrain, train, soft, mode = 'fit') {
  const max = train.maxGrade, S = walk(pose, arcs, 8), e = S[S.length - 1];
  const look = []; for (let i = 0; i <= 4; i++) look.push(terrain.at(e.x + Math.cos(e.th) * i * 18, e.z + Math.sin(e.th) * i * 18));
  const ahead = look.reduce((a, b) => a + Math.max(b, WORLD.WATER + BUILD.WATER_CLEAR + 1), 0) / look.length;
  let want = 0; if (mode !== 'fit') { const sl = gradeToSlope(max) * .72; want = mode === 'under' ? 1e9 : -1e9;
    for (let s = 0; s <= 460; s += 20) { const gy = terrain.at(e.x + Math.cos(e.th) * s, e.z + Math.sin(e.th) * s); want = mode === 'under' ? Math.min(want, (gy < WORLD.WATER + .3 ? WORLD.WATER - BUILD.TUBE - 1 : gy - terrain.tunnelAt - 2.2) + s * sl) : Math.max(want, Math.max(gy, 0) + BUILD.BRIDGE_AT + 2.5 - s * sl); }
    if (mode === 'under' && pose.aim && pose.aim.y < pose.y + 1) want = Math.min(want, pose.aim.y + Math.max(0, Math.hypot(pose.aim.x - e.x, pose.aim.z - e.z) - 60) * sl * .55); }      // a deep station or shaft ahead: be down there in time
  let best = 0, bs = Infinity; const rough = !!terrain.plan, test = (G) => {
    profile(S, pose.y, pose.g, gradeToSlope(G));
    const w = works(S, terrain, train.costMul, undefined, 1, false, rough); let miss = Math.abs(e.y - ahead), extra = 0;
    if (mode !== 'fit') { miss = Math.abs(e.y - want); const kind = mode === 'under' ? TUNNEL : BRIDGE; for (const p of S) if (p.w !== kind) extra += .12; extra += miss * .16; if (mode === 'under') w.cost = 0; }
    const score = extra + w.cost / train.costMul + (w.bad ? 50 : 0) + miss * .09 + e.s * .014 * Math.max(0, Math.abs(G) - soft) ** 1.2 + e.s * .002 * Math.abs(G);
    if (score < bs) { bs = score; best = G; }
  };
  if (rough) { for (let G = -max; G <= max + 1e-6; G += .5) test(G); const b = best; for (const G of [b - .25, b + .25]) if (Math.abs(G) <= max + 1e-6) test(G); } else for (let G = -max; G <= max + 1e-6; G += .25) test(G);
  return best;
}

export function makePiece(def, pose, grade, terrain, train, soft = 1.5, already, n = 1, wall = 0) {
  wall = +wall;
  const arcs = shapeOf(def);
  const G = typeof grade === 'string' ? fitGrade(arcs, pose, terrain, train, soft, grade) : clamp(grade, -train.maxGrade, train.maxGrade);
  const S = walk(pose, arcs, BUILD.SAMPLE);
  profile(S, pose.y, pose.g, gradeToSlope(G));
  const p = finish(def, S, terrain, train, { G, n, wall }, already);
  if (def.R && def.R < train.minR) p.blocked = 'Too sharp for this train';
  return p;
}

// ---- joining up with the station: two arcs that leave and arrive on the right heading ----
export function biarc(a, b) {
  const t1x = Math.cos(a.th), t1z = Math.sin(a.th), t2x = Math.cos(b.th), t2z = Math.sin(b.th);
  const vx = b.x - a.x, vz = b.z - a.z, tx = t1x + t2x, tz = t1z + t2z;
  const vt = vx * tx + vz * tz, vv = vx * vx + vz * vz, dd = 2 * (1 - (t1x * t2x + t1z * t2z));
  if (vx * t1x + vz * t1z <= 0 || vx * t2x + vz * t2z <= 0) return null;
  let d;
  if (dd < 1e-6) { const q = vx * t2x + vz * t2z; d = vv / (4 * q); }
  else d = (-vt + Math.sqrt(vt * vt + dd * vv)) / dd;
  if (!(d > 0) || !isFinite(d)) return null;
  const jx = (a.x + t1x * d + b.x - t2x * d) / 2, jz = (a.z + t1z * d + b.z - t2z * d) / 2;
  const arc = (px, pz, tx, tz, qx, qz) => {
    const dx = qx - px, dz = qz - pz, c2 = dx * dx + dz * dz, cr = tx * dz - tz * dx, dt = tx * dx + tz * dz;
    const k = 2 * cr / c2, ang = 2 * Math.atan2(cr, dt);
    return { k: Math.abs(k) < 1e-6 ? 0 : k, len: Math.abs(k) < 1e-6 ? Math.sqrt(c2) : ang / k };
  };
  const A = arc(a.x, a.z, t1x, t1z, jx, jz), B0 = arc(b.x, b.z, -t2x, -t2z, jx, jz);
  return [A, { len: B0.len, k: -B0.k }];
}
const reachOf = (t) => t.big ? 1000 : BUILD.CONNECT_RANGE;      // how far a line can join up in one go
const LINK = { id: 'link', name: 'Join both ends', kind: 'join' };
// Is this point of the way inside a tunnel, and if so, where does daylight begin ahead? at(s): the way at distance s.
export function holeAt(at, s, end, far = 260) { const p = at(s, {}); if (p.w !== TUNNEL) return null; for (let d = 2; d < far && s + d < end; d += 2) { const q = at(s + d, {}); if (q.w !== TUNNEL) return Math.cos(q.th - p.th) > .4 ? { exit: { x: q.x, y: q.y, z: q.z, th: q.th } } : {}; } return {}; }
export const flip = (p) => ({ x: p.x, z: p.z, y: p.y, th: p.th + Math.PI, g: -(p.g || 0) });      // the same spot, facing the other way
const CONNECT = { id: 'join', name: 'Join the station', kind: 'join' };
export function makeConnect(pose, B, terrain, train, already, n = 1, trust = false, wall = false) {       // trust: this track was already allowed, only rebuild it
  wall = +wall; if (B.levels) {                                         // a station with two levels: take the one that fits, nearest first
    let why = null; for (const y of B.levels.slice().sort((a, b) => Math.abs(a - pose.y) - Math.abs(b - pose.y))) { const c = makeConnect(pose, { ...B, y, levels: null }, terrain, train, already, n, false, wall); if (c && !c.why) return c; why ||= c; } return why;
  }
  const dist = Math.hypot(B.x - pose.x, B.z - pose.z);
  if (dist > reachOf(terrain) || dist < 4) return null;
  const arcs = biarc(pose, B);
  if (!arcs || arcs.some(a => !(a.len > 0) || a.len > reachOf(terrain) * 1.6 || Math.abs(a.k * a.len) > 2.2)) return { why: 'Turn to face the station' };
  const L = arcs[0].len + arcs[1].len, R = Math.min(...arcs.map(a => a.k ? 1 / Math.abs(a.k) : Infinity));
  if (R < train.minR) return { why: 'Too sharp a turn to join from here' };
  const T = Math.min(BUILD.EASE, L * .4), g1 = B.g || 0, g = (B.y - pose.y - (pose.g + g1) * T / 2) / (L - T);
  if (Math.abs(slopeToGrade(g)) > train.maxGrade + .01) return { why: `Station is ${Math.round(Math.abs(B.y - pose.y) * terrain.scale.V)} m ${B.y > pose.y ? 'above' : 'below'} you. Too steep to join` };
  const S = walk(pose, arcs, BUILD.SAMPLE);
  profile(S, pose.y, pose.g, g, g1);
  const p = finish(CONNECT, S, terrain, train, { G: slopeToGrade(g), joins: true, n, wall }, already);
  if (trust) p.blocked = null; return p.blocked ? { why: p.blocked } : p;
}

// A piece laid backwards from the last station, turned round to run forwards. src is the recipe, so it can be saved and rebuilt exactly.
function turn(q, from, last) {
  const S = q.samples.slice().reverse().map(p => ({ ...p, th: p.th + Math.PI, g: -p.g, k: -p.k, s: q.len - p.s })); let climb = 0; for (let i = 1; i < S.length; i++) climb += Math.max(0, S[i].y - S[i - 1].y);
  return { ...q, def: last ? CONNECT : LINK, src: { id: q.def.id, G: q.G }, G: -q.G, grade: -q.grade, samples: S, end: flip(from), climb, joins: !!last, blocked: null };
}
// ---- the route the player is building ----
// It can be laid from both ends. `front` runs from the first station; `tail` is laid backwards from the last one.
// `pieces` is whichever end is being worked on. When the two meet they become one line in `front`.
export class Track {
  constructor(terrain, trainId) {
    this.terrain = terrain; this.train = TRAINS[trainId]; this.trainId = trainId; this.front = []; this.tail = []; this.side = 'front'; this.lv = null;
    this.start = { ...terrain.A, g: 0 }; this.wall = false; this.reach = 1; this.n = 1;       // n = how many tracks the next piece gets
  }
  get pieces() { return this.side === 'front' ? this.front : this.tail; }
  set pieces(v) { if (this.side === 'front') this.front = v; else this.tail = v; }
  get start() { return this.side === 'front' ? this.origin : this.backStart; }
  set start(v) { this.origin = v; }
  get backStart() { const B = this.terrain.B; return flip({ ...B, y: B.levels ? B.levels[this.lv ?? 1] : B.y, g: 0 }); }
  headOf(side) { const l = side === 'front' ? this.front : this.tail; return l.length ? l[l.length - 1].end : side === 'front' ? this.origin : this.backStart; }
  get goal() { return this.side === 'back' ? flip(this.headOf('front')) : this.tail.length ? flip(this.headOf('back')) : this.terrain.B; }       // what the end being worked on has to reach
  get laid() { return [...this.front, ...this.tail]; }
  snapshot() { return { front: this.front.slice(), tail: this.tail.slice(), side: this.side, lv: this.lv }; }
  rollback(s) { this.front = s.front.slice(); this.tail = s.tail.slice(); this.side = s.side; this.lv = s.lv; }
  fork(pieces) { const T = new Track(this.terrain, this.trainId); T.origin = this.origin; T.side = this.side; T.lv = this.lv; T.front = this.front; T.tail = this.tail; T.wall = this.wall; T.pieces = pieces; return T; }
  // The tail turned round, so that it can follow the front: one entry per piece, samples in running order.
  turned(extra) { const l = extra ? [...this.tail, extra] : this.tail; return l.slice().reverse().map(p => ({ len: p.len, samples: p.samples.slice().reverse().map(s => ({ ...s, th: s.th + Math.PI, g: -s.g, k: -s.k, s: p.len - s.s })) })); }
  get head() { return this.pieces.length ? this.pieces[this.pieces.length - 1].end : this.start; }
  get done() { return this.front.length > 0 && !!this.front[this.front.length - 1].joins; }
  clash(p) {                                            // running into rails already laid
    const mine = [], A = this.start; let run = 0;        // back = distance behind the railhead
    for (let i = this.pieces.length - 1; i >= 0; i--) {
      const q = this.pieces[i];
      for (const m of q.samples) mine.push({ x: m.x, z: m.z, y: m.y, back: run + q.len - m.s });
      run += q.len;
    }
    for (let s = 8; s < WORLD.STUB; s += 8) mine.push({ x: A.x - Math.cos(A.th) * s, z: A.z - Math.sin(A.th) * s, y: A.y, back: run + s });
    if (!p.joins) for (const q of this.side === 'front' ? this.tail : this.front) for (const m of q.samples) mine.push({ x: m.x, z: m.z, y: m.y, back: 1e6 });
    for (const m of mine) for (const a of p.samples) {
      if (m.back + a.s < 52) continue;
      if (Math.abs(a.x - m.x) < 8 && Math.abs(a.z - m.z) < 8 && Math.abs(a.y - m.y) < 8) return true;
    }
    return false;
  }
  piece(id, grade, soft, n = this.n, wall = this.wall) {
    if (this.reach > 1 && !id.includes('@')) id += `@${this.reach}`;
    if (grade === 'fit' && this.terrain.zone) { const h = this.head, x = h.x + Math.cos(h.th) * 90, z = h.z + Math.sin(h.th) * 90; if (this.terrain.inCity(h.x, h.z) || this.terrain.inCity(x, z)) grade = h.y < this.terrain.at(h.x, h.z) - 4 ? 'under' : 'over'; }      // in town, Fit keeps to the level you are on
    const p = makePiece(pieceOf(id), this.aim ? { ...this.head, aim: this.aim } : this.head, grade, this.terrain, this.train, soft, this.razed(), n, wall);
    if (!p.blocked && this.laid.length > 1 && this.clash(p)) p.blocked = 'Runs into your own track';
    return p;
  }
  fan(grade, soft) { return PIECES.map(d => this.piece(d.id, grade, soft)); }
  connect(n = this.n) { if (this.tail.length || this.side === 'back') return this.meet(n); return makeConnect(this.head, this.terrain.B, this.terrain, this.train, this.razed(), n, false, this.wall); }
  // Close the gap between the two ends, and work out the whole line as one run from the first station.
  meet(n = this.n) {
    const a = this.headOf('front'), to = flip(this.headOf('back')), T = new Track(this.terrain, this.trainId); T.origin = this.origin; T.front = this.front.slice(); let l = null;
    if (this.tail.length) { const u = this.turned(), g = u[0].samples; to.g = g[g.length > 2 ? 1 : 0].g; l = makeConnect(a, to, this.terrain, this.train, this.razed(), n, false, this.wall); if (!l || l.why) return l && { why: /Station is/.test(l.why) ? 'The two ends are too far apart in height to join' : /face the station/.test(l.why) ? 'Turn to face the other end' : l.why }; l.joins = false; l.def = LINK; T.front.push(l); }
    if (this.tail.length) for (let i = this.tail.length - 1; i >= 0; i--) T.front.push(turn(this.tail[i], i ? this.tail[i - 1].end : this.backStart, !i));
    else { const z = makeConnect(a, { ...this.terrain.B, y: this.backStart.y, levels: null }, this.terrain, this.train, T.razed(), n, false, this.wall); if (!z || z.why) return z; T.front.push(z); l = z; }
    const back = this.side === 'back'; return { ...l, joins: true, merged: T.front, ...(back ? { samples: l.samples.slice().reverse(), end: { ...a } } : {}) };
  }
  razed(but) { if (!this.terrain.roof) return undefined; const s = new Set(); for (const p of this.laid) if (p !== but) for (const b of p.razed) s.add(b); return s; }
  // Local train only: which stops the line serves, with an optional extra piece. Remembered until the line changes.
  stations(extra) {
    if (!this.train.halts || !this.terrain.stops) return null; if (extra?.merged) return serve(extra.merged, this.terrain);
    if (this.tail.length || this.side === 'back') {                                   // two ends: a stop counts if either end serves it
      const back = this.side === 'back', a = serve(extra && !back ? [...this.front, extra] : this.front, this.terrain), b = serve(extra && back ? [...this.tail, extra] : this.tail, this.terrain); for (const q of a.list) { const o = b.list.find(z => z.stop === q.stop); if (!q.ok && (o.ok || o.why)) { q.ok = o.ok; q.why = o.why; } }
      return { ...a, tailServed: b.served, count: a.list.filter(q => q.ok).length, all: a.list.filter(q => q.ok), cost: a.cost + b.cost, razed: [...a.razed, ...b.razed] };
    }
    if (extra) return serve([...this.front, extra], this.terrain);
    const P = this.front, m = this.memo; if (m && m.p.length === P.length && m.p.every((q, i) => q === P[i])) return m.r; const r = serve(P, this.terrain); this.memo = { p: P.slice(), r }; return r;
  }
  add(p) { if (p.blocked) throw new Error(p.blocked); if (p.merged) { this.front = p.merged.slice(); this.tail = []; this.side = 'front'; } else this.pieces.push(p); return p; }
  undo() { return this.pieces.pop(); }
  // ---- changing the height of a joint already laid ----
  // Joint k is where piece k ends and piece k+1 begins. Every other joint keeps its height, so the change
  // stays local: the pieces either side take up the new slopes. Returns the new pieces, or why it cannot be done.
  regrade(k, y) {
    const P = this.pieces, T = this.fork(P.slice(0, k)); const max = this.train.maxGrade;
    for (let i = k; i < P.length; i++) {
      const old = P[i], h = T.head; T.wall = +old.wall || 0; const goal = i === k ? y : old.end.y; let p;
      if (i > k + 1 && Math.abs(h.g - P[i - 1].end.g) < 1e-7) { T.pieces.push(...P.slice(i)); break; }      // the ripple has died out
      if (old.def.id === 'link') { p = makeConnect(h, { ...old.end, y: goal }, this.terrain, this.train, T.razed(), old.n, false, old.wall); if (!p || p.why) return { why: p?.why || 'The two halves would no longer meet' }; p.joins = false; p.def = LINK; }
      else if (old.joins) { p = T.connect(old.n); if (!p || p.why) return { why: p?.why || 'The station join would not fit' }; }
      else {
        const L = old.len, e = Math.min(BUILD.EASE, L * .6), G = slopeToGrade((goal - h.y - h.g * e / 2) / (L - e / 2));
        if (Math.abs(G) > max + 1e-6) return { why: `That needs a ${Math.abs(G).toFixed(1)}% slope. This train's limit is ${max}%`, G };
        p = T.piece(old.def.id, G, undefined, old.n); if (p.blocked) return { why: p.blocked };
      }
      T.pieces.push(p);
    }
    return { pieces: T.pieces };
  }
  // Banks or retaining walls (bit 1), steel or brick bridges (bit 2) for the pieces on both sides of joint k, or for all
  // pieces when k is null. The rails stay where they are.
  edges(k, on, bit = 1) {
    const P = this.pieces.slice(); for (const i of k === null ? P.keys() : [k, k + 1]) { const p = P[i]; if (!p || !!(p.wall & bit) === !!on) continue; const wall = on ? p.wall | bit : p.wall & ~bit; const S = p.samples.map(s => ({ ...s })), rest = this.razed(p), w = works(S, this.terrain, this.train.costMul, rest, p.n, wall); if (w.bad) return w.bad; P[i] = { ...p, ...w, samples: S, streets: streets(S, this.terrain), wall, blocked: null }; }
    this.pieces = P; return null;
  }
  // Move joint k as close to y as the rules allow. Returns { moved, why }.
  setJoint(k, y) {
    const now = this.pieces[k].end.y; let r = this.regrade(k, y); if (r.pieces) { this.pieces = r.pieces; return { moved: Math.abs(y - now) > 1e-9 }; }
    const why = r.why; let ok = null, a = now, b = y; for (let i = 0; i < 9; i++) { const m = (a + b) / 2, q = this.regrade(k, m); if (q.pieces) { ok = q.pieces; a = m; } else b = m; }
    if (ok && Math.abs(a - now) > .05) { this.pieces = ok; return { moved: true, why }; } return { moved: false, why };
  }
  // Height that gives the same slope on both sides of joint k: one steady climb instead of a hump or a dip.
  evenHeight(k) {
    const a = this.pieces[k], b = this.pieces[k + 1]; if (!b) return a.end.y; const h = k ? this.pieces[k - 1].end : this.start, y1 = b.end.y, e = (L) => Math.min(BUILD.EASE, L * .6), slope = (y0, g0, y, L) => (y - y0 - g0 * e(L) / 2) / (L - e(L) / 2);
    let lo = Math.min(h.y, y1) - 60, hi = Math.max(h.y, y1) + 60; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, g = slope(h.y, h.g, m, a.len); if (g > slope(m, g, y1, b.len)) hi = m; else lo = m; } return (lo + hi) / 2;
  }
  serialize() { return this.tail.length ? { f: this.list(this.front), b: this.list(this.tail), lv: this.lv, side: this.side } : this.list(this.front); }
  list(l) { const N = (p) => p.n + (+p.wall || 0) * 10; return l.map(p => p.src ? ['rev', p.src.G, N(p), [p.end.x, p.end.z, p.end.th, p.end.y, p.end.g], p.src.id, p.joins ? 1 : 0] : p.def.id === 'link' ? ['link', 0, N(p), [p.end.x, p.end.z, p.end.th, p.end.y, p.end.g]] : p.joins ? ['join', 0, N(p)] : N(p) > 1 ? [p.def.id, p.G, N(p)] : [p.def.id, p.G]); }
  restore(list) {
    if (!Array.isArray(list)) { this.lv = list.lv; this.side = 'front'; this.restore(list.f); this.side = 'back'; this.restore(list.b); this.side = list.side || 'front'; return; }
    const now = this.wall, far = this.reach; this.reach = 1; for (const [id, G, code = 1, e, was, last] of list) {                   // code: tracks, plus 10 for retaining walls and 20 for brick bridges
      const n = code % 10, wall = this.wall = Math.floor(code / 10);
      if (id === 'rev') { const a = flip({ x: e[0], z: e[1], th: e[2], y: e[3], g: e[4] }); this.pieces.push(turn(makePiece(pieceOf(was), a, G, this.terrain, this.train, 1.5, this.razed(), n, wall), a, last)); continue; }
      if (id === 'link') { const p = makeConnect(this.head, { x: e[0], z: e[1], th: e[2], y: e[3], g: e[4] }, this.terrain, this.train, this.razed(), n, true, wall); if (!p || p.why) break; p.joins = false; p.def = LINK; this.pieces.push(p); continue; }
      const p = id === 'join' ? this.connect(n) : this.piece(id, G, undefined, n);
      if (!p || p.why || p.blocked) break;
      this.pieces.push(p);
    } this.wall = now; this.reach = far;
  }
  totals() {
    const t = { len: 0, climb: 0, drop: 0, cost: 0, bridge: 0, tunnel: 0, steep: 0, minR: Infinity, razed: 0 };
    for (const p of this.laid) {
      t.len += p.len; t.climb += p.climb; t.cost += p.cost; t.bridge += p.bridge; t.tunnel += p.tunnel; t.razed += p.razed.length;
      t.steep = Math.max(t.steep, slopeToGrade(Math.max(...p.samples.map(s => s.g)))); t.minR = Math.min(t.minR, p.minR);
    }
    const st = this.stations(); if (st) { t.cost += st.cost; t.razed += st.razed.length; t.stops = st.count ?? st.served.length; }
    return t;
  }
}

// One continuous line from the back of station A to the buffers at station B, for running trains.
export class Path {
  constructor(track, includeB = track.done, extra) {
    const { A, B } = track.terrain, pts = [], stub = (P, a, b) => { for (let s = a; s <= b; s += 6) pts.push({ x: P.x + Math.cos(P.th) * s, z: P.z + Math.sin(P.th) * s, y: P.y, th: P.th, k: 0, g: 0, w: 0, s: 0, gy: P.y }); };
    stub(A, -WORLD.STUB, -6);
    this.from = WORLD.STUB;
    const own = track.front || track.pieces; for (const q of extra ? [...own, ...(Array.isArray(extra) ? extra : [extra])] : own) for (let i = pts.length > WORLD.STUB / 6 ? 1 : 0; i < q.samples.length; i++) { const c = { ...q.samples[i] }, o = pts[pts.length - 1].th; c.th += Math.round((o - c.th) / (2 * Math.PI)) * 2 * Math.PI; pts.push(c); }
    const ends = includeB || extra?.joins || (Array.isArray(extra) && extra.joins);
    if (ends) {                      // keep the heading continuous after a spiral
      const e = pts[pts.length - 1].th, th = B.th + Math.round((e - B.th) / (2 * Math.PI)) * 2 * Math.PI;
      const y = pts[pts.length - 1].y, w = B.levels ? (y < B.y ? TUNNEL : BRIDGE) : 0, m = pts.length; stub({ ...B, y, th }, 6, WORLD.STUB); if (w) for (let i = m; i < pts.length; i++) { pts[i].w = w; pts[i].gy = B.y; }
    }
    let s = 0; pts[0].s = 0;
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; s += Math.hypot(b.x - a.x, b.z - a.z); b.s = s; }
    tidy(pts, true);
    this.pts = pts; this.len = s; this.to = ends ? s - WORLD.STUB : s; this.i = 0;
  }
  at(s, o = {}) {
    const P = this.pts; s = clamp(s, 0, this.len);
    let i = this.i; if (i >= P.length - 1) i = 0;
    while (i > 0 && P[i].s > s) i--;
    while (i < P.length - 2 && P[i + 1].s < s) i++;
    this.i = i;
    const a = P[i], b = P[i + 1], t = clamp((s - a.s) / (b.s - a.s || 1), 0, 1);
    o.x = a.x + (b.x - a.x) * t; o.y = a.y + (b.y - a.y) * t; o.z = a.z + (b.z - a.z) * t;
    o.th = a.th + (b.th - a.th) * t; o.g = a.g + (b.g - a.g) * t; o.h = (a.h || 0) + ((b.h || 0) - (a.h || 0)) * t; o.k = t < .5 ? a.k : b.k; o.w = t < .5 ? a.w : b.w; o.s = s;
    return o;
  }
}
