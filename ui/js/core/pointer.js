const WHEEL = 0.0012;

export function attachPointer(canvas, handlers) {
  const active = new Map();
  let spread = 0;

  const gap = () => {
    const [a, b] = [...active.values()];
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  };

  canvas.addEventListener("contextmenu", (event) => event.preventDefault());

  canvas.addEventListener("pointerdown", (event) => {
    canvas.setPointerCapture(event.pointerId);
    active.set(event.pointerId, event);
    if (active.size === 2) spread = gap();
  });

  canvas.addEventListener("pointermove", (event) => {
    const previous = active.get(event.pointerId);
    if (!previous) return;
    active.set(event.pointerId, event);
    if (active.size === 2) {
      const now = gap();
      handlers.zoom(Math.log(spread / Math.max(1, now)));
      spread = now;
    } else handlers.drag(event.clientX - previous.clientX, event.clientY - previous.clientY);
  });

  for (const name of ["pointerup", "pointercancel"]) canvas.addEventListener(name, (event) => active.delete(event.pointerId));

  canvas.addEventListener("wheel", (event) => {
    event.preventDefault();
    handlers.zoom(event.deltaY * WHEEL);
  }, { passive: false });
}
