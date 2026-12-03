"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import studio from "@/lib/brain8-studio-settings.json";
import type { Brain8Preview } from "@/lib/brain8Preview";
import { B8LemniscateField, drawPulseExtras, queueSynapsePulse, type makeSparks } from "@/lib/lemniscate.mjs";

const TAU = Math.PI * 2;
const MAX_DPR = 1.75;
const FRAME_MS = 1000 / 30;
const LEVITATE_SECONDS = 4.3;
const LEVITATE_PX = 3.2;

type Wave = { age: number; duration: number; power: number };

export function LivingBrand({ settings }: { settings: Brain8Preview }) {
  const scene = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const emblem = useRef<HTMLSpanElement>(null);
  const pulse = useRef<() => void>(() => {});
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    const art = emblem.current;
    const root = scene.current;
    if (!canvas || !art || !root) return;

    const { background, logo, synapsePulse } = studio;
    const field = new B8LemniscateField(canvas, {
      ...background,
      spread: settings.spread,
      intensity: settings.intensity,
      speed: settings.speed,
      centerX: 0.5,
      centerY: 0.5,
      phaseOffset: 0,
      pulseScale: synapsePulse.intensity,
      desktopProjection: settings.desktopProjection,
      viewportWidth: 0,
    });
    if (!field.ctx) {
      pulse.current = () => setFeedback("The synapse pulse is unavailable on this device.");
      return;
    }

    const context = field.ctx;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const panorama = window.matchMedia("(min-width: 768px) and (min-height: 541px)");
    let visible = false;
    let frame = 0;
    let last = 0;
    let time = 0;
    let phase = 0;
    let serial = 0;
    let waves: Wave[] = [];
    let sparks: ReturnType<typeof makeSparks> = [];

    function surge() {
      const wave = waves.at(-1);
      return wave ? Math.exp(-wave.age * 4 / wave.duration) * wave.power : 0;
    }

    function draw() {
      const wave = waves.at(-1);
      const energy = surge();
      const staticFrame = motion.matches;
      field.pulseAge = wave ? wave.age / wave.duration * 1.2 : 10;
      field.options.phaseOffset = phase - time * 0.165 * settings.speed;
      field.renderAt(staticFrame ? 0 : time);
      drawPulseExtras(field, waves, sparks, background);
      const opacityWave = staticFrame ? 0.5 : 0.5 + 0.5 * Math.sin(time * TAU / logo.cycleSeconds);
      const fade = Math.min(1, opacityWave + Math.min(0.35, energy * 0.25));
      const opacity = logo.fadeEnabled
        ? settings.opacityMin + (settings.opacityMax - settings.opacityMin) * fade
        : settings.opacityMax;
      const float = logo.levitation && !staticFrame ? Math.sin(time * TAU / LEVITATE_SECONDS) * LEVITATE_PX : 0;
      art!.style.opacity = opacity.toFixed(4);
      art!.style.transform = `translateY(${float.toFixed(2)}px) scale(${(1 + Math.min(0.13, 0.065 * energy)).toFixed(4)})`;
    }

    function tick(now: number) {
      if (!last || now - last >= FRAME_MS - 2) {
        const dt = last ? Math.min((now - last) / 1000, 0.08) : 1 / 30;
        last = now;
        time += dt;
        phase = (phase + dt * 0.165 * settings.speed * (1 + 1.65 * surge())) % 1;
        for (const wave of waves) wave.age += dt;
        for (const spark of sparks) spark.age += dt;
        waves = waves.filter((wave) => wave.age < wave.duration);
        sparks = sparks.filter((spark) => spark.age < spark.life);
        draw();
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (motion.matches) {
        waves = [];
        sparks = [];
        time = 0;
        phase = 0;
        draw();
      } else if (visible && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    }

    function resize() {
      const { width, height } = canvas!.getBoundingClientRect();
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const vw = panorama.matches ? Math.min(window.innerWidth, settings.viewport || window.innerWidth) : 0;
      const pixelsWide = Math.round(width * dpr);
      const pixelsHigh = Math.round(height * dpr);
      if (canvas!.width === pixelsWide && canvas!.height === pixelsHigh &&
          field.width === width && field.height === height && field.options.viewportWidth === vw) return;
      canvas!.width = pixelsWide;
      canvas!.height = pixelsHigh;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      field.options.viewportWidth = vw;
      field.resize(width, height);
      draw();
    }

    pulse.current = () => {
      if (motion.matches || !synapsePulse.enabled) {
        setFeedback("The emblem stays still with reduced motion.");
        return;
      }
      if (!visible || document.hidden) return;
      setFeedback("");
      ({ waves, sparks } = queueSynapsePulse(field, waves, sparks, synapsePulse, ++serial));
      draw();
    };

    const sizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    sizeObserver.observe(canvas);
    viewObserver.observe(root);
    window.addEventListener("resize", resize);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      pulse.current = () => {};
    };
  }, [settings]);

  return (
    <div className="living-brand" ref={scene}>
      <div className="brand-field-glow" aria-hidden="true" />
      <canvas className="brand-field" aria-hidden="true" ref={canvasRef} />
      <div className="brand-emblem-container" style={{ translate: `0 ${settings.logoOffset}px` }}>
        <button className="brand-emblem-button" type="button" aria-label="Activate the Brain8 synapse pulse" style={{ width: `${settings.logoWidth}%` }} onClick={() => pulse.current()}>
          <span className="brand-emblem-art" ref={emblem}>
            <picture>
              <source media="(max-width: 650px)" srcSet="/images/brain8-emblem-compact.webp" />
              <Image src="/images/brain8-emblem.webp" width={1168} height={762} alt="" loading="eager" fetchPriority="high" draggable={false} />
            </picture>
          </span>
        </button>
      </div>
      <span className="brand-feedback" role="status">{feedback}</span>
    </div>
  );
}
