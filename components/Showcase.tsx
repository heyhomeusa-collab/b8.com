"use client";

import { ChevronLeft, ChevronRight, ImageIcon, Timer } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { AssetImage } from "@/components/AssetImage";

const games = [
  { name: "Ranked Gauntlet", file: "IMG_5349.PNG", pillar: "All four pillars", caption: "Take on 36 games across four pillars in the ranked Cognitive Gauntlet." },
  { name: "3D Cube Stack", file: "IMG_5384.PNG", pillar: "Spatial", caption: "Count every cube in the structure, including the ones hidden underneath." },
  { name: "Matrix Pulse", file: "IMG_5385.PNG", pillar: "Memory & AI", caption: "Memorize the cells that flash on a 4×4 grid and tap them back from memory." },
  { name: "Symmetry Pegs", file: "IMG_4887.PNG", pillar: "Logic", caption: "Find the mirror positions and complete the pattern by placing the missing pegs." },
  { name: "Focus Count", file: "IMG_5383.PNG", pillar: "Spatial", caption: "Scan the field, count the targets, and choose how long you want the round to last." },
  { name: "More Gameplay", file: "IMG_5379.PNG", pillar: "Daily rewards", caption: "Spin the daily reward wheel for a chance to win an in-game prize." },
];

function indexAt(index: number) {
  return (index + games.length) % games.length;
}

function Phone({ index, eager = false }: { index: number; eager?: boolean }) {
  const game = games[index];

  return (
    <div className="phone glass">
      <div className="phone-screen">
        <AssetImage
          src={`/images/${game.file}`}
          alt={`Brain8 ${game.name} screenshot`}
          sizes="(max-width: 600px) 64vw, 240px"
          eager={eager}
          fallback={
            <div className="phone-fallback">
              <ImageIcon size={32} strokeWidth={1.25} aria-hidden="true" />
              <span>{game.name}</span>
              <small>Screenshot coming soon</small>
            </div>
          }
        />
      </div>
    </div>
  );
}

export function Showcase() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const game = games[active];
  const previous = indexAt(active - 1);
  const next = indexAt(active + 1);

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let selected: number;
    switch (event.key) {
      case "ArrowLeft": selected = indexAt(index - 1); break;
      case "ArrowRight": selected = indexAt(index + 1); break;
      case "Home": selected = 0; break;
      case "End": selected = games.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(selected);
    tabs.current[selected]?.focus();
  }

  return (
    <section id="preview" className="section-shell content-section showcase-section" aria-labelledby="preview-heading">
      <div className="section-heading">
        <h2 id="preview-heading">Inside the arcade.</h2>
        <p>Explore the games, from ranked runs to quick bursts.</p>
      </div>
      <div className="showcase-tabs" role="tablist" aria-label="Game previews">
        {games.map((item, index) => (
          <button
            key={item.file}
            ref={(node) => { tabs.current[index] = node; }}
            type="button"
            id={`preview-tab-${index}`}
            role="tab"
            aria-selected={active === index}
            aria-controls={`preview-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => navigateTabs(event, index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      {games.map((item, index) => (
        <div
          key={item.file}
          id={`preview-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`preview-tab-${index}`}
          hidden={index !== active}
          tabIndex={0}
        >
          {index === active && (
            <>
              <div
                className="showcase-stage"
                onTouchStart={(event) => {
                  const touch = event.touches[0];
                  swipeStart.current = { x: touch.clientX, y: touch.clientY };
                }}
                onTouchCancel={() => { swipeStart.current = null; }}
                onTouchEnd={(event) => {
                  const start = swipeStart.current;
                  swipeStart.current = null;
                  const touch = event.changedTouches[0];
                  if (!start || !touch) return;
                  const dx = touch.clientX - start.x;
                  const dy = touch.clientY - start.y;
                  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
                    setActive(indexAt(active + (dx < 0 ? 1 : -1)));
                  }
                }}
              >
                <button className="phone-peek phone-previous" type="button" onClick={() => setActive(previous)} aria-label={`Preview ${games[previous].name}`}>
                  <Phone key={previous} index={previous} />
                </button>
                <div className="phone-primary"><Phone index={active} eager /></div>
                <button className="phone-peek phone-next" type="button" onClick={() => setActive(next)} aria-label={`Preview ${games[next].name}`}>
                  <Phone key={next} index={next} />
                </button>
              </div>
              <div className="showcase-caption">
                <span className="pillar-badge">{game.pillar}</span>
                <p>{game.caption}</p>
                <span className="burst-tag"><Timer size={15} aria-hidden="true" /> 15s Sprint · 20s Flow · 30s Max</span>
              </div>
            </>
          )}
        </div>
      ))}
      <div className="showcase-controls">
        <button type="button" onClick={() => setActive(previous)} aria-label="Previous game"><ChevronLeft size={19} /></button>
        <span aria-live="polite" aria-atomic="true"><span className="sr-only">{game.name}, game </span>{active + 1} / {games.length}</span>
        <button type="button" onClick={() => setActive(next)} aria-label="Next game"><ChevronRight size={19} /></button>
      </div>
    </section>
  );
}
