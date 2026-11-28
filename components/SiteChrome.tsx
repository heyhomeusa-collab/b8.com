import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { AssetImage } from "@/components/AssetImage";
import { STORE_CONFIG } from "@/lib/storeConfig";

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <AssetImage
        src="/images/logo.webp"
        alt=""
        sizes="32px"
        eager
        fallback={null}
      />
    </span>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="nav-shell glass">
        <Link className="brand-lockup" href="/" aria-label="Brain8 home">
          <BrandMark />
          <span className="wordmark">brain8<span>.</span></span>
          <span className="brand-note">cognitive<br />arcade</span>
        </Link>
        <nav className="nav-main" aria-label="Explore Brain8">
          <Link href="/#pillars">Pillars</Link>
          <Link href="/#preview">Preview</Link>
          <Link href="/#download">Download</Link>
        </nav>
        <nav className="nav-meta" aria-label="Help and privacy">
          <Link href="/support">Support</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/#download" className="nav-download" aria-label="Go to downloads"><ArrowDown size={17} /></Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <div className="footer-brand">
          <BrandMark />
          <div><strong>Brain8</strong><small>Published by <a href={STORE_CONFIG.parentCompanyUrl}>HeyHome LLC</a></small></div>
        </div>
        <nav aria-label="Footer">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Use</Link>
          <Link href="/support">Support</Link>
        </nav>
        <p>© 2026 HeyHome LLC. All rights reserved.<br />Registered in Florida, USA.</p>
      </div>
    </footer>
  );
}
