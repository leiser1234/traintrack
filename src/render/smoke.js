import * as THREE from 'three';
export class Smoke {
  constructor(n = 260) {
    this.n = n; this.i = 0; this.p = Array.from({ length: n }, () => ({ a: 9, l: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 0, c: 1, o: 0 })); const g = this.g = new THREE.BufferGeometry();
    this.pos = new THREE.BufferAttribute(new Float32Array(n * 3), 3); this.dat = new THREE.BufferAttribute(new Float32Array(n * 3), 3); g.setAttribute('position', this.pos); g.setAttribute('dat', this.dat);
    this.mesh = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { h: { value: 800 } }, vertexShader: 'attribute vec3 dat; varying vec2 v; uniform float h; void main(){ v=dat.yz; vec4 q=modelViewMatrix*vec4(position,1.); gl_PointSize=min(420.,dat.x*h/-q.z); gl_Position=projectionMatrix*q; }',
      fragmentShader: 'varying vec2 v; void main(){ vec2 p=gl_PointCoord-.5; float d=length(p)*2.; float a=smoothstep(1.,.1,d)*v.x; if(a<.01) discard; float l=v.y*(1.05-.35*(p.y+.5)); gl_FragColor=vec4(vec3(l),a);\n#include <colorspace_fragment>\n}' })); this.mesh.frustumCulled = false;
  }
  puff(x, y, z, vx, vy, vz, size, shade, op, life) { const p = this.p[this.i = (this.i + 1) % this.n]; Object.assign(p, { a: 0, l: life, x, y, z, vx, vy, vz, s: size, c: shade, o: op }); }
  tick(dt, H) { this.mesh.material.uniforms.h.value = H; this.p.forEach((p, i) => { p.a += dt; const t = p.a / p.l; if (t >= 1) { this.dat.setXYZ(i, 0, 0, 0); return; } const k = Math.exp(-1.6 * dt); p.vx = p.vx * k + 1.1 * dt; p.vz *= k; p.vy = p.vy * k + .8 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; this.pos.setXYZ(i, p.x, p.y, p.z); this.dat.setXYZ(i, p.s * (1 + t * 4.2), p.o * (1 - t) * Math.min(1, p.a * 9), p.c + (1 - p.c) * t * .5); }); this.pos.needsUpdate = this.dat.needsUpdate = true; }
}
