import test from 'node:test'; import assert from 'node:assert/strict';
import { Terrain, segDist } from '../src/core/terrain.js'; import { Region } from '../src/core/region.js'; import { Track, Path, biarc, makePiece, spread, BRIDGE, TUNNEL } from '../src/core/track.js';
import { PIECE, TRAINS, ENVS, JOBS, STOP } from '../src/core/config.js'; import { Run, haltsFor, specOf, maxLoad, estimate, curveSpeed } from '../src/core/physics.js';
import { runSurvey } from '../src/core/planner.js'; import { MAPS } from '../src/core/maps.js'; import { surveyRules, jobFor, testTrain } from '../src/core/goals.js';
const near = (a, b, e, m) => assert.ok(Math.abs(a - b) <= e, `${m || ''} ${a} vs ${b}`);
const flat = () => ({ at: () => 20, W: 1760, D: 1100, tunnelAt: 10, inCity: () => false, walled: () => false, A: { x: 245, z: 550, th: 0, y: 20 }, B: { x: 1505, z: 550, th: 0, y: 20 } });

test('same seed gives the same map', () => { const a = new Terrain('valley', 7), b = new Terrain('valley', 7); assert.deepEqual(a.h, b.h); assert.notDeepEqual(a.h, new Terrain('valley', 8).h); });
test('pieces join smoothly in position, heading and slope', () => {
  const T = new Track(new Terrain('mountain', 3), 'steam'); for (const id of ['m', 'br', 'ml', 'l']) T.add(T.piece(id, 'fit'));
  for (let i = 1; i < T.pieces.length; i++) { const a = T.pieces[i - 1].end, b = T.pieces[i].samples[0]; near(a.x, b.x, 1e-6); near(a.z, b.z, 1e-6); near(a.y, b.y, 1e-6); near(a.th, b.th, 1e-9); near(a.g, b.g, 1e-9); }
});
test('left and right curves mirror each other and turn by the stated angle', () => { const t = flat(), p = { ...t.A, g: 0 }; for (const [l, r] of [['tl', 'tr'], ['ml', 'mr'], ['bl', 'br']]) { const a = makePiece(PIECE[l], p, 0, t, TRAINS.steam), b = makePiece(PIECE[r], p, 0, t, TRAINS.steam); near(a.end.z - 550, 550 - b.end.z, 1e-6); near(b.end.th, PIECE[r].angle, 1e-9); near(a.end.th, -PIECE[l].angle, 1e-9); } });
test('biarc arrives exactly at the station on the right heading', () => { for (let i = 0; i < 200; i++) { const a = { x: 0, z: 0, th: 0 }, b = { x: 120 + i % 9 * 20, z: (i % 21 - 10) * 8, th: (i % 13 - 6) * .12 }, arcs = biarc(a, b); if (!arcs) continue; let { x, z, th } = a; for (const c of arcs) { const t = th + c.k * c.len; if (!c.k) { x += Math.cos(th) * c.len; z += Math.sin(th) * c.len; } else { x += (Math.sin(t) - Math.sin(th)) / c.k; z -= (Math.cos(t) - Math.cos(th)) / c.k; } th = t; } near(x, b.x, 1e-3); near(z, b.z, 1e-3); near(Math.cos(th - b.th), 1, 1e-6); } });
test('trains refuse track they cannot use', () => { const t = new Terrain('valley', 7), s = new Track(t, 'speed'); assert.match(s.piece('tl', 0).blocked, /sharp/); assert.ok(!s.piece('bl', 0).blocked); assert.ok(Math.abs(new Track(t, 'steam').piece('l', 99).G) <= TRAINS.steam.maxGrade); });
test('track cannot run through itself', () => { const T = new Track(flat(), 'steam'); let hit = null; for (let i = 0; i < 14 && !hit; i++) { const p = T.piece('tr', 0); if (p.blocked) hit = p.blocked; else T.add(p); } assert.match(hit, /own track/); });
test('undo and save put things back exactly', () => { const t = new Terrain('mountain', 3), T = new Track(t, 'steam'); for (const id of ['l', 'mr', 's']) T.add(T.piece(id, 'fit')); const c = T.totals().cost, U = new Track(t, 'steam'); U.restore(JSON.parse(JSON.stringify(T.serialize()))); near(U.totals().cost, c, 1e-9); T.undo(); assert.equal(T.pieces.length, 2); });
test('steeper or tighter track lowers the safe load', () => { const load = (id, g) => { const T = new Track(flat(), 'steam'); for (let i = 0; i < 2; i++) T.pieces.push(makePiece(PIECE[id], T.head, g, T.terrain, T.train)); return maxLoad(new Path(T)).tons; }; assert.ok(load('l', 1) > load('l', 2)); assert.ok(load('l', 2) > load('l', 3)); assert.ok(load('mr', 2) < load('l', 2)); near(load('l', 2), (205 / (9.81 * .024) - 130) * .75, 12, '2% by hand'); });
test('a safe load arrives and a big overload stalls', () => {
  const t = new Terrain('mountain', 3), T = new Track(t, 'steam'); T.pieces = runSurvey(t, 'steam', surveyRules(jobFor('mountain', 'freight'))[0]).pieces; const safe = Math.floor(maxLoad(new Path(T)).tons / 60), run = n => { const r = new Run(new Path(T), specOf('steam', { engine: 'consolidation', cars: Array(n).fill('hopper') })); for (let i = 0; i < 9000 && r.state === 'run'; i++) r.step(.5); return r.state; };
  assert.equal(run(safe), 'arrived'); assert.equal(run(safe + 5), 'stalled');
});
test('curves hold the high-speed train to their limit', () => { const T = new Track(flat(), 'speed'); for (const id of ['l', 'l', 'mr', 'ml', 'ml', 'mr', 'l']) T.pieces.push(makePiece(PIECE[id], T.head, 0, T.terrain, T.train)); const P = new Path(T), r = new Run(P, specOf('speed', { mids: 4 }), { stop: false }), o = {}; let n = 0; while (r.state === 'run' && r.s < P.len - 5 && n++ < 5000) { r.step(.1); const k = Math.abs(P.at(r.s, o).k); if (k > 1e-6) assert.ok(r.v * 3.6 < curveSpeed(1 / k) * 1.02, `${r.v * 3.6}`); } near(curveSpeed(450), 300, 2); });
const typesOf = (e) => Object.keys(JOBS[e]);
function wins(j) {                                       // is there a route that earns all three stars?
  const t = new Terrain(j.env, j.seed), T = new Track(t, j.train);
  for (const o of surveyRules(j).flatMap(o => [{ ...o, budgetNodes: 1800, tries: 2 }, o, { ...o, greed: 1 }, { ...o, greed: 1.6 }])) { const r = runSurvey(t, j.train, o); if (!r) continue; T.pieces = r.pieces; const c = T.totals().cost, good = j.type === 'freight' ? maxLoad(new Path(T), j.shed === 'diesel' ? 'diesel' : undefined).tons >= j.goal.tons : estimate(T, specOf(j.train, testTrain(j))).time <= j.goal.time && (j.type !== 'local' || T.totals().stops === t.stops.length); if (good && c <= j.budget) return { cost: c, km: T.totals().len / 100 }; } return null;
}
test('every first-choice contract can earn three stars', () => { for (const env of Object.keys(ENVS)) for (const type of typesOf(env)) { const j = jobFor(env, type), w = wins(j); assert.ok(j.budget && w, `${j.id} has no three-star route`); console.log(`   ${j.id}: ${w.km.toFixed(0)} km, $${w.cost.toFixed(0)}M of $${j.budget}M`); } });
test('random maps can earn three stars', () => { for (const env of Object.keys(ENVS)) { const k = Object.keys(MAPS[env]).map(Number); assert.ok(k.length > 10); for (const seed of [k[3], k[8], k[Math.min(14, k.length - 1)]]) for (const type of typesOf(env)) assert.ok(wins(jobFor(env, type, seed)), `${env} ${type} ${seed}`); } });

// ---- joints ----
const line = () => { const T = new Track(new Terrain('valley', 7), 'steam'); for (const id of ['l', 'm', 'br', 'l', 'ml', 'm', 'l', 's']) { const p = T.piece(id, 'fit'); if (!p.blocked) T.add(p); } return T; };
test('moving a joint changes its own height and leaves every other joint where it was', () => {
  const T = line(), was = T.pieces.map(p => p.end), k = 3, r = T.setJoint(k, was[k].y + 1.5); assert.ok(r.moved); T.pieces.forEach((p, i) => { near(p.end.y, was[i].y + (i === k ? 1.5 : 0), 1e-6, `joint ${i}`); near(p.end.x, was[i].x, 1e-9); near(p.end.z, was[i].z, 1e-9); });
  for (let i = 1; i < T.pieces.length; i++) { near(T.pieces[i].samples[0].y, T.pieces[i - 1].end.y, 1e-9); near(T.pieces[i].samples[0].g, T.pieces[i - 1].end.g, 1e-9); }
});
test('a joint stops at the steepest slope the train allows, and says why', () => { const T = line(), y = T.pieces[2].end.y, r = T.setJoint(2, y + 90); assert.match(r.why, /limit is 4%|Too high/); for (const p of T.pieces) assert.ok(Math.abs(p.G) <= 4.0001); });
test('evening out gives the same slope on both sides', () => { const T = line(); T.setJoint(3, T.pieces[3].end.y + 1); const r = T.setJoint(3, T.evenHeight(3)); if (!r.why) near(T.pieces[3].G, T.pieces[4].G, .02); });
test('an adjusted line saves and loads exactly', () => { const T = line(); T.setJoint(2, T.pieces[2].end.y + 1); const U = new Track(T.terrain, 'steam'); U.restore(JSON.parse(JSON.stringify(T.serialize()))); assert.equal(U.pieces.length, T.pieces.length); near(U.head.y, T.head.y, 1e-6); near(U.totals().cost, T.totals().cost, 1e-6); });
test('joints can still move once the station is joined', () => { const t = new Terrain('mountain', 3), T = new Track(t, 'steam'); T.pieces = runSurvey(t, 'steam', { maxUp: 2.5 }).pieces; const k = T.pieces.length - 2, r = T.setJoint(k, T.pieces[k].end.y + .5); assert.ok(r.moved, r.why); assert.ok(T.done); near(T.head.y, t.B.y, 1e-6); near(T.head.g, 0, 1e-9); });

// ---- city ----
test('buildings: pay to clear houses, pass over or under them, never through a tower', () => {
  const t = new Terrain('city', 5), tr = TRAINS.steam, at = (b, y) => makePiece(PIECE.s, { x: b.x - 20, z: b.z, th: 0, y, g: 0 }, 0, t, tr), row = t.buildings.find(b => b?.kind === 'row' && b.x > 1700 && b.x < 2500 && b.z > 200 && b.z < 900), tower = t.buildings.find(b => b?.kind === 'tower');
  assert.ok(at(row, row.y).razed.includes(row.id)); assert.ok(at(row, row.y).land >= row.val); assert.ok(!at(row, row.top + 9).razed.includes(row.id)); assert.equal(at(row, row.y - 12).razed.length, 0); assert.match(at(tower, tower.y).blocked, /tower/); assert.ok(!at(tower, tower.y - 12).blocked);
});
test('a building is only paid for once', () => { const t = new Terrain('city', 5), T = new Track(t, 'steam'); T.pieces = runSurvey(t, 'steam', { maxUp: 3 }).pieces; const all = T.pieces.flatMap(p => p.razed); assert.equal(new Set(all).size, all.length); });

// ---- the local and its stops ----
const metro = (list, x, off = 0) => { const t = { ...flat(), stops: [{ i: 0, name: 'Test', x, z: 550 + off, y: 20 }], building: () => null }, T = new Track(t, 'local'); for (const [id, G] of list) T.pieces.push(makePiece(PIECE[id], T.head, G, t, T.train)); return T; };
test('a stop is served by a straight, nearly level line through its ring, and not otherwise', () => {
  const S = (...a) => metro(...a).stations().list[0]; assert.ok(S([['l', 0]], 330).ok); assert.ok(S([['l', 0]], 330, STOP.reach - 3).ok); assert.equal(S([['l', 0]], 330, STOP.reach + 3).why, null); assert.match(S([['l', 3]], 330).why, /Too steep/); assert.match(S([['tr', 0], ['tl', 0], ['tr', 0]], 310, 10).why, /curve|run on/); assert.match(S([['s', 0]], 262).why, /run on/);
});
test('the local halts centred on the platform, waits, then carries on', () => {
  const T = metro([['l', 0], ['l', 0], ['l', 0], ['l', 0]], 500), sp = specOf('local', { cars: 4 }), P = new Path(T), h = haltsFor(P, sp, T.stations()), r = new Run(P, sp, { halts: h }); let stood = 0, where = 0, g = 0; while (r.state === 'run' && g++ < 9000) { r.step(.1); if (r.at) { stood += .1; where = r.s; assert.equal(r.v, 0); } }
  assert.equal(r.state, 'arrived'); near(stood, STOP.halt, .4); near(where, h[0].s, .5); near(where - sp.len / 2 - P.from + 245, 500, 4);
});
test('stops never move a building or change an older map', () => { const t = new Terrain('city', 5), n = t.buildings.length; assert.ok(n > 2500); assert.equal(t.stops.length, 4); for (const s of t.stops) assert.ok(s.x > 90 && s.z > 90 && s.x < t.W - 90 && s.z < t.D - 90); });

// ---- laying backwards from the last station, and saves ----
test('a line laid from both ends joins into one, keeps its stops, and saves and loads exactly', () => {
  for (const [env, id, lv, share] of [['valley', 'steam', null, .5], ['valley', 'local', null, 1], ['city', 'local', 0, .5], ['mountain', 'steam', null, 1]]) {
    const t = new Terrain(env, ENVS[env].seed), T = new Track(t, id), local = id === 'local', plan = () => runSurvey(t, id, { maxUp: 4, from: T.head, to: T.goal, rev: T.side === 'back', ...(local ? { todo: T.side === 'back' ? T.stations().list.filter(q => !q.ok).map(q => q.stop).reverse() : T.stations().list.filter(q => !q.ok).map(q => q.stop) } : { onward: null }) });
    T.lv = lv; T.side = 'back'; let r = plan(); assert.ok(r, `${env} back`); const own = r.pieces.filter(p => !p.joins); for (const p of own.slice(0, Math.ceil(own.length * share))) T.add(T.piece(p.def.id, p.G)); const tail = T.tail.map(p => p.end), part = JSON.parse(JSON.stringify(T.serialize())); { const U = new Track(t, id); U.restore(part); assert.equal(U.tail.length, tail.length); near(U.headOf('back').y, tail.at(-1).y, 1e-9); }
    T.side = 'front'; if (share < 1) { r = plan(); assert.ok(r, `${env} front`); for (const p of r.pieces) if (!p.joins) T.add(T.piece(p.def.id, p.G)); } const c = T.connect(); assert.ok(c && !c.why, c?.why); T.add(c); assert.ok(T.done); assert.equal(T.tail.length, 0); for (const e of tail) assert.ok(T.front.some(p => Math.hypot(p.end.x - e.x, p.end.z - e.z) < .01 && Math.abs(p.end.y - e.y) < .01));
    const P = new Path(T).pts; for (let i = 1; i < P.length; i++) { assert.ok(Math.hypot(P[i].x - P[i - 1].x, P[i].z - P[i - 1].z) < 6.1); assert.ok(Math.abs(P[i].th - P[i - 1].th) < .06); assert.ok(Math.abs(P[i].y - P[i - 1].y) < 1); } if (local) assert.equal(T.stations().served.length, t.stops.length);
    const U = new Track(t, id); U.restore(JSON.parse(JSON.stringify(T.serialize()))); assert.ok(U.done); near(U.totals().cost, T.totals().cost, 1e-6); assert.equal(estimate(T, specOf(id, local ? { cars: 4 } : { engine: 'pacific', cars: ['coach'] })).state, 'arrived');
  }
});
test('named saves: keep, load, undo a load, delete, and move by file', async () => {
  const m = {}; globalThis.localStorage = { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; const { Save } = await import('../src/core/save.js'), S = new Save(); S.d.stars.x = 3; S.put(); assert.ok(S.keepAs('One')); const id = S.slots()[0].id; S.d.stars.x = 1; S.d.stars.y = 2; S.put(); assert.ok(S.load(id)); assert.deepEqual(S.d.stars, { x: 3 }); assert.deepEqual(new Save().d.stars, { x: 3 }); assert.ok(S.load('auto')); assert.deepEqual(S.d.stars, { x: 1, y: 2 });
  const f = S.toText(); S.d.stars = {}; assert.ok(!S.fromText('{"a":1}')); assert.ok(!S.fromText('nonsense')); assert.ok(S.fromText(f)); assert.deepEqual(S.d.stars, { x: 1, y: 2 }); S.drop(id); assert.ok(!S.slots().some(q => q.id === id)); delete globalThis.localStorage;
});

// ---- the town plan, and what the railway does to it ----
const towns = () => [new Terrain('city', 5), new Region()], dist = (x, z, r) => { let d = 1e9; for (let i = 1; i < r.pts.length; i++) d = Math.min(d, segDist(x, z, ...r.pts[i - 1], ...r.pts[i])); return d; };
test('every street leads somewhere: both ends meet another street, a big bridge, or the edge of the map', () => {
  for (const t of towns()) { let loose = 0, n = 0; for (const r of t.plan.roads) { const a = r.pts[0], b = r.pts.at(-1); if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) continue; for (const [x, z] of [a, b]) { n++; if (x < 25 || z < 25 || x > t.W - 25 || z > t.D - 25) continue; if (t.plan.roads.some(o => o !== r && dist(x, z, o) < o.hw + r.hw + 3) || t.bridges.some(q => Math.hypot(q.x - x, q.z - z) < q.len + 12)) continue; loose++; } } assert.ok(n > 100); assert.equal(loose, 0, `${loose} of ${n} ends`); }
});
test('no building stands on a street, in the water, or in a station square', () => {
  for (const t of towns()) for (const b of t.buildings) { if (!b || b.kind === 'road') continue; const c = Math.cos(b.th), s = Math.sin(b.th); for (const [u, v] of [[0, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const x = b.x + u * b.hx * c - v * b.hz * s, z = b.z + u * b.hx * s + v * b.hz * c; assert.ok(t.plan.road(x, z) < 0, `${b.kind} on a street at ${x | 0},${z | 0}`); assert.ok(t.at(x, z) > 2); assert.ok(![3, 5, 6].includes(t.plan.kindAt(x, z))); } }
});
test('every station square is dry land', () => { const R = new Region(); for (const q of R.plan.spec.squares) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) assert.ok(R.shore(q.x + a * q.hu * Math.cos(q.th) - b * q.hv * Math.sin(q.th), q.z + a * q.hu * Math.sin(q.th) + b * q.hv * Math.cos(q.th)) > 5, q.s.name); });
test('retaining walls cost more, leave the rails alone, clear no more houses, and are saved', () => {
  const t = new Terrain('valley', 7), lay = (wall) => { const T = new Track(t, 'steam'); T.wall = wall; for (const [id, G] of [['l', 0], ['ml', .5], ['l', 1], ['l', 0]]) T.pieces.push(T.piece(id, G)); return T; }, a = lay(false), b = lay(true); assert.ok(b.totals().cost > a.totals().cost); a.pieces.forEach((p, i) => p.samples.forEach((s, k) => near(s.y, b.pieces[i].samples[k].y, 1e-9)));
  const U = new Track(t, 'steam'); U.restore(JSON.parse(JSON.stringify(b.serialize()))); assert.deepEqual(U.pieces.map(p => p.wall), b.pieces.map(p => p.wall)); near(U.totals().cost, b.totals().cost, 1e-9); assert.equal(a.edges(3, true), null); assert.ok(a.pieces[3].wall && !a.pieces[0].wall); near(a.pieces[3].cost, b.pieces[3].cost, 1e-9); a.edges(3, false); near(a.totals().cost, lay(false).totals().cost, 1e-9);
  const c = new Terrain('city', 5), n = (wall) => { let r = 0; const T = new Track(c, 'steam'); T.wall = wall; for (let i = 0; i < 4; i++) { const p = T.piece('l', -.5); T.pieces.push(p); r += p.razed.length; } return r; }; assert.ok(n(true) <= n(false));
});
test('in town blocks every cutting and bank has walls, and banks never spill over a street', () => {
  const t = new Terrain('city', 5), T = new Track(t, 'steam'); T.pieces = runSurvey(t, 'steam', { maxUp: 3 }).pieces; for (const s of T.pieces.flatMap(p => p.samples)) if (s.w === 0 && t.walled(s.x, s.z)) assert.ok(s.wl);
  for (const s of T.pieces.flatMap(p => p.samples)) if (s.w === 0 && !s.wl && Math.abs(s.y - s.gy) > 1.4) { const e = spread(s) - .5; for (const o of [e, -e]) assert.ok(t.plan.road(s.x - Math.sin(s.th) * o, s.z + Math.cos(s.th) * o) < 0); }
});
test('streets that cross the line get gates, a bridge, an opening or a closed end to suit the height', () => {
  const t = new Terrain('city', 5), seen = new Set(); for (const G of [-3, -1, 0, 1, 3]) for (const s of [1, -1]) { const T = new Track(t, 'steam'); for (const [id, g] of [['l', G], ['l', -G * .6 * s], ['ml', 0], ['l', G * s], ['l', -G], ['mr', 0], ['l', G]]) { const p = T.piece(id, g); T.pieces.push(p); for (const c of p.streets) { seen.add(c.kind); const d = c.y - .7 - t.at(c.x, c.z); if (c.kind === 'over') assert.ok(d < -3); if (c.kind === 'level') assert.ok(Math.abs(d) < 3.3); if (c.kind === 'under') assert.ok(p.samples.some(q => q.w === BRIDGE && Math.hypot(q.x - c.x, q.z - c.z) < 5)); } } } for (const k of ['over', 'under', 'level', 'closed']) assert.ok(seen.has(k), k);
});
