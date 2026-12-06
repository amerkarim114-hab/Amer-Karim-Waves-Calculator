// Amer Karim Waves and Sound Calculator (no DOM, SI units)
(function (root) {
  'use strict';

  function pos(v, name) {
    var n = Number(v);
    if (!isFinite(n) || n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }

  function speed(f, lambda) { return pos(f, 'f') * pos(lambda, 'lambda'); }
  function wavelength(v, f) { return pos(v, 'v') / pos(f, 'f'); }
  function frequency(v, lambda) { return pos(v, 'v') / pos(lambda, 'lambda'); }
  function period(f) { return 1 / pos(f, 'f'); }
  function angular(f) { return 2 * Math.PI * pos(f, 'f'); }

  // String fixed at both ends: f_n = n / (2L) * sqrt(T / mu)
  function stringHarmonic(L, n, tension, mu) {
    L = pos(L, 'L'); mu = pos(mu, 'mu'); tension = pos(tension, 'T');
    n = Number(n);
    if (!isFinite(n) || n < 1 || Math.floor(n) !== n) throw new Error('رقم التوافقي لازم يكون عددًا صحيحًا 1 أو أكبر');
    var base = Math.sqrt(tension / mu) / (2 * L);
    return { n: n, f: n * base, base: base };
  }

  // Air column: open at both ends f_n = n v / (2L); closed at one end f_n = (2n-1) v / (4L)
  function pipeResonance(L, n, v, openBoth) {
    L = pos(L, 'L'); v = pos(v, 'v');
    n = Number(n);
    if (!isFinite(n) || n < 1 || Math.floor(n) !== n) throw new Error('رقم الرنين لازم يكون عددًا صحيحًا 1 أو أكبر');
    if (openBoth) return n * v / (2 * L);
    return (2 * n - 1) * v / (4 * L);
  }

  function beats(f1, f2) { return Math.abs(pos(f1, 'f1') - pos(f2, 'f2')); }

  // Doppler: f' = f (v + vo) / (v - vs) with vo > 0 towards the source, vs > 0 towards the observer
  function doppler(f, v, vObs, vSrc) {
    f = pos(f, 'f'); v = pos(v, 'v');
    vObs = Number(vObs) || 0; vSrc = Number(vSrc) || 0;
    if (Math.abs(vSrc) >= v) throw new Error('سرعة المصدر لازم تكون أقل من سرعة الصوت');
    if (Math.abs(vObs) >= v) throw new Error('سرعة الراصد لازم تكون أقل من سرعة الصوت');
    var out = f * (v + vObs) / (v - vSrc);
    // both speeds are positive towards the other body, and either one raises the pitch
    return { f: out, change: out - f, approaching: vObs + vSrc > 0 };
  }

  var api = {
    speed: speed, wavelength: wavelength, frequency: frequency, period: period, angular: angular,
    stringHarmonic: stringHarmonic, pipeResonance: pipeResonance, beats: beats, doppler: doppler
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.WaveCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
