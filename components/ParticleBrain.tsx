"use client";

import { useEffect, useRef } from "react";

const WIDTH = 760;
const HEIGHT = 350;
const COLORS = ["#8B5CF6", "#F59E0B", "#4F86F7", "#10B981", "#FF5C77"];
const CORTEX = "M187 153 C174 130 185 106 204 94 C205 72 229 55 252 54 C268 34 292 33 316 38 C335 21 366 23 388 32 C411 23 436 29 455 43 C479 42 500 56 512 75 C535 84 546 101 546 123 C563 141 558 166 543 180 C541 200 521 213 501 212 C488 233 461 238 437 223 C421 220 412 208 408 195 C386 203 365 199 350 187 C328 202 301 198 288 188 C267 195 246 188 235 176 C212 180 192 170 187 153Z";
const LOWER_BRAIN = "M406 183 C435 170 490 173 517 193 C522 210 503 234 477 243 C460 246 450 238 433 236 C433 253 446 268 450 281 C441 286 428 282 421 273 C410 254 408 235 395 223 C386 215 391 195 406 183Z";

type Particle = {
  x: number;
  y: number;
  radius: number;
  angle: number;
  alpha: number;
  color: string;
  filled: boolean;
  stray: boolean;
};

function makeParticles(context: CanvasRenderingContext2D) {
  let seed = 148971;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const cortex = new Path2D(CORTEX);
  const lower = new Path2D(LOWER_BRAIN);
  const particles: Particle[] = [];

  function add(x: number, y: number, stray = false) {
    const localColor = x < 273 ? 4 : x < 341 ? 0 : x < 400 ? 2 : x < 467 ? 3 : 1;
    particles.push({
      x, y, stray,
      radius: 1.7 + random() ** 1.6 * (stray ? 6 : 9.4),
      angle: random() * Math.PI * 2,
      alpha: stray ? 0.26 + random() * 0.25 : 0.46 + random() * 0.47,
      color: COLORS[random() < 0.77 && !stray ? localColor : Math.floor(random() * COLORS.length)],
      filled: random() < 0.29,
    });
  }

  // Jittered placement keeps the silhouette dense without forming visible rows.
  for (let y = 31; y < 285; y += 9.6) {
    for (let x = 181; x < 557; x += 9.6) {
      const px = x + (random() - 0.5) * 12;
      const py = y + (random() - 0.5) * 12;
      if (context.isPointInPath(cortex, px, py) || context.isPointInPath(lower, px, py)) add(px, py);
    }
  }

  while (particles.length < 605) {
    const x = 184 + random() * 372;
    const y = 27 + random() * 255;
    if (context.isPointInPath(cortex, x, y) || context.isPointInPath(lower, x, y)) add(x, y);
  }
  if (particles.length > 605) particles.length = 605;

  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2;
    add(368 + Math.cos(angle) * (207 + random() * 42), 150 + Math.sin(angle) * (101 + random() * 30), true);
  }
  return particles;
}

const wingPaths = [
  "M380 182 C302 158 258 97 174 78 C130 68 84 78 46 100 C153 95 170 205 267 218 C313 224 351 202 380 182Z",
  "M380 181 C296 193 239 126 163 111 C109 101 75 116 31 140 C115 122 169 226 249 237 C303 244 343 206 380 181Z",
  "M380 182 C329 210 267 205 215 179 C167 156 123 153 73 169 C128 169 163 212 210 235 C269 267 329 227 380 182Z",
  "M380 183 C330 226 285 247 220 252 C187 251 161 246 139 241 C175 266 243 276 296 250 C329 235 354 210 380 183Z",
];

export function ParticleBrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const particles = makeParticles(context);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };
    let frame = 0;
    let visible = true;
    let start: number | undefined;

    function draw(now: number) {
      if (!canvas || !context) return;
      start ??= now;
      const time = reducedMotion.matches ? 0 : (now - start) / 1000;
      const floating = Math.sin(time * 1.48) * 6;
      const ripple = ((time + 4) % 6.4) * 102 - 55;
      tilt.x += (pointer.x - tilt.x) * 0.075;
      tilt.y += (pointer.y - tilt.y) * 0.075;

      context.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
      context.clearRect(0, 0, WIDTH, HEIGHT);
      context.lineJoin = "round";
      for (const p of particles) {
        const wave = reducedMotion.matches ? 0 : Math.max(0, 1 - Math.abs(p.x - ripple) / 62) ** 2;
        const drift = p.stray ? Math.sin(time * 0.85 + p.angle) * 10 : 0;
        const x = p.x + drift + tilt.x * (0.5 + p.radius / 12);
        const y = p.y + floating + drift * 0.48 + tilt.y + (p.x - 380) * tilt.x * 0.006;
        const radius = p.radius * (1 + wave * 0.42);
        const angle = p.angle + (p.stray ? time * 0.11 : 0);
        context.beginPath();
        for (let point = 0; point < 3; point++) {
          const direction = angle + point * Math.PI * 2 / 3;
          const px = x + Math.cos(direction) * radius;
          const py = y + Math.sin(direction) * radius;
          if (point === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        }
        context.closePath();
        if (p.filled) {
          context.fillStyle = p.color;
          context.globalAlpha = p.alpha * (0.27 + wave * 0.27);
          context.fill();
        }
        context.strokeStyle = p.color;
        context.globalAlpha = Math.min(1, p.alpha + wave * 0.32);
        context.lineWidth = p.radius > 6 ? 1.18 : 0.88;
        context.stroke();
      }
      context.globalAlpha = 1;
    }

    function tick(now: number) {
      draw(now);
      frame = requestAnimationFrame(tick);
    }

    function syncMotion() {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        pointer.x = pointer.y = tilt.x = tilt.y = 0;
      }
      draw(performance.now());
      if (visible && !reducedMotion.matches && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function resize() {
      if (!canvas) return;
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.max(1, Math.round(bounds.width * dpr));
      canvas.height = Math.max(1, Math.round(bounds.height * dpr));
      draw(performance.now());
    }

    function move(event: PointerEvent) {
      if (!canvas || reducedMotion.matches || event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 13;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
    }

    const reset = () => { pointer.x = pointer.y = 0; };
    const sizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    });
    sizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    reducedMotion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncMotion);
    resize();
    syncMotion();

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
      reducedMotion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncMotion);
    };
  }, []);

  return (
    <div className="brain-scene" role="img" aria-label="A side-profile brain sculpted from colorful geometric triangles">
      <div className="brain-shadow" />
      <svg className="brain-halo" viewBox="0 0 760 350" fill="none" aria-hidden="true">
        <defs>
          <g id="brain-wing">{wingPaths.map((path) => <path key={path} d={path} />)}</g>
        </defs>
        <g stroke="white" strokeOpacity=".95" strokeWidth="2.6">
          <use href="#brain-wing" transform="translate(0 1)" />
          <use href="#brain-wing" transform="translate(760 1) scale(-1 1)" />
        </g>
        <g stroke="#473182" strokeOpacity=".16" strokeWidth=".85" fill="#fff" fillOpacity=".20">
          <use href="#brain-wing" />
          <use href="#brain-wing" transform="translate(760 0) scale(-1 1)" />
        </g>
      </svg>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
