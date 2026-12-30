import { button, h, rich, tex } from "../core/dom.js";
import { decimal } from "../core/format.js";
import { answerOf, setAnswer } from "../core/progress.js";
import { compile, scope } from "../engine/expr.js";
import { template } from "../engine/template.js";

export const paragraphs = (items) => items.map((text) => h("p", null, rich(text)));

export function math({ formulas, symbols }) {
  if (!formulas.length && !symbols.length) return null;
  return h("div", { class: "card math" },
    h("h3", null, formulas.length > 1 ? "As fórmulas" : "A fórmula"),
    formulas.map((source) => tex(source, true)),
    symbols.length > 0 && h("dl", { class: "symbols" }, symbols.map(([symbol, meaning]) => h("div", null, h("dt", null, tex(symbol)), h("dd", null, rich(meaning))))));
}

export function calculator({ title, fields, outputs }) {
  const state = scope(Object.fromEntries(fields.map(({ name, value }) => [name, value])));
  const runs = outputs.map((output) => ({ ...output, run: compile(output.expression), say: template(output.note) }));
  const results = h("div", { class: "results", "aria-live": "polite" });

  function refresh() {
    results.replaceChildren(...runs.map(({ label, run, unit, digits, note, say }, i) => {
      const value = run(state);
      state[`r${i + 1}`] = value;
      return h("div", { class: "result" }, h("h4", null, label), h("p", { class: "result-answer" }, `${decimal(value, digits)}${unit && Number.isFinite(value) ? ` ${unit}` : ""}`), note && h("p", { class: "result-note" }, say(state)));
    }));
  }

  const inputs = fields.map(({ name, value, min, max, label, unit, whole }) => {
    const note = h("span", { class: "field-note" }, unit);
    const input = h("input", { type: "number", inputmode: "decimal", min, max, step: whole ? 1 : "any", value, onInput: () => {
      const next = Number(input.value);
      const good = input.value !== "" && Number.isFinite(next) && next >= min && next <= max && (!whole || Number.isInteger(next));
      input.setAttribute("aria-invalid", String(!good));
      note.textContent = good ? unit : `Use ${whole ? "um número inteiro" : "um valor"} entre ${decimal(min, 4)} e ${decimal(max, 4)}`;
      if (!good) return;
      state[name] = next;
      refresh();
    } });
    return h("label", { class: "field" }, h("span", null, label), input, note);
  });
  refresh();
  return h("div", { class: "card calculator" }, h("h3", null, title), h("div", { class: "fields" }, inputs), results);
}

export function exercise({ question, steps, answer }, { key, number, done }) {
  let shown = 0;
  const list = h("ol", { class: "solution" });
  const verdict = h("p", { class: "solution-answer", hidden: true }, h("strong", null, "Resposta: "), rich(answer));
  const next = button("Ver o primeiro passo", () => reveal(1), "main");
  const all = button("Ver tudo", () => reveal(steps.length));
  const marks = h("div", { class: "actions marks", hidden: true }, [[true, "Acertei"], [false, "Errei"]].map(([right, text]) => h("button", { class: "btn", type: "button", "aria-pressed": String(answerOf(key) === right), onClick: (event) => {
    setAnswer(key, right);
    for (const node of event.currentTarget.parentElement.children) node.setAttribute("aria-pressed", String(node === event.currentTarget));
    done?.(right);
  } }, text)));

  function reveal(amount) {
    for (const { text, formula } of steps.slice(shown, shown + amount)) list.append(h("li", null, h("span", null, rich(text)), formula && tex(formula, true)));
    shown = Math.min(steps.length, shown + amount);
    next.textContent = "Próximo passo";
    if (shown < steps.length) return;
    next.remove();
    all.remove();
    verdict.hidden = false;
    marks.hidden = false;
  }

  return h("section", { class: "card exercise" },
    h("h3", null, number ? `Exercício ${number}` : "Exercício resolvido"),
    h("p", { class: "question" }, rich(question)), list, verdict,
    h("div", { class: "actions" }, next, steps.length > 1 && all), marks);
}
