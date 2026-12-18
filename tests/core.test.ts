import { test } from "node:test";
import assert from "node:assert/strict";
import { plan, demoResult, PlanetError } from "../src/core.ts";
import { chartSvg } from "../src/grafico.ts";

test("demo parade has five planets, sorted by score", () => {
  const res = demoResult();
  assert.equal(res.planets.length, 5);
  for (let i = 1; i < res.planets.length; i++)
    assert.ok(res.planets[i].score <= res.planets[i - 1].score);
  assert.equal(res.best, res.planets[0].name);
  assert.ok(res.visibleCount >= 1 && res.visibleCount <= 5);
});

test("inner planets stay near the Sun, outer can reach opposition", () => {
  for (const day of [1, 60, 120, 200, 300, 365]) {
    const res = plan({ dayOfYear: day, hemisphere: "north" });
    for (const p of res.planets) {
      if (p.name === "Mercury") assert.ok(Math.abs(p.elongationDeg) <= 27.1);
      if (p.name === "Venus") assert.ok(Math.abs(p.elongationDeg) <= 47.1);
      assert.ok(p.score >= 0 && p.score <= 100);
      assert.ok(["evening", "morning", "allnight"].includes(p.bestTime));
    }
  }
});

test("Venus is always brilliant", () => {
  const venus = demoResult().planets.find((p) => p.name === "Venus");
  assert.ok(venus && venus.magnitude < -3);
});

test("validation rejects bad input", () => {
  assert.throws(() => plan({ dayOfYear: 0, hemisphere: "south" }), PlanetError);
  assert.throws(() => plan({ dayOfYear: 366, hemisphere: "south" }), PlanetError);
  assert.throws(() => plan({ dayOfYear: 100, hemisphere: "east" }), PlanetError);
  assert.throws(() => plan(null), PlanetError);
});

test("chart is deterministic SVG", () => {
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().startsWith("<svg"));
});
