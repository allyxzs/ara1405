import { demoResult } from "./core.ts";

// Deterministic SVG bar chart of the demo parade scores.
export function chartSvg(): string {
  const res = demoResult();
  const rows = res.planets.map((p, i) => {
    const y = 92 + i * 52;
    const w = (p.score * 5.2).toFixed(1);
    return `<text x="36" y="${y + 18}" fill="#c9d6ee" font-size="17">${p.name}</text>` +
      `<rect x="170" y="${y}" width="${w}" height="26" rx="13" fill="#34d399"/>` +
      `<text x="${182 + Number(w)}" y="${y + 18}" fill="#eef4ff" font-size="16">${p.score.toFixed(1)}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 400" font-family="sans-serif">` +
    `<rect width="860" height="400" rx="24" fill="#070b14"/>` +
    `<text x="36" y="52" fill="#eef4ff" font-size="26" font-weight="bold">Planet visibility score — demo (15 Dec, south)</text>` +
    rows + `</svg>`;
}
