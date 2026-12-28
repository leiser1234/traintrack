// The four stages of the New York network. Each stage adds one service to the same railway.
// perHour is what a new game starts with; full is what it takes to meet the goal.
// budget: $M for everything built so far, measured by tests/makenet.mjs from a network the surveyor laid.
import { BUDGETS } from './netbudget.js';
// stops: stations and, in between, the gateways (tunnel shafts and bridge ends) that the line has to link up with.
export const SERVICES = [
  { id: 'nl', name: 'Newark Local', kind: 'local', stops: ['newark', 'dock', 'hackA', 'hackB', 'jersey', 'uptownA', 'uptownB', 'penn'], color: '#ff7a59', livery: 'red', cars: 4, perHour: 6, full: 9, goal: 8000, unit: 'places' },
  { id: 'bl', name: 'Bronx Local', kind: 'local', stops: ['gct', 'harlem', 'riverA', 'riverB', 'fordham', 'wakefield'], color: '#5fd07a', livery: 'green', cars: 4, perHour: 8, full: 12, goal: 10800, unit: 'places' },
  { id: 'ne', name: 'Northeast Corridor', kind: 'local', stops: ['newark', 'dock', 'portalA', 'portalB', 'secaucus', 'northA', 'northB', 'penn', 'eastA', 'eastB', 'hellA', 'hellB', 'pelham', 'rochelle', 'stamford'], color: '#6db7ff', livery: 'blue', cars: 4, perHour: 4, full: 6, goal: 5200, unit: 'places' },
  { id: 'hf', name: 'Harbor Freight', kind: 'freight', stops: ['nyard', 'hunts'], color: '#ffc94d', livery: 'orange', cars: 8, perHour: 2, full: 4, goal: 3400, unit: 't' },
];
export const STAGES = [
  { name: 'Under the Hudson', blurb: 'Newark to Jersey City, then through the Uptown Tubes to Penn Station, 14 km in all.' },
  { name: 'Up the East Side', blurb: 'From Grand Central under Harlem, over the Harlem River and up through the Bronx to Wakefield.' },
  { name: 'Northeast Corridor', blurb: 'The main line: Portal Bridge, the North River and East River tunnels, Hell Gate, and on to Stamford.' },
  { name: 'Freight joins in', blurb: 'Bring containers from Oak Island to Oak Point over the same rails as the passenger trains.' },
].map((s, i) => ({ ...s, i, map: 'nyc', budget: BUDGETS[i], services: SERVICES.slice(0, i + 1) }));
// Open Country: nothing has to be built. Any of these can run as soon as its stations are joined, in any way at all.
const free = (id, name, stops, color, livery, kind = 'local') => ({ id, name, kind, stops, color, livery, cars: kind === 'local' ? 4 : 8, perHour: kind === 'local' ? 4 : 2, full: 6, goal: 0, unit: kind === 'local' ? 'places' : 't', free: true });
export const OPEN_STAGES = [{ name: 'Free building', blurb: 'As large as New York, with no gateways, no budget and no goals. Every town takes track below, at or above ground.', i: 0, map: 'open', budget: Infinity, free: true, services: [
  free('o1', 'Arden Line', ['arden', 'stone'], '#ff7a59', 'red'), free('o2', 'North Line', ['west', 'mill', 'lake', 'east'], '#6db7ff', 'blue'), free('o3', 'Lake Line', ['stone', 'lake'], '#5fd07a', 'green'), free('o4', 'Coast Line', ['arden', 'marlow', 'cedar', 'salt'], '#e58cff', 'red'), free('o5', 'East Line', ['east', 'fern', 'salt'], '#59d6d0', 'blue'), free('o6', 'Dock Freight', ['docks', 'pits'], '#ffc94d', 'orange', 'freight'),
] }];
export const stagesOf = (map) => map === 'open' ? OPEN_STAGES : STAGES;
export const LATE = 240;                                 // average delay in seconds that still counts as on time
export const LIMITS = { local: { perHour: [1, 20], cars: [2, 4] }, freight: { perHour: [1, 8], cars: [4, 8] } };
export const stationIndex = (stations, id) => stations.findIndex(s => s.id === id);
// What the simulation needs, from the player's timetable.
export function timetable(stage, stations, set = {}) { return (typeof stage === 'number' ? STAGES[stage] : stage).services.map(s => ({ ...s, offset: 0, ...(set[s.id] || {}), stops: s.stops.map(q => stationIndex(stations, q)) })); }
// Is each part of a service joined up? Tries whole runs first, then neighbours, for the ticks in the list.
export function legs(net, sv) { const S = sv.stops.map(q => typeof q === 'number' ? q : stationIndex(net.stations, q)), out = []; for (let i = 1; i < S.length; i++) out.push({ a: S[i - 1], b: S[i], ok: !!net.route([S[i - 1], S[i]]) }); const all = out.every(l => l.ok) && !!net.route(S); return { legs: out, all, turned: out.every(l => l.ok) && !all }; }
export function grade(report, cost, budget) { const run = report.runs, vol = report.volume && report.late <= LATE, money = run && cost <= budget; return { run, vol, money, stars: run + (run && vol) + money }; }
