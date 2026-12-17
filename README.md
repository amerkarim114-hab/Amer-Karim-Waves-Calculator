<!-- ak-author -->
<p align="center">
  <a href="https://eng-amer-karim.vercel.app"><img src="author.png" width="88" height="88" alt="Eng. Amer Karim"></a><br>
  <a href="https://eng-amer-karim.vercel.app"><b>Eng. Amer Karim</b> — Senior 2027 · One Day or Day One</a>
</p>

---

# Amer Karim Waves and Sound Calculator

Waves and sound for secondary-school physics: the wave equation, standing waves on a string, resonance in air columns, beats, and the Doppler effect.

## What it does

- **Wave equation:** speed `v = f lambda`, period and angular frequency.
- **Stretched string:** the harmonic frequencies `f = (n/2L) sqrt(T/mu)`, the wave speed on the string, and the second and third harmonics so the ratios are visible.
- **Air column resonance:** open at both ends (`f = n v / 2L`, all harmonics) or closed at one end (`f = (2n-1) v / 4L`, odd harmonics only), with the next resonance and the fundamental.
- **Beats and Doppler:** the beat frequency `|f1 - f2|` and the shifted frequency `f' = f (v + v_observer)/(v - v_source)`, where a positive speed means approaching.

## Files

| File | Purpose |
|---|---|
| `index.html` | the page (Arabic, right to left) |
| `lib.js` | the physics: wave equation, string, pipes, beats, Doppler |
| `test.js` | Node tests: known values plus 500 random cases |

## Tests

```
node test.js
```

Checks `v = f lambda` and its two inverses, the first harmonic of a string and that a tighter string sounds higher while a heavier one sounds lower, open and closed pipe harmonics (including that the closed pipe gives only odd multiples), the beat frequency, the Doppler cases for a moving observer and a moving source, and the validation errors. Then 500 random cases check the wave equation round trip, harmonic ratios, and that approaching always raises the pitch.

## Live

https://amerkarim114-hab.github.io/Amer-Karim-Waves-Calculator/

## Author

Amer Karim. Unofficial student tool.
