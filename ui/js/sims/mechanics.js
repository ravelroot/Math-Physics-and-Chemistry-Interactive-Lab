import { decimal } from "../core/format.js";
import { BLUE, EMBER, GOLD, INK, PINK, SOFT } from "../engine/colors.js";
import { ball, line, rod, rungeKutta, slider } from "./shared.js";

const STEP = 1 / 240;

function clocked(advance) {
  let left = 0;
  return (seconds) => {
    left = Math.min(0.1, left + seconds);
    while (left >= STEP) {
      advance(STEP);
      left -= STEP;
    }
  };
}

export function pendulo() {
  const state = { a: 120, b: 100, d: 0.1, m: 1 };
  const g = 9.8;
  let arms = [];
  let trails = [];
  const slope = ([p, q, u, v]) => {
    const gap = p - q;
    const low = 2 + state.m - state.m * Math.cos(2 * gap);
    return [u, v,
      (-g * (2 + state.m) * Math.sin(p) - state.m * g * Math.sin(p - 2 * q) - 2 * Math.sin(gap) * state.m * (v * v + u * u * Math.cos(gap))) / low,
      (2 * Math.sin(gap) * (u * u * (1 + state.m) + g * (1 + state.m) * Math.cos(p) + v * v * state.m * Math.cos(gap))) / low];
  };
  const tips = ([p, q], y) => {
    const first = [1.3 * Math.sin(p), y, 1.3 - 1.3 * Math.cos(p)];
    return [[0, y, 1.3], first, [first[0] + 1.3 * Math.sin(q), y, first[2] - 1.3 * Math.cos(q)]];
  };
  function restart() {
    const turn = Math.PI / 180;
    arms = [[state.a * turn, state.b * turn, 0, 0], [(state.a + state.d) * turn, state.b * turn, 0, 0]];
    trails = [[], []];
  }
  restart();
  return {
    state, view: { distance: 8.5, azimuth: -1.3, elevation: 0.18 },
    controls: [slider("a", "Ângulo do primeiro braço", 0, 180, 1, "°"), slider("b", "Ângulo do segundo braço", 0, 180, 1, "°"), slider("d", "Diferença entre os dois pêndulos", 0.001, 5, 0.001, "°"), slider("m", "Massa da ponta", 0.2, 3, 0.1)],
    changed: restart,
    play: { step: clocked((step) => {
      arms = arms.map((arm) => rungeKutta(arm, step, slope));
      arms.forEach((arm, i) => {
        const tip = tips(arm, i * 0.5 - 0.25)[2];
        const last = trails[i].at(-1);
        if (!last || Math.hypot(tip[0] - last[0], tip[2] - last[2]) > 0.05) trails[i].push(tip);
        if (trails[i].length > 260) trails[i].shift();
      });
    }) },
    parts() {
      return arms.flatMap((arm, i) => {
        const [top, middle, tip] = tips(arm, i * 0.5 - 0.25);
        const color = i ? EMBER : BLUE;
        return [rod(top, middle, 0.035, SOFT), rod(middle, tip, 0.035, SOFT), ball(top, 0.07, INK), ball(middle, 0.15, color), ball(tip, 0.12 + 0.05 * state.m, color), line(trails[i], color, 2.6, 0.75)];
      });
    },
    caption() {
      const [p, q] = arms;
      const [one, two] = [tips(p, 0)[2], tips(q, 0)[2]];
      const gap = Math.hypot(one[0] - two[0], one[2] - two[2]);
      return `Começaram com ${decimal(state.d, 3)}° de diferença. Agora as pontas estão a ${decimal(gap, 2)} de distância. ${gap > 0.8 ? "O futuro já não se parece em nada." : "Por enquanto andam juntos."}`;
    },
  };
}

export function lorenz() {
  const state = { sigma: 10, rho: 28, beta: 2.7 };
  let paths = [];
  const slope = ([x, y, z]) => [state.sigma * (y - x), x * (state.rho - z) - y, x * y - state.beta * z];
  const place = ([x, y, z]) => [x * 0.085, y * 0.085, (z - 25) * 0.085];
  function restart() { paths = [0, 0.001, 0.002].map((shift) => ({ now: [1 + shift, 1, 20], trail: [] })); }
  restart();
  return {
    state, view: { distance: 8, azimuth: 0.9, elevation: 0.2 },
    controls: [slider("rho", "Aquecimento ρ", 5, 60, 0.5), slider("sigma", "Viscosidade σ", 4, 18, 0.5), slider("beta", "Forma β", 1, 4, 0.05)],
    changed: restart,
    play: { step: clocked((step) => paths.forEach((path) => {
      path.now = rungeKutta(path.now, step, slope);
      const spot = place(path.now);
      const last = path.trail.at(-1);
      if (!last || Math.hypot(spot[0] - last[0], spot[1] - last[1], spot[2] - last[2]) > 0.03) path.trail.push(spot);
      if (path.trail.length > 1500) path.trail.shift();
    })) },
    parts: () => paths.flatMap(({ now, trail }, i) => [line(trail, [BLUE, EMBER, GOLD][i], 2, 0.8), ball(place(now), 0.09, [BLUE, EMBER, GOLD][i])]),
    caption: () => (state.rho < 24 ? "Com pouco aquecimento, tudo acaba parado num ponto." : "Três partículas saíram quase do mesmo lugar, com um milésimo de diferença. Em pouco tempo cada uma está em um lado da borboleta."),
  };
}

export function orbitas() {
  const state = { mass: 1, moon: 0.03, speed: 1 };
  let bodies = [];
  const looks = () => [[GOLD, 0.42], [BLUE, 0.13], [EMBER, 0.1], [PINK, 0.17]];
  function restart() {
    const circle = (r, m, tilt) => ({ m, at: [r, 0, 0], v: [0, Math.sqrt(10 / r) * Math.cos(tilt), Math.sqrt(10 / r) * Math.sin(tilt)], trail: [] });
    bodies = [{ m: 10 * state.mass, at: [0, 0, 0], v: [0, 0, 0], trail: [] }, circle(1.5, 0.01, 0), circle(2.4, state.moon * 10, 0.06), circle(3.8, 0.05, -0.1)];
    const total = bodies.reduce((sum, { m }) => sum + m, 0);
    const drift = [0, 1, 2].map((k) => bodies.reduce((sum, { m, v }) => sum + m * v[k], 0) / total);
    for (const body of bodies) body.v = body.v.map((value, k) => value - drift[k]);
  }
  const pull = () => bodies.map((body) => bodies.reduce((sum, other) => {
    if (other === body) return sum;
    const gap = other.at.map((value, k) => value - body.at[k]);
    const far = (Math.hypot(...gap) ** 2 + 0.004) ** 1.5;
    return sum.map((value, k) => value + (other.m * gap[k]) / far);
  }, [0, 0, 0]));
  restart();
  const step = clocked((small) => {
    const before = pull();
    bodies.forEach((body, i) => { body.v = body.v.map((v, k) => v + (before[i][k] * small) / 2); body.at = body.at.map((x, k) => x + body.v[k] * small); });
    const after = pull();
    bodies.forEach((body, i) => { body.v = body.v.map((v, k) => v + (after[i][k] * small) / 2); });
  });
  return {
    state, view: { distance: 11, azimuth: 0.7, elevation: 0.55 },
    controls: [slider("mass", "Massa da estrela", 0.3, 2, 0.05), slider("moon", "Massa do segundo planeta", 0.001, 0.3, 0.001), slider("speed", "Velocidade do tempo", 0.2, 2, 0.1)],
    changed: (control) => { if (control.key !== "speed") restart(); },
    play: { step(seconds) {
      step(seconds * state.speed);
      for (const body of bodies) { body.trail.push(body.at); if (body.trail.length > 420) body.trail.shift(); }
    } },
    parts: () => bodies.flatMap(({ at, trail }, i) => [ball(at, looks()[i][1], looks()[i][0]), line(trail, looks()[i][0], 1.8, 0.7)]),
    caption() {
      const speed = Math.hypot(...bodies[1].v);
      return `Cada corpo puxa todos os outros. ${state.mass < 0.55 ? "Estrela leve demais: os planetas escapam." : state.moon > 0.12 ? "O segundo planeta é tão pesado que bagunça as órbitas." : "O sistema é estável."} O planeta de dentro anda a ${decimal(speed, 2)}.`;
    },
  };
}
