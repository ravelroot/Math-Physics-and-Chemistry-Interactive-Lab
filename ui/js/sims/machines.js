import { decimal } from "../core/format.js";
import { BLUE, EMBER, GOLD, INK, SOFT } from "../engine/pen.js";
import { arrow, ball, floor, line, rod, segments, slider } from "./shared.js";

const box = ([x, y, z], [w, d, h], color, alpha = 1) => {
  const vertices = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => [x + (k & 1 ? w : -w) / 2, y + (k & 2 ? d : -d) / 2, z + (k & 4 ? h : -h) / 2]);
  return { type: "faces", vertices, faces: [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]], color, alpha };
};

export function robo() {
  const [first, second, wrist, base] = [1.5, 1.3, 0.35, 0.8];
  const state = { path: 1, x: 1.7, z: 0.4, speed: 1 };
  let clock = 0;
  let trail = [];
  const goal = (t) => {
    if (state.path === 1) return [state.x, 0.9 * Math.sin(t), state.z + 0.45 * Math.cos(t)];
    if (state.path === 2) return [state.x + 0.3 * Math.sin(3 * t), 1.1 * Math.sin(t), state.z + 0.4 * Math.sin(2 * t)];
    const part = (t / (2 * Math.PI)) % 1;
    const lift = Math.sin(Math.PI * Math.min(1, (part % 0.5) * 2)) * 0.8;
    const side = part < 0.5 ? -1 + 4 * part : 3 - 4 * part;
    return [state.x, side, state.z - 0.3 + lift];
  };
  function solve([x, y, z]) {
    const turn = Math.atan2(y, x);
    const [flat, high] = [Math.hypot(x, y), z + wrist - base];
    const far = Math.min(first + second - 1e-4, Math.hypot(flat, high));
    const elbow = Math.acos(Math.max(-1, Math.min(1, (far * far - first * first - second * second) / (2 * first * second))));
    const shoulder = Math.atan2(high, flat) + Math.atan2(second * Math.sin(elbow), first + second * Math.cos(elbow));
    return [turn, shoulder, elbow];
  }
  return {
    state, view: { distance: 8.5, azimuth: 0.7, elevation: 0.35, target: [0.6, 0, 0.6] },
    controls: [segments("path", "Trajetória", [[1, "Círculo"], [2, "Laço"], [3, "Pegar e largar"]]), slider("x", "Distância da peça", 1.2, 2.2, 0.05), slider("z", "Altura", 0.2, 1.1, 0.05), slider("speed", "Velocidade", 0.2, 2.5, 0.1)],
    changed: () => { trail = []; },
    play: { step(seconds) {
      clock += seconds * state.speed * 1.4;
      trail.push(goal(clock));
      if (trail.length > 330) trail.shift();
    } },
    parts() {
      const target = goal(clock);
      const [turn, shoulder, elbow] = solve(target);
      const out = (reach, z) => [Math.cos(turn) * reach, Math.sin(turn) * reach, z];
      const top = [0, 0, base];
      const knee = out(first * Math.cos(shoulder), base + first * Math.sin(shoulder));
      const hand = out(first * Math.cos(shoulder) + second * Math.cos(shoulder - elbow), base + first * Math.sin(shoulder) + second * Math.sin(shoulder - elbow));
      const grip = [hand[0], hand[1], hand[2] - wrist];
      return [...floor(3, 0), rod([0, 0, 0], [0, 0, 0.35], 0.42, SOFT), rod([0, 0, 0.35], top, 0.24, EMBER), ball(top, 0.27, EMBER), rod(top, knee, 0.15, EMBER), ball(knee, 0.2, INK), rod(knee, hand, 0.11, EMBER), ball(hand, 0.14, INK), rod(hand, grip, 0.05, SOFT), ball(grip, 0.09, GOLD), line(trail, GOLD, 3, 0.9)];
    },
    caption() {
      const [turn, shoulder, elbow] = solve(goal(clock)).map((angle) => decimal((angle * 180) / Math.PI, 0));
      return `Base ${turn}°, ombro ${shoulder}°, cotovelo ${elbow}°. A cinemática inversa refaz os três ângulos a cada quadro para a ponta seguir a linha dourada.`;
    },
  };
}

export function motor() {
  const state = { rpm: 60, crank: 0.45, rod: 1.4 };
  let turn = 0;
  const phases = [0, Math.PI, Math.PI, 0];
  const strokes = ["admissão", "compressão", "expansão", "escape"];
  const order = [0, 3, 1, 2];
  return {
    state, view: { distance: 9, azimuth: -0.9, elevation: 0.22 },
    controls: [slider("rpm", "Rotação mostrada", 10, 200, 5, "rpm"), slider("crank", "Manivela", 0.25, 0.6, 0.01), slider("rod", "Biela", 1.1, 1.9, 0.05)],
    play: { step(seconds) { turn += (seconds * state.rpm * 2 * Math.PI) / 60; } },
    parts() {
      const parts = [rod([-2.6, 0, -1.1], [-2.2, 0, -1.1], 0.1, SOFT), rod([2.2, 0, -1.1], [2.8, 0, -1.1], 0.1, SOFT), rod([2.8, 0, -1.1], [2.95, 0, -1.1], 0.8, SOFT)];
      phases.forEach((phase, i) => {
        const x = -1.65 + i * 1.1;
        const angle = turn + phase;
        const pin = [x, state.crank * Math.sin(angle), -1.1 + state.crank * Math.cos(angle)];
        const top = pin[2] + Math.sqrt(state.rod ** 2 - pin[1] ** 2);
        const stage = Math.floor((((turn / Math.PI + order[i]) % 4) + 4) % 4);
        const glow = ["#2FA9C4", "#6FBF73", "#E07B39", "#8D8791"][stage];
        parts.push(rod([x - 0.28, pin[1], pin[2]], [x + 0.28, pin[1], pin[2]], 0.09, INK), rod([x - 0.22, 0, -1.1], [x - 0.22, pin[1], pin[2]], 0.08, SOFT), rod([x + 0.22, 0, -1.1], [x + 0.22, pin[1], pin[2]], 0.08, SOFT), rod(pin, [x, 0, top], 0.07, EMBER), rod([x, 0, top - 0.12], [x, 0, top + 0.26], 0.4, GOLD));
        const roof = 1.45;
        if (roof - top - 0.26 > 0.03) parts.push(rod([x, 0, top + 0.27], [x, 0, roof], 0.4, glow, stage === 2 ? 0.95 : 0.4));
        parts.push(box([x, 0, roof + 0.12], [0.95, 0.95, 0.2], BLUE, 0.6));
        if (stage === 0) parts.push(arrow([x - 0.25, 0.1, roof + 0.9], [x - 0.25, 0.1, roof + 0.3], BLUE));
        if (stage === 3) parts.push(arrow([x + 0.25, 0.1, roof + 0.3], [x + 0.25, 0.1, roof + 0.9], SOFT));
      });
      for (let i = 0; i < 3; i++) parts.push(rod([-1.1 + i * 1.1 - 0.33, 0, -1.1], [-1.1 + i * 1.1 + 0.33, 0, -1.1], 0.1, SOFT));
      return parts;
    },
    caption() {
      const now = order.map((shift) => strokes[Math.floor((((turn / Math.PI + shift) % 4) + 4) % 4)]);
      return `Cilindros de 1 a 4: ${now.join(", ")}. Sempre há um na expansão, empurrando os outros três.`;
    },
  };
}
