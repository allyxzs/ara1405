// core.ts — naked-eye planet planner, simplified circular-orbit model.
export interface PlanRequest { dayOfYear: number; hemisphere: string; }
export interface PlanetView {
  name: string; elongationDeg: number; magnitude: number;
  score: number; bestTime: string; note: string;
}
export interface PlanResult {
  dayOfYear: number; hemisphere: string; visibleCount: number;
  best: string; planets: PlanetView[];
}
export class PlanetError extends Error {}

interface PlanetDef {
  name: string; synodicDays: number; phaseDays: number;
  maxElongation: number; inner: boolean; magBase: number; magSwing: number; note: string;
}

// Fixed reference phases (day-of-year offsets) for the simplified model.
const PLANETS: PlanetDef[] = [
  { name: "Mercury", synodicDays: 116, phaseDays: 20, maxElongation: 27, inner: true, magBase: 0.2, magSwing: 1.4, note: "never far from the Sun; catch it in twilight" },
  { name: "Venus", synodicDays: 584, phaseDays: 140, maxElongation: 47, inner: true, magBase: -4.2, magSwing: 0.5, note: "the brilliant morning/evening star" },
  { name: "Mars", synodicDays: 780, phaseDays: 330, maxElongation: 180, inner: false, magBase: 0.6, magSwing: 1.8, note: "reddish; brightest near opposition" },
  { name: "Jupiter", synodicDays: 399, phaseDays: 60, maxElongation: 180, inner: false, magBase: -2.2, magSwing: 0.4, note: "bright giant; moons in binoculars" },
  { name: "Saturn", synodicDays: 378, phaseDays: 210, maxElongation: 180, inner: false, magBase: 0.6, magSwing: 0.4, note: "rings need a small telescope" },
];

const round1 = (v: number): number => Math.round(v * 10) / 10;

export function plan(input: unknown): PlanResult {
  if (typeof input !== "object" || input === null) throw new PlanetError("request must be an object");
  const req = input as Partial<PlanRequest>;
  const day = Number(req.dayOfYear);
  if (!Number.isInteger(day) || day < 1 || day > 365) throw new PlanetError("dayOfYear must be 1-365");
  const hemisphere = String(req.hemisphere ?? "south");
  if (hemisphere !== "north" && hemisphere !== "south") throw new PlanetError("hemisphere must be north or south");

  const planets: PlanetView[] = PLANETS.map((p) => {
    const theta = (2 * Math.PI * (day + p.phaseDays)) / p.synodicDays;
    // Signed elongation: positive = east of the Sun (evening sky).
    const elongation = p.inner
      ? p.maxElongation * Math.sin(theta)
      : 180 * Math.sin(theta);
    const frac = Math.min(1, Math.abs(elongation) / (p.inner ? p.maxElongation : 180));
    const magnitude = round1(p.magBase + p.magSwing * (1 - frac) - (p.inner ? 0 : 0.6 * frac));
    const brightness = Math.max(0, Math.min(1, (2.5 - magnitude) / 7));
    const score = round1(100 * (0.72 * frac + 0.28 * brightness));
    const bestTime = !p.inner && Math.abs(elongation) > 140 ? "allnight"
      : elongation >= 0 ? "evening" : "morning";
    return { name: p.name, elongationDeg: round1(elongation), magnitude, score, bestTime, note: p.note };
  }).sort((a, b) => b.score - a.score);

  const visible = planets.filter((p) => p.score >= 35);
  return { dayOfYear: day, hemisphere, visibleCount: visible.length,
           best: planets[0].name, planets };
}

export function demoRequest(): PlanRequest {
  return { dayOfYear: 349, hemisphere: "south" }; // fixed: 15 December
}
export function demoResult(): PlanResult { return plan(demoRequest()); }
