// Lays the whole Road North with the surveyor and keeps it in tests/northnet.json.   node tests/makenorth.mjs
import { writeFileSync } from 'node:fs'; import { Region } from '../src/core/region.js'; import { Net, layAll } from '../src/core/net.js'; import { joinUp } from '../src/core/auto.js'; import { stationIndex, NORTH_STAGES } from '../src/core/services.js';
const R = new Region('north'), N = new Net(R), L = NORTH_STAGES[0].services[0].stops, id = (s) => stationIndex(R.stations, s);
for (let i = 1; i < L.length; i++) console.log(L[i - 1], L[i], layAll(joinUp(N, id(L[i - 1]), id(L[i]), 2)) ? 'laid' : 'no way found');
writeFileSync(new URL('./northnet.json', import.meta.url), JSON.stringify(N.save()));
