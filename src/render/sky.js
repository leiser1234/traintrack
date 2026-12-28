import * as THREE from 'three';
export const LIGHT = {
  valley:   { sun: [-.55, .62, .5], sunCol: '#ffe9c6', sunI: 3.1, top: '#3f7fc0', mid: '#a9cbe0', low: '#e8e6d6', fog: '#c5d6da', near: 900, far: 3400, env: .8 },
  mountain: { sun: [.52, .5, .62], sunCol: '#ffe0b8', sunI: 3.2, top: '#2f66a6', mid: '#96b9d6', low: '#e6ddd0', fog: '#b9c9d6', near: 800, far: 3200, env: .95 },
};
LIGHT.city = { ...LIGHT.valley, sun: [-.62, .52, .42], sunCol: '#ffdfb4', top: '#4b86bf', mid: '#b5cddb', low: '#ece2cf', fog: '#cfd6d6', near: 1000, far: 3800 };
LIGHT.ranges = { ...LIGHT.mountain, sun: [.6, .42, -.5], sunCol: '#ffd6a3', top: '#35619c', low: '#ecd9c2', near: 1000, far: 3800 };
LIGHT.nyc = { ...LIGHT.city, sun: [-.5, .6, .55], near: 1900, far: 7600 }; LIGHT.open = { ...LIGHT.valley, near: 1900, far: 7600 };
export function makeSky(env) {
  const L = LIGHT[env], c = (h) => new THREE.Color(h);
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: c(L.top) }, b: { value: c(L.mid) }, d: { value: c(L.low) }, s: { value: new THREE.Vector3(...L.sun).normalize() }, sc: { value: c(L.sunCol) }, t: { value: 0 } },
    vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec3 p; uniform vec3 a,b,d,s,sc; uniform float t;
      float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);} float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 q){float v=0.,k=.5;for(int i=0;i<5;i++){v+=k*n(q);q=q*2.1+7.;k*=.5;}return v;}
      void main(){ vec3 r=normalize(p); float y=max(r.y,0.); vec3 c=mix(d,b,smoothstep(0.,.16,y)); c=mix(c,a,smoothstep(.1,.75,y)); if(r.y<0.) c=mix(d,b*.62,smoothstep(0.,-.35,r.y));
        float g=max(dot(r,s),0.); c+=sc*(pow(g,900.)*6.+pow(g,24.)*.16+pow(g,5.)*.1); if(r.y>.02){ vec2 q=r.xz/(r.y+.14)*1.5+t*.004; float f=smoothstep(.5,.86,fb(q)); c=mix(c,vec3(1.)*(.86+.3*fb(q+s.xz*.25)),f*.8*smoothstep(.02,.22,r.y)); } gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const o = new THREE.Mesh(new THREE.SphereGeometry(4200, 40, 24), m); o.frustumCulled = false; o.renderOrder = -10; return o;
}
