// The only place that touches storage. On Android swap `store` for native preferences.
const KEY = 'traintracks.v1';
const SLOTS = 'traintracks.saves';
const store = {
  read(k = KEY) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } },
  write(o, k = KEY) { try { localStorage.setItem(k, JSON.stringify(o)); return true; } catch { return false; /* private mode or full: play on without saving */ } },
};
const modern = (old) => {                                // bring progress from an older version up to date
  if (!old.v || old.v < 2) { delete old.stars; delete old.tracks; delete old.budgets; delete old.seeds; old.v = 2; }   // the maps changed size in version 0.2
  if (old.v === 2) { for (const k of ['tracks', 'stars', 'budgets']) for (const id in old[k] || {}) if (id.startsWith('city-')) delete old[k][id]; old.v = 3; }      // 0.4: city lines must run above or below the street
  if (old.v === 3) { for (const k of ['tracks', 'stars', 'budgets']) for (const id in old[k] || {}) if (id.startsWith('city-')) delete old[k][id]; if (old.net) old.net = { ...old.net, track: null, stars: [] }; old.v = 4; }      // 0.5: Harbor City and New York have new streets, and some stations moved. Opened stages stay open.
  if (old.v === 4) { if (old.net) old.net = { ...old.net, track: null, stars: [], last: null, stage: 0, open: Math.min(3, old.net.open || 0) }; if (old.seen) for (const k of ['na', 'nb', 'nc', 'nj']) delete old.seen[k]; old.v = 5; }      // 0.6: New York is five times as large, so its old lines no longer lie anywhere sensible
  return { stars: {}, tracks: {}, consist: {}, budgets: {}, seen: {}, sound: true, seeds: {}, zoom: { pinch: 1, wheel: 1 }, ...old };
};
export const DEFAULTS = {
  freight: { engine: 'consolidation', livery: 'black', cars: ['hopper', 'hopper', 'boxcar', 'logs', 'tank', 'hopper', 'boxcar', 'hopper', 'tank'] },
  diesel: { engine: 'diesel', livery: 'orange', cars: Array(12).fill('container') },
  coach: { engine: 'pacific', livery: 'green', cars: Array(6).fill('coach') }, speed: { livery: 'arctic', mids: 4 }, local: { livery: 'red', cars: 4 },
};
export class Save {
  constructor() { this.d = modern(store.read()); }
  put() { store.write(this.d); }
  consist(type) { return this.d.consist[type] ||= structuredClone(DEFAULTS[type]); }
  // ---- saved games: named copies of everything, kept beside the one that saves itself ----
  slots() { return Object.entries(store.read(SLOTS)).map(([id, q]) => ({ id, name: q.name, at: q.at, note: summary(q.d) })).sort((a, b) => b.at - a.at); }
  keepAs(name, id = `s${Date.now()}`) { const all = store.read(SLOTS); all[id] = { name: name.trim().slice(0, 40) || 'Saved game', at: Date.now(), d: this.d }; return store.write(all, SLOTS); }
  load(id) { const q = store.read(SLOTS)[id]; if (!q) return false; if (id !== 'auto') this.keepAs('Before the last load', 'auto'); this.d = modern(structuredClone(q.d)); this.put(); return true; }
  drop(id) { const all = store.read(SLOTS); delete all[id]; store.write(all, SLOTS); }
  toText() { return JSON.stringify({ game: 'TrainTracks', at: Date.now(), d: this.d }); }
  fromText(t) { let o; try { o = JSON.parse(t); } catch { return false; } if (o?.game !== 'TrainTracks' || !o.d || typeof o.d !== 'object' || Array.isArray(o.d)) return false; this.keepAs('Before the last load', 'auto'); this.d = modern(o.d); this.put(); return true; }
}
const summary = (d) => { const st = Object.values(d.stars || {}).reduce((a, b) => a + b, 0) + (d.net?.stars || []).reduce((a, b) => a + (b || 0), 0), n = d.net?.track?.lines?.length || 0, o = d.open?.track?.lines?.length || 0, t = Object.values(d.tracks || {}).filter(q => Array.isArray(q) ? q.length : q).length; return [`${st} star${st === 1 ? '' : 's'}`, t ? `${t} contract line${t === 1 ? '' : 's'}` : '', n ? `New York: ${n} line${n === 1 ? '' : 's'}` : '', o ? `Open Country: ${o} line${o === 1 ? '' : 's'}` : ''].filter(Boolean).join(', '); };
