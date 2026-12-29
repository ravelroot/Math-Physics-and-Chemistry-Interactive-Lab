import { slug } from "../core/format.js";

export const LEVELS = { basico: "Básico", intermediario: "Intermediário", avancado: "Avançado" };

const split = (text, mark) => text.split(mark).map((part) => part.trim());

function calculator(line) {
  const [title, ...parts] = split(line, " | ");
  const fields = [];
  const outputs = [];
  for (const part of parts) {
    const [kind, ...words] = part.split(" ");
    const cells = split(words.join(" "), ";");
    if (kind === "in") {
      const [name, value, min, max, label, unit = "", whole = ""] = cells;
      fields.push({ name, value: Number(value), min: Number(min), max: Number(max), label, unit, whole: whole === "inteiro" });
    } else if (kind === "out") {
      const [label, expression, unit = "", digits = "3", note = ""] = cells;
      outputs.push({ label, expression, unit, digits: Number(digits || 3), note });
    } else throw new SyntaxError(`calculadora "${title}": "${part}"`);
  }
  return { title, fields, outputs };
}

const MARKS = {
  "~": (topic, text) => { topic.everyday = text; },
  "$": (topic, text) => topic.formulas.push(text),
  "@": (topic, text) => topic.symbols.push(split(text, " | ")),
  "%": (topic, text) => topic.figures.push({ kind: "plane", source: text }),
  "%%": (topic, text) => topic.figures.push({ kind: "space", source: text }),
  "%=": (topic, text) => {
    const [name, ...args] = split(text, " | ");
    topic.figures.push({ kind: name, args });
  },
  "=": (topic, text) => topic.calculators.push(calculator(text)),
  "?": (topic, text) => topic.exercises.push({ question: text, steps: [], answer: "", checks: [] }),
  "-": (topic, text) => {
    const [words, formula = ""] = split(text, " :: ");
    topic.exercises.at(-1).steps.push({ text: words, formula });
  },
  "*": (topic, text) => { topic.exercises.at(-1).answer = text; },
  "!": (topic, text) => topic.exercises.at(-1).checks.push(text),
};

export function parseLesson(source) {
  const lesson = { title: "", level: "", lead: "", topics: [] };
  for (const raw of source.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const space = line.indexOf(" ");
    const [mark, rest] = [line.slice(0, space), line.slice(space + 1).trim()];
    if (mark === "#") {
      const [title, level] = split(rest, " | ");
      Object.assign(lesson, { title, level });
    } else if (mark === ">") lesson.lead = rest;
    else if (mark === "##") lesson.topics.push({ id: slug(rest), title: rest, words: [], everyday: "", formulas: [], symbols: [], figures: [], calculators: [], exercises: [] });
    else if (Object.hasOwn(MARKS, mark)) MARKS[mark](lesson.topics.at(-1), rest);
    else lesson.topics.at(-1).words.push(line);
  }
  return lesson;
}
