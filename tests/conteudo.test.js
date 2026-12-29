import assert from "node:assert/strict";
import { test } from "node:test";
import { AREAS } from "../ui/js/content/areas.js";
import { compile, evaluate, scope } from "../ui/js/engine/expr.js";
import { planeModel, spaceModel } from "../ui/js/engine/figure.js";
import { LEVELS, parseLesson } from "../ui/js/engine/lesson.js";
import { parsePlane } from "../ui/js/engine/plane.js";
import { parseSpace } from "../ui/js/engine/space.js";
import { template } from "../ui/js/engine/template.js";
import { special } from "../ui/js/figures/index.js";
import { exercisePlayer, influence, renderTex } from "./apoio.js";

const PAGES = new Set(["periodica", "molar"]);
const only = process.env.MODULO;

function inline(text) {
  for (const [, source] of text.matchAll(/\$([^$]+)\$/g)) renderTex(source);
  assert.equal((text.match(/\$/g) ?? []).length % 2, 0, `cifrão sem par: ${text}`);
  assert.equal((text.match(/\*\*/g) ?? []).length % 2, 0, `negrito sem par: ${text}`);
}

function check(source) {
  const parts = source.split(" = ");
  assert.equal(parts.length, 2, `conferência sem dois lados: ${source}`);
  const [left, right] = parts.map((part) => evaluate(part));
  assert.ok(Number.isFinite(left) && Number.isFinite(right), `${source}: deu ${left} e ${right}`);
  assert.ok(Math.abs(left - right) <= Math.max(1e-9, Math.abs(right) * 0.006), `${source}: deu ${left}, esperava ${right}`);
}

function useful(scene) {
  const names = influence(scene);
  if (scene.clock) assert.ok(names.has(scene.clock.name), `o play muda "${scene.clock.name}", que não aparece no desenho`);
  for (const { key, label, kind, min, max, options } of scene.controls) {
    const value = scene.state[key];
    assert.ok(names.has(key), `o ajuste "${label}" não muda o desenho`);
    assert.ok(kind === "range" ? value >= min && value <= max : options.some(([option]) => option === value), `valor inicial de "${label}" fora dos limites`);
  }
}

async function watch({ kind, source, args }) {
  if (PAGES.has(kind)) return;
  if (source) useful((kind === "plane" ? parsePlane : parseSpace)(source));
  exercisePlayer(kind === "plane" ? planeModel(source) : kind === "space" ? spaceModel(source) : await special(kind, args));
}

for (const { id: area, modules } of AREAS) for (const id of modules) {
  if (only && !only.split(",").includes(id)) continue;
  test(`${area}/${id}`, async (context) => {
    const { default: source } = await import(`../ui/js/content/${area}/${id}.js`);
    const lesson = parseLesson(source);
    assert.ok(lesson.title && lesson.lead, "faltou título ou abertura");
    assert.ok(Object.hasOwn(LEVELS, lesson.level), `nível "${lesson.level}"`);
    assert.ok(lesson.topics.length >= 3, "módulo com menos de três tópicos");
    assert.equal(new Set(lesson.topics.map((topic) => topic.id)).size, lesson.topics.length, "tópicos repetidos");
    inline(lesson.lead);
    for (const topic of lesson.topics) await context.test(topic.id, async () => {
      assert.ok(topic.words.length, "sem explicação");
      assert.ok(topic.formulas.length, "sem fórmula");
      assert.ok(topic.exercises.length, "sem exercício resolvido");
      [...topic.words, topic.everyday].forEach(inline);
      topic.formulas.forEach((formula) => renderTex(formula, true));
      for (const pair of topic.symbols) {
        assert.equal(pair.length, 2, `símbolo sem explicação: ${pair}`);
        renderTex(pair[0]);
        inline(pair[1]);
      }
      const made = topic.figures.filter(({ kind }) => PAGES.has(kind)).length;
      const models = topic.figures.filter(({ kind }) => !PAGES.has(kind));
      assert.ok(made + models.length, "sem animação");
      for (const figure of models) await watch(figure).catch((error) => { throw new Error(`${figure.kind}: ${error.message}\n${figure.source ?? figure.args}`, { cause: error }); });
      for (const { title, fields, outputs } of topic.calculators) {
        const state = scope(Object.fromEntries(fields.map(({ name, value }) => [name, value])));
        for (const { value, min, max } of fields) assert.ok(value >= min && value <= max, `${title}: valor inicial fora dos limites`);
        outputs.forEach(({ label, expression, note }, i) => { state[`r${i + 1}`] = compile(expression)(state); assert.ok(typeof state[`r${i + 1}`] === "string" || Number.isFinite(state[`r${i + 1}`]), `${title}, ${label}: ${state[`r${i + 1}`]}`); assert.doesNotMatch(template(note)(state), /undefined|NaN|indefinido/, title); });
      }
      for (const { question, steps, answer, checks } of topic.exercises) {
        assert.ok(steps.length, `sem solução: ${question}`);
        assert.ok(answer, `sem resposta: ${question}`);
        [question, answer, ...steps.map(({ text }) => text)].forEach(inline);
        steps.filter(({ formula }) => formula).forEach(({ formula }) => renderTex(formula, true));
        checks.forEach(check);
      }
    });
  });
}
