import { ENGINES, ENVS, JOBS } from './config.js';
import { MAPS } from './maps.js';
import { Path, Track } from './track.js';
import { maxLoad, estimate, specOf, wholePath } from './physics.js';

// A contract: one land, one map (seed), one kind of train.
export function jobFor(env, type, seed = ENVS[env].seed) {
  const [title, size] = JOBS[env][type], m = MAPS[env]?.[seed]?.[type];
  const heavy = type === 'freight' || type === 'diesel', goal = heavy ? { tons: m ? m[1] : size } : type === 'coach' ? { pax: size, time: m ? m[1] : 0 } : { time: m ? m[1] : 0 };
  return { id: `${env}-${type}-${seed}`, env, type: heavy ? 'freight' : type, shed: type, seed, train: type === 'speed' || type === 'local' ? type : 'steam', title, goal, budget: m ? m[0] : null };
}
export const testTrain = (job) => job.type === 'coach' ? { engine: 'pacific', cars: Array(job.goal.pax / 60).fill('coach') } : job.type === 'local' ? { cars: 4 } : { mids: 4 };
// Budget and goal, taken from a route the surveyor actually found. Never asks for the impossible.
export function terms(job, terrain, route) {
  const T = new Track(terrain, job.train); T.pieces = route.pieces; const goal = { ...job.goal };
  if (job.type === 'freight') goal.tons = Math.max(60, Math.min(goal.tons, Math.floor(maxLoad(new Path(T), job.shed === 'diesel' ? 'diesel' : undefined).tons / 60) * 60));
  else goal.time = Math.ceil(estimate(T, specOf(job.train, testTrain(job))).time * 1.1 / 10) * 10;
  return { budget: Math.round(T.totals().cost * 1.2), goal };
}
// What route quality the goal needs, so the surveyor can look for it.
export function surveyRules(job) {
  if (job.type === 'local') return [{ maxUp: 4 }, { maxUp: 5 }];
  if (job.type === 'speed') return [{ minR: 400 }, { minR: 180 }];
  const e = job.type === 'freight' ? ENGINES[job.shed === 'diesel' ? 'diesel' : 'consolidation'] : ENGINES.pacific, gross = job.type === 'freight' ? job.goal.tons * 80 / 60 : job.goal.pax / 60 * 43;
  const up = Math.min(4, (e.TE / (9.81 * (gross + e.mass)) - .004) * 100 - .15);
  return [{ maxUp: up }, { maxUp: Math.min(4, up + .6) }];
}
export const randomSeed = (env, not) => { const k = Object.keys(MAPS[env]).map(Number).filter(s => s !== not); return k[Math.floor(Math.random() * k.length)]; };
// The one headline number for this contract, for the line so far plus an optional extra piece.
export function headline(job, track, consist, extra) {
  if (extra?.merged) { track = Object.assign(new Track(track.terrain, track.trainId), { origin: track.origin, front: extra.merged }); extra = undefined; }
  if (job.type === 'freight') {
    const p = track.done || (!track.tail.length && track.side === 'front' && !extra?.joins) ? new Path(track, false, extra) : wholePath(track, extra, true), m = maxLoad(p, consist.engine); return { v: m.tons, goal: job.goal.tons, ok: m.tons >= job.goal.tons, up: true, ruling: m.ruling, at: m.at };
  }
  const c = job.type === 'coach' ? { ...consist, cars: Array(Math.ceil(job.goal.pax / 60)).fill('coach') } : consist, e = estimate(track, specOf(job.train, c), extra);
  return { v: e.time, goal: job.goal.time, ok: e.time <= job.goal.time, up: false, top: e.top, avg: e.avg, st: track.stations(extra) };
}
export function score(job, track, run) {
  const s = run.spec, t = track.totals(), arrived = run.state === 'arrived';
  const goal = arrived && (job.type === 'freight' ? s.load >= job.goal.tons : job.type === 'coach' ? s.pax >= job.goal.pax && run.t <= job.goal.time : run.t <= job.goal.time && (job.type !== 'local' || t.stops === track.terrain.stops.length));
  const budget = arrived && t.cost <= job.budget; return { arrived, goal, budget, stars: arrived + goal + budget };
}
export const mmss = (t) => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}` : 'Stalls';
