(() => {
  const saved = (key) => {
    try {
      return JSON.parse(window.localStorage.getItem(key));
    } catch {
      return null;
    }
  };
  const { dataset } = document.documentElement;
  const [theme, palette] = [saved("eixo.tema"), saved("eixo.paleta")];
  const night = window.matchMedia("(prefers-color-scheme: dark)").matches;
  dataset.theme = ["light", "dark"].includes(theme) ? theme : night ? "dark" : "light";
  if (/^[a-z]+$/.test(palette ?? "")) dataset.palette = palette;
})();
