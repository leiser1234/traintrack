import { WORLD, BUILD, COST, PIECES, PIECE, TRAINS, SCALE, gradeToSlope, slopeToGrade } from './config.js';
import { clamp } from './noise.js';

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
function works(samples, terrain, mul, already) {
  for (const p of samples) { p.gy = terrain.at(p.x, p.z); const d = p.y - p.gy; p.w = d < -terrain.tunnelAt ? TUNNEL : p.gy < WORLD.WATER + .3 || d > BUILD.BRIDGE_AT ? BRIDGE : GROUND; }
  tidy(samples);
  let cost = 0, bridge = 0, tunnel = 0, bad = null, maxH = 0, land = 0, razed = null;
  for (let i = 0; i < samples.length; i++) {
    const p = samples[i], d = p.y - p.gy, wet = p.gy < WORLD.WATER + .3;
    if (p.w !== TUNNEL && p.y < WORLD.WATER + BUILD.WATER_CLEAR && (wet || p.w === BRIDGE || p.y < 1.5)) bad = 'Too low over water';
    if (d > BUILD.MAX_BRIDGE) bad = 'Too high above the ground';
    if (p.x < 12 || p.z < 12 || p.x > terrain.W - 12 || p.z > terrain.D - 12) bad = 'Off the edge of the map';
    if (p.w !== TUNNEL && terrain.roof) {                  // buildings: fly over them, tunnel under them, or pay to clear them
      const b = terrain.building(p.x, p.z); if (b && p.y - 2.5 < b.top && (b.kind !== 'road' || p.y > b.y - 9)) { if (b.solid) bad = b.kind === 'road' ? 'Hits the road bridge' : 'Runs into a tower'; else if (!already?.has(b.id) && !(razed ||= new Set()).has(b.id)) { razed.add(b.id); land += b.val; } }
    }
    maxH = Math.max(maxH, d);
    if (!i) continue;
    const ds = p.s - samples[i - 1].s;
    if (p.w === BRIDGE) { cost += ds * (COST.bridge + COST.bridgeH * Math.max(0, d)); bridge += ds; }
    else if (p.w === TUNNEL) { cost += ds * COST.tunnel; tunnel += ds; }
    else cost += ds * (COST.ground + COST.earth * Math.pow(Math.abs(d), 1.5) + (terrain.inCity(p.x, p.z) ? COST.street : 0));
  }
  return { cost: cost * mul + land, land, razed: razed ? [...razed] : [], bridge, tunnel, bad, maxH };
}

function finish(def, samples, terrain, train, extra, already) {
  const w = works(samples, terrain, train.costMul, already), n = samples.length - 1, e = samples[n], L = e.s;
  let gMax = -9, gMin = 9, kMax = 0, climb = 0;
  for (let i = 0; i <= n; i++) {
    const p = samples[i];
    gMax = Math.max(gMax, p.g); gMin = Math.min(gMin, p.g); kMax = Math.max(kMax, Math.abs(p.k));
    if (i) climb += Math.max(0, p.y - samples[i - 1].y);
  }
  return { def, samples, len: L, end: { x: e.x, z: e.z, th: e.th, y: e.y, g: e.g }, ...w,
    grade: slopeToGrade(Math.abs(gMin) > gMax ? gMin : gMax), minR: kMax ? 1 / kMax : Infinity, climb, blocked: w.bad, ...extra };
}

// Pick the slope that suits the land: cheap to build, near ground at the far end, no steeper than it has to be.
function fitGrade(arcs, pose, terrain, train, soft) {
  const max = train.maxGrade, S = walk(pose, arcs, 8), e = S[S.length - 1];
  const look = []; for (let i = 0; i <= 4; i++) look.push(terrain.at(e.x + Math.cos(e.th) * i * 18, e.z + Math.sin(e.th) * i * 18));
  const ahead = look.reduce((a, b) => a + Math.max(b, WORLD.WATER + BUILD.WATER_CLEAR + 1), 0) / look.length;
  let best = 0, bs = Infinity;
  for (let G = -max; G <= max + 1e-6; G += .25) {
    profile(S, pose.y, pose.g, gradeToSlope(G));
    const w = works(S, terrain, train.costMul), miss = Math.abs(e.y - ahead);
    const score = w.cost / train.costMul + (w.bad ? 50 : 0) + miss * .09 + e.s * .014 * Math.max(0, Math.abs(G) - soft) ** 1.2 + e.s * .002 * Math.abs(G);
    if (score < bs) { bs = score; best = G; }
  }
  return best;
}

export function makePiece(def, pose, grade, terrain, train, soft = 1.5, already) {
  const arcs = shapeOf(def);
  const G = grade === 'fit' ? fitGrade(arcs, pose, terrain, train, soft) : clamp(grade, -train.maxGrade, train.maxGrade);
  const S = walk(pose, arcs, BUILD.SAMPLE);
  profile(S, pose.y, pose.g, gradeToSlope(G));
  const p = finish(def, S, terrain, train, { G }, already);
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
const CONNECT = { id: 'join', name: 'Join the station', kind: 'join' };
export function makeConnect(pose, B, terrain, train, already) {
  const dist = Math.hypot(B.x - pose.x, B.z - pose.z);
  if (dist > BUILD.CONNECT_RANGE || dist < 4) return null;
  const arcs = biarc(pose, B);
  if (!arcs || arcs.some(a => !(a.len > 0) || a.len > 500 || Math.abs(a.k * a.len) > 2.2)) return { why: 'Turn to face the station' };
  const L = arcs[0].len + arcs[1].len, R = Math.min(...arcs.map(a => a.k ? 1 / Math.abs(a.k) : Infinity));
  if (R < train.minR) return { why: 'Too sharp a turn to join from here' };
  const T = Math.min(BUILD.EASE, L * .4), g = (B.y - pose.y - pose.g * T / 2) / (L - T);
  if (Math.abs(slopeToGrade(g)) > train.maxGrade + .01) return { why: `Station is ${Math.round(Math.abs(B.y - pose.y) * SCALE.V)} m ${B.y > pose.y ? 'above' : 'below'} you. Too steep to join` };
  const S = walk(pose, arcs, BUILD.SAMPLE);
  profile(S, pose.y, pose.g, g, 0);
  const p = finish(CONNECT, S, terrain, train, { G: slopeToGrade(g), joins: true }, already);
  return p.blocked ? { why: p.blocked } : p;
}

// ---- the route the player is building ----
export class Track {
  constructor(terrain, trainId) {
    this.terrain = terrain; this.train = TRAINS[trainId]; this.trainId = trainId; this.pieces = [];
    this.start = { ...terrain.A, g: 0 };
  }
  get head() { return this.pieces.length ? this.pieces[this.pieces.length - 1].end : this.start; }
  get done() { return this.pieces.length > 0 && !!this.pieces[this.pieces.length - 1].joins; }
  clash(p) {                                            // running into rails already laid
    const mine = [], A = this.start; let run = 0;        // back = distance behind the railhead
    for (let i = this.pieces.length - 1; i >= 0; i--) {
      const q = this.pieces[i];
      for (const m of q.samples) mine.push({ x: m.x, z: m.z, y: m.y, back: run + q.len - m.s });
      run += q.len;
    }
    for (let s = 8; s < WORLD.STUB; s += 8) mine.push({ x: A.x - Math.cos(A.th) * s, z: A.z - Math.sin(A.th) * s, y: A.y, back: run + s });
    for (const m of mine) for (const a of p.samples) {
      if (m.back + a.s < 52) continue;
      if (Math.abs(a.x - m.x) < 8 && Math.abs(a.z - m.z) < 8 && Math.abs(a.y - m.y) < 8) return true;
    }
    return false;
  }
  piece(id, grade, soft) {
    const p = makePiece(PIECE[id], this.head, grade, this.terrain, this.train, soft, this.razed());
    if (!p.blocked && this.pieces.length > 1 && this.clash(p)) p.blocked = 'Runs into your own track';
    return p;
  }
  fan(grade, soft) { return PIECES.map(d => this.piece(d.id, grade, soft)); }
  connect() { return makeConnect(this.head, this.terrain.B, this.terrain, this.train, this.razed()); }
  razed() { if (!this.terrain.roof) return undefined; const s = new Set(); for (const p of this.pieces) for (const b of p.razed) s.add(b); return s; }
  add(p) { if (p.blocked) throw new Error(p.blocked); this.pieces.push(p); return p; }
  undo() { return this.pieces.pop(); }
  // ---- changing the height of a joint already laid ----
  // Joint k is where piece k ends and piece k+1 begins. Every other joint keeps its height, so the change
  // stays local: the pieces either side take up the new slopes. Returns the new pieces, or why it cannot be done.
  regrade(k, y) {
    const P = this.pieces, T = new Track(this.terrain, this.trainId); T.pieces = P.slice(0, k); const max = this.train.maxGrade;
    for (let i = k; i < P.length; i++) {
      const old = P[i], h = T.head, goal = i === k ? y : old.end.y; let p;
      if (i > k + 1 && Math.abs(h.g - P[i - 1].end.g) < 1e-7) { T.pieces.push(...P.slice(i)); break; }      // the ripple has died out
      if (old.joins) { p = T.connect(); if (!p || p.why) return { why: p?.why || 'The station join would not fit' }; }
      else {
        const L = old.len, e = Math.min(BUILD.EASE, L * .6), G = slopeToGrade((goal - h.y - h.g * e / 2) / (L - e / 2));
        if (Math.abs(G) > max + 1e-6) return { why: `That needs a ${Math.abs(G).toFixed(1)}% slope. This train's limit is ${max}%`, G };
        p = T.piece(old.def.id, G); if (p.blocked) return { why: p.blocked };
      }
      T.pieces.push(p);
    }
    return { pieces: T.pieces };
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
  serialize() { return this.pieces.map(p => p.joins ? ['join'] : [p.def.id, p.G]); }
  restore(list) {
    for (const [id, G] of list) {
      const p = id === 'join' ? this.connect() : this.piece(id, G);
      if (!p || p.why || p.blocked) break;
      this.pieces.push(p);
    }
  }
  totals() {
    const t = { len: 0, climb: 0, drop: 0, cost: 0, bridge: 0, tunnel: 0, steep: 0, minR: Infinity, razed: 0 };
    for (const p of this.pieces) {
      t.len += p.len; t.climb += p.climb; t.cost += p.cost; t.bridge += p.bridge; t.tunnel += p.tunnel; t.razed += p.razed.length;
      t.steep = Math.max(t.steep, slopeToGrade(Math.max(...p.samples.map(s => s.g)))); t.minR = Math.min(t.minR, p.minR);
    }
    return t;
  }
}

// One continuous line from the back of station A to the buffers at station B, for running trains.
export class Path {
  constructor(track, includeB = track.done, extra) {
    const { A, B } = track.terrain, pts = [], stub = (P, a, b) => { for (let s = a; s <= b; s += 6) pts.push({ x: P.x + Math.cos(P.th) * s, z: P.z + Math.sin(P.th) * s, y: P.y, th: P.th, k: 0, g: 0, w: 0, s: 0, gy: P.y }); };
    stub(A, -WORLD.STUB, -6);
    this.from = WORLD.STUB;
    for (const q of extra ? [...track.pieces, extra] : track.pieces) for (let i = pts.length > WORLD.STUB / 6 ? 1 : 0; i < q.samples.length; i++) pts.push({ ...q.samples[i] });
    if (includeB || extra?.joins) {                      // keep the heading continuous after a spiral
      const e = pts[pts.length - 1].th, th = B.th + Math.round((e - B.th) / (2 * Math.PI)) * 2 * Math.PI;
      stub({ ...B, th }, 6, WORLD.STUB);
    }
    let s = 0; pts[0].s = 0;
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; s += Math.hypot(b.x - a.x, b.z - a.z); b.s = s; }
    tidy(pts, true);
    this.pts = pts; this.len = s; this.to = includeB || extra?.joins ? s - WORLD.STUB : s; this.i = 0;
  }
  at(s, o = {}) {
    const P = this.pts; s = clamp(s, 0, this.len);
    let i = this.i; if (i >= P.length - 1) i = 0;
    while (i > 0 && P[i].s > s) i--;
    while (i < P.length - 2 && P[i + 1].s < s) i++;
    this.i = i;
    const a = P[i], b = P[i + 1], t = clamp((s - a.s) / (b.s - a.s || 1), 0, 1);
    o.x = a.x + (b.x - a.x) * t; o.y = a.y + (b.y - a.y) * t; o.z = a.z + (b.z - a.z) * t;
    o.th = a.th + (b.th - a.th) * t; o.g = a.g + (b.g - a.g) * t; o.k = t < .5 ? a.k : b.k; o.w = t < .5 ? a.w : b.w; o.s = s;
    return o;
  }
}
