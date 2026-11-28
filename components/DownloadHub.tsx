import { ArrowUpRight } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { STORE_CONFIG } from "@/lib/storeConfig";

const platforms = [
  { name: "Apple App Store", url: STORE_CONFIG.iosUrl, action: "Download on the App Store", apple: true },
  { name: "Google Play", url: STORE_CONFIG.androidUrl, action: "Get it on Google Play", apple: false },
];
const launchEmail = `mailto:${STORE_CONFIG.supportEmail}?subject=Brain8%20Launch%20Notification`;

function PlatformIcon({ apple }: { apple: boolean }) {
  return apple ? (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.1 12.3c0-2.1 1.7-3.2 1.8-3.3-1-1.5-2.5-1.7-3-1.7-1.3-.2-2.5.7-3.2.7-.7 0-1.7-.7-2.8-.7-1.4 0-2.8.8-3.5 2.1-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.6 2.1 2.7 2 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7c1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.5-.9-2.5-3ZM15 6c.6-.8 1.1-1.8 1-2.9-.9.1-2.1.6-2.8 1.4-.6.6-1.1 1.7-1 2.7 1 .1 2.1-.5 2.8-1.2Z" />
    </svg>
  ) : (
    <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4F86F7" d="M3.7 3.4A1.6 1.6 0 0 0 3 4.7v14.6c0 .6.3 1.1.7 1.4l8.5-8.7Z" />
      <path fill="#10B981" d="M3.7 3.4c.5-.4 1.2-.5 1.8-.1l10.4 5.6-3.7 3.1Z" />
      <path fill="#FF5C77" d="M3.7 20.7c.5.4 1.2.4 1.8.1l10.4-5.7-3.7-3.1Z" />
      <path fill="#F59E0B" d="M15.9 8.9 20 11c.8.4.8 1.6 0 2l-4.1 2.1-3.7-3.1Z" />
    </svg>
  );
}

function QrPlaceholder() {
  const cells = Array.from({ length: 225 }, (_, index) => {
    const x = index % 15;
    const y = Math.floor(index / 15);
    const marker = (x < 5 && y < 5) || (x > 9 && y < 5) || (x < 5 && y > 9);
    if (marker || (x * 13 + y * 17 + x * y * 7) % 11 > 4) return null;
    return <rect key={index} x={x} y={y} width="1" height="1" rx=".14" />;
  });
  return (
    <div className="qr-placeholder">
      <svg aria-hidden="true" viewBox="-1 -1 17 17" fill="currentColor">
        {cells}
        {[[0, 0], [10, 0], [0, 10]].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <rect x={x + 0.45} y={y + 0.45} width="4" height="4" rx=".5" fill="none" stroke="currentColor" strokeWidth=".9" />
            <rect x={x + 1.55} y={y + 1.55} width="1.8" height="1.8" rx=".22" />
          </g>
        ))}
      </svg>
      <span>Coming Soon</span>
    </div>
  );
}

export function DownloadHub() {
  return (
    <section id="download" className="section-shell content-section" aria-labelledby="download-heading">
      <div className="download-hub glass">
        <div className="section-heading">
          <h2 id="download-heading">Play Brain8 on iOS &amp; Android.</h2>
        </div>
        <div className="store-grid">
          {platforms.map(({ name, apple, action, url }) => (
            <article className="store-card glass" key={name}>
              <h3><PlatformIcon apple={apple} /> {name}</h3>
              <div className="qr-frame">
                {url ? <QRCodeSVG value={url} size={160} marginSize={4} level="M" title={`Open Brain8 on ${name}`} /> : <QrPlaceholder />}
              </div>
              {url
                ? <a className="button button-primary" href={url}>{action} <ArrowUpRight size={15} aria-hidden="true" /></a>
                : <a className="store-notify" href={launchEmail}>Notify me at launch <ArrowUpRight size={14} aria-hidden="true" /></a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
