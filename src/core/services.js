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
  { id: 'pw', name: 'Port Washington Line', kind: 'local', stops: ['penn', 'eastA', 'eastB', 'woodside', 'citi', 'bayside', 'greatneck', 'portwash'], color: '#e58cff', livery: 'red', cars: 4, perHour: 4, full: 6, goal: 5200, unit: 'places' },
  { id: 'ys', name: 'Yankee Stadium Local', kind: 'local', stops: ['gct', 'harlem', 'riverA', 'riverB', 'yankee'], color: '#59d6d0', livery: 'blue', cars: 4, perHour: 3, full: 4, goal: 3400, unit: 'places' },
  { id: 'ms', name: 'Meadowlands Shuttle', kind: 'local', stops: ['secaucus', 'meadow'], color: '#ff9fc2', livery: 'green', cars: 4, perHour: 3, full: 4, goal: 3400, unit: 'places' },
];
const ROOM = { 0: 3630, 3: 14470 };                       // what version 0.6 allowed: a network that was within budget stays within budget
export const STAGES = [
  { name: 'Under the Hudson', blurb: 'Newark to Jersey City, then through the Uptown Tubes to Penn Station, 14 km in all.' },
  { name: 'Up the East Side', blurb: 'From Grand Central under Harlem, over the Harlem River and up through the Bronx to Wakefield.' },
  { name: 'Northeast Corridor', blurb: 'The main line: Portal Bridge, the North River and East River tunnels, Hell Gate, and on to Stamford.' },
  { name: 'Freight joins in', blurb: 'Bring containers from Oak Island to Oak Point over the same rails as the passenger trains.' },
  { name: 'Out to Long Island', blurb: 'From Penn Station under the East River to Woodside, Citi Field, Bayside, Great Neck and Port Washington.', n: 5 },
  { name: 'Game day', blurb: 'Trains to Yankee Stadium and to the Meadowlands, on top of everything else.', n: 7 },
].map((s, i) => ({ ...s, i, map: 'nyc', budget: Math.max(BUDGETS[i] ?? 3e4, ROOM[i] || 0), services: SERVICES.slice(0, s.n || i + 1) }));
STAGES.push({ name: 'Free building', blurb: 'All of New York and Long Island at once, with no budget and no goals. Any service runs as soon as its stations are joined.', i: STAGES.length, map: 'nyc', budget: Infinity, free: true, services: SERVICES.map(s => ({ ...s, goal: 0 })) });
export const GOALS = STAGES.length - 1;                  // stages with goals
// Open Country: nothing has to be built. Any of these can run as soon as its stations are joined, in any way at all.
const free = (id, name, stops, color, livery, kind = 'local') => ({ id, name, kind, stops, color, livery, cars: kind === 'local' ? 4 : 8, perHour: kind === 'local' ? 4 : 2, full: 6, goal: 0, unit: kind === 'local' ? 'places' : 't', free: true });
export const OPEN_STAGES = [{ name: 'Free building', blurb: 'As large as New York, with no gateways, no budget and no goals. Every town takes track below, at or above ground.', i: 0, map: 'open', budget: Infinity, free: true, services: [
  free('o1', 'Arden Line', ['arden', 'stone'], '#ff7a59', 'red'), free('o2', 'North Line', ['west', 'mill', 'lake', 'east'], '#6db7ff', 'blue'), free('o3', 'Lake Line', ['stone', 'lake'], '#5fd07a', 'green'), free('o4', 'Coast Line', ['arden', 'marlow', 'cedar', 'salt'], '#e58cff', 'red'), free('o5', 'East Line', ['east', 'fern', 'salt'], '#59d6d0', 'blue'), free('o6', 'Dock Freight', ['docks', 'pits'], '#ffc94d', 'orange', 'freight'),
] }];
// The Road North: the same freedom, in winter, with one long climb at the end.
const all = ['maple', 'birch', 'fern', 'lark', 'alder', 'moss', 'raven', 'frost', 'foot', 'pole'];
export const NORTH_STAGES = [{ name: 'Free building', blurb: 'From Maple Hollow through valleys, villages and mountain stops, 60 km in all, to the North Pole. The last stretch, from Snowfoot, is the steep one. No budget and no goals.', i: 0, map: 'north', budget: Infinity, free: true, services: [
  { ...free('n1', 'Christmas Express', all, '#ffd95e', 'blue'), type: 'express', perHour: 2 }, free('n2', 'Valley Local', ['maple', 'birch', 'fern'], '#7fb2ff', 'blue'), free('n3', 'Mountain Local', ['fern', 'lark', 'alder', 'moss'], '#ff8fab', 'red'), free('n4', 'High Line', ['moss', 'raven', 'frost', 'foot'], '#5fd07a', 'green'), { ...free('n5', 'Summit Train', ['foot', 'pole'], '#e58cff', 'red'), type: 'express', perHour: 4 },
] }];
export const stagesOf = (map) => ({ open: OPEN_STAGES, north: NORTH_STAGES })[map] || STAGES;
export const LATE = 240;                                 // average delay in seconds that still counts as on time
export const LIMITS = { local: [1, 20], freight: [1, 8] };      // trains an hour, each way
export const stationIndex = (stations, id) => stations.findIndex(s => s.id === id);
// What the simulation needs, from the player's timetable.
export function timetable(stage, stations, set = {}) { return (typeof stage === 'number' ? STAGES[stage] : stage).services.map(s => ({ ...s, offset: 0, ...(set[s.id] || {}), stops: s.stops.map(q => stationIndex(stations, q)) })); }
// Is each part of a service joined up? Tries whole runs first, then neighbours, for the ticks in the list.
export function legs(net, sv) { const S = sv.stops.map(q => typeof q === 'number' ? q : stationIndex(net.stations, q)), out = []; for (let i = 1; i < S.length; i++) out.push({ a: S[i - 1], b: S[i], ok: !!net.route([S[i - 1], S[i]]) }); const all = out.every(l => l.ok) && !!net.route(S); return { legs: out, all, turned: out.every(l => l.ok) && !all }; }
export function grade(report, cost, budget) { const run = report.runs, vol = report.volume && report.late <= LATE, money = run && cost <= budget; return { run, vol, money, stars: run + (run && vol) + money }; }
