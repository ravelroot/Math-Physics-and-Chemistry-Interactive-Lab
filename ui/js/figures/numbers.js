import { decimal } from "../core/format.js";
import { choose, gcd } from "../engine/expr.js";
import { BLUE, EMBER, FAINT, GOLD, GREEN, INK, OVER, PANEL, PINK, SOFT } from "../engine/colors.js";
import { range, stepper } from "./steps.js";

export function fracao(first = "3/4", second = "") {
  const [n, d] = first.split("/").map(Number);
  const other = second ? second.split("/").map(Number) : null;
  const state = { n, d, t: 0 };
  const pie = (pen, x, y, r, top, low, color, shown) => {
    for (let k = 0; k < Math.max(low, Math.ceil(top / low) * low); k++) {
      const whole = Math.floor(k / low);
      const cx = x + whole * (2 * r + 18);
      const [from, to] = [k, k + 1].map((i) => -Math.PI / 2 + (i * 2 * Math.PI) / low);
      const points = [[cx, y], ...Array.from({ length: 25 }, (_, i) => { const turn = from + ((to - from) * i) / 24; return [cx + r * Math.cos(turn), y + r * Math.sin(turn)]; })];
      pen.shape(points, k < Math.min(top, shown) ? color : FAINT, k < Math.min(top, shown) ? 1 : 0.35, { color: PANEL, width: 2.5, alpha: 1 });
    }
  };
  return {
    state, ratio: 2.4, play: stepper(state, "t", (s) => (other ? s.n + other[0] : s.n) + 1, 0.5),
    controls: [range("n", "Numerador: partes pintadas", 1, 12, 1), range("d", "Denominador: partes no total", 1, 12, 1)],
    draw(pen) {
      const wholes = Math.ceil(state.n / state.d);
      const r = Math.min(pen.h * 0.3, (pen.w * (other ? 0.4 : 0.8)) / (2.3 * wholes));
      const shown = state.t > 0 ? Math.floor(state.t) : state.n;
      const left = pen.w * (other ? 0.26 : 0.5) - (wholes - 1) * (r + 9);
      pie(pen, left, pen.h * 0.42, r, state.n, state.d, BLUE, shown);
      pen.text(`${state.n}/${state.d}`, pen.w * (other ? 0.26 : 0.5), pen.h * 0.92, { size: 26, weight: 650, face: "Inter", align: "center" });
      if (!other) return;
      pie(pen, pen.w * 0.74, pen.h * 0.42, r, other[0], other[1], EMBER, state.t > 0 ? Math.floor(state.t) - state.n : other[0]);
      pen.text("+", pen.w / 2, pen.h * 0.47, { size: 40, weight: 600, align: "center" });
      pen.text(`${other[0]}/${other[1]}`, pen.w * 0.74, pen.h * 0.92, { size: 26, weight: 650, face: "Inter", align: "center" });
    },
    caption() {
      const value = `${state.n}/${state.d} é o mesmo que ${decimal(state.n / state.d, 4)}, ou ${decimal((100 * state.n) / state.d, 2)}%.`;
      if (!other) return value;
      const low = (state.d * other[1]) / gcd(state.d, other[1]);
      const top = (state.n * low) / state.d + (other[0] * low) / other[1];
      const cut = gcd(top, low);
      return `Corte tudo em pedaços iguais, de 1/${low}: ${(state.n * low) / state.d}/${low} + ${(other[0] * low) / other[1]}/${low} = ${top}/${low}${cut > 1 ? ` = ${top / cut}/${low / cut}` : ""}.`;
    },
  };
}

export function crivo(limit = "100") {
  const total = Number(limit);
  const primes = [];
  const killer = Array(total + 1).fill(0);
  for (let n = 2; n <= total; n++) if (!killer[n]) { primes.push(n); for (let m = n * n; m <= total; m += n) killer[m] ||= n; }
  const active = primes.filter((p) => p * p <= total);
  const state = { t: active.length + 1 };
  return {
    state, ratio: 2, play: stepper(state, "t", active.length + 1, 1.6), controls: [],
    draw(pen) {
      const columns = 20;
      const rows = Math.ceil(total / columns);
      const size = Math.min((pen.w - 40) / columns, (pen.h - 30) / rows);
      const [x0, y0] = [(pen.w - size * columns) / 2, (pen.h - size * rows) / 2];
      const stage = Math.floor(state.t);
      const inside = state.t - stage;
      const colors = [BLUE, EMBER, PINK, GOLD, GREEN, SOFT];
      for (let n = 1; n <= total; n++) {
        const [x, y] = [x0 + ((n - 1) % columns) * size, y0 + Math.floor((n - 1) / columns) * size];
        const by = active.indexOf(killer[n]);
        const dead = by >= 0 && (by < stage || (by === stage && n / total <= inside));
        const prime = n > 1 && !killer[n];
        const sure = prime && (stage > active.length || n <= (active[stage] ?? total));
        if (sure) pen.rect(x + 1.5, y + 1.5, size - 3, size - 3, INK);
        if (dead) pen.rect(x + 1.5, y + 1.5, size - 3, size - 3, colors[by], 0.45);
        pen.text(String(n), x + size / 2, y + size / 2 + 5, { align: "center", size: Math.min(15, size * 0.42), weight: sure ? 650 : 400, color: sure ? PANEL : n === 1 ? FAINT : INK });
      }
    },
    caption() {
      const stage = Math.floor(state.t);
      return stage < active.length ? `Risque os múltiplos de ${active[stage]}, a partir de ${active[stage] ** 2}.` : `Sobraram ${primes.length} primos até ${total}. Ninguém menor que eles os divide.`;
    },
  };
}

export function euclides(first = "48", second = "18") {
  const state = { a: Number(first), b: Number(second), t: 99 };
  const squares = () => {
    let [x, y, w, height] = [0, 0, Math.max(state.a, state.b), Math.min(state.a, state.b)];
    const list = [];
    while (w > 0 && height > 0 && list.length < 60) {
      const side = Math.min(w, height);
      list.push([x, y, side]);
      if (w >= height) { x += side; w -= side; } else { y += side; height -= side; }
    }
    return list;
  };
  return {
    state, ratio: 2.3, play: stepper(state, "t", () => squares().length, 0.7), controls: [range("a", "Primeiro número", 2, 96, 1), range("b", "Segundo número", 2, 96, 1)],
    draw(pen) {
      const list = squares();
      const [w, height] = [Math.max(state.a, state.b), Math.min(state.a, state.b)];
      const unit = Math.min((pen.w - 60) / w, (pen.h - 50) / height);
      const [x0, y0] = [(pen.w - w * unit) / 2, (pen.h - height * unit) / 2];
      pen.frame(x0, y0, w * unit, height * unit, SOFT);
      const colors = [BLUE, EMBER, PINK, GOLD];
      let tone = 0;
      list.forEach(([x, y, side], i) => {
        if (i && side !== list[i - 1][2]) tone++;
        if (i > state.t) return;
        pen.rect(x0 + x * unit + 1, y0 + y * unit + 1, side * unit - 2, side * unit - 2, colors[tone % 4]);
        if (side * unit > 24) pen.text(String(side), x0 + (x + side / 2) * unit, y0 + (y + side / 2) * unit + 6, { align: "center", weight: 650, size: Math.min(24, side * unit * 0.4), color: OVER });
      });
    },
    caption() {
      const lines = [];
      let [a, b] = [Math.max(state.a, state.b), Math.min(state.a, state.b)];
      while (b) { lines.push(`${a} = ${Math.floor(a / b)} × ${b} + ${a % b}`); [a, b] = [b, a % b]; }
      return `${lines.join(", ")}. O MDC é ${a}, o lado do último quadrado.`;
    },
  };
}

export function pascal(rows = "8") {
  const total = Number(rows);
  const state = { n: 5, k: 2, t: total + 1 };
  return {
    state, ratio: 2, play: stepper(state, "t", total + 1, 0.8), controls: [range("n", "Linha n", 0, total, 1), range("k", "Posição k", 0, total, 1)],
    draw(pen) {
      const step = Math.min(pen.w / (total + 2), 84);
      const tall = (pen.h - 20) / (total + 1);
      for (let n = 0; n <= Math.min(total, Math.floor(state.t)); n++) for (let k = 0; k <= n; k++) {
        const [x, y] = [pen.w / 2 + (k - n / 2) * step, 24 + n * tall];
        const mark = n === state.n && k === Math.min(state.k, state.n);
        const parent = n === state.n - 1 && (k === state.k || k === state.k - 1) && state.k <= state.n;
        if (mark || parent) pen.dot(x, y - 5, Math.min(22, tall * 0.48), { fill: mark ? GOLD : BLUE });
        pen.text(String(choose(n, k)), x, y, { align: "center", weight: mark || parent ? 700 : 400, size: 16, color: mark || parent ? OVER : INK });
      }
    },
    caption: () => { const k = Math.min(state.k, state.n); return `C(${state.n}, ${k}) = ${choose(state.n, k)}. Cada número é a soma dos dois acima. A linha ${state.n} soma 2${[..."⁰¹²³⁴⁵⁶⁷⁸⁹"][state.n] ?? ""} = ${2 ** state.n}.`; },
  };
}

export function bases(start = "45", bits = "8") {
  const size = Number(bits);
  const state = { n: Number(start), t: size };
  return {
    state, ratio: 2.8, play: stepper(state, "t", size, 0.8), controls: [range("n", "Número decimal", 0, 2 ** size - 1, 1)],
    draw(pen) {
      const wide = Math.min(92, (pen.w - 40) / size);
      const left = (pen.w - wide * size) / 2;
      let sum = 0;
      for (let i = 0; i < size; i++) {
        const weight = 2 ** (size - 1 - i);
        const on = Math.floor(state.n / weight) % 2 === 1;
        const shown = i < state.t;
        const x = left + i * wide;
        pen.rect(x + 3, pen.h * 0.28, wide - 6, pen.h * 0.36, shown && on ? BLUE : FAINT, shown && on ? 1 : 0.35);
        if (shown) pen.text(on ? "1" : "0", x + wide / 2, pen.h * 0.51, { align: "center", size: 28, weight: 650, face: "Inter", color: on ? OVER : INK });
        pen.text(String(weight), x + wide / 2, pen.h * 0.2, { align: "center", color: SOFT, size: 14 });
        if (shown && on) sum += weight;
      }
      pen.text(`${sum}`, pen.w / 2, pen.h * 0.88, { align: "center", size: 26, weight: 650, face: "Inter" });
    },
    caption: () => {
      const parts = Array.from({ length: size }, (_, i) => 2 ** (size - 1 - i)).filter((weight) => Math.floor(state.n / weight) % 2 === 1);
      return `${state.n} = ${parts.join(" + ") || 0}. Em binário, ${state.n.toString(2).padStart(size, "0")}. Em hexadecimal, ${state.n.toString(16).toUpperCase()}.`;
    },
  };
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function cifra(start = "3") {
  const phrase = "MATEMATICA";
  const state = { k: Number(start), t: phrase.length };
  const moved = (letter) => ALPHABET[(ALPHABET.indexOf(letter) + state.k) % 26];
  return {
    state, ratio: 1.9, play: stepper(state, "t", phrase.length, 0.8), controls: [range("k", "Deslocamento", 0, 25, 1)],
    draw(pen) {
      const [x, y, r] = [pen.w * 0.28, pen.h / 2, Math.min(pen.w * 0.26, pen.h * 0.46)];
      const at = Math.min(phrase.length - 1, Math.floor(state.t));
      const active = ALPHABET.indexOf(phrase[at]);
      const size = pen.small ? 11 : 16;
      pen.dot(x, y, r, { fill: null, stroke: FAINT, width: 1.5 });
      pen.dot(x, y, r * 0.78, { fill: null, stroke: FAINT, width: 1.5 });
      [...ALPHABET].forEach((letter, i) => {
        const turn = (i * 2 * Math.PI) / 26 - Math.PI / 2;
        const strong = i === active;
        pen.text(letter, x + r * 0.89 * Math.cos(turn), y + r * 0.89 * Math.sin(turn) + size * 0.35, { align: "center", size, weight: strong ? 700 : 400, color: strong ? BLUE : INK });
        pen.text(moved(letter), x + r * 0.66 * Math.cos(turn), y + r * 0.66 * Math.sin(turn) + size * 0.35, { align: "center", size, weight: strong ? 700 : 400, color: strong ? GOLD : SOFT });
      });
      const wide = Math.min(40, (pen.w * 0.42) / phrase.length);
      [...phrase].forEach((letter, i) => {
        const px = pen.w * 0.56 + (i + 0.5) * wide;
        pen.text(letter, px, pen.h * 0.4, { align: "center", size: pen.small ? 15 : 24, weight: 650, face: "Inter", color: i === at ? BLUE : INK });
        if (i <= state.t) pen.text(moved(letter), px, pen.h * 0.62, { align: "center", size: pen.small ? 15 : 24, weight: 650, face: "Inter", color: GOLD });
      });
    },
    caption: () => `A letra de fora vira a de dentro. Com deslocamento ${state.k}, ${phrase} vira ${[...phrase].map(moved).join("")}.`,
  };
}
