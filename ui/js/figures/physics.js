import { decimal } from "../core/format.js";
import { BLUE, EMBER, FAINT, GOLD, INK, PANEL, PINK, SOFT, channels } from "../engine/colors.js";
import { choice, range } from "./steps.js";

export function circuito(first = "serie") {
  const state = { kind: first, u: 12, r1: 4, r2: 6, t: 0 };
  const solve = () => {
    const { u, r1, r2 } = state;
    if (state.kind === "serie") { const i = u / (r1 + r2); return { r: r1 + r2, i, i1: i, i2: i, u1: i * r1, u2: i * r2 }; }
    const r = (r1 * r2) / (r1 + r2);
    return { r, i: u / r, i1: u / r1, i2: u / r2, u1: u, u2: u };
  };
  return {
    state, ratio: 2.1, controls: [choice("kind", "Ligação", [["serie", "Em série"], ["paralelo", "Em paralelo"]]), range("u", "Tensão da fonte", 1, 24, 1, (v) => `${v} V`), range("r1", "Resistor 1", 1, 20, 1, (v) => `${v} Ω`), range("r2", "Resistor 2", 1, 20, 1, (v) => `${v} Ω`)],
    play: { step: (seconds) => { state.t += seconds; } },
    draw(pen) {
      const flow = solve();
      const [left, right, top, low] = [pen.w * 0.14, pen.w * 0.8, pen.h * 0.2, pen.h * 0.82];
      const middle = (left + right) / 2;
      const loops = state.kind === "serie" ? [[[[left, low], [left, top], [right, top], [right, low], [left, low]], flow.i]] : [[[[left, low], [left, top], [middle, top], [middle, low], [left, low]], flow.i1], [[[left, low], [left, top], [right, top], [right, low], [left, low]], flow.i2]];
      loops.forEach(([path]) => pen.line(path, { color: SOFT, width: 3 }));
      const resistor = (x, y, name, value, drop, flat) => {
        const [w, height] = flat ? [86, 30] : [30, 86];
        pen.rect(x - w / 2, y - height / 2, w, height, PANEL);
        pen.frame(x - w / 2, y - height / 2, w, height, EMBER, 3);
        pen.text(`${name} ${decimal(value)} Ω`, flat ? x : x + 26, flat ? y - 26 : y - 4, { align: flat ? "center" : "left", weight: 600 });
        pen.text(`${decimal(drop)} V`, flat ? x : x + 26, flat ? y + 36 : y + 16, { align: flat ? "center" : "left", color: SOFT, size: 14 });
      };
      if (state.kind === "serie") {
        resistor(middle, top, "R₁", state.r1, flow.u1, true);
        resistor(right, (top + low) / 2, "R₂", state.r2, flow.u2, false);
      } else {
        resistor(middle, (top + low) / 2, "R₁", state.r1, flow.u1, false);
        resistor(right, (top + low) / 2, "R₂", state.r2, flow.u2, false);
      }
      for (const [path, current] of loops) {
        const sizes = path.slice(1).map((point, i) => Math.hypot(point[0] - path[i][0], point[1] - path[i][1]));
        const total = sizes.reduce((a, b) => a + b, 0);
        const count = 14;
        for (let k = 0; k < count; k++) {
          let at = ((k / count) * total + state.t * Math.min(420, current * 46)) % total;
          let i = 0;
          while (at > sizes[i]) at -= sizes[i++];
          pen.dot(path[i][0] + ((path[i + 1][0] - path[i][0]) * at) / sizes[i], path[i][1] + ((path[i + 1][1] - path[i][1]) * at) / sizes[i], 4.5, { fill: GOLD });
        }
      }
      const y = (top + low) / 2;
      pen.rect(left - 16, y - 12, 32, 24, PANEL);
      pen.line([[left - 24, y - 9], [left + 24, y - 9]], { color: INK, width: 3 });
      pen.line([[left - 12, y + 9], [left + 12, y + 9]], { color: INK, width: 6 });
      pen.text(`${state.u} V`, left - 32, y + 5, { align: "right", weight: 650, fit: true });
    },
    caption() { const flow = solve(); return state.kind === "serie" ? `Um caminho só: a mesma corrente, ${decimal(flow.i)} A, passa nos dois. A tensão se divide. Resistência total: ${decimal(flow.r)} Ω.` : `Dois caminhos: ${decimal(flow.i1)} A em um e ${decimal(flow.i2)} A no outro, ${decimal(flow.i)} A no total. Resistência total: ${decimal(flow.r)} Ω, menor que a menor delas.`; },
  };
}

export function lente(first = "convergente") {
  const state = { kind: first, p: 3, f: 1.2 };
  const focus = () => (state.kind === "divergente" || state.kind === "convexo" ? -state.f : state.f);
  const mirror = () => state.kind === "concavo" || state.kind === "convexo";
  const image = () => { const f = focus(); const q = Math.abs(state.p - f) < 0.015 ? Infinity : (f * state.p) / (state.p - f); return { q, a: -q / state.p }; };
  return {
    state, ratio: 2.3, controls: [choice("kind", "Peça", [["convergente", "Lente convergente"], ["divergente", "Lente divergente"], ["concavo", "Espelho côncavo"], ["convexo", "Espelho convexo"]]), range("p", "Distância do objeto", 0.3, 5, 0.05), range("f", "Distância focal", 0.5, 2, 0.05)],
    play: { seconds: 8, loop: true, get: () => state.at ?? 0, set: (part) => { state.at = part; state.p = Math.round((0.4 + 4.5 * (0.5 + 0.5 * Math.cos(part * 2 * Math.PI))) * 20) / 20; } },
    draw(pen) {
      const unit = pen.w / 11.5;
      const [ox, oy] = [mirror() ? pen.w * 0.66 : pen.w * 0.5, pen.h * 0.52];
      const [f, back] = [focus(), mirror() ? -1 : 1];
      const { q, a } = image();
      const tall = pen.h * 0.2;
      pen.line([[0, oy], [pen.w, oy]], { color: FAINT, width: 1.5 });
      const bend = f > 0 ? 1 : -1;
      const half = pen.h * 0.42;
      const arc = (side, depth) => Array.from({ length: 31 }, (_, i) => { const t = -1 + i / 15; return [ox + side * depth * (1 - t * t) * bend, oy + t * half]; });
      if (mirror()) pen.line(arc(1, 22), { color: BLUE, width: 5 });
      else pen.shape([...arc(1, bend > 0 ? 13 : 9).map(([x, y]) => [x + (bend < 0 ? 14 : 0), y]), ...arc(-1, bend > 0 ? 13 : 9).map(([x, y]) => [x - (bend < 0 ? 14 : 0), y]).reverse()], BLUE, 0.45);
      for (const side of mirror() ? [f] : [f, -f]) { pen.dot(ox - side * unit, oy, 4.5, { fill: GOLD }); pen.text("F", ox - side * unit, oy + 22, { align: "center", color: GOLD, weight: 600 }); }
      const tip = [ox - state.p * unit, oy - tall];
      const end = Number.isFinite(q) ? [ox + back * q * unit, oy - a * tall] : null;
      const far = pen.w;
      const ray = (hit, color) => {
        pen.line([tip, hit], { color, width: 2 });
        const way = end ? [(end[0] - hit[0]) * (q > 0 ? 1 : -1), (end[1] - hit[1]) * (q > 0 ? 1 : -1)] : [back * f * unit, tall + 0];
        const size = Math.hypot(...way) || 1;
        pen.line([hit, [hit[0] + (way[0] / size) * far, hit[1] + (way[1] / size) * far]], { color, width: 2 });
        if (end && q < 0) pen.line([hit, end], { color, width: 1.5, dash: [5, 5], alpha: 0.7 });
      };
      ray([ox, oy - tall], EMBER);
      ray([ox, oy], PINK);
      pen.arrow(tip[0], oy, tip[0], tip[1], { color: INK, width: 5 });
      pen.text("objeto", tip[0], oy + 22, { align: "center", size: 13, color: SOFT });
      if (end && Math.abs(end[0]) < 4 * pen.w) { pen.arrow(end[0], oy, end[0], end[1], { color: GOLD, width: 5, dash: q < 0 ? [7, 5] : undefined }); pen.text("imagem", end[0], oy + (a < 0 ? -12 : Math.abs(end[0] - tip[0]) < 60 ? 40 : 22), { align: "center", size: 13, color: GOLD }); }
    },
    caption() { const { q, a } = image(); return Number.isFinite(q) ? `Imagem ${q > 0 ? "real" : "virtual"}, ${a > 0 ? "direita" : "invertida"} e ${Math.abs(a) > 1.005 ? "maior" : Math.abs(a) < 0.995 ? "menor" : "do mesmo tamanho"}: p' = ${decimal(q)} e aumento ${decimal(a)}.` : "Objeto no foco: os raios saem paralelos e a imagem vai para o infinito."; },
  };
}

export function ondas(first = "2") {
  const state = { n: Number(first), gap: 3, wave: 1.1, t: 0 };
  return {
    state, ratio: 2.1, controls: [choice("n", "Fontes", [[1, "Uma"], [2, "Duas"], [3, "Três"]]), range("gap", "Distância entre as fontes", 0.5, 6, 0.1), range("wave", "Comprimento de onda", 0.5, 2.4, 0.05)],
    play: { step: (seconds) => { state.t += seconds; } },
    draw(pen) {
      const [columns, rows] = [Math.min(230, Math.round(pen.w / 4)), Math.min(120, Math.round(pen.h / 4))];
      const spots = Array.from({ length: state.n }, (_, i) => (i - (state.n - 1) / 2) * state.gap);
      const unit = 14 / columns;
      const k = (2 * Math.PI) / state.wave;
      const [crest, trough] = [channels(EMBER), channels(BLUE)];
      pen.raster(columns, rows, 0, 0, pen.w, pen.h, (i, j, data, at) => {
        const [x, y] = [(i - columns / 2) * unit, (rows * 0.88 - j) * unit];
        let sum = 0;
        for (const spot of spots) { const d = Math.hypot(x - spot, y); sum += Math.sin(k * d - state.t * 5) / Math.sqrt(0.6 + d * 0.5); }
        const v = Math.max(-1, Math.min(1, sum / Math.sqrt(state.n)));
        data.set([...(v > 0 ? crest : trough), 240 * Math.abs(v) ** 0.8], at);
      });
      for (const spot of spots) pen.dot(pen.w / 2 + (spot / 14) * pen.w, pen.h * 0.88, 7, { fill: GOLD, stroke: PANEL });
    },
    caption: () => (state.n === 1 ? "Uma fonte só: os círculos se espalham sem se atrapalhar." : `Onde crista encontra crista a onda dobra. Onde crista encontra vale ela some. ${state.gap > state.wave ? `O primeiro máximo lateral sai a ${decimal((Math.asin(state.wave / state.gap) * 180) / Math.PI, 0)}° do centro.` : "Com as fontes tão juntas, não há máximo lateral."}`),
  };
}

export function cores(first = "luz") {
  const state = { kind: first, r: 1, g: 1, b: 1, t: 0 };
  const mix = (inside) => {
    const lights = [state.r, state.g, state.b];
    return state.kind === "luz" ? lights.map((level, i) => (inside[i] ? level : 0)) : lights.map((level, i) => (inside[i] ? 1 - level : 1));
  };
  const named = () => {
    const [r, g, b] = mix([true, true, true]).map((level) => level > 0.5);
    return { "true,true,true": "branco", "true,true,false": "amarelo", "true,false,true": "magenta", "false,true,true": "ciano", "true,false,false": "vermelho", "false,true,false": "verde", "false,false,true": "azul", "false,false,false": "preto" }[[r, g, b]];
  };
  const percent = (level) => `${decimal(level * 100, 0)}%`;
  return {
    state, ratio: 2.1, controls: [choice("kind", "Misturar", [["luz", "Luzes"], ["tinta", "Tintas"]]), range("r", "Vermelha ou ciano", 0, 1, 0.01, percent), range("g", "Verde ou magenta", 0, 1, 0.01, percent), range("b", "Azul ou amarela", 0, 1, 0.01, percent)],
    play: { step: (seconds) => { state.t += seconds; } },
    draw(pen) {
      const [columns, rows] = [Math.round(pen.w / 2), Math.round(pen.h / 2)];
      const [size, reach] = [rows * 0.29, rows * (0.17 + 0.05 * Math.sin(state.t * 0.9))];
      const spots = [0, 1, 2].map((i) => [columns / 2 + reach * Math.sin((i * 2 * Math.PI) / 3), rows / 2 - reach * Math.cos((i * 2 * Math.PI) / 3)]);
      pen.rect(0, 0, pen.w, pen.h, state.kind === "tinta" ? "#FFFFFF" : "#000000");
      pen.raster(columns, rows, 0, 0, pen.w, pen.h, (i, j, data, at) => {
        const inside = spots.map(([x, y]) => Math.hypot(i - x, j - y) < size);
        if (inside.includes(true)) data.set([...mix(inside).map((level) => 255 * level), 255], at);
      });
    },
    caption: () => `${state.kind === "luz" ? "Somando luzes" : "Somando tintas, que tiram luz"}, o centro fica ${named()}. ${state.kind === "luz" ? "É como a tela do celular: só vermelho, verde e azul." : "É como a impressora: ciano, magenta e amarelo."}`,
  };
}
