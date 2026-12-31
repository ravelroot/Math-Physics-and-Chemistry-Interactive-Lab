import { createHash } from "node:crypto";
import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("../ui/", import.meta.url));
const SHELL = ["js/vigia.js"];
const PARTS = ["css", "fonts", "img", "js", "vendor"];

async function walk(folder) {
  const found = [];
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) found.push(...(await walk(path)));
    else found.push(path);
  }
  return found;
}

export async function buildSite(target) {
  const files = (await Promise.all(PARTS.map((part) => walk(join(source, part))))).flat().sort();
  const hash = createHash("sha256");
  for (const file of files) hash.update(relative(source, file).split(sep).join("/")).update("\0").update(await readFile(file)).update("\0");
  const version = hash.digest("hex").slice(0, 12);
  await mkdir(join(target, version), { recursive: true });
  for (const part of PARTS) await cp(join(source, part), join(target, version, part), { recursive: true });
  for (const name of SHELL) await cp(join(source, name), join(target, name));
  const page = await readFile(join(source, "index.html"), "utf8");
  await writeFile(join(target, "index.html"), page.replace(/\b(src|href)="([^"]+)"/g, (whole, kind, link) => (SHELL.includes(link) || !PARTS.includes(link.split("/")[0]) ? whole : `${kind}="${version}/${link}"`)));
  return version;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replaceAll("\\", "/").split("/").at(-1))) {
  const target = process.argv[2];
  if (!target) {
    console.error("Diga a pasta de destino. Exemplo: node scripts/montar-site.mjs dist/site");
    process.exit(1);
  }
  console.log(`site montado em ${target}, com os arquivos na pasta ${await buildSite(resolve(target))}`);
}
