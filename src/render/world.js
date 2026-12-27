import * as THREE from 'three';
import { Ground } from './ground.js'; import { Scenery } from './scenery.js'; import { makeSky, LIGHT } from './sky.js'; import { buildRails, disposeRails, ribbon, daylight } from './rails.js';
import { Path, BRIDGE, TUNNEL } from '../core/track.js'; import { WORLD } from '../core/config.js';
import { canvasTex } from './kit.js';

const COL = { ok: '#5fd07a', warn: '#ffb52e', join: '#ffd95e' };
const dot = (c, big) => canvasTex(128, 128, g => { g.fillStyle = 'rgba(8,20,17,.55)'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(64, 64, big ? 50 : 40, 0, 7); g.fill(); if (big) { g.strokeStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.arc(64, 64, 50, 0, 7); g.stroke(); } });

export class World {
  constructor(renderer, terrain, trainId) {
    const L = LIGHT[terrain.env], s = this.scene = new THREE.Scene(); this.terrain = terrain; this.fast = trainId === 'speed'; this.r = renderer;
    this.sky = makeSky(terrain.env); s.add(this.sky); s.fog = new THREE.Fog(L.fog, L.near, L.far);
    const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene(); es.add(makeSky(terrain.env)); this.envT = pm.fromScene(es, .02, 1, 9000); s.environment = this.envT.texture; s.environmentIntensity = L.env; pm.dispose();
    const sun = this.sun = new THREE.DirectionalLight(L.sunCol, L.sunI); this.sd = new THREE.Vector3(...L.sun).normalize(); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .35; s.add(sun, sun.target);
    this.ground = new Ground(terrain); s.add(this.ground.group); this.scenery = new Scenery(terrain, this.fast); s.add(this.scenery.group);
    this.marks = new THREE.Group(); s.add(this.marks); this.rails = null; this.fan = new THREE.Group(); s.add(this.fan); this.tex = { ok: dot(COL.ok), warn: dot(COL.warn), join: dot(COL.join, true), okB: dot(COL.ok, true), mark: dot('#ffffff'), pick: dot('#ffd95e', true), warnB: dot(COL.warn, true) };
    const B = terrain.B; this.flag = this.makeFlag(); this.flag.position.set(B.x, B.y, B.z); s.add(this.flag);
  }
  makeFlag() { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: '#ffd95e', transparent: true, opacity: .9, fog: false }), p = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 42, 8), m); p.position.y = 21; const r = new THREE.Mesh(new THREE.TorusGeometry(7, .5, 8, 40), m); r.rotation.x = Math.PI / 2; r.position.y = 1; this.beaconRing = r; const c = new THREE.Mesh(new THREE.OctahedronGeometry(3.4), m); c.position.y = 45; this.beacon = c; g.add(p, r, c); return g; }
  setTrack(track) {
    if (this.rails) { this.scene.remove(this.rails); this.rails.traverse(o => o.isGroup || 0); disposeRails(this.rails); }
    const mk = (pts) => buildRails(pts, { fast: this.fast, mountain: this.terrain.look === 'mountain' || !!this.terrain.zone }), g = this.rails = new THREE.Group(), path = new Path(track), B = this.terrain.B, all = [...path.pts]; g.add(mk(path.pts));
    if (!track.done) { const p = []; for (let s = 0; s <= WORLD.STUB; s += 6) p.push({ x: B.x + Math.cos(B.th) * s, z: B.z + Math.sin(B.th) * s, y: B.y, th: B.th, k: 0, g: 0, w: 0, gy: B.y }); g.add(mk(p)); all.push(...p); }
    // white markers at every joint you can adjust
    for (const o of [...this.marks.children]) { this.marks.remove(o); o.material.dispose(); }
    for (const p of track.pieces) if (!p.joins) { const e = p.end, m = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex.mark, sizeAttenuation: false, depthTest: false, fog: false })); m.position.set(e.x, e.y + .6, e.z); m.scale.setScalar(.017); m.renderOrder = 18; this.marks.add(m); }
    this.scene.add(g); this.ground.carve(all); this.scenery.clear(all, track.razed()); this.flag.visible = !track.done;
  }
  dim(k) { const L = LIGHT[this.terrain.env]; this.scene.environmentIntensity = L.env * (1 - .82 * k); this.sun.intensity = L.sunI * (1 - k); daylight(k); }      // dark inside tunnels
  showJoint(track, k) {                                          // the two pieces a joint belongs to, and how high they run
    this.showFan([]); for (const p of [track.pieces[k], track.pieces[k + 1]]) if (p) { const m = new THREE.Mesh(ribbon(p.samples, 1.5, .5), new THREE.MeshBasicMaterial({ color: '#ffd95e', transparent: true, opacity: .8, depthTest: false, side: THREE.DoubleSide, fog: false })); m.renderOrder = 21; this.fan.add(m, this.curtain(p)); }
    const e = track.pieces[k].end, sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex.pick, sizeAttenuation: false, depthTest: false, fog: false })); sp.position.set(e.x, e.y + .6, e.z); sp.scale.setScalar(.042); sp.renderOrder = 22; this.fan.add(sp);
  }
  showFan(list, sel) {
    for (const o of [...this.fan.children]) { this.fan.remove(o); if (o.isMesh) o.geometry.dispose(); }
    for (const it of list) {
      const on = it === sel, c = COL[it.level], m = new THREE.Mesh(ribbon(it.p.samples, on ? 1.9 : .55, .5), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: on ? .85 : .55, depthTest: false, side: THREE.DoubleSide, fog: false })); m.renderOrder = on ? 21 : 20; this.fan.add(m);
      if (on) this.fan.add(this.curtain(it.p));
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex[it.level === 'join' ? 'join' : it.level + (on ? 'B' : '')], sizeAttenuation: false, depthTest: false, fog: false })); const e = it.p.end; sp.position.set(e.x, e.y + 1, e.z); sp.scale.setScalar(on || it.level === 'join' ? .045 : .03); sp.renderOrder = 22; this.fan.add(sp);
    }
  }
  curtain(p) {                                                  // shows how far above or below the land this piece runs
    const pos = [], col = [], S = p.samples, C = w => w === BRIDGE ? [.45, .8, 1] : w === TUNNEL ? [.75, .5, .32] : [1, .95, .75];
    for (let i = 1; i < S.length; i++) { const a = S[i - 1], b = S[i], ga = Math.max(a.gy, 0), gb = Math.max(b.gy, 0); pos.push(a.x, a.y, a.z, a.x, ga, a.z, b.x, b.y, b.z, b.x, b.y, b.z, a.x, ga, a.z, b.x, gb, b.z); for (let k = 0; k < 6; k++) col.push(...C(b.w)); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .34, side: THREE.DoubleSide, depthWrite: false, depthTest: false, fog: false })); m.renderOrder = 19; return m;
  }
  frame(t, focus, dist, cam) {
    const h = Math.min(520, Math.max(55, dist * .85)), s = this.sun; s.target.position.copy(focus); s.position.copy(focus).addScaledVector(this.sd, 700); const c = s.shadow.camera; if (Math.abs(c.right - h) > h * .08) { c.left = -h; c.right = h; c.top = h; c.bottom = -h; c.near = 150; c.far = 1300; c.updateProjectionMatrix(); s.shadow.normalBias = h / 420; }
    const L = LIGHT[this.terrain.env], f = this.scene.fog; f.near = Math.max(L.near, dist * 1.25); f.far = f.near + L.far - L.near;               // keep the whole map clear when you pull back
    this.sky.position.copy(cam.position); this.sky.material.uniforms.t.value = t; this.ground.tick(t); if (this.flag.visible) { this.beacon.rotation.y = t * 1.4; this.beacon.position.y = 45 + Math.sin(t * 2) * 1.3; this.beaconRing.scale.setScalar(1 + .12 * Math.sin(t * 3)); }
  }
  dispose() { this.scene.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.geometry && !o.userData.shared) o.geometry.dispose(); }); this.envT.dispose(); this.sun.shadow.map?.dispose(); }
}
