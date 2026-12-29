import assert from "node:assert/strict";
import { test } from "node:test";
import { scenes } from "../ui/js/content/lab.js";
import { CATALOG } from "../ui/js/content/catalog.js";
import { spaceModel } from "../ui/js/engine/figure.js";
import { SIMS, createSim } from "../ui/js/sims/index.js";
import { exercisePlayer } from "./apoio.js";

const known = new Set(Object.entries(CATALOG).flatMap(([area, modules]) => modules.map(({ id }) => `${area}/${id}`)));
const finite = (value) => (typeof value === "number" ? Number.isFinite(value) : value.every(finite));

test("cada cena tem nome próprio, área e aula que existem", () => {
  assert.equal(new Set(scenes.map(({ id }) => id)).size, scenes.length);
  for (const { id, area, lesson, name, note } of scenes) {
    assert.ok(known.has(lesson), `${id}: ${lesson}`);
    assert.ok(lesson.startsWith(`${area}/`) && name && note, id);
  }
});

for (const { id, source } of scenes.filter((item) => item.source)) test(`cena ${id}`, () => exercisePlayer(spaceModel(source)));

for (const name of SIMS) {
  test(`simulação ${name}`, async () => {
    assert.ok(scenes.some(({ sim }) => sim === name), "sem cena");
    const model = await createSim(name);
    const check = () => {
      const parts = model.parts();
      assert.ok(parts.length > 0);
      for (const part of parts) {
        for (const key of ["at", "from", "to", "r"]) if (part[key] !== undefined) assert.ok(finite(part[key]), `${part.type}.${key}`);
        if (part.type === "line") assert.ok(part.points.every(finite), "linha");
      }
      assert.doesNotMatch(model.caption(), /NaN|undefined|Infinity/);
    };
    for (let i = 0; i < 240; i++) model.play.step(1 / 60);
    check();
    for (const control of model.controls) {
      const saved = model.state[control.key];
      for (const value of control.kind === "segments" ? control.options.map(([option]) => option) : [control.min, control.max]) {
        model.state[control.key] = value;
        model.changed?.(control);
        for (let i = 0; i < 60; i++) model.play.step(1 / 30);
        check();
      }
      model.state[control.key] = saved;
      model.changed?.(control);
    }
  });
}

test("simulação desconhecida é recusada", () => assert.rejects(createSim("toString"), /não existe/));
