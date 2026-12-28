// The New York network: laying, joining, signals and services.   node --test tests/net.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
import { Region } from '../src/core/region.js'; import { Net, layAll } from '../src/core/net.js'; import { joinUp } from '../src/core/auto.js'; import { Sim } from '../src/core/sim.js'; import { Terrain } from '../src/core/terrain.js'; import { Track, TUNNEL, BRIDGE } from '../src/core/track.js'; import { runSurvey } from '../src/core/planner.js'; import { STAGES, timetable, stationIndex, grade, legs } from '../src/core/services.js';
const R = new Region(), id = (s) => stationIndex(R.stations, s), ref = new Net(R), saves = [];
const full = (i, x = 1) => timetable(i, R.stations, Object.fromEntries(STAGES[i].services.map(s => [s.id, { perHour: Math.round(s.full * x) }])));
const relane = (N, f) => { for (const l of N.lines) for (let k = 0; k < l.pieces.length;) { const [a, b] = N.stretch(l, k); l.retrack(a, b, f(l, k)); k = b + 1; } };

test('the surveyor can join every service, and a two-track network earns three stars', () => {
  for (const st of STAGES) { const s = st.services[st.i]; for (let i = 1; i < s.stops.length; i++) if (!ref.route([id(s.stops[i - 1]), id(s.stops[i])])) assert.ok(layAll(joinUp(ref, id(s.stops[i - 1]), id(s.stops[i]), 2)), `${s.stops[i - 1]} to ${s.stops[i]}`); saves.push(ref.save()); for (const q of st.services) assert.ok(legs(ref, q).all, q.name); const g = grade(new Sim(ref, full(st.i)).finish(), ref.totals().cost, st.budget); assert.equal(g.stars, 3, `stage ${st.i + 1}`); }
});
test('one track everywhere is cheaper but cannot carry the goals', () => { const N = new Net(R); for (const i of [0, 3]) { N.load(saves[i]); const c = N.totals().cost; relane(N, () => 1); assert.ok(N.totals().cost < c * .8); assert.ok(!grade(new Sim(N, full(i)).finish(), 0, 1).vol, `stage ${i + 1}`); } });
test('a saved network loads the same', () => { const N = new Net(R); N.load(JSON.parse(JSON.stringify(saves[3]))); assert.equal(N.lines.length, ref.lines.length); assert.ok(Math.abs(N.totals().cost - ref.totals().cost) < .01); assert.ok(N.lines.every(l => l.done)); });
test('the Hudson is crossed by a deep tunnel', () => { const l = ref.lines.find(l => l.from.st === id('jersey') && l.to.st === id('midtown')), wet = l.pieces.flatMap(p => p.samples).filter(s => s.gy < 0); assert.ok(wet.length > 10); assert.ok(wet.every(s => s.w === TUNNEL && s.y < s.gy - R.tunnelAt)); });
test('trains never touch, meet head on, or freeze, on any mix of one, two and three tracks', () => {
  const N = new Net(R), body = (q, o = {}) => { const r = []; for (let d = 2; d < q.len; d += 6) { q.way.at(q.run.s - d, o); r.push([o.x, o.y, o.z]); } return r; };
  for (const [name, f, x] of [['one', () => 1, .7], ['two', () => 2, 1.6], ['three', () => 3, 1.5], ['mixed', (l, k) => 1 + (l.id * 7 + k) % 3, 1], ['mixed busy', (l) => 1 + l.id % 3, 1.6]]) {
    N.load(saves[3]); relane(N, f); const s = new Sim(N, full(3, x)); let near = 99, n = 0; while (s.state === 'run') { s.step(1); if (n++ % 6) continue; const B = s.trains.map(q => body(q)); for (let i = 0; i < B.length; i++) for (let j = 0; j < i; j++) if (Math.hypot(B[i][0][0] - B[j][0][0], B[i][0][2] - B[j][0][2]) < 300) for (const a of B[i]) for (const b of B[j]) near = Math.min(near, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])); }
    assert.equal(s.state, 'done', name); assert.ok(near > 3.8, `${name}: ${near.toFixed(1)}`); assert.ok(s.report().sv.reduce((a, q) => a + q.done, 0) > 8, name);
  }
});
test('a joint that another line leaves from can move, and the other line follows', () => {
  const N = new Net(R); N.load(saves[3]); const b = N.lines.find(l => N.stations[l.from.st]?.yard && l.to.line !== undefined), t = N.line(b.to.line), k = b.to.k, y = t.pieces[k].end.y, r = N.setJoint(t, k, y + .5); if (r.moved) { const e = b.pieces[b.pieces.length - 1].end; assert.ok(Math.abs(e.y - t.pieces[k].end.y) < 1e-6); } else assert.ok(r.why); assert.ok(N.route([id('nyard'), id('hunts')]));
});
test('lines may not run through each other', () => { const N = new Net(R); N.load(saves[0]); const l = N.lines[0], m = l.pieces[3].samples[2]; const T = N.begin({ st: id('nyard'), end: 'b' }); T.start = { x: m.x - Math.cos(m.th + 1.2) * 240, z: m.z - Math.sin(m.th + 1.2) * 240, y: m.y, th: m.th + 1.2, g: 0 }; for (const q of ['l', 'm']) { const p = T.piece(q, 0); if (/another line/.test(N.hit(p, T) || '')) return; T.pieces.push(p); } assert.fail('crossed'); });
test('in Harbor City only ramps touch the street, and the terminus takes either level', () => {
  const t = new Terrain('city', 5); assert.equal(t.B.levels.length, 2); for (const [lv, kind] of [[0, TUNNEL], [1, BRIDGE]]) { const u = Object.create(t); u.B = { ...t.B, levels: [t.B.levels[lv]] }; const r = runSurvey(u, 'steam', { maxUp: 4 }); assert.ok(r, `level ${lv}`); const T = new Track(u, 'steam'); T.pieces = r.pieces; assert.ok(T.done); assert.equal(r.pieces.at(-1).samples.at(-1).w, kind); const flat = r.pieces.flatMap(p => p.samples.slice(1, -1)).filter(s => s.w === 0 && t.inCity(s.x, s.z) && Math.abs(s.g) < .04); assert.equal(flat.length, 0); }
});
test('two lines laid from both stations meet in the middle and carry trains', () => {
  const N = new Net(R), a = id('newark'), b = id('jersey'); N.setLevel(a, 0); N.setLevel(b, 0); const back = N.begin({ st: b, end: 'a' }); for (const q of ['m', 'm']) back.add(back.piece(q, 'fit')); const k = back.pieces.length - 1, l = N.begin({ st: a, end: 'b' }), r = layAll(N.lay(l, { line: back.id, k, dir: -1 }, { maxUp: 3.6 })); assert.ok(r && !r.short, r?.short); assert.ok(N.route([a, b])); assert.ok(N.route([b, a]));
  const M = new Net(R); M.load(JSON.parse(JSON.stringify(N.save()))); assert.ok(M.route([a, b]));
});
