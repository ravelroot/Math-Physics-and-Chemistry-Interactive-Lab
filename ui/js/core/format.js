const RAISED = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };

export const raise = (exponent) => [...String(exponent)].map((digit) => RAISED[digit]).join("");

export function decimal(value, digits = 2) {
  if (typeof value !== "number") return String(value);
  if (Number.isNaN(value)) return "indefinido";
  if (!Number.isFinite(value)) return value > 0 ? "∞" : "−∞";
  const size = Math.abs(value);
  if (size >= 1e7 || (size > 0 && size < 0.5 * 10 ** -Math.max(digits, 3))) {
    let exponent = Math.floor(Math.log10(size));
    let base = value / 10 ** exponent;
    if (Math.abs(Number(base.toFixed(2))) >= 10) {
      exponent += 1;
      base /= 10;
    }
    return `${base.toLocaleString("pt-BR", { maximumFractionDigits: 2 }).replace("-", "−")} × 10${raise(exponent)}`;
  }
  const places = size > 0 && size < 10 ** -digits ? 3 : digits;
  const text = value.toLocaleString("pt-BR", { maximumFractionDigits: places });
  return (text === "-0" ? "0" : text).replace("-", "−");
}

export const count = (amount, one, many) => `${decimal(amount, 0)} ${amount === 1 ? one : many}`;

export const plainText = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export const slug = (text) => plainText(text).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
