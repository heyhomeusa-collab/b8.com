import type { Pillar } from "@/lib/arcade";

const pattern = [true, false, true, false, false, true, false];
const recall = [1, 4, 7, 10];
const blocks = [[63, 63], [89, 77], [115, 63], [89, 42]];

export function PillarArtwork({ pillar }: { pillar: Pillar }) {
  return (
    <div className="pillar-art" aria-hidden="true">
      {pillar === "logic" && (
        <svg viewBox="0 0 180 106" focusable="false">
          <path d="M29 53h122" stroke="currentColor" opacity=".21" strokeDasharray="3 5" />
          {pattern.map((filled, index) => (
            <rect key={index} x={44 + index % 4 * 25} y={29 + Math.floor(index / 4) * 27} width="18" height="18" rx={filled ? 4 : 8}
              fill="currentColor" fillOpacity={filled ? ".87" : ".18"} stroke="currentColor" strokeOpacity={filled ? ".9" : ".36"} />
          ))}
          <rect x="119" y="56" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeDasharray="2.5 2.5" />
          <text x="128" y="69" textAnchor="middle" fill="currentColor" fontSize="12">?</text>
        </svg>
      )}
      {pillar === "calculation" && (
        <svg viewBox="0 0 180 106" focusable="false">
          <rect x="123" y="28" width="28" height="35" rx="6" fill="currentColor" fillOpacity=".10" stroke="currentColor" strokeOpacity=".48" strokeDasharray="3 3" />
          <text x="28" y="52" fill="currentColor" className="pillar-equation">8 × 7 =</text>
          <text x="137" y="52" textAnchor="middle" fill="currentColor" className="pillar-equation">?</text>
          <path d="M42 77h96m-76 7h56" fill="none" stroke="currentColor" strokeOpacity=".35" strokeDasharray="4 5" />
        </svg>
      )}
      {pillar === "spatial" && (
        <svg viewBox="0 0 180 106" focusable="false">
          <path d="M43 73l47-27 47 27-47 27z" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeOpacity=".28" />
          {blocks.map(([x, y]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
              <path d="M0-17 13-10 0-3-13-10Z" fill="currentColor" fillOpacity=".88" />
              <path d="M-13-10 0-3V13l-13-7Z" fill="#19334f" />
              <path d="M0-3 13-10V6L0 13Z" fill="#335e96" />
            </g>
          ))}
        </svg>
      )}
      {pillar === "memory" && (
        <svg viewBox="0 0 180 106" focusable="false">
          <path d="M35 18h110v68H35z" fill="none" stroke="currentColor" opacity=".2" strokeDasharray="3 4" />
          {Array.from({ length: 12 }, (_, index) => {
            const active = recall.includes(index);
            return <rect key={index} x={49 + index % 4 * 22} y={24 + Math.floor(index / 4) * 21} width="16" height="16" rx="3"
              fill="currentColor" fillOpacity={active ? ".88" : ".13"} stroke="currentColor" strokeOpacity={active ? ".92" : ".3"} />;
          })}
        </svg>
      )}
    </div>
  );
}
