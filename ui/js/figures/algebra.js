import { decimal } from "../core/format.js";
import { choose } from "../engine/expr.js";
import { BLUE, EMBER, FAINT, GOLD, GREEN, INK, OVER, PANEL, PINK, SOFT, channels } from "../engine/colors.js";
import { choice, range, stepper } from "./steps.js";

export function matriz(first = "1,2;3,4", second = "5,6;7,8") {
  const read = (text) => text.split(";").map((row) => row.split(",").map(Number));
  const [a, b] = [read(first), read(second)];
  const [rows, columns] = [a.length, b[0].length];
  const total = rows * columns;
  const state = { t: 0 };
  const cell = () => { const k = Math.min(total - 1, Math.floor(state.t)); return [Math.floor(k / columns), k % columns]; };
  const value = (i, j) => a[i].reduce((sum, item, k) => sum + item * b[k][j], 0);
  return {
    state, ratio: 2.5, play: stepper(state, "t", total, 1.8), controls: [range("t", "Elemento calculado", 0, total - 1, 1, (v) => String(Math.floor(v) + 1))],
    draw(pen) {
      const wide = Math.min(74, (pen.w - 90) / (a[0].length + 2 * columns + 1.6));
      const [i, j] = cell();
      const grid = (x, data, paint) => {
        const tall = data.length * wide * 0.82;
        const y = (pen.h - tall) / 2;
        const size = data[0].length * wide;
        for (const [edge, way] of [[x, 1], [x + size, -1]]) pen.line([[edge + way * 9, y - 8], [edge, y - 8], [edge, y + tall + 8], [edge + way * 9, y + tall + 8]], { color: SOFT, width: 2 });
        data.forEach((row, r) => row.forEach((item, c) => {
          const tone = paint(r, c);
          if (tone) pen.rect(x + c * wide + 4, y + r * wide * 0.82 + 2, wide - 8, wide * 0.82 - 4, tone);
          pen.text(item === null ? "·" : decimal(item), x + (c + 0.5) * wide, y + (r + 0.5) * wide * 0.82 + 7, { align: "center", size: Math.min(20, wide * 0.34), weight: 600, color: tone ? OVER : INK });
        }));
        return x + size;
      };
      const span = (a[0].length + 2 * columns + 1.6) * wide;
      let x = (pen.w - span) / 2;
      x = grid(x, a, (r) => (r === i ? BLUE : null));
      pen.text("×", x + wide * 0.4, pen.h / 2 + 8, { align: "center", size: 24 });
      x = grid(x + wide * 0.8, b, (r, c) => (c === j ? EMBER : null));
      pen.text("=", x + wide * 0.4, pen.h / 2 + 8, { align: "center", size: 24 });
      grid(x + wide * 0.8, Array.from({ length: rows }, (_, r) => Array.from({ length: columns }, (_, c) => (r * columns + c <= i * columns + j ? value(r, c) : null))), (r, c) => (r === i && c === j ? PINK : null));
    },
    caption: () => { const [i, j] = cell(); return `Linha ${i + 1} vezes coluna ${j + 1}: ${a[i].map((item, k) => `${decimal(item)} × ${decimal(b[k][j])}`).join(" + ")} = ${decimal(value(i, j))}.`; },
  };
}

const TRIANGLE = { names: ["e", "r", "r²", "s", "sr", "sr²"], list: [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]] };

export function cayley(kind = "soma", size = "6") {
  const n = Number(size);
  const swap = kind === "triangulo";
  const names = swap ? TRIANGLE.names : kind === "produto" ? Array.from({ length: n - 1 }, (_, i) => String(i + 1)) : Array.from({ length: n }, (_, i) => String(i));
  const count = names.length;
  const table = names.map((_, i) => names.map((_, j) => {
    if (kind === "soma") return (i + j) % n;
    if (kind === "produto") return ((i + 1) * (j + 1)) % n;
    const made = TRIANGLE.list[j].map((k) => TRIANGLE.list[i][k]);
    return TRIANGLE.list.findIndex((item) => item.every((value, k) => value === made[k]));
  }));
  const text = (value) => (swap ? names[value] : String(value));
  const state = { a: 1, b: 2, t: 0 };
  const tone = (value) => `hsl(${Math.round((value * 360) / (swap ? 6 : n) + 190) % 360} 44% ${value === 0 ? 24 : 35}%)`;
  return {
    state, ratio: 2, controls: [range("a", "Linha", 0, count - 1, 1, (v) => names[v]), range("b", "Coluna", 0, count - 1, 1, (v) => names[v])],
    play: { seconds: count * count * 0.35, loop: true, get: () => state.t, set: (part) => { state.t = part; const k = Math.min(count * count - 1, Math.floor(part * count * count)); state.a = Math.floor(k / count); state.b = k % count; } },
    draw(pen) {
      const cell = Math.min(60, (pen.h - 20) / (count + 1));
      const [x0, y0] = [(pen.w - cell * (count + 1)) / 2, (pen.h - cell * (count + 1)) / 2];
      names.forEach((name, i) => {
        pen.text(name, x0 + (i + 1.5) * cell, y0 + cell * 0.65, { align: "center", weight: 650, color: i === state.b ? GOLD : SOFT, size: cell * 0.34 });
        pen.text(name, x0 + cell * 0.5, y0 + (i + 1.65) * cell, { align: "center", weight: 650, color: i === state.a ? GOLD : SOFT, size: cell * 0.34 });
      });
      table.forEach((row, i) => row.forEach((value, j) => {
        const [x, y] = [x0 + (j + 1) * cell, y0 + (i + 1) * cell];
        pen.rect(x + 1, y + 1, cell - 2, cell - 2, tone(value));
        if (i === state.a && j === state.b) pen.frame(x + 2, y + 2, cell - 4, cell - 4, GOLD, 3);
        pen.text(text(value), x + cell / 2, y + cell * 0.63, { align: "center", weight: 600, size: cell * 0.34, color: "#FFFFFF" });
      }));
    },
    caption: () => `${names[state.a]} ${kind === "soma" ? "+" : kind === "produto" ? "×" : "seguido de"} ${names[state.b]} = ${text(table[state.a][state.b])}. Cada elemento aparece uma vez em cada linha e em cada coluna, a marca de um grupo.`,
  };
}

function record(kind, source) {
  const list = [...source];
  const frames = [[[...list], [], new Set()]];
  const done = new Set();
  const snap = (...marks) => frames.push([[...list], marks, new Set(done)]);
  const swap = (i, j) => { [list[i], list[j]] = [list[j], list[i]]; };
  if (kind === "bolha") for (let end = list.length - 1; end > 0; end--) { for (let i = 0; i < end; i++) { snap(i, i + 1); if (list[i] > list[i + 1]) { swap(i, i + 1); snap(i, i + 1); } } done.add(end); }
  else if (kind === "insercao") for (let i = 1; i < list.length; i++) for (let j = i; j > 0; j--) { snap(j - 1, j); if (list[j - 1] <= list[j]) break; swap(j - 1, j); snap(j - 1, j); }
  else if (kind === "selecao") for (let i = 0; i < list.length - 1; i++) { let low = i; for (let j = i + 1; j < list.length; j++) { snap(low, j); if (list[j] < list[low]) low = j; } swap(i, low); done.add(i); snap(i, low); }
  else {
    const sort = (from, to) => {
      if (from >= to) { if (from === to) done.add(from); return; }
      let wall = from;
      for (let i = from; i < to; i++) { snap(i, to); if (list[i] < list[to]) { swap(i, wall); wall++; snap(i, wall - 1); } }
      swap(wall, to);
      done.add(wall);
      snap(wall);
      sort(from, wall - 1);
      sort(wall + 1, to);
    };
    sort(0, list.length - 1);
  }
  list.forEach((_, i) => done.add(i));
  snap();
  return frames;
}

const SORTS = { bolha: "Bolha", insercao: "Inserção", selecao: "Seleção", rapida: "Quicksort" };
const BARS = [12, 5, 17, 3, 14, 8, 19, 1, 10, 15, 6, 20, 2, 13, 9, 18, 4, 16, 7, 11];

export function ordenacao() {
  const runs = Object.fromEntries(Object.keys(SORTS).map((kind) => [kind, record(kind, BARS)]));
  const state = { kind: "bolha", t: 0 };
  return {
    state, ratio: 2.3, controls: [choice("kind", "Algoritmo", Object.entries(SORTS))],
    play: stepper(state, "t", (s) => runs[s.kind].length - 1, 0.07),
    draw(pen) {
      const frames = runs[state.kind];
      const [list, marks, done] = frames[Math.min(frames.length - 1, Math.floor(state.t))];
      const wide = (pen.w - 60) / list.length;
      list.forEach((value, i) => {
        const tall = (value / 20) * (pen.h - 60);
        pen.rect(30 + i * wide + 2, pen.h - 24 - tall, wide - 4, tall, marks.includes(i) ? GOLD : done.has(i) ? GREEN : BLUE);
      });
    },
    caption: () => { const frames = runs[state.kind]; const at = Math.min(frames.length - 1, Math.floor(state.t)); return at === frames.length - 1 ? `${SORTS[state.kind]} terminou em ${frames.length - 2} passos com 20 números.` : `${SORTS[state.kind]}: passo ${at} de ${frames.length - 1}. Amarelo é o par comparado, verde já está no lugar.`; },
  };
}

const NODES = { A: [0.1, 0.5], B: [0.32, 0.16], C: [0.32, 0.84], D: [0.56, 0.3], E: [0.56, 0.78], F: [0.78, 0.16], G: [0.9, 0.62] };
const EDGES = [["A", "B", 4], ["A", "C", 2], ["B", "D", 5], ["C", "B", 1], ["C", "E", 8], ["C", "D", 7], ["D", "F", 3], ["D", "E", 2], ["E", "G", 5], ["F", "G", 6]];

function explore(kind) {
  const near = (node) => EDGES.flatMap(([a, b, w]) => (a === node ? [[b, w]] : b === node ? [[a, w]] : []));
  const frames = [];
  const [seen, used] = [[], []];
  if (kind === "arvore") {
    const root = Object.fromEntries(Object.keys(NODES).map((node) => [node, node]));
    const find = (node) => (root[node] === node ? node : find(root[node]));
    let total = 0;
    for (const [a, b, w] of [...EDGES].sort((x, y) => x[2] - y[2])) {
      const fresh = find(a) !== find(b);
      if (fresh) { root[find(a)] = find(b); used.push(a + b); total += w; }
      frames.push({ seen: [], used: [...used], now: [a, b], text: fresh ? `Aresta ${a}${b}, peso ${w}: liga dois pedaços separados. Total ${total}.` : `Aresta ${a}${b}, peso ${w}: fecharia um ciclo. Fica de fora.` });
    }
    return frames;
  }
  if (kind === "dijkstra") {
    const cost = Object.fromEntries(Object.keys(NODES).map((node) => [node, Infinity]));
    const from = {};
    cost.A = 0;
    while (seen.length < 7) {
      const node = Object.keys(NODES).filter((item) => !seen.includes(item)).sort((a, b) => cost[a] - cost[b])[0];
      seen.push(node);
      if (from[node]) used.push(from[node] + node);
      for (const [other, w] of near(node)) if (cost[node] + w < cost[other]) { cost[other] = cost[node] + w; from[other] = node; }
      frames.push({ seen: [...seen], used: [...used], now: [node], cost: { ...cost }, text: `Fecha ${node} com custo ${cost[node]} e atualiza os vizinhos.` });
    }
    return frames;
  }
  const line = [["A", null]];
  while (line.length) {
    const [node, parent] = kind === "largura" ? line.shift() : line.pop();
    if (seen.includes(node)) continue;
    seen.push(node);
    if (parent) used.push(parent + node);
    line.push(...near(node).filter(([other]) => !seen.includes(other)).map(([other]) => [other, node]));
    frames.push({ seen: [...seen], used: [...used], now: [node], text: `Visita ${node}. ${kind === "largura" ? "Fila" : "Pilha"}: ${line.map(([item]) => item).filter((item) => !seen.includes(item)).join(", ") || "vazia"}.` });
  }
  return frames;
}

const SEARCHES = { largura: "Largura (BFS)", fundo: "Profundidade (DFS)", dijkstra: "Dijkstra", arvore: "Árvore mínima" };

export function grafo(first = "largura") {
  const runs = Object.fromEntries(Object.keys(SEARCHES).map((kind) => [kind, explore(kind)]));
  const state = { kind: first, t: 0 };
  const now = () => { const list = runs[state.kind]; return list[Math.min(list.length - 1, Math.floor(state.t))]; };
  return {
    state, ratio: 2.1, controls: [choice("kind", "Algoritmo", Object.entries(SEARCHES))], play: stepper(state, "t", (s) => runs[s.kind].length, 1.3),
    draw(pen) {
      const frame = now();
      const at = (name) => [NODES[name][0] * pen.w, NODES[name][1] * pen.h * 0.9 + pen.h * 0.05];
      for (const [a, b, w] of EDGES) {
        const [p, q] = [at(a), at(b)];
        const on = frame.used.includes(a + b) || frame.used.includes(b + a);
        const current = frame.now.length === 2 && frame.now[0] === a && frame.now[1] === b;
        pen.line([p, q], { color: on ? GOLD : current ? PINK : FAINT, width: on || current ? 5 : 2.5 });
        pen.text(String(w), (p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 5, { align: "center", weight: 600, color: SOFT, halo: PANEL });
      }
      for (const name of Object.keys(NODES)) {
        const [x, y] = at(name);
        const active = frame.now.includes(name);
        pen.dot(x, y, 21, { fill: active ? EMBER : frame.seen.includes(name) ? BLUE : PANEL, stroke: active ? EMBER : frame.seen.includes(name) ? BLUE : SOFT });
        pen.text(name, x, y + 6, { align: "center", weight: 700, size: 17, color: active || frame.seen.includes(name) ? OVER : INK });
        if (frame.cost) pen.text(frame.cost[name] === Infinity ? "∞" : String(frame.cost[name]), x, y - 29, { align: "center", color: GOLD, weight: 600, halo: PANEL });
      }
    },
    caption: () => now().text,
  };
}

const TASKS = { reta: ["Linha", (x, y) => x + y > 0.1], xor: ["XOU", (x, y) => x * y < 0], circulo: ["Círculo", (x, y) => x * x + y * y < 0.42] };

export function neuronios() {
  const state = { task: "circulo", hidden: 6, age: 0, loss: 1 };
  let net = null;
  let points = [];
  const random = (seed) => { let n = seed; return () => { n = (n * 16807) % 2147483647; return n / 2147483647; }; };
  function reset() {
    const next = random(20260 + state.hidden * 7);
    const weight = () => (next() - 0.5) * 2.4;
    net = { a: Array.from({ length: state.hidden }, () => [weight(), weight(), weight()]), b: Array.from({ length: state.hidden + 1 }, weight) };
    points = Array.from({ length: 140 }, () => { const [x, y] = [next() * 2 - 1, next() * 2 - 1]; return [x, y, TASKS[state.task][1](x, y) ? 1 : 0]; });
    Object.assign(state, { age: 0, loss: 1 });
  }
  const run = (x, y) => { const mid = net.a.map(([u, v, w]) => Math.tanh(u * x + v * y + w)); return [mid, 1 / (1 + Math.exp(-mid.reduce((sum, value, i) => sum + value * net.b[i], net.b.at(-1))))]; };
  function learn(rate = 0.14) {
    let loss = 0;
    for (const [x, y, target] of points) {
      const [mid, out] = run(x, y);
      const error = out - target;
      loss -= Math.log(Math.max(1e-7, target ? out : 1 - out));
      mid.forEach((value, i) => {
        const back = error * net.b[i] * (1 - value * value);
        net.b[i] -= rate * error * value;
        net.a[i][0] -= rate * back * x;
        net.a[i][1] -= rate * back * y;
        net.a[i][2] -= rate * back;
      });
      net.b[state.hidden] -= rate * error;
    }
    state.loss = loss / points.length;
    state.age++;
  }
  reset();
  return {
    state, ratio: 2.2, controls: [{ ...choice("task", "Tarefa", Object.entries(TASKS).map(([key, [name]]) => [key, name])) }, range("hidden", "Neurônios na camada do meio", 1, 12, 1), { kind: "button", label: "Recomeçar o treino", run: reset }],
    play: { step: () => { for (let i = 0; i < 2; i++) learn(); } },
    prepare() { if (net.a.length !== state.hidden || state.shown !== state.task) { state.shown = state.task; reset(); } },
    draw(pen) {
      const side = pen.h - 30;
      const left = pen.w - side - 30;
      const [cold, warm] = [channels(BLUE), channels(EMBER)];
      pen.raster(72, 72, left, 15, side, side, (i, j, data, at) => {
        const [, out] = run((i / 71) * 2 - 1, 1 - (j / 71) * 2);
        data.set([...warm.map((value, k) => value + (cold[k] - value) * out), 90 + 150 * Math.abs(out - 0.5)], at);
      });
      for (const [x, y, target] of points) pen.dot(left + ((x + 1) / 2) * side, 15 + ((1 - y) / 2) * side, 4, { fill: target ? BLUE : EMBER, stroke: PANEL, width: 1 });
      const columns = [[0.1, 2], [0.5, state.hidden], [0.9, 1]].map(([part, size]) => Array.from({ length: size }, (_, i) => [30 + (left - 80) * part, (pen.h * (i + 1)) / (size + 1)]));
      const link = (from, to, weight) => pen.line([from, to], { color: weight > 0 ? BLUE : EMBER, width: Math.min(6, Math.abs(weight) * 1.3 + 0.3), alpha: 0.75 });
      columns[1].forEach((spot, i) => { columns[0].forEach((from, k) => link(from, spot, net.a[i][k])); link(spot, columns[2][0], net.b[i]); });
      columns.flat().forEach(([x, y]) => pen.dot(x, y, 10, { fill: INK, stroke: PANEL }));
    },
    caption() {
      const right = points.filter(([x, y, target]) => run(x, y)[1] > 0.5 === (target === 1)).length;
      return `Rodada ${state.age}: a rede acerta ${decimal((100 * right) / points.length, 0)}% dos pontos, com erro médio de ${decimal(state.loss, 3)}. ${state.age ? "" : "Dê play para treinar."}`;
    },
  };
}

export function galton() {
  const rows = 10;
  const state = { p: 0.5, total: 0 };
  let bins = Array(rows + 1).fill(0);
  let balls = [];
  let wait = 0;
  const reset = () => { bins = Array(rows + 1).fill(0); balls = []; state.total = 0; };
  return {
    state, ratio: 2, controls: [range("p", "Chance de ir para a direita", 0.1, 0.9, 0.05), { kind: "button", label: "Esvaziar", run: reset }],
    play: { step(seconds) {
      wait += seconds;
      while (wait > 0.045) { wait -= 0.045; balls.push({ row: 0, side: 0, part: 0, way: Math.random() < state.p ? 1 : 0 }); }
      for (const ball of balls) {
        ball.part += seconds * 9;
        if (ball.part < 1) continue;
        ball.part = 0;
        ball.side += ball.way;
        ball.row++;
        ball.way = Math.random() < state.p ? 1 : 0;
        if (ball.row >= rows) { bins[ball.side]++; state.total++; ball.done = true; }
      }
      balls = balls.filter((ball) => !ball.done);
    } },
    draw(pen) {
      const step = Math.min(pen.w / (rows + 3), 60);
      const tall = (pen.h * 0.5) / rows;
      const place = (row, side) => [pen.w / 2 + (side - row / 2) * step, 16 + row * tall];
      for (let row = 0; row < rows; row++) for (let k = 0; k <= row; k++) pen.dot(...place(row, k), 3, { fill: SOFT });
      for (const ball of balls) { const [a, b] = [place(ball.row, ball.side), place(ball.row + 1, ball.side + ball.way)]; pen.dot(a[0] + (b[0] - a[0]) * ball.part, a[1] + (b[1] - a[1]) * ball.part, 5, { fill: GOLD }); }
      const top = Math.max(1, ...bins);
      const room = pen.h * 0.4;
      const chance = (k) => choose(rows, k) * state.p ** k * (1 - state.p) ** (rows - k);
      const peak = Math.max(...bins.map((_, k) => chance(k)));
      bins.forEach((value, k) => { const [x] = place(rows, k); const size = (value / top) * room; pen.rect(x - step * 0.42, pen.h - 8 - size, step * 0.84, size, BLUE); });
      pen.line(bins.map((_, k) => [place(rows, k)[0], pen.h - 8 - (chance(k) / peak) * room]), { color: EMBER, width: 2.5 });
    },
    caption: () => `${decimal(state.total, 0)} bolinhas caíram. As barras se aproximam da curva laranja, que é a distribuição binomial prevista.`,
  };
}
