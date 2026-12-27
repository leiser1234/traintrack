import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// A Kit collects many small shapes and merges them into one mesh per material, so a
// locomotive with 400 parts costs about 4 draw calls. Colour is stored per vertex.
export const MAT = {
  paint: new THREE.MeshPhysicalMaterial({ vertexColors: true, metalness: .25, roughness: .42, clearcoat: .6, clearcoatRoughness: .25 }),
  metal: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .92, roughness: .32 }),
  iron: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .55, roughness: .58 }),
  matte: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0, roughness: .92 }),
  glass: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .4, roughness: .08 }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
};
MAT.matte.side = THREE.DoubleSide;
const C = new THREE.Color(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler();
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export class Kit {
  constructor() { this.parts = {}; this.stack = [new THREE.Matrix4()]; }
  at(x, y, z, fn, rx = 0, ry = 0, rz = 0, s = 1) {
    const m = new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(...(Array.isArray(s) ? s : [s, s, s])));
    this.stack.push(this.stack[this.stack.length - 1].clone().multiply(m)); fn(this); this.stack.pop(); return this;
  }
  add(geo, mat, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
    M.compose(V(x, y, z), Q.setFromEuler(EU.set(rx, ry, rz)), V(1, 1, 1)).premultiply(this.stack[this.stack.length - 1]);
    g.applyMatrix4(M);
    if (M.determinant() < 0) for (const k in g.attributes) { const a = g.attributes[k], n = a.itemSize; for (let i = 0; i < a.count; i += 3) for (let c = 0; c < n; c++) { const t = a.array[(i + 1) * n + c]; a.array[(i + 1) * n + c] = a.array[(i + 2) * n + c]; a.array[(i + 2) * n + c] = t; } }
    const n = g.attributes.position.count;
    if (!g.attributes.color) { C.set(color); const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = C.r; a[i * 3 + 1] = C.g; a[i * 3 + 2] = C.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    (this.parts[mat] ||= []).push(g); return this;
  }
  box(mat, col, w, h, d, x, y, z, rx, ry, rz) { return this.add(new THREE.BoxGeometry(w, h, d), mat, col, x, y, z, rx, ry, rz); }
  // cylinders along each axis
  cx(mat, col, r, l, x, y, z, seg = 20, r2 = r) { return this.add(new THREE.CylinderGeometry(r2, r, l, seg), mat, col, x, y, z, 0, 0, -Math.PI / 2); }
  cy(mat, col, r, l, x, y, z, seg = 16, r2 = r) { return this.add(new THREE.CylinderGeometry(r2, r, l, seg), mat, col, x, y, z); }
  cz(mat, col, r, l, x, y, z, seg = 20, r2 = r) { return this.add(new THREE.CylinderGeometry(r2, r, l, seg), mat, col, x, y, z, Math.PI / 2, 0, 0); }
  pipe(mat, col, r, pts, seg = 0) {                    // smooth tube through points
    const c = new THREE.CatmullRomCurve3(pts.map(p => V(...p)), false, 'catmullrom', .25);
    return this.add(new THREE.TubeGeometry(c, seg || pts.length * 5, r, 7), mat, col);
  }
  bar(mat, col, r, a, b, seg = 6) {
    const A = V(...a), B = V(...b), l = A.distanceTo(B), g = new THREE.CylinderGeometry(r, r, l, seg);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize())); const m = A.add(B).multiplyScalar(.5);
    return this.add(g, mat, col, m.x, m.y, m.z);
  }
  lathe(mat, col, pts, seg, x, y, z, rx, ry, rz) { return this.add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), seg), mat, col, x, y, z, rx, ry, rz); }
  extrude(mat, col, shape, depth, x, y, z, rx, ry, rz, bevel = 0, curveSegments = 10) {
    return this.add(new THREE.ExtrudeGeometry(shape, { depth, curveSegments, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 }), mat, col, x, y, z, rx, ry, rz);
  }
  both(fn) { fn(this, 1); fn(this, -1); return this; } // left and right sides
  build() {
    const g = new THREE.Group();
    for (const k in this.parts) { const m = new THREE.Mesh(mergeGeometries(this.parts[k]), MAT[k]); m.castShadow = k !== 'glow'; m.receiveShadow = true; g.add(m); }
    return g;
  }
}
export function poly(pts) { const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); s.closePath(); return s; }
export function roundRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
}
export function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
// Painted lettering on a transparent plate, facing +z (side = 1) or -z.
export function lettering(text, w, h, color, { font = '700', family = 'Barlow Condensed', spacing = 0 } = {}) {
  const t = canvasTex(1024, Math.round(1024 * h / w), (g, W, H) => {
    g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = H * .9; if ('letterSpacing' in g) g.letterSpacing = `${spacing * H}px`;
    g.font = `${font} ${s}px "${family}", sans-serif`; const m = g.measureText(text).width; if (m > W * .96) { s *= W * .96 / m; g.font = `${font} ${s}px "${family}", sans-serif`; }
    g.fillText(text, W / 2, H * .54);
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, transparent: true, metalness: .3, roughness: .45, polygonOffset: true, polygonOffsetFactor: -2 }));
}
