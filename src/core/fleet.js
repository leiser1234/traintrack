// The kinds of train that can run on a shared line. Any service can use any kind that carries what it is there to carry.
// cars: fewest and most, so that the train fits a 140-unit platform track. freight: runs in the middle of three tracks.
import { specOf } from './physics.js';
const fill = (n, k) => Array(n).fill(k), LOADS = ['hopper', 'boxcar', 'tank', 'logs'];
export const FLEET = {
  local: { name: 'Local', note: 'Electric. Quick off the mark, up to 95 km/h.', cars: [2, 4], usual: 4, model: 'local', make: (n) => ({ cars: n }), livery: { red: 'red', blue: 'blue', green: 'green' } },
  speed: { name: 'High speed', note: 'Up to 320 km/h, but only on long, gentle curves.', cars: [3, 6], usual: 5, model: 'speed', make: (n) => ({ mids: n - 2 }) },
  coach: { name: 'Steam passenger', note: 'Pacific engine with coaches. Slow to start.', cars: [2, 5], usual: 4, model: 'steam', make: (n) => ({ engine: 'pacific', cars: fill(n, 'coach') }) },
  express: { name: 'Christmas Express', note: 'A big night steam engine with lit coaches. Made for steep climbs.', cars: [2, 6], usual: 4, model: 'steam', make: (n) => ({ engine: 'express', cars: fill(n, 'xcoach') }) },
  dcoach: { name: 'Diesel passenger', note: 'Road diesel with coaches. Strong on hills.', cars: [2, 6], usual: 5, model: 'steam', make: (n) => ({ engine: 'diesel', cars: fill(n, 'coach') }) },
  diesel: { name: 'Container freight', note: 'Road diesel with containers.', cars: [4, 8], usual: 8, model: 'steam', freight: true, make: (n) => ({ engine: 'diesel', cars: fill(n, 'container') }) },
  steam: { name: 'Steam freight', note: 'Consolidation engine with mixed cars. Dislikes climbs.', cars: [3, 8], usual: 6, model: 'steam', freight: true, make: (n) => ({ engine: 'consolidation', cars: Array.from({ length: n }, (_, i) => LOADS[i % 4]) }) },
};
export const typeOf = (sv) => FLEET[sv.type] ? sv.type : sv.kind === 'freight' ? 'diesel' : 'local';
export const fits = (sv, type) => sv.mine || !!FLEET[type].freight === (sv.kind === 'freight');      // a service keeps carrying people, or goods
export const carsFor = (type, n) => { const [a, b] = FLEET[type].cars; return Math.max(a, Math.min(b, n ?? FLEET[type].usual)); };
export const specFor = (sv) => { const t = FLEET[typeOf(sv)]; return specOf(t.model, t.make(carsFor(typeOf(sv), sv.cars))); };
export const loadOf = (sv) => { const s = specFor(sv); return FLEET[typeOf(sv)].freight ? s.load : s.pax; };
