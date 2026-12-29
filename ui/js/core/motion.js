export const reducedMotion = () => globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export const damp = (current, target, rate, dt) => (reducedMotion() ? target : target + (current - target) * Math.exp(-rate * dt));
