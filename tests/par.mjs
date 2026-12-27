// Prints what the surveyor finds on each map. Use it to set goals and budgets in config.js.
import { Terrain } from '../src/core/terrain.js'; import { runSurvey } from '../src/core/planner.js';
import { Track, Path } from '../src/core/track.js'; import { maxLoad, estimate, specOf } from '../src/core/physics.js';
const seeds = (process.argv[2] || '7,3').split(','), envs = (process.argv[3] || 'valley,mountain').split(',');
for (const env of envs) for (const s of seeds) {
  const t = new Terrain(env, +s);
  for (const [tr, o] of [['steam', {maxUp:4}], ['steam', { maxUp: 3 }], ['steam', { maxUp: 1.6 }], ['steam', { maxUp: 1.1 }], ['speed', { minR: 400 }], ['speed', { minR: 180 }]]) {
    const t0 = performance.now(), r = runSurvey(t, tr, o);
    if (!r) { console.log(env, s, tr, JSON.stringify(o), 'NO ROUTE', (performance.now() - t0 | 0) + 'ms'); continue; }
    const k = new Track(t, tr); k.pieces = r.pieces; const T = k.totals(), P = new Path(k);
    const e = tr === 'steam' ? estimate(k, specOf('steam', { engine: 'pacific', cars: Array(5).fill('coach') })) : estimate(k, specOf('speed', { mids: 4 }));
    console.log(env, s, tr, JSON.stringify(o), `$${r.cost.toFixed(1)}M n=${r.pieces.length} len=${(T.len / 100).toFixed(1)}km br=${T.bridge | 0} tu=${T.tunnel | 0} steep=${T.steep.toFixed(1)} R=${T.minR | 0} load=${maxLoad(P).tons | 0} t=${e.time | 0}s top=${e.top | 0} nodes=${r.nodes} ${(performance.now() - t0 | 0)}ms`);
  }
}
