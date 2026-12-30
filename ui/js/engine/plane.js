import { decimal } from "../core/format.js";
import { compile } from "./expr.js";
import { Labels } from "./labels.js";
import { FAINT, GOLD, INK, OVER, PANEL, SERIES, SOFT } from "./colors.js";
import { eachItem, parseScene, tint } from "./scene.js";

const E = "expr";

const SHAPES = {
  curva: { args: [E, E, E], optional: 2, binds: ["x"] },
  param: { args: [E, E, E, E], binds: ["u"] },
  implicita: { args: [E], binds: ["x", "y"] },
  ponto: { args: [E, E] },
  seta: { args: [E, E, E, E] },
  seg: { args: [E, E, E, E] },
  poli: { args: [E, "..."] },
  regular: { args: [E, E, E, E, E], optional: 1 },
  circ: { args: [E, E, E] },
  elipse: { args: [E, E, E, E, E], optional: 1 },
  arco: { args: [E, E, E, E, E] },
  fatia: { args: [E, E, E, E, E] },
  area: { args: [E, E, E], binds: ["x"] },
  entre: { args: [E, E, E, E], binds: ["x"] },
  riemann: { args: [E, E, E, E, E], binds: ["x"] },
  tangente: { args: [E, E], binds: ["x"] },
  vert: { args: [E] },
  horiz: { args: [E] },
  pontos: { args: [E, E, E], binds: ["n"] },
  barras: { args: [E, E, E], binds: ["n"] },
  texto: { args: [E, E, "template"] },
  campo: { args: [E, E], binds: ["x", "y"] },
  mapa: { args: [E, E, E], binds: ["x", "y"] },
  edo: { args: ["word", E, "..."], binds: (cells) => [...cells[0].split(","), "t"] },
  roda: { args: [E, E, E, E, E] },
  mola: { args: [E, E, E, E] },
  ret: { args: [E, E, E, E, E], optional: 1 },
  malha: { args: [E, E, E, E] },
  espectro: { args: [E, E, E, E] },
};

const MODES = new Set(["nao", "limpo", "reta", "base"]);

const SETTINGS = {
  x: ([a, b]) => [compile(a), compile(b)],
  y: ([a, b]) => [compile(a), compile(b)],
  eq: () => true,
  razao: ([value]) => Number(value),
  eixos: (words) => (MODES.has(words[0]) ? { mode: words[0], names: words.slice(1) } : { mode: "", names: words }),
};

export const parsePlane = (source) => parseScene(source, SHAPES, SETTINGS);

function niceStep(span, room) {
  const rough = span / Math.max(2, room);
  const base = 10 ** Math.floor(Math.log10(rough));
  return base * [1, 2, 5, 10].find((k) => k * base >= rough * 0.999);
}

const FOOT = 26;

function createFrame(pen, { settings, state, items }) {
  const read = ([a, b]) => [a(state), b(state)];
  let [x0, x1] = read(settings.x ?? [() => -5, () => 5]);
  let [y0, y1] = read(settings.y ?? [() => -3, () => 3]);
  if (settings.eq) {
    const unit = Math.max((x1 - x0) / pen.w, (y1 - y0) / pen.h);
    const grow = (low, high, size) => { const middle = (low + high) / 2; return [middle - (unit * size) / 2, middle + (unit * size) / 2]; };
    [x0, x1] = grow(x0, x1, pen.w);
    [y0, y1] = grow(y0, y1, pen.h);
  }
  const numbered = !settings.eq && !settings.eixos?.mode && y0 >= 0 && !items.some(({ key }) => key === "mapa");
  const floor = numbered ? pen.h - FOOT : pen.h;
  const [sx, sy] = [pen.w / (x1 - x0), floor / (y1 - y0)];
  return { x0, x1, y0, y1, sx, sy, floor, X: (x) => (x - x0) * sx, Y: (y) => floor - (y - y0) * sy, at: (x, y) => [(x - x0) * sx, floor - (y - y0) * sy], from: (px, py) => [x0 + px / sx, y0 + (floor - py) / sy] };
}

const NO_AXES = { mode: "", names: [] };

function nameAxes(pen, frame, labels, { mode, names: [horizontal, vertical] } = NO_AXES) {
  if (mode === "nao") return;
  const [ox, oy] = [Math.min(pen.w - 1, Math.max(1, frame.X(0))), Math.min(frame.floor - 1, Math.max(1, frame.Y(0)))];
  const style = { size: pen.small ? 12 : 13.5, weight: 600, halo: PANEL };
  const [right, left] = [[ox + 10, 18, "left"], [ox - 10, 18, "right"]];
  const high = oy > pen.h - 24 ? oy - 24 : oy - 9;
  if (vertical) labels.put(vertical, ox > pen.w - 90 ? [left, right] : [right, left], style);
  if (horizontal) labels.put(horizontal, [[pen.w - 12, high, "right"], [12, high, "left"]], style);
}

function axes(pen, frame, labels, { mode } = NO_AXES) {
  if (mode === "nao") return;
  const { x0, x1, y0, y1, X, Y } = frame;
  const [ox, oy] = [Math.min(pen.w - 1, Math.max(1, X(0))), Math.min(frame.floor - 1, Math.max(1, Y(0)))];
  const [stepX, stepY] = [niceStep(x1 - x0, pen.w / 90), niceStep(y1 - y0, pen.h / 56)];
  const size = pen.small ? 11 : 12.5;
  const marks = mode !== "limpo" && mode !== "base";
  const upright = mode !== "reta" && mode !== "base";
  const style = { size, color: SOFT, halo: PANEL };
  const steps = (from, to, step) => Array.from({ length: Math.max(0, Math.floor(to / step) - Math.ceil(from / step) + 1) }, (_, i) => Math.ceil(from / step) + i);
  const [across, up] = [steps(x0, x1, stepX), upright ? steps(y0, y1, stepY) : []];
  pen.beneath(() => {
    if (marks) {
      for (const k of across) {
        const x = X(k * stepX);
        if ((k !== 0 || !upright) && x > 16 && x < pen.w - 16) labels.spare(decimal(k * stepX, 3), [x, oy > pen.h - 24 ? oy - 7 : oy + 16, "center"], style);
      }
      for (const k of up) {
        const y = Y(k * stepY);
        if (k !== 0 && y > 14 && y < frame.floor - 10) labels.spare(decimal(k * stepY, 3), [ox < 44 ? ox + 7 : ox - 7, y + 4, ox < 44 ? "left" : "right"], style);
      }
    }
    pen.line([[0, oy], [pen.w, oy]], { color: SOFT, width: 1.4 });
    if (upright) pen.line([[ox, 0], [ox, frame.floor]], { color: SOFT, width: 1.4 });
    if (!marks) return;
    for (const x of across.map((k) => X(k * stepX))) pen.line(upright ? [[x, 0], [x, frame.floor]] : [[x, oy - 6], [x, oy + 6]], { color: FAINT, width: 1, alpha: upright ? 0.32 : 1 });
    for (const y of up.map((k) => Y(k * stepY))) pen.line([[0, y], [pen.w, y]], { color: FAINT, width: 1, alpha: 0.32 });
  });
}

const LIMIT = 1e5;

function trace(pen, points, style) {
  let run = [];
  const flush = () => {
    if (run.length > 1) pen.line(run, style);
    run = [];
  };
  let last = null;
  for (const point of points) {
    const [x, y] = point;
    const good = Number.isFinite(x) && Number.isFinite(y) && Math.abs(y) < LIMIT && Math.abs(x) < LIMIT;
    if (!good || (last && Math.abs(y - last[1]) > pen.h * 2.5)) flush();
    if (good) run.push(point);
    last = good ? point : null;
  }
  flush();
}

function sampleCurve(expression, frame, state, from, to, count) {
  const saved = state.x;
  const points = [];
  for (let i = 0; i <= count; i++) {
    state.x = from + ((to - from) * i) / count;
    points.push(frame.at(state.x, expression(state)));
  }
  if (saved === undefined) delete state.x;
  else state.x = saved;
  return points;
}

function within(state, name, value, run) {
  const saved = state[name];
  state[name] = value;
  const result = run(state);
  if (saved === undefined) delete state[name];
  else state[name] = saved;
  return result;
}

function contour(pen, frame, field, state, style) {
  const [columns, rows] = [Math.round(pen.w / 9), Math.round(pen.h / 9)];
  const [saveX, saveY] = [state.x, state.y];
  const place = (i, j) => frame.from((i * pen.w) / columns, (j * pen.h) / rows);
  const grid = Array.from({ length: rows + 1 }, (_, j) => Array.from({ length: columns + 1 }, (_, i) => {
    [state.x, state.y] = place(i, j);
    return field(state);
  }));
  Object.assign(state, { x: saveX, y: saveY });
  const [cw, ch] = [pen.w / columns, pen.h / rows];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < columns; i++) {
      const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
      const cut = [];
      for (let k = 0; k < 4; k++) {
        const [a, b] = [corners[k], corners[(k + 1) % 4]];
        const [va, vb] = [grid[a[1]][a[0]], grid[b[1]][b[0]]];
        if (va > 0 === vb > 0 || !Number.isFinite(va) || !Number.isFinite(vb)) continue;
        const t = va / (va - vb);
        cut.push([(a[0] + (b[0] - a[0]) * t) * cw, (a[1] + (b[1] - a[1]) * t) * ch]);
      }
      for (let k = 0; k + 1 < cut.length; k += 2) pen.line([cut[k], cut[k + 1]], style);
    }
  }
}

function solve(names, args, state) {
  const n = names.length;
  const [starts, rates] = [args.slice(0, n), args.slice(n, 2 * n)];
  const [end, plotX, plotY] = args.slice(2 * n);
  const keep = [...names, "t"].map((name) => [name, state[name]]);
  let y = starts.map((run) => run(state));
  const total = end(state);
  const steps = 700;
  const h = total / steps;
  const slope = (t, values) => {
    state.t = t;
    names.forEach((name, i) => { state[name] = values[i]; });
    return rates.map((run) => run(state));
  };
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const t = i * h;
    const k1 = slope(t, y);
    points.push([plotX(state), plotY(state)]);
    const k2 = slope(t + h / 2, y.map((v, j) => v + (h / 2) * k1[j]));
    const k3 = slope(t + h / 2, y.map((v, j) => v + (h / 2) * k2[j]));
    const k4 = slope(t + h, y.map((v, j) => v + h * k3[j]));
    y = y.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
  }
  for (const [name, value] of keep) {
    if (value === undefined) delete state[name];
    else state[name] = value;
  }
  return points;
}

function gearOutline(x, y, r, teeth, angle) {
  const points = [];
  const depth = (2 * r) / teeth;
  const pitch = (Math.PI * 2) / teeth;
  for (let k = 0; k < teeth; k++) {
    for (const [part, reach] of [[-0.29, -1.15], [-0.17, 0.95], [0.17, 0.95], [0.29, -1.15]]) {
      const turn = angle + (k + part) * pitch;
      const radius = r + reach * depth * 0.92;
      points.push([x + radius * Math.cos(turn), y + radius * Math.sin(turn)]);
    }
  }
  return points;
}

const WAVES = [[380, 97, 0, 97], [440, 0, 0, 255], [490, 0, 255, 255], [510, 0, 255, 0], [580, 255, 255, 0], [645, 255, 0, 0], [780, 97, 0, 0]];

function lightColor(nanometers) {
  if (nanometers < 380 || nanometers > 780) return [40, 38, 44];
  const next = Math.max(1, WAVES.findIndex(([wave]) => wave >= nanometers));
  const [a, b] = [WAVES[next - 1], WAVES[next]];
  const t = (nanometers - a[0]) / (b[0] - a[0]);
  return [1, 2, 3].map((i) => Math.round(a[i] + (b[i] - a[i]) * t));
}

const HEAT = [[31, 52, 66], [91, 147, 173], [244, 238, 226], [240, 196, 99], [126, 36, 28]];

export function heatColor(value) {
  const at = Math.min(0.99999, Math.max(0, value)) * (HEAT.length - 1);
  const i = Math.floor(at);
  return HEAT[i].map((channel, k) => channel + (HEAT[i + 1][k] - channel) * (at - i));
}

const PAINT = {
  curva(pen, frame, args, style, state) {
    const [from, to] = args.length > 1 ? [args[1](state), args[2]?.(state) ?? frame.x1] : [frame.x0, frame.x1];
    const count = Math.max(40, Math.min(700, Math.round(((to - from) * frame.sx) / 2)));
    trace(pen, sampleCurve(args[0], frame, state, from, to, count), style);
  },
  param(pen, frame, [px, py, from, to], style, state) {
    const [a, b] = [from(state), to(state)];
    const points = [];
    for (let i = 0; i <= 420; i++) points.push(within(state, "u", a + ((b - a) * i) / 420, () => frame.at(px(state), py(state))));
    if (style.filled) pen.shape(points, style.color, style.soft);
    trace(pen, points, style);
  },
  implicita: (pen, frame, [field], style, state) => contour(pen, frame, field, state, style),
  ponto(pen, frame, args, style, state) {
    const [x, y] = frame.at(...args.map((run) => run(state)));
    const r = style.thick ? 9 : style.thin ? 3.2 : 6;
    if (style.hollow) pen.dot(x, y, r, { fill: PANEL, stroke: style.color, width: 2.5 });
    else pen.dot(x, y, r, { fill: style.color, stroke: PANEL, width: 1.5, alpha: style.alpha });
    return [[x + r + 5, y - r - 3], [x - r - 5, y - r - 3, "right"], [x + r + 5, y + r + 13], [x - r - 5, y + r + 13, "right"]];
  },
  seta(pen, frame, args, style, state) {
    const [x1, y1, x2, y2] = args.map((run) => run(state));
    const [a, b] = [frame.at(x1, y1), frame.at(x2, y2)];
    pen.arrow(...a, ...b, style);
    return side(a, b);
  },
  seg(pen, frame, args, style, state) {
    const [x1, y1, x2, y2] = args.map((run) => run(state));
    const [a, b] = [frame.at(x1, y1), frame.at(x2, y2)];
    pen.line([a, b], { ...style, cap: "round" });
    return side(a, b);
  },
  poli(pen, frame, args, style, state) {
    const numbers = args.map((run) => run(state));
    const points = [];
    for (let i = 0; i < numbers.length; i += 2) points.push(frame.at(numbers[i], numbers[i + 1]));
    return polygon(pen, points, style);
  },
  regular(pen, frame, args, style, state) {
    const [x, y, r, n, turn = 0] = args.map((run) => run(state));
    return polygon(pen, Array.from({ length: Math.round(n) }, (_, k) => frame.at(x + r * Math.cos(turn + (k * 2 * Math.PI) / Math.round(n)), y + r * Math.sin(turn + (k * 2 * Math.PI) / Math.round(n)))), style);
  },
  circ(pen, frame, args, style, state) {
    const [x, y, r] = args.map((run) => run(state));
    const points = Array.from({ length: 91 }, (_, k) => frame.at(x + r * Math.cos((k * Math.PI) / 45), y + r * Math.sin((k * Math.PI) / 45)));
    if (style.filled) pen.shape(points, style.color, style.soft);
    pen.line(points, style);
    return [frame.X(x), frame.Y(y) + 5, "center"];
  },
  elipse(pen, frame, args, style, state) {
    const [x, y, a, b, turn = 0] = args.map((run) => run(state));
    const points = Array.from({ length: 121 }, (_, k) => {
      const [u, v] = [a * Math.cos((k * Math.PI) / 60), b * Math.sin((k * Math.PI) / 60)];
      return frame.at(x + u * Math.cos(turn) - v * Math.sin(turn), y + u * Math.sin(turn) + v * Math.cos(turn));
    });
    if (style.filled) pen.shape(points, style.color, style.soft);
    pen.line(points, style);
    return [frame.X(x), frame.Y(y) + 5, "center"];
  },
  arco(pen, frame, args, style, state) {
    const [x, y, r, from, to] = args.map((run) => run(state));
    const points = Array.from({ length: 49 }, (_, k) => { const turn = from + ((to - from) * k) / 48; return frame.at(x + r * Math.cos(turn), y + r * Math.sin(turn)); });
    pen.line(points, style);
    const middle = (from + to) / 2;
    return [frame.X(x + r * 1.35 * Math.cos(middle)), frame.Y(y + r * 1.35 * Math.sin(middle)) + 5, "center"];
  },
  fatia(pen, frame, args, style, state) {
    const [x, y, r, from, to] = args.map((run) => run(state));
    const points = [frame.at(x, y), ...Array.from({ length: 65 }, (_, k) => { const turn = from + ((to - from) * k) / 64; return frame.at(x + r * Math.cos(turn), y + r * Math.sin(turn)); })];
    pen.shape(points, style.color, style.soft, { color: PANEL, width: 1.5, alpha: 1 });
    const middle = (from + to) / 2;
    return [frame.X(x + r * 0.62 * Math.cos(middle)), frame.Y(y + r * 0.62 * Math.sin(middle)) + 5, "center"];
  },
  area(pen, frame, [run, from, to], style, state) {
    const [a, b] = [from(state), to(state)];
    const points = sampleCurve(run, frame, state, a, b, 160).filter(([, y]) => Number.isFinite(y));
    pen.shape([frame.at(a, 0), ...points, frame.at(b, 0)], style.color, style.soft);
    return [frame.X((a + b) / 2), frame.Y(0) - 14, "center"];
  },
  entre(pen, frame, [top, low, from, to], style, state) {
    const [a, b] = [from(state), to(state)];
    pen.shape([...sampleCurve(top, frame, state, a, b, 160), ...sampleCurve(low, frame, state, a, b, 160).reverse()], style.color, style.soft);
    return [frame.X((a + b) / 2), frame.h / 2, "center"];
  },
  riemann(pen, frame, [run, from, to, count, mode], style, state) {
    const [a, b, n, where] = [from(state), to(state), Math.round(count(state)), mode(state)];
    const step = (b - a) / n;
    for (let k = 0; k < n; k++) {
      const height = within(state, "x", a + (k + where) * step, run);
      polygon(pen, [frame.at(a + k * step, 0), frame.at(a + k * step, height), frame.at(a + (k + 1) * step, height), frame.at(a + (k + 1) * step, 0)], { ...style, width: 1, filled: true, soft: 0.4 });
    }
  },
  tangente(pen, frame, [run, at], style, state) {
    const x = at(state);
    const h = 1e-4;
    const [low, middle, high] = [-h, 0, h].map((d) => within(state, "x", x + d, run));
    const slope = (high - low) / (2 * h);
    pen.line([frame.at(frame.x0, middle + slope * (frame.x0 - x)), frame.at(frame.x1, middle + slope * (frame.x1 - x))], style);
    pen.dot(...frame.at(x, middle), 6, { fill: style.color, stroke: PANEL });
  },
  vert(pen, frame, [run], style, state) {
    const x = frame.X(run(state));
    pen.line([[x, 0], [x, frame.floor]], style);
    return [[x + 7, 34], [x - 7, 34, "right"]];
  },
  horiz(pen, frame, [run], style, state) {
    const y = frame.Y(run(state));
    pen.line([[0, y], [pen.w, y]], style);
    return [[pen.w - 10, y - 8, "right"], [pen.w - 10, y + 18, "right"], [10, y - 8], [10, y + 18]];
  },
  pontos(pen, frame, [run, from, to], style, state) {
    for (let n = Math.round(from(state)); n <= to(state) + 1e-9; n++) {
      const value = within(state, "n", n, run);
      const [x, y] = frame.at(n, value);
      pen.line([[x, frame.Y(0)], [x, y]], { color: style.color, width: 1.5, alpha: 0.45 });
      pen.dot(x, y, style.thin ? 3 : 5, { fill: style.color });
    }
  },
  barras(pen, frame, [run, from, to], style, state) {
    const width = Math.max(2, frame.sx * 0.76);
    for (let n = Math.round(from(state)); n <= to(state) + 1e-9; n++) {
      const [x, y] = frame.at(n, within(state, "n", n, run));
      const zero = frame.Y(0);
      pen.rect(x - width / 2, Math.min(y, zero), width, Math.abs(zero - y), style.color, 0.85);
    }
  },
  texto: (pen, frame, [px, py], style, state) => [[frame.X(px(state)), frame.Y(py(state)), "center"]],
  campo(pen, frame, [fx, fy], style, state) {
    const step = Math.max(34, pen.w / 22);
    const arrows = [];
    let top = 1e-9;
    for (let px = step / 2; px < pen.w; px += step) {
      for (let py = step / 2; py < pen.h; py += step) {
        const [x, y] = frame.from(px, py);
        const [saveX, saveY] = [state.x, state.y];
        Object.assign(state, { x, y });
        const [vx, vy] = [fx(state), fy(state)];
        Object.assign(state, { x: saveX, y: saveY });
        const size = Math.hypot(vx, vy);
        if (!Number.isFinite(size)) continue;
        arrows.push([px, py, vx / (size || 1), vy / (size || 1), size]);
        top = Math.max(top, size);
      }
    }
    for (const [px, py, vx, vy, size] of arrows) {
      const part = (size / top) ** 0.32;
      const reach = step * 0.44 * (0.35 + 0.65 * part);
      pen.arrow(px - vx * reach, py + vy * reach, px + vx * reach, py - vy * reach, { color: style.color, width: 1.8, alpha: 0.25 + 0.75 * part });
    }
  },
  mapa(pen, frame, [run, low, high], style, state) {
    const [columns, rows] = [Math.min(240, Math.round(pen.w / 4)), Math.min(150, Math.round(pen.h / 4))];
    const [a, b] = [low(state), high(state)];
    const [saveX, saveY] = [state.x, state.y];
    pen.raster(columns, rows, 0, 0, pen.w, pen.h, (i, j, data, at) => {
      [state.x, state.y] = frame.from(((i + 0.5) * pen.w) / columns, ((j + 0.5) * pen.h) / rows);
      const [r, g, blue] = heatColor((run(state) - a) / (b - a));
      data[at] = r;
      data[at + 1] = g;
      data[at + 2] = blue;
      data[at + 3] = 215;
    });
    Object.assign(state, { x: saveX, y: saveY });
  },
  edo(pen, frame, [names, ...args], style, state) {
    const points = solve(names.split(","), args, state).map(([x, y]) => frame.at(x, y));
    trace(pen, points, style);
    if (style.filled) pen.dot(...points.at(-1), 7, { fill: style.color, stroke: PANEL });
  },
  roda(pen, frame, args, style, state) {
    const [x, y, r, teeth, angle] = args.map((run) => run(state));
    const points = gearOutline(x, y, r, Math.max(4, Math.round(teeth)), angle).map(([a, b]) => frame.at(a, b));
    pen.shape(points, style.color, 0.9);
    const [cx, cy] = frame.at(x, y);
    pen.dot(cx, cy, r * frame.sx * 0.2, { fill: PANEL });
    pen.line([[cx, cy], frame.at(x + r * 0.72 * Math.cos(angle), y + r * 0.72 * Math.sin(angle))], { color: PANEL, width: 3 });
    return [cx, cy - r * frame.sx - 16, "center"];
  },
  mola(pen, frame, args, style, state) {
    const [x1, y1, x2, y2] = args.map((run) => run(state));
    const [a, b] = [frame.at(x1, y1), frame.at(x2, y2)];
    const size = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const [ux, uy] = [(b[0] - a[0]) / size, (b[1] - a[1]) / size];
    const points = [a];
    for (let k = 0; k <= 22; k++) {
      const along = size * (0.1 + (0.8 * k) / 22);
      const across = k === 0 || k === 22 ? 0 : k % 2 ? 11 : -11;
      points.push([a[0] + ux * along - uy * across, a[1] + uy * along + ux * across]);
    }
    pen.line([...points, b], style);
  },
  ret(pen, frame, args, style, state) {
    const [x, y, w, height, turn = 0] = args.map((run) => run(state));
    const corner = (i, j) => frame.at(x + (i * w * Math.cos(turn)) / 2 - (j * height * Math.sin(turn)) / 2, y + (i * w * Math.sin(turn)) / 2 + (j * height * Math.cos(turn)) / 2);
    polygon(pen, [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)], style);
    return [frame.X(x), frame.Y(y) + 5, "center"];
  },
  malha(pen, frame, args, style, state) {
    const [a, b, c, d] = args.map((run) => run(state));
    const size = 12;
    const place = (x, y) => frame.at(a * x + b * y, c * x + d * y);
    for (let k = -size; k <= size; k++) {
      const strong = k === 0;
      pen.line([place(k, -size), place(k, size)], { color: style.color, width: strong ? 2 : 1, alpha: strong ? 0.95 : 0.45 });
      pen.line([place(-size, k), place(size, k)], { color: style.color, width: strong ? 2 : 1, alpha: strong ? 0.95 : 0.45 });
    }
  },
  espectro(pen, frame, args, style, state) {
    const [low, high, y0, y1] = args.map((run) => run(state));
    const [left, right, top, bottom] = [frame.X(low), frame.X(high), frame.Y(y1), frame.Y(y0)];
    for (let px = left; px < right; px += 2) pen.rect(px, top, 2.6, bottom - top, `rgb(${lightColor(low + ((px - left) / (right - left)) * (high - low)).join(" ")})`);
  },
};

function side(a, b) {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const size = Math.hypot(dx, dy) || 1;
  const [nx, ny] = dx < 0 ? [-dy, dx] : [dy, -dx];
  return [16, -16].map((far) => [(a[0] + b[0]) / 2 + (nx / size) * far, (a[1] + b[1]) / 2 + (ny / size) * far + 5, "center"]);
}

function polygon(pen, points, style) {
  if (style.filled) pen.shape(points, style.color, style.soft);
  pen.line(points, { ...style, close: true });
  const middle = [0, 1].map((k) => points.reduce((sum, point) => sum + point[k], 0) / points.length);
  return [middle[0], middle[1] + 5, "center"];
}

const LISTED = new Set(["curva", "param", "implicita", "edo", "pontos", "barras", "area", "entre", "riemann", "tangente"]);

function legend(pen, labels, entries) {
  const style = { size: pen.small ? 12.5 : 14.5, weight: 500, halo: PANEL };
  entries.forEach(([color, words], i) => {
    const box = labels.box(words, [pen.w - 16, 24 + i * (style.size + 9), "right"], style);
    labels.write(words, box, style);
    pen.rect(box.left - 22, box.base - style.size * 0.45, 14, 4, color);
    labels.keep({ ...box, left: box.left - 22, right: box.left });
  });
}

export function drawPlane(pen, scene) {
  const { state, settings } = scene;
  const frame = createFrame(pen, scene);
  frame.h = pen.h;
  scene.frame = frame;
  const labels = new Labels(pen, scene.places);
  const [listed, texts, names] = [[], [], []];
  const small = pen.small ? 12.5 : 15;
  let turn = 0;
  let previous = null;
  eachItem(scene, (item) => {
    if (item !== previous && LISTED.has(item.key) && !item.color && !item.paint) turn++;
    const color = tint(item, state) ?? (LISTED.has(item.key) ? SERIES[(turn - 1) % SERIES.length] : INK);
    const alpha = item.alpha ? Math.min(1, Math.max(0, item.alpha(state))) : 1;
    const style = { color, width: item.thin ? 1.4 : item.thick ? 5 : 2.6, dash: item.dashed ? [7, 6] : [], alpha, soft: item.alpha ? alpha : 0.3, filled: item.filled, hollow: item.hollow, thick: item.thick, thin: item.thin };
    const spots = PAINT[item.key](pen, frame, item.args, style, state);
    if (item.key === "ponto" && item.name) {
      const [x, y] = frame.at(...item.args.map((run) => run(state)));
      labels.keep({ left: x - 7, right: x + 7, top: y - 7, bottom: y + 7 });
    }
    if (item.key === "texto") texts.push([item.args[2](state), spots, { color, size: item.thick ? (pen.small ? 17 : 22) : small, weight: item.thick ? 650 : 500, halo: PANEL }, item]);
    else if (item.name && LISTED.has(item.key)) {
      if (item !== previous) listed.push([color, item.name(state)]);
    } else if (item.name && spots) names.push([item.name(state), Array.isArray(spots[0]) ? spots : [spots], { size: small, weight: 600, color: item.key === "fatia" && style.soft > 0.6 ? OVER : item.key === "fatia" || (item.filled && !item.alpha) ? INK : color, halo: item.key === "fatia" ? undefined : PANEL }, item]);
    previous = item;
  });
  for (const [nameX, , nameY] of scene.drags ?? []) {
    if (!nameY) continue;
    pen.dot(...frame.at(state[nameX], state[nameY]), 13, { fill: null, stroke: GOLD, width: 1.5, alpha: 0.8 });
  }
  legend(pen, labels, listed);
  const bare = scene.items.some((item) => item.key === "mapa");
  if (!bare) nameAxes(pen, frame, labels, settings.eixos);
  for (const label of [...texts, ...names]) labels.put(...label);
  if (!bare) axes(pen, frame, labels, settings.eixos);
}

export function dragPlane(scene, px, py, begin) {
  if (!scene.drags?.length || !scene.frame) return;
  const { state, frame, drags, controls } = scene;
  if (begin) {
    const far = ([nameX, , nameY]) => Math.hypot(frame.X(state[nameX]) - px, nameY ? frame.Y(state[nameY]) - py : 0);
    scene.held = drags.reduce((best, drag) => (far(drag) < far(best) ? drag : best));
  }
  const [x, y] = frame.from(px, py);
  const [nameX, , nameY] = scene.held ?? drags[0];
  const put = (name, value, low, high) => {
    const control = controls.find(({ key }) => key === name);
    const [from, to] = control ? [control.min, control.max] : [low, high];
    const step = control?.step ?? 0;
    const inside = Math.min(to, Math.max(from, value));
    state[name] = step ? Number((Math.round((inside - from) / step) * step + from).toFixed(6)) : inside;
  };
  put(nameX, x, frame.x0, frame.x1);
  if (nameY) put(nameY, y, frame.y0, frame.y1);
}
