import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { buildSite } from "../scripts/montar-site.mjs";

test("o site publicado guarda os arquivos em uma pasta própria de cada versão", async () => {
  const target = await mkdtemp(join(tmpdir(), "eixo-site-"));
  try {
    const version = await buildSite(target);
    assert.match(version, /^[0-9a-f]{12}$/);
    assert.equal(await buildSite(target), version);
    const page = await readFile(join(target, "index.html"), "utf8");
    const links = [...page.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(([, link]) => link);
    assert.ok(links.length >= 9, links.join(" "));
    for (const link of links) {
      assert.ok(link === "js/vigia.js" || link.startsWith(`${version}/`), link);
      assert.ok((await stat(join(target, link))).isFile(), link);
    }
    for (const name of ["js/main.js", "js/content/fisica/ondas.js", "js/sims/mechanics.js", "vendor/katex/fonts/KaTeX_Main-Regular.woff2"]) assert.ok((await stat(join(target, version, name))).isFile(), name);
  } finally {
    await rm(target, { recursive: true, force: true });
  }
});
