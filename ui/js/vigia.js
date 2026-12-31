(() => {
  const SLOW = 12000;
  const LOST = "um arquivo do Eixo não chegou.";
  const splash = document.getElementById("abertura");
  const root = document.getElementById("tela");
  const line = splash.querySelector("[role=progressbar]");
  const inApp = Boolean(window.chrome && window.chrome.webview);
  const own = (address) => address.startsWith(`${window.location.origin}/`);
  const opening = () => splash.isConnected && !splash.hidden && !splash.classList.contains("saindo");
  const started = () => line.getAttribute("aria-valuenow") !== "0";
  let shown = null;
  let last = "";

  const node = (tag, text, name) => {
    const made = document.createElement(tag);
    made.textContent = text;
    if (name) made.className = name;
    return made;
  };

  const empty = (link) => {
    try {
      return !link.sheet.cssRules.length;
    } catch (error) {
      return true;
    }
  };

  const again = () => {
    const button = node("button", "Tentar de novo", "btn main");
    button.type = "button";
    button.addEventListener("click", () => window.location.reload());
    return button;
  };

  function fail(detail) {
    if (shown && shown.isConnected) return;
    const way = inApp ? "feche e abra o Eixo e atualize o driver da placa de vídeo" : "confira a conexão e atualize o navegador";
    const view = node("section", "", "view failure");
    view.append(node("h1", opening() ? "O Eixo não abriu" : "Esta parte do Eixo não abriu"), node("p", `Tente de novo. Se continuar, ${way}. Detalhe: ${detail}`), again());
    splash.hidden = true;
    root.textContent = "";
    root.append(view);
    shown = view;
  }

  window.addEventListener("falha", (event) => fail(event.detail));
  window.addEventListener("error", (event) => { last = event.message || last; });

  Array.from(document.querySelectorAll("script[src]")).filter((script) => own(script.src)).forEach((script) => {
    script.addEventListener("error", () => { if (opening()) fail(LOST); });
    script.addEventListener("load", () => { if (script.type === "module" && opening() && !started()) fail(last || "o programa não começou."); });
  });

  if (!("noModule" in HTMLScriptElement.prototype)) fail("este navegador não abre módulos de JavaScript.");
  else if (Array.from(document.querySelectorAll("link[rel=stylesheet]")).some((link) => own(link.href) && empty(link))) fail(LOST);

  function warn() {
    if (!opening()) return;
    if (document.hidden) {
      document.addEventListener("visibilitychange", () => setTimeout(warn, SLOW), { once: true });
      return;
    }
    const late = node("p", "O Eixo está demorando para abrir.", "demora");
    late.append(again());
    splash.append(late);
  }

  setTimeout(warn, SLOW);
})();
