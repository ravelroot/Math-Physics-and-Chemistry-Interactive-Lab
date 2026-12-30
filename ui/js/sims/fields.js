import { decimal } from "../core/format.js";
import { BLUE, EMBER, GOLD, PINK } from "../engine/colors.js";
import { ball, frame, segments, slider, surface } from "./shared.js";

const SIDE = 64;
const spot = (i, j) => j * (SIDE + 1) + i;

export function membrana() {
  const state = { c: 1, loss: 0.15, shape: 1 };
  let now = new Float32Array((SIDE + 1) ** 2);
  let before = new Float32Array(now.length);
  let rest = 0;
  let left = 0;
  const held = (i, j) => (state.shape === 1 ? i === 0 || j === 0 || i === SIDE || j === SIDE : Math.hypot(i - SIDE / 2, j - SIDE / 2) >= SIDE / 2);
  function drop(x = 0.2 + Math.random() * 0.6, y = 0.2 + Math.random() * 0.6) {
    for (let j = 1; j < SIDE; j++) for (let i = 1; i < SIDE; i++) {
      if (held(i, j)) continue;
      const push = 0.9 * Math.exp(-((i / SIDE - x) ** 2 + (j / SIDE - y) ** 2) * 220);
      now[spot(i, j)] -= push;
      before[spot(i, j)] -= push;
    }
  }
  function advance(step) {
    const next = new Float32Array(now.length);
    const rate = (state.c * step * SIDE * 0.55) ** 2;
    const keep = 1 - state.loss * step;
    for (let j = 1; j < SIDE; j++) for (let i = 1; i < SIDE; i++) {
      if (held(i, j)) continue;
      const at = spot(i, j);
      next[at] = now[at] + (now[at] - before[at]) * keep + rate * (now[at - 1] + now[at + 1] + now[at - SIDE - 1] + now[at + SIDE + 1] - 4 * now[at]);
    }
    before = now;
    now = next;
  }
  drop(0.35, 0.4);
  return {
    state, view: { distance: 8.5, azimuth: 0.7, elevation: 0.62 },
    controls: [slider("c", "Velocidade da onda", 0.3, 1.4, 0.05), slider("loss", "Amortecimento", 0, 1.5, 0.05), segments("shape", "Borda", [[1, "Quadrada"], [2, "Redonda"]])],
    changed(control) { if (control.key === "shape") { now.fill(0); before.fill(0); drop(0.4, 0.45); } },
    play: { step(seconds) {
      left = Math.min(0.06, left + seconds);
      while (left >= 0.0125) { advance(0.0125); left -= 0.0125; }
      rest += seconds;
      if (rest > 2.6) { rest = 0; drop(); }
    } },
    parts: () => [surface(SIDE, SIDE, 5.4, (i, j) => (state.shape === 2 && Math.hypot(i - SIDE / 2, j - SIDE / 2) > SIDE / 2 + 0.6 ? NaN : now[spot(i, j)] * 1.4), BLUE)],
    caption: () => "Uma gota cai a cada poucos segundos. A equação da onda diz como cada ponto puxa os vizinhos, e a borda presa devolve a onda de cabeça para baixo.",
  };
}

export function gas() {
  const amount = 160;
  const state = { heat: 300, size: 1 };
  const parts = Array.from({ length: amount }, () => {
    const [z, turn, speed] = [Math.random() * 2 - 1, Math.random() * 2 * Math.PI, 0.5 + Math.random()];
    const flat = Math.sqrt(1 - z * z);
    return { at: [0, 1, 2].map(() => Math.random() * 2 - 1), v: [flat * Math.cos(turn) * speed, flat * Math.sin(turn) * speed, z * speed] };
  });
  let push = 0;
  const reach = () => [1.6, 1.6, 1.8 * state.size];
  return {
    state, view: { distance: 9, azimuth: 0.6, elevation: 0.25 },
    controls: [slider("heat", "Temperatura", 50, 1200, 10, "K"), slider("size", "Volume", 0.3, 1, 0.01)],
    play: { step(seconds) {
      const [speed, half] = [Math.sqrt(state.heat / 300) * 2.2, reach()];
      let hits = 0;
      for (const { at, v } of parts) for (let k = 0; k < 3; k++) {
        at[k] += (v[k] * speed * seconds) / half[k];
        if (Math.abs(at[k]) > 1) { at[k] = Math.sign(at[k]); v[k] = -Math.sign(at[k]) * Math.abs(v[k]); hits += Math.abs(v[k]) * speed; }
      }
      push += (hits / Math.max(seconds, 1e-3) - push) * Math.min(1, seconds * 1.2);
    } },
    parts() {
      const half = reach();
      const speed = Math.sqrt(state.heat / 300);
      return [...frame(half[0] * 2, half[1] * 2, half[2] * 2), ...parts.map(({ at, v }) => {
        const fast = Math.hypot(...v) * speed;
        return ball(at.map((value, k) => value * (half[k] - 0.07)), 0.07, fast > 1.9 ? PINK : fast > 1.3 ? EMBER : fast > 0.8 ? GOLD : BLUE);
      })];
    },
    caption: () => `Pressão ${decimal(state.heat / 300 / state.size, 2)} vezes a do começo. A cor mostra a velocidade de cada molécula. Aqueça ou aperte e veja as batidas aumentarem.`,
  };
}

export function calor() {
  const state = { rate: 0.6, left: 100, right: 0, spot: 60 };
  let plate = new Float32Array((SIDE + 1) ** 2);
  let wait = 0;
  function edge() {
    for (let k = 0; k <= SIDE; k++) { plate[spot(0, k)] = state.left; plate[spot(SIDE, k)] = state.right; }
    for (let j = 28; j <= 36; j++) for (let i = 28; i <= 36; i++) plate[spot(i, j)] = Math.max(plate[spot(i, j)], state.spot);
  }
  function advance() {
    const next = plate.slice();
    for (let j = 0; j <= SIDE; j++) for (let i = 1; i < SIDE; i++) {
      const at = spot(i, j);
      const [up, down] = [plate[spot(i, Math.min(SIDE, j + 1))], plate[spot(i, Math.max(0, j - 1))]];
      next[at] = plate[at] + state.rate * 0.24 * (plate[at - 1] + plate[at + 1] + up + down - 4 * plate[at]);
    }
    plate = next;
    edge();
  }
  edge();
  return {
    state, view: { distance: 8.5, azimuth: 0.9, elevation: 0.5 },
    controls: [slider("rate", "Condução do metal", 0.05, 1, 0.05), slider("left", "Lado esquerdo", 0, 100, 1, "°C"), slider("right", "Lado direito", 0, 100, 1, "°C"), slider("spot", "Resistência no centro", 0, 100, 1, "°C")],
    changed: edge,
    play: { step(seconds) { wait = Math.min(0.08, wait + seconds); while (wait > 0.006) { advance(); wait -= 0.006; } } },
    parts: () => [{ ...surface(SIDE, SIDE, 5.4, (i, j) => plate[spot(i, j)] * 0.022 - 1.1, BLUE), ramp: true, low: -1.1, high: 1.1 }],
    caption: () => `A altura é a temperatura. Cada ponto caminha para a média dos vizinhos. No meio do lado direito: ${decimal(plate[spot(48, 32)], 0)} °C.`,
  };
}
