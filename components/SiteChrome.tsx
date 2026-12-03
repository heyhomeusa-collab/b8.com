import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "@/components/MobileNav";
import { STORE_CONFIG } from "@/lib/storeConfig";

const navigation = [
  { href: "/#pillars", label: "Pillars" },
  { href: "/#preview", label: "Games" },
  { href: "/#progression", label: "Progression" },
];

function TitleMark() {
  return <Image className="site-title-mark" src="/images/brain8-title.webp" alt="Brain8" width={484} height={119} />;
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="nav-shell glass">
        <Link className="brand-lockup" href="/" aria-label="Brain8 home"><TitleMark /></Link>
        <nav className="nav-main" aria-label="Explore Brain8">
          {navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="nav-actions">
          <Link href="/#download" className="button button-primary nav-cta">Get Brain8</Link>
          <MobileNav items={navigation} />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <div className="footer-brand">
          <Link href="/" aria-label="Brain8 home"><TitleMark /></Link>
          <p>Published by <a href={STORE_CONFIG.parentCompanyUrl}>HeyHome LLC</a></p>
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
