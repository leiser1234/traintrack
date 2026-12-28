// The surveyor for the network: joins two stations of a service on its own. Used by the button in the game,
// and by tests/makenet.mjs to work out fair budgets.
const PI = Math.PI, face = (p, q) => Math.cos(p.th - Math.atan2(q.z - p.z, q.x - p.x));
const used = (N, st, end) => N.lines.some(l => (l.from.st === st && l.from.end === end) || (l.to?.st === st && l.to.end === end));

export function* joinUp(N, a, b, n = 2) {
  const A = N.stations[a], B = N.stations[b], start = N.snapshot(), cost = () => N.totals().cost; for (const i of [a, b]) if (N.level[i] === null) N.setLevel(i, 0);
  const attempt = function* (from, to, opts, test) { const mark = N.snapshot(), T = N.begin(from); T.n = n; for (const o of opts) { const r = yield* N.lay(T, to, o); if (r && !r.short && test()) return true; T.pieces = []; T.to = null; N.touch(); } N.rollback(mark); return false; };
  const full = [{ maxUp: 3 }, { maxUp: 3.6, nodes: 3400 }], quick = [{ maxUp: 3.4, nodes: 700, tries: 1 }];
  if (!A.yard && !B.yard) {
    const list = []; for (const ea of ['a', 'b']) for (const eb of ['a', 'b']) { const p = N.port(a, ea), q = N.port(b, eb), fa = face(p, q), fb = face(q, p); if (fa > .1 && fb > .1) list.push([-(fa + fb) - (used(N, b, eb) ? 0 : .3), { st: a, end: ea }, { st: b, end: eb }]); }
    for (const [, from, to] of list.sort((x, y) => x[0] - y[0])) if (yield* attempt(from, to, full, () => !!N.route([a, b]))) return true;
    N.rollback(start); return false;
  }
  // A freight yard is joined to the nearest line that leads the right way.
  const pair = [a, b].filter(i => N.stations[i].yard), other = (y) => y === a ? b : a;
  for (const y of pair) {
    if (used(N, y, 'b')) continue; const Y = N.port(y, 'b'), O = N.port(other(y), 'b'), list = [], lastOne = pair.every(q => q === y || used(N, q, 'b')); let best = null;
    for (const l of N.lines) l.pieces.forEach((p, k) => { if (p.joins) return; const e = p.end, d = Math.hypot(e.x - Y.x, e.z - Y.z); if (d < 90 || d > 900) return; for (const dir of [1, -1]) { const th = e.th + (dir > 0 ? 0 : PI), on = Math.cos(th - Math.atan2(O.z - e.z, O.x - e.x)), from = Math.cos(th - Math.atan2(e.z - Y.z, e.x - Y.x)); if (from > .1 && on > -.3) list.push([d / 260 - from - on, { line: l.id, k, dir }]); } });
    for (const [, to] of list.sort((x, z) => x[0] - z[0]).slice(0, 10)) { const c0 = cost(), mark = N.snapshot(); if (!(yield* attempt({ st: y, end: 'b' }, to, quick, () => !lastOne || !!N.route([a, b])))) continue; const c = cost() - c0; if (!best || c < best.c) best = { c, s: N.snapshot() }; N.rollback(mark); if (best.n = (best.n || 0) + 1, best.n >= 2) break; }
    if (!best) { N.rollback(start); return false; } N.rollback(best.s);
  }
  if (N.route([a, b])) return true; N.rollback(start); return false;
}
