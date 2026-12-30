import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { BLUE, INK, SERIES, TINTS, channels, wear } from "../ui/js/engine/colors.js";
import { tint } from "../ui/js/engine/scene.js";
import { parsePlane } from "../ui/js/engine/plane.js";

const css = readFileSync(new URL("../ui/css/temas.css", import.meta.url), "utf8");
const blocks = [...css.matchAll(/(:root[^{]*)\{([^}]*)\}/g)].map(([, selector, body]) => ({
  palette: selector.match(/palette="(\w+)"/)?.[1] ?? "eixo", dark: selector.includes("dark"),
  colors: Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value])),
}));
const themes = blocks.map(({ palette, dark, colors }) => ({ name: `${palette} ${dark ? "escuro" : "claro"}`, colors: { ...blocks[0].colors, ...(dark ? blocks[1].colors : {}), ...colors } }));

const light = (hex) => channels(hex).map((value) => value / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => { const [high, low] = [light(a), light(b)].sort((x, y) => y - x); return (high + 0.05) / (low + 0.05); };

const TEXTS = [["text", ["canvas", "surface", "surface-2", "panel", "accent-soft"]], ["text-muted", ["canvas", "surface", "surface-2", "panel"]], ["text-faint", ["surface-2"]], ["accent-text", ["accent"]], ["danger", ["surface-2"]]];
const SHAPES = [["azul", "panel"], ["laranja", "panel"], ["rosa", "panel"], ["ouro", "panel"], ["verde", "panel"], ["accent", "surface"], ["success", "surface-2"]];

test("são quatro paletas, cada uma com claro e escuro", () => {
  assert.equal(new Set(themes.map(({ name }) => name)).size, 8);
});

for (const { name, colors } of themes) {
  test(`contraste do tema ${name}`, () => {
    for (const [ink, grounds] of TEXTS) for (const ground of grounds) {
      const found = contrast(colors[ink], colors[ground]);
      assert.ok(found >= 4.5, `${ink} sobre ${ground}: ${found.toFixed(2)}`);
    }
    for (const [ink, ground] of SHAPES) {
      const found = contrast(colors[ink], colors[ground]);
      assert.ok(found >= 3, `${ink} sobre ${ground}: ${found.toFixed(2)}`);
    }
  });
}

test("trocar o tema muda as cores das figuras já abertas", () => {
  const scene = parsePlane("curva x # azul");
  const before = tint(scene.items[0], scene.state);
  const saved = { ink: INK, soft: TINTS.claro, gray: TINTS.cinza, faint: TINTS.escuro, panel: TINTS.preto, blue: BLUE, ember: SERIES[1], pink: SERIES[2], gold: SERIES[3], green: SERIES[4] };
  wear({ ...saved, blue: "#123456" });
  assert.equal(tint(scene.items[0], scene.state), "#123456");
  assert.equal(SERIES[0], "#123456");
  wear({ ...saved, blue: before });
  assert.equal(tint(scene.items[0], scene.state), before);
});
