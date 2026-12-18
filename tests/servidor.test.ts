import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and plan endpoints", async () => {
  const server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address();
  const base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
  try {
    const health = await (await fetch(base + "/api/health")).json() as any;
    assert.equal(health.agente, "ara1405");
    assert.equal(health.porta, 14050);
    const demo = await (await fetch(base + "/api/demo")).json() as any;
    assert.equal(demo.planets.length, 5);
    const res = await fetch(base + "/api/plan", { method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ dayOfYear: 100, hemisphere: "north" }) });
    assert.equal(res.status, 200);
    const bad = await fetch(base + "/api/plan", { method: "POST",
      headers: { "content-type": "application/json" }, body: "{}" });
    assert.equal(bad.status, 400);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes("Planet Tracker") || page.includes("i18n-data"));
  } finally {
    server.close();
  }
});
