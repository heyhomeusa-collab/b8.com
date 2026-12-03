import assert from "node:assert/strict";
import { test } from "node:test";
import studio from "../lib/brain8-studio-settings.json" with { type: "json" };
import { B8LemniscateField, drawPulseExtras, makeSparks } from "../lib/lemniscate.mjs";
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
