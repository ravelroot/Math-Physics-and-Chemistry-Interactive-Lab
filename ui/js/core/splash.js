const SHORTEST = 1700;
const LONGEST = 120000;
const FADE = 450;

const wait = (time) => new Promise((done) => setTimeout(done, time));
const painted = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));

export function createSplash() {
  const node = document.getElementById("abertura");
  const line = node.querySelector("[role=progressbar]");
  const start = performance.now();

  async function show(part) {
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
    remove() {
      node.remove();
    },
  };
}
