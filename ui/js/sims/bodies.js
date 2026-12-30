import { decimal } from "../core/format.js";
import { BLUE, EMBER, GOLD, INK } from "../engine/colors.js";
import { ball, floor, frame, slider } from "./shared.js";

export function tecido() {
  const side = 26;
  const state = { wind: 3, weight: 1, firm: 12 };
  const span = 4 / side;
  const at = (i, j) => j * (side + 1) + i;
  const now = [];
  for (let j = 0; j <= side; j++) for (let i = 0; i <= side; i++) now.push([(i / side - 0.5) * 4, 0, 2 - (j / side) * 4]);
  const before = now.map((point) => [...point]);
  const held = (i, j) => j === 0 && i % Math.round(side / 5) === 0;
  let clock = 0;
  let left = 0;
  const links = [];
  for (let j = 0; j <= side; j++) for (let i = 0; i <= side; i++) {
    if (i < side) links.push([at(i, j), at(i + 1, j), span]);
    if (j < side) links.push([at(i, j), at(i, j + 1), span]);
    if (i < side && j < side) links.push([at(i, j), at(i + 1, j + 1), span * Math.SQRT2], [at(i + 1, j), at(i, j + 1), span * Math.SQRT2]);
  }
  const fixed = now.map((_, k) => held(k % (side + 1), Math.floor(k / (side + 1))));
  function advance(step) {
    clock += step;
    now.forEach((point, k) => {
      if (fixed[k]) return;
      const gust = state.wind * (0.6 + 0.5 * Math.sin(clock * 1.7 + point[0]) + 0.3 * Math.sin(clock * 4.1 + point[2] * 2));
      const force = [0.12 * gust, gust, -9.8 * state.weight];
      for (let c = 0; c < 3; c++) {
        const speed = (point[c] - before[k][c]) * 0.992;
        before[k][c] = point[c];
        point[c] += speed + force[c] * step * step;
      }
    });
    for (let round = 0; round < state.firm; round++) for (const [a, b, rest] of links) {
      const [p, q] = [now[a], now[b]];
      const gap = [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
      const far = Math.hypot(...gap) || 1e-6;
      const share = (far - rest) / far / ((fixed[a] ? 0 : 1) + (fixed[b] ? 0 : 1) || 1);
      for (let c = 0; c < 3; c++) {
        if (!fixed[a]) p[c] += gap[c] * share;
        if (!fixed[b]) q[c] -= gap[c] * share;
      }
    }
  }
  return {
    state, view: { distance: 9, azimuth: -0.9, elevation: 0.18 },
    controls: [slider("wind", "Vento", 0, 14, 0.2), slider("weight", "Peso", 0.1, 2, 0.05), slider("firm", "Rigidez", 2, 24, 1)],
    play: { step(seconds) { left = Math.min(0.05, left + seconds); while (left >= 1 / 90) { advance(1 / 90); left -= 1 / 90; } } },
    parts() {
      const points = new Float32Array(now.length * 3);
      now.forEach((point, k) => points.set(point, k * 3));
      return [{ type: "mesh", points, nu: side, nv: side, low: 0, high: 1, color: EMBER, alpha: 1, ramp: false, smooth: false }, ...now.filter((_, k) => fixed[k]).map((point) => ball(point, 0.07, GOLD))];
    },
    caption: () => `${decimal(now.length, 0)} pontos ligados por ${decimal(links.length, 0)} molas. É assim que jogos e filmes fazem roupas, bandeiras e cortinas.`,
  };
}

export function bando() {
  const amount = 130;
  const state = { near: 0.6, align: 0.6, join: 0.5, see: 1 };
  const box = 3;
  const birds = Array.from({ length: amount }, () => ({ at: [0, 1, 2].map(() => (Math.random() - 0.5) * 2 * box), v: [0, 1, 2].map(() => (Math.random() - 0.5) * 2) }));
  function advance(step) {
    const pushes = birds.map((bird) => {
      const [apart, along, center] = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      let seen = 0;
      for (const other of birds) {
        if (other === bird) continue;
        const gap = other.at.map((value, k) => value - bird.at[k]);
        const far = Math.hypot(...gap);
        if (far > state.see) continue;
        seen++;
        for (let k = 0; k < 3; k++) { along[k] += other.v[k]; center[k] += gap[k]; if (far < 0.45) apart[k] -= gap[k] / (far * far + 0.02); }
      }
      return [0, 1, 2].map((k) => {
        const wall = Math.abs(bird.at[k]) > box - 0.5 ? -Math.sign(bird.at[k]) * 5 : 0;
        return wall + (seen ? state.near * apart[k] * 1.4 + state.align * (along[k] / seen - bird.v[k]) * 3 + (state.join * center[k] * 2.4) / seen : 0);
      });
    });
    birds.forEach((bird, i) => {
      bird.v = bird.v.map((value, k) => value + pushes[i][k] * step);
      const speed = Math.hypot(...bird.v) || 1;
      const wish = Math.min(2.6, Math.max(1.5, speed));
      bird.v = bird.v.map((value) => (value / speed) * wish);
      bird.at = bird.at.map((value, k) => value + bird.v[k] * step);
    });
  }
  return {
    state, view: { distance: 11, azimuth: 0.6, elevation: 0.25 },
    controls: [slider("near", "Não encostar", 0, 2, 0.05), slider("align", "Seguir a direção", 0, 2, 0.05), slider("join", "Ficar junto", 0, 2, 0.05), slider("see", "Até onde enxerga", 0.4, 2.5, 0.05)],
    play: { step: (seconds) => advance(seconds) },
    parts: () => [...frame(box * 2, box * 2, box * 2), ...floor(box, -box), ...birds.map(({ at, v }, i) => {
      const speed = Math.hypot(...v);
      return { type: "rod", from: at.map((value, k) => value - (v[k] / speed) * 0.16), to: at.map((value, k) => value + (v[k] / speed) * 0.06), r: 0.05, color: i % 9 === 0 ? GOLD : i % 3 ? BLUE : INK, alpha: 1 };
    })],
    caption: () => "Três regras simples e nenhum líder. Cada um só olha os vizinhos, e o bando inteiro se move como um só.",
  };
}
