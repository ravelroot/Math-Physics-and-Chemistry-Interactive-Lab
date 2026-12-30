import { compile, scope } from "../engine/expr.js";
import { BLUE, EMBER, FAINT, GOLD, GREEN, INK, OVER, PANEL, SOFT, channels } from "../engine/colors.js";
import { choice, range, stepper } from "./steps.js";

const GATES = {
  e: ["A · B", (a, b) => a && b], ou: ["A + B", (a, b) => a || b], nao: ["A'", (a) => !a], xor: ["A ⊕ B", (a, b) => a !== b],
  nand: ["(A · B)'", (a, b) => !(a && b)], nor: ["(A + B)'", (a, b) => !(a || b)], implica: ["A → B", (a, b) => !a || b], bicond: ["A ↔ B", (a, b) => a === b],
};

export function verdade(list = "e,ou,xor,nand", names = "A,B") {
  const inputs = names.split(",");
  const columns = list.split(",").map((item) => {
    if (GATES[item]) return GATES[item];
    const [title, source] = item.split("=").map((part) => part.trim());
    const run = compile(source);
    return [title, (...values) => Boolean(run(scope(Object.fromEntries(inputs.map((name, i) => [name, values[i]])))))];
  });
  const rows = 2 ** inputs.length;
  const state = { t: 0 };
  const row = () => Math.min(rows - 1, Math.floor(state.t));
  const bits = (r) => inputs.map((_, i) => Math.floor(r / 2 ** (inputs.length - 1 - i)) % 2 === 1);
  return {
    state, ratio: rows > 4 ? 1.9 : 2.5, play: stepper(state, "t", rows, 1.4, true),
    controls: [range("t", "Linha da tabela", 0, rows - 1, 1, (value) => String(Math.floor(value) + 1))],
    draw(pen) {
      const total = inputs.length + columns.length;
      const wide = Math.min(170, (pen.w - 40) / total);
      const tall = Math.min(52, (pen.h - 24) / (rows + 1));
      const [x0, y0] = [(pen.w - wide * total) / 2, (pen.h - tall * (rows + 1)) / 2];
      const size = pen.small ? 13 : 16;
      [...inputs, ...columns.map(([name]) => name)].forEach((name, i) => pen.text(name, x0 + (i + 0.5) * wide, y0 + tall * 0.64, { align: "center", weight: 650, size, color: i < inputs.length ? SOFT : INK }));
      for (let r = 0; r < rows; r++) {
        const top = y0 + (r + 1) * tall;
        const now = r === row();
        const values = bits(r);
        if (now) pen.rect(x0, top + 1, wide * total, tall - 2, FAINT, 0.55);
        [...values, ...columns.map(([, run]) => run(...values))].forEach((value, i) => {
          const x = x0 + (i + 0.5) * wide;
          if (i >= inputs.length && value) pen.rect(x - wide * 0.3, top + 5, wide * 0.6, tall - 10, BLUE, now ? 1 : 0.5);
          pen.text(value ? "1" : "0", x, top + tall * 0.64, { align: "center", size: size + 1, weight: now ? 700 : 400, color: value ? (now && i >= inputs.length ? OVER : INK) : SOFT });
        });
        pen.line([[x0, top], [x0 + wide * total, top]], { color: FAINT, width: 1 });
      }
    },
    caption() {
      const values = bits(row());
      return `Com ${inputs.map((name, i) => `${name} = ${values[i] ? 1 : 0}`).join(", ")}: ${columns.map(([name, run]) => `${name} dá ${run(...values) ? 1 : 0}`).join("; ")}.`;
    },
  };
}

const OPERATIONS = {
  uniao: ["A ∪ B", (a, b) => a || b, "Tudo que está em A, em B ou nos dois."], intersecao: ["A ∩ B", (a, b) => a && b, "Só o que está nos dois ao mesmo tempo."], diferenca: ["A − B", (a, b) => a && !b, "O que está em A e não está em B."],
  simetrica: ["A Δ B", (a, b) => a !== b, "O que está em um só deles."], complemento: ["Complemento de A", (a) => !a, "Tudo que ficou de fora de A."],
};

export function venn(first = "uniao") {
  const keys = Object.keys(OPERATIONS);
  const state = { op: first, t: keys.indexOf(first) };
  return {
    state, ratio: 2.2, controls: [choice("op", "Operação", keys.map((key) => [key, OPERATIONS[key][0]]))],
    play: { seconds: keys.length * 2, loop: true, get: () => state.t / keys.length, set: (part) => { state.t = part * keys.length; state.op = keys[Math.min(keys.length - 1, Math.floor(state.t))]; } },
    draw(pen) {
      const [, run] = OPERATIONS[state.op];
      const r = Math.min(pen.h * 0.36, pen.w * 0.2);
      const [ax, bx, y] = [pen.w / 2 - r * 0.58, pen.w / 2 + r * 0.58, pen.h / 2];
      const columns = Math.round(pen.w / 3);
      const rows = Math.round(pen.h / 3);
      const paint = [...channels(BLUE), 170];
      pen.raster(columns, rows, 0, 0, pen.w, pen.h, (i, j, data, at) => {
        const [px, py] = [(i + 0.5) * (pen.w / columns), (j + 0.5) * (pen.h / rows)];
        const on = run(Math.hypot(px - ax, py - y) < r, Math.hypot(px - bx, py - y) < r);
        if (on) data.set(paint, at);
      });
      pen.dot(ax, y, r, { fill: null, stroke: INK, width: 2.5 });
      pen.dot(bx, y, r, { fill: null, stroke: INK, width: 2.5 });
      pen.frame(14, 14, pen.w - 28, pen.h - 28, FAINT);
      pen.text("A", ax - r * 0.78, y - r * 0.8, { size: 22, weight: 650, face: "Inter", align: "center" });
      pen.text("B", bx + r * 0.78, y - r * 0.8, { size: 22, weight: 650, face: "Inter", align: "center" });
      const elements = [[ax - r * 0.55, "1, 2"], [pen.w / 2, "3, 4"], [bx + r * 0.55, "5, 6"]];
      for (const [x, text] of elements) pen.text(text, x, y + 6, { align: "center", size: 18, weight: 600, halo: PANEL });
      pen.text("7", pen.w - 44, pen.h - 34, { size: 18, weight: 600, halo: PANEL });
    },
    caption() {
      const [name, run, words] = OPERATIONS[state.op];
      const members = [[1, 1, 0], [2, 1, 0], [3, 1, 1], [4, 1, 1], [5, 0, 1], [6, 0, 1], [7, 0, 0]].filter(([, a, b]) => run(a === 1, b === 1)).map(([n]) => n);
      return `${name} = {${members.join(", ")}}. ${words}`;
    },
  };
}

export function somador() {
  const state = { a: 5, b: 3, t: 4 };
  const bit = (n, i) => Math.floor(n / 2 ** i) % 2;
  const chain = () => {
    let carry = 0;
    return Array.from({ length: 4 }, (_, i) => {
      const [x, y, into] = [bit(state.a, i), bit(state.b, i), carry];
      const total = x + y + into;
      carry = total > 1 ? 1 : 0;
      return { x, y, into, sum: total % 2, carry };
    });
  };
  return {
    state, ratio: 2.3, play: stepper(state, "t", 4, 1.3), controls: [range("a", "Número A", 0, 15, 1), range("b", "Número B", 0, 15, 1)],
    draw(pen) {
      const list = chain();
      const wide = Math.min(170, (pen.w - 40) / 4.4);
      const left = pen.w / 2 + wide * 2.05;
      const box = wide * 0.56;
      const middle = pen.h * 0.5;
      const lamp = (x, y, on, name) => { pen.dot(x, y, 14, { fill: on ? GOLD : PANEL, stroke: on ? GOLD : FAINT }); pen.text(String(name), x, y + 5, { align: "center", weight: 650, size: 14, color: on ? OVER : SOFT }); };
      list.forEach((cell, i) => {
        const x = left - (i + 0.5) * wide;
        const live = i < state.t;
        const wire = (on) => ({ color: live && on ? GOLD : FAINT, width: 2.5 });
        pen.line([[x - box * 0.25, pen.h * 0.18], [x - box * 0.25, middle - box / 2]], wire(cell.x));
        pen.line([[x + box * 0.25, pen.h * 0.18], [x + box * 0.25, middle - box / 2]], wire(cell.y));
        pen.line([[x, middle + box / 2], [x, pen.h * 0.8]], wire(cell.sum));
        pen.line([[x - box / 2, middle], [x - wide + box / 2, middle]], wire(cell.carry));
        pen.rect(x - box / 2, middle - box / 2, box, box, live ? BLUE : FAINT, live ? 1 : 0.4);
        pen.text("Σ", x, middle + 9, { align: "center", size: 26, weight: 600, color: live ? OVER : INK });
        lamp(x - box * 0.25, pen.h * 0.13, cell.x, cell.x);
        lamp(x + box * 0.25, pen.h * 0.13, cell.y, cell.y);
        lamp(x, pen.h * 0.86, live && cell.sum, live ? cell.sum : "?");
        if (live && cell.carry) pen.text("vai 1", x - wide / 2, middle - 10, { align: "center", size: 13, color: GOLD, weight: 600 });
      });
    },
    caption: () => `${state.a} + ${state.b} = ${state.a + state.b}. Em binário, ${state.a.toString(2).padStart(4, "0")} + ${state.b.toString(2).padStart(4, "0")} = ${(state.a + state.b).toString(2)}. Cada caixa soma três bits e passa o vai um para a esquerda.`,
  };
}

export function ladder() {
  const state = { start: 0, stop: 0, hot: 0, motor: 0, t: 0 };
  const scan = () => { state.motor = (state.start || state.motor) && !state.stop && !state.hot ? 1 : 0; };
  const story = [[1, () => { state.start = 1; }], [2, () => { state.start = 0; }], [4, () => { state.stop = 1; }], [5, () => { state.stop = 0; }], [6, () => { state.start = 1; }], [7, () => { state.start = 0; }], [8.5, () => { state.hot = 1; }], [10, () => { state.hot = 0; }]];
  const press = (key, label) => choice(key, label, [[0, "Solto"], [1, "Acionado"]]);
  return {
    state, ratio: 2.3, prepare: scan, controls: [press("start", "Botão liga"), press("stop", "Botão desliga"), press("hot", "Relé térmico")],
    play: { step(seconds) { const before = state.t; state.t = (state.t + seconds) % 11; for (const [at, run] of story) if (before < at && state.t >= at) run(); scan(); } },
    draw(pen) {
      const [left, right, y, low] = [pen.w * 0.08, pen.w * 0.92, pen.h * 0.34, pen.h * 0.7];
      pen.line([[left, pen.h * 0.1], [left, pen.h * 0.9]], { color: SOFT, width: 4 });
      pen.line([[right, pen.h * 0.1], [right, pen.h * 0.9]], { color: SOFT, width: 4 });
      const at = (part) => left + (right - left) * part;
      const contact = (x, line, name, closed, normal) => {
        const color = closed ? GREEN : FAINT;
        pen.line([[x - 14, line - 18], [x - 14, line + 18]], { color, width: 4 });
        pen.line([[x + 14, line - 18], [x + 14, line + 18]], { color, width: 4 });
        if (normal) pen.line([[x - 18, line + 18], [x + 18, line - 18]], { color, width: 3 });
        pen.text(name, x, line - 28, { align: "center", weight: 600, size: pen.small ? 11 : 14 });
      };
      const [first, second, third] = [Boolean(state.start || state.motor), Boolean((state.start || state.motor) && !state.stop), Boolean(state.motor)];
      const wire = (from, to, line, on) => pen.line([[from, line], [to, line]], { color: on ? GREEN : FAINT, width: 3 });
      wire(left, at(0.18) - 14, y, true);
      wire(at(0.18) + 14, at(0.42) - 14, y, first);
      wire(at(0.42) + 14, at(0.62) - 14, y, second);
      wire(at(0.62) + 14, at(0.84) - 24, y, third);
      wire(at(0.84) + 24, right, y, third);
      pen.line([[at(0.09), y], [at(0.09), low], [at(0.18) - 14, low]], { color: GREEN, width: 3 });
      pen.line([[at(0.18) + 14, low], [at(0.28), low], [at(0.28), y]], { color: state.motor ? GREEN : FAINT, width: 3 });
      contact(at(0.18), y, "Liga", Boolean(state.start), false);
      contact(at(0.18), low, "Motor (selo)", Boolean(state.motor), false);
      contact(at(0.42), y, "Desliga", !state.stop, true);
      contact(at(0.62), y, "Térmico", !state.hot, true);
      pen.dot(at(0.84), y, 24, { fill: third ? EMBER : PANEL, stroke: third ? EMBER : FAINT, width: 3 });
      pen.text("M", at(0.84), y + 7, { align: "center", weight: 700, size: 20, color: third ? OVER : INK });
    },
    caption: () => (state.hot ? "O relé térmico abriu: o motor para para não queimar." : state.stop ? "O botão desliga abre a linha e o motor para." : state.start ? "O botão liga fecha a linha e o motor parte." : state.motor ? "O botão já foi solto, mas o contato de selo mantém o motor ligado." : "Motor parado. Acione o botão liga."),
  };
}
