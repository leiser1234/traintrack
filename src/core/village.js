// Santa's village at the top of The Road North, laid out like a snowflake: a six-sided square round the station, four avenues of
// houses with a landmark at the end of each, and two ring lanes. u runs along the track, v across it. Every building is solid ground for track.
const T = Math.PI / 180;
export const SQUARE_R = 156, LANE = 7, ARMS = [60, 120, 240, 300], RINGS = [304, 420];
export function village(s) {
  const c = Math.cos(s.th), n = Math.sin(s.th), out = [], add = (kind, name, u, v, hx, hz, h, turn = 0) => out.push({ id: `np${out.length}`, np: kind, name, u, v, turn, x: s.x + u * c - v * n, z: s.z + u * n + v * c, th: s.th + turn, hx, hz, h });
  add('tree', 'The Great Tree', 0, -98, 27, 27, 112); add('workshop', 'Toy Workshop', 0, 106, 50, 21, 30);
  add('home', "Santa's House", 0, 302, 20, 15, 22, Math.PI); add('gifts', 'Gift Hall', 0, -300, 34, 20, 24);
  add('hangar', 'Sleigh Hangar', 345, 170, 30, 17, 20, 0); add('mill', 'Ribbon Mill', -325, 165, 20, 16, 32, 0); add('chapel', 'Bell Hall', -325, -165, 24, 13, 34, 0); add('lodge', 'Snow Lodge', 325, -165, 28, 15, 20, 0);
  const end = [['post', 'Letter Office', 19, 15, 44], ['barn', 'Reindeer Barn', 27, 27, 22], ['cocoa', 'Cocoa House', 21, 17, 24], ['dome', 'Star Watch', 20, 20, 36]], near = (r, q) => RINGS.some(R => Math.abs(r - R) < q);
  const house = (u, v, turn, i) => { const w = 7 + i % 3; if (Math.abs(v) < 48 + Math.max(0, Math.abs(u) - 230) * .5 || out.some(o => Math.hypot(o.u - u, o.v - v) < (o.np === 'house' ? 17 : Math.max(o.hx, o.hz) + 15))) return; add('house', null, u, v, w, 6.4, 12 + i % 5, turn); };
  ARMS.forEach((a, i) => { const A = a * T, C = Math.cos(A), S = Math.sin(A), [k, name, hx, hz, h] = end[i]; add(k, name, C * 486, S * 486, hx, hz, h, A + Math.PI / 2); for (let r = 194, j = 0; r < 445; r += 23, j++) for (const e of [1, -1]) if (!near(r, 17)) house(C * r - S * 23 * e, S * r + C * 23 * e, A + (e > 0 ? 0 : Math.PI), j * 5 + i * 3 + e + 1); });
  RINGS.forEach((R, q) => { for (let i = 0; i < 6; i++) { const m = (i * 60 + 30) * T, C = Math.cos(m), S = Math.sin(m), ap = R * Math.cos(30 * T); for (let t = -R / 2 + 34, j = 0; t < R / 2 - 30; t += 24, j++) for (const e of [1, -1]) { const d = ap + e * 21; let bad = false; for (const a of ARMS) { const x = C * d - S * t, y = S * d + C * t, along = x * Math.cos(a * T) + y * Math.sin(a * T); if (along > 0 && Math.abs(y * Math.cos(a * T) - x * Math.sin(a * T)) < 34) bad = true; } if (!bad && (q === 0 || e > 0 || j % 2)) house(C * d - S * t, S * d + C * t, m + Math.PI / 2, j * 3 + i + e + q + 1); } } });
  return out;
}
