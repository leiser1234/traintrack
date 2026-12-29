import * as THREE from 'three';
import { Ground } from './ground.js'; import { Scenery } from './scenery.js'; import { makeSky, LIGHT } from './sky.js'; import { buildRails, disposeRails, ribbon, daylight } from './rails.js';
import { Path, BRIDGE, TUNNEL } from '../core/track.js'; import { WORLD, ENVS } from '../core/config.js';
import { canvasTex } from './kit.js';
import { WINTER } from './winter.js'; import { BigGround, BigScenery } from './bigland.js'; import { buildStop, stopMarker } from './stops.js'; import { STOP } from '../core/config.js';

const COL = { ok: '#5fd07a', warn: '#ffb52e', join: '#ffd95e' };
const dot = (c, big) => canvasTex(128, 128, g => { g.fillStyle = 'rgba(8,20,17,.55)'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(64, 64, big ? 50 : 40, 0, 7); g.fill(); if (big) { g.strokeStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.arc(64, 64, 50, 0, 7); g.stroke(); } });

// Signs in the preview where a tunnel begins or ends.
const sign = (t, c) => canvasTex(320, 96, (g, w) => { g.fillStyle = 'rgba(8,20,17,.92)'; g.beginPath(); g.roundRect(3, 3, w - 6, 66, 16); g.fill(); g.lineWidth = 5; g.strokeStyle = c; g.stroke(); g.fillStyle = 'rgba(8,20,17,.92)'; g.beginPath(); g.moveTo(w / 2 - 14, 69); g.lineTo(w / 2 + 14, 69); g.lineTo(w / 2, 94); g.fill(); g.fillStyle = c; g.font = '700 42px "Barlow Condensed"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, 38); });
// Where a piece goes into the ground or comes out of it.
export const mouths = (p) => { const S = p.samples, o = []; for (let i = 1; i < S.length; i++) if ((S[i].w === TUNNEL) !== (S[i - 1].w === TUNNEL)) o.push({ s: S[i], into: S[i].w === TUNNEL }); return o; };

export class World {
  constructor(renderer, terrain, trainId) {
    WINTER.on = !!terrain.winter; WINTER.k.value = WINTER.on ? 1 : 0;
    const L = LIGHT[terrain.env], s = this.scene = new THREE.Scene(); this.terrain = terrain; this.fast = trainId === 'speed'; this.metro = trainId === 'local'; this.r = renderer;
    this.sky = makeSky(terrain.env); s.add(this.sky); s.fog = new THREE.Fog(L.fog, L.near, L.far);
    const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene(); es.add(makeSky(terrain.env)); this.envT = pm.fromScene(es, .02, 1, 9000); s.environment = this.envT.texture; s.environmentIntensity = L.env; pm.dispose();
    const sun = this.sun = new THREE.DirectionalLight(L.sunCol, L.sunI); this.sd = new THREE.Vector3(...L.sun).normalize(); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .35; s.add(sun, sun.target);
    this.ground = terrain.big ? new BigGround(terrain, renderer) : new Ground(terrain, renderer); s.add(this.ground.group); this.scenery = terrain.big ? new BigScenery(terrain, this.ground) : new Scenery(terrain, this.fast); s.add(this.scenery.group);
    this.marks = new THREE.Group(); s.add(this.marks); this.rings = new THREE.Group(); s.add(this.rings); this.rails = null; this.fan = new THREE.Group(); s.add(this.fan); this.tex = { ok: dot(COL.ok), warn: dot(COL.warn), join: dot(COL.join, true), okB: dot(COL.ok, true), mark: dot('#ffffff'), pick: dot('#ffd95e', true), warnB: dot(COL.warn, true) };
    const B = terrain.B; this.flag = this.makeFlag(); this.flag.position.set(B.x, B.y, B.z); s.add(this.flag);
  }
  makeFlag() { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: '#ffd95e', transparent: true, opacity: .9, fog: false }), p = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 42, 8), m); p.position.y = 21; const r = new THREE.Mesh(new THREE.TorusGeometry(7, .5, 8, 40), m); r.rotation.x = Math.PI / 2; r.position.y = 1; this.beaconRing = r; const c = new THREE.Mesh(new THREE.OctahedronGeometry(3.4), m); c.position.y = 45; this.beacon = c; g.add(p, r, c); return g; }
  setTrack(track) {
    if (this.rails) { this.scene.remove(this.rails); this.rails.traverse(o => o.isGroup || 0); disposeRails(this.rails); }
    const st = track.stations(), mk = (pts, halls, a, b) => buildRails(pts, { halls, blindA: a !== false, blindB: b !== false, land: this.terrain, metro: this.metro, fast: this.fast, mountain: this.terrain.look === 'mountain' || !!this.terrain.zone }), g = this.rails = new THREE.Group(), path = new Path(track), B = this.terrain.B, all = [...path.pts]; const term = track.done && B.levels ? [62, 128].map(u => { const d = path.to - path.from + u, y = path.at(path.to + u, {}); return { d, from: d - STOP.length / 2, to: d + STOP.length / 2, w: y.w }; }) : []; g.add(mk(path.pts, [...(st ? st.served : []), ...term].filter(q => q.w === TUNNEL).map(q => [path.from + q.from - .5, path.from + q.to + .5])));
    this.platforms = []; for (const q of term) g.add(buildStop(path, q, ENVS[this.terrain.env].to, -14)); if (st) { for (const q of st.served) { const o = buildStop(path, q, q.stop.name, this.gate(path, q)); g.add(o); this.platforms.push(o); }
      for (const o of [...this.rings.children]) { this.rings.remove(o); o.traverse(x => x.isMesh && x.geometry.dispose()); } for (const q of st.list) this.rings.add(stopMarker(q.stop, this.terrain, q.ok)); }
    const tail = track.tail.length ? new Path({ terrain: { A: track.backStart, B }, front: track.tail, done: false }, false) : null; if (tail) {      // the half laid backwards from the last station
      if (B.levels) { const w = track.backStart.y < B.y ? TUNNEL : BRIDGE; for (const q of tail.pts) if (q.s < WORLD.STUB - 1) { q.w = w; q.gy = B.y; } }
      const hs = st?.tailServed || []; g.add(mk(tail.pts, hs.filter(q => q.w === TUNNEL).map(q => [tail.from + q.from - .5, tail.from + q.to + .5]))); for (const q of hs) g.add(buildStop(tail, q, q.stop.name, this.gate(tail, q))); all.push({ x: -999, z: -999, w: 9, th: 0, y: 0 }, ...tail.pts);
    } else if (!track.done && !B.levels) { const p = []; for (let s = 0; s <= WORLD.STUB; s += 6) p.push({ x: B.x + Math.cos(B.th) * s, z: B.z + Math.sin(B.th) * s, y: B.y, th: B.th, k: 0, g: 0, w: 0, gy: B.y }); g.add(mk(p)); all.push(...p); }
    // white markers at every joint you can adjust
    for (const o of [...this.marks.children]) { this.marks.remove(o); o.material.dispose(); }
    for (const p of track.laid) if (!p.joins) { const e = p.end, m = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex.mark, sizeAttenuation: false, depthTest: false, fog: false })); m.position.set(e.x, e.y + .6, e.z); m.scale.setScalar(track.pieces.includes(p) ? .017 : .011); m.renderOrder = 18; this.marks.add(m); }
    this.scene.add(g); this.ground.carve(all, track.laid.flatMap(p => p.streets || [])); const razed = track.razed(); if (razed && st) for (const b of st.razed) razed.add(b); const near = st ? st.served.flatMap(q => { const o = []; for (let s = q.from; s <= q.to; s += 4) { const p = path.at(path.from + s, {}); for (const e of [-6, 6]) o.push({ x: p.x - Math.sin(p.th) * e, z: p.z + Math.cos(p.th) * e, w: q.w }); } if (q.w === TUNNEL) { const p = path.at(path.from + q.d, {}), e = this.gate(path, q); for (const f of [-4, 0, 4]) o.push({ x: p.x - Math.sin(p.th) * e + Math.cos(p.th) * f, z: p.z + Math.cos(p.th) * e + Math.sin(p.th) * f, w: 0 }); } return o; }) : [];
    this.scenery.clear(near, razed, this.ground.earth); this.flag.visible = !track.done; const go = track.goal; this.flag.position.set(go.x, go.y, go.z);
  }
  gate(path, q) { const p = path.at(path.from + q.d, {}), T = this.terrain; for (const e of [14, -14, 20, -20, 9, -9]) if (!T.building(p.x - Math.sin(p.th) * e, p.z + Math.cos(p.th) * e)) return e; return 14; }      // where the street stairs go
  dim(k) { const L = LIGHT[this.terrain.env]; this.scene.environmentIntensity = L.env * (1 - .82 * k); this.sun.intensity = L.sunI * Math.max(0, 1 - k / .4); daylight(k); }      // dark inside tunnels
  showJoint(track, k) {                                          // the two pieces a joint belongs to, and how high they run
    this.showFan([]); for (const p of [track.pieces[k], track.pieces[k + 1]]) if (p) { const m = new THREE.Mesh(ribbon(p.samples, 1.5, .5), new THREE.MeshBasicMaterial({ color: '#ffd95e', transparent: true, opacity: .8, depthTest: false, side: THREE.DoubleSide, fog: false })); m.renderOrder = 21; this.fan.add(m, this.curtain(p)); }
    const e = track.pieces[k].end, sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex.pick, sizeAttenuation: false, depthTest: false, fog: false })); sp.position.set(e.x, e.y + .6, e.z); sp.scale.setScalar(.042); sp.renderOrder = 22; this.fan.add(sp);
  }
  showFan(list, sel) {
    for (const o of [...this.fan.children]) { this.fan.remove(o); if (o.isMesh) o.geometry.dispose(); }
    for (const it of list) {
      const on = it === sel, c = COL[it.level], m = new THREE.Mesh(ribbon(it.p.samples, on ? 1.9 : .55, .5), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: on ? .85 : .55, depthTest: false, side: THREE.DoubleSide, fog: false })); m.renderOrder = on ? 21 : 20; this.fan.add(m);
      if (on) { this.fan.add(this.curtain(it.p)); for (const q of mouths(it.p)) { const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: q.into ? this.tex.into ||= sign('Tunnel starts', '#ffb27a') : this.tex.outof ||= sign('Tunnel ends', '#9fe0ae'), sizeAttenuation: false, depthTest: false, fog: false })); o.center.set(.5, 0); o.scale.set(.12, .036, 1); o.position.set(q.s.x, Math.max(q.s.y + 6, q.s.gy) + 1, q.s.z); o.renderOrder = 23; this.fan.add(o); } }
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
    if (this.terrain.big) { const far = f.far * 1.03, nr = cam.near < .5 ? cam.near : Math.max(1, dist * .006); if (Math.abs(cam.far - far) > far * .02 || Math.abs(cam.near - nr) > nr * .05) { cam.far = far; cam.near = nr; cam.updateProjectionMatrix(); } this.sky.scale.setScalar(far * .9 / 4200); this.scenery.look(cam.position, focus, this.all); this.scenery.tick(t, cam.position); } else { this.scenery.lod?.(cam.position); if (cam.far !== 9000) { cam.far = 9000; if (cam.near > 1) cam.near = 1; cam.updateProjectionMatrix(); } } this.sky.position.copy(cam.position); this.sky.material.uniforms.t.value = t; this.ground.tick(t); if (this.flag.visible) { this.beacon.rotation.y = t * 1.4; this.beacon.position.y = 45 + Math.sin(t * 2) * 1.3; this.beaconRing.scale.setScalar(1 + .12 * Math.sin(t * 3)); }
  }
  // Draw the world. hole: the camera is inside a tunnel. Then the land, the water and the town are drawn only beyond the
  // mouth ahead (hole.exit), so nothing that lies above the tunnel can show inside it.
  draw(r, cam, hole) {
    if (!hole) return r.render(this.scene, cam); const out = [this.ground.group, this.scenery.group, this.sky, this.flag, this.marks, this.rings, this.fan], was = out.map(o => o.visible), col = r.getClearColor(this.cc ||= new THREE.Color()).getHex(), al = r.getClearAlpha(), up = r.shadowMap.autoUpdate; r.setClearColor('#060504', 1);
    if (hole.exit) { const e = hole.exit, n = new THREE.Vector3(Math.cos(e.th), 0, Math.sin(e.th)); r.clippingPlanes = [new THREE.Plane(n, -(n.x * e.x + n.z * e.z) + .4)]; r.render(this.scene, cam); r.clippingPlanes = []; r.autoClear = false; r.shadowMap.autoUpdate = false; }
    out.forEach(o => { o.visible = false; }); r.render(this.scene, cam); out.forEach((o, i) => { o.visible = was[i]; }); r.autoClear = true; r.shadowMap.autoUpdate = up; r.setClearColor(col, al);
  }
  dispose() { this.ground.dispose(); this.scenery.dispose?.(); this.scene.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.geometry && !o.userData.shared && !o.geometry.userData.shared) o.geometry.dispose(); }); this.envT.dispose(); this.sun.shadow.map?.dispose(); }
}
