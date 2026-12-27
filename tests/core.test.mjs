import test from 'node:test'; import assert from 'node:assert/strict';
import { Terrain } from '../src/core/terrain.js'; import { Track, Path, biarc, makePiece, BRIDGE, TUNNEL } from '../src/core/track.js';
import { PIECE, TRAINS, ENVS } from '../src/core/config.js'; import { Run, specOf, maxLoad, estimate, curveSpeed } from '../src/core/physics.js';
import { runSurvey } from '../src/core/planner.js'; import { MAPS } from '../src/core/maps.js'; import { surveyRules, jobFor, testTrain } from '../src/core/goals.js';
const near = (a, b, e, m) => assert.ok(Math.abs(a - b) <= e, `${m || ''} ${a} vs ${b}`);
const flat = () => ({ at: () => 20, W: 1760, D: 1100, tunnelAt: 10, inCity: () => false, A: { x: 245, z: 550, th: 0, y: 20 }, B: { x: 1505, z: 550, th: 0, y: 20 } });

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
const TYPES = ['freight', 'coach', 'speed'];
function wins(j) {                                       // is there a route that earns all three stars?
  const t = new Terrain(j.env, j.seed), T = new Track(t, j.train);
  for (const o of surveyRules(j).flatMap(o => [{ ...o, budgetNodes: 1800, tries: 2 }, o, { ...o, greed: 1 }, { ...o, greed: 1.6 }])) { const r = runSurvey(t, j.train, o); if (!r) continue; T.pieces = r.pieces; const c = T.totals().cost, good = j.type === 'freight' ? maxLoad(new Path(T)).tons >= j.goal.tons : estimate(T, specOf(j.train, testTrain(j))).time <= j.goal.time; if (good && c <= j.budget) return { cost: c, km: T.totals().len / 100 }; } return null;
}
test('every first-choice contract can earn three stars', () => { for (const env of Object.keys(ENVS)) for (const type of TYPES) { const j = jobFor(env, type), w = wins(j); assert.ok(j.budget && w, `${j.id} has no three-star route`); console.log(`   ${j.id}: ${w.km.toFixed(0)} km, $${w.cost.toFixed(0)}M of $${j.budget}M`); } });
test('random maps can earn three stars', () => { for (const env of Object.keys(ENVS)) { const k = Object.keys(MAPS[env]).map(Number); assert.ok(k.length > 15); for (const seed of [k[3], k[8], k[14]]) for (const type of TYPES) assert.ok(wins(jobFor(env, type, seed)), `${env} ${type} ${seed}`); } });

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
