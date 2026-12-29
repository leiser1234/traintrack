// The two very large maps and the network game on them.   node --test tests/net.test.mjs
// tests/refnet.json holds the New York network the surveyor laid when the budgets were made (npm run net).
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { Region, geo } from '../src/core/region.js'; import { TS } from '../src/core/big.js'; import { Net, layAll } from '../src/core/net.js'; import { joinUp } from '../src/core/auto.js'; import { Sim } from '../src/core/sim.js'; import { Terrain, segDist } from '../src/core/terrain.js'; import { Track, TUNNEL, BRIDGE, GROUND } from '../src/core/track.js'; import { runSurvey } from '../src/core/planner.js'; import { STAGES, OPEN_STAGES, NORTH_STAGES, timetable, stationIndex, grade, legs } from '../src/core/services.js'; import { BUILD } from '../src/core/config.js';
const R = new Region('nyc'), O = new Region('open'), saves = JSON.parse(readFileSync(new URL('./refnet.json', import.meta.url))), id = (s, T = R) => stationIndex(T.stations, s), load = (i) => { const N = new Net(R); N.load(JSON.parse(JSON.stringify(saves[i]))); return N; };
import { TRAINMODE } from '../src/trains.js'; import { FLEET, specFor } from '../src/core/fleet.js'; import { holeAt } from '../src/core/track.js';
const full = (i, x = 1) => timetable(i, R.stations, Object.fromEntries(STAGES[i].services.map(s => [s.id, { perHour: Math.round(s.full * x) }])));
const relane = (N, f) => { for (const l of N.lines) for (let k = 0; k < l.pieces.length;) { const [a, b] = N.stretch(l, k); l.retrack(a, b, f(l, k)); k = b + 1; } };

// ---- the maps ----
test('New York is 60 km across, true in both directions, and its land and water are where they should be', () => {
  assert.ok(R.W * R.scale.H > 55000); const [ax, az] = geo(-74, 40.75), [bx, bz] = geo(-73.9, 40.75), [, cz] = geo(-74, 40.85); assert.ok(Math.abs((bx - ax) * 2.25 - 8420) < 30); assert.ok(Math.abs((az - cz) * 2.25 - 11105) < 30); void bz;
  for (const [n, lon, lat, land] of [['Hudson at 34th Street', -74.012, 40.757, 0], ['Hudson at the bridge', -73.952, 40.852, 0], ['East River', -73.969, 40.744, 0], ['Upper Bay', -74.05, 40.67, 0], ['Times Square', -73.9855, 40.758, 1], ['Central Park', -73.9665, 40.7812, 1], ['Jersey City', -74.063, 40.7325, 1], ['Newark', -74.172, 40.7357, 1], ['Long Island City', -73.945, 40.747, 1], ['Newark Bay', -74.12, 40.69, 0]]) { const [x, z] = geo(lon, lat); assert.equal(R.shore(x, z) > 0, !!land, n); assert.equal(R.at(x, z) > 0, !!land, n); }
});
test('Manhattan stations lie below the street, every gateway stands on dry land and suits its kind', () => {
  for (const s of ['penn', 'gct', 'harlem']) { const q = R.stations[id(s)]; assert.equal(q.levels.length, 1); assert.ok(q.levels[0] < q.y - R.tunnelAt); } const g = R.stations.filter(s => s.gate); assert.ok(g.length >= 14); for (const s of g) { assert.ok(R.shore(s.x, s.z) > 0, s.id); if (s.gate === 'bridge') assert.ok(s.levels[0] > R.at(s.x, s.z) + BUILD.BRIDGE_AT, s.id); else if (R.shore(s.x, s.z) < 400 && s.y < 30) assert.ok(s.levels[0] <= -BUILD.TUBE, s.id); }
});
test('ten famous towers, Madison Square Garden over Penn Station, and Grand Central, all clear of the streets round them', () => {
  const M = R.marks.filter(m => m.id !== 'vent'); assert.equal(M.length, 12 + R.arenas.length); for (const m of M) { const s = { garden: 'penn', grand: 'gct' }[m.id]; if (s) { const q = R.stations[id(s)]; assert.ok(Math.hypot(q.x - m.x, q.z - m.z) < 1); } const b = R.building(m.x, m.z); assert.equal(b?.mark?.id, m.id); assert.ok(b.solid); }
  const [ex, ez] = geo(-73.9857, 40.7484), e = M.find(m => m.id === 'empire'); assert.ok(Math.hypot(e.x - ex, e.z - ez) * 2.25 < 250); for (const a of M) for (const b of M) if (a !== b) assert.ok(Math.hypot(a.x - b.x, a.z - b.z) > Math.min(a.hx, a.hz) + Math.min(b.hx, b.hz), `${a.id} ${b.id}`);
});
test('on both maps every street leads somewhere', () => {
  for (const T of [R, O]) { const P = T.plan; let loose = 0; P.roads.forEach((r, n) => { if (r.kind === 'ring') return; for (const [x, z] of [r.pts[0], r.pts.at(-1)]) { if (x < 30 || z < 30 || x > T.W - 30 || z > T.D - 30) continue; if (!(P.seg.get(T.tileAt(x, z).k) || []).some(([q, e]) => q !== n && segDist(x, z, ...P.roads[q].pts[e - 1], ...P.roads[q].pts[e]) < P.roads[q].hw + r.hw + 3) && !T.bridges.some(b => Math.hypot(b.x - x, b.z - z) < b.len + 14)) loose++; } }); assert.equal(loose, 0); }
});
test('no building stands on a street, in the water, or in a station square', () => {
  for (const T of [R, O]) for (const s of T.stations) for (const [a, b] of [[0, 0], [1, 0], [0, 1]]) { const t = T.tileAt(s.x + a * TS, s.z + b * TS); for (const q of T.plan.town(t).list) { if (!q || q.kind === 'road' || q.kind === 'mark') continue; assert.equal(T.bld(q.id), q); const c = Math.cos(q.th), n = Math.sin(q.th); for (const [u, v] of [[0, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const x = q.x + u * q.hx * c - v * q.hz * n, z = q.z + u * q.hx * n + v * q.hz * c; assert.ok(T.plan.road(x, z) < 0, `${q.kind} on a street at ${x | 0},${z | 0}`); assert.ok(T.at(x, z) > 2); assert.ok(![3, 5, 6].includes(T.plan.kindAt(x, z))); } } }
});
// ---- the network ----
test('the reference network joins every service, links up with every gateway, and earns three stars in each stage', () => {
  for (const st of STAGES.filter(s => !s.free)) { const N = load(st.i); for (const q of st.services) { assert.ok(legs(N, q).all, q.name); if (q.kind === 'local') for (const s of q.stops) assert.ok(N.busyStation(id(s)), s); } const g = grade(new Sim(N, full(st.i)).finish(), N.totals().cost, st.budget); assert.equal(g.stars, 3, `stage ${st.i + 1}`); }
});
test('Jersey City to Midtown can be laid piece by piece: down, under the Hudson, and up to Penn Station', () => {
  const N = new Net(R); N.setLevel(id('jersey'), 0); for (const [a, ea, b] of [['jersey', 'b', 'uptownA'], ['uptownA', 'b', 'uptownB'], ['uptownB', 'b', 'penn']]) {
    const l = N.begin({ st: id(a), end: ea }); let n = 0; for (; n < 20 && !l.done; n++) { const c = l.connect(); if (c && !c.why && c.to.st === id(b)) { l.add(c); break; } let best = null, bs = 1e9; for (const r of [1, 2, 4]) { l.reach = r; const G = ['a', 'b'].map(e => N.arrive({ st: id(b), end: e })[0]).sort((p, q) => Math.hypot(p.x - l.head.x, p.z - l.head.z) - Math.hypot(q.x - l.head.x, q.z - l.head.z)); l.aim = G[0]; for (const p of l.fan('under')) if (!p.blocked) for (const g of G) { const d = Math.hypot(p.end.x - g.x, p.end.z - g.z), th = Math.atan2(g.z - p.end.z, g.x - p.end.x), s = d + 900 * (1 - Math.cos(p.end.th - th)) + Math.min(d, 900) * (1 - Math.cos(th - g.th)) + (d < 150 ? 700 : 0); if (s < bs) { bs = s; best = p; } } } assert.ok(best, `stuck after ${a}`); l.add(best); } assert.ok(l.done, `${a} to ${b}`);
  } assert.ok(N.route(['jersey', 'uptownA', 'uptownB', 'penn'].map(s => id(s)))); const wet = N.lines.flatMap(l => l.pieces).flatMap(p => p.samples).filter(s => s.gy < 0); assert.ok(wet.length > 60); assert.ok(wet.every(s => s.w === TUNNEL && s.y <= -BUILD.TUBE + .01));
});
test('a tunnel may cross any river anywhere once it is deep enough, and not before', () => {
  for (const [lon, lat, th] of [[-74.028, 40.735, 0], [-74.0215, 40.76, .3], [-73.955, 40.86, .4], [-73.9665, 40.752, .4], [-74.0, 40.704, .9]]) { const N = new Net(R), [x, z] = geo(lon, lat), T = N.begin({ st: id('jersey'), end: 'b' }); for (const [y, ok] of [[-BUILD.TUBE - .3, true], [-4, false]]) { T.pieces = []; T.start = { x, z, y, th, g: 0 }; const p = T.piece('l@2', 0), wet = p.samples.some(s => s.gy < 0 && s.gy > -5); assert.ok(wet, `${lon} is not at the water`); assert.equal(!p.blocked, ok, `${lon}, ${lat} at ${y}: ${p.blocked}`); } }
});
test('longer pieces keep their shape: four times the length, four times the radius, saved and loaded', () => {
  const N = new Net(O); N.setLevel(id('lake', O), 1); const l = N.begin({ st: id('lake', O), end: 'b' }), a = l.piece('ml', 0); l.reach = 4; const b = l.piece('ml', 0); assert.ok(Math.abs(b.len / a.len - 4) < .02 && Math.abs(b.minR / a.minR - 4) < .05); assert.ok(Math.abs((b.end.th - l.head.th) - (a.end.th - l.head.th)) < 1e-6); const p = ['ml', 'l', 'br'].flatMap(q => ['fit', 'over'].map(g => l.piece(q, g))).find(q => !q.blocked); l.add(p); const M = new Net(O); M.load(JSON.parse(JSON.stringify(N.save()))); assert.deepEqual(M.lines[0].head, l.head);
});
test('one track everywhere is cheaper but cannot carry the goals', () => { for (const i of [0, 3]) { const N = load(i), c = N.totals().cost; relane(N, () => 1); assert.ok(N.totals().cost < c * .8); assert.ok(!grade(new Sim(N, full(i)).finish(), 0, 1).vol, `stage ${i + 1}`); } });
test('a saved network loads the same', () => { const N = load(3), M = new Net(R); M.load(JSON.parse(JSON.stringify(N.save()))); assert.equal(M.lines.length, N.lines.length); assert.ok(Math.abs(M.totals().cost - N.totals().cost) < .01); assert.ok(M.lines.every(l => l.done)); });
test('trains never touch, meet head on, or freeze, on any mix of one, two and three tracks', () => {
  const body = (q, o = {}) => { const r = []; for (let d = 2; d < q.len; d += 6) { q.way.at(q.run.s - d, o); r.push([o.x, o.y, o.z]); } return r; };
  for (const [name, f, x] of [['one', () => 1, .6], ['two', () => 2, 1.6], ['three', () => 3, 1.5], ['mixed', (l, k) => 1 + (l.id * 7 + k) % 3, .8]]) {
    const N = load(3); relane(N, f); const s = new Sim(N, full(3, x)); let near = 99, n = 0; while (s.state === 'run') { s.step(1); if (n++ % 6) continue; const B = s.trains.map(q => body(q)); for (let i = 0; i < B.length; i++) for (let j = 0; j < i; j++) if (Math.hypot(B[i][0][0] - B[j][0][0], B[i][0][2] - B[j][0][2]) < 300) for (const a of B[i]) for (const b of B[j]) near = Math.min(near, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])); }
    assert.equal(s.state, 'done', name); assert.ok(near > 3.8, `${name}: ${near.toFixed(1)}`); assert.ok(s.report().sv.reduce((a, q) => a + q.done, 0) > 5, name);
  }
});
test('a joint that another line leaves from can move, and the other line follows', () => {
  const N = load(3), b = N.lines.find(l => N.stations[l.from.st]?.yard && l.to.line !== undefined), t = N.line(b.to.line), k = b.to.k, y = t.pieces[k].end.y, r = N.setJoint(t, k, y + .5); if (r.moved) { const e = b.pieces[b.pieces.length - 1].end; assert.ok(Math.abs(e.y - t.pieces[k].end.y) < 1e-6); } else assert.ok(r.why); assert.ok(N.route([id('nyard'), id('hunts')]));
});
test('lines may not run through each other', () => { const N = load(0), l = N.lines.reduce((a, b) => a.pieces.length > b.pieces.length ? a : b), m = l.pieces[2].samples[2], T = N.begin({ st: id('nyard'), end: 'b' }); T.start = { x: m.x - Math.cos(m.th + 1.2) * 240, z: m.z - Math.sin(m.th + 1.2) * 240, y: m.y, th: m.th + 1.2, g: 0 }; for (const q of ['l', 'm']) { const p = T.piece(q, 0); if (/another line/.test(N.hit(p, T) || '')) return; T.pieces.push(p); } assert.fail('crossed'); });
test('Open Country: every service can be laid by the surveyor, and only the joined ones need to run', () => {
  const N = new Net(O), S = OPEN_STAGES[0].services, on = (q) => legs(N, q).all; assert.ok(O.stations.every(s => !s.gate && (s.yard || s.levels.length === 3))); for (const q of [S[2], S[1], S[4], S[5]]) for (let i = 1; i < q.stops.length; i++) { const a = id(q.stops[i - 1], O), b = id(q.stops[i], O); if (!N.route([a, b])) assert.ok(layAll(joinUp(N, a, b, 2)), `${q.stops[i - 1]} to ${q.stops[i]}`); } const run = S.filter(on); assert.ok(run.length >= 3 && run.length < S.length); const r = new Sim(N, timetable({ services: run }, O.stations)).finish(); assert.equal(r.state, 'done'); assert.ok(r.sv.every(q => q.done > 0));
});
test('in Harbor City only ramps touch the street, and the terminus takes either level', () => {
  const t = new Terrain('city', 5); assert.equal(t.B.levels.length, 2); for (const [lv, kind] of [[0, TUNNEL], [1, BRIDGE]]) { const u = Object.create(t); u.B = { ...t.B, levels: [t.B.levels[lv]] }; const r = runSurvey(u, 'steam', { maxUp: 4 }); assert.ok(r, `level ${lv}`); const T = new Track(u, 'steam'); T.pieces = r.pieces; assert.ok(T.done); assert.equal(r.pieces.at(-1).samples.at(-1).w, kind); const flat = r.pieces.flatMap(p => p.samples.slice(1, -1)).filter(s => s.w === GROUND && t.inCity(s.x, s.z) && Math.abs(s.g) < .04); assert.equal(flat.length, 0); }
});
test('two lines laid from both ends meet in the middle and carry trains', () => {
  const N = new Net(R), a = id('dock'), b = id('hackA'), back = N.begin({ st: b, end: 'a' }); for (const q of ['m', 'm']) back.add(back.piece(q, 0)); const k = back.pieces.length - 1, l = N.begin({ st: a, end: 'b' }), r = layAll(N.lay(l, { line: back.id, k, dir: -1 }, { maxUp: 3.6 })); assert.ok(r && !r.short, r?.short); assert.ok(N.route([a, b])); assert.ok(N.route([b, a])); const M = new Net(R); M.load(JSON.parse(JSON.stringify(N.save()))); assert.ok(M.route([a, b]));
});

// ---- version 0.7 ----
test('a network saved by version 0.6 still loads: the new stations come after all the old ones', () => {
  const old = JSON.parse(JSON.stringify(saves[3])), want = old.lines.reduce((a, l) => a + l.p.length, 0), N = new Net(R); if (Array.isArray(old.level)) old.level.length = R.stations.findIndex(s => s.id === 'woodside'); N.load(old); assert.equal(N.lines.reduce((a, l) => a + l.pieces.length, 0), want); assert.ok(N.lines.every(l => l.done)); assert.ok(STAGES[3].services.every(q => legs(N, q).all));
});
test('Long Island, the stadiums and the airport stand where they really are', () => {
  for (const [s, lon, lat] of [['woodside', -73.9029, 40.7458], ['citi', -73.8437, 40.7525], ['bayside', -73.7715, 40.7631], ['greatneck', -73.7262, 40.7872], ['portwash', -73.6873, 40.8291], ['yankee', -73.9306, 40.8252], ['meadow', -74.0762, 40.8130]]) { const [x, z] = geo(lon, lat), q = R.stations[id(s)]; assert.ok(Math.hypot(q.x - x, q.z - z) * 2.25 < 700, s); }
  for (const a of R.arenas) { const s = R.stations[id({ yankees: 'yankee', mets: 'citi', bowl: 'meadow' }[a.id])]; assert.ok(Math.hypot(a.x - s.x, a.z - s.z) * 2.25 < 1200, a.id); } const [x, z] = geo(-73.874, 40.777); assert.ok(Math.hypot(R.field.x - x, R.field.z - z) * 2.25 < 1200); assert.ok(R.shore(R.field.x, R.field.z) > 0);
});
test('tracks may pass under the airfield but not over it', () => {
  const f = R.field, [x, z] = f.xz(-250, 300), N = new Net(R), T = N.begin({ st: id('woodside'), end: 'b' }); T.start = { x, z, y: f.y, th: f.th, g: 0 }; assert.ok(T.piece('s', 0).blocked); T.start = { x, z, y: -BUILD.TUBE - 1, th: f.th, g: 0 }; assert.ok(!T.piece('s', 0).blocked);
});
test('every kind of train can run between any two joined stations, on the same tracks as the rest', () => {
  const N = load(3), mine = (type, a, b, stops = [a, b]) => ({ id: `my-${type}`, mine: true, name: type, type, kind: FLEET[type].freight ? 'freight' : 'local', stops: stops.map(s => id(s)), color: '#fff', perHour: 2, offset: 1, goal: 0, cars: FLEET[type].usual });
  for (const type of Object.keys(FLEET)) { const s = new Sim(N, [...full(3), mine(type, 'gct', 'fordham')]), r = s.finish(); assert.equal(s.state, 'done', type); const q = r.sv.find(q => q.id === `my-${type}`); assert.ok(q.done > 0 && q.volume > 0, type); assert.equal(r.runs, true); }
  const short = new Sim(N, [mine('speed', 'secaucus', 'rochelle')]); short.finish(); assert.equal(short.state, 'done'); for (const [type, t] of Object.entries(FLEET)) assert.ok(specFor({ type, cars: t.cars[1] }).len <= 136, `${type} is too long for a platform track`);
});
test('the countdown of a waiting train is right, and looking ahead changes nothing', () => {
  const N = load(3), s = new Sim(N, full(3, 1.3)); let n = 0; while (s.state === 'run' && n < 4) { for (let i = 0; i < 60; i++) s.step(.5); const f = s.trains.find(t => t.held && t.run.v < .5 && t.run.waiting <= 0 && !t.out); if (!f) continue; const snap = () => JSON.stringify([s.t, s.trains.map(t => [t.run.s, t.run.v, t.run.waiting, !!t.held])]), before = snap(), at = s.t, eta = s.ahead(f); assert.equal(snap(), before); if (eta === null) continue; while (f.run.v < .5 && s.t < at + eta + 60) s.step(.5); assert.ok(Math.abs(s.t - at - eta) <= 6, `said ${eta}, was ${s.t - at}`); n++; } assert.ok(n > 0);
});
test('one more train can be sent while the day runs', () => { const N = load(0), s = new Sim(N, full(0)); while (s.t < 1500) s.step(.5); const n = s.trains.length; assert.ok(s.send('nl', 0)); for (let i = 0; i < 400; i++) s.step(.5); assert.ok(s.trains.length + s.sv[0].stat.done > n); assert.equal(s.finish() && s.state, 'done'); });
test('in the cab, a train knows it is in a tunnel and how far off daylight is', () => {
  const N = load(0), s = new Sim(N, full(0)); while (s.trains.length < 1) s.step(.5); const w = s.trains[0].way, o = {}, at = (d) => ({ ...w.at(d, o) }); let a = 40; while (at(a).w !== TUNNEL || at(a - 2).w === TUNNEL) a += 2; let b = a; while (b < w.len && at(b).w === TUNNEL) b += 2; assert.equal(holeAt(at, a - 20, w.len, 400), null); assert.ok(holeAt(at, a + 10, w.len, 400));
});
test('no street runs across a station square or a stadium', () => { for (const T of [R, O]) for (const q of T.plan.spec.squares) { if (q.plain) continue; const c = Math.cos(q.th), s = Math.sin(q.th); for (let a = -.8; a <= .8; a += .1) for (let b = -.7; b <= .7; b += .1) assert.ok(T.plan.road(q.x + a * q.hu * c - b * q.hv * s, q.z + a * q.hu * s + b * q.hv * c) < 0, q.s.name); } });
const joined = () => { const N = load(0), l = N.begin({ st: id('penn'), end: 'b' }); l.n = 2; assert.ok(layAll(N.lay(l, { st: id('gct'), end: 'a' }, { maxUp: 3.6 }))); return N; };
test('the Trains window explains why a station cannot be reached, and what to lay instead', () => {
  const P = R.stations[id('penn')]; P.hub = false; try { const g = Object.create(TRAINMODE); g.net = joined(); assert.deepEqual(g.reachable(id('gct')), [id('penn')]); assert.deepEqual(g.turnsAt(id('gct'), id('newark')), { st: id('penn'), end: 'b' }); const w = g.whyNot(id('gct')); assert.deepEqual(w.map(q => [q.st, q.end]), [[id('gct'), 'b'], [id('penn'), 'a']]); assert.match(w[1].t, /Newark and Jersey City/); } finally { P.hub = true; }
});
test('at a major junction trains turn round on their own platform and reach every line that is joined there', () => {
  const N = joined(), my = (stops, perHour = 6) => ({ id: stops.join(), mine: true, name: stops.join(), type: 'local', kind: 'local', stops: stops.map(q => id(q)), color: '#fff', perHour, offset: 0, goal: 0, cars: 4 }), s = new Sim(N, [my(['newark', 'penn', 'gct'])]); assert.equal(s.sv[0].dirs[0].legs.length, 2); let turns = 0; const T = s.turnRound; s.turnRound = function (q) { const at = (d) => q.way.at(q.run.s - d, {}), a = at(0), b = at(q.len); T.call(this, q); const c = at(0), d = at(q.len); assert.ok(Math.hypot(a.x - d.x, a.z - d.z) < 1 && Math.hypot(b.x - c.x, b.z - c.z) < 1, 'the train jumped'); turns++; };
  const r = s.finish(); assert.equal(r.state, 'done'); assert.ok(turns > 10); assert.ok(r.sv[0].done >= 11 && r.sv[0].late < 120);
});
test('Penn Station takes four services with fifteen trains an hour each way, and none of them touch', () => {
  const N = load(5), l = N.begin({ st: id('penn'), end: 'b' }); l.n = 2; assert.ok(layAll(N.lay(l, { st: id('gct'), end: 'a' }, { maxUp: 3.6 }))); const my = (...stops) => ({ id: stops.join(), mine: true, name: stops.join(), type: 'local', kind: 'local', stops: stops.map(q => id(q)), color: '#fff', perHour: 15, offset: 0, goal: 0, cars: 4 }), s = new Sim(N, [my('newark', 'penn'), my('secaucus', 'penn', 'woodside', 'portwash'), my('newark', 'penn', 'gct'), my('penn', 'gct', 'wakefield')]);
  const P = R.stations[id('penn')], body = (q, o = {}) => { const out = []; for (let d = 1; d < q.len; d += 5) { q.way.at(q.run.s - d, o); if (Math.hypot(o.x - P.x, o.z - P.z) < 300) out.push([o.x, o.y, o.z]); } return out; }; let near = 99, n = 0; while (s.state === 'run') { s.step(1); if (n++ % 6) continue; const B = s.trains.map(q => body(q)); for (let i = 0; i < B.length; i++) for (let j = 0; j < i; j++) for (const a of B[i]) for (const b of B[j]) near = Math.min(near, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])); }
  assert.equal(s.state, 'done'); assert.ok(near > 3.5, near.toFixed(1)); for (const q of s.report().sv) assert.ok(q.done >= 26 && q.late < 240, `${q.id}: ${q.done} trains, ${q.late | 0} s late`);
});
test('lines that only pass each other near a station keep their distance', () => { const N = load(5), L = N.lines, bad = []; for (const a of L) for (const p of a.pieces) { const w = N.hit(p, a, p.joins ? a.to : null); if (w) bad.push(`${a.id}: ${w}`); } assert.deepEqual(bad, []); });
// ---- The Road North, and brick bridges ----
const W = new Region('north'), north = () => { const N = new Net(W); N.load(JSON.parse(readFileSync(new URL('./northnet.json', import.meta.url)))); return N; }, pole = W.stations.find(s => s.id === 'pole');
test('the Road North climbs from Maple Hollow to the North Pole, and the last stretch is the longest climb', () => {
  assert.ok(W.village.length > 100 && !R.village && !O.village); const y = Object.fromEntries(W.stations.map(s => [s.id, s.y])), order = NORTH_STAGES[0].services[0].stops; assert.equal(order[0], 'maple'); assert.equal(order.at(-1), 'pole'); assert.equal(y.pole, Math.max(...Object.values(y))); assert.equal(y.maple, Math.min(...Object.values(y)));
  const up = order.slice(1).map((s, i) => y[s] - y[order[i]]); assert.equal(Math.max(...up), up.at(-1)); assert.ok(up.at(-1) > 2 * Math.max(...up.slice(0, -1))); for (const h of ['lark', 'raven']) { const i = order.indexOf(h); assert.ok(y[h] > y[order[i - 1]] + 40 && y[h] > y[order[i + 1]] + 40, h); }
});
test('the North Pole stop, and every other stop on the Road North, can be reached above ground', () => {
  assert.deepEqual(pole.levels, [pole.y]); assert.ok(Math.abs(pole.y - W.at(pole.x, pole.z)) < 1); for (const s of W.stations) assert.ok(s.levels.some(l => l > W.at(s.x, s.z) - 1), s.id);
  const N = north(), i = pole.i, l = N.lines.find(q => q.to?.st === i || q.from?.st === i); assert.ok(l); const at = l.pieces.flatMap(p => p.samples).filter(s => Math.hypot(s.x - pole.x, s.z - pole.z) < 300); assert.ok(at.length > 10); for (const s of at) assert.equal(s.w, 0);
});
test('all five winter services run on the surveyed line without a stall, and no track crosses a building of the village', () => {
  const N = north(), st = NORTH_STAGES[0]; for (const q of st.services) assert.ok(legs(N, q).all, q.name); const s = new Sim(N, timetable(st, W.stations)); s.finish(1); assert.equal(s.state, 'done'); for (const q of s.report().sv) { assert.ok(q.done > 0); assert.ok(!q.stalls); }
  for (const p of N.lines.flatMap(l => l.pieces).flatMap(p => p.samples)) for (const b of W.village) { const dx = p.x - b.x, dz = p.z - b.z, c = Math.cos(b.th), n = Math.sin(b.th); assert.ok(Math.abs(dx * c + dz * n) > b.hx || Math.abs(dz * c - dx * n) > b.hz, b.name || 'house'); }
  for (const a of W.village) for (const b of W.village) if (a.i !== b.i && a.id < b.id) assert.ok(Math.hypot(a.x - b.x, a.z - b.z) > Math.min(a.hx, a.hz) + Math.min(b.hx, b.hz), `${a.id} ${b.id}`);
});
test('bridges are steel unless brick is chosen; brick costs more, moves no rail, and is kept in a save', () => {
  const N = north(), bk = (n) => n.lines.flatMap(l => l.pieces).flatMap(p => p.samples).filter(s => s.bk).length; assert.equal(bk(N), 0); const c0 = N.totals().cost, xy = N.lines.flatMap(l => l.pieces).flatMap(p => p.samples).map(s => s.x + s.y); for (const l of N.lines) assert.equal(l.edges(null, true, 2), null); assert.ok(bk(N) > 20); assert.ok(N.totals().cost > c0); assert.deepEqual(N.lines.flatMap(l => l.pieces).flatMap(p => p.samples).map(s => s.x + s.y), xy);
  const M = new Net(W); M.load(JSON.parse(JSON.stringify(N.save()))); assert.equal(bk(M), bk(N)); for (const l of M.lines) l.edges(null, false, 2); assert.equal(bk(M), 0); assert.ok(Math.abs(M.totals().cost - c0) < 1e-6);
});
