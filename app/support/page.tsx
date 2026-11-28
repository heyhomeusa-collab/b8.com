import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { STORE_CONFIG } from "@/lib/storeConfig";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Brain8 account sync, gameplay, bug reports, or data deletion.",
  alternates: { canonical: "/support" },
};

const contact = `mailto:${STORE_CONFIG.supportEmail}`;

export default function Support() {
  return (
    <InfoPage title="Brain8 Support" intro="Find help with your account and gameplay. HeyHome LLC handles support for Brain8.">
      <section>
        <h2>How do I sync my progress?</h2>
        <p>Sign in to the same Brain8 account on each supported device where account sync is available. If progress is missing, email support with your device models and the affected game or score.</p>
      </section>
      <section>
        <h2>What are the four cognitive pillars?</h2>
        <p>Brain8 groups its challenges into Logic, Calculation, Spatial Reasoning, and Memory &amp; AI. See the <Link href="/#pillars">four pillars</Link> for game examples.</p>
      </section>
      <section>
        <h2>How do I report a bug?</h2>
        <p><a href={`${contact}?subject=Brain8%20Bug%20Report`}>Send a bug report</a> with your device model, operating system, app version, and the steps that led to the issue.</p>
      </section>
      <section>
        <h2>How do I delete my account or data?</h2>
        <p><a href={`${contact}?subject=Brain8%20Data%20Deletion`}>Email a deletion request</a> from the address associated with your Brain8 account. See the <Link href="/privacy">Privacy Policy</Link> for details.</p>
      </section>
      <section className="contact-card">
        <h2>Contact HeyHome LLC</h2>
        <p><a href={contact}>{STORE_CONFIG.supportEmail}</a></p>
        <p><a href={STORE_CONFIG.parentCompanyUrl}>Visit HeyHome LLC</a></p>
      </section>
    </InfoPage>
  );
}
