export let INK;
export let SOFT;
export let GRAY;
export let FAINT;
export let RULE;
export let PANEL;
export let WELL;
export let OVER;
export let BLUE;
export let EMBER;
export let PINK;
export let GOLD;
export let GREEN;

export const SERIES = [];
export const TINTS = {};

export function wear(colors) {
  ({ ink: INK, soft: SOFT, gray: GRAY, faint: FAINT, rule: RULE, panel: PANEL, well: WELL, over: OVER, blue: BLUE, ember: EMBER, pink: PINK, gold: GOLD, green: GREEN } = colors);
  SERIES.splice(0, SERIES.length, BLUE, EMBER, PINK, GOLD, GREEN);
  Object.assign(TINTS, { azul: BLUE, laranja: EMBER, rosa: PINK, ouro: GOLD, verde: GREEN, branco: INK, claro: SOFT, cinza: GRAY, escuro: FAINT, preto: PANEL });
}

wear({
  ink: "#2b1d17", soft: "#5c4034", gray: "#7d6a5d", faint: "#a8977f", rule: "#cdbfaa", panel: "#faf6ef", well: "#e9e4da", over: "#fbf7f0",
  blue: "#1d6f9e", ember: "#c4561a", pink: "#a83274", gold: "#ad7c00", green: "#1f6f3f",
});

export const RAMP = [[91, 147, 173], [180, 72, 58], [240, 207, 125]];

export const channels = (hex) => [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));
