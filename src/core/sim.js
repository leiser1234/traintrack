import { HUB, SCALE, change } from './config.js';
import { Run } from './physics.js'; import { FLEET, typeOf, specFor } from './fleet.js';
import { clamp, smooth } from './noise.js';

// Many trains on one network. Every train is driven by the same physics as a single one (Run); this file adds the
// signalman: who may enter which track, and when. Time is in seconds, distance in world units.
const PI = Math.PI, DWELL = 35, TURN = 45, CLEAR = 9;
export const offsetIn = (M, o) => M === 1 ? 0 : M === 2 ? 2.2 : M === 3 ? (o === 'freight' ? 0 : 4.4) : M === HUB.n ? 2.2 : o === 'stop' ? 6.6 : 2.2;       // right-hand running; freight has the middle of three; stopping trains take the platform side of four

// One way along a service, as a path a train can follow, cut into tracks and gates.
export class Way {
  // slots: for each step that is a stop at a major junction, the platform this train uses: { off, id }, off in the station's own frame
  constructor(net, steps, kind, calls, slots = []) {
    const pts = this.pts = [], T = this.tracks = [], g = net.graph(), last = steps.length - 1; let s = 0, th0 = null; this.halts = []; this.steps = steps;
    const role = (e) => kind === 'freight' ? 'freight' : e.st !== undefined && !calls.has(e.st) ? 'pass' : 'stop', stn = (i) => steps[i] && steps[i][0].st !== undefined ? steps[i] : null, side = (i) => slots[i] ? slots[i].off * steps[i][1] : offsetIn(steps[i][0].S[0].n, role(steps[i][0]));
    steps.forEach(([e, dir], si) => {
      const R = dir > 0 ? e.runs : e.runs.slice().reverse(), me = role(e), prev = stn(si - 1), next = stn(si + 1); if (e.st !== undefined && calls.has(e.st)) this.halts.push({ st: e.st, mid: s + e.len / 2, name: net.stations[e.st].name });
      // sideways from the middle, d after (or before) a change from `o` to our own rails; from the wrong side it goes over the crossover
      const ease = (d, L, X, o, own) => o * own < 0 && X > 0 ? d < L ? o + (-own - o) * smooth(0, 1, d / L) : d < L + X ? -own + 2 * own * smooth(0, 1, (d - L) / X) : own : d < L ? o + (own - o) * smooth(0, 1, d / L) : own;
      R.forEach((r, ri) => {
        const s0 = s + (dir > 0 ? r.d0 : e.len - r.d1), s1 = s + (dir > 0 ? r.d1 : e.len - r.d0), M0 = dir > 0 ? r.M0 : r.M1, M1 = dir > 0 ? r.M1 : r.M0, own = slots[si] ? side(si) : offsetIn(r.n, me), oa = slots[si] ? own : ri === 0 && prev ? side(si - 1) : offsetIn(M0, me), ob = slots[si] ? own : ri === R.length - 1 && next ? side(si + 1) : offsetIn(M1, me), [La, Xa] = change(M0, r.n, s1 - s0), [Lb, Xb] = change(M1, r.n, s1 - s0), hubA = M0 === HUB.n && r.n !== HUB.n, hubB = M1 === HUB.n && r.n !== HUB.n;
        const lane = r.n === 1 || (r.n === 3 && me === 'freight') ? 'x' : (dir > 0 ? '+' : '-') + (r.n === 4 ? (me === 'stop' ? 'p' : 't') : ''); T.push({ s0, s1, key: slots[si] ? `${r.id}#${slots[si].id}` : `${r.id}${lane}`, flip: !!slots[si] && dir < 0, bi: !slots[si] && lane === 'x', e, dir, run: r, da: hubA ? La + Xa : Math.abs(own - oa) > .1 ? La : 0, db: hubB ? Lb + Xb : Math.abs(own - ob) > .1 ? Lb : 0 });      // da, db: how far from each end the train has moved over to its own rails
        const idx = []; for (let i = r.i0; i <= r.i1; i++) idx.push(i); if (dir < 0) idx.reverse();
        for (const i of idx) { const q = e.S[i], sq = s + (dir > 0 ? q.d : e.len - q.d); if (pts.length && sq - pts[pts.length - 1].s < .01) continue; const o = sq - s0 < La + Xa ? ease(sq - s0, La, Xa, oa, own) : s1 - sq < Lb + Xb ? ease(s1 - sq, Lb, Xb, ob, own) : own;
          let th = q.th + (dir > 0 ? 0 : PI); if (th0 !== null) th += Math.round((th0 - th) / (2 * PI)) * 2 * PI; th0 = th; pts.push({ x: q.x - Math.sin(th) * o, z: q.z + Math.cos(th) * o, y: q.y, th, k: q.k * dir, g: q.g * dir, w: q.w, gy: q.gy, s: sq, o }); }
      }); s += e.len;
    });
    for (let i = 0, h = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; return Math.atan((b.o - a.o) / (b.s - a.s || 1)); }); i < pts.length; i++) pts[i].th += h[i];      // point along the rails while they move sideways
    this.len = s; this.i = 0; this.from = 0; this.H = net.terrain.scale?.H || SCALE.H;
    // gates stand wherever the track changes hands: at every junction, throat, and change in the number of tracks
    this.gates = []; for (let i = 0; i < T.length - 1; i++) { const a = T[i], b = T[i + 1], nd = a.e !== b.e ? (a.dir > 0 ? a.e.b : a.e.a) : null, node = nd ? nd.node : (net.g.mid ||= new Map()).get(this.midKey(a, b)) || this.newMid(net, a, b); const fwd = nd ? nd.side < 0 : a.dir > 0, ap = nd ? nd.node.apart : null; this.gates.push({ s: a.s1, stop: a.s1 - Math.max(ap ? ap[fwd ? -1 : 1] : 0, a.db), off: a.s1 + Math.max(ap ? ap[fwd ? 1 : -1] : 0, b.da), over: a.db + b.da > 0, node, kind, in: a.key, out: b.key, ea: a, eb: b, fwd, t: i + 1, way: this, hub: !!nd && nd.node.M === HUB.n }); }
  }
  midKey(a, b) { return [a.run.id, b.run.id].sort().join('|'); }
  newMid(net, a, b) { const n = { id: this.midKey(a, b), claims: [], out: null }; net.g.mid.set(n.id, n); return n; }
  at(s, o = {}) {
    const P = this.pts; s = clamp(s, 0, this.len); let i = this.i; if (i >= P.length - 1) i = 0; while (i > 0 && P[i].s > s) i--; while (i < P.length - 2 && P[i + 1].s < s) i++; this.i = i; const a = P[i], b = P[i + 1], t = clamp((s - a.s) / (b.s - a.s || 1), 0, 1);
    o.x = a.x + (b.x - a.x) * t; o.y = a.y + (b.y - a.y) * t; o.z = a.z + (b.z - a.z) * t; o.th = a.th + (b.th - a.th) * t; o.g = a.g + (b.g - a.g) * t; o.k = t < .5 ? a.k : b.k; o.w = t < .5 ? a.w : b.w; o.h = 0; o.s = s; return o;
  }
  // stopping places for a train this long
  stops(net, spec) { const n = this.halts.length; return this.halts.map((h, i) => ({ s: Math.min(this.len - 4, h.mid + spec.len / 2), name: h.name, i: h.st, end: i === n - 1 })); }
}

export { specFor };
// Where a train stands on a track. Platforms at a junction are used from both ends, so there it is always measured from the same one.
const note = (l, q, t, a, b) => { const w = t.s1 - t.s0; t.flip ? l.push(q, w - b, w - a) : l.push(q, a, b); };
const lat = (node, side, e) => node.out?.[side]?.find(o => o[0] === e)?.[2] ?? 0;
// At a major junction the rails themselves decide: two moves only wait for each other if they come too close anywhere.
const near = new Map();
function close(a, b) {
  const k = `${a.in}>${a.out}|${b.in}>${b.out}`; let v = near.get(k); if (v !== undefined) return v; const P = (g) => { const o = {}, l = []; for (let s = g.stop - 4; s <= g.off + 4; s += 4) { g.way.at(s, o); l.push([o.x, o.z]); } return l; }, A = P(a), B = P(b); v = false;
  for (let i = 0; i < A.length && !v; i++) for (let j = 1; j < B.length; j++) { const [x, z] = A[i], [p, q] = B[j - 1], dx = B[j][0] - p, dz = B[j][1] - q, t = clamp(((x - p) * dx + (z - q) * dz) / (dx * dx + dz * dz || 1), 0, 1); if ((p + dx * t - x) ** 2 + (q + dz * t - z) ** 2 < 3.7 * 3.7) { v = true; break; } } near.set(k, v); return v;
}
// Would these two moves through the same junction get in each other's way?
function foul(a, b) {
  if (a.in === b.in && a.out === b.out) return false; return a.hub ? close(a, b) : cross(a, b) || (a.node.out && close(a, b));
}
function cross(a, b) {
  if (a.in === b.in) return a.out !== b.out; if (a.out === b.out) return true; if (a.fwd === b.fwd) return true; if (a.over && b.over && a.kind === b.kind) return true; const f = a.fwd ? a : b, r = a.fwd ? b : a; if (!f.node.out) return false; if ((f.eb.e !== r.ea.e && (f.eb.bi || r.ea.bi)) || (f.ea.e !== r.eb.e && (f.ea.bi || r.eb.bi))) return true;      // a track in the middle is in everybody's way until the lines have parted
  return (f.eb.e !== r.ea.e && lat(f.node, 1, f.eb.e) < lat(f.node, 1, r.ea.e) - .5) || (f.ea.e !== r.eb.e && lat(f.node, -1, f.ea.e) < lat(f.node, -1, r.eb.e) - .5);
}

export class Sim {
  // services: { id, name, kind, stops: [station numbers], perHour, cars, offset (minutes), goal }
  constructor(net, services, { measure = 3600 } = {}) {
    this.net = net; this.H = net.terrain.scale?.H || SCALE.H; this.t = 0; this.trains = []; this.n = 0; this.state = 'run'; this.keys = new Map(); this.moved = 0; near.clear(); this.locks = new Map(); for (const n of net.graph().nodes.values()) n.claims = []; net.g.mid = new Map();
    this.sv = services.map(s => { s = { ...s, type: typeOf(s), kind: FLEET[typeOf(s)].freight ? 'freight' : 'local' };
      const spec = specFor(s), calls = new Set(s.stops.filter(i => !net.stations[i].gate)), there = net.route(s.stops); if (!there) return { ...s, open: false }; const back = there.slice().reverse().map(([e, d]) => [e, -d]); const dirs = [there, back].map((r, d) => { const legs = this.parts(r, calls, s).map(p => new Way(net, p.steps, s.kind, p.calls, p.slots)); return { way: legs[0], legs, free: 0, due: [], next: s.offset * 60 + (d ? 1800 / s.perHour : 0) }; });
      for (const d of dirs) { d.free = TURN * (d.legs.length - 1); for (const w of d.legs) { const r = this.run(w, spec); let n = 0; while (r.state === 'run' && n++ < 20000) r.step(1); d.free += r.state === 'arrived' ? r.t : Infinity; d.why = r.state; } }
      return { ...s, open: true, spec, dirs, stat: { done: 0, volume: 0, late: 0, worst: 0, held: 0, waits: {} } };
    });
    this.closed = this.sv.filter(s => !s.open || s.dirs.some(d => d.free === Infinity)); const live = this.sv.filter(s => s.open); this.warm = Math.max(900, ...live.map(s => Math.max(...s.dirs.map(d => isFinite(d.free) ? d.free : 0)) + 300)); this.end = this.warm + measure; this.measure = measure;
    this.zones(live);
  }
  // Cut a route where the train turns round, and give it a platform at every major junction it calls at: the least busy one on its side.
  parts(route, calls, sv) {
    const out = [], N = this.net.stations; this.desks ||= new Map(); let cur = { steps: [], slots: [], calls: new Set(calls) }, kept = null; out.push(cur);
    route.forEach(([e, dir], i) => { const nx = route[i + 1], turn = nx && nx[0] === e, st = e.st; let slot = kept; kept = null; if (st !== undefined && N[st].hub && (turn || slot || calls.has(st))) { if (!slot) { let l = this.desks.get(st); if (!l) this.desks.set(st, l = HUB.slots.flatMap((o, k) => [{ off: o, id: `r${k}`, load: k * .01 }, { off: -o, id: `l${k}`, load: k * .01 }])); slot = l.filter(q => q.off * dir > 0).reduce((a, b) => b.load < a.load ? b : a); slot.load += sv.perHour * (turn ? 2 : 1); } } else slot = null;
      cur.slots[cur.steps.length] = slot; cur.steps.push([e, dir]); if (turn) { cur.calls.add(st); kept = slot; cur = { steps: [], slots: [], calls: new Set(calls).add(st) }; out.push(cur); } });
    return out;
  }
  run(way, spec) { const r = new Run(way, spec, { halts: way.stops(this.net, spec) }); r.s = spec.len / 2 + (way.halts[0].mid); r.halts.shift(); r.stop = r.halts[r.halts.length - 1].s; r.halts.pop(); r.aim(); return r; }
  // Tracks used in both directions are locked as one zone when they touch, so two trains can never meet head on.
  zones(live) {
    const up = new Map(), find = (k) => { while (up.get(k) !== k) k = up.get(k); return k; }; for (const s of live) for (const w of s.dirs.flatMap(d => d.legs)) { let p = null; for (const t of w.tracks) { if (t.bi) { if (!up.has(t.key)) up.set(t.key, t.key); if (p) up.set(find(p), find(t.key)); } p = t.bi ? t.key : null; } }
    this.zone = new Map(); for (const k of up.keys()) { const z = find(k); if (!this.locks.has(z)) this.locks.set(z, { trains: new Set(), dir: null, last: 0 }); this.zone.set(k, this.locks.get(z)); }
  }
  // ---- where everyone is ----
  mark() {
    const K = this.keys; K.clear(); for (const q of this.trains) { const T = q.way.tracks, head = q.run.s, tail = head - q.len; let i = q.ti; while (i < T.length - 1 && T[i].s1 < tail) i++; q.ti = i; for (let j = i; j < T.length && T[j].s0 <= head; j++) { let l = K.get(T[j].key); if (!l) K.set(T[j].key, l = []); note(l, q, T[j], Math.max(0, tail - T[j].s0), Math.min(T[j].s1, head) - T[j].s0); } }
  }
  // distance from this train's nose to the next tail on its road, looking `far` ahead
  gap(q, from, far) {
    const T = q.way.tracks, me = q.run.s; let i = q.ti; while (i < T.length - 1 && T[i].s1 < from) i++; for (; i < T.length && T[i].s0 < from + far; i++) { const l = this.keys.get(T[i].key); if (!l) continue; let b = Infinity, w = null; for (let j = 0; j < l.length; j += 3) { const o = l[j]; if (o === q) continue; const F = T[i].flip, h = T[i].s0 + (F ? T[i].s1 - T[i].s0 - l[j + 1] : l[j + 2]), t = T[i].s0 + (F ? T[i].s1 - T[i].s0 - l[j + 2] : l[j + 1]); if (T[i].s0 <= me && h <= me && !(h === me && o.id < q.id)) continue; if (t < b) { b = t; w = o; } } if (w) { this.who = w; return b - from; } } return Infinity;
  }
  // May this train pass gate gi? Everything it would stand on afterwards has to be clear, or it waits here.
  claim(q, gi) {
    const G = q.way.gates, T = q.way.tracks, need = q.len + CLEAR, take = []; let j = gi, to = G[gi].off; take.zones = []; let more = 0; for (;;) {
      const g = G[j]; for (const c of g.node.claims) if (c.q !== q && foul(g, c.g)) return this.wait(q, g, c.q); const res = this.reserved.get(g.out); if (res && res !== q && !q.zones.size) return this.wait(q, g, null);
      take.push(g); to = Math.max(to, g.off); if (q.aim !== g.out) more = Math.max(more, this.aimed(g.out, q)); const tr = T[g.t]; if (tr.bi && !this.zone.get(tr.key).trains.has(q)) {      // a track used both ways: the whole zone must be ours, or going our way
        const z = this.zone.get(tr.key), way = g.in; let e = g.t; while (e < T.length - 1 && T[e].bi) e++; const room = this.gap(q, T[e].s0, need); if (!T[e].bi) { if (this.reserved.has(T[e].key)) return this.wait(q, g, null); if (room < need + this.aimed(T[e].key, q)) return this.wait(q, g, this.who); take.aim = T[e].key; }
        if (z.trains.size && z.dir !== way) { if (!z.want || this.t - z.want.seen > 5) z.want = { q, dir: way, t: this.t }; if (z.want.q === q) z.want.seen = this.t; return this.wait(q, g, [...z.trains][0]); }
        if (z.trains.size && z.want && z.want.q !== q && z.want.dir !== way && this.t - z.want.seen < 5 && this.t - z.want.t > 90) return this.wait(q, g, z.want.q); take.zones.push([z, way]);
      }
      const nx = G[j + 1]; if (!nx || nx.stop - to >= need) break; j++;
    }
    const want = to - G[gi].s + need + more; if (this.gap(q, G[gi].s, want) < want) return this.wait(q, G[gi], this.who);
    for (const g of take) { g.node.claims.push({ q, g }); if (q.aim === g.out) q.aim = null; } if (take.aim && !take.some(g => g.out === take.aim)) q.aim = take.aim; for (const [z, way] of take.zones) { z.trains.add(q); z.dir = way; if (z.want?.q === q) z.want = null; q.zones.add(z); } q.got = gi + take.length; q.held = null; return true;
  }
  aimed(key, me) { let n = 0; for (const q of this.trains) if (q !== me && q.aim === key) n += q.len + CLEAR; return n; }       // room promised to trains still on the single track before it
  wait(q, g, by) { if (!q.held || q.held.g !== g) q.held = { g, t: this.t }; q.held.by = by; return false; }
  step(dt) {
    if (this.state !== 'run') return; this.t += dt; this.mark(); this.reserved = new Map(); this.depart();
    for (const q of this.trains) {
      const r = q.run, b = 2 * r.spec.T.brake * this.H * .85, look = r.v * r.v / b * 1.25 + r.v * dt / this.H * 2 + 10; let cap = 999; const G = q.way.gates; q.why = null;
      if (r.state === 'run') {
        while (q.got < G.length && G[q.got].stop - r.s < look && !(r.goal < G[q.got].s && (r.halts.length === 0 || r.waiting <= 0 || r.waiting > 6))) if (!this.claim(q, q.got)) break;
        if (q.got < G.length) cap = Math.sqrt(b * Math.max(0, Math.max(G[q.got].stop, q.hold || 0) - r.s - 3)); const g = this.gap(q, r.s, look + 12); if (g < look + 12) { const c = Math.sqrt(b * Math.max(0, g - 7)); if (c < cap) { cap = c; q.why = this.who; } } r.cap = cap; const s0 = r.s; r.step(dt); if (r.s - s0 > .001) this.moved = this.t; else if (r.waiting <= 0) { q.stood = (q.stood || 0) + dt; const w = q.held?.by || q.why; if (w && this.t > this.warm) q.sv.stat.waits[w.sv.id] = (q.sv.stat.waits[w.sv.id] || 0) + dt; }
        if (r.state === 'arrived') { if (q.leg < q.dir.legs.length - 1) q.turn = this.t + TURN; else { q.gone = this.t + (q.sv.kind === 'freight' ? 60 : TURN); if (this.t > this.warm) this.score(q); } }
      }
      const tail = r.s - q.len; while (q.freed < q.got && G[q.freed].off + 1 < tail) { const n = G[q.freed].node; n.claims = n.claims.filter(c => c.q !== q || c.g !== G[q.freed]); q.freed++; } if (q.zones.size) { const T = q.way.tracks; for (const z of q.zones) { let on = false; for (let i = q.ti; i < T.length && !on; i++) if (T[i].bi && T[i].s1 > tail && this.zone.get(T[i].key) === z && (i <= (G[q.got - 1]?.t ?? 0) || T[i].s0 <= r.s)) on = true; if (!on) { z.trains.delete(q); q.zones.delete(z); } } }
    }
    for (const q of this.trains) if (q.turn && this.t >= q.turn) this.turnRound(q);
    for (const q of this.trains) if (q.gone && this.t >= q.gone) this.leave(q); this.trains = this.trains.filter(q => !q.out);
    if (this.trains.length && this.t - Math.max(this.moved, 0) > 420 && this.trains.some(q => q.held || q.why)) { this.state = 'jam'; this.jam = this.trains.find(q => q.held) || this.trains[0]; } else if (this.t >= this.end) this.state = 'done';
  }
  // The driver has walked to the other end: the same train, on the same platform, now goes the other way.
  turnRound(q) { this.letGo(q); q.way = q.dir.legs[++q.leg]; q.run = this.run(q.way, q.sv.spec); q.ti = q.got = q.freed = 0; q.zones = new Set(); q.turn = q.held = q.aim = null; this.moved = this.t; }
  leave(q) { q.out = true; this.letGo(q); }
  letGo(q) { for (const g of q.way.gates) g.node.claims = g.node.claims.filter(c => c.q !== q); for (const z of q.zones) z.trains.delete(q); }
  score(q) { const S = q.sv.stat, late = Math.max(0, this.t - q.due - q.free); S.done++; S.volume += q.sv.kind === 'freight' ? q.run.spec.load : q.run.spec.pax; S.late += late; S.worst = Math.max(S.worst, late); }
  depart() {                                                 // trains appear at their first platform when it is their time and the platform is empty
    for (const s of this.sv) if (s.open) for (const d of s.dirs) { if (d.free === Infinity) continue; while (d.next <= this.t && this.t < this.end) { d.due.push(d.next); d.next += 3600 / s.perHour; } if (!d.due.length) continue; const T0 = d.way.tracks[0], l = this.keys.get(T0.key), node = (T0.dir > 0 ? T0.e.a : T0.e.b).node;
      if ((l && l.length) || node.claims.some(c => c.g.out === T0.key) || this.aimed(T0.key)) { if (this.t - d.due[0] > 100 && !this.reserved.has(T0.key)) this.reserved.set(T0.key, d); continue; }
      const r = this.run(d.way, s.spec), q = { id: ++this.n, sv: s, way: d.way, run: r, len: s.spec.len, ti: 0, got: 0, freed: 0, zones: new Set(), due: d.due.shift(), free: d.free, dir: d, leg: 0 }; r.waiting = DWELL; r.halts.unshift({ s: r.s, name: d.way.halts[0].name, i: d.way.halts[0].st }); r.at = r.halts[0]; this.trains.push(q); const u = T0.key; let m = this.keys.get(u); if (!m) this.keys.set(u, m = []); note(m, q, T0, r.s - q.len, r.s); }
  }
  // One more train, now, from either end of a service (0: from its first station).
  send(id, end = 0) { const s = this.sv.find(q => q.id === id), d = s?.open && s.dirs[end]; if (!d || d.free === Infinity || this.state !== 'run') return false; d.due.push(this.t); d.due.sort((a, b) => a - b); return true; }
  // How long until this train moves again? The railway is run ahead in secret and then put back exactly as it was.
  ahead(q, most = 1500) {
    const n = [...this.net.g.nodes.values(), ...this.net.g.mid.values()], keep = [], put = (o, more = {}) => { keep.push([o, { ...o, ...more }]); }; put(this, { trains: this.trains.slice(), keys: new Map() }); for (const x of n) put(x, { claims: x.claims.slice() }); for (const z of this.locks.values()) put(z, { trains: new Set(z.trains), want: z.want && { ...z.want } });
    for (const s of this.sv) if (s.open) { put(s.stat, { waits: { ...s.stat.waits } }); for (const d of s.dirs) put(d, { due: d.due.slice() }); } for (const t of this.trains) { put(t, { zones: new Set(t.zones), held: t.held && { ...t.held } }); put(t.run, { halts: t.run.halts.slice() }); }
    const t0 = this.t, s0 = q.run.s; let r = null; while (this.t - t0 < most && this.state === 'run') { this.step(1); if (q.run.s > s0 + 4 || q.out) { r = this.t - t0; break; } } for (const [o, was] of keep) { for (const k in o) if (!(k in was)) delete o[k]; Object.assign(o, was); } this.mark(); return r;
  }
  finish(dt = 1) { while (this.state === 'run') this.step(dt); return this.report(); }
  report() {
    const h = this.measure / 3600, sv = this.sv.map(s => { if (!s.open) return { id: s.id, open: false, volume: 0, done: 0, late: 0, goal: s.goal, ok: false }; const v = Math.round(s.stat.volume / h), late = s.stat.done ? s.stat.late / s.stat.done : 0, top = Object.entries(s.stat.waits).sort((a, b) => b[1] - a[1])[0]; return { id: s.id, open: true, volume: v, done: s.stat.done, late, worst: s.stat.worst, goal: s.goal, ok: v >= s.goal, blame: top && top[1] > 120 ? top[0] : null, stalls: s.dirs.some(d => d.free === Infinity) }; });
    const mine = new Set(this.sv.filter(s => s.mine).map(s => s.id)), some = sv.filter(s => !mine.has(s.id)), own = some.length ? some : sv;      // trains the player added are extra: goals and lateness are judged on the stage's own services
    return { state: this.state, sv, runs: this.state === 'done' && own.every(s => s.open && !s.stalls && s.done > 0), volume: this.state === 'done' && own.every(s => s.ok), late: Math.max(...own.map(s => s.late)), jam: this.jam ? { sv: this.jam.sv.id, x: this.jam.run.o.x, z: this.jam.run.o.z, y: this.jam.run.o.y } : null };
  }
}
export const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
