import assert from "node:assert/strict";
import { test } from "node:test";
import { scenes } from "../ui/js/content/lab.js";
import { CATALOG } from "../ui/js/content/catalog.js";
import { spaceModel } from "../ui/js/engine/figure.js";
import { Orbit, reach } from "../ui/js/engine/orbit.js";
import { derive } from "../ui/js/engine/scene.js";
import { buildSpace, parseSpace } from "../ui/js/engine/space.js";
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

test("no celular, em pé ou deitado, cada cena cabe inteira na tela em qualquer giro", () => {
  const spots = ({ type, at, from = at, to = at, vertices, points }) => (type === "mesh" ? Array.from({ length: points.length / 3 }, (_, i) => Array.from(points.slice(3 * i, 3 * i + 3))) : vertices ?? points ?? [from, to]);
  for (const { id, source } of scenes.filter((item) => item.source)) {
    const scene = parseSpace(source);
    derive(scene);
    const parts = buildSpace(scene);
    const shown = parts.flatMap(spots).filter(finite);
    const camera = new Orbit();
    assert.ok(shown.length > 0, id);
    for (const [width, height] of [[390, 584], [844, 232]]) for (const azimuth of [0, 1.1, 2.3, 4]) for (const elevation of [0, 0.42, 1.3]) {
      const distance = camera.fit(reach(parts), width, height);
      camera.place({ distance, azimuth, elevation }, true);
      const project = camera.projector(width, height);
      for (const point of shown) {
        const [x, y] = project(point);
        assert.ok(x >= 0 && x <= width && y >= 0 && y <= height, `${id}: ${x.toFixed(0)}, ${y.toFixed(0)}`);
      }
    }
  }
});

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
