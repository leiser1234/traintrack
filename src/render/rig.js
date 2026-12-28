import * as THREE from 'three';
// Camera on a stalk: a point on the ground, a heading, a tilt and a distance. Mouse, touch and keys all drive this.
export class Rig {
  constructor(cam) { this.cam = cam; this.t = new THREE.Vector3(); this.yaw = 0; this.pitch = .7; this.dist = 200; this.g = { t: new THREE.Vector3(), yaw: 0, pitch: .7, dist: 200 }; this.min = 14; this.max = 1500; this.floor = null; this.pmin = .06; }
  go(o, snap) { if (o.t) this.g.t.copy(o.t); for (const k of ['yaw', 'pitch', 'dist']) if (o[k] !== undefined) this.g[k] = o[k]; if (o.yaw !== undefined) { while (this.g.yaw - this.yaw > Math.PI) this.yaw += 2 * Math.PI; while (this.g.yaw - this.yaw < -Math.PI) this.yaw -= 2 * Math.PI; } if (snap) { this.t.copy(this.g.t); this.yaw = this.g.yaw; this.pitch = this.g.pitch; this.dist = this.g.dist; } }
  spin(dx, dy) { this.g.yaw += dx * .005; this.g.pitch = Math.min(1.5, Math.max(this.pmin, this.g.pitch + dy * .004)); }
  pan(dx, dy, h) { const k = 2 * Math.tan(this.cam.fov * Math.PI / 360) * this.dist / h, c = Math.cos(this.yaw), s = Math.sin(this.yaw), f = dy * k / Math.max(.35, Math.sin(this.pitch)), r = -dx * k; this.g.t.x += c * f - s * r; this.g.t.z += s * f + c * r; }
  // Stand still. Only if p is off the screen, slide over to it: no turning, no zoom, and far enough that the next few steps need no move.
  glance(p) { this.go({ t: this.t.clone(), yaw: this.yaw, pitch: this.pitch, dist: this.dist }); this.cam.updateMatrixWorld(); const v = p.clone().project(this.cam); if (v.z < 1 && Math.abs(v.x) < .84 && v.y > -.68 && v.y < .76) return; const k = this.dist * .24; this.g.t.set(p.x - Math.cos(this.yaw) * k, p.y, p.z - Math.sin(this.yaw) * k); }
  zoom(f) { this.g.dist = Math.min(this.max, Math.max(this.min, this.g.dist * f)); }
  tick(dt, stiff = 7) {
    const k = 1 - Math.exp(-dt * stiff), g = this.g; this.t.lerp(g.t, k); this.yaw += (g.yaw - this.yaw) * k; this.pitch += (g.pitch - this.pitch) * k; this.dist += (g.dist - this.dist) * k;
    const c = Math.cos(this.pitch) * this.dist, p = this.cam.position; p.set(this.t.x - Math.cos(this.yaw) * c, this.t.y + Math.sin(this.pitch) * this.dist, this.t.z - Math.sin(this.yaw) * c); if (this.floor) p.y = Math.max(p.y, this.floor(p.x, p.z) + 3); this.cam.up.set(0, 1, 0); this.cam.lookAt(this.t);
  }
}
