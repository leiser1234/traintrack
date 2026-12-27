// The only place that touches storage. On Android swap `store` for native preferences.
const KEY = 'traintracks.v1';
const store = { read() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { /* private mode: play on without saving */ } } };
export const DEFAULTS = {
  freight: { engine: 'consolidation', livery: 'black', cars: ['hopper', 'hopper', 'boxcar', 'logs', 'tank', 'hopper', 'boxcar', 'hopper', 'tank'] },
  coach: { engine: 'pacific', livery: 'green', cars: Array(6).fill('coach') }, speed: { livery: 'arctic', mids: 4 },
};
export class Save {
  constructor() { this.d = { stars: {}, tracks: {}, consist: {}, budgets: {}, seen: {}, sound: true, seeds: {}, ...store.read() }; }
  put() { store.write(this.d); }
  consist(type) { return this.d.consist[type] ||= structuredClone(DEFAULTS[type]); }
}
