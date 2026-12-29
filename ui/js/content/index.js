import { parseLesson } from "../engine/lesson.js";
import { AREAS } from "./areas.js";
import { CATALOG } from "./catalog.js";

export const areas = AREAS.map((area) => ({ ...area, modules: CATALOG[area.id] }));

const lessons = new Map();

export const findArea = (id) => areas.find((area) => area.id === id);

export function findModule(areaId, moduleId) {
  return findArea(areaId)?.modules.find((item) => item.id === moduleId);
}

export async function loadLesson(areaId, moduleId) {
  if (!findModule(areaId, moduleId)) throw new RangeError("módulo desconhecido");
  const key = `${areaId}/${moduleId}`;
  if (!lessons.has(key)) lessons.set(key, import(`./${areaId}/${moduleId}.js`).then(({ default: source }) => parseLesson(source)).catch((error) => {
    lessons.delete(key);
    throw error;
  }));
  return lessons.get(key);
}
