import { h } from "../core/dom.js";
import { decimal } from "../core/format.js";
import { BLUE, EMBER, FAINT, GOLD, PANEL, PINK, SOFT, WELL } from "../engine/colors.js";
import { choice, range, stepper } from "./steps.js";

export function mosaico() {
  const state = { n: 6, t: 99 };
  const names = { 3: "Triângulos", 4: "Quadrados", 5: "Pentágonos", 6: "Hexágonos" };
  return {
    state, ratio: 2.1, controls: [choice("n", "Polígono", Object.entries(names).map(([key, name]) => [Number(key), name]))], play: stepper(state, "t", 40, 0.12),
    draw(pen) {
      const { n } = state;
      const size = Math.min(pen.w, pen.h * 2) * 0.075;
      const r = size / (2 * Math.sin(Math.PI / n)) * (n === 6 ? 1 : 1.3);
      const side = 2 * r * Math.sin(Math.PI / n);
      const [mx, my] = [pen.w / 2, pen.h / 2];
      const poly = (x, y, turn, color) => {
        const points = Array.from({ length: n }, (_, k) => [x + r * Math.cos(turn + (k * 2 * Math.PI) / n), y + r * Math.sin(turn + (k * 2 * Math.PI) / n)]);
        pen.shape(points, color, 0.8, { color: PANEL, width: 2, alpha: 1 });
      };
      const tiles = [];
      const colors = [BLUE, EMBER, PINK];
      if (n === 5) {
        const fit = [0, 1, 2].map((k) => (k * 3 * Math.PI) / 5);
        fit.forEach((turn, k) => tiles.push([mx + r * Math.cos(turn), my + r * Math.sin(turn), turn + Math.PI, colors[k]]));
      } else for (let i = -14; i <= 14; i++) for (let j = -10; j <= 10; j++) {
        if (n === 4) tiles.push([mx + i * side, my + j * side, Math.PI / 4, colors[(i + j + 60) % 2]]);
        if (n === 6) tiles.push([mx + (i + (j % 2 ? 0.5 : 0)) * side * Math.sqrt(3), my + j * side * 1.5, Math.PI / 2, colors[(((i - Math.floor(j / 2)) + 2 * j) % 3 + 3) % 3]]);
        if (n === 3) { const up = (i + j) % 2 === 0; tiles.push([mx + (i * side) / 2, my + j * side * 0.866 + (up ? 0.144 : -0.144) * side, up ? -Math.PI / 2 : Math.PI / 2, up ? BLUE : EMBER]); }
      }
      const seen = tiles.filter(([x, y]) => Math.abs(x - mx) < mx + r && Math.abs(y - my) < my + r);
      seen.sort((a, b) => Math.hypot(a[0] - mx, a[1] - my) - Math.hypot(b[0] - mx, b[1] - my));
      const shown = n === 5 ? 3 : Math.round((state.t / 40) ** 2 * seen.length) + 1;
      seen.slice(0, state.t > 40 ? seen.length : shown).forEach((tile) => poly(...tile));
      if (n === 5) { const [from, to] = [(3 * 3 * Math.PI) / 5 - (3 * Math.PI) / 10, 2 * Math.PI - (3 * Math.PI) / 10]; pen.line([[mx + r * Math.cos(from), my + r * Math.sin(from)], [mx, my], [mx + r * Math.cos(to), my + r * Math.sin(to)]], { color: GOLD, width: 3 }); pen.text("36°", mx + r * 0.8 * Math.cos((from + to) / 2), my + r * 0.8 * Math.sin((from + to) / 2) + 5, { align: "center", color: GOLD, weight: 650 }); }
    },
    caption: () => { const angle = 180 - 360 / state.n; const fit = 360 / angle; return Number.isInteger(fit) ? `Cada canto mede ${decimal(angle)}°. Em volta de um ponto cabem ${fit}: ${fit} × ${decimal(angle)}° = 360°. O plano fica coberto.` : `Cada canto mede ${decimal(angle)}°. Três somam ${decimal(3 * angle)}° e quatro passam de 360°. Sobra uma fresta de 36° e o plano não fecha.`; },
  };
}

export function poincare() {
  const state = { s: 0.6 };
  const corner = (k) => [state.s * Math.cos((k * 2 * Math.PI) / 3 + Math.PI / 2), state.s * Math.sin((k * 2 * Math.PI) / 3 + Math.PI / 2)];
  function geodesic([ax, ay], [bx, by], steps = 40) {
    const move = ([x, y], [cx, cy], way) => { const [dx, dy] = way > 0 ? [cx, cy] : [-cx, -cy]; const [nx, ny, ux, uy] = [x + dx, y + dy, 1 + dx * x + dy * y, dx * y - dy * x]; const size = ux * ux + uy * uy; return [(nx * ux + ny * uy) / size, (ny * ux - nx * uy) / size]; };
    const [ex, ey] = move([bx, by], [ax, ay], -1);
    const r = Math.hypot(ex, ey);
    const full = Math.atanh(Math.min(0.999999, r));
    return Array.from({ length: steps + 1 }, (_, i) => { const reach = Math.tanh((full * i) / steps); return move([(ex / r) * reach, (ey / r) * reach], [ax, ay], 1); });
  }
  const angle = () => {
    const [a, b, c] = [corner(0), corner(1), corner(2)];
    const way = (to) => { const line = geodesic(a, to, 200); return Math.atan2(line[1][1] - a[1], line[1][0] - a[0]); };
    let gap = Math.abs(way(b) - way(c));
    if (gap > Math.PI) gap = 2 * Math.PI - gap;
    return (gap * 180) / Math.PI;
  };
  return {
    state, ratio: 2, controls: [range("s", "Tamanho do triângulo", 0.08, 0.97, 0.01)], play: { seconds: 8, loop: true, get: () => state.at ?? 0, set: (part) => { state.at = part; state.s = 0.08 + 0.89 * (0.5 - 0.5 * Math.cos(part * 2 * Math.PI)); } },
    draw(pen) {
      const r = pen.h * 0.46;
      const at = ([x, y]) => [pen.w / 2 + x * r, pen.h / 2 - y * r];
      pen.dot(pen.w / 2, pen.h / 2, r, { fill: WELL, stroke: SOFT });
      for (let ring = 1; ring < 6; ring++) for (let k = 0; k < 24; k++) { const [d, turn] = [Math.tanh(ring * 0.45), (k * Math.PI) / 12]; pen.dot(...at([d * Math.cos(turn), d * Math.sin(turn)]), 3.4 * (1 - d * d) + 0.4, { fill: FAINT }); }
      const sides = [0, 1, 2].map((k) => geodesic(corner(k), corner((k + 1) % 3)));
      pen.shape(sides.flat().map(at), BLUE, 0.35);
      sides.forEach((line) => pen.line(line.map(at), { color: BLUE, width: 3 }));
      [0, 1, 2].forEach((k) => pen.dot(...at(corner(k)), 6, { fill: GOLD }));
    },
    caption: () => { const one = angle(); return `Cada ângulo mede ${decimal(one, 1)}° e a soma é ${decimal(3 * one, 1)}°, menor que 180°. Faltam ${decimal(180 - 3 * one, 1)}°, e essa falta é proporcional à área.`; },
  };
}

export function raster() {
  const [columns, rows] = [30, 14];
  const state = { x: 26, y: 9, t: 99 };
  const cells = () => {
    const list = [];
    let [x, y] = [2, 2];
    const [dx, dy] = [Math.abs(state.x - x), -Math.abs(state.y - y)];
    const [sx, sy] = [Math.sign(state.x - x), Math.sign(state.y - y)];
    let error = dx + dy;
    for (;;) {
      list.push([x, y]);
      if (x === state.x && y === state.y) return list;
      const twice = 2 * error;
      if (twice >= dy) { error += dy; x += sx; }
      if (twice <= dx) { error += dx; y += sy; }
    }
  };
  return {
    state, ratio: columns / rows, controls: [range("x", "Coluna final", 2, columns - 2, 1), range("y", "Linha final", 0, rows - 1, 1)], play: stepper(state, "t", () => cells().length, 0.15),
    draw(pen) {
      const size = pen.w / columns;
      const at = ([x, y]) => [(x + 0.5) * size, pen.h - (y + 0.5) * size];
      cells().slice(0, Math.max(1, Math.ceil(state.t))).forEach(([x, y]) => pen.rect(x * size + 1, pen.h - (y + 1) * size + 1, size - 2, size - 2, BLUE));
      for (let i = 0; i <= columns; i++) pen.line([[i * size, 0], [i * size, pen.h]], { color: FAINT, width: 1, alpha: 0.5 });
      for (let j = 0; j <= rows; j++) pen.line([[0, j * size], [pen.w, j * size]], { color: FAINT, width: 1, alpha: 0.5 });
      pen.line([at([2, 2]), at([state.x, state.y])], { color: GOLD, width: 3 });
    },
    caption: () => `A reta ideal, em amarelo, vira ${cells().length} pixels. O algoritmo de Bresenham escolhe o pixel mais próximo só com somas de números inteiros.`,
  };
}

export function brilho() {
  const state = { a: 40, ambient: 0.12, diffuse: 0.75, shine: 0.6, power: 32 };
  return {
    state, ratio: 2.2, controls: [range("a", "Posição da luz", -180, 180, 5, (v) => `${v}°`), range("ambient", "Luz ambiente", 0, 0.6, 0.02), range("diffuse", "Difusa (Lambert)", 0, 1, 0.05), range("shine", "Especular (Phong)", 0, 1, 0.05), range("power", "Expoente do brilho", 2, 120, 2)],
    play: { seconds: 8, loop: true, get: () => (state.a + 180) / 360, set: (part) => { state.a = Math.round(part * 72) * 5 - 180; } },
    draw(pen) {
      const turn = (state.a * Math.PI) / 180;
      const light = [Math.sin(turn) * 0.8, 0.55, Math.cos(turn) * 0.8];
      const size = Math.hypot(...light);
      const [lx, ly, lz] = light.map((v) => v / size);
      const [columns, rows] = [Math.round(pen.w / 2.5), Math.round(pen.h / 2.5)];
      const r = rows * 0.42;
      pen.raster(columns, rows, 0, 0, pen.w, pen.h, (i, j, data, at) => {
        const [x, y] = [(i - columns / 2) / r, (rows / 2 - j) / r];
        const inside = 1 - x * x - y * y;
        if (inside < 0) return;
        const z = Math.sqrt(inside);
        const flat = Math.max(0, x * lx + y * ly + z * lz);
        const mirror = Math.max(0, 2 * flat * z - lz);
        const spot = flat > 0 ? state.shine * mirror ** state.power * 255 : 0;
        const body = state.ambient + state.diffuse * flat;
        data.set([224 * body + spot, 123 * body + spot, 57 * body + spot, 255], at);
      });
    },
    caption: () => "A parte fosca depende do ângulo entre a luz e a superfície. A mancha branca aparece onde o reflexo aponta para o olho. O expoente alto deixa a mancha pequena, como em metal polido.",
  };
}

const KERNELS = { borda: ["Bordas", [0, -1, 0, -1, 4, -1, 0, -1, 0], 1], desfoque: ["Desfoque", Array(9).fill(1), 9], nitidez: ["Nitidez", [0, -1, 0, -1, 5, -1, 0, -1, 0], 1], relevo: ["Relevo", [-2, -1, 0, -1, 1, 1, 0, 1, 2], 1] };

export function convolucao() {
  const size = 24;
  const source = Array.from({ length: size * size }, (_, k) => { const [x, y] = [(k % size) - 11.5, Math.floor(k / size) - 11.5]; const d = Math.hypot(x, y); const eye = Math.hypot(Math.abs(x) - 3.6, y + 2.6) < 1.5; const mouth = Math.abs(Math.hypot(x, y + 0.5) - 5.4) < 0.9 && y > 1.6; return d > 9.6 ? 0.1 : eye || mouth ? 0.15 : 0.85; });
  const state = { kind: "borda", t: size * size };
  const pick = (x, y) => source[Math.min(size - 1, Math.max(0, y)) * size + Math.min(size - 1, Math.max(0, x))];
  const result = (x, y) => { const [, kernel, total] = KERNELS[state.kind]; let sum = 0; for (let k = 0; k < 9; k++) sum += kernel[k] * pick(x + (k % 3) - 1, y + Math.floor(k / 3) - 1); return sum / total; };
  return {
    state, ratio: 2.3, controls: [choice("kind", "Filtro", Object.entries(KERNELS).map(([key, [name]]) => [key, name]))], play: stepper(state, "t", size * size, 0.012),
    draw(pen) {
      const side = Math.min(pen.h - 30, pen.w * 0.36);
      const cell = side / size;
      const [ax, bx, y0] = [pen.w * 0.05, pen.w * 0.95 - side, (pen.h - side) / 2];
      const gray = (value) => { const v = Math.round(Math.min(1, Math.max(0, value)) * 255); return `rgb(${v} ${v} ${v})`; };
      const now = Math.min(size * size - 1, Math.floor(state.t));
      for (let k = 0; k < size * size; k++) {
        const [x, y] = [k % size, Math.floor(k / size)];
        pen.rect(ax + x * cell, y0 + y * cell, cell + 0.5, cell + 0.5, gray(source[k]));
        if (k <= now) pen.rect(bx + x * cell, y0 + y * cell, cell + 0.5, cell + 0.5, gray(state.kind === "relevo" ? result(x, y) / 2 + 0.1 : result(x, y)));
      }
      const [x, y] = [now % size, Math.floor(now / size)];
      pen.frame(ax + (x - 1) * cell, y0 + (y - 1) * cell, cell * 3, cell * 3, GOLD, 2.5);
      pen.frame(bx + x * cell, y0 + y * cell, cell, cell, GOLD, 2.5);
      const box = Math.min(38, pen.w * 0.05);
      const kernel = KERNELS[state.kind][1];
      kernel.forEach((value, k) => { const [kx, ky] = [pen.w / 2 + ((k % 3) - 1.5) * box, pen.h / 2 + (Math.floor(k / 3) - 1.5) * box]; pen.frame(kx, ky, box, box, SOFT, 1); pen.text(decimal(value), kx + box / 2, ky + box / 2 + 6, { align: "center", weight: 600 }); });
    },
    caption: () => `${KERNELS[state.kind][0]}: cada pixel novo é a soma dos nove vizinhos vezes os pesos do meio${KERNELS[state.kind][2] > 1 ? ", dividida por 9" : ""}. É a conta básica dos filtros de foto e das redes que enxergam.`,
  };
}

const SAMPLE = "G0 X10 Y10\nG1 X70 Y10\nG1 X70 Y30\nG3 X50 Y50 R20\nG1 X10 Y50\nG1 X10 Y10\nG0 X30 Y30\nG2 X30 Y30 I8 J0";

export function readGcode(source) {
  const moves = [];
  let [x, y, mode] = [0, 0, 0];
  for (const [index, raw] of source.split("\n").entries()) {
    const line = raw.trim().toUpperCase();
    if (!line) continue;
    const words = Object.fromEntries([...line.matchAll(/([A-Z])\s*(-?\d+(?:\.\d+)?)/g)].map(([, letter, value]) => [letter, Number(value)]));
    if (!Object.keys(words).length) throw new SyntaxError(`Linha ${index + 1}: não entendi "${raw.trim()}"`);
    if ("G" in words) mode = words.G;
    if (![0, 1, 2, 3].includes(mode)) throw new SyntaxError(`Linha ${index + 1}: use G0, G1, G2 ou G3`);
    const [nx, ny] = [words.X ?? x, words.Y ?? y];
    if (mode < 2) moves.push({ line: index, cut: mode === 1, points: [[x, y], [nx, ny]] });
    else {
      const way = mode === 2 ? -1 : 1;
      let [cx, cy] = [x + (words.I ?? 0), y + (words.J ?? 0)];
      if ("R" in words) {
        const [mx, my, half] = [(x + nx) / 2, (y + ny) / 2, Math.hypot(nx - x, ny - y) / 2];
        if (half < 1e-9 || words.R < half - 1e-6) throw new SyntaxError(`Linha ${index + 1}: o raio não alcança o ponto final`);
        const rise = Math.sqrt(Math.max(0, words.R ** 2 - half ** 2));
        [cx, cy] = [mx - (way * rise * (ny - y)) / (2 * half), my + (way * rise * (nx - x)) / (2 * half)];
      }
      const r = Math.hypot(x - cx, y - cy);
      if (r < 1e-9) throw new SyntaxError(`Linha ${index + 1}: faltou o centro (I, J) ou o raio (R)`);
      const from = Math.atan2(y - cy, x - cx);
      let to = Math.atan2(ny - cy, nx - cx);
      if (way > 0) while (to <= from + 1e-9) to += 2 * Math.PI;
      else while (to >= from - 1e-9) to -= 2 * Math.PI;
      moves.push({ line: index, cut: true, points: Array.from({ length: 61 }, (_, i) => { const turn = from + ((to - from) * i) / 60; return [cx + r * Math.cos(turn), cy + r * Math.sin(turn)]; }) });
    }
    [x, y] = [nx, ny];
  }
  return moves.map((move) => ({ ...move, size: move.points.slice(1).reduce((sum, point, i) => sum + Math.hypot(point[0] - move.points[i][0], point[1] - move.points[i][1]), 0) }));
}

export function gcode() {
  const state = { t: 1, feed: 600, source: SAMPLE, moves: readGcode(SAMPLE), problem: "" };
  const total = () => state.moves.reduce((sum, move) => sum + move.size, 0);
  return {
    state, ratio: 2.2, controls: [range("feed", "Avanço de corte", 100, 2000, 50, (v) => `${decimal(v, 0)} mm/min`)],
    play: { seconds: 9, loop: true, get: () => state.t, set: (part) => { state.t = part; } },
    extra: (changed) => h("label", { class: "control wide gcode" }, h("span", { class: "control-head" }, "Programa"), h("textarea", { rows: 8, spellcheck: "false", "aria-label": "Programa em código G", onInput: (event) => {
      try {
        state.moves = readGcode(event.target.value);
        state.problem = "";
      } catch (error) {
        state.problem = error.message;
      }
      changed();
    } }, SAMPLE)),
    draw(pen) {
      const all = [[0, 0], ...state.moves.flatMap((move) => move.points)];
      const [x0, x1, y0, y1] = [Math.min(...all.map((p) => p[0])), Math.max(...all.map((p) => p[0])), Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[1]))];
      const unit = Math.min((pen.w - 80) / Math.max(1, x1 - x0), (pen.h - 60) / Math.max(1, y1 - y0));
      const at = ([x, y]) => [pen.w / 2 + (x - (x0 + x1) / 2) * unit, pen.h / 2 - (y - (y0 + y1) / 2) * unit];
      let left = state.t * total();
      let tool = at([0, 0]);
      for (const move of state.moves) {
        const style = move.cut ? { color: EMBER, width: 5 } : { color: SOFT, width: 1.5, dash: [6, 6] };
        pen.line(move.points.map(at), { ...style, alpha: 0.18 });
        if (left <= 0) continue;
        const count = Math.max(1, Math.ceil((Math.min(1, left / (move.size || 1))) * (move.points.length - 1)));
        const part = move.points.length === 2 ? Math.min(1, left / (move.size || 1)) : 1;
        const run = move.points.slice(0, count + 1);
        if (move.points.length === 2) run[1] = [0, 1].map((k) => move.points[0][k] + (move.points[1][k] - move.points[0][k]) * part);
        pen.line(run.map(at), style);
        tool = at(run.at(-1));
        left -= move.size;
      }
      pen.dot(...tool, 9, { fill: GOLD, stroke: PANEL });
      pen.text("0; 0", at([0, 0])[0] + 8, at([0, 0])[1] - 6, { size: 12, color: SOFT });
    },
    caption: () => state.problem || `Corte de ${decimal(state.moves.filter((move) => move.cut).reduce((sum, move) => sum + move.size, 0), 1)} mm. A ${decimal(state.feed, 0)} mm/min leva ${decimal((60 * state.moves.filter((move) => move.cut).reduce((sum, move) => sum + move.size, 0)) / state.feed, 1)} segundos. G0 anda sem cortar, G1 corta reto, G2 e G3 cortam em arco.`,
  };
}
