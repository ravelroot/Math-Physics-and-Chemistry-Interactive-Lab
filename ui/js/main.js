import { startAppearance } from "./core/appearance.js";
import { h } from "./core/dom.js";
import { canPop, fillScreen, leaveFullscreen, toggleFullscreen } from "./core/host.js";
import { reducedMotion } from "./core/motion.js";
import { createSplash } from "./core/splash.js";
import { createStage } from "./engine/stage.js";
import { createLabView } from "./views/lab.js";
import { createPracticeView } from "./views/practice.js";
import { createSearch } from "./views/search.js";
import { createStudyView } from "./views/study.js";

const FONTS = 3000;
const root = document.getElementById("tela");
const splash = createSplash();
const views = new Map();
let stage = null;
let current = null;
let turn = 0;

const report = (error) => window.dispatchEvent(new CustomEvent("falha", { detail: error?.message ?? String(error) }));

function navigate() {
  const now = ++turn;
  apply().catch((error) => { if (now === turn) report(error); });
}

const app = {
  go(...route) {
    const next = `#/${route.filter(Boolean).join("/")}`;
    if (window.location.hash === next) navigate();
    else window.location.hash = next;
  },
  search: () => search.open(),
  calm: reducedMotion,
  retitle: () => { document.title = `${current?.title() ?? "Laboratório"} | Eixo`; },
};
const search = createSearch(app);

const MAKERS = {
  laboratorio: () => (stage ? createLabView(app, stage) : createStudyView(app)),
  estudar: () => createStudyView(app),
  exercicios: () => createPracticeView(app),
};

function parse() {
  const [, name, ...rest] = window.location.hash.split("/");
  return { name: Object.hasOwn(MAKERS, name ?? "") ? name : "laboratorio", rest: rest.map((part) => part.replace(/[^a-z0-9-]/g, "")) };
}

async function apply() {
  const { name, rest } = parse();
  if (!views.has(name)) views.set(name, MAKERS[name]());
  const next = views.get(name);
  if (current !== next) current?.leave();
  if (!next.element.isConnected) root.replaceChildren(next.element);
  current = next;
  await next.enter(...rest);
  if (current === next) app.retitle();
}

window.addEventListener("keydown", (event) => {
  if (event.key === "F11") {
    event.preventDefault();
    if (!event.repeat) toggleFullscreen();
    return;
  }
  if (event.target.matches?.("input:not([type=range]), select, textarea") && event.key !== "Escape") return;
  if (event.key === "Escape") {
    if (canPop && document.querySelector(":popover-open")) return;
    if (!document.fullscreenElement && !current?.escape?.()) leaveFullscreen();
    return;
  }
  if (event.key === "/" || (event.ctrlKey && event.key.toLowerCase() === "k")) {
    event.preventDefault();
    if (current) search.open();
    return;
  }
  if (!event.ctrlKey && !event.altKey && !event.metaKey && current?.key?.(event)) event.preventDefault();
});

async function start() {
  startAppearance();
  await splash.run(async (show) => {
    await show(0.1);
    await Promise.race([document.fonts.ready, new Promise((done) => setTimeout(done, FONTS))]);
    await show(0.35);
    stage = createStage(h("canvas", { id: "palco", "aria-hidden": "true" }));
    await show(0.6);
    await fillScreen();
    await apply();
    await show(1);
  });
  window.addEventListener("hashchange", navigate);
  await splash.close();
}

start().catch(report);
