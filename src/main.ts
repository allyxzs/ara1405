// main.ts — CLI: demo | plan <file.json> | grafico | serve | --version [--lang en|pt|es]
import { readFileSync, writeFileSync } from "node:fs";
import { plan, demoResult } from "./core.ts";
import type { PlanResult } from "./core.ts";
import { chartSvg } from "./grafico.ts";
import { servir, VERSAO } from "./servidor.ts";

function printResult(res: PlanResult, lang: string): void {
  const titles: Record<string, string> = {
    en: "ARA 1405 — Planet Tracker (demo: 15 December, southern sky)",
    pt: "ARA 1405 — Rastreador de Planetas (demo: 15 de dezembro, céu do sul)",
    es: "ARA 1405 — Rastreador de Planetas (demo: 15 de diciembre, cielo del sur)",
  };
  console.log(titles[lang] ?? titles.en);
  for (const p of res.planets) {
    console.log(`- ${p.name.padEnd(8)} elongation ${p.elongationDeg.toFixed(1).padStart(7)} deg  mag ${p.magnitude.toFixed(1).padStart(5)}  score ${p.score.toFixed(1).padStart(5)}  ${p.bestTime} — ${p.note}`);
  }
  console.log(`day ${res.dayOfYear} · ${res.visibleCount} well placed · best: ${res.best}`);
}

const args = process.argv.slice(2);
let lang = "en";
const li = args.indexOf("--lang");
if (li >= 0 && (args[li + 1] === "pt" || args[li + 1] === "es")) lang = args[li + 1];
const cmd = args[0] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log(`ara1405 ${VERSAO}`);
  else if (cmd === "demo") printResult(demoResult(), lang);
  else if (cmd === "plan") {
    if (!args[1]) { console.error("usage: ara1405 plan exemplo/planets.json"); process.exit(2); }
    printResult(plan(JSON.parse(readFileSync(args[1], "utf-8"))), lang);
  } else if (cmd === "grafico") {
    const out = args[1];
    if (out) { writeFileSync(out, chartSvg()); console.log("wrote", out); }
    else console.log(chartSvg());
  } else if (cmd === "serve") servir();
  else { console.error("commands: demo | plan <file.json> | grafico [out.svg] | serve | --version  [--lang en|pt|es]"); process.exit(2); }
} catch (e) {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
}
