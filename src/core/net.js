import { TRACKS, HUB, change, BUILD, COST, TRAINS } from './config.js';
import { Track, makePiece, makeConnect, GROUND, BRIDGE, TUNNEL } from './track.js';
import { runSurvey, survey } from './planner.js';

// A railway of many lines. A line starts at a station or at a joint of another line, and ends the same way.
// From the lines we make a graph: nodes (station throats and junctions) and edges (the track between them).
const PI = Math.PI, flip = (p) => ({ x: p.x, z: p.z, y: p.y, th: p.th + PI, g: -(p.g || 0) });
export const NEAR = 130;                                 // this close to a shared junction, lines may touch

export class Line extends Track {
  constructor(net, id, from) { super(net.terrain, 'net'); this.net = net; this.id = id; this.from = from; this.to = null; this.start = net.leave(from); this.n = 2; }
  fork(pieces) { const T = new Line(this.net, this.id, this.from); T.to = this.to; T.wall = this.wall; T.pieces = pieces; T.n = this.n; return T; }
  razed(but) { const s = new Set(), on = (l) => { for (const p of l) if (p !== but) for (const b of p.razed) s.add(b); }; for (const l of this.net.lines) if (l.id !== this.id) on(l.pieces); on(this.pieces); return s; }
  clash(p) {
    let run = 0; for (let i = this.pieces.length - 1; i >= 0; i--) { const q = this.pieces[i]; if (Math.hypot(q.end.x - p.end.x, q.end.z - p.end.z) < q.len + p.len + 40) for (const m of q.samples) { const back = run + q.len - m.s; if (back + p.len < 60) continue; for (const a of p.samples) if (back + a.s >= 60 && Math.abs(a.x - m.x) < 9 && Math.abs(a.z - m.z) < 9 && Math.abs(a.y - m.y) < 8) return true; } run += q.len; } return false;
  }
  piece(id, grade, soft, n = this.n, wall = this.wall) { const p = super.piece(id, grade, soft, n, wall); if (!p.blocked) { const h = this.net.hit(p, this); if (h) p.blocked = h; } return p; }
  // Join the best thing in reach: a station throat first, then any joint of another line.
  connect(n = this.n) {
    const h = this.head, T = this.terrain, one = (ref) => { const a = this.net.arrive(ref); let best = null; for (const B of a) { const c = makeConnect(h, B, T, this.train, this.razed(), n, false, this.wall); if (!c) continue; if (c.why) { best ||= c; continue; } const w = this.net.hit(c, this, ref); if (w) { best ||= { why: w }; continue; } c.to = { ...ref, ...(B.lv === undefined ? {} : { lv: B.lv }) }; return c; } return best; };
    if (this.to) return one(this.to); let why = null, best = null, bs = 1e9;
    for (const ref of this.net.targets(this, h)) { const c = one(ref); if (!c) continue; if (c.why) { if (ref.st !== undefined) why ||= c; continue; } const s = c.len + (ref.open ? -400 : ref.st === undefined ? 90 : 0) + (isFinite(c.minR) ? 9000 / c.minR : 0); if (s < bs) { bs = s; best = c; } } return best || why;
  }
  add(p) { super.add(p); if (p.joins) { this.to = p.to; if (p.to.st !== undefined) this.net.level[p.to.st] = p.to.lv; } this.net.touch(); return p; }
  undo() { const p = this.pieces.pop(); if (p?.joins) this.to = null; this.net.touch(); return p; }
  edges(k, on, bit) { const w = super.edges(k, on, bit); this.net.touch(); return w; }
  save() { return { id: this.id, from: this.from, to: this.to, p: this.serialize() }; }
  // Change the number of tracks from joint a to joint b (piece numbers a+1..b), keeping the route as it is.
  retrack(i0, i1, n) {
    const out = this.pieces.slice(); let h = i0 ? this.pieces[i0 - 1].end : this.start; for (let i = i0; i <= i1; i++) { const o = out[i]; if (o.n === n) { h = o.end; continue; } let p; if (o.joins) { const B = this.net.arrive(this.to)[0]; p = makeConnect(h, B, this.terrain, this.train, this.razed(o), n, false, o.wall); if (p && !p.why) p.to = this.to; } else p = makePiece(o.def, h, o.G, this.terrain, this.train, 1.5, this.razed(o), n, o.wall);
      const w = !p ? 'The joint moved' : p.why || p.blocked || this.net.hit(p, this, o.joins ? this.to : null); if (w) return w; out[i] = p; h = o.end; } this.pieces = out; this.net.touch(); return null;
  }
}

export class Net {
  constructor(terrain) { this.terrain = terrain; this.stations = terrain.stations; this.clear(); }
  clear() { this.lines = []; this.level = this.stations.map(s => s.levels.length === 1 ? 0 : null); this.next = 1; this.touch(); }
  touch() { this.grid = null; this.g = null; this.rz = null; this.ver = (this.ver || 0) + 1; }
  line(id) { return this.lines.find(l => l.id === id); }
  // ---- places where a line can begin or end ----
  yOf(i) { const s = this.stations[i]; return s.levels[this.level[i] ?? this.usual(i)]; }
  usual(i) { const s = this.stations[i]; return s.levels.length === 1 ? 0 : s.levels.length === 3 ? 1 : s.city ? 1 : 0; }      // the level shown before one is chosen
  port(st, end) { const s = this.stations[st], d = s.yard ? 0 : (end === 'a' ? -1 : 1) * s.len / 2; return { x: s.x + Math.cos(s.th) * d, z: s.z + Math.sin(s.th) * d, y: this.yOf(st), th: end === 'a' ? s.th + PI : s.th, g: 0 }; }       // heading out of the station
  leave(r) { if (r.st !== undefined) return this.port(r.st, r.end); const e = this.line(r.line).pieces[r.k].end; return r.dir > 0 ? { ...e } : flip(e); }
  arrive(r) {                                            // poses a line may take when it ends here (a station can offer two levels)
    if (r.st === undefined) { const e = this.line(r.line)?.pieces[r.k]?.end; return e ? [r.dir > 0 ? { ...e } : flip(e)] : []; }
    const s = this.stations[r.st], p = flip(this.port(r.st, r.end)), fixed = r.lv ?? this.level[r.st]; return (fixed === null ? s.levels.map((y, lv) => lv) : [fixed]).map(lv => ({ ...p, y: s.levels[lv], lv }));
  }
  targets(line, h) {
    const out = [], c = Math.cos(h.th), s = Math.sin(h.th), see = (x, z) => { const dx = x - h.x, dz = z - h.z, d = Math.hypot(dx, dz); return d > 6 && d < (this.terrain.big ? 1000 : BUILD.CONNECT_RANGE) && dx * c + dz * s > 0 ? d : 0; };
    this.stations.forEach((q, st) => { for (const end of q.yard ? ['b'] : ['a', 'b']) { if (line.from.st === st && (line.from.end === end || line.pieces.length < 3)) continue; const p = this.port(st, end), d = see(p.x, p.z); if (d && Math.cos(p.th + PI - h.th) > -.55) out.push([d - 200, { st, end }]); } });
    for (const l of this.lines) if (l !== line && l.id !== line.id) l.pieces.forEach((p, k) => { if (p.joins || (line.from.line === l.id && line.from.k === k)) return; const d = see(p.end.x, p.end.z); if (d) for (const dir of [1, -1]) if (Math.cos(p.end.th + (dir > 0 ? 0 : PI) - h.th) > .1) { const open = k === l.pieces.length - 1; if (open && dir > 0) continue; out.push([open ? d - 100 : d, { line: l.id, k, dir, ...(open ? { open } : {}) }]); } });
    return out.sort((a, b) => a[0] - b[0]).slice(0, 14).map(o => o[1]);
  }
  held(line, k) { return this.lines.some(l => l !== line && ((l.from.line === line.id && l.from.k === k) || (l.to && l.to.line === line.id && l.to.k === k))); }
  begin(from) { const l = new Line(this, this.next++, from); this.lines.push(l); this.touch(); return l; }
  drop(l) { this.lines = this.lines.filter(q => q !== l); this.touch(); }
  busyStation(st) { return this.lines.some(l => l.from.st === st || l.to?.st === st); }
  razed() { if (!this.rz) { this.rz = new Set(); for (const l of this.lines) for (const p of l.pieces) for (const b of p.razed) this.rz.add(b); } return this.rz; }
  // ---- keeping lines apart ----
  hash() {
    if (this.grid) return this.grid; const G = this.grid = new Map(), put = (x, z, y, h, id, at = 0) => { const k = Math.round(x / 16) * 4096 + Math.round(z / 16); let l = G.get(k); if (!l) G.set(k, l = []); l.push(x, z, y, h, id, at); };
    for (const l of this.lines) { const a = l.start, b = l.done ? l.pieces[l.pieces.length - 1].end : null, own = (s) => Math.hypot(s.x - a.x, s.z - a.z) < NEAR ? l.from.line || 0 : b && Math.hypot(s.x - b.x, s.z - b.z) < NEAR ? l.to?.line || 0 : 0; for (const p of l.pieces) for (const s of p.samples) put(s.x, s.z, s.y, TRACKS.half(p.n), l.id, own(s)); }
    this.stations.forEach((s, i) => { const y = this.yOf(i), L = s.len, o = s.yard ? -L : -L / 2; if (this.level[i] === null) return; for (let d = 0; d <= L; d += 5) put(s.x + Math.cos(s.th) * (o + d), s.z + Math.sin(s.th) * (o + d), y, s.yard || s.gate ? 2.2 : s.hub ? HUB.wide + 3.4 : 10, -1 - i); }); return G;
  }
  hit(p, line, ref) {
    const G = this.hash(), h = TRACKS.half(p.n), A = line.start, B = ref ? this.arrive(ref)[0] : null, [kinA, kinB] = [line.from, ref].map(r => new Set(r ? this.lines.filter(o => r.line === o.id || [o.from, o.to].some(q => q && (r.st !== undefined ? q.st === r.st : q.line === r.line))).map(o => o.id) : []));      // lines that meet this one at an end may touch it there; others may not
    for (const s of p.samples) { const nA = Math.hypot(s.x - A.x, s.z - A.z) < NEAR, nB = !!B && Math.hypot(s.x - B.x, s.z - B.z) < NEAR, near = nA || nB, i = Math.round(s.x / 16), j = Math.round(s.z / 16); if (near && this.trust) continue; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = G.get((i + a) * 4096 + j + b); if (l) for (let q = 0; q < l.length; q += 6) if (l[q + 4] !== line.id && l[q + 5] !== line.id && !(near && (l[q + 4] < 0 || (nA && kinA.has(l[q + 4])) || (nB && kinB.has(l[q + 4])))) && Math.abs(l[q + 2] - s.y) < 7.6) { const d = Math.hypot(l[q] - s.x, l[q + 1] - s.z); if (d < 4.6 + h + l[q + 3]) return l[q + 4] < 0 ? `Runs into ${this.stations[-1 - l[q + 4]].name}` : 'Runs into another line. Go over it, under it, or join it'; } } }
    return null;
  }
  // ---- changes that touch more than one line ----
  snapshot() { return { level: this.level.slice(), next: this.next, lines: this.lines.map(l => ({ l, from: l.from, to: l.to, pieces: l.pieces.slice(), start: l.start })) }; }
  rollback(s) { this.level = s.level.slice(); this.next = s.next; this.lines = s.lines.map(q => { q.l.from = q.from; q.l.to = q.to; q.l.pieces = q.pieces.slice(); q.l.start = q.start; return q.l; }); this.touch(); }
  // After a line has changed, move the lines that hang on it. Returns why not, and leaves things to the caller to roll back.
  follow(line) {
    const todo = [line.id], done = new Set(); this.touch(); while (todo.length) {
      const id = todo.shift(); if (done.has(id)) continue; done.add(id); for (const l of this.lines) {
        if (l.id === id) continue; const a = l.from.line === id, b = l.to?.line === id; if (!a && !b) continue; const s = a ? this.leave(l.from) : l.start, t = b ? this.arrive(l.to)[0] : null, e = l.pieces[l.pieces.length - 1]?.end, off = (p, q) => Math.abs(p.y - q.y) > 1e-6 || Math.abs((p.g || 0) - (q.g || 0)) > 1e-7;
        if (!(a && off(s, l.start)) && !(b && l.done && off(t, e))) continue; const rec = l.serialize(), n = rec.length; l.start = s; l.pieces = []; this.touch(); Track.prototype.restore.call(l, rec); this.touch(); if (l.pieces.length < n) return 'A line that branches off here would no longer fit'; todo.push(l.id);
      }
    } return null;
  }
  setJoint(line, k, y) { const s = this.snapshot(), r = line.setJoint(k, y); if (!r.moved) return r; const why = this.follow(line); if (why) { this.rollback(s); return { moved: false, why }; } return r; }
  setLevel(st, lv) { if (this.busyStation(st)) return 'Lift the lines at this station first to change its level'; this.level[st] = lv; this.touch(); return null; }
  // the stretch between two junctions that holds piece i
  stretch(line, i) { let a = i, b = i; while (a > 0 && !this.held(line, a - 1)) a--; while (b < line.pieces.length - 1 && !this.held(line, b)) b++; return [a, b]; }
  save() { return { v: 1, level: this.level, next: this.next, lines: this.lines.map(l => l.save()) }; }
  load(d) {
    this.clear(); if (!d?.lines) return; this.trust = true; this.level = this.level.map((v, i) => d.level[i] === undefined ? v : d.level[i]); this.next = d.next; let left = d.lines.slice(), joins = [];
    while (left.length) { const go = left.filter(q => q.from.line === undefined || (this.line(q.from.line)?.pieces.length > q.from.k)); if (!go.length) break; for (const q of go) { const l = new Line(this, q.id, q.from); this.lines.push(l); const P = q.p.filter(p => p[0] !== 'join'); Track.prototype.restore.call(l, P); this.touch(); if (q.to && l.pieces.length === P.length) joins.push([l, q.to, q.p[q.p.length - 1][2]]); } left = left.filter(q => !go.includes(q)); }
    for (const [l, to, n] of joins) { if (to.line !== undefined && !this.line(to.line)?.pieces[to.k]) continue; l.to = to; const wl = l.wall; l.wall = Math.floor((n || 1) / 10); const c = l.connect((n || 1) % 10); l.wall = wl; if (c && !c.why) l.pieces.push(c); else l.to = null; this.touch(); }
    this.trust = false;
  }
  totals() { const t = { len: 0, cost: 0, bridge: 0, tunnel: 0, razed: this.razed().size, track: 0 }; for (const l of this.lines) for (const p of l.pieces) { t.len += p.len; t.cost += p.cost - p.land; t.bridge += p.bridge; t.tunnel += p.tunnel; t.track += p.len * p.n; } for (const b of this.razed()) t.cost += this.terrain.bld(b).val; this.stations.forEach((s, i) => { if (this.busyStation(i) && !s.yard && !s.gate) t.cost += this.kind(i) === TUNNEL ? 26 : this.kind(i) === BRIDGE ? 14 : 6; }); return t; }
  kind(i) { const s = this.stations[i]; const y = this.yOf(i); return s.yard ? GROUND : y < s.y - 1 ? TUNNEL : y > s.y + 1 ? BRIDGE : GROUND; }

  // ---- the graph ----
  graph() {
    if (this.g) return this.g; const nodes = new Map(), edges = [], node = (id, pose) => { let n = nodes.get(id); if (!n) nodes.set(id, n = { id, x: pose.x, z: pose.z, y: pose.y, th: pose.th, out: { 1: [], '-1': [] }, claims: [], M: 1 }); return n; };
    const portNode = (st, end) => { const p = this.port(st, 'b'), q = this.port(st, end); return node(`S${st}${end}`, { ...q, th: p.th }); }, jointNode = (l, k) => node(`L${l.id}:${k}`, l.pieces[k].end);
    const add = (S, a, b, o) => { const e = { id: edges.length, S, a, b, len: S[S.length - 1].d, ...o }; edges.push(e); a.node.out[a.side].push([e, 1]); b.node.out[b.side].push([e, -1]); a.node.M = Math.max(a.node.M, S[0].n); b.node.M = Math.max(b.node.M, S[S.length - 1].n); return e; };
    this.stations.forEach((s, st) => { const w = this.kind(st), L = s.len, p = this.port(st, 'b'), S = [], n = s.gate ? this.lines.reduce((m, l) => l.pieces.length ? Math.max(m, l.from.st === st ? l.pieces[0].n : 0, l.to?.st === st ? l.pieces[l.pieces.length - 1].n : 0) : m, 0) || 2 : s.hub ? HUB.n : 4; for (let i = 0; i <= L / 5; i++) { const d = i * 5; S.push({ x: p.x - Math.cos(p.th) * (L - d), z: p.z - Math.sin(p.th) * (L - d), y: p.y, th: p.th, g: 0, k: 0, w, gy: s.y - .55, d, n }); } const a = s.yard ? node(`S${st}a`, { ...S[0] }) : portNode(st, 'a'); add(S, { node: a, side: 1 }, { node: portNode(st, 'b'), side: -1 }, { st }); });
    const at = (r) => r.st !== undefined ? { node: portNode(r.st, r.end), side: r.end === 'a' ? -1 : 1 } : { node: jointNode(this.line(r.line), r.k), side: r.dir };
    for (const l of this.lines) {
      if (!l.pieces.length) continue; let a = at(l.from), S = [], d = 0, k0 = 0; l.pieces.forEach((p, k) => {
        p.samples.forEach((q, i) => { if (i || !S.length) S.push({ ...q, d: d + q.s, n: p.n, pc: k }); else if (p.n !== S[S.length - 1].n) S[S.length - 1].turn = p.n; }); d += p.len; const last = k === l.pieces.length - 1, b = last ? (p.joins ? (() => { const t = at(p.to); return { node: t.node, side: p.to.st !== undefined ? t.side : -t.side }; })() : { node: this.held(l, k) ? jointNode(l, k) : node(`E${l.id}`, p.end), side: -1 }) : this.held(l, k) ? { node: jointNode(l, k), side: -1 } : null;
        if (b) { add(S, a, b, { line: l, k0, k1: k }); a = { node: b.node, side: 1 }; S = []; d = 0; k0 = k + 1; }
      });
    }
    for (const e of edges) {                             // stretches with the same number of tracks, and how many tracks stand at each change
      const R = e.runs = []; let i0 = 0; for (let i = 1; i <= e.S.length; i++) if (i === e.S.length || e.S[i].n !== e.S[i0 + (i0 ? 1 : 0)]?.n) { const n = e.S[Math.min(i0 + 1, e.S.length - 1)].n; if (i === e.S.length) { R.push({ n, d0: e.S[i0].d, d1: e.S[i - 1].d, i0, i1: i - 1 }); break; } R.push({ n, d0: e.S[i0].d, d1: e.S[i - 1].d, i0, i1: i - 1 }); i0 = i - 1; i++; }
      R.forEach((r, i) => { r.id = `${e.id}.${i}`; r.M0 = i ? Math.max(r.n, R[i - 1].n) : e.a.node.M; r.M1 = i < R.length - 1 ? Math.max(r.n, R[i + 1].n) : e.b.node.M; });
    }
    for (const n of nodes.values()) for (const side of [1, -1]) for (const o of n.out[side]) { const [e, dir] = o, S = e.S, d = Math.min(70, e.len); let q = S[0]; for (const s of S) if ((dir > 0 ? s.d : e.len - s.d) <= d && (dir > 0 || q === S[0] || true)) { if (dir > 0) q = s; else { q = s; break; } } else if (dir < 0) q = s; o[2] = -(q.x - n.x) * Math.sin(n.th) + (q.z - n.z) * Math.cos(n.th); }
    // how far from a junction the tracks have drawn apart enough for a train to stand on one while another passes. They may part and come
    // together again, so the last place where they are close counts.
    for (const n of nodes.values()) { n.apart = { 1: 0, '-1': 0 }; for (const side of [1, -1]) { const l = n.out[side]; for (let i = 0; i < l.length; i++) for (let j = 0; j < i; j++) { const [a, da] = l[i], [b, db] = l[j], half = (e, d) => { const r = e.runs[d > 0 ? 0 : e.runs.length - 1], h = TRACKS.half(r.n), [L] = change(n.M, r.n, r.d1 - r.d0); return (s) => n.M === HUB.n && s < L ? h + (HUB.wide - h) * (.5 + .5 * Math.cos(s / L * PI)) : h; }, ha = half(a, da), hb = half(b, db), pt = (e, d, s) => { const S = e.S, t = d > 0 ? s : e.len - s; let lo = 0, hi = S.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m].d <= t) lo = m; else hi = m; } return S[lo]; }; let s = 0; for (let u = 0; u < Math.min(a.len, b.len, 170); u += 4) { const p = pt(a, da, u), q = pt(b, db, u); if (Math.hypot(p.x - q.x, p.z - q.z) <= ha(u) + hb(u) + 4.6 && Math.abs(p.y - q.y) <= 7) s = u; } n.apart[side] = Math.max(n.apart[side], s + 4); } } }
    return this.g = { nodes, edges, st: this.stations.map((s, i) => edges.find(e => e.st === i)) };
  }
  // Shortest way that calls at these stations in this order. Returns [[edge, direction], ...] or null.
  route(stops) {
    const { st } = this.graph(), Q = [], best = new Map(), start = st[stops[0]], push = (c, e, dir, stage, up) => { const k = `${e.id}:${dir}:${stage}`; if (best.has(k) && best.get(k) <= c) return; best.set(k, c); Q.push({ c, e, dir, stage, up }); }; push(0, start, 1, 1, null); if (!this.stations[stops[0]].yard) push(0, start, -1, 1, null);
    while (Q.length) {
      let m = 0; for (let i = 1; i < Q.length; i++) if (Q[i].c < Q[m].c) m = i; const q = Q[m]; Q[m] = Q[Q.length - 1]; Q.pop(); if (best.get(`${q.e.id}:${q.dir}:${q.stage}`) < q.c) continue; if (q.stage === stops.length) { const out = []; for (let p = q; p; p = p.up) out.unshift([p.e, p.dir]); return out; }
      if (q.up && q.e.st !== undefined && this.stations[q.e.st].hub) push(q.c + 600, q.e, -q.dir, q.stage, q);       // at a major junction a train can turn round
      const end = q.dir > 0 ? q.e.b : q.e.a; for (const [e, dir] of end.node.out[-end.side]) { if (e.st !== undefined && this.stations[e.st].yard && e.st !== stops[q.stage]) continue; push(q.c + e.len, e, dir, q.stage + (e.st === stops[q.stage] ? 1 : 0), q); }
    } return null;
  }
  // The surveyor lays a whole line from here to a station (or from a joint). Used by the button, the tests and the budgets.
  *lay(line, ref, { maxUp = 3, nodes = 2600, level, tries = 3, greed } = {}) {
    let B = this.arrive(ref); if (level !== undefined && ref.st !== undefined && this.level[ref.st] === null) B = B.filter(b => b.lv === level); if (!B.length) return null; const T = { ...B[0], levels: B.length > 1 ? B.map(b => b.y) : null };
    line.reach = 1; const near = (p) => { p.n = line.n; return this.hit(p, line, Math.hypot(p.end.x - T.x, p.end.z - T.z) < 400 ? ref : null); }, r = yield* survey(this.terrain, 'net', { from: line.head, to: T, onward: null, maxUp, budgetNodes: nodes, tries, lanes: line.n, block: near, greed: greed || (this.terrain.big ? 2 : 1.15) }); if (!r) return null;
    for (const q of r.pieces) { let p; if (q.joins) { line.to = ref.st === undefined ? ref : { ...ref, lv: B.reduce((a, b) => Math.abs(b.y - q.end.y) < Math.abs(a.y - q.end.y) ? b : a).lv }; p = line.connect(line.n); if (!p || p.why) { line.to = null; return { short: p?.why || 'no join' }; } } else { p = line.piece(q.def.id, q.G, 1.5); if (p.blocked) return { short: p.blocked }; } line.add(p); } return { cost: r.cost };
  }
}
export const layAll = (it) => { let r; do r = it.next(); while (!r.done); return r.value; };
