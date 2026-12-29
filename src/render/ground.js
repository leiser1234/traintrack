import * as THREE from 'three';
import { makeNoise, clamp } from '../core/noise.js'; import { Earth } from './earth.js'; import { GRID } from '../core/plan.js';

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
// The town plan as two pictures: the streets (smooth, so their edges stay sharp at any zoom) and what each spot is.
function planTex(p) {
  const road = new THREE.DataTexture(p.tex, p.mx, p.mz, THREE.RGFormat); road.magFilter = THREE.LinearFilter; road.minFilter = THREE.LinearMipmapLinearFilter; road.generateMipmaps = true; road.anisotropy = 4; road.unpackAlignment = 1; road.needsUpdate = true;
  const d = new Uint8Array(p.nx * p.nz * 2); for (let k = 0; k < p.kind.length; k++) { d[k * 2] = p.id[k] > 0 && p.id[k] <= p.nd ? p.id[k] - 1 : 0; d[k * 2 + 1] = p.kind[k]; } const zone = new THREE.DataTexture(d, p.nx, p.nz, THREE.RGFormat); zone.unpackAlignment = 1; zone.needsUpdate = true; return { road, zone };
}

const noises = () => { TN ||= noiseTex(256, false); WN ||= noiseTex(256, true); return { TN, WN }; };
export { noises };
export const groundUniforms = (t, earth) => ({ uTN: { value: TN }, uContour: { value: 1 }, uMtn: { value: t.look === 'mountain' ? 1 : 0 }, uSnow: { value: t.winter ? 1 : 0 }, uHole: { value: earth.mask.texture }, uBox: { value: earth.box } });
// Street grids: origin and direction, spacing and widths, wide streets.
export const gridUniforms = (D, n) => { const g = (d) => d?.G || (d?.city ? GRID.city : GRID.suburb), at = (f) => ({ value: Array.from({ length: n }, (_, i) => f(D[i] || D[0])) }); return { uDist: at(d => new THREE.Vector4(d.o[0], d.o[1], Math.cos(d.a), Math.sin(d.a))), uG: at(d => new THREE.Vector4(g(d).U, g(d).V, g(d).half, g(d).halfU || g(d).half)), uG2: at(d => new THREE.Vector2(g(d).boulevard || g(d).half, g(d).every || 1000)) }; };
export function shadeOf(u) { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uHole: u.uHole, uBox: u.uBox }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position.xz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vP; uniform sampler2D uHole; uniform vec4 uBox;').replace('void main() {', 'void main() {\nvec2 hq = (vP - uBox.xy) / uBox.zw; if (hq.x > 0. && hq.y > 0. && hq.x < 1. && hq.y < 1. && texture2D(uHole, hq).r > .5) discard;'); }; return m; }
// The look of the land: grass, fields, rock, and the whole town plan, worked out per pixel.
export function dress(m, u, defs) {
  if (defs) m.defines = { ...m.defines, ...defs }; m.userData.u = u;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vWN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position; vWN = normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        #ifdef URBAN
        uniform sampler2D uRoad, uZone; uniform vec2 uRS, uZS; uniform vec4 uTile, uDist[NDIST], uG[NDIST]; uniform vec2 uG2[NDIST];
        vec2 street(vec2 p) { vec2 t = texture2D(uRoad, ((p - uTile.xy) / uTile.z + .5) / uRS).rg * 255. - 128.; return vec2(t.x / 8., t.y / 6.); }      // how far inside a street, and the distance from its middle
        #endif
        #ifdef FAR
        uniform sampler2D uDet; uniform vec2 uDN;
        #endif
        uniform sampler2D uTN, uHole; uniform vec4 uBox; uniform float uContour, uMtn, uSnow; varying vec3 vW; varying vec3 vWN;`)
        .replace('#include <color_fragment>', `
        vec2 hq = (vW.xz - uBox.xy) / uBox.zw; if (hq.x > 0. && hq.y > 0. && hq.x < 1. && hq.y < 1. && texture2D(uHole, hq).r > .5) discard;                               // opened for the railway: see earth.js
        #ifdef FAR
        if (texture2D(uDet, vW.xz / uDN).r > .5) discard;                                  // a finer tile lies here: see bigland.js
        #endif
        vec3 n1 = texture2D(uTN, vW.xz * .0061).rgb, n2 = texture2D(uTN, vW.xz * .031).rgb, n3 = texture2D(uTN, vW.xz * .17).rgb;
        vec3 WN = normalize(vWN); float st = smoothstep(.88, .66, WN.y); if (st > 0.) { vec2 aw = abs(WN.xz) / (abs(WN.x) + abs(WN.z) + .001);   // side-on projection so cliffs do not smear
          n2 = mix(n2, texture2D(uTN, vW.xy * .031).rgb * aw.y + texture2D(uTN, vW.zy * .031).rgb * aw.x, st); n3 = mix(n3, texture2D(uTN, vW.xy * .13).rgb * aw.y + texture2D(uTN, vW.zy * .13).rgb * aw.x, st); }
        float up = WN.y, H = vW.y, nz = n1.r * .5 + n2.r * .3 + n3.r * .2;
        vec3 grassA = vec3(.125,.205,.05), grassB = vec3(.235,.29,.085), dry = vec3(.36,.33,.14);
        vec3 c = mix(grassA, grassB, smoothstep(.35,.65, n1.g * .6 + n2.r * .4)); c = mix(c, dry, smoothstep(.55,.8,n1.b*.5+n2.g*.5) * .55);
        // farmland: patchwork fields on the flatter valley floor
        float farm = (1. - uMtn) * smoothstep(.965,.99,up) * smoothstep(1.8,3.5,H) * smoothstep(34.,22.,H);
        #ifdef URBAN
        vec2 rd = street(vW.xz), zp = vW.xz + (rd.x < -6. ? (n2.rg - .5) * 26. : vec2(0.)), zt = floor(texture2D(uZone, (floor((zp - uTile.xy) / uTile.w + .5) + .5) / uZS).rg * 255. + .5); float kind = zt.g; farm *= step(kind, .5);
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
        float tar_ = 0., wood_ = 0.;
        #ifdef URBAN
        { // the town plan: see src/core/plan.js
          float ins = rd.x, w = max(fwidth(ins) * .7, .03), far = smoothstep(900., 200., vViewPosition.z), road = smoothstep(-w, w, ins); vec3 tar = vec3(.075,.078,.082) * (.85 + .4 * n3.r), kerb = vec3(.34,.33,.31) * (.85 + .3 * n3.g), mark = vec3(.62,.5,.12);
          int di = int(min(zt.r, float(NDIST - 1)) + .5); vec4 D = uDist[di]; vec2 q = vW.xz - D.xy; float U = q.x * D.z + q.y * D.w, V = -q.x * D.w + q.y * D.z; vec4 g = uG[di]; vec2 g2 = uG2[di]; float jv = floor(V / g.y + .5), iu = floor(U / g.x + .5), dv = abs(V - jv * g.y), du = abs(U - iu * g.x);
          #ifdef MARSH
          c = mix(c, mix(vec3(.3,.29,.12), vec3(.2,.25,.09), n2.r) * (.8 + .4 * n3.r), step(kind, .5) * smoothstep(5.8, 5., H) * smoothstep(1.5, 3., H));
          #endif
          // the middle line of every street that is not part of a grid
          float hw = ins + abs(rd.y), lone = step(3.2, hw) * step(hw, 7.4); vec3 rc = mix(tar, mark, lone * far * .8 * (1. - smoothstep(.16, .16 + w, abs(rd.y))));
          if (kind < .5) c = mix(c, vec3(.3,.27,.2) * (.8 + .4 * n3.r), smoothstep(-1.6, -.5, ins));
          else if (kind < 1.5) {                                  // gardens, one lawn to a house, with a pavement along the street
            float V2 = V + 9. * sin(U / 95.); vec2 lot = floor(vec2(U / 17.5, V2 / 33.)); vec3 lawn = mix(vec3(.13,.24,.06), vec3(.22,.32,.1), fract(sin(dot(lot, vec2(3.7, 9.1))) * 913.)) * (.85 + .3 * n3.r); c = mix(lawn, kerb * 1.05, smoothstep(-1.45 - w, -1.45, ins));
          } else if (kind < 2.5) {
            vec3 pave = mix(kerb, kerb * .8, step(.92, max(fract(U / 2.5), fract(V / 2.5))) * far), yard = mix(vec3(.17,.23,.08), vec3(.3,.28,.24), smoothstep(.42, .58, n2.g)) * (.8 + .4 * n3.r); c = mix(yard, pave, smoothstep(-13.6, -13.2, ins));
            float wide = step(abs(mod(jv + .5, g2.y) - .5), .1), hv = mix(g.z, g2.x, wide), big = wide * step(12., g2.x), a = min(hv - dv, 15.9), b = g.w - du, onV = step(abs(ins - a), 1.3) * step(b, 0.), onU = step(abs(ins - b), 1.3) * step(hv - dv, 0.);
            rc = mix(rc, mark, far * .8 * (onU * (1. - smoothstep(.16, .16 + w, du)) + onV * (1. - big) * (1. - smoothstep(.16, .16 + w, dv)))); rc = mix(rc, vec3(.6), onV * big * far * step(abs(dv - 9.), .13) * step(.5, fract(U / 7.))); rc = mix(rc, vec3(.13,.2,.06), onV * big * step(dv, 2.4));
            if (onV > .5 && far > .01 && du > g.w + .6 && du < g.w + 3. && dv > 2.4 * big) { vec2 m = D.xy + vec2(D.z, D.w) * (iu * g.x), n = vec2(-D.w, D.z); float across = max(street(m + n * (jv * g.y + hv + 6.)).x, street(m + n * (jv * g.y - hv - 6.)).x); rc = mix(rc, vec3(.6), far * .75 * step(.5, fract(V / 1.5)) * step(3., across)); }
          } else if (kind < 3.5) { float path = min(abs(mod(U + 23. * sin(V / 60.), 74.) - 37.), abs(mod(V + 17. * sin(U / 48.), 96.) - 48.)); c = mix(mix(vec3(.14,.25,.06), vec3(.24,.34,.1), n2.g) * (.85 + .3 * n3.r), vec3(.42,.36,.25), 1. - smoothstep(1.2, 1.6, path)); c = mix(c, kerb, smoothstep(-1.45 - w, -1.45, ins)); }
          else if (kind < 4.5) { c = mix(vec3(.2,.27,.09) * (.8 + .4 * n3.r), vec3(.36,.345,.32) * (.85 + .3 * n3.r), smoothstep(-10., -8.5, ins + (n2.r - .5) * 5.)); c = mix(vec3(.3,.29,.27) * (.8 + .4 * n3.r), c, smoothstep(2.4, 3.6, H)); }
          else if (kind < 5.5) { vec2 t = fract(vec2(U, V) / 5.) - .5; c = mix(vec3(.5,.46,.39), vec3(.42,.385,.33), step(.47, max(abs(t.x), abs(t.y))) * far) * (.88 + .24 * n3.r); c = mix(c, kerb, smoothstep(-1.45 - w, -1.45, ins)); }
          else c = mix(vec3(.24,.225,.2), vec3(.31,.29,.26), n2.g) * (.75 + .5 * n3.r);
          #ifdef FAR
          { // from far away: roofs and tree tops as patches of colour
            float along = du < dv ? V : U, id = floor(along / 17.6), rnd = fract(sin(id * 12.9 + floor((du < dv ? iu : jv) + .5) * 78.2) * 43758.5); vec3 leaf = vec3(.12,.19,.055) * (.75 + .5 * n3.g);
            if (kind > .5 && kind < 1.5) { c = mix(c, leaf, smoothstep(.5, .62, n2.g * .5 + n3.b * .5) * .8 * step(ins, -1.5)); c = mix(c, mix(vec3(.33,.2,.15), vec3(.42,.4,.37), rnd), step(-12.4, ins) * step(ins, -6.6) * step(.2, fract(along / 17.6)) * step(fract(along / 17.6), .74)); }
            else if (kind > 1.5 && kind < 2.5) { vec2 l = vec2(U, V) / vec2(14.4, 19.), li = floor(l); float r2 = fract(sin(dot(li, vec2(12.9, 78.2))) * 43758.5); c = mix(c, mix(vec3(.2,.19,.18), vec3(.44,.4,.35), r2), step(ins, -2.6) * step(.08, fract(l.x)) * step(.12, r2)); }
            else if (kind < .5 && H > 5.) { wood_ = smoothstep(.46, .6, n2.g * .55 + n3.b * .45) * .75 * smoothstep(.4, .6, n1.g); c = mix(c, leaf, wood_); }
            else if (kind > 2.5 && kind < 3.5) c = mix(c, leaf, smoothstep(.48, .6, n2.g * .5 + n3.b * .5) * .85);
          }
          #endif
          c = mix(c, rc, road); tar_ = road; c = mix(c, vec3(.05,.1,.09), smoothstep(-.2, -3., H));
        }
        #endif
        // winter: snow on all that is not a cliff, packed thin on the roads, wind-blown on the heights
        if (uSnow > .5) { float lay = smoothstep(.52, .74, up + (n2.r - .5) * .22); vec3 sn = mix(vec3(.62,.72,.88), vec3(.88,.92,.98), smoothstep(.3, .7, n1.r * .5 + n2.g * .5)); c = mix(c * vec3(.62,.68,.82), sn, lay * (1. - .62 * tar_) * (1. - .75 * wood_)); c = mix(c, vec3(.50,.66,.80), smoothstep(2.2, .2, H)); vec2 lp = fract(vW.xz / 26.) - .5; c += vec3(.95,.55,.22) * tar_ * (.10 + .5 * exp(-dot(lp, lp) * 22.)); }
        c *= .78 + .44 * n3.r * smoothstep(700., 60., vViewPosition.z) + .22 * smoothstep(60.,700., vViewPosition.z);
        if (uContour > .01) { float k = H / 5., f = fract(k), w = fwidth(k) * 1.1, l = (1. - smoothstep(0., w, min(f, 1. - f))) * (1. - smoothstep(.25, .7, w)); float big = step(.5, 1. - abs(mod(floor(k + .5), 5.))) ; c = mix(c, vec3(.05,.07,.06), l * uContour * (.2 + .3 * big) * step(.5, H)); }
        diffuseColor.rgb *= c;`)
        .replace('#include <normal_fragment_maps>', `vec3 b1 = texture2D(uTN, vW.xz * .055).rgb; float bx = texture2D(uTN, (vW.xz + vec2(.6,0.)) * .055).r - b1.r, bz = texture2D(uTN, (vW.xz + vec2(0.,.6)) * .055).r - b1.r; normal = normalize(normal - (viewMatrix * vec4(bx, 0., bz, 0.)).xyz * (.75 + .4 * smoothstep(.9,.7,WN.y)) * smoothstep(900., 150., vViewPosition.z));`);
    };
  return m;
}

export class Ground {
  constructor(terrain, renderer) {
    this.t = terrain; const { nx, nz } = terrain, g = this.geo = new THREE.BufferGeometry(), n = nx * nz, C = this.t.cell;
    const pos = new Float32Array(n * 3), plan = terrain.plan;
    for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++, k++) { pos[k * 3] = i * C; pos[k * 3 + 1] = terrain.h[k]; pos[k * 3 + 2] = j * C; }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    this.h = pos; this.normals(0, 0, nx - 1, nz - 1);
    noises(); this.earth = new Earth(terrain, renderer, TN); this.u = groundUniforms(terrain, this.earth); let grid = null;
    if (plan) { const q = this.pt = planTex(plan); Object.assign(this.u, { uRoad: { value: q.road }, uZone: { value: q.zone }, uRS: { value: new THREE.Vector2(plan.mx, plan.mz) }, uZS: { value: new THREE.Vector2(plan.nx, plan.nz) }, uTile: { value: new THREE.Vector4(0, 0, 2, plan.K) }, ...gridUniforms(plan.spec.districts, plan.nd) }); grid = { URBAN: 1, NDIST: plan.nd }; }
    const m = this.mat = dress(new THREE.MeshStandardMaterial({ roughness: .95, metalness: 0 }), this.u, grid);
    this.shade = shadeOf(this.u);      // sunlight falls into cuttings too
    // Drawn in square chunks that share one set of points, so land outside the view costs nothing
    this.mesh = new THREE.Group(); const K = 50;
    for (let J = 0; J < nz - 1; J += K) for (let I = 0; I < nx - 1; I += K) {
      const i1 = Math.min(nx - 1, I + K), j1 = Math.min(nz - 1, J + K), idx = new Uint32Array((i1 - I) * (j1 - J) * 6); let q = 0, lo = 1e9, hi = -1e9;
      for (let j = J; j < j1; j++) for (let i = I; i < i1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; if ((i + j) & 1) idx.set([a, c, b, b, c, d], q); else idx.set([a, c, d, a, d, b], q); q += 6; lo = Math.min(lo, terrain.h[a]); hi = Math.max(hi, terrain.h[a]); }
      const cg = new THREE.BufferGeometry(); for (const k in g.attributes) cg.setAttribute(k, g.attributes[k]); cg.setIndex(new THREE.BufferAttribute(idx, 1)); cg.boundingSphere = new THREE.Sphere(new THREE.Vector3((I + i1) / 2 * C, (lo + hi) / 2, (J + j1) / 2 * C), Math.hypot((i1 - I) * C, (j1 - J) * C, hi - lo + 24) / 2);
      const o = new THREE.Mesh(cg, m); o.receiveShadow = o.castShadow = true; o.customDepthMaterial = this.shade; this.mesh.add(o);
    }
    const wm = this.wm = new THREE.MeshStandardMaterial({ color: '#1d4a4c', roughness: .09, metalness: .1, normalMap: WN, normalScale: new THREE.Vector2(.35, .35), transparent: true, opacity: .87, envMapIntensity: 1.2 });
    const wg = new THREE.PlaneGeometry(terrain.W, terrain.D); wg.rotateX(-Math.PI / 2); const uv = wg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * terrain.W / 46, uv.getY(i) * terrain.D / 46);
    this.water = new THREE.Mesh(wg, wm); this.water.position.set(terrain.W / 2, terrain.WATER, terrain.D / 2); this.water.receiveShadow = true;
    // a cut-away plinth so the map reads as a model on a table
    this.group = new THREE.Group(); this.group.add(this.mesh, this.water, this.skirt(), this.earth.group);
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
  carve(samples, crossings) { this.earth.build(samples, crossings); }
  dispose() { this.earth.dispose(); if (this.pt) { this.pt.road.dispose(); this.pt.zone.dispose(); } }
  tick(t) { WN.offset.set(t * .012, t * .021); }
}
