import { wear } from "../engine/colors.js";
import { dressWindow } from "./host.js";
import { read, write } from "./storage.js";

const THEME = "eixo.tema";
const PALETTE = "eixo.paleta";
const ROLES = {
  ink: "text", soft: "text-muted", gray: "text-faint", faint: "border-strong", rule: "border", panel: "panel", well: "canvas", over: "over",
  blue: "azul", ember: "laranja", pink: "rosa", gold: "ouro", green: "verde",
};

export const PALETTES = [
  { id: "eixo", label: "Bege e bordô", colors: ["#E6DDCE", "#A3B4BE", "#F6E4A6", "#5D1C16"] },
  { id: "bento", label: "Branco e preto", colors: ["#F5F4F4", "#BAB7B6", "#4D4B4B", "#000000"] },
  { id: "sonda", label: "Azul e magenta", colors: ["#F3F1EC", "#7FA7B8", "#17212B", "#A8235A"] },
  { id: "nexo", label: "Cinza e preto", colors: ["#E8E8E8", "#D9D1CE", "#AB9D9D", "#000000"] },
];

const { dataset } = document.documentElement;

export const isDark = () => dataset.theme === "dark";
export const currentPalette = () => dataset.palette ?? PALETTES[0].id;

function refresh() {
  const style = getComputedStyle(document.documentElement);
  const color = (name) => style.getPropertyValue(`--${name}`).trim();
  wear(Object.fromEntries(Object.entries(ROLES).map(([role, name]) => [role, color(name)])));
  document.querySelector("meta[name=theme-color]").content = color("surface");
  dressWindow(color("surface"), isDark());
  for (const canvas of document.querySelectorAll("canvas")) canvas.dispatchEvent(new Event("aparencia"));
}

export function toggleTheme() {
  dataset.theme = isDark() ? "light" : "dark";
  write(THEME, dataset.theme);
  refresh();
}

export function choosePalette(id) {
  if (id === PALETTES[0].id) delete dataset.palette;
  else dataset.palette = id;
  write(PALETTE, id);
  refresh();
}

export function startAppearance() {
  if (!PALETTES.slice(1).some(({ id }) => id === dataset.palette)) delete dataset.palette;
  refresh();
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ({ matches }) => {
    if (read(THEME, null)) return;
    dataset.theme = matches ? "dark" : "light";
    refresh();
  });
}
