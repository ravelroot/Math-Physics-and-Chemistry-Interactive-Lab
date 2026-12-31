import { decimal } from "../core/format.js";
import { heatColor } from "../engine/plane.js";
import { BLUE, EMBER, GOLD, GREEN, INK, SOFT } from "../engine/colors.js";
import { choice, range, stepper } from "./steps.js";

export function mandelbrot() {
  const state = { zoom: 0, detail: 80, julia: 0 };
  const [cx, cy] = [-0.743643887, 0.131825904];
  return {
    state, ratio: 2, controls: [choice("julia", "Conjunto", [[0, "Mandelbrot"], [1, "Julia"]]), range("zoom", "Aproximação", 0, 10, 0.1, (v) => `${decimal(2 ** v, 0)}×`), range("detail", "Repetições", 20, 240, 10)],
    play: { seconds: 16, loop: true, get: () => state.zoom / 10, set: (part) => { state.zoom = part * 10; } },
    draw(pen) {
      const [columns, rows] = [Math.min(420, Math.round(pen.w / 2.4)), Math.min(210, Math.round(pen.h / 2.4))];
      const span = 3.4 / 2 ** state.zoom;
      const blend = Math.min(1, state.zoom / 2.5);
      const [mx, my] = state.julia ? [0, 0] : [-0.6 + (cx + 0.6) * blend, cy * blend];
      const limit = state.detail;
      pen.raster(columns, rows, 0, 0, pen.w, pen.h, (i, j, data, at) => {
        const [px, py] = [mx + (i / columns - 0.5) * span, my - ((j / rows - 0.5) * span * pen.h) / pen.w];
        let [x, y] = state.julia ? [px, py] : [0, 0];
        const [a, b] = state.julia ? [-0.79, 0.156] : [px, py];
        let n = 0;
        while (n < limit && x * x + y * y < 16) { [x, y] = [x * x - y * y + a, 2 * x * y + b]; n++; }
        if (n === limit) data.set([0, 0, 0, 255], at);
        else { const [r, g, blue] = heatColor(((n + 1 - Math.log2(Math.log2(x * x + y * y + 1.0001) / 2 + 0.01)) / 34) % 1); data.set([r, g, blue, 255], at); }
      });
    },
    caption: () => (state.julia ? "No conjunto de Julia, c fica fixo e o ponto de partida muda. O desenho se repete em toda escala." : `Aproximação de ${decimal(2 ** state.zoom, 0)} vezes na borda. Preto são os pontos que nunca escapam, e a borda nunca fica lisa.`),
  };
}

const KINDS = { koch: ["Koch", 5, Math.log(4) / Math.log(3)], sierpinski: ["Sierpinski", 7, Math.log(3) / Math.log(2)], arvore: ["Árvore", 10, null], dragao: ["Dragão", 13, 2], tapete: ["Tapete", 4, Math.log(8) / Math.log(3)] };

export function fractal(first = "koch") {
  const state = { kind: first, n: 3 };
  const most = () => KINDS[state.kind][1];
  return {
    state, ratio: 2, controls: [choice("kind", "Fractal", Object.entries(KINDS).map(([key, [name]]) => [key, name])), range("n", "Repetições", 0, 13, 1)],
    prepare() { state.n = Math.min(state.n, most()); },
    play: { seconds: 7, loop: true, get: () => state.at ?? 0, set: (part) => { state.at = part; state.n = Math.min(most(), Math.floor(part * (most() + 1))); } },
    draw(pen) {
      const n = Math.round(state.n);
      const [mx, my] = [pen.w / 2, pen.h / 2];
      if (state.kind === "koch") {
        const r = pen.h * 0.44;
        let points = [0, 1, 2, 0].map((k) => [mx + r * Math.cos((k * 2 * Math.PI) / 3 - Math.PI / 2), my + r * Math.sin((k * 2 * Math.PI) / 3 - Math.PI / 2)]);
        for (let i = 0; i < n; i++) points = points.flatMap(([x, y], k) => {
          if (k === points.length - 1) return [[x, y]];
          const [dx, dy] = [(points[k + 1][0] - x) / 3, (points[k + 1][1] - y) / 3];
          return [[x, y], [x + dx, y + dy], [x + dx + dx / 2 + dy * 0.866, y + dy + dy / 2 - dx * 0.866], [x + 2 * dx, y + 2 * dy]];
        });
        pen.shape(points, BLUE, 0.25);
        pen.line(points, { color: BLUE, width: n > 3 ? 1.4 : 2.4 });
      } else if (state.kind === "sierpinski") {
        const side = pen.h * 0.98;
        const split = (x, y, size, depth) => {
          if (!depth) { pen.shape([[x, y], [x + size, y], [x + size / 2, y - size * 0.866]], EMBER); return; }
          split(x, y, size / 2, depth - 1);
          split(x + size / 2, y, size / 2, depth - 1);
          split(x + size / 4, y - size * 0.433, size / 2, depth - 1);
        };
        split(mx - side / 2, pen.h * 0.93, side, n);
      } else if (state.kind === "arvore") {
        const grow = (x, y, size, turn, depth) => {
          if (depth < 0) return;
          const [a, b] = [x + size * Math.cos(turn), y - size * Math.sin(turn)];
          pen.line([[x, y], [a, b]], { color: depth < 2 ? GREEN : SOFT, width: 1 + depth * 0.7 });
          grow(a, b, size * 0.74, turn + 0.45, depth - 1);
          grow(a, b, size * 0.74, turn - 0.45, depth - 1);
        };
        grow(mx, pen.h * 0.97, pen.h * 0.25, Math.PI / 2, n);
      } else if (state.kind === "tapete") {
        const side = pen.h * 0.92;
        const cut = (x, y, size, depth) => {
          if (!depth) { pen.rect(x, y, size + 0.4, size + 0.4, GOLD); return; }
          for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== 1 || j !== 1) cut(x + (i * size) / 3, y + (j * size) / 3, size / 3, depth - 1);
        };
        cut(mx - side / 2, my - side / 2, side, n);
      } else {
        let turns = [];
        for (let i = 0; i < n; i++) turns = [...turns, 1, ...[...turns].reverse().map((way) => -way)];
        const size = (pen.h * 0.62) / 2 ** (n / 2);
        let turn = (-n * Math.PI) / 4;
        const points = [[pen.w * 0.36, my + pen.h * 0.06]];
        for (let i = 0; i <= turns.length; i++) {
          const [x, y] = points.at(-1);
          points.push([x + size * Math.cos(turn), y + size * Math.sin(turn)]);
          turn += ((turns[i] ?? 0) * Math.PI) / 2;
        }
        pen.line(points, { color: BLUE, width: n > 9 ? 1.2 : 2.2 });
      }
    },
    caption() {
      const [name, , size] = KINDS[state.kind];
      const facts = { koch: `São ${decimal(3 * 4 ** state.n, 0)} lados e o perímetro já cresceu ${decimal((4 / 3) ** state.n, 2)} vezes. A área não passa de 8/5 da inicial.`, sierpinski: `Restam ${decimal(3 ** state.n, 0)} triângulos e ${decimal(100 * 0.75 ** state.n, 1)}% da área.`, arvore: `São ${decimal(2 ** state.n, 0)} galhos na ponta, todos cópias menores do tronco.`, dragao: `São ${decimal(2 ** state.n, 0)} dobras de uma tira de papel.`, tapete: `Restam ${decimal(100 * (8 / 9) ** state.n, 1)}% da área.` };
      return `${name}, repetição ${Math.round(state.n)}. ${facts[state.kind]}${size ? ` Dimensão ${decimal(size, 3)}.` : ""}`;
    },
  };
}

const PATTERNS = {
  planador: ["Planador", [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]]],
  canhao: ["Canhão", [[24, 0], [22, 1], [24, 1], [12, 2], [13, 2], [20, 2], [21, 2], [34, 2], [35, 2], [11, 3], [15, 3], [20, 3], [21, 3], [34, 3], [35, 3], [0, 4], [1, 4], [10, 4], [16, 4], [20, 4], [21, 4], [0, 5], [1, 5], [10, 5], [14, 5], [16, 5], [17, 5], [22, 5], [24, 5], [10, 6], [16, 6], [24, 6], [11, 7], [15, 7], [12, 8], [13, 8]]],
  acaso: ["Ao acaso", null],
};

export function vida() {
  const [columns, rows] = [72, 34];
  const state = { kind: "canhao", age: 0 };
  let cells = new Uint8Array(columns * rows);
  let shown = "";
  let wait = 0;
  function plant() {
    cells = new Uint8Array(columns * rows);
    const list = PATTERNS[state.kind][1];
    if (list) for (const [x, y] of list) cells[(y + 4) * columns + x + 6] = 1;
    else cells = cells.map(() => (Math.random() < 0.28 ? 1 : 0));
    state.age = 0;
    shown = state.kind;
  }
  function tick() {
    const next = new Uint8Array(cells.length);
    for (let y = 0; y < rows; y++) for (let x = 0; x < columns; x++) {
      let near = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (i || j) near += cells[((y + j + rows) % rows) * columns + ((x + i + columns) % columns)];
      next[y * columns + x] = near === 3 || (near === 2 && cells[y * columns + x]) ? 1 : 0;
    }
    cells = next;
    state.age++;
  }
  return {
    state, ratio: columns / rows, controls: [choice("kind", "Começo", Object.entries(PATTERNS).map(([key, [name]]) => [key, name])), { kind: "button", label: "Recomeçar", run: plant }],
    prepare() { if (shown !== state.kind) plant(); },
    play: { step(seconds) { wait += seconds; while (wait > 0.07) { wait -= 0.07; tick(); } } },
    draw(pen) {
      const size = pen.w / columns;
      cells.forEach((on, i) => { if (on) pen.rect((i % columns) * size + 0.5, Math.floor(i / columns) * size + 0.5, size - 1, size - 1, INK); });
    },
    caption: () => `Geração ${state.age}, com ${cells.reduce((a, b) => a + b, 0)} células vivas. Nasce com 3 vizinhas, continua com 2 ou 3, e morre no resto.`,
  };
}
