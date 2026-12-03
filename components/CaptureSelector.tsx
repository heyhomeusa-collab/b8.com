"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";

export type CaptureOption = {
  file: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  alt: string;
};

export function CaptureSelector({
  items,
  ariaLabel,
  accent = "#A889FF",
}: {
  items: readonly CaptureOption[];
  ariaLabel: string;
  accent?: string;
}) {
  const [active, setActive] = useState(0);
  const capture = items[active];

  if (!capture) return null;

  return (
    <div className="capture-selector glass" role="region" aria-label={ariaLabel} style={{ "--capture-accent": accent } as CSSProperties}>
      <figure className="capture-selector-figure">
        <Image
          key={capture.file}
          src={`/images/gameplay/${capture.file}`}
          alt={capture.alt}
          width={440}
          height={956}
          sizes="(max-width: 650px) 42vw, (max-width: 1100px) 24vw, 220px"
          loading="lazy"
        />
        <figcaption>{capture.label} · In-app preview</figcaption>
      </figure>
      <div className="capture-selector-copy" aria-live="polite" aria-atomic="true">
        <span className="capture-eyebrow">{capture.eyebrow}</span>
        <h3>{capture.title}</h3>
        <p>{capture.description}</p>
      </div>
      <div className="capture-selector-tabs" role="group" aria-label={`Select ${ariaLabel}`}>
        {items.map((item, index) => (
          <button key={item.file} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{item.label}</button>
        ))}
      </div>
    </div>
  );
}
