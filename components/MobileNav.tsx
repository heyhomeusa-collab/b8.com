"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

export function MobileNav({ items }: { items: { href: string; label: string }[] }) {
  const details = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const close = () => { if (details.current) details.current.open = false; };
  return (
    <details className="mobile-menu" ref={details} onKeyDown={(event) => {
      if (event.key !== "Escape" || !details.current?.open) return;
      close();
      trigger.current?.focus();
    }}>
      <summary aria-label="Navigation menu" ref={trigger}><Menu size={21} aria-hidden="true" /></summary>
      <nav aria-label="Mobile navigation" className="mobile-panel">
        {[...items, { href: "/support", label: "Support" }, { href: "/privacy", label: "Privacy Policy" }].map(({ href, label }) => (
          <Link key={href} href={href} onClick={close}>{label}</Link>
        ))}
      </nav>
    </details>
  );
}
