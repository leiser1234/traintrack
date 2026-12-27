import { writeFileSync } from 'fs';
import { Terrain } from '../src/core/terrain.js'; import { runSurvey } from '../src/core/planner.js'; import { TRAINS } from '../src/core/config.js';
const [,, env, seed] = process.argv; const t = new Terrain(env, +seed);
const routes = [['steam',{maxUp:1.8}],['steam',{maxUp:3}],['speed',{minR:400}]].map(([a,o]) => { const r = runSurvey(t,a,o); return r ? { cost:r.cost, pts:r.pieces.flatMap(p=>p.samples.map(s=>[s.x,s.z,s.w])) } : null; });
console.log(env, seed, routes.map(r=>r?r.cost.toFixed(1)+' br'+r.pts.filter(p=>p[2]==1).length*4+' tu'+r.pts.filter(p=>p[2]==2).length*4:'none').join(' | '));
writeFileSync(`/tmp/${env}${seed}.json`, JSON.stringify({ nx:t.nx, nz:t.nz, h:Array.from(t.h, v=>+v.toFixed(2)), A:t.A, B:t.B, routes }));
