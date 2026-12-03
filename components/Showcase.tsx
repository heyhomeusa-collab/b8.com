"use client";

import { Box, Brain, ChevronLeft, ChevronRight, Divide, Shapes } from "lucide-react";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AssetImage } from "@/components/AssetImage";
import { PillarArtwork } from "@/components/PillarArtwork";
import { gamePreviews, pillars, type GameScreen, type Pillar } from "@/lib/arcade";

const icons = { logic: Shapes, calculation: Divide, spatial: Box, memory: Brain };
type Filter = Pillar | "all";

function wrap(index: number, count: number) {
  return (index + count) % count;
}

function Phone({ screen, primary = false }: { screen: GameScreen; primary?: boolean }) {
  return (
    <div className="phone-frame">
      <div className="phone-screen">
        <AssetImage
          src={`/images/gameplay/${screen.file}`}
          alt={primary ? screen.alt : ""}
          sizes="(max-width: 650px) 66vw, (max-width: 850px) 230px, 285px"
          fallback={<span className="phone-fallback">Screenshot unavailable</span>}
        />
      </div>
    </div>
  );
}

export function Showcase() {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const displayed = gamePreviews(filter);
  const game = displayed[active];
  const screen = game?.screens[phase] ?? game?.screens[0];
  const canCycle = displayed.length > 1;
  const previous = canCycle ? displayed[wrap(active - 1, displayed.length)] : null;
  const next = canCycle ? displayed[wrap(active + 1, displayed.length)] : null;

  function selectFilter(value: Filter) {
    if (value === filter) return;
    setFilter(value);
    setActive(0);
    setPhase(0);
  }

  function move(delta: number) {
    if (canCycle) {
      setActive((index) => wrap(index + delta, displayed.length));
      setPhase(0);
    }
  }

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (!canCycle) return;
    switch (event.key) {
      case "ArrowLeft": move(-1); break;
      case "ArrowRight": move(1); break;
      case "Home": setActive(0); setPhase(0); break;
      case "End": setActive(displayed.length - 1); setPhase(0); break;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <>
      <section className="section-shell content-section" id="pillars" aria-labelledby="pillars-heading">
        <div className="section-heading section-heading-row">
          <h2 id="pillars-heading">Four ways to play.</h2>
          <p>Pick a pillar to see how it plays.</p>
        </div>
        <div className="pillars-grid">
          {pillars.map(({ id, name, color, detail }) => {
            const Icon = icons[id];
            return (
              <article className="pillar-card glass" key={id} style={{ "--accent": color } as CSSProperties} data-selected={filter === id}>
                <div className="pillar-title">
                  <span className="pillar-icon"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
                  <h3>{name}</h3>
                </div>
                <PillarArtwork pillar={id} />
                <p>{detail}</p>
                <a href="#preview" onClick={() => selectFilter(id)}>Explore games<span className="sr-only"> in {name}</span><ChevronRight size={15} aria-hidden="true" /></a>
              </article>
            );
          })}
        </div>
      </section>
      <section className="section-shell content-section" id="preview" aria-labelledby="preview-heading" tabIndex={-1}>
        <div className="section-heading section-heading-row">
          <h2 id="preview-heading">Inside the arcade.</h2>
          <p>See real screens from Brain8.</p>
        </div>
        <div className="gallery glass" role="region" aria-roledescription="carousel" aria-label="Brain8 gameplay previews" onKeyDown={handleKeys}>
          <div className="gallery-filters" role="group" aria-label="Filter game previews">
            <button type="button" aria-pressed={filter === "all"} onClick={() => selectFilter("all")}>All games</button>
            {pillars.map(({ id, name }) => (
              <button type="button" key={id} aria-pressed={filter === id} onClick={() => selectFilter(id)}>{name}</button>
            ))}
          </div>
          {game ? (
            <>
              <div className="gallery-board">
                <div
                  className="phone-stage"
                  style={{ "--game-accent": game.color } as CSSProperties}
                  onTouchStart={(event) => {
                    const contact = event.touches[0];
                    touchStart.current = { x: contact.clientX, y: contact.clientY };
                  }}
                  onTouchCancel={() => { touchStart.current = null; }}
                  onTouchEnd={(event) => {
                    const start = touchStart.current;
                    touchStart.current = null;
                    const contact = event.changedTouches[0];
                    if (!start || !contact) return;
                    const horizontal = contact.clientX - start.x;
                    const vertical = contact.clientY - start.y;
                    if (Math.abs(horizontal) > 42 && Math.abs(horizontal) > Math.abs(vertical) * 1.3) move(horizontal < 0 ? 1 : -1);
                  }}
                >
                  {previous && <button type="button" className="device-side device-left" aria-label={`Preview previous game: ${previous.name}`} onClick={() => move(-1)}><Phone key={previous.name} screen={previous.screens[0]} /></button>}
                  {screen && <div key={`${game.name}-${screen.file}`} className="device-hero"><Phone screen={screen} primary /></div>}
                  {next && <button type="button" className="device-side device-right" aria-label={`Preview next game: ${next.name}`} onClick={() => move(1)}><Phone key={next.name} screen={next.screens[0]} /></button>}
                </div>
                <div className="game-info" style={{ "--capture-accent": game.color } as CSSProperties}>
                  <div role="status">
                    <span className="game-label" style={{ "--accent": game.color } as CSSProperties}>{game.label}</span>
                    <h3>{game.name}</h3>
                    <p>{game.caption}</p>
                  </div>
                  {game.screens.length > 1 && (
                    <div className="game-states" role="group" aria-label={`${game.name} screenshot states`}>
                      {game.screens.map((item, index) => (
                        <button key={item.file} type="button" aria-pressed={phase === index} onClick={() => setPhase(index)}>{item.label}</button>
                      ))}
                    </div>
                  )}
                  <div className="showcase-controls" role="group" aria-label="Change preview">
                    <button type="button" onClick={() => move(-1)} aria-label="Previous game" disabled={!canCycle}><ChevronLeft size={21} aria-hidden="true" /></button>
                    <span aria-live="polite" aria-atomic="true"><span className="sr-only">Preview </span>{active + 1} / {displayed.length}</span>
                    <button type="button" onClick={() => move(1)} aria-label="Next game" disabled={!canCycle}><ChevronRight size={21} aria-hidden="true" /></button>
                  </div>
                </div>
              </div>
              <div className="gallery-games" role="group" aria-label="Select a game">
                {displayed.map((item, index) => (
                  <button key={item.name} type="button" aria-pressed={active === index} onClick={() => { setActive(index); setPhase(0); }}>{item.name}</button>
                ))}
              </div>
            </>
          ) : (
            <div className="gallery-empty" role="status">
              <Divide size={32} aria-hidden="true" />
              <h3>Calculation</h3>
              <p>There’s no Calculation screenshot in this gallery yet.</p>
              <button type="button" className="button button-secondary" onClick={() => selectFilter("all")}>Show all previews</button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
