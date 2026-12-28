// Lays the whole New York network with the surveyor, runs every stage, and writes the budgets.
//   node tests/makenet.mjs            (add "keep" to print only)
import { writeFileSync } from 'fs'; import { Region } from '../src/core/region.js'; import { Net, layAll } from '../src/core/net.js'; import { joinUp } from '../src/core/auto.js'; import { Sim } from '../src/core/sim.js'; import { STAGES, timetable, stationIndex, grade } from '../src/core/services.js';
const R = new Region(), N = new Net(R), id = (s) => stationIndex(R.stations, s), out = [], nets = []; let bad = 0;
for (const st of STAGES) {
  const s = st.services[st.i]; for (let i = 1; i < s.stops.length; i++) { const a = id(s.stops[i - 1]), b = id(s.stops[i]); if (N.route([a, b])) continue; const t = performance.now(), ok = layAll(joinUp(N, a, b, 2)); console.log(`${s.stops[i - 1]} to ${s.stops[i]}: ${ok ? 'laid' : 'NO WAY'} in ${((performance.now() - t) / 1000).toFixed(1)} s, $${N.totals().cost.toFixed(0)}M so far`); if (!ok) bad++; }
  if (st.i === 3) { const l = N.lines.find(l => l.from.st === id('midtown') && l.to?.st === id('harlem')), w = l.retrack(0, l.pieces.length - 1, 3); console.log('  third track, Midtown to Harlem:', w || 'laid'); }
  out.push(Math.ceil(N.totals().cost * 1.12 / 10) * 10); nets.push(N.save()); const r = new Sim(N, timetable(st.i, R.stations, Object.fromEntries(st.services.map(s => [s.id, { perHour: s.full }])))).finish(1), g = grade(r, N.totals().cost, out[st.i]); console.log(`  ${st.name}: budget $${out[st.i]}M, ${g.stars} stars, ${r.sv.map(q => `${q.id} ${q.volume}/${q.goal} ${Math.round(q.late)}s`).join(', ')}`); if (g.stars < 3) bad++;
}
writeFileSync('/tmp/refnet.json', JSON.stringify(nets)); if (process.argv[2] !== 'keep') writeFileSync(new URL('../src/core/netbudget.js', import.meta.url), `// Made by tests/makenet.mjs: $M for everything built up to and including each stage.\nexport const BUDGETS = ${JSON.stringify(out)};\n`); if (bad) process.exit(1);
