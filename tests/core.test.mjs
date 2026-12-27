import test from 'node:test'; import assert from 'node:assert/strict';
import { Terrain } from '../src/core/terrain.js'; import { Track, Path, biarc, makePiece, BRIDGE, TUNNEL } from '../src/core/track.js';
import { PIECE, PIECES, TRAINS, JOBS, SCALE } from '../src/core/config.js'; import { Run, specOf, maxLoad, estimate, curveSpeed } from '../src/core/physics.js';
import { runSurvey } from '../src/core/planner.js'; import { MAPS } from '../src/core/maps.js'; import { surveyRules, jobFor } from '../src/core/goals.js';
const near = (a, b, e, m) => assert.ok(Math.abs(a - b) <= e, `${m || ''} ${a} vs ${b}`);
const flat = () => ({ at: () => 20, A: { x: 245, z: 550, th: 0, y: 20 }, B: { x: 1505, z: 550, th: 0, y: 20 } });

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
  const t = new Terrain('mountain', 3), T = new Track(t, 'steam'); T.pieces = runSurvey(t, 'steam', surveyRules(JOBS[3])[0]).pieces; const safe = Math.floor(maxLoad(new Path(T)).tons / 60), run = n => { const r = new Run(new Path(T), specOf('steam', { engine: 'consolidation', cars: Array(n).fill('hopper') })); for (let i = 0; i < 9000 && r.state === 'run'; i++) r.step(.5); return r.state; };
  assert.equal(run(safe), 'arrived'); assert.equal(run(safe + 5), 'stalled');
});
test('curves hold the high-speed train to their limit', () => { const T = new Track(flat(), 'speed'); for (const id of ['l', 'l', 'mr', 'ml', 'ml', 'mr', 'l']) T.pieces.push(makePiece(PIECE[id], T.head, 0, T.terrain, T.train)); const P = new Path(T), r = new Run(P, specOf('speed', { mids: 4 }), { stop: false }), o = {}; let n = 0; while (r.state === 'run' && r.s < P.len - 5 && n++ < 5000) { r.step(.1); const k = Math.abs(P.at(r.s, o).k); if (k > 1e-6) assert.ok(r.v * 3.6 < curveSpeed(1 / k) * 1.02, `${r.v * 3.6}`); } near(curveSpeed(450), 300, 2); });
test('every built-in contract can earn three stars', () => {
  for (const j of JOBS) { const t = new Terrain(j.env, j.seed), T = new Track(t, j.train); let ok = null; for (const o of surveyRules(j).flatMap(o => [o, { ...o, greed: 1.35 }, { ...o, greed: 1 }, { ...o, greed: 1.6 }])) { const r = runSurvey(t, j.train, o); if (!r) continue; T.pieces = r.pieces; const c = T.totals().cost, good = j.type === 'freight' ? maxLoad(new Path(T)).tons >= j.goal.tons : estimate(T, specOf(j.train, j.type === 'coach' ? { engine: 'pacific', livery: "green", cars: Array(j.goal.pax / 60).fill('coach') } : { mids: 4 })).time <= j.goal.time; if (good && c <= j.budget) { ok = c; break; } ok = null; } assert.ok(ok, `${j.id} has no three-star route`); console.log(`   ${j.id}: $${ok.toFixed(0)}M of $${j.budget}M`); }
});

test('shipped random maps: goals and budgets are reachable', () => {
  for (const env of ['valley', 'mountain']) { const k = Object.keys(MAPS[env]); assert.ok(k.length > 30); for (const seed of [k[0], k[9], k[20], k[30]].map(Number)) for (const type of ['freight', 'coach', 'speed']) {
    const j = jobFor(env, type, seed), t = new Terrain(env, seed); assert.ok(j.budget); let r = null; for (const o of surveyRules(j)) if ((r = runSurvey(t, j.train, { ...o, tries: 2, budgetNodes: 1500 }))) break; assert.ok(r, `${j.id}: no route`); const T = new Track(t, j.train); T.pieces = r.pieces; assert.ok(T.totals().cost <= j.budget, j.id);
    if (type === 'freight') assert.ok(maxLoad(new Path(T)).tons >= j.goal.tons); else assert.ok(estimate(T, specOf(j.train, type === 'coach' ? { engine: 'pacific', cars: Array(j.goal.pax / 60).fill('coach') } : { mids: 4 })).time <= j.goal.time, j.id);
  } }
});
