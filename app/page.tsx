import type { Metadata } from "next";
import Image from "next/image";
import { Crosshair, Grid2X2, Timer, TrendingUp } from "lucide-react";
import type { CSSProperties } from "react";
import { DownloadHub } from "@/components/DownloadHub";
import { LivingBrand } from "@/components/LivingBrand";
import { Showcase } from "@/components/Showcase";
import { burstModes } from "@/lib/arcade";
import { readBrain8Preview } from "@/lib/brain8Preview";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const preview = readBrain8Preview();
  const tuning = {
    "--title-scale": preview.titleScale,
    "--section-spacing": preview.spacing,
    "--field-brightness": preview.brightness,
    "--glass-opacity": preview.glassOpacity,
    "--card-glow": preview.cardGlow,
    maxWidth: preview.viewport ? `${preview.viewport}px` : undefined,
  } as CSSProperties;

  return (
    <main id="main" className="landing" tabIndex={-1} style={tuning}>
      <section className="hero" aria-labelledby="hero-heading">
        <LivingBrand settings={preview} />
        <picture className="hero-lockup">
          <source media="(max-width: 650px)" srcSet="/images/brain8-hero-lockup-compact.webp" />
          <Image src="/images/brain8-hero-lockup.webp" alt="Brain8 Cognitive Arcade" width={1198} height={389} loading="eager" />
        </picture>
        <h1 id="hero-heading">Your mind. Your next level.</h1>
        <p>Fast-paced cognitive challenges across four pillars. Play in seconds. Challenge yourself. Come back for more.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#download">Get Brain8</a>
          <a className="button button-secondary" href="#pillars">Explore the arcade</a>
        </div>
      </section>

      <section className="section-shell overview" aria-label="Brain8 at a glance">
        <div><Grid2X2 aria-hidden="true" /><p><strong>4 cognitive pillars</strong><span>Logic, Calculation, Spatial and Memory</span></p></div>
        <div><Timer aria-hidden="true" /><p><strong>15–30 second rounds</strong><span>Sprint, Flow and Max</span></p></div>
        <div><Crosshair aria-hidden="true" /><p><strong>Ranked Gauntlet</strong><span>Challenges across all four pillars</span></p></div>
      </section>

      <Showcase />

      <section className="section-shell content-section" id="modes" aria-labelledby="modes-heading">
        <div className="section-heading section-heading-row">
          <h2 id="modes-heading">Play your way.</h2>
          <p>Choose how long you want to play a timed round.</p>
        </div>
        <div className="mode-grid">
          {burstModes.map(({ name, seconds, color, detail }) => (
            <article className="mode-card glass" key={name} style={{ "--accent": color } as CSSProperties}>
              <Timer size={24} aria-hidden="true" />
              <p className="mode-time">{seconds}<span>s</span></p>
              <h3>{name}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
        <article className="ranked-strip glass">
          <Crosshair size={28} aria-hidden="true" />
          <div><h3>Ranked Cognitive Gauntlet</h3><p>Take on a sequence of challenges across the four pillars.</p></div>
          <a className="button button-secondary" href="#preview">See game previews</a>
        </article>
      </section>

      <section className="section-shell content-section" id="progression" aria-labelledby="progress-heading">
        <div className="progress-card glass">
          <div className="progress-copy">
            <TrendingUp size={30} aria-hidden="true" />
            <h2 id="progress-heading">More than a game.<br />A journey.</h2>
            <p>Revisit your favorite challenges and see how each round compares with your best score.</p>
            <a className="button button-secondary" href="#preview">Explore game previews</a>
          </div>
          <div className="progress-capture">
            <Image src="/images/IMG_5383.PNG" width={1320} height={1868} sizes="(max-width: 650px) 66vw, 255px" alt="Focus Count results and best score in Brain8" />
          </div>
        </div>
      </section>

      <DownloadHub />
    </main>
  );
}
