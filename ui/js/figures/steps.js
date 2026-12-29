export function stepper(state, key, count, seconds = 1, loop = false) {
  const total = () => (typeof count === "function" ? count(state) : count);
  return {
    loop, marks: 0,
    get seconds() { return Math.max(1, total() * seconds); },
    get: () => state[key] / Math.max(1, total()),
    set: (part) => { state[key] = part * total(); },
  };
}

export const range = (key, label, min, max, step, format) => ({ kind: "range", key, label, min, max, step, format });
export const choice = (key, label, options) => ({ kind: "segments", key, label, options });
