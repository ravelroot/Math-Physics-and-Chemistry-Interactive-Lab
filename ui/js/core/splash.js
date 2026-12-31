const SHORTEST = 1700;
const LONGEST = 120000;
const FADE = 450;
const FRAMES = 120;

const wait = (time) => new Promise((done) => setTimeout(done, time));
const painted = () => Promise.race([new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))), wait(FRAMES)]);

export function createSplash() {
  const node = document.getElementById("abertura");
  const line = node.querySelector("[role=progressbar]");
  const start = performance.now();

  async function show(part) {
    if (node.hidden) throw new Error("a abertura foi interrompida.");
    line.firstElementChild.style.transform = `scaleX(${part})`;
    line.setAttribute("aria-valuenow", Math.round(part * 100));
    await wait(Math.max(0, start + SHORTEST * part - performance.now()));
    await painted();
  }

  return {
    run(work) {
      return Promise.race([work(show), wait(LONGEST).then(() => { throw new Error("o carregamento passou de dois minutos."); })]);
    },
    async close() {
      node.classList.add("saindo");
      await wait(FADE);
      node.remove();
    },
  };
}
