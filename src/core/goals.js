import { ENGINES, TRAINS, GOALS, JOBS } from './config.js';
import { MAPS } from './maps.js';
import { Path, Track } from './track.js';
import { maxLoad, estimate, specOf } from './physics.js';

export const FIXED = { valley: 7, mountain: 3 };
export function jobFor(env, type, seed) {
  const fixed = JOBS.find(j => j.env === env && j.type === type); if (seed === fixed.seed) return fixed;
  const m = MAPS[env][seed]?.[type], g = GOALS[env][type];
  return { ...fixed, id: `${env}-${type}-${seed}`, seed, goal: m ? { ...g, [type === 'freight' ? 'tons' : 'time']: m[1] } : g, budget: m ? m[0] : null };   // null = survey it on the spot
}
// Budget and goal for a random map, taken from a route the surveyor actually found. Never offers the impossible.
export function terms(job, terrain, route) {
  if (!route) return { budget: 95 * TRAINS[job.train].costMul, goal: job.goal };
  const T = new Track(terrain, job.train); T.pieces = route.pieces; const goal = { ...job.goal };
  if (job.type === 'freight') goal.tons = Math.max(60, Math.min(goal.tons, Math.floor(maxLoad(new Path(T)).tons / 60) * 60));
  else { const c = job.type === 'coach' ? { engine: 'pacific', cars: Array(goal.pax / 60).fill('coach') } : { mids: 4 }, e = estimate(T, specOf(job.train, c)); if (isFinite(e.time)) goal.time = Math.max(goal.time, Math.ceil(e.time * 1.04 / 10) * 10); }
  return { budget: Math.round(route.cost * 1.2), goal };
}
// What route quality the goal needs, so the surveyor can look for it.
export function surveyRules(job) {
  if (job.type === 'speed') return [{ minR: 400 }, { minR: 180 }];
  const e = job.type === 'freight' ? ENGINES.consolidation : ENGINES.pacific, gross = job.type === 'freight' ? job.goal.tons * 80 / 60 : job.goal.pax / 60 * 43;
  const up = Math.min(4, (e.TE / (9.81 * (gross + e.mass)) - .004) * 100 - .15);
  return [{ maxUp: up }, { maxUp: Math.min(4, up + .6) }];
}
export const randomSeed = (env, not) => { const k = Object.keys(MAPS[env]).map(Number).filter(s => s !== not); return k[Math.floor(Math.random() * k.length)]; };
// The one headline number for this contract, for the line so far plus an optional extra piece.
export function headline(job, track, consist, extra) {
  if (job.type === 'freight') {
    const p = new Path(track, false, extra), m = maxLoad(p, consist.engine); return { v: m.tons, goal: job.goal.tons, ok: m.tons >= job.goal.tons, up: true, ruling: m.ruling, at: m.at };
  }
  const c = job.type === 'coach' ? { ...consist, cars: Array(Math.ceil(job.goal.pax / 60)).fill('coach') } : consist, e = estimate(track, specOf(job.train, c), extra);
  return { v: e.time, goal: job.goal.time, ok: e.time <= job.goal.time, up: false, top: e.top, avg: e.avg };
}
export function score(job, track, run) {
  const s = run.spec, t = track.totals(), arrived = run.state === 'arrived';
  const goal = arrived && (job.type === 'freight' ? s.load >= job.goal.tons : job.type === 'coach' ? s.pax >= job.goal.pax && run.t <= job.goal.time : run.t <= job.goal.time);
  const budget = arrived && t.cost <= job.budget; return { arrived, goal, budget, stars: arrived + goal + budget };
}
export const mmss = (t) => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}` : 'Stalls';
