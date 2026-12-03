import type { Metadata } from "next";
import Image from "next/image";
import { Crosshair, Grid2X2, Timer, TrendingUp } from "lucide-react";
import type { CSSProperties } from "react";
import { CaptureSelector, type CaptureOption } from "@/components/CaptureSelector";
import { DownloadHub } from "@/components/DownloadHub";
import { LivingBrand } from "@/components/LivingBrand";
import { Showcase } from "@/components/Showcase";
import { burstModes } from "@/lib/arcade";
import { readBrain8Preview } from "@/lib/brain8Preview";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const modeCaptures = [
  {
    file: "B8_Sprint_Flow_Max.webp",
    label: "Timed rounds",
    eyebrow: "Symbol Match · first-run screen",
    title: "Sprint, Flow and Max",
    description: "This captured Symbol Match screen shows 15-, 20-, and 30-second choices. The free baseline offer pictured is specific to this capture.",
    alt: "Brain8 Symbol Match duration selector showing Sprint, Flow, and Max options.",
  },
  {
    file: "B8_Ranked_Cognitive_Gauntlet.webp",
    label: "Ranked Gauntlet",
    eyebrow: "Competitive · cross-pillar mode",
    title: "Ranked Cognitive Gauntlet",
    description: "Take on a ranked sequence of challenges across the four cognitive pillars.",
    alt: "Brain8 Ranked Cognitive Gauntlet mode selection with a challenge selected.",
  },
] as const satisfies readonly CaptureOption[];

const progressionCaptures = [
  {
    file: "B8_Results_Symbol_Match.webp",
    label: "Results",
    eyebrow: "Completed round",
    title: "Round results",
    description: "Review the recorded score and round details after a Symbol Match baseline.",
    alt: "Brain8 Symbol Match completed-round results screen.",
  },
  {
    file: "B8_Progression_Logic_History.webp",
    label: "History",
    eyebrow: "Personal history",
    title: "Game history",
    description: "See a recorded Symbol Match entry and its personal-best marker.",
    alt: "Brain8 Logic history screen showing a recorded Symbol Match entry and personal-best marker.",
  },
  {
    file: "B8_Progression_Missions.webp",
    label: "Missions",
    eyebrow: "Daily missions",
    title: "Daily tasks",
    description: "A captured view of the daily mission list.",
    alt: "Brain8 Daily Missions screen showing a list of tasks.",
  },
  {
    file: "B8_Progression_Trophies.webp",
    label: "Trophies",
    eyebrow: "Milestones",
    title: "Trophy collection",
    description: "Browse the milestone trophies shown in the captured account.",
    alt: "Brain8 Trophies screen showing milestone cards and progress bars.",
  },
] as const satisfies readonly CaptureOption[];

export default function Home() {
  const preview = readBrain8Preview();
  const tuning = {
    "--title-scale": preview.titleScale,
    "--section-spacing": preview.spacing,
    "--field-brightness": preview.brightness,
    "--glass-opacity": preview.glassOpacity,
    "--card-glow": preview.cardGlow,
    "--desktop-field-width": `${preview.desktopFieldWidth}px`,
    "--desktop-field-height": `${preview.desktopFieldHeight}%`,
    "--desktop-field-fade": `${preview.desktopFade}%`,
    "--field-viewport-cap": preview.viewport ? `${preview.viewport}px` : "100vw",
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
        <div><Grid2X2 aria-hidden="true" /><p><strong>4 cognitive pillars</strong><span>Logic, Calculation, Spatial and Memory &amp; Focus</span></p></div>
        <div><Timer aria-hidden="true" /><p><strong>15–30 second rounds</strong><span>Sprint, Flow and Max</span></p></div>
        <div><Crosshair aria-hidden="true" /><p><strong>Ranked Cognitive Gauntlet</strong><span>Challenges across all four pillars</span></p></div>
      </section>

      <section className="section-shell content-section app-tour" aria-labelledby="app-tour-heading">
        <div className="section-heading section-heading-row">
          <h2 id="app-tour-heading">The game behind the glow.</h2>
          <p>From the Play hub to the challenge roster.</p>
        </div>
        <div className="app-captures">
          <article className="app-capture glass" style={{ "--capture-accent": "#BB7CFA" } as CSSProperties}>
            <figure className="app-capture-figure">
              <Image src="/images/gameplay/B8_Main_Screen.webp" width={440} height={956} sizes="(max-width: 650px) 35vw, (max-width: 1100px) 20vw, 230px" alt="Brain8 Play hub with the animated emblem, Daily Check-Up shortcuts, and app navigation." loading="lazy" />
              <figcaption>Play hub · In-app preview</figcaption>
            </figure>
            <div className="app-capture-copy">
              <span className="capture-eyebrow">Brain8 · Play</span>
              <h3>Start at the Play hub.</h3>
              <p>Daily Check-Up choices and the main app navigation surround the animated Brain8 emblem.</p>
            </div>
          </article>
          <article className="app-capture glass" style={{ "--capture-accent": "#70A5FF" } as CSSProperties}>
            <figure className="app-capture-figure">
              <Image src="/images/gameplay/B8_Practice_Lab.webp" width={440} height={956} sizes="(max-width: 650px) 35vw, (max-width: 1100px) 20vw, 230px" alt="Brain8 Practice Lab roster with four pillar filters and game tiles." loading="lazy" />
              <figcaption>Practice Lab · In-app preview</figcaption>
            </figure>
            <div className="app-capture-copy">
              <span className="capture-eyebrow">Explore · Practice Lab</span>
              <h3>Find a challenge.</h3>
              <p>Browse the arcade roster, filter by cognitive pillar, and inspect available challenges.</p>
            </div>
          </article>
        </div>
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
        <div className="modes-preview">
          <CaptureSelector items={modeCaptures} ariaLabel="Game mode screenshots" accent="#D18AFF" />
        </div>
      </section>

      <section className="section-shell content-section" id="progression" aria-labelledby="progress-heading">
        <div className="progress-card glass">
          <div className="progress-copy">
            <h2 id="progress-heading">More than a game.<br />A journey.</h2>
            <div className="progress-feature">
              <span className="progress-feature-icon"><TrendingUp size={22} aria-hidden="true" /></span>
              <div>
                <h3>Personal bests</h3>
                <p>Review completed rounds, recorded scores, and personal-best markers across your game history.</p>
              </div>
            </div>
            <a className="button button-secondary" href="#preview">Explore game previews</a>
          </div>
          <CaptureSelector items={progressionCaptures} ariaLabel="Progression screenshots" accent="#63E0B5" />
        </div>
      </section>

      <DownloadHub />
    </main>
  );
}
