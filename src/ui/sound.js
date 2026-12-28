// Every sound is synthesised, so there are no audio files to ship.
export class Sound {
  constructor(on) { this.on = on; }
  wake() { if (this.c) { if (this.c.state === 'suspended') this.c.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const c = this.c = new A(); this.out = c.createGain(); this.out.gain.value = this.on ? .5 : 0; this.out.connect(c.destination); const b = this.nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  set(on) { this.on = on; this.wake(); if (this.out) this.out.gain.value = on ? .5 : 0; }
  env(g, a, peak, d) { const t = this.c.currentTime; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
  noise(f, q, peak, a, d, type = 'bandpass') { if (!this.c || !this.on) return; const s = this.c.createBufferSource(), b = this.c.createBiquadFilter(), g = this.c.createGain(); s.buffer = this.nb; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; s.connect(b).connect(g).connect(this.out); this.env(g, a, peak, d); s.start(0, Math.random()); s.stop(this.c.currentTime + a + d + .05); }
  tone(f, type, peak, a, d, to) { if (!this.c || !this.on) return; const o = this.c.createOscillator(), g = this.c.createGain(); o.type = type; o.frequency.value = f; if (to) o.frequency.exponentialRampToValueAtTime(to, this.c.currentTime + a + d); o.connect(g).connect(this.out); this.env(g, a, peak, d); o.start(); o.stop(this.c.currentTime + a + d + .05); }
  lay() { this.noise(900, 2, .5, .002, .09); this.tone(180, 'triangle', .5, .002, .14, 90); setTimeout(() => { this.tone(1450, 'sine', .12, .001, .22); this.noise(2600, 6, .22, .001, .05); }, 70); }
  lift() { this.noise(600, 1.5, .3, .005, .12); this.tone(260, 'triangle', .22, .004, .12, 420); }
  tick() { this.tone(900, 'sine', .05, .001, .04); }
  no() { this.tone(170, 'square', .08, .004, .14, 120); }
  join() { [392, 494, 587, 784].forEach((f, i) => setTimeout(() => this.tone(f, 'triangle', .22, .01, .5), i * 95)); }
  chuff(e) { this.noise(260 + 160 * e, .8, .25 + .5 * e, .008, .11 + .06 * e); this.noise(1500, .7, .05 + .09 * e, .004, .07); }
  whistle() { for (const [f, p] of [[466, .1], [554, .1], [698, .08], [932, .03]]) { this.tone(f, 'triangle', p, .09, 1.15, f * .985); } this.noise(1900, 1.2, .07, .08, 1.1); }
  horn() { for (const f of [370, 466, 555]) this.tone(f, 'sawtooth', .05, .03, .8); }
  chime() { this.tone(659, 'sine', .2, .01, .5); setTimeout(() => this.tone(523, 'sine', .2, .01, .7), 260); this.noise(1200, .8, .12, .05, .5); }
  star(i) { this.tone([523, 659, 784][i] || 880, 'triangle', .28, .01, .6); this.tone(([523, 659, 784][i] || 880) * 2, 'sine', .1, .01, .8); }
  hum(v, kind) {                                                // rolling sound, v 0..1
    if (!this.c) return; if (!this.h) { const s = this.c.createBufferSource(), b = this.c.createBiquadFilter(), g = this.c.createGain(); s.buffer = this.nb; s.loop = true; b.type = 'bandpass'; g.gain.value = 0; s.connect(b).connect(g).connect(this.out); s.start(); this.h = { b, g }; } const t = this.c.currentTime; this.h.b.frequency.setTargetAtTime(kind !== 'steam' ? (kind === 'speed' ? 180 : 130) + (kind === 'speed' ? 900 : 480) * v : 90 + 160 * v, t, .15); this.h.g.gain.setTargetAtTime(kind !== 'steam' ? v * .45 : v * .22, t, .15);
  }
}
