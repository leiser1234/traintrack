import { ENGINES, CARS, TRAINS, STOP, SCALE, WORLD, slopeToGrade, BUILD, gradeToSlope } from './config.js';
import { Path } from './track.js';
import { clamp } from './noise.js';

const G = 9.81, ROLL = 0.004, CURVE = 0.7;             // CURVE/R(m): standard curve resistance rule
export const curveSpeed = (R, H = SCALE.H) => 4.47 * Math.sqrt(R * H);          // km/h for a radius in world units

// Turn a workshop consist into something with mass and muscle.
export function specOf(trainId, consist) {
  const T = TRAINS[trainId], v = [];
  if (trainId === 'steam') {
    const e = ENGINES[consist.engine]; v.push({ type: consist.engine, len: e.len, mass: e.mass });
    let load = 0, pax = 0;
    for (const c of consist.cars) { const k = CARS[c]; v.push({ type: c, len: k.len, mass: k.tare + k.load + k.pax * .08 }); load += k.load; pax += k.pax; }
    return done({ v, TE: e.TE, P: e.P, vmax: consist.cars.some(c => c !== 'coach') ? Math.min(e.vmax, consist.engine === 'diesel' ? 95 : 80) : e.vmax, load, pax, drag: 7 + consist.cars.length, T });
  }
  if (trainId === 'local') { const n = consist.cars; for (let i = 0; i < n; i++) v.push({ type: 'metro', len: T.carLen, mass: T.carMass + T.paxCar * .04 }); return done({ v, TE: T.TE * n, P: T.P * n, vmax: T.vmax, load: 0, pax: n * T.paxCar, drag: 5 + n, T }); }
  v.push({ type: 'end', len: T.endLen, mass: T.endMass });
  for (let i = 0; i < consist.mids; i++) v.push({ type: 'mid', len: T.midLen, mass: T.midMass });
  v.push({ type: 'end', len: T.endLen, mass: T.endMass, flip: true });
  return done({ v, TE: T.TE, P: T.P, vmax: T.vmax, load: 0, pax: consist.mids * T.paxMid + 2 * T.paxEnd, drag: 6 + consist.mids * .5, T });
}
function done(s) { let o = 0, m = 0; for (const c of s.v) { c.off = o; o += c.len; m += c.mass; } s.len = o; s.mass = m; return s; }

const resistAt = (p, H = SCALE.H) => slopeToGrade(p.g) / 100 + (Math.abs(p.k) > 1e-6 ? CURVE / (H / Math.abs(p.k)) : 0);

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
  constructor(path, spec, { stop = true, halts = [] } = {}) {
    this.H = path.H || SCALE.H;                             // metres in one world unit on this map
    this.path = path; this.spec = spec; this.s = path.from - 8; this.v = 0; this.t = 0; this.state = 'run'; this.top = 0; this.stuck = 0;
    this.stop = stop ? path.len - 14 : path.len; this.o = {};
    const P = path.pts, n = P.length, lim = new Float32Array(n);
    for (let i = 0; i < n; i++) lim[i] = Math.min(spec.vmax, Math.abs(P[i].k) > 1e-6 ? curveSpeed(1 / Math.abs(P[i].k), this.H) : 999) / 3.6;
    this.free = lim; this.end = stop; this.halts = halts.slice(); this.waiting = 0; this.k = 0; this.aim();
  }
  // Speed limits back from the next place to stop: a platform if there is one, otherwise the terminus.
  aim() {
    const P = this.path.pts, n = P.length, lim = this.lim = Float32Array.from(this.free), b = 2 * this.spec.T.brake * this.H, to = this.goal = this.halts.length ? this.halts[0].s : this.stop;
    if (this.end || this.halts.length) for (let i = n - 1; i >= 0 && P[i].s > to; i--) lim[i] = 0;
    for (let i = n - 2; i >= 0; i--) lim[i] = Math.min(lim[i], P[i].s <= to && P[i + 1].s > to && (this.end || this.halts.length) ? Math.sqrt(b * (to - P[i].s)) : Math.sqrt(lim[i + 1] ** 2 + b * (P[i + 1].s - P[i].s)));
  }
  limit() {
    const P = this.path.pts; let i = this.k;
    while (i < P.length - 2 && P[i + 1].s < this.s) i++; this.k = i;
    if (P[i + 1].s > this.goal && (this.end || this.halts.length)) return Math.min(this.free[i], Math.sqrt(2 * this.spec.T.brake * Math.max(0, this.goal - this.s) * this.H) + .12);
    const b = this.lim[i + 1], ds = Math.max(0, P[i + 1].s - this.s) * this.H;
    return Math.min(Math.sqrt(b * b + 2 * this.spec.T.brake * ds), Math.max(this.lim[i], b));
  }
  step(dt) {
    if (this.state !== 'run') return;
    if (this.waiting > 0) { this.waiting -= dt; this.t += dt; this.v = this.a = this.effort = 0; if (this.waiting <= 0) { this.halts.shift(); this.at = null; this.aim(); } return; }
    const { spec, path, o } = this; let R = 0;
    for (const c of spec.v) { path.at(this.s - c.off - c.len / 2, o); R += c.mass * G * (ROLL + resistAt(o, this.H)); }
    R += .0006 * spec.drag * this.v * this.v;                                  // kN
    this.grade = slopeToGrade(path.at(this.s - spec.len / 2, o).g);
    const target = Math.min(this.limit(), this.cap ?? 999), TE = Math.min(spec.TE, spec.P / Math.max(this.v, .5));
    let a = (TE - R) / spec.mass; this.effort = 1;
    if (this.v + a * dt > target) { a = clamp((target - this.v) / dt, -spec.T.brake * 1.6, a); this.effort = clamp((a * spec.mass + R) / TE, 0, 1); }
    a = Math.min(a, spec.T.accel);
    this.a = a; this.v = Math.max(0, this.v + a * dt); this.s += this.v * dt / this.H; this.t += dt; this.top = Math.max(this.top, this.v * 3.6);
    if (this.halts.length && this.s >= this.halts[0].s - .35) { this.v = 0; this.at = this.halts[0]; this.waiting = STOP.halt; return; }
    if (this.s >= this.stop - .4) { this.state = 'arrived'; this.v = 0; }
    else if (this.v < .15 && (TE - R) <= 0) { this.stuck += dt; if (this.stuck > 6) { this.state = 'stalled'; this.stallGrade = this.grade; } }
    else this.stuck = 0;
  }
}

// Where the front of the train stops so that it stands centred on each platform.
export const haltsFor = (path, spec, st) => st ? st.served.map(q => ({ s: path.from + q.d + spec.len / 2, name: q.stop.name, i: q.stop.i })) : [];
// The whole line as far as it is known, with a dead straight guess across the gap. flat: leave the gap level.
export function wholePath(track, extra, flat) {
  if (extra?.merged) return new Path({ terrain: track.terrain, front: extra.merged, done: true }, true); if (track.done || (extra?.joins && track.side !== 'back')) return new Path(track, true, extra);
  const back = track.side === 'back', a = extra && !back ? extra.end : track.headOf('front'), T = extra && back ? extra.end : track.tail.length || back ? track.headOf('back') : track.terrain.B, d = Math.hypot(T.x - a.x, T.z - a.z), m = gradeToSlope(track.train.maxGrade), g = flat ? 0 : clamp((T.y - a.y) / Math.max(d, 1), -m, m), th = Math.atan2(T.z - a.z, T.x - a.x), S = [];
  for (let s = 0; s <= d; s += 20) S.push({ x: a.x + Math.cos(th) * s, z: a.z + Math.sin(th) * s, y: a.y + g * s, th, g, k: 0, w: 0, s }); const list = [...(extra && !back ? [extra] : []), { samples: S, len: d }, ...track.turned(back ? extra : null)]; list.joins = true;
  return new Path({ terrain: track.terrain, front: track.front, done: false }, true, list);
}
// Trip time for a finished line, or for an unfinished one as if the rest were dead straight.
export function estimate(track, spec, extra) {
  const path = wholePath(track, extra);
  const st = track.stations?.(extra), r = new Run(path, spec, { halts: haltsFor(path, spec, st) }), missed = st ? (st.list.length - st.served.length) * (STOP.halt + 25) : 0; let n = 0;     // allow for stops not reached yet
  while (r.state === 'run' && n++ < 6000) r.step(1);
  return { time: r.state === 'arrived' ? r.t + missed : Infinity, top: r.top, avg: r.state === 'arrived' ? (path.len - path.from) * SCALE.H / r.t * 3.6 : 0, state: r.state };
}
