const native = window.chrome?.webview;
const PATIENCE = 700;

export const isApp = Boolean(native);
export const canFullscreen = isApp || Boolean(document.fullscreenEnabled);
export const canPop = "popover" in HTMLElement.prototype;
export const byTouch = () => window.matchMedia("(pointer:coarse)").matches;

export async function fillScreen() {
  if (!native) return;
  const resized = new Promise((done) => window.addEventListener("resize", done, { once: true }));
  native.postMessage("janela-cheia");
  if (window.innerWidth >= window.screen.availWidth - 2) return;
  await Promise.race([resized, new Promise((done) => setTimeout(done, PATIENCE))]);
}

export function dressWindow(color, dark) {
  native?.postMessage(`aparencia ${dark ? "escuro" : "claro"} ${color}`);
}

export function leaveFullscreen() {
  native?.postMessage("tela-cheia-sair");
}

export async function toggleFullscreen() {
  if (native) {
    native.postMessage("tela-cheia");
    return;
  }
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    document.documentElement.dataset.tela = "indisponivel";
  }
}
