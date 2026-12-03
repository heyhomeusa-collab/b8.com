import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function InfoPage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <main id="main" className="info-page" tabIndex={-1}>
      <Link href="/"><ArrowLeft size={16} aria-hidden="true" /> Back to Brain8</Link>
      <h1>{title}</h1>
      <p className="info-intro">{intro}</p>
      <div className="info-content glass">{children}</div>
    </main>
  );
}
