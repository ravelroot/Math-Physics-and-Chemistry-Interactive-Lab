import { button, h, icon } from "../core/dom.js";
import { decimal, raise } from "../core/format.js";
import { BLUE, EMBER, FAINT, GOLD, GREEN, INK, OVER, PINK, SOFT } from "../engine/colors.js";
import { ELEMENTS, countAtoms, elementOf, molarMass, pretty } from "../science/elements.js";
import { choice, range } from "./steps.js";

const FAMILIES = ["metal alcalino", "metal alcalino-terroso", "metal de transição", "outro metal", "semimetal", "não metal", "halogênio", "gás nobre", "lantanídeo", "actinídeo"];

export function periodica() {
  let chosen = 0;
  let timer = 0;
  const sheet = h("div", { class: "element", "aria-live": "polite" });
  const cells = ELEMENTS.map(({ z, symbol, name, period, group, series }, i) => {
    const node = h("button", { type: "button", "aria-label": `${name}, número ${z}`, onClick: () => { stop(); pick(i); } }, h("span", null, String(z)), h("strong", null, symbol));
    node.style.setProperty("grid-column", String(series ? series + 2 : group));
    node.style.setProperty("grid-row", String(series ? period + 2 : period));
    return node;
  });
  const filter = h("select", { onChange: () => cells.forEach((node, i) => node.classList.toggle("dim", filter.value !== "" && ELEMENTS[i].family !== filter.value)) }, h("option", { value: "" }, "Todas as famílias"), FAMILIES.map((name) => h("option", { value: name }, name[0].toUpperCase() + name.slice(1))));
  const play = button("", () => (timer ? stop() : run()), "player-toggle");
  const dress = () => play.replaceChildren(icon(timer ? "pause" : "play"), timer ? "Pausar" : "Percorrer os elementos");

  function pick(i) {
    cells[chosen].setAttribute("aria-pressed", "false");
    chosen = i;
    cells[i].setAttribute("aria-pressed", "true");
    const { z, symbol, name, mass, pull, period, group, series, family, shells, layers } = ELEMENTS[i];
    const facts = [["Nome", name], ["Número atômico", z], ["Massa atômica", `${decimal(mass, 3)} u`], ["Família", family], ["Período e grupo", series ? `${period}, série f` : `${period} e ${group}`], ["Eletronegatividade", pull ? decimal(pull) : "sem valor"], ["Elétrons por camada", layers.join(", ")], ["Configuração", shells.map(([level, amount]) => `${level}${raise(amount)}`).join(" ")]];
    sheet.replaceChildren(h("strong", null, symbol), h("dl", null, facts.map(([term, value]) => h("div", null, h("dt", null, term), h("dd", null, String(value))))));
  }

  function run() {
    timer = window.setInterval(() => { if (sheet.isConnected) pick((chosen + 1) % ELEMENTS.length); else stop(); }, 700);
    dress();
  }

  function stop() {
    window.clearInterval(timer);
    timer = 0;
    dress();
  }

  pick(25);
  dress();
  return h("div", { class: "kit" }, h("div", { class: "kit-row" }, play, h("label", { class: "field" }, h("span", null, "Destacar"), filter)), h("div", { class: "kit-scroll" }, h("div", { class: "periodic" }, cells)), sheet);
}

export function balanco(...reactions) {
  const list = (reactions.length ? reactions : ["H2 + O2 = H2O", "N2 + H2 = NH3", "CH4 + O2 = CO2 + H2O", "Fe + O2 = Fe2O3", "Al + HCl = AlCl3 + H2"]).map((text) => text.split("=").map((side) => side.split("+").map((item) => item.trim())));
  const answer = ([left, right]) => {
    const all = [...left, ...right];
    const atoms = all.map(countAtoms);
    const symbols = [...new Set(atoms.flatMap((map) => [...map.keys()]))];
    const amounts = Array(all.length).fill(1);
    for (;;) {
      if (symbols.every((symbol) => atoms.reduce((sum, map, i) => sum + (i < left.length ? 1 : -1) * amounts[i] * (map.get(symbol) ?? 0), 0) === 0)) return amounts;
      let i = 0;
      while (i < amounts.length && amounts[i] === 12) amounts[i++] = 1;
      if (i === amounts.length) return null;
      amounts[i]++;
    }
  };
  const right = list.map(answer);
  const state = { r: 0, k0: 1, k1: 1, k2: 1, k3: 1, shown: 0, at: 0 };
  const parts = () => list[state.r].flat();
  const ways = () => list[state.r][0].length;
  const keys = [0, 1, 2, 3].map((i) => ({ ...range(`k${i}`, `Número da substância ${i + 1}`, 1, 12, 1), when: () => i < parts().length }));
  return {
    state, ratio: 2.4, controls: [choice("r", "Reação", list.map((sides, i) => [i, sides.map((side) => side.map(pretty).join(" + ")).join(" → ")])), ...keys],
    prepare() { if (state.shown !== state.r) Object.assign(state, { shown: state.r, k0: 1, k1: 1, k2: 1, k3: 1, at: 0 }); },
    play: { seconds: 5, loop: false, get: () => state.at, set: (part) => {
      state.at = part;
      const goals = right[state.r];
      let left = Math.floor(part * (goals.reduce((sum, goal) => sum + goal - 1, 0) + 1));
      goals.forEach((goal, i) => {
        const more = Math.min(goal - 1, left);
        state[`k${i}`] = 1 + more;
        left -= more;
      });
    } },
    draw(pen) {
      const all = parts();
      const text = all.map((item, i) => `${state[`k${i}`] > 1 ? state[`k${i}`] : ""}${pretty(item)}`);
      pen.text(`${text.slice(0, ways()).join(" + ")}  →  ${text.slice(ways()).join(" + ")}`, pen.w / 2, pen.h * 0.2, { align: "center", size: pen.small ? 20 : 30, weight: 650, face: "Inter" });
      const symbols = [...new Set(all.flatMap((item) => [...countAtoms(item).keys()]))];
      const count = (symbol, from, to) => all.slice(from, to).reduce((sum, item, i) => sum + state[`k${from + i}`] * (countAtoms(item).get(symbol) ?? 0), 0);
      const wide = Math.min(210, pen.w / symbols.length);
      symbols.forEach((symbol, i) => {
        const x = pen.w / 2 + (i - (symbols.length - 1) / 2) * wide;
        const [a, b] = [count(symbol, 0, ways()), count(symbol, ways(), all.length)];
        const good = a === b;
        const unit = (pen.h * 0.38) / Math.max(8, a, b);
        const base = pen.h * 0.82;
        [[a, -1, BLUE], [b, 1, EMBER]].forEach(([value, side, color]) => { pen.rect(x + side * 24 - 18, base - value * unit, 36, value * unit, good ? GREEN : color); pen.text(String(value), x + side * 24, base - value * unit - 8, { align: "center", weight: 600 }); });
        pen.text(symbol, x, pen.h * 0.94, { align: "center", size: 20, weight: 650, color: good ? GREEN : INK });
      });
    },
    caption() {
      const all = parts();
      const same = all.flatMap((item) => [...countAtoms(item).keys()]).every((symbol) => all.reduce((sum, item, i) => sum + (i < ways() ? 1 : -1) * state[`k${i}`] * (countAtoms(item).get(symbol) ?? 0), 0) === 0);
      return same ? "Balanceada: o número de átomos de cada elemento é igual dos dois lados." : "Ainda não fecha. Mude os números até as duas barras de cada elemento ficarem iguais.";
    },
  };
}

export function molar(start = "H2SO4") {
  const out = h("div", { class: "results", "aria-live": "polite" });
  const input = h("input", { type: "text", value: start, maxlength: 40, spellcheck: "false", autocomplete: "off", onInput: () => refresh() });
  const note = h("span", { class: "field-note" });
  const examples = ["H2O", "C6H12O6", "CaCO3", "Ca(OH)2", "C2H5OH", "(NH4)2SO4", "NaCl"];
  let timer = 0;
  const play = button("", () => (timer ? stop() : run()), "player-toggle");
  const dress = () => play.replaceChildren(icon(timer ? "pause" : "play"), timer ? "Pausar" : "Mostrar exemplos");
  function run() { let at = 0; timer = window.setInterval(() => { if (!out.isConnected) { stop(); return; } input.value = examples[at++ % examples.length]; refresh(); }, 1800); dress(); }
  function stop() { window.clearInterval(timer); timer = 0; dress(); }
  function refresh() {
    try {
      const atoms = [...countAtoms(input.value.trim())];
      if (!atoms.length) throw new SyntaxError("Digite uma fórmula, como H2O");
      const total = molarMass(input.value.trim());
      input.setAttribute("aria-invalid", "false");
      note.textContent = "Use maiúsculas e minúsculas certas: Co é cobalto, CO é monóxido de carbono.";
      out.replaceChildren(h("div", { class: "result" }, h("h4", null, `Massa molar de ${pretty(input.value.trim())}`), h("p", { class: "result-answer" }, `${decimal(total, 3)} g/mol`)),
        ...atoms.map(([symbol, amount]) => h("div", { class: "result" }, h("h4", null, `${elementOf(symbol).name}, ${amount} × ${decimal(elementOf(symbol).mass, 3)}`), h("p", { class: "result-answer" }, `${decimal((100 * amount * elementOf(symbol).mass) / total, 1)}% da massa`))));
    } catch (error) {
      input.setAttribute("aria-invalid", "true");
      note.textContent = error.message;
    }
  }
  refresh();
  dress();
  return h("div", { class: "kit" }, h("div", { class: "kit-row" }, h("label", { class: "field" }, h("span", null, "Fórmula da substância"), input, note), play), out);
}

export function camadas(start = "11", mode = "bohr") {
  const state = { z: Number(start), turn: 0, view: mode };
  return {
    state, ratio: 2, controls: [range("z", "Número atômico", 1, 54, 1), choice("view", "Mostrar", [["bohr", "Camadas"], ["caixas", "Orbitais"]])],
    play: { seconds: 27, loop: true, get: () => state.at ?? (state.z - 1) / 54, set: (part) => { state.at = part; state.z = Math.min(54, 1 + Math.floor(part * 54)); }, step: (seconds) => { state.turn += seconds; } },
    draw(pen) {
      const { symbol, layers, shells, z } = ELEMENTS[state.z - 1];
      if (state.view === "caixas") {
        const size = Math.min(34, pen.w / 26);
        const spots = { s: 0, p: 1, d: 2, f: 3 };
        const rows = 5;
        for (const [level, amount] of shells) {
          const [n, kind] = [Number(level[0]), level[1]];
          const boxes = 2 * spots[kind] + 1;
          const x = pen.w * 0.1 + [0, 1.9, 5.7, 11.5][spots[kind]] * size * 1.1;
          const y = pen.h * 0.9 - (n - 1) * ((pen.h * 0.84) / rows) - size;
          for (let k = 0; k < boxes; k++) {
            pen.frame(x + k * size, y, size, size, SOFT, 1.5);
            if (k < amount) pen.arrow(x + (k + 0.35) * size, y + size * 0.82, x + (k + 0.35) * size, y + size * 0.16, { color: BLUE, width: 2.2 });
            if (k + boxes < amount) pen.arrow(x + (k + 0.65) * size, y + size * 0.18, x + (k + 0.65) * size, y + size * 0.84, { color: EMBER, width: 2.2 });
          }
          pen.text(level, x + (boxes * size) / 2, y + size + 15, { align: "center", size: 13, color: SOFT });
        }
        pen.text(symbol, pen.w * 0.88, pen.h * 0.3, { align: "center", size: 54, weight: 700, face: "Inter" });
        return;
      }
      const step = (pen.h * 0.44) / (layers.length + 0.6);
      const [x, y] = [pen.w / 2, pen.h / 2];
      pen.dot(x, y, Math.min(24, step * 0.9), { fill: EMBER });
      pen.text(symbol, x, y + 6, { align: "center", weight: 700, size: 17, color: OVER });
      layers.forEach((amount, i) => {
        const r = step * (i + 1.5);
        pen.dot(x, y, r, { fill: null, stroke: FAINT, width: 1.5 });
        for (let k = 0; k < amount; k++) { const turn = (k * 2 * Math.PI) / amount + (state.turn * 1.6) / (i + 1) - Math.PI / 2; pen.dot(x + r * Math.cos(turn), y + r * Math.sin(turn), pen.small ? 3.5 : 5, { fill: i === layers.length - 1 ? GOLD : BLUE }); }
        pen.text(`${"KLMNO"[i]}: ${amount}`, pen.w * 0.86, pen.h * 0.2 + i * 26, { color: i === layers.length - 1 ? GOLD : SOFT, weight: 600, align: "center" });
      });
      pen.text(`${z}+`, x, y + Math.min(24, step * 0.9) + 15, { align: "center", size: 11, color: SOFT });
    },
    caption() { const { name, layers, shells, family } = ELEMENTS[state.z - 1]; const last = layers.at(-1); return `${name}, ${family}: ${shells.map(([level, amount]) => `${level}${raise(amount)}`).join(" ")}. ${last === 1 ? "Tem 1 elétron" : `Tem ${last} elétrons`} na última camada.`; },
  };
}

export function gas() {
  const total = 110;
  const state = { heat: 300, size: 1, hits: 0, push: 0 };
  let balls = null;
  const speed = () => Math.sqrt(state.heat / 300) * 0.32;
  const seed = () => { balls = Array.from({ length: total }, () => { const turn = Math.random() * 2 * Math.PI; const v = 0.4 + Math.random() * 1.1; return { x: Math.random(), y: Math.random(), vx: Math.cos(turn) * v, vy: Math.sin(turn) * v, red: Math.random() < 0.05 }; }); };
  seed();
  return {
    state, ratio: 2.2, controls: [range("heat", "Temperatura", 50, 1000, 10, (v) => `${v} K`), range("size", "Volume", 0.3, 1, 0.01, (v) => `${decimal(v * 100, 0)}%`)],
    play: { step(seconds) {
      const v = speed();
      let push = 0;
      for (const ball of balls) {
        ball.x += (ball.vx * v * seconds) / state.size;
        ball.y += ball.vy * v * seconds * 1.7;
        if (ball.x < 0 || ball.x > 1) { ball.x = Math.min(1, Math.max(0, ball.x)); ball.vx *= -1; push += Math.abs(ball.vx) * v; }
        if (ball.y < 0 || ball.y > 1) { ball.y = Math.min(1, Math.max(0, ball.y)); ball.vy *= -1; }
      }
      state.push += (push / seconds - state.push) * Math.min(1, seconds * 1.5);
      for (let i = 0; i < 6; i++) { const [a, b] = [balls[Math.floor(Math.random() * total)], balls[Math.floor(Math.random() * total)]]; if (a === b) continue; const turn = Math.random() * 2 * Math.PI; const energy = a.vx ** 2 + a.vy ** 2 + b.vx ** 2 + b.vy ** 2; const part = Math.sqrt(energy * (0.2 + 0.6 * Math.random())); const rest = Math.sqrt(energy - part ** 2); [a.vx, a.vy, b.vx, b.vy] = [part * Math.cos(turn), part * Math.sin(turn), rest * Math.cos(turn * 1.7), rest * Math.sin(turn * 1.7)]; }
    } },
    draw(pen) {
      const [left, top, full, tall] = [30, 24, pen.w * 0.6 - 30, pen.h - 48];
      const wide = full * state.size;
      pen.frame(left, top, full, tall, FAINT);
      pen.rect(left + wide, top - 6, 12, tall + 12, SOFT);
      pen.line([[left + wide + 12, top + tall / 2], [left + full + 26, top + tall / 2]], { color: SOFT, width: 6 });
      const v = speed();
      for (const ball of balls) { const fast = Math.min(1, (Math.hypot(ball.vx, ball.vy) * v) / 0.9); pen.dot(left + 6 + ball.x * (wide - 12), top + 6 + ball.y * (tall - 12), 4.5, { fill: ball.red ? GOLD : fast > 0.5 ? PINK : fast > 0.28 ? EMBER : BLUE }); }
      const [x0, y0, w, height] = [pen.w * 0.68, pen.h - 34, pen.w * 0.29, pen.h * 0.72];
      const curve = (x) => { const a = (300 / state.heat); return a * x * Math.exp((-a * x * x) / 2); };
      pen.line([[x0, y0], [x0 + w, y0]], { color: SOFT });
      pen.line(Array.from({ length: 80 }, (_, i) => { const x = (i / 79) * 5; return [x0 + (x / 5) * w, y0 - (curve(x) / 1.5) * height]; }), { color: EMBER, width: 3 });
      pen.text("velocidade", x0 + w, y0 + 18, { align: "right", size: 13, color: SOFT });
      pen.text("moléculas", x0, y0 - height - 6, { size: 13, color: SOFT });
    },
    caption: () => `Pressão ${decimal(state.heat / 300 / state.size, 2)} vezes a inicial, porque P é proporcional a T dividido por V. ${state.heat > 500 ? "Quente: as moléculas correm e batem forte." : state.heat < 150 ? "Frio: quase não se mexem." : "Cada batida na parede é um empurrãozinho, e a soma é a pressão."}`,
  };
}
