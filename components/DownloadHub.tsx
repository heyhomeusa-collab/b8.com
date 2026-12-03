import { Apple, Play } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { STORE_CONFIG } from "@/lib/storeConfig";
import { storeListing } from "@/lib/storeLinks.mjs";

const platforms = [
  { name: "App Store", device: "iOS", url: storeListing(STORE_CONFIG.iosUrl, "apple"), icon: Apple, action: "Open the App Store" },
  { name: "Google Play", device: "Android", url: storeListing(STORE_CONFIG.androidUrl, "google"), icon: Play, action: "Open Google Play" },
];

export function DownloadHub() {
  const comingSoon = platforms.some(({ url }) => !url);
  const email = `mailto:${STORE_CONFIG.supportEmail}?subject=Brain8%20Launch%20Question`;

  return (
    <section id="download" className="section-shell content-section" aria-labelledby="download-heading">
      <div className="download-hub glass">
        <div>
          <h2 id="download-heading">Your next challenge awaits.</h2>
          <p>Brain8 for iOS and Android.</p>
          {comingSoon && <a className="store-contact" href={email}>Email us about launch</a>}
        </div>
        <div className="store-grid">
          {platforms.map(({ name, device, icon: Icon, action, url }) => (
            <article className="store-card" key={name}>
              <Icon size={27} strokeWidth={1.6} aria-hidden="true" />
              <span>{device}</span>
              <h3>{name}</h3>
              {url ? (
                <>
                  <a className="button button-primary" href={url}>{action}</a>
                  <div className="store-qr"><QRCodeSVG value={url} size={112} marginSize={4} title={`Open Brain8 on ${name}`} /></div>
                </>
              ) : <span className="store-status">Coming Soon</span>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
