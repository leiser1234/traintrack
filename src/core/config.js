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

export const WORLD = { CELL: 4, STUB: 210, WATER: 0 };          // each land sets its own size in ENVS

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
export const COST = { ground: 0.03, earth: 0.0012, bridge: 0.12, bridgeH: 0.003, tunnel: 0.30, street: 0.06 };   // street: extra for surface track in the city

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
  steam: { name: 'Steam train', minR: 80, maxGrade: 4, costMul: 1, brake: 0.35, accel: 0.4, timeScale: 15, maxCars: 14 },
  speed: { name: 'High-speed train', minR: 180, maxGrade: 3.5, costMul: 3, brake: 0.7, accel: 0.9, timeScale: 8, maxCars: 6,
           TE: 420, P: 13000, vmax: 320, endMass: 68, midMass: 52, endLen: 24, midLen: 21, paxMid: 90, paxEnd: 40 },
};

// W, D: map size. sit: lowest and highest a station may stand (start, end). seed: the map shown first.
// chains: [x, width, pass floor height, peak size]. ridges: [x, width, low, high].
export const ENVS = {
  valley: { name: 'Willow Valley', level: 'Easy', blurb: 'Farmland, two rivers and two lines of hills.', from: 'Alder Mill', to: 'Fairhaven', seed: 7, W: 2400, D: 1100, look: 'valley', salt: 1, sit: [9, 17, 9, 20], rivers: [660, 1400] },
  mountain: { name: 'Granite Pass', level: 'Medium', blurb: 'A river gorge, a wall of peaks with one gap, then a last ridge.', from: 'Ironbridge', to: 'Summit Falls', seed: 3, W: 2400, D: 1100, look: 'mountain', salt: 2, sit: [9, 38, 9, 46], rivers: [505], chains: [[960, 270, 27, 1]], ridges: [[1660, 120, 12, 46]] },
  city: { name: 'Harbor City', level: 'Hard', blurb: 'From quiet suburbs, over the river and into downtown. Towers will not move.', from: 'Maple Heights', to: 'Harbor Central', seed: 5, W: 2900, D: 1100, look: 'valley', salt: 3, sit: [10, 22, 13, 20], rivers: [1330], city: true, tunnelAt: 8 },
  ranges: { name: 'Twin Ranges', level: 'Expert', blurb: 'The long haul: two mountain walls and three river crossings.', from: 'Gold Creek', to: 'Far Haven', seed: 4, W: 3400, D: 1100, look: 'mountain', salt: 4, sit: [9, 38, 9, 44], rivers: [500, 1560, 2790], chains: [[950, 260, 27, 1], [2190, 290, 34, 1.05]], ridges: [] },
};

// Contract names and size. Time limits and budgets are in maps.js, measured from routes the surveyor found.
export const JOBS = {
  valley:   { freight: ['Coal for Fairhaven', 540], coach: ['The Market Day train', 300], speed: ['Valley Express'] },
  mountain: { freight: ['Ore over the pass', 420], coach: ['The Summit Mail', 240], speed: ['Granite Bullet'] },
  city:     { freight: ['Steel for the skyline', 480], coach: ['The Commuter Special', 300], speed: ['Downtown Direct'] },
  ranges:   { freight: ['The Gold Creek haul', 360], coach: ['The Overland', 240], speed: ['Twin Peaks Flyer'] },
};
