// The surveyor for the network: joins two stations of a service on its own. Used by the button in the game,
// and by tests/makenet.mjs to work out fair budgets.
const PI = Math.PI, face = (p, q) => Math.cos(p.th - Math.atan2(q.z - p.z, q.x - p.x));
const used = (N, st, end) => N.lines.some(l => (l.from.st === st && l.from.end === end) || (l.to?.st === st && l.to.end === end));

// Ways to look for a route, quick ones first. On a large map a hasty search often succeeds where a careful one gets lost, and the other way round.
export const plans = (big) => big ? [[2, 700], [3, 900], [1.3, 800], [1.6, 2200, 3.6]].map(([greed, nodes, maxUp = 3]) => ({ greed, nodes, maxUp, tries: 1 })) : [{ maxUp: 3 }, { maxUp: 3.6, nodes: 3400 }];
export function* joinUp(N, a, b, n = 2) {
  const A = N.stations[a], B = N.stations[b], start = N.snapshot(), cost = () => N.totals().cost; for (const i of [a, b]) if (N.level[i] === null) N.setLevel(i, N.terrain.free && !N.stations[i].city ? 1 : 0);
  const attempt = function* (from, to, opts, test) { const mark = N.snapshot(), T = N.begin(from); T.n = n; for (const o of opts) { const t0 = Date.now(), r = yield* N.lay(T, to, o); if (globalThis.TRACE) console.log(' ', JSON.stringify(from), JSON.stringify(to), JSON.stringify(o), r ? r.short || 'ok' : 'none', ((Date.now() - t0) / 1000).toFixed(1)); if (r && !r.short && test()) return true; T.pieces = []; T.to = null; N.touch(); } N.rollback(mark); return false; };
  const full = plans(N.terrain.big), quick = N.terrain.big ? [2, 1.4, 3].map(greed => ({ maxUp: 3.4, nodes: 500, tries: 1, greed })) : [{ maxUp: 3.4, nodes: 700, tries: 1 }];
  if (!A.yard && !B.yard) {
    const list = []; for (const ea of ['a', 'b']) for (const eb of ['a', 'b']) { const p = N.port(a, ea), q = N.port(b, eb), fa = face(p, q), fb = face(q, p), min = !N.terrain.big ? .1 : Math.hypot(p.x - q.x, p.z - q.z) > 1200 ? -2 : -.4; if (fa > min && fb > min) list.push([-(fa + fb) - (used(N, b, eb) ? 0 : .3), { st: a, end: ea }, { st: b, end: eb }]); }
    for (const [, from, to] of list.sort((x, y) => x[0] - y[0])) if (yield* attempt(from, to, full, () => !!N.route([a, b]))) return true;
    N.rollback(start); return false;
  }
  // A freight yard is joined to the nearest line that leads the right way.
  const pair = [a, b].filter(i => N.stations[i].yard), other = (y) => y === a ? b : a;
  const direct = function* () { N.rollback(start); if (pair.length < 2 || used(N, a, 'b') || used(N, b, 'b')) return false; return yield* attempt({ st: a, end: 'b' }, { st: b, end: 'b' }, full, () => !!N.route([a, b])); };      // no line to share: a freight line of its own
  for (const y of pair) {
    if (used(N, y, 'b')) continue; const Y = N.port(y, 'b'), O = N.port(other(y), 'b'), list = [], lastOne = pair.every(q => q === y || used(N, q, 'b')); let best = null; const goals = N.stations.map((s, i) => i).filter(i => !N.stations[i].yard && N.busyStation(i)).sort((i, j) => Math.hypot(N.stations[i].x - O.x, N.stations[i].z - O.z) - Math.hypot(N.stations[j].x - O.x, N.stations[j].z - O.z)).slice(0, 3);      // the first yard must at least lead to somewhere near the other
    for (const l of N.lines) l.pieces.forEach((p, k) => { if (p.joins) return; const e = p.end, d = Math.hypot(e.x - Y.x, e.z - Y.z); if (d < 90 || d > 4200) return; for (const dir of [1, -1]) { const th = e.th + (dir > 0 ? 0 : PI), on = Math.cos(th - Math.atan2(O.z - e.z, O.x - e.x)), from = Math.cos(th - Math.atan2(e.z - Y.z, e.x - Y.x)); if (from > .1 && on > -.3) list.push([d / 900 - from - on, { line: l.id, k, dir }]); } });
    for (const [, to] of list.sort((x, z) => x[0] - z[0]).slice(0, 10)) { const c0 = cost(), mark = N.snapshot(); if (!(yield* attempt({ st: y, end: 'b' }, to, quick, () => lastOne ? !!N.route([a, b]) : !goals.length || goals.some(g => N.route([y, g]))))) continue; const c = cost() - c0; if (!best || c < best.c) best = { c, s: N.snapshot() }; N.rollback(mark); if (best.n = (best.n || 0) + 1, best.n >= 2) break; }
    if (!best) return yield* direct(); N.rollback(best.s);
  }
  if (N.route([a, b])) return true; return yield* direct();
}
