// Surveys many seeds and keeps the good ones, with goals and budgets, in src/core/maps.js.
// Run after changing terrain, costs or goals:  node tests/makemaps.mjs valley 40 && node tests/makemaps.mjs mountain 40 && node tests/makemaps.mjs join
import { readFileSync, writeFileSync } from 'fs'; import { Terrain } from '../src/core/terrain.js'; import { runSurvey } from '../src/core/planner.js'; import { jobFor, surveyRules, terms } from '../src/core/goals.js';
const [,, env, want = 40] = process.argv, tmp = e => `/tmp/maps-${e}.json`;
if (env === 'join') { const o = Object.fromEntries(['valley', 'mountain'].map(e => [e, JSON.parse(readFileSync(tmp(e)))])); writeFileSync(new URL('../src/core/maps.js', import.meta.url), '// Made by tests/makemaps.mjs. Seeds the surveyor has solved, with [budget $M, goal] for each contract.\nexport const MAPS = ' + JSON.stringify(o).replace(/"(\d+)":\{/g, '\n  $1:{') + ';\n'); process.exit(); }
const out = {}; let n = 0;
for (let s = 10; n < want && s < 400; s++) {
  const t = new Terrain(env, s), m = {}; let ok = true;
  for (const type of ['freight', 'coach', 'speed']) { const j = jobFor(env, type, s); let r = null; for (const o of surveyRules(j)) if ((r = runSurvey(t, j.train, { ...o, tries: 2, budgetNodes: 1500 }))) break; if (!r || r.cost > (type === 'speed' ? 330 : 100)) { ok = false; break; } const k = terms(j, t, r); m[type] = [k.budget, type === 'freight' ? k.goal.tons : k.goal.time]; }
  if (ok) { out[s] = m; n++; writeFileSync(tmp(env), JSON.stringify(out)); }
}
console.log(env, n);
