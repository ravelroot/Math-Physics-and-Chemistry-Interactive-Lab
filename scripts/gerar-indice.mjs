import { readFile, writeFile } from "node:fs/promises";
import { AREAS } from "../ui/js/content/areas.js";
import { parseLesson } from "../ui/js/engine/lesson.js";

const target = new URL("../ui/js/content/catalog.js", import.meta.url);

export async function buildCatalog() {
  const lines = [];
  for (const { id, modules } of AREAS) {
    lines.push(`  ${id}: [`);
    for (const name of modules) {
      const { default: source } = await import(`../ui/js/content/${id}/${name}.js`);
      const { title, level, topics } = parseLesson(source);
      const exercises = topics.reduce((sum, topic) => sum + topic.exercises.length, 0);
      lines.push(`    { id: ${JSON.stringify(name)}, title: ${JSON.stringify(title)}, level: ${JSON.stringify(level)}, exercises: ${exercises}, topics: [${topics.map((topic) => `[${JSON.stringify(topic.id)}, ${JSON.stringify(topic.title)}]`).join(", ")}] },`);
    }
    lines.push("  ],");
  }
  return `export const CATALOG = {\n${lines.join("\n")}\n};\n`;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replaceAll("\\", "/").split("/").at(-1))) {
  const text = await buildCatalog();
  if (process.argv.includes("--conferir")) {
    if ((await readFile(target, "utf8")) !== text) {
      console.error("O índice está desatualizado. Rode: npm run indice");
      process.exit(1);
    }
  } else {
    await writeFile(target, text);
    console.log("índice atualizado");
  }
}
