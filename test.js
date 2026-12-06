const W = require('./lib.js');
const a = require('assert');
const close = (x, y, e) => a.ok(Math.abs(x - y) < (e || 1e-9), x + ' != ' + y);

// v = f lambda
close(W.speed(440, 0.78), 343.2);
close(W.wavelength(343, 440), 343 / 440);
close(W.frequency(343, 0.5), 686);
close(W.period(2), 0.5);
close(W.angular(2), 4 * Math.PI);
// round trip
close(W.wavelength(W.speed(50, 2), 50), 2, 1e-12);

// string: first harmonic of a 1 m string, 100 N, 0.01 kg/m
let h = W.stringHarmonic(1, 1, 100, 0.01);
close(h.f, Math.sqrt(100 / 0.01) / 2);
close(W.stringHarmonic(1, 2, 100, 0.01).f, 2 * h.f);
// a tighter string sounds higher, a heavier string lower
a.ok(W.stringHarmonic(1, 1, 400, 0.01).f > h.f);
a.ok(W.stringHarmonic(1, 1, 100, 0.04).f < h.f);

// open pipe: harmonics are multiples of v/2L
const v = 343, L = 0.5;
close(W.pipeResonance(L, 1, v, true), v / (2 * L));
close(W.pipeResonance(L, 3, v, true), 3 * v / (2 * L));
// closed pipe: only odd multiples of v/4L
close(W.pipeResonance(L, 1, v, false), v / (4 * L));
close(W.pipeResonance(L, 2, v, false), 3 * v / (4 * L));
a.ok(Math.abs(W.pipeResonance(L, 2, v, false) / W.pipeResonance(L, 1, v, false) - 3) < 1e-12);

// beats
close(W.beats(440, 444), 4);

// Doppler
close(W.doppler(500, 340, 0, 0).f, 500);
a.ok(W.doppler(500, 340, 34, 0).f > 500);      // observer moving towards the source
a.ok(W.doppler(500, 340, 0, 34).f > 500);      // source moving towards the observer
a.ok(W.doppler(500, 340, 0, -34).f < 500);     // source moving away
close(W.doppler(500, 340, 34, 0).f, 500 * 374 / 340);
close(W.doppler(500, 340, 0, 34).f, 500 * 340 / 306);
a.throws(() => W.doppler(500, 340, 0, 340));
// the approaching flag follows the pitch, not just one of the two speeds
a.strictEqual(W.doppler(500, 340, 20, 0).approaching, true);
a.strictEqual(W.doppler(500, 340, 0, 20).approaching, true);
a.strictEqual(W.doppler(500, 340, -20, 0).approaching, false);
a.strictEqual(W.doppler(500, 340, 0, -20).approaching, false);
a.strictEqual(W.doppler(500, 340, 30, -30).approaching, false);

// validation
a.throws(() => W.speed(0, 1));
a.throws(() => W.stringHarmonic(1, 1.5, 10, 0.01));
a.throws(() => W.pipeResonance(0, 1, 343, true));
a.throws(() => W.wavelength(343, 0));

// random: the wave equation, harmonic ratios, and Doppler symmetry
let seed = 909;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
for (let i = 0; i < 500; i++) {
  const f = 20 + rnd() * 20000, lam = 0.01 + rnd() * 10;
  close(W.wavelength(W.speed(f, lam), f), lam, 1e-9);
  close(W.frequency(W.speed(f, lam), lam), f, 1e-6);
  close(W.period(f) * f, 1, 1e-12);
  const T = 10 + rnd() * 1000, mu = 1e-4 + rnd() * 0.05, len = 0.1 + rnd() * 2;
  const b = W.stringHarmonic(len, 1, T, mu).f;
  close(W.stringHarmonic(len, 3, T, mu).f, 3 * b, 1e-9);
  // closed pipe harmonic n has frequency (2n-1) v / 4L
  const vv = 300 + rnd() * 100;
  close(W.pipeResonance(len, 2, vv, false), 3 * W.pipeResonance(len, 1, vv, false), 1e-9);
  // Doppler: swapping who moves towards whom is not symmetric, but moving apart lowers the pitch
  const vS = 340;
  a.ok(W.doppler(400, vS, 0, 20).f > 400);
  a.ok(W.doppler(400, vS, 0, -20).f < 400);
}
console.log('waves tests passed (500 random cases)');
