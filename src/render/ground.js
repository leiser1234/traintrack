import * as THREE from 'three';
import { WORLD } from '../core/config.js';
import { GROUND, TUNNEL } from '../core/track.js';
import { makeNoise, clamp } from '../core/noise.js'; import { DISTRICTS } from '../core/region.js';

// Tiling noise used for ground detail and water ripples. Drawn once, no image files needed.
function noiseTex(size, normal) {
  const N = makeNoise(5), d = new Uint8Array(size * size * 4), H = new Float32Array(size * size), T = 8;
  const til = (x, y, f) => { const u = x / size * f, v = y / size * f, a = x / size, b = y / size; return (N.n2(u, v) * (1 - a) + N.n2(u - f, v) * a) * (1 - b) + (N.n2(u, v - f) * (1 - a) + N.n2(u - f, v - f) * a) * b; };
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) H[y * size + x] = til(x, y, T) * .5 + til(x, y, T * 2.5) * .3 + til(x, y, T * 6) * .22;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = (y * size + x) * 4, h = H[y * size + x];
    if (normal) { const dx = H[y * size + (x + 1) % size] - h, dy = H[((y + 1) % size) * size + x] - h; d[i] = 128 - dx * 520; d[i + 1] = 128 - dy * 520; d[i + 2] = 255; }
    else { d[i] = clamp(128 + h * 150, 0, 255); d[i + 1] = clamp(128 + til(x, y, 3) * 160, 0, 255); d[i + 2] = clamp(128 + til(x, y, 14) * 160, 0, 255); }
    d[i + 3] = 255;
  }
  const t = new THREE.DataTexture(d, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
let TN, WN;

export class Ground {
  constructor(terrain) {
    this.t = terrain; const { nx, nz } = terrain, g = this.geo = new THREE.BufferGeometry(), n = nx * nz, C = this.t.cell;
    TN ||= noiseTex(256, false); WN ||= noiseTex(256, true);
    const pos = new Float32Array(n * 3), urban = !!terrain.zone; this.cut = new Float32Array(n);
    for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++, k++) { pos[k * 3] = i * C; pos[k * 3 + 1] = terrain.h[k]; pos[k * 3 + 2] = j * C; }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aCut', new THREE.BufferAttribute(this.cut, 1)); if (urban) g.setAttribute('aZone', new THREE.BufferAttribute(terrain.zone, 1)); if (terrain.region) g.setAttribute('aArea', new THREE.BufferAttribute(terrain.area, 1));
    this.h = pos; this.normals(0, 0, nx - 1, nz - 1);
    const m = this.mat = new THREE.MeshStandardMaterial({ roughness: .95, metalness: 0 }); this.u = { uTN: { value: TN }, uContour: { value: 1 }, uMtn: { value: terrain.look === 'mountain' ? 1 : 0 }, uDist: { value: terrain.region ? DISTRICTS.map(d => new THREE.Vector4(d.o[0], d.o[1], Math.cos(d.a), Math.sin(d.a))) : [urban ? new THREE.Vector4(terrain.origin.x, terrain.origin.z, terrain.origin.c, terrain.origin.s) : new THREE.Vector4()] }, uM: { value: Array.from({ length: 16 }, () => new THREE.Vector4(0, 0, -999, 0)) }, uW: { value: new Float32Array(16) }, uTown: { value: new THREE.Vector4(terrain.A.x, terrain.A.z, terrain.B.x, terrain.B.z) } };
    if (urban) m.defines = { ...m.defines, URBAN: 1, NDIST: terrain.region ? DISTRICTS.length : 1, ...(terrain.region ? { AREA: 1 } : {}) };
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n#ifdef URBAN\nattribute float aZone; varying float vZ;\n#ifdef AREA\nattribute float aArea; flat varying float vA;\n#endif\n#endif\nattribute float aCut; varying float vCut; varying vec3 vW; varying vec3 vWN;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef URBAN\nvZ = aZone;\n#ifdef AREA\nvA = aArea;\n#endif\n#endif\nvCut = aCut; vW = position; vWN = normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        
        #ifdef URBAN
        varying float vZ; uniform vec4 uDist[NDIST];
        #ifdef AREA
        flat varying float vA;
        #endif
        #endif
        uniform sampler2D uTN; uniform float uContour, uMtn; uniform vec4 uTown; uniform vec4 uM[16]; uniform float uW[16]; varying float vCut; varying vec3 vW; varying vec3 vWN;`)
        .replace('#include <color_fragment>', `
        for (int i = 0; i < 16; i++) { vec3 q = vW - uM[i].xzy; float c = cos(uM[i].w), s = sin(uM[i].w), a = q.x * c + q.z * s; if (a > -2. && a < 13. && abs(q.z * c - q.x * s) < 3.3 + uW[i] && q.y > -.5 && q.y < 6.8) discard; }   // tunnel mouths
        vec3 n1 = texture2D(uTN, vW.xz * .0061).rgb, n2 = texture2D(uTN, vW.xz * .031).rgb, n3 = texture2D(uTN, vW.xz * .17).rgb;
        vec3 WN = normalize(vWN); float st = smoothstep(.88, .66, WN.y); if (st > 0.) { vec2 aw = abs(WN.xz) / (abs(WN.x) + abs(WN.z) + .001);   // side-on projection so cliffs do not smear
          n2 = mix(n2, texture2D(uTN, vW.xy * .031).rgb * aw.y + texture2D(uTN, vW.zy * .031).rgb * aw.x, st); n3 = mix(n3, texture2D(uTN, vW.xy * .13).rgb * aw.y + texture2D(uTN, vW.zy * .13).rgb * aw.x, st); }
        float up = WN.y, H = vW.y, nz = n1.r * .5 + n2.r * .3 + n3.r * .2;
        vec3 grassA = vec3(.125,.205,.05), grassB = vec3(.235,.29,.085), dry = vec3(.36,.33,.14);
        vec3 c = mix(grassA, grassB, smoothstep(.35,.65, n1.g * .6 + n2.r * .4)); c = mix(c, dry, smoothstep(.55,.8,n1.b*.5+n2.g*.5) * .55);
        // farmland: patchwork fields on the flatter valley floor
        float farm = (1. - uMtn) * smoothstep(.965,.99,up) * smoothstep(1.8,3.5,H) * smoothstep(34.,22.,H);
        #ifdef URBAN
        farm *= step(vZ, .02);
        #endif
        vec2 fq = vec2(vW.x * .82 + vW.z * .57, -vW.x * .57 + vW.z * .82) / vec2(74., 52.); fq.x += floor(fq.y) * .37; vec2 fi = floor(fq), ff = fract(fq);
        float fr = fract(sin(dot(fi, vec2(12.99,78.23))) * 43758.5), edge = min(min(ff.x,1.-ff.x)*74., min(ff.y,1.-ff.y)*52.);
        vec3 fc = fr < .25 ? vec3(.42,.36,.11) : fr < .45 ? vec3(.17,.27,.06) : fr < .6 ? vec3(.24,.17,.09) : fr < .72 ? vec3(.3,.34,.1) : c;
        if (fr < .72) { fc *= .93 + .13 * sin((fr < .4 ? ff.x * 74. : ff.y * 52.) * 2.4) * smoothstep(420., 90., vViewPosition.z); }
        fc = mix(vec3(.07,.12,.035), fc, smoothstep(.7, 1.6, edge)); c = mix(c, fc, farm * .85);
        // alpine meadow, scree, rock and snow
        vec3 alp = mix(vec3(.15,.2,.075), vec3(.27,.27,.13), n1.g); c = mix(c, alp, uMtn);
        float strat = sin((H + n1.r * 14.) * .9) * .5 + .5; vec3 rock = mix(vec3(.24,.225,.205), vec3(.42,.39,.35), n2.r * .55 + strat * .25 + n3.r * .2); rock = mix(rock, vec3(.33,.25,.17), (1.-uMtn)*.6);
        c = mix(c, rock, smoothstep(.86,.7, up + (n2.r-.5)*.16)); c = mix(c, rock * 1.05, uMtn * smoothstep(92.,128., H + (n1.r-.5)*50.));
        c = mix(c, vec3(.86,.9,.95), uMtn * smoothstep(118.,142., H + (nz-.5)*60.) * smoothstep(.55,.74, up));
        // shore
        c = mix(vec3(.44,.38,.26) * (.85+.3*n3.r), c, smoothstep(.6, 2.6, H + n2.r * 1.2)); c = mix(c, vec3(.05,.1,.09), smoothstep(-.2,-4.,H));
        #ifdef URBAN
        { // streets, on the same grid that src/core/city.js builds along
          
          #ifdef AREA
          vec4 uCity = uDist[int(vA + .5)]; c = mix(c, mix(vec3(.3,.29,.12), vec3(.2,.25,.09), n2.r) * (.8 + .4 * n3.r), step(vZ, .02) * smoothstep(5.8, 5., H) * smoothstep(1.5, 3., H));      // salt marsh
          #else
          vec4 uCity = uDist[0];
          #endif
          vec2 q = vW.xz - uCity.xy; float U = q.x * uCity.z + q.y * uCity.w, V = -q.x * uCity.w + q.y * uCity.z, far = smoothstep(900., 200., vViewPosition.z); vec3 tar = vec3(.075,.078,.082) * (.85 + .4 * n3.r), kerb = vec3(.34,.33,.31) * (.85 + .3 * n3.g);
          if (vZ > 1.5) {
            float jv = floor(V / 68. + .5), dv = abs(V - jv * 68.), du = abs(U - floor(U / 92. + .5) * 92.), big = step(abs(mod(jv + .5, 3.) - .5), .1), hv = mix(7., 16., big), w = fwidth(U) + fwidth(V) + .02;
            float rv = 1. - smoothstep(hv - w, hv + w, dv), ru = 1. - smoothstep(7. - w, 7. + w, du), road = max(rv, ru); vec3 pave = mix(kerb, kerb * .8, step(.92, max(fract(U / 2.5), fract(V / 2.5))) * far);
            if (vZ > 2.5) pave = mix(c * 1.1, vec3(.42,.36,.25), 1. - smoothstep(1.2, 1.6, abs(mod(U + V, 74.) - 37.)));
            vec3 rd = tar; float cross_ = rv * ru; rd = mix(rd, vec3(.62,.5,.12), (1. - cross_) * far * .8 * (step(dv, .16) * (1. - big) * step(ru, .01) + step(du, .16) * step(rv, .01)));                 // centre lines
            float lane = abs(abs(dv - 9.) - 0.); rd = mix(rd, vec3(.6), big * (1. - cross_) * far * step(lane, .13) * step(.5, fract(U / 7.)) * step(ru, .01)); rd = mix(rd, vec3(.13,.2,.06), big * step(dv, 2.4) * step(ru, .01));       // lanes and a green median
            rd = mix(rd, vec3(.6), far * .75 * step(.5, fract(V / 1.5)) * rv * (1. - ru) * step(du, 10.) * step(7.6, du) * step(2.4 * big, dv));                                                                                     // crossings
            c = mix(pave, rd, road); 
            #ifdef AREA
            if (H < 4.) c = mix(vec3(.3,.29,.27) * (.8 + .4 * n3.r), c, smoothstep(2.4, 3.4, H));
            #else
            if (H < 7.) c = mix(vec3(.33,.31,.28) * (.8 + .4 * n3.r), c, smoothstep(5., 7., H));
            #endif

          } else if (vZ > .5) {
            float V2 = V + 9. * sin(U / 95.), dv = abs(V2 - floor(V2 / 66. + .5) * 66.), du = abs(U - floor(U / 118. + .5) * 118.), d = min(du, dv), w = fwidth(U) + fwidth(V) + .02; vec2 lot = floor(vec2(U / 17.5, V2 / 33.));
            vec3 lawn = mix(vec3(.13,.24,.06), vec3(.22,.32,.1), fract(sin(dot(lot, vec2(3.7, 9.1))) * 913.)) * (.85 + .3 * n3.r); c = mix(lawn, kerb * 1.05, (1. - smoothstep(5.9, 5.9 + w, d))); c = mix(c, tar * 1.25, 1. - smoothstep(4.5 - w, 4.5 + w, d));
          }
        }
        #endif
        // town ground, and earth opened up by cuttings and banks
        float td = min(distance(vW.xz, uTown.xy), distance(vW.xz, uTown.zw)); 
        c = mix(c, mix(vec3(.3,.25,.17), vec3(.42,.37,.28), n3.r) * (.8 + .4*n2.r), vCut * (up > .9 ? .8 : .92));
        c *= .78 + .44 * n3.r * smoothstep(700., 60., vViewPosition.z) + .22 * smoothstep(60.,700., vViewPosition.z);
        if (uContour > .01) { float k = H / 5., f = fract(k), w = fwidth(k) * 1.1, l = 1. - smoothstep(0., w, min(f, 1. - f)); float big = step(.5, 1. - abs(mod(floor(k + .5), 5.))) ; c = mix(c, vec3(.05,.07,.06), l * uContour * (.2 + .3 * big) * step(.5, H)); }
        diffuseColor.rgb *= c;`)
        .replace('#include <normal_fragment_maps>', `vec3 b1 = texture2D(uTN, vW.xz * .055).rgb; float bx = texture2D(uTN, (vW.xz + vec2(.6,0.)) * .055).r - b1.r, bz = texture2D(uTN, (vW.xz + vec2(0.,.6)) * .055).r - b1.r; normal = normalize(normal - (viewMatrix * vec4(bx, 0., bz, 0.)).xyz * (.75 + .4 * smoothstep(.9,.7,WN.y)) * smoothstep(900., 150., vViewPosition.z));`);
    };
    // Drawn in square chunks that share one set of points, so land outside the view costs nothing
    this.mesh = new THREE.Group(); const K = 50;
    for (let J = 0; J < nz - 1; J += K) for (let I = 0; I < nx - 1; I += K) {
      const i1 = Math.min(nx - 1, I + K), j1 = Math.min(nz - 1, J + K), idx = new Uint32Array((i1 - I) * (j1 - J) * 6); let q = 0, lo = 1e9, hi = -1e9;
      for (let j = J; j < j1; j++) for (let i = I; i < i1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; if ((i + j) & 1) idx.set([a, c, b, b, c, d], q); else idx.set([a, c, d, a, d, b], q); q += 6; lo = Math.min(lo, terrain.h[a]); hi = Math.max(hi, terrain.h[a]); }
      const cg = new THREE.BufferGeometry(); for (const k in g.attributes) cg.setAttribute(k, g.attributes[k]); cg.setIndex(new THREE.BufferAttribute(idx, 1)); cg.boundingSphere = new THREE.Sphere(new THREE.Vector3((I + i1) / 2 * C, (lo + hi) / 2, (J + j1) / 2 * C), Math.hypot((i1 - I) * C, (j1 - J) * C, hi - lo + 24) / 2);
      const o = new THREE.Mesh(cg, m); o.receiveShadow = o.castShadow = true; this.mesh.add(o);
    }
    const wm = this.wm = new THREE.MeshStandardMaterial({ color: '#1d4a4c', roughness: .09, metalness: .1, normalMap: WN, normalScale: new THREE.Vector2(.35, .35), transparent: true, opacity: .87, envMapIntensity: 1.2 });
    const wg = new THREE.PlaneGeometry(terrain.W, terrain.D); wg.rotateX(-Math.PI / 2); const uv = wg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * terrain.W / 46, uv.getY(i) * terrain.D / 46);
    this.water = new THREE.Mesh(wg, wm); this.water.position.set(terrain.W / 2, terrain.WATER, terrain.D / 2); this.water.receiveShadow = true;
    // a cut-away plinth so the map reads as a model on a table
    this.group = new THREE.Group(); this.group.add(this.mesh, this.water, this.skirt());
  }
  skirt() {
    const { t } = this, C = t.cell, p = [], c = [], B = -26, S = (ax, az, ah, bx, bz, bh) => { p.push(ax, ah, az, ax, B, az, bx, bh, bz, bx, bh, bz, ax, B, az, bx, B, bz); for (const [y, h] of [[ah, ah], [B, ah], [bh, bh], [bh, bh], [B, ah], [B, bh]]) { const q = clamp((h - y) / 40, 0, 1); c.push(.34 - .2 * q, .26 - .15 * q, .18 - .1 * q); } };
    const h = (i, j) => Math.max(t.h[j * t.nx + i], -2);
    for (let i = 0; i < t.nx - 1; i++) { S((i + 1) * C, 0, h(i + 1, 0), i * C, 0, h(i, 0)); S(i * C, t.D, h(i, t.nz - 1), (i + 1) * C, t.D, h(i + 1, t.nz - 1)); }
    for (let j = 0; j < t.nz - 1; j++) { S(0, j * C, h(0, j), 0, (j + 1) * C, h(0, j + 1)); S(t.W, (j + 1) * C, h(t.nx - 1, j + 1), t.W, j * C, h(t.nx - 1, j)); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals();
    return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }));
  }
  normals(i0, j0, i1, j1) {
    const { nx, nz } = this.t, h = this.h, N = this.geo.attributes.normal.array, C = this.t.cell;
    for (let j = Math.max(0, j0); j <= Math.min(nz - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(nx - 1, i1); i++) {
      const k = j * nx + i, l = i ? k - 1 : k, r = i < nx - 1 ? k + 1 : k, u = j ? k - nx : k, d = j < nz - 1 ? k + nx : k;
      const gx = (h[l * 3 + 1] - h[r * 3 + 1]) / ((r - l) * C), gz = (h[u * 3 + 1] - h[d * 3 + 1]) / ((d - u) / nx * C), q = 1 / Math.hypot(gx, 1, gz); N[k * 3] = gx * q; N[k * 3 + 1] = q; N[k * 3 + 2] = gz * q;
    }
    this.geo.attributes.normal.needsUpdate = true;
  }
  // Dig cuttings and raise banks along the line. Always starts again from the untouched land.
  carve(samples) {
    const { nx, nz, h: H0 } = this.t, C = this.t.cell, P = this.h, R = Math.ceil(38 / C); let I0 = nx, I1 = 0, J0 = nz, J1 = 0; const old = this.dirty;
    if (old) for (let j = old[1]; j <= old[3]; j++) for (let i = old[0]; i <= old[2]; i++) { const k = j * nx + i; P[k * 3 + 1] = H0[k]; this.cut[k] = 0; }
    const near = new Map(), mouths = [];
    for (let q = 1; q < samples.length; q++) { const a = samples[q - 1], b = samples[q]; if ((a.w === TUNNEL) !== (b.w === TUNNEL) && Math.hypot(a.x - b.x, a.z - b.z) < 20) mouths.push(a.w === TUNNEL ? [a, -1] : [b, 1]); }
    const inside = (x, z) => mouths.some(([m, s]) => { const dx = x - m.x, dz = z - m.z, al = (dx * Math.cos(m.th) + dz * Math.sin(m.th)) * s; return al > .5 && al < 16 && Math.abs(-dx * Math.sin(m.th) + dz * Math.cos(m.th)) < 22; });
    for (const s of samples) {
      if (s.w !== GROUND) continue; const ci = Math.round(s.x / C), cj = Math.round(s.z / C);
      for (let j = Math.max(0, cj - R); j <= Math.min(nz - 1, cj + R); j++) for (let i = Math.max(0, ci - R); i <= Math.min(nx - 1, ci + R); i++) { const k = j * nx + i, d = Math.hypot(i * C - s.x, j * C - s.z), o = near.get(k); if (!o || d < o[0]) near.set(k, [d, s.y - .62, s.h || 0]); }
    }
    for (const [k, [far, y, wide]] of near) {
      const d = Math.max(0, far - wide);
      if (mouths.length && inside((k % nx) * C, ((k / nx) | 0) * C)) continue;                       // the hill stays whole behind a portal
      const h = H0[k], f = 7.6 + (C - 4) * 1.5; let v = h; if (d <= f) v = y; else { const up = y + (d - f) * 1.15, dn = y - (d - f) * .72; v = clamp(h, dn, up); }
      const i = k % nx, j = (k / nx) | 0; if (v !== h || d <= f) { P[k * 3 + 1] = v; this.cut[k] = clamp(Math.abs(v - h) / 1.4, 0, 1) * (d <= f ? .75 : 1); }
      I0 = Math.min(I0, i); I1 = Math.max(I1, i); J0 = Math.min(J0, j); J1 = Math.max(J1, j);
    }
    // open the hillside at each tunnel mouth (cut out per pixel, in the ground shader)
    this.mouths = mouths; this.nearMouths(null);
    this.dirty = I1 >= I0 ? [I0, J0, I1, J1] : null;
    const D = [old, this.dirty].filter(Boolean); if (D.length) this.normals(Math.min(...D.map(d => d[0])) - 1, Math.min(...D.map(d => d[1])) - 1, Math.max(...D.map(d => d[2])) + 1, Math.max(...D.map(d => d[3])) + 1);
    for (const a of ['position', 'aCut']) this.geo.attributes[a].needsUpdate = true;
  }
  // The shader can cut 16 openings at once, so give it the ones nearest the camera.
  nearMouths(c) {
    let m = this.mouths || []; if (m.length > 16) { if (!c) c = { x: 0, z: 0 }; if (this.mc && this.mm === m && Math.hypot(this.mc.x - c.x, this.mc.z - c.z) < 60) return; this.mc = { x: c.x, z: c.z }; this.mm = m; m = m.slice().sort((a, b) => Math.hypot(a[0].x - c.x, a[0].z - c.z) - Math.hypot(b[0].x - c.x, b[0].z - c.z)); }
    this.u.uM.value.forEach((v, i) => { const q = m[i]; if (q) { v.set(q[0].x, q[0].z, q[0].y, q[0].th + (q[1] < 0 ? Math.PI : 0)); this.u.uW.value[i] = q[0].h || 0; } else v.set(0, 0, -999, 0); });
  }
  tick(t) { WN.offset.set(t * .012, t * .021); }
}
