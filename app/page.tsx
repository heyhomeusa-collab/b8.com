import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { DownloadHub } from "@/components/DownloadHub";
import { ParticleBrain } from "@/components/ParticleBrain";
import { Showcase } from "@/components/Showcase";
import { SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const pillars = [
  { name: "Logic", color: "#8B5CF6", detail: "Find rules, solve patterns, and test visual symmetry in games like Symmetry Pegs." },
  { name: "Calculation", color: "#F59E0B", detail: "Work through mental arithmetic and make quick decisions with numbers under pressure." },
  { name: "Spatial", color: "#4F86F7", detail: "Scan quickly and judge depth in challenges like 3D Cube Stack and Focus Count." },
  { name: "Memory & AI", color: "#10B981", detail: "Recall grids and sequences at an adaptive pace in games like Matrix Pulse." },
];

const emblems = [
  "M18 4 32 29H4Z M18 4v25 M11 17h14",
  "M18 4 31 29H5Z M11 17h14 M9 22h18 M12 29l6-11 6 11",
  "M18 4 31 13v13l-13 7-13-7V13Z M5 13l13 8 13-8 M18 21v12",
  "M18 4 26 17H10Z M10 18l8 13H2Z M26 18l8 13H18Z",
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero min-h-[90svh]" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <h1 id="hero-heading">Sharpen every pillar<br />of <span>your mind.</span></h1>
          <p>{SITE_DESCRIPTION}</p>
        </div>
        <ParticleBrain />
        <div className="hero-actions">
          <a className="button button-primary" href="#download">Get Brain8 <ArrowDown size={17} aria-hidden="true" /></a>
          <a className="hero-secondary" href="#pillars">Explore the 4 Pillars <ArrowDown size={15} aria-hidden="true" /></a>
        </div>
      </section>
      <section id="pillars" className="section-shell content-section pillars-section" aria-labelledby="pillars-heading">
        <div className="section-heading">
          <h2 id="pillars-heading">The four cognitive pillars.</h2>
        </div>
        <div className="pillars-grid">
          {pillars.map(({ name, color, detail }, index) => (
            <article className="pillar-card glass" key={name}>
              <div className="pillar-top">
                <span className="pillar-index">0{index + 1}</span>
                <svg width="38" height="38" viewBox="0 0 36 36" aria-hidden="true">
                  <path d={emblems[index]} fill={color} fillOpacity=".09" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>{name}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>
      <Showcase />
      <DownloadHub />
    </main>
  );
}
