import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const [upstream, port] = process.argv.slice(2).map(Number);
if (![upstream, port].every((value) => Number.isInteger(value) && value >= 1024 && value <= 65535) || upstream === port) {
  throw new Error("Usage: node tests/browser-fixture.mjs <local Next port> <fixture port>");
}

const require = createRequire(import.meta.url);
const axe = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

function instrument(mode) {
  if (mode === "nocanvas") {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...options) {
      return kind === "2d" ? null : original.call(this, kind, ...options);
    };
  }

  let forceMotion;
  let forceHidden;
  let pulseMs = null;
  const frame = { draws: 0, stamps: [] };
  if (mode === "motion" || mode === "trace") {
    const list = new EventTarget();
    const media = "(prefers-reduced-motion: reduce)";
    let reduced = mode === "motion";
    let hidden = false;
    const original = window.matchMedia.bind(window);
    Object.defineProperties(list, { matches: { get: () => reduced }, media: { value: media } });
    window.matchMedia = (query) => query === media ? list : original(query);
    const nativeHidden = Object.getOwnPropertyDescriptor(Document.prototype, "hidden").get;
    Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden || nativeHidden.call(document) });
    forceMotion = () => {
      reduced = !reduced;
      list.dispatchEvent(new Event("change"));
      return reduced;
    };
    forceHidden = () => {
      hidden = !hidden;
      document.dispatchEvent(new Event("visibilitychange"));
      return hidden;
    };
    const originalClear = CanvasRenderingContext2D.prototype.clearRect;
    CanvasRenderingContext2D.prototype.clearRect = function (...args) {
      if (this.canvas.classList.contains("brand-field")) {
        frame.draws++;
        frame.stamps.push(performance.now());
        if (frame.stamps.length > 300) frame.stamps.shift();
      }
      return originalClear.apply(this, args);
    };
  }

  let lcp = 0;
  let cls = 0;
  let windowScore = 0;
  let firstShift = 0;
  let lastShift = 0;
  const tasks = [];
  if (mode === "metrics") {
    new PerformanceObserver((list) => {
      lcp = list.getEntries().at(-1)?.startTime ?? lcp;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const shift of list.getEntries()) {
        if (shift.hadRecentInput) continue;
        if (shift.startTime - lastShift > 1000 || shift.startTime - firstShift > 5000) {
          firstShift = shift.startTime;
          windowScore = 0;
        }
        lastShift = shift.startTime;
        windowScore += shift.value;
        cls = Math.max(cls, windowScore);
      }
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) => tasks.push(...list.getEntries())).observe({ type: "longtask", buffered: true });
  }

  window.addEventListener("load", () => {
    const panel = document.createElement("aside");
    panel.id = "fixture";
    panel.setAttribute("aria-label", "Local QA fixture");
    panel.style.cssText = "position:fixed;inset:auto 0 0 auto;z-index:99;padding:6px;color:white;background:#171222;font:12px monospace";
    const output = document.createElement("output");
    output.id = "fixture-output";
    panel.append(output);
    document.body.append(panel);

    function control(label, action) {
      const button = document.createElement("button");
      button.textContent = label;
      button.style.cssText = "padding:6px;border:1px solid #bda0e6;margin:4px";
      button.addEventListener("click", action);
      panel.append(button);
    }

    if (mode === "metrics") {
      setTimeout(() => {
        const fcp = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;
        const blocking = tasks.filter((task) => task.startTime >= fcp).reduce((sum, task) => sum + Math.max(0, task.duration - 50), 0);
        output.textContent = JSON.stringify({ lcp: Math.round(lcp), cls: +cls.toFixed(4), blocking: Math.round(blocking), fcp: Math.round(fcp) });
      }, 5000);
    } else if (mode === "audit") {
      control("Run accessibility audit", async () => {
        const result = await window.axe.run({ exclude: ["#fixture"] }, {
          runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        });
        const summarize = ({ id, impact, nodes }) => ({ id, impact, targets: nodes.map(({ target }) => target) });
        output.textContent = JSON.stringify({
          passes: result.passes.length,
          violations: result.violations.map(summarize),
          incomplete: result.incomplete.map(summarize),
        });
      });
    } else if (mode === "touch") {
      const swipe = (start, end, label) => control(label, () => {
        const target = document.querySelector(".phone-stage");
        for (const [type, [clientX, clientY]] of [["touchstart", start], ["touchend", end]]) {
          const touch = new Touch({ identifier: 1, target, clientX, clientY });
          target.dispatchEvent(new TouchEvent(type, {
            bubbles: true, touches: type === "touchstart" ? [touch] : [], changedTouches: [touch],
          }));
        }
      });
      swipe([200, 120], [60, 120], "Emulate swipe left");
      swipe([60, 120], [200, 120], "Emulate swipe right");
      swipe([160, 120], [151, 265], "Emulate vertical scroll");
    } else if (forceMotion && forceHidden) {
      control("Toggle emulated reduced motion", () => { forceMotion(); });
      control("Toggle emulated document visibility", () => { forceHidden(); });
      control("Repeat pulse 20×", () => {
        for (let i = 0; i < 20; i++) document.querySelector(".brand-emblem-button")?.click();
      });
      control("Measure one pulse", () => {
        const emblem = document.querySelector(".brand-emblem-art");
        const start = performance.now();
        document.querySelector(".brand-emblem-button")?.click();
        let brightened = false;
        const timer = setInterval(() => {
          const elapsed = performance.now() - start;
          const scale = Number(emblem?.style.transform.match(/scale\(([\d.]+)\)/)?.[1]);
          if (scale > 1) brightened = true;
          if (brightened && scale === 1) pulseMs = Math.round(elapsed);
          if ((brightened && scale === 1) || elapsed > 3000) clearInterval(timer);
        }, 20);
      });
      setInterval(() => {
        const gaps = frame.stamps.slice(1).map((timestamp, i) => timestamp - frame.stamps[i]).sort((a, b) => a - b);
        output.textContent = JSON.stringify({
          draws: frame.draws, medianFrameMs: gaps.length ? Math.round(gaps[Math.floor(gaps.length / 2)]) : null,
          hidden: document.hidden, reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
          heapBytes: performance.memory?.usedJSHeapSize ?? null, pulseMs,
        });
      }, 200);
    }
  });
}

createServer(async (request, response) => {
  const url = new URL(request.url, `http://127.0.0.1:${port}`);
  const mode = url.searchParams.get("qa");
  url.searchParams.delete("qa");
  try {
    const source = await fetch(`http://127.0.0.1:${upstream}${url.pathname}${url.search}`, { redirect: "manual" });
    const headers = new Headers(source.headers);
    for (const key of ["content-encoding", "content-length", "etag", "transfer-encoding", "connection"]) headers.delete(key);
    headers.set("cache-control", "no-store");
    response.writeHead(source.status, Object.fromEntries(headers));
    if (headers.get("content-type")?.includes("text/html") && mode) {
      let html = await source.text();
      if (mode === "nojs") html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
      else {
        const audit = mode === "audit" ? `<script>${axe}</script>` : "";
        html = html.replace("<head>", `<head>${audit}<script>(${instrument.toString()})(${JSON.stringify(mode).replaceAll("<", "\\u003c")});</script>`);
      }
      response.end(html);
    } else response.end(Buffer.from(await source.arrayBuffer()));
  } catch {
    if (!response.headersSent) response.writeHead(502);
    response.end();
  }
}).listen(port, "127.0.0.1", () => console.log(`Brain8 QA fixture on http://127.0.0.1:${port}`));
