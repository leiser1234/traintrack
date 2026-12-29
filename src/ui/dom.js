export const $ = (s, r = document) => r.querySelector(s);
export function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
const STAR = '<path d="M12 2.2l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.400l-6.100 3.400 1.400-6.800L2.200 9.300l6.900-.8z"/>';
export const stars = (n, cls = 'st') => `<span class="${cls}" role="img" aria-label="${n} of 3 stars">${[0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < n ? 'y' : ''}">${STAR}</svg>`).join('')}</span>`;
const S = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const ICON = {
  orbit: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11l8 4.500v9L20 29l-8-4.500v-9zM12 15.500l8 4.500 8-4.500M20 20v9"/><path d="M6 14a16 16 0 0 0 0 12M34 14a16 16 0 0 1 0 12M3.500 23.500L6 26.500l3.500-1.500M36.500 23.500L34 26.500l-3.500-1.500"/><g class="needle"><path d="M20 1.500l3 5.500h-6z" fill="#ef5a43" stroke="none"/></g></svg>',
  arches: S('<path d="M2 7h20M2 7v12M22 7v12M12 11v8"/><path d="M2 19c0-6 1.500-9 5-9s5 3 5 9M12 19c0-6 1.500-9 5-9s5 3 5 9"/>'), steel: S('<path d="M2 7h20M2 12h20M2 7l5 5 5-5 5 5 5-5"/><path d="M7 12v8M17 12v8"/>'), banks: S('<path d="M2 7h4l4 9h4l4-9h4"/><path d="M10 13h4"/>'), walls: S('<path d="M2 7h6v9h8V7h6"/><path d="M10 13h4"/>'),
  undo: S('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'), redo: S('<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>'), home: S('<path d="M4 11 12 4l8 7v9H4z"/>'), eye: S('<path d="M3 20 9 4h6l6 16"/><path d="M12 7v2M12 12v2M12 17v3"/>'), hint: S('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.300 1 2.100h5c0-.8.4-1.600 1-2.100A6 6 0 0 0 12 3z"/>'),
  swap: S('<path d="M7 4 3 8l4 4"/><path d="M3 8h15"/><path d="m17 12 4 4-4 4"/><path d="M21 16H6"/>'), save: S('<path d="M5 4h11l4 4v12H4V4z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>'),
  sound: S('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 8.500a5 5 0 0 1 0 7"/>'), mute: S('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9 5 6M22 9l-5 6"/>'), map: S('<path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>'),
};
// Track piece icon: the real shape of the piece, drawn from its own numbers.
export function pieceIcon(p) {
  const n = 14, pts = []; let len = p.len; if (p.kind === 'straight') { const L = { 40: 11, 80: 20, 160: 30 }[p.len]; for (let i = 0; i <= n; i++) pts.push([17, 32 - L * i / n, 0]); }
  else { const a = { 90: 1.25, 200: .85, 450: .5 }[p.R], L = { 90: 22, 200: 27, 450: 30 }[p.R]; for (let i = 0; i <= n; i++) { const t = a * i / n; pts.push([17 + p.dir * L / a * (1 - Math.cos(t)) - p.dir * L * a * .22, 32 - L / a * Math.sin(t), t * p.dir]); } }
  const side = (o) => 'M' + pts.map(([x, y, t]) => `${(x + Math.cos(t) * o).toFixed(1)} ${(y + Math.sin(t) * o).toFixed(1)}`).join('L'); const ties = pts.filter((_, i) => i % 2 === 1).map(([x, y, t]) => `M${(x - Math.cos(t) * 5).toFixed(1)} ${(y - Math.sin(t) * 5).toFixed(1)}L${(x + Math.cos(t) * 5).toFixed(1)} ${(y + Math.sin(t) * 5).toFixed(1)}`).join('');
  return `<svg viewBox="0 0 34 34" fill="none"><path d="${ties}" stroke="#a9bfb2" stroke-width="1.500"/><path d="${side(-2.8)}${side(2.8)}" stroke="#f3ead6" stroke-width="1.700" stroke-linecap="round"/></svg>`;
}
// How the line runs: on the ground, up on legs, or down in a tunnel. The same three buttons on every map.
const WAY = {
  fit: ['Ground', 'M3 20h28M6 20l2-5M12 20l1-5M18 20v-5M23 20l-1-5M28 20l-2-5M5 15h24', 'Follow the land (G)'],
  over: ['Elevated', 'M3 11h28M8 11v15M17 11v15M26 11v15M3 26h28', 'Climb up and run on legs above the street (V)'],
  under: ['Tunnel', 'M3 26V17a14 13 0 0 1 28 0v9M10 26v-7a7 7 0 0 1 14 0v7M3 26h28', 'Start a tunnel: go down, and run below ground and under rivers (T)'],
};
export const waysBar = () => `<div id="ways" class="plate" role="group" aria-label="How the line runs">${Object.entries(WAY).map(([k, [n, d, t]]) => `<button class="btn" data-g="${k}" title="${t}"><svg viewBox="0 0 34 30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg><span>${n}</span></button>`).join('')}</div>`;
export const speedBar = () => '<span id="speed" class="plate" role="group" aria-label="Speed"><button class="btn" id="slow" aria-label="Slower" title="Slower">−</button><output id="spd" class="num">1×</output><button class="btn" id="fast" aria-label="Faster" title="Faster">+</button></span>';
