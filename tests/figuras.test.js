import assert from "node:assert/strict";
import { test } from "node:test";
import { SPECIALS, special } from "../ui/js/figures/index.js";
import { exercisePlayer } from "./apoio.js";

for (const name of SPECIALS.filter((item) => !["periodica", "molar"].includes(item))) {
  test(`figura ${name}`, async () => {
    const model = await special(name);
    assert.ok(model.play, "sem play");
    exercisePlayer(model);
  });
}

test("figura desconhecida é recusada", () => assert.rejects(special("constructor"), /não existe/));
