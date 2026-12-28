// The four stages of the New York network. Each stage adds one service to the same railway.
// perHour is what a new game starts with; full is what it takes to meet the goal.
// budget: $M for everything built so far, measured by tests/makenet.mjs from a network the surveyor laid.
import { BUDGETS } from './netbudget.js';
export const SERVICES = [
  { id: 'nl', name: 'Newark Local', kind: 'local', stops: ['newark', 'jersey', 'midtown'], color: '#ff7a59', livery: 'red', cars: 4, perHour: 6, full: 9, goal: 8000, unit: 'places' },
  { id: 'bl', name: 'Bronx Local', kind: 'local', stops: ['midtown', 'harlem', 'fordham', 'wakefield'], color: '#5fd07a', livery: 'green', cars: 4, perHour: 8, full: 12, goal: 10800, unit: 'places' },
  { id: 'sl', name: 'Shore Line', kind: 'local', stops: ['midtown', 'harlem', 'rochelle', 'stamford'], color: '#6db7ff', livery: 'blue', cars: 4, perHour: 4, full: 6, goal: 5200, unit: 'places' },
  { id: 'hf', name: 'Harbor Freight', kind: 'freight', stops: ['nyard', 'hunts'], color: '#ffc94d', livery: 'orange', cars: 8, perHour: 2, full: 4, goal: 3400, unit: 't' },
];
export const STAGES = [
  { name: 'Under the Hudson', blurb: 'Join Newark, Jersey City and Midtown. The river can only be crossed by a deep tunnel or a high bridge.' },
  { name: 'Into the Bronx', blurb: 'Carry on from Midtown through Harlem and Fordham to Wakefield. Both locals share the Midtown platforms.' },
  { name: 'The Shore Line', blurb: 'Branch off at Harlem for New Rochelle and Stamford. Two services now share the track out of Midtown.' },
  { name: 'Freight joins in', blurb: 'Bring containers from Newark Yard to Hunts Point over the same rails as the passenger trains.' },
].map((s, i) => ({ ...s, i, budget: BUDGETS[i], services: SERVICES.slice(0, i + 1) }));
export const LATE = 240;                                 // average delay in seconds that still counts as on time
export const LIMITS = { local: { perHour: [1, 20], cars: [2, 4] }, freight: { perHour: [1, 8], cars: [4, 8] } };
export const stationIndex = (stations, id) => stations.findIndex(s => s.id === id);
// What the simulation needs, from the player's timetable.
export function timetable(stage, stations, set = {}) { return STAGES[stage].services.map(s => ({ ...s, offset: 0, ...(set[s.id] || {}), stops: s.stops.map(q => stationIndex(stations, q)) })); }
// Is each part of a service joined up? Tries whole runs first, then neighbours, for the ticks in the list.
export function legs(net, sv) { const S = sv.stops.map(q => typeof q === 'number' ? q : stationIndex(net.stations, q)), out = []; for (let i = 1; i < S.length; i++) out.push({ a: S[i - 1], b: S[i], ok: !!net.route([S[i - 1], S[i]]) }); const all = out.every(l => l.ok) && !!net.route(S); return { legs: out, all, turned: out.every(l => l.ok) && !all }; }
export function grade(report, cost, budget) { const run = report.runs, vol = report.volume && report.late <= LATE, money = run && cost <= budget; return { run, vol, money, stars: run + (run && vol) + money }; }
