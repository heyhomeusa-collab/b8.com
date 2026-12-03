import { readFileSync } from "node:fs";
import { join } from "node:path";
import studio from "./brain8-studio-settings.json";

export const previewDefaults = {
  intensity: studio.background.intensity,
  spread: studio.background.spread,
  speed: studio.background.orbitalSpeed,
  logoWidth: studio.logo.widthPercent,
  opacityMin: studio.logo.minOpacity,
  opacityMax: studio.logo.maxOpacity,
  logoOffset: 0,
  titleScale: 1,
  spacing: 1,
  brightness: 1,
  glassOpacity: 0.72,
  cardGlow: 0.11,
  viewport: 0,
  desktopProjection: 2.28,
  desktopFieldWidth: 1480,
  desktopFieldHeight: 108,
  desktopFade: 15,
};

export type Brain8Preview = typeof previewDefaults;

export function readBrain8Preview(): Brain8Preview {
  if (process.env.NODE_ENV !== "development") return previewDefaults;
  try {
    const local = JSON.parse(readFileSync(join(process.cwd(), "brain8-preview.local.json"), "utf8"));
    const bounds: Record<keyof Brain8Preview, [number, number]> = {
      intensity: [0, 3], spread: [0.35, 1.15], speed: [0, 3], logoWidth: [50, 100],
      opacityMin: [0.25, 1], opacityMax: [0.25, 1], logoOffset: [-60, 60],
      titleScale: [0.65, 1.35], spacing: [0.75, 1.4], brightness: [0.5, 1.7],
      glassOpacity: [0.25, 0.95], cardGlow: [0, 0.5], viewport: [0, 1920],
      desktopProjection: [1.55, 2.6], desktopFieldWidth: [1120, 1840],
      desktopFieldHeight: [100, 115], desktopFade: [8, 22],
    };
    const settings = { ...previewDefaults };
    for (const key of Object.keys(bounds) as (keyof Brain8Preview)[]) {
      const value = local?.[key];
      const [min, max] = bounds[key];
      if (typeof value === "number" && Number.isFinite(value)) settings[key] = Math.max(min, Math.min(max, value));
    }
    settings.opacityMin = Math.min(settings.opacityMin, settings.opacityMax);
    return settings;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return previewDefaults;
  }
}
