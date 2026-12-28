// Surveys seeds for every land and writes src/core/maps.js: [budget $M, goal] for each contract.
// Run after changing terrain, buildings, piece sizes, costs or goals:
//   node tests/makemaps.mjs valley 24   (then mountain, city, ranges)   and last:   node tests/makemaps.mjs join
import { readFileSync, writeFileSync } from 'fs'; import { Terrain } from '../src/core/terrain.js'; import { runSurvey } from '../src/core/planner.js'; import { jobFor, surveyRules, terms } from '../src/core/goals.js'; import { ENVS, JOBS } from '../src/core/config.js';
const [,, env, want = 24] = process.argv, tmp = e => `/tmp/maps2-${e}.json`, typesOf = e => Object.keys(JOBS[e]);
if (env === 'join') {
  const o = {}; for (const e of Object.keys(ENVS)) { const TYPES = typesOf(e), all = JSON.parse(readFileSync(tmp(e))), med = (t) => { const v = Object.values(all).map(m => m[t][0]).sort((a, b) => a - b); return v[v.length >> 1]; }, M = TYPES.map(med);
    o[e] = Object.fromEntries(Object.entries(all).filter(([s, m]) => +s === ENVS[e].seed || TYPES.every((t, i) => m[t][0] < M[i] * 1.4))); }      // drop maps where the surveyor had to spend wildly
  writeFileSync(new URL('../src/core/maps.js', import.meta.url), '// Made by tests/makemaps.mjs. Seeds the surveyor has solved, with [budget $M, goal] for each contract.\nexport const MAPS = ' + JSON.stringify(o).replace(/"(\d+)":\{/g, '\n  $1:{') + ';\n'); console.log(Object.entries(o).map(([e, m]) => `${e} ${Object.keys(m).length}`).join(', ')); process.exit();
}
const out = {}; let n = 0; const seeds = [ENVS[env].seed]; for (let s = 10; s < 300; s++) seeds.push(s);
for (const s of seeds) {
  if (n >= want) break; const t = new Terrain(env, s), m = {}; let ok = true;
  for (const type of typesOf(env)) { const j = jobFor(env, type, s); let r = null; for (const o of surveyRules(j)) if ((r = runSurvey(t, j.train, { ...o, tries: 2, budgetNodes: 1800 }))) break; if (!r) { ok = false; break; } const k = terms(j, t, r); m[type] = [k.budget, j.type === 'freight' ? k.goal.tons : k.goal.time]; }
  if (ok) { out[s] = m; n++; writeFileSync(tmp(env), JSON.stringify(out)); }
}
console.log(env, n);
