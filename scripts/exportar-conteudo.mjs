import { areas, loadLesson } from "../ui/js/content/index.js";
import { scenes } from "../ui/js/content/lab.js";

const lessons = [];
for (const area of areas) for (const item of area.modules) lessons.push({ area: area.id, id: item.id, ...(await loadLesson(area.id, item.id)) });

process.stdout.write(JSON.stringify({ areas: areas.map(({ id, name, short, lead }) => ({ id, name, short, lead })), lessons, scenes }));
