// All tunable numbers live here. No engine or browser code in src/core.
//
// SCALE: the world is a relief model, like a museum railway layout.
//   1 world unit across  = 10 m  of railway
//   1 world unit up      = 4 m   of railway (heights are exaggerated 2.5x)
// Trains are drawn about 10x oversize so you can see them. Every number shown to
// the player, and every number in the physics, is in real units.
export const SCALE = { H: 10, V: 4 };
export const slopeToGrade = (dyds) => (dyds * SCALE.V / SCALE.H) * 100;   // -> percent
export const gradeToSlope = (pct) => (pct / 100) * SCALE.H / SCALE.V;     // -> world dy/ds

export const WORLD = { W: 1760, D: 1100, CELL: 4, STUB: 210, WATER: 0 };

// The whole track box: 3 straights + 3 curves (each left and right).
// dir: -1 = left, +1 = right. Lengths and radii in world units.
const deg = Math.PI / 180;
const curve = (id, name, R, a, dir) => ({ id, name, kind: 'curve', R, angle: a * deg, dir, len: R * a * deg });
export const PIECES = [
  curve('tl', 'Tight curve', 90, 30, -1),
  curve('ml', 'Medium curve', 200, 25, -1),
  curve('bl', 'Broad curve', 450, 18, -1),
  { id: 's', name: 'Short straight', kind: 'straight', len: 40 },
  { id: 'm', name: 'Medium straight', kind: 'straight', len: 80 },
  { id: 'l', name: 'Long straight', kind: 'straight', len: 160 },
  curve('br', 'Broad curve', 450, 18, 1),
  curve('mr', 'Medium curve', 200, 25, 1),
  curve('tr', 'Tight curve', 90, 30, 1),
];
export const PIECE = Object.fromEntries(PIECES.map(p => [p.id, p]));

export const BUILD = {
  SAMPLE: 4,          // spacing of track samples
  EASE: 24,           // length over which the slope changes at the start of a piece
  BRIDGE_AT: 5,       // rail this far above ground becomes a bridge
  TUNNEL_AT: 10,      // rail this far below ground becomes a tunnel
  WATER_CLEAR: 5,     // rail must clear water by this much
  MAX_BRIDGE: 75,
  GRADE_STEP: 0.5,
  CONNECT_RANGE: 330,
};
// $ millions per world unit (10 m)
export const COST = { ground: 0.03, earth: 0.0012, bridge: 0.12, bridgeH: 0.003, tunnel: 0.30 };

// Vehicles. mass in tonnes, force in kN, power in kW, speed in km/h, len in world units.
export const ENGINES = {
  consolidation: { name: 'Consolidation 2-8-0', tag: 'Pulls hardest', TE: 205, P: 1250, mass: 130, vmax: 75, len: 25.6 },
  pacific:       { name: 'Pacific 4-6-2', tag: 'Runs fastest', TE: 150, P: 1900, mass: 150, vmax: 120, len: 28.2 },
};
export const CARS = {
  hopper:  { name: 'Coal hopper', short: 'Hopper', tare: 20, load: 60, pax: 0, len: 11.2 },
  boxcar:  { name: 'Boxcar', short: 'Boxcar', tare: 20, load: 60, pax: 0, len: 12.2 },
  logs:    { name: 'Log flat', short: 'Logs', tare: 20, load: 60, pax: 0, len: 12.6 },
  tank:    { name: 'Tank car', short: 'Tank', tare: 20, load: 60, pax: 0, len: 11.6 },
  coach:   { name: 'Passenger coach', short: 'Coach', tare: 38, load: 0, pax: 60, len: 17.6 },
};
export const FREIGHT_CARS = ['hopper', 'boxcar', 'logs', 'tank'];

export const TRAINS = {
  steam: { name: 'Steam train', minR: 80, maxGrade: 4, costMul: 1, brake: 0.35, accel: 0.4, timeScale: 13, maxCars: 14 },
  speed: { name: 'High-speed train', minR: 180, maxGrade: 3.5, costMul: 3, brake: 0.7, accel: 0.9, timeScale: 8, maxCars: 6,
           TE: 420, P: 13000, vmax: 320, endMass: 68, midMass: 52, endLen: 24, midLen: 21, paxMid: 90, paxEnd: 40 },
};

export const ENVS = {
  valley:   { name: 'Willow Valley', blurb: 'Rolling farmland cut by a wide river.', from: 'Alder Mill', to: 'Fairhaven' },
  mountain: { name: 'Granite Pass', blurb: 'A river gorge, then a wall of peaks with one gap through.', from: 'Ironbridge', to: 'Summit Falls' },
};

// budget is $M. Goals and budgets come from routes the surveyor found (npm run par prints them).
export const JOBS = [
  { id: 'v-freight', env: 'valley',   seed: 7,  train: 'steam', type: 'freight', title: 'Coal for Fairhaven', goal: { tons: 540 }, budget: 80 },
  { id: 'v-coach',   env: 'valley',   seed: 7,  train: 'steam', type: 'coach',   title: 'The Market Day train', goal: { pax: 360, time: 630 }, budget: 66 },
  { id: 'v-speed',   env: 'valley',   seed: 7,  train: 'speed', type: 'speed',   title: 'Valley Express', goal: { time: 310 }, budget: 245 },
  { id: 'm-freight', env: 'mountain', seed: 3,  train: 'steam', type: 'freight', title: 'Ore over the pass', goal: { tons: 420 }, budget: 84 },
  { id: 'm-coach',   env: 'mountain', seed: 3,  train: 'steam', type: 'coach',   title: 'The Summit Mail', goal: { pax: 240, time: 690 }, budget: 78 },
  { id: 'm-speed',   env: 'mountain', seed: 3,  train: 'speed', type: 'speed',   title: 'Granite Bullet', goal: { time: 330 }, budget: 300 },
];
// For new random maps: goals are fixed, the budget is worked out from the surveyor's own route.
export const GOALS = {
  valley:   { freight: { tons: 480 }, coach: { pax: 300, time: 660 }, speed: { time: 330 } },
  mountain: { freight: { tons: 420 }, coach: { pax: 240, time: 720 }, speed: { time: 345 } },
};
