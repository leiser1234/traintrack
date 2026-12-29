import * as THREE from 'three';
import { buildLoco, buildTender } from './steam.js';
import { buildCar } from './cars.js';
import { buildSpeedCar } from './speed.js';
import { buildMetroCar } from './metro.js'; import { buildDiesel } from './diesel.js';
import { expressLoco, expressTender, expressCoach } from './express.js'; import { CARS, ENGINES, TRAINS } from '../core/config.js';

// A whole train. Place it on a Path, or in a straight row for the workshop.
export class TrainModel {
  constructor(trainId, consist) {
    this.group = new THREE.Group(); this.units = []; let off = 0;
    const add = (u, len) => { u.off = off; u.span = len; off += len; this.group.add(u.group); this.units.push(u); return u; };
    if (trainId === 'steam') {
      const E = ENGINES[consist.engine]; if (consist.engine === 'diesel') this.loco = add(buildDiesel(consist.livery), E.len); else { const X = consist.engine === 'express', l = this.loco = X ? expressLoco() : buildLoco(consist.engine, consist.livery), t = X ? expressTender() : buildTender(consist.engine, consist.livery);
      add(l, l.len); add(t, E.len - l.len); } consist.cars.forEach((c, i) => add(c === 'xcoach' ? expressCoach(i) : buildCar(c, i, consist.livery), CARS[c].len));
    } else if (trainId === 'local') {
      const n = consist.cars; for (let i = 0; i < n; i++) { const u = add(buildMetroCar(consist.livery, i === 0 || i === n - 1), TRAINS.local.carLen); if (!i) this.loco = u; }
      this.doors = (k) => { for (const u of this.units) u.doors(k); };
    } else {
      const T = TRAINS.speed, a = this.loco = add(buildSpeedCar(true, consist.livery), T.endLen);
      for (let i = 0; i < consist.mids; i++) add(buildSpeedCar(false, consist.livery, i === 0 || i === consist.mids - 1), T.midLen);
      const b = add(buildSpeedCar(true, consist.livery), T.endLen); b.flip = true;
    }
    this.len = off; this.a = {}; this.b = {};
  }
  onPath(path, s, dist = s) {                                   // s = nose position in world units
    const { a, b } = this;
    for (const u of this.units) {
      const c = s - u.off - u.span / 2, f = u.flip ? -1 : 1; path.at(c + (f > 0 ? u.bf : -u.br), a); path.at(c + (f > 0 ? u.br : -u.bf), b);
      const dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z, L = Math.hypot(dx, dz), base = f > 0 ? -u.br : u.bf, t = base / (u.bf - u.br);
      u.group.position.set(b.x + dx * t, b.y + dy * t, b.z + dz * t); u.group.rotation.set(0, -Math.atan2(dz, dx) + (f < 0 ? Math.PI : 0), Math.atan2(dy, L) * f, 'YZX'); u.update(dist * f);
    }
  }
  inRow() { for (const u of this.units) { u.group.position.set(-(u.off + u.span / 2), 0, 0); u.group.rotation.set(0, u.flip ? Math.PI : 0, 0); } }
  roll(d) { for (const u of this.units) u.update(u.flip ? -d : d); }
}
