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
// On the very large maps every piece also comes two, four and eight times as long, with curves as much wider: 'l@4'.
export const REACH = [1, 2, 4, 8];
export const pieceOf = (id) => PIECE[id] ||= ((q, n) => ({ ...PIECE[q], id, base: q, reach: +n, len: PIECE[q].len * n, ...(PIECE[q].R ? { R: PIECE[q].R * n } : {}) }))(...id.split('@'));

// A major junction: eight tracks. The two in the middle are for trains that do not stop; the other six have platforms, and any
// of them can be used by a train that goes on or by one that turns round. fan: how long the tracks take to spread out before
// the station. cross: the crossover that follows, for trains that leave on the other side.
export const HUB = { n: 8, wide: 17.6, slots: [6.6, 13.2, 17.6], lay: [-17.6, -13.2, -6.6, -2.2, 2.2, 6.6, 13.2, 17.6], fan: 80, cross: 44 };
// How long a stretch of n tracks needs to change over to or from M tracks at its end: [spreading, crossover].
export const change = (M, n, len) => { if (M !== HUB.n || n === HUB.n) return [Math.min(34, len / 2), 0]; const k = Math.min(1, len / 2 / (HUB.fan + HUB.cross)); return [HUB.fan * k, HUB.cross * k]; };
// How a piece is built, as bits in piece.wall: 1 retaining walls instead of banks, 2 brick arches instead of steel for its bridges.
export const EDGE = { walls: 1, brick: 2 };
export const TRACKS = { gap: 4.4, cost: [0, 1, 1.6, 2.1], half: (n) => n === HUB.n ? HUB.wide : (n - 1) * 2.2 };       // side-by-side tracks: spacing, and what 1, 2 or 3 cost compared with one
export const BUILD = {
  RAMP: 1.9,          // in the city only a ramp at least this steep may touch the street
  SAMPLE: 4,          // spacing of track samples
  EASE: 24,           // length over which the slope changes at the start of a piece
  BRIDGE_AT: 5,       // rail this far above ground becomes a bridge
  TUNNEL_AT: 10,      // rail this far below ground becomes a tunnel
  TUBE: 7.2,          // a tunnel this far below the water may cross any river: from there it lies as a sunk tube
  WATER_CLEAR: 5,     // rail must clear water by this much
  MAX_BRIDGE: 75,
  GRADE_STEP: 0.5,
  CONNECT_RANGE: 330,
};
// $ millions per world unit (10 m)
export const COST = { ground: 0.03, earth: 0.0012, bridge: 0.12, bridgeH: 0.003, tunnel: 0.30, street: 0.45, wall: 0.012, stop: [2, 5, 9] };   // street: extra for a ramp through city streets. wall: retaining walls, per unit of height
// The shape of the ground beside the track. bed: half width of a banked roadbed. wall: from the middle to a retaining wall.
// cut, fill: how steep the banks stand (height per unit across). reach: widest bank before a low wall ends it.
export const EARTH = { bed: 4.2, ditch: 1.2, wall: 5.0, thick: .7, cut: 1.35, fill: 1.0, rock: 2.3, reach: 24, under: 3.2, over: -3.6, level: -.8 };

// Local stops. reach: how near the line must pass. length: platform. grade, minR: how level and straight it must be. halt: seconds.
export const STOP = { reach: 55, length: 62, width: 5.6, grade: 1.5, minR: 440, halt: 30 };

// Vehicles. mass in tonnes, force in kN, power in kW, speed in km/h, len in world units.
export const ENGINES = {
  consolidation: { name: 'Consolidation 2-8-0', tag: 'Pulls hardest', TE: 205, P: 1250, mass: 130, vmax: 75, len: 25.6 },
  diesel:        { name: 'Road diesel', tag: 'Strong and steady', TE: 330, P: 2900, mass: 125, vmax: 110, len: 18.6 },
  express:       { name: 'Night express 2-8-4', tag: 'Made for the last climb', TE: 330, P: 3600, mass: 190, vmax: 115, len: 26.4 },
  pacific:       { name: 'Pacific 4-6-2', tag: 'Runs fastest', TE: 150, P: 1900, mass: 150, vmax: 120, len: 28.2 },
};
export const CARS = {
  hopper:  { name: 'Coal hopper', short: 'Hopper', tare: 20, load: 60, pax: 0, len: 11.2 },
  boxcar:  { name: 'Boxcar', short: 'Boxcar', tare: 20, load: 60, pax: 0, len: 12.2 },
  logs:    { name: 'Log flat', short: 'Logs', tare: 20, load: 60, pax: 0, len: 12.6 },
  tank:    { name: 'Tank car', short: 'Tank', tare: 20, load: 60, pax: 0, len: 11.6 },
  container: { name: 'Container car', short: 'Containers', tare: 18, load: 62, pax: 0, len: 13.4 },
  xcoach:  { name: 'Night express coach', short: 'Night coach', tare: 34, load: 0, pax: 56, len: 13.4 },
  coach:   { name: 'Passenger coach', short: 'Coach', tare: 38, load: 0, pax: 60, len: 17.6 },
};
export const FREIGHT_CARS = ['hopper', 'boxcar', 'logs', 'tank'];

export const TRAINS = {
  steam: { name: 'Steam train', minR: 80, maxGrade: 4, costMul: 1, brake: 0.35, accel: 0.4, timeScale: 15, maxCars: 18 },
  speed: { name: 'High-speed train', minR: 180, maxGrade: 3.5, costMul: 3, brake: 0.7, accel: 0.9, timeScale: 8, maxCars: 6,
           TE: 420, P: 13000, vmax: 320, endMass: 68, midMass: 52, endLen: 24, midLen: 21, paxMid: 90, paxEnd: 40 },
  net: { name: 'Shared line', minR: 80, maxGrade: 4, costMul: 1.4, brake: .8, accel: .9, timeScale: 15, halts: true },      // track every train can use
  local: { name: 'Local train', minR: 80, maxGrade: 5, costMul: 1.2, brake: 1.0, accel: 1.0, timeScale: 11, maxCars: 4, TE: 62, P: 620, vmax: 95, carMass: 38, carLen: 15, paxCar: 120, halts: true },     // TE and P per car: every car has motors
};

// W, D: map size. sit: lowest and highest a station may stand (start, end). seed: the map shown first.
// chains: [x, width, pass floor height, peak size]. ridges: [x, width, low, high].
export const ENVS = {
  valley: { name: 'Willow Valley', level: 'Easy', blurb: 'Farmland, two rivers and two lines of hills.', from: 'Alder Mill', to: 'Fairhaven', seed: 7, W: 2400, D: 1100, look: 'valley', salt: 1, sit: [9, 17, 9, 20], rivers: [660, 1400], stops: [['Millers Cross', .21], ['Oakham', .42], ['Stony Ford', .73]] },
  mountain: { name: 'Granite Pass', level: 'Medium', blurb: 'A river gorge, a wall of peaks with one gap, then a last ridge.', from: 'Ironbridge', to: 'Summit Falls', seed: 3, W: 2400, D: 1100, look: 'mountain', salt: 2, sit: [9, 38, 9, 46], rivers: [505], chains: [[960, 270, 27, 1]], ridges: [[1660, 120, 12, 46]] },
  city: { name: 'Harbor City', level: 'Hard', blurb: 'From quiet suburbs, over the river and into downtown. Towers will not move.', from: 'Maple Heights', to: 'Harbor Central', seed: 5, W: 2900, D: 1100, look: 'valley', salt: 3, sit: [10, 22, 13, 20], rivers: [1330], city: true, tunnelAt: 8, stops: [['Maple Grove', .2], ['Riverside', .36], ['Park Hill', .6], ['Market Square', .77]] },
  ranges: { name: 'Twin Ranges', level: 'Expert', blurb: 'The long haul: two mountain walls and three river crossings.', from: 'Gold Creek', to: 'Far Haven', seed: 4, W: 3400, D: 1100, look: 'mountain', salt: 4, sit: [9, 38, 9, 44], rivers: [500, 1560, 2790], chains: [[950, 260, 27, 1], [2190, 290, 34, 1.05]], ridges: [] },
};

// Contract names and size. Time limits and budgets are in maps.js, measured from routes the surveyor found.
export const JOBS = {
  valley:   { freight: ['Coal for Fairhaven', 540], coach: ['The Market Day train', 300], speed: ['Valley Express'], local: ['The Village Local'] },
  mountain: { freight: ['Ore over the pass', 420], coach: ['The Summit Mail', 240], speed: ['Granite Bullet'], diesel: ['Containers over the pass', 780] },
  city:     { freight: ['Steel for the skyline', 480], coach: ['The Commuter Special', 300], speed: ['Downtown Direct'], local: ['Harbor City Local'], diesel: ['Boxes to the harbor', 900] },
  ranges:   { freight: ['The Gold Creek haul', 360], coach: ['The Overland', 240], speed: ['Twin Peaks Flyer'], diesel: ['The long container train', 720] },
};
