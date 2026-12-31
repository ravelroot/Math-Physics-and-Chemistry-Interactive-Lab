import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../ui/", import.meta.url);
const scripts = readdirSync(root, { recursive: true }).map((name) => name.replaceAll("\\", "/")).filter((name) => name.endsWith(".js") && !name.startsWith("vendor/"));
const RECENT = /\.(toReversed|toSorted|toSpliced|with|findLast|findLastIndex|groupBy|withResolvers|fromAsync|isWellFormed|toWellFormed)\(|\bstructuredClone\(/;
const MODERN = /\?\.|\?\?|\basync\b|\bawait\b|\bcatch\s*\{|\*\*/;

test("a interface só usa o que os navegadores de celular de 2022 já tinham", () => {
  assert.ok(scripts.length > 240);
  for (const name of scripts) assert.doesNotMatch(readFileSync(new URL(name, root), "utf8"), RECENT, name);
});

test("o vigia da abertura roda até em navegador que não abre o resto", () => {
  assert.doesNotMatch(readFileSync(new URL("js/vigia.js", root), "utf8"), MODERN);
});
