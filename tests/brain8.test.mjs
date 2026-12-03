import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";
import studio from "../lib/brain8-studio-settings.json" with { type: "json" };
import { B8LemniscateField, drawPulseExtras, horizontalProjection, makeSparks, queueSynapsePulse } from "../lib/lemniscate.mjs";
import { storeListing } from "../lib/storeLinks.mjs";

test("preserves the selected studio settings and units", () => {
  assert.equal(studio.schemaVersion, 1);
  assert.deepEqual(studio.background, {
    theme: "dark", palette: "spectrum", spread: 0.8, intensity: 1.5,
    orbitalSpeed: 1, electronCount: 4, rippleCount: 4, rippleStrength: 2.5,
    ribbonCount: 24, angle: 90,
  });
  assert.deepEqual(studio.logo, {
    widthPercent: 87, fadeEnabled: true, minOpacity: 0.89, maxOpacity: 1,
    cycleSeconds: 12, levitation: true,
  });
  assert.deepEqual(studio.synapsePulse, { enabled: true, intensity: 2, durationSeconds: 1.4 });
  assert.equal(studio.previewLayout, "max");
});

test("draws the rotated spectrum lemniscate and renders a deterministic spark burst", () => {
  const stops = [];
  const gradient = { addColorStop: (_offset, css) => stops.push(css) };
  const noop = () => {};
  const context = {
    clearRect: noop, save: noop, restore: noop, beginPath: noop, closePath: noop,
    moveTo: noop, lineTo: noop, stroke: noop, fill: noop, fillRect: noop, arc: noop,
    createLinearGradient: () => gradient, createRadialGradient: () => gradient,
  };
  const field = new B8LemniscateField({ getContext: () => context }, {
    ...studio.background, centerX: 0.5, centerY: 0.5,
    speed: studio.background.orbitalSpeed, phaseOffset: 0, pulseScale: studio.synapsePulse.intensity,
  });
  field.resize(900, 360);
  field.renderAt(0);
  for (const color of ["255,91,111", "181,104,246", "106,165,255", "56,226,173"]) {
    assert.ok(stops.some((stop) => stop.startsWith(`rgba(${color},`)));
  }
  const top = field.project(0);
  const bottom = field.project(0.5);
  assert.ok(Math.abs(top.x - bottom.x) < 1);
  assert.ok(Math.abs(top.y - bottom.y) > 150);
  const sparks = makeSparks(field, studio.synapsePulse.intensity, 3);
  assert.equal(sparks.length, 16);
  assert.deepEqual(sparks, makeSparks(field, studio.synapsePulse.intensity, 3));
  const stopsBeforePulse = stops.length;
  drawPulseExtras(field, [{ age: 0.2, duration: 1.4, power: 2 }], sparks, studio.background);
  assert.ok(stops.length > stopsBeforePulse);
  const stopsAfterPulse = stops.length;
  drawPulseExtras(field, [{ age: 1.4, duration: 1.4, power: 2 }], [], studio.background);
  assert.equal(stops.length, stopsAfterPulse);

  let pending = { waves: [], sparks: [] };
  for (let burst = 0; burst < 20; burst++) {
    pending = queueSynapsePulse(field, pending.waves, pending.sparks, studio.synapsePulse, burst);
    assert.ok(pending.waves.length <= 4);
    assert.ok(pending.sparks.length <= 48);
  }
  assert.equal(pending.waves.length, 4);
  assert.equal(pending.sparks.length, 48);
  assert.ok(pending.waves.every(({ age, duration, power }) => age === 0 && duration === 1.4 && power === 2));
});

test("preserves mobile projection, interpolates tablet and caps the desktop factor", () => {
  assert.equal(horizontalProjection(1.3, 390, 2.28), horizontalProjection(1.3, 390, 1.55));
  assert.equal(horizontalProjection(2.2, 767, 2.28), 1.55);
  assert.equal(horizontalProjection(2.2, 768, 2.28), 1.55);
  assert.ok(horizontalProjection(2.2, 1024, 2.28) > 1.55);
  assert.ok(horizontalProjection(2.2, 1024, 2.28) < 2.28);
  assert.equal(horizontalProjection(2.2, 1440, 2.28), 2.28);
  assert.equal(horizontalProjection(4, 1920, 2.28), 2.28);
  assert.equal(horizontalProjection(4, 1920, 1.55), 1.55);
});

test("survives an unavailable or throwing browser Canvas context", () => {
  for (const getContext of [() => null, () => { throw new Error("Context unavailable"); }]) {
    const field = new B8LemniscateField({ getContext }, {});
    assert.equal(field.ctx, null);
    assert.doesNotThrow(() => field.renderAt(0));
  }
});

test("shows the eight approved mini-games in the approved pillar sequence", async () => {
  const file = new URL("../lib/arcade.ts", import.meta.url);
  const { outputText } = ts.transpileModule(readFileSync(file, "utf8"), {
    fileName: "arcade.ts",
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  });
  const { gamePreviews } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
  const all = gamePreviews("all");
  assert.equal(all.length, 8);
  assert.deepEqual(all.map((game) => game.name), [
    "Tactile Scales", "Operator Pop", "3D Cube Stack", "Stroop Drops",
    "Symbol Match", "Time Difference", "Analog PSI Gauge", "Order Recall",
  ]);
  assert.ok(all.every((game) => game.pillar));
  assert.deepEqual(gamePreviews("logic").map((game) => game.name), ["Tactile Scales", "Symbol Match"]);
  assert.deepEqual(gamePreviews("calculation").map((game) => game.name), ["Operator Pop", "Time Difference"]);
  assert.deepEqual(gamePreviews("spatial").map((game) => game.name), ["3D Cube Stack", "Analog PSI Gauge"]);
  assert.deepEqual(gamePreviews("memory").map((game) => game.name), ["Stroop Drops", "Order Recall"]);
  const orderRecall = all.find((game) => game.name === "Order Recall");
  assert.deepEqual(orderRecall.screens.map(({ label }) => label), ["Memorize", "Recall"]);
  assert.deepEqual(orderRecall.screens.map(({ file }) => file), ["B8_Memory_Order_Recall_Reveal.webp", "B8_Memory_Order_Recall.webp"]);
  assert.ok(all.every((game) => game.name !== "Ranked Cognitive Gauntlet"));
});

test("activates each store only for an HTTPS listing on its platform", () => {
  const apple = "https://apps.apple.com/us/app/brain8/id1234";
  const google = "https://play.google.com/store/apps/details?id=com.example.brain8";
  assert.equal(storeListing("", "apple"), null);
  assert.equal(storeListing(apple, "apple"), apple);
  assert.equal(storeListing("", "google"), null);
  assert.equal(storeListing(google, "google"), google);
  assert.equal(storeListing(google, "apple"), null);
  assert.equal(storeListing(apple, "google"), null);
  assert.equal(storeListing("https://play.google.com/store", "google"), null);
  assert.equal(storeListing("https://apps.apple.com.example.com/us/app/id1234", "apple"), null);
});
