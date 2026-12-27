import * as THREE from 'three';
import { PIECES, ENVS, SCALE, BUILD, WORLD, TRAINS, ENGINES, CARS, FREIGHT_CARS } from './core/config.js';
import { Terrain } from './core/terrain.js'; import { Track, Path, BRIDGE, TUNNEL } from './core/track.js'; import { Run, specOf, estimate, maxLoad, curveSpeed } from './core/physics.js';
import { survey } from './core/planner.js'; import { Save, DEFAULTS } from './core/save.js'; import { randomSeed, terms, jobFor, surveyRules, headline, score, mmss } from './core/goals.js';
import { World } from './render/world.js'; import { Rig } from './render/rig.js'; import { TrainModel } from './render/train.js'; import { Workshop } from './render/workshop.js'; import { Smoke } from './render/smoke.js'; import { LIVERIES } from './render/steam.js'; import { SPEED_LIVERIES } from './render/speed.js';
import { $, el, stars, ICON, pieceIcon } from './ui/dom.js'; import { drawProfile } from './ui/profile.js'; import { Sound } from './ui/sound.js';

const km = (u) => (u / 100).toFixed(u < 1000 ? 2 : 1), money = (m) => `$${m >= 100 ? Math.round(m) : m.toFixed(1)}M`, wait = () => new Promise(r => setTimeout(r, 0));
const still = new URLSearchParams(location.search).has('still');

class Game {
  constructor() {
    this.save = new Save(); this.snd = new Sound(this.save.d.sound); const cv = this.cv = $('#c'), r = this.r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: still });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .95;
    this.cam = new THREE.PerspectiveCamera(42, 1, 1, 9000); this.rig = new Rig(this.cam); this.ui = $('#ui'); this.mode = 'menu'; this.env = 'valley'; this.time = 0; this.grade = 'fit';
    addEventListener('resize', () => this.size()); this.size(); this.input(); let last = 0; const loop = (t) => { requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000); last = t; if (document.hidden) return; this.frame(dt); this.pace(dt); }; this.dpr = 2; if (!still) requestAnimationFrame(loop);
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.snd.hum(0); });
  }
  async start() { await Promise.all([600, 700].map(w => document.fonts.load(`${w} 40px "Barlow Condensed"`).catch(() => 0))); await this.menu(); }
  size() { const w = innerWidth, h = innerHeight; this.r.setPixelRatio(Math.min(devicePixelRatio || 1, this.dpr || 2)); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w < h ? 58 : 42; this.cam.updateProjectionMatrix(); if (this.shop) { this.shop.cam.aspect = w / h; this.shop.cam.fov = w < h ? 56 : 38; this.shop.cam.updateProjectionMatrix(); } if (this.track && this.mode === 'build') this.refresh(); }
  // if the device cannot keep up, draw fewer pixels before anything else
  pace(dt) { if (this.mode === 'menu') return; this.pn = (this.pn || 0) + 1; this.ps = (this.ps || 0) + dt; if (this.pn < 90) return; const avg = this.ps / this.pn; this.pn = this.ps = 0; if (avg > .027 && this.dpr > 1) { this.dpr = Math.max(1, this.dpr - .35); this.r.setPixelRatio(Math.min(devicePixelRatio || 1, this.dpr)); this.r.setSize(innerWidth, innerHeight, false); } }
  busy(t) { const b = $('#busy'); b.hidden = !t; if (t) b.textContent = t; }

  // ---------------------------------------------------------------- menu
  async menu() {
    this.stopRun(); this.mode = 'menu'; const env = this.env, seed = this.save.d.seeds[env] || ENVS[env].seed; await this.load(env, seed, 'steam'); const T = this.terrain; this.world.showFan([]); this.world.flag.visible = false; const E = ENVS[env];
    this.ui.replaceChildren(el(`<section id="menu"><div class="panel"><h1>TrainTracks</h1><p class="lead">Lay a line across the land, build the train, then find out if it makes it.</p>
      <div class="tabs">${Object.keys(ENVS).map(k => `<button class="btn ${k === env ? 'on' : ''}" data-env="${k}">${ENVS[k].name}<small>${ENVS[k].level}</small></button>`).join('')}</div>
      <p class="lead" style="max-width:none">${E.blurb} ${E.from} to ${E.to}.</p>
      <div class="jobs">${['freight', 'coach', 'speed'].map(t => { const j = jobFor(env, t, seed); return `<button class="job" data-type="${t}"><b>${j.title}</b><span>${this.brief({ ...j, ...(j.budget ? null : this.save.d.budgets[j.id]) })}</span>${stars(this.save.d.stars[j.id] || 0)}</button>`; }).join('')}</div>
      <div class="row"><span class="num" style="color:var(--soft)">Map ${seed}${seed === ENVS[env].seed ? ', the original' : ''}</span><span class="sp"></span>${seed !== ENVS[env].seed ? '<button class="btn" id="orig">Original map</button>' : ''}<button class="btn" id="fresh">New random map</button></div>
      <div class="row"><button class="btn" id="toshop">Train workshop</button><button class="btn sq" id="snd" aria-label="Sound on or off">${this.save.d.sound ? ICON.sound : ICON.mute}</button></div></div></section>`));
    const m = $('#menu'); m.onclick = (e) => { this.snd.wake(); const b = e.target.closest('button'); if (!b) return; if (b.dataset.env) { this.env = b.dataset.env; this.menu(); } else if (b.dataset.type) this.play(jobFor(env, b.dataset.type, seed)); };
    $('#fresh').onclick = (e) => { e.stopPropagation(); this.save.d.seeds[env] = randomSeed(env, seed); this.save.put(); this.menu(); }; if ($('#orig')) $('#orig').onclick = (e) => { e.stopPropagation(); delete this.save.d.seeds[env]; this.save.put(); this.menu(); };
    $('#toshop').onclick = (e) => { e.stopPropagation(); this.openShop('freight', () => this.menu()); }; this.soundBtn();
    this.rig.floor = (x, z) => this.terrain.at(x, z); this.rig.go({ t: new THREE.Vector3(T.W * (env === 'city' ? .72 : .4), 20, T.D / 2), yaw: -1.2, pitch: innerWidth < innerHeight ? .62 : .5, dist: innerWidth < innerHeight ? 520 : 760 }, true);
  }
  soundBtn() { const b = $('#snd'); if (b) b.onclick = (e) => { e.stopPropagation(); this.save.d.sound = !this.save.d.sound; this.save.put(); this.snd.set(this.save.d.sound); b.innerHTML = this.save.d.sound ? ICON.sound : ICON.mute; }; }
  brief(j) { return j.type === 'freight' ? `Haul ${j.goal.tons} t of freight. Keep the hills gentle.` : j.type === 'coach' ? `Carry ${j.goal.pax} passengers by steam in ${mmss(j.goal.time)}.` : `End to end by high-speed train in ${mmss(j.goal.time)}.`; }
  async load(env, seed, trainId) {
    const key = `${env}${seed}${trainId === 'speed'}`; if (this.key === key) { this.track = new Track(this.terrain, trainId); this.world.setTrack(this.track); return; }
    this.busy('Raising the hills'); await wait(); await wait(); if (this.world) this.world.dispose(); this.terrain = new Terrain(env, seed); this.world = new World(this.r, this.terrain, trainId); this.key = key; this.track = new Track(this.terrain, trainId); this.world.setTrack(this.track); this.busy();
  }

  // ---------------------------------------------------------------- build
  async play(job) {
    this.job = job; await this.load(job.env, job.seed, job.train); if (!job.budget) await this.budget(job); this.track.restore(this.save.d.tracks[job.id] || []); this.hist = []; this.jk = null; this.world.setTrack(this.track); this.grade = 'fit'; this.soft = job.type === 'freight' ? surveyRules(job)[0].maxUp - .1 : job.type === 'coach' ? 1.8 : 2.4; this.build(true);
  }
  async budget(job) {
    const s = this.save.d.budgets; if (!s[job.id]?.goal) { this.busy('Surveying the route'); await wait(); let r = null; for (const o of surveyRules(job)) { r = await this.think(survey(this.terrain, job.train, o)); if (r) break; } s[job.id] = r ? terms(job, this.terrain, r) : { budget: 300 * TRAINS[job.train].costMul, goal: { ...job.goal, ...(job.type === 'freight' ? {} : { time: 1800 }) } }; this.save.put(); this.busy(); } Object.assign(job, s[job.id]);
  }
  async think(it) { let r, t = performance.now(); do { r = it.next(); if (performance.now() - t > 30) { await wait(); t = performance.now(); } } while (!r.done); return r.value; }
  get consist() { return this.save.consist(this.job.type); }
  build(snap) {
    this.lock = null;
    this.stopRun(); this.mode = 'build'; const j = this.job, E = ENVS[j.env];
    const B = (id) => { const p = PIECES.find(q => q.id === id); return `<button class="pc" data-p="${id}" aria-label="${p.name}${p.dir ? (p.dir < 0 ? ' left' : ' right') : ''}" title="${p.name}${p.R ? `, radius ${p.R / 100} km` : `, ${p.len / 100} km`}">${pieceIcon(p)}<span>${p.kind === 'curve' ? p.name.split(' ')[0] : p.name.split(' ')[0]}</span></button>`; };
    this.ui.replaceChildren(el(`<section id="build"><div id="bar"><button class="btn sq" id="back" aria-label="Back to contracts">${ICON.home}</button><div id="who" class="plate"><b>${j.title}</b><span>${E.from} to ${E.to}</span></div>
      <div class="meter plate" id="mg"></div><div class="meter plate" id="mb"></div><div id="stats" class="plate num"></div></div>
      <div id="coach" hidden></div><div id="tag" class="plate" hidden></div>
      <div id="prof" class="plate"><canvas aria-label="Side view of the line"></canvas></div>
      <div id="side"><button class="btn sq" id="hint" aria-label="Ask the surveyor for a hint" title="Ask the surveyor">${ICON.hint}</button><button class="btn sq" id="over" aria-label="See the whole map" title="Whole map (O)">${ICON.map}</button><button class="btn sq" id="find" aria-label="Go to the end of the track" title="End of track (F)">${ICON.eye}</button></div>
      <div id="tray"><button class="btn sq plate" id="undo" style="height:auto" aria-label="Lift the last piece" title="Lift the last piece (Z)">${ICON.undo}</button>
        <div id="pcs" class="plate">${['tl', 'ml', 'bl'].map(B).join('')}<i class="gap"></i>${['s', 'm', 'l'].map(B).join('')}<i class="gap"></i>${['br', 'mr', 'tr'].map(B).join('')}</div>
        <div id="grade" class="plate"><button class="btn" data-g="-1" aria-label="Slope down more" title="Slope down (Down arrow)">▼</button><div class="val num"></div><button class="btn" data-g="1" aria-label="Slope up more" title="Slope up (Up arrow)">▲</button><button class="btn" data-g="fit" title="Follow the land (G)">Fit</button><button class="btn" data-g="level" title="Hold level: bridges dips, tunnels hills (B)">Level</button></div>
        <button class="btn go" id="lay">Lay</button></div>
      <div id="jt" hidden><div class="plate"><button class="btn" data-j="prev" aria-label="Previous joint">◀</button><div class="val num" id="jn"></div><button class="btn" data-j="next" aria-label="Next joint">▶</button></div>
        <div class="plate"><button class="btn" data-j="down" aria-label="Lower this joint">▼</button><div class="val num" id="jh"></div><button class="btn" data-j="up" aria-label="Raise this joint">▲</button><button class="btn" data-j="even" title="Same slope on both sides (E)">Even out</button></div>
        <div class="plate"><button class="btn sq" data-j="undo" aria-label="Undo">${ICON.undo}</button><button class="btn" data-j="lift" title="Lift all the track after this joint">Lift from here</button></div><button class="btn go" data-j="done">Done</button></div></section>`));
    this.jk = null; this.bindJoints();
    $('#back').onclick = () => this.menu(); $('#undo').onclick = () => this.undo(); $('#lay').onclick = () => this.lay(); $('#find').onclick = () => this.toHead(); $('#over').onclick = () => this.overview(); $('#hint').onclick = () => this.hint();
    $('#pcs').onclick = (e) => { const b = e.target.closest('.pc'); if (b && !b.disabled) { const id = b.dataset.p; if (this.sel && this.sel.id === id && this.touch) return this.lay(); this.pick(this.items.find(i => i.id === id)); this.snd.wake(); } };
    $('#grade').onclick = (e) => { const g = e.target.closest('button')?.dataset.g; if (g) this.setGrade(g); }; this.rig.floor = (x, z) => this.terrain.at(x, z); this.rig.min = 40; this.rig.max = 5000; this.want = 'l'; this.refresh(); this.toHead(snap); this.teach();
  }
  // ---------------------------------------------------------------- changing joints already laid
  bindJoints() {
    const act = { prev: () => this.stepJoint(-1), next: () => this.stepJoint(1), up: () => this.nudge(1), down: () => this.nudge(-1), even: () => this.evenOut(), undo: () => this.undo(), lift: () => this.liftFrom(), done: () => this.selectJoint(null) }, box = $('#jt'); let rep = 0;
    const stop = () => { clearTimeout(rep); clearInterval(rep); rep = 0; };
    box.onclick = (e) => { const k = e.target.closest('button')?.dataset.j; if (!k || ((k === 'up' || k === 'down') && e.detail)) return; act[k](); };
    box.onpointerdown = (e) => { const k = e.target.closest('button')?.dataset.j; if (k !== 'up' && k !== 'down') return; act[k](); stop(); rep = setTimeout(() => { rep = setInterval(act[k], 80); }, 380); };      // hold to keep moving
    box.onpointerup = box.onpointerleave = box.onpointercancel = stop;
    // the side view: touch a joint to pick it, drag it up or down to change its height
    const cv = $('#prof canvas'); let drag = null;
    cv.onpointerdown = (e) => {
      if (!this.pmap || !this.pmap.joints.length) return; const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let b = null, bd = 34; for (const j of this.pmap.joints) { const d = Math.abs(j.x - x) + Math.abs(j.y - y) * .15; if (d < bd) { bd = d; b = j; } } if (!b) return;
      const fresh = this.jk === null; this.selectJoint(b.k, true); cv.setPointerCapture(e.pointerId); drag = { y0: e.clientY, h0: this.track.pieces[b.k].end.y, map: null, live: false, fresh };
    };
    cv.onpointermove = (e) => { if (!drag) return; const dy = drag.y0 - e.clientY; if (!drag.live && Math.abs(dy) < 5) return; if (!drag.live) { drag.live = true; drag.map = { ...this.pmap }; this.lock = drag.map; drag.y0 = e.clientY; return; } this.dragTo = drag.h0 + Math.round((drag.y0 - e.clientY) * drag.map.unitsPerPx * 2) / 2; if (!this.dragQ) { this.dragQ = 1; const go = () => { this.dragQ = 0; this.moveJoint(this.dragTo, true); }; still ? go() : requestAnimationFrame(go); } };
    cv.onpointerup = cv.onpointercancel = () => { if (drag?.live) { this.lock = null; this.settle(0); } drag = null; };
  }
  get lastJoint() { const n = this.track.pieces.length; return this.track.done ? n - 2 : n - 1; }
  selectJoint(k, look) {
    if (k !== null && (k < 0 || k > this.lastJoint)) return; const was = this.jk; this.jk = k; if (k === was) return; this.fresh = true; const on = k !== null; $('#tray').hidden = on; $('#jt').hidden = !on; $('#prof').classList.toggle('big', on); $('#build').classList.toggle('editing', on);
    if (on) { const j = this.track.pieces[k].end; this.save.d.seen.j = 1; this.j0 = { y: j.y, cost: this.track.totals().cost, v: headline(this.job, this.track, this.consist).v }; this.snd.tick(); if (look) this.rig.go({ t: new THREE.Vector3(j.x, j.y, j.z), dist: Math.min(this.rig.g.dist, 260) }); } else this.settle(0);
    this.refresh(); this.teach();
  }
  stepJoint(d) { if (this.jk === null) return; this.selectJoint(Math.max(0, Math.min(this.lastJoint, this.jk + d)), true); }
  snap() { (this.hist ||= []).push(this.track.pieces.slice()); if (this.hist.length > 80) this.hist.shift(); }
  nudge(d) { if (this.jk !== null) this.moveJoint(this.track.pieces[this.jk].end.y + d * .5); }
  evenOut() { if (this.jk === null) return; if (this.jk === this.track.pieces.length - 1) return this.say('This is the end of the line, so there is only one slope here.', 3500); this.moveJoint(this.track.evenHeight(this.jk)); }
  moveJoint(y, live) {
    if (this.jk === null) return; const T = this.track, before = T.pieces.slice(), r = T.setJoint(this.jk, y); if (r.moved) { if (this.fresh) { (this.hist ||= []).push(before); this.fresh = false; } this.snd.tick(); } if (r.why && !live) { this.snd.no(); this.say(r.why + '.', 3500); } if (!r.moved) return; if (!r.why) this.say(''); this.refresh(); if (!live) this.settle(160);
  }
  settle(ms) { clearTimeout(this.settleT); const go = () => { this.world.setTrack(this.track); this.keep(); if (this.jk !== null) this.world.showJoint(this.track, this.jk); }; ms && !still ? (this.settleT = setTimeout(() => { if (this.mode === 'build') go(); }, ms)) : go(); }     // rebuild the 3D line once the finger rests
  liftFrom() { const k = this.jk; if (k === null || k >= this.track.pieces.length - 1) return this.selectJoint(null); this.snap(); this.track.pieces = this.track.pieces.slice(0, k + 1); this.snd.lift(); this.world.setTrack(this.track); this.keep(); this.jk = -1; this.selectJoint(null); this.toHead(); }
  paintJoint() {
    const k = this.jk, T = this.track, p = T.pieces[k], n = T.pieces[k + 1], j = p.end, q = this.j0, t = T.totals(), up = (g) => `${g > .04 ? '+' : ''}${g.toFixed(1)}%`, dh = (j.y - q.y) * SCALE.V, gap = (j.y - p.samples[p.samples.length - 1].gy) * SCALE.V;
    $('#jn').innerHTML = `<b>Joint ${k + 1}</b><span>of ${this.lastJoint + 1}</span>`; $('#jh').innerHTML = `<b>${Math.abs(dh) < .5 ? 'As laid' : `${dh > 0 ? '+' : '−'}${Math.abs(dh).toFixed(0)} m`}</b><span>${Math.abs(gap) < 3 ? 'at ground level' : `${Math.abs(gap).toFixed(0)} m ${gap > 0 ? 'above' : 'below'} ground`}</span>`;
    const dc = t.cost - q.cost, f = this.job.type === 'freight', a = this.now.v, dv = a - q.v, better = f ? dv > 0 : dv < 0, e = $('#tag'), line = []; if (Math.abs(dc) > .05) line.push(`<em class="${dc < 0 ? 'g' : 'w'}">${dc < 0 ? 'Saves' : 'Costs'} ${money(Math.abs(dc))}${dc < 0 ? '' : ' more'}</em>`); if (Math.abs(dv) > (f ? 4 : .9) && isFinite(dv)) line.push(`<em class="${better ? 'g' : 'w'}">${f ? `Safe load ${dv > 0 ? 'up' : 'down'} ${Math.round(Math.abs(dv))} t` : `${Math.round(Math.abs(dv))} s ${dv < 0 ? 'faster' : 'slower'}`}</em>`);
    e.innerHTML = `<b class="num">${up(p.G)} in${n ? `, ${up(n.G)} out` : ''}</b>${line.join('')}`; e.hidden = false; this.placeTag();
  }
  toHead(snap) { const h = this.track.head, d = 62; const L = this.track.done; this.rig.go({ t: new THREE.Vector3(h.x + Math.cos(h.th) * d, h.y, h.z + Math.sin(h.th) * d), yaw: h.th, pitch: .72, dist: L ? 320 : innerWidth < innerHeight ? 300 : innerHeight < 560 ? 262 : 225 }, snap); }
  overview() { const T = this.terrain, a = innerWidth / innerHeight; this.rig.go({ t: new THREE.Vector3(T.W / 2, 10, T.D / 2 + 20), yaw: -Math.PI / 2, pitch: 1.05, dist: Math.max(1250, T.W * (a < 1 ? 1.25 : 1.28 / Math.max(1.35, a))) }); }
  setGrade(g) {
    const step = BUILD.GRADE_STEP, max = this.track.train.maxGrade, cur = this.sel ? this.sel.p.G : 0; if (g === 'fit') this.grade = 'fit'; else if (g === 'level') this.grade = 0; else { const d = +g, n = this.grade === 'fit' ? (d > 0 ? Math.floor(cur / step + 1e-6) + 1 : Math.ceil(cur / step - 1e-6) - 1) * step : this.grade + d * step; if (Math.abs(n) > max + 1e-6) this.snd.no(); this.grade = Math.max(-max, Math.min(max, n)); }
    this.snd.tick(); this.refresh();
  }
  // work out every piece that could go next, and how each one would change the goal
  refresh() {
    const T = this.track, j = this.job; if (this.mode !== 'build') return; this.now = headline(j, T, this.consist); if (this.jk !== null) { this.items = []; this.sel = null; this.world.showJoint(T, this.jk); this.paint(); this.paintJoint(); return; } const items = this.items = [], spent = T.totals().cost;
    if (!T.done) {
      const c = T.connect(); this.join = c; if (c && !c.why) items.push({ id: 'join', p: c }); for (const p of T.fan(this.grade, this.soft)) if (!p.blocked) items.push({ id: p.def.id, p }); this.blocked = Object.fromEntries(T.fan(this.grade, this.soft).filter(p => p.blocked).map(p => [p.def.id, p.blocked]));
      for (const i of items) { i.h = headline(j, T, this.consist, i.p); const a = this.now.v, b = i.h.v, worse = i.h.up ? b < a * .97 : b > a * 1.02; const e = i.p.end, B = T.terrain.B, far = i.id === 'join' ? 0 : Math.hypot(B.x - e.x, B.z - e.z); i.over = spent + i.p.cost + far * .042 * T.train.costMul > j.budget && i.p.cost > i.p.len * .06 * T.train.costMul;
        i.level = i.id === 'join' && i.h.ok ? 'join' : i.over || (!i.h.ok && (this.now.ok || worse)) ? 'warn' : j.type === 'speed' && i.p.minR < 300 ? 'warn' : 'ok'; }
    }
    const join = items.find(i => i.id === 'join'); this.sel = (join && this.want !== 'x' ? join : null) || items.find(i => i.id === this.want) || items.find(i => i.id === 'm') || items[0] || null; this.world.showFan(items, this.sel); this.paint();
  }
  pick(i, quiet) { if (!i || i === this.sel) return; this.sel = i; this.want = i.id; this.world.showFan(this.items, i); if (!quiet) this.snd.tick(); this.paint(); }
  paint() {
    const T = this.track, j = this.job, t = T.totals(), s = this.sel, h = s ? s.h : this.now, g = $('#mg'), b = $('#mb'); if (!g) return; const done = T.done;
    if (j.type === 'freight') { const mx = Math.max(j.goal.tons * 1.6, 840); g.innerHTML = `<div class="t"><span>Heaviest safe load</span><span>goal ${j.goal.tons} t</span></div><div class="v num ${this.now.ok ? 'ok' : 'bad'}">${Math.floor(this.now.v / 10) * 10} t</div><div class="track"><i style="width:${Math.min(100, this.now.v / mx * 100)}%;${this.now.ok ? '' : 'background:var(--warn)'}"></i><u style="left:${j.goal.tons / mx * 100}%"></u></div>`; }
    else { const mx = j.goal.time * 1.5; g.innerHTML = `<div class="t"><span>${done ? 'Trip time' : 'Trip time at best'}</span><span>goal ${mmss(j.goal.time)}</span></div><div class="v num ${this.now.ok ? 'ok' : 'bad'}">${mmss(this.now.v)}</div><div class="track"><i style="width:${Math.min(100, this.now.v / mx * 100)}%;${this.now.ok ? '' : 'background:var(--warn)'}"></i><u style="left:${j.goal.time / mx * 100}%"></u></div>`; }
    b.innerHTML = `<div class="t"><span>Spent</span><span>budget ${money(j.budget)}</span></div><div class="v num ${t.cost <= j.budget ? '' : 'bad'}">${money(t.cost)}</div><div class="track"><i style="width:${Math.min(100, t.cost / j.budget * 100)}%;background:${t.cost <= j.budget ? 'var(--cream)' : 'var(--warn)'}"></i></div>`;
    const st = (n, v, x) => `<div class="${x || ''}"><span>${n}</span><b>${v}</b></div>`; $('#stats').innerHTML = st('Length', km(t.len) + ' km') + st('Total climb', Math.round(t.climb * SCALE.V) + ' m') + st('Steepest', t.steep.toFixed(1) + '%') + st('Tightest', isFinite(t.minR) ? (t.minR / 100).toFixed(1) + ' km' : 'straight') + st('Bridges', km(t.bridge) + ' km', 'x') + st('Tunnels', km(t.tunnel) + ' km', 'x') + (this.terrain.zone ? st('Cleared', t.razed, 'x') : '');
    for (const e of document.querySelectorAll('.pc')) { const i = this.items.find(q => q.id === e.dataset.p); e.disabled = !i; e.classList.toggle('on', !!i && i === s); e.classList.toggle('warn', !!i && i.level === 'warn'); }
    const G = s ? s.p.G : 0, v = $('#grade .val'); v.innerHTML = `<b>${G > .04 ? '+' : ''}${G.toFixed(1)}%</b><span>${this.grade === 'fit' ? 'fits the land' : Math.abs(G) < .04 ? 'level' : G > 0 ? 'climbing' : 'falling'}</span>`; $('[data-g=fit]').classList.toggle('on', this.grade === 'fit'); $('[data-g=level]').classList.toggle('on', this.grade === 0);
    const lay = $('#lay'); lay.disabled = !s && !done; lay.textContent = done ? 'Run train' : s?.id === 'join' ? 'Join' : 'Lay'; lay.className = `btn ${done || s?.id === 'join' ? 'gold' : 'go'}`; $('#undo').disabled = !T.pieces.length && !this.hist?.length; $('#pcs').style.visibility = $('#grade').style.visibility = done ? 'hidden' : ''; $('#hint').hidden = done; this.pmap = drawProfile($('#prof canvas'), T, { extra: s?.p, joints: true, sel: this.jk, weak: j.type === 'freight' && this.now.ruling > .4 ? this.now.at - WORLD.STUB : undefined, lock: this.lock }); if (this.jk === null) this.tag();
  }
  tag() {
    const e = $('#tag'), s = this.sel; if (!s) { e.hidden = true; return; } const p = s.p, w = []; if (p.bridge > 6) w.push(`${km(p.bridge)} km bridge`); if (p.tunnel > 6) w.push(`${km(p.tunnel)} km tunnel`); if (p.razed.length) w.push(`clears ${p.razed.length} building${p.razed.length > 1 ? 's' : ''}`); const kind = p.joins ? 'Join the station' : p.def.name, j = this.job, a = this.now, b = s.h; let d = '';
    if (j.type === 'freight') { const q = Math.floor(b.v / 10) * 10, z = Math.floor(a.v / 10) * 10; d = q < z ? `<em class="${b.ok ? 's' : 'w'}">Safe load falls to ${q} t</em>` : ''; } else { const q = b.v - a.v; d = q > 1 ? `<em class="${b.ok ? 's' : 'w'}">Adds ${Math.round(q)} s</em>` : ''; if (j.type === 'speed' && isFinite(p.minR)) d += `<em class="${p.minR < 300 ? 'w' : 's'}">${Math.min(320, Math.round(curveSpeed(p.minR) / 5) * 5)} km/h limit</em>`; }
    e.innerHTML = `<b>${kind}</b><em class="num">${p.G > .04 ? '+' : ''}${p.G.toFixed(1)}%  ·  ${money(p.cost)}</em>${s.over ? '<em class="w">Likely to break the budget</em>' : ''}${w.length ? `<em class="s">${w.join(', ')}</em>` : ''}${d}`; e.hidden = false; this.placeTag();
  }
  clear() { const c = $('#coach'), b = $('#bar'); return (c && !c.hidden ? c.getBoundingClientRect().bottom : b ? b.getBoundingClientRect().bottom : 60) + 8; }
  placeTag() { const e = $('#tag'), s = this.jk !== null ? this.track.pieces[this.jk]?.end : this.sel?.p.end; if (!e || !s || e.hidden) return; const v = new THREE.Vector3(s.x, s.y, s.z).project(this.cam), W = innerWidth, H = innerHeight; if (v.z > 1) { e.style.opacity = 0; return; } e.style.opacity = 1; const w = e.offsetWidth, h = e.offsetHeight; let x = (v.x + 1) / 2 * W + 26, y = (1 - v.y) / 2 * H - h - 14; if (x + w > W - 8) x -= w + 52; e.style.transform = `translate(${Math.round(Math.max(6, x))}px,${Math.round(Math.max(this.clear(), Math.min(H - h - 90, y)))}px)`; }
  lay() {
    if (this.mode !== 'build') return; if (this.track.done) return this.dispatch(); const s = this.sel; if (!s) return; this.snd.wake(); this.snap(); this.track.add(s.p); this.world.setTrack(this.track); this.keep(); if (s.p.joins) { this.snd.join(); this.want = 'l'; } else { this.snd.lay(); navigator.vibrate?.(12); } this.want = s.id === 'join' ? 'l' : s.id; this.refresh();
    const h = this.track.head, g = this.rig.g; this.rig.go({ t: new THREE.Vector3(h.x + Math.cos(h.th) * 62, h.y, h.z + Math.sin(h.th) * 62), yaw: g.yaw + Math.atan2(Math.sin(h.th - g.yaw), Math.cos(h.th - g.yaw)) * (g.pitch < 1 ? .6 : 0) }); this.teach();
    if (this.track.done) this.say('The line is joined up. Run the train when you are ready.');
  }
  undo() {
    if (this.mode !== 'build' || (!this.track.pieces.length && !this.hist?.length)) return; const b = this.hist?.pop(), edit = this.jk !== null; if (b) this.track.pieces = b; else this.track.undo(); if (edit) { this.fresh = true; if (this.jk > this.lastJoint) { this.jk = -1; this.selectJoint(null); } } this.snd.lift(); this.world.setTrack(this.track); this.keep(); this.refresh(); if (edit) return; const h = this.track.head; this.rig.go({ t: new THREE.Vector3(h.x + Math.cos(h.th) * 62, h.y, h.z + Math.sin(h.th) * 62) }); this.teach(); }
  keep() { this.save.d.tracks[this.job.id] = this.track.serialize(); this.save.put(); }
  async hint() {
    if (this.thinking || this.track.done) return; this.thinking = true; this.say('The surveyor is looking for a route', 9e4); const n = this.track.pieces.length; let r = null; for (const o of [...surveyRules(this.job), this.job.type === 'speed' ? {} : { maxUp: 4 }]) { r = await this.think(survey(this.terrain, this.job.train, { ...o, from: this.track.head, budgetNodes: 2500 })); if (r) break; } this.thinking = false; if (this.mode !== 'build' || n !== this.track.pieces.length) return this.say('');
    if (!r) return this.say('No good route from here. Lift a few pieces and try another way.', 5000); const p = r.pieces[0]; if (p.joins) { this.want = 'join'; this.refresh(); this.pick(this.items.find(i => i.id === 'join')); } else { this.grade = p.G; this.want = p.def.id; this.refresh(); this.pick(this.items.find(i => i.id === p.def.id)); } this.say(`Try this one. ${r.pieces.length} pieces would finish it for about ${money(r.cost)}.`, 6000);
  }
  say(t, ms = 5000) { const c = $('#coach'); if (!c) return; clearTimeout(this.sayT); c.hidden = !t; c.textContent = t || ''; if (t) this.sayT = setTimeout(() => { c.hidden = true; this.teach(); }, ms); }
  teach() {
    const s = this.save.d.seen, n = this.track.pieces.length, k = this.job.type; if (this.track.done) return; const tap = matchMedia('(pointer:coarse)').matches; const show = (id, t) => { if (s[id]) return false; if (this.lesson !== id) { this.lesson = id; } const c = $('#coach'); clearTimeout(this.sayT); c.hidden = false; c.textContent = t; return true; };
    if (n >= 1) s.a = 1; if (n >= 3) s.b = 1; if (n >= 6) s[k] = 1; this.save.put(); if (this.jk !== null) { $('#coach').hidden = true; return; } if (n === 0 && show('a', tap ? 'Tap a glowing end to try a piece. Tap it again to lay it.' : 'Point at a glowing end to try a piece. Click to lay it.')) return; if (n < 3 && show('b', (this.terrain.zone ? 'Climb over rooftops or tunnel under them. Clearing buildings costs extra, and towers cannot be moved.' : 'The track slopes to fit the land. Press Level to bridge a dip or tunnel through a hill.'))) return;
    if (n < 6 && show(k, k === 'freight' ? 'Every climb cuts what the engine can pull. Amber pieces put the goal or the budget at risk.' : k === 'speed' ? 'Broad curves keep the speed up. Medium curves force the train to slow down.' : 'Steep climbs slow the train and tight curves limit its speed.')) return; if (n >= 6 && show('j', 'Tap a white joint, on the line or in the side view, to change its height.')) return; const c = $('#coach'); if (c && !this.thinking) c.hidden = true;
  }

  // ---------------------------------------------------------------- send the train
  dispatch() {
    const j = this.job, c = this.consist, path = new Path(this.track); this.ui.querySelector('.veil')?.remove();
    if (j.type === 'coach') { const need = Math.ceil(j.goal.pax / 60), late = () => estimate(this.track, specOf('steam', c)).time > j.goal.time; while (c.cars.length < need) c.cars.push('coach'); while (c.cars.length > need && late()) c.cars.pop(); }
    if (j.train === 'steam') while (c.cars.length > 1 && estimate(this.track, specOf('steam', c)).state !== 'arrived') c.cars.pop();   // open with a train that can make it
    const v = el('<div class="veil"><div class="card" role="dialog" aria-label="Send the train"></div></div>'), card = v.firstChild; this.ui.append(v);
    const draw = () => {
      const sp = specOf(j.train, c), e = estimate(this.track, sp), f = j.type === 'freight', safe = j.train === 'steam' ? maxLoad(path, c.engine) : null; let risk = ['', 'This train can restart anywhere on the line.'];
      if (e.state !== 'arrived') risk = ['bad', `Too heavy. It will stall on the ${safe ? safe.ruling.toFixed(1) + '% ' : ''}climb.`]; else if (safe && sp.mass - ENGINES[c.engine].mass > (safe.tons * 80 / 60) * 1.01) risk = ['warn', 'Heavier than the safe load. It needs a run at the hill to get over.'];
      const good = e.state !== 'arrived' ? false : f ? sp.load >= j.goal.tons : j.type === 'coach' ? sp.pax >= j.goal.pax && e.time <= j.goal.time : e.time <= j.goal.time, cost = this.track.totals().cost;
      card.innerHTML = `<h2>${f ? 'How much will you haul?' : j.type === 'coach' ? 'How many coaches?' : 'Ready to depart'}</h2><div class="step"><button class="btn sq" id="less" aria-label="One fewer">−</button><output class="num">${f ? sp.load + ' t' : sp.pax}</output><button class="btn sq" id="more" aria-label="One more">+</button><span style="color:var(--soft)">${j.train === 'steam' ? `${c.cars.length} ${f ? 'cars' : 'coaches'} behind the ${ENGINES[c.engine].name}` : `seats in ${c.mids + 2} cars`}</span></div>
        <div class="risk ${risk[0]}">${risk[1]}</div><dl class="facts num"><dt>${f ? `Goal: haul ${j.goal.tons} t` : j.type === 'coach' ? `Goal: ${j.goal.pax} passengers in ${mmss(j.goal.time)}` : `Goal: arrive in ${mmss(j.goal.time)}`}</dt><dd class="${good ? 'ok' : 'bad'}">${good ? 'On target' : 'Not yet'}</dd><dt>Expected trip</dt><dd>${mmss(e.time)}</dd><dt>Line cost, budget ${money(j.budget)}</dt><dd class="${cost <= j.budget ? 'ok' : 'bad'}">${money(cost)}</dd></dl>
        <div class="row"><button class="btn" id="fix">Back to track</button><button class="btn" id="ws">Workshop</button><span class="sp"></span><button class="btn gold" id="send">Depart</button></div>`;
      const ch = (d) => { if (j.train === 'speed') c.mids = Math.max(1, Math.min(TRAINS.speed.maxCars, c.mids + d)); else if (d > 0 && c.cars.length < TRAINS.steam.maxCars) c.cars.push(f ? FREIGHT_CARS[c.cars.length % 4] : 'coach'); else if (d < 0 && c.cars.length > 1) c.cars.pop(); this.save.put(); this.snd.tick(); draw(); };
      $('#less', card).onclick = () => ch(-1); $('#more', card).onclick = () => ch(1); $('#fix', card).onclick = () => v.remove(); $('#ws', card).onclick = () => this.openShop(j.type, () => { this.build(); this.dispatch(); }); $('#send', card).onclick = () => this.depart();
    }; draw();
  }
  depart() {
    this.mode = 'run'; this.world.showFan([]); const j = this.job, path = new Path(this.track), sp = specOf(j.train, this.consist); this.run = new Run(path, sp); this.run.path = new Path(this.track); this.vis = path; this.model = new TrainModel(j.train, this.consist); this.world.scene.add(this.model.group); this.smoke ||= new Smoke(); this.world.scene.add(this.smoke.mesh); this.speedX = 1; this.view = 0; this.inTun = false; this.back = null; this.puff = 0; this.endT = 0; this.shown = false; this.snd.wake(); j.train === 'steam' ? this.snd.whistle() : this.snd.horn();
    this.ui.replaceChildren(el(`<section id="run"><div id="rprof" class="plate"><canvas></canvas></div><div id="dial" class="plate num"></div><div id="runbtn"><button class="btn" id="cam">Camera: chase</button><button class="btn" id="toot">${j.train === 'steam' ? 'Whistle' : 'Horn'}</button><button class="btn" id="fast">Speed 1x</button><button class="btn" id="quit">Back to track</button></div></section>`));
    $('#cam').onclick = () => this.nextCam(); $('#toot').onclick = () => { this.snd.wake(); j.train === 'steam' ? this.snd.whistle() : this.snd.horn(); this.toot = .9; }; $('#fast').onclick = () => { this.speedX = this.speedX === 4 ? 1 : this.speedX * 2; $('#fast').textContent = `Speed ${this.speedX}x`; }; $('#quit').onclick = () => this.build(); this.rig.floor = (x, z) => this.terrain.at(x, z); this.rig.min = 12; this.rig.go({ yaw: this.terrain.A.th + .75, pitch: .3, dist: 58 }); this.place(0); this.rig.go({}, true);
  }
  setView(n, why) { this.view = n; $('#cam').textContent = `Camera: ${['chase', 'trackside', 'cab', 'sky'][n]}${why ? ' (tunnel)' : ''}`; this.side = null; const y = this.model ? this.headTh : 0; if (n === 0) this.rig.go({ yaw: y + .75, pitch: .3, dist: 58 }); if (n === 3) this.rig.go({ yaw: y, pitch: .8, dist: 330 }); }
  nextCam() { if (this.back) { const b = this.back; this.back = null; this.restore(b); return; } this.setView((this.view + 1) % 4); }        // in a tunnel the first press goes back to the view you had
  restore(b) { this.setView(b.view); if (b.view === 0 || b.view === 3) this.rig.go({ yaw: this.headTh + b.yaw, pitch: b.pitch, dist: b.dist }); this.place(0); this.rig.go({}, true); }
  hidden(b) {                                                      // would the land hide the train from this view?
    if (b.view === 1 || b.view === 2) return false; const p = this.vis.at(this.run.s - 4, {}), yaw = p.th + b.yaw, c = Math.cos(b.pitch) * b.dist, x = p.x - Math.cos(yaw) * c, z = p.z - Math.sin(yaw) * c, y = Math.max(p.y + 2.5 + Math.sin(b.pitch) * b.dist, this.terrain.at(x, z) + 3);
    for (let i = 1; i < 16; i++) { const t = i / 16; if (this.terrain.at(p.x + (x - p.x) * t, p.z + (z - p.z) * t) > p.y + 3 + (y - p.y - 3) * t) return true; } return false;
  }
  // Into the hill: ride in the cab. Out again: back to the view you had, unless you changed it on the way.
  tunnelCam() {
    const o = this.to ||= {}, on = (s) => this.vis.at(Math.max(0, Math.min(this.vis.len, s)), o).w === TUNNEL, R = this.run, cab = R.s - (this.job.train === 'steam' ? 13 : 7);
    if (!this.inTun && on(R.s + 2)) { this.inTun = true; if (this.view !== 2) { const g = this.rig.g; this.back = { view: this.view, yaw: g.yaw - this.headTh, pitch: g.pitch, dist: g.dist }; this.setView(2, true); } }
    else if (this.inTun && !on(R.s + 2) && !on(cab) && !on(R.s - 4)) { this.inTun = false; this.outAt = R.s; }
    if (!this.inTun && this.back) { const late = R.s - this.outAt > 75; if (late || R.state !== 'run' || !this.hidden(this.back)) { const b = this.back; this.back = null; if (late) b.pitch = Math.max(b.pitch, .8); this.restore(b); } }
    // eyes adjust: darkest deep inside, lighter as the way out comes near
    let open = 0; if (this.view === 2 && on(cab)) { while (open < 90 && on(cab + open)) open += 5; } const dark = Math.max(0, Math.min(1, (open - 14) / 60)); this.dim = (this.dim || 0) + (dark - (this.dim || 0)) * .2; if (this.dim < .004) this.dim = 0; this.world.dim(this.dim);
  }
  stopRun() { if (this.model) { this.world.scene.remove(this.model.group, this.smoke.mesh); this.model = null; this.run = null; this.cam.near = 1; this.cam.updateProjectionMatrix(); } this.snd.hum(0); this.inTun = false; this.back = null; if (this.dim) { this.dim = 0; this.world.dim(0); } }
  place(dt) {
    const R = this.run, L = this.model, o = this.po ||= {}; L.onPath(this.vis, R.s, R.s); const len = Math.min(L.len, 60); this.vis.at(R.s - (this.view === 3 ? L.len / 2 : len * .42), o); const prev = this.headTh ?? o.th; this.headTh = o.th; if (this.view === 0) this.rig.g.yaw += o.th - prev; this.rig.g.t.set(o.x, o.y + 2.5, o.z);
    if (this.view === 1) { if (!this.side || Math.hypot(this.side.x - o.x, this.side.z - o.z) > 110) { const a = this.vis.at(Math.min(this.vis.len, R.s + 70), {}), sd = (this.sideN = -(this.sideN || 1)); const x = a.x - Math.sin(a.th) * 17 * sd, z = a.z + Math.cos(a.th) * 17 * sd; this.side = new THREE.Vector3(x, Math.max(this.terrain.at(x, z), 0, a.y - 12) + 4.5, z); } this.cam.position.copy(this.side); this.cam.lookAt(o.x, o.y + 2.5, o.z); }
    else if (this.view === 2) { const e = L.loco.eye.clone(), g = L.units[0].group; g.updateMatrixWorld(); e.applyMatrix4(g.matrixWorld); const f = new THREE.Vector3(1, -.045, 0).transformDirection(g.matrixWorld); this.cam.position.copy(e); this.cam.lookAt(e.add(f)); }
    else this.rig.tick(dt || .016, 9); const near = this.view === 2 ? .15 : 1; if (this.cam.near !== near) { this.cam.near = near; this.cam.updateProjectionMatrix(); }
  }
  tickRun(dt) {
    const R = this.run, j = this.job, steam = j.train === 'steam', T = TRAINS[j.train]; let left = dt * T.timeScale * this.speedX; while (left > 0 && R.state === 'run') { const h = Math.min(.25, left); R.step(h); left -= h; } this.tunnelCam(); this.place(dt); const v = R.v * 3.6, dial = $('#dial');
    if (steam) { const u = this.model.units[0].group, s = this.model.loco.stack.clone().applyMatrix4(u.matrixWorld), f = new THREE.Vector3(1, 0, 0).transformDirection(u.matrixWorld), sp = R.v * T.timeScale / 10, tn = this.vis.at(R.s - 5, {}).w === TUNNEL; const e = R.state === 'run' ? R.effort : .1; this.puff += dt * (R.state === 'run' ? 2 + Math.min(11, v / 6) : 1.2); if (this.puff > 1) { this.puff = 0; if (!tn) { this.smoke.puff(s.x, s.y, s.z, f.x * sp * .35, 4 + 5 * e, f.z * sp * .35, 1.5 + 1.1 * e, .93 - .55 * e * e, .3 + .4 * e, 1.7 + e * 1.3); if (v < 14 && R.state === 'run') { const c = this.model.loco.cylinders; for (const z of [1, -1]) { const q = new THREE.Vector3(c[0], c[1] - .3, c[2] * z).applyMatrix4(u.matrixWorld); this.smoke.puff(q.x, q.y, q.z, -f.z * 7 * z, .4, f.x * 7 * z, .8, .97, .5, .9); } } } if (R.state === 'run') this.snd.chuff(.25 + .75 * e); } if (this.toot > 0) { this.toot -= dt; const q = this.model.loco.whistle.clone().applyMatrix4(u.matrixWorld); this.smoke.puff(q.x, q.y, q.z, f.x * sp * .5, 8, f.z * sp * .5, .7, 1, .6, .7); } }
    this.smoke.tick(dt, this.r.domElement.height / 2 / Math.tan(this.cam.fov * Math.PI / 360)); this.snd.hum(R.state === 'run' ? Math.min(1, v / (steam ? 90 : 300)) : 0, j.train);
    const g = R.grade || 0, note = R.state === 'stalled' ? 'Stalled' : R.state === 'arrived' ? 'Arrived' : g > .3 ? `Climbing ${g.toFixed(1)}%${R.effort > .97 && steam && R.a < .02 ? ', working hard' : ''}` : g < -.3 ? `Falling ${(-g).toFixed(1)}%` : R.a < -.1 ? 'Braking' : 'Level track'; dial.innerHTML = `<div class="big">${Math.round(v)} <small>km/h</small></div><p>${note}</p><p>${mmss(R.t)} elapsed</p>`; this.pt = (this.pt || 0) + dt; if (this.pt > .1 || still) { this.pt = 0; drawProfile($('#rprof canvas'), this.track, { at: R.s - this.vis.from }); }
    if (R.state !== 'run') { this.endT += dt; if (this.endT > 1.6 && !this.shown) { this.shown = true; this.result(); } }
  }
  result() {
    const j = this.job, R = this.run, s = score(j, this.track, R), t = this.track.totals(), v = el('<div class="veil"><div class="card" role="dialog" aria-label="Result"></div></div>'), c = v.firstChild, best = this.save.d.stars[j.id] || 0;
    if (!s.arrived) { this.snd.no(); const at = Math.max(0, (R.s - this.vis.from) / 100).toFixed(1); c.innerHTML = `<h2>Stalled at km ${at}</h2><p>The engine ran out of pull on the ${R.stallGrade.toFixed(1)}% climb with ${j.type === 'freight' ? R.spec.load + ' t' : R.spec.pax + ' passengers'} behind it. Drop some cars, or lift the track there and ease the slope.</p><div class="row"><button class="btn" id="fix">Change the track</button><span class="sp"></span><button class="btn go" id="again">Change the load</button></div>`; }
    else { if (s.stars > best) { this.save.d.stars[j.id] = s.stars; this.save.put(); } for (let i = 0; i < s.stars; i++) setTimeout(() => this.snd.star(i), 200 + i * 260); const y = (a) => a ? 'ok' : 'bad';
      c.innerHTML = `${stars(s.stars, 'stars')}<h2>${s.stars === 3 ? `Welcome to ${ENVS[j.env].to}` : `Arrived at ${ENVS[j.env].to}`}</h2><dl class="facts num"><dt>Reached the station</dt><dd class="ok">Yes</dd><dt>${j.type === 'freight' ? `Hauled ${j.goal.tons} t or more` : j.type === 'coach' ? `${j.goal.pax} passengers in ${mmss(j.goal.time)}` : `Arrived in ${mmss(j.goal.time)}`}</dt><dd class="${y(s.goal)}">${j.type === 'freight' ? R.spec.load + ' t' : j.type === 'coach' ? `${R.spec.pax} in ${mmss(R.t)}` : mmss(R.t)}</dd><dt>Built for ${money(j.budget)} or less</dt><dd class="${y(s.budget)}">${money(t.cost)}</dd><dt>Trip time</dt><dd>${mmss(R.t)}</dd><dt>Top speed</dt><dd>${Math.round(R.top)} km/h</dd></dl><div class="row"><button class="btn" id="fix">Improve the line</button><button class="btn" id="again">Run again</button><span class="sp"></span><button class="btn go" id="next">Contracts</button></div>`; }
    this.ui.append(v); $('#fix', c).onclick = () => this.build(); $('#again', c).onclick = () => { this.build(); this.dispatch(); }; if ($('#next', c)) $('#next', c).onclick = () => this.menu();
  }

  // ---------------------------------------------------------------- workshop
  openShop(type, back) {
    this.stopRun(); this.mode = 'shop'; if (!this.shop) { this.shop = new Workshop(this.r); this.size(); } let cur = type, view = 0; const S = this.shop; S.rolling = false;
    const root = el(`<section id="shop"><header><h2>Train workshop</h2><div class="opt" id="kinds"></div><button class="btn go" id="ok">Done</button></header><div id="sp" class="plate"></div></section>`); this.ui.replaceChildren(root);
    const draw = (frameIt) => {
      const c = this.save.consist(cur), steam = cur !== 'speed'; S.set(steam ? 'steam' : 'speed', c, frameIt); const liv = steam ? LIVERIES : SPEED_LIVERIES, sp = specOf(steam ? 'steam' : 'speed', c); $('#kinds').innerHTML = [['freight', 'Freight'], ['coach', 'Passenger'], ['speed', 'High speed']].map(([k, n]) => `<button class="btn ${k === cur ? 'on' : ''}" data-k="${k}">${n}</button>`).join('');
      const pull = steam ? [1, 2, 3].map(g => { const e = ENGINES[c.engine], m = Math.max(0, e.TE / (9.81 * (.004 + g / 100)) - e.mass); return `<dt>On a ${g}% climb</dt><dd>${cur === 'freight' ? Math.min(TRAINS.steam.maxCars, Math.floor(m / 80)) + ' cars' : Math.min(TRAINS.steam.maxCars, Math.floor(m / 42.8)) + ' coaches'}</dd>`; }).join('') : `<dt>Top speed</dt><dd>${TRAINS.speed.vmax} km/h</dd><dt>Seats</dt><dd>${sp.pax}</dd><dt>Weight</dt><dd>${sp.mass} t</dd>`;
      $('#sp').innerHTML = `${steam ? `<div><h3>Engine</h3><div class="opt">${Object.entries(ENGINES).map(([k, e]) => `<button class="btn ${c.engine === k ? 'on' : ''}" data-e="${k}">${e.name}<small>${e.tag}</small></button>`).join('')}</div></div>` : `<div><h3>Middle cars</h3><div class="step"><button class="btn sq" data-m="-1" aria-label="One fewer">−</button><output>${c.mids}</output><button class="btn sq" data-m="1" aria-label="One more">+</button></div></div>`}<div><h3>Paint</h3><div class="opt">${Object.entries(liv).map(([k, l]) => `<button class="sw ${c.livery === k ? 'on' : ''}" data-l="${k}" aria-label="${l.name}" title="${l.name}" style="background:linear-gradient(135deg, ${l.body || l.base} 55%, ${l.trim || l.band} 56%)"></button>`).join('')}</div></div>
        <div class="wide" style="min-width:0">${steam ? `<h3>${cur === 'freight' ? 'Add a car' : 'Add a coach'}. Tap one in the train to take it off.</h3><div class="opt">${(cur === 'freight' ? FREIGHT_CARS : ['coach']).map(k => `<button class="btn" data-a="${k}" ${c.cars.length >= TRAINS.steam.maxCars ? 'disabled' : ''}>+ ${CARS[k].name}</button>`).join('')}</div><div class="consist">${c.cars.map((k, i) => `<button data-x="${i}" aria-label="Take off car ${i + 1}, ${CARS[k].name}">${i + 1}. ${CARS[k].short}</button>`).join('')}</div>` : ''}</div>
        <div><h3>${steam ? 'What it can pull' : 'This train'}</h3><dl class="pull num">${pull}</dl><div class="opt" style="margin-top:8px"><button class="btn" id="roll">${S.rolling ? 'Stop wheels' : 'Run wheels'}</button><button class="btn" id="vw">Next view</button></div></div>`; const q = $('.consist'); if (q) q.scrollLeft = 9999;
    };
    root.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; this.snd.wake(); const c = this.save.consist(cur), d = b.dataset; let fr = false; if (b.id === 'ok') { this.save.put(); S.rolling = false; return back(); } if (b.id === 'vw') { view = (view + 1) % 4; return S.view(view); } if (b.id === 'roll') { S.rolling = !S.rolling; b.textContent = S.rolling ? 'Stop wheels' : 'Run wheels'; return; } if (d.k) { cur = d.k; fr = true; } if (d.e) c.engine = d.e; if (d.l) c.livery = d.l; if (d.m) c.mids = Math.max(1, Math.min(TRAINS.speed.maxCars, c.mids + +d.m)); if (d.a) c.cars.push(d.a); if (d.x && c.cars.length > 1) c.cars.splice(+d.x, 1); this.snd.lay(); this.save.put(); draw(fr); }; draw(true);
  }

  // ---------------------------------------------------------------- pointer, touch, keys
  input() {
    const cv = this.cv, P = new Map(); let moved = 0, two = null, btn = 0; const rig = () => this.mode === 'shop' ? this.shop.rig : this.rig;
    cv.addEventListener('pointerdown', (e) => { this.snd.wake(); cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; btn = e.button; this.touch = e.pointerType === 'touch'; two = null; });
    cv.addEventListener('pointermove', (e) => {
      const o = P.get(e.pointerId); if (!o) { if (this.mode === 'build' && e.pointerType === 'mouse') this.hover(e.clientX, e.clientY, 80); return; } const dx = e.clientX - o[0], dy = e.clientY - o[1]; o[0] = e.clientX; o[1] = e.clientY; moved += Math.abs(dx) + Math.abs(dy); const R = rig();
      if (P.size >= 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), g = Math.atan2(b[1] - a[1], b[0] - a[0]), my = (a[1] + b[1]) / 2; if (two) { R.zoom(two.d / d); let q = g - two.g; if (q > 3) q -= 6.283; if (q < -3) q += 6.283; R.g.yaw -= q; R.spin(0, (my - two.my) * .8); } two = { d, g, my }; moved = 99; return; }
      if (moved < 7) return; if (this.mode === 'build' && btn === 0) R.pan(dx, dy, innerHeight); else if (this.mode === 'shop' && btn === 2) R.g.t.x += dx * .05; else R.spin(dx, dy);
    });
    const up = (e) => { const had = P.delete(e.pointerId); two = null; if (!had || P.size || e.type === 'pointercancel') return; if (moved < 7 && this.mode === 'build' && btn === 0) { const jt = this.jointAt(e.clientX, e.clientY, this.touch ? 30 : 17); if (jt !== null) return this.selectJoint(jt); if (this.jk !== null) return; const h = this.hover(e.clientX, e.clientY, this.touch ? 62 : 90, true); if (h && (!this.touch || h.same)) this.lay(); } };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('contextmenu', (e) => e.preventDefault()); cv.addEventListener('wheel', (e) => { e.preventDefault(); rig().zoom(Math.exp(e.deltaY * .001)); }, { passive: false });
    addEventListener('keydown', (e) => { if (this.mode === 'run') { if (e.key === 'c') this.nextCam(); if (e.key === ' ') { e.preventDefault(); $('#toot')?.click(); } return; } if (this.mode !== 'build' || $('.veil')) return; const k = e.key; if (this.jk !== null) { const f = { ArrowUp: () => this.nudge(1), ArrowDown: () => this.nudge(-1), ArrowLeft: () => this.stepJoint(-1), ArrowRight: () => this.stepJoint(1), e: () => this.evenOut(), z: () => this.undo(), Escape: () => this.selectJoint(null), Enter: () => this.selectJoint(null) }[k]; if (f && !(k === 'Enter' && document.activeElement?.tagName === 'BUTTON')) { e.preventDefault(); f(); } return; } if (k === 'j') { e.preventDefault(); return this.selectJoint(this.lastJoint >= 0 ? this.lastJoint : null, true); } const order = ['tl', 'ml', 'bl', 's', 'm', 'l', 'br', 'mr', 'tr'], av = order.filter(i => this.items.some(q => q.id === i)), i = av.indexOf(this.sel?.id), on = document.activeElement?.tagName === 'BUTTON';
      if (k === 'ArrowLeft' || k === 'a') this.pick(this.items.find(q => q.id === av[Math.max(0, i - 1)])); else if (k === 'ArrowRight' || k === 'd') this.pick(this.items.find(q => q.id === av[Math.min(av.length - 1, i + 1)])); else if (k === 'ArrowUp') this.setGrade('1'); else if (k === 'ArrowDown') this.setGrade('-1'); else if (k === 'g') this.setGrade('fit'); else if (k === 'b') this.setGrade('level'); else if ((k === ' ' || k === 'Enter') && !on) this.lay(); else if (k === 'z' || k === 'Backspace') this.undo(); else if (k === 'o') this.overview(); else if (k === 'f') this.toHead(); else return; e.preventDefault(); });
    // buttons should not keep keyboard focus after a mouse or finger press, so Space goes on laying track
    document.addEventListener('mousedown', (e) => { if (e.target.closest?.('#build button')) e.preventDefault(); });
  }
  jointAt(x, y, reach) {                                          // a joint under the pointer, unless a piece end is closer
    const v = new THREE.Vector3(), D = (p) => { v.set(p.x, p.y, p.z).project(this.cam); return v.z > 1 ? 1e9 : Math.hypot((v.x + 1) / 2 * innerWidth - x, (1 - v.y) / 2 * innerHeight - y); }; let b = null, bd = reach; for (let k = 0; k <= this.lastJoint; k++) { const d = D(this.track.pieces[k].end); if (d < bd) { bd = d; b = k; } }
    if (b !== null && this.jk === null) for (const i of this.items) if (D(i.p.end) < bd + 4) return null; return b;
  }
  hover(x, y, reach, click) {                                     // nearest piece end wins; its ribbon counts too
    if (!this.items?.length) return null; const v = new THREE.Vector3(), W = innerWidth, H = innerHeight; let best = null, bd = reach; const D = (p) => { v.set(p.x, p.y, p.z).project(this.cam); return v.z > 1 ? 1e9 : Math.hypot((v.x + 1) / 2 * W - x, (1 - v.y) / 2 * H - y); };
    for (const i of this.items) { const S = i.p.samples; let d = D(S[S.length - 1]) - (i.id === 'join' ? 10 : 0); for (let q = S.length >> 1; q < S.length - 1; q += 4) d = Math.min(d, D(S[q]) + 22); if (d < bd) { bd = d; best = i; } } if (!best) return null; const same = best === this.sel; this.pick(best, !click); return { same };
  }
  frame(dt) {
    if (this.mode === 'shop') { this.shop.tick(dt); this.r.render(this.shop.scene, this.shop.cam); return; } if (!this.world) return; this.time += dt;
    if (this.mode === 'run') this.tickRun(dt); else { const g = this.rig.g; if (this.mode === 'menu') g.yaw += dt * .02; g.t.x = Math.min(this.terrain.W, Math.max(0, g.t.x)); g.t.z = Math.min(this.terrain.D, Math.max(0, g.t.z)); if (this.mode === 'build') { const y = Math.max(0, this.terrain.at(g.t.x, g.t.z)); g.t.y += (Math.max(y, Math.min(this.track.head.y, y + 40)) - g.t.y) * Math.min(1, dt * 3); } this.rig.tick(dt); }
    const u = this.world.ground.u.uContour, c = this.mode === 'build' ? 1 : 0; u.value += (c - u.value) * Math.min(1, dt * 5); const f = this.mode === 'run' ? this.rig.g.t : this.rig.t, d = this.mode === 'run' ? (this.view === 3 ? this.rig.dist : 95) : this.rig.dist; this.world.marks.visible = this.mode === 'build'; this.world.frame(this.time, f, d, this.cam); this.r.render(this.world.scene, this.cam); if (this.mode === 'build') this.placeTag();
  }
}
const G = window.TT = new Game(); G.start().then(() => { window.ready = 1; });
G.jobX = (env, type = 'freight', seed) => jobFor(env, type, seed);   // used by the browser tests
