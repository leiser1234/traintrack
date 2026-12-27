import { ENGINES, CARS, TRAINS, SCALE, WORLD, slopeToGrade, BUILD, gradeToSlope } from './config.js';
import { Path } from './track.js';
import { clamp } from './noise.js';

const G = 9.81, ROLL = 0.004, CURVE = 0.7;             // CURVE/R(m): standard curve resistance rule
export const curveSpeed = (R) => 4.47 * Math.sqrt(R * SCALE.H);          // km/h for a radius in world units

// Turn a workshop consist into something with mass and muscle.
export function specOf(trainId, consist) {
  const T = TRAINS[trainId], v = [];
  if (trainId === 'steam') {
    const e = ENGINES[consist.engine]; v.push({ type: consist.engine, len: e.len, mass: e.mass });
    let load = 0, pax = 0;
    for (const c of consist.cars) { const k = CARS[c]; v.push({ type: c, len: k.len, mass: k.tare + k.load + k.pax * .08 }); load += k.load; pax += k.pax; }
    return done({ v, TE: e.TE, P: e.P, vmax: consist.cars.some(c => c !== 'coach') ? Math.min(e.vmax, 80) : e.vmax, load, pax, drag: 7 + consist.cars.length, T });
  }
  v.push({ type: 'end', len: T.endLen, mass: T.endMass });
  for (let i = 0; i < consist.mids; i++) v.push({ type: 'mid', len: T.midLen, mass: T.midMass });
  v.push({ type: 'end', len: T.endLen, mass: T.endMass, flip: true });
  return done({ v, TE: T.TE, P: T.P, vmax: T.vmax, load: 0, pax: consist.mids * T.paxMid + 2 * T.paxEnd, drag: 6 + consist.mids * .5, T });
}
function done(s) { let o = 0, m = 0; for (const c of s.v) { c.off = o; o += c.len; m += c.mass; } s.len = o; s.mass = m; return s; }

const resistAt = (p) => slopeToGrade(p.g) / 100 + (Math.abs(p.k) > 1e-6 ? CURVE / (SCALE.H / Math.abs(p.k)) : 0);

// Heaviest freight that can restart anywhere on this line. The worst train-length of track decides it.
export function maxLoad(path, engineId = 'consolidation') {
  const e = ENGINES[engineId], W = 95; let worst = 0, at = 0;
  const step = 5, n = Math.floor(path.len / step), r = new Float32Array(n + 1), k = Math.round(W / step), o = {};
  let sum = 0;
  for (let i = 0; i <= n; i++) {
    r[i] = resistAt(path.at(i * step, o)); sum += r[i]; if (i >= k) sum -= r[i - k];
    const a = sum / k; if (a > worst) { worst = a; at = i * step - W / 2; }
  }
  const gross = e.TE / (G * (ROLL + worst)) - e.mass;
  return { tons: clamp(gross * 60 / 80, 0, TRAINS.steam.maxCars * 60), ruling: worst * 100, at };
}

export class Run {
  constructor(path, spec, { stop = true } = {}) {
    this.path = path; this.spec = spec; this.s = path.from - 8; this.v = 0; this.t = 0; this.state = 'run'; this.top = 0; this.stuck = 0;
    this.stop = stop ? path.len - 14 : path.len; this.o = {};
    const P = path.pts, n = P.length, lim = new Float32Array(n);
    for (let i = 0; i < n; i++) lim[i] = Math.min(spec.vmax, Math.abs(P[i].k) > 1e-6 ? curveSpeed(1 / Math.abs(P[i].k)) : 999) / 3.6;
    if (stop) for (let i = n - 1; i >= 0 && P[i].s > this.stop; i--) lim[i] = 0;
    for (let i = n - 2; i >= 0; i--) lim[i] = Math.min(lim[i], Math.sqrt(lim[i + 1] ** 2 + 2 * spec.T.brake * (P[i + 1].s - P[i].s) * SCALE.H));
    this.lim = lim; this.k = 0;
  }
  limit() {
    const P = this.path.pts; let i = this.k;
    while (i < P.length - 2 && P[i + 1].s < this.s) i++; this.k = i;
    const b = this.lim[i + 1], ds = Math.max(0, P[i + 1].s - this.s) * SCALE.H;
    return Math.min(Math.sqrt(b * b + 2 * this.spec.T.brake * ds), Math.max(this.lim[i], b));
  }
  step(dt) {
    if (this.state !== 'run') return;
    const { spec, path, o } = this; let R = 0;
    for (const c of spec.v) { path.at(this.s - c.off - c.len / 2, o); R += c.mass * G * (ROLL + resistAt(o)); }
    R += .0006 * spec.drag * this.v * this.v;                                  // kN
    this.grade = slopeToGrade(path.at(this.s - spec.len / 2, o).g);
    const target = this.limit(), TE = Math.min(spec.TE, spec.P / Math.max(this.v, .5));
    let a = (TE - R) / spec.mass; this.effort = 1;
    if (this.v + a * dt > target) { a = clamp((target - this.v) / dt, -spec.T.brake * 1.6, a); this.effort = clamp((a * spec.mass + R) / TE, 0, 1); }
    a = Math.min(a, spec.T.accel);
    this.a = a; this.v = Math.max(0, this.v + a * dt); this.s += this.v * dt / SCALE.H; this.t += dt; this.top = Math.max(this.top, this.v * 3.6);
    if (this.s >= this.stop - .4) { this.state = 'arrived'; this.v = 0; }
    else if (this.v < .15 && (TE - R) <= 0) { this.stuck += dt; if (this.stuck > 6) { this.state = 'stalled'; this.stallGrade = this.grade; } }
    else this.stuck = 0;
  }
}

// Trip time for a finished line, or for an unfinished one as if the rest were dead straight.
export function estimate(track, spec, extra) {
  const head = extra ? extra.end : track.head, B = track.terrain.B; let path;
  if (track.done || extra?.joins) path = new Path(track, true, extra);
  else {
    const d = Math.hypot(B.x - head.x, B.z - head.z), m = gradeToSlope(track.train.maxGrade), g = clamp((B.y - head.y) / Math.max(d, 1), -m, m), th = Math.atan2(B.z - head.z, B.x - head.x), S = [];
    for (let s = 0; s <= d; s += 20) S.push({ x: head.x + Math.cos(th) * s, z: head.z + Math.sin(th) * s, y: head.y + g * s, th, g, k: 0, w: 0, s });
    const tail = { samples: S, joins: true };
    path = new Path({ terrain: track.terrain, pieces: extra ? [...track.pieces, extra] : track.pieces, done: false }, true, tail);
  }
  const r = new Run(path, spec); let n = 0;
  while (r.state === 'run' && n++ < 6000) r.step(1);
  return { time: r.state === 'arrived' ? r.t : Infinity, top: r.top, avg: r.state === 'arrived' ? (path.len - path.from) * SCALE.H / r.t * 3.6 : 0, state: r.state };
}
