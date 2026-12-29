const CLASH = 0.1;
const SHIFTS = [0, 19, -19, 38, -38, 57, -57, 76, -76];

const shared = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));

export class Labels {
  constructor(pen, memory) {
    this.pen = pen;
    this.memory = memory;
    this.taken = [];
    this.visits = new Map();
  }

  inside(y, size = 15) {
    return Math.max(size + 2, Math.min(this.pen.h - 6, y));
  }

  box(words, [x, y, align = "left"], style) {
    const { size = 15 } = style;
    const wide = this.pen.measure(words, style);
    const before = align === "center" ? wide / 2 : align === "right" ? wide : 0;
    const left = Math.max(8, Math.min(this.pen.w - 8 - wide, x - before));
    const base = this.inside(y, size);
    return { left, right: left + wide, top: base - size * 0.8, bottom: base + size * 0.24, base };
  }

  clash(box) {
    const area = (box.right - box.left) * (box.bottom - box.top) || 1;
    return this.taken.reduce((worst, other) => Math.max(worst, shared(box, other) / Math.min(area, other.area)), 0);
  }

  keep(box) {
    this.taken.push({ ...box, area: (box.right - box.left) * (box.bottom - box.top) || 1 });
  }

  write(words, box, style) {
    this.keep(box);
    this.pen.text(words, box.left, box.base, { ...style, align: "left" });
  }

  put(words, spots, style, owner) {
    if (!words) return;
    const turn = this.visits.get(owner) ?? 0;
    this.visits.set(owner, turn + 1);
    const places = this.memory.get(owner) ?? [];
    this.memory.set(owner, places);
    const boxes = SHIFTS.flatMap((shift) => spots.map(([x, y, align]) => this.box(words, [x, this.inside(y, style.size) + shift, align], style)));
    const before = places[turn];
    let best = before !== undefined && boxes[before] && this.clash(boxes[before]) < CLASH ? before : -1;
    if (best < 0) best = boxes.findIndex((box) => this.clash(box) < CLASH);
    if (best < 0) best = boxes.reduce((low, box, i) => (this.clash(box) < this.clash(boxes[low]) ? i : low), 0);
    places[turn] = best;
    this.write(words, boxes[best], style);
  }

  spare(words, spot, style) {
    const box = this.box(words, spot, style);
    if (this.clash(box) > 0.02) return false;
    this.write(words, box, style);
    return true;
  }
}
