import { read, write } from "./storage.js";

const STUDIED = "eixo.estudados";
const ANSWERS = "eixo.respostas";
const KEY = /^[a-z0-9-]+(\/[a-z0-9-]+){2,3}$/;

const clean = (value) => (Array.isArray(value) ? value.filter((item) => typeof item === "string" && KEY.test(item)) : []);
const studied = new Set(clean(read(STUDIED, [])));
const saved = read(ANSWERS, {});
const answers = new Map(Object.entries(saved && typeof saved === "object" ? saved : {}).filter(([key, value]) => KEY.test(key) && typeof value === "boolean"));

export const isStudied = (key) => studied.has(key);

export const countStudied = (areaId, { id, topics }) => topics.filter(([topicId]) => studied.has(`${areaId}/${id}/${topicId}`)).length;

export function setStudied(key, on) {
  if (on) studied.add(key);
  else studied.delete(key);
  write(STUDIED, [...studied]);
}

export const answerOf = (key) => answers.get(key);

export function setAnswer(key, right) {
  answers.set(key, right);
  write(ANSWERS, Object.fromEntries(answers));
}

export function score() {
  const values = [...answers.values()];
  return { right: values.filter(Boolean).length, total: values.length };
}

export function clearProgress() {
  studied.clear();
  answers.clear();
  write(STUDIED, []);
  write(ANSWERS, {});
}
