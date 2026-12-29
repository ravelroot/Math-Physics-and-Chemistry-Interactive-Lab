export const INK = "#FFFFFF";
export const SOFT = "#BDB8C0";
export const FAINT = "#5C5761";
export const PANEL = "#1B191E";
export const BLUE = "#2FA9C4";
export const EMBER = "#E07B39";
export const PINK = "#D8488A";
export const GOLD = "#FFC93C";
export const GREEN = "#6FBF73";
export const SERIES = [BLUE, EMBER, PINK, GOLD, GREEN];

export class Pen {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
  }

  begin() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const { clientWidth: w, clientHeight: height } = this.canvas;
    const [pw, ph] = [Math.round(w * ratio), Math.round(height * ratio)];
    if (this.canvas.width !== pw || this.canvas.height !== ph) Object.assign(this.canvas, { width: pw, height: ph });
    this.w = w;
    this.h = height;
    this.small = w < 560;
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
    this.context.clearRect(0, 0, w, height);
  }

  measure(value, { size = 15, weight = 400, face = "Public Sans" } = {}) {
    this.context.font = `${weight} ${size}px "${face}", "Segoe UI", sans-serif`;
    return this.context.measureText(value).width;
  }

  beneath(run) {
    this.under = true;
    this.context.globalCompositeOperation = "destination-over";
    run();
    this.context.globalCompositeOperation = "source-over";
    this.under = false;
  }

  text(value, x, y, { size = 15, color = INK, align = "left", weight = 400, base = "alphabetic", face = "Public Sans", halo, fit = false } = {}) {
    const c = this.context;
    c.font = `${weight} ${size}px "${face}", "Segoe UI", sans-serif`;
    if (fit) {
      const wide = c.measureText(value).width;
      const [before, after] = align === "center" ? [wide / 2, wide / 2] : align === "right" ? [wide, 0] : [0, wide];
      x = Math.max(8 + before, Math.min(this.w - 8 - after, x));
      y = Math.max(size + 2, Math.min(this.h - 6, y));
    }
    c.textAlign = align;
    c.textBaseline = base;
    const outline = () => {
      c.strokeStyle = halo;
      c.lineWidth = 5;
      c.lineJoin = "round";
      c.strokeText(value, x, y);
    };
    if (halo && !this.under) outline();
    c.fillStyle = color;
    c.fillText(value, x, y);
    if (halo && this.under) outline();
    return c.measureText(value).width;
  }

  line(points, { color = INK, width = 2, dash = [], alpha = 1, close = false, cap = "butt" } = {}) {
    if (points.length < 2) return;
    const c = this.context;
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineJoin = "round";
    c.lineCap = cap;
    c.setLineDash(dash);
    c.beginPath();
    points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    if (close) c.closePath();
    c.stroke();
    c.setLineDash([]);
    c.globalAlpha = 1;
  }

  shape(points, color, alpha = 1, edge) {
    const c = this.context;
    c.globalAlpha = alpha;
    c.fillStyle = color;
    c.beginPath();
    points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
    c.fill();
    if (edge) {
      c.strokeStyle = edge.color;
      c.lineWidth = edge.width;
      c.globalAlpha = edge.alpha ?? alpha;
      c.stroke();
    }
    c.globalAlpha = 1;
  }

  rect(x, y, w, height, color, alpha = 1) {
    const c = this.context;
    c.globalAlpha = alpha;
    c.fillStyle = color;
    c.fillRect(x, y, w, height);
    c.globalAlpha = 1;
  }

  frame(x, y, w, height, color, width = 1.5) {
    this.line([[x, y], [x + w, y], [x + w, y + height], [x, y + height]], { color, width, close: true });
  }

  dot(x, y, r, { fill = INK, stroke, width = 2, alpha = 1, dash = [] } = {}) {
    const c = this.context;
    c.globalAlpha = alpha;
    c.beginPath();
    c.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.setLineDash(dash);
      c.stroke();
      c.setLineDash([]);
    }
    c.globalAlpha = 1;
  }

  ball(x, y, r, light, dark, alpha = 1) {
    const c = this.context;
    const shade = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    shade.addColorStop(0, light);
    shade.addColorStop(1, dark);
    c.globalAlpha = alpha;
    c.fillStyle = shade;
    c.beginPath();
    c.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
    c.fill();
    c.globalAlpha = 1;
  }

  arrow(x1, y1, x2, y2, { color = INK, width = 3, alpha = 1, dash } = {}) {
    const size = Math.hypot(x2 - x1, y2 - y1);
    if (!(size > 0.5)) return;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const head = Math.min(6 + width * 2.4, size * 0.6);
    this.line([[x1, y1], [x2 - Math.cos(angle) * head * 0.8, y2 - Math.sin(angle) * head * 0.8]], { color, width, alpha, dash });
    const wing = (turn) => [x2 - Math.cos(angle + turn) * head, y2 - Math.sin(angle + turn) * head];
    this.shape([[x2, y2], wing(0.48), wing(-0.48)], color, alpha);
  }

  raster(columns, rows, x, y, w, height, paint) {
    this.sheet ??= document.createElement("canvas");
    Object.assign(this.sheet, { width: columns, height: rows });
    const context = this.sheet.getContext("2d");
    const image = context.createImageData(columns, rows);
    for (let j = 0, at = 0; j < rows; j++) for (let i = 0; i < columns; i++, at += 4) paint(i, j, image.data, at);
    context.putImageData(image, 0, 0);
    this.context.imageSmoothingEnabled = columns > 40;
    this.context.drawImage(this.sheet, x, y, w, height);
  }
}
